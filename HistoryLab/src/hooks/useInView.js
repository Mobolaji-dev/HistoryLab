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
 * Falls back to immediately visible if IntersectionObserver is unavailable or
 * the visitor prefers reduced motion.
 */
export function useInView(threshold = 0.15) {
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
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [canObserve, hasEntered, threshold]);

  return {
    elementRef,
    isPendingReveal: canObserve && !hasEntered,
    isRevealed: hasEntered,
    shouldAnimate: canObserve,
  };
}
