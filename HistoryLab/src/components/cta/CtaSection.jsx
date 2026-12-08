import { useEffect, useRef } from 'react';
import { CTA_COPY } from '../../data/ctaCopy';
import SectionHeading from '../ui/SectionHeading';
import LibraryCard from './LibraryCard';
import '../../styles/cta/CtaSection.css';

/**
 * Final CTA section hosting the waitlist signup styled as a physical library card.
 */
export default function CtaSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const focusHeading = () => {
      if (headingRef.current) {
        headingRef.current.focus({ preventScroll: true });
      }
    };

    if (window.location.hash === '#early-access') {
      if (sectionRef.current) {
        sectionRef.current.scrollIntoView();
      }
      focusHeading();
    }

    const handleHashChange = () => {
      if (window.location.hash === '#early-access') {
        focusHeading();
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="early-access"
      className="cta-section"
      aria-labelledby="cta-heading"
      data-theme="dark"
    >
      <div className="cta-section__container">
        <SectionHeading
          id="cta-heading"
          title={CTA_COPY.heading}
          intro={CTA_COPY.intro}
          align="center"
          headingRef={headingRef}
          headingTabIndex={-1}
        />

        <LibraryCard />
      </div>
    </section>
  );
}
