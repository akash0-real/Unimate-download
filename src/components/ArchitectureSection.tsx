import { useMemo, useState } from 'react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

interface ArchitectureSectionProps {
  motionPaused?: boolean;
}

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
  tag: string;
  accent: 'cream' | 'sage' | 'sand' | 'terracotta';
  cratePath: string;
  inspector: string;
  guarantee: string;
}

interface BlueprintWire {
  id: string;
  d: string;
  from: string;
  to: string;
  flows: FlowId[];
  color: 'sage' | 'terracotta' | 'cream';
  dur: string;
  dashed?: boolean;
  label?: { x: number; y: number; text: string };
}

const NODES: BlueprintNode[] = [
  {
    id: 'desktop',
    x: 32,
    y: 84,
    w: 212,
    h: 96,
    title: 'Native Desktop',
    sub: 'Rust · Rune UI · Tokio',
    tag: '60+ FPS',
    accent: 'cream',
    cratePath: 'apps/desktop',
    inspector:
      'Native Rune UI desktop client over a multi-threaded Tokio runtime. Network calls, avatar caching, and SSE streams run off-thread so frames never stall.',
    guarantee: 'Linux x86_64, macOS Apple Silicon, Windows x86_64',
  },
  {
    id: 'web',
    x: 32,
    y: 268,
    w: 212,
    h: 96,
    title: 'WebAssembly App',
    sub: 'Rune wasm32 · Brotli / Gzip',
    tag: 'WASM PWA',
    accent: 'sage',
    cratePath: 'apps/web',
    inspector:
      'The same Rust and Rune frontend compiled to wasm32, pre-compressed with Brotli and Gzip, served directly by Axum at /web/ as an installable PWA.',
    guarantee: 'Single UI codebase shared with native desktop',
  },
  {
    id: 'core',
    x: 304,
    y: 170,
    w: 198,
    h: 110,
    title: 'unimate-core',
    sub: 'Serde · reqwest · rustls',
    tag: 'SHARED CRATE',
    accent: 'sand',
    cratePath: 'crates/unimate-core',
    inspector:
      'Shared domain crate holding camelCase Serde models, .edu/.edu.in/.ac.in email validation, bundled /api/colleges domain matching, and SessionStore.',
    guarantee: 'Compile-time contract parity across clients & API',
  },
  {
    id: 'api',
    x: 568,
    y: 52,
    w: 226,
    h: 96,
    title: 'Axum 0.8 + AuthUser',
    sub: 'Argon2id · HS256 JWT',
    tag: 'ISOLATED',
    accent: 'cream',
    cratePath: 'backend/src/auth_jwt.rs',
    inspector:
      'Verifies HS256 JWT plus live users.token_version on every request, enforces campus_domain isolation, sliding-window RateLimiter, and CSP/HSTS headers.',
    guarantee: 'Instant server-side revocation across all devices',
  },
  {
    id: 'sse',
    x: 568,
    y: 176,
    w: 226,
    h: 96,
    title: 'EventHub (SSE)',
    sub: 'GET /api/events',
    tag: 'LIVE PUSH',
    accent: 'sage',
    cratePath: 'backend/src/events.rs',
    inspector:
      'Broadcasts DMs, Study Desk check-ins, Unblock claims, and Ship Room updates with zero polling. Graceful SIGTERM drain closes streams cleanly.',
    guarantee: 'Zero-polling real-time fan-out per campus',
  },
  {
    id: 'media',
    x: 568,
    y: 300,
    w: 226,
    h: 96,
    title: 'Media Signer',
    sub: 'S3 / R2 SigV4 · HMAC',
    tag: 'NOSNIFF',
    accent: 'terracotta',
    cratePath: 'backend/src/media.rs',
    inspector:
      'Issues pure-Rust SigV4 presigned URLs or HMAC local vault tickets and validates PNG, JPEG, and WebP magic bytes (<= 2 MB) before serving.',
    guarantee: 'Strict magic-byte verification & nosniff headers',
  },
  {
    id: 'sqlite',
    x: 866,
    y: 52,
    w: 222,
    h: 96,
    title: 'SQLite WAL Pool',
    sub: 'Arc<[Connection; 4]>',
    tag: 'WAL POOL',
    accent: 'cream',
    cratePath: 'backend/src/db.rs',
    inspector:
      '4-connection SQLite WAL pool offloaded via Db::run_blocking (tokio::task::spawn_blocking) with scheduled zero-downtime VACUUM INTO snapshots.',
    guarantee: 'Zero async-worker blocking on disk I/O',
  },
  {
    id: 'postgres',
    x: 866,
    y: 176,
    w: 222,
    h: 96,
    title: 'PgScaleLayer',
    sub: 'sqlx · GIN · NOTIFY',
    tag: 'SCALE-OUT',
    accent: 'sand',
    cratePath: 'backend/src/pg.rs',
    inspector:
      'Incremental PostgreSQL bridge adding privacy-aware tsvector/GIN directory search and LISTEN/NOTIFY cross-replica SSE fan-out.',
    guarantee: 'Horizontal scale across multiple API replicas',
  },
  {
    id: 'bucket',
    x: 866,
    y: 300,
    w: 222,
    h: 96,
    title: 'Object Vault & Ops',
    sub: 'S3 / R2 · /metrics',
    tag: 'OBSERVED',
    accent: 'terracotta',
    cratePath: 'backend/src/metrics.rs',
    inspector:
      'Stores verified avatars with nosniff headers alongside /healthz deep readiness probes and Prometheus /metrics telemetry.',
    guarantee: 'Deep readiness probes + Prometheus observability',
  },
];

