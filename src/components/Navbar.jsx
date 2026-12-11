import { useState, useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

const LEFT_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Capabilities', href: '#capabilities' },
  { name: 'Leadership', href: '#leadership' },
];

const RIGHT_LINKS = [
  { name: 'Publication', href: '#publication' },
  { name: 'Contact', href: '#contact' },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

function AnchorP() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 21 24"
      width="15"
      height="17"
      aria-hidden="true"
      className="brand-pm-mark shrink-0"
    >
      <path
        d="M1 2 H12.4 C17.1 2 19.9 4.5 19.9 8.7 C19.9 12.9 17.1 15.4 12.4 15.4 H7.3 V20.1 H10.2 V22 H1 V20.1 H3.5 V3.9 H1 V2 Z M7.3 4.6 V12.7 H11.8 C14.3 12.7 15.6 11.3 15.6 8.7 C15.6 6.1 14.3 4.6 11.8 4.6 H7.3 Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

function AnchorSlantedM() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 27 24"
      width="19"
      height="17"
      aria-hidden="true"
      className="brand-pm-mark brand-pm-interactive pm-anchor-m shrink-0"
    >
      <polygon className="pm-stroke-1" points="1,2 10.5,22 1,22" fill="currentColor" />
      <polygon className="pm-stroke-2" points="4.4,2 8.7,2 18.2,22 13.9,22" fill="currentColor" />
      <polygon className="pm-stroke-3" points="12.2,2 16.5,2 26.0,22 21.7,22" fill="currentColor" />
    </svg>
  );
}

export default function Navbar({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const y = window.scrollY;
      setIsScrolled(y > 48);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setScrollProgress(ratio);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-canvas transition-colors duration-200 ${
        isScrolled ? 'border-b border-line-subtle' : 'border-b border-transparent'
      }`}
    >
      <div className="editorial-container relative flex h-16 items-center justify-between gap-3">
        {/* Desktop Left Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1.5 lg:flex">
          <ul className="flex items-center gap-1.5">
            {LEFT_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-line-subtle bg-paper px-3.5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:border-line-strong hover:bg-canvas"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Centered Anthropic-style Kinetic Letter-Collapse Wordmark -> PM Monogram */}
        <a
          href="#top"
          aria-label={`${PROFILE.name}, back to top`}
          className="brand-pm-trigger inline-flex min-h-[44px] items-center text-ink-primary lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          <span
            aria-hidden="true"
            data-scrolled={isScrolled}
            className="pm-morph-wordmark font-sans text-[15px] font-bold uppercase tracking-[0.14em] text-ink-primary sm:text-[16px]"
          >
            <AnchorP />
            <span className="pm-collapse-seg pm-collapse-middle">UGUH</span>
            <AnchorSlantedM />
            <span className="pm-collapse-seg pm-collapse-tail">UQODDAM</span>
          </span>
        </a>

        {/* Desktop Right Navigation & Theme Toggle */}
        <div className="hidden items-center gap-1.5 lg:flex">
          <nav aria-label="Secondary" className="flex items-center gap-1.5">
            <ul className="flex items-center gap-1.5">
              {RIGHT_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-line-subtle bg-paper px-3.5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:border-line-strong hover:bg-canvas"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDarkMode}
            className="ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong bg-canvas px-3.5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-paper"
          >
            {isDarkMode ? (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span>{isDarkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDarkMode}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-line-strong bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:bg-paper"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] items-center rounded-md border border-line-strong bg-canvas px-3 text-sm font-medium text-ink-primary transition-colors hover:bg-paper"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Analogous Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="reading-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile & Tablet Navigation Drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile primary"
          className="border-t border-line-subtle bg-canvas lg:hidden"
        >
          <ul className="editorial-container flex flex-col gap-1 py-3">
            {ALL_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-ink-primary hover:bg-paper"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
