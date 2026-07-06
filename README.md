# Krishna Singhal — 3D Portfolio

An interactive, 3D personal portfolio for **Krishna Singhal** — Software Engineer specializing in
**Agentic AI** and **Cloud Computing**.

Built with **React 19 + Vite**, real **WebGL 3D** via **React Three Fiber / three.js**,
**Framer Motion** animations, and **Tailwind CSS v4**.

## Highlights

- 🧊 Real WebGL 3D background scene (floating crystals, particles, pointer parallax) + a 3D hero centerpiece
- 🤖 Flagship **Agentic AI** expertise section (LangGraph, AutoGen, MCP, Claude API)
- ☁️ Flagship **Cloud Computing** expertise section (Docker, Kubernetes, CI/CD)
- 💼 Real projects pulled from GitHub, each linking to its repository
- 🎓 Certificates gallery, experience timeline, education, resume preview + download
- ♿ Graceful fallback: if a device has no WebGL, the site degrades to a styled background (no white screen)

## Local development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Deploying to Netlify

This repo is Netlify-ready. Two options:

**A. Connect the Git repo (recommended)**
1. Push this project to GitHub.
2. In Netlify: *Add new site → Import an existing project* → pick the repo.
3. Netlify auto-detects the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

**B. Drag & drop**
1. Run `npm run build`.
2. Drag the generated `dist/` folder onto the Netlify dashboard.

SPA routing and long-term asset caching are already configured via `netlify.toml`
and `public/_redirects`.

## Tech stack

React 19 · Vite 8 · three.js · @react-three/fiber · @react-three/drei ·
Framer Motion · Tailwind CSS v4

---
Designed & built by Krishna Singhal.
