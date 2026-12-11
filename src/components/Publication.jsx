import { PUBLICATION } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Publication() {
  return (
    <section
      id="publication"
      className="border-b border-line-subtle bg-paper py-14 sm:py-20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Published Research
            </p>
            <h2 className="section-title text-ink-primary">
              Peer-reviewed journal publication
            </h2>

            {PUBLICATION.image && (
              <figure className="mt-6">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-line-subtle bg-canvas">
                  <img
                    src={PUBLICATION.image.src}
                    width={PUBLICATION.image.width}
                    height={PUBLICATION.image.height}
                    loading="lazy"
                    decoding="async"
                    alt={PUBLICATION.image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[11px] text-ink-muted">
                  {PUBLICATION.image.caption}
                </figcaption>
              </figure>
            )}
          </Reveal>

          <Reveal delay={70} className="lg:col-span-8">
            <article className="editorial-hover-card rounded-lg border border-line-subtle bg-canvas p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs">
                <span
                  className="inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-medium text-ink-primary"
                  style={{ backgroundColor: 'var(--tint-3)' }}
                >
                  <span
                    className="h-2 w-2 rounded-[1px]"
                    style={{ backgroundColor: 'var(--color-3)' }}
                    aria-hidden="true"
                  />
                  Published {PUBLICATION.year}
                </span>
                <span className="font-mono text-ink-muted">DOI {PUBLICATION.doi}</span>
              </div>

              <h3 className="font-serif text-xl font-medium leading-snug text-ink-primary sm:text-2xl">
                {PUBLICATION.title}
              </h3>

              <p className="mt-3 text-sm font-medium text-ink-secondary">
                {PUBLICATION.authors}
              </p>
              <p className="mt-1 text-sm italic text-ink-muted">{PUBLICATION.journal}</p>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {PUBLICATION.context}
              </p>

              <div className="mt-6">
                <a
                  href={PUBLICATION.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary gap-2"
                >
                  <span>Read article via DOI</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M6 3h7v7M13 3L5 11" />
                  </svg>
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
