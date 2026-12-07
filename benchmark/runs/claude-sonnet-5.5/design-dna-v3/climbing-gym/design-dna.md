---
version: 1
product:
  name: Crux Yard
  summary: A bouldering gym in a converted rail depot that sells day passes and memberships, shows live occupancy, lists new problems by grade and announces events.
  audience: ["Climbers aged 16 to 40", "First-timers deciding whether to come", "Regulars checking crowd and new sets on a phone"]
  personality: ["Punctual", "Chalky", "Industrial-friendly", "Cheerfully blunt"]
direction:
  name: Platform Board
  concept: The depot's own signage language. Enamel platform signs, departure boards and paper tickets, on a warm timetable-paper ground. Occupancy is a split-flap board, new problems are timetable rows with route-tape grade chips, passes are perforated tickets, events are departures.
  references: ["British Rail double-arrow era platform signs", "Split-flap departure boards", "Route-setting tape colours", "Punched card tickets"]
  seed: { total: 114, source: "Motion and machines", ground: "Light", type: "Rounded, humanist or expressive display face" }
  explored:
    - { name: "Chalk Room", reason: "Dark, textured, photography-led chalk and concrete look. It is the default gym-site look and the dark ground broke from the seed." }
    - { name: "Hold Sticker", reason: "Saturated colour field with loud collage of hold shapes. Fun but crowded the live data the audience checks on phones." }
typography:
  display: { family: "Baloo 2", fallback: "Arial Rounded MT Bold, system-ui, sans-serif", weights: [700, 800], usage: "Headlines, grade numbers, prices" }
  body: { family: "Figtree", fallback: "system-ui, sans-serif", weights: [400, 600, 700], usage: "Body and UI" }
  mono: { family: "DM Mono", fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Board digits, times, labels" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    timetable: { value: "#f3efe4", role: "Page ground, warm paper" }
    ticket: { value: "#fffdf7", role: "Cards and tickets" }
    signal-ink: { value: "#1c1b18", role: "Text and board panels" }
    ink-soft: { value: "#55524a", role: "Secondary text" }
    signal-red: { value: "#d12b10", role: "Primary action, live marker" }
    platform-yellow: { value: "#ffc61a", role: "Highlights, tape" }
    tape-green: { value: "#17744f", role: "Quiet state" }
    tape-blue: { value: "#2a50c8", role: "Grade tape" }
  roles:
    background: timetable
    surface: ticket
    text: signal-ink
    muted: ink-soft
    accent: signal-red
    highlight: platform-yellow
layout:
  grid: "12-col, hard horizontal rules like a timetable, deliberately uneven section widths"
  density: balanced
  radius: "4px on tickets, full pill on tape chips"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Split-flap digit flips on data change, ticket slides; none under reduced motion", durationMs: 360 }
signatures:
  - "Occupancy shown as a dark split-flap board with flipping digits and zone rows"
  - "New problems laid out as timetable rows with route-tape grade chips and a per-grade filter"
  - "Day pass and membership as perforated tickets with notched sides and a tear line"
  - "Events listed as departures with platform number, time and status (Boarding, Few spots, Sold out)"
avoid:
  - "Dark moody gym photography with grunge textures"
  - "Three identical feature cards with icons"
  - "Centered hero with two buttons and a stock photo"
  - "Purple or blue gradients and glassmorphism"
---

## Rationale

Crux Yard lives in a rail depot, so its signage, boards and tickets are the venue's real visual vocabulary. Climbers visit to check one thing fast (how busy is it, what is new, when is the night), and a departures board answers those questions at a glance. A light warm ground keeps it legible in daylight on a phone, while the rounded, chunky display face echoes hold shapes and keeps the tone friendly for first-timers. Route-setting tape colours double as grade colours, which regulars already read.
