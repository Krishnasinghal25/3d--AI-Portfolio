import { useEffect, useRef } from 'react';
import { nodes } from '../data/portfolio';
import { useStore } from '../store';
import { nodeScreenPositions } from '../lib/geometry';

const DWELL_MS = 850; // hold the pointer on a node this long to open it

// Consumes the live gesture stream imperatively (no re-render) and maps it to
// the gesture spec:
//   ☝️ 1 finger  -> aim/navigate; hold on a node to OPEN
//   🤏 pinch      -> also opens the aimed node (quick alternative)
//   ✌️ 2 fingers -> scroll an open panel (move up/down)
//   🖐️ open hand -> expand dots + roll (3D scene)
//   ✊ fist       -> reform sphere + roll (3D scene); also closes a panel (✕)
export default function GestureController() {
  const cursor = useRef(null);
  const fill = useRef(null);
  const prevPinch = useRef(false);
  const prevGrab = useRef(false);
  const dwellNode = useRef(null);
  const dwellStart = useRef(0);
  const dwellDone = useRef(false);
  const lastY = useRef(null);

  useEffect(() => {
    const nodePos = () => nodeScreenPositions(nodes);

    const resetDwell = () => {
      dwellNode.current = null;
      dwellDone.current = false;
      if (fill.current) fill.current.style.strokeDashoffset = '100';
    };

    const unsub = useStore.subscribe((state, prev) => {
      const g = state.gesture;
      if (g === prev.gesture) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const sx = g.x * w;
      const sy = g.y * h;

      if (cursor.current) {
        cursor.current.style.transform = `translate(${sx}px, ${sy}px)`;
        cursor.current.style.opacity = g.active ? '1' : '0';
        cursor.current.dataset.gesture = g.name;
      }

      if (!g.active) {
        lastY.current = null;
        resetDwell();
        return;
      }

      const { hovered, setHovered, open, close, activePanel } = useStore.getState();

      // --- Panel open: 2-finger vertical motion scrolls it ---
      if (activePanel && g.name === 'scroll') {
        const dialog = document.querySelector('[data-gesture-scroll]');
        if (dialog) {
          if (lastY.current != null) dialog.scrollTop += (sy - lastY.current) * 1.2;
          lastY.current = sy;
        }
      } else {
        lastY.current = null;
      }

      // --- No panel: hover nearest node + dwell-to-open ---
      if (!activePanel) {
        const positions = nodePos();
        let near = null;
        let best = 110;
        for (const p of positions) {
          const d = Math.hypot(p.x - sx, p.y - sy);
          if (d < best) {
            best = d;
            near = p.id;
          }
        }
        if (near !== hovered) setHovered(near);

        // dwell (point-and-hold) to open
        if (g.name === 'point' && near) {
          if (near === dwellNode.current) {
            const t = performance.now() - dwellStart.current;
            const prog = Math.min(t / DWELL_MS, 1);
            if (fill.current) fill.current.style.strokeDashoffset = `${100 - prog * 100}`;
            if (!dwellDone.current && prog >= 1) {
              dwellDone.current = true;
              open(near);
            }
          } else {
            dwellNode.current = near;
            dwellStart.current = performance.now();
            dwellDone.current = false;
          }
        } else {
          resetDwell();
        }

        // pinch = instant open (alternative to dwell)
        if (g.pinch && !prevPinch.current && near) open(near);
      } else {
        resetDwell();
      }
      prevPinch.current = g.pinch;

      // --- fist closes an open panel (acts as the ✕) ---
      const isGrab = g.name === 'grab';
      if (isGrab && !prevGrab.current && activePanel) close();
      prevGrab.current = isGrab;
    });

    return () => unsub();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[65]">
      <div
        ref={cursor}
        className="absolute -ml-6 -mt-6 grid h-12 w-12 place-items-center opacity-0 transition-opacity"
      >
        {/* dwell progress ring */}
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.9" fill="rgba(34,211,238,0.12)" />
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="#22d3ee55" strokeWidth="2" />
          <circle
            ref={fill}
            cx="18"
            cy="18"
            r="15.9"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.5"
            strokeDasharray="100"
            strokeDashoffset="100"
            pathLength="100"
            style={{ filter: 'drop-shadow(0 0 4px #22d3ee)' }}
          />
        </svg>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
      </div>
    </div>
  );
}
