import { motion } from 'framer-motion';
import { profile, education, focus, now, coursework, stats } from '../../data/portfolio';
import { stagger, lineUp } from '../../lib/motion';

export default function AboutPanel() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      <motion.div variants={lineUp} className="flex items-center gap-4">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="h-24 w-24 rounded-full border border-cyan/40 object-cover"
          style={{ boxShadow: '0 0 24px rgba(34,211,238,0.4)' }}
        />
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{profile.name}</h2>
          <p className="mt-0.5 font-mono text-xs text-muted">{profile.location}</p>
        </div>
      </motion.div>
      <motion.p variants={lineUp} className="mt-5 leading-relaxed text-ink/90">
        {profile.summary}
      </motion.p>

      <motion.div variants={lineUp} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-ink/10 bg-panel/40 p-3 text-center">
            <div className="font-display text-2xl font-bold text-glow">{s.value}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted">
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.h3 variants={lineUp} className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan">
        WHAT I DO
      </motion.h3>
      <div className="mt-3 space-y-3">
        {focus.map((f) => (
          <motion.div key={f.title} variants={lineUp} className="flex gap-3">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <div className="font-medium">{f.title}</div>
              <div className="text-sm text-muted">{f.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.h3 variants={lineUp} className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan">
        CURRENTLY
      </motion.h3>
      <ul className="mt-3 space-y-2">
        {now.map((n) => (
          <motion.li key={n} variants={lineUp} className="flex items-center gap-3 text-sm text-ink/85">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
            {n}
          </motion.li>
        ))}
      </ul>

      <motion.h3
        variants={lineUp}
        className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan"
      >
        EDUCATION
      </motion.h3>
      <div className="mt-3 space-y-4">
        {education.map((e) => (
          <motion.div
            key={e.degree}
            variants={lineUp}
            className="border-l-2 border-violet/40 pl-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-medium">{e.degree}</span>
              <span className="font-mono text-xs text-muted">{e.period}</span>
            </div>
            <div className="text-sm text-muted">{e.school}</div>
            <div className="text-sm text-cyan/80">{e.detail}</div>
          </motion.div>
        ))}
      </div>

      <motion.h3 variants={lineUp} className="mt-8 font-mono text-[11px] tracking-[0.3em] text-cyan">
        RELEVANT COURSEWORK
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
