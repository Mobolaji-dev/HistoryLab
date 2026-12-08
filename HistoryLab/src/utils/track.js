/**
 * Lightweight analytics event helper.
 * Logs events in development so real analytics wiring can be dropped in here later.
 */
export function trackEvent(eventName, payload = {}) {
  if (import.meta.env.DEV) {
    console.debug('[HistoryLab track]', eventName, payload);
  }
}
