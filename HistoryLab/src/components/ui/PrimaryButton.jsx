import '../../styles/ui/PrimaryButton.css';

/**
 * Reusable stamped-gold primary action link/button matching retro_design.md Section 6.
 */
export default function PrimaryButton({ href, children, className = '' }) {
  const classes = ['primary-button'];
  if (className) {
    classes.push(className);
  }

  return (
    <a href={href} className={classes.join(' ')}>
      {children}
    </a>
  );
}
