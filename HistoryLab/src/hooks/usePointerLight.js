import { useEffect, useRef } from 'react';

/**
 * Tracks mouse and pen pointer coordinates over the vault stage and updates
 * --x and --y CSS custom properties via requestAnimationFrame.
 */
export function usePointerLight({ stageRef, isActive, onFirstInteract }) {
  const frameIdRef = useRef(null);
  const pendingCoordsRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const stage = stageRef.current;
    if (!stage) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }

      const rect = stage.getBoundingClientRect();
      const nextX = Math.round(event.clientX - rect.left);
      const nextY = Math.round(event.clientY - rect.top);
      pendingCoordsRef.current = { x: nextX, y: nextY };

      onFirstInteract('pointer');

      if (frameIdRef.current !== null) {
        return;
      }

      frameIdRef.current = window.requestAnimationFrame(() => {
        frameIdRef.current = null;
        const coords = pendingCoordsRef.current;
        if (!coords || !stageRef.current) {
          return;
        }
        stageRef.current.style.setProperty('--x', `${coords.x}px`);
        stageRef.current.style.setProperty('--y', `${coords.y}px`);
      });
    };

    stage.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      stage.removeEventListener('pointermove', handlePointerMove);
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current);
        frameIdRef.current = null;
      }
    };
  }, [isActive, onFirstInteract, stageRef]);
}
