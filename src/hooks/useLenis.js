import { useEffect } from 'react';
import Lenis from 'lenis';

// Smooth inertial scroll. MVP is single-viewport, but this keeps any
// overflow panels buttery and is ready for the scroll phases.
export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [enabled]);
}
