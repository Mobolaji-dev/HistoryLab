// Copy for the Featured experience section (non-historical UI framing)
export const FEATURED_COPY = {
  heading: 'See the source, and why it mattered',
  description:
    'Every document in HistoryLab comes with context: who wrote it, when, and what it meant at the time.',
  ctaLabel: 'Get early access',
  ctaHref: '#early-access',
  sheetLabel: 'Example',
  sheetAriaLabel: 'Example source with context notes',
};

/**
 * Placeholder excerpt, citation, and context notes.
 * Set isPlaceholder to false only after replacing all placeholder text with a
 * verified primary source, citation, and editorial notes.
 * Supports up to 3 marked phrases and corresponding notes.
 */
export const featuredSource = {
  isPlaceholder: true,
  citation: {
    author: '[Author placeholder]',
    title: '[Source title placeholder]',
    date: '[Date placeholder]',
    verifiedAgainst: '[Verified edition or archive reference placeholder]',
  },
  segments: [
    {
      type: 'text',
      value: '[Excerpt sentence one, about eighteen words of placeholder text, sets the opening context for this passage. ',
    },
    {
      type: 'phrase',
      id: 'phrase-1',
      value: 'First marked placeholder phrase',
    },
    {
      type: 'text',
      value: ' appears in sentence two alongside another fifteen words of realistic placeholder copy. ',
    },
    {
      type: 'text',
      value: 'Excerpt sentence three continues the passage before ',
    },
    {
      type: 'phrase',
      id: 'phrase-2',
      value: 'second marked placeholder phrase',
    },
    {
      type: 'text',
      value: ' closes out the fourth sentence so readers can test wrapping and spacing.]',
    },
  ],
  notes: [
    {
      id: 'phrase-1',
      label: '[Note label one]',
      body: '[Placeholder context note one, under thirty words, explaining who wrote this passage and what the marked phrase refers to.]',
    },
    {
      id: 'phrase-2',
      label: '[Note label two]',
      body: '[Placeholder context note two, under thirty words, adding historical background for the second marked phrase in plain language.]',
    },
  ],
};
