import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useStore } from '../store';

const letters = profile.name.split('');

export default function Hero() {
  const activePanel = useStore((s) => s.activePanel);

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col items-center pt-[8vh] text-center"
      animate={{ opacity: activePanel ? 0.12 : 1, y: activePanel ? -12 : 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Profile picture with rotating glow ring */}
      <motion.div
        className="relative mb-5 h-32 w-32 sm:h-40 sm:w-40"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="absolute inset-[-6px] rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, #22d3ee, #8b5cf6, #fbbf24, #22d3ee)',
            filter: 'blur(2px)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <span className="absolute inset-0 rounded-full bg-night p-[3px]">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-full w-full rounded-full object-cover"
            loading="eager"
          />
        </span>
        <span
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: '0 0 40px rgba(34,211,238,0.5)' }}
        />
      </motion.div>

      <h1 className="font-display text-4xl font-bold tracking-tight text-glow sm:text-6xl">
        {letters.map((c, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {c === ' ' ? ' ' : c}
          </motion.span>
        ))}
      </h1>
      <motion.p
        className="mt-4 font-mono text-xs tracking-[0.3em] text-muted sm:text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        {profile.identity.toUpperCase()}
      </motion.p>
    </motion.header>
  );
}
