---
version: 1
product:
  name: Static Between Stations
  summary: An independent fiction podcast of ghost stories told as found late-night radio broadcasts, with in-browser listening, cast credits and a small run of cassettes.
  audience: ["Adults who like slow, unsettling stories over gore", "Listeners who play audio at night, alone, often with headphones"]
  personality: [unhurried, nocturnal, tactile, quietly wrong]
direction:
  name: Skywave
  concept: AM radio only carries far at night, when signals bounce off the ionosphere and strangers' stations arrive from places that should be out of range. The site is that sky - a deep green night field, a dial lit amber, arcs of signal skipping overhead - and each episode is a station you tune to.
  references: ["Ionospheric skip and night-time AM propagation", "Dial faces of 1950s tube radios", "Cassette J-cards"]
  seed: { total: 263, source: "Nature and light", ground: "Color field", type: "Slab serif or monospace" }
  explored:
    - { name: Found Tape, reason: "Printed-artifact concept on a paper ground; tactile but reads as a generic zine and loses the night-time listening mood." }
    - { name: Dead Air, reason: "Near-black broadcast-graphics direction; most obvious horror look, and the least distinct from other podcast sites." }
typography:
  display: { family: "Zilla Slab", fallback: "Rockwell, serif", weights: [500, 600, 700], usage: "Titles, episode names" }
  body: { family: "Source Serif 4", fallback: "Georgia, serif", weights: [400, 600], usage: "Prose" }
  mono: { family: "IBM Plex Mono", fallback: "monospace", weights: [400, 500], usage: "Frequencies, times, labels" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night-green: { value: "#06483f", role: "Page field" }
    deep-valve: { value: "#04332d", role: "Surface" }
    phosphor: { value: "#eaf4ee", role: "Text" }
    haze: { value: "#a9cfc2", role: "Muted text" }
    dial-amber: { value: "#f3c35a", role: "Accent, the lit dial" }
    inlay-paper: { value: "#efe6cf", role: "Cassette inlay card" }
  roles:
    background: night-green
    surface: deep-valve
    text: phosphor
    muted: haze
    accent: dial-amber
    paper: inlay-paper
layout:
  grid: "12 columns; dial scale runs as a horizontal rule that episodes hang from; hero deliberately off-axis"
  density: airy
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow drift of signal arcs and flickering static; all disabled under reduced motion", durationMs: 600 }
signatures:
  - "Episodes are stations on a frequency dial: kHz tick scale with the episode hanging from its number"
  - "Fixed bottom tuner bar with an amber needle that is also the player scrubber; tuning plays synthesized static"
  - "Skywave arcs bouncing off an ionosphere band in the hero"
  - "Cassettes drawn in CSS with a J-card inlay, sold as a numbered run"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Grey-on-black horror cliches: blood red, glitch text, skulls"
  - "Card grids with icons"
  - "Purple or blue gradients and glassmorphism"
---

## Rationale

Listeners arrive late at night, headphones on. A saturated green field with a single lit amber accent mimics a valve radio in a dark room and stays readable without being near-black. Slab and mono type borrow from dial faces and logbooks; the unsettling comes from restraint, not gore. The seed (Nature and light, color field, slab/mono) was followed as computed.
