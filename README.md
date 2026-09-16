# Technology Solar Portfolio

A cinematic React and Three.js portfolio template where visitors travel through a 3D solar system instead of scrolling a conventional page. Each destination represents a technology area, and planet markers open focused project details.

> **Status:** Implemented frontend template with a GitHub Pages deployment workflow. The committed content uses the fictional profile **Jack Thompson** and placeholder project links, so it must be customised before being presented as a personal portfolio.

## Experience

- WebGL solar system rendered with React Three Fiber
- Camera travel between the Sun and technology-themed planets
- Clickable destinations, planet labels, project markers, and detail modals
- Scroll, keyboard, pointer, minimap, and compact navigation controls
- Zustand-managed navigation, selected-project, introduction, and motion state
- Background audio that waits for a browser-accepted user gesture
- Reduced-motion control and automatic `prefers-reduced-motion` handling
- Adaptive particle count and post-processing for reduced-motion or degraded-performance mode
- Screen-reader-readable portfolio content alongside the visual scene
- Responsive layout with mobile simplification

## Architecture

```mermaid
flowchart LR
  Data["src/data/portfolio.ts\nprofile, destinations, projects"] --> Overlay["Overlay.tsx\ncontent, navigation, modals"]
  Data --> Scene["GalaxyCanvas + Experience\nThree.js solar system"]
  Input["wheel, keyboard, pointer, minimap"] --> Store["Zustand galaxy store"]
  Store --> Overlay
  Store --> Camera["CameraRig"]
  Store --> Scene
  Scene --> Performance["adaptive particles, DPR\nand post-processing"]
  Workflow["GitHub Actions"] --> Build["TypeScript + Vite build"]
  Build --> Pages["GitHub Pages artifact"]
```

Portfolio records in `src/data/portfolio.ts` feed both the readable interface and the 3D destinations. Navigation inputs update the shared store, which coordinates the camera, selected destination, modals, and accessibility controls.

## Tech Stack

- React 18, TypeScript, and Vite
- React Three Fiber, Three.js, and Drei
- React Postprocessing
- Framer Motion and GSAP
- Zustand
- GitHub Actions and GitHub Pages

## Run Locally

```powershell
git clone https://github.com/Hrithik028/technology-solar-portfolio.git
cd technology-solar-portfolio
npm ci
npm run dev
```

The development server runs at `http://127.0.0.1:5173`.

Production build and preview:

```powershell
npm run build
npm run preview
```

The preview server runs at `http://127.0.0.1:4173`.

## Customise the Template

Edit `src/data/portfolio.ts` to replace:

- profile name, roles, location, summary, contact links, and resume URL
- destination labels, descriptions, tags, and highlights
- project names, summaries, stacks, features, challenges, source links, and demos

The current `github.com/example-user/...` links and `Demo placeholder` values are intentionally non-production. Replace or remove them before deployment. Leave `resumeUrl` empty to keep resume actions hidden.

The page title and description are separate from the portfolio data. Update `index.html` when replacing the Jack Thompson template identity.

## Deployment

`.github/workflows/deploy.yml` runs on pushes to `main` or `master` and on manual dispatch. It installs dependencies with Node.js 20, builds the app, uploads `dist`, and deploys the artifact through GitHub Pages.

`vite.config.ts` derives the repository name during GitHub Actions and uses it as the Vite base path for a project-site deployment. The workflow is implemented, but this README review did not verify a successful public deployment.

## Verification

```powershell
npm run build
```

The build script runs `tsc` before `vite build`. There is currently no separate lint or automated test script in `package.json`.

## Screenshots

No screenshot is committed. Capture the customised build only after replacing the fictional profile, placeholder links, and avatar placeholder.

## Project Structure

```text
src/canvas/               Three.js canvas and post-processing composition
src/components/ui/        Overlay, navigation, readable content, modals
src/data/portfolio.ts     Template profile, destinations, and projects
src/galaxy/               Camera, star field, orbits, and navigation geometry
src/planets/              Planet rendering, labels, and project markers
src/store/galaxyStore.ts  Shared navigation and UI state
src/hooks/                Audio and keyboard/wheel interaction hooks
.github/workflows/        GitHub Pages build and deployment
```

## Limitations

- WebGL quality and frame rate vary by GPU, browser, viewport, and power mode.
- Reduced-motion mode still renders the 3D scene, although it reduces animation and visual effects.
- The profile avatar is a placeholder and the resume URL is empty.
- Current project links, demo labels, biography, and contact details are fictional template content.
- Contact actions are outbound links rather than a server-backed form.
- There is no automated test suite or lint script.

## Future Improvements

- Replace the fictional records with audited portfolio content and working links
- Add component and interaction tests for navigation, modals, and reduced-motion state
- Add a static fallback for browsers without WebGL
- Commit representative desktop and mobile screenshots after customisation
