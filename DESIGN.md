---
name: FIL HOUMA
description: A local services marketplace for Tunisia, read like a corner-shop credit ledger rather than signed on a street plate.
colors:
  enamel: "#1f3f66"
  enamel-deep: "#15304f"
  enamel-tint: "#dce6ef"
  signal: "#a6433a"
  signal-deep: "#7c2f20"
  signal-tint: "#f3e0da"
  ground: "#e8ddc0"
  surface: "#f4ecd8"
  line: "#cdbd92"
  edge: "#a9976a"
  ink: "#2a2318"
  soft: "#6d5f44"
typography:
  plate-arabic:
    fontFamily: "Amiri, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.375
  plate-latin:
    fontFamily: "'Courier Prime', ui-monospace, monospace"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.06em"
  headline:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  section:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Archivo, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  amount:
    fontFamily: "'Courier Prime', ui-monospace, monospace"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
  plate: "3px"
  plate-sm: "2px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  touch: "44px"
  bar: "64px"
components:
  plaque:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.plate-latin}"
    rounded: "{rounded.plate}"
    padding: "20px 20px 16px"
  score-plate:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate-sm}"
    height: "32px"
    padding: "0 8px"
  score-plate-hollow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.enamel-deep}"
    rounded: "{rounded.plate-sm}"
    height: "32px"
    padding: "0 8px"
  volunteer-plate:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.signal-deep}"
    rounded: "{rounded.plate-sm}"
    padding: "6px 10px"
  button-primary:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.enamel-deep}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.signal-deep}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-tint:
    backgroundColor: "{colors.enamel-tint}"
    textColor: "{colors.enamel-deep}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  switch:
    offColor: "{colors.edge}"
    onColor: "{colors.enamel}"
    trackWidth: "44px"
    trackHeight: "24px"
  list-row:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    divider: "{colors.line}"
  segmented:
    backgroundColor: "{colors.ground}"
    activeBackgroundColor: "{colors.enamel-tint}"
    activeTextColor: "{colors.enamel-deep}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px"
  job-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "12px"
  tag:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  tag-blue:
    backgroundColor: "transparent"
    textColor: "{colors.enamel}"
  initials-tile:
    backgroundColor: "{colors.enamel-tint}"
    textColor: "{colors.enamel-deep}"
    rounded: "{rounded.md}"
    size: "48px"
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.soft}"
    height: "64px"
---

# Design System: FIL HOUMA

## Overview

**Creative North Star: "The Hanout Ledger"**

FIL HOUMA now reads like the credit notebook a corner-shop (hanout) keeper has always kept: who is owed what, who has paid, who is good for it. The trust score isn't a badge stamped once; it's a running account, written in ink, corrected in the open when it changes. Every page still opens on a plate carrying its name (a page title, a city, a person), but the plate is paper now, not enamel: a cream card ruled with a single ink baseline, Arabic above Latin, the way a ledger's own cover carries a name.

The density stays that of a utility held in one hand. Rows are compact, figures are tabular and set in the hand that writes numbers (a true monospace, not a display font pretending to be one), meta lines are short and soft, and the primary action sits within thumb reach. The system kept every rule the old enamel-plate system enforced about restraint — one accent, no shadows, small corners, colour spent only on meaning — and replaced only the material: ink and paper instead of enamel and chrome.

**Key Characteristics:**
- One ink blue, used for plates, primary buttons, active marks and focus — the same role the old enamel blue held, recoloured and renamed in nothing but hue.
- Bilingual plates: Arabic line above, Latin line below, each in its own hand (Amiri for Arabic, Courier Prime for Latin) rather than one shared sans.
- Warm paper surfaces on a warm ground; depth comes from a hairline border and a faint grain, never a shadow.
- Scores are plates too: a blue-ruled baseline at 70 and above, an edge-grey-ruled baseline below.
- Signal red (now an oxblood ink) is still reserved for volunteer work and danger.
- Status tags read as stamps: outlined ink for open, solid ink for done, struck through for cancelled.
- Every figure — money, scores, counts — sets in Courier Prime, the ledger's own column hand.
- Phone first: 44px targets, a 64px bottom tab bar, actions in thumb reach.

