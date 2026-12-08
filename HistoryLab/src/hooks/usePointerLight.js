import { useEffect, useRef, useState } from 'react';

function isPointerDevice(event) {
  return event.pointerType === 'mouse' || event.pointerType === 'pen';
}

/**
 * Controls the wall's pointer-only flashlight.
 * Sets --x and --y on pointerenter before activating on the next animation frame
 * so the beam opens at the exact entry point and closes completely on leave.
 */
export function usePointerLight({ stageRef, isActive, onFirstInteract }) {
  const [isPointerOverWall, setIsPointerOverWall] = useState(false);
  const enterFrameIdRef = useRef(null);
  const moveFrameIdRef = useRef(null);
  const pendingCoordsRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!isActive || !stage) {
      return undefined;
    }

    const updateCoords = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      const nextX = Math.round(clientX - rect.left);
      const nextY = Math.round(clientY - rect.top);
      stage.style.setProperty('--x', `${nextX}px`);
      stage.style.setProperty('--y', `${nextY}px`);
    };

    const handlePointerEnter = (event) => {
      if (!isPointerDevice(event)) {
        return;
      }

      if (enterFrameIdRef.current !== null) {
        window.cancelAnimationFrame(enterFrameIdRef.current);
      }

      // Apply entry coordinates first so the hole expands from the pointer's exact spot.
      updateCoords(event.clientX, event.clientY);
      onFirstInteract('pointer');

      enterFrameIdRef.current = window.requestAnimationFrame(() => {
        enterFrameIdRef.current = null;
        setIsPointerOverWall(true);
      });
    };

    const handlePointerMove = (event) => {
      if (!isPointerDevice(event)) {
        return;
      }

      const rect = stage.getBoundingClientRect();
      pendingCoordsRef.current = {
        x: Math.round(event.clientX - rect.left),
        y: Math.round(event.clientY - rect.top),
      };

      if (moveFrameIdRef.current !== null) {
        return;
      }

      moveFrameIdRef.current = window.requestAnimationFrame(() => {
        moveFrameIdRef.current = null;
        const coords = pendingCoordsRef.current;
        if (!coords || !stageRef.current) {
          return;
        }
        stageRef.current.style.setProperty('--x', `${coords.x}px`);
        stageRef.current.style.setProperty('--y', `${coords.y}px`);
        setIsPointerOverWall(true);
      });
    };

    const handlePointerLeave = (event) => {
      if (!isPointerDevice(event)) {
        return;
      }

      if (enterFrameIdRef.current !== null) {
        window.cancelAnimationFrame(enterFrameIdRef.current);
        enterFrameIdRef.current = null;
      }
      if (moveFrameIdRef.current !== null) {
        window.cancelAnimationFrame(moveFrameIdRef.current);
        moveFrameIdRef.current = null;
      }

      setIsPointerOverWall(false);
    };

    stage.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      stage.removeEventListener('pointerenter', handlePointerEnter);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      if (enterFrameIdRef.current !== null) {
        window.cancelAnimationFrame(enterFrameIdRef.current);
        enterFrameIdRef.current = null;
      }
      if (moveFrameIdRef.current !== null) {
        window.cancelAnimationFrame(moveFrameIdRef.current);
        moveFrameIdRef.current = null;
      }
      setIsPointerOverWall(false);
    };
  }, [isActive, onFirstInteract, stageRef]);

  return isActive && isPointerOverWall;
}
