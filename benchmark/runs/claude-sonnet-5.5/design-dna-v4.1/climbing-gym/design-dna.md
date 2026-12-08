---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live occupancy, lists new problems by grade and announces events.
  audience:
    - First-time climbers aged 16 to 25 checking prices and what to expect on a phone
    - Regulars aged 20 to 40 checking how busy it is and what was just set
  personality:
    - gritty
    - punctual
    - chalky
    - welcoming
    - loud when it counts
direction:
  name: Departures Board
  concept: The depot still thinks like a station. Occupancy is a platform indicator, new problems are timetable rows, passes are rail tickets with a punched edge, and every grade is a strip of route-setting tape. Pale magenta paper like a printed timetable, with a deep plum split-flap panel for the live numbers.
  references:
    - Split-flap departure boards and platform number signs
    - Punched card rail tickets
    - Route-setters' coloured tape on a wall
  seed: { total: 114, source: Motion and machines, ground: Light, hue: 318, type: Rounded humanist or expressive display, font: Righteous }
  explored:
    - { name: Chalk and Resin, reason: Dark warm material direction (grips, chalk dust, grain); beautiful but a dark ground makes the printed-ticket idea and grade colours harder to read, and it strays from the seeded concept. }
    - { name: Gym Floor Zine, reason: Photocopied zine collage in a colour field; the most uncomfortable option, but its broken grid hurts scanning prices and times for first-timers. }
typography:
  display: { family: Righteous, fallback: "Trebuchet MS, sans-serif", weights: [400], usage: Headlines, section names, big numerals }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 500, 700], usage: Body copy, buttons, labels }
  mono: { family: DM Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Board times, counts, ticket serials }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#F8EBF3", role: Page ground, pale magenta tint }
    ticket: { value: "#FFFAFD", role: Ticket and panel surface }
    ink: { value: "#2B0F22", role: Body text }
    plum: { value: "#3A1030", role: Departures board panel }
    muted: { value: "#6B4A5F", role: Secondary text }
    magenta: { value: "#B3166F", role: Accent and primary action }
    signal: { value: "#FFD23F", role: Board text and tape yellow }
    tape-green: { value: "#1E7A47", role: Grade tape V0-V2 }
    tape-blue: { value: "#1F5FBF", role: Grade tape V3-V4 }
    tape-orange: { value: "#C4540F", role: Grade tape V5-V6 }
    tape-red: { value: "#C22525", role: Grade tape V7+ }
  roles:
    background: paper
    surface: ticket
    text: ink
    muted: muted
    accent: magenta
    board: plum
    board-text: signal
layout:
  grid: 12-column, wide left rail for headings on desktop; sections alternate between full-bleed board, ticket strip and timetable list
  density: balanced
  radius: "4px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: Mechanical split-flap flips on numbers; nothing else moves, all of it off under reduced motion, durationMs: 300 }
components:
  platform-board:
    kind: card
    purpose: Live occupancy, the first thing seen on the page
    look: Deep plum panel, signal-yellow mono digits in individual flap tiles with a hairline split, a segmented 20-cell gauge underneath, and a plain-language status line (Quiet, Steady, Busy).
    fill: plum
    text: signal
    states: { updating: Digits flip like split-flap tiles, empty: Shows closed hours and next opening time }
  day-ticket:
    kind: card
    purpose: Day pass and membership purchase
    look: Cream ticket with a perforated notch on each side and a dashed tear line, price in display type, serial number in mono, one magenta buy button.
    fill: ticket
    text: ink
    border: ink
    states: { hover: Ticket lifts 2px, focus: 3px magenta outline with 3px offset }
  buy-button:
    kind: button
    purpose: Main action on tickets and hero
    look: Solid magenta slab, white bold text, 4px radius, hard 3px ink offset shadow that collapses on press.
    fill: magenta
    text: ticket
    states: { hover: Shadow grows to 5px, focus: 3px ink outline with 3px offset, active: Shadow collapses }
  problem-row:
    kind: table
    purpose: Newly set problems listed by grade
    look: Timetable row with mono set-date, a tape strip in the grade colour, problem name, wall and setter; grade filter tabs above.
    fill: ticket
    text: ink
    border: ink
    states: { hover: Row background shifts to paper, focus: 3px magenta outline inside the row }
  grade-tab:
    kind: tab
    purpose: Filter problems by grade band
    look: Rectangular tape-coloured tab with the grade band written inside; the active tab has an ink underline and full colour.
    fill: ticket
    text: ink
    border: ink
    states: { active: Filled with tape colour, focus: 3px magenta outline with 3px offset }
  event-slip:
    kind: card
    purpose: Competitions and beginner nights
    look: Narrow printed slip with a big date numeral in display type, event name, and a time in mono; the competition slip is wider and plum.
    fill: ticket
    text: ink
    border: ink
    states: { hover: Slip tilts 1deg, focus: 3px magenta outline with 3px offset }
signatures:
  - A split-flap platform board in the first screen that shows how many people are in the gym right now, with a 20-cell gauge
  - Day and membership passes drawn as punched rail tickets with perforated notches and a serial number
  - New problems listed as a departures timetable where each grade is a strip of route-setting tape in its own colour
  - Section headings numbered as platform signs (Platform 1, Platform 2) in display type
avoid:
  - Centered hero with two buttons and a stock photo
  - Row of three identical pricing cards with checkmark lists
  - Purple or blue gradients, glassmorphism and glow
  - Inter or system font for everything
  - Carabiner, mountain and rock-icon clip art
---

## Rationale

A depot has a timetable, a platform and tickets, and those are exactly the jobs of this site: how busy is it now, what is new, what do I buy. Using station signage makes the live occupancy the hero and keeps prices and times scannable on a phone, which is where the 16 to 25 first-timers are. The seeded concept (motion and machines), light magenta ground and rounded display face (Righteous, whose geometric signage letters suit a depot sign) were kept because they fit; the dark plum panel gives the live numbers contrast without turning the whole page dark. Grade colours follow how gyms actually tape routes, so regulars read them instantly. Body text is ink on pale paper at well above 4.5:1.
