import { useState, useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Capabilities', href: '#capabilities' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Publication', href: '#publication' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-canvas">
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-semibold tracking-tight text-ink-primary hover:opacity-80"
        >
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            <span className="h-3.5 w-1.5 rounded-[1px]" style={{ backgroundColor: 'var(--color-1)' }} />
            <span className="h-3.5 w-1.5 rounded-[1px]" style={{ backgroundColor: 'var(--color-2)' }} />
            <span className="h-3.5 w-1.5 rounded-[1px]" style={{ backgroundColor: 'var(--color-3)' }} />
          </span>
          <span className="font-serif text-lg font-medium">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-paper hover:text-ink-primary"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-2 border-l border-line-subtle pl-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDarkMode}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-line-strong bg-canvas px-3 text-sm font-medium text-ink-primary transition-colors hover:bg-paper"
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
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDarkMode}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-line-strong bg-canvas px-2.5 text-xs font-medium text-ink-primary hover:bg-paper"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] items-center rounded-md border border-line-strong bg-canvas px-3 text-sm font-medium text-ink-primary hover:bg-paper"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile primary"
          className="border-t border-line-subtle bg-canvas md:hidden"
        >
          <ul className="editorial-container flex flex-col gap-1 py-3">
            {NAV_LINKS.map((link) => (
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
