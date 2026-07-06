# Portfolio — Implementation Plan & Design Document
**Owner:** Krishna Singhal — Software Engineer / CSE Undergraduate
**Version:** 1.0 (fresh design — supersedes any prior build)
**Goal:** A minimal, cinematic 3D portfolio where the landing view shows almost nothing, and *every* detail is revealed progressively through hover and click micro-interactions.

---

## 1. Design Philosophy

> **"Minimal at rest, alive on touch."**

The core interaction principle: **information on demand**. The visitor should feel like they are *exploring* a system rather than *reading* a résumé. Nothing is dumped on screen. Detail is earned through interaction.

Three rules that govern every decision:

1. **Restraint first** — the landing screen shows only: name, one-line identity, and a single 3D focal object. No paragraphs, no walls of text.
2. **Reward on interaction** — hover = *preview* (light animation, hint of depth). Click = *commitment* (full expansion, detailed content, orchestrated motion).
3. **One coherent world** — all sections live in the same visual universe (shared lighting, palette, motion language), so navigation feels like moving *through* a space, not clicking between pages.

### The Metaphor: "The Kernel"
Krishna's strengths are **systems + agentic AI**. The portfolio is themed as a *living operating system / neural core*:
- The hero is a **central 3D core** (a soft, rotating geometric/particle object — think a glowing processor or neural node).
- Around it, sections orbit as **nodes** (About, Projects, Experience, Skills, Contact).
- Hovering a node = the system "highlights a process." Clicking = the system "opens the process" and expands it into a detailed panel.

This ties directly to the CPU Scheduler, Agentic AI, and systems background — the medium *is* the message.

---

## 2. Visual Language

| Element | Specification |
|---|---|
| **Palette** | Deep space base `#0A0A0F` → `#12121A`. Accent: electric cyan `#22D3EE`, violet `#8B5CF6`. Signal/CTA: warm amber `#FBBF24`. Text: `#E5E7EB` / muted `#8B8B9A`. |
| **Mood** | Dark, cinematic, high-contrast, glass-morphism panels with subtle backdrop blur. |
| **Typography** | Display: `Space Grotesk` / `Sora` (geometric, techy). Body: `Inter`. Mono accents: `JetBrains Mono` for code/labels. |
| **Depth** | Real 3D (WebGL) for the hero + parallax layers everywhere else. Everything casts soft shadow / bloom. |
| **Grain & glow** | Subtle film grain overlay + selective bloom on emissive objects to avoid the "flat CSS" look. |
| **Motion signature** | Ease: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for entrances; spring physics for interactive elements. Nothing linear. |

---

## 3. Tech Stack

Chosen for 3D + fluid animation + maintainability. Modern, industry-relevant (also a talking point in interviews).

| Layer | Choice | Why |
|---|---|---|
| Framework | **React 19 + Vite** | Fast, component-driven, huge ecosystem. |
| 3D engine | **Three.js** via **@react-three/fiber** + **@react-three/drei** | Declarative 3D in React; drei gives ready helpers (Float, Environment, MeshTransmissionMaterial). |
| Animation | **Framer Motion** (UI/layout) + **GSAP** (timeline choreography & scroll) | Framer for React-native gestures/layout; GSAP for complex sequenced reveals + ScrollTrigger. |
| Styling | **Tailwind CSS v4** | Rapid, consistent, tokenized design system. |
| Post-processing | **@react-three/postprocessing** | Bloom, depth-of-field, vignette, chromatic aberration. |
| Scroll | **Lenis** | Buttery smooth inertial scroll that syncs with GSAP. |
| State | React Context + Zustand (light) | Track "active node", modal state, reduced-motion. |
| Deploy | **Netlify / Vercel** | Zero-config, instant previews. |

> **Note:** GSAP + Lenis + postprocessing are the key *additions* vs. a basic setup — they are what elevate it from "nice" to "wow."

---

## 4. Information Architecture (the actual content)

Data sourced from résumé. Structured as JSON so content is decoupled from presentation (`src/data/portfolio.js`).

```
Landing (minimal)
 ├─ Name: Krishna Singhal
 ├─ Identity: "Software Engineer · Systems & Agentic AI"
 └─ 3D Core + 5 orbiting nodes

Nodes (revealed on interaction):
 1. ABOUT      → summary, education (LPU, B.Tech CSE, CGPA 7.50), location
 2. PROJECTS   → 3 detailed cards:
       • CPU Scheduling Simulator (Java) — FCFS/SJF/Priority/RR, benchmarking
       • Money & Finance App (Flutter/Dart) — cross-platform, 10+ categories
       • Uttarakhand Employment Dashboard (Power BI/SQL/DAX) — 20+ measures
 3. SKILLS     → C++, Java, C, Python, JS, SQL / DS-Algo, OOP, OS, DBMS, Networks, Cloud
                 / Git, Docker, K8s, Flutter, LangGraph, AutoGen, MCP
 4. EXPERIENCE → CTO Microsoft Achievers Club, CFO Sanguine Club
 5. CERTS+CONTACT → NPTEL Cloud, Agentic AI, GenAI, Networking + email/LinkedIn/GitHub
```

