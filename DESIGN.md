---
name: Cristovao Freitas Commute
description: A dusk transit-world portfolio for QA, apps, and games.
colors:
  night: "#1c1631"
  panel: "#251d40"
  wall: "#3b2f5c"
  edge: "#4a3c78"
  cream: "#fbf1dc"
  mute: "#d4cbea"
  lilac: "#c7b5ff"
  mint: "#8ee3c8"
  coral: "#ff9a7a"
  peach: "#ffb38a"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 72px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-.02em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.4vw, 42px)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-.01em"
  game-title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.2vw, 42px)"
    fontWeight: 900
    lineHeight: 1.02
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.3
  role:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.25
  brand:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 900
  stop:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
  body:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  lede:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "18px"
    lineHeight: 1.55
  small:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "14.5px"
    lineHeight: 1.5
  label:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "13px"
rounded:
  chip: "4px"
  control: "6px"
  panel: "8px"
  card: "12px"
  band: "14px"
  stop: "50%"
spacing:
  page-inset: "44px"
  page-inset-medium: "28px"
  page-inset-small: "20px"
  section: "64px"
  section-small: "48px"
  card: "26px"
  grid-gap: "16px"
  row-gap: "32px"
components:
  button-primary:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.night}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.night}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.peach}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.lilac}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    height: "44px"
  filter-active:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.night}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  game-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.cream}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  stop-chip-game:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.night}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  stop-chip-app:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.night}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  contact-band:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.cream}"
    rounded: "{rounded.band}"
    padding: "36px 40px"
---

# Design System: Cristovao Freitas Commute

## Overview

**Creative North Star: "The Commute"**

The portfolio is a small Porto street block at dusk. An office stands for the QA work, an arcade for the games and a phone shop for the apps, and a tram pulls into the platform in front of them. Below the scene, everything on the site is a stop on a line: the hero strip lists the stations, and the project collection is a departures board where each project is a stop.

The world is flat, warm and nocturnal: violet night, lit windows, cream signage and three line colours. Overpass, a typeface drawn from highway signage, carries every heading, sign and stop name; Rubik keeps the reading text friendly. The professional facts sit in the first screen, so a recruiter reads the role, focus and certifications before the scene asks for any play.

This world replaced the mustard Studio design on December 16, 2026. It was chosen by the owner from a mashup of two directions: the transit map (signage type, line strip, departures) and the isometric room (dusk palette, authored isometric scene).

**Key characteristics:**

- Violet night ground with cream text and soft violet panels.
- An authored isometric street scene whose signs are real links.
- Line language everywhere: stops as ringed dots, a line strip, departure rows.
- Coral marks games, mint marks apps and tools, lilac marks navigation and the career.
- Overpass for every display role; Rubik for body text.

## Colors

The palette is one night ground, two violet surfaces and four light accents. Normative values are in the frontmatter.

### Ground and surfaces

- **Night** (`night`): the page ground and the text colour on light buttons and chips.
- **Panel** (`panel`): cards, the "now" block, credentials and skill blocks.
- **Wall** (`wall`): the contact band, and the building walls in the scene.
- **Edge** (`edge`): 1–2px borders, rules between rows, the header rule.

### Text

- **Cream** (`cream`): headings and primary text, and the scene's sign plates.
- **Mute** (`mute`): supporting text, dates, captions and descriptions. It keeps at least 4.5:1 on night and panel.

### Line colours

- **Lilac** (`lilac`): the main line, filters, the brand ring, disclosures and links in prose.
- **Coral** (`coral`): the games line: game stops, game chips, the arcade sign dot.
- **Mint** (`mint`): the apps line, the headline accent word, focus rings and selection.
- **Peach** (`peach`): primary actions (buttons, play buttons) and text links.

**The Line Colour Rule.** A colour that marks a line marks only that line: coral is games, mint is apps and tools. Never swap them for decoration.

## Typography

**Display font:** Overpass (variable 400–900), self-hosted in `assets/fonts/`.
**Body font:** Rubik (variable 400–600), self-hosted in `assets/fonts/`.

Overpass carries the signage voice at heavy weights: the hero at 900, section headings at 900, stop and card titles at 800. Rubik sets every paragraph. Both fall back to the system sans.

### Hierarchy

- **Display:** the hero headline, with the word "worlds." in mint.
- **Headline:** section headings, sentence case, ending with a full stop.
- **Game title:** the two playable game cards.
- **Role:** the current job title in Professional background.
- **Brand:** the name in the header.
- **Title:** project rows, earlier roles, skill and education headings.
- **Stop:** labels on the line strip.
- **Body / lede / small / label:** reading text, the hero lede, descriptions and metadata.

