import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  profile,
  stats,
  skills,
  practices,
  projects,
  experience,
  certifications,
  education,
  focus,
  marquee,
  now,
  coursework,
} from '../data/portfolio';
import { useStore } from '../store';
import CursorNav from './CursorNav';
import { CountUp } from './CountUp';
import ErrorBoundary from '../components/ErrorBoundary';
import MiniGantt from '../components/panels/MiniGantt';
import SpendDonut from '../components/panels/SpendDonut';
import KpiCounters from '../components/panels/KpiCounters';

const Scene = lazy(() => import('../three/Scene'));

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function Section({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-24 ${className}`}
    >
      {children}
    </section>
  );
}

function Heading({ index, children }) {
  return (
    <motion.h2
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className="mb-10 flex items-baseline gap-3 font-display text-3xl font-bold sm:text-4xl"
    >
      <span className="font-mono text-sm text-cyan">{index}</span>
      {children}
    </motion.h2>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <Section id="home" className="flex min-h-screen flex-col justify-center">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </ErrorBoundary>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 flex items-center gap-5">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-28 w-28 rounded-full border-2 border-cyan/40 object-cover sm:h-32 sm:w-32"
            style={{ boxShadow: '0 0 34px rgba(34,211,238,0.45)' }}
          />
          <span className="rounded-full border border-cyan/30 px-3 py-1 font-mono text-[11px] tracking-widest text-cyan">
            AVAILABLE FOR INTERNSHIPS
          </span>
        </div>
        <h1 className="font-display text-5xl font-bold leading-tight text-glow sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl font-mono text-sm tracking-[0.2em] text-cyan/90 sm:text-base">
          {profile.identity.toUpperCase()}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-cyan px-6 py-3 font-mono text-sm font-semibold text-[#07070c] transition hover:brightness-110"
          >
            View Projects →
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/20 px-6 py-3 font-mono text-sm transition hover:border-cyan hover:text-cyan"
          >
            ↓ Download Résumé
          </a>
        </div>

        <div className="mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl border border-ink/10 p-4">
              <div className="font-display text-3xl font-bold text-glow">{s.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        SCROLL TO EXPLORE
        <span className="text-cyan">↓</span>
      </motion.div>
    </Section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <Section id="about">
      <Heading index="01">About</Heading>
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-lg leading-relaxed text-ink/85"
        >
          {profile.summary} I care about clean, testable design and enjoy turning
          fuzzy requirements into reliable software — from operating-system
          concepts to cross-platform apps and data tooling.
        </motion.p>
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="font-mono text-[11px] tracking-[0.3em] text-cyan">EDUCATION</h3>
          {education.map((e) => (
            <div key={e.degree} className="border-l-2 border-violet/40 pl-4">
              <div className="font-medium">{e.degree}</div>
              <div className="text-sm text-muted">{e.school}</div>
              <div className="font-mono text-xs text-cyan/80">
                {e.period} · {e.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-ink/10 py-4">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="font-mono text-sm tracking-widest text-muted/70"
          >
            {t} <span className="text-cyan">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------- FOCUS ---------------- */
function Focus() {
  return (
    <Section id="focus">
      <Heading index="02">What I Do</Heading>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="grid gap-5 md:grid-cols-3"
      >
        {focus.map((f) => (
          <motion.div
            key={f.title}
            variants={reveal}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl border border-ink/10 p-6"
          >
            <div className="text-4xl">{f.icon}</div>
            <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {f.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cyan/25 px-2 py-0.5 font-mono text-[10px] text-cyan"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="glass mt-6 rounded-2xl border border-ink/10 p-6"
      >
        <h3 className="font-mono text-[11px] tracking-[0.3em] text-cyan">
          CURRENTLY
        </h3>
        <ul className="mt-3 space-y-2">
          {now.map((n) => (
            <li key={n} className="flex items-center gap-3 text-sm text-ink/85">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
              {n}
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}

/* ---------------- SKILLS ---------------- */
function SkillCard({ cat }) {
  return (
    <motion.div
      variants={reveal}
      className="glass rounded-2xl border border-ink/10 p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">{cat.icon}</span>
        <h3 className="font-display text-lg font-semibold">{cat.group}</h3>
      </div>
      <div className="space-y-3">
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
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function Skills() {
  return (
    <Section id="skills">
      <Heading index="03">Skills</Heading>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="grid gap-5 sm:grid-cols-2"
      >
        {skills.map((c) => (
          <SkillCard key={c.group} cat={c} />
        ))}
      </motion.div>
      <div className="mt-8 flex flex-wrap gap-2">
        {practices.map((p) => (
          <span
            key={p}
            className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs text-muted"
          >
            {p}
          </span>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="mb-3 font-mono text-[11px] tracking-[0.3em] text-cyan">
          RELEVANT COURSEWORK
        </h3>
        <div className="flex flex-wrap gap-2">
          {coursework.map((c) => (
            <span
              key={c}
              className="rounded-full bg-violet/10 px-3 py-1 font-mono text-xs text-violet"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- PROJECTS ---------------- */
function ProjectCard({ p, i }) {
  return (
    <motion.article
      variants={reveal}
      className="glass overflow-hidden rounded-3xl border border-ink/10"
    >
      <div className="grid gap-6 p-7 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-cyan">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="rounded-full border border-violet/30 px-2 py-0.5 font-mono text-[10px] text-violet">
              {p.category}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold">{p.title}</h3>
          <p className="mt-1 font-mono text-xs text-muted">
            {p.period} · {p.role}
          </p>
          <p className="mt-3 text-ink/80">{p.hook}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink/75">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-cyan">▹</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-ink/15 px-2.5 py-0.5 font-mono text-[11px] text-ink/80"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl bg-panel/40 p-5">
          <span className="mb-2 font-mono text-[10px] tracking-widest text-cyan">
            {p.highlight.toUpperCase()}
          </span>
          {p.viz === 'gantt' && <MiniGantt />}
          {p.viz === 'donut' && <SpendDonut />}
          {p.viz === 'kpi' && <KpiCounters />}
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <Section id="projects">
      <Heading index="04">Projects</Heading>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
        className="space-y-6"
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </motion.div>
      <p className="mt-8 text-center font-mono text-xs text-muted">
        More on{' '}
        <a href={profile.links.github} className="text-cyan underline" target="_blank" rel="noreferrer">
          GitHub →
        </a>
      </p>
    </Section>
  );
}

/* ---------------- EXPERIENCE ---------------- */
function Experience() {
  return (
    <Section id="experience">
      <Heading index="05">Experience & Leadership</Heading>
      <div className="space-y-8">
        {experience.map((x) => (
          <motion.div
            key={x.role}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="glass relative rounded-2xl border border-ink/10 p-6 pl-8"
          >
            <span className="absolute left-0 top-6 h-full w-0.5 bg-gradient-to-b from-cyan to-transparent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold">{x.role}</h3>
              <span className="font-mono text-xs text-muted">{x.period}</span>
            </div>
            <div className="text-cyan/80">{x.org}</div>
            <div className="mt-4 flex flex-wrap gap-8">
              {x.metrics.map((m) => (
                <div key={m.label}>
                  <CountUp value={m.value} suffix={m.suffix} />
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
            <ul className="mt-4 space-y-1.5 text-sm text-ink/80">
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
    </Section>
  );
}

/* ---------------- CERTS ---------------- */
function Certs() {
  return (
    <Section id="certs">
      <Heading index="06">Certifications</Heading>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {certifications.map((c) => {
          const Tag = c.file ? motion.a : motion.div;
          return (
            <Tag
              key={c.name}
              variants={reveal}
              href={c.file || undefined}
              target={c.file ? '_blank' : undefined}
              rel="noreferrer"
              whileHover={c.file ? { y: -4, borderColor: '#22d3ee' } : {}}
              className={`glass group flex items-center justify-between rounded-2xl border border-ink/10 p-5 ${
                c.file ? 'cursor-pointer' : ''
              }`}
            >
              <div className="pr-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-violet/30 px-2 py-0.5 font-mono text-[9px] text-violet">
                    {c.tag}
                  </span>
                  {c.note && (
                    <span className="font-mono text-[9px] text-amber">{c.note}</span>
                  )}
                </div>
                <div className="mt-2 font-medium leading-snug text-ink/90">{c.name}</div>
                <div className="font-mono text-xs text-muted">{c.by} · {c.year}</div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-cyan">
                {c.file ? (
                  <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                    VIEW ↗
                  </span>
                ) : (
                  '—'
                )}
              </span>
            </Tag>
          );
        })}
      </motion.div>
      <div className="mt-6 flex flex-col items-center gap-3">
        <a
          href={profile.links.certificates}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-cyan/40 px-5 py-2 font-mono text-xs text-cyan transition hover:bg-cyan/10"
        >
          📂 View all certificates on Google Drive →
        </a>
        <p className="font-mono text-[11px] text-muted">Click any card to open that certificate.</p>
      </div>
    </Section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
    { label: 'GitHub', href: profile.links.github, value: 'github.com' },
    { label: 'LinkedIn', href: profile.links.linkedin, value: 'linkedin.com' },
    { label: 'Résumé', href: profile.links.resume, value: 'Download PDF' },
  ];
  return (
    <Section id="contact" className="text-center">
      <Heading index="07">Let's build something</Heading>
      <p className="mx-auto mb-8 max-w-lg text-muted">
        Open to Software Engineering internships and collaborations. The fastest
        way to reach me is email.
      </p>
      <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
        {links.map((c) => (
          <motion.a
            key={c.label}
            href={c.href}
            target={c.label === 'Email' ? undefined : '_blank'}
            rel="noreferrer"
            whileHover={{ y: -3, borderColor: '#22d3ee' }}
            className="glass flex items-center justify-between rounded-xl border border-ink/10 px-5 py-4 text-left"
          >
            <span className="font-mono text-[11px] tracking-widest text-cyan">
              {c.label.toUpperCase()}
            </span>
            <span className="text-sm text-ink/80">{c.value}</span>
          </motion.a>
        ))}
      </div>
      <p className="mt-16 font-mono text-[10px] tracking-widest text-muted/70">
        © {profile.name.toUpperCase()} · BUILT WITH REACT · THREE.JS · FRAMER MOTION
      </p>
    </Section>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
      style={{ scaleX, background: 'linear-gradient(90deg,#22d3ee,#8b5cf6,#fbbf24)' }}
    />
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="glass fixed bottom-6 right-6 z-[60] grid h-11 w-11 place-items-center rounded-full border border-cyan/30 font-mono text-cyan"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.5 }}
      aria-label="Back to top"
    >
      ↑
    </motion.button>
  );
}

export default function CursorSite() {
  const setMode = useStore((s) => s.setMode);
  return (
    <div className="relative">
      <ScrollProgress />
      <BackToTop />
      <CursorNav onExit={() => setMode('gate')} />
      <Hero />
      <Marquee />
      <About />
      <Focus />
      <Skills />
      <Projects />
      <Experience />
      <Certs />
      <Contact />
    </div>
  );
}
