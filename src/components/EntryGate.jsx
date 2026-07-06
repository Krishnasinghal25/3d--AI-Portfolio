import { motion } from 'framer-motion';
import { profile, stats } from '../data/portfolio';
import { useStore } from '../store';
import Starfield from './Starfield';

const modes = [
  {
    id: 'cursor',
    tag: 'CLASSIC · RECOMMENDED',
    title: 'Cursor',
    icon: '🖱',
    accent: '#22d3ee',
    desc: 'The full portfolio — scroll through everything.',
    points: ['Projects with live visuals', 'Skills, experience & timeline', 'Clickable certificates & résumé'],
  },
  {
    id: 'console',
    tag: 'EXPERIMENTAL',
    title: 'Magic Console',
    icon: '✋',
    accent: '#8b5cf6',
    desc: 'Control the 3D portfolio with hand gestures via webcam.',
    points: ['Point & pinch to navigate', 'Open / close hand to shape the core', 'Move your palm to rotate it'],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function EntryGate() {
  const setMode = useStore((s) => s.setMode);

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.6 }}
    >
      <Starfield />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex min-h-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center"
      >
        {/* welcome hero */}
        <motion.div className="relative mb-6 h-28 w-28 sm:h-32 sm:w-32">
          <motion.span
            className="absolute inset-[-6px] rounded-full"
            style={{ background: 'conic-gradient(from 0deg,#22d3ee,#8b5cf6,#fbbf24,#22d3ee)', filter: 'blur(3px)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />
          <span className="absolute inset-0 rounded-full bg-night p-[3px]">
            <img src={profile.avatar} alt={profile.name} className="h-full w-full rounded-full object-cover" />
          </span>
        </motion.div>

        <motion.p className="font-mono text-[11px] tracking-[0.4em] text-cyan">
          👋 WELCOME TO MY PORTFOLIO
        </motion.p>
        <motion.h1 className="mt-3 font-display text-4xl font-bold text-glow sm:text-6xl">
          {profile.name}
        </motion.h1>
        <motion.p className="mt-3 font-mono text-xs tracking-[0.25em] text-muted sm:text-sm">
          {profile.identity.toUpperCase()}
        </motion.p>
        <motion.p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-base">
          {profile.summary}
        </motion.p>

        {/* stats */}
        <motion.div className="mt-7 grid grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-ink/10 bg-panel/40 px-3 py-2">
              <div className="font-display text-xl font-bold text-glow sm:text-2xl">{s.value}</div>
              <div className="font-mono text-[8px] uppercase tracking-wider text-muted sm:text-[9px]">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* choose experience */}
        <motion.p className="mt-12 font-mono text-[11px] tracking-[0.4em] text-muted">
          — CHOOSE HOW TO EXPLORE —
        </motion.p>
        <div className="mt-5 grid w-full gap-4 sm:grid-cols-2">
          {modes.map((m) => (
            <motion.button
              key={m.id}
             
              onClick={() => setMode(m.id)}
              className="glass group relative overflow-hidden rounded-2xl border border-ink/10 p-6 text-left"
              whileHover={{ y: -5, borderColor: m.accent }}
            >
              <span
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40"
                style={{ background: m.accent }}
              />
              <div className="flex items-center justify-between">
                <span className="text-3xl">{m.icon}</span>
                <span
                  className="rounded-full border px-2 py-0.5 font-mono text-[8px] tracking-widest"
                  style={{ borderColor: m.accent, color: m.accent }}
                >
                  {m.tag}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold">{m.title}</h2>
              <p className="mt-1 text-sm text-muted">{m.desc}</p>
              <ul className="mt-3 space-y-1">
                {m.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[12px] text-ink/75">
                    <span style={{ color: m.accent }}>▸</span>
                    {p}
                  </li>
                ))}
              </ul>
              <span
                className="mt-4 inline-block font-mono text-xs tracking-widest transition group-hover:translate-x-1"
                style={{ color: m.accent }}
              >
                ENTER →
              </span>
            </motion.button>
          ))}
        </div>

        {/* quick links */}
        <motion.div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-ink/15 px-4 py-1.5 font-mono text-[11px] text-muted transition hover:border-cyan hover:text-cyan"
          >
            ✉ Email
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/15 px-4 py-1.5 font-mono text-[11px] text-muted transition hover:border-cyan hover:text-cyan"
          >
            ↓ Résumé
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/15 px-4 py-1.5 font-mono text-[11px] text-muted transition hover:border-cyan hover:text-cyan"
          >
            ⧉ GitHub
          </a>
        </motion.div>

        <motion.p className="mt-6 font-mono text-[9px] text-muted/70">
          Magic Console needs camera permission · nothing is recorded or uploaded
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
