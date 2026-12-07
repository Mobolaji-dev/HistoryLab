/**
 * Creates a deterministic pseudo-random generator (Mulberry32) from an integer seed.
 * Used so the generated bookshelf SVG renders identically on every render pass.
 */
export function createSeededRandom(seed) {
  let state = seed >>> 0;

  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a deterministic floating-point number in [min, max).
 */
export function randomInRange(rng, min, max) {
  return min + rng() * (max - min);
}

/**
 * Picks a deterministic element from a non-empty array.
 */
export function pickRandomItem(rng, items) {
  const index = Math.floor(rng() * items.length);
  return items[index];
}
