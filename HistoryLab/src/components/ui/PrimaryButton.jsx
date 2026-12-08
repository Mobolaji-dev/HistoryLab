import '../../styles/ui/PrimaryButton.css';

/**
 * Reusable stamped-gold primary action control matching retro_design.md Section 6.
 * Renders an anchor when href is provided, or a native button otherwise.
 */
export default function PrimaryButton({
  href,
  type = 'button',
  disabled = false,
  ariaBusy = false,
  onClick,
  children,
  className = '',
}) {
  const classes = ['primary-button'];
  if (className) {
    classes.push(className);
  }

  if (href) {
    return (
      <a href={href} className={classes.join(' ')}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes.join(' ')}
      disabled={disabled}
      aria-busy={ariaBusy ? 'true' : undefined}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
