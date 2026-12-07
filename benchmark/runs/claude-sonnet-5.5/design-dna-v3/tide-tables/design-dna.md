---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather launch windows for people who fish from small open boats along rocky coasts.
  audience:
    - Small-boat fishers checking a phone before dawn with cold or wet hands
  personality: [unhurried, plainspoken, weathered, trustworthy]
direction:
  name: Pocket Tide Table
  concept: A printed harbour tide-table booklet, the kind kept in a coat pocket and annotated in pencil, rebuilt for a phone. Ruled columns, tabular figures, a serif that reads like almanac type, and one buoy-red ink for the word that matters.
  references: [Admiralty tide table booklets, harbour-office chalkboards, pencilled almanacs]
  seed: { total: 90, source: "6 Printed artifacts of the domain", ground: "0 Light", type: "0 Serif" }
  explored:
    - { name: Pre-dawn Instrument, reason: "Dark gauge-panel look is atmospheric but glare-prone in daylight on the water and reads like every marine app." }
    - { name: Signal Flag, reason: "Saturated colour field with flag blocks is memorable but tiring for a calm, trust-first donation-funded tool." }
typography:
  display: { family: Fraunces, fallback: "Georgia, serif", weights: [600, 800], usage: "Headlines and the verdict" }
  body: { family: Atkinson Hyperlegible, fallback: "system-ui, sans-serif", weights: [400, 700], usage: "UI and prose" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [500, 600], usage: "Times, heights, tide-table figures" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#f3eee1", role: "Page stock" }
    page: { value: "#fbf8ef", role: "Table and card surface" }
    ink: { value: "#14222c", role: "Text and rules" }
    slate: { value: "#4f5c66", role: "Secondary text" }
    buoy: { value: "#b3361d", role: "Stay-in and primary action" }
    kelp: { value: "#1b6a4e", role: "Go marks" }
  roles:
    background: paper
    surface: page
    text: ink
    muted: slate
    accent: buoy
    go: kelp
layout:
  grid: "Asymmetric 12-col; narrow ruled margin column of labels beside wide table columns"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 72] }
motion: { style: "Still, with a short ink-in on chart change", durationMs: 200 }
signatures:
  - Launch windows drawn as hatched bands on a ruled 24-hour tide curve, like a printed tide table plate
  - The 7-day outlook set as a ruled almanac table with tabular mono figures and a verdict word, not just a colour
  - The saved home harbour appears as a dog-eared pencil tag in the page corner
avoid:
  - Centered hero with two buttons and a screenshot
  - Blue-teal ocean gradients, waves, anchors and stock boat photography
  - Feature-card trio with icons
  - Colour-only status indicators
---

## Rationale

Users read this in the dark, wet-handed, deciding whether to put a boat in. A printed tide table is already the trusted object in their world: dense, ruled, honest. Light paper stock with near-black ink gives maximum legibility; the one red ink is reserved for "stay in" and the main action. Verdicts are always words plus marks. Targets are 48px or more. Two retired fishers built it, so the voice is plain and unhurried, with no ads and no upsell.
