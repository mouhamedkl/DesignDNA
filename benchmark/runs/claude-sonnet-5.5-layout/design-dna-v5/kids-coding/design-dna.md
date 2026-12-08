---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience:
    - Parents deciding whether to sign a child up, many non-technical, some reading in a second language
    - Children aged 8 to 12 looking over a shoulder
  personality:
    - neighbourly
    - plainspoken
    - playful but orderly
    - unhurried
direction:
  name: Route 3
  concept: Loop Club is a neighbourhood service, so it borrows the visual language of a local bus route. The club is a loop line that stops at three community centres, and the week is read like a departure board. Bands run full width like route strips on a shelter map; the loop line threads through them. The coding idea of a loop and the transit idea of a circular line are the same shape.
  references:
    - Bus shelter route maps and departure boards
    - Photocopied community-centre notices and hand-lettered stop signs
  seed: { total: 96, source: "Place and culture", ground: "Light", hue: 312, type: "Grotesk or neo-grotesk sans", font: "Bricolage Grotesque", composition: "Bands" }
  explored:
    - { name: Lab Notebook, reason: "Squared-paper notebook with pencil marginalia. Charming but it reads as generic edu-tech and does not say where or when." }
    - { name: Big Screen Arcade, reason: "Dark pixel-game poster. Attracts kids but alienates non-technical parents and second-language readers, and it is the category default." }
typography:
  display: { family: Bricolage Grotesque, fallback: "Arial, sans-serif", weights: [600, 800], usage: "Headlines, stop names, times" }
  body: { family: Instrument Sans, fallback: "Arial, sans-serif", weights: [400, 600], usage: "Body, forms, labels at 17px" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#fbf0f8", role: "Page ground, a pale magenta tint" }
    white: { value: "#ffffff", role: Surface for tickets and form }
    ink: { value: "#2b1030", role: "Text and the dark band" }
    plum: { value: "#6b4a73", role: Muted text }
    magenta: { value: "#b3126c", role: "Accent, the loop line and primary action" }
    signal: { value: "#ffd02e", role: Yellow band and stop markers }
    mint: { value: "#bfeadb", role: Quiet band for the plain facts }
  roles:
    background: paper
    surface: white
    text: ink
    muted: plum
    accent: magenta
    highlight: signal
    quiet: mint
layout:
  composition: Bands
  grid: Full-width horizontal bands of different heights and grounds. Content runs left to right inside each band. A loop line is drawn along the left edge and through the bands.
  density: balanced
  radius: 4px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Short, mechanical, like a departure board flip. All off under reduced motion.", durationMs: 200 }
components:
  departure-row:
    kind: table-row
    purpose: One session in the weekly schedule
    look: A full-width strip with day in large display type, time, centre name, and a round stop marker on the loop line. Rows differ in height by how many places are free.
    fill: white
    text: ink
    border: ink
    states: { hover: "Yellow stop marker fills", focus: "3px magenta outline offset 2px", empty: "Full: marker hollow, label says Waiting list" }
  loop-line:
    kind: decoration
    purpose: Thread connecting the bands and the three centres
    look: A 6px magenta line with round stops and a small arrowhead, turning back on itself at the page end.
    fill: magenta
  sign-up-button:
    kind: button
    purpose: Main action, go to registration
    look: Magenta rectangle with white 700 display text, like a bus stop sign, with a right arrow.
    fill: magenta
    text: white
    states: { hover: "Ink fill", focus: "3px ink outline plus 2px yellow ring", disabled: "Plum fill at reduced strength" }
  registration-ticket:
    kind: form
    purpose: Register a child
    look: White ticket with a perforated notch at each side, big labelled fields, one per line.
    fill: white
    text: ink
    border: ink
    states: { focus: "Field gets 3px magenta outline", error: "Plum text message under the field with a bold prefix, not colour alone" }
  kid-card:
    kind: card
    purpose: A thing children make, with a plain-words explanation
    look: Sizes differ, one large, set with a small code block next to what it does.
    fill: signal
    text: ink
    states: { focus: "3px ink outline" }
signatures:
  - A magenta loop line with round stops runs through the bands and the three centres are the stops on it
  - The weekly schedule is a departure board of strips, with stop-sign style day labels
  - Bands change ground in turn - pale pink, yellow, ink, mint - each a different height
  - The registration form is a ticket with notches
avoid:
  - Left headline with a mockup on the right
  - Row of three equal icon cards
  - Purple or blue gradients and glowing blobs
  - Cartoon robots, pixel fonts and rainbow confetti
  - Jargon without a plain-words gloss
---

## Rationale

Parents need three answers fast: what will my child do, when and where, how do I register. The bus route metaphor answers "when and where" with something every neighbourhood already understands, and it needs little language. The primary object is the weekly schedule, a sequence, so it fills the first band as a departure board of real sessions along a loop line. The headline is a small label over it. Bands let each topic have its own ground and height, and hold the plain-words rules: short sentences, numerals, no idioms.

Contrast: ink on paper is above 12:1, white on magenta above 6:1. Mobile keeps bands as bands with the loop line along the left edge.
