---
version: 1
product:
  name: Static Between Stations
  summary: An independent fiction podcast of ghost stories told as found late-night radio broadcasts, with in-browser listening, cast credits and a small run of cassette tapes.
  audience: ["Adults who like slow, unsettling stories rather than gore", "Late-night listeners on headphones, often on a phone"]
  personality: [unhurried, nocturnal, analog, faintly wrong, intimate]
direction:
  name: Safelight
  concept: The whole page is lit like a darkroom safelight, or a radio dial glowing in an unlit kitchen at 3 a.m. The ground is a saturated red field; the episodes live on a frequency dial and every transmission is logged like a station record. Red is not blood here, it is the only light left on.
  references: ["Darkroom safelights", "Valve radio dial glass", "Station logbooks and engineering tape labels"]
  seed: { total: 263, source: "Nature and light", ground: "Color field", hue: 11, type: "Slab serif or monospace", font: "JetBrains Mono" }
  explored:
    - { name: Dead Air, reason: "Dark near-black ground with a green phosphor oscilloscope look; too close to the generic horror and hacker default, and the wrong ground for the seed." }
    - { name: Station Log, reason: "Pale printed paper with stamped logbook forms; warm and readable but too gentle for an unsettling show." }
typography:
  display: { family: JetBrains Mono, fallback: "ui-monospace, Menlo, monospace", weights: [500, 800], usage: "Titles, frequencies, timestamps, labels, buttons" }
  body: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500], usage: "Story blurbs and long copy at 18px" }
  mono: { family: JetBrains Mono, fallback: "ui-monospace, monospace", weights: [400, 500] }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: dark
  palette:
    safelight: { value: "#a9291a", role: "Page field, the only light in the room" }
    ink: { value: "#1b0a08", role: "Panels, player, dial housing" }
    ink-raised: { value: "#2b110d", role: "Raised rows on ink" }
    bone: { value: "#fff0e0", role: "Primary text" }
    rose-dust: { value: "#f7cdbd", role: "Secondary text on red" }
    filament: { value: "#ffbe55", role: "Dial needle, active state, focus" }
  roles:
    background: safelight
    surface: ink
    text: bone
    muted: rose-dust
    accent: filament
    raised: ink-raised
layout:
  grid: "Asymmetric 12-column; a fixed dial rail across the top, content offset left with a narrow margin column for frequencies and timestamps"
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow drift; the needle eases between stations, static flickers only on interaction", durationMs: 600 }
components:
  frequency-dial:
    kind: nav
    purpose: Sticky top navigation and episode selector
    look: "Ink strip with a tick scale from 88 to 108; each section/episode sits at a frequency; a filament needle slides to the active one."
    fill: ink
    text: bone
    border: filament
    states: { hover: "Tick brightens to filament", focus: "2px filament outline offset 3px", active: "Needle sits on it" }
  transmission-row:
    kind: link
    purpose: One episode in the list
    look: "Full-width row on ink; frequency in mono at left, title in large mono, runtime and a one-line teaser; rows vary in indent and height by episode."
    fill: ink
    text: bone
    border: filament
    states: { hover: "Row shifts 8px right and border turns filament", focus: "2px filament outline", playing: "Filament level bars animate" }
  receiver-player:
    kind: button
    purpose: In-browser listening
    look: "Ink panel with a big round play control, a segmented signal meter as progress, and a elapsed/total readout."
    fill: ink
    text: bone
    border: filament
    states: { hover: "Play ring fills filament", focus: "2px filament outline", disabled: "Meter dims" }
  tape-order-slip:
    kind: form
    purpose: Cassette purchase
    look: "Cream-on-ink J-card style slip with numbered edition count, quantity stepper and a hard-edged order button."
    fill: ink
    text: bone
    border: filament
    states: { hover: "Button inverts to filament fill", focus: "2px filament outline", error: "Sold-out line in rose-dust with strike" }
signatures:
  - "A frequency dial strip is the navigation; the filament needle moves to the section in view."
  - "Each episode is logged as a station record with a broadcast frequency, date and signal-quality line instead of a thumbnail."
  - "The hero title is cut by horizontal scan-offset bands that jitter once on load, like a signal losing lock."
  - "Cassette order slip styled as a J-card insert with the edition count numbered by hand."
avoid:
  - "Black background with green or blue neon hacker look"
  - "Blood drips, skulls, cracked glass and grunge overlays"
  - "Row of equal rounded cards with icons"
  - "Centered hero with two buttons over a stock photo"
  - "Purple gradients and glassmorphism"
---

## Rationale

The seed gave Nature and light, a color field, hue 11 (red) and a monospace display face. The product's world supplies the rest: radio dials, safelights and logbooks. Listeners arrive late at night, so a red field that reads as a glowing lamp, not a dark void, keeps the page easy on the eyes while staying unsettling. Slow stories reward unhurried reading, so body copy is a literate serif at 18px and the mono voice carries all the machine-like details. Cream text on the red field holds above 6:1, and amber is reserved for state and focus. No gore imagery; the dread comes from the ground, the dial and the copy.
