---
version: 1
product:
  name: Static Between Stations
  summary: An independent fiction podcast of ghost stories told as found late-night radio broadcasts, with in-browser playback, cast credits and a small run of cassettes.
  audience: ["Adults who prefer slow, unsettling stories over gore", "Headphone listeners at night"]
  personality: ["unhurried", "analogue", "faintly wrong", "intimate"]
direction:
  name: The Dial After Midnight
  concept: The whole site is a radio receiver at 2 a.m. The episode list is a tuning dial, each story a frequency that should not be occupied. Amber dial glow on green-black, station-log typography, and one broadcast that keeps interrupting.
  references: ["Hand-kept station logbooks", "Bakelite receiver dial scales", "Numbers-station recordings", "Cassette J-cards"]
  explored:
    - { name: Dead Air Paper, reason: "Light, typewritten case-file look. Quiet and tactile but reads as true-crime, and loses the night-time listening mood." }
    - { name: Void Gallery, reason: "Huge type, near-black, almost no UI. Striking but hides episodes and the shop, and is the common horror default." }
typography:
  display: { family: "Young Serif", fallback: "Georgia, serif", weights: [400], usage: "Headlines and episode titles" }
  body: { family: "Newsreader", fallback: "Georgia, serif", weights: [400, 500], usage: "Prose and blurbs" }
  mono: { family: "IBM Plex Mono", fallback: "monospace", weights: [400, 500], usage: "Frequencies, timecodes, log metadata, controls" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#0c0e0b", role: "Receiver cabinet" }
    panel: { value: "#151913", role: "Raised panel" }
    paper: { value: "#e9e3d0", role: "Warm body text" }
    ash: { value: "#a8a38f", role: "Secondary text" }
    amber: { value: "#f0a93b", role: "Dial glow, links, tuned state" }
    needle: { value: "#d4492e", role: "Needle and warnings only" }
  roles:
    background: night
    surface: panel
    text: paper
    muted: ash
    accent: amber
    alert: needle
layout:
  grid: "Asymmetric 12-column; dial scale runs full bleed, content hangs off a left spine"
  density: airy
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 112] }
motion: { style: "Slow needle sweeps, static bursts on tune, all disabled for reduced motion", durationMs: 700 }
signatures:
  - "Episode selection is a tuning dial: a full-width scale with ticks, a red needle, and static that rises between stations"
  - "Episodes are logged like station entries: frequency, time received, signal strength, never numbered cards"
  - "Cast listed as a typed call sheet with dotted leaders, not avatar tiles"
  - "Cassette product drawn in CSS with a handwritten-style J-card and numbered edition counter"
  - "One headline line that is occasionally interrupted by a different transmission"
avoid:
  - "Blood red, dripping type, skulls, fog photos"
  - "Centered hero with two buttons"
  - "Equal card grid of episodes"
  - "Purple glow gradients"
  - "Sticky podcast-app clone player"
---

## Rationale

Listeners arrive late at night, alone, wanting dread that accumulates. A receiver is the product's own conceit, so interface and fiction are the same object. Amber on green-black is easy on night eyes, reads as vintage hardware rather than horror cliche, and keeps body text above 7:1. Red is rationed to the needle so it still alarms. Serif prose keeps it literary; mono carries the log metadata.
