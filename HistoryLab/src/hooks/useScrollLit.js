import { useEffect, useRef, useState } from 'react';

const MIDDLE_BAND_MARGIN = '-35% 0px -35% 0px';

/**
 * Observes a single plate in touch mode and permanently lights it once it
 * enters the middle horizontal band of the viewport.
 */
export function useScrollLit({ enabled, onFirstInteract }) {
  const plateRef = useRef(null);
  const [isScrollLit, setIsScrollLit] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    if (!enabled || isScrollLit) {
      return undefined;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const target = plateRef.current;
    if (!target) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsScrollLit(true);
            onFirstInteract('scroll');
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: MIDDLE_BAND_MARGIN, threshold: 0 }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [enabled, isScrollLit, onFirstInteract]);

  return { plateRef, isScrollLit };
}
