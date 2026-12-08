import { useInView } from '../../hooks/useInView';
import '../../styles/collections/CollectionCard.css';

/**
 * Single catalog-drawer index card representing one archival collection.
 * Staggers into view once via IntersectionObserver without hiding content if JS is off.
 */
export default function CollectionCard({ collection, index }) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.15);

  const cardClasses = ['collection-card'];
  if (isPendingReveal) {
    cardClasses.push('collection-card--pending');
  } else if (shouldAnimate && isRevealed) {
    cardClasses.push('collection-card--revealed');
  }

  // Delay within each 3-column row so cards rise left to right.
  const style = shouldAnimate
    ? { '--collection-card-delay': `${(index % 3) * 60}ms` }
    : undefined;

  return (
    <article
      ref={elementRef}
      className={cardClasses.join(' ')}
      style={style}
    >
      <span className="collection-card__tab">No. {collection.number}</span>

      <p className="collection-card__era">{collection.era}</p>

      {/* Once collections go live, wrap the title in a link using ::after to stretch the hit area over the card. */}
      <h3 className="collection-card__title">{collection.title}</h3>

      <p className="collection-card__description">{collection.description}</p>
    </article>
  );
}
