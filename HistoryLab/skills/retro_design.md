# Retro Design — HistoryLab Landing Page

This file extends `SKILL.md` (frontend-page-rules). It decides **how the page looks**. `SKILL.md` still decides how it is built (file structure, accessibility, states, performance, code clarity).

Anything not defined here falls back to the defaults in `SKILL.md` Section 2.

**Note on SKILL.md's "avoid cream-serif-terracotta" rule:** that rule says to avoid this look *unless it genuinely fits the product*. Here it does: this is a historical library, and the page should feel like paper, ink and archives. Commit to it fully, but follow the guardrails in this file so it reads as designed and not as a template.

---

## 0. Brand

- **App name:** HistoryLab (one word, capital H and L, no space, no hyphen).
- **Wordmark:** text only for now, set in Cormorant Garamond 700, `--color-ink` on light sections and `--color-dark-text` on dark ones. No logo file exists yet, so do not invent a logo or icon.
- **Placeholder tagline (can be changed):** "Read history in its own words."

---

## 1. Design intent

The page should feel like opening an old archive: warm paper, dark ink, printed-matter details. It should still be fast, readable and modern in how it behaves.

- **One idea per section.** One element carries the most weight; the rest stays quiet.
- **Print, not leather.** Use ideas from printed matter (catalog cards, double rules, stamps, index numbers). Do not use fake leather stitching, torn edges, burnt paper or heavy skeuomorphism. They cost performance and date quickly.
- **Rhythm through contrast.** Alternate light parchment sections with dark ink sections so the page is not one flat brown block.

---

## 2. Color tokens

Define these once as CSS variables (e.g. in `src/styles/tokens.css`) and reference the variables everywhere. Never hardcode hex values in components.

```css
:root {
  /* Surfaces */
  --color-bg: #F3E9D8;           /* parchment, main page background */
  --color-surface: #EADCC3;      /* cards, panels on parchment */
  --color-border: #C9B79A;       /* hairlines and dividers (decorative only) */

  /* Text */
  --color-ink: #2B1D14;          /* primary text, headings */
  --color-ink-muted: #6B5441;    /* secondary text, captions */
  --color-accent: #7A4A2E;       /* links and accent text, "leather" */

  /* Action */
  --color-gold: #B8893B;         /* button fill, ornaments, highlights */
  --color-gold-hover: #A87A30;   /* button hover fill */

  /* Dark sections (inverse) */
  --color-dark-bg: #2B1D14;
  --color-dark-surface: #3A2A1E;
  --color-dark-text: #F3E9D8;
  --color-dark-muted: #CDBB9E;

  /* Feedback */
  --color-error: #8C2F1F;        /* oxblood */
  --color-success: #4F5B2A;      /* moss */

  /* Hero lamp and light (hero only) */
  --color-light-warm: #F2C879;   /* lamp glow, light cone */
  --color-light-core: #FBE6B8;   /* brightest center of the light */
  --color-shade: #0F0A07;        /* darkness overlay base */
  --color-brass: #A47A2C;        /* lamp body, cord ring */
}
```

### Contrast rules (checked against WCAG AA, 4.5:1 for body text)

| Pairing | Approx. ratio | Use |
|---|---|---|
| ink on bg | 13:1 | all body text and headings |
| ink-muted on bg | 5.9:1 | captions, secondary text |
| accent on bg | 6.1:1 | links, accent text |
| accent on surface | 5.4:1 | links inside cards |
| ink on gold | 5.2:1 | button labels |
| dark-text on dark-bg | 13.6:1 | text in dark sections |
| dark-muted on dark-bg | 8.7:1 | secondary text in dark sections |
| gold on dark-bg | 5.2:1 | gold text allowed **only** here |

**Hard rules:**
- **Never use gold as text or a thin line on parchment.** It is about 2.6:1 there and fails. On parchment, gold is only a fill with ink text on top.
- Never place `--color-ink-muted` on `--color-dark-bg`; use `--color-dark-muted`.
- `--color-border` is decorative. Never rely on it alone to show where an input or control is; inputs need a border at least as dark as `--color-ink-muted`.
- If a new color pairing is needed, check contrast first and tell the user what was chosen.
- **Hero text sits on a layered scene, not a flat color.** Check contrast against the *lit* scene at the exact spot where the text sits (shelf, light cone and overlay combined). Target 7:1 or higher. If it falls short, strengthen the dark overlay behind the text. Never go lighter than `--color-dark-text`.

