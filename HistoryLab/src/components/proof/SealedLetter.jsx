import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import FounderSignoff from './FounderSignoff';
import WaxSeal from './WaxSeal';
import '../../styles/proof/SealedLetter.css';

// Fraction of the viewport height the top of the letter must clear before opening.
const OPEN_AFTER_VIEWPORT_FRACTION = 0.4;
const TRIGGER_ROOT_MARGIN = `0px 0px -${Math.round(OPEN_AFTER_VIEWPORT_FRACTION * 100)}% 0px`;
const LETTER_TIMELINE_MS = 1850;

let hasLoggedDevWarning = false;

/**
 * Founder note rendered as a sealed parchment letter that opens once upon
 * scrolling well into view, with plain-text fallbacks when JS or motion is disabled.
 */
export default function SealedLetter({ note }) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } = useInView({
    threshold: 0,
    rootMargin: TRIGGER_ROOT_MARGIN,
    openIfAlreadyAbove: true,
  });
  const [isAnimating, setIsAnimating] = useState(false);

  // Warn once in dev if placeholder or unverified draft copy is active.
  useEffect(() => {
    if (!import.meta.env.DEV || hasLoggedDevWarning) {
      return;
    }

    if (note.isPlaceholder) {
      hasLoggedDevWarning = true;
      console.warn(
        '[HistoryLab] ProofSection is using placeholder founder note data (isPlaceholder: true). Replace src/data/founderNote.js before shipping.'
      );
    } else if (!note.reviewedByOwner) {
      hasLoggedDevWarning = true;
      console.warn(
        '[HistoryLab] Founder note drafted with AI help. Confirm every claim is true before launch.'
      );
    }
  }, [note.isPlaceholder, note.reviewedByOwner]);

  // Apply will-change only while the 1.8s opening animation is actively running.
  useEffect(() => {
    if (!shouldAnimate || !isRevealed) {
      return undefined;
    }

    const startId = window.requestAnimationFrame(() => {
      setIsAnimating(true);
    });
    const endId = window.setTimeout(() => {
      setIsAnimating(false);
    }, LETTER_TIMELINE_MS);

    return () => {
      window.cancelAnimationFrame(startId);
      window.clearTimeout(endId);
    };
  }, [isRevealed, shouldAnimate]);

  const isClosed = isPendingReveal;
  const isOpen = shouldAnimate && isRevealed;

  const letterClasses = ['sealed-letter'];
  if (isClosed) {
    letterClasses.push('sealed-letter--closed');
  } else if (isOpen) {
    letterClasses.push('sealed-letter--open');
  }
  if (isAnimating) {
    letterClasses.push('sealed-letter--animating');
  }

  return (
    <article ref={elementRef} className={letterClasses.join(' ')}>
      {shouldAnimate && (
        <>
          <div className="sealed-letter__flap-crease" aria-hidden="true" />
          <div className="sealed-letter__flap" aria-hidden="true" />
          <div className="sealed-letter__seal" aria-hidden="true">
            <WaxSeal />
          </div>
        </>
      )}

      <div className="sealed-letter__body">
        {note.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="sealed-letter__paragraph"
            style={{ '--paragraph-index': index }}
          >
            {paragraph}
          </p>
        ))}
      </div>

      <FounderSignoff name={note.name} role={note.role} />
    </article>
  );
}