const WIRES: BlueprintWire[] = [
  {
    id: 'desktop-core',
    d: 'M 244 132 C 276 132, 274 206, 304 206',
    from: 'desktop',
    to: 'core',
    flows: ['all', 'auth', 'media'],
    color: 'cream',
    dur: '2.4s',
  },
  {
    id: 'web-core',
    d: 'M 244 316 C 276 316, 274 242, 304 242',
    from: 'web',
    to: 'core',
    flows: ['all', 'auth', 'media'],
    color: 'sage',
    dur: '2.6s',
  },
  {
    id: 'core-api',
    d: 'M 502 206 C 536 206, 534 100, 568 100',
    from: 'core',
    to: 'api',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '2.1s',
    label: { x: 535, y: 128, text: 'JWT' },
  },
  {
    id: 'core-sse',
    d: 'M 502 224 L 568 224',
    from: 'core',
    to: 'sse',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '1.8s',
    label: { x: 535, y: 214, text: 'SSE' },
  },
  {
    id: 'core-media',
    d: 'M 502 242 C 536 242, 534 348, 568 348',
    from: 'core',
    to: 'media',
    flows: ['all', 'media'],
    color: 'terracotta',
    dur: '2.3s',
    label: { x: 535, y: 326, text: 'IMG' },
  },
  {
    id: 'api-sqlite',
    d: 'M 794 100 L 866 100',
    from: 'api',
    to: 'sqlite',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '1.7s',
    label: { x: 830, y: 90, text: 'WAL' },
  },
  {
    id: 'api-pg',
    d: 'M 794 114 C 832 114, 828 210, 866 210',
    from: 'api',
    to: 'postgres',
    flows: ['all', 'auth'],
    color: 'cream',
    dur: '2.4s',
  },
  {
    id: 'sse-pg',
    d: 'M 794 224 L 866 224',
    from: 'sse',
    to: 'postgres',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '1.9s',
    label: { x: 830, y: 214, text: 'NOTIFY' },
  },
  {
    id: 'media-bucket',
    d: 'M 794 348 L 866 348',
    from: 'media',
    to: 'bucket',
    flows: ['all', 'media'],
    color: 'terracotta',
    dur: '2.0s',
    label: { x: 830, y: 338, text: 'SigV4' },
  },
  {
    id: 'sse-return-desktop',
    d: 'M 568 212 C 446 42, 298 42, 138 84',
    from: 'sse',
    to: 'desktop',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '3.2s',
    dashed: true,
    label: { x: 356, y: 50, text: 'SSE push -> native Rune desktop' },
  },
  {
    id: 'sse-return-web',
    d: 'M 568 236 C 440 424, 298 424, 138 364',
    from: 'sse',
    to: 'web',
    flows: ['all', 'sse'],
    color: 'sage',
    dur: '3.4s',
    dashed: true,
    label: { x: 356, y: 424, text: 'SSE push -> /web/ WebAssembly PWA' },
  },
];

