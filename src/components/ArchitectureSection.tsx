import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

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
      'Both clients share unimate-core and talk to unimate-server over HTTPS JSON and real-time Server-Sent Events.',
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
    label: 'Campus auth & isolation',
    caption:
      'AuthUser verifies the HS256 JWT, checks token_version for immediate revocation, and scopes every query to the caller campus_domain.',
    activeNodes: ['desktop', 'web', 'core', 'api', 'sqlite', 'postgres'],
  },
  {
    id: 'sse',
    label: 'Real-time SSE',
    caption:
      'Direct messages, Study Table check-ins, Unblock claims, and Ship Room updates stream over GET /api/events with zero polling.',
    activeNodes: ['desktop', 'web', 'sse', 'postgres'],
  },
  {
    id: 'media',
    label: 'Avatar media flow',
    caption:
      'Avatars validate PNG/JPEG/WebP magic bytes and upload via pure-Rust S3/R2 SigV4 presigned URLs or HMAC-signed local vault.',
    activeNodes: ['desktop', 'web', 'core', 'api', 'media', 'bucket'],
  },
];

export function ArchitectureSection() {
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
            Three Rust crates and a zero-dependency PWA sharing one camelCase HTTP and SSE contract.
          </p>
        </div>

        <div className="arch-diagram surface-card" aria-label="UniMate system architecture diagram">
          <div className="arch-diagram__toolbar">
            <div className="arch-diagram__heading-wrap">
              <h3 className="arch-diagram__title">Request and event flow</h3>
              <p className="arch-diagram__caption">{currentFlow.caption}</p>
            </div>

            <div className="arch-diagram__filters" role="tablist" aria-label="Highlight data flow">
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
            {/* Tier 1: Clients */}
            <div className="arch-tier">
              <div className="arch-tier__label">Clients</div>
              <div className="arch-tier__nodes">
                <div
                  className={`arch-node arch-node--surface${isNodeActive('desktop') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">Native Desktop</strong>
                  <span className="arch-node__meta">apps/desktop · egui / eframe</span>
                  <span className="arch-node__detail">Tokio TaskSpawner + OS alerts</span>
                </div>
                <div
                  className={`arch-node arch-node--sage${isNodeActive('web') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">Web &amp; Mobile PWA</strong>
                  <span className="arch-node__meta">apps/web · Vanilla ES Modules</span>
                  <span className="arch-node__detail">Served directly at /web/</span>
                </div>
              </div>
            </div>

            <div className="arch-connector" aria-hidden="true">
              <span className="arch-connector__tag">HTTPS JSON</span>
              <ArrowRight size={18} />
              <span className="arch-connector__tag">SSE stream</span>
            </div>

            {/* Tier 2: Shared Core */}
            <div className="arch-tier">
              <div className="arch-tier__label">Shared Crate</div>
              <div className="arch-tier__nodes">
                <div
                  className={`arch-node arch-node--sand${isNodeActive('core') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">unimate-core</strong>
                  <span className="arch-node__meta">crates/unimate-core</span>
                  <span className="arch-node__detail">
                    CamelCase Serde models, .edu/.ac.in validation, UniMateClient
                  </span>
                </div>
              </div>
            </div>

            <div className="arch-connector" aria-hidden="true">
              <span className="arch-connector__tag">Bearer JWT</span>
              <ArrowRight size={18} />
            </div>

            {/* Tier 3: Axum 0.8 Server */}
            <div className="arch-tier">
              <div className="arch-tier__label">Axum 0.8 Server</div>
              <div className="arch-tier__nodes">
                <div
                  className={`arch-node arch-node--surface${isNodeActive('api') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">REST API + AuthUser</strong>
                  <span className="arch-node__meta">Argon2id · OTP · Rate limits</span>
                  <span className="arch-node__detail">Strict campus_domain isolation</span>
                </div>
                <div
                  className={`arch-node arch-node--sage${isNodeActive('sse') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">Real-Time Event Bus</strong>
                  <span className="arch-node__meta">GET /api/events (SSE)</span>
                  <span className="arch-node__detail">Instant DMs, desks, and unblocks</span>
                </div>
                <div
                  className={`arch-node arch-node--terracotta${isNodeActive('media') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">Media Signer</strong>
                  <span className="arch-node__meta">S3 / R2 SigV4 + Local HMAC</span>
                  <span className="arch-node__detail">Magic-byte PNG/JPEG/WebP checks</span>
                </div>
              </div>
            </div>

            <div className="arch-connector" aria-hidden="true">
              <span className="arch-connector__tag">WAL / SQL</span>
              <ArrowRight size={18} />
            </div>

            {/* Tier 4: Persistence & Ops */}
            <div className="arch-tier">
              <div className="arch-tier__label">Storage &amp; Ops</div>
              <div className="arch-tier__nodes">
                <div
                  className={`arch-node arch-node--surface${isNodeActive('sqlite') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">SQLite WAL Pool</strong>
                  <span className="arch-node__meta">Db::run_blocking</span>
                  <span className="arch-node__detail">Scheduled VACUUM INTO snapshots</span>
                </div>
                <div
                  className={`arch-node arch-node--sand${isNodeActive('postgres') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">PostgreSQL (optional)</strong>
                  <span className="arch-node__meta">sqlx migrations</span>
                  <span className="arch-node__detail">GIN FTS + LISTEN/NOTIFY fan-out</span>
                </div>
                <div
                  className={`arch-node arch-node--terracotta${isNodeActive('bucket') ? ' arch-node--active' : ' arch-node--dim'}`}
                >
                  <strong className="arch-node__name">Object Storage</strong>
                  <span className="arch-node__meta">S3 / R2 or Local Vault</span>
                  <span className="arch-node__detail">Avatar storage with nosniff</span>
                </div>
              </div>
            </div>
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
                      <Check size={15} className="tour-info__icon" aria-hidden="true" />
                      <span>{point}</span>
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
