import { useEffect, useRef } from 'react';
import { HOW_IT_WORKS_COPY, HOW_IT_WORKS_STEPS } from '../../data/howItWorks';
import SectionHeading from '../ui/SectionHeading';
import HowItWorksStep from './HowItWorksStep';
import '../../styles/how-it-works/HowItWorksSection.css';

/**
 * Three-step explanation of how HistoryLab works, rendered as an ordered list
 * of illuminated-initial cards on a surface-colored band.
 */
export default function HowItWorksSection() {
  const sectionRef = useRef(null);

  // Scroll to #how-it-works when arriving via deep link after lazy mount.
  useEffect(() => {
    if (window.location.hash === '#how-it-works' && sectionRef.current) {
      sectionRef.current.scrollIntoView();
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <div className="how-it-works__container">
        <SectionHeading
          id="how-it-works-heading"
          title={HOW_IT_WORKS_COPY.heading}
          intro={HOW_IT_WORKS_COPY.intro}
        />

        <ol className="how-it-works__list">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li key={step.id} className="how-it-works__item">
              <HowItWorksStep
                step={step}
                index={index}
                hasConnector={index < HOW_IT_WORKS_STEPS.length - 1}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
