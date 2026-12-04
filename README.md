# FORM — Tactile Objects

A React-based laboratory for material, motion and physical-feeling digital interfaces. First experience: The Living Desk.

## Run locally

Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The gallery links to the desk and motion playground.

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

## Structure

- `app/`: gallery, experience and motion playground routes.
- `components/objects/`: five prop-driven stationery objects.
- `components/environments/`: object arrangement, drag and navigation.
- `components/controls/`: editable content.
- `lib/motion/`: spring presets and helpers.
- `lib/audio/`: optional synthesized tactile sounds.
- `lib/persistence/`: versioned Zustand local storage.
- `public/assets/`: six WebP assets extracted from the original standalone Living Desk prototype.
- `tests/`: Playwright interaction and persistence tests.

No backend or account required. Desk data stays in browser local storage. Reset restores defaults.

## Initial scope and limitations

This is a first React implementation, not an exact pixel-for-pixel port. Paper curl is an approximation; journal turns are timed CSS 3D surfaces, not a continuous deformable mesh. The selected object retains its state, but returns to its saved overview position. Mobile uses a horizontally scrollable desk. Full pointer-driven bending, improved camera/layout transitions, actual physical audio and 3D experiments are follow-up work. Package installation and browser tests need a network-enabled runner before release; generate and commit the npm lockfile after the first successful install.

Keep Figma as the creative source, and implement motion as reusable React object components. Add GSAP/Three/Rapier only when a specific interaction requires them.
