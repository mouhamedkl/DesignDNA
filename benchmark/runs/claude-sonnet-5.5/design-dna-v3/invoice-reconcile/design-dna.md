---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices and flags mismatches for review, built for accounting firms with hundreds of small-business clients.
  audience: [Firm partners (buyers), Bookkeepers (daily users, hours per day)]
  personality: [exacting, unhurried, load-bearing, quietly confident, forensic]
direction:
  name: Split Stick
  concept: Medieval tally sticks were notched, then split lengthwise; invoice and payment were proven by the two halves fitting together. Tally treats every reconciliation as a split stick, so a match is two halves that fit and a mismatch is a pair whose notches are visibly offset.
  references: [English Exchequer tally sticks, Brass-and-baize counting houses, Hand-ruled ledger columns]
  seed: { total: 70, source: "0 Materials", ground: "1 Dark", type: "0 Serif" }
  explored:
    - { name: Ruled Ledger, reason: "Light cream paper with green rules was warmer but is the most predictable accounting look and weakens the all-day screen story." }
    - { name: Signal Board, reason: "Saturated color-field departures-board concept was loud and fast but reads as logistics, and weakens partner trust." }
typography:
  display: { family: "Fraunces", fallback: "Georgia, serif", weights: [400, 600], usage: "Headlines and large figures" }
  body: { family: "Hanken Grotesk", fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Body, UI" }
  mono: { family: "IBM Plex Mono", fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Amounts, references, dates" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    charred-oak: { value: "#14110d", role: "page ground" }
    oak-board: { value: "#1e1a14", role: "raised surface" }
    parchment: { value: "#ece3d0", role: "text" }
    ash: { value: "#a89f8b", role: "muted text" }
    brass: { value: "#d6a449", role: "accent, notch" }
    verdigris: { value: "#8fbf9f", role: "matched" }
    ember: { value: "#e8785a", role: "mismatch" }
  roles:
    background: charred-oak
    surface: oak-board
    text: parchment
    muted: ash
    accent: brass
    match: verdigris
    flag: ember
layout:
  grid: "12-column, asymmetric; a 1px hairline spine runs the page like a stick's split line"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Halves slide together and click into place once; nothing loops", durationMs: 600 }
signatures:
  - "Reconciliation rows drawn as split sticks: invoice half and bank half with a zigzag split edge; matches fit flush, mismatches sit offset with an ember gap."
  - "Brass notch marks (tick clusters) as section markers and list bullets instead of icons."
  - "Amounts always set in tabular mono against Fraunces headlines."
avoid:
  - "Centered hero with two buttons over a dashboard screenshot"
  - "Blue/purple gradients, glassmorphism, glow blobs"
  - "Icon-topped three-card feature rows"
  - "Fake logo clouds and invented testimonials"
  - "Inter for everything"
---

## Rationale

Partners buy on trust and speed; bookkeepers live in the tool for hours. A dark, low-glare ground with warm text is kind to long sessions and signals gravity. The tally-stick metaphor makes the product's one job legible at a glance: two halves that fit, or do not. Serif display lends the lineage of record-keeping; mono numerals make amounts scannable. Colors for match and mismatch are paired with shape and text so status never depends on color alone. Parchment on charred oak is about 15:1, ash about 7:1.
