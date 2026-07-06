import { lazy, Suspense, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from '../components/Hero';
import OrbitNodes from '../components/OrbitNodes';
import Constellation from '../components/Constellation';
import Panel from '../components/Panel';
import Starfield from '../components/Starfield';
import GestureController from './GestureController';
import GestureHUD from './GestureHUD';
import GestureGuide from './GestureGuide';
import ErrorBoundary from '../components/ErrorBoundary';
import { useHandGestures } from '../hooks/useHandGestures';
import { useStore } from '../store';

const Scene = lazy(() => import('../three/Scene'));

const guide = [
  { g: '☝️', name: '1 finger', desc: 'Navigate · hold on a node to open it' },
  { g: '✌️', name: '2 fingers', desc: 'Scroll an open panel (move up / down)' },
  { g: '🖐️', name: 'Open hand', desc: 'Expand the dots outward · move palm to rotate' },
  { g: '✊', name: 'Fist', desc: 'Reform the complete sphere · move to rotate' },
  { g: '✕', name: 'Close', desc: 'Tap the ✕ (or make a fist) to close a panel' },
];

export default function MagicConsole() {
  const videoRef = useRef(null);
  const { start, stop, status, error } = useHandGestures(videoRef);
  const setMode = useStore((s) => s.setMode);
  const ready = useStore((s) => s.ready);

  const exit = () => {
    stop();
    setMode('gate');
  };

  return (
    <div className="relative min-h-screen">
      {/* source video for detection — kept rendered (off-screen) so the
          browser keeps decoding frames; display:none can pause decoding */}
      <video
        ref={videoRef}
        className="pointer-events-none fixed h-px w-px opacity-0"
        style={{ left: -9999, top: -9999 }}
        playsInline
        muted
      />

      {/* Kernel spatial experience */}
      <Starfield />
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </ErrorBoundary>
      <Constellation />
      <Hero />
      <OrbitNodes />
      <Panel />

      {status === 'running' && (
        <>
          <GestureController />
          <GestureHUD videoRef={videoRef} />
          <GestureGuide />
        </>
      )}

      {/* top bar */}
      <div className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-4">
        <span className="font-mono text-[11px] tracking-[0.3em] text-violet">
          ✋ MAGIC CONSOLE
        </span>
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => {
              stop();
              setMode('cursor');
            }}
            className="rounded-full border border-cyan/40 px-3 py-1 font-mono text-[11px] text-cyan transition hover:bg-cyan/10"
          >
            🖱 CLASSICAL SITE
          </button>
          <button
            onClick={exit}
            className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] text-muted transition hover:border-cyan hover:text-cyan"
          >
            ← MENU
          </button>
        </div>
      </div>

      {/* Start / permission gate */}
      <AnimatePresence>
        {status !== 'running' && (
          <motion.div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-night/80 px-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="glass w-full max-w-lg rounded-3xl border border-violet/20 p-8 text-center">
              <div className="text-5xl">✋</div>
              <h2 className="mt-4 font-display text-2xl font-bold">Control with gestures</h2>
              <p className="mt-2 text-sm text-muted">
                Magic Console uses your webcam to read hand gestures. Video is
                processed on your device in real time — nothing is recorded or
                sent anywhere.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                {guide.map((x) => (
                  <div
                    key={x.name}
                    className="rounded-xl border border-ink/10 bg-panel/40 p-3"
                  >
                    <div className="text-2xl">{x.g}</div>
                    <div className="mt-1 font-mono text-xs text-cyan">{x.name}</div>
                    <div className="text-[11px] text-muted">{x.desc}</div>
                  </div>
                ))}
              </div>

              {status === 'error' && (
                <p className="mt-4 font-mono text-xs text-amber">
                  ⚠ {error}. Check camera permission and try again.
                </p>
              )}

              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={start}
                  disabled={status === 'loading'}
                  className="pointer-events-auto rounded-full bg-violet px-6 py-3 font-mono text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  {status === 'loading' ? 'Loading model…' : 'Enable camera →'}
                </button>
                <button
                  onClick={exit}
                  className="pointer-events-auto rounded-full border border-ink/15 px-6 py-3 font-mono text-sm text-muted"
                >
                  Back
                </button>
              </div>
              {!ready && (
                <p className="mt-4 font-mono text-[10px] text-muted/70">
                  Tip: good lighting + hand ~40cm from camera works best
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
