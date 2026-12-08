---
version: 1
product:
  name: Static Between Stations
  summary: An independent ghost-story fiction podcast told as found late-night radio broadcasts, with an episode player, cast credits and a small run of cassette tapes.
  audience: ["Adults who like slow, unsettling fiction over gore", "Late-night listeners on a phone or headphones", "Collectors of physical media"]
  personality: [hushed, patient, analogue, wrong-feeling]
direction:
  name: Pilot Lamp
  concept: The only light in a dark room is the radio dial. The whole page is a red-lit tuning band; episodes are stations you tune to along a frequency scale, and the amber needle is the one warm thing on the page. Bands (full-width strata) are literal radio bands, each a different height and density.
  references: ["Hallicrafters and Zenith dial faces", "Station log books", "Cassette J-cards", "Darkroom safelight"]
  seed: { total: 263, source: "Nature and light", ground: "Color field", hue: 11, type: "Slab serif or monospace", font: "JetBrains Mono", composition: "Bands" }
  explored:
    - { name: "Dead Air", reason: "Dark ink-black ground with type-only poster; lost because it ignores the seed and reads as every horror site." }
    - { name: "Station Log", reason: "Pale paper index of typed log rows; legible but loses the light concept and the glowing-dial memory." }
typography:
  display: { family: "JetBrains Mono", fallback: "ui-monospace, monospace", weights: [500, 800], usage: "Title, frequencies, episode numbers, labels" }
  body: { family: "Newsreader", fallback: "Georgia, serif", weights: [400, 500], usage: "Descriptions and credits at 18px" }
  mono: { family: "JetBrains Mono", fallback: "ui-monospace, monospace", weights: [400] }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: dark
  palette:
    pilot-red: { value: "#9e2318", role: "Main color field" }
    lamp-black: { value: "#3a0a06", role: "Deep bands and surfaces" }
    paper: { value: "#f7e8d9", role: "Text, cassette band ground" }
    dial-amber: { value: "#ffc266", role: "Needle, active station, buttons" }
    ember: { value: "#f0bfae", role: "Muted text" }
  roles:
    background: pilot-red
    surface: lamp-black
    text: paper
    muted: ember
    accent: dial-amber
layout:
  composition: Bands
  grid: "Full-width horizontal strata of differing height; content runs left to right along each band; no centered container."
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 48, 96] }
motion: { style: "Needle glides to the tuned station; static fades as signal locks", durationMs: 600 }
components:
  tuning-dial:
    kind: nav
    purpose: Episode selection along a frequency scale
    look: Full-width scale of tick marks with episode frequencies; an amber needle with glow marks the tuned station.
    fill: lamp-black
    text: paper
    border: dial-amber
    states: { hover: "Tick brightens to amber", focus: "3px amber outline offset 3px", active: "Needle sits on it" }
  transmit-button:
    kind: button
    purpose: Play and pause the tuned broadcast
    look: Square amber block with mono uppercase label.
    fill: dial-amber
    text: lamp-black
    states: { hover: "Paper fill", focus: "3px paper outline offset 3px", disabled: "50% opacity" }
  log-row:
    kind: link
    purpose: Episode list entry
    look: Ruled row with frequency, title, runtime; heavier rows for the newest episodes.
    text: paper
    border: ember
    states: { hover: "Row fills lamp-black", focus: "3px amber outline inset" }
  tape-spec:
    kind: card
    purpose: Cassette product with order action
    look: CSS-drawn cassette on a paper band with a typed spec list.
    fill: paper
    text: lamp-black
    states: { focus: "Order button shows amber outline" }
signatures:
  - "Amber needle on a ruled frequency scale in the first band; tuning it changes the episode and fades the static"
  - "Page strata are radio bands labelled in the left margin (FM, AM, SW) at different heights"
  - "Pilot-lamp glow: amber light bleeding only around the needle and active elements"
  - "Cassette drawn in pure CSS on a paper band, the one light stratum"
avoid:
  - "Black, blood-drip or fog horror cliches"
  - "Centered hero with two buttons"
  - "Row of equal cards"
  - "Purple or blue gradients"
---

## Rationale

Nature and light, read as the one lit thing at night: a radio dial's pilot lamp. The seeded red color field becomes a safelight-red room; amber is the glow. Monospace display type matches broadcast logs and frequencies. The primary object is the episode list, a sequence, so it becomes a tuning axis in the first band, followed by a player band, a log index, a cast band and a light tape band. Body text is cream on red at about 6.9:1.
