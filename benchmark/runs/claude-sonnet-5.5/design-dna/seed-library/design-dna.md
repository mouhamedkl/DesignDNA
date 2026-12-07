---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring and return saved seeds in autumn.
  audience: ["First-time home gardeners", "Experienced growers and seed savers", "Elderly volunteers and older members"]
  personality: ["unhurried", "well-thumbed", "neighbourly", "plainspoken"]
direction:
  name: The Card Catalogue
  concept: The site is the library's old card-catalogue drawer, filled with seed envelopes. Every variety is an index card with a tab, a typed entry and a due-date slip. Borrowing is literally library borrowing, so the visual language is the one every visitor already knows.
  references: ["Library due-date stamps and book-pocket slips", "Kraft seed envelopes with hand-written labels", "Dewey-decimal drawer labels"]
  explored:
    - { name: Garden Almanac, reason: "Dense woodcut-and-column almanac. Charming but too busy for first-timers and small-print for older readers." }
    - { name: Botanical Plate, reason: "Large illustrated specimens on dark green. Needs commissioned illustration and drifts toward the generic organic-brand look." }
typography:
  display: { family: Fraunces, fallback: Georgia, weights: [600, 800], usage: "Headings and variety names" }
  body: { family: Atkinson Hyperlegible, fallback: Verdana, weights: [400, 700], usage: "All reading text, 18px base" }
  mono: { family: Courier Prime, fallback: "Courier New", weights: [400, 700], usage: "Typed catalogue entries, stamps and dates" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#f3ead6", role: "page, aged card stock" }
    card: { value: "#fbf6ea", role: "index cards" }
    ink: { value: "#262016", role: "text" }
    faded: { value: "#5b5140", role: "secondary text" }
    stamp-red: { value: "#a52f17", role: "accent, due-date stamps, links" }
    leaf: { value: "#2d5a35", role: "second accent, buttons" }
    kraft: { value: "#d6b583", role: "envelopes, tabs" }
  roles: { background: paper, surface: card, text: ink, muted: faded, accent: stamp-red, action: leaf, tab: kraft }
layout:
  grid: "12-column with deliberate offset; cards are slightly rotated and stack like a drawer"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Cards lift on hover; no scroll animation; respects reduced motion", durationMs: 160 }
signatures:
  - "Each variety is an index card with a kraft tab, a typed Courier entry and a ruled-line body"
  - "Borrowing steps shown as a due-date slip stamped in red ink with real season dates"
  - "Seed-swap invitation as a ticket stub with a perforated edge"
  - "Drawer-label section headings with catalogue numbers"
avoid:
  - "Centered hero with two buttons and a stock photo"
  - "Three icon feature cards in a row"
  - "Green gradients, leaf clip-art and glassmorphism"
  - "Light grey small text"
---

## Rationale

A seed library is a library first. Borrowing seeds with a card and a due date is the idea first-timers must grasp, so the interface uses the format they already trust. Large 18px Atkinson Hyperlegible text, high contrast, and visible focus serve older members and volunteers. Warm paper and ink make it feel handled and communal, not a shop.
