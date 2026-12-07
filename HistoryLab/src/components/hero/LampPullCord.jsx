import '../../styles/hero/LampPullCord.css';

const BASE_CORD_HEIGHT_PX = 42;

/**
 * Hanging library lamp and interactive pull cord at top-center of the hero.
 * Always remains above the dark overlay and scrolls naturally with the hero.
 */
export default function LampPullCord({
  lampStatus,
  pullDistance,
  pullProgress,
  isDragging,
  isSpringingBack,
  isSwingingPendulum,
  isWiggling,
  cordHandlers,
}) {
  const isLit = lampStatus === 'lit';
  const isDark = lampStatus === 'dark';

  const wrapperClasses = ['lamp-pull-cord'];
  if (isDark && !isDragging && !isWiggling) {
    wrapperClasses.push('lamp-pull-cord--swaying');
  }
  if (isWiggling) {
    wrapperClasses.push('lamp-pull-cord--wiggling');
  }
  if (isSwingingPendulum) {
    wrapperClasses.push('lamp-pull-cord--pendulum');
  }
  if (isLit) {
    wrapperClasses.push('lamp-pull-cord--lit');
  }

  const bulbGlowOpacity = isLit ? 1 : Math.min(0.85, pullProgress * 0.85);
  const cordScaleY = 1 + pullDistance / BASE_CORD_HEIGHT_PX;

  const cordLineStyle = {
    transform: `scaleY(${cordScaleY.toFixed(3)})`,
  };

  const handleStyle = {
    transform: `translateY(${pullDistance}px)`,
  };

  return (
    <div className={wrapperClasses.join(' ')} data-theme="dark">
      <div className="lamp-pull-cord__fixture" aria-hidden="true">
        <svg
          className="lamp-pull-cord__lamp-svg"
          width="116"
          height="92"
          viewBox="0 0 116 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ceiling canopy and brass stem */}
          <rect x="44" y="0" width="28" height="6" rx="2" fill="var(--color-brass)" />
          <rect x="56" y="6" width="4" height="30" fill="var(--color-brass)" />
          <rect x="51" y="34" width="14" height="8" rx="2" fill="var(--color-dark-surface)" stroke="var(--color-brass)" strokeWidth="1.5" />

          {/* Glowing bulb core inside the shade */}
          <ellipse
            cx="58"
            cy="74"
            rx="18"
            ry="8"
            fill="var(--color-light-core)"
            style={{ opacity: bulbGlowOpacity }}
          />
          <circle
            cx="58"
            cy="73"
            r="7"
            fill="var(--color-light-warm)"
            style={{ opacity: Math.max(0.18, bulbGlowOpacity) }}
          />

          {/* Brass library lamp shade */}
          <path
            d="M46 42H70L98 73H18L46 42Z"
            fill="var(--color-dark-surface)"
            stroke="var(--color-brass)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M21 71H95"
            stroke="var(--color-brass)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="lamp-pull-cord__switch-assembly">
        <span
          className={[
            'lamp-pull-cord__line',
            isSpringingBack ? 'lamp-pull-cord__line--spring' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={cordLineStyle}
          aria-hidden="true"
        />

        <button
          type="button"
          data-lamp-cord="true"
          className={[
            'lamp-pull-cord__handle',
            isSpringingBack ? 'lamp-pull-cord__handle--spring' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={handleStyle}
          aria-label="Turn on the lamp"
          tabIndex={isLit ? -1 : 0}
          aria-hidden={isLit ? true : undefined}
          disabled={isLit}
          {...cordHandlers}
        >
          <span className="lamp-pull-cord__ring" aria-hidden="true" />
        </button>

        <span
          className={[
            'lamp-pull-cord__hint',
            isLit ? 'lamp-pull-cord__hint--hidden' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        >
          Pull the cord
        </span>
      </div>
    </div>
  );
}
