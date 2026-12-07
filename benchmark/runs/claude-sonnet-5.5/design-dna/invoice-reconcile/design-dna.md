---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices and flags mismatches for review, built for accounting firms with hundreds of small-business clients.
  audience: [Accounting firm partners (buyers), Bookkeepers (daily users, hours per day)]
  personality: [forensic, unhurried, exact, dry]
direction:
  name: Ruled Ledger
  concept: The page is a page of a bookkeeper's ledger. Warm paper, ruled lines, tabular figures, green tick marks for matched items and a red pencil circle for the ones that need a human. The product's work (ticking things off) is the visual language.
  references: [Columnar accounting pads, auditor tick-and-tie marks, cheque-book stubs]
  explored:
    - { name: Control Room, reason: Dark dense terminal dashboard suits bookkeepers but reads as every dev tool and cold to partners buying trust. }
    - { name: Quiet Swiss, reason: Airy neutral grid with one blue accent is credible but indistinguishable from other fintech sites. }
typography:
  display: { family: Instrument Serif, fallback: Georgia, serif, weights: [400], usage: Headlines and large figures }
  body: { family: IBM Plex Sans, fallback: system-ui, sans-serif, weights: [400, 500, 600], usage: Body and UI }
  mono: { family: IBM Plex Mono, fallback: ui-monospace, monospace, weights: [400, 500], usage: Amounts, dates, references, labels }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: light
  palette:
    paper: { value: "#f4efe3", role: page }
    sheet: { value: "#fbf8ef", role: raised surface }
    ink: { value: "#1b1f1a", role: text }
    pencil: { value: "#545a4e", role: muted text }
    rule: { value: "#cdc5ac", role: ruled lines }
    tick-green: { value: "#1d6b43", role: matched, primary action }
    red-pencil: { value: "#a62a1c", role: mismatch }
  roles:
    background: paper
    surface: sheet
    text: ink
    muted: pencil
    accent: tick-green
    border: rule
    alert: red-pencil
layout:
  grid: 12-column with a fixed left margin rail, content sits on ruled horizontal lines
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: Ticks draw in sequentially, nothing else moves, durationMs: 400 }
signatures:
  - Hero shows a live reconciliation ledger where green ticks draw in row by row and one row gets a hand-drawn red pencil circle
  - Section headings sit on ruled lines with a mono folio number in a left margin rail, like ledger pages
  - All money is IBM Plex Mono tabular figures, right-aligned with dotted leaders
avoid:
  - Centered hero with two buttons over a dashboard screenshot
  - Purple or blue gradients, glass, glow blobs
  - Three icon cards in a row
  - Logo cloud and fabricated testimonial carousel
  - Inter or system font everywhere
---

## Rationale

Partners buy on trust; bookkeepers live in the tool for hours. A ledger idiom signals accounting competence instantly, warm paper is easier over long reads than stark white, and mono tabular numerals make every figure checkable. Red is reserved for mismatches and green for matches so the colour carries meaning, as it will in the product. Sharp corners and rules convey precision.
