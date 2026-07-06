import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';

// Glowing cursor that grows over interactive nodes. Hidden on touch devices
// and in Cursor mode (where the native pointer is better for a scrolling site).
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const hovered = useStore((s) => s.hovered);
  const mode = useStore((s) => s.mode);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setTouch(true);
      return;
    }
    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    };
    let raf;
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (ring.current)
        ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Additive glow only on gate + console (native cursor stays visible). Skipped
  // on the scrolling site and touch devices.
  if (touch || mode === 'cursor') return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={dot}
        className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan"
        style={{ boxShadow: '0 0 12px #22d3ee' }}
      />
      <div
        ref={ring}
        className="absolute rounded-full border border-cyan/60 transition-[width,height,margin] duration-200"
        style={{
          width: hovered ? 52 : 30,
          height: hovered ? 52 : 30,
          marginLeft: hovered ? -26 : -15,
          marginTop: hovered ? -26 : -15,
          opacity: 0.7,
        }}
      />
    </div>
  );
}
