import { useEffect, useRef } from 'react';
import { PROOF_COPY, founderNote } from '../../data/founderNote';
import SectionHeading from '../ui/SectionHeading';
import SealedLetter from './SealedLetter';
import '../../styles/proof/ProofSection.css';

let hasLoggedProdPlaceholderError = false;

/**
 * Pre-launch founder note section presented as a sealed letter that opens
 * once when scrolled into view.
 */
export default function ProofSection() {
  const sectionRef = useRef(null);
  const shouldHideInProd = founderNote.isPlaceholder && !import.meta.env.DEV;

  useEffect(() => {
    if (shouldHideInProd) {
      if (!hasLoggedProdPlaceholderError) {
        hasLoggedProdPlaceholderError = true;
        console.error(
          '[HistoryLab] ProofSection omitted in production because founderNote.isPlaceholder is true.'
        );
      }
      return;
    }

    if (window.location.hash === '#proof' && sectionRef.current) {
      sectionRef.current.scrollIntoView();
    }
  }, [shouldHideInProd]);

  if (shouldHideInProd) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="proof-section"
      aria-labelledby="proof-heading"
    >
      <div className="proof-section__container">
        <SectionHeading
          id="proof-heading"
          title={PROOF_COPY.heading}
          align="center"
        />

        <SealedLetter
          note={founderNote}
          reviewBanner={PROOF_COPY.reviewBanner}
        />
      </div>
    </section>
  );
}
