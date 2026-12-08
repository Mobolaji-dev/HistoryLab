import '../../styles/ui/SectionHeading.css';

/**
 * Reusable section heading with an italic Lora intro line.
 */
export default function SectionHeading({ id, title, intro, align = 'left' }) {
  const classes = ['section-heading'];
  if (align === 'center') {
    classes.push('section-heading--center');
  }

  return (
    <header className={classes.join(' ')}>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