---

## 3. Typography

Two families only. Load with `font-display: swap`, and only the weights listed, to keep first load light on slow networks.

- **Display (headings):** `Cormorant Garamond`, weights 600 and 700. Fallback: `Georgia, 'Times New Roman', serif`.
- **Body and UI:** `Lora`, weights 400, 500 and 700. Fallback: `Georgia, serif`.

**Rules:**
- Cormorant is high-contrast and thin. Use it **only at 28px and above**. Never for body copy, buttons, labels or captions.
- No ALL-CAPS tracked-out eyebrow labels (a pattern `SKILL.md` warns against). For section intros use a short **italic Lora** line instead.
- Headings use sentence case with normal letter-spacing.

```css
:root {
  --font-display: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-body: 'Lora', Georgia, serif;

  --text-h1: clamp(2.5rem, 6vw, 4.5rem);
  --text-h2: clamp(1.875rem, 4vw, 3rem);
  --text-h3: 1.5rem;
  --text-body: 1.0625rem;   /* 17px */
  --text-small: 0.875rem;   /* captions, footer */

  --leading-heading: 1.1;
  --leading-body: 1.7;
}
```

- Body text: `--text-body`, line-height `1.7`, max line length about 65 characters (`max-width: 65ch`).
- h3 at 1.5rem is the smallest size Cormorant may be used at (24px). If it feels thin at that size, use Lora 700 for h3 instead.

---

## 4. Spacing, shape and depth

**Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 96. Use only these.
- Section vertical padding: 64 on mobile, 96 on desktop.
- Container max width: 1120px, horizontal padding 16 on mobile and 24 on desktop.

**Radius:** small and square, like paper and cards.
```css
:root {
  --radius-sm: 2px;
  --radius-md: 4px;
}
```
No pill buttons and no large rounded corners anywhere.

**Depth:** flat and printed. Use a hard offset shadow like a stamped edge, not soft blur shadows.
```css
:root {
  --shadow-stamp: 3px 3px 0 var(--color-ink);
  --shadow-stamp-pressed: 1px 1px 0 var(--color-ink);
}
```
- Only interactive or key elements (buttons, the featured card) get a shadow. Do not put the same shadow on every card.

**Borders:**
- Standard: `1px solid var(--color-ink)` on cards and buttons.
- **Double rule** for the signature catalog-card look: outer `1px solid var(--color-ink)`, inner line made with `outline` or an inset `box-shadow` in `--color-border`. Use it on collection cards and the final CTA only.

---

## 5. Texture and imagery

- **Paper grain:** a single subtle noise layer on `body`, made with an inline SVG `feTurbulence` as a CSS background (no image file). Opacity about 4 to 6 percent. Static, never animated.
- Dark sections get no grain, or a lighter one, so text stays crisp.
- **Imagery:** real archival-style visuals (manuscript pages, maps, engravings) in a warm duotone or sepia treatment. Give every image explicit `width` and `height`, compress them, lazy-load below the fold. Decorative images get `alt=""`; meaningful ones get real alt text.
- **Ornaments:** simple CSS/SVG rules and small marks (a thin double line, a small diamond or fleuron) as section dividers. No clip-art flourishes.
- **Icons:** one consistent set, thin or medium stroke, colored with `--color-ink` or `--color-accent`.

---

## 6. Components

**Primary button**
- Fill `--color-gold`, text `--color-ink` (Lora 700), 2px `--color-ink` border, `--radius-sm`, `--shadow-stamp`.
- Hover: fill `--color-gold-hover`. Active: shift `translate(2px, 2px)` and use `--shadow-stamp-pressed`.
- Min height 48px for tap targets. No trailing arrow icons.
- Disabled and loading states: reduced opacity, `aria-busy` while submitting, label changes to a pending message.

**Secondary button**
- Transparent fill, 2px `--color-ink` border, ink text. Hover fills with `--color-surface`.

**Links**
- `--color-accent`, underlined. Hover: underline thickens. Never remove the underline in body copy.

