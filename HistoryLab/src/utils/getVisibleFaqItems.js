import { faqItems } from '../data/faq';

const MIN_CONFIRMED_IN_PROD = 3;
let hasLoggedInsufficientFaqError = false;

/**
 * Returns FAQ items visible for the current build environment.
 * In development, all items are returned so unconfirmed copy can be reviewed.
 * In production, only confirmed items are returned; if fewer than 3 remain,
 * returns [] so the FAQ section and its nav/footer links are hidden together.
 */
export function getVisibleFaqItems() {
  if (import.meta.env.DEV) {
    return faqItems;
  }

  const confirmedItems = faqItems.filter((item) => item.confirmed === true);

  if (confirmedItems.length < MIN_CONFIRMED_IN_PROD) {
    if (!hasLoggedInsufficientFaqError) {
      hasLoggedInsufficientFaqError = true;
      console.error(
        `[HistoryLab] FAQ hidden in production: at least ${MIN_CONFIRMED_IN_PROD} confirmed items are required, found ${confirmedItems.length}.`
      );
    }
    return [];
  }

  return confirmedItems;
}
