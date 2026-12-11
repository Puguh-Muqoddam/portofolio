import { CAPABILITY_PILLARS, TOOLKIT_GROUPS, DOMAIN_META } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="capabilities" className="border-b border-line-subtle bg-paper py-14 sm:py-20 lg:py-24">
      <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <Reveal>
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
            Capabilities
          </p>
          <h2 className="section-title text-ink-primary">
            Engineering, legal governance, and economic rigor
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Three analogous colors organize the portfolio into three connected disciplines, keeping
            software architecture tied directly to institutional policy and budget accountability.
          </p>

          <dl className="mt-6 space-y-2.5 border-t border-line-subtle pt-5 text-sm">
            {Object.values(DOMAIN_META).map((domain) => (
              <div key={domain.id} className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: domain.swatch }}
                  aria-hidden="true"
                />
                <dt className="font-medium text-ink-primary">{domain.label}</dt>
              </div>
            ))}
          </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-line-subtle border-t border-line-subtle">
            {CAPABILITY_PILLARS.map((pillar, index) => {
              const domain = DOMAIN_META[pillar.domain];
              return (
                <Reveal key={pillar.title} delay={index * 60}>
                  <div className="py-7 first:pt-6">
                  <div className="mb-2 flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: domain.swatch }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-ink-muted">{domain.label}</span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-ink-primary sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {pillar.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={100}>
            <div className="mt-4 rounded-lg border border-line-subtle bg-canvas p-6">
            <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Technical & Operational Toolkit
            </h3>
            <div className="space-y-5">
              {TOOLKIT_GROUPS.map((group) => (
                <div key={group.label}>
                  <h4 className="mb-2 text-xs font-semibold text-ink-primary">{group.label}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-[4px] border border-line-subtle bg-paper px-2.5 py-1 text-xs font-medium text-ink-primary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