## Colors

One ink blue on a warm paper neutral, with one oxblood red held back for two meanings. Dark mode is the same ledger read at night, not a different material: every token inverts its lightness, none its hue.

### Primary
- **Ink Blue** (enamel): the plate rule, primary buttons, active tab marks, links, focus outlines, caret, selection. The colour of the pen that keeps the book.
- **Deep Ink** (enamel-deep): hover for the primary button; text on enamel-tint surfaces (open-status stamps, info notes, initials tiles, hollow score plates).
- **Ink Wash** (enamel-tint): selected choice rows, info notes, initials tiles, hover wash on quiet controls.

### Secondary
- **Oxblood** (signal): the volunteer plate's rule, and the correction colour.
- **Deep Oxblood** (signal-deep): danger buttons, error notes, the danger-zone card border (at 40% opacity).
- **Oxblood Wash** (signal-tint): error note background and danger-button hover.

### Neutral
- **Desk** (ground): page background, scrollbar track, default tag fill. A shade deeper than the paper above it, the way a desk shows at the edge of an open book.
- **Paper** (surface): header, cards, inputs, ghost buttons, tab bar, plate field.
- **Rule** (line): card borders, header and tab-bar rules, dividers inside cards, tab-row baseline. The colour of a faint printed rule on lined paper.
- **Edge** (edge): input and ghost-button strokes, choice-row strokes, scrollbar thumb, the hollow score plate's baseline.
- **Ink** (ink): all primary text, section headings, the done-status tag fill.
- **Soft Ink** (soft): meta lines, hints, placeholders, inactive tabs, currency suffixes.

### Named Rules
**The One Ink Rule.** Ink blue is the only accent. There is no secondary brand hue; the wash and the deep shade are the same blue, lighter and darker.

**The Red Means Two Things Rule.** Oxblood marks volunteer work (as a red-ruled plate) and danger (destructive actions, errors, corrections). It is never decoration, never a highlight, never a sale colour.

**The Header Has One Mark Rule.** In the paper header the FIL HOUMA plate is the only ruled block. The language switch and nav links stay unmarked text, underlined in ink only when active.

## Typography

**Display:** Amiri (Arabic) and Courier Prime (Latin) — a plate's two lines, each struck in the hand that writes that script, not translated through a shared sans.
**Body Font:** Archivo (Latin) and Noto Sans Arabic (Arabic) — plain working prose in both scripts.
**Figures:** Courier Prime, tabular, for every number in the system.

**Character:** The two scripts no longer share one voice; a ledger's Arabic entry and its Latin total were never written by the same pen. Latin display text is struck like a typewriter ribbon (Courier Prime has a true bold, not a synthesised one); Arabic display text is set in Amiri's calligraphic hand. Body text in both scripts is a plain working face, legible at small sizes, carrying no display personality.

