import { PROFILE, DOMAIN_META, HERO_TRIPTYCH } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="top" className="border-b border-line-subtle bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal delay={0}>
              <p className="mb-4 text-sm font-medium text-ink-muted">
                {PROFILE.location}
              </p>
              <h1 className="hero-title mb-6 text-ink-primary">
                Systems architecture for student governance, B2B travel, and coastal communities.
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p className="mb-8 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                I am {PROFILE.name}, an Islamic Economics undergraduate at Universitas Airlangga (GPA 3.74/4.00).
                I lead statutory legislation and legal-tech infrastructure at BLM FEB UNAIR, direct B2B operations
                and web engineering as CEO of Mubarak Miles Tour, and apply econometric methods to community
                enterprise programs in East Java.
              </p>
            </Reveal>

            <Reveal delay={170}>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href="#work" className="btn-primary">
                  Review selected systems
                </a>
                <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                  Email {PROFILE.email}
                </a>
              </div>

              <blockquote className="mt-10 border-l-2 border-line-strong pl-4 font-serif text-base italic text-ink-secondary">
                &ldquo;{PROFILE.motto}&rdquo;
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={220} className="lg:col-span-5">
            <aside
              aria-label="Current roles and verified records"
              className="editorial-hover-card overflow-hidden rounded-lg border border-line-subtle bg-paper"
            >
              <div className="tricolor-rule" aria-hidden="true">
                <span style={{ backgroundColor: 'var(--color-1)' }} />
                <span style={{ backgroundColor: 'var(--color-2)' }} />
                <span style={{ backgroundColor: 'var(--color-3)' }} />
              </div>

              <div className="p-5 sm:p-6">
                <h2 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Current Mandate
                </h2>

                <ul className="divide-y divide-line-subtle">
                  {PROFILE.currentRoles.map((item) => {
                    const domain = DOMAIN_META[item.domain];
                    return (
                      <li key={item.role} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px]"
                            style={{ backgroundColor: domain.swatch }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink-primary">{item.role}</p>
                            <p className="text-sm text-ink-secondary">{item.org}</p>
                            <p className="mt-0.5 font-mono text-xs text-ink-muted">{item.period}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-line-subtle pt-5">
                  <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                    Verified Figures
                  </h3>
                  <dl className="grid grid-cols-2 gap-4">
                    {PROFILE.verifiedMetrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <dt className="flex items-center gap-2 font-serif text-2xl font-medium text-ink-primary">
                          <span
                            className="h-2 w-2 shrink-0 rounded-[1px]"
                            style={{ backgroundColor: metric.accentVar }}
                            aria-hidden="true"
                          />
                          <span>{metric.value}</span>
                        </dt>
                        <dd className="mt-1 text-xs leading-snug text-ink-secondary">
                          {metric.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Original Field Photography Triptych */}
        <Reveal delay={260} className="mt-12 lg:mt-16">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Original Field Photography · East Java
            </p>
            <a
              href="#photography"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-ink-primary underline decoration-line-strong underline-offset-4 hover:decoration-ink-primary"
            >
              Browse all 15 frames
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
            {HERO_TRIPTYCH.map((photo, idx) => (
              <figure key={photo.id} className={`group ${photo.spanClass}`}>
                <a
                  href="#photography"
                  className="block overflow-hidden rounded-lg border border-line-subtle bg-paper"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden md:h-[260px] lg:h-[310px] md:aspect-auto">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      decoding="async"
                      alt={photo.caption}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
                <figcaption className="mt-2.5 flex items-baseline gap-2 text-xs text-ink-secondary">
                  <span
                    className="h-2 w-2 shrink-0 rounded-[1px]"
                    style={{ backgroundColor: photo.accentVar }}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-ink-primary">{photo.title}.</strong>{' '}
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
