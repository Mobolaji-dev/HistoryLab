import {
  createSeededRandom,
  pickRandomItem,
  randomInRange,
} from '../../utils/seededRandom';
import '../../styles/hero/BookshelfBackground.css';

const SVG_WIDTH = 960;
const SVG_HEIGHT = 600;
const SHELF_COUNT = 3;
const ROW_HEIGHT = SVG_HEIGHT / SHELF_COUNT;
const PLANK_HEIGHT = 14;
const BOOKSHELF_SEED = 184805;

// Palette-only spine tones: muted browns, oxblood, and moss layered over dark shade.
const SPINE_COLORS = [
  { fill: 'var(--color-dark-surface)', opacity: 0.92 },
  { fill: 'var(--color-dark-bg)', opacity: 0.95 },
  { fill: 'var(--color-ink-muted)', opacity: 0.58 },
  { fill: 'var(--color-accent)', opacity: 0.52 },
  { fill: 'var(--color-error)', opacity: 0.48 },
  { fill: 'var(--color-success)', opacity: 0.45 },
];

/**
 * Generates deterministic rows of book spines once at module initialization
 * so renders are pure and identical across visits without calling Math.random.
 */
function buildBookshelfData() {
  const rng = createSeededRandom(BOOKSHELF_SEED);
  const shelves = [];

  for (let row = 0; row < SHELF_COUNT; row += 1) {
    const plankY = Math.round((row + 1) * ROW_HEIGHT - PLANK_HEIGHT);
    const maxBookHeight = ROW_HEIGHT - PLANK_HEIGHT - 12;
    const books = [];

    let cursorX = 8;
    let bookIndex = 0;

    while (cursorX < SVG_WIDTH - 16) {
      const width = Math.round(randomInRange(rng, 14, 36));
      if (cursorX + width > SVG_WIDTH - 8) {
        break;
      }

      const height = Math.round(
        randomInRange(rng, maxBookHeight * 0.68, maxBookHeight * 0.96)
      );
      const y = plankY - height;
      const tone = pickRandomItem(rng, SPINE_COLORS);
      const hasBand = rng() > 0.6;
      const bandOffset = Math.round(randomInRange(rng, 14, 28));
      const gap = Math.round(randomInRange(rng, 2, 6));

      books.push({
        id: `${row}-${bookIndex}`,
        x: cursorX,
        y,
        width,
        height,
        fill: tone.fill,
        opacity: tone.opacity,
        hasBand,
        bandY: y + bandOffset,
      });

      cursorX += width + gap;
      bookIndex += 1;
    }

    shelves.push({
      row,
      plankY,
      books,
    });
  }

  return shelves;
}

const SHELVES = buildBookshelfData();

/**
 * Decorative, softly blurred archival bookshelf SVG sitting behind the hero scene.
 */
export default function BookshelfBackground() {
  return (
    <div className="bookshelf-bg" aria-hidden="true">
      <svg
        className="bookshelf-bg__svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="0"
          y="0"
          width={SVG_WIDTH}
          height={SVG_HEIGHT}
          fill="var(--color-shade)"
        />
        {SHELVES.map((shelf) => (
          <g key={shelf.row}>
            {shelf.books.map((book) => (
              <g key={book.id}>
                <rect
                  x={book.x}
                  y={book.y}
                  width={book.width}
                  height={book.height}
                  rx="1"
                  fill={book.fill}
                  fillOpacity={book.opacity}
                />
                {book.hasBand && (
                  <rect
                    x={book.x + 2}
                    y={book.bandY}
                    width={Math.max(4, book.width - 4)}
                    height="3"
                    fill="var(--color-brass)"
                    fillOpacity="0.32"
                  />
                )}
              </g>
            ))}
            <rect
              x="0"
              y={shelf.plankY}
              width={SVG_WIDTH}
              height={PLANK_HEIGHT}
              fill="var(--color-dark-bg)"
            />
            <rect
              x="0"
              y={shelf.plankY}
              width={SVG_WIDTH}
              height="2"
              fill="var(--color-ink-muted)"
              fillOpacity="0.28"
            />
          </g>
        ))}
      </svg>
      <div className="bookshelf-bg__grain" />
    </div>
  );
}
