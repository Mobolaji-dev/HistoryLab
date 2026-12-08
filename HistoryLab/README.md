# HistoryLab

## 1. HistoryLab

HistoryLab is a free digital library of original historical sources—including documents, maps, and records—paired with plain-language context notes explaining who created each item and why it mattered. It is built for students, teachers, writers, and general readers curious about the past. The application is currently a pre-launch landing page introducing the project and collecting an early-access waitlist.

## 2. What the page contains

The landing page renders a top navigation bar and nine sections in order:

1. **Nav & Hero (`Nav`, `Hero`)**: A dark `100svh` library scene with a blurred SVG bookshelf, an interactive pull-cord lamp at top-center (drag, click, Enter/Space, scroll fallback, or 5-second auto-light), an animated unrolling mobile menu, and a staggered headline, subhead, and primary CTA.
2. **Collections (`CollectionsSection`)**: Six archival collection cards styled as library catalog drawer dividers with gold index tabs, punched holes, and one-shot scroll-in reveals, plus a secondary CTA button.
3. **Almost lost (`VaultSection`)**: A dark CSS plaster wall holding six tilted, pinned parchment papers; desktop visitors explore with a pointer-only flashlight (`@property --hole-r`), touch visitors light papers by scrolling through the middle viewport band or tapping, and a `"Light up the room"` button toggles full illumination.
4. **How it works (`HowItWorksSection`)**: Three steps (`Find it`, `Read it in context`, `Keep what matters`) with illuminated-initial tiles that fill from bottom to top in gold, paired with Roman numerals and animated double-rule connectors.
5. **Featured experience (`FeaturedSection`)**: An interactive parchment source sheet on a dark background featuring an excerpt with inline tappable phrases, a multi-line gold highlighter sweep, height-locked stacked context notes, and a primary CTA.
6. **Proof (`ProofSection`)**: A pre-launch founder note styled as a sealed letter whose wax seal cracks, flap lifts, paragraphs fade up, and sign-off name and flourish animate once when scrolled past the viewport trigger.
7. **Final CTA (`CtaSection`)**: A waitlist signup styled as a library borrower card (`#early-access`) with inline email validation, an off-screen honeypot, double-submit protection, a stamped confirmation state, and an honest unavailable message when no backend is configured.
8. **FAQ (`FaqSection`)**: A seven-question ledger-style accordion (`#faq`) with rotating plus/cross icons and CSS grid-row transitions, hidden in production builds until at least three items are confirmed.
9. **Footer (`Footer`)**: A dark footer with the `HistoryLab` wordmark, tagline, section links, optional contact/social column, double-rule diamond ornament, copyright year, optional legal links, and a `"Back to the top"` anchor.

## 3. Tech stack

Declared in `package.json`, `vite.config.js`, `eslint.config.js`, and `index.html`:

- **UI runtime:** `react` (`^19.3.1`), `react-dom` (`^19.3.1`)
- **Build & compiler:** `vite` (`^8.4.0`), `@vitejs/plugin-react` (`^6.3.0`), `@rolldown/plugin-babel` (`^0.3.1`), `@babel/core` (`^7.29.13`), `babel-plugin-react-compiler` (`^1.0.0`)
- **Linting:** `eslint` (`^10.15.0`), `@eslint/js` (`^10.0.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.8`), `globals` (`^17.14.0`)
- **Type hints:** `@types/react` (`^19.3.0`), `@types/react-dom` (`^19.3.0`) (the codebase uses `.js` and `.jsx` files with no TypeScript configuration)
- **Styling & typography:** Plain CSS with custom properties in `src/styles/tokens.css`, plus `Cormorant Garamond` (600, 700) and `Lora` (400, 400 italic, 500, 700) loaded via Google Fonts with `display=swap`

## 4. Getting started

### Prerequisites

- Node.js and npm (no specific engine version is pinned in `package.json`)

### Commands

Run inside the `HistoryLab` project directory:

```bash
npm install      # Install dependencies
npm run dev      # Start the Vite development server
npm run build    # Build production bundle into dist/
npm run lint     # Run ESLint across all .js and .jsx files
npm run preview  # Preview the built dist/ output locally
```

There are currently no `test` or `typecheck` scripts in `package.json`.

### Environment variables

No `.env.example` file exists in the repository. One optional Vite variable is read at build/runtime:

- `VITE_WAITLIST_URL` (used in `src/services/waitlist.js`):
  - **When set:** Waitlist submissions `POST` JSON `{ email }` to `VITE_WAITLIST_URL`. Responses `2xx` and `409` succeed; `429`, network errors, and other non-`2xx` responses return visitor-friendly error messages.
  - **When unset in development (`import.meta.env.DEV`):** `submitEmail()` waits `800ms` and resolves `{ ok: true }` so the UI flow can be tested locally without storing emails.
  - **When unset in production:** `submitEmail()` logs one `console.error` and returns `{ ok: false, message: "Signups aren't open just yet. Please check back soon." }`.

## 5. Content you control

