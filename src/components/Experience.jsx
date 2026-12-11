import { useState, useEffect, useRef } from 'react';
import {
  LEADERSHIP_GROUPS,
  EDUCATION,
  HONOURS,
  DOMAIN_META,
  PROFILE,
} from '../data/portfolioData';
import Reveal from './Reveal';

export default function Experience({ isDarkMode }) {
  const [openIds, setOpenIds] = useState(['mubarak-miles', 'blm-feb-unair']);
  const [graphState, setGraphState] = useState('loading');
  const [graphAttempt, setGraphAttempt] = useState(0);
  const imgRef = useRef(null);

  const snakeSrc = isDarkMode
    ? `https://raw.githubusercontent.com/Puguh-Muqoddam/Puguh-Muqoddam/output/github-contribution-grid-snake-dark.svg?v=${graphAttempt}`
    : `https://raw.githubusercontent.com/Puguh-Muqoddam/Puguh-Muqoddam/output/github-contribution-grid-snake.svg?v=${graphAttempt}`;

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setGraphState('loaded');
    } else {
      setGraphState('loading');
    }
  }, [snakeSrc]);

  const toggleGroup = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === LEADERSHIP_GROUPS.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(LEADERSHIP_GROUPS.map((g) => g.id));
    }
  };

  return (
    <section id="leadership" className="border-b border-line-subtle bg-canvas py-14 sm:py-20 lg:py-24">
      <div className="editorial-container space-y-16">
        <div>
          <Reveal>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                Leadership Record
              </p>
              <h2 className="section-title text-ink-primary">
                Executive, legislative, and organizational roles
              </h2>
            </div>

            <button
              type="button"
              onClick={handleToggleAll}
              className="btn-secondary self-start sm:self-auto"
            >
              {allExpanded ? 'Collapse all roles' : 'Expand all roles'}
            </button>
          </div>
          </Reveal>

          <div className="divide-y divide-line-subtle border-y border-line-subtle">
            {LEADERSHIP_GROUPS.map((group) => {
              const isOpen = openIds.includes(group.id);
              const domain = DOMAIN_META[group.domain];
              const panelId = `leadership-panel-${group.id}`;

              return (
                <div key={group.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleGroup(group.id)}
                      className="flex min-h-[56px] w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-paper sm:items-center sm:px-3"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-2 h-2.5 w-2.5 shrink-0 rounded-[2px]"
                          style={{ backgroundColor: domain.swatch }}
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block font-serif text-lg font-medium text-ink-primary sm:text-xl">
                            {group.organization}
                          </span>
                          <span className="mt-0.5 block text-sm text-ink-secondary">
                            {group.primaryRole}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-xs text-ink-muted sm:inline">
                          {group.period}
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          aria-hidden="true"
                          className={`text-ink-primary transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          <path d="M4 6l4 4 4-4" />
                        </svg>
                      </div>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`accordion-grid ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="accordion-inner">
                      <div className="pb-6 pl-6 pr-2 sm:pl-9 sm:pr-4">
                        <p className="mb-3 font-mono text-xs text-ink-muted sm:hidden">
                          {group.period}
                        </p>
                        <ul className="space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                          {group.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-line-subtle bg-paper p-6 sm:p-7 lg:col-span-6">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Education & Credentials
            </p>
            <h3 className="font-serif text-2xl font-medium text-ink-primary">
              {EDUCATION.institution}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-secondary">{EDUCATION.degree}</p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {EDUCATION.period} · GPA {EDUCATION.gpa}
            </p>

            <div className="mt-5 border-t border-line-subtle pt-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Relevant Coursework
              </h4>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {EDUCATION.coursework.join(', ')}
              </p>
            </div>

            <div className="mt-4 border-t border-line-subtle pt-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Certifications & Languages
              </h4>
              <ul className="space-y-1.5 text-sm text-ink-secondary">
                {EDUCATION.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
                <li>
                  Languages:{' '}
                  {EDUCATION.languages.map((lang) => `${lang.name} (${lang.level})`).join(', ')}
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-lg border border-line-subtle bg-canvas p-6 sm:p-7 lg:col-span-6">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Competition & Grant Honours
            </p>
            <h3 className="font-serif text-2xl font-medium text-ink-primary">
              Verified academic and national distinctions
            </h3>

            <ul className="mt-5 divide-y divide-line-subtle">
              {HONOURS.map((honour) => (
                <li key={honour.title} className="flex items-baseline gap-4 py-3 first:pt-0 last:pb-0">
                  <span className="shrink-0 font-mono text-xs font-medium text-ink-muted">
                    {honour.year}
                  </span>
                  <span className="text-sm leading-snug text-ink-primary">{honour.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-lg border border-line-subtle bg-paper p-5 sm:p-7">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-xl font-medium text-ink-primary">
                GitHub contribution activity
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                Generated automatically every 12 hours from public commit history on GitHub Actions.
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary self-start text-sm sm:self-auto"
            >
              View GitHub profile
            </a>
          </div>

          <div className="relative overflow-x-auto rounded-md border border-line-subtle bg-canvas p-3">
            {graphState === 'loading' && (
              <p
                role="status"
                className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs text-ink-muted"
              >
                Loading GitHub contribution graph...
              </p>
            )}

            {graphState === 'error' ? (
              <div className="py-8 text-center">
                <p className="text-sm text-ink-secondary">
                  Could not load the live GitHub contribution SVG right now.
                </p>
                <button
                  type="button"
                  onClick={() => setGraphAttempt((n) => n + 1)}
                  className="btn-secondary mt-3 text-sm"
                >
                  Retry loading graph
                </button>
              </div>
            ) : (
              <img
                ref={imgRef}
                src={snakeSrc}
                width={880}
                height={192}
                onLoad={() => setGraphState('loaded')}
                onError={() => setGraphState('error')}
                alt="Animated GitHub contribution grid showing Puguh Muqoddam commit activity"
                className={`mx-auto h-auto w-full min-w-[640px] max-w-[1280px] transition-opacity duration-150 ${
                  graphState === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
