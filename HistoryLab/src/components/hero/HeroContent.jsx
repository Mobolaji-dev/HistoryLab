import '../../styles/hero/HeroContent.css';

// Placeholder copy kept in one object so it is easy to edit later.
const HERO_COPY = {
  headline: 'Read history in its own words.',
  subhead:
    'HistoryLab is a library of primary sources, maps and records. Search, read in context, and keep what matters.',
  ctaLabel: 'Get early access',
  ctaHref: '#early-access',
};

/**
 * Centered hero typography and primary call to action.
 * Text remains in the DOM at opacity 0 while dark so screen readers and
 * search engines always have access to it.
 */
export default function HeroContent({ isDark, shouldAnimateEntrance }) {
  const containerClasses = ['hero-content'];
  if (!isDark) {
    containerClasses.push('hero-content--lit');
  }
  if (shouldAnimateEntrance) {
    containerClasses.push('hero-content--animated');
  }

  return (
    <div className={containerClasses.join(' ')} data-theme="dark">
      <h1 className="hero-content__headline">{HERO_COPY.headline}</h1>
      <p className="hero-content__subhead">{HERO_COPY.subhead}</p>
      <div className="hero-content__actions">
        <a
          href={HERO_COPY.ctaHref}
          className="hero-content__cta"
          tabIndex={isDark ? -1 : undefined}
          aria-hidden={isDark ? true : undefined}
        >
          {HERO_COPY.ctaLabel}
        </a>
      </div>
    </div>
  );
}