All landing-page copy and structured data live in `src/data/` (except hero copy, which lives in `HERO_COPY` inside `src/components/hero/HeroContent.jsx`):

| File | Controls | Flags | Behavior in production (`vite build`) |
|---|---|---|---|
| `src/data/almostLost.js` | Six pinned archive items and vault copy | `isPlaceholder`, `reviewedByOwner` | Renders `null` and logs `console.error` once if `isPlaceholder` is `true`. `reviewedByOwner` triggers a dev `console.warn` only and does not block production. |
| `src/data/featuredSource.js` | Excerpt segments, tappable phrases, notes, and citation | `isPlaceholder`, `reviewedByOwner` | Renders `null` and logs `console.error` once if `isPlaceholder` is `true`. `reviewedByOwner` triggers a dev `console.warn` only. |
| `src/data/founderNote.js` | Proof letter paragraphs, name, and role | `isPlaceholder`, `reviewedByOwner` | Renders `null` and logs `console.error` once if `isPlaceholder` is `true`. `reviewedByOwner` triggers a dev `console.warn` only. |
| `src/data/faq.js` | Seven FAQ items | `confirmed`, `needs` (per item) | Filtered by `src/utils/getVisibleFaqItems.js`: shows only `confirmed: true` items; if fewer than 3 are confirmed, hides `FaqSection` and the `FAQ` links in `Nav` and `Footer`, and logs `console.error` once. |
| `src/data/collections.js` | Six collection preview cards and section copy | None | Always renders as configured. |
| `src/data/howItWorks.js` | Three step titles, initials, numerals, and copy | None | Always renders as configured. |
| `src/data/ctaCopy.js` | Final CTA headings, labels, validation, and confirmation copy | None | Always renders as configured. |
| `src/data/siteInfo.js` | `contactEmail`, `socials`, `privacyUrl`, `termsUrl` | Empty strings / array by default | Empty values are omitted from `FaqSection` and `Footer`; empty `privacyUrl` logs a dev `console.warn`. |

## 6. Design system

- **Tokens (`src/styles/tokens.css`):** Warm parchment (`#F3E9D8`), aged paper (`#EADCC3`), decorative border (`#C9B79A`), dark espresso ink (`#2B1D14`), muted ink (`#6B5441`), leather accent (`#7A4A2E`), gold (`#B8893B`), dark backgrounds (`#2B1D14` / `#3A2A1E`), light text (`#F3E9D8` / `#CDBB9E`), oxblood (`#8C2F1F`), moss (`#4F5B2A`), hero lamp/light tokens (with RGB channel tokens `--color-shade-rgb` and `--color-light-warm-rgb`), typography scale, spacing scale (`4` to `96px`), small square radii (`2px`, `4px`), and stamped offset shadows.
- **Rhythm:** Alternates dark and light sections (`Hero` dark -> `Collections` parchment -> `Almost lost` dark -> `How it works` warm surface -> `Featured` dark -> `Proof` parchment -> `Final CTA` dark surface -> `FAQ` parchment -> `Footer` dark). Dark sections sit above the fixed `body::before` SVG paper grain (`z-index: 51` vs `50`) so light text remains crisp.
- **Motion:** Transitions animate `transform` and `opacity` (with explicit documented exceptions for `background-size` phrase highlighting, `clip-path`/`stroke-dashoffset` letter sign-off and mobile nav drawer unrolling, `grid-template-rows` FAQ panels, and `@property --hole-r` flashlight radius). All non-trivial motion is gated by `@media (prefers-reduced-motion: no-preference)`. Only the hero's idle dark-state lamp sway loops, stopping as soon as the lamp is lit.
- **Accessibility & fallbacks:** Every section uses semantic headings and `aria-labelledby`; interactive controls use native `<button>`/`<a>` elements with visible focus outlines (`--color-ink` on light surfaces, `--color-dark-text` on dark surfaces); below-hero reveal sections default to visible in CSS if JavaScript or `IntersectionObserver` does not enhance them; the hero lamp includes click/tap/keyboard activation, scroll-attempt wiggle-then-light, a 5-second auto-light timer, and immediate lit startup for `prefers-reduced-motion`, session revisits, and `#hash` deep links.
- **Reference guides:** Visual and implementation rules live in [retro_design.md](skills/retro_design.md) and [SKILL.md](skills/SKILL.md).

## 7. Project structure

