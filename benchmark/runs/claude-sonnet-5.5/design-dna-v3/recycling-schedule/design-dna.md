---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience: ["Every resident, including older people", "People on slow, old phones", "Anyone standing at the bin deciding where something goes"]
  personality: ["unhurried", "plain-spoken", "tactile", "municipal-but-kind"]
direction:
  name: Lid Stamp and Hang Tag
  concept: The page is the dark green plastic body of a wheelie bin. Headings are embossed into it like moulded lettering, and each pickup is a cream paper hang tag, the kind a collection crew ties to a bin handle, with a punched hole, string and big printed type.
  references: ["Moulded lettering on wheelie bin lids", "Council collection-day fridge calendars", "Luggage and bin hang tags", "Tear-off perforated notices"]
  seed: { total: 55, source: "6 Printed artifacts of the domain", ground: "1 Dark", type: "0 Serif" }
  explored:
    - { name: "Fridge Magnet Calendar", reason: "Light ground and a grid calendar is what every council site already does; weaker identity and no concept for the guide." }
    - { name: "Kerb Signage", reason: "Saturated yellow field with condensed road-sign type is loud and legible but tiring for long reading and harder on older eyes." }
typography:
  display: { family: "Fraunces", fallback: "Georgia, serif", weights: [600, 800], usage: "Headlines, dates, bin names" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, Arial, sans-serif", weights: [400, 700], usage: "All reading text, forms, guide" }
  scale: { base: 20, ratio: 1.25 }
color:
  mode: dark
  palette:
    bin-green: { value: "#14201a", role: "Page ground, the bin body" }
    lid-green: { value: "#1e2f26", role: "Raised panels" }
    paper: { value: "#f4edda", role: "Text and hang tags" }
    sage: { value: "#bccab8", role: "Secondary text" }
    amber: { value: "#f2b632", role: "Action and focus" }
    ink: { value: "#14201a", role: "Text on paper" }
    blue-bin: { value: "#86bdea", role: "Recycling marker" }
    grey-bin: { value: "#d0d0c8", role: "Landfill marker" }
    leaf: { value: "#98d78f", role: "Food and garden marker" }
  roles:
    background: bin-green
    surface: lid-green
    text: paper
    muted: sage
    accent: amber
layout:
  grid: "Left-weighted asymmetric column with tags overhanging the right edge on wide screens; single column on phones"
  density: airy
  radius: "4px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Almost still; tags settle with a small swing, off under reduced motion", durationMs: 300 }
signatures:
  - "Each pickup is a cream hang tag with a punched hole, string and ink-stamped date, slightly tilted"
  - "Section labels are embossed like moulded bin-lid lettering (light and dark text-shadow)"
  - "Holiday changes are a perforated tear-off strip"
  - "Bin types always pair colour with a distinct shape and a written name"
avoid:
  - "Centered hero with two buttons and a screenshot"
  - "Three feature cards with icons"
  - "Gradients, glass and glow"
  - "Colour as the only way to tell bins apart"
  - "Inter or system font for everything"
---

## Rationale

Seeded from printed artifacts (bin tags, council calendars), dark ground, serif display. Dark is safe here because text is cream on deep green at about 14:1, and body size is 20px in Atkinson Hyperlegible, designed for low-vision readers. Paper tags give the key answer, which bins and which day, maximum contrast. No images, two font files, and a small script keep it fast on old phones. The page works without JavaScript by showing the zone table.
