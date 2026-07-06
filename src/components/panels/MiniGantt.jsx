import { motion } from 'framer-motion';

// Lightweight animated Gantt teaser — bars fill left-to-right to evoke the
// CPU scheduler's process timeline. Full interactive version is a later phase.
const rows = [
  { p: 'P1', start: 0, len: 4, color: '#22d3ee' },
  { p: 'P2', start: 4, len: 2, color: '#8b5cf6' },
  { p: 'P3', start: 6, len: 5, color: '#fbbf24' },
  { p: 'P4', start: 11, len: 3, color: '#22d3ee' },
];
const total = 14;

export default function MiniGantt() {
  return (
    <div className="mt-4 space-y-2">
      {rows.map((r, i) => (
        <div key={r.p} className="flex items-center gap-3">
          <span className="w-6 font-mono text-[10px] text-muted">{r.p}</span>
          <div className="relative h-4 flex-1 rounded bg-panel/60">
            <motion.div
              className="absolute top-0 h-4 rounded"
              style={{
                left: `${(r.start / total) * 100}%`,
                background: r.color,
                boxShadow: `0 0 10px ${r.color}`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${(r.len / total) * 100}%` }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      ))}
      <div className="pl-9 pt-1 font-mono text-[9px] tracking-widest text-muted">
        FCFS · SJF · PRIORITY · ROUND ROBIN
      </div>
    </div>
  );
}
