---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows how busy it is right now, lists new problems by grade and announces events.
  audience: ["Climbers aged 16 to 40", "First-timers deciding whether to come", "Regulars checking the crowd and the new sets before leaving home"]
  personality: ["punctual", "industrial", "playful", "welcoming"]
direction:
  name: Platform Board
  concept: The gym is a rail depot, so the site is its departures board. The live crowd count is a split-flap display on a dark board slab, the day is a timetable of crowd levels, and the new problems are listed like services with a grade where the platform number would be. Passes are tickets with a perforation.
  references: ["Split-flap departure boards", "Platform signage and enamel station plates", "Punched card tickets"]
  seed: { total: 114, source: "Motion and machines", ground: "Light", hue: 318, type: "Rounded, humanist or expressive display face", font: "Righteous", composition: "Object first" }
  explored:
    - { name: "Chalk Ledger", reason: "Dark, printed route-setter notebook with a serif; moodier but loses the depot machinery and is less legible on a phone in a gym." }
    - { name: "Tape Poster", reason: "Poster composition in saturated condensed type with setter tape; strong but hides the live crowd count the product exists to show." }
typography:
  display: { family: "Righteous", fallback: "Trebuchet MS, sans-serif", weights: [400], usage: "Headings, grades, big numbers" }
  body: { family: "Hanken Grotesk", fallback: "system-ui, sans-serif", weights: [400, 600, 800], usage: "Copy, buttons, labels" }
  mono: { family: "DM Mono", fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Times, counts, small captions" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    platform: { value: "#f7ecf3", role: "Pale magenta page ground" }
    ticket: { value: "#fffafd", role: "Surface" }
    board: { value: "#2b1226", role: "Board slab and text ink" }
    board-soft: { value: "#4a2a42", role: "Raised board tile" }
    signal: { value: "#b0125f", role: "Accent, magenta signal" }
    lamp: { value: "#ffc83d", role: "Amber lamp and tape highlight" }
    mute: { value: "#6b4a60", role: "Secondary text" }
    rule: { value: "#d9bfd0", role: "Hairlines" }
    board-text: { value: "#e9d3e1", role: "Secondary text on board, V0 tape" }
    board-text-hi: { value: "#f1e0ea", role: "Body text on board" }
    tape-orange: { value: "#ff9d6e", role: "V3 tape" }
    tape-pink: { value: "#f07fb0", role: "V4 tape" }
    tape-lilac: { value: "#c9a7f0", role: "V5 tape" }
    tape-teal: { value: "#8fd0c4", role: "V7 tape" }
  roles:
    background: platform
    surface: ticket
    text: board
    muted: mute
    accent: signal
    highlight: lamp
    border: rule
layout:
  composition: "Object first"
  grid: "12 column, full bleed board in first screen, then alternating full-width, 7-column and narrow offset sections"
  density: balanced
  radius: "4px tiles, 0 on board slab"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Split-flap digit flips on load and on update, nothing else moves", durationMs: 600 }
components:
  departure-board:
    kind: card
    purpose: Live crowd count and today's forecast, the first screen
    look: Dark slab edge to edge, split-flap digit tiles in Righteous, amber lamp status word, row of hourly bars below with the current hour lit.
    fill: board
    text: ticket
    border: board-soft
    states: { focus: "Hour bars get a 3px amber outline", hover: "Hovered hour shows its level in the caption" }
  day-pass-button:
    kind: button
    purpose: Main action
    look: Amber pill-less rectangle, 4px radius, bold dark text, hard offset shadow in magenta.
    fill: lamp
    text: board
    border: board
    states: { hover: "Shadow collapses and button shifts 3px", focus: "3px magenta outline offset 3px", disabled: "Not used" }
  service-row:
    kind: table
    purpose: New problem listing
    look: Ruled row with time set, wall name, grade tile in place of platform number, setter, and status lamp. Newest row is taller.
    border: rule
    states: { hover: "Row ground turns surface", focus: "Same as hover plus 3px magenta outline" }
  pass-ticket:
    kind: card
    purpose: Pass options
    look: Ticket with a dotted perforation and notched edges, price in Righteous. Three different widths.
    fill: ticket
    border: rule
    states: { focus: "Buy link gets magenta outline" }
  grade-tile:
    kind: label
    purpose: Grade marker
    look: Square tile in the tape colour of the grade, Righteous text in board ink.
    fill: lamp
    text: board
signatures:
  - Live crowd count rendered as split-flap tiles that flip when the number changes
  - Today's crowd levels as a timetable strip of hourly bars with the current hour lit by an amber lamp
  - New problems listed as a departures table with the grade tile in the platform column
  - Passes cut as tickets with perforation and notched sides
avoid:
  - Left headline with mockup on right
  - Row of three equal feature cards
  - Purple gradients and glassmorphism
  - Inter or system font for everything
  - Stock photo hero
  - Every section at one container width
---

## Rationale

Crux Yard lives in a rail depot and people check it like a service: how full is it, what is new, when does it start. The seed gave Motion and machines, a pale magenta ground, a rounded display face (Righteous, chosen for its signage feel) and Object first. The primary object is the live crowd count, a quantity with a sequence (today's hours) attached, so it fills the first screen at full width as a departure board and the headline is only a small label. Below, new problems are a ranking by grade in a timetable, passes are three tickets of different widths, and events are a dated sequence on a rail. Dark ink on the pale ground and on the board gives high contrast for a phone read in a hurry.
