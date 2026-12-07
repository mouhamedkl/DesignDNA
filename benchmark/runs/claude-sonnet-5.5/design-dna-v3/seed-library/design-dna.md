---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring and return saved seeds in autumn.
  audience: ["Home gardeners of all ages", "First-time growers", "Elderly volunteers and members"]
  personality: ["Unhurried", "Generous", "Plainspoken", "Sun-warmed"]
direction:
  name: Late Light Catalogue
  concept: The low gold light of a September afternoon on a seed-saving table, filtered through the language of the old library card catalogue. The page is a marigold field; every variety is a typed index card; the borrowing year is drawn as the sun's arc across the sky.
  references: ["Library card catalogues and date-due stamps", "Seed packets and garden-shed labels", "The sun's path across the seasons"]
  seed: { total: 158, source: "Nature and light (4)", ground: "Color field (2)", type: "Slab serif or monospace (3)" }
  explored:
    - { name: "Paper Packet", reason: "Light kraft ground with illustrated seed-packet art; sweet but drifts toward generic farmers-market craft, and illustration cannot be sourced here." }
    - { name: "Dewey Night Shelf", reason: "Dark deep-green ground and brass spine labels; moody, and low-light reading is a poor fit for elderly members in daylight settings." }
typography:
  display: { family: "Zilla Slab", fallback: "Rockwell, Georgia, serif", weights: [500, 700], usage: "Headlines, variety names" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, system-ui, sans-serif", weights: [400, 700], usage: "All reading text, 18px base" }
  mono: { family: "IBM Plex Mono", fallback: "Courier New, monospace", weights: [400, 500], usage: "Catalogue numbers, stamps, card fields" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    marigold: { value: "#f2b230", role: "Page ground" }
    cream: { value: "#fbf3dc", role: "Index cards and surfaces" }
    ink: { value: "#1e2a14", role: "Text" }
    bark: { value: "#3f3510", role: "Muted text on marigold" }
    leaf: { value: "#2b4a22", role: "Deep green section field" }
    tomato: { value: "#a82a16", role: "Stamp and accent on cream" }
  roles:
    background: marigold
    surface: cream
    text: ink
    muted: bark
    accent: tomato
    deep: leaf
layout:
  grid: "12 columns, deliberately broken by tilted cards that overhang the column edge"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, small: cards settle when filtered; sun marker drifts once", durationMs: 300 }
signatures:
  - "Every seed variety is a typed library index card with a catalogue number, fields, and a red date-due stamp reading RETURN BY OCT."
  - "The borrowing year is drawn as a sun arc across the sky, with Borrow, Grow and Return as three sun positions."
  - "Packets left on each card shown as a row of filled and empty seed dots, not a number alone."
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Three icon feature cards in a row"
  - "Stock leaf and sprout icons, green gradient blobs"
  - "Inter or system fonts everywhere"
  - "Pastel wellness palette"
---

## Rationale

Seed 158 gave nature and light, a colour-field ground and slab type. Marigold is the colour of late-season light and of squash blossom, and ink on it clears 8:1, which matters for elderly readers. Slab serif reads as library stamps and typewritten cards; Atkinson Hyperlegible keeps body text easy for low vision. The catalogue-card device explains the lending model without a word of instruction: you take a card, you owe a return.

Rounds of sections alternate marigold, cream and deep leaf so the page is not one width and one mood. Tomato is used only on cream, where it passes contrast.
