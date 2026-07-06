import { useMemo } from 'react';
import { usePointer } from '../hooks/usePointer';
import { useEffect, useRef } from 'react';

// Two parallax layers of faint stars + a subtle radial vignette glow.
// Pure DOM (cheap) — sits behind the 3D canvas.
export default function Starfield() {
  const pointer = usePointer();
  const near = useRef(null);
  const far = useRef(null);

  const stars = useMemo(() => {
    // deterministic-ish scatter without Math.random at module load
    const make = (n, seed) =>
      Array.from({ length: n }, (_, i) => {
        const x = ((i * 97 + seed * 13) % 100) + ((i * 31) % 10) / 10;
        const y = ((i * 57 + seed * 29) % 100) + ((i * 17) % 10) / 10;
        const s = ((i * 7) % 3) + 1;
        return { x: x % 100, y: y % 100, s };
      });
    return { far: make(90, 1), near: make(45, 2) };
  }, []);

  useEffect(() => {
    let raf;
    const loop = () => {
      const px = pointer.current.x;
      const py = pointer.current.y;
      if (far.current) far.current.style.transform = `translate(${px * 8}px, ${py * 8}px)`;
      if (near.current) near.current.style.transform = `translate(${px * 20}px, ${py * 20}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [pointer]);

  const Layer = ({ set, refEl, color, op }) => (
    <div ref={refEl} className="absolute inset-[-5%]">
      {set.map((st, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            background: color,
            opacity: op,
            boxShadow: `0 0 ${st.s * 2}px ${color}`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.12), transparent 55%), radial-gradient(circle at 50% 50%, rgba(34,211,238,0.06), transparent 45%)',
        }}
      />
      <Layer set={stars.far} refEl={far} color="#8b8b9a" op={0.5} />
      <Layer set={stars.near} refEl={near} color="#22d3ee" op={0.7} />
    </div>
  );
}
