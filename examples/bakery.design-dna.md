---
version: 1
product:
  name: Crumb & Hearth
  summary: Pre-order site for a small neighborhood sourdough bakery that bakes in limited daily batches.
  audience:
    - Regulars who order on their phone the night before
    - Neighbors discovering the bakery for the first time
  personality: [warm, unhurried, handmade, honest]
direction:
  name: Flour-Dusted Ledger
  concept: >
    The site reads like the bakery's own chalkboard and order book: handwritten-feeling
    display type, ruled paper lines, and daily batch counts shown like tally marks.
  references:
    - Hand-lettered chalkboard menus
    - Old ruled order books
  explored:
    - name: Glossy food magazine
      reason: Big hero photography made it feel like a chain, not a two-person bakery.
    - name: Minimal Scandinavian
      reason: Too cold for a product whose whole pitch is warmth and craft.
typography:
  display:
    family: Fraunces
    fallback: Georgia, serif
    weights: [600, 800]
    usage: Headlines and batch counts, set large with soft optical size.
  body:
    family: Atkinson Hyperlegible
    fallback: system-ui, sans-serif
    weights: [400, 700]
  scale:
    base: 17
    ratio: 1.333
color:
  mode: light
  palette:
    flour: { value: "#f6f0e4", role: Page background, like unbleached paper }
    crust: { value: "#fffaf1", role: Cards and order slips }
    char: { value: "#2b2118", role: Body text }
    ash: { value: "#6b5d4f", role: Secondary text }
    ember: { value: "#b4441c", role: Calls to action and sold-out marks }
  roles:
    background: flour
    surface: crust
    text: char
    muted: ash
    accent: ember
layout:
  grid:
    columns: 6
    gutter: 20
    margin: 32
    maxWidth: 640
    mobile: { columns: 2, gutter: 12, margin: 20 }
    notes: One narrow column with a ruled left margin, like a notebook page; prices hang in the margin.
  density: airy
  radius: 2px
  spacing:
    base: 4
    scale: [4, 8, 12, 20, 32, 52, 84]
    section: [52, 84]
  navigation:
    pattern: index
    mobile: menu
    items: [Today's bakes, Order, Visit]
    sticky: false
    notes: The day's bake list is the navigation; a small menu holds the rest on phones.
motion:
  style: Almost none; a slow fade when today's batch count changes.
  durationMs: 400
components:
  order-button:
    kind: button
    purpose: Reserve a loaf for tomorrow; the only filled button on any screen.
    look: Ember fill, crust text, 2px corners, Atkinson Hyperlegible 700, full width on phones.
    fill: ember
    text: crust
    states:
      hover: Fill darkens toward char.
      focus: 2px char outline, offset 3px, like a pencil circle.
      disabled: Stamped "Sold out" in ember on flour, no fill.
    avoid:
      - Pill shapes or drop shadows.
  batch-counter:
    kind: indicator
    purpose: Loaves left in today's batch.
    look: Tally marks drawn in char, crossed through in ember as loaves sell, with the number in Fraunces beside them.
    text: char
    do:
      - Announce the number to screen readers; the tally marks are decoration.
  order-slip:
    kind: card
    purpose: Order summary before checkout.
    look: Crust paper slip with a torn top edge, ruled lines in flour, item names in Atkinson, total in Fraunces.
    fill: crust
    text: char
    avoid:
      - Rounded corners or a floating shadow.
signatures:
  - Daily batch counts shown as tally marks that fill as loaves sell.
  - Order summary styled as a torn receipt slip.
  - Ruled notebook lines behind long text.
avoid:
  - Full-bleed stock photo hero with centered headline.
  - Three-column feature card grid.
  - Purple-to-blue gradients.
---

# Crumb & Hearth Design DNA

## Rationale

The bakery sells scarcity and care: there are only so many loaves a day. The order-book
direction makes that scarcity visible (tally marks, sold-out stamps) and keeps the tone
personal. A single narrow column suits people ordering on a phone at night.
