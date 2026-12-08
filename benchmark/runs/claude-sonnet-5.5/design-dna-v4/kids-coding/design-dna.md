---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers in three neighbourhood community centres.
  audience:
    - Parents and carers, many not technical, some reading in a second language
    - Children aged 8 to 12 looking over a shoulder
  personality:
    - neighbourly
    - plainspoken
    - mischievous
    - dependable
direction:
  name: The Number 8 Loop
  concept: The club lives in three community centres, so the site is drawn like neighbourhood transit signage. One looping bus line connects the three centres, each centre is a stop with a big roundel, and the weekly schedule is a stop timetable that a parent already knows how to read. A loop is also the first idea kids learn in code. Everything is pinned to a pale lilac wall like a noticeboard in a hallway.
  references:
    - Municipal bus-stop flags and route diagrams
    - Community-centre noticeboards with taped paper notices
    - Printed timetable posters
  seed: { total: 96, source: Place and culture, ground: Light, hue: 312, type: Grotesk or neo-grotesk sans, font: Bricolage Grotesque }
  explored:
    - { name: Graph Paper Lab, reason: "Lab-notebook concept on a dark ground. It looks like every coding site and says nothing about the three centres." }
    - { name: Mixtape Arcade, reason: "Loud colour-field game UI. Too noisy for parents reading in a second language and weak on contrast." }
typography:
  display: { family: Bricolage Grotesque, fallback: "system-ui, sans-serif", weights: [700, 800], usage: Headlines, stop names, big numbers }
  body: { family: Instrument Sans, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: Paragraphs, forms, timetable }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    lilac-wall: { value: "#f6ecf6", role: page background }
    paper: { value: "#ffffff", role: notices and cards }
    ink: { value: "#2b1431", role: text }
    plum-grey: { value: "#664a6b", role: secondary text }
    loop-magenta: { value: "#a6127f", role: line colour and primary action }
    signal-yellow: { value: "#ffcb2e", role: highlights and tape }
    stop-teal: { value: "#0d6f6a", role: second line colour, success }
  roles:
    background: lilac-wall
    surface: paper
    text: ink
    muted: plum-grey
    accent: loop-magenta
    highlight: signal-yellow
    secondary: stop-teal
layout:
  grid: 12 column grid, wide left text column, notices that rotate by one or two degrees and break the grid slightly
  density: balanced
  radius: 14px
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: A dot travels around the loop line while scrolling; calm and off with reduced motion, durationMs: 400 }
components:
  stop-roundel:
    kind: card
    purpose: Names one of the three community centres, with day, time and address
    look: White circle-capped notice with a thick ink ring roundel holding the stop number, big centre name, then day and time. Sits on the loop line.
    fill: paper
    text: ink
    border: ink
    states: { hover: Lifts 4px, focus: 3px magenta outline with 3px offset, empty: Shows "Waiting list open" in yellow }
  register-button:
    kind: button
    purpose: Main action, go to the sign-up form
    look: Pill with magenta fill, white bold text and a small loop arrow. Hard ink shadow offset 4px down and right.
    fill: loop-magenta
    text: paper
    border: ink
    states: { hover: Shadow shrinks to 2px and button moves 2px, focus: 3px ink outline with yellow 3px halo, disabled: Plum grey fill }
  timetable:
    kind: table
    purpose: Weekly schedule of sessions at each centre
    look: Printed bus timetable. Ruled rows, bold times in display face, stop names in the left column, tick marks for each weekday.
    fill: paper
    text: ink
    border: ink
    states: { hover: Row tinted yellow, focus: Focusable scroll area with magenta outline }
  taped-notice:
    kind: card
    purpose: One activity or fact (what kids do, safety, cost)
    look: Slightly rotated paper note with a strip of yellow tape on top and a thin ink border.
    fill: paper
    text: ink
    border: ink
    states: { hover: Straightens to 0 degrees }
  sign-up-form:
    kind: input
    purpose: Register a child
    look: Big labelled fields, 52px tall, ink border, label above, hint text under. Selected centre uses stop-style radio chips.
    fill: paper
    text: ink
    border: ink
    states: { focus: 3px magenta outline, error: "Bold message with a warning word under the field and never colour alone" }
signatures:
  - A looping magenta route line runs down the page and passes through the three centres as numbered stop roundels, with a small dot that travels along it as you scroll.
  - The weekly schedule is styled as a printed bus-stop timetable.
  - Activities are paper notices taped to a lilac wall, each rotated one or two degrees.
avoid:
  - Purple to blue gradients and glowing blobs
  - Three equal icon cards in a row
  - Cartoon robots, binary rain or green-on-black code screens
  - Centered hero with two buttons and a laptop mockup
  - Tech jargon in parent-facing copy
---

## Rationale

Parents are the buyers and many read in a second language, so the page uses short sentences and a timetable format they have read at a bus stop. Place is the strongest fact about Loop Club: three real centres in real neighbourhoods. A transit line turns that fact into the layout, and a loop is the first thing kids learn in code. The pale magenta-tinted ground, ink text and a thick ink outline keep contrast high. Bricolage Grotesque gives the headlines a friendly hand-cut feel for kids, while Instrument Sans stays plain for reading. Colour is never the only signal: errors and states always carry words.
