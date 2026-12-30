# DeshiStack BD — Agency Portfolio (React + Three.js + GSAP)

Custom-coded, obsidian-and-cyan 3D portfolio built for **DeshiStack BD** with **both** of your WebGL experiences upgraded, unified, and bug-fixed.

## What's Included

- **Home (`#home`)** — Upgraded Vanguard aurora shader + rotating obsidian Fresnel glass spheres (`src/components/canvas/HeroScene.tsx`), masked GSAP word reveal, live `Vector // x, y` readout, accessible **Neon / Frost** toggle, **Why Custom Code** cards, **Included Features** strip, and **Glacier Craft** flagship showcase (`https://www.glacier-craft.fun`).
- **Pricing (`#pricing`)** — Upgraded Nexus Fibonacci network globe (`src/components/canvas/TopologyScene.tsx`) using `THREE.InstancedMesh` (1 draw call instead of 120) and frame-rate-independent `THREE.Clock()`. Hovering or focusing any **Startup Launch Offer** card smoothly morphs the 3D globe's color, glow, and speed.
- **Project Brief Modal** — Pre-fills the selected BDT package + 50% bKash advance summary and generates a copyable order brief for Facebook / Discord / WhatsApp.

## Bugs Fixed From the Original HTML Snippets

1. **HiDPI / Retina vignette bug:** Replaced CSS `width, height` with `renderer.getDrawingBufferSize(uniforms.u_resolution.value)`.
2. **Dead clip-space background math:** Removed redundant FOV/scale math and added `frustumCulled = false` + `renderOrder = -1`.
3. **Invisible sphere rotation:** Passed object-space `vObjPos` into the glass sphere shader so rotation visibly swirls the neon veins.
4. **Stale mouse center after resize:** Normalized pointer coordinates (`[-1, 1]`) on every move event.
5. **Negative z-index stacking trap:** Switched to explicit positive layers (`z-0` canvas, `z-10` overlays, `z-20` UI, `z-50` header).
6. **120 draw calls → 1 draw call:** Rebuilt Fibonacci nodes with `THREE.InstancedMesh`.
7. **Frame-rate-dependent globe speed:** Replaced `time += 1` with `THREE.Clock()` delta/elapsed timing.
8. **CSS transition fighting JS float loop:** Removed `transition-transform duration-75` and staggered badge offsets.
9. **Glow / globe alignment drift:** Used perspective world-unit math + `group.position.clone().project(camera)`.
10. **React lifecycle safety:** Added full `cancelAnimationFrame`, listener removal, `gsap.matchMedia()` reduced-motion guards, and WebGL `.dispose()` cleanup.

## Quick Preview (No Node Needed)

Open `preview.html` directly in Chrome or Edge to preview both Home and Pricing live.

## Run the React + Vite Project

1. Install **Node.js LTS** (if not installed yet): https://nodejs.org/
2. Run:
   ```bash
   npm install
   npm run dev
   ```
3. Customize your real bKash / Discord / WhatsApp / Email info in `src/data/brand.ts`.

## Build & Deploy to Cloudflare Pages

```bash
npm run build
```

Upload the generated `dist/` folder to **Cloudflare Pages** (or connect your Git repo with build command `npm run build` and output directory `dist`).
