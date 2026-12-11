import { useState, useMemo } from 'react';
import { FLAGSHIP_SYSTEMS, ACTIVE_SYSTEMS, DOMAIN_META } from '../data/portfolioData';
import Reveal from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All systems' },
  { id: 'governance', label: DOMAIN_META.governance.label },
  { id: 'economics', label: DOMAIN_META.economics.label },
  { id: 'engineering', label: DOMAIN_META.engineering.label },
];

function ExternalMark() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M6 3h7v7M13 3L5 11" />
    </svg>
  );
}

function matchesProject(item, selectedDomain, normalizedQuery) {
  const domainPass = selectedDomain === 'all' || item.domain === selectedDomain;
  if (!domainPass) return false;
  if (!normalizedQuery) return true;

  const haystack = [
    item.title,
    item.subtitle,
    item.summary,
    item.status,
    ...item.tags,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export default function Projects() {
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredFlagships = useMemo(
    () => FLAGSHIP_SYSTEMS.filter((item) => matchesProject(item, selectedDomain, normalizedQuery)),
    [selectedDomain, normalizedQuery]
  );

  const filteredActive = useMemo(
    () => ACTIVE_SYSTEMS.filter((item) => matchesProject(item, selectedDomain, normalizedQuery)),
    [selectedDomain, normalizedQuery]
  );

  const totalMatches = filteredFlagships.length + filteredActive.length;
  const totalSystems = FLAGSHIP_SYSTEMS.length + ACTIVE_SYSTEMS.length;

  const resetFilters = () => {
    setSelectedDomain('all');
    setQuery('');
  };

  return (
    <section id="work" className="border-b border-line-subtle bg-canvas py-14 sm:py-20 lg:py-24">
      <div className="editorial-container">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Selected Systems
            </p>
            <h2 className="section-title text-ink-primary">
              Production platforms, legal repositories, and tooling
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Every project below is built to solve an institutional, commercial, or community workflow
              problem, with source links shown only for public repositories.
            </p>
          </div>

          <search
            aria-label="Filter projects"
            className="w-full max-w-md lg:w-auto lg:min-w-[320px]"
          >
            <label
              htmlFor="system-search"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Search by project name or stack
            </label>
            <div className="flex gap-2">
              <input
                id="system-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Next.js, Cloudflare, RStudio..."
                className="min-h-[44px] w-full rounded-md border border-line-strong bg-canvas px-3 text-sm text-ink-primary placeholder:text-ink-muted"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="min-h-[44px] shrink-0 rounded-md border border-line-strong bg-paper px-3 text-sm font-medium text-ink-primary hover:bg-canvas"
                >
                  Clear
                </button>
              )}
            </div>
          </search>
        </div>
        </Reveal>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line-subtle pb-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by domain">
            {FILTERS.map((filter) => {
              const isSelected = selectedDomain === filter.id;
              const domainInfo = DOMAIN_META[filter.id];

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDomain(filter.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'border-ink-primary bg-ink-primary text-canvas'
                      : 'border-line-strong bg-canvas text-ink-primary hover:bg-paper'
                  }`}
                >
                  {domainInfo && (
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: domainInfo.swatch }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>

          <p role="status" aria-live="polite" className="font-mono text-xs text-ink-muted">
            Showing {totalMatches} of {totalSystems} systems
          </p>
        </div>

        {totalMatches === 0 ? (
          <div className="rounded-lg border border-line-subtle bg-paper px-6 py-10 text-center">
            <h3 className="font-serif text-xl font-medium text-ink-primary">
              No systems match your current filter
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
              {query
                ? `No entries matched "${query}" in the selected domain.`
                : 'No entries are available for the selected domain.'}
            </p>
            <button type="button" onClick={resetFilters} className="btn-secondary mt-5">
              Reset filters
            </button>
          </div>
        ) : (
          <div key={selectedDomain} className="filter-fade space-y-12">
            {filteredFlagships.length > 0 && (
              <div className="space-y-6">
                {filteredFlagships.map((project, index) => {
                  const domain = DOMAIN_META[project.domain];
                  return (
                    <Reveal key={project.id} delay={index * 70}>
                      <article className="editorial-hover-card overflow-hidden rounded-lg border border-line-subtle bg-canvas">
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="p-6 sm:p-8 lg:col-span-7">
                          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-medium text-ink-primary"
                              style={{ backgroundColor: domain.tint }}
                            >
                              <span
                                className="h-2 w-2 rounded-[1px]"
                                style={{ backgroundColor: domain.swatch }}
                                aria-hidden="true"
                              />
                              {domain.label}
                            </span>
                            <span className="font-mono text-ink-muted">
                              {project.year} / {project.status}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl font-medium text-ink-primary sm:text-[1.75rem]">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-ink-secondary">
                            {project.subtitle}
                          </p>

                          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                            {project.summary}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-[4px] border border-line-subtle bg-paper px-2.5 py-1 font-mono text-xs text-ink-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 flex flex-wrap gap-3">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary gap-2"
                              >
                                <span>{project.liveLabel}</span>
                                <ExternalMark />
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-secondary gap-2"
                              >
                                <span>Source on GitHub</span>
                                <ExternalMark />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col border-t border-line-subtle bg-paper lg:col-span-5 lg:border-l lg:border-t-0">
                          {project.image && (
                            <figure className="border-b border-line-subtle">
                              <div className="aspect-[16/10] w-full overflow-hidden bg-canvas">
                                <img
                                  src={project.image.src}
                                  width={project.image.width}
                                  height={project.image.height}
                                  loading="lazy"
                                  decoding="async"
                                  alt={project.image.alt}
                                  style={{ objectPosition: project.image.objectPosition || '50% 50%' }}
                                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                                />
                              </div>
                              <figcaption className="px-6 py-2 font-mono text-[11px] text-ink-muted sm:px-8">
                                {project.image.caption}
                              </figcaption>
                            </figure>
                          )}

                          <div className="p-6 sm:p-8">
                            <h4 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                              Technical Specification
                            </h4>
                            <dl className="divide-y divide-line-subtle">
                              {project.specs.map((spec) => (
                                <div key={spec.label} className="py-3.5 first:pt-0 last:pb-0">
                                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                                    {spec.label}
                                  </dt>
                                  <dd className="mt-1 text-sm leading-relaxed text-ink-primary">
                                    {spec.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </div>
                      </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}

            {filteredActive.length > 0 && (
              <div>
                <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Additional Platforms, Community Systems & Tooling
                </h3>

                <div className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line-subtle md:grid-cols-2 2xl:grid-cols-3">
                  {filteredActive.map((project, index) => {
                    const domain = DOMAIN_META[project.domain];
                    const isLastOddMd =
                      filteredActive.length % 2 === 1 && index === filteredActive.length - 1;
                    return (
                      <Reveal
                        key={project.id}
                        delay={(index % 3) * 85}
                        className={isLastOddMd ? 'md:col-span-2 2xl:col-span-1' : ''}
                      >
                        <article className="flex h-full flex-col justify-between border-b border-line-subtle py-6">
                        <div>
                          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-medium text-ink-primary">
                              <span
                                className="h-2 w-2 rounded-[1px]"
                                style={{ backgroundColor: domain.swatch }}
                                aria-hidden="true"
                              />
                              {domain.label}
                            </span>
                            <span className="font-mono text-ink-muted">
                              {project.year} / {project.status}
                            </span>
                          </div>

                          <h4 className="font-serif text-xl font-medium text-ink-primary">
                            {project.title}
                          </h4>
                          <p className="mt-0.5 text-sm font-medium text-ink-muted">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 space-y-3">
                          <p className="font-mono text-xs text-ink-muted">
                            {project.tags.join(' · ')}
                          </p>

                          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-primary underline decoration-line-strong underline-offset-4 hover:decoration-ink-primary"
                              >
                                <span>{project.liveLabel}</span>
                                <ExternalMark />
                              </a>
                            )}
                            {project.secondaryUrl && (
                              <a
                                href={project.secondaryUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-primary underline decoration-line-strong underline-offset-4 hover:decoration-ink-primary"
                              >
                                <span>{project.secondaryLabel}</span>
                                <ExternalMark />
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-primary underline decoration-line-strong underline-offset-4 hover:decoration-ink-primary"
                              >
                                <span>GitHub repo</span>
                                <ExternalMark />
                              </a>
                            )}
                            {!project.liveUrl && !project.repoUrl && project.note && (
                              <span className="text-xs text-ink-muted">{project.note}</span>
                            )}
                          </div>
                        </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
