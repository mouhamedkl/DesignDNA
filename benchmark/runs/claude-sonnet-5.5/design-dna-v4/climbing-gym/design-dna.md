---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live occupancy, lists new problems by grade and announces events.
  audience: ["Climbers aged 16 to 40, first-timers to regulars, mostly on a phone deciding whether to go right now"]
  personality: [punctual, loud-but-friendly, mechanical, communal]
direction:
  name: Departures Board
  concept: The gym was a rail depot, so the site behaves like its timetable. Live crowd level, new problems and events are rows on a split-flap departures board; grades are platform numbers; passes are tickets. Pale violet daylight page, with dark enamel board panels and signal-amber lettering.
  references: ["Split-flap station departure boards", "Railway platform enamel signs", "Punched cardboard rail tickets"]
  seed: { total: 114, source: "Motion and machines", ground: "Light", hue: 258, type: "Rounded, humanist or expressive display face", font: "Righteous" }
  explored:
    - { name: Chalk Ledger, reason: "Printed-artifact route (route-setter's logbook, cream paper); lovely but seeded direction fit the live occupancy data better." }
    - { name: Night Session, reason: "Dark ground with neon holds; the dark-gym-neon look is the category default and weaker on daytime phone legibility." }
typography:
  display: { family: Righteous, fallback: "system-ui, sans-serif", weights: [400], usage: "Headlines, grades, prices, board headings" }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 600, 800], usage: "Body and UI" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [500, 600], usage: "Board rows, times, labels" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    daylight: { value: "#eeebf8", role: "page background, pale violet" }
    paper: { value: "#faf9fe", role: "ticket surface" }
    enamel: { value: "#1c1640", role: "board panels and text" }
    enamel-soft: { value: "#2b2360", role: "board row stripes" }
    muted-ink: { value: "#544d7c", role: "secondary text" }
    signal: { value: "#c2410c", role: "primary action, on light" }
    lilac: { value: "#d3cdf3", role: "secondary text on enamel" }
    amber: { value: "#ffb71b", role: "board lettering on enamel" }
    go-green: { value: "#2fd27a", role: "quiet status on enamel" }
  roles:
    background: daylight
    surface: paper
    text: enamel
    muted: muted-ink
    accent: signal
    board: enamel
    board-text: amber
layout:
  grid: "12-column grid; hero is a left headline beside the live board; sections alternate between full-width enamel boards and tilted paper tickets; broken left edges"
  density: balanced
  radius: "4px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Split-flap digit flips on load and when occupancy updates; static under reduced motion", durationMs: 450 }
components:
  departures-row:
    kind: table
    purpose: Rows for new problems and events
    look: "Mono amber text on enamel stripe rows; columns time/grade/name/wall; each character in its own flap cell with a hairline split."
    fill: enamel
    text: amber
    states: { hover: "row lifts to enamel-soft", focus: "2px amber outline offset 2px", empty: "row reads NO PROBLEMS SET" }
  crowd-gauge:
    kind: card
    purpose: Live occupancy
    look: "Flap-digit count of climbers in the building beside a segmented bar; status word such as QUIET, STEADY, BUSY."
    fill: enamel
    text: amber
    states: { loading: "digits show dashes", focus: "n/a, not interactive" }
  pass-ticket:
    kind: card
    purpose: Day pass and membership options
    look: "Paper ticket with a notched side, perforated dashed divider, big Righteous price, a stub holding the buy button."
    fill: paper
    text: enamel
    border: enamel
    states: { hover: "ticket lifts 4px with hard shadow", focus: "3px signal outline" }
  buy-button:
    kind: button
    purpose: Main action
    look: "Solid signal orange block, white Righteous uppercase label, hard enamel offset shadow."
    fill: signal
    text: paper
    states: { hover: "shadow collapses, button shifts 3px", focus: "3px enamel outline with 3px gap", disabled: "muted-ink fill" }
  grade-filter:
    kind: tab
    purpose: Filter new problems by grade
    look: "Row of pill chips labelled V0 to V8, active chip filled enamel with amber text."
    fill: paper
    text: enamel
    border: enamel
    states: { active: "enamel fill, amber text", focus: "3px signal outline", hover: "daylight fill" }
signatures:
  - "Split-flap board: crowd level, new problems and events render as flap-digit rows on enamel panels, digits flipping on load."
  - "Passes designed as notched rail tickets with perforated stub carrying the buy button."
  - "Grades shown as platform-number roundels (V0 to V8) used everywhere a grade appears."
  - "Hero headline sits partly over a diagonal enamel track stripe that crosses the whole page."
avoid:
  - "Dark neon gym aesthetic with glowing holds"
  - "Stock photos of climbers and hero screenshot"
  - "Three identical feature cards with icons"
  - "Purple-blue gradients and glass blur"
  - "Inter or system-font-for-everything"
---

## Rationale

Climbers decide on a phone whether to go now, so the most useful facts, how busy it is and what is new, get the most distinctive treatment: a departures board, which the depot's own history makes natural. Violet-tinted daylight keeps the page bright and legible outdoors; the dark enamel boards give amber text contrast above 9:1. Righteous gives signage-like friendliness to the 16 to 40 audience, Hanken Grotesk keeps body copy readable, and mono carries tabular data. Orange signal is reserved for the single main action on each screen.
