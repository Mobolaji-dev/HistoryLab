import '../../styles/faq/FaqItem.css';

/**
 * Single ledger-style FAQ row with an accessible heading+button trigger and
 * CSS grid-row animated answer panel.
 */
export default function FaqItem({ item, isEnhanced, isExpanded, onToggle }) {
  const panelId = `faq-panel-${item.id}`;
  // Before JS mounts, keep every answer visible as a progressive enhancement fallback.
  const showOpen = !isEnhanced || isExpanded;

  const itemClasses = ['faq-item'];
  if (isEnhanced) {
    itemClasses.push(showOpen ? 'faq-item--expanded' : 'faq-item--collapsed');
  }

  const devTag =
    import.meta.env.DEV && !item.confirmed
      ? item.needs === 'fill'
        ? 'Needs input'
        : 'Confirm'
      : null;

  return (
    <li className={itemClasses.join(' ')}>
      <h3 className="faq-item__heading">
        <button
          type="button"
          className="faq-item__trigger"
          aria-expanded={showOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
        >
          <span className="faq-item__question-group">
            <span className="faq-item__question">{item.question}</span>
            {devTag && <span className="faq-item__dev-tag">{devTag}</span>}
          </span>

          <span className="faq-item__icon" aria-hidden="true" />
        </button>
      </h3>

      <div id={panelId} className="faq-item__panel">
        <div className="faq-item__panel-inner">
          <p className="faq-item__answer">{item.answer}</p>
        </div>
      </div>
    </li>
  );
}
