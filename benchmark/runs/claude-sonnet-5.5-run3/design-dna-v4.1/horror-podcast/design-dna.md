---
version: 1
product:
  name: Static Between Stations
  summary: An independent ghost-story fiction podcast told as found late-night radio broadcasts, with an in-browser player, a cast list and a small run of cassette tapes.
  audience: ["Adults who like slow, unsettling fiction over gore, listening late at night, often on a phone with headphones"]
  personality: [hushed, patient, analog, uncanny, intimate]
direction:
  name: Safelight Hours
  concept: The whole site is one room lit only by a red safelight, the colour of a radio dial glowing in the dark. The page is a strong red field (the light), episodes live on a tuning scale you scrub with a needle, and the dark oxblood panels are the unlit corners of the room where something might be listening.
  references: ["Darkroom safelights", "Valve radio tuning dials with station names", "Broadcaster transmission logs and J-card inserts on cassettes"]
  seed: { total: 263, source: "Nature and light", ground: "Color field", hue: 11, type: "Slab serif or monospace", font: "Josefin Slab" }
  explored:
    - { name: "Dead Air Ledger", reason: "Light ground printed-artifact logbook; too tidy and archival, it removed the feeling of listening alone in the dark." }
    - { name: "Cassette Cutaway", reason: "Dark material study of tape hardware in teal and chrome; strong for the shop but made the stories feel like merchandise." }
typography:
  display: { family: "Josefin Slab", fallback: "Georgia, serif", weights: [600, 700], usage: "Headlines and episode titles, large only, bold weight" }
  body: { family: "Spectral", fallback: "Georgia, serif", weights: [400, 500, 600], usage: "Prose at 18px, comfortable for night reading" }
  mono: { family: "JetBrains Mono", fallback: "monospace", weights: [400, 600], usage: "Frequencies, timestamps, labels, prices" }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: dark
  palette:
    safelight-red: { value: "#b3220e", role: "page field" }
    oxblood: { value: "#6a1207", role: "unlit panels" }
    ink: { value: "#1a0705", role: "deepest dark, text on amber" }
    paper-glow: { value: "#fff3e8", role: "main text" }
    dim-glow: { value: "#ffd4c2", role: "secondary text" }
    dial-amber: { value: "#ffc15a", role: "needle, active state, primary action" }
  roles:
    background: safelight-red
    surface: oxblood
    text: paper-glow
    muted: dim-glow
    accent: dial-amber
    deep: ink
layout:
  grid: "12-column, deliberately off-centre: narrow left rail for frequency labels, wide right column for content; sections alternate rail side and width"
  density: airy
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow needle drift and a grain flicker; text occasionally drops a letter to static and recovers. All disabled under reduced motion.", durationMs: 600 }
components:
  tuning-dial:
    kind: nav
    purpose: Episode list and navigation as a horizontal frequency scale
    look: "A long scale of tick marks in mono numerals (88 to 108) on an oxblood strip. Each episode is a labelled mark; the amber needle sits on the selected one and the chosen title appears below."
    fill: oxblood
    text: paper-glow
    border: dial-amber
    states: { hover: "Tick lengthens and label turns amber", focus: "3px amber outline offset 3px around the mark", active: "Needle snaps to the mark" }
  transmission-player:
    kind: player
    purpose: In-browser playback of the selected episode
    look: "Oxblood slab with a square amber play button, a mono timecode, and a thin scrub line. A status line reads CARRIER LOCKED or SIGNAL LOST."
    fill: oxblood
    text: paper-glow
    border: dial-amber
    states: { hover: "Button inverts to paper-glow", focus: "3px amber outline offset 3px", disabled: "Dimmed with status SIGNAL LOST" }
  station-log:
    kind: list
    purpose: Cast credits as a broadcast log sheet
    look: "Ruled rows in mono: character, voice actor, episodes. No boxes, only hairlines in dim-glow."
    text: paper-glow
    border: dim-glow
  j-card-order:
    kind: card
    purpose: Cassette tape purchase
    look: "A tall cassette J-card slip in paper-glow with ink text, a mono catalogue number, tracklist, price and a stock count. Rotated slightly."
    fill: paper-glow
    text: ink
    border: ink
    states: { hover: "Straightens to 0 degrees", focus: "3px ink outline offset 3px" }
  amber-button:
    kind: button
    purpose: Primary action (play, reserve a tape)
    look: "Square amber block, mono uppercase label in ink, no radius."
    fill: dial-amber
    text: ink
    border: ink
    states: { hover: "Fill becomes paper-glow", focus: "3px paper-glow outline offset 3px", disabled: "Fill oxblood, text dim-glow" }
signatures:
  - "Episode list is a horizontal frequency tuning scale with an amber needle you drag or arrow-key between episodes, not a list of cards"
  - "Hero headline loses single letters to static and recovers, over a faint grain layer"
  - "Cassette order is a slightly rotated J-card insert with catalogue number and stock count"
  - "Cast credits styled as a broadcast station log with hairline rows in mono"
avoid:
  - "Gore, blood splatter, skulls and ghost-emoji imagery"
  - "Purple or blue neon gradients and glow blobs"
  - "Rows of equal feature or product cards with icons"
  - "Centred hero with two buttons and a screenshot"
  - "Inter or system fonts for everything"
---

## Rationale

Slow, unsettling fiction is heard at night, so the page behaves like a dark room with one small light on. The seeded colour field (hue 11, red) becomes a safelight: warm, low, and quietly wrong. Cream text on this red measures above 6:1, so long copy stays readable. The slab display (Josefin Slab, bold and large only) has a period broadcast feel without kitsch, and Spectral keeps paragraphs gentle. The tuning scale turns episode selection into the act of finding a station, and the unease comes from restraint: no gore, only drifting letters and a needle landing on something.

## Pages

Single page: hero, tuning dial and player, cast log, cassette J-card, colophon.
