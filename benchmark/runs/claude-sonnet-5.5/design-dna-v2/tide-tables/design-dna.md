---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather windows that tell small-boat fishers whether to launch today.
  audience: ["Fishers in small open boats on rocky coasts, checking a phone before dawn with cold or wet hands"]
  personality: ["blunt", "calm under cold", "trustworthy", "unhurried but exact"]
direction:
  name: First Light Board
  concept: The hour before dawn on a slipway. A near-black sea-blue ground with one warm band of first light, and the answer set huge, like a harbour departures board read by head torch. Launch windows are drawn as lit stretches of a 24-hour strip laid over the tide curve.
  references: ["Harbour-master's wooden notice boards", "Dashboard night lighting that protects night vision", "Dawn horizon colour gradient"]
  explored:
    - { name: Signal Yellow, reason: "Hazard-signage yellow and black is loud and legible but fatiguing at 5am and reads as warning, not guidance." }
    - { name: Sea-Glass Chart, reason: "Pale chart-contour look is pleasant but glares on a phone in the dark and is the closest to a generic weather app." }
typography:
  display: { family: "Barlow Condensed", fallback: "Arial Narrow, sans-serif", weights: [600, 700], usage: "Verdicts, times, headings" }
  body: { family: "Atkinson Hyperlegible", fallback: "system-ui, sans-serif", weights: [400, 700], usage: "All running text and controls" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    deep-water: { value: "#08161d", role: "page ground" }
    harbour: { value: "#10272f", role: "panels" }
    foam: { value: "#eef4f1", role: "text" }
    fog: { value: "#9db5b8", role: "secondary text" }
    first-light: { value: "#ffb35c", role: "accent, the sun band" }
    go-green: { value: "#6fdc9a", role: "go windows" }
    stay-in: { value: "#ff7d68", role: "no-go" }
  roles:
    background: deep-water
    surface: harbour
    text: foam
    muted: fog
    accent: first-light
    go: go-green
    nogo: stay-in
layout:
  grid: "Single column on phone; on desktop a 12-column grid with the verdict panel offset left and a long tide strip bleeding to the right edge."
  density: balanced
  radius: "4px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, tide-like fills; none under reduced-motion", durationMs: 600 }
signatures:
  - "The launch window drawn as a lit strip of hour cells over a live tide curve"
  - "A single first-light amber horizon band at the top of the page that sets the mood"
  - "Verdict set in giant condensed numerals, readable at arm's length"
  - "Every control at least 56px tall for wet, gloved thumbs"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Feature card trio with icons"
  - "Cream paper, serif-italic headlines, mono eyebrows"
  - "Blue or purple gradients, glass cards"
  - "Colour as the only signal of go or no-go"
---

## Rationale

Users read this in the dark, cold, often with wet hands, deciding whether to put a boat in the water. Dark ground protects night vision and the phone battery; huge condensed numerals and 56px targets serve gloves; every state also carries a word, not only a colour. The amber band is the one decorative gesture: first light, the thing they are waiting for. No ads and no pitch machinery, because two retired fishers built it and donations pay for it.
