import { useState } from 'react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

type DiagramView = 'blueprint' | 'sequence' | 'invariants';
type FlowId = 'all' | 'auth' | 'sse' | 'media';

interface BlueprintNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  badge: string;
  accent: 'cream' | 'sage' | 'sand' | 'terracotta';
  cratePath: string;
  inspector: string;
}

interface BlueprintWire {
  id: string;
  d: string;
  from: string;
  to: string;
  flows: FlowId[];
  color: 'sage' | 'terracotta' | 'cream';
  dur: string;
  label?: { x: number; y: number; text: string };
}

const NODES: BlueprintNode[] = [
  {
    id: 'desktop',
    x: 34,
    y: 78,
    w: 208,
    h: 94,
    title: 'Native Desktop',
    sub: 'Rune · Tokio',
    badge: '60+ FPS',
    accent: 'cream',
    cratePath: 'apps/desktop',
    inspector:
      'Rune native GUI backed by a multi-threaded Tokio async runtime; mpsc channels and frame wakers keep network calls, avatar decoding, and SSE streams non-blocking.',
  },
  {
    id: 'web',
    x: 34,
    y: 258,
    w: 208,
    h: 94,
    title: 'Rune Web App',
    sub: 'wasm32 · brotli/gzip',
    badge: 'WASM',
    accent: 'sage',
    cratePath: 'apps/web',
    inspector:
      'Same Rust + Rune frontend compiled to WebAssembly and served at /web/ with pre-compressed brotli/gzip assets, lazy-loaded illustrations, and live SSE event stream.',
  },
  {
    id: 'core',
    x: 306,
    y: 162,
    w: 196,
    h: 108,
    title: 'unimate-core',
    sub: 'reqwest · rustls-tls',
    badge: 'SHARED',
    accent: 'sand',
    cratePath: 'crates/unimate-core',
    inspector:
      'Single source of truth for camelCase Serde models, .edu/.ac.in validation, bundled /api/colleges domain matching, and SessionStore.',
  },
  {
    id: 'api',
    x: 572,
    y: 44,
    w: 224,
    h: 96,
    title: 'Axum 0.8 + AuthUser',
    sub: 'Argon2id · HS256 JWT',
    badge: 'ISOLATED',
    accent: 'cream',
    cratePath: 'backend/src/auth_jwt.rs',
    inspector:
      'Verifies HS256 JWT + live users.token_version on every request, enforces campus_domain isolation, sliding-window RateLimiter, and CSP/HSTS.',
  },
  {
    id: 'sse',
    x: 572,
    y: 168,
    w: 224,
    h: 96,
    title: 'EventHub (SSE)',
    sub: 'GET /api/events',
    badge: 'LIVE PUSH',
    accent: 'sage',
    cratePath: 'backend/src/events.rs',
    inspector:
      'Broadcasts DMs, Study Desk check-ins, Unblock claims, and Ship Room updates with zero polling; watch::Sender<bool> drains cleanly on SIGTERM.',
  },
  {
    id: 'media',
    x: 572,
    y: 292,
    w: 224,
    h: 96,
    title: 'Media Signer',
    sub: 'S3 / R2 SigV4 · HMAC',
    badge: 'NOSNIFF',
    accent: 'terracotta',
    cratePath: 'backend/src/media.rs',
    inspector:
      'Issues pure-Rust SigV4 presigned URLs or HMAC local vault tickets and validates PNG/JPEG/WebP magic bytes (<= 2 MB) before serving.',
  },
  {
    id: 'sqlite',
    x: 868,
    y: 44,
    w: 218,
    h: 96,
    title: 'SQLite WAL Pool',
    sub: 'Arc<[Connection; 4]>',
    badge: 'WAL',
    accent: 'cream',
    cratePath: 'backend/src/db.rs',
    inspector:
      '4-connection WAL pool offloaded via Db::run_blocking (tokio::task::spawn_blocking) with scheduled zero-downtime VACUUM INTO snapshots.',
  },
  {
    id: 'postgres',
    x: 868,
    y: 168,
    w: 218,
    h: 96,
    title: 'PgScaleLayer',
    sub: 'sqlx · GIN · NOTIFY',
    badge: 'SCALE-OUT',
    accent: 'sand',
    cratePath: 'backend/src/pg.rs',
    inspector:
      'Incremental PostgreSQL bridge adding privacy-aware tsvector/GIN directory search and LISTEN/NOTIFY cross-replica SSE fan-out.',
  },
  {
    id: 'bucket',
    x: 868,
    y: 292,
    w: 218,
    h: 96,
    title: 'Object Vault & Ops',
    sub: 'S3 / R2 · /metrics',
    badge: 'OBSERVED',
    accent: 'terracotta',
    cratePath: 'backend/src/metrics.rs',
    inspector:
      'Stores verified avatars with nosniff headers alongside /healthz deep readiness probes and Prometheus /metrics telemetry.',
  },
];

