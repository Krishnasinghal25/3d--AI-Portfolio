import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { nodes } from '../data/portfolio';
import { useStore } from '../store';
import { spring } from '../lib/motion';
import { nodeScreenPositions } from '../lib/geometry';

// Places the 5 nodes on a ring around the core. Rest = dot + label.
// Hover = scale + glow + teaser, siblings dim. Click = open panel (morph).
// Positions are computed in JS (px) — robust across browsers and identical to
// the gesture hit-test geometry.
export default function OrbitNodes() {
  const { hovered, setHovered, open, activePanel, ready } = useStore();
  const [pos, setPos] = useState(() => nodeScreenPositions(nodes));

  useEffect(() => {
    const update = () => setPos(nodeScreenPositions(nodes));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-hidden={!!activePanel}>
      {nodes.map((n, i) => {
        const dim = hovered && hovered !== n.id;
        const p = pos[i];
        return (
          <motion.button
            key={n.id}
            layoutId={`node-${n.id}`}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 select-none"
            style={{ left: p.x, top: p.y }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: ready ? (dim ? 0.35 : 1) : 0,
              scale: ready ? 1 : 0.4,
            }}
            transition={{ ...spring, delay: ready ? i * 0.08 : 0 }}
            onHoverStart={() => setHovered(n.id)}
            onHoverEnd={() => setHovered(null)}
            onFocus={() => setHovered(n.id)}
            onBlur={() => setHovered(null)}
            onClick={() => open(n.id)}
            aria-label={`${n.label} — ${n.teaser}`}
          >
            <div className="flex flex-col items-center gap-2">
              <motion.span
                className="block rounded-full"
                style={{
                  background: 'radial-gradient(circle, #22d3ee, #8b5cf6)',
                  boxShadow: '0 0 20px #22d3ee',
                }}
                animate={{
                  width: hovered === n.id ? 22 : 12,
                  height: hovered === n.id ? 22 : 12,
                }}
                transition={spring}
              />
              <span className="font-mono text-[11px] tracking-[0.25em] text-ink/80">
                {n.label}
              </span>
              <motion.span
                className="font-mono text-[10px] text-cyan"
                initial={false}
                animate={{
                  opacity: hovered === n.id ? 1 : 0,
                  y: hovered === n.id ? 0 : -4,
                }}
              >
                {n.teaser}
              </motion.span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
