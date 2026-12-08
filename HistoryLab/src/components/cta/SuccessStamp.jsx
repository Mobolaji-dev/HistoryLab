import '../../styles/cta/SuccessStamp.css';

/**
 * Decorative rubber-stamp badge shown over the corner of the library card
 * once the waitlist signup succeeds.
 */
export default function SuccessStamp({ label, isVisible }) {
  const classes = ['success-stamp'];
  if (isVisible) {
    classes.push('success-stamp--visible');
  }

  return (
    <span className={classes.join(' ')} aria-hidden="true">
      {label}
    </span>
  );
}
