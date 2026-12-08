import { useCallback, useEffect, useRef, useState } from 'react';
import { VAULT_COPY, almostLost } from '../../data/almostLost';
import { useLightMode } from '../../hooks/useLightMode';
import { trackEvent } from '../../utils/track';
import SectionHeading from '../ui/SectionHeading';
import LightToggle from './LightToggle';
import VaultStage from './VaultStage';
import '../../styles/vault/VaultSection.css';

let hasLoggedProdPlaceholderError = false;

function checkReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Dark archive wall ("Almost lost") displaying 3 to 6 pinned papers.
 * Reveals papers via pointer-only flashlight on desktop, scroll/tap on touch
 * devices, or the "Light up the room" toggle button.
 */
export default function VaultSection() {
  const mode = useLightMode();
  const [isReducedMotion] = useState(checkReducedMotion);
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [isRoomLit, setIsRoomLit] = useState(checkReducedMotion);
  const hasTrackedFirstRef = useRef(false);

  const shouldHideInProd = almostLost.isPlaceholder && !import.meta.env.DEV;
  const showDevReviewBanner =
    import.meta.env.DEV && !almostLost.reviewedByOwner;

  // Progressive enhancement: apply the dimmed state only after mount.
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsEnhanced(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  // Placeholder, owner-review, and item-count checks.
  useEffect(() => {
    if (shouldHideInProd) {
      if (!hasLoggedProdPlaceholderError) {
        hasLoggedProdPlaceholderError = true;
        console.error(
          '[HistoryLab] VaultSection omitted in production because almostLost.isPlaceholder is true.'
        );
      }
      return;
    }

    if (import.meta.env.DEV && !almostLost.reviewedByOwner) {
      console.warn(`[HistoryLab] ${VAULT_COPY.reviewBanner}`);
    }

    if (
      import.meta.env.DEV &&
      (almostLost.items.length < 3 || almostLost.items.length > 6)
    ) {
      console.warn(
        `[HistoryLab] VaultSection expects 3 to 6 items, received ${almostLost.items.length}.`
      );
    }
  }, [shouldHideInProd]);

  const handleFirstInteract = useCallback((via) => {
    if (hasTrackedFirstRef.current) {
      return;
    }
    hasTrackedFirstRef.current = true;
    trackEvent('vault_first_interaction', { via });
  }, []);

  const handleToggleRoom = useCallback(() => {
    setIsRoomLit((prev) => {
      const nextPressed = !prev;
      trackEvent('vault_toggle', { pressed: nextPressed });
      return nextPressed;
    });
  }, []);

  if (shouldHideInProd) {
    return null;
  }

  return (
    <section
      id="almost-lost"
      className="vault-section"
      aria-labelledby="vault-heading"
      data-theme="dark"
    >
      <div className="vault-section__container">
        {showDevReviewBanner && (
          <p className="vault-section__dev-banner" role="status">
            {VAULT_COPY.reviewBanner}
          </p>
        )}

        <SectionHeading
          id="vault-heading"
          title={VAULT_COPY.heading}
          intro={VAULT_COPY.intro}
        />

        <div className="vault-section__controls">
          <LightToggle
            isLit={isRoomLit}
            onToggle={handleToggleRoom}
            label={VAULT_COPY.toggleLabel}
          />
          <p className="vault-section__hint">
            {mode === 'pointer' ? VAULT_COPY.pointerHint : VAULT_COPY.touchHint}
          </p>
        </div>

        <VaultStage
          items={almostLost.items}
          mode={mode}
          isEnhanced={isEnhanced}
          isReducedMotion={isReducedMotion}
          isRoomLit={isRoomLit}
          onFirstInteract={handleFirstInteract}
        />

        <p className="vault-section__closing">{VAULT_COPY.closingLine}</p>
      </div>
    </section>
  );
}
