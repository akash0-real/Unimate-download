# UniMate. - Product & Download Website

Official landing page, brand walkthrough showcase, interactive architecture explorer, and download hub for **UniMate** - the human-only, verified campus collaboration OS built in Rust.

## UniMate 3-Repository Ecosystem

UniMate is organized across **three repositories**, and this repository (`Unimate-download`) is one of them:

| Repository | Role |
| :--- | :--- |
| **[`Unimate-download`](https://github.com/akash0-real/Unimate-download)** *(this repo)* | Official product website, brand walkthrough video stage, 2.5D parallax feature story, interactive architecture blueprint, legal/privacy terms, and OS download hub. |
| **[`UniMate-web`](https://github.com/akash0-real/UniMate-web)** *(main application monorepo)* | 3-crate Rust workspace containing the GPU-accelerated Rune native desktop app (`apps/desktop`), Rune WebAssembly PWA (`apps/web`), shared domain crate (`crates/unimate-core`), and Axum 0.8 backend (`backend/`). |
| **[`homebrew-unimate`](https://github.com/akash0-real/homebrew-unimate)** *(releases & installers)* | Public Homebrew tap, GitHub release binaries, SHA-256 checksums, and one-line installer scripts (`install.sh`, `install.ps1`) linked by the download cards on this site. |

## Architecture Summary (Synced with `UniMate-web`)

- **Clients (`apps/desktop` & `apps/web`):** Shared Rust + Rune `AppSpec` UI running natively on Linux/macOS/Windows via Tokio + `Waker` (with native OS notifications and `crash.log` panic hook) and compiled to `wasm32-unknown-unknown` + `wasm-bindgen` (WebGPU / CPU canvas, pre-compressed Brotli/Gzip) served at `/web/`.
- **Shared Core (`crates/unimate-core`):** Strongly typed `camelCase` Serde models, `.edu` / `.edu.in` / `.ac.in` and 6-digit OTP validation, `UniMateClient` (`reqwest` + `rustls-tls`), and local `SessionStore`.
- **Backend (`backend/` - `unimate-server`):** Axum `0.8` REST + SSE server with Argon2id password hashing, 7-day HS256 JWTs with `token_version` server-side revocation, `campus_domain` isolation on every query, sliding-window rate limiters, 4-connection SQLite WAL pool (`Db::run_blocking` via `spawn_blocking` + scheduled `VACUUM INTO` snapshots), optional `PgScaleLayer` (`sqlx` GIN FTS + `LISTEN/NOTIFY`), S3/R2 SigV4 + HMAC local avatar vault, `/healthz`, and Prometheus `/metrics`.

## Website Stack

- **Vite + React 19 + TypeScript**
- **Framer Motion + CSS Scroll-Driven Animations** for 3-plane 2.5D parallax stages, expanding cinema video monolith, and accessible `prefers-reduced-motion` / Pause Motion support
- **UniMate Editorial Brutalist CSS** (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/sections.css`) using `Bricolage Grotesque`, `IBM Plex Sans`, and `IBM Plex Mono`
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

This website repository (`Unimate-download`) is licensed under the **MIT License**. See [LICENSE](./LICENSE).