---

## 5. Interaction & Animation Spec (the heart of this doc)

Every interactive element has **three states**: `rest` → `hover (preview)` → `active (click/expand)`.

### 5.1 Landing / Hero
- **On load:** dark screen. Particles converge from edges to form the central core (GSAP timeline, ~1.8s). Name types in (staggered letters, `react-type-animation` or Framer stagger). Nodes fade + drift into orbit.
- **Idle:** core slowly rotates + breathes (scale 1.0↔1.02 sine). Particles drift. Uses `drei/Float`.
- **Cursor:** a custom glowing cursor; the core subtly follows cursor (parallax lookAt) — feels responsive/alive.

### 5.2 Orbiting Nodes (minimal → detail)
| State | Behavior |
|---|---|
| **Rest** | Small glowing sphere + one-word label (e.g. "PROJECTS"). Nothing else. |
| **Hover (preview)** | Node scales up 1.3×, emissive glow intensifies, a **thin tooltip line** draws out revealing a teaser (e.g. "3 builds →"). Sibling nodes dim to 40% (focus). Magnetic pull toward cursor. Sound tick (optional, muted by default). |
| **Click (commit)** | Node expands: it "flies" to center and morphs into a **detail panel** using Framer Motion `layoutId` (shared-element transition). Background core blurs + recedes (depth-of-field kicks in). Panel content staggers in line-by-line. |

### 5.3 Project Cards (the deepest detail layer)
On the Projects panel, each project is a card. This is where the "click reveals rich animation" shines:
- **Rest:** title + tech stack chips + 1-line hook only.
- **Hover:** 3D tilt (react-parallax-tilt / custom `rotateX/rotateY` from pointer), a **spotlight gradient** follows cursor, tech chips lift with stagger, a mini animated diagram teases (e.g. for the CPU scheduler, 4 tiny process bars animate a Gantt chart preview).
- **Click:** card expands full-screen (`layoutId` morph). Reveals:
  - Animated **Gantt/timeline visualization** for the scheduler (bars fill left-to-right, algorithm switch morphs the chart).
  - For the Finance app: an animated **spending donut chart** that draws itself + phone mockup with parallax.
  - For the dashboard: **KPI counters** that count up + slicer animation.
  - Bullet points reveal on scroll (GSAP ScrollTrigger, fade + slide).

### 5.4 Skills
- **Rest:** category headers only.
- **Hover a category:** skill pills spring out radially (physics stagger).
- Optional 3D: a rotating **skill sphere** (drei) — words orbit a sphere; hover a word highlights + it grows.

### 5.5 Experience / Timeline
- Vertical timeline; each entry a node on a glowing line.
- Scroll draws the line (GSAP `drawSVG` effect); entries slide in alternating sides.
- Hover an entry: expands to show bullet achievements with number counters (e.g. "~20% expenses ↓", "30+ students").

### 5.6 Global motion details
- **Page/section transitions:** Lenis smooth scroll; sections cross-fade with slight scale.
- **Scroll-linked camera:** the 3D core's rotation/position ties to scroll progress (feels like moving through the scene).
- **Cursor-reactive parallax** on all glass panels.
- **Reduced motion:** `prefers-reduced-motion` → disable heavy 3D animation, keep simple fades. Toggle in UI too.

---

## 6. Component Architecture

```
src/
├─ data/
│   └─ portfolio.js            # ALL content (single source of truth)
├─ three/
│   ├─ Scene.jsx               # <Canvas> root, camera, lights, postprocessing
│   ├─ Core.jsx                # central 3D object (particles/mesh)
│   ├─ OrbitNode.jsx           # a single orbiting node (rest/hover/active)
│   └─ SkillSphere.jsx         # optional word-cloud sphere
├─ components/
│   ├─ Hero.jsx                # name + identity + canvas overlay
│   ├─ CustomCursor.jsx
│   ├─ Panel.jsx               # generic glass detail panel (layoutId morph)
│   ├─ ProjectCard.jsx         # tilt + spotlight + expand
│   ├─ ProjectDetail/          # per-project rich viz
│   │   ├─ GanttViz.jsx        # CPU scheduler animation
│   │   ├─ SpendDonut.jsx      # finance app
│   │   └─ KpiCounters.jsx     # dashboard
│   ├─ SkillsGrid.jsx
│   ├─ Timeline.jsx            # experience
│   ├─ Certs.jsx
│   └─ Contact.jsx
├─ hooks/
│   ├─ usePointer.js           # normalized cursor for parallax
│   ├─ useReducedMotion.js
│   └─ useLenis.js
├─ lib/
│   ├─ motion.js               # shared framer variants / easings
│   └─ gsap.js                 # gsap + ScrollTrigger + Lenis wiring
├─ styles/                     # tailwind tokens, grain overlay
├─ App.jsx
└─ main.jsx
```

