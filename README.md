# UniMate. — Product & Download Website

Official landing and download site for **[UniMate](https://github.com/akash0-real/UniMate-web)** — the 100% human-only, verified campus collaboration OS built in Rust.

## Stack

- **Vite + React 19 + TypeScript**
- **Framer Motion** for spring transitions, layout animations, and scroll reveals (with `prefers-reduced-motion` support)
- **UniMate Editorial Brutalist CSS** (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/sections.css`) synced directly with `apps/web/styles.css`
- **GitHub Actions CI & GitHub Pages** (`.github/workflows/ci.yml`, `.github/workflows/deploy.yml`)

## Adding the Product Video Later

1. Drop your walkthrough video (e.g. `unimate-demo.mp4`) into `public/media/`.
2. Set `DEMO_VIDEO_SRC = './media/unimate-demo.mp4'` in `src/data/unimate.ts`.
3. Rebuild and push to `main`.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## License

Proprietary — All Rights Reserved. See [LICENSE](./LICENSE). No open-source license is granted.
