---
version: 1
product:
  name: Voltline
  summary: Live map of public EV chargers that shows which plugs are free right now and how fast they really charge.
  audience:
    - Drivers checking from the car, often at night or in a car park
    - Fleet managers planning routes for delivery vans
  personality: [alert, precise, nocturnal, quietly confident]
  type: Live map app for EV drivers
  frequency: weekly
  expertise: mixed
  journeys:
    - name: find-a-free-plug
      user: Driver in the car
      goal: Reach a free, fast charger before the battery runs low
      steps: [See free chargers near me, Compare real speed and distance, Start navigation]
    - name: plan-a-route
      user: Fleet manager at a desk
      goal: Make sure tomorrow's van routes pass reliable chargers
      steps: [Enter the route, See chargers along it with their reliability, Save the stops]
pages:
  - name: Map
    goal: The driver knows within five seconds where the nearest free, fast plug is.
    primary: Live charger map
    density: compact
    journeys: [find-a-free-plug]
    show: [Free chargers around me, Real kW and distance of the best one, Navigate button]
    action: Navigate
    sections:
      - { name: Live map, density: compact, width: full }
      - { name: Best charger panel, density: balanced, width: narrow, space: 24 }
  - name: Route planner
    goal: The fleet manager trusts every charging stop on tomorrow's routes.
    primary: Route with its charging stops
    density: compact
    journeys: [plan-a-route]
    show: [Route line, Stops with reliability, Save]
    action: Save stops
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
  style:
    name: Grid-at-night instrumentation
    blend:
      - vocabulary: Technical drawing
        takes: ["Logic: every value is measured and labeled", Callouts that point from a charger to its real kW]
      - vocabulary: Op art
        takes: [Line density that shows load, Figure-ground flip between free and busy plugs]
    rules: [Only live data may glow; anything static stays dim]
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
  grid:
    columns: 12
    gutter: 16
    margin: 24
    mobile: { columns: 4, gutter: 12, margin: 12 }
    notes: Full-bleed map with a single docked panel (bottom sheet on phones, left rail on desktop).
  density: compact
  radius: 6px
  spacing:
    base: 4
    scale: [4, 8, 12, 16, 24, 40, 64]
    section: [24, 64]
  navigation:
    pattern: icon-rail
    mobile: bottom-tabs
    items: [Map, Route planner, Saved]
    sticky: true
motion:
  style: Current lines pulse slowly along routes; numbers tick, never bounce.
  durationMs: 240
components:
  charger-card:
    kind: card
    purpose: One charger in the docked panel.
    look: Panel fill, 6px corners, free-plug count in Space Grotesk at the left, connector types in IBM Plex Mono.
    fill: panel
    text: signal
    states:
      busy: Whole card drops to the dim color; no red.
      degraded: Thin surge line along the left edge and the real kW in surge.
  start-button:
    kind: button
    purpose: Navigate to or start a session at a free charger.
    look: Current fill with night text, 6px corners, IBM Plex Sans 600, at least 48px tall for use in the car.
    fill: current
    text: night
    states:
      hover: Slight glow of the current color around the edge.
      focus: 2px signal outline, offset 2px.
      disabled: Dim text on panel.
  speed-gauge:
    kind: indicator
    look: Arc gauge with a current-colored stroke on a dim track, live kW in the middle in Space Grotesk 700.
    text: current
    do:
      - Give the kW value as text too; the arc is not the only signal.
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
