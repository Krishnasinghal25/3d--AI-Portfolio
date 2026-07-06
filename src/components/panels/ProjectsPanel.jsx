import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { projects } from '../../data/portfolio';
import { stagger, lineUp } from '../../lib/motion';
import MiniGantt from './MiniGantt';
import SpendDonut from './SpendDonut';
import KpiCounters from './KpiCounters';

function TiltCard({ project, expanded, onToggle }) {
  const ref = useRef(null);
  const [t, setT] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMove = (e) => {
    if (expanded) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setT({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 10, mx: px * 100, my: py * 100 });
  };
  const reset = () => setT({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <motion.div variants={lineUp}>
      <motion.button
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        onClick={onToggle}
        className="glass block w-full rounded-2xl border border-ink/10 p-5 text-left"
        style={{
          transform: `perspective(800px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
          background: `radial-gradient(400px circle at ${t.mx}% ${t.my}%, rgba(34,211,238,0.10), transparent 60%)`,
        }}
        aria-expanded={expanded}
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">{project.title}</h3>
          <span className="font-mono text-[10px] text-muted">{project.period}</span>
        </div>
        <p className="mt-1 text-sm text-ink/75">{project.hook}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-violet/30 px-2 py-0.5 font-mono text-[11px] text-violet"
            >
              {s}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              {project.viz === 'gantt' && <MiniGantt />}
              {project.viz === 'donut' && <SpendDonut />}
              {project.viz === 'kpi' && <KpiCounters />}
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                {project.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-cyan">▹</span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-3 font-mono text-[10px] tracking-widest text-cyan">
          {expanded ? '— COLLAPSE' : 'EXPAND +'}
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function ProjectsPanel() {
  const [open, setOpen] = useState(projects[0].id);
  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      <motion.h2 variants={lineUp} className="font-display text-2xl font-bold sm:text-3xl">
        Selected Builds
      </motion.h2>
      <div className="mt-6 space-y-4">
        {projects.map((p) => (
          <TiltCard
            key={p.id}
            project={p}
            expanded={open === p.id}
            onToggle={() => setOpen(open === p.id ? null : p.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}
