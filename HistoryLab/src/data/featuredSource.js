// Copy for the Featured experience section (non-historical UI framing)
export const FEATURED_COPY = {
  heading: 'See the source, and why it mattered',
  description:
    'Every document in HistoryLab comes with context: who wrote it, when, and what it meant at the time.',
  ctaLabel: 'Get early access',
  ctaHref: '#early-access',
  sheetLabel: 'Example',
  sheetAriaLabel: 'Example source with context notes',
  reviewBanner:
    'Excerpt and notes drafted from public sources. Verify before launch.',
};

/**
 * Primary source excerpt, citation, and context notes for the Featured reader.
 * Flip reviewedByOwner to true once verified against the cited text.
 */
export const featuredSource = {
  isPlaceholder: false,
  reviewedByOwner: false,
  citation: {
    author: 'Olaudah Equiano (Gustavus Vassa)',
    title: 'The Interesting Narrative of the Life of Olaudah Equiano',
    date: 'London, 1789, vol. I, ch. I',
    verifiedAgainst: 'Hanover Historical Texts Project transcription',
  },
  segments: [
    {
      type: 'text',
      value:
        'This kingdom is divided into many provinces or districts: in one of the most remote and fertile of which, called Eboe, ',
    },
    {
      type: 'phrase',
      id: 'born',
      value: 'I was born',
    },
    {
      type: 'text',
      value: ', in the year 1745, in ',
    },
    {
      type: 'phrase',
      id: 'vale',
      value: 'a charming fruitful vale',
    },
    {
      type: 'text',
      value:
        ', named Essaka. […] My father was one of those elders or chiefs I have spoken of, and was styled Embrence; a term, as I remember, importing ',
    },
    {
      type: 'phrase',
      id: 'distinction',
      value: 'the highest distinction',
    },
    {
      type: 'text',
      value: ', and signifying in our language a mark of grandeur.',
    },
  ],
  notes: {
    born: {
      label: 'Who wrote this',
      body: 'Olaudah Equiano, also called Gustavus Vassa, was a writer and abolitionist. His autobiography, published in London in 1789, ran to nine editions in his lifetime.',
    },
    vale: {
      label: 'What historians debate',
      body: 'Equiano places his birth in Essaka, in what is now southern Nigeria. Vincent Carretta cites a 1759 baptism record naming Carolina; other scholars defend the African account.',
    },
    distinction: {
      label: 'His father, by his account',
      body: 'He describes his father as an elder, one of the Embrence, who helped decide disputes. The “mark of grandeur” was a raised ridge of skin across the forehead.',
    },
  },
};
