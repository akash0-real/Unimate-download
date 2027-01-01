export const CREATOR_GITHUB_URL = 'https://github.com/akash0-real';
export const UNIMATE_REPO_URL = 'https://github.com/akash0-real/homebrew-unimate';
export const UNIMATE_RELEASES_URL = `${UNIMATE_REPO_URL}/releases/latest`;
export const UNIMATE_RAW_URL = 'https://raw.githubusercontent.com/akash0-real/homebrew-unimate/main';
export const UNIMATE_VERSION = 'v0.1.2';

/**
 * Set this to './media/unimate-demo.mp4' (or any hosted video URL)
 * once your walkthrough recording is ready. When empty, the widescreen
 * Video Stage renders a clean blank placeholder ready for drop-in.
 */
export const DEMO_VIDEO_SRC = './media/unimate-demo.mp4';

export interface WorkflowShot {
  id: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  tint: 'surface' | 'sage' | 'sand' | 'terracotta';
}

export const WORKFLOW_SHOTS: WorkflowShot[] = [
  {
    id: 'home',
    label: 'Home pulse',
    title: 'Active desks, requests, and unread DMs on open.',
    summary:
      'Opens directly to live campus activity: Study Tables in session, pending connection requests, and unread threads scoped to your college domain.',
    detail: 'Real-time Server-Sent Events keep the home view current without polling.',
    image: './screenshots/home.png',
    alt: 'UniMate Home dashboard showing directory card, teams card, pending connections, and quick actions',
    tint: 'surface',
  },
  {
    id: 'study-table',
    label: 'Study Table',
    title: 'Live co-working desks with shared sprint checklists.',
    summary:
      'Join Silent Co-Work or Open-to-Pair desks in cohort rooms and personal circles, with a shared task checklist and focused desk chat.',
    detail: 'Ephemeral desks expire cleanly when the sprint timer ends.',
    image: './screenshots/study-table.png',
    alt: 'UniMate Study Table view displaying active co-working desks with duration, mode, and Join Desk actions',
    tint: 'sage',
  },
  {
    id: 'unblock',
    label: '15m Unblock',
    title: 'Structured debugging sprints routed to classmates who know the stack.',
    summary:
      'Post what you are trying to do, what broke, and a short snippet. Wave routing sends calm opt-in pings to peers with matching skills.',
    detail: 'Includes a shared scratchpad and anti-spam helper caps.',
    image: './screenshots/unblock.png',
    alt: 'UniMate Unblock Cards queue showing structured 15m and 30m debugging cards with Claim & Help buttons',
    tint: 'sand',
  },
  {
    id: 'teams',
    label: 'Teams & Ship Rooms',
    title: 'Recruit campus teammates and ship with peer proof.',
    summary:
      'Spin up hackathon, research, or side-project posts with private Ship Rooms, shared milestones, and mutual ship confirmations.',
    detail: 'Peer skill vouches require completed Unblock or Ship Room proof trails.',
    image: './screenshots/teams.png',
    alt: 'UniMate Teams & Projects discovery board showing study groups and robotics project recruitment cards',
    tint: 'terracotta',
  },
  {
    id: 'directory',
    label: 'College Directory',
    title: 'Search verified classmates by branch, year, or skill.',
    summary:
      'Filter students across your campus while honoring public and connections-only privacy boundaries on every Campus Card.',
    detail: 'Only students verified under your college domain appear in search.',
    image: './screenshots/directory.png',
    alt: 'UniMate College Directory search interface listing classmates with skill pills and Connect buttons',
    tint: 'surface',
  },
  {
    id: 'messages',
    label: 'Direct Messages',
    title: 'Split-pane inbox pushed over Server-Sent Events.',
    summary:
      'Messages arrive immediately across desktop and mobile PWA sessions with cursor-paged history and native OS notifications.',
    detail: 'Inspect a peer Campus Card directly from any active conversation.',
    image: './screenshots/messages.png',
    alt: 'UniMate split-pane Direct Messages view with conversation list on the left and active chat thread on the right',
    tint: 'sage',
  },
  {
    id: 'auth',
    label: 'Verified Auth',
    title: 'College email OTP with server-side session revocation.',
    summary:
      'Restricted to .edu, .edu.in, and .ac.in domains with 6-digit email OTP, Argon2id password hashing, and revocable JWT sessions.',
    detail: 'Per-IP and per-email sliding-window rate limits guard auth routes.',
    image: './screenshots/auth.png',
    alt: 'UniMate verified college email sign-in screen',
    tint: 'sand',
  },
  {
    id: 'campus-card',
    label: 'My Campus Card',
    title: 'Curated skills backed by real campus collaboration.',
    summary:
      'Display verified skill badges earned from unblocks and shipped projects, manage contact links, and revoke active sessions.',
    detail: 'Anti-gaming 3/week vouch cap prevents mutual endorsement farming.',
    image: './screenshots/campus-card.png',
    alt: 'UniMate My Campus Card profile editor with skills, verified badges, and security controls',
    tint: 'terracotta',
  },
];

