---
version: 1
product:
  name: Loop Club
  summary: A free volunteer-run after-school coding club for children aged 8 to 12 at three neighbourhood community centres.
  audience: ["Parents deciding whether to register a child, often non-technical or reading in a second language", "Children aged 8 to 12 looking over a parent's shoulder"]
  personality: ["homely", "plainspoken", "playfully hands-on", "trustworthy"]
direction:
  name: Stamp Card
  concept: The club lives in community centres, so the site looks like the things pinned to their noticeboards, printed on kraft paper. Each session is a punch on a membership card; a loop is something you do again and again, and so is a stamp card. Plain words first, play second.
  references: ["Loyalty punch cards", "Community-centre noticeboards and photocopied flyers", "Risograph two-colour print"]
  explored:
    - { name: Terminal Garden, reason: "Dark code-editor look; speaks to kids but intimidates non-technical parents and is the category default." }
    - { name: Primary Blocks, reason: "Saturated Scratch-style blocks and mascots; reads as a toy product, undermines the trust parents need." }
typography:
  display: { family: "Bricolage Grotesque", fallback: "Trebuchet MS, sans-serif", weights: [700, 800], usage: "Headlines, big numerals" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All reading text; chosen for clear letterforms for second-language readers" }
  mono: { family: "DM Mono", fallback: "monospace", weights: [400, 500], usage: "Tiny code snippets and labels" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    kraft: { value: "#f3ead8", role: "page" }
    card: { value: "#fffaf0", role: "surface" }
    ink: { value: "#1d2233", role: "text" }
    graphite: { value: "#555a6b", role: "muted" }
    stamp-red: { value: "#c1321d", role: "accent" }
    stamp-blue: { value: "#2447a6", role: "secondary ink" }
    mustard: { value: "#f2b632", role: "highlight" }
  roles:
    background: kraft
    surface: card
    text: ink
    muted: graphite
    accent: stamp-red
    secondary: stamp-blue
    highlight: mustard
layout:
  grid: "12-column, asymmetric, left-aligned; sections alternate between wide and narrow measures"
  density: balanced
  radius: "6px, with perforated and scalloped edges on tickets"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Small stamp-thump and a looping code line; all disabled under reduced motion", durationMs: 300 }
signatures:
  - "The twelve-punch membership card showing a term of sessions, with real stamp marks that thump in"
  - "Each centre schedule is a perforated ticket stub with a tear-off register button"
  - "A looping three-line program (repeat forever: learn, build, share) set in mono beside the hero headline"
  - "Two-ink print look: red and blue offset slightly like risograph, on kraft paper"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Rows of icon feature cards"
  - "Purple/blue gradients, glass, glow blobs"
  - "Dark terminal aesthetic and robot mascots"
  - "Stock photos of children at laptops"
---

## Rationale

Parents need reassurance and plain facts: what, when, where, free. A noticeboard flyer
language is already trusted in community centres. The stamp card turns "twelve weeks of
sessions" into something a child understands at a glance. Body type is a hyperlegible
face at 18px with short sentences for second-language readers. Colour contrast is above
4.5:1 for all text.