**Catalog card (collections)**
- Fill `--color-surface`, double rule border, `--radius-sm`.
- Small index number in the corner in the style of a catalog entry (e.g. "No. 014") in Lora italic, `--color-ink-muted`.
- Title in Lora 700 or Cormorant 700 (28px+), one-line description, one link.

**Form inputs (waitlist, search)**
- Fill `--color-bg`, 2px border in `--color-ink-muted`, `--radius-sm`, visible `<label>`.
- Error: border and message in `--color-error`, message states what to fix. Success: confirmation in `--color-success`. Keep the user's input on failure.

**Focus (all interactive elements)**
- `outline: 3px solid var(--color-ink); outline-offset: 3px;` on light sections.
- `outline: 3px solid var(--color-dark-text); outline-offset: 3px;` on dark sections.
- Never remove focus styling without this replacement.

**Nav**
- Over the hero: transparent, with `--color-dark-text` content. After the hero: parchment bar (`--color-bg`) with a 1px bottom rule. Logo left, links right, primary button at the end.
- Keep the top-center clear over the hero; the lamp hangs there.
- While the hero is dark, the nav is hidden and inert; it fades in with the light.
- On mobile, links collapse behind a real toggle button that opens and closes the menu (per `SKILL.md` Section 3). The open menu must sit above page content and be tested at 375px.

---

## 7. Section theming guide

How the look applies from top to bottom:

| Section | Background | Notes |
|---|---|---|
| Nav | transparent over hero, then `--color-bg` | Fades in with the light. Solid parchment with a bottom hairline once past the hero. Not sticky unless it fits small screens |
| Hero | dark scene (see Section 8) | Lamp, blurred bookshelf, centered text in `--color-dark-text`, one primary button. Largest heading on the page |
| Collections | `--color-bg` | Grid of catalog cards, 1 column on mobile, 2 to 3 on desktop |
| How it works | `--color-surface` | Three steps with large Cormorant numerals, minimal copy |
| Featured experience | `--color-dark-bg` | Strongest visual moment. Interactive snippet or reader preview. Gold allowed as text here |
| Proof | `--color-bg` | Honest numbers or a founder note. No invented testimonials |
| Final CTA | `--color-dark-surface` | Double-rule frame, repeat the hero button |
| FAQ | `--color-bg` | Accessible accordion (buttons with `aria-expanded`), ink dividers |
| Footer | `--color-dark-bg` | Links, socials, one-line mission, small text in `--color-dark-muted` |

---

## 8. Hero: the lamp

The hero is a dark library scene. A pull-cord lamp hangs at top-center. The visitor pulls the cord, the light comes on, and the hero content appears. The lamp lives inside the hero (not fixed to the screen), so it scrolls out of sight with the hero.

### 8.1 Layers (bottom to top)

1. **Shelf:** generated SVG bookshelf, softly blurred (see 8.6).
2. **Light cone:** a warm gradient (`--color-light-warm` to `--color-light-core`) fanning down from the lamp. Opacity 0 when off.
3. **Dark overlay:** `--color-shade` with a radial vignette, transparent around the center and dark at the edges. Opacity about 0.94 when off, about 0.35 when on.
4. **Content:** nav, headline, subhead, button. Always in the DOM; invisible while dark.
5. **Lamp and cord:** always visible above the overlay.

### 8.2 States

- **dark:** only the lamp (gently swaying), faint shelf silhouettes and a small hint such as "Pull the cord" are visible.
- **dragging:** light intensity follows how far the cord is pulled. Releasing before the threshold springs the cord back (about 250ms) with a dim flicker.
- **lit:** past the threshold the light snaps on, the lamp swings once like a pendulum (about 700ms, small angle), and content fades up in sequence: headline, then subhead 150ms later, then button 300ms later. The idle sway stops.

### 8.3 Interaction

- Use pointer events so mouse and touch share one drag handler. Set `touch-action: none` on the cord.
- Cord can stretch about 120px; the on-threshold is about 64px of downward pull.
- The cord handle is a real `<button>` with `aria-label="Turn on the lamp"`, a hit area of at least 44px, and a visible focus ring (see Section 6). Enter and Space turn the light on. A plain click or tap also turns it on.
- Animate only `opacity` and `transform`. No canvas, WebGL, video or animation libraries.

### 8.4 Fallbacks (required)

The dark state must never trap a visitor.

