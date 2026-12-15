import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

type DiagramView = 'topology' | 'sequence' | 'invariants';
type FlowId = 'all' | 'auth' | 'sse' | 'media';

interface FlowFilter {
  id: FlowId;
  label: string;
  caption: string;
  activeNodes: string[];
}

const FLOW_FILTERS: FlowFilter[] = [
  {
    id: 'all',
    label: 'Full stack',
    caption:
      'Both clients share unimate-core (camelCase Serde + bundled /api/colleges) and talk to Axum 0.8 over HTTPS JSON and SSE.',
    activeNodes: [
      'desktop',
      'web',
      'core',
      'api',
      'sse',
      'media',
      'sqlite',
      'postgres',
      'bucket',
    ],
  },
  {
    id: 'auth',
    label: 'Auth & campus isolation',
    caption:
      'AuthUser decodes HS256 JWT, queries live users.token_version for instant revocation, and scopes every SQL predicate to campus_domain.',
    activeNodes: ['desktop', 'web', 'core', 'api', 'sqlite', 'postgres'],
  },
  {
    id: 'sse',
    label: 'Real-time SSE fan-out',
    caption:
      'EventHub streams DMs, Study Desk check-ins, Unblock claims, and Ship Room milestones over GET /api/events with optional PG LISTEN/NOTIFY.',
    activeNodes: ['desktop', 'web', 'sse', 'postgres'],
  },
  {
    id: 'media',
    label: 'Avatar media pipeline',
    caption:
      'Avatars pass PNG/JPEG/WebP magic-byte verification (<= 2 MB) and upload via pure-Rust S3/R2 SigV4 presigned URLs or local HMAC vault.',
    activeNodes: ['desktop', 'web', 'core', 'api', 'media', 'bucket'],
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

export function ArchitectureSection() {
  const [view, setView] = useState<DiagramView>('topology');
  const [activeFlow, setActiveFlow] = useState<FlowId>('all');
  const currentFlow = FLOW_FILTERS.find((f) => f.id === activeFlow) ?? FLOW_FILTERS[0];
  const isNodeActive = (id: string) => currentFlow.activeNodes.includes(id);

  return (
    <section id="architecture" className="section" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="architecture-heading" className="section__title">
            System architecture.
          </h2>
          <p className="section__subtitle">
            Three Rust crates (unimate-core, unimate-desktop, unimate-server) paired with a
            zero-dependency /web/ PWA sharing one camelCase HTTP and SSE contract.
          </p>
        </div>

        <div className="arch-diagram surface-card" aria-label="UniMate system architecture">
          <div className="arch-diagram__top">
            <div className="arch-view-tabs" role="tablist" aria-label="Architecture views">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'topology'}
                className={`arch-view-tab${view === 'topology' ? ' arch-view-tab--active' : ''}`}
                onClick={() => setView('topology')}
              >
                System topology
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

            <span className="arch-diagram__stack-meta">
              Rust 2021 · Axum 0.8 · egui 0.31 · Tokio · SQLite WAL / sqlx PG
            </span>
          </div>

          {view === 'topology' && (
            <>
              <div className="arch-diagram__toolbar">
                <p className="arch-diagram__caption">{currentFlow.caption}</p>
                <div
                  className="arch-diagram__filters"
                  role="tablist"
                  aria-label="Highlight data flow"
                >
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
              </div>

              <div className="arch-flow">
                <div className="arch-tier">
                  <div className="arch-tier__label">Clients</div>
                  <div className="arch-tier__nodes">
                    <div
                      className={`arch-node arch-node--surface${isNodeActive('desktop') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">Native Desktop</strong>
                      <span className="arch-node__meta">egui 0.31 · eframe · Tokio</span>
                      <span className="arch-node__detail">
                        TaskSpawner mpsc bridge, in-app toasts &amp; OS alerts
                      </span>
                    </div>
                    <div
                      className={`arch-node arch-node--sage${isNodeActive('web') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">Web &amp; Mobile PWA</strong>
                      <span className="arch-node__meta">Vanilla ES · SW v20</span>
                      <span className="arch-node__detail">
                        Served at /web/ with full desktop feature parity
                      </span>
                    </div>
                  </div>
                </div>

                <div className="arch-connector" aria-hidden="true">
                  <span className="arch-connector__tag">HTTPS JSON</span>
                  <ArrowRight size={18} />
                  <span className="arch-connector__tag">SSE stream</span>
                </div>

                <div className="arch-tier">
                  <div className="arch-tier__label">Shared Crate</div>
                  <div className="arch-tier__nodes">
                    <div
                      className={`arch-node arch-node--sand${isNodeActive('core') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">unimate-core</strong>
                      <span className="arch-node__meta">reqwest + rustls-tls</span>
                      <span className="arch-node__detail">
                        CamelCase Serde models, .edu validator, /api/colleges matcher, SessionStore
                      </span>
                    </div>
                  </div>
                </div>

                <div className="arch-connector" aria-hidden="true">
                  <span className="arch-connector__tag">Bearer JWT</span>
                  <ArrowRight size={18} />
                </div>

                <div className="arch-tier">
                  <div className="arch-tier__label">Axum 0.8 Server</div>
                  <div className="arch-tier__nodes">
                    <div
                      className={`arch-node arch-node--surface${isNodeActive('api') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">REST API + AuthUser</strong>
                      <span className="arch-node__meta">Argon2id · token_version</span>
                      <span className="arch-node__detail">
                        Sliding-window RateLimiter, CSP/HSTS, campus_domain isolation
                      </span>
                    </div>
                    <div
                      className={`arch-node arch-node--sage${isNodeActive('sse') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">EventHub (SSE)</strong>
                      <span className="arch-node__meta">GET /api/events</span>
                      <span className="arch-node__detail">
                        Push DMs, desks, unblocks; watch::Sender graceful drain
                      </span>
                    </div>
                    <div
                      className={`arch-node arch-node--terracotta${isNodeActive('media') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">Media Signer</strong>
                      <span className="arch-node__meta">SigV4 · Local HMAC</span>
                      <span className="arch-node__detail">
                        Magic-byte PNG/JPEG/WebP check (&lt;= 2 MB), nosniff
                      </span>
                    </div>
                  </div>
                </div>

                <div className="arch-connector" aria-hidden="true">
                  <span className="arch-connector__tag">spawn_blocking</span>
                  <ArrowRight size={18} />
                </div>

                <div className="arch-tier">
                  <div className="arch-tier__label">Storage &amp; Scale-Out</div>
                  <div className="arch-tier__nodes">
                    <div
                      className={`arch-node arch-node--surface${isNodeActive('sqlite') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">SQLite WAL Pool</strong>
                      <span className="arch-node__meta">Arc&lt;[Connection; 4]&gt;</span>
                      <span className="arch-node__detail">
                        Db::run_blocking + scheduled VACUUM INTO snapshots
                      </span>
                    </div>
                    <div
                      className={`arch-node arch-node--sand${isNodeActive('postgres') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">PgScaleLayer (sqlx)</strong>
                      <span className="arch-node__meta">GIN FTS · LISTEN/NOTIFY</span>
                      <span className="arch-node__detail">
                        Incremental cross-replica SSE fan-out &amp; FTS bridge
                      </span>
                    </div>
                    <div
                      className={`arch-node arch-node--terracotta${isNodeActive('bucket') ? ' arch-node--active' : ' arch-node--dim'}`}
                    >
                      <strong className="arch-node__name">Object Storage</strong>
                      <span className="arch-node__meta">S3 / R2 · Local Vault</span>
                      <span className="arch-node__detail">
                        Presigned uploads + Prometheus /metrics &amp; /healthz
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {view === 'sequence' && (
            <div className="arch-sequence-wrap">
              <p className="arch-diagram__caption">
                End-to-end non-blocking execution path: egui never waits on network I/O, and the
                Axum async runtime never blocks on SQLite disk I/O.
              </p>

              <div className="arch-svg-scroll">
                <svg
                  className="arch-seq-svg"
                  viewBox="0 0 1120 430"
                  role="img"
                  aria-label="Sequence diagram showing non-blocking egui UI thread, Tokio TaskSpawner, Axum AuthUser extractor, SQLite WAL pool via spawn_blocking, and SSE EventHub push"
                >
                  <defs>
                    <marker
                      id="arch-arrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#141413" />
                    </marker>
                    <marker
                      id="arch-arrow-terra"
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

                  {/* Lifelines */}
                  {[
                    { x: 110, title: 'egui UI Thread', sub: '60+ FPS render loop', fill: '#fdfbf8' },
                    { x: 335, title: 'TaskSpawner', sub: 'Tokio + UniMateClient', fill: '#f4ebd9' },
                    { x: 560, title: 'Axum 0.8 + AuthUser', sub: 'JWT + token_version', fill: '#e3edee' },
                    { x: 785, title: 'SQLite WAL Pool', sub: '4-conn spawn_blocking', fill: '#fdfbf8' },
                    { x: 1010, title: 'EventHub / PG', sub: 'SSE + LISTEN/NOTIFY', fill: '#f6e7df' },
                  ].map((lane) => (
                    <g key={lane.title}>
                      <line
                        x1={lane.x}
                        y1={74}
                        x2={lane.x}
                        y2={410}
                        stroke="#999288"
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
                        stroke="#141413"
                        strokeWidth="2"
                      />
                      <text
                        x={lane.x}
                        y={38}
                        textAnchor="middle"
                        fontFamily="Newsreader, Georgia, serif"
                        fontWeight="700"
                        fontSize="14.5"
                        fill="#141413"
                      >
                        {lane.title}
                      </text>
                      <text
                        x={lane.x}
                        y={56}
                        textAnchor="middle"
                        fontFamily="ui-monospace, monospace"
                        fontSize="10.5"
                        fill="#4a4640"
                      >
                        {lane.sub}
                      </text>
                    </g>
                  ))}

                  {/* Step 1 */}
                  <line
                    x1={110}
                    y1={112}
                    x2={326}
                    y2={112}
                    stroke="#141413"
                    strokeWidth="2"
                    markerEnd="url(#arch-arrow)"
                  />
                  <text x={222} y={103} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#141413">
                    1. spawn async future (zero UI stall)
                  </text>

                  {/* Step 2 */}
                  <line
                    x1={335}
                    y1={154}
                    x2={551}
                    y2={154}
                    stroke="#141413"
                    strokeWidth="2"
                    markerEnd="url(#arch-arrow)"
                  />
                  <text x={447} y={145} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#141413">
                    2. HTTPS JSON + Bearer JWT (rustls)
                  </text>

                  {/* Step 3 */}
                  <line
                    x1={560}
                    y1={196}
                    x2={776}
                    y2={196}
                    stroke="#141413"
                    strokeWidth="2"
                    markerEnd="url(#arch-arrow)"
                  />
                  <text x={672} y={187} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#141413">
                    3. AuthUser: verify token_version + campus_domain
                  </text>

                  {/* Step 4 */}
                  <line
                    x1={785}
                    y1={238}
                    x2={569}
                    y2={238}
                    stroke="#141413"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    markerEnd="url(#arch-arrow)"
                  />
                  <text x={672} y={229} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#4a4640">
                    4. WAL read/write result (offloaded)
                  </text>

                  {/* Step 5 */}
                  <line
                    x1={560}
                    y1={282}
                    x2={1001}
                    y2={282}
                    stroke="#d97757"
                    strokeWidth="2.2"
                    markerEnd="url(#arch-arrow-terra)"
                  />
                  <text x={785} y={273} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="600" fill="#b54d2b">
                    5. publish ServerEvent (broadcast + PG NOTIFY)
                  </text>

                  {/* Step 6 */}
                  <line
                    x1={1010}
                    y1={328}
                    x2={344}
                    y2={328}
                    stroke="#d97757"
                    strokeWidth="2.2"
                    strokeDasharray="7 4"
                    markerEnd="url(#arch-arrow-terra)"
                  />
                  <text x={672} y={319} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="600" fill="#b54d2b">
                    6. SSE stream push on GET /api/events (zero polling)
                  </text>

                  {/* Step 7 */}
                  <line
                    x1={335}
                    y1={374}
                    x2={119}
                    y2={374}
                    stroke="#141413"
                    strokeWidth="2"
                    markerEnd="url(#arch-arrow)"
                  />
                  <text x={222} y={365} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#141413">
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
