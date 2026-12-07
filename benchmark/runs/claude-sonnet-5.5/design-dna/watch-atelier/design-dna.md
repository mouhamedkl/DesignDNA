---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces and occasionally sells restored ones.
  audience: ["Collectors of vintage mechanical watches", "Heirs who have inherited a family watch and do not know what to do with it"]
  personality: ["unhurried", "forensic", "tactile", "quietly proud"]
direction:
  name: The Service Ledger
  concept: The site is the atelier's own paperwork, a bench ledger, repair tickets, caliber drawings and dial-side stamps. Every watch that enters the workshop gets a numbered tag, and the site reads like that file, honest about what was found and what was done.
  references: ["Watchmaker's job tags and service envelopes", "Engraved caliber exploded-view plates", "Hand-ruled accounting ledgers"]
  explored:
    - { name: Bench Lamp, reason: "Near-black with brass and macro photography is the default luxury-watch look and needs photography we do not have." }
    - { name: Loud Dial, reason: "Saturated enamel colors and kinetic type were fun but read as a brand for new watches, not for repair and trust." }
typography:
  display: { family: "Instrument Serif", fallback: "Georgia, serif", weights: [400], usage: "Headlines, italic emphasis, large numerals" }
  body: { family: "Hanken Grotesk", fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Paragraphs, UI" }
  mono: { family: "DM Mono", fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Ticket numbers, labels, calibers, data" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#ece3d0", role: "Page ground, aged ledger stock" }
    card: { value: "#f6f0e1", role: "Tickets and panels" }
    ink: { value: "#1b2420", role: "Text, hard rules, dark sections" }
    graphite: { value: "#555a4f", role: "Secondary text" }
    verdigris: { value: "#1f5a4d", role: "Primary accent, buttons" }
    stamp-red: { value: "#9b2c1a", role: "Rubber-stamp marks" }
    brass: { value: "#c19a4b", role: "Accents on dark" }
  roles:
    background: paper
    surface: card
    text: ink
    muted: graphite
    accent: verdigris
    stamp: stamp-red
    highlight: brass
layout:
  grid: "12 columns; a 2px ink rule and a numbered margin column (No. 01 to 06) down the left of each section; deliberate offset and tilted tickets"
  density: balanced
  radius: "0 on panels, tickets with notched edges"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Mechanical and slow: a dial hand sweeping, ticket stamps landing; all off under reduced motion", durationMs: 600 }
signatures:
  - "Each watch is a job ticket: numbered, with a perforated stub, hand-style stamped status, and a mono data block."
  - "Before/after is a draggable dial-split: one dial, aged on the left of the handle and restored on the right."
  - "The appointment request is an intake ticket the visitor fills in, with the ticket number and stub updating live."
  - "Services are an exploded-view caliber plate with numbered leader lines instead of icon cards."
avoid:
  - "Near-black plus gold luxury-watch hero with macro photography"
  - "Centered hero with two buttons and three icon cards"
  - "Inter everywhere, gradients, glassmorphism"
  - "Stock testimonial carousel"
---

## Rationale

Clients come either as collectors who read provenance closely, or as heirs who are nervous about handing over something irreplaceable. Both are reassured by paperwork: a numbered ticket, a stated finding, a stamped result. The ledger language makes the atelier's honesty the aesthetic. Warm paper and ink separate it from the black-and-gold luxury norm, and verdigris, the green of old brass, is the single accent. Brass appears only on dark ink panels, where it contrasts well.
