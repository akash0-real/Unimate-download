export const UNIMATE_REPO_URL = 'https://github.com/akash0-real/UniMate-web';
export const UNIMATE_RELEASES_URL = `${UNIMATE_REPO_URL}/releases/latest`;
export const UNIMATE_VERSION = 'v0.1.0';

/**
 * Set this to './media/unimate-demo.mp4' (or any hosted video URL)
 * once your walkthrough recording is ready. When empty, the widescreen
 * Video Stage renders a clean blank placeholder ready for drop-in.
 */
export const DEMO_VIDEO_SRC = '';

export interface WorkflowShot {
  id: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  tint: 'white' | 'sage' | 'sand' | 'terracotta';
  highlights: string[];
}

export const WORKFLOW_SHOTS: WorkflowShot[] = [
  {
    id: 'home',
    label: 'Home pulse',
    title: 'Your campus pulse in one calm screen.',
    summary:
      'See active Study Tables, incoming connection requests, and unread DMs the moment you open UniMate.',
    detail:
      'Zero algorithmic feeds or campus noise. Everything is scoped strictly to your verified college domain.',
    image: './screenshots/home.png',
    alt: 'UniMate Home dashboard showing directory card, teams card, pending connections, and quick actions',
    tint: 'white',
    highlights: [
      'Verified campus domain isolation',
      'Instant SSE pulse updates',
      'One-click jump to active desks and teams',
    ],
  },
  {
    id: 'study-table',
    label: 'Study Table',
    title: 'Co-work at live desks without noisy calls.',
    summary:
      'Sit at ephemeral Silent Co-Work or Open-to-Pair desks with shared sprint checklists and focused desk chat.',
    detail:
      'Auto-provisioned cohort rooms and personal circles keep sessions purposeful and distraction-free.',
    image: './screenshots/study-table.png',
    alt: 'UniMate Study Table view displaying active co-working desks with duration, mode, and Join Desk actions',
    tint: 'sage',
    highlights: [
      'Silent Co-Work and Open-to-Pair modes',
      'Shared task checklists per session',
      'Cohort rooms and personal circles',
    ],
  },
  {
    id: 'unblock',
    label: '15m Unblock',
    title: 'Get unstuck in 15 minutes flat.',
    summary:
      'Post a structured debugging card with what you tried and what broke. Calm wave-routing pings classmates who know that stack.',
    detail:
      'Includes a shared scratchpad, anti-spam helper caps, and consent-first moderation.',
    image: './screenshots/unblock.png',
    alt: 'UniMate Unblock Cards queue showing structured 15m and 30m debugging cards with Claim & Help buttons',
    tint: 'sand',
    highlights: [
      'Structured trying / broke / snippet format',
      'Anti-spam wave routing to matching skills',
      'Shared scratchpad with peer proof trail',
    ],
  },
  {
    id: 'teams',
    label: 'Teams & Ship Rooms',
    title: 'Form hackathon crews and ship with proof.',
    summary:
      'Recruit verified classmates for hackathons, research, or side projects and collaborate inside private Ship Rooms.',
    detail:
      'Mutual ship confirmations and anti-gaming peer skill vouches turn real collaboration into a verifiable ledger.',
    image: './screenshots/teams.png',
    alt: 'UniMate Teams & Projects discovery board showing study groups and robotics project recruitment cards',
    tint: 'terracotta',
    highlights: [
      'Private Ship Rooms with milestones and chat',
      'Mutual ship confirmations from builders',
      'Peer-verified skill vouches backed by work',
    ],
  },
  {
    id: 'directory',
    label: 'College Directory',
    title: 'Find classmates by branch, year, or skill.',
    summary:
      'Search your verified campus directory while respecting public and connections-only privacy boundaries.',
    detail:
      'Inspect Campus Cards, view verified skill badges, and send connection requests without cold-DM spam.',
    image: './screenshots/directory.png',
    alt: 'UniMate College Directory search interface listing classmates with skill pills and Connect buttons',
    tint: 'white',
    highlights: [
      'Filter by branch, year, and verified skills',
      'Public vs Connections-Only privacy controls',
      'Curated Campus Cards with contact links',
    ],
  },
  {
    id: 'messages',
    label: 'Direct Messages',
    title: 'Real-time DMs with zero polling overhead.',
    summary:
      'Split-pane inbox powered by Server-Sent Events delivers messages and OS desktop notifications immediately.',
    detail:
      'Cursor-paged conversation history stays crisp across native desktop and mobile PWA sessions.',
    image: './screenshots/messages.png',
    alt: 'UniMate split-pane Direct Messages view with conversation list on the left and active chat thread on the right',
    tint: 'sage',
    highlights: [
      'Instant SSE delivery across clients',
      'Native OS desktop notifications',
      'Cursor-paged history and quick card preview',
    ],
  },
  {
    id: 'auth',
    label: 'Verified Auth',
    title: 'Human-only access, locked to your college.',
    summary:
      'Strict .edu, .edu.in, and .ac.in email OTP verification with Argon2id hashing and server-side JWT revocation.',
    detail:
      'No bots, no outsiders, and no AI training on student conversations or campus data.',
    image: './screenshots/auth.png',
    alt: 'UniMate verified college email sign-in screen',
    tint: 'sand',
    highlights: [
      '6-digit college email OTP verification',
      'Argon2id hashing and revocable JWT sessions',
      'Per-IP and per-email rate limits',
    ],
  },
  {
    id: 'campus-card',
    label: 'My Campus Card',
    title: 'Your proof of work, not a social profile.',
    summary:
      'Showcase curated skills, peer-verified badges from real unblocks and shipped projects, and contact links.',
    detail:
      'Manage privacy visibility and session security from one clean card.',
    image: './screenshots/campus-card.png',
    alt: 'UniMate My Campus Card profile editor with skills, verified badges, and security controls',
    tint: 'terracotta',
    highlights: [
      '1-line proof trail for every verified skill',
      '3/week anti-gaming vouch cap',
      'Full privacy and session revocation controls',
    ],
  },
];

