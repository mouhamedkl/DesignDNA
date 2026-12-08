---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring, return saved seeds in autumn, and meet at a monthly seed-swap.
  audience: [First-time home gardeners, Experienced gardeners and seed savers, Elderly volunteers and members reading on small or old screens]
  personality: [Sun-warmed, Generous, Unhurried, Plainspoken, Hand-labelled]
direction:
  name: Long Light
  concept: The page is a field in late-spring sun. The ground is a strong young-leaf green, the way light comes through new foliage, and everything printed on it is a paper seed packet or a stamped drawer label. A sun-arc drawn across the year carries the borrow-in-spring, return-in-autumn loop, so the whole lending cycle reads as one season of light rather than a process diagram.
  references: [Backlit leaves in April, Library card-catalogue drawer labels, Hand-lettered envelope seed packets]
  seed: { total: 158, source: Nature and light, ground: Color field, hue: 86, type: Slab serif or monospace, font: Zilla Slab }
  explored:
    - { name: Card Catalogue, reason: "Paper-and-drawer concept on a cream ground was warm but close to every heritage-food site; the seeded nature direction was more specific and the packets survive inside it." }
    - { name: Night Garden Ledger, reason: "Dark ground with glowing sun-and-moon planting calendar was striking but lower contrast and cold for first-timers and elderly readers." }
typography:
  display: { family: Zilla Slab, fallback: "Rockwell, Georgia, serif", weights: [500, 700], usage: Headlines, packet names, drawer labels }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 600], usage: All running text at 18px or larger }
  mono: { family: DM Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Stamped labels, dates, counts }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    leaf-light: { value: "#9cc43a", role: Page ground, the color field }
    packet-paper: { value: "#f6f0d8", role: Packets and panels }
    soil-ink: { value: "#1d2609", role: Body and headline text }
    moss-shade: { value: "#3d5314", role: Muted text on paper }
    tomato-stamp: { value: "#7a2410", role: Accent, stamps and primary action }
    sun-yolk: { value: "#f2c230", role: Sun arc and highlights }
  roles:
    background: leaf-light
    surface: packet-paper
    text: soil-ink
    muted: moss-shade
    accent: tomato-stamp
    highlight: sun-yolk
layout:
  grid: 12 columns, content max 1180px; packets break the grid with varied widths, spans and slight rotation
  density: balanced
  radius: 3px with clipped packet corners
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: Slow, gentle; sun marker eases along the arc once on view; none under reduced-motion, durationMs: 700 }
components:
  seed-packet:
    kind: card
    purpose: One variety in stock
    look: Cream envelope with a folded top flap, a drawn sun-yellow seed circle, variety name in Zilla Slab, a mono stamp for crop type and a plain-words ease line. Sizes vary by feature and rotation is under 1.5 degrees.
    fill: packet-paper
    text: soil-ink
    border: soil-ink
    states: { hover: "Lifts 4px, shadow deepens", focus: "3px tomato outline, 3px offset", empty: "Stamp reading Borrowed out, packet stays visible" }
  borrow-button:
    kind: button
    purpose: Main action, join and borrow
    look: Solid tomato slab with cream 20px semibold text, hard 3px soil shadow, minimum 56px tall.
    fill: tomato-stamp
    text: packet-paper
    states: { hover: "Shadow collapses, button presses down", focus: "3px yolk and 3px ink double outline", disabled: "Not used" }
  season-filter:
    kind: tab
    purpose: Filter stock by ease or crop
    look: Row of drawer-label tabs, mono caps on paper with ink border; the active one fills ink with cream text.
    fill: packet-paper
    text: soil-ink
    border: soil-ink
    states: { hover: "Fills yolk", focus: "3px tomato outline", active: "Ink fill" }
  sun-arc:
    kind: diagram
    purpose: Spring borrow, summer grow, autumn return
    look: A single yolk arc across the page with three labelled stops and a sun marker; text labels sit on paper plates, never directly on the arc.
    states: { reduced-motion: "Marker rests at its stop" }
  swap-ticket:
    kind: card
    purpose: Seed-swap invitation
    look: Perforated ticket stub in cream with mono date, big slab day, and tear line.
    fill: packet-paper
    text: soil-ink
    border: soil-ink
    states: { focus: "3px tomato outline" }
signatures:
  - Seed packets for each variety, in varied sizes and rotations, with a folded flap and drawn seed
  - A sun-arc across the year that holds the borrow, grow, return cycle
  - Stock listed with a plain-words ease label instead of jargon
  - Swap invitation styled as a perforated ticket stub
avoid:
  - Purple or blue gradients and glassmorphism
  - Rows of equal feature cards with icons
  - Stock photography of smiling gardeners
  - Inter, Fraunces or system fonts for display
  - Text under 16px or low-contrast grey text
---

## Rationale

The seed gave a color-field ground, so the page is a living green rather than the usual cream-and-sage seed-shop look. To keep it readable for elderly volunteers, all text sits on cream paper or in near-black soil ink, never on mid-tone green in small sizes. Zilla Slab has the sturdy, hand-labelled feel of a drawer label and reads clearly at large sizes; Public Sans keeps body copy plain at 18px. The sun-arc turns the seasonal lending loop into one picture first-timers can grasp in a glance. Packets vary in size so the stock list feels like a drawer opened, not a product grid.
