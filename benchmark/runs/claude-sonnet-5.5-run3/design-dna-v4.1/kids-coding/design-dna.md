---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience:
    - Parents and carers, often non-technical, some reading in a second language
    - Children aged 8 to 12 looking over a shoulder
  personality:
    - Neighbourly
    - Plainspoken
    - Hands-on
    - Cheerfully homemade
direction:
  name: Notice Board
  concept: Every community centre has a corridor notice board with a hand-lettered club flyer, pinned timetables and tear-off tabs. Loop Club looks like the best flyer on that board - pinned paper on a pale magenta wall, a bus-departure style timetable, tear-off registration tabs - and a single looping string runs through the page like the loop in code.
  references:
    - Community centre corridor notice boards
    - Bus stop departure timetables
    - Tear-off phone-number flyers
  seed: { total: 96, source: Place and culture, ground: Light, hue: 312, type: Grotesk or neo-grotesk sans, font: Bricolage Grotesque }
  explored:
    - { name: Lab Notebook, reason: "Printed-artifact direction on cream grid paper was too quiet and read as school homework for kids who want fun." }
    - { name: Arcade Cabinet, reason: "Dark ground with neon failed readability for tired parents on phones and for second-language readers." }
typography:
  display: { family: Bricolage Grotesque, fallback: "system-ui, sans-serif", weights: [700, 800], usage: Headlines, centre names, big numbers }
  body: { family: Atkinson Hyperlegible, fallback: "system-ui, sans-serif", weights: [400, 700], usage: All running text, forms, timetable }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    wall: { value: "#fbeef6", role: Page background, the pale magenta notice-board wall }
    paper: { value: "#ffffff", role: Pinned paper surfaces }
    ink: { value: "#2a1030", role: Body text }
    ink-soft: { value: "#5e4466", role: Secondary text }
    magenta: { value: "#b0147d", role: Main action and the loop string }
    marigold: { value: "#ffc83d", role: Highlighter, tape, tab backgrounds }
    pine: { value: "#0d5c4d", role: Confirmation and free badge }
  roles:
    background: wall
    surface: paper
    text: ink
    muted: ink-soft
    accent: magenta
    highlight: marigold
    success: pine
layout:
  grid: 12-column, slightly rotated paper sheets overlapping on a wall; single column on phones
  density: balanced
  radius: 6px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Paper settles into place; the loop string draws on scroll; all disabled under reduced motion", durationMs: 400 }
components:
  pinned-sheet:
    kind: card
    purpose: Holds each content block as paper pinned to the wall
    look: White paper, 6px radius, hard offset shadow, a marigold tape strip across the top edge, rotated 0 to 1.2 degrees, varying widths.
    fill: paper
    text: ink
    border: ink
    states: { hover: "Straightens to 0 degrees", focus: "Not interactive; inner links carry the focus ring" }
  departure-board:
    kind: table
    purpose: The weekly schedule for the three centres
    look: Ink-dark rows are avoided; instead paper rows with big display-font day and time, centre name and a seats-left chip, ruled like a bus timetable.
    fill: paper
    text: ink
    border: ink
    states: { focus: "Row action link gets a 3px magenta outline with offset", empty: "Shows Full - join the waiting list" }
  register-button:
    kind: button
    purpose: Primary action to register a child
    look: Magenta fill, white bold text, 6px radius, 2px ink border, hard ink offset shadow, minimum 52px tall.
    fill: magenta
    text: paper
    border: ink
    states: { hover: "Shadow collapses, button moves 3px", focus: "3px ink outline plus marigold halo", disabled: "Faded with no shadow" }
  tear-off-tab:
    kind: input
    purpose: Registration form fields drawn as the tear-off tabs on a flyer
    look: Paper field with 2px ink border, label above in bold, dashed cut line between fields, 52px tall, 18px text.
    fill: paper
    text: ink
    border: ink
    states: { focus: "3px magenta outline with marigold fill behind the label", error: "Pine is not used; error text in magenta with a written message" }
signatures:
  - The loop string - one magenta line that loops through the page between sections like a code loop, drawn on scroll.
  - Content blocks as slightly rotated paper sheets pinned with marigold tape on a pale magenta wall.
  - The schedule styled as a bus-stop departure board with big day and time numerals per centre.
  - Registration form as tear-off tabs with dashed cut lines.
avoid:
  - Centered hero with two buttons and a device screenshot
  - Row of three identical feature cards with icons
  - Purple or blue gradients and glowing blobs
  - Stock photos of children at laptops
  - Jargon such as "algorithm" or "syntax" without a plain explanation
---

## Rationale

Parents meet clubs like this on a notice board, and many read in a second language, so the page borrows that familiar, plain, local form: big readable times, short sentences, one clear action. The seed gave Place and culture, a light magenta-tinted ground and a grotesk. Bricolage Grotesque has the lively, slightly odd shapes kids enjoy while staying clear, and Atkinson Hyperlegible keeps body text unambiguous for non-native readers. Magenta on pale wall passes AA for text and buttons, and marigold is used only as a highlight behind ink text, never for text itself. The loop string ties the metaphor of a coding loop to the physical string of a notice board.
