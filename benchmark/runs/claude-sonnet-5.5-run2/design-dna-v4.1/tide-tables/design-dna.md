---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather windows that tell small-boat fishers whether to launch today.
  audience:
    - Fishers in small open boats along rocky coasts, checking on a phone before dawn with cold or wet hands
  personality: [plainspoken, weathered, dependable, unhurried]
direction:
  name: The Harbour Almanac
  concept: >
    Tide tables were printed long before they were apps: ruled columns of times and heights
    pinned in a bait shed or tucked in a boat's chart box. Tidewell is that printed table, made
    live. A pale, slightly green newsprint ground, dark ink, hairline rules, and one tide curve
    drawn like an engraved plate, with the safe launch windows inked in as bands on it.
  references: [Admiralty tide tables, bait-shed laminated tide cards, almanac column rules]
  seed: { total: 90, source: Printed artifacts of the domain, ground: Light, hue: 90, type: Serif, font: Libre Caslon Text }
  explored:
    - { name: Dashboard Lamp, reason: "Dark instrument-panel night mode; glare and low contrast outdoors at dawn, and it is the default weather-app look." }
    - { name: Buoy Orange, reason: "Saturated signal-colour field with condensed type; loud, and large colour fields reduce text contrast for a safety decision." }
typography:
  display: { family: Libre Caslon Text, fallback: "Georgia, serif", weights: [400, 700], usage: "Headings, the verdict, big times" }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 600, 700], usage: "Body, buttons, labels" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 600], usage: "Table figures, heights, times" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    newsprint: { value: "#eceedb", role: "page ground, pale tint of hue 90" }
    paper: { value: "#f7f8ea", role: "table and card surface" }
    ink: { value: "#1b2416", role: "text, rules" }
    pencil: { value: "#555d45", role: "secondary text" }
    go-green: { value: "#2e5a28", role: "safe window, primary action" }
    no-go-red: { value: "#a22d16", role: "unsafe, warnings" }
    tide-wash: { value: "#cfe0cf", role: "safe window band tint" }
  roles:
    background: newsprint
    surface: paper
    text: ink
    muted: pencil
    accent: go-green
    danger: no-go-red
    band: tide-wash
layout:
  grid: "Single ruled column on phone; on desktop a 12-col grid with a left-hung margin of small-caps labels like an almanac, tables spanning the rest."
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Nearly still; the tide curve draws once and the now-marker ticks. Reduced-motion disables it.", durationMs: 600 }
components:
  launch-window-strip:
    kind: card
    purpose: Today's safe launch windows, the first thing on the page
    look: "Ruled paper panel with a 24-hour tide curve in ink; safe windows as green-tinted vertical bands labelled with start-end times in Libre Caslon at 40px; unsafe hours hatched in red."
    fill: paper
    text: ink
    border: ink
    states: { empty: "No safe window today: states it in red with the next safe window named", focus: "3px ink outline offset 3px" }
  outlook-table:
    kind: table
    purpose: 7-day outlook as a printed table
    look: "Rows are days, columns high/low tide, wind, swell, verdict; mono figures, hairline rules, verdict cell stamped GO, MARGINAL or STAY IN with text plus symbol, never colour alone."
    fill: paper
    text: ink
    border: ink
    states: { hover: "Row ground shifts to tide-wash", focus: "3px ink outline on the row button" }
  harbour-save-form:
    kind: input
    purpose: Save a home harbour
    look: "Single large search field, 56px tall, ink 2px border, label above in small caps, with a full-width green Save button beneath it."
    fill: paper
    text: ink
    border: ink
    states: { focus: "3px green outline offset 2px", error: "Red text message under field with symbol", disabled: "Pencil text, dashed border" }
  save-button:
    kind: button
    purpose: Main action
    look: "Min 56px tall, full width on phone, green fill with paper text, square 2px corners, bold sans."
    fill: go-green
    text: paper
    border: ink
    states: { hover: "Ink fill", focus: "3px ink outline offset 3px", active: "Translate 1px" }
signatures:
  - "A hand-engraved style tide curve over 24 hours with safe windows inked as bands and a 'now' tick, as the hero object."
  - "A left-hung almanac margin of small-caps labels with ruled columns, tables set with mono figures and hairline rules."
  - "Verdicts as stamped words (GO / MARGINAL / STAY IN) with a symbol, never colour alone."
avoid:
  - "Dark-mode weather dashboard with glowing gradients"
  - "Centered hero with two buttons and a phone mockup"
  - "Row of three equal icon feature cards"
  - "Stock photos of boats, wave emoji, nautical rope clip-art"
  - "Tiny tap targets and light grey text"
---

## Rationale

Users read this in the dark before dawn, outdoors, often with wet gloves. That calls for big
type, 56px targets, high contrast ink on a pale ground (dark UIs glare and wash out in
daylight), and verdicts that survive without colour. The tide table is the domain's own printed
artifact and fits two retired fishers who trust paper: the page looks like a table they would
pin up, made live. Libre Caslon gives the weathered authority of an almanac, Public Sans keeps
small text legible, and Plex Mono keeps figures aligned. No ads, so the page can be quiet.
