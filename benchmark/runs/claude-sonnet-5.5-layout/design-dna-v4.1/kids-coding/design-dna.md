---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience:
    - Parents deciding whether to register a child, often non-technical and often reading in a second language
    - Children aged 8 to 12 looking over a parent's shoulder
  personality:
    - neighbourly
    - hands-on
    - patient
    - mischievous
    - plainspoken
direction:
  name: Notice Board Line
  concept: The site is the flyer pinned to a community centre notice board, photocopied in magenta ink on pale pink paper, with a transit-line map where the three centres are the stops of one looping line. It comes from the place the club lives (church halls, rec centres, bus stops) rather than from tech.
  references:
    - Photocopied community-centre flyers with tear-off tabs
    - City transit line maps and bus-stop signs
    - Index cards pinned to a cork board
  seed:
    total: 96
    source: Place and culture
    ground: Light
    hue: 312
    type: Grotesk or neo-grotesk sans
    font: Bricolage Grotesque
  explored:
    - name: Lab Notebook
      reason: Graph-paper and pencil feel suited a coding club, but it is the default look of every kids-tech site and reads as school homework to children.
    - name: Arcade Cabinet
      reason: Dark, saturated game styling would excite kids but strains second-language parents, and the glow aesthetic fails the neighbourly, free-and-local tone.
typography:
  display: { family: Bricolage Grotesque, fallback: "Arial Black, sans-serif", weights: [600, 800], usage: Headlines, stop names, big numbers }
  body: { family: Instrument Sans, fallback: "Arial, sans-serif", weights: [400, 600], usage: All running text, forms, labels at 18px }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#fbeef7", role: Page background, pale magenta paper }
    card: { value: "#fffafd", role: Pinned cards and form }
    ink: { value: "#2b1029", role: Body text and rules }
    soft-ink: { value: "#6a4a66", role: Secondary text }
    magenta: { value: "#b3107f", role: Main action and the loop line }
    stop-green: { value: "#0d6b4f", role: Free tag and confirmation }
    highlighter: { value: "#ffd84a", role: Marker highlight behind key words }
  roles:
    background: paper
    surface: card
    text: ink
    muted: soft-ink
    accent: magenta
    success: stop-green
    highlight: highlighter
layout:
  grid: 12-column, deliberately off-square; cards pinned at slight angles on desktop, single column on phones with the line running down the left edge
  density: balanced
  radius: 6px
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: Small and physical - a card settles onto the board, the line draws once; all disabled under reduced motion, durationMs: 400 }
components:
  loop-line:
    kind: nav
    purpose: Schedule shown as one looping transit line with the three centres as stops
    look: A thick magenta rounded line that loops back on itself, with white circular stops, each labelled with centre name, day and time in a pinned card.
    fill: card
    text: ink
    border: magenta
    states:
      hover: Stop circle fills magenta
      focus: 3px ink outline offset 3px around the stop link
  pin-card:
    kind: card
    purpose: A step of what kids do, as an index card with a pin
    look: Off-white card with a hard 2px ink border, a round pin at the top, slightly rotated, with a big step number in display type. Sizes vary between cards.
    fill: card
    text: ink
    border: ink
    states:
      hover: Straightens to 0 degrees
      focus: 3px magenta outline
  register-button:
    kind: button
    purpose: Main action, register a child
    look: Magenta block with white 700 text, 2px ink border and a hard offset shadow in ink, like a stamped label.
    fill: magenta
    text: card
    border: ink
    states:
      hover: Shadow shrinks, button moves 2px
      focus: 3px ink outline plus yellow ring
      disabled: Soft ink fill
  tear-off-form:
    kind: input
    purpose: Registration form styled as the flyer with a tear-off tab
    look: Card with dashed top cut line, large 18px labels above each field, 2px ink bordered inputs at least 48px tall.
    fill: card
    text: ink
    border: ink
    states:
      focus: 3px magenta outline
      error: Message in magenta with an icon, never colour alone
signatures:
  - The schedule is a looping transit line map where Loop Club's three centres are the stops, drawn in SVG and visible beside the hero
  - Hero headline has a yellow marker highlight behind the key word and sits on a pinned flyer with a tear-off tab strip carrying the free sign-up facts
  - Activity steps are pinned index cards of different sizes and slight tilts, not a row of equal cards
avoid:
  - Purple or blue gradients, glow, glassmorphism
  - Three equal feature cards with icons in a row
  - Stock photos of children at laptops
  - Code-matrix, binary or pixel-font clichés
  - Idioms and jargon in copy; short plain sentences only
---

## Rationale

Loop Club lives in church halls and rec centres, so the design borrows from what hangs on their walls: photocopied flyers and bus-stop maps. Parents who read in a second language get short sentences, 18px text, high contrast ink on pale paper, and a schedule they can read like a bus route without parsing a table. Kids get tilted cards, a marker highlight and a stamped button. Magenta comes from the seeded hue 312 and is kept to the action and the line so the one main action is always obvious.
