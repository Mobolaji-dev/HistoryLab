import { useRef } from 'react';
import { usePointerLight } from '../../hooks/usePointerLight';
import VaultPlate from './VaultPlate';
import '../../styles/vault/VaultStage.css';

/**
 * Stage holding the 3 to 6 archival plates and, in pointer mode, the single
 * GPU-isolated flashlight overlay driven by --x and --y coordinates.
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

  usePointerLight({
    stageRef,
    isActive: showPointerOverlay && !isRoomLit,
    onFirstInteract,
  });

  const overlayClasses = ['vault-stage__overlay'];
  if (isRoomLit) {
    overlayClasses.push('vault-stage__overlay--lit');
  }

  return (
    <div ref={stageRef} className="vault-stage">
      <ul className="vault-stage__list">
        {items.map((item) => (
          <li key={item.id} className="vault-stage__item">
            <VaultPlate
              item={item}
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
