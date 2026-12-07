---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience: ["Parents and carers, often non-technical, some reading in a second language", "Children aged 8 to 12 looking over a shoulder"]
  personality: ["neighbourly", "plain-spoken", "playful", "trustworthy"]
direction:
  name: Noticeboard
  concept: The community centre noticeboard. Photocopied flyers on bright paper, tape, marker highlights and tear-off phone-number tabs, one tab per centre. It looks like something a neighbour made, which is the truth, and it is easy to read at a glance.
  references: ["Community hall corkboards", "Photocopied jumble-sale flyers", "Tear-off tab ads"]
  seed: { total: 96, source: "Place and culture", ground: "Light", type: "Grotesk or neo-grotesk sans" }
  explored:
    - { name: Pocket Arcade, reason: "Dark game-interface look would feel like screen-time marketing and read poorly for anxious parents." }
    - { name: Lab Notebook, reason: "Printed-artifact graph paper is lovely but quiet; less welcoming to kids and closer to a generic school look." }
typography:
  display: { family: "Bricolage Grotesque", fallback: "Arial, sans-serif", weights: [700, 800], usage: "Headlines and big numbers" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All reading text; chosen for clarity for second-language readers" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#f7f2e7", role: "Page" }
    flyer: { value: "#fffdf8", role: "Raised sheets" }
    ink: { value: "#1c1b2e", role: "Text" }
    ink-soft: { value: "#4a4960", role: "Secondary text" }
    tomato: { value: "#d93a14", role: "Accent" }
    marker: { value: "#ffd23f", role: "Highlight" }
    blue: { value: "#2447d6", role: "Second flyer colour" }
  roles:
    background: paper
    surface: flyer
    text: ink
    muted: ink-soft
    accent: tomato
    highlight: marker
    secondary: blue
layout:
  grid: "12 columns, deliberately tilted sheets overlapping the grid"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Small tape-and-paper wobble on hover, tabs lift; none under reduced motion", durationMs: 200 }
signatures:
  - "Each centre is a flyer with a dashed tear-off tab strip along the bottom, one tab per session day"
  - "Marker-yellow highlighter swipes behind key words in headlines"
  - "A repeating loop-arrow rule divides sections instead of plain lines"
  - "Sheets are taped at slight angles with a hard offset shadow"
avoid:
  - "Centered hero with two buttons and a laptop screenshot"
  - "Rows of identical icon cards"
  - "Purple and blue gradients, glass, glowing blobs"
  - "Stock photos of children at laptops"
  - "Inter or system font everywhere"
---

## Rationale

Parents decide in seconds whether a free club is real and safe. A community noticeboard is the most trusted format for exactly that: local, volunteer-made, with the practical details printed large. Bright paper and marker keep it fun for children. Atkinson Hyperlegible and short sentences help second-language readers; ink on paper is well above 4.5:1. The seed (Place and culture, light ground, grotesk) pointed here and fits the product, so it was kept.
