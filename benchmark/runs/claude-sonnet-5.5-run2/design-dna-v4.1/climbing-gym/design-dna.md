---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live capacity, lists new problems by grade and announces events.
  audience:
    - Climbers aged 16 to 40, first-timers through regulars, mostly on a phone checking before they leave the house
  personality:
    - punctual
    - gritty-but-friendly
    - playful
    - no-gatekeeping
direction:
  name: Departures
  concept: The depot's old timetable board. Everything the gym says is a departure board entry, with a platform, a time, a status. Capacity is a platform gauge, new problems are services listed by grade, events are the timetable and passes are tickets with stubs. Signage lettering and split-flap mono numerals carry the machine feel on a pale magenta-tinted paper ground.
  references:
    - Split-flap departure boards and station platform signage
    - Rail tickets with perforated stubs
    - Enamel station name plates
  seed:
    total: 114
    source: Motion and machines
    ground: Light
    hue: 318
    type: Rounded, humanist or expressive display face
    font: Righteous
  explored:
    - name: Chalk Room
      reason: Dark charcoal with chalk-dust texture and hand-drawn holds. Expected for a climbing gym and the least specific to a rail depot.
    - name: Route Setter's Tape
      reason: Saturated colour-field grid built from hold-tag colours. Fun but loses legibility for the live capacity and problem list, and drifts from the depot story.
typography:
  display:
    family: Righteous
    fallback: "'Arial Rounded MT Bold', system-ui, sans-serif"
    weights: [400]
    usage: Headlines, grades, big numerals, ticket names
  body:
    family: Hanken Grotesk
    fallback: system-ui, sans-serif
    weights: [400, 500, 700]
    usage: Paragraphs, labels, buttons
  mono:
    family: DM Mono
    fallback: ui-monospace, monospace
    weights: [400, 500]
    usage: Board cells, times, counts, dates
  scale:
    base: 17
    ratio: 1.25
color:
  mode: light
  palette:
    paper: { value: "#f9eef5", role: Page background, magenta-tinted paper }
    ticket: { value: "#fffafd", role: Raised ticket and card surface }
    ink: { value: "#2b1226", role: Body text and board fill, deep plum }
    mute: { value: "#6b4c62", role: Secondary text }
    signal: { value: "#b01c78", role: Primary action, magenta signal }
    amber: { value: "#ffc83d", role: Board text and highlights on ink }
    clear: { value: "#1e7a4a", role: Quiet status }
    stop: { value: "#c2371f", role: Full status }
    board-2: { value: "#3b1d34", role: Alternate board row and digit tile }
    board-mute: { value: "#f3d9ea", role: Secondary text on board }
    busy: { value: "#7a5a00", role: Busy and filling status }
  roles:
    background: paper
    surface: ticket
    text: ink
    muted: mute
    accent: signal
    board: ink
    board-text: amber
    status-ok: clear
    status-full: stop
layout:
  grid: 12-column with a deliberate full-bleed dark board band; sections alternate between wide boards and narrow ticket columns
  density: balanced
  radius: 4px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion:
  style: Split-flap digit roll on numbers when they update, nothing else moves
  durationMs: 400
components:
  platform-gauge:
    kind: meter
    purpose: Live occupancy in the hero
    look: Dark board panel with a huge amber mono count, a capacity bar of 40 tick segments (filled in amber, last segments red when full), and a status word.
    fill: ink
    text: amber
    states:
      focus: not interactive
      quiet: Status word in green chip
      full: Status word in red chip
  ticket:
    kind: card
    purpose: Day pass and memberships
    look: Pale ticket surface with a perforated dashed edge and a stub on the right carrying the price. Day pass is largest, memberships narrower. No equal row.
    fill: ticket
    text: ink
    border: ink
    states:
      hover: Ticket lifts 3px with a hard ink shadow
      focus: 3px signal outline offset 3px
  departure-row:
    kind: table
    purpose: New problems by grade
    look: Dark board row with mono amber cells for grade, name, wall, setter and age, and a coloured hold tag chip. Zebra via a slightly lighter ink.
    fill: ink
    text: amber
    states:
      hover: Row inverts to amber with ink text
      focus: Row gets a 3px amber outline when focused
      empty: Row reads NO SERVICES at this grade
  grade-chip:
    kind: tab
    purpose: Filter the problem board
    look: Small rounded rectangle with the V grade in display face. Selected chip fills with signal and white text.
    fill: ticket
    text: ink
    border: ink
    states:
      hover: Border thickens
      selected: Signal fill, white text
      focus: 3px signal outline offset 2px
  cta-button:
    kind: button
    purpose: Buy a pass, join
    look: Signal magenta fill, white Righteous label, 4px radius, a hard ink offset shadow that collapses on press.
    fill: signal
    text: ticket
    states:
      hover: Shadow grows
      active: Shadow collapses
      focus: 3px amber outline with ink inner ring
  event-line:
    kind: list-item
    purpose: Timetable of competitions and nights
    look: A line with mono time and date at left, big display event name, tag chip and a status such as ON TIME or FILLING.
    text: ink
    states:
      hover: Name underlined
      focus: 3px signal outline
signatures:
  - Hero capacity shown as a dark departure-board panel with a split-flap rolling count and 40-segment platform gauge
  - New problems listed as a departure board table filterable by V grade chips
  - Passes styled as perforated rail tickets with price stubs, sized unequally
  - Events listed as a timetable with ON TIME, FILLING and SOLD OUT statuses
avoid:
  - Centered hero with two buttons and a stock photo
  - Row of three equal pricing cards
  - Purple or blue gradients, glassmorphism, glow blobs
  - Inter or system font everywhere
  - Stock climbing photography and testimonial carousel
---

## Rationale

The seed (Motion and machines, light ground, hue 318, rounded or expressive display) points at signage, and a converted rail depot has a ready-made signage language: the departure board. Climbers ask three time-based questions before leaving home: how busy is it, what is new, what is on. A timetable answers all three in a format people already read fast on a phone. Righteous has the enamel station-sign roundness without feeling corporate, and pairs with mono board cells for the numbers that matter. Contrast: plum ink on pale paper is above 12:1; amber on plum board is above 9:1; white on signal magenta passes 4.5:1. The page stays in the magenta hue family with amber as the single board accent and green and red reserved for status.