### Hierarchy
- **Plate Arabic** (700, 1.625rem on large plaques, 1.375rem on medium, line-height 1.375, Amiri): the Arabic line of a plaque, always above the Latin line.
- **Plate Latin** (700, 1.25rem large / 1.125rem medium, uppercase, 0.06em tracking, line-height 1.25, Courier Prime): the Latin line of a plaque. Tracking drops to 0 whenever the plate-capitals style is applied to Arabic text, because Arabic letters join.
- **Headline** (700, 1.25rem, 1.375, Archivo): the title of a single object below its plaque, such as a job's name on its detail card.
- **Section** (700, 1.125rem, Archivo): section headings in ink ("For employers", "Posted by"). Plain bold ink, no grey small-caps label above them.
- **Title** (600, 1rem, 1.375, Archivo): job-card titles, names on user cards, card headings.
- **Body** (400, 0.9375rem, 1.5; 1rem for long free text, capped at 65 to 70ch, Archivo/Noto Sans Arabic): the default reading size for card content, notes and buttons. Arabic text runs at line-height 1.7.
- **Meta** (400, 0.875rem, soft): category, city and date lines, hints, "jobs done" counts.
- **Label** (600, 0.875rem, ink): form labels; tags use 700 letterspaced Courier Prime/Amiri at 0.8125rem, read as a stamp rather than a sentence.
- **Amount** (700, 1.125rem; 1.5rem on a job's detail card; tabular, Courier Prime): money, with the currency set after it at 0.75rem medium soft.

### Named Rules
**The Arabic Above Rule.** On every plate carrying both scripts, Arabic sits on top and Latin below, as Tunisian signage and this product's own bilingual convention both already do. The line in the reader's language is the heading; the other is hidden from screen readers. This rule outlives the plate metaphor itself: it is a fact about the audience, not a style of the old system.

**The Tabular Figures Rule.** Money, scores, counts and plan usage use tabular numerals, set in Courier Prime, so columns of figures line up the way a kept ledger's do.

**The Stamp Capitals Rule.** Tracked uppercase belongs to plate lettering and status stamps. Body text, headings and labels stay in sentence case.

## Layout

Unchanged from the system this replaces: a single centred column, max 56rem (max-w-4xl), with 16px side padding; narrower columns (28rem to 42rem) for forms and profiles. The main area starts 16px below the header on phones and 24px from md up, and leaves 112px at the bottom on phones to clear the tab bar (64px from lg up).

The header is 64px tall: FIL HOUMA plate at the start, nav links (lg and up), language switch pushed to the end, and one primary action button (lg and up). Below lg the nav moves to a fixed 64px bottom tab bar with icons over labels, padded for the safe-area inset.

Rhythm is tight: 8px between list rows and related controls, 12px between a plaque and the search or content under it, 16px inside cards, 20 to 24px between sections. Job cards pad 12px on phones and 16px from sm up. Every interactive target is at least 44px tall.

On a job a reader can take, a fixed strip with the amount and the apply button sits directly above the phone tab bar and hides while the apply form itself has focus.

## Elevation & Depth

Flat, as before — the Flat Ground Rule survives the redesign untouched. Surfaces carry no drop shadows; depth is a paper card on the desk-coloured ground with a hairline border, and hover is a border colour change to ink blue. What changed is what sits inside that flatness: every plate and the page's signature ledger moment carry a faint paper grain (an SVG noise texture at low opacity, blended multiply) so the material reads as paper rather than a flat colour swatch.

### Shadow Vocabulary
- **Plate rule** (`box-shadow: inset 0 -3px 0 0 <rule-colour>`): the single ink baseline under a plate's text, like the ruled line under a notebook heading; 2px on small plates.
- **Paper grain** (`::before`, `feTurbulence` noise at 40% opacity, `mix-blend-mode: multiply`): the texture that keeps a plate from reading as a flat swatch.

### Named Rules
**The Flat Ground Rule.** Nothing floats. Cards, the header, the tab bar and the fixed action strip are separated by 1px hairlines, never by shadow.

## Shapes

Small, stamped corners: 3px on plaques, 2px on small plates and status tags; cards, buttons, inputs, choice rows and initials tiles keep the 6px corners of the system before this one, since a pressed-paper corner and a sign's corner are close enough that changing them bought nothing. Icons are the same single in-house SVG set on a 24px grid with a 1.75 stroke and round joins; the icon system itself is product truth (legibility, consistency), not part of the discarded visual world.

The one exception: a toggle switch's track is a full pill, because a slider needs a track to slide along. Nothing else — no card, button, tag or input — takes a radius past 6px, and no plate or stamp takes one past 3px.

## Components

### Plaque (signature)
The page's name on a paper plate: cream field, ink lettering, a single ink-blue rule along the plate's bottom inner edge, a faint grain across the whole field, centred text. Large (20px sides, 20px top, 16px bottom) for primary pages; medium (16px, 16px, 14px) for auth and utility pages. Carries a page title, a city (both names when the city is known) or a person's name as written. An optional sub-line in soft ink at 0.875rem gives a few words of context (sort order, date, plan). Instructions and explanations go in a soft line or a note below the plaque, never on it.

### Score Plate
The 0 to 100 score on a small plate with tabular figures in Courier Prime: 32px tall and at least 44px wide in lists, 48px tall at 1.25rem on user cards with a soft "score" caption below. Scores of 70 and above are ruled in ink blue; below 70 the rule is edge grey.

### Volunteer Plate
In place of an amount, volunteer jobs show a small paper plate ruled in oxblood with the word in tracked capitals at 0.75rem. Paid jobs show the amount in bold tabular Courier Prime with a soft currency suffix; jobs without a budget show a soft "to agree" line.

### Buttons
- **Shape:** gently squared (6px, unchanged), at least 44px tall, 8px by 16px padding, 0.9375rem semibold, icon gap 8px.
- **Primary:** ink-blue field, paper-coloured text; hover deep ink.
- **Ghost:** paper field, edge-grey 1px stroke, ink text; hover turns the stroke ink blue and the text deep ink.
- **Danger:** paper field, deep oxblood stroke and text; hover oxblood wash.
- **States:** 150ms colour transitions; pressed nudges down 1px; disabled at 50% opacity with a not-allowed cursor; focus is a 2px ink-blue outline offset 2px.
- **Tint:** a fourth, quiet option for a coloured action that still isn't the primary one — ink wash field, deep-ink text, same shape and sizing as the others; hover adds an ink-blue stroke.

### Toggle Switch
A plain on/off choice shown as a sliding pill: edge-grey track and thumb when off, ink-blue track and a paper-coloured thumb when on. 44px by 24px, flat, 150ms colour and slide transitions, a 2px ink-blue focus outline on the track. The one pill shape in the system (see Shapes).

### Segmented Control
A row of mutually exclusive text options on a desk-coloured track with 6px corners: the active segment sits on ink wash with deep-ink text, flat, never a floating white pill with a shadow.

### Grouped List
A hairline-divided row pattern: a paper 6px-corner card holding rows divided by hairlines, each row at least 44px tall. A soft semibold caption above the card can introduce the group. This is, structurally, already a ledger's own page: rows ruled apart, read top to bottom.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** paper on the desk-coloured ground.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline; job cards turn ink blue on hover, and the whole row is one link.
- **Internal Padding:** 16px; job cards 12px on phones, 16px from sm up. Secondary content inside a card sits below a hairline divider with 12 to 16px above and below.

### Job Card
Title (title style) and a meta line (category, underlined city link, date) on the left; the amount or volunteer plate right-aligned at the top. A second row carries the poster's name in ink, a soft "jobs done" count, and a small score plate at the end. Non-open jobs add a status tag.

### User Card
A 48px initials tile (ink wash, deep-ink bold initials, 6px corners) beside the name, a soft role, city and joined line, then stars, rating, jobs done and a tier tag; the large score plate sits at the end. Initials tiles are the sanctioned stand-in until avatars exist.

### Status Tags (stamps)
- **Open / accepted:** outlined in ink blue, transparent field, ink-blue text, tracked capitals in Courier Prime/Amiri — a stamp not yet sealed.
- **Done:** solid ink fill, paper-coloured text — a sealed stamp.
- **Cancelled:** soft, struck through — a corrected line in the book.
- **Shape:** 2px corners, 2px by 8px, 0.8125rem semibold.

### Chips (tags, general)
- **Style:** 4px corners, 2px by 8px, 0.8125rem semibold. Default: desk-ground fill, hairline stroke, ink text.
- **Variants:** blue (see Status Tags) for open and accepted; ink (see Status Tags) for done; quiet (paper, soft medium text) for cancelled and for plain, non-status chips such as a skill list.

### Inputs / Fields
- **Style:** paper field, 1px edge-grey stroke, 6px corners, 44px minimum height, 12px horizontal padding, 1rem text; placeholders in soft ink. Selects carry an inline chevron at the end (mirrored side in RTL).
- **Hover / Focus:** hover darkens the stroke to soft ink; focus turns the stroke ink blue and adds a 2px ink-blue outline.
- **Labels and hints:** labels 0.875rem semibold ink 6px above; hints 0.875rem soft ink 6px below.
- **Choice rows:** a radio or checkbox and its label as one 44px target with 6px corners and an edge stroke; checked rows take an ink-blue stroke on ink wash.

### Notes
A message set apart from the page: 6px corners, 12px by 14px padding, a leading 20px icon, 0.9375rem medium text. Info notes use ink wash with deep-ink text and a 30% ink-blue stroke (for facts such as test-mode payments); error notes use oxblood wash with deep-oxblood text and a 40% deep-oxblood stroke.

### Navigation
- **Header (lg and up):** paper with a hairline bottom rule; FIL HOUMA plate at the start (2px corners, Arabic 0.8125rem over tracked Latin 0.9375rem, washes to ink on hover); links at 0.9375rem, ink medium, active in ink-blue semibold with a 3px ink-blue bar along the header's bottom edge.
- **Language switch:** EN, FR and the Arabic letter as unmarked text buttons (44px square, 0.875rem semibold); inactive in soft ink with an ink-wash hover; active in ink blue with the 3px bar beneath. Never a filled block.
- **Tab bar (below lg):** fixed paper bar, hairline top rule, 64px tall, 22px icon over a 0.75rem label; active tab in ink blue semibold with a 40px-wide 3px bar on its top edge; inactive in soft ink.
- **Filter tabs:** All / Paid / Volunteer as text tabs 24px apart on a hairline baseline; active in ink blue semibold with a 3px ink-blue underline.
- **Motion:** active bars grow from their centre (from 20% width) over 280ms on `cubic-bezier(0.16, 1, 0.3, 1)`; all motion collapses under reduced-motion.

## Do's and Don'ts

### Do:
- **Do** open every page with a plate that names it, Arabic above Latin, and keep any sub-line to a few words.
- **Do** put instructions and explanations in a soft line or a note below the plate.
- **Do** show money, scores and counts in tabular Courier Prime figures, amounts right-aligned on job rows.
- **Do** rule the score plate in ink blue at 70 and above, edge grey below.
- **Do** mark active navigation with the 3px ink-blue bar, in the header, the language switch, the tab bar and filter tabs alike.
- **Do** keep every target at least 44px and the main action in thumb reach on phones.
- **Do** set section headings in bold ink (1.125rem, 700, Archivo).
- **Do** use initials tiles in ink wash until real avatars exist.
- **Do** keep Arabic and Latin in their own hands (Amiri/Noto Sans Arabic for Arabic, Courier Prime/Archivo for Latin) rather than forcing one shared face.

### Don't:
- **Don't** add a second accent colour, or use oxblood for anything but volunteer work and danger.
- **Don't** add drop shadows or floating cards; separate surfaces with 1px hairlines.
- **Don't** fill a plate with a solid colour again; the plate is paper with a ruled baseline, not an enamel block.
- **Don't** round a plate or stamp past 3px, or any other card/button/tag/input past 6px.
- **Don't** fill the language switch or nav links with ink; the FIL HOUMA plate is the header's only ruled block.
- **Don't** put grey uppercase eyebrow labels above headings.
- **Don't** track Arabic letters apart, or put Latin above Arabic on a plate.
- **Don't** write instructions or pitches onto a plate.
- **Don't** force a synthesised bold onto Courier Prime's Latin display text when a real 700 weight is already loaded; request 700 explicitly where it's wanted and nothing stronger.
