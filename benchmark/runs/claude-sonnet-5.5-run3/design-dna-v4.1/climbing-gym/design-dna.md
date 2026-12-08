---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live crowding, lists new problems by grade and announces events.
  audience: ["Climbers aged 16 to 40, first-timers to regulars, mostly on a phone deciding whether to go now"]
  personality: ["industrial", "punctual", "gritty-friendly", "a little cheeky", "no-nonsense"]
direction:
  name: Departures Board
  concept: The depot still thinks like a station. Everything the climber needs to know is posted like a timetable on a dark split-flap board set into a pale magenta-tinted concourse. Crowding is a platform-capacity gauge with a swinging needle, new problems are services departing on grade "platforms", passes are rail tickets with a punched edge, and events are the next trains out.
  references: ["Split-flap departure boards", "Rail ticket stock and punch clips", "Platform signage and painted bay numbers", "Pressure and speed gauges on locomotives"]
  seed: { total: 114, source: "Motion and machines", ground: "Light", hue: 318, type: "Rounded, humanist or expressive display face", font: "Righteous" }
  explored:
    - { name: Chalk and Tape, reason: "Dark, materials-led concept in taped route colours; strong, but it ignored the seeded ground and the depot machinery story, and dark pages hurt readability for midday phone use." }
    - { name: Setter's Notebook, reason: "Printed-artifact route sheet on cream paper; charming but too quiet for 16 to 24 year olds and weaker for live data." }
typography:
  display: { family: Righteous, fallback: "Impact, sans-serif", weights: [400], usage: "Headlines, grades, big numerals, ticket titles" }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 600, 800], usage: "Paragraphs, labels, buttons" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [500, 600], usage: "Board rows, times, counts" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    concourse: { value: "#F6E9F1", role: "page background, pale magenta tint" }
    paper: { value: "#FCF5F9", role: "ticket and panel surface" }
    board: { value: "#2A1224", role: "dark split-flap board" }
    ink: { value: "#2A1224", role: "body text" }
    muted-plum: { value: "#6B4A60", role: "secondary text" }
    signal-magenta: { value: "#B0136B", role: "primary action, accent" }
    flap-amber: { value: "#FFC93C", role: "text on the board" }
    go-green: { value: "#2F7D4F", role: "quiet status" }
    board-soft: { value: "#E9CFE0", role: "secondary text on dark" }
    flap-tile: { value: "#14070F", role: "flap tile background" }
  roles:
    background: concourse
    surface: paper
    text: ink
    muted: muted-plum
    accent: signal-magenta
    board: board
    board-text: flap-amber
    ok: go-green
layout:
  grid: "12-column, broken by a full-bleed board band; left-aligned, asymmetric hero"
  density: balanced
  radius: "2px, tickets get notched edges"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Mechanical: split-flap digit flips and a needle swing, all disabled under reduced motion", durationMs: 450 }
components:
  departures-board:
    kind: table
    purpose: Lists new problems by grade and upcoming events
    look: "Dark board panel, amber mono text in rows with a hairline between them, grade shown as a large Righteous platform number in a flap tile."
    fill: board
    text: flap-amber
    states: { hover: "Row lights to a faint magenta wash", focus: "3px amber outline on the row control", empty: "A single row reading NO SERVICES" }
  capacity-gauge:
    kind: meter
    purpose: Shows how busy the gym is right now
    look: "Half-dial with 0 to 100 percent ticks, a magenta needle, big Righteous count and a plain-words verdict beneath."
    fill: paper
    text: ink
    border: ink
  day-ticket:
    kind: card
    purpose: Day pass and membership options
    look: "Rail ticket with notched sides, a perforated divider and a stub carrying the price in Righteous. Sizes differ: the membership is the long ticket."
    fill: paper
    text: ink
    border: ink
    states: { hover: "Lifts 3px", focus: "3px magenta outline offset 3px" }
  grade-switch:
    kind: tab
    purpose: Filters the board by grade band
    look: "Row of pill-less rectangular buttons like platform signs, selected one filled magenta."
    fill: paper
    text: ink
    border: ink
    states: { selected: "Magenta fill, paper text", focus: "3px magenta outline offset 2px" }
  book-button:
    kind: button
    purpose: Main action, buy a pass
    look: "Magenta slab, paper text, bold, with a small arrow, square corners."
    fill: signal-magenta
    text: paper
    states: { hover: "Darkens, arrow nudges right", focus: "3px ink outline offset 3px", disabled: "Not used" }
signatures:
  - "A dark split-flap departures board that lists new problems, each grade as a platform number, with rows flipping in on load."
  - "Crowding shown as a platform-capacity half-dial with a swinging needle, directly in the hero."
  - "Passes drawn as notched, perforated rail tickets of unequal length."
  - "Painted bay-number numerals (Righteous, oversized) used as section markers, like platform signage."
avoid:
  - "Centered hero with two buttons and a stock photo"
  - "Row of three identical pricing cards"
  - "Purple or blue gradients, glassmorphism, glow"
  - "Inter or system fonts for everything"
  - "Generic carabiner and mountain icons"
---

## Rationale

Crux Yard is a rail depot, so the design borrows what a depot already does well: telling people, at a glance, what leaves when and how full it is. The seeded concept (motion and machines), light ground at hue 318 and rounded expressive display face (Righteous, with its retro signage feel) all land on that idea. The pale magenta concourse keeps daytime phone reading easy while the dark board gives the data a strong focal band. Amber on near-black plum and ink on pale tint both clear 4.5:1. Magenta is the one action colour, so "buy a pass" is always findable. Climbers decide in seconds whether to go now, so crowding comes first, new problems second, passes third.