**Key pattern:** content-driven. Adding a project = adding an object to `portfolio.js`. Presentation components read from data — no hardcoded copy in JSX.

---

## 7. Performance & Quality Budget

3D + animation can tank performance. Guardrails:

- **Target:** 60fps desktop, ≥30fps mid mobile. Lighthouse ≥ 90 performance.
- **Instancing** for particles; cap particle count (~2–4k desktop, ~800 mobile).
- **Lazy-load** heavy 3D + project detail viz (React.lazy + Suspense).
- **Adaptive quality:** drei `<PerformanceMonitor>` — drop DPR / bloom on weak GPUs.
- **Mobile fallback:** on small screens, replace orbiting-nodes-in-3D with a **stacked minimal card layout** that keeps the reveal-on-tap interaction but drops the WebGL orbit. (Design mobile as first-class, not an afterthought.)
- **Preload** fonts + critical assets; compress résumé PDF.
- **A11y:** keyboard-navigable nodes (Tab/Enter to expand), focus rings, ARIA labels, contrast ≥ 4.5:1 for text, reduced-motion path.

---

## 8. Phased Build Plan

Each phase is shippable/reviewable. Estimated for a focused solo build.

| Phase | Deliverable | Scope |
|---|---|---|
| **0 — Foundation** | Clean Vite+React+Tailwind, tokens, `portfolio.js`, Lenis smooth scroll, layout shell | ~0.5 day |
| **1 — Static minimal** | Landing with name/identity, static nodes, glass panels, responsive layout, content wired from data | ~1 day |
| **2 — 3D core** | R3F canvas, particle/mesh core, lighting, postprocessing (bloom/vignette), load animation | ~1.5 days |
| **3 — Node interactions** | Orbit nodes, hover preview (glow/dim/tooltip), click→panel `layoutId` morph, depth-of-field | ~1.5 days |
| **4 — Rich project detail** | Tilt cards, spotlight, GanttViz + SpendDonut + KpiCounters animations, scroll reveals | ~2 days |
| **5 — Skills/Timeline/Certs/Contact** | Skill sphere/pills, drawn timeline with counters, certs, contact + resume download | ~1.5 days |
| **6 — Polish** | Custom cursor, grain, sound (optional), reduced-motion, mobile fallback, a11y pass | ~1 day |
| **7 — Perf + deploy** | Lighthouse tuning, lazy-loading, meta/OG tags, SEO, Netlify/Vercel deploy, custom domain | ~0.5 day |

**Total:** ~9–10 focused days. Phases 0–3 give a striking, demo-able MVP by day ~4.

---

## 9. Signature "Wow" Moments (what people will remember)

1. **The boot sequence** — particles assembling into the core on load.
2. **Node → panel morph** — the clicked node physically becomes the detail panel (shared-element transition), not a jarring page swap.
3. **The animated CPU Gantt chart** — switching algorithms (FCFS→RR) re-choreographs the bars in real time. Directly showcases the actual project.
4. **Cursor-alive core** — the 3D object subtly tracks the cursor, making the whole page feel sentient.
5. **Scroll-drawn timeline** with count-up metrics.

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| 3D hurts mobile perf | Dedicated mobile fallback (§7); adaptive DPR. |
| Over-animation feels gimmicky | Restraint rule (§1); every motion has a *reason*; reduced-motion toggle. |
| Content buried behind interaction (bad UX/SEO) | All content also in DOM (crawlable); clear affordances; a "reveal all" option. |
| Scope creep | Ship MVP at Phase 3; treat Phases 4–6 as enhancement layers. |

---

## 11. Open Decisions (for next step)

Before implementation, confirm:
1. **Metaphor** — "Kernel/neural core" (proposed) vs. a simpler minimalist look? 
2. **Hero object** — abstract particle core / geometric crystal / neural graph / rotating GPU-like mesh?
3. **Sound** — subtle audio feedback yes/no (off by default either way)?
4. **Palette** — cyan/violet on black (proposed) or another accent?
5. **Scope** — full 9-day build, or MVP (Phases 0–3) first?

---

*Next step: on your confirmation of §11, I'll produce the detailed build kickoff — data schema, design tokens, and Phase 0–1 scaffolding.*
