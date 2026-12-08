import { useState } from 'react';
import { VAULT_COPY } from '../../data/almostLost';
import { useScrollLit } from '../../hooks/useScrollLit';
import '../../styles/vault/VaultPlate.css';

/**
 * Typographic archival plate representing a nearly lost historical item.
 * Always remains in the DOM for screen readers and search engines; in touch
 * mode each plate lights permanently on scroll into the middle band or on tap.
 */
export default function VaultPlate({
  item,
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
    plateClasses.push(isPlateLit ? 'vault-plate--touch-lit' : 'vault-plate--unlit');
  }

  return (
    <article
      ref={plateRef}
      className={plateClasses.join(' ')}
      onClick={handlePlateClick}
    >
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
    </article>
  );
}
