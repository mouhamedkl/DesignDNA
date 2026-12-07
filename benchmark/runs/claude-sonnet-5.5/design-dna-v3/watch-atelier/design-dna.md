---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces and occasionally sells restored ones.
  audience: ["Collectors of mechanical and vintage watches", "People who have inherited a family watch and do not know what to do with it"]
  personality: ["unhurried", "exacting", "warm", "inherited"]
direction:
  name: North Light
  concept: Watchmakers set their benches at north-facing windows because the light is steady and shadowless. The site is that room - a deep enamel-green wall, a slow patch of daylight crossing it, brass catching the sun - and the page follows one working day from first light to the last regulation check.
  references: ["Bench windows in Jura watchmaking workshops", "Enamel dial lacquer", "Hand-lettered repair envelopes and job tickets"]
  seed: { total: 137, source: "4 Nature and light", ground: "2 Color field", type: "2 Condensed display sans" }
  explored:
    - { name: "Job Ticket", reason: "Printed-artifact concept on warm paper; charming but reads as a stationery brand and weakens the before-and-after imagery." }
    - { name: "Movement Plate", reason: "Dark, mechanical, brass-on-black; the expected look for watch sites and cold for people inheriting a family piece." }
typography:
  display: { family: "Barlow Condensed", fallback: "Arial Narrow, sans-serif", weights: [500, 600, 700], usage: "Headlines, numerals, uppercase labels" }
  body: { family: "Newsreader", fallback: "Georgia, serif", weights: [400, 500], usage: "Running text and form fields" }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: dark
  palette:
    enamel: { value: "#0d5c46", role: "Main ground, the green wall" }
    deep: { value: "#083f31", role: "Surface, panels" }
    cream: { value: "#f4ecd9", role: "Text" }
    sage: { value: "#b9d4c5", role: "Muted text" }
    brass: { value: "#e6b655", role: "Accent, daylight" }
    ink: { value: "#10241c", role: "Text on paper" }
  roles:
    background: enamel
    surface: deep
    text: cream
    muted: sage
    accent: brass
    paper: cream
    paper-text: ink
layout:
  grid: "12 columns, asymmetric; a left rule carries hour marks"
  density: airy
  radius: "0 on panels, full circles for dials"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, mechanical; a light patch drifts, second hand sweeps", durationMs: 600 }
signatures:
  - "A skewed patch of window light drifts across the green ground as the page scrolls"
  - "Left-edge hour rule: each section is stamped with an hour of the working day"
  - "Before/after shown as a draggable dial split by a brass hairline"
  - "Appointment request styled as a cream repair ticket with a perforated stub"
avoid:
  - "Black-and-gold luxury watch look"
  - "Centered hero with two buttons and a product shot"
  - "Three icon cards in a row"
  - "Logo cloud and testimonial carousel"
---

## Rationale

Maison Ferrand sells trust built over three generations, to people who are often anxious about handing over something irreplaceable. A saturated enamel green with cream type feels like a lacquered dial and a lit room rather than a luxury showroom. Condensed display type gives the exacting, engraved tone; the serif body keeps it human. Light is the one idea: it drives the background drift, the hour marks and the brass accent.
