import { useEffect, useRef } from 'react';
import { useStore } from '../store';

// Persistent left-side guide. Rows light up live with the detected gesture, and
// a readout shows finger count + openness so you can calibrate what's detected.
const rows = [
  { key: '1', g: '☝️', name: '1 finger', desc: 'Navigate · hold on a node to open' },
  { key: '2', g: '✌️', name: '2 fingers', desc: 'Scroll an open panel (up / down)' },
  { key: 'open', g: '🖐️', name: 'Open hand', desc: 'Expand the dots · move to rotate' },
  { key: 'fist', g: '✊', name: 'Fist', desc: 'Reform the sphere · move to rotate' },
  { key: 'x', g: '✕', name: 'Close', desc: 'Tap ✕ or make a fist to close' },
];

// which guide row a detected gesture name maps to
const nameToRow = {
  point: '1',
  select: '1',
  scroll: '2',
  rotate: 'open',
  grab: 'fist',
};

export default function GestureGuide() {
  const rowRefs = useRef({});
  const readout = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const unsub = useStore.subscribe((s, p) => {
      if (s.gesture === p.gesture) return;
      const g = s.gesture;
      const activeRow = g.active ? nameToRow[g.name] : null;
      for (const k of Object.keys(rowRefs.current)) {
        const el = rowRefs.current[k];
        if (!el) continue;
        const on = k === activeRow;
        el.style.borderColor = on ? '#22d3ee' : 'rgba(229,231,235,0.08)';
        el.style.background = on ? 'rgba(34,211,238,0.12)' : 'transparent';
      }
      if (readout.current) {
        readout.current.textContent = g.active
          ? `${g.fingers} finger${g.fingers === 1 ? '' : 's'}${g.pinch ? ' · pinch' : ''}`
          : 'no hand';
      }
      if (bar.current) bar.current.style.width = `${Math.round((g.active ? g.openness : 0) * 100)}%`;
    });
    return () => unsub();
  }, []);

  return (
    <div className="pointer-events-none fixed left-4 top-1/2 z-[60] w-60 -translate-y-1/2">
      <div className="glass rounded-2xl border border-violet/20 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.25em] text-violet">
            GESTURES
          </span>
          <span ref={readout} className="font-mono text-[10px] text-cyan">
            no hand
          </span>
        </div>

        <div className="space-y-1.5">
          {rows.map((r) => (
            <div
              key={r.key}
              ref={(el) => (rowRefs.current[r.key] = el)}
              className="flex items-start gap-2.5 rounded-lg border p-2 transition-colors"
              style={{ borderColor: 'rgba(229,231,235,0.08)' }}
            >
              <span className="text-lg leading-none">{r.g}</span>
              <div>
                <div className="font-mono text-[11px] text-ink/90">{r.name}</div>
                <div className="text-[10px] leading-tight text-muted">{r.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* live openness meter (fist -> sphere, open -> expanded) */}
        <div className="mt-3">
          <div className="mb-1 flex justify-between font-mono text-[9px] text-muted">
            <span>SPHERE</span>
            <span>EXPANDED</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-panel">
            <div
              ref={bar}
              className="h-full rounded-full"
              style={{ width: '0%', background: 'linear-gradient(90deg,#22d3ee,#8b5cf6)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
