import '../../styles/featured/ReaderExcerpt.css';

/**
 * Renders the excerpt text and inline tappable phrase buttons.
 * Uses CSS background-size transitions + box-decoration-break: clone so
 * multi-line wrapped phrases highlight cleanly across line breaks.
 */
export default function ReaderExcerpt({
  segments,
  activePhraseId,
  isSweepReady,
  onSelectPhrase,
}) {
  return (
    <blockquote className="reader-excerpt">
      <p className="reader-excerpt__text">
        {segments.map((segment, idx) => {
          if (segment.type !== 'phrase') {
            return <span key={`text-${idx}`}>{segment.value}</span>;
          }

          const isSelected = activePhraseId === segment.id;
          const isHighlighted = isSelected && isSweepReady;
          const buttonClasses = ['reader-excerpt__phrase'];
          if (isHighlighted) {
            buttonClasses.push('reader-excerpt__phrase--active');
          }

          return (
            <button
              key={segment.id}
              type="button"
              className={buttonClasses.join(' ')}
              aria-expanded={isSelected}
              aria-controls={`featured-note-${segment.id}`}
              onClick={() => onSelectPhrase(segment.id)}
            >
              {segment.value}
            </button>
          );
        })}
      </p>
    </blockquote>
  );
}
