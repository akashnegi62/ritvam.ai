# ritvam/ai

Landing page for **Ritvam** (THQ.Digital's enterprise AI governance plane), built with React, TypeScript, Vite, and Tailwind CSS v4.

## Approach

- **Editorial Dual-Theme System (`src/index.css`)**: Built around high-contrast dark (`#121213` carbon / `#efeee8` bone) and light (`#ebe9e3` warm paper / `#141415` ink) surfaces with `#bccf3f` lime pixel accents (`#56610f` on light backgrounds to preserve contrast). Section polarity inversions (`.surface-inverted`) use scoped CSS custom properties rather than duplicating component styles, with user preference persisted in `localStorage`.
- **Modular Single-Page Architecture (`src/pages/LandingPage.tsx`)**: Organizes the product story into six focused bands—Hero, Control at the Centre (08 capabilities), Design Principles, Shadow AI problem breakdown, Beta Access / Demo Request, and FAQs—backed by typed copy in `src/data/ritvamData.ts`.
- **Lightweight Interactive Visuals**:
  - `GovernanceSlitCanvas`: Procedural 2D `<canvas>` slit-tear field driven by pointer velocity and hero scroll progress, with `prefers-reduced-motion` support.
  - `GovernanceFieldCanvas`: Interactive **Shadow AI vs. With Ritvam** event inspector (`EV.01`–`EV.04`) showing policy enforcement outcomes without external charting libraries.
- **Dual-Mode Lead Form (`#access`)**: Toggles between **Join Waiting List** (multi-select app checkboxes) and **Request Demo** (phone number and message fields) with client-side validation.

## Trade-offs

- **Client-Only Form Handling**: Waitlist and demo submissions validate and confirm locally in React state instead of posting to a backend API or database. This keeps hosting static and zero-config, but requires connecting a backend endpoint or webhook before collecting real production leads.
- **Custom 2D Canvas vs. Video / WebGL**: Procedural `<canvas>` rendering eliminates large media payloads and third-party 3D dependencies, at the cost of maintaining custom drawing and resize logic.
- **Typed In-Repo Content vs. Headless CMS**: Storing copy in `src/data/ritvamData.ts` gives strict TypeScript safety and instant rendering, while trading off non-developer editing via a CMS.
- **Zero-Sound, Reduced-Dependency UI**: Web Audio synthesis was removed to keep interactions quiet and deterministic, and unused exploration components from earlier iterations remain unmounted in `src/` (excluded from the production bundle by Vite tree-shaking, though worth pruning before long-term maintenance).

## Development

```bash
npm install
npm run dev     # Starts dev server on port 3000
npm run lint    # Type-checks with tsc --noEmit
npm run build   # Builds production bundle to dist/
