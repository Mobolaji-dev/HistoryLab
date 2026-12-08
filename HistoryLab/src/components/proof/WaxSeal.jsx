import { useId } from 'react';
import '../../styles/proof/WaxSeal.css';

// Slightly irregular 12-lobe organic wax seal outline centered at (40, 40)
const SEAL_OUTER_PATH =
  'M40 4 C45 3, 50 7, 55 8 C61 10, 65 14, 69 19 C73 24, 75 30, 75 36 C76 42, 74 49, 71 55 C68 61, 63 66, 57 70 C51 74, 46 76, 40 76 C33 76, 27 73, 22 69 C16 65, 11 60, 8 54 C5 48, 4 42, 5 35 C5 29, 8 23, 12 18 C16 12, 22 9, 28 7 C33 5, 36 4, 40 4 Z';

function SealArtwork({ clipId }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <path d={SEAL_OUTER_PATH} fill="var(--color-error)" />
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="none"
        stroke="color-mix(in srgb, var(--color-error) 58%, var(--color-bg))"
        strokeWidth="1.5"
      />
      <text
        x="40"
        y="41"
        textAnchor="middle"
        dominantBaseline="central"
        className="wax-seal__monogram"
      >
        H
      </text>
    </g>
  );
}

/**
 * Decorative oxblood wax seal made from two identical SVG halves clipped along
 * a jagged central crack so the halves separate cleanly when the letter opens.
 */
export default function WaxSeal() {
  const uid = useId();
  const leftClipId = `wax-seal-left-${uid}`;
  const rightClipId = `wax-seal-right-${uid}`;

  return (
    <div className="wax-seal" aria-hidden="true">
      <svg
        className="wax-seal__half wax-seal__half--left"
        viewBox="0 0 80 80"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* +0.4px seam overlap prevents hairline anti-aliasing gaps while closed */}
          <clipPath id={leftClipId}>
            <polygon points="0,0 40.4,0 38.4,14 42.4,26 37.4,39 43.4,52 38.4,66 40.4,80 0,80" />
          </clipPath>
        </defs>
        <SealArtwork clipId={leftClipId} />
      </svg>

      <svg
        className="wax-seal__half wax-seal__half--right"
        viewBox="0 0 80 80"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={rightClipId}>
            <polygon points="40,0 80,0 80,80 40,80 38,66 43,52 37,39 42,26 38,14" />
          </clipPath>
        </defs>
        <SealArtwork clipId={rightClipId} />
      </svg>
    </div>
  );
}
