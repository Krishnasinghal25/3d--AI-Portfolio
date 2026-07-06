import { lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import EntryGate from './components/EntryGate';
import CustomCursor from './components/CustomCursor';
import { useLenis } from './hooks/useLenis';
import { useStore } from './store';

const CursorSite = lazy(() => import('./cursor/CursorSite'));
const MagicConsole = lazy(() => import('./console/MagicConsole'));

export default function App() {
  const mode = useStore((s) => s.mode);
  useLenis(mode === 'cursor');

  return (
    <div className="grain relative min-h-screen">
      <AnimatePresence mode="wait">
        {mode === 'gate' && <EntryGate key="gate" />}
      </AnimatePresence>

      <Suspense fallback={null}>
        {mode === 'cursor' && <CursorSite />}
        {mode === 'console' && <MagicConsole />}
      </Suspense>

      <CustomCursor />
    </div>
  );
}
