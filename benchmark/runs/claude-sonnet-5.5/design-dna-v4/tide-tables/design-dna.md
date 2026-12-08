---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather windows that tell small-boat fishers on rocky coasts whether to launch today.
  audience:
    - Open-boat fishers checking a phone before dawn, with cold or wet hands
    - Retired and part-time fishers who trust paper tide tables and word of mouth
  personality:
    - Unhurried
    - Plainspoken
    - Weathered
    - Trustworthy
direction:
  name: Pencilled Almanac
  concept: Tidewell looks like the printed tide table pinned inside a boat shed. Two-ink printing (black and one signal red) on pale green-grey almanac stock, ruled columns, a tide curve drawn like a chart plate, and the safe hours marked as a pencilled bracket. Made by two fishers, so it reads like a thing they would print and hand over, not an app.
  references:
    - Printed almanac tide tables with ruled columns and tabular figures
    - Admiralty chart plates and their hatched shoal marks
    - Harbour-office notice boards
  seed: { total: 90, source: "Printed artifacts of the domain", ground: "Light, pale tint of hue 90", hue: 90, type: "Serif", font: "Libre Caslon Text" }
  explored:
    - { name: Slack Water Before Dawn, reason: "Dark navy ground with a glowing dial; a dark-first screen fights the glare of a bright phone on a cold quay and ignores the seed's printed-artifact source." }
    - { name: Hi-Vis Wheelhouse, reason: "Saturated safety-orange color field with condensed signage type; loud and legible, but it reads as an industrial brand and hides the calm, trustworthy voice of two retired fishers." }
typography:
  display: { family: "Libre Caslon Text", fallback: "Georgia, serif", weights: [400, 700], usage: "Headlines, the verdict line, section titles" }
  body: { family: "Public Sans", fallback: "system-ui, sans-serif", weights: [400, 600, 700], usage: "Body, buttons, labels at 17px and up" }
  mono: { family: "IBM Plex Mono", fallback: "ui-monospace, monospace", weights: [500, 600], usage: "Times, heights, wind and swell figures in columns" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    almanac-paper: { value: "#eaeed2", role: "Page ground, pale tint of hue 90" }
    plate-paper: { value: "#f6f8e6", role: "Lifted slips and table plates" }
    ink: { value: "#17211a", role: "Body text and rules" }
    graphite: { value: "#4a5547", role: "Secondary text, labels" }
    signal-red: { value: "#a52a14", role: "Primary action, no-go marks" }
    safe-green: { value: "#1d5e3a", role: "Launch windows" }
    pencil-amber: { value: "#8a5200", role: "Marginal windows" }
    rule-grey: { value: "#aeb59a", role: "Hairlines and hatching" }
  roles:
    background: almanac-paper
    surface: plate-paper
    text: ink
    muted: graphite
    accent: signal-red
    safe: safe-green
    caution: pencil-amber
    rule: rule-grey
layout:
  grid: "Single column on phone; on desktop a 12-column ruled grid where the verdict slip sits left and the tide plate right. Sections separated by double rules, not cards."
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Nearly still. The tide curve draws once, the now-marker eases along it. Everything off under reduced motion.", durationMs: 400 }
components:
  launch-slip:
    kind: card
    purpose: Today's verdict and safe launch windows, first thing on the page
    look: A plate-paper slip with a heavy top rule and a perforated bottom edge. A serif verdict line ("Launch between 09:10 and 12:40"), then one row per window with mono times, wind and swell.
    fill: plate-paper
    text: ink
    border: ink
    states: { empty: "Verdict reads 'Stay ashore today' in signal-red with the reason underneath.", focus: "3px ink outline offset 3px" }
  tide-plate:
    kind: chart
    purpose: Tide height curve for today with safe windows bracketed
    look: SVG curve in ink on ruled paper, hour ticks along the base, safe windows as a green bracket with diagonal hatch beneath, a red now-marker.
    fill: plate-paper
    text: ink
    border: ink
  week-ledger:
    kind: table
    purpose: Seven-day outlook as ruled rows
    look: One ruled row per day with mono high and low water, a wind and swell figure, and a go / marginal / no-go stamp. Rows are 64px minimum and tappable.
    fill: almanac-paper
    text: ink
    border: rule-grey
    states: { focus: "3px ink outline", hover: "Row tint plate-paper" }
  harbour-stub:
    kind: input
    purpose: Choosing and saving a home harbour
    look: A tear-off stub at the foot of the slip with a large select and a signal-red "Save as my harbour" button, 56px tall.
    fill: plate-paper
    text: ink
    border: ink
    states: { focus: "3px signal-red outline offset 2px", saved: "Stub stamped 'Home harbour' in safe-green", disabled: "Graphite text, rule-grey border" }
  launch-button:
    kind: button
    purpose: Primary action, save harbour and donate
    look: Solid signal-red block, paper-coloured bold Public Sans, minimum 56px tall and full width on phone so a gloved thumb can hit it.
    fill: signal-red
    text: plate-paper
    border: signal-red
    states: { hover: "Darken to ink", focus: "3px ink outline offset 3px", active: "Press down 2px" }
signatures:
  - Tide curve drawn as a printed chart plate with the safe launch hours pencilled in as a hatched green bracket.
  - The day's verdict is a tear-off slip with a perforated edge, and the harbour is saved on a stub at its foot.
  - Double-ruled almanac columns with mono tabular figures instead of cards for the 7-day ledger.
  - "Two-ink printing discipline, black plus one signal red with green and amber used only for window status."
avoid:
  - Dark navy ocean gradients, wave illustrations and stock boat photos
  - Centered hero with two buttons and a phone mockup
  - Rows of three icon feature cards
  - Glassmorphism, glow, purple or blue gradients
  - Colour as the only way to show go or no-go
  - Tap targets under 48px and body text under 17px
---

## Rationale

Tidewell's users decide whether to put a small boat in cold water, usually before dawn, on a phone, with wet hands. The direction comes from the seeded concept, printed artifacts of the domain, and the tide table is exactly that artifact: the thing these fishers already trust. It is light, high contrast (ink on pale paper is about 14:1) and uses large type and 56px targets so it works with gloves. The serif display face (Libre Caslon Text, from the seeded set) gives the plainspoken, printed voice, while mono figures keep times scannable in columns. Status is never colour alone: each window carries a word and a shape. No ads and donation funding allow a quiet page with one red action.
