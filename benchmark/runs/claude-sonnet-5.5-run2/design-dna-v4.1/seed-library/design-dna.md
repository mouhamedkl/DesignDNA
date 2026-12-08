---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library inside a public library branch where members borrow heirloom seeds in spring and return saved seeds in autumn.
  audience: [First-time home gardeners, Experienced gardeners and seed savers, Elderly volunteers and members who read slowly and at large sizes]
  personality: [Unhurried, Generous, Earthy, Plainspoken]
direction:
  name: First Leaf
  concept: The page is the colour of new growth in low spring light, a saturated yellow-green field. Paper seed envelopes lie on it in different sizes, stamped like a library card, and the borrow-grow-save-return cycle is drawn as one arc of the sun across the season. Everything is slab-set and hand-labelled, like the drawer of a seed catalogue.
  references: [Hand-stamped library date-due slips, Paper seed envelopes with pencilled labels, Low sun through young leaves in April]
  seed: { total: 158, source: Nature and light, ground: Color field, hue: 86, type: Slab serif or monospace, font: Zilla Slab }
  explored:
    - { name: Drawer Catalogue, reason: "Light cream card-catalogue with typewriter mono; the most expected library look, and fine type but less memorable than a living colour field." }
    - { name: Night Garden, reason: "Dark midnight ground with moon-calendar planting; atmospheric, but low-light reading is hard for elderly users and it misreads a sunny daytime community service." }
typography:
  display: { family: Zilla Slab, fallback: "Georgia, serif", weights: [500, 700], usage: "Headlines, seed names, big numerals" }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All running text, at 19px base for easy reading" }
  mono: { family: DM Mono, fallback: "monospace", weights: [400, 500], usage: "Stamped labels, dates, stock counts" }
  scale: { base: 19, ratio: 1.25 }
color:
  mode: light
  palette:
    new-leaf: { value: "#c2d935", role: "Page field" }
    envelope: { value: "#f8f4e1", role: "Paper surface for seed envelopes" }
    soil: { value: "#1d2711", role: "Text and dark sections" }
    moss: { value: "#3b4a1a", role: "Secondary text" }
    rust: { value: "#8a2f0f", role: "Stamp ink and links" }
    sun: { value: "#f2b632", role: "Highlight on dark ground only" }
  roles:
    background: new-leaf
    surface: envelope
    text: soil
    muted: moss
    accent: rust
    highlight: sun
layout:
  grid: "12-column, uneven: envelopes sit at varied widths and slight rotations; a single reading column at 62ch for prose"
  density: airy
  radius: "3px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, small: envelopes settle in on scroll, a sun dot travels the season arc; all off under reduced motion", durationMs: 500 }
components:
  seed-envelope:
    kind: card
    purpose: One variety in this season's stock
    look: "Cream paper rectangle with a folded flap notch at top, variety name in Zilla Slab, a pencilled-style Latin name, a rust stamped stock status. Sizes vary by how many packets remain."
    fill: envelope
    text: soil
    border: soil
    states: { hover: "Lifts 4px, shadow deepens", focus: "3px soil outline with 3px sun offset ring", empty: "Stamp reads BORROWED OUT and envelope is flat" }
  borrow-button:
    kind: button
    purpose: Main action, join and borrow
    look: "Solid soil rectangle, envelope-coloured text, 20px Zilla Slab bold, minimum 56px tall, with an arrow."
    fill: soil
    text: envelope
    border: soil
    states: { hover: "Fill shifts to moss", focus: "4px rust outline offset 3px", active: "Presses down 2px" }
  season-arc:
    kind: diagram
    purpose: Shows borrow, grow, save, return as the sun's path across the year
    look: "Large SVG arc on the field, four labelled stops with dated stamps, a sun disc marking the present stage."
    text: soil
  filter-tab:
    kind: tab
    purpose: Filter stock by difficulty or type
    look: "Pill-less rectangular toggle with 2px soil border; selected state is solid soil with envelope text; 48px tall."
    fill: envelope
    text: soil
    border: soil
    states: { hover: "Underline in rust", focus: "4px rust outline", selected: "Solid soil fill" }
  swap-ticket:
    kind: card
    purpose: Next seed-swap date
    look: "Perforated ticket stub, date in huge Zilla Slab numerals, rust stamp, on the dark soil section."
    fill: soil
    text: envelope
    border: sun
signatures:
  - "Stock listed as paper seed envelopes of different widths, each with a folded flap, a rust rubber-stamp status and a slight rotation"
  - "The borrow, grow, save, return cycle drawn as a single sun arc across the page with a dated stop for each stage"
  - "A library date-due slip, stamped in rust mono, that carries the dates for returning seeds"
avoid:
  - "Purple or blue gradients and glass cards"
  - "Row of three identical feature cards with icons"
  - "Centered hero with stock photo of hands in soil"
  - "Pastel sage and cream wellness-brand palette"
  - "Inter or system fonts for everything"
  - "Light grey low-contrast text"
---

## Rationale

The seed pointed to Nature and light, a colour field and a slab face. That suits a seed library: the field is new growth, the slab serif feels like library stamps and seed catalogues. Dark soil text on the chartreuse field is above 10:1, so it stays readable for older members. Body text is 19px in Atkinson Hyperlegible, designed for low-vision readers. The envelopes vary in size so the stock list reads as a drawer of real things, not a grid of cards. The season arc explains the one thing first-timers need to grasp: you borrow in spring and give back in autumn.
