import '../../styles/featured/ContextNotes.css';

/**
 * Stacked context notes rendered inside a single grid cell so the sheet height
 * remains constant and never shifts when the visitor switches phrases.
 */
export default function ContextNotes({ notes, activePhraseId }) {
  return (
    <div className="context-notes" aria-live="polite">
      {notes.map((note) => {
        const isActive = note.id === activePhraseId;
        const itemClasses = ['context-notes__item'];
        if (isActive) {
          itemClasses.push('context-notes__item--active');
        }

        return (
          <div
            key={note.id}
            id={`featured-note-${note.id}`}
            className={itemClasses.join(' ')}
            aria-hidden={isActive ? undefined : true}
          >
            <p className="context-notes__label">{note.label}</p>
            <p className="context-notes__body">{note.body}</p>
          </div>
        );
      })}
    </div>
  );
}
