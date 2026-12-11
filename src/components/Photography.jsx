import { useState, useMemo, useEffect, useRef } from 'react';
import { PHOTOGRAPHY_ARCHIVE, PHOTOGRAPHY_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';

const CATEGORY_SWATCH = {
  coast: 'var(--color-1)',
  architecture: 'var(--color-2)',
  night: 'var(--color-3)',
};

const CATEGORY_LABEL = {
  coast: 'Coast & Horizon',
  architecture: 'Architecture & Campus',
  night: 'Night Sky',
};

export default function Photography() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  const visiblePhotos = useMemo(
    () =>
      selectedCategory === 'all'
        ? PHOTOGRAPHY_ARCHIVE
        : PHOTOGRAPHY_ARCHIVE.filter((photo) => photo.category === selectedCategory),
    [selectedCategory]
  );

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  const openLightbox = (index, buttonEl) => {
    triggerRef.current = buttonEl;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (activeIndex === null) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, visiblePhotos.length]);

  return (
    <section
      id="photography"
      className="border-b border-line-subtle bg-canvas py-14 sm:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                Field Photography
              </p>
              <h2 className="section-title text-ink-primary">
                Original frames across East Java, edited in Lightroom
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Personal architectural, coastal, and night-sky studies captured between campus
                work in Surabaya and coastal field visits in Bangkalan. Select any frame to inspect
                it at full resolution.
              </p>
            </div>

            <p role="status" aria-live="polite" className="font-mono text-xs text-ink-muted">
              Showing {visiblePhotos.length} of {PHOTOGRAPHY_ARCHIVE.length} frames
            </p>
          </div>
        </Reveal>

        <div
          className="mb-8 flex flex-wrap gap-2 border-b border-line-subtle pb-5"
          role="group"
          aria-label="Filter photography by subject"
        >
          {PHOTOGRAPHY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setActiveIndex(null);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-ink-primary bg-ink-primary text-canvas'
                    : 'border-line-strong bg-canvas text-ink-primary hover:bg-paper'
                }`}
              >
                {category.swatch && (
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                    style={{ backgroundColor: category.swatch }}
                    aria-hidden="true"
                  />
                )}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <div
          key={selectedCategory}
          className="filter-fade columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 2xl:columns-4"
        >
          {visiblePhotos.map((photo, index) => (
            <Reveal
              key={photo.id}
              delay={(index % 4) * 70}
              className="break-inside-avoid"
            >
              <figure className="group overflow-hidden rounded-lg border border-line-subtle bg-paper">
                <button
                  type="button"
                  onClick={(event) => openLightbox(index, event.currentTarget)}
                  aria-label={`Inspect photograph: ${photo.title}`}
                  className="block w-full text-left"
                >
                  <div className="overflow-hidden bg-canvas">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      alt={photo.caption}
                      className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-4">
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono text-ink-muted">
                        <span
                          className="h-2 w-2 rounded-[1px]"
                          style={{ backgroundColor: CATEGORY_SWATCH[photo.category] }}
                          aria-hidden="true"
                        />
                        {CATEGORY_LABEL[photo.category]}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {photo.width > photo.height ? 'Landscape' : 'Portrait'}
                      </span>
                    </div>
                    <p className="font-serif text-base font-medium text-ink-primary">
                      {photo.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {photo.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div className="filter-fade flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-line-subtle bg-canvas">
            <div className="flex items-center justify-between gap-4 border-b border-line-subtle px-5 py-3">
              <div className="min-w-0">
                <p
                  id="lightbox-title"
                  className="truncate font-serif text-lg font-medium text-ink-primary"
                >
                  {activePhoto.title}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  Frame {activeIndex + 1} of {visiblePhotos.length} ·{' '}
                  {CATEGORY_LABEL[activePhoto.category]}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                className="btn-secondary shrink-0 px-3.5 text-sm"
              >
                Close
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-paper p-4 sm:p-6">
              <img
                src={activePhoto.src}
                width={activePhoto.width}
                height={activePhoto.height}
                alt={activePhoto.caption}
                className="max-h-[68vh] w-auto max-w-full rounded object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-line-subtle bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-secondary">{activePhoto.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  className="btn-secondary px-3.5 text-sm"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visiblePhotos.length)
                  }
                  className="btn-secondary px-3.5 text-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