export interface Pillar {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  tint: 'surface' | 'sage' | 'terracotta';
}

export const ARCHITECTURE_PILLARS: Pillar[] = [
  {
    id: 'desktop',
    tag: 'Native Desktop',
    title: 'GPU-accelerated Rust & Rune UI.',
    description:
      'Compiled with Rune AppSpec over a Tokio TaskSpawner and Waker bridge so network calls, avatar caching, and SSE streams never block the UI thread.',
    points: [
      'Linux x86_64, macOS Apple Silicon, and Windows x86_64 binaries',
      'Native OS desktop notifications (mute toggle + cooldown) and crash.log hook',
      'Shared unimate-core domain crate, SessionStore, and camelCase API client',
    ],
    tint: 'surface',
  },
  {
    id: 'pwa',
    tag: 'WebAssembly App',
    title: 'Rune WebAssembly bundle at /web/.',
    description:
      'The exact same Rust and Rune UI compiled to wasm32-unknown-unknown (WebGPU or CPU canvas) with pre-compressed Brotli/Gzip serving and installable PWA support.',
    points: [
      'Browser fetch SSE stream + Rune Waker for live updates with zero polling',
      'Installable on iOS, Android, and desktop browsers with full feature parity',
      'Served directly by Axum with matching editorial tokens and in-app toasts',
    ],
    tint: 'sage',
  },
  {
    id: 'server',
    tag: 'Axum 0.8 Backend',
    title: 'Single binary with SQLite WAL or Postgres.',
    description:
      'Deploy a campus instance with a 4-connection SQLite WAL pool (spawn_blocking + scheduled VACUUM INTO snapshots), or scale out with PgScaleLayer LISTEN/NOTIFY.',
    points: [
      'Argon2id hashing, token_version JWT revocation, sliding-window rate limits, CSP/HSTS',
      'S3 or Cloudflare R2 SigV4 presigned avatars plus HMAC local vault & magic-byte checks',
      'Docker Compose, /healthz deep readiness probe, Prometheus /metrics, and JSON tracing',
    ],
    tint: 'terracotta',
  },
];

export type PlatformKey = 'linux' | 'macos' | 'windows';

export interface DownloadTarget {
  id: PlatformKey;
  name: string;
  arch: string;
  archive: string;
  checksum: string;
  downloadUrl: string;
  checksumUrl: string;
  includes: string;
  runHint: string;
}

export const DOWNLOAD_TARGETS: DownloadTarget[] = [
  {
    id: 'linux',
    name: 'Linux',
    arch: 'x86_64 (curl | bash or tar.gz)',
    archive: 'unimate-linux-x86_64.tar.gz',
    checksum: 'unimate-linux-x86_64.tar.gz.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-linux-x86_64.tar.gz`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-linux-x86_64.tar.gz.sha256`,
    includes: 'Installs unimate-desktop, unimate-server, and /web/ WebAssembly app with SHA-256 verification.',
    runHint: `curl -fsSL ${UNIMATE_RAW_URL}/install.sh | bash`,
  },
  {
    id: 'macos',
    name: 'macOS',
    arch: 'Apple Silicon aarch64 (Homebrew or tar.gz)',
    archive: 'unimate-macos-aarch64.tar.gz',
    checksum: 'unimate-macos-aarch64.tar.gz.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-macos-aarch64.tar.gz`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-macos-aarch64.tar.gz.sha256`,
    includes: 'Install via Homebrew to avoid Gatekeeper warnings. Bundles desktop, server, and /web/ app.',
    runHint: 'brew tap akash0-real/unimate && brew install unimate',
  },
  {
    id: 'windows',
    name: 'Windows',
    arch: 'x86_64 (PowerShell irm | iex or zip)',
    archive: 'unimate-windows-x86_64.zip',
    checksum: 'unimate-windows-x86_64.zip.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-windows-x86_64.zip`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-windows-x86_64.zip.sha256`,
    includes: 'PowerShell installer verifies SHA-256, adds to PATH, and creates a Start Menu shortcut.',
    runHint: `irm ${UNIMATE_RAW_URL}/install.ps1 | iex`,
  },
];

export function detectUserPlatform(): PlatformKey {
  if (typeof navigator === 'undefined') return 'linux';
  const uaDataPlatform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    '';
  const ua = `${uaDataPlatform} ${navigator.userAgent} ${navigator.platform ?? ''}`.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('win')) return 'windows';
  return 'linux';
}
