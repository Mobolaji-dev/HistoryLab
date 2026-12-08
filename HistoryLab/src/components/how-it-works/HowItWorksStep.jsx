import { useInView } from '../../hooks/useInView';
import '../../styles/how-it-works/HowItWorksStep.css';

/**
 * Single illuminated-initial step in the "How it works" section.
 * Triggers a one-shot gold-leaf tile fill, text reveal, and optional connector
 * line once it enters the viewport.
 */
export default function HowItWorksStep({ step, index, hasConnector }) {
  const { elementRef, isPendingReveal, isRevealed, shouldAnimate } =
    useInView(0.35);

  const stepClasses = ['how-it-works-step'];
  if (isPendingReveal) {
    stepClasses.push('how-it-works-step--pending');
  } else if (shouldAnimate && isRevealed) {
    stepClasses.push('how-it-works-step--revealed');
  }

  // Used at >= 768px to stagger the three columns left to right by 200ms per step.
  const style = shouldAnimate ? { '--step-index': index } : undefined;

  return (
    <article ref={elementRef} className={stepClasses.join(' ')} style={style}>
      <div className="how-it-works-step__tile">
        <span className="how-it-works-step__initial" aria-hidden="true">
          {step.initial}
        </span>
      </div>

      {hasConnector && (
        <span className="how-it-works-step__connector" aria-hidden="true" />
      )}

      <div className="how-it-works-step__body">
        <p className="how-it-works-step__numeral">
          <span aria-hidden="true">{step.roman}</span>
          <span className="visually-hidden">Step {index + 1}</span>
        </p>

        <h3 className="how-it-works-step__title">{step.title}</h3>

        <p className="how-it-works-step__description">{step.description}</p>
      </div>
    </article>
  );
}