const TIER_ZONES = [
  { x: 18, y: 12, w: 240, h: 424, label: 'CLIENTS' },
  { x: 288, y: 12, w: 230, h: 424, label: 'SHARED CRATE' },
  { x: 552, y: 12, w: 258, h: 424, label: 'AXUM 0.8 SERVER' },
  { x: 850, y: 12, w: 254, h: 424, label: 'PERSISTENCE & OPS' },
];

const FLOW_FILTERS: { id: FlowId; label: string; caption: string }[] = [
  {
    id: 'all',
    label: 'Full stack',
    caption: 'Select or hover any node to trace its connected circuits and runtime guarantees.',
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
  { value: 'Rune + WASM', label: 'Native & /web/ UI parity' },
  { value: '4-Conn WAL', label: 'Offloaded SQLite pool' },
  { value: '44 Tests', label: 'Adversarial security suite' },
  { value: '60+ FPS', label: 'Non-blocking render loop' },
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

function markerId(color: BlueprintWire['color']): string {
  if (color === 'sage') return 'url(#wire-arrow-sage)';
  if (color === 'terracotta') return 'url(#wire-arrow-terra)';
  return 'url(#wire-arrow-cream)';
}

export function ArchitectureSection({ motionPaused = false }: ArchitectureSectionProps) {
  const [view, setView] = useState<DiagramView>('blueprint');
  const [activeFlow, setActiveFlow] = useState<FlowId>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('api');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const focusedNodeId = hoveredNodeId ?? selectedNodeId;
  const currentFlow = FLOW_FILTERS.find((f) => f.id === activeFlow) ?? FLOW_FILTERS[0];
  const selectedNode = NODES.find((n) => n.id === focusedNodeId) ?? NODES[3];

  const { flowNodeSet, connectedNodeSet, connectedWireSet, inCount, outCount } = useMemo(() => {
    const flowNodes = new Set<string>();
    const connNodes = new Set<string>([focusedNodeId]);
    const connWires = new Set<string>();
    let incoming = 0;
    let outgoing = 0;

    WIRES.forEach((w) => {
      if (w.flows.includes(activeFlow)) {
        flowNodes.add(w.from);
        flowNodes.add(w.to);
      }
      if (w.from === focusedNodeId || w.to === focusedNodeId) {
        connWires.add(w.id);
        connNodes.add(w.from);
        connNodes.add(w.to);
        if (w.to === focusedNodeId) incoming += 1;
        if (w.from === focusedNodeId) outgoing += 1;
      }
    });

    return {
      flowNodeSet: flowNodes,
      connectedNodeSet: connNodes,
      connectedWireSet: connWires,
      inCount: incoming,
      outCount: outgoing,
    };
  }, [activeFlow, focusedNodeId]);

  const highlightByNode = activeFlow === 'all';

  return (
    <section id="architecture" className="section" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="architecture-heading" className="section__title">
            System architecture.
          </h2>
          <p className="section__subtitle">
            Three Rust crates powering native Rune desktop, Rune WebAssembly at /web/, strict
            campus isolation, and zero-polling SSE fan-out.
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
                  viewBox="0 0 1120 448"
                  role="img"
                  aria-label="Interactive animated UniMate architecture schematic with live data packet flow"
                >
                  <defs>
                    <filter id="packet-glow" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="2.4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <marker
                      id="wire-arrow-cream"
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7f3ee" />
                    </marker>
                    <marker
                      id="wire-arrow-sage"
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#9ab8bc" />
                    </marker>
                    <marker
                      id="wire-arrow-terra"
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97757" />
                    </marker>
                  </defs>

                  {/* Architectural tier lane zones */}
                  {TIER_ZONES.map((zone) => (
                    <g key={zone.label}>
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.w}
                        height={zone.h}
                        rx={14}
                        fill="rgba(255, 255, 255, 0.018)"
                        stroke="#2b2926"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={zone.x + zone.w / 2}
                        y={zone.y + 20}
                        textAnchor="middle"
                        fontFamily="ui-monospace, monospace"
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="1.6"
                        fill="#8d877d"
                      >
                        {zone.label}
                      </text>
                    </g>
                  ))}

                  {/* Curved bus wires with arrowheads + live animated packets */}
                  {WIRES.map((wire) => {
                    const inFlow = wire.flows.includes(activeFlow);
                    const isConnected = connectedWireSet.has(wire.id);
                    const emphasized = highlightByNode ? isConnected : inFlow;
                    const stroke = wireStroke(wire.color);

                    return (
                      <g
                        key={wire.id}
                        opacity={emphasized ? 1 : inFlow ? 0.34 : 0.12}
                        style={{ transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                      >
                        <path
                          id={`wire-${wire.id}`}
                          d={wire.d}
                          fill="none"
                          stroke={stroke}
                          strokeWidth={emphasized ? 2.2 : 1.3}
                          strokeDasharray={wire.dashed ? '5 5' : undefined}
                          strokeOpacity={emphasized ? 0.88 : 0.5}
                          markerEnd={markerId(wire.color)}
                        />
                        {emphasized && !motionPaused && (
                          <circle
                            r="3.8"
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
                        {wire.label && emphasized && (
                          <g>
                            <rect
                              x={wire.label.x - wire.label.text.length * 3.5 - 6}
                              y={wire.label.y - 10}
                              width={wire.label.text.length * 7 + 12}
                              height={15}
                              rx={4}
                              fill="#141413"
                              fillOpacity="0.92"
                            />
                            <text
                              x={wire.label.x}
                              y={wire.label.y + 1}
                              textAnchor="middle"
                              fontFamily="ui-monospace, monospace"
                              fontSize="9.8"
                              fontWeight="600"
                              fill={stroke}
                            >
                              {wire.label.text}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Interactive subsystem nodes */}
                  {NODES.map((node) => {
                    const inFlow = flowNodeSet.has(node.id);
                    const isFocused = focusedNodeId === node.id;
                    const isNeighbor = connectedNodeSet.has(node.id);
                    const nodeOpacity = highlightByNode
                      ? isNeighbor
                        ? 1
                        : 0.52
                      : inFlow
                        ? 1
                        : 0.25;
                    const stroke = nodeStroke(node.accent);
                    const fill = nodeFill(node.accent);

                    return (
                      <g
                        key={node.id}
                        className="arch-svg-node"
                        opacity={nodeOpacity}
                        onClick={() => setSelectedNodeId(node.id)}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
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
                        <rect
                          x={node.x + 4}
                          y={node.y + 4}
                          width={node.w}
                          height={node.h}
                          rx={14}
                          fill={isFocused ? '#d97757' : '#090908'}
                        />
                        <rect
                          x={node.x}
                          y={node.y}
                          width={node.w}
                          height={node.h}
                          rx={14}
                          fill={fill}
                          stroke={isFocused ? '#d97757' : stroke}
                          strokeWidth={isFocused ? 2.5 : 1.7}
                        />
                        <text
                          x={node.x + 15}
                          y={node.y + 25}
                          fontFamily="ui-monospace, monospace"
                          fontSize="9.5"
                          fontWeight="700"
                          letterSpacing="0.8"
                          fill={stroke}
                        >
                          {node.tag}
                        </text>
                        <text
                          x={node.x + 15}
                          y={node.y + 52}
                          fontFamily="Newsreader, Georgia, serif"
                          fontWeight="700"
                          fontSize="16.5"
                          fill="#f7f3ee"
                        >
                          {node.title}
                        </text>
                        <text
                          x={node.x + 15}
                          y={node.y + 74}
                          fontFamily="ui-monospace, monospace"
                          fontSize="10.8"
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
                  <span className="arch-inspector__meta tabular-nums">
                    {inCount} in · {outCount} out
                  </span>
                  <span className="arch-inspector__flow-note">{currentFlow.caption}</span>
                </div>
                <p className="arch-inspector__body">{selectedNode.inspector}</p>
                <p className="arch-inspector__guarantee">
                  Guarantee: {selectedNode.guarantee}
                </p>
              </div>
            </>
          )}

          {view === 'sequence' && (
            <div className="arch-sequence-wrap">
              <p className="arch-blueprint__caption">
                End-to-end non-blocking execution path: the Rune UI thread never waits on network
                I/O, and the Axum async runtime never blocks on SQLite disk I/O.
              </p>

              <div className="arch-canvas-wrap">
                <svg
                  className="arch-blueprint-svg"
                  viewBox="0 0 1120 436"
                  role="img"
                  aria-label="Sequence diagram showing non-blocking Rune UI thread, Tokio runtime, Axum AuthUser extractor, SQLite WAL pool via spawn_blocking, and SSE EventHub push"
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
                    { x: 110, title: 'Rune UI Thread', sub: 'Native & wasm32 60 FPS', stroke: '#f7f3ee', fill: '#1f1e1c' },
                    { x: 335, title: 'Async Worker', sub: 'Tokio + unimate-core', stroke: '#f4ebd9', fill: '#29241d' },
                    { x: 560, title: 'Axum 0.8 + AuthUser', sub: 'JWT + token_version', stroke: '#9ab8bc', fill: '#1c2b2d' },
                    { x: 785, title: 'SQLite WAL Pool', sub: '4-conn spawn_blocking', stroke: '#f7f3ee', fill: '#1f1e1c' },
                    { x: 1010, title: 'EventHub / PG', sub: 'SSE + LISTEN/NOTIFY', stroke: '#d97757', fill: '#2d1e19' },
                  ].map((lane) => (
                    <g key={lane.title}>
                      <line
                        x1={lane.x}
                        y1={74}
                        x2={lane.x}
                        y2={416}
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
                        fontSize="10.2"
                        fill="#c9c2b8"
                      >
                        {lane.sub}
                      </text>
                    </g>
                  ))}

                  <line x1={110} y1={114} x2={326} y2={114} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={222} y={103} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fill="#f7f3ee">
                    1. dispatch async action (zero UI stall)
                  </text>

                  <line x1={335} y1={156} x2={551} y2={156} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={447} y={145} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fill="#f7f3ee">
                    2. HTTPS JSON + Bearer JWT (rustls)
                  </text>

                  <line x1={560} y1={198} x2={776} y2={198} stroke="#9ab8bc" strokeWidth="2" markerEnd="url(#seq-arrow-sage)" />
                  <text x={672} y={187} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fill="#9ab8bc">
                    3. AuthUser: verify token_version + campus_domain
                  </text>

                  <line x1={785} y1={240} x2={569} y2={240} stroke="#c9c2b8" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#seq-arrow-cream)" />
                  <text x={672} y={229} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fill="#c9c2b8">
                    4. WAL read/write result (spawn_blocking)
                  </text>

                  <line x1={560} y1={284} x2={1001} y2={284} stroke="#d97757" strokeWidth="2.2" markerEnd="url(#seq-arrow-terra)" />
                  <text x={785} y={273} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fontWeight="600" fill="#d97757">
                    5. publish ServerEvent (broadcast + PG NOTIFY)
                  </text>

                  <line x1={1010} y1={330} x2={344} y2={330} stroke="#9ab8bc" strokeWidth="2.2" strokeDasharray="7 4" markerEnd="url(#seq-arrow-sage)" />
                  <text x={672} y={319} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fontWeight="600" fill="#9ab8bc">
                    6. SSE stream push on GET /api/events (zero polling)
                  </text>

                  <line x1={335} y1={376} x2={119} y2={376} stroke="#f7f3ee" strokeWidth="2" markerEnd="url(#seq-arrow-cream)" />
                  <text x={222} y={365} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.2" fill="#f7f3ee">
                    7. state update -&gt; Rune reactive repaint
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
                <strong className="arch-telemetry__value tabular-nums">{spec.value}</strong>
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
                  <span className="pillar-card__meta">{pillar.tag}</span>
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
