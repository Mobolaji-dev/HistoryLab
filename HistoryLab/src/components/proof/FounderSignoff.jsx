import '../../styles/proof/FounderSignoff.css';

/**
 * Plain-text founder sign-off with a left-to-right name reveal and a hand-drawn
 * style SVG flourish line beneath it.
 */
export default function FounderSignoff({ name, role }) {
  return (
    <footer className="founder-signoff">
      <p className="founder-signoff__name">{name}</p>

      <svg
        className="founder-signoff__flourish"
        width="160"
        height="14"
        viewBox="0 0 160 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="founder-signoff__flourish-path"
          d="M2 8 C36 2, 74 12, 112 5 C132 2, 146 6, 158 4"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="100"
        />
      </svg>

      <p className="founder-signoff__role">{role}</p>
    </footer>
  );
}
