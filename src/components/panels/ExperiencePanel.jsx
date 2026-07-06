import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { experience } from '../../data/portfolio';
import { stagger, lineUp } from '../../lib/motion';

function CountUp({ value, suffix }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    const unsub = rounded.on('change', setDisplay);
    return () => {
      controls.stop();
      unsub();
    };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className="font-display text-3xl font-bold text-glow">
      {display}
      {suffix}
    </span>
  );
}

export default function ExperiencePanel() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      <motion.h2 variants={lineUp} className="font-display text-2xl font-bold sm:text-3xl">
        Experience & Leadership
      </motion.h2>
      <div className="mt-6 space-y-8">
        {experience.map((x) => (
          <motion.div key={x.role} variants={lineUp} className="relative pl-6">
            <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-cyan shadow-[0_0_12px_#22d3ee]" />
            <span className="absolute left-1.5 top-4 h-[calc(100%-0.5rem)] w-px bg-violet/30" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-lg font-semibold">{x.role}</h3>
              <span className="font-mono text-xs text-muted">{x.period}</span>
            </div>
            <div className="text-cyan/80">{x.org}</div>
            <div className="mt-3 flex gap-8">
              {x.metrics.map((m) => (
                <div key={m.label}>
                  <CountUp value={m.value} suffix={m.suffix} />
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-ink/80">
              {x.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-violet">▹</span>
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
