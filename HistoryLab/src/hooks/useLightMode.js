import { useEffect, useState } from 'react';

const POINTER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';

function detectLightMode() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'pointer';
  }
  return window.matchMedia(POINTER_MEDIA_QUERY).matches ? 'pointer' : 'touch';
}

/**
 * Detects whether the device has a fine hover pointer ('pointer') or relies
 * on touch/coarse input ('touch'), updating live for hybrid devices.
 */
export function useLightMode() {
  const [lightMode, setLightMode] = useState(detectLightMode);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia(POINTER_MEDIA_QUERY);
    const handleChange = (event) => {
      setLightMode(event.matches ? 'pointer' : 'touch');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return lightMode;
}
