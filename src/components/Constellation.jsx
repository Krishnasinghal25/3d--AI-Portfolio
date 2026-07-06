import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { nodes } from '../data/portfolio';
import { useStore } from '../store';

// SVG layer behind the nodes: rotating orbit rings + glowing connector lines
// from the core out to each node. Gives the "living system" structure.
export default function Constellation() {
  const { hovered, ready, activePanel } = useStore();
  const [dim, setDim] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    const update = () => setDim({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const cx = dim.w / 2;
  const cy = dim.h / 2;
  const radius = Math.min(dim.w * 0.38, 300);

  return (
    <motion.svg
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      animate={{ opacity: activePanel ? 0.08 : ready ? 0.9 : 0 }}
      transition={{ duration: 0.6 }}
    >
      <defs>
        <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.25" />
        </radialGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* rotating concentric orbit rings */}
      {[radius * 0.55, radius, radius * 1.35].map((r, i) => (
        <motion.circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#8b5cf6"
          strokeOpacity={0.15}
          strokeWidth={1}
          strokeDasharray={i === 1 ? '2 10' : '1 14'}
          style={{ originX: `${cx}px`, originY: `${cy}px` }}
          animate={{ rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: 60 + i * 20, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* connector lines core -> node */}
      {nodes.map((n, i) => {
        const rad = (n.angle * Math.PI) / 180;
        const x2 = cx + Math.cos(rad) * radius;
        const y2 = cy + Math.sin(rad) * radius;
        const active = hovered === n.id;
        return (
          <g key={n.id}>
            <motion.line
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke={active ? '#22d3ee' : 'url(#lineGrad)'}
              strokeWidth={active ? 1.5 : 1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: ready ? 1 : 0,
                opacity: ready ? (active ? 1 : 0.4) : 0,
              }}
              transition={{ delay: 0.6 + i * 0.08, duration: 0.8 }}
            />
            {/* pulse traveling along active line */}
            {active && (
              <motion.circle
                r={3}
                fill="#22d3ee"
                initial={{ cx, cy, opacity: 0 }}
                animate={{ cx: x2, cy: y2, opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </g>
        );
      })}
    </motion.svg>
  );
}
