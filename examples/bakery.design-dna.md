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
  grid: Single narrow column (max 40rem) with a ruled left margin, like a notebook page.
  density: airy
  radius: 2px
  spacing:
    base: 4
    scale: [4, 8, 12, 20, 32, 52, 84]
motion:
  style: Almost none; a slow fade when today's batch count changes.
  durationMs: 400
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
