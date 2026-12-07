import { useCallback } from 'react';
import { usePullDrag } from '../../hooks/usePullDrag';
import BookshelfBackground from './BookshelfBackground';
import HeroContent from './HeroContent';
import LampPullCord from './LampPullCord';
import '../../styles/hero/Hero.css';

/**
 * Full-viewport (100svh) hero section containing the layered bookshelf scene,
 * warm light cone, dark contrast overlay, hero content, and top-center pull lamp.
 */
export default function Hero({
  lampStatus,
  isDark,
  shouldAnimateEntrance,
  isSwingingPendulum,
  isWiggling,
  isFlickering,
  turnOn,
  startDragging,
  cancelDragging,
}) {
  const handlePullThreshold = useCallback(() => {
    turnOn('pulled');
  }, [turnOn]);

  const handleClickActivate = useCallback(() => {
    turnOn('clicked');
  }, [turnOn]);

  const {
    pullDistance,
    pullProgress,
    isDragging,
    isSpringingBack,
    cordHandlers,
  } = usePullDrag({
    isLit: !isDark,
    onPullStart: startDragging,
    onPullCancel: cancelDragging,
    onPullThreshold: handlePullThreshold,
    onClickActivate: handleClickActivate,
  });

  // Compute opacity for the light cone and dark shroud using only GPU-composited opacity.
  let coneOpacity = 0;
  let darkShroudOpacity = 0.94;

  if (!isDark) {
    coneOpacity = 1;
    darkShroudOpacity = 0;
  } else if (isDragging) {
    coneOpacity = Number((pullProgress * 0.65).toFixed(3));
    darkShroudOpacity = Number((0.94 - pullProgress * 0.55).toFixed(3));
  }

  return (
    <section
      id="top"
      className="hero"
      aria-label="Welcome to HistoryLab"
      data-lamp-status={lampStatus}
    >
      {/* Layer 1: Blurred SVG bookshelf */}
      <BookshelfBackground />

      {/* Layer 2: Warm light cone fanning down from the lamp */}
      <div
        className={[
          'hero__light-cone',
          !isDark && shouldAnimateEntrance ? 'hero__light-cone--animated' : '',
          isFlickering ? 'hero__light-cone--flicker' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ opacity: isFlickering ? undefined : coneOpacity }}
        aria-hidden="true"
      />

      {/* Layer 3a: Lit vignette + contrast scrim behind text (>= 7:1 contrast on lit scene) */}
      <div className="hero__overlay-lit" aria-hidden="true" />

      {/* Layer 3b: Dark room shroud (0.94 opacity when off, fades to 0 when lit) */}
      <div
        className={[
          'hero__overlay-dark',
          !isDark && shouldAnimateEntrance ? 'hero__overlay-dark--animated' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ opacity: darkShroudOpacity }}
        aria-hidden="true"
      />

      {/* Layer 4: Centered hero copy and CTA */}
      <HeroContent
        isDark={isDark}
        shouldAnimateEntrance={shouldAnimateEntrance}
      />

      {/* Layer 5: Lamp and pull cord above the overlay */}
      <LampPullCord
        lampStatus={lampStatus}
        pullDistance={pullDistance}
        pullProgress={pullProgress}
        isDragging={isDragging}
        isSpringingBack={isSpringingBack}
        isSwingingPendulum={isSwingingPendulum}
        isWiggling={isWiggling}
        cordHandlers={cordHandlers}
      />
    </section>
  );
}
