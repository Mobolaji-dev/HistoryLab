import { useEffect, useRef, useState } from 'react';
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
  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const visibleMenuOpen = !isDark && isMenuOpen;
  const hasVisibleFaq = getVisibleFaqItems().length > 0;
  const navLinks = hasVisibleFaq
    ? BASE_NAV_LINKS
    : BASE_NAV_LINKS.filter((item) => item.href !== '#faq');

  // Escape closes the mobile menu and returns focus to the toggle button.
  useEffect(() => {
    if (!visibleMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        if (toggleButtonRef.current) {
          toggleButtonRef.current.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleMenuOpen]);

  // Tapping or clicking outside the mobile drawer closes it.
  useEffect(() => {
    if (!visibleMenuOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      const target = event.target;
      if (
        drawerRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }
      setIsMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [visibleMenuOpen]);

  // Close the mobile drawer if the viewport widens to desktop while open.
  useEffect(() => {
    if (!visibleMenuOpen || typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleChange);
      return () => desktopQuery.removeEventListener('change', handleChange);
    }

    desktopQuery.addListener(handleChange);
    return () => desktopQuery.removeListener(handleChange);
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

  const toggleClasses = ['site-nav__toggle'];
  if (visibleMenuOpen) {
    toggleClasses.push('site-nav__toggle--open');
  }

  const drawerClasses = ['site-nav__mobile-drawer'];
  if (visibleMenuOpen) {
    drawerClasses.push('site-nav__mobile-drawer--open');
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
          <img
            className="site-nav__icon"
            src={`${import.meta.env.BASE_URL}historylab_app_icon.svg`}
            alt=""
            width={28}
            height={28}
            loading="eager"
            decoding="async"
          />
          <span>HistoryLab</span>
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
          ref={toggleButtonRef}
          type="button"
          className={toggleClasses.join(' ')}
          aria-expanded={visibleMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            visibleMenuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          onClick={handleToggleMenu}
        >
          <span className="site-nav__toggle-bars" aria-hidden="true">
            <span className="site-nav__toggle-bar site-nav__toggle-bar--top" />
            <span className="site-nav__toggle-bar site-nav__toggle-bar--middle" />
            <span className="site-nav__toggle-bar site-nav__toggle-bar--bottom" />
          </span>
        </button>
      </div>

      <nav
        ref={drawerRef}
        id="mobile-nav-drawer"
        className={drawerClasses.join(' ')}
        aria-label="Mobile navigation"
        inert={!visibleMenuOpen ? true : undefined}
        aria-hidden={!visibleMenuOpen ? true : undefined}
      >
        <ul className="site-nav__mobile-list">
          {navLinks.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="site-nav__mobile-link"
                style={{ '--link-index': index }}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
