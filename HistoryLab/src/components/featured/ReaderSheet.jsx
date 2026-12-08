import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import ContextNotes from './ContextNotes';
import ReaderExcerpt from './ReaderExcerpt';
import '../../styles/featured/ReaderSheet.css';

const ENTRY_SWEEP_DELAY_MS = 400;
let hasLoggedDevWarning = false;

/**
 * Parchment reader sheet displaying the source excerpt, tappable phrases,
 * stacked context notes, and source citation.
 */
export default function ReaderSheet({
  source,
  sheetLabel,
  sheetAriaLabel,
  reviewBanner,
  activePhraseId,
  hasUserInteracted,
  onSelectPhrase,
}) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.3);
  const [hasEntrySweepFired, setHasEntrySweepFired] = useState(false);

  const showDevPlaceholderBanner =
    import.meta.env.DEV && source.isPlaceholder;
  const showDevReviewBanner =
    import.meta.env.DEV && !source.isPlaceholder && !source.reviewedByOwner;

  // Warn once in dev if placeholder or unverified draft source data is active.
  useEffect(() => {
    if (!import.meta.env.DEV || hasLoggedDevWarning) {
      return;
    }

    if (source.isPlaceholder) {
      hasLoggedDevWarning = true;
      console.warn(
        '[HistoryLab] FeaturedSection is using placeholder source data (isPlaceholder: true). Replace src/data/featuredSource.js before shipping.'
      );
    } else if (!source.reviewedByOwner) {
      hasLoggedDevWarning = true;
      console.warn(`[HistoryLab] ${reviewBanner}`);
    }
  }, [reviewBanner, source.isPlaceholder, source.reviewedByOwner]);

  // Play the initial phrase highlight sweep ~400ms after the sheet enters view, once only.
  useEffect(() => {
    if (!shouldAnimate || !isRevealed || hasEntrySweepFired) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setHasEntrySweepFired(true);
    }, ENTRY_SWEEP_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [hasEntrySweepFired, isRevealed, shouldAnimate]);

  const isSweepReady =
    !shouldAnimate || hasEntrySweepFired || hasUserInteracted;

  const sheetClasses = ['reader-sheet'];
  if (isPendingReveal) {
    sheetClasses.push('reader-sheet--pending');
  } else if (shouldAnimate && isRevealed) {
    sheetClasses.push('reader-sheet--revealed');
  }

  const { author, title, date, verifiedAgainst } = source.citation;

  return (
    <div
      ref={elementRef}
      className={sheetClasses.join(' ')}
      role="region"
      aria-label={sheetAriaLabel}
      data-theme="light"
    >
      {showDevPlaceholderBanner && (
        <p className="reader-sheet__dev-banner" role="status">
          Placeholder excerpt active (dev only) — replace before shipping.
        </p>
      )}

      {showDevReviewBanner && (
        <p className="reader-sheet__dev-banner" role="status">
          {reviewBanner}
        </p>
      )}

      <p className="reader-sheet__label">{sheetLabel}</p>

      <ReaderExcerpt
        segments={source.segments}
        activePhraseId={activePhraseId}
        isSweepReady={isSweepReady}
        onSelectPhrase={onSelectPhrase}
      />

      <ContextNotes notes={source.notes} activePhraseId={activePhraseId} />

      <p className="reader-sheet__citation">
        {author}, {title} ({date}). Text: {verifiedAgainst}.
      </p>
    </div>
  );
}
