---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live capacity, lists new problems by grade and announces events.
  audience: ["Climbers aged 16 to 40", "First-timers deciding whether to come", "Regulars checking crowd and new sets on a phone"]
  personality: ["blunt", "industrial", "chalky", "punctual", "welcoming"]
direction:
  name: Freight Board
  concept: The depot's own paperwork. Waybills, departure boards, stencilled wagon numbers and perforated tickets, rendered on chalk-coloured stock with signal orange. Grades are wagon numbers, capacity is a departures board, passes are rail tickets.
  references: ["British Rail double-arrow era timetables", "Stencilled freight wagon livery", "Consignment note carbon copies"]
  explored:
    - { name: Chalk Dust, reason: "Dark, photo-led, grainy sports-brand look. Too close to every gym and energy-drink site." }
    - { name: Plastic Pop, reason: "Rounded, multi-hue hold-colour playground. Friendly but says nothing about the depot." }
typography:
  display: { family: "Big Shoulders Display", fallback: "Impact, sans-serif", weights: [700, 900], usage: "Headlines, grades, board numerals, uppercase" }
  body: { family: "Hanken Grotesk", fallback: "system-ui, sans-serif", weights: [400, 600], usage: "Paragraphs and UI" }
  mono: { family: "JetBrains Mono", fallback: "monospace", weights: [500], usage: "Labels, times, waybill fields" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    chalk: { value: "#efeae0", role: "paper background" }
    stock: { value: "#e2dac9", role: "raised paper surface" }
    ink: { value: "#16140f", role: "text and rules" }
    graphite: { value: "#55503f", role: "secondary text" }
    signal: { value: "#c4320e", role: "accent" }
    amber: { value: "#ffb21a", role: "board lamps on dark" }
  roles:
    background: chalk
    surface: stock
    text: ink
    muted: graphite
    accent: signal
    board: ink
    lamp: amber
layout:
  grid: "12-column, hard 2px rules dividing sections like waybill fields; deliberate offset blocks"
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Mechanical: split-flap digit flips and tag slides, off under reduced motion", durationMs: 280 }
signatures:
  - "Capacity as a dark departures board with amber split-flap digits and a per-zone occupancy list"
  - "Grades shown as stencilled wagon numbers on problem tags with a tape-colour stripe"
  - "Passes as perforated rail tickets with notched edges and a tear line"
  - "Section headers as waybill fields: mono label, hard rule, number"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Rounded feature cards with icons"
  - "Purple or blue gradients and glassmorphism"
  - "Inter for everything"
  - "Stock photos of smiling climbers"
---

## Rationale

The building is the brand: a rail depot. Climbers already read grades like wagon numbers and
check crowd levels like a departures board, so the interface borrows those objects. Chalk paper
keeps it warm and tactile, signal orange gives one loud accent, and the dark board is reserved
for the live data users open the site for. Sharp corners and hard rules match steel and
plywood. Body text is ink on chalk, well above 4.5:1.
