import { create } from 'zustand';

// Global state: entry mode + panel/hover (Magic Console) + live gesture read-out.
export const useStore = create((set) => ({
  mode: 'gate', // 'gate' | 'cursor' | 'console'
  setMode: (m) => set({ mode: m }),

  // Magic Console panel/orbit state
  activePanel: null,
  hovered: null,
  ready: false,
  open: (id) => set({ activePanel: id }),
  close: () => set({ activePanel: null }),
  setHovered: (id) => set({ hovered: id }),
  setReady: (v) => set({ ready: v }),

  // Live hand-gesture state (Magic Console)
  gesture: {
    active: false, // camera running + hand detected
    fingers: 0, // extended finger count
    x: 0.5, // index-tip normalized x (0..1)
    y: 0.5, // index-tip normalized y
    pinch: false, // thumb+index pinch (select/click)
    openness: 0, // continuous hand openness 0 (fist) .. 1 (open) -> dot expansion
    name: 'none', // human-readable gesture label
  },
  setGesture: (g) => set((s) => ({ gesture: { ...s.gesture, ...g } })),
}));
