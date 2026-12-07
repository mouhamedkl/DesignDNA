---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot selling day passes and memberships, live capacity, new problems by grade, and events.
  audience: ["First-time climbers aged 16 to 25", "Regulars aged 20 to 40 checking the gym on their phone before leaving home"]
  personality: ["blunt", "kinetic", "communal", "grubby-but-organised"]
direction:
  name: Departures
  concept: The depot's old timetable boards and signal lamps, translated into a gym. Capacity is a departure board, grades are colour-coded platforms, and the colours of the holds on the wall are the colours of the site.
  references: ["Rail departure boards and platform signage", "Colour-coded plastic climbing holds", "Signal lamps"]
  explored:
    - { name: "Chalk Dust", reason: "Cream, textured, photographic and hand-lettered. Lands squarely in the paper house style and needs photography we do not have." }
    - { name: "Concrete Brutal", reason: "Grey, monochrome, hard rules and mono type. Honest to the depot, but too cold for first-timers and indistinguishable from other industrial sites." }
typography:
  display: { family: "Big Shoulders Display", fallback: "Impact, sans-serif", weights: [800, 900], usage: "Headlines, grades, big numerals, uppercase" }
  body: { family: "Barlow", fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Body, UI, buttons" }
  mono: { family: "JetBrains Mono", fallback: "monospace", weights: [500], usage: "Only inside the departure board numerals" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    ink: { value: "#0f1829", role: "Ground, signal-box navy" }
    panel: { value: "#192440", role: "Surface" }
    chalk: { value: "#f3f0e8", role: "Text" }
    slate: { value: "#a9b3c9", role: "Muted text" }
    signal: { value: "#ff5b1f", role: "Primary action" }
    lime: { value: "#c8f23a", role: "Grade band: V0-V2" }
    sky: { value: "#4cc9f0", role: "Grade band: V3-V4" }
    yolk: { value: "#ffd23f", role: "Grade band: V5-V6" }
    pink: { value: "#ff7ab8", role: "Grade band: V7+" }
  roles:
    background: ink
    surface: panel
    text: chalk
    muted: slate
    accent: signal
layout:
  grid: "12 columns, deliberately broken: oversized type overlaps panels, sections alternate width and alignment"
  density: balanced
  radius: "Hold-shaped blobs for grade chips, 4px elsewhere"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Split-flap digit flips on the board, otherwise still", durationMs: 400 }
signatures:
  - "Live capacity rendered as a split-flap departure board with an hourly load strip"
  - "Grades shown as irregular hold-shaped blobs in four fixed hold colours that recur across problems, passes and events"
  - "Giant condensed wordmark crossed by a dotted route line with numbered holds"
avoid:
  - "Cream paper backgrounds, serif italics, mono eyebrows on everything"
  - "Three identical icon cards, purple gradients, glassmorphism"
  - "Ticket, receipt or ledger metaphors with offset shadows"
---

## Rationale

Climbers read a wall by colour and number, and a depot reads by timetable. Both are glanceable systems, so the page is built from them: the answer to "is it busy?" is the first thing on screen, and grade colours do the wayfinding. A saturated navy ground and four hold colours keep it loud and young without stock photography. Body text on ink is 14:1 or better.
