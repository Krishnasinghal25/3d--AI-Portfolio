import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useStore } from '../store';
import { panelBackdrop, spring } from '../lib/motion';
import { nodes } from '../data/portfolio';
import AboutPanel from './panels/AboutPanel';
import ProjectsPanel from './panels/ProjectsPanel';
import SkillsPanel from './panels/SkillsPanel';
import ExperiencePanel from './panels/ExperiencePanel';
import ContactPanel from './panels/ContactPanel';

const registry = {
  about: AboutPanel,
  projects: ProjectsPanel,
  skills: SkillsPanel,
  experience: ExperiencePanel,
  contact: ContactPanel,
};

export default function Panel() {
  const { activePanel, close } = useStore();
  const node = nodes.find((n) => n.id === activePanel);
  const Content = activePanel ? registry[activePanel] : null;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <AnimatePresence>
      {activePanel && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-8"
          variants={panelBackdrop}
          initial="hidden"
          animate="show"
          exit="exit"
          onClick={close}
        >
          <motion.section
            layoutId={`node-${activePanel}`}
            role="dialog"
            aria-modal="true"
            aria-label={node?.label}
            data-gesture-scroll
            className="glass relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-7 sm:p-10"
            transition={spring}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.3em] text-cyan">
                {node?.label}
              </span>
              <button
                onClick={close}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-lg text-muted transition hover:border-cyan hover:text-cyan"
              >
                ✕
              </button>
            </div>
            {Content && <Content />}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
