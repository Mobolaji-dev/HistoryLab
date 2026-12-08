import { useEffect, useRef } from 'react';
import { COLLECTIONS, COLLECTIONS_COPY } from '../../data/collections';
import SectionHeading from '../ui/SectionHeading';
import CollectionCard from './CollectionCard';
import '../../styles/collections/CollectionsSection.css';

/**
 * Preview section showcasing archival collections as library index cards.
 */
export default function CollectionsSection() {
  const sectionRef = useRef(null);

  // If the visitor landed via #collections, scroll once this lazy chunk mounts.
  useEffect(() => {
    if (window.location.hash === '#collections' && sectionRef.current) {
      sectionRef.current.scrollIntoView();
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="collections-section"
      aria-labelledby="collections-heading"
    >
      <div className="collections-section__container">
        <SectionHeading
          id="collections-heading"
          title={COLLECTIONS_COPY.heading}
          intro={COLLECTIONS_COPY.intro}
        />

        <ul className="collections-section__grid">
          {COLLECTIONS.map((collection, index) => (
            <li key={collection.id} className="collections-section__item">
              <CollectionCard collection={collection} index={index} />
            </li>
          ))}
        </ul>

        <div className="collections-section__actions">
          <a
            href={COLLECTIONS_COPY.ctaHref}
            className="collections-section__cta"
          >
            {COLLECTIONS_COPY.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