const WIRES: BlueprintWire[] = [
  {
    id: 'desktop-core',
    d: 'M 242 125 C 276 125, 274 200, 306 200',
    from: 'desktop',
    to: 'core',
    flows: ['all', 'auth', 'media'],
    color: 'cream',
    dur: '2.4s',
  },
  {
    id: 'web-core',
    d: 'M 242 305 C 276 305, 274 232, 306 232',
    from: 'web',
    to: 'core',
    flows: ['all', 'auth', 'media'],
    color: 'sage',
    dur: '2.6s',
  },
  {
    id: 'core-api',
    d: 'M 502 198 C 538 198, 536 92, 572 92',
    from: 'core',
    to: 'api',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '2.1s',
    label: { x: 536, y: 122, text: 'JWT' },
  },
  {
    id: 'core-sse',
    d: 'M 502 216 L 572 216',
    from: 'core',
    to: 'sse',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '1.8s',
    label: { x: 537, y: 206, text: 'SSE' },
  },
  {
    id: 'core-media',
    d: 'M 502 234 C 538 234, 536 340, 572 340',
    from: 'core',
    to: 'media',
    flows: ['all', 'media'],
    color: 'terracotta',
    dur: '2.3s',
    label: { x: 536, y: 318, text: 'IMG' },
  },
  {
    id: 'api-sqlite',
    d: 'M 796 92 L 868 92',
    from: 'api',
    to: 'sqlite',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '1.7s',
    label: { x: 832, y: 82, text: 'WAL' },
  },
  {
    id: 'api-pg',
    d: 'M 796 106 C 834 106, 830 202, 868 202',
    from: 'api',
    to: 'postgres',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '2.4s',
  },
  {
    id: 'sse-pg',
    d: 'M 796 216 L 868 216',
    from: 'sse',
    to: 'postgres',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '1.9s',
    label: { x: 832, y: 206, text: 'NOTIFY' },
  },
  {
    id: 'media-bucket',
    d: 'M 796 340 L 868 340',
    from: 'media',
    to: 'bucket',
    flows: ['all', 'media'],
    color: 'terracotta',
    dur: '2.0s',
    label: { x: 832, y: 330, text: 'SigV4' },
  },
  {
    id: 'sse-return-desktop',
    d: 'M 572 204 C 446 42, 300 42, 138 78',
    from: 'sse',
    to: 'desktop',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '3.2s',
    label: { x: 356, y: 50, text: 'GET /api/events -> mpsc::Sender<AppEvent>' },
  },
  {
    id: 'sse-return-web',
    d: 'M 572 228 C 440 416, 300 416, 138 352',
    from: 'sse',
    to: 'web',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '3.4s',
    label: { x: 355, y: 414, text: 'Live SSE fan-out -> /web/ WASM' },
  },
];

