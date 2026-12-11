import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import BrandMark from './BrandMark';
import Reveal from './Reveal';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopyStatus('Email address copied to clipboard.');
      } else {
        setCopyStatus(`Copy manually: ${PROFILE.email}`);
      }
    } catch {
      setCopyStatus(`Clipboard unavailable. Email: ${PROFILE.email}`);
    }

    window.setTimeout(() => setCopyStatus(''), 4000);
  };

  return (
    <>
      <section id="contact" className="bg-canvas py-14 sm:py-20 lg:py-24">
        <Reveal>
          <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Contact
            </p>
            <h2 className="section-title text-ink-primary">
              Available for systems engineering, governance, and community projects
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              Reach out directly for organizational web architecture, legal-tech digitalization,
              B2B travel partnerships, or applied Islamic economics and MSME research collaborations.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                Send email
              </a>
              <button type="button" onClick={handleCopyEmail} className="btn-secondary">
                Copy {PROFILE.email}
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-[1.25rem] font-mono text-xs text-ink-muted"
            >
              {copyStatus}
            </p>
          </div>

          <div className="rounded-lg border border-line-subtle bg-paper p-6 lg:col-span-5">
            <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Verified Profiles & Deployments
            </h3>
            <ul className="divide-y divide-line-subtle text-sm">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-2 font-medium text-ink-primary hover:underline"
                >
                  <span>LinkedIn</span>
                  <span className="font-mono text-xs text-ink-muted">/in/puguhmuqoddam</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-2 font-medium text-ink-primary hover:underline"
                >
                  <span>GitHub</span>
                  <span className="font-mono text-xs text-ink-muted">@Puguh-Muqoddam</span>
                </a>
              </li>
              <li>
                <a
                  href="https://jdih-blm-febunair.my.id"
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-2 font-medium text-ink-primary hover:underline"
                >
                  <span>JDIH BLM FEB UNAIR</span>
                  <span className="font-mono text-xs text-ink-muted">jdih-blm-febunair.my.id</span>
                </a>
              </li>
              <li>
                <a
                  href="https://mubarakmilestour.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-2 font-medium text-ink-primary hover:underline"
                >
                  <span>Mubarak Miles Tour</span>
                  <span className="font-mono text-xs text-ink-muted">mubarakmilestour.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        </Reveal>
      </section>

      <footer className="border-t border-line-subtle bg-canvas">
        <div className="tricolor-rule" aria-hidden="true">
          <span style={{ backgroundColor: 'var(--color-1)' }} />
          <span style={{ backgroundColor: 'var(--color-2)' }} />
          <span style={{ backgroundColor: 'var(--color-3)' }} />
        </div>
        <div className="editorial-container flex flex-col gap-3 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-5 w-auto text-ink-primary" colorizeOnHover={false} />
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.</p>
          </div>
          <p className="font-serif italic text-ink-secondary">{PROFILE.motto}</p>
        </div>
      </footer>
    </>
  );
}
