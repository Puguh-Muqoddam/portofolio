# DESIGN.md: Puguh Muqoddam Portfolio Direction

## 1. Brand Identity & Design Read

- **Owner**: Puguh Muqoddam (Tech Lead for Organizational Systems and Policy, CEO and Technical Architect at Mubarak Miles Tour, Head of Legislation Department at BLM FEB UNAIR, Islamic Economics undergraduate at Universitas Airlangga).
- **Visual Direction**: White-dominant editorial monograph inspired by Anthropic's calm typography, generous whitespace, and crisp structural hairlines, paired with three analogous complementary colors (`#87EBD5`, `#87CFEB`, `#879DEB`) mapped to Puguh's three work domains.
- **Design Read**:
  > Reading this as: Personal executive, systems engineering, and policy portfolio for institutional partners, recruiters, and B2B clients, in a white-dominant editorial monograph style with analogous domain accents, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## 2. Three Liveliness Dials

- **ENERGY: 2 (Balanced)**
  - Calm, authoritative editorial restraint like an annual institutional dossier, grounded on pure white and warm paper surfaces with high-contrast charcoal ink and deliberate analogous color accents.
- **RHYTHM: 3 (Varied)**
  - Each section uses a distinct layout tailored to its content instead of repeating centered headings over identical grids:
    1. **Header**: Compact single-row sticky bar with typographic wordmark, five real navigation links, theme switcher, and labeled mobile menu trigger.
    2. **Hero**: Asymmetric two-column split (`auto` height, never `100vh`). Left carries the serif thesis headline and two specific action controls; right carries a structured Current Dossier panel capped with the three-segment analogous identity rule.
    3. **Selected Systems & Work (`#work`)**: Interactive domain filter and keyword search bar (`<search>` landmark with empty-state reset) above a variable-hierarchy showcase: two wide horizontal feature dossiers for flagship production deployments (`JDIH BLM FEB UNAIR`, `Mubarak Miles Tour B2B`), followed by an editorial two-column index ledger for five active platforms and tools.
    4. **Capabilities & Technical Stack (`#capabilities`)**: Sticky left editorial overview explaining the three analogous domain pillars paired with horizontal ruled specification rows and a grouped text-only toolkit matrix on the right.
    5. **Leadership, Education & Activity (`#leadership`)**: Native interactive disclosure accordion for reverse-chronological executive and organizational roles, a two-column academic and competition honours table, and the live GitHub Contribution Snake with explicit loading, loaded, and error states.
    6. **Published Work (`#publication`)**: Dedicated warm-paper monograph band highlighting the peer-reviewed 2026 journal article paired with an original East Java coastal dawn photograph and direct DOI link.
    7. **Field Photography (`#photography`)**: Filterable editorial multi-column gallery preserving natural landscape and portrait aspect ratios for all 15 owner-supplied Lightroom WebP photographs in `public/images/photography/`, with a keyboard-accessible Lightbox dialog (`ArrowLeft`, `ArrowRight`, `Escape`).
    8. **Contact & Footer (`#contact`)**: Asymmetric closing contact strip with direct `mailto:` link, functional one-click Copy Email button (`aria-live="polite"`), verified external profile links, and a single-row hairline footer.
- **MOTION: 2 (Scroll-Reveal & Choreographed Editorial Transitions)**
  - Upgraded from MOTION 1 at the owner's explicit request for purposeful motion and an Anthropic-style header morph.
  - Four bounded motions, each with a clear UX purpose (R-19) and vestibular-safe reduced-motion behavior (R-39):
    1. **Header Kinetic Letter-Collapse Morph**: At the top of the page, `PUGUH MUQODDAM` is rendered with the architectural `P` and slanted `M` anchors in place; once scrolled past 48px, the intermediate (`UGUH`) and trailing (`UQODDAM`) segments collapse horizontally (`max-width: 0`, `opacity: 0`, `420ms cubic-bezier(0.22, 1, 0.36, 1)`) so `P` and slanted `M` glide together into the centered `PM` monogram, mirroring Anthropic's `ANTHROP\C` to `A\` choreography.
    2. **Scroll Reading Progress Hairline**: A `2px` analogous gradient rule (`#87EBD5` to `#87CFEB` to `#879DEB`) along the bottom of the header tracks reading position via `transform: scaleX()`.
    3. **Single-Pass Editorial Reveal**: Section blocks enter once with a restrained `24px` upward glide (`700ms cubic-bezier(0.16, 1, 0.3, 1)`) via `IntersectionObserver`, never looping.
    4. **Smooth Accordion & Interactive Tactility**: Leadership disclosures open/close smoothly via CSS `grid-template-rows` (`260ms`), flagship dossiers respond to hover with crisp border emphasis, and the three slanted strokes of the `PM` mark reveal the three analogous colors on hover.
  - **Vestibular-Safe Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: When the OS disables desktop animation effects (e.g., Windows Animation Effects turned off), vertical travel (`translateY`), card hover lift, and image zoom are suppressed while smooth opacity dissolves (`550ms` editorial fade, `300ms` filter dissolve), header letter-collapse, and accordion transitions remain active so the site never turns stiff.

## 3. Color System (WCAG AA Computed Ratios)