const FLOW_FILTERS: { id: FlowId; label: string; caption: string }[] = [
  {
    id: 'all',
    label: 'Full stack',
    caption:
      'Click any node to inspect its crate and invariants, or trace an individual runtime circuit.',
  },
  {
    id: 'auth',
    label: 'Auth & isolation',
    caption:
      'HS256 JWT + live users.token_version revocation + campus_domain predicate on every SQL query.',
  },
  {
    id: 'sse',
    label: 'SSE event fan-out',
    caption:
      'Zero-polling real-time delivery over GET /api/events with optional PostgreSQL LISTEN/NOTIFY.',
  },
  {
    id: 'media',
    label: 'Avatar media',
    caption:
      'Magic-byte PNG/JPEG/WebP validation with pure-Rust S3/R2 SigV4 or HMAC-signed local vault.',
  },
];

const INVARIANTS = [
  {
    label: 'Auth & Revocation',
    tint: 'surface',
    items: [
      'Argon2id password hashing with OsRng salts',
      'HS256 7-day JWTs validated against live users table on every request',
      'token_version bump on logout, forgot-password, reset, and change-password immediately revokes all active tokens',
      'In-memory sliding-window RateLimiter per IP, email, and user ID',
    ],
  },
  {
    label: 'Campus Isolation & Privacy',
    tint: 'sage',
    items: [
      'Strict .edu, .edu.in, and .ac.in OTP verification (6 digits, 10-minute TTL)',
      'Every query enforces caller campus_domain; cross-campus IDs return 404',
      'ConnectionsOnly default omits hidden fields from JSON and search filter probes',
      'Bundled /api/colleges picker with email-domain auto-matching',
    ],
  },
  {
    label: 'Concurrency & Storage',
    tint: 'sand',
    items: [
      '4-connection SQLite WAL pool (Arc<[Connection; 4]>) with busy_timeout=5000',
      'Db::run_blocking offloads all SQLite I/O to tokio::task::spawn_blocking',
      'Scheduled online VACUUM INTO snapshots with retention pruning',
      'Incremental PgScaleLayer (sqlx GIN FTS + LISTEN/NOTIFY) and graceful SIGTERM SSE drain',
    ],
  },
  {
    label: 'Anti-Gaming & Safety',
    tint: 'terracotta',
    items: [
      'Peer skill vouches capped at 3/week, no same-session mutual vouching',
      'Vouches require completed Unblock Card or >= 2-builder confirmed Ship Room',
      'Consent-first ephemeral moderation: preview before submit, 30-day TTL, anti-brigading',
      'Verified by integration test suite plus 44 adversarial security tests',
    ],
  },
];

const TELEMETRY_SPECS = [
  { value: '3 Crates', label: 'Rust Cargo workspace' },
  { value: 'WASM + Br', label: 'Pre-compressed Rune web' },
  { value: '4-Conn WAL', label: 'Offloaded SQLite pool' },
  { value: '44 Tests', label: 'Adversarial security suite' },
  { value: '60+ FPS', label: 'Non-blocking Rune UI' },
];

function nodeFill(accent: BlueprintNode['accent']): string {
  if (accent === 'sage') return '#1c2b2d';
  if (accent === 'sand') return '#29241d';
  if (accent === 'terracotta') return '#2d1e19';
  return '#1f1e1c';
}

function nodeStroke(accent: BlueprintNode['accent']): string {
  if (accent === 'sage') return '#9ab8bc';
  if (accent === 'sand') return '#f4ebd9';
  if (accent === 'terracotta') return '#d97757';
  return '#f7f3ee';
}

function wireStroke(color: BlueprintWire['color']): string {
  if (color === 'sage') return '#9ab8bc';
  if (color === 'terracotta') return '#d97757';
  return '#f7f3ee';
}