export interface Pillar {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  tint: 'white' | 'sage' | 'terracotta';
}

export const ARCHITECTURE_PILLARS: Pillar[] = [
  {
    id: 'desktop',
    tag: 'Native Desktop',
    title: 'Rust & egui at 60+ FPS.',
    description:
      'Built with egui and eframe over a non-blocking Tokio TaskSpawner. Lightweight binary with native OS notifications and local avatar caching.',
    points: [
      'Linux x86_64, macOS Apple Silicon, Windows x86_64',
      'Background Tokio HTTP & SSE bridge',
      'Identical Editorial Brutalist UI across platforms',
    ],
    tint: 'white',
  },
  {
    id: 'pwa',
    tag: 'Web & Mobile PWA',
    title: 'Zero-dependency companion.',
    description:
      'Open the built-in /web/ Progressive Web App on any phone or browser with full feature parity and the same camelCase HTTP & SSE contract.',
    points: [
      'Vanilla ES modules with zero runtime bloat',
      'Installable on iOS, Android, and desktop browsers',
      'Shared design tokens and real-time event stream',
    ],
    tint: 'sage',
  },
  {
    id: 'server',
    tag: 'Self-Hostable Core',
    title: 'Single Axum 0.8 binary.',
    description:
      'Run a complete campus instance on SQLite WAL with scheduled online VACUUM INTO snapshots, or scale horizontally with PostgreSQL LISTEN/NOTIFY.',
    points: [
      'Argon2id, HS256 JWT revocation, CSP & HSTS',
      'S3 / Cloudflare R2 SigV4 or local HMAC media',
      'Docker Compose, /healthz, and Prometheus /metrics',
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
    arch: 'x86_64 · tar.gz',
    archive: 'unimate-linux-x86_64.tar.gz',
    checksum: 'unimate-linux-x86_64.tar.gz.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-linux-x86_64.tar.gz`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-linux-x86_64.tar.gz.sha256`,
    includes: 'unimate-desktop, unimate-server, and /web/ PWA bundle',
    runHint: 'tar -xzf unimate-linux-x86_64.tar.gz && ./unimate-linux-x86_64/unimate-desktop',
  },
  {
    id: 'macos',
    name: 'macOS',
    arch: 'Apple Silicon (aarch64) · tar.gz',
    archive: 'unimate-macos-aarch64.tar.gz',
    checksum: 'unimate-macos-aarch64.tar.gz.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-macos-aarch64.tar.gz`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-macos-aarch64.tar.gz.sha256`,
    includes: 'unimate-desktop, unimate-server, and /web/ PWA bundle',
    runHint: 'tar -xzf unimate-macos-aarch64.tar.gz && ./unimate-macos-aarch64/unimate-desktop',
  },
  {
    id: 'windows',
    name: 'Windows',
    arch: 'x86_64 · zip',
    archive: 'unimate-windows-x86_64.zip',
    checksum: 'unimate-windows-x86_64.zip.sha256',
    downloadUrl: `${UNIMATE_RELEASES_URL}/download/unimate-windows-x86_64.zip`,
    checksumUrl: `${UNIMATE_RELEASES_URL}/download/unimate-windows-x86_64.zip.sha256`,
    includes: 'unimate-desktop.exe, unimate-server.exe, and /web/ PWA bundle',
    runHint: 'Expand-Archive unimate-windows-x86_64.zip; .\\unimate-windows-x86_64\\unimate-desktop.exe',
  },
];

export function detectUserPlatform(): PlatformKey {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = `${navigator.userAgent} ${navigator.platform ?? ''}`.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('win')) return 'windows';
  return 'linux';
}
