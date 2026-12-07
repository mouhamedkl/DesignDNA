---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience: ["Every resident, including older people", "People on slow, old phones", "Renters and new arrivals checking a street once"]
  personality: ["Plainspoken", "Sturdy", "Unhurried", "Neighbourly"]
direction:
  name: Lid Colours
  concept: The page is built from the thing residents already know by heart, the coloured lids of the bins at the kerb. Each bin gets a thick lid-coloured band, a shape and a word, so colour is never the only signal. Type is a sturdy slab serif like depot signage, on warm kerb-paper, with a stencilled street name.
  references: ["Council depot signage", "Stencilled kerbside house numbers", "Wheelie bin lids and stickers"]
  explored:
    - { name: Fridge Calendar, reason: "A wall-calendar grid is familiar but dense, and hard to read on a 360px screen." }
    - { name: Night Dispatch, reason: "Dark mono dashboard feels like a tech tool, and low contrast risk for older eyes." }
typography:
  display: { family: Bitter, fallback: "Georgia, serif", weights: [700, 800], usage: "Headlines, bin names, dates" }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, Arial, sans-serif", weights: [400, 700], usage: "All running text and controls; designed for low vision" }
  scale: { base: 19, ratio: 1.25 }
color:
  mode: light
  palette:
    kerb-paper: { value: "#f6f1e6", role: "Page background" }
    card: { value: "#fffdf8", role: "Surface" }
    asphalt: { value: "#1d2127", role: "Text" }
    slate: { value: "#4b5159", role: "Muted text" }
    recycle-blue: { value: "#0b5cad", role: "Recycling lid and accent" }
    organics-green: { value: "#1c6b3a", role: "Organics lid" }
    rubbish-grey: { value: "#3a3f46", role: "Rubbish lid" }
    warning-amber: { value: "#f2b705", role: "Holiday notices" }
  roles:
    background: kerb-paper
    surface: card
    text: asphalt
    muted: slate
    accent: recycle-blue
    organics: organics-green
    rubbish: rubbish-grey
    notice: warning-amber
layout:
  grid: "Single column up to 720px, offset two-column on desktop; wide blocks of lid colour"
  density: airy
  radius: "4px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Almost none; a lid-lift on result cards, disabled for reduced motion", durationMs: 150 }
signatures:
  - "Pickup cards drawn as bin lids: a thick colour band with a handle notch, plus a distinct shape icon and the bin name in words"
  - "The saved street is shown in stencil-style caps with a dashed kerb line beneath it"
  - "Holiday changes as amber hazard-edged strips that name the old day and the new day"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Three icon feature cards in a row"
  - "Purple or blue gradients, glassmorphism"
  - "Colour-only meaning for bin types"
  - "Inter or system font for everything"
---

## Rationale

Residents use Bin Day on the night before collection, often on an old phone, often with reading glasses. So the type is large (19px base), the fonts are two small files with fast fallbacks, and there are no images, only CSS shapes. Bin identity uses colour, shape and word together. The look comes from the kerb itself: lid colours, depot slab type, stencilled street names. Contrast for text is above 7:1 throughout.
