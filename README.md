# Technology Solar Portfolio

A cinematic React + Three.js portfolio template where visitors travel through a true-3D solar system instead of scrolling a standard page. Each planet represents a technology area such as AI, cloud, software engineering, analytics, research, resume, and contact.

The current content uses a fictional profile, Jack Thompson, so the project can be cloned and customised without exposing personal information.

## Tech Stack

- React, TypeScript, Vite
- React Three Fiber, Three.js, Drei
- Framer Motion, GSAP
- React Postprocessing
- Zustand
- GitHub Actions and GitHub Pages

## Run Locally

```bash
npm install
npm run dev
```

Production preview:

```bash
npm run build
npm run preview
```

The local preview runs at:

```text
http://127.0.0.1:4173
```

## Customise Content

Portfolio content lives in `src/data/portfolio.ts`.

Update this file to change:

- profile name, roles, location, links, and resume URL
- planet titles, tags, highlights, and descriptions
- project names, summaries, stacks, features, and GitHub links

The rest of the app reads from that data file, so most personalisation does not require editing the 3D scene code.

## Deploy

This repo includes `.github/workflows/deploy.yml` for GitHub Pages. After the project is pushed to GitHub, the workflow builds the Vite app and deploys `dist`.

For project pages, `vite.config.ts` automatically sets the correct base path during GitHub Actions builds.

## Current Features

- WebGL scene rendered with React Three Fiber
- Cinematic camera transitions through solar-system destinations
- Realistic planet-inspired surfaces with surface labels and project markers
- Planet click interactions that open focused information modals
- Scroll, keyboard, click, minimap, and mini-nav navigation
- Framer Motion UI transitions
- Background audio control, reduced-motion control, readable fallback content, and mobile simplification
