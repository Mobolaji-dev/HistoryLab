const WAITLIST_URL = import.meta.env.VITE_WAITLIST_URL || '';
const SIMULATED_DELAY_MS = 800;

/**
 * Waitlist submission service.
 * When VITE_WAITLIST_URL is not set, simulates success after ~800ms and stores nothing.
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
  if (!WAITLIST_URL) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, SIMULATED_DELAY_MS);
    });
    return { ok: true };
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
