import { motion } from 'framer-motion';

// Self-drawing donut evoking the finance app's spending breakdown.
const segments = [
  { label: 'Food', pct: 32, color: '#22d3ee' },
  { label: 'Rent', pct: 28, color: '#8b5cf6' },
  { label: 'Travel', pct: 18, color: '#fbbf24' },
  { label: 'Savings', pct: 22, color: '#34d399' },
];

const R = 52;
const C = 2 * Math.PI * R;

export default function SpendDonut() {
  let offset = 0;
  return (
    <div className="mt-4 flex items-center gap-6">
      <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
        {segments.map((s) => {
          const len = (s.pct / 100) * C;
          const el = (
            <motion.circle
              key={s.label}
              cx="70"
              cy="70"
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth="14"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset}
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ filter: `drop-shadow(0 0 4px ${s.color})` }}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="space-y-1.5">
        {segments.map((s, i) => (
          <motion.div
            key={s.label}
            className="flex items-center gap-2 font-mono text-xs"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            <span className="text-ink/80">{s.label}</span>
            <span className="text-muted">{s.pct}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
