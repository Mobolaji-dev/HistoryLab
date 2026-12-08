import '../../styles/vault/LightToggle.css';

/**
 * Secondary dark-theme toggle button for illuminating or dimming the archive room.
 */
export default function LightToggle({ isLit, onToggle, label }) {
  return (
    <button
      type="button"
      className="light-toggle"
      aria-pressed={isLit}
      onClick={onToggle}
    >
      {label}
    </button>
  );
}
