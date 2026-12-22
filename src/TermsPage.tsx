import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';

const COLLECTED_ITEMS = [
  'College email address (.edu, .edu.in, or .ac.in) strictly for 6-digit OTP verification, password resets, and campus domain isolation',
  'Argon2id password hash, account verification state, and server-side token_version for immediate session revocation',
  'Campus Card fields you provide: full name, college name, course, branch, year of study, section, bio, up to 10 skills, optional contact handles (GitHub, LinkedIn, Instagram), and privacy setting (ConnectionsOnly by default or Public)',
  'Optional profile avatar image (validated PNG, JPEG, or WebP up to 2 MB via magic-byte inspection)',
  'Connections, direct messages, Team & Ship Room posts and milestones, and peer-verified skill vouches with 1-line proof trails',
  'Ephemeral Study Table and 15-minute Unblock session content while active (auto-deleted when the session timer ends unless reported)',
  'Consent-first moderation reports (previewed by the reporter prior to submission, stored with a 30-day TTL) and transient in-memory rate-limit counters',
];

const NOT_COLLECTED_ITEMS = [
  'Zero AI training and zero third-party AI sharing: we never send your messages, snippets, Study Table chats, Ship Room notes, or Campus Card data to external AI APIs or train AI models on student data',
  'No public email exposure: your college email address is never returned to other students in directories, profiles, messages, or any public endpoint',
  'No advertising SDKs, third-party tracking pixels, behavioral profiling, or selling/renting student data to brokers or recruiters',
  'No GPS/location tracking, background device surveillance, contacts list harvesting, or cross-site fingerprinting',
  'No cross-campus visibility: students outside your verified college domain cannot view, message, or search-probe your profile',
  'No permanent archive of completed Study Table or Unblock chats: unreported ephemeral sessions are deleted automatically when their timer expires',
];

const LEGAL_SECTIONS = [
  {
    id: 'eligibility',
    title: '1. Acceptance of Terms and Campus Eligibility',
    paragraphs: [
      'By registering an account, verifying your college email, downloading the UniMate native desktop application, or accessing the UniMate Rune WebAssembly web app, you agree to these Terms, Conditions, Proprietary License, and Data Policy.',
      'UniMate is a human-only campus collaboration platform restricted to students holding a valid institutional email address ending in .edu, .edu.in, or .ac.in. The domain portion of your verified email establishes your campus_domain and determines the sole campus workspace you can access. Automated accounts, bots, and non-student accounts are not permitted.',
    ],
  },
  {
    id: 'what-we-collect',
    title: '2. Information We Collect',
    paragraphs: [
      'We limit collection to the minimum data required to operate a verified, real-time campus collaboration workspace:',
      'Account and authentication records: your college email address, a one-way Argon2id hash of your password, 6-digit email OTP verification codes (which expire after 10 minutes), account verification status, and a numeric token_version counter used to invalidate sessions server-side.',
      'Campus Card profile data: your full name, college name, course, branch, year of study (1 to 5), section, bio, up to 10 curated skills, optional external contact links (GitHub, LinkedIn, Instagram), your chosen privacy visibility (ConnectionsOnly or Public), and an optional avatar image (PNG, JPEG, or WebP up to 2 MB, verified by file magic bytes).',
      'Collaboration and messaging data: connection requests and block lists, cursor-paged direct messages, Team and Ship Room recruitment posts, milestones, and team chat, plus peer-verified skill vouches backed by a 1-line proof trail from completed Unblock Cards or mutually confirmed Team Ship Rooms.',
      'Operational and safety data: transient in-memory sliding-window rate-limit counters (scoped by IP, email, or user ID to prevent brute-force and spam), service health metrics, and consent-first moderation reports.',
    ],
  },
  {
    id: 'no-ai',
    title: '3. What We Never Collect or Do (Zero-AI Pledge)',
    paragraphs: [
      'Zero AI training and zero external AI transmission: UniMate does not transmit your direct messages, Study Table checklists or chat, 15-minute Unblock Card code snippets, Team Ship Room discussions, avatars, or Campus Card fields to third-party AI services, and never uses student data to train, fine-tune, or evaluate machine learning or generative AI models.',
      'No email disclosure: sharing your college email with UniMate grants us permission solely to verify your campus eligibility, deliver transactional OTP and password-reset emails, and enforce campus isolation. Your email is never exposed to other users in any UI view or API response.',
      'No advertising, brokerage, or surveillance: we do not embed third-party ad trackers, sell or rent personal information, harvest device contacts, collect background GPS coordinates, or perform cross-site behavioral profiling.',
    ],
  },
  {
    id: 'email-privacy',
    title: '4. Privacy-by-Default and Campus Domain Isolation',
    paragraphs: [
      'Every authenticated API and Server-Sent Events (SSE) request validates your verified account status and enforces strict campus_domain isolation. Any attempt to look up a student, send a connection request, join a Study Table, claim an Unblock Card, or view a Team outside your verified college domain is rejected by the server.',
      'All new Campus Cards default to ConnectionsOnly privacy. While ConnectionsOnly is active, hidden profile fields (course, year of study, section, bio, skills, college name, and avatar) are omitted from API responses and excluded from directory search filter queries so private attributes cannot be inferred by probing filters. You may switch between ConnectionsOnly and Public at any time in My Campus Card.',
    ],
  },
  {
    id: 'ephemeral-moderation',
    title: '5. Ephemeral Sessions and Consent-First Moderation',
    paragraphs: [
      'Study Table desks and 15-minute Unblock Card sessions are designed to be ephemeral. Session chats and scratchpads delete automatically when the session timer ends unless a participant submits a moderation report.',
      'Reporting is consent-first: before submitting a report, UniMate displays a preview of the exact captured session messages so you know precisely what is being shared with reviewers. Submitted moderation reports carry a 30-day retention TTL and are automatically pruned afterward. Moderation enforces anti-brigading safeguards (requiring distinct, unconnected reporters tied to a shared session) and applies temporary account pauses rather than instant automated permanent bans.',
    ],
  },
  {
    id: 'security-rights',
    title: '6. Security, Retention, Session Revocation, and Account Deletion',
    paragraphs: [
      'Authentication sessions use signed 7-day JWTs validated against live user records on every request. Signing out, requesting a password reset, or changing your password immediately increments your server-side token_version, revoking all previously issued tokens across desktop and web devices. Local desktop sessions store only your active session token, email, and API host in your local OS user config directory.',
      'You may permanently delete your account at any time using Delete Account inside My Campus Card. Deleting your account immediately invalidates all active sessions (returning 401 Unauthorized on any subsequent request) and removes your account from active campus directories.',
    ],
  },
  {
    id: 'conduct',
    title: '7. Acceptable Campus Conduct and Anti-Gaming Rules',
    paragraphs: [
      'You agree to represent yourself honestly using your own college email and to treat classmates respectfully across Study Tables, Unblock Cards, Team Ship Rooms, and Direct Messages.',
      'You may not run automated bots or scrapers, impersonate another student, bypass rate limits, harass or brigade peers, upload malicious payloads, or game peer skill vouches. Skill vouches are limited to 3 per week, prohibit same-session mutual vouching, and require verified participation in a completed Unblock Card or a mutually confirmed Team Ship Room with at least 2 builders.',
    ],
  },
  {
    id: 'license',
    title: '8. Proprietary Software License and Intellectual Property',
    paragraphs: [
      'Copyright (c) 2026 Akash Bisht. All rights reserved. UniMate—including its Rust source code, native desktop binaries, Rune WebAssembly web bundle, backend server, design system, illustrations, trademarks, and documentation—is proprietary, closed-source software. No open-source license is granted.',
      'Subject to your compliance with these Terms, we grant you a limited, revocable, non-exclusive, non-transferable, personal right to download and use the official UniMate desktop and web applications solely for eligible campus collaboration.',
      'Without prior express written permission from the Copyright Holder, you may not copy, modify, adapt, translate, decompile, reverse engineer, create derivative works from, redistribute, sublicense, rent, lease, sell, or commercially exploit any part of UniMate or its assets.',
    ],
  },
  {
    id: 'disclaimers',
    title: '9. Service Availability, Liability, and Policy Updates',
    paragraphs: [
      'UniMate is provided on an "as is" and "as available" basis without warranties of uninterrupted availability. While we implement strong technical safeguards (Argon2id hashing, TLS, CSP/HSTS headers, rate limiting, and scheduled database snapshots), no online service can guarantee absolute security.',
      'We may update these Terms, Conditions, Proprietary License, and Data Policy as UniMate evolves. Material changes affecting how your college email or campus data is handled will be posted on this page with an updated effective date. Continued use of UniMate after an update constitutes acceptance of the revised terms.',
    ],
  },
];

