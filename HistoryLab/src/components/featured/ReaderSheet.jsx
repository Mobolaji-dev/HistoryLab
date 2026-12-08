import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import ContextNotes from './ContextNotes';
import ReaderExcerpt from './ReaderExcerpt';
import '../../styles/featured/ReaderSheet.css';

const ENTRY_SWEEP_DELAY_MS = 400;

/**
 * Parchment reader sheet displaying the source excerpt, tappable phrases,
 * stacked context notes, and source citation.
 */
export default function ReaderSheet({
  source,
  sheetLabel,
  sheetAriaLabel,
  activePhraseId,
  hasUserInteracted,
  onSelectPhrase,
}) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.3);
  const [hasEntrySweepFired, setHasEntrySweepFired] = useState(false);

  // Warn loudly if placeholder source text is still in use.
  useEffect(() => {
    if (source.isPlaceholder) {
      console.warn(
        '[HistoryLab] FeaturedSection is using placeholder source data (isPlaceholder: true). Replace src/data/featuredSource.js before shipping.'
      );
    }
  }, [source.isPlaceholder]);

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
      {source.isPlaceholder && import.meta.env.DEV && (
        <p className="reader-sheet__dev-banner" role="status">
          Placeholder excerpt active (dev only) — replace before shipping.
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
        {author}, {title} ({date}) — {verifiedAgainst}
      </p>
    </div>
  );
}