**The Signage Rule.** Overpass is for things you would read on a sign: headings, stops, labels in the scene. Paragraphs stay in Rubik.

## Layout

The page is centred and capped at `1180px`, with 44px insets (28px under 1000px, 20px under 700px). The hero is a `.9fr / 1.1fr` split with the scene on the right; under 860px the scene moves above the text. The line strip spreads five stops across the full width and wraps into two columns on tablets and phones.

The departures board is two columns of stops on desktop and one under 1000px. Skills, credentials and education use two columns and drop to one under 860px. Sections are spaced 64px apart (48px on phones), with headings closer to their content than to the section above.

## Elevation and depth

The surfaces are flat: no box shadows. Depth comes from the isometric scene, from panels one step lighter than the night, and from 2px edge borders. Hover changes border or fill colour; nothing lifts.

**The Flat Night Rule.** Keep depth inside the scene. Page surfaces are flat panels with borders.

## Shapes

Corners are softly rounded: chips 4px, controls 6px, the "now" block 8px, cards 12px, the contact band 14px. Stops are circles with a 5px coloured ring on night. Icons are the open-stroke arrows in `assets/icons.svg`.

## Motion

One authored moment: when the page loads, the tram glides into the platform (3.2s, exponential ease-out) and stays there; as it docks, the Work, Games and Apps signs switch on one after another (a short flicker, 0.2s apart). With `prefers-reduced-motion: reduce` the tram is already parked and the signs are already lit.

Supporting motion is feedback only, all with `cubic-bezier(.16, 1, .3, 1)`:

- **Header:** sticky on desktop; its rule turns lilac once the page scrolls. Nav links draw a lilac line underline on hover, and the section in view is marked as the current stop (mint line, `aria-current`).
- **Buttons and chips:** colour change (0.2s), a 1px press on click (0.12s), and the ↗ arrow nudges outward on hover (a ↓ arrow nudges down for in-page links).
- **Stops:** hovering a departure row fills its stop dot and lights its line segment; line-strip dots and the brand ring fill and grow slightly.
- **Filters:** changing filter brings the rows in with a short stagger (25ms apart, capped at 0.3s).
- **Disclosures:** credentials and earlier roles unfold in 0.3s.

Reduced motion keeps every colour change and drops the movement (press, nudge, growth, stagger, unfold).

## Components

### Street scene

An authored SVG in consistent 2:1 isometric. The three sign plates (Work, Games, Apps) are real links with accessible names; hover and focus turn the plate mint, and focus shows a mint ring. Game and app counts on the plates come from the project data in `script.js`. The scene is a `group` with a description, and the line strip below repeats every destination as plain text links, so nobody depends on the scene.

### Line strip

Five stops (Work, Games, Apps & tools, Qualifications, Contact) on a lilac line, each a link with a ringed dot in its line colour; hovering fills the dot. Counts come from the data.

### Buttons and filters

Primary buttons are peach with night text and turn cream on hover; ghost buttons are peach-outlined. Filters are lilac-outlined buttons with `aria-pressed`; the active filter fills lilac. All controls are at least 44px tall.

### Game cards

Two panel cards for the playable games, with an Overpass title, description, "Browser game · Early build" status and a peach Play button. The border turns peach on hover.

### Departure rows

Every project is a row with a ringed stop dot and a faint line segment in its line colour (coral for games, mint for apps). The row shows name, description, and language · platform; playable games add "Early build" and a coral Play chip, and the public portfolio a mint Source chip. Private projects never link to source.

### Disclosures

Earlier roles and each credential use native `details`/`summary` with peach markers. Open credentials gain a lilac border.

## Do's and Don'ts

### Do:

- **Do** keep the role, focus and the two key certifications in the first screen.
- **Do** keep every scene destination repeated as a text link in the line strip.
- **Do** keep coral for games and mint for apps and tools.
- **Do** derive counts from `script.js` instead of writing numbers into markup.
- **Do** keep the "Early build" status on both playable games.

### Don't:

- **Don't** use Metro do Porto's logo, official line letters or official names; this is a generic transit style.
- **Don't** add shadows, glass or gradient text to page surfaces.
- **Don't** loop the tram or add ambient animation; the arrival and the signs switching on are the one moment.
- **Don't** set paragraphs in Overpass or headings in Rubik.
- **Don't** turn private previews into source links.
