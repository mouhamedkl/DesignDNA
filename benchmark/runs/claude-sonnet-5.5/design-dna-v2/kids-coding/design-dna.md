---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience: ["Parents deciding whether to register a child, many reading in a second language", "Children aged 8 to 12 looking over a shoulder"]
  personality: ["welcoming", "plainspoken", "playful", "trustworthy", "neighbourly"]
direction:
  name: The Loop Line
  concept: The three community centres are stations on a small neighbourhood transit line that loops back on itself, like a loop in code. The page is the route map and the departure board, so a parent finds where, when and how in the order they would travel.
  references: ["Neighbourhood bus and tram signage", "Station departure boards", "Line-colour wayfinding"]
  explored:
    - { name: Workbench, reason: "Felt and craft-table tactility suited volunteers but made the schedule hard to scan and leaned on cream paper, the house style." }
    - { name: Arcade Attract Screen, reason: "Neon on black was exciting for kids but tiring and unfriendly to parents reading in a second language." }
typography:
  display: { family: "Bricolage Grotesque", fallback: "Arial Rounded MT Bold, system-ui, sans-serif", weights: [700, 800], usage: "Headlines, station names" }
  body: { family: "Lexend", fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "All reading text; wide letterforms help second-language readers" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night-teal: { value: "#0b3837", role: "page ground" }
    deep-teal: { value: "#135350", role: "cards and boards" }
    chalk: { value: "#fbf7ee", role: "text" }
    mist: { value: "#bddbd4", role: "secondary text" }
    signal-yellow: { value: "#ffd23f", role: "primary action, line 1" }
    coral-line: { value: "#ff7a66", role: "line 2" }
    sky-line: { value: "#74d3ff", role: "line 3" }
  roles:
    background: night-teal
    surface: deep-teal
    text: chalk
    muted: mist
    accent: signal-yellow
    line-two: coral-line
    line-three: sky-line
layout:
  grid: "12-column, content left-aligned along a vertical route line with a station dot per section"
  density: balanced
  radius: "999px for signs and buttons, 20px for boards"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "One dot travels the loop; everything else still", durationMs: 14000 }
signatures:
  - "A vertical route line runs down the page with a station dot at every section heading"
  - "Schedule shown as a departure board with one colour-coded line per centre"
  - "Hero loop track with a dot that circles it forever"
avoid:
  - "Cream paper background and serif italic headlines"
  - "Three icon cards in a row"
  - "Purple or blue gradients and glass"
  - "Uppercase monospace eyebrows"
---

## Rationale

Parents need where, when and how, fast, and many read in a second language, so the page
uses short sentences, a wide, legible body face and a sign system that works without words:
each centre has a line colour used everywhere. A loop is the one idea in programming a child
can grasp in a minute, and a loop line is a thing they ride. Dark teal ground with signal
yellow sets it apart from the white-and-primary-colours look of most kids' education sites.
