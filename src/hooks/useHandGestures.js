import { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { useStore } from '../store';

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// 3D angle (radians) at joint b, formed by segments b->a and b->c.
// A straight finger ≈ π (180°); a curled finger is much smaller.
function angle3(a, b, c) {
  const ax = a.x - b.x, ay = a.y - b.y, az = (a.z || 0) - (b.z || 0);
  const cx = c.x - b.x, cy = c.y - b.y, cz = (c.z || 0) - (b.z || 0);
  const dot = ax * cx + ay * cy + az * cz;
  const m = Math.hypot(ax, ay, az) * Math.hypot(cx, cy, cz) || 1e-6;
  return Math.acos(Math.max(-1, Math.min(1, dot / m)));
}

// Analyse a 21-point hand into robust, orientation-independent features.
function analyse(lm) {
  const handSize = dist(lm[0], lm[9]) || 1e-4;

  // knuckle (PIP) angle per finger: ~π straight, small when curled.
  const bend = (mcp, pip, tip) => angle3(lm[mcp], lm[pip], lm[tip]);
  const aIdx = bend(5, 6, 8);
  const aMid = bend(9, 10, 12);
  const aRing = bend(13, 14, 16);
  const aPinky = bend(17, 18, 20);

  // extended = clearly straight; curled = clearly folded (firm). The gap
  // between the two thresholds is a neutral zone that reads as neither.
  const EXT = 2.0;
  const CURL = 1.3;
  const idx = aIdx > EXT;
  const mid = aMid > EXT;
  const ring = aRing > EXT;
  const pinky = aPinky > EXT;
  const fistTight =
    aIdx < CURL && aMid < CURL && aRing < CURL && aPinky < CURL;

  // Thumb: tip sticks out past the IP joint and thumb is fairly straight.
  const thumb =
    dist(lm[4], lm[5]) > dist(lm[3], lm[5]) &&
    angle3(lm[2], lm[3], lm[4]) > 2.4;

  const fingers = [thumb, idx, mid, ring, pinky].filter(Boolean).length;

  // Continuous openness 0..1 (fist -> open hand) from average finger straightness.
  const norm = (a) => Math.max(0, Math.min(1, (a - CURL) / (EXT - CURL)));
  const openness = (norm(aIdx) + norm(aMid) + norm(aRing) + norm(aPinky)) / 4;

  // strict pinch: thumb & index TIPS touching (index is curled, not straight)
  const pinch = dist(lm[4], lm[8]) / handSize < 0.3 && !idx;

  // Classify — order matters (specific gestures first). A relaxed / ambiguous
  // hand falls through to 'idle', which leaves the sphere untouched.
  let name = 'idle';
  if (pinch) name = 'select'; // 🤏 thumb+index tap
  else if (idx && mid && !ring && !pinky) name = 'scroll'; // ✌️ two fingers -> scroll
  else if (fingers >= 4) name = 'rotate'; // 🖐️ open hand -> expand + rotate
  else if (idx && !mid && !ring && !pinky) name = 'point'; // ☝️ one finger -> navigate/open
  else if (fistTight) name = 'grab'; // ✊ fist -> sphere + rotate

  return { fingers, pinch, openness, name };
}

export function useHandGestures(videoRef) {
  const setGesture = useStore((s) => s.setGesture);
  const [status, setStatus] = useState('idle'); // idle | loading | running | error
  const [error, setError] = useState(null);
  const landmarkerRef = useRef(null);
  const rafRef = useRef(null);
  const streamRef = useRef(null);
  const smooth = useRef({ x: 0.5, y: 0.5 });

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setStatus('idle');
    setGesture({ active: false, name: 'none', fingers: 0, pinch: false });
  }, [setGesture]);

  const start = useCallback(async () => {
    try {
      setStatus('loading');
      setError(null);

      const fileset = await FilesetResolver.forVisionTasks('/mediapipe-wasm');
      const makeLandmarker = (delegate) =>
        HandLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: '/models/hand_landmarker.task', delegate },
          runningMode: 'VIDEO',
          numHands: 1,
        });
      // Prefer GPU; fall back to CPU on devices/drivers where GPU init fails.
      try {
        landmarkerRef.current = await makeLandmarker('GPU');
      } catch {
        landmarkerRef.current = await makeLandmarker('CPU');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();

      setStatus('running');
      let last = -1;
      let pendingName = 'idle';
      let pendingCount = 0;
      let stableName = 'idle';

      const loop = () => {
        const v = videoRef.current;
        if (v && v.readyState >= 2) {
          const ts = performance.now();
          if (ts !== last) {
            last = ts;
            const res = landmarkerRef.current.detectForVideo(v, ts);
            if (res.landmarks && res.landmarks.length) {
              const lm = res.landmarks[0];
              // pointer follows index fingertip (mirror x for selfie view)
              const px = 1 - lm[8].x;
              const py = lm[8].y;
              // lower factor = smoother / less sensitive pointer
              smooth.current.x += (px - smooth.current.x) * 0.18;
              smooth.current.y += (py - smooth.current.y) * 0.18;

              const f = analyse(lm);

              // stabiliser: a new gesture must persist a few frames before it
              // commits, which kills single-frame misclassifications/flicker.
              if (f.name === pendingName) pendingCount += 1;
              else {
                pendingName = f.name;
                pendingCount = 1;
              }
              if (pendingCount >= 3) stableName = pendingName;

              setGesture({
                active: true,
                fingers: f.fingers,
                x: smooth.current.x,
                y: smooth.current.y,
                pinch: f.pinch, // pinch reported immediately for responsive taps
                openness: f.openness,
                name: stableName,
              });
            } else {
              pendingName = 'none';
              pendingCount = 0;
              stableName = 'none';
              setGesture({ active: false, name: 'none', fingers: 0, pinch: false });
            }
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch (e) {
      console.error('[MagicConsole]', e);
      setError(e.message || 'Camera unavailable');
      setStatus('error');
    }
  }, [setGesture, videoRef]);

  useEffect(() => () => stop(), [stop]);

  return { start, stop, status, error };
}