Active palette respects R-29 (neutrals + 3 analogous domain colors). Because `#87EBD5`, `#87CFEB`, and `#879DEB` are light pastels, Light Mode uses them exclusively as surface tints, solid swatch fills paired with `#141413` ink, and thin structural dividers; Dark Mode allows them as readable ink/highlights on deep charcoal surfaces.

| Token | Light Mode (Default) | Dark Mode | Computed Ratio | One-Line Purpose (R-31) |
| :--- | :--- | :--- | :--- | :--- |
| `--color-1` | `#87EBD5` | `#87EBD5` | 13.06:1 w/ `#141413` (L) / 13.28:1 on `#111214` (D) | Mint Aqua domain accent for Engineering & Edge Infrastructure. |
| `--color-2` | `#87CFEB` | `#87CFEB` | 10.67:1 w/ `#141413` (L) / 10.85:1 on `#111214` (D) | Sky Mist domain accent for Legislative & Legal-Tech Governance. |
| `--color-3` | `#879DEB` | `#879DEB` | 7.07:1 w/ `#141413` (L) / 7.19:1 on `#111214` (D) | Periwinkle Slate domain accent for Economics, Community & Executive Operations. |
| `--bg-canvas` | `#FFFFFF` | `#111214` | Base surface | White-dominant primary canvas inspired by Anthropic; deep neutral charcoal in Dark Mode. |
| `--bg-paper` | `#F7F7F5` | `#191B1F` | Secondary surface | Warm off-white paper band separating dossiers, publication, and interactive panels without shadows. |
| `--tint-1 / 2 / 3` | `#E9FBF7` / `#EAF6FC` / `#EEF2FC` | `#162624` / `#16242B` / `#1A2030` | 16.45:1+ (L) / 12.00:1+ (D) | Subtle domain tag and highlight backgrounds holding high-contrast ink. |
| `--ink-primary` | `#141413` | `#F4F4F0` | 18.43:1 (L) / 17.00:1 (D) | Primary headlines, body text, and high-emphasis figures. |
| `--ink-secondary` | `#4A4A46` | `#C4C7CE` | 8.90:1 (L) / 11.07:1 (D) | Supporting prose, project descriptions, and role highlights. |
| `--ink-muted` | `#5C5C57` | `#9CA1AD` | 6.72:1 (L) / 6.66:1 (D) | Dates, metadata labels, and footnotes while staying well above 4.5:1. |
| `--border-subtle` | `#E4E4DF` | `#2B2E36` | Hairline divider | Structural section dividers and table rules. |
| `--border-strong` | `#73736D` | `#6E7482` | 4.77:1 (L) / 3.68:1 (D) | Interactive control boundaries meeting WCAG 1.4.11 3:1 non-text contrast. |
| `--focus-ring` | `#1F4E79` | `#87CFEB` | 8.66:1 (L) / 10.85:1 (D) | Unmistakable `:focus-visible` keyboard navigation ring in both themes. |

## 4. Typography, Icons & Identity Motif

- **Editorial Serif (`--font-serif`)**: `'Source Serif 4'`, Georgia, serif. Selected to give institutional, legal-policy, and academic authority aligned with Anthropic's editorial hierarchy (R-06, R-31).
- **UI & Body Sans (`--font-sans`)**: `'Plus Jakarta Sans'`, system-ui, sans-serif. Chosen for crisp legibility across dense project metadata, tables, and Indonesian/English proper nouns (R-06, R-31).
- **Technical Mono (`--font-mono`)**: `'IBM Plex Mono'`, ui-monospace, monospace. Restricted strictly to genuine identifiers such as DOIs, years, test counts, and statutory numbers, never used as decorative display headings (R-06, R-31).
- **Icon Policy (R-04)**: Zero Lucide icon library defaults, zero AI sparkle/star/robot/orb glyphs, and zero emojis in UI headings or buttons. Only three minimal semantic inline SVGs are used (theme sun/moon glyph, external link mark on outbound URLs, and disclosure chevron), all marked `aria-hidden="true"`.
- **Identity Motif**: Custom slanted `PM` SVG monogram (editorial `P` paired with a three-part right-leaning `M` inspired by Anthropic's diagonal slash geometry and the owner's sketch), paired with a 3-segment analogous horizontal rule (`#87EBD5` | `#87CFEB` | `#879DEB`) and solid `8px x 8px` domain square swatches.

## 5. Content Integrity & Scope (R-17, R-18, R-23, R-36, R-38)

- **Wordmark Only**: Typographic wordmark `Puguh Muqoddam` with no AI-generated avatar or stock photo (confirmed by owner).
- **Verified Data Only**: Every metric (`79` statutory products on JDIH, `52` passing Vitest tests, `IDR 15M` UNAIR Sustain Action grant, `1,079` verified voter records, `85%` retention, `70%` budget reduction, GPA `3.74 / 4.00`, ELPT `473`) comes directly from Puguh's verified repositories and CV records.
- **Unpublished Competition/Course Works Excluded**: Zero references to QRIS Consent Governance or the unpublished Zakat and UU HPP 35% paper anywhere in the site.
- **Zero Em Dashes (R-02)**: All UI copy avoids the em dash character (`—`).
