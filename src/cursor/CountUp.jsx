import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const [d, setD] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    const u = rounded.on('change', setD);
    return () => {
      c.stop();
      u();
    };
  }, [inView, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.span ref={ref} className="font-display text-3xl font-bold text-glow">
      {d}
      {suffix}
    </motion.span>
  );
}
