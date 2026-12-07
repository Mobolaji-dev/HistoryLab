import { useCallback, useEffect, useRef, useState } from 'react';

const SESSION_LIT_KEY = 'historylab:lampLit';
const SESSION_METRIC_KEY = 'historylab:lampMetric';
const AUTO_LIGHT_DELAY_MS = 5000;
const WIGGLE_DURATION_MS = 450;
const FLICKER_DURATION_MS = 260;
const PENDULUM_DURATION_MS = 720;
const SCROLL_ATTEMPT_COOLDOWN_MS = 450;

const SCROLL_KEYS = new Set([
  'ArrowDown',
  'ArrowUp',
  'PageDown',
  'PageUp',
  'Home',
  'End',
]);

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readSessionLit() {
  try {
    return window.sessionStorage.getItem(SESSION_LIT_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveSessionLit(metric) {
  try {
    window.sessionStorage.setItem(SESSION_LIT_KEY, 'true');
    if (metric) {
      window.sessionStorage.setItem(SESSION_METRIC_KEY, JSON.stringify(metric));
    }
  } catch {
    // Storage can be blocked in private browsing or strict sandbox modes.
  }
}

function shouldSkipDarkState() {
  if (typeof window === 'undefined') {
    return false;
  }
  if (prefersReducedMotion()) {
    return true;
  }
  if (window.location.hash) {
    return true;
  }
  return readSessionLit();
}

/**
 * Manages the hero lamp state machine ('dark' | 'dragging' | 'lit'),
 * required accessibility fallbacks, scroll locking while dark, and timing metrics.
 */
export function useLampState() {
  const [startedLit] = useState(shouldSkipDarkState);
  const [lampStatus, setLampStatus] = useState(() =>
    startedLit ? 'lit' : 'dark'
  );
  const [shouldAnimateEntrance, setShouldAnimateEntrance] = useState(false);
  const [isSwingingPendulum, setIsSwingingPendulum] = useState(false);
  const [isWiggling, setIsWiggling] = useState(false);
  const [isFlickering, setIsFlickering] = useState(false);
  const [activationMetric, setActivationMetric] = useState(() =>
    startedLit ? { method: 'skipped', elapsedMs: 0 } : null
  );

  const mountedAtRef = useRef(null);
  const scrollAttemptCountRef = useRef(0);
  const lastScrollAttemptAtRef = useRef(0);
  const wiggleTimeoutRef = useRef(null);
  const flickerTimeoutRef = useRef(null);
  const pendulumTimeoutRef = useRef(null);

  const isDark = lampStatus !== 'lit';

  useEffect(() => {
    mountedAtRef.current = performance.now();
  }, []);

  const triggerWiggle = useCallback(() => {
    if (wiggleTimeoutRef.current) {
      window.clearTimeout(wiggleTimeoutRef.current);
    }
    setIsWiggling(true);
    wiggleTimeoutRef.current = window.setTimeout(() => {
      setIsWiggling(false);
      wiggleTimeoutRef.current = null;
    }, WIGGLE_DURATION_MS);
  }, []);

  const triggerFlicker = useCallback(() => {
    if (flickerTimeoutRef.current) {
      window.clearTimeout(flickerTimeoutRef.current);
    }
    setIsFlickering(true);
    flickerTimeoutRef.current = window.setTimeout(() => {
      setIsFlickering(false);
      flickerTimeoutRef.current = null;
    }, FLICKER_DURATION_MS);
  }, []);

  const turnOn = useCallback((method) => {
    setLampStatus((currentStatus) => {
      if (currentStatus === 'lit') {
        return currentStatus;
      }

      const reduced = prefersReducedMotion();
      const elapsedMs =
        mountedAtRef.current !== null
          ? Math.round(performance.now() - mountedAtRef.current)
          : 0;
      const metric = { method, elapsedMs };

      setShouldAnimateEntrance(!reduced);
      setIsWiggling(false);
      setIsFlickering(false);
      setActivationMetric(metric);
      saveSessionLit(metric);

      if (!reduced) {
        if (pendulumTimeoutRef.current) {
          window.clearTimeout(pendulumTimeoutRef.current);
        }
        setIsSwingingPendulum(true);
        pendulumTimeoutRef.current = window.setTimeout(() => {
          setIsSwingingPendulum(false);
          pendulumTimeoutRef.current = null;
        }, PENDULUM_DURATION_MS);
      }

      return 'lit';
    });
  }, []);

  const startDragging = useCallback(() => {
    setLampStatus((current) => (current === 'lit' ? 'lit' : 'dragging'));
  }, []);

  const cancelDragging = useCallback(() => {
    setLampStatus((current) => {
      if (current === 'lit') {
        return 'lit';
      }
      triggerFlicker();
      return 'dark';
    });
  }, [triggerFlicker]);

  // Lock page scrolling on <html> while the room is dark; release immediately when lit.
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (!isDark) {
      htmlElement.style.overflow = '';
      return undefined;
    }

    const previousOverflow = htmlElement.style.overflow;
    htmlElement.style.overflow = 'hidden';

    return () => {
      htmlElement.style.overflow = previousOverflow;
    };
  }, [isDark]);

  // Auto-light fallback after ~5 seconds of inactivity so nobody is ever trapped.
  useEffect(() => {
    if (lampStatus !== 'dark') {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      turnOn('auto');
    }, AUTO_LIGHT_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [lampStatus, turnOn]);

  // Scroll/touch attempt fallback: first attempt wiggles the cord, second lights the lamp.
  useEffect(() => {
    if (lampStatus !== 'dark') {
      return undefined;
    }

    const handleScrollAttempt = (event) => {
      // Ignore touchmove gestures originating on the cord itself so dragging stays smooth.
      if (
        event.type === 'touchmove' &&
        event.target instanceof Element &&
        event.target.closest('[data-lamp-cord]')
      ) {
        return;
      }

      if (event.type === 'keydown' && !SCROLL_KEYS.has(event.key)) {
        return;
      }

      const now = performance.now();
      if (now - lastScrollAttemptAtRef.current < SCROLL_ATTEMPT_COOLDOWN_MS) {
        return;
      }
      lastScrollAttemptAtRef.current = now;

      if (scrollAttemptCountRef.current === 0) {
        scrollAttemptCountRef.current = 1;
        triggerWiggle();
      } else {
        turnOn('scroll');
      }
    };

    window.addEventListener('wheel', handleScrollAttempt, { passive: true });
    window.addEventListener('touchmove', handleScrollAttempt, { passive: true });
    window.addEventListener('keydown', handleScrollAttempt);

    return () => {
      window.removeEventListener('wheel', handleScrollAttempt);
      window.removeEventListener('touchmove', handleScrollAttempt);
      window.removeEventListener('keydown', handleScrollAttempt);
    };
  }, [lampStatus, triggerWiggle, turnOn]);

  // If the user navigates to a hash deep link while still dark, turn the light on.
  useEffect(() => {
    if (!isDark) {
      return undefined;
    }

    const handleHashChange = () => {
      if (window.location.hash) {
        turnOn('hash');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isDark, turnOn]);

  useEffect(() => {
    return () => {
      if (wiggleTimeoutRef.current) {
        window.clearTimeout(wiggleTimeoutRef.current);
      }
      if (flickerTimeoutRef.current) {
        window.clearTimeout(flickerTimeoutRef.current);
      }
      if (pendulumTimeoutRef.current) {
        window.clearTimeout(pendulumTimeoutRef.current);
      }
    };
  }, []);

  return {
    lampStatus,
    isDark,
    shouldAnimateEntrance,
    isSwingingPendulum,
    isWiggling,
    isFlickering,
    activationMetric,
    turnOn,
    startDragging,
    cancelDragging,
  };
}
