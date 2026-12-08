---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather launch windows for people who fish from small open boats on rocky coasts, built by two retired fishers.
  audience: ["Small-boat fishers checking on a phone before dawn with cold or wet hands", "Anyone deciding whether to launch today"]
  personality: ["unhurried", "weathered", "plain-spoken", "trustworthy"]
direction:
  name: The Harbour Slip
  concept: The page is a printed tide table of the kind pinned in a harbour office, set as one narrow column of ruled almanac rows with a wide margin of hand-noted figures (high water, low water, wind). Verdicts are stamped like a harbourmaster's chalk board, not animated gauges.
  references: ["Admiralty tide tables", "Harbour office chalkboards", "Almanac margins"]
  seed: { total: 90, source: "Printed artifacts of the domain", ground: "Light", hue: 90, type: "Serif", font: "Libre Caslon Text", composition: "Long column" }
  explored:
    - { name: "Pre-dawn Gauge", reason: "Dark instrument-panel look; dark ground is harder to read in glare and is the usual weather-app default." }
    - { name: "Chalkboard Poster", reason: "Huge GO / NO GO statement as poster; loses the 7-day and harbour tools below and shouts where the product is calm." }
typography:
  display: { family: "Libre Caslon Text", fallback: "Georgia, serif", weights: [400, 700], usage: "Headlines, verdict words, day names" }
  body: { family: "Source Sans 3", fallback: "system-ui, sans-serif", weights: [400, 600], usage: "Reading text and controls" }
  mono: { family: "IBM Plex Mono", fallback: "monospace", weights: [400, 500], usage: "Times, heights, knots in the table and margin" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#f0efd9", role: "page ground, tinted hue 90" }
    paper-deep: { value: "#e3e2c2", role: "ruled bands and inputs" }
    ink: { value: "#1c2214", role: "text" }
    pencil: { value: "#555b3b", role: "margin notes" }
    tide: { value: "#1b5163", role: "water, links, buttons" }
    flag: { value: "#a2351c", role: "no-go stamp" }
  roles: { background: paper, surface: paper-deep, text: ink, muted: pencil, accent: tide, danger: flag }
layout:
  composition: "Long column"
  grid: "One 34rem reading column pushed off-center; a 14rem right-hand margin holds times and figures, collapsing inline on phones."
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Still; the tide curve draws once on load, none under reduced motion", durationMs: 600 }
components:
  launch-window-row:
    kind: table
    purpose: One ruled hour or window of today with tide height, wind, swell and a verdict
    look: Ruled almanac row, mono figures, a left verdict stamp (GO, TAKE CARE, STAY IN) in Caslon small caps
    fill: paper
    text: ink
    border: ink
    states: { focus: "3px tide outline offset 2px", hover: "paper-deep fill" }
  verdict-stamp:
    kind: badge
    purpose: Today's answer
    look: Square-cornered double-ruled stamp in Caslon bold, slightly rotated -2deg
    fill: paper
    text: tide
    border: tide
  harbour-saver:
    kind: input
    purpose: Save a home harbour locally
    look: Large 56px field with ruled underline and a solid tide button; 48px minimum touch targets for wet hands
    fill: paper-deep
    text: ink
    border: ink
    states: { focus: "3px tide outline offset 2px", error: "flag text under field" }
  outlook-line:
    kind: list
    purpose: One day of the 7-day outlook
    look: Ruled line with day name in Caslon, verdict word, and a tide-range bar whose length is the range
    text: ink
    border: ink
    states: { focus: "3px tide outline" }
signatures:
  - "The page is one printed tide table: a single off-center column with a margin of mono figures (HW, LW, wind) set beside the row they belong to"
  - "Verdict as a rotated double-ruled stamp rather than a coloured gauge"
  - "Tide curve drawn as a single ink line with the safe launch window shaded as a hatched band"
  - "Seven-day outlook as ruled almanac lines with bar lengths for tide range"
avoid:
  - "Dark weather-app dashboard with glass cards"
  - "Row of equal feature cards with icons"
  - "Blue gradients and wave decorations"
  - "Tiny touch targets and low-contrast grey text"
---

## Rationale

Users read this before dawn, in glare or lamplight, with wet gloves: high contrast ink on paper, big targets, no motion that competes. The seeded concept is the printed tide table, which is already how this community reads water. The primary object, today's launch windows, is a sequence: it runs down the single column as hours, with the figures that matter (HW/LW times, wind) in the margin like almanac notes. On phones the margin folds into small captions above each block so the idea survives. The page ends with plain words about who built it and donations, no ads.
