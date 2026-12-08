import { useRef } from 'react';
import { usePointerLight } from '../../hooks/usePointerLight';
import VaultPlate from './VaultPlate';
import '../../styles/vault/VaultStage.css';

/**
 * Plaster archive wall holding 3 to 6 pinned papers and, in pointer mode,
 * the single darkness/glow overlay active only while the pointer is over it.
 */
export default function VaultStage({
  items,
  mode,
  isEnhanced,
  isReducedMotion,
  isRoomLit,
  onFirstInteract,
}) {
  const stageRef = useRef(null);
  const showPointerOverlay =
    mode === 'pointer' && isEnhanced && !isReducedMotion;

  const isPointerActive = usePointerLight({
    stageRef,
    isActive: showPointerOverlay && !isRoomLit,
    onFirstInteract,
  });

  const stageClasses = ['vault-stage'];
  if (isPointerActive && !isRoomLit) {
    stageClasses.push('vault-stage--pointer-active');
  }

  const overlayClasses = ['vault-stage__overlay'];
  if (isRoomLit) {
    overlayClasses.push('vault-stage__overlay--lit');
  }

  return (
    <div ref={stageRef} className={stageClasses.join(' ')}>
      <ul className="vault-stage__list">
        {items.map((item, index) => (
          <li key={item.id} className="vault-stage__item">
            <VaultPlate
              item={item}
              index={index}
              mode={mode}
              isEnhanced={isEnhanced}
              isReducedMotion={isReducedMotion}
              isRoomLit={isRoomLit}
              onFirstInteract={onFirstInteract}
            />
          </li>
        ))}
      </ul>

      {showPointerOverlay && (
        <div className={overlayClasses.join(' ')} aria-hidden="true" />
      )}
    </div>
  );
}
