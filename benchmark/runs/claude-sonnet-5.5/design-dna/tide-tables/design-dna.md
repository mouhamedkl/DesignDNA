---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather launch windows for people who fish from small open boats along rocky coasts.
  audience: ["Small open-boat fishers checking on a phone before dawn", "Cold, wet-handed users deciding whether to launch today"]
  personality: ["blunt", "weathered", "trustworthy", "hand-kept", "unhurried"]
direction:
  name: Pre-dawn Logbook
  concept: A harbour-master's tide table kept by hand and read by a lantern. Dark, night-vision-friendly slate with chalk type, ruled ledger rows with dotted leaders, and one huge verdict word that answers the only question asked at 5am - launch or hold.
  references: ["Printed harbour tide tables", "Chalkboards at slipways", "Ship's deck logs"]
  explored:
    - { name: Sea-Glass Instrument, reason: "Cool, flat, dashboard-like weather UI; the default for the category and glare-prone before dawn." }
    - { name: Salt-Bleached Poster, reason: "Loud, textured light paper and big type; striking but bright light ruins night vision and wet-hand legibility drops with texture." }
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [500, 700], usage: "Verdict, headings, harbour names" }
  body: { family: Atkinson Hyperlegible, fallback: "system-ui, sans-serif", weights: [400, 700], usage: "Body and controls" }
  mono: { family: Atkinson Hyperlegible Mono, fallback: "ui-monospace, monospace", weights: [500, 700], usage: "Times, heights, wind and swell figures" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night-slate: { value: "#0c181e", role: "page" }
    harbour-wall: { value: "#14262e", role: "panels" }
    chalk: { value: "#eef0e6", role: "text" }
    fog: { value: "#9fb5ba", role: "secondary text" }
    lantern: { value: "#f2c14e", role: "accent, focus, windows" }
    go-green: { value: "#74d493", role: "safe" }
    hold-red: { value: "#ff806a", role: "do not launch" }
  roles:
    background: night-slate
    surface: harbour-wall
    text: chalk
    muted: fog
    accent: lantern
    safe: go-green
    danger: hold-red
layout:
  grid: "Single mobile-first column; verdict first, ledger rows below, widening to an asymmetric 12-col with sticky verdict at desktop"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Slow tide-line draw on load, nothing else; fully off for reduced motion", durationMs: 900 }
signatures:
  - "One giant serif verdict word (LAUNCH / HOLD / MARGINAL) with the reason in a single line beneath"
  - "Tide curve drawn as a chalk line with launch windows shown as lantern-yellow bands on the water line"
  - "7-day outlook as ledger rows with dotted leaders between day and figures, like a printed tide table"
  - "Every control at least 56px tall for wet, gloved thumbs"
avoid:
  - "Centered hero with two buttons and a phone screenshot"
  - "Icon feature-card rows"
  - "Blue gradients, glassmorphism, weather-app sun and cloud emoji"
  - "Light mode glare as the default"
  - "Testimonials carousel and pricing table"
---

## Rationale

Users read this at 5am, outdoors, cold, thumbs wet. A dark page keeps night vision and screen glare down; chalk-on-slate gives strong contrast without white glare. The first thing on screen is the answer, not a pitch. Mono numerals line up in ledger rows so seven days scan at a glance. The two founders are retired fishers, so the voice is plain and hand-kept, never startup-glossy; donations are stated flatly with no ads. Colour carries status (green, lantern, red) but always alongside words so it works without colour.
