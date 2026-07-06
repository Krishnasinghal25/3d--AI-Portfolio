import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { sections, profile } from '../data/portfolio';

export default function CursorNav({ onExit }) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? 'glass border-b border-ink/10' : ''
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={onExit}
          className="flex items-center gap-2 font-display font-bold"
          aria-label="Back to entry"
        >
          <img
            src={profile.avatar}
            alt=""
            className="h-8 w-8 rounded-full border border-cyan/40 object-cover"
          />
          <span className="hidden sm:inline">KS</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rounded-full px-3 py-1.5 font-mono text-xs tracking-wider transition ${
                active === s.id
                  ? 'bg-cyan/15 text-cyan'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-cyan/40 px-4 py-1.5 font-mono text-xs text-cyan transition hover:bg-cyan/10 sm:inline"
          >
            RÉSUMÉ
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="font-mono text-xs text-muted md:hidden"
            aria-label="Menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass grid gap-1 border-t border-ink/10 px-6 py-4 md:hidden">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 font-mono text-sm text-muted"
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
