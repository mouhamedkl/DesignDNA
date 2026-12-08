---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather windows that tell small-boat fishers on rocky coasts whether to launch today.
  audience:
    - Open-boat fishers checking a phone before dawn with cold or wet hands
    - Harbour regulars who want one saved home harbour and a 7-day look ahead
  personality: [unhurried, weathered, exact, plain-spoken, trustworthy]
direction:
  name: Almanac Margin
  concept: The page is a printed tide table pinned in a harbour shed, the kind sold for a few coins at the chandlery. Pale green-yellow newsprint, ruled columns, times set in tabular figures, and the day's launch windows inked as bands over a hand-plotted tide curve. A verdict is stamped in the margin like a harbourmaster's chop. It was made by two retired fishers, so it reads like a notice from people who have stood on that slip.
  references:
    - Printed harbour tide tables sold at chandleries
    - Admiralty chart margins and almanac column rules
    - Harbourmaster rubber stamps
  seed: { total: 90, source: Printed artifacts of the domain, ground: Light, hue: 90, type: Serif, font: Libre Caslon Text }
  explored:
    - { name: Slack Water Dark, reason: A deep sea-blue night mode with glowing numerals suits pre-dawn, but it is the default look of every weather app and loses the printed, trustworthy character; glare at dawn is handled by a pale low-contrast-glare paper instead. }
    - { name: Buoy Signal, reason: A saturated orange colour field with giant condensed numerals is loud and visible, but large orange fields reduce contrast for small text and read as alarm rather than calm judgement. }
typography:
  display: { family: Libre Caslon Text, fallback: "Georgia, serif", weights: [400, 700], usage: Headlines, verdict word, harbour name }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 600, 700], usage: Body, labels, buttons }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [500, 600], usage: Times, heights, wind and swell figures in tabular columns }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#e7edd6", role: Page ground, pale tint of hue 90 }
    sheet: { value: "#f4f7e9", role: Raised table sheets and inputs }
    ink: { value: "#1b2514", role: Body text and rules }
    pencil: { value: "#4a5840", role: Secondary text }
    chop: { value: "#a42d12", role: Stamp, primary action, stay-ashore }
    brine: { value: "#1d5461", role: Tide curve and water }
    window: { value: "#c9dc8a", role: Launch window band }
  roles:
    background: paper
    surface: sheet
    text: ink
    muted: pencil
    accent: chop
    water: brine
    go: window
layout:
  grid: Single narrow column on phones; on desktop a 12-column ruled table with a wide left column of figures and a margin column for stamps and notes. Sections separated by double printed rules, not cards.
  density: balanced
  radius: 2px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 72] }
motion: { style: Nearly still; the tide curve draws once and the stamp thumps down once. Both off under reduced motion., durationMs: 400 }
components:
  verdict-stamp:
    kind: badge
    purpose: Says GO, MARGINAL or STAY ASHORE for today in the hero margin
    look: Double-ruled rectangle, slightly rotated -3deg, Libre Caslon bold uppercase 2rem, chop-coloured ink on paper, with a one-line reason beneath in body text. Verdict is always a word, never colour alone.
    fill: sheet
    text: chop
    border: chop
    states: { focus: not interactive, empty: Reads CHOOSE A HARBOUR until one is saved }
  tide-strip:
    kind: chart
    purpose: Today's tide curve over a 24-hour ruled axis with launch windows as shaded bands
    look: SVG, brine line 3px, hour ticks every 3 hours in mono, high and low labelled with time and height, launch windows as window-coloured bands with ink bracket ends and the label "Launch 06:30 to 09:45" in text above each band.
    fill: sheet
    text: ink
    border: ink
    states: { empty: Text fallback list of windows }
  window-row:
    kind: table-row
    purpose: One launch window with start, end, wind, swell and a plain reason
    look: Full-width row on sheet with ruled top border, mono times at 1.5rem, a window-coloured left tab, wind and swell as figures with units. Whole row is at least 56px tall.
    fill: sheet
    text: ink
    border: ink
    states: { hover: paper-tinted background, focus: 3px ink outline with 2px offset }
  outlook-row:
    kind: table-row
    purpose: One of seven days with a 24-hour track showing its best window
    look: Day name in serif, a thin ruled 24h track with the window as a filled bar, mono wind and swell, and a verdict word at right. Row heights and bar lengths vary with the data; today's row is taller and bordered by a thick rule.
    fill: sheet
    text: ink
    border: ink
    states: { focus: 3px ink outline, hover: paper background }
  harbour-saver:
    kind: input
    purpose: Choose and save a home harbour on this phone
    look: Labelled select and a big button stacked, 56px tall controls, 2px ink border, sheet fill, label above in semibold. Saved harbour appears as a line "Home harbour - Kelsey Cove" with a Change link.
    fill: sheet
    text: ink
    border: ink
    states: { focus: 3px chop outline with 2px offset, error: chop border with message text below, disabled: pencil text }
  chop-button:
    kind: button
    purpose: Main actions such as Save harbour and Donate
    look: Solid chop block, sheet-coloured text, Public Sans bold 1.1rem, minimum 56px tall and 160px wide, 2px radius, hard 3px ink offset shadow that flattens on press.
    fill: chop
    text: sheet
    border: ink
    states: { hover: shadow grows to 4px, focus: 3px ink outline with 3px offset, active: shadow flattens, disabled: pencil on paper }
signatures:
  - A rubber-stamp style verdict (GO, MARGINAL, STAY ASHORE) in the hero margin, slightly rotated, that thumps in once
  - Today's tide curve plotted on a ruled almanac axis with launch windows inked as labelled bands above it
  - Seven-day outlook as a printed table whose rows each carry a 24-hour track with the best window as a bar
  - Double printed rules and tabular mono times in place of cards and shadows
avoid:
  - Dark glowing weather-app dashboards and blue gradients
  - Rows of equal feature cards with icons
  - Centered hero with two buttons and a phone mockup
  - Colour-only status; every status also has a word
  - Tiny tap targets or hover-only controls
  - Stock sea photography and wave clip art
---

## Rationale

The seed gave printed artifacts of the domain, a light ground at hue 90, and a serif. A tide table is the original artifact of this product, and the two founders are retired fishers who grew up reading them, so the printed table is both honest and specific. Libre Caslon Text is sturdy and legible at small sizes; its low-contrast slab-like serifs hold up in a cold phone glance. Times sit in IBM Plex Mono with tabular figures so columns line up like a real table.

Users are outdoors before dawn with wet or cold hands. That drives 56px minimum controls, large times, one stated verdict with its reason before anything else, high contrast ink on a matte pale-green paper (less glare than white), and no hover-only interaction. The one accent, a chop red, is reserved for the verdict and the main buttons, so it means "decide here". The tide curve is brine blue and launch windows are a pale green band with a labelled bracket, so nothing depends on colour alone.

The page has no ads, no sign-up and no cards in a row: sections are ruled table sections of different widths and densities, ending with a plain note from the founders and a donation ask.
