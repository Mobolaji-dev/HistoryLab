import { useEffect, useRef, useState } from 'react';

function checkCanObserve() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return false;
  }
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false;
  }
  return true;
}

/**
 * Observes an element once via IntersectionObserver and reveals it when visible.
 * Accepts either a numeric threshold or an options object `{ threshold, rootMargin, openIfAlreadyAbove }`.
 * Falls back to immediately visible if IntersectionObserver is unavailable or
 * the visitor prefers reduced motion.
 */
export function useInView(optionsOrThreshold = 0.15) {
  const options =
    typeof optionsOrThreshold === 'number'
      ? { threshold: optionsOrThreshold }
      : optionsOrThreshold;
  const {
    threshold = 0.15,
    rootMargin = '0px',
    openIfAlreadyAbove = false,
  } = options;

  const elementRef = useRef(null);
  const [canObserve] = useState(checkCanObserve);
  const [hasEntered, setHasEntered] = useState(() => !canObserve);

  useEffect(() => {
    if (!canObserve || hasEntered) {
      return undefined;
    }

    const target = elementRef.current;
    if (!target) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isAlreadyAboveTrigger =
            openIfAlreadyAbove &&
            entry.rootBounds &&
            entry.rootBounds.height > 0 &&
            entry.boundingClientRect.top <= entry.rootBounds.bottom;

          if (entry.isIntersecting || isAlreadyAboveTrigger) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [canObserve, hasEntered, openIfAlreadyAbove, rootMargin, threshold]);

  return {
    elementRef,
    isPendingReveal: canObserve && !hasEntered,
    isRevealed: hasEntered,
    shouldAnimate: canObserve,
  };
}
