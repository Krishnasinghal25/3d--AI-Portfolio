import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';

const kpis = [
  { value: 20, suffix: '+', label: 'DAX measures' },
  { value: 13, suffix: '', label: 'districts' },
  { value: 100, suffix: '%', label: 'public data' },
];

function Counter({ value, suffix }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const [d, setD] = useState(0);
  useEffect(() => {
    const c = animate(mv, value, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    const u = rounded.on('change', setD);
    return () => {
      c.stop();
      u();
    };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className="font-display text-2xl font-bold text-glow">
      {d}
      {suffix}
    </span>
  );
}

export default function KpiCounters() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-3">
      {kpis.map((k, i) => (
        <motion.div
          key={k.label}
          className="glass rounded-xl border border-ink/10 p-3 text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.1 }}
        >
          <Counter value={k.value} suffix={k.suffix} />
          <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted">
            {k.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
