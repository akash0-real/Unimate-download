# UniMate. - Product & Download Website

Official landing page, brand walkthrough showcase, and download hub for **UniMate** - the human-only, verified campus collaboration OS built in Rust.

## UniMate 3-Repository Ecosystem

UniMate is organized across **three repositories**, and this repository (`Unimate-download`) is one of them:

| Repository | Role |
| :--- | :--- |
| **[`Unimate-download`](https://github.com/akash0-real/Unimate-download)** *(this repo)* | Official product website, brand walkthrough video stage, 2.5D parallax feature story, interactive architecture blueprint, legal/privacy terms, and OS download hub. |
| **[`UniMate-web`](https://github.com/akash0-real/UniMate-web)** *(main application monorepo)* | Core Rust workspace containing the native Rune desktop app (`apps/desktop`), Rune WebAssembly PWA (`apps/web`), shared domain crate (`crates/unimate-core`), and Axum 0.8 backend (`backend/`). |
| **[`homebrew-unimate`](https://github.com/akash0-real/homebrew-unimate)** *(releases & installers)* | Public Homebrew tap, GitHub release binaries, SHA-256 checksums, and one-line installer scripts (`install.sh`, `install.ps1`) linked by the download cards on this site. |

## Stack

- **Vite + React 19 + TypeScript**
- **Framer Motion + CSS Scroll-Driven Animations** for 3-plane 2.5D parallax stages, expanding cinema video monolith, and accessible `prefers-reduced-motion` / Pause Motion support
- **UniMate Editorial Brutalist CSS** (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/sections.css`) matched to the native Rune desktop and `/web/` design system
- **GitHub Actions CI & GitHub Pages** (`.github/workflows/ci.yml`, `.github/workflows/deploy.yml`)

## Media & Screenshots

- Product screenshots live in `public/screenshots/` (`home.png`, `study-table.png`, `unblock.png`, `teams.png`, `directory.png`, `messages.png`, `auth.png`, `campus-card.png`).
- The brand walkthrough video lives at `public/media/unimate-demo.mp4` and is configured via `DEMO_VIDEO_SRC` in `src/data/unimate.ts`.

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

Proprietary - All Rights Reserved. See [LICENSE](./LICENSE). No open-source license is granted.
