export const VAULT_COPY = {
  heading: 'Almost lost',
  intro:
    'Every library exists because something nearly disappeared. Shine a light and see what survived.',
  toggleLabel: 'Light up the room',
  pointerHint: 'Move your pointer over the wall to shine the light.',
  touchHint: 'Scroll to light each one, or tap a paper.',
  survivedLabel: 'How it survived',
  sourcePrefix: 'Source: ',
  closingLine: 'Some things are still in the dark.',
  reviewBanner:
    'Content drafted from public sources. Verify each item before launch.',
};

/**
 * Curated "Almost lost" archive items.
 * Flip reviewedByOwner to true once every item and source citation has been
 * checked by the owner. Keep isPlaceholder false for real content.
 */
export const almostLost = {
  isPlaceholder: false,
  reviewedByOwner: false,
  items: [
    {
      id: 'timbuktu',
      title: 'The Timbuktu manuscripts',
      era: 'Mali · some from the 13th century',
      whatItIs:
        "Centuries of West African Islamic scholarship, held in Timbuktu's family libraries and archives.",
      howItSurvived:
        'When armed groups seized the city in 2012, librarians and couriers smuggled most of the collections south to Bamako, though about 4,200 manuscripts at one institute were burned or stolen.',
      source:
        'UN News (2015); University of Hamburg, Timbuktu manuscripts project',
    },
    {
      id: 'nag-hammadi',
      title: 'The Nag Hammadi codices',
      era: 'Egypt · found in 1945',
      whatItIs:
        'Thirteen papyrus books of early Christian and Gnostic writings, in Coptic translation.',
      howItSurvived:
        "Buried in a sealed jar near the Nile, they were dug up by farmers; by the finder's own account, his mother burned some leaves as fuel.",
      source:
        'Encyclopedia.com, "Nag Hammadi"; The New York Review of Books (1979)',
    },
    {
      id: 'rosetta',
      title: 'The Rosetta Stone',
      era: 'Egypt · 196 BC · found in 1799',
      whatItIs:
        'A priestly decree carved in hieroglyphs, Demotic and Greek, which helped scholars decipher hieroglyphs.',
      howItSurvived:
        'Reused as building stone in a fort at Rashid on the Nile Delta, it was spotted by a French officer in 1799 and later reached the British Museum.',
      source: 'The British Museum, object EA24',
    },
    {
      id: 'garima',
      title: 'The Garima Gospels',
      era: 'Ethiopia · c. AD 390–660 by radiocarbon',
      whatItIs:
        "Illuminated gospel books in Ge'ez, among the oldest surviving illustrated Christian manuscripts.",
      howItSurvived:
        'Kept by monks at Abba Garima Monastery near Adwa, they were long dated to around 1100 or later, until radiocarbon tests placed them centuries earlier.',
      source:
        'Aethiopica 20 (2017), review of McKenzie and Watson, The Garima Gospels',
    },
    {
      id: 'dead-sea-scrolls',
      title: 'The Dead Sea Scrolls',
      era: 'Judean Desert · c. 3rd century BCE to 68 CE · found in 1947',
      whatItIs:
        'About 900 manuscripts, mostly Hebrew, including the oldest known copies of books of the Hebrew Bible.',
      howItSurvived:
        'Hidden in caves above the Dead Sea, they were kept intact for about 2,000 years by the dry climate and darkness until a shepherd found them in 1947.',
      source:
        'Israel Antiquities Authority; Library of Congress; Bibliothèque nationale de France',
    },
    {
      id: 'ashurbanipal',
      title: 'The Library of Ashurbanipal',
      era: 'Nineveh, Iraq · 7th century BCE',
      whatItIs:
        "More than 30,000 clay tablets and fragments from an Assyrian king's library, including the Epic of Gilgamesh.",
      howItSurvived:
        'When Nineveh burned in 612 BCE, the fire hardened the clay tablets, and the ruins buried them until excavators found them in the mid-1800s.',
      source:
        'The British Museum; History Today, "The Library of Ashurbanipal"',
    },
  ],
};
