import { useState } from 'react';
import { VAULT_COPY } from '../../data/almostLost';
import { useScrollLit } from '../../hooks/useScrollLit';
import '../../styles/vault/VaultPlate.css';

// Deterministic slight tilt angles cycled by item index; halved below 768px.
const TILT_DEGREES = [-1.5, 1, -0.5, 1.5, -1, 0.5];

/**
 * Pinned parchment paper sheet representing a nearly lost historical item.
 * Always remains in the DOM for screen readers and search engines; in touch
 * mode each paper dims via an overlay and lights permanently on scroll or tap.
 */
export default function VaultPlate({
  item,
  index,
  mode,
  isEnhanced,
  isReducedMotion,
  isRoomLit,
  onFirstInteract,
}) {
  const isTouchMode = mode === 'touch' && isEnhanced && !isReducedMotion;
  const { plateRef, isScrollLit } = useScrollLit({
    enabled: isTouchMode,
    onFirstInteract,
  });
  const [isTappedLit, setIsTappedLit] = useState(false);

  const isPlateLit = !isTouchMode || isRoomLit || isScrollLit || isTappedLit;

  const handlePlateClick = () => {
    if (!isTouchMode || isPlateLit) {
      return;
    }
    setIsTappedLit(true);
    onFirstInteract('tap');
  };

  const plateClasses = ['vault-plate'];
  if (isTouchMode) {
    plateClasses.push(
      isPlateLit ? 'vault-plate--touch-lit' : 'vault-plate--unlit'
    );
  }

  const desktopTilt = TILT_DEGREES[index % TILT_DEGREES.length];
  const mobileTilt = desktopTilt / 2;
  const pinVariantClass =
    index % 2 === 0 ? 'vault-plate__pin--oxblood' : 'vault-plate__pin--gold';

  return (
    <article
      ref={plateRef}
      className={plateClasses.join(' ')}
      onClick={handlePlateClick}
    >
      <div
        className="vault-plate__paper"
        style={{
          '--paper-tilt-desktop': `${desktopTilt}deg`,
          '--paper-tilt-mobile': `${mobileTilt}deg`,
        }}
      >
        <span
          className={`vault-plate__pin ${pinVariantClass}`}
          aria-hidden="true"
        />

        <div className="vault-plate__content">
          <p className="vault-plate__era">{item.era}</p>

          <h3 className="vault-plate__title">{item.title}</h3>

          {/* Optional archival plate image field will render here in a future version. */}
          <p className="vault-plate__what">{item.whatItIs}</p>

          <p className="vault-plate__label">{VAULT_COPY.survivedLabel}</p>

          <p className="vault-plate__survived">{item.howItSurvived}</p>

          <p className="vault-plate__source">
            {VAULT_COPY.sourcePrefix}
            {item.source}
          </p>
        </div>
      </div>
    </article>
  );
}
