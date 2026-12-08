import { useCallback, useEffect, useRef, useState } from 'react';
import { FAQ_COPY } from '../../data/faq';
import { siteInfo } from '../../data/siteInfo';
import { getVisibleFaqItems } from '../../utils/getVisibleFaqItems';
import { trackEvent } from '../../utils/track';
import SectionHeading from '../ui/SectionHeading';
import FaqItem from './FaqItem';
import '../../styles/faq/FaqSection.css';

/**
 * Ledger-style FAQ accordion section.
 * Hidden automatically in production builds when fewer than 3 items are confirmed.
 */
export default function FaqSection() {
  const visibleItems = getVisibleFaqItems();
  const sectionRef = useRef(null);
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [openIds, setOpenIds] = useState(
    () => new Set(visibleItems[0] ? [visibleItems[0].id] : [])
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsEnhanced(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (
      visibleItems.length > 0 &&
      window.location.hash === '#faq' &&
      sectionRef.current
    ) {
      sectionRef.current.scrollIntoView();
    }
  }, [visibleItems.length]);

  const handleToggleItem = useCallback((itemId) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
        trackEvent('faq_open', { id: itemId });
      }
      return next;
    });
  }, []);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="faq-section__container">
        <div className="faq-section__header">
          <SectionHeading id="faq-heading" title={FAQ_COPY.heading} />

          {siteInfo.contactEmail && (
            <p className="faq-section__contact">
              Still wondering something? Write to us at{' '}
              <a
                href={`mailto:${siteInfo.contactEmail}`}
                className="faq-section__contact-link"
              >
                {siteInfo.contactEmail}
              </a>
              .
            </p>
          )}
        </div>

        <ul className="faq-section__list">
          {visibleItems.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isEnhanced={isEnhanced}
              isExpanded={openIds.has(item.id)}
              onToggle={handleToggleItem}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
