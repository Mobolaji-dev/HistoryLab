import { useEffect, useState } from 'react';
import { getVisibleFaqItems } from '../utils/getVisibleFaqItems';
import '../styles/components/Nav.css';

const BASE_NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

/**
 * Top navigation bar overlaid on the hero.
 * Hidden and inert while the room is dark; fades in when the lamp turns on.
 * Keeps top-center clear so the hanging lamp has unobstructed space.
 */
export default function Nav({ isDark, shouldAnimateEntrance }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const visibleMenuOpen = !isDark && isMenuOpen;
  const hasVisibleFaq = getVisibleFaqItems().length > 0;
  const navLinks = hasVisibleFaq
    ? BASE_NAV_LINKS
    : BASE_NAV_LINKS.filter((item) => item.href !== '#faq');

  // Close the mobile menu on Escape so keyboard users can dismiss it easily.
  useEffect(() => {
    if (!visibleMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleMenuOpen]);

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const navClassNames = ['site-nav'];
  if (!isDark) {
    navClassNames.push('site-nav--lit');
  }
  if (shouldAnimateEntrance) {
    navClassNames.push('site-nav--animated');
  }

  return (
    <header
      className={navClassNames.join(' ')}
      data-theme="dark"
      inert={isDark ? true : undefined}
      aria-hidden={isDark ? true : undefined}
    >
      <div className="site-nav__inner">
        <a href="#top" className="site-nav__wordmark">
          HistoryLab
        </a>

        <nav className="site-nav__desktop" aria-label="Primary">
          <ul className="site-nav__list">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="site-nav__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={visibleMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={visibleMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={handleToggleMenu}
        >
          <svg
            className="site-nav__toggle-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {visibleMenuOpen ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {visibleMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="site-nav__mobile-drawer"
          aria-label="Mobile navigation"
        >
          <ul className="site-nav__mobile-list">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="site-nav__mobile-link"
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
