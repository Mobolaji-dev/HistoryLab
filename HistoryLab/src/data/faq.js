export const FAQ_COPY = {
  heading: 'Questions, answered',
};

/**
 * FAQ entries. All items begin unconfirmed (confirmed: false) and are hidden
 * in production builds until verified and flipped to confirmed: true.
 */
export const faqItems = [
  {
    id: 'what-is',
    question: 'What is HistoryLab?',
    answer:
      'HistoryLab is a free digital library of original historical sources, with plain-language context so you can see who wrote each one and why it mattered.',
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'who-for',
    question: 'Who is HistoryLab for?',
    answer:
      'Anyone curious about the past: students, teachers, writers and general readers.',
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'price',
    question: 'Is it free?',
    answer: 'Yes. HistoryLab is free to use.',
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'sources',
    question: 'Where do the documents come from?',
    answer:
      'HistoryLab brings together original documents, maps and records from public archives and libraries. Every item shows where it came from, so you can check it yourself.',
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'accuracy',
    question: 'How do I know the context notes are accurate?',
    answer:
      'Every context note points back to the original source it draws from, so you can check it yourself.',
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'mobile',
    question: 'Does it work on my phone and with limited data?',
    answer:
      "Yes. HistoryLab works in your phone's browser, and we're building it to load quickly on slower connections.",
    confirmed: false,
    needs: 'confirm',
  },
  {
    id: 'email',
    question: 'What happens to my email address?',
    answer:
      "We'll only use it to tell you when HistoryLab opens. We won't share or sell it.",
    confirmed: false,
    needs: 'confirm',
  },
];
