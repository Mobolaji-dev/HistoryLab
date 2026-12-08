import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import FounderSignoff from './FounderSignoff';
import WaxSeal from './WaxSeal';
import '../../styles/proof/SealedLetter.css';

const LETTER_TIMELINE_MS = 1850;

/**
 * Founder note rendered as a sealed parchment letter that opens once upon
 * scrolling into view, with plain-text fallbacks when JS or motion is disabled.
 */
export default function SealedLetter({ note }) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.4);
  const [isAnimating, setIsAnimating] = useState(false);

  // Warn whenever placeholder founder copy is active so it cannot ship unnoticed.
  useEffect(() => {
    if (note.isPlaceholder) {
      console.warn(
        '[HistoryLab] ProofSection is using placeholder founder note data (isPlaceholder: true). Replace src/data/founderNote.js before shipping.'
      );
    }
  }, [note.isPlaceholder]);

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

      {note.isPlaceholder && import.meta.env.DEV && (
        <p className="sealed-letter__dev-banner" role="status">
          Placeholder founder note active (dev only) — replace before shipping.
        </p>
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
