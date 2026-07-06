import { motion } from 'framer-motion';
import { profile, certifications } from '../../data/portfolio';
import { stagger, lineUp } from '../../lib/motion';

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
  { label: 'GitHub', href: profile.links.github, value: 'github.com' },
  { label: 'LinkedIn', href: profile.links.linkedin, value: 'linkedin.com' },
  { label: 'Résumé', href: profile.links.resume, value: 'Download PDF' },
];

export default function ContactPanel() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      <motion.h2 variants={lineUp} className="font-display text-2xl font-bold sm:text-3xl">
        Let's build something.
      </motion.h2>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {contactLinks.map((c) => (
          <motion.a
            key={c.label}
            variants={lineUp}
            href={c.href}
            target={c.label === 'Email' ? undefined : '_blank'}
            rel="noreferrer"
            whileHover={{ y: -3, borderColor: '#22d3ee' }}
            className="glass flex items-center justify-between rounded-xl border border-ink/10 px-4 py-3"
          >
            <span className="font-mono text-[11px] tracking-widest text-cyan">
              {c.label.toUpperCase()}
            </span>
            <span className="text-sm text-ink/80">{c.value}</span>
          </motion.a>
        ))}
      </div>

      <motion.div variants={lineUp} className="mt-8 flex items-center justify-between">
        <h3 className="font-mono text-[11px] tracking-[0.3em] text-cyan">
          CERTIFICATIONS · TAP TO OPEN
        </h3>
        <a
          href={profile.links.certificates}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[10px] text-cyan/80 underline hover:text-cyan"
        >
          📂 All on Drive ↗
        </a>
      </motion.div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {certifications.map((c) => {
          const Tag = c.file ? motion.a : motion.div;
          return (
            <Tag
              key={c.name}
              variants={lineUp}
              href={c.file || undefined}
              target={c.file ? '_blank' : undefined}
              rel="noreferrer"
              whileHover={c.file ? { y: -2, borderColor: '#22d3ee' } : {}}
              className={`glass flex items-center justify-between gap-3 rounded-xl border border-ink/10 p-3 ${
                c.file ? 'cursor-pointer' : ''
              }`}
            >
              <div>
                <div className="text-sm leading-snug text-ink/85">{c.name}</div>
                <div className="font-mono text-[11px] text-muted">
                  {c.by} · {c.year}
                  {c.note ? ` · ${c.note}` : ''}
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-cyan">
                {c.file ? 'VIEW ↗' : '—'}
              </span>
            </Tag>
          );
        })}
      </div>
    </motion.div>
  );
}
