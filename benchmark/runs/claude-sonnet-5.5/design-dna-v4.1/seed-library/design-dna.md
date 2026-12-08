---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring and return saved seeds in autumn.
  audience: ["Home gardeners of all ages, many first-timers", "Elderly volunteers who read the page at the desk and print it"]
  personality: [unhurried, generous, sun-warmed, plainspoken, hands-in-soil]
direction:
  name: Low Sun Ledger
  concept: The page is a field in late-afternoon light. The whole ground is a strong yellow-green, the colour of young leaves with the sun behind them. Seeds are shown as paper packets laid on that field, each with a flap, a catalogue number and a sowing-time stamp. The year is drawn as a single sun arc from the spring borrow to the autumn return, so the loan cycle is understood at a glance.
  references: ["Hand-labelled seed envelopes", "Library catalogue drawers", "Afternoon light through leaves"]
  seed: { total: 158, source: Nature and light, ground: Color field, hue: 86, type: Slab serif or monospace, font: Zilla Slab }
  explored:
    - { name: Card Catalogue, reason: "Dark wood-drawer ground with typewriter type was moody, but low-contrast brass text is hard for older eyes and it dropped the seeded colour field." }
    - { name: Swap Table Poster, reason: "Loud hand-printed community poster in rounded display type was fun, but it shouted equally everywhere and hid the borrow-and-return steps." }
typography:
  display: { family: Zilla Slab, fallback: "Rockwell, Georgia, serif", weights: [500, 700], usage: "Headlines, packet names, step numbers" }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All running text, 18px base, for legibility at low vision" }
  mono: { family: DM Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Catalogue numbers, dates, sowing stamps" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    leaf-field: { value: "#8fce3b", role: "Main page ground, strong yellow-green" }
    paper: { value: "#f6f3df", role: "Seed packets and panels" }
    soil-ink: { value: "#17230a", role: "Text and rules" }
    moss: { value: "#2f4a12", role: "Muted text and dark bands" }
    tomato-seed: { value: "#8e2b12", role: "Accent, links, primary action" }
    sun-yolk: { value: "#f2c230", role: "Sun arc and highlights" }
  roles:
    background: leaf-field
    surface: paper
    text: soil-ink
    muted: moss
    accent: tomato-seed
    highlight: sun-yolk
layout:
  grid: "12-column grid with a left reading column; packets are staggered and differ in width, rotated at most 1.5 degrees"
  density: airy
  radius: "2px, packet flaps are cut triangles"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, small: packets lift 4px on hover, sun marker eases along the arc once on load; all off for reduced motion", durationMs: 240 }
components:
  seed-packet:
    kind: card
    purpose: One variety in stock this season
    look: Paper envelope with a triangular flap cut at the top, a mono catalogue number, a Zilla Slab variety name, a one-line growing note and a stock stamp. Widths vary by how rare the variety is.
    fill: paper
    text: soil-ink
    border: soil-ink
    states: { hover: "Lifts 4px with a harder shadow", focus: "3px tomato-seed outline offset 3px", empty: "Stamp reads Out until autumn and the packet is dashed" }
  sun-arc:
    kind: diagram
    purpose: Shows borrow in spring, grow in summer, return in autumn
    look: A half-circle arc in sun-yolk over a soil-ink baseline with three labelled stops and a sun disc.
    fill: paper
    text: soil-ink
    states: { focus: "Stops are not interactive; the list below carries the same text" }
  primary-button:
    kind: button
    purpose: Join the library, reserve a swap place
    look: Tomato-seed block with paper text, 56px tall, square corners, hard offset shadow in soil-ink.
    fill: tomato-seed
    text: paper
    border: soil-ink
    states: { hover: "Shadow collapses and button shifts 3px", focus: "3px soil-ink outline with 3px sun-yolk gap", disabled: "Moss fill, no shadow" }
  stock-filter:
    kind: tab
    purpose: Filter packets by type (vegetables, herbs, flowers)
    look: Row of paper pill-less tabs, selected one is soil-ink with paper text and an underline.
    fill: paper
    text: soil-ink
    border: soil-ink
    states: { hover: "Underline appears", focus: "3px tomato-seed outline", selected: "Soil-ink fill" }
  swap-ticket:
    kind: card
    purpose: Monthly seed-swap date and details
    look: A paper ticket with a perforated edge on the left holding the date in mono, details to the right.
    fill: paper
    text: soil-ink
    border: soil-ink
    states: { focus: "Link inside gets the tomato-seed outline" }
signatures:
  - "Stock shown as paper seed packets with cut flaps and catalogue numbers, in varied widths and a slight stagger rather than an equal grid"
  - "The year drawn as one sun arc, spring borrow to autumn return, placed in the first screen"
  - "A strong yellow-green page ground with hard soil-ink rules and offset shadows, like a print on leaf"
  - "Dates and stock counts set as mono rubber stamps"
avoid:
  - "Centered hero with two buttons and a stock photo"
  - "Row of equal feature cards with icons"
  - "Pastel sage-green wellness look and thin grey text"
  - "Gradients, glass, and leaf clip-art"
  - "Body text under 18px or low-contrast muted text"
---

## Rationale

The seed gave Nature and light, a colour field, yellow-green at hue 86 and a slab or mono display face. That suits a seed library: the green field is spring and growth, and Zilla Slab is sturdy, warm and legible like a hand-lettered label. The risk of a saturated ground is poor contrast, so every piece of text sits either directly on the field in near-black soil-ink (about 9:1) or on paper packets (about 15:1). Accent red is used only on paper or as a filled button.

The audience includes first-timers and older volunteers, so the base size is 18px, the body face is designed for low vision, steps are numbered plainly, and nothing is hidden behind hover. Packets vary in width so the stock list reads as a shelf of real envelopes, not a card grid.