export function TermsPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader isSubpage />
      <main id="main-content" className="legal-page">
        <div className="container">
          <div className="legal-hero">
            <a href="./index.html" className="btn btn--sm legal-back-btn">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to UniMate</span>
            </a>

            <h1 className="legal-hero__title">Terms, License, and Data Policy.</h1>
            <p className="legal-hero__subtitle">
              A complete, plain-language legal disclosure of our proprietary software license, what
              you share when you sign in with your college email, what UniMate collects to run your
              campus workspace, and what we never collect or send to AI systems.
            </p>
            <p className="legal-hero__meta">
              Effective December 22, 2026 · Proprietary Software (All Rights Reserved) · Applies to
              the UniMate native desktop app and Rune WebAssembly web app
            </p>
          </div>

          <section className="legal-matrix" aria-label="Data collection summary">
            <article className="surface-card surface-card--sage legal-matrix__card">
              <h2 className="legal-matrix__heading">What we collect</h2>
              <ul className="legal-matrix__list legal-matrix__list--dots">
                {COLLECTED_ITEMS.map((item) => (
                  <li key={item} className="legal-matrix__dot-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="surface-card surface-card--terracotta legal-matrix__card">
              <h2 className="legal-matrix__heading">What we never collect or do</h2>
              <ul className="legal-matrix__list">
                {NOT_COLLECTED_ITEMS.map((item) => (
                  <li key={item} className="legal-matrix__item">
                    <ShieldAlert size={16} className="legal-matrix__icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <div className="legal-body">
            <nav className="surface-card legal-toc" aria-label="Terms sections">
              <h2 className="legal-toc__heading">Contents</h2>
              <ol className="legal-toc__list">
                {LEGAL_SECTIONS.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`} className="legal-toc__link">
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="legal-clauses">
              {LEGAL_SECTIONS.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="surface-card legal-clause"
                  aria-labelledby={`heading-${sec.id}`}
                >
                  <h2 id={`heading-${sec.id}`} className="legal-clause__title">
                    {sec.title}
                  </h2>
                  <div className="legal-clause__paragraphs">
                    {sec.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="legal-clause__text">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter isSubpage />
    </>
  );
}

export default TermsPage;
