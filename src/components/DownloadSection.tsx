import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Laptop, Monitor, Terminal } from 'lucide-react';
import {
  DOWNLOAD_TARGETS,
  type PlatformKey,
  UNIMATE_RELEASES_URL,
  UNIMATE_VERSION,
  detectUserPlatform,
} from '../data/unimate';

const SELFHOST_CMD = 'docker compose up -d --build';

function PlatformIcon({ id }: { id: PlatformKey }) {
  if (id === 'linux') return <Terminal size={20} aria-hidden="true" />;
  if (id === 'macos') return <Laptop size={20} aria-hidden="true" />;
  return <Monitor size={20} aria-hidden="true" />;
}

export function DownloadSection() {
  const detected = useMemo(() => detectUserPlatform(), []);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="download"
      className="section download-section"
      aria-labelledby="download-heading"
    >
      <div className="container">
        <div className="section__header">
          <h2 id="download-heading" className="section__title">
            Download UniMate.
          </h2>
          <p className="section__subtitle">
            Each release archive bundles the native desktop app, the Axum backend server, and the
            built-in Web &amp; Mobile PWA ({UNIMATE_VERSION}).
          </p>
        </div>

        <div className="download-grid">
          {DOWNLOAD_TARGETS.map((target, idx) => {
            const isRecommended = target.id === detected;
            return (
              <motion.article
                key={target.id}
                className={`surface-card download-card${isRecommended ? ' download-card--recommended' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div>
                  <div className="download-card__head">
                    <div className="download-card__os">
                      <PlatformIcon id={target.id} />
                      <h3 className="download-card__name">{target.name}</h3>
                    </div>
                    {isRecommended && <span className="pill pill--white">Detected</span>}
                  </div>
                  <p className="download-card__arch">{target.arch}</p>
                </div>

                <p className="download-card__includes">{target.includes}</p>

                <div className="download-card__cmd">
                  <code>{target.runHint}</code>
                  <button
                    type="button"
                    className="btn btn--sm download-card__copy-btn"
                    onClick={() => handleCopy(target.id, target.runHint)}
                    aria-label={`Copy ${target.name} run command`}
                  >
                    {copiedKey === target.id ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="download-card__actions">
                  <a
                    href={target.downloadUrl}
                    className={`btn ${isRecommended ? 'btn--ink' : 'btn--primary'}`}
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download for {target.name}</span>
                  </a>
                  <a
                    href={target.checksumUrl}
                    className="download-card__checksum"
                  >
                    {target.archive} · SHA-256
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="surface-card surface-card--sand selfhost-bar">
          <div className="selfhost-bar__copy">
            <h3 className="selfhost-bar__title">Self-host for your campus</h3>
            <p className="selfhost-bar__desc">
              Launch the Axum backend and built-in /web/ PWA with Docker Compose or Cargo.
            </p>
          </div>

          <div className="selfhost-bar__cmd-wrap">
            <code className="selfhost-bar__code">{SELFHOST_CMD}</code>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => handleCopy('docker', SELFHOST_CMD)}
            >
              {copiedKey === 'docker' ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <a
              href={UNIMATE_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn--sm btn--ink"
            >
              All releases
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
