// Shared Framer Motion variants & easings — one motion language everywhere.

export const easeExpo = [0.16, 1, 0.3, 1];

export const spring = { type: 'spring', stiffness: 260, damping: 26 };

// Staggered container for line-by-line reveals inside panels.
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

export const lineUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeExpo } },
};

export const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeExpo } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

// Backdrop + panel for the node->panel morph.
export const panelBackdrop = {
  hidden: { opacity: 0, backdropFilter: 'blur(0px)' },
  show: { opacity: 1, backdropFilter: 'blur(6px)', transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};
