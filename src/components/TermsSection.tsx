import { useEffect, useRef, useState } from 'react';
import { FileText, X } from 'lucide-react';

interface TermClause {
  id: string;
  title: string;
  summary: string;
  fullText: string;
}

const TERMS_CLAUSES: TermClause[] = [
  {
    id: 'email',
    title: 'Your college email stays private',
    summary:
      'You share your .edu, .edu.in, or .ac.in email only for 6-digit OTP verification, password resets, and campus domain isolation. Your email is never exposed to other students or sold to third parties.',
    fullText:
      'When you register on UniMate, you provide a valid college email address (.edu, .edu.in, or .ac.in). We use this address strictly to send 6-digit verification codes (valid for 10 minutes), process password resets, and bind your account to your campus domain. Your email address is never returned to other users in the College Directory, Campus Cards, Direct Messages, or any public endpoint, and we never sell or rent email lists.',
  },
  {
    id: 'no-ai',
    title: 'Zero AI training or external AI sharing',
    summary:
      'We do not send your messages, Study Table chats, Unblock snippets, Ship Room milestones, or Campus Card details to AI providers, and we never train AI models on student data.',
    fullText:
      'UniMate is built as a human-only campus workspace. Content you create inside UniMate, including direct messages, Study Table checklists and chat, 15-minute Unblock Cards, Team Ship Room notes, avatars, and profile metadata, is never forwarded to third-party AI APIs and never used to train, fine-tune, or evaluate machine learning or generative AI models.',
  },
  {
    id: 'privacy',
    title: 'Private-by-default Campus Cards and strict campus isolation',
    summary:
      'New Campus Cards default to ConnectionsOnly. Hidden profile fields are omitted from search filters, and cross-campus queries are blocked at the server.',
    fullText:
      'Every authenticated request verifies your account status and scopes all directory lookups, Study Tables, Unblock Cards, Team Ship Rooms, and Direct Messages to your verified campus domain. Cross-campus lookups are rejected. New Campus Cards default to ConnectionsOnly, meaning your course, year, section, bio, skills, college name, and avatar cannot be viewed or inferred through search filters until you accept a connection or switch your card to Public.',
  },
  {
    id: 'ephemeral',
    title: 'Ephemeral sessions and consent-first moderation',
    summary:
      'Study Tables and Unblock sessions auto-delete when the timer ends unless reported. Reports require explicit message preview and expire after 30 days.',
    fullText:
      'Live Study Table desks and 15-minute Unblock Card sessions are ephemeral and delete automatically once their session timer ends, unless a participant submits a moderation report. Reporting is consent-first: you preview the exact captured session messages before confirming submission. Moderation reports carry a 30-day retention TTL and enforce anti-brigading checks with temporary account pauses rather than instant automated bans.',
  },
  {
    id: 'security',
    title: 'Account security, session revocation, and permanent deletion',
    summary:
      'Passwords use Argon2id hashing, Sign Out revokes active JWT sessions server-side, and Delete Account permanently removes your account at any time.',
    fullText:
      'Account credentials are protected using Argon2id password hashing and per-IP/per-email rate limits. Signing out or resetting your password increments your server-side token version, revoking all active sessions immediately. You can permanently delete your account from My Campus Card at any time; deleted accounts are immediately rejected across all active sessions.',
  },
  {
    id: 'conduct',
    title: 'Human-only campus conduct',
    summary:
      'No bots, scraping, harassment, impersonation, or vouch farming. Peer skill vouches are capped at 3 per week and tied to real collaboration proof.',
    fullText:
      'You agree to use UniMate solely as a verified human student of your campus. Automated bots, credential sharing, scraping classmate directories, harassment, and gaming peer skill vouches (which are capped at 3 per week and require completed Unblock Cards or mutually confirmed Team Ship Rooms) violate these terms and may result in temporary suspension or removal.',
  },
];

export function TermsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  return (
    <section id="terms" className="section terms-section" aria-labelledby="terms-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="terms-heading" className="section__title">
            Terms and data commitments.
          </h2>
          <p className="section__subtitle">
            Plain terms on what happens when you share your college email and collaborate inside
            UniMate.
          </p>
        </div>

        <div className="terms-grid">
          {TERMS_CLAUSES.map((clause) => (
            <article key={clause.id} className="surface-card terms-card">
              <h3 className="terms-card__title">{clause.title}</h3>
              <p className="terms-card__summary">{clause.summary}</p>
            </article>
          ))}
        </div>

        <div className="terms-footer-bar">
          <p className="terms-footer-bar__note">
            Effective December 2026. Applies to the UniMate native desktop app and web PWA.
          </p>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => setModalOpen(true)}
          >
            <FileText size={15} aria-hidden="true" />
            <span>Read full Terms and Conditions</span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog terms-dialog"
        aria-labelledby="terms-dialog-title"
        onClose={() => setModalOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setModalOpen(false);
          }
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="lightbox-dialog__header">
          <h3 id="terms-dialog-title" className="lightbox-dialog__title serif">
            UniMate Terms and Conditions
          </h3>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => setModalOpen(false)}
            aria-label="Close Terms and Conditions"
          >
            <X size={16} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
        <div className="terms-dialog__body">
          <p className="terms-dialog__intro">
            By creating an account with your college email or using the UniMate desktop or web
            application, you agree to the following terms and data handling commitments.
          </p>
          <ol className="terms-dialog__list">
            {TERMS_CLAUSES.map((clause) => (
              <li key={clause.id} className="terms-dialog__item">
                <h4 className="terms-dialog__clause-title">{clause.title}</h4>
                <p className="terms-dialog__clause-text">{clause.fullText}</p>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </section>
  );
}