export function ArchitectureSection() {
  const [view, setView] = useState<DiagramView>('blueprint');
  const [activeFlow, setActiveFlow] = useState<FlowId>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('api');

  const currentFlow = FLOW_FILTERS.find((f) => f.id === activeFlow) ?? FLOW_FILTERS[0];
  const selectedNode = NODES.find((n) => n.id === selectedNodeId) ?? NODES[3];

  const activeNodeSet = new Set<string>();
  WIRES.forEach((w) => {
    if (w.flows.includes(activeFlow)) {
      activeNodeSet.add(w.from);
      activeNodeSet.add(w.to);
    }
  });

  return (
    <section id="architecture" className="section" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="architecture-heading" className="section__title">
            System architecture.
          </h2>
          <p className="section__subtitle">
            Three Rust crates compiling to native desktop, Rune WebAssembly, and Axum server
            around strict campus isolation, non-blocking I/O, and live SSE fan-out.
          </p>
        </div>

        <div className="arch-blueprint" aria-label="UniMate interactive architecture blueprint">
          <div className="arch-blueprint__header">
            <div className="arch-view-tabs" role="tablist" aria-label="Architecture views">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'blueprint'}
                className={`arch-view-tab${view === 'blueprint' ? ' arch-view-tab--active' : ''}`}
                onClick={() => setView('blueprint')}
              >
                Live topology
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'sequence'}
                className={`arch-view-tab${view === 'sequence' ? ' arch-view-tab--active' : ''}`}
                onClick={() => setView('sequence')}
              >
                Thread &amp; request lifecycle
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'invariants'}
                className={`arch-view-tab${view === 'invariants' ? ' arch-view-tab--active' : ''}`}
                onClick={() => setView('invariants')}
              >
                Security &amp; storage invariants
              </button>
            </div>

            {view === 'blueprint' && (
              <div className="arch-diagram__filters" role="tablist" aria-label="Trace circuit">
                {FLOW_FILTERS.map((flow) => (
                  <button
                    key={flow.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFlow === flow.id}
                    className={`arch-filter-btn${activeFlow === flow.id ? ' arch-filter-btn--active' : ''}`}
                    onClick={() => setActiveFlow(flow.id)}
                  >
                    {flow.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {view === 'blueprint' && (
            <>
              <div className="arch-canvas-wrap">
                <svg
                  className="arch-blueprint-svg"
                  viewBox="0 0 1120 436"
                  role="img"
                  aria-label="Interactive animated UniMate architecture schematic with live data packet flow"
                >
                  <defs>
                    <filter id="packet-glow" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="2.6" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Subtle tier column headers */}
                  {[
                    { x: 138, text: 'CLIENTS' },
                    { x: 404, text: 'SHARED CRATE' },
                    { x: 684, text: 'AXUM 0.8 SERVER' },
                    { x: 977, text: 'PERSISTENCE & OPS' },
                  ].map((col) => (
                    <text
                      key={col.text}
                      x={col.x}
                      y={22}
                      textAnchor="middle"
                      fontFamily="ui-monospace, monospace"
                      fontSize="10.5"
                      fontWeight="700"
                      letterSpacing="1.6"
                      fill="#7d776e"
                    >
                      {col.text}
                    </text>
                  ))}

                  {/* Curved bus wires + live animated data packets */}
                  {WIRES.map((wire) => {
                    const active = wire.flows.includes(activeFlow);
                    const stroke = wireStroke(wire.color);
                    return (
                      <g key={wire.id} opacity={active ? 1 : 0.16}>
                        <path
                          id={`wire-${wire.id}`}
                          d={wire.d}
                          fill="none"
                          stroke={stroke}
                          strokeWidth={active ? 2 : 1.4}
                          strokeDasharray={wire.id.startsWith('sse-return') ? '5 5' : undefined}
                          strokeOpacity={active ? 0.72 : 0.45}
                        />
                        {active && (
                          <circle
                            r="4"
                            fill={stroke}
                            filter="url(#packet-glow)"
                            className="arch-packet"
                          >
                            <animateMotion
                              dur={wire.dur}
                              repeatCount="indefinite"
                              path={wire.d}
                            />
                          </circle>
                        )}
                        {wire.label && active && (
                          <text
                            x={wire.label.x}
                            y={wire.label.y}
                            textAnchor="middle"
                            fontFamily="ui-monospace, monospace"
                            fontSize="10"
                            fontWeight="600"
                            fill={stroke}
                          >
                            {wire.label.text}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Interactive subsystem nodes */}
                  {NODES.map((node) => {
                    const active = activeNodeSet.has(node.id);
                    const selected = selectedNodeId === node.id;
                    const stroke = nodeStroke(node.accent);
                    const fill = nodeFill(node.accent);

                    return (
                      <g
                        key={node.id}
                        className="arch-svg-node"
                        opacity={active ? 1 : 0.28}
                        onClick={() => setSelectedNodeId(node.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${node.title}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                      >
                        {/* Hard editorial offset shadow */}
                        <rect
                          x={node.x + 4}
                          y={node.y + 4}
                          width={node.w}
                          height={node.h}
                          rx={14}
                          fill={selected ? '#d97757' : '#090908'}
                        />
                        <rect
                          x={node.x}
                          y={node.y}
                          width={node.w}
                          height={node.h}
                          rx={14}
                          fill={fill}
                          stroke={selected ? '#d97757' : stroke}
                          strokeWidth={selected ? 2.6 : 1.8}
                        />
                        {/* Top status pill */}
                        <rect
                          x={node.x + 14}
                          y={node.y + 13}
                          width={node.badge.length * 7.2 + 16}
                          height={20}
                          rx={10}
                          fill={stroke}
                          fillOpacity="0.16"
                          stroke={stroke}
                          strokeWidth="1"
                        />
                        <text
                          x={node.x + 22}
                          y={node.y + 26.5}
                          fontFamily="ui-monospace, monospace"
                          fontSize="9.5"
                          fontWeight="700"
                          fill={stroke}
                        >
                          {node.badge}
                        </text>
                        <text
                          x={node.x + 14}
                          y={node.y + 56}
                          fontFamily="Newsreader, Georgia, serif"
                          fontWeight="700"
                          fontSize="16"
                          fill="#f7f3ee"
                        >
                          {node.title}
                        </text>
                        <text
                          x={node.x + 14}
                          y={node.y + 77}
                          fontFamily="ui-monospace, monospace"
                          fontSize="11"
                          fill="#c9c2b8"
                        >
                          {node.sub}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="arch-inspector">
                <div className="arch-inspector__head">
                  <span className="arch-inspector__path">{selectedNode.cratePath}</span>
                  <strong className="arch-inspector__title">{selectedNode.title}</strong>
                  <span className="arch-inspector__flow-note">{currentFlow.caption}</span>
                </div>
                <p className="arch-inspector__body">{selectedNode.inspector}</p>
              </div>
            </>
          )}

          {view === 'sequence' && (
            <div className="arch-sequence-wrap">
              <p className="arch-blueprint__caption">
                End-to-end non-blocking execution path: Rune never waits on network I/O, and the
                Axum async runtime never blocks on SQLite disk I/O.
              </p>

              <div className="arch-canvas-wrap">
                <svg
                  className="arch-blueprint-svg"
                  viewBox="0 0 1120 430"
                  role="img"
                  aria-label="Sequence diagram showing non-blocking Rune UI thread, Tokio TaskSpawner, Axum AuthUser extractor, SQLite WAL pool via spawn_blocking, and SSE EventHub push"
                >
                  <defs>
                    <marker
                      id="seq-arrow-cream"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7f3ee" />
                    </marker>
                    <marker
                      id="seq-arrow-sage"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#9ab8bc" />
                    </marker>
                    <marker
                      id="seq-arrow-terra"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97757" />
                    </marker>
                  </defs>

                  {[
                    { x: 110, title: 'Rune UI Thread', sub: '60+ FPS render loop', stroke: '#f7f3ee', fill: '#1f1e1c' },
                    { x: 335, title: 'TaskSpawner', sub: 'Tokio + UniMateClient', stroke: '#f4ebd9', fill: '#29241d' },
                    { x: 560, title: 'Axum 0.8 + AuthUser', sub: 'JWT + token_version', stroke: '#9ab8bc', fill: '#1c2b2d' },
                    { x: 785, title: 'SQLite WAL Pool', sub: '4-conn spawn_blocking', stroke: '#f7f3ee', fill: '#1f1e1c' },
                    { x: 1010, title: 'EventHub / PG', sub: 'SSE + LISTEN/NOTIFY', stroke: '#d97757', fill: '#2d1e19' },
                  ].map((lane) => (
                    <g key={lane.title}>
                      <line
                        x1={lane.x}
                        y1={74}
                        x2={lane.x}
                        y2={410}
                        stroke="#3a3733"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <rect
                        x={lane.x - 94}
                        y={14}
                        width={188}
                        height={56}
                        rx={12}
                        fill={lane.fill}
                        stroke={lane.stroke}
                        strokeWidth="1.8"
                      />
                      <text
                        x={lane.x}
                        y={38}
                        textAnchor="middle"
                        fontFamily="Newsreader, Georgia, serif"
                        fontWeight="700"
                        fontSize="14.5"
                        fill="#f7f3ee"
                      >
                        {lane.title}
                      </text>
                      <text
                        x={lane.x}
                        y={56}
                        textAnchor="middle"
                        fontFamily="ui-monospace, monospace"
                        fontSize="10.5"
                        fill="#c9c2b8"
                      >
                        {lane.sub}
                      </text>
                    </g>
                  ))}

                  <line x1={110} y1={112} x2={326} y2={112} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={222} y={102} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#f7f3ee">
                    1. spawn async future (zero UI stall)
                  </text>

                  <line x1={335} y1={154} x2={551} y2={154} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={447} y={144} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#f7f3ee">
                    2. HTTPS JSON + Bearer JWT (rustls)
                  </text>

                  <line x1={560} y1={196} x2={776} y2={196} stroke="#9ab8bc" strokeWidth="2" markerEnd="url(#seq-arrow-sage)" />
                  <text x={672} y={186} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#9ab8bc">
                    3. AuthUser: verify token_version + campus_domain
                  </text>

                  <line x1={785} y1={238} x2={569} y2={238} stroke="#c9c2b8" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-arrow-cream)" />
                  <text x={672} y={228} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#c9c2b8">
                    4. WAL read/write result (spawn_blocking)
                  </text>

                  <line x1={560} y1={282} x2={1001} y2={282} stroke="#d97757" strokeWidth="2.2" markerEnd="url(#seq-arrow-terra)" />
                  <text x={785} y={272} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="600" fill="#d97757">
                    5. publish ServerEvent (broadcast + PG NOTIFY)
                  </text>

                  <line x1={1010} y1={328} x2={344} y2={328} stroke="#9ab8bc" strokeWidth="2.2" strokeDasharray="7 4" markerEnd="url(#seq-arrow-sage)" />
                  <text x={672} y={318} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="600" fill="#9ab8bc">
                    6. SSE stream push on GET /api/events (zero polling)
                  </text>

                  <line x1={335} y1={374} x2={119} y2={374} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={222} y={364} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#f7f3ee">
                    7. mpsc::Sender&lt;AppEvent&gt; + request_repaint()
                  </text>
                </svg>
              </div>
            </div>
          )}

          {view === 'invariants' && (
            <div className="arch-invariants-grid">
              {INVARIANTS.map((group) => (
                <article
                  key={group.label}
                  className={`arch-invariant-card arch-node--${group.tint}`}
                >
                  <h3 className="arch-invariant-card__title">{group.label}</h3>
                  <ul className="arch-invariant-card__list">
                    {group.items.map((item) => (
                      <li key={item} className="arch-invariant-card__item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          <div className="arch-telemetry">
            {TELEMETRY_SPECS.map((spec) => (
              <div key={spec.label} className="arch-telemetry__item">
                <strong className="arch-telemetry__value">{spec.value}</strong>
                <span className="arch-telemetry__label">{spec.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pillars-grid">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const cardClass =
              pillar.tint === 'surface'
                ? 'surface-card pillar-card'
                : `surface-card surface-card--${pillar.tint} pillar-card`;

            return (
              <article key={pillar.id} className={cardClass}>
                <div className="pillar-card__top">
                  <span className="pill pill--surface">{pillar.tag}</span>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </div>

                <ul className="pillar-card__points">
                  {pillar.points.map((point) => (
                    <li key={point} className="pillar-card__point">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
