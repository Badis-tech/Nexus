---
name: FIL HOUMA
description: A local services marketplace for Tunisia, signed like a Tunisian street on enamel plates.
colors:
  enamel: "#0b4ea2"
  enamel-deep: "#083b7c"
  enamel-tint: "#e2ebf6"
  on-enamel: "#d6e3f5"
  signal: "#d8322a"
  signal-deep: "#b3241d"
  signal-tint: "#fbe9e7"
  ground: "#eef1f4"
  surface: "#ffffff"
  line: "#d3d9df"
  edge: "#8894a0"
  ink: "#101820"
  soft: "#56626e"
typography:
  plate-arabic:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.375
  plate-latin:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.1em"
  headline:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  section:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  amount:
    fontFamily: "Alexandria, Segoe UI, Tahoma, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  touch: "44px"
  bar: "64px"
components:
  plaque:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.surface}"
    typography: "{typography.plate-latin}"
    rounded: "{rounded.md}"
    padding: "20px 20px 16px"
  score-plate:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 8px"
  score-plate-hollow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.enamel-deep}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 8px"
  volunteer-plate:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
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
    backgroundColor: "{colors.enamel-tint}"
    textColor: "{colors.enamel-deep}"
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

**Creative North Star: "The Street Plate"**

FIL HOUMA names places and people the way a Tunisian street does: on enamel plates, blue field, white keyline set in from the edge, Arabic above Latin. Every page opens on one of these plates carrying its name (a page title, a city, a person), and the rest of the screen is quiet working material: a pale blue-grey ground, white row cards with small 6px corners and hairline borders, ink text. The plate is the only loud object; everything below it is a list to scan or a form to fill.

The density is that of a utility on a phone held in one hand. Rows are compact, figures are tabular, meta lines are short and soft, and the primary action sits within thumb reach (a fixed tab bar on phones, a fixed action strip above it on a job a reader can take). The system refuses the green-accent, rounded-card marketplace: corners stay small, there are no elevation shadows, and colour is spent on meaning (blue for the place and the action, red for volunteer work and danger).

**Key Characteristics:**
- One enamel blue, used for plates, primary buttons, active marks and focus.
- Bilingual plates: Arabic line above, Latin line below in tracked bold capitals.
- Flat white row cards on a pale ground; depth comes from borders, not shadows.
- Scores are plates too: filled at 70 and above, hollow below.
- Signal red is reserved for volunteer work and danger.
- Phone first: 44px targets, a 64px bottom tab bar, actions in thumb reach.

## Colors

One saturated blue on a cool neutral ground, with one red held back for two meanings.

### Primary
- **Enamel Blue** (enamel): the plate field, primary buttons, active tab marks, links, focus outlines, caret, selection. The colour of the street sign.
- **Deep Enamel** (enamel-deep): hover for the primary button and the header plate; text on enamel-tint surfaces (tags, info notes, initials tiles, hollow score plates).
- **Enamel Wash** (enamel-tint): selected choice rows, open-status tags, info notes, initials tiles, hover wash on quiet controls.
- **Plate Sub-line Blue** (on-enamel): the soft second line under a plaque's name; never used off a plate.

### Secondary
- **Signal Red** (signal): the volunteer plate only.
- **Deep Signal** (signal-deep): danger buttons, error notes, the danger-zone card border (at 40% opacity).
- **Signal Wash** (signal-tint): error note background and danger-button hover.

### Neutral
- **Street Ground** (ground): page background, scrollbar track, default tag fill.
- **White** (surface): header, cards, inputs, ghost buttons, tab bar, plate lettering and keyline.
- **Hairline** (line): card borders, header and tab-bar rules, dividers inside cards, tab-row baseline.
- **Edge Grey** (edge): input and ghost-button strokes, choice-row strokes, scrollbar thumb, underline on quiet links.
- **Ink** (ink): all primary text, section headings, the done-status tag fill.
- **Soft Slate** (soft): meta lines, hints, placeholders, inactive tabs, currency suffixes.

