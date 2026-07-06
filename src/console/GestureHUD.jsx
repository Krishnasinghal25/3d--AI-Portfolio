import { useEffect, useRef } from 'react';
import { useStore } from '../store';

const labels = {
  point: '☝️ NAVIGATE',
  select: '🤏 OPEN',
  scroll: '✌️ SCROLL',
  rotate: '🖐️ EXPAND / ROTATE',
  grab: '✊ SPHERE / ROTATE',
  idle: '· IDLE',
  none: '· NO HAND',
};

export default function GestureHUD({ videoRef }) {
  const previewRef = useRef(null);
  const labelRef = useRef(null);
  const dotRef = useRef(null);

  // mirror the same camera stream into the corner preview
  useEffect(() => {
    const src = videoRef.current?.srcObject;
    if (src && previewRef.current) previewRef.current.srcObject = src;
    previewRef.current?.play?.().catch(() => {});
  }, [videoRef]);

  // live label without re-rendering React tree
  useEffect(() => {
    const unsub = useStore.subscribe((s, p) => {
      if (s.gesture === p.gesture) return;
      const g = s.gesture;
      if (labelRef.current)
        labelRef.current.textContent = `${labels[g.name] || labels.none}  ·  ${g.fingers} finger${g.fingers === 1 ? '' : 's'}`;
      if (dotRef.current)
        dotRef.current.style.background = g.active ? '#22d3ee' : '#8b8b9a';
    });
    return () => unsub();
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-[70] flex items-end gap-3">
      <div className="glass overflow-hidden rounded-xl border border-violet/30">
        <video
          ref={previewRef}
          className="h-24 w-32 scale-x-[-1] object-cover opacity-80"
          playsInline
          muted
        />
      </div>
      <div className="glass flex items-center gap-2 rounded-full border border-ink/10 px-3 py-2">
        <span ref={dotRef} className="h-2 w-2 rounded-full bg-muted" />
        <span ref={labelRef} className="font-mono text-[11px] text-ink/85">
          · NO HAND
        </span>
      </div>
    </div>
  );
}
