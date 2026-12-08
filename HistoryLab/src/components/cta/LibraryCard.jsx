import { CTA_COPY } from '../../data/ctaCopy';
import { useInView } from '../../hooks/useInView';
import { useWaitlistForm } from '../../hooks/useWaitlistForm';
import { WAITLIST_CONNECTED } from '../../services/waitlist';
import SuccessStamp from './SuccessStamp';
import WaitlistForm from './WaitlistForm';
import '../../styles/cta/LibraryCard.css';

/**
 * Waitlist card styled like a physical library borrower card with a header
 * strip, double-rule frame, form/confirmation swap, and stamped confirmation.
 */
export default function LibraryCard() {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.2);
  const form = useWaitlistForm();

  const cardClasses = ['library-card'];
  if (isPendingReveal) {
    cardClasses.push('library-card--pending');
  } else if (shouldAnimate && isRevealed) {
    cardClasses.push('library-card--revealed');
  }

  return (
    <div ref={elementRef} className={cardClasses.join(' ')} data-theme="light">
      {!WAITLIST_CONNECTED && import.meta.env.DEV && (
        <p className="library-card__dev-banner" role="status">
          {CTA_COPY.devDisconnectedBanner}
        </p>
      )}

      <div className="library-card__header">
        <span className="library-card__wordmark">{CTA_COPY.cardWordmark}</span>
        <span className="library-card__label">{CTA_COPY.cardLabel}</span>
      </div>

      <WaitlistForm form={form} />

      <SuccessStamp label={CTA_COPY.stampLabel} isVisible={form.isSuccess} />
    </div>
  );
}