### Named Rules
**The One Blue Rule.** Enamel is the only accent. There is no secondary brand hue; tints and the deep shade are the same blue.

**The Red Means Two Things Rule.** Signal red marks volunteer work (as a red plate) and danger (destructive actions, errors). It is never decoration, never a highlight, never a sale colour.

**The Header Has One Plate Rule.** In the white header the FIL HOUMA plate is the only filled blue block. The language switch and nav links are unfilled text marked by a 3px enamel underline when active.

## Typography

**Display Font:** Alexandria (with Segoe UI, Tahoma, system-ui)
**Body Font:** Alexandria
**Label/Mono Font:** none; figures use Alexandria with tabular numerals

**Character:** One family for Latin and Arabic, so both lines of a plate share a voice. Geometric and sturdy; set bold and tracked in capitals it reads as sign lettering, set regular it is a plain working text face.

### Hierarchy
- **Plate Arabic** (700, 1.625rem on large plaques, 1.375rem on medium, line-height 1.375): the Arabic line of a plaque, always above the Latin line.
- **Plate Latin** (700, 1.25rem large / 1.125rem medium, uppercase, 0.1em tracking, line-height 1.25): the Latin line of a plaque. Tracking drops to 0 whenever the plate-capitals style is applied to Arabic text, because Arabic letters join.
- **Headline** (700, 1.25rem, 1.375): the title of a single object below its plaque, such as a job's name on its detail card.
- **Section** (700, 1.125rem): section headings in ink ("For employers", "Posted by"). Plain bold ink, no grey small-caps label above them.
- **Title** (600, 1rem, 1.375): job-card titles, names on user cards, card headings.
- **Body** (400, 0.9375rem, 1.5; 1rem for long free text, capped at 65 to 70ch): the default reading size for card content, notes and buttons. Arabic text runs at line-height 1.7.
- **Meta** (400, 0.875rem, soft): category, city and date lines, hints, "jobs done" counts.
- **Label** (600, 0.875rem, ink): form labels; tags use 600 at 0.8125rem.
- **Amount** (700, 1.125rem; 1.5rem on a job's detail card; tabular): money, with the currency set after it at 0.75rem medium soft.

### Named Rules
**The Arabic Above Rule.** On every plate carrying both scripts, Arabic sits on top and Latin below, as on the street. The line in the reader's language is the heading; the other is hidden from screen readers.

**The Tabular Figures Rule.** Money, scores, counts and plan usage use tabular numerals so columns of figures line up.

**The Capitals Live On Plates Rule.** Tracked uppercase belongs to plate lettering (plaques, the FIL HOUMA plate, the volunteer plate). Body text, headings and labels stay in sentence case.

## Layout

A single centred column, max 56rem (max-w-4xl), with 16px side padding; narrower columns (28rem to 42rem) for forms and profiles. The main area starts 16px below the header on phones and 24px from md up, and leaves 112px at the bottom on phones to clear the tab bar (64px from lg up).

The header is 64px tall: FIL HOUMA plate at the start, nav links (lg and up), language switch pushed to the end, and one primary action button (lg and up). Below lg the nav moves to a fixed 64px bottom tab bar with icons over labels, padded for the safe-area inset.

Rhythm is tight: 8px between list rows and related controls, 12px between a plaque and the search or content under it, 16px inside cards, 20 to 24px between sections. Job cards pad 12px on phones and 16px from sm up. Every interactive target is at least 44px tall.

On a job a reader can take, a fixed strip with the amount and the apply button sits directly above the phone tab bar and hides while the apply form itself has focus.

## Elevation & Depth

Flat. Surfaces carry no drop shadows; depth is a white card on the pale ground with a hairline border, and hover is a border colour change to enamel. The only box-shadows in the system are inset keylines that draw the plate's white inner border; they are part of the plate's face, not elevation.

### Shadow Vocabulary
- **Plate keyline** (`box-shadow: inset 0 0 0 3px <fill>, inset 0 0 0 4.5px #fff`): the white rule set in from a plate's edge; 2px gap and 1px rule on small plates.
- **Hollow plate keyline** (`box-shadow: inset 0 0 0 1.5px enamel, inset 0 0 0 3px #fff, inset 0 0 0 4px enamel`): the unfilled score plate's double rule.

### Named Rules
**The Flat Ground Rule.** Nothing floats. Cards, the header, the tab bar and the fixed action strip are separated by 1px hairlines, never by shadow.

## Shapes

Small, sign-like corners: 6px on plaques, cards, buttons, inputs, choice rows and initials tiles; 4px on small plates (FIL HOUMA plate, score plates, volunteer plate) and tags. Active marks are 3px bars with rounded ends against the edge they sit on (under a header link or language code, on top of a phone tab, under a filter tab). Icons are a single in-house SVG set on a 24px grid with a 1.75 stroke and round joins.

The one exception: a toggle switch's track is a full pill, because a slider needs a track to slide along. Nothing else — no card, button, tag or input — takes a radius past 6px.

## Components

### Plaque (signature)
The page's name on a full-width enamel plate: blue field, white lettering, a white keyline inset 3px from the edge, centred text. Large (20px sides, 20px top, 16px bottom) for primary pages; medium (16px, 16px, 14px) for auth and utility pages. Carries a page title, a city (both names when the city is known) or a person's name as written. An optional sub-line in on-enamel at 0.875rem gives a few words of context (sort order, date, plan). Instructions and explanations go in a soft line or a note below the plaque, never on it.

### Score Plate
The 0 to 100 score on a small plate with tabular figures: 32px tall and at least 44px wide in lists, 48px tall at 1.25rem on user cards with a soft "score" caption below. Scores of 70 and above get the filled enamel plate; below 70 the hollow plate (white field, deep enamel figure, double enamel rule).

### Volunteer Plate
In place of an amount, volunteer jobs show a small signal-red plate with the word in tracked capitals at 0.75rem. Paid jobs show the amount in bold tabular figures with a soft currency suffix; jobs without a budget show a soft "to agree" line.

### Buttons
- **Shape:** gently squared (6px), at least 44px tall, 8px by 16px padding, 0.9375rem semibold, icon gap 8px.
- **Primary:** enamel field, white text; hover deep enamel.
- **Ghost:** white field, edge-grey 1px stroke, ink text; hover turns the stroke enamel and the text deep enamel.
- **Danger:** white field, deep signal stroke and text; hover signal wash.
- **States:** 150ms colour transitions; pressed nudges down 1px; disabled at 50% opacity with a not-allowed cursor; focus is a 2px enamel outline offset 2px.
- **Tint:** a fourth, quiet option for a coloured action that still isn't the primary one — enamel-wash field, deep-enamel text, same shape and sizing as the others; hover adds an enamel stroke.

### Toggle Switch
A plain on/off choice shown as a sliding pill: edge-grey track and thumb when off, enamel track and a white thumb when on. 44px by 24px, flat (no shadow on the track or the thumb), 150ms colour and slide transitions, a 2px enamel focus outline on the track. The one pill shape in the system (see Shapes).

### Segmented Control
A row of mutually exclusive text options on a street-ground track with 6px corners: the active segment sits on enamel wash with deep-enamel text, flat, never a floating white pill with a shadow (that would break the Flat Ground Rule).

### Grouped List
The hairline-divided row pattern already used for payment history, formalised: a white 6px-corner card holding rows divided by hairlines, each row at least 44px tall. A soft semibold caption above the card can introduce the group.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** white on the street ground.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline; job cards turn enamel on hover, and the whole row is one link.
- **Internal Padding:** 16px; job cards 12px on phones, 16px from sm up. Secondary content inside a card sits below a hairline divider with 12 to 16px above and below.

### Job Card
Title (title style) and a meta line (category, underlined city link, date) on the left; the amount or volunteer plate right-aligned at the top. A second row carries the poster's name in ink, a soft "jobs done" count, and a small score plate at the end. Non-open jobs add a status tag.

### User Card
A 48px initials tile (enamel wash, deep enamel bold initials, 6px corners) beside the name, a soft role, city and joined line, then stars, rating, jobs done and a tier tag; the large score plate sits at the end. Initials tiles are the sanctioned stand-in until avatars exist.

### Chips (tags)
- **Style:** 4px corners, 2px by 8px, 0.8125rem semibold. Default: street-ground fill, hairline stroke, ink text.
- **Variants:** blue (enamel wash, deep enamel, no stroke) for open and accepted; ink (ink fill, white) for done; quiet (white, soft medium text) for cancelled.

### Inputs / Fields
- **Style:** white field, 1px edge-grey stroke, 6px corners, 44px minimum height, 12px horizontal padding, 1rem text; placeholders in soft. Selects carry an inline chevron at the end (mirrored side in RTL).
- **Hover / Focus:** hover darkens the stroke to soft; focus turns the stroke enamel and adds a 2px enamel outline.
- **Labels and hints:** labels 0.875rem semibold ink 6px above; hints 0.875rem soft 6px below.
- **Choice rows:** a radio or checkbox and its label as one 44px target with 6px corners and an edge stroke; checked rows take an enamel stroke on enamel wash.

### Notes
A message set apart from the page: 6px corners, 12px by 14px padding, a leading 20px icon, 0.9375rem medium text. Info notes use enamel wash with deep enamel text and a 30% enamel stroke (for facts such as test-mode payments); error notes use signal wash with deep signal text and a 40% deep-signal stroke.

### Navigation
- **Header (lg and up):** white with a hairline bottom rule; FIL HOUMA plate at the start (4px corners, Arabic 0.8125rem over tracked Latin 0.9375rem, darkens to deep enamel on hover); links at 0.9375rem, ink medium, active in enamel semibold with a 3px enamel bar along the header's bottom edge.
- **Language switch:** EN, FR and the Arabic letter as unfilled text buttons (44px square, 0.875rem semibold); inactive in soft with an enamel-wash hover; active in enamel with the 3px bar beneath. Never a filled block.
- **Tab bar (below lg):** fixed white bar, hairline top rule, 64px tall, 22px icon over a 0.75rem label; active tab in enamel semibold with a 40px-wide 3px bar on its top edge; inactive in soft.
- **Filter tabs:** All / Paid / Volunteer as text tabs 24px apart on a hairline baseline; active in enamel semibold with a 3px enamel underline.
- **Motion:** active bars grow from their centre (from 20% width) over 280ms on `cubic-bezier(0.16, 1, 0.3, 1)`; all motion collapses under reduced-motion.

## Do's and Don'ts

### Do:
- **Do** open every page with a plaque that names it, Arabic above Latin, and keep any sub-line to a few words.
- **Do** put instructions and explanations in a soft line or a note below the plaque.
- **Do** show money, scores and counts in tabular figures, amounts right-aligned on job rows.
- **Do** use the hollow score plate below 70 and the filled plate at 70 and above.
- **Do** mark active navigation with the 3px enamel bar, in the header, the language switch, the tab bar and filter tabs alike.
- **Do** keep every target at least 44px and the main action in thumb reach on phones.
- **Do** set section headings in bold ink (1.125rem, 700).
- **Do** use initials tiles in enamel wash until real avatars exist.

### Don't:
- **Don't** add a second accent colour, or use signal red for anything but volunteer work and danger.
- **Don't** add drop shadows or floating cards; separate surfaces with 1px hairlines.
- **Don't** round corners beyond 6px or use pill shapes for cards and buttons.
- **Don't** fill the language switch or nav links with blue; the FIL HOUMA plate is the header's only blue block.
- **Don't** put grey uppercase eyebrow labels above headings.
- **Don't** track Arabic letters apart, or put Latin above Arabic on a plate.
- **Don't** write instructions or pitches onto a plaque.
