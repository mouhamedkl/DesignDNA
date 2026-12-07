---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience: ["Every resident, including older people", "People on slow, old phones", "Anyone standing at the kerb at 6am unsure what to do"]
  personality: ["unmistakable", "patient", "dependable", "plain-spoken"]
direction:
  name: Departures Board
  concept: Kerbside collection is a timetable. Bin Day borrows transit departure signage, with high-contrast type on a deep ground and each bin treated as a coloured line, so the answer to "what goes out" reads at a glance from across a room.
  references: ["Railway and bus station departure boards", "Municipal wayfinding signage", "Coloured wheelie-bin lids"]
  explored:
    - { name: Lid and Lime, reason: "Saturated lime ground with chunky rounded type; friendly but low contrast risk for older eyes and too playful for civic trust." }
    - { name: Field Notes from the Kerb, reason: "Warm paper, serif and hand annotation; lands in the cream-and-serif house style and is heavier to load." }
typography:
  display: { family: "Barlow Condensed", fallback: "Arial Narrow, sans-serif", weights: [700], usage: "Headlines, dates, bin names" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, sans-serif", weights: [400, 700], usage: "All reading text; designed for low vision" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#0f1c2a", role: "page ground" }
    panel: { value: "#192b3e", role: "board rows and cards" }
    chalk: { value: "#f5f3ec", role: "text" }
    mist: { value: "#b4c2d0", role: "secondary text" }
    signal: { value: "#ffd23f", role: "accent, focus, today" }
    lid-blue: { value: "#4a9bff", role: "recycling" }
    lid-green: { value: "#4cc47a", role: "food and garden" }
    lid-grey: { value: "#c3ccd4", role: "garbage" }
  roles:
    background: night
    surface: panel
    text: chalk
    muted: mist
    accent: signal
    recycling: lid-blue
    organics: lid-green
    garbage: lid-grey
layout:
  grid: "Single reading column up to 1080px; board rows span full width; guide and holidays split into two columns on wide screens."
  density: airy
  radius: "4px, with bin-lid tops (rounded top corners only) on bin tags"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Near-still; a row ticks in once when the street is set", durationMs: 200 }
signatures:
  - "Pickups listed as a departure board: giant condensed day and date, bin shown as a coloured lid-tab, a 'Out by 6:00' time column."
  - "Every bin has a colour, a name and a distinct shape (square, circle, triangle) so colour is never the only signal."
  - "A yellow 'Today / Tomorrow' flag that changes the board's first row like a platform announcement."
avoid:
  - "Cream paper backgrounds, editorial serifs and uppercase mono eyebrows"
  - "Centred hero with two buttons and a screenshot; three-icon feature card rows"
  - "Gradients, glass, blobs, and stock photos of leaves or globes"
  - "Colour as the only way to tell bins apart"
---

## Rationale

Residents use Bin Day in a hurry, often the night before, often older, often on a cracked phone on slow data. A departure board is a format everyone already knows how to read: what, when, where. Dark ground with chalk text gives very high contrast; Atkinson Hyperlegible keeps letterforms unambiguous; two font files and no images keep it fast. Bin colours match real lids but each also has a shape and a name.

## Notes

Base text is 18px, controls at least 48px tall. Street is remembered on the device only. Without JavaScript the guide and holiday list still read as plain content.
