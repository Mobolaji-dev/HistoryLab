import { useCallback, useRef, useState } from 'react';

export const PULL_THRESHOLD_PX = 64;
export const MAX_PULL_PX = 120;
const CLICK_SLOP_PX = 6;

/**
 * Handles unified mouse/touch pointer dragging on the lamp pull cord.
 * Distinguishes a tap/click from a downward pull and triggers activation past 64px.
 */
export function usePullDrag({
  isLit,
  onPullStart,
  onPullCancel,
  onPullThreshold,
  onClickActivate,
}) {
  const [pullDistance, setPullDistance] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isSpringingBack, setIsSpringingBack] = useState(false);

  const activePointerIdRef = useRef(null);
  const startPointRef = useRef({ x: 0, y: 0 });
  const movedPastSlopRef = useRef(false);
  const activatedDuringDragRef = useRef(false);
  const suppressNextClickRef = useRef(false);

  const resetPointerState = useCallback(() => {
    activePointerIdRef.current = null;
    movedPastSlopRef.current = false;
    setIsDragging(false);
  }, []);

  const handlePointerDown = useCallback(
    (event) => {
      if (isLit) {
        return;
      }
      // Only handle primary mouse button; touch and pen use button 0 as well.
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      suppressNextClickRef.current = false;
      activatedDuringDragRef.current = false;
      movedPastSlopRef.current = false;
      activePointerIdRef.current = event.pointerId;
      startPointRef.current = { x: event.clientX, y: event.clientY };

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable in synthetic test events.
      }
    },
    [isLit]
  );

  const handlePointerMove = useCallback(
    (event) => {
      if (
        isLit ||
        activatedDuringDragRef.current ||
        activePointerIdRef.current !== event.pointerId
      ) {
        return;
      }

      const deltaX = event.clientX - startPointRef.current.x;
      const deltaY = event.clientY - startPointRef.current.y;

      if (!movedPastSlopRef.current) {
        if (
          Math.abs(deltaY) < CLICK_SLOP_PX &&
          Math.abs(deltaX) < CLICK_SLOP_PX
        ) {
          return;
        }
        movedPastSlopRef.current = true;
        setIsDragging(true);
        setIsSpringingBack(false);
        onPullStart();
      }

      const clampedPull = Math.min(MAX_PULL_PX, Math.max(0, deltaY));
      setPullDistance(clampedPull);

      if (clampedPull >= PULL_THRESHOLD_PX) {
        activatedDuringDragRef.current = true;
        suppressNextClickRef.current = true;
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
          // Pointer may already be released.
        }
        resetPointerState();
        setIsSpringingBack(true);
        setPullDistance(0);
        onPullThreshold();
      }
    },
    [isLit, onPullStart, onPullThreshold, resetPointerState]
  );

  const handlePointerEnd = useCallback(
    (event) => {
      if (activePointerIdRef.current !== event.pointerId) {
        return;
      }

      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Pointer may already be released.
      }

      const wasDragging = movedPastSlopRef.current;
      const alreadyActivated = activatedDuringDragRef.current;
      resetPointerState();

      if (alreadyActivated) {
        return;
      }

      if (wasDragging) {
        // Prevent the browser's trailing click event from turning on an aborted drag.
        suppressNextClickRef.current = true;
        setIsSpringingBack(true);
        setPullDistance(0);
        onPullCancel();
      }
    },
    [onPullCancel, resetPointerState]
  );

  const handleClick = useCallback(() => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (isLit) {
      return;
    }
    onClickActivate();
  }, [isLit, onClickActivate]);

  const pullProgress = Math.min(1, pullDistance / PULL_THRESHOLD_PX);

  return {
    pullDistance,
    pullProgress,
    isDragging,
    isSpringingBack,
    cordHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onClick: handleClick,
    },
  };
}