```text
HistoryLab/
├── index.html                        # Entry HTML, Google Fonts links, and <noscript> notice
├── package.json                      # Project scripts and dependencies
├── vite.config.js                    # Vite + React + React Compiler config
├── eslint.config.js                  # ESLint flat config (browser globals, hooks, refresh)
├── public/                           # Static public assets (currently template favicon.svg & icons.svg)
├── skills/                           # Design and coding rulebooks (SKILL.md, retro_design.md)
└── src/
    ├── main.jsx                      # Mounts <App /> and imports src/styles/index.css
    ├── App.jsx                       # Renders <LandingPage />
    ├── pages/LandingPage.jsx         # Hero + Nav eager; lazy-loads all below-hero sections inside <Suspense>
    ├── components/
    │   ├── Nav.jsx                   # Hero overlay nav + animated mobile drawer
    │   ├── ui/                       # Shared building blocks (SectionHeading, PrimaryButton, ShelfPlank)
    │   ├── hero/                     # Hero, HeroContent, LampPullCord, BookshelfBackground
    │   ├── collections/              # CollectionsSection, CollectionCard
    │   ├── vault/                    # VaultSection, VaultStage, VaultPlate, LightToggle
    │   ├── how-it-works/             # HowItWorksSection, HowItWorksStep
    │   ├── featured/                 # FeaturedSection, ReaderSheet, ReaderExcerpt, ContextNotes
    │   ├── proof/                    # ProofSection, SealedLetter, WaxSeal, FounderSignoff
    │   ├── cta/                      # CtaSection, LibraryCard, WaitlistForm, SuccessStamp
    │   ├── faq/                      # FaqSection, FaqItem
    │   └── footer/                   # Footer, FooterLinks
    ├── data/                         # Section copy, placeholder/drafted content, and siteInfo.js
    ├── hooks/                        # useLampState, usePullDrag, useInView, useLightMode, usePointerLight, useScrollLit, useWaitlistForm
    ├── services/waitlist.js          # Waitlist API adapter and dev/prod disconnected behavior
    ├── utils/                        # seededRandom.js, getVisibleFaqItems.js, track.js
    └── styles/                       # Global base CSS + per-component stylesheets mirroring src/components/
```

Each below-the-fold section is lazy-loaded in `src/pages/LandingPage.jsx`, owns its content module in `src/data/`, encapsulates interaction/observer logic in `src/hooks/`, and pairs each `.jsx` component with one prefixed CSS file under `src/styles/`. Shared building blocks (`SectionHeading`, `PrimaryButton`, `useInView`, `trackEvent`, and `getVisibleFaqItems`) keep layout, focus rules, and gating consistent across sections.

## 8. Conventions

- One page or component per file (`src/components/`), with matching CSS files under `src/styles/` and BEM-style component prefixes.
- All colors, typography, spacing, radii, and shadows come from `src/styles/tokens.css`.
- Reuse shared primitives (`SectionHeading`, `PrimaryButton`, `useInView`, `trackEvent`, `getVisibleFaqItems`) instead of duplicating patterns.
- No external CSS, icon, or animation libraries are installed.
- Content flags (`isPlaceholder`, `confirmed`) prevent unverified placeholder copy or unconfirmed FAQs from appearing in production builds.
- Analytics calls through `src/utils/track.js` emit event names and anonymous metadata only; email addresses are never logged or passed to `trackEvent`.

## 9. Suggested structure improvements

These are **not applied**—listed as optional cleanups that fit the current codebase:

- **Remove unused Vite starter assets (not applied):** `public/favicon.svg` (purple template icon), `public/icons.svg`, `src/assets/hero.png`, `src/assets/react.svg`, and `src/assets/vite.svg` are leftover template files that are no longer imported.
- **Reuse `PrimaryButton` in `HeroContent.jsx` (not applied):** `HeroContent.jsx` still renders `.hero-content__cta` with duplicated primary-button CSS instead of sharing `components/ui/PrimaryButton.jsx`.
- **Add `.env.example` (not applied):** Document `VITE_WAITLIST_URL=` at the project root so deploying or onboarding is explicit.
- **Reconcile `skills/retro_design.md` and `skills/SKILL.md` with implemented paths and exceptions (not applied):** Update `retro_design.md` to reflect the Almost lost section, the actual Nav/CollectionCard designs, and the allowed non-transform/opacity transitions, and align `SKILL.md` Section 1b's CSS folder examples with `src/styles/tokens.css`.
- **Add lightweight automated tests (not applied):** Add a `test` script (for example Vitest + Testing Library) covering `useWaitlistForm`, `getVisibleFaqItems`, and `useLampState` fallbacks.

## 10. Before launch

- Confirm or replace placeholder copy in `src/data/collections.js` and `src/data/howItWorks.js`, and verify all items/notes in `src/data/almostLost.js`, `src/data/featuredSource.js`, and `src/data/founderNote.js` (flipping `reviewedByOwner` to `true` once checked).
- Confirm at least three items in `src/data/faq.js` (`confirmed: true`) so the FAQ section and its navigation/footer links render in production builds.
- Populate `src/data/siteInfo.js` (`privacyUrl` before collecting emails, plus `termsUrl`, `contactEmail`, and `socials` as available).
- Configure `VITE_WAITLIST_URL` for the live waitlist backend.
- Replace the leftover template `public/favicon.svg` and add SEO/sharing metadata (`description`, Open Graph, canonical URL) to `index.html`.
- Perform live visual, keyboard, reduced-motion, and mobile-device testing (including iOS/Android scrolling, mobile keyboard reachability, and the hero lamp interactions) before deploying.
