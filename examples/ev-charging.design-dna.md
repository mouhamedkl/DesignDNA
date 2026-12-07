---
version: 1
product:
  name: Voltline
  summary: Live map of public EV chargers that shows which plugs are free right now and how fast they really charge.
  audience:
    - Drivers checking from the car, often at night or in a car park
    - Fleet managers planning routes for delivery vans
  personality: [alert, precise, nocturnal, quietly confident]
direction:
  name: Night Grid
  concept: >
    The city's power grid seen at night: a near-black ground, live current drawn as
    bright lines, and numbers set like an instrument cluster. Free chargers glow;
    busy ones dim. Nothing decorative, everything signal.
  references:
    - Dashboard instrument clusters
    - Night-time aerial photos of city lights
    - Substation warning signage
  explored:
    - name: Road Sign
      reason: Strong and legible, but motorway signage felt bureaucratic for a product about speed.
    - name: Clean Daylight
      reason: White map UI was indistinguishable from every navigation app.
typography:
  display:
    family: Space Grotesk
    fallback: Arial, sans-serif
    weights: [500, 700]
    usage: Big live numbers (kW, minutes, free plugs) and short headlines.
  body:
    family: IBM Plex Sans
    fallback: system-ui, sans-serif
    weights: [400, 600]
  mono:
    family: IBM Plex Mono
    fallback: ui-monospace, monospace
    usage: Charger IDs and connector types only.
  scale:
    base: 16
    ratio: 1.25
color:
  mode: dark
  palette:
    night: { value: "#0b0f14", role: Page background }
    panel: { value: "#141b24", role: Cards and map overlays }
    signal: { value: "#e8f0f7", role: Body text }
    dim: { value: "#8494a7", role: Secondary text and busy chargers }
    current: { value: "#3dff8f", role: Free chargers, live data and primary actions }
    surge: { value: "#ffb020", role: Slow or degraded chargers }
  roles:
    background: night
    surface: panel
    text: signal
    muted: dim
    accent: current
    warning: surge
layout:
  grid: Full-bleed map with a single docked panel (bottom sheet on phones, left rail on desktop).
  density: compact
  radius: 6px
  spacing:
    base: 4
    scale: [4, 8, 12, 16, 24, 40, 64]
motion:
  style: Current lines pulse slowly along routes; numbers tick, never bounce.
  durationMs: 240
signatures:
  - Live charging speed shown as a glowing gauge arc, not a progress bar.
  - Free plug count set huge in the accent color, like a dashboard readout.
  - Busy chargers fade to the dim color instead of turning red.
avoid:
  - White map with blue pins.
  - Hero section with a stock photo of a car plugged in.
  - Leaf or eco-green clichés.
---

# Voltline Design DNA

## Rationale

Drivers look at Voltline in the dark, often in a hurry, and only care about one thing:
where is a free, fast plug. A night-mode instrument panel keeps the screen calm at night and
makes the single important number glow. Dimming busy chargers instead of colouring them red
keeps the map readable and avoids alarm.