- If nothing happens for about 5 seconds, the light turns on by itself.
- Any scroll, wheel or touch-move attempt while dark gives the cord a small wiggle; a second attempt turns the light on.
- Skip the dark state entirely (start lit, no animation) for: `prefers-reduced-motion`, a repeat visit in the same session (remember it with `sessionStorage` inside try/catch), and deep links with a hash such as `#faq`.
- While dark, the page does not scroll (`overflow: hidden` on `html`) and everything after the hero is `inert`. Both are removed the moment the light is on.
- Record how the light was turned on (pulled, clicked or auto) and the time it took, so the gate can be judged with real data.

### 8.5 Hero content

- Centered. Headline in Cormorant Garamond 700 at `--text-h1`, subhead in Lora 400 at about 1.25rem in `--color-dark-muted`, then one primary button (gold fill, ink text).
- Content max width about 40rem. Hero height `100svh` (use `svh`, not `vh`, so mobile browser bars do not cut it off).
- Hero text is never hidden with `display: none` or `visibility: hidden` while dark. Use opacity so screen readers and search engines still read it.
- Placeholder copy: headline "Read history in its own words." Subhead "HistoryLab is a library of primary sources, maps and records. Search, read in context, and keep what matters." Button "Get early access".

### 8.6 Bookshelf background

- Build it as a small React component that renders an SVG: 3 to 4 shelves of book spines with varied widths (about 14 to 36px) and heights, in muted browns, oxblood and moss, with dark planks between rows.
- Spine sizes and colors come from a seeded pseudo-random function, so the shelf is identical on every render. Do not use `Math.random` while rendering.
- Apply a static blur (about 3px), the paper grain from Section 5, and the vignette. Never animate the blurred layer.
- Target under 15 KB. If a photo is used instead: WebP, about 1280px wide, under 80 KB, pre-blurred.
- Only palette colors and their tints. Nothing bright or saturated.

---

## 9. Motion

- Keep it light: fade and small upward rise (8 to 16px) on section entry, 200 to 300ms, ease-out. Button press uses the stamp shift above.
- No parallax, no page-flip animations, no looping effects. The one exception is the lamp's idle sway in the dark state (Section 8), which stops once the light is on.
- Wrap all non-trivial animation in `@media (prefers-reduced-motion: no-preference)`; with reduced motion, content simply appears.

---

## 10. Voice and copy

- Plain, confident, a little literary. Say what the reader gets ("Read history in its own words"), not what the product is.
- No fake-archaic language ("thee", "hark"). The look is old; the writing is clear and current.
- Use real collection titles and real numbers. No lorem ipsum in anything shown to a user.

---

## 11. Do and don't

**Do**
- Use dark ink sections to break up the parchment.
- Keep one primary action per section.
- Check contrast whenever a new color pairing appears.
- Reuse the catalog card, buttons and ornaments as shared components.

**Don't**
- Put gold text on parchment.
- Use Cormorant below 24px.
- Add soft drop shadows or large rounded corners.
- Stack heavy textures (leather, torn paper, stains) on top of each other.
- Add ALL-CAPS tracked eyebrow labels or arrows on every button.
- Hard-lock the page. The dark state must always end within about 5 seconds.
- Hide hero text with `display: none` while dark.
- Use `vh` for the hero height; use `svh`.

---

## 12. Before finishing the page (theme checks)

- [ ] Are all colors, fonts, spacing and radii coming from the tokens in this file?
- [ ] Is gold used only as a fill with ink text, or as text on dark sections?
- [ ] Is Cormorant used only at 24px and above?
- [ ] Does the page alternate light and dark sections as listed in Section 7?
- [ ] Is paper grain subtle, static and absent from text-heavy dark sections?
- [ ] Are focus rings visible on both light and dark sections?
- [ ] Do the fonts load with `swap` and only the listed weights?
- [ ] Does the lamp work by drag, click, tap and keyboard, and does it auto-light after about 5 seconds?
- [ ] Does the hero start lit for reduced-motion users, repeat visits and hash links?
- [ ] Is hero text contrast checked against the lit scene (target 7:1)?
- [ ] Is the hero 100svh and correct at 375px wide, with the mobile nav working after the light is on?
- [ ] Are only `opacity` and `transform` animated, and is the blurred shelf static?
