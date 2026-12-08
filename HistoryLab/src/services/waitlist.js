const WAITLIST_URL = import.meta.env.VITE_WAITLIST_URL || '';
export const WAITLIST_CONNECTED = Boolean(WAITLIST_URL);

const DEV_SIMULATED_DELAY_MS = 800;
let hasLoggedDisconnectedError = false;

/**
 * Waitlist submission service.
 *
 * Future backend contract (when VITE_WAITLIST_URL is configured):
 * - Request: POST JSON `{ email }` with `Content-Type: application/json` to VITE_WAITLIST_URL.
 * - Responses:
 *   - 2xx: returns `{ ok: true }`.
 *   - 409 (already on the list): treated as success, returns `{ ok: true }`.
 *   - 429 (rate limited): returns `{ ok: false, message: 'Too many attempts. Please try again in a minute.' }`.
 *   - Network failure: returns `{ ok: false, message: "We couldn't reach the server. Check your connection and try again." }`.
 *   - Any other non-2xx status: returns `{ ok: false, message: 'Something went wrong on our side. Please try again.' }`.
 */
export async function submitEmail(email) {
  if (!WAITLIST_CONNECTED) {
    if (import.meta.env.DEV) {
      await new Promise((resolve) => {
        window.setTimeout(resolve, DEV_SIMULATED_DELAY_MS);
      });
      return { ok: true };
    }

    if (!hasLoggedDisconnectedError) {
      hasLoggedDisconnectedError = true;
      console.error(
        '[HistoryLab] Waitlist endpoint is not configured (VITE_WAITLIST_URL is unset).'
      );
    }

    return {
      ok: false,
      message: "Signups aren't open just yet. Please check back soon.",
    };
  }

  try {
    const response = await fetch(WAITLIST_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (response.ok || response.status === 409) {
      return { ok: true };
    }

    if (response.status === 429) {
      return {
        ok: false,
        message: 'Too many attempts. Please try again in a minute.',
      };
    }

    return {
      ok: false,
      message: 'Something went wrong on our side. Please try again.',
    };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the server. Check your connection and try again.",
    };
  }
}
