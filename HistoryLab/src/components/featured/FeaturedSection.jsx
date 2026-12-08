import { useCallback, useEffect, useRef, useState } from 'react';
import { FEATURED_COPY, featuredSource } from '../../data/featuredSource';
import { trackEvent } from '../../utils/track';
import PrimaryButton from '../ui/PrimaryButton';
import SectionHeading from '../ui/SectionHeading';
import ReaderSheet from './ReaderSheet';
import '../../styles/featured/FeaturedSection.css';

const FIRST_PHRASE_ID =
  featuredSource.segments.find((segment) => segment.type === 'phrase')?.id ??
  null;

let hasLoggedProdPlaceholderError = false;

/**
 * Dark showcase section demonstrating HistoryLab's inline source reader and
 * plain-language context notes.
 */
export default function FeaturedSection() {
  const [activePhraseId, setActivePhraseId] = useState(FIRST_PHRASE_ID);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  const firstTappedPhraseRef = useRef(null);
  const totalTapsRef = useRef(0);

  const shouldHideInProd = featuredSource.isPlaceholder && !import.meta.env.DEV;

  useEffect(() => {
    if (shouldHideInProd && !hasLoggedProdPlaceholderError) {
      hasLoggedProdPlaceholderError = true;
      console.error(
        '[HistoryLab] FeaturedSection omitted in production because featuredSource.isPlaceholder is true.'
      );
    }
  }, [shouldHideInProd]);

  const handleSelectPhrase = useCallback((phraseId) => {
    setHasUserInteracted(true);
    setActivePhraseId(phraseId);

    totalTapsRef.current += 1;
    if (firstTappedPhraseRef.current === null) {
      firstTappedPhraseRef.current = phraseId;
    }

    trackEvent('featured_phrase_tap', {
      phraseId,
      firstTappedPhrase: firstTappedPhraseRef.current,
      totalTaps: totalTapsRef.current,
    });
  }, []);

  if (shouldHideInProd) {
    return null;
  }

  return (
    <section
      id="featured-experience"
      className="featured-section"
      aria-labelledby="featured-heading"
      data-theme="dark"
    >
      <div className="featured-section__light-pool" aria-hidden="true" />

      <div className="featured-section__container">
        <div className="featured-section__grid">
          <div className="featured-section__heading">
            <SectionHeading
              id="featured-heading"
              title={FEATURED_COPY.heading}
            />
          </div>

          <p className="featured-section__copy">{FEATURED_COPY.description}</p>

          <div className="featured-section__sheet">
            <ReaderSheet
              source={featuredSource}
              sheetLabel={FEATURED_COPY.sheetLabel}
              sheetAriaLabel={FEATURED_COPY.sheetAriaLabel}
              reviewBanner={FEATURED_COPY.reviewBanner}
              activePhraseId={activePhraseId}
              hasUserInteracted={hasUserInteracted}
              onSelectPhrase={handleSelectPhrase}
            />
          </div>

          <div className="featured-section__action">
            <PrimaryButton href={FEATURED_COPY.ctaHref}>
              {FEATURED_COPY.ctaLabel}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
