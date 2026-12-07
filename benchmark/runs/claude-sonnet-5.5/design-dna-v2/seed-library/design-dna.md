---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring and return saved seeds in autumn.
  audience: ["First-time home gardeners", "Experienced gardeners and seed savers", "Elderly volunteers and members who need large, clear type"]
  personality: ["Generous", "Patient", "Earthy", "Plainspoken"]
direction:
  name: Seed Colours
  concept: Heirloom seeds are astonishingly coloured (cranberry beans, speckled peas, violet corn). The page is dark, loamy soil and every item in stock is shown as a real-colour seed, so the catalogue reads as a tray of seeds held up to the light.
  references: ["Heirloom bean and corn colour variety", "Municipal library wayfinding panels", "Soil profile cross-sections"]
  explored:
    - { name: Branch Signage, reason: "Saturated wayfinding panels were strong but felt institutional and cold for first-timers." }
    - { name: Season Sky, reason: "Gradient skies by season drift toward the generic atmospheric gradient look and lose the seed itself." }
typography:
  display: { family: "Bricolage Grotesque", fallback: "Arial Black, sans-serif", weights: [700, 800], usage: "Headlines, seed names, big numerals" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All running text, designed for low-vision readers" }
  scale: { base: 19, ratio: 1.25 }
color:
  mode: dark
  palette:
    loam: { value: "#1c1713", role: "Page ground, dark soil" }
    humus: { value: "#2a221b", role: "Raised surface" }
    flour: { value: "#f2ece0", role: "Text" }
    clay: { value: "#c9bba6", role: "Muted text" }
    sprout: { value: "#b9e04c", role: "Accent, first leaf" }
    bean: { value: "#4b1f4e", role: "Autumn return panel, cranberry-bean violet" }
    squash: { value: "#e8a33a", role: "Secondary highlight" }
  roles:
    background: loam
    surface: humus
    text: flour
    muted: clay
    accent: sprout
    panel: bean
    highlight: squash
layout:
  grid: "12-column, deliberately broken: offset blocks, seed shapes overlapping section edges"
  density: airy
  radius: "999px for seeds and buttons, 14px for panels"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow settle, seeds drift into place once; fully off under reduced motion", durationMs: 600 }
signatures:
  - "Every stock item is drawn as a real-colour seed (bean, pea, flat, tiny) instead of a card icon, with copies left shown as a count beside it."
  - "A two-turn dial showing the year: borrow in spring, grow through summer, return in autumn."
  - "Sections change ground (soil, sprout green, bean violet) so the page moves through the growing year."
avoid:
  - "Cream paper backgrounds, serif italic accent words, ledger or catalogue-card concepts"
  - "Mono uppercase eyebrow labels, offset hard shadows, rubber stamps"
  - "Stock photography, leaf icons, three identical feature cards"
---

## Rationale

The audience ranges from nervous first-timers to elderly volunteers, so legibility comes first: Atkinson Hyperlegible at 19px base, very high contrast on dark loam, large targets. The seed itself is the one thing that is truly visually rich in this product, so it carries the identity instead of leaves or paper. Dark soil is the natural, unexpected ground for a garden site and makes seed colours glow. The year dial teaches the borrow-and-return loop in one glance.
