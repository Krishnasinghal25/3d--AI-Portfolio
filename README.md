# 🧊 3D AI Portfolio — Krishna Singhal

An interactive portfolio with **two completely different ways to explore it**, chosen from a welcome screen:

- 🖱 **Cursor mode** — a full, polished scrolling website (projects, skills, experience, certificates, résumé).
- ✋ **Magic Console** — the same content as a **3D spatial experience you control with hand gestures** through your webcam. No mouse, no keyboard.

Built with **React 19 + Vite**, real **WebGL** via **three.js / React Three Fiber**, **Framer Motion**, and **Tailwind CSS v4**. Hand tracking runs fully **on-device** with **MediaPipe** — no video ever leaves the browser.

> **Live demo:** _add your Netlify URL here once deployed_

---

## ✨ Highlights

### 🖱 Cursor mode — the classic site
- Animated hero, tech marquee, "What I do" pillars, and a **"Currently"** panel
- **Projects** with live mini-visualizations — an animated **CPU-scheduling Gantt chart**, a self-drawing **spending donut**, and **count-up KPI** tiles
- **Skills** with animated proficiency bars, relevant coursework, and engineering practices
- **Experience** timeline with animated metrics, **clickable certificates**, and one-click résumé download
- Smooth scroll (Lenis), scroll-progress bar, section-aware nav, back-to-top

### ✋ Magic Console — gesture-controlled 3D
Control a living particle core and its orbiting satellites with your hand:

| Gesture | Action |
| --- | --- |
| ☝️ **1 finger** | Navigate — aim at a node, **hold to open** it |
| ✌️ **2 fingers** | **Scroll** an open panel |
| 🖐️ **Open hand** | **Expand** the particle sphere outward |
| ✊ **Fist** | **Reform** it into a complete sphere |
| 🤚 **Move palm** | **Rotate** the whole system in any state |

A live on-screen guide shows the detected gesture, finger count, and an openness meter.

### Everywhere
- 🧠 Real-time **MediaPipe hand landmarking** (joint-angle detection, GPU with CPU fallback) — processed locally, nothing recorded or uploaded
- ♿ **Error boundary** around WebGL — a device without a GPU degrades to a static starfield instead of a blank page
- 📱 Responsive, `prefers-reduced-motion` aware

---

## 🛠 Tech stack

**React 19** · **Vite 8** · **three.js** · **@react-three/fiber** · **@react-three/drei** · **@react-three/postprocessing** · **Framer Motion** · **GSAP** · **Lenis** · **Zustand** · **@mediapipe/tasks-vision** · **Tailwind CSS v4**

All content is driven from a single source of truth: [`src/data/portfolio.js`](src/data/portfolio.js).

```
src/
├─ data/portfolio.js      # all content (edit this to update the site)
├─ components/            # shared UI (EntryGate, OrbitNodes, Panel, ...)
├─ cursor/                # Cursor-mode scrolling site
├─ console/               # Magic Console + gesture engine
├─ three/                 # WebGL scene, particle core, satellites
├─ hooks/                 # useHandGestures, useLenis, ...
└─ lib/                   # shared geometry + motion helpers
```

---

## 🚀 Local development

```bash
npm install
npm run dev       # dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

> **Magic Console** needs a webcam and a **secure context** (`localhost` in dev, HTTPS in production). Camera permission is requested only when you choose that mode.

---

## ☁️ Deploy to Netlify

This repo is Netlify-ready — settings come from [`netlify.toml`](netlify.toml).

1. **[app.netlify.com](https://app.netlify.com)** → *Add new site → Import an existing project*
2. Connect GitHub and pick **`3d--AI-Portfolio`**
3. Netlify auto-detects: build `npm run build`, publish `dist` → **Deploy**

SPA routing, asset caching, and security headers are pre-configured. Camera/gestures work automatically over Netlify's HTTPS.

---

## 👤 Author

**Krishna Singhal** — Software Engineer · Systems & Agentic AI

[GitHub](https://github.com/Krishnasinghal25) · [LinkedIn](https://www.linkedin.com/in/krishnasinghal25/) · krishnasinghal096@gmail.com
