import { motion } from 'framer-motion';
import { skills, practices, coursework } from '../../data/portfolio';
import { stagger, lineUp } from '../../lib/motion';

export default function SkillsPanel() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      <motion.h2 variants={lineUp} className="font-display text-2xl font-bold sm:text-3xl">
        The Stack
      </motion.h2>
      <div className="mt-6 space-y-6">
        {skills.map((cat) => (
          <motion.div key={cat.group} variants={lineUp}>
            <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-cyan">
              <span className="text-base">{cat.icon}</span>
              {cat.group.toUpperCase()}
            </h3>
            <div className="mt-3 space-y-2.5">
              {cat.items.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="text-ink/85">{s.name}</span>
                    <span className="text-muted">{s.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-panel">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg,#22d3ee,#8b5cf6)' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.level}%` }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.h3 variants={lineUp} className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan">
        ENGINEERING PRACTICES
      </motion.h3>
      <motion.div variants={lineUp} className="mt-3 flex flex-wrap gap-2">
        {practices.map((p) => (
          <span
            key={p}
            className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-muted"
          >
            {p}
          </span>
        ))}
      </motion.div>

      <motion.h3 variants={lineUp} className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan">
        COURSEWORK
      </motion.h3>
      <motion.div variants={lineUp} className="mt-3 flex flex-wrap gap-2">
        {coursework.map((c) => (
          <span
            key={c}
            className="rounded-full bg-violet/10 px-3 py-1 font-mono text-xs text-violet"
          >
            {c}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
