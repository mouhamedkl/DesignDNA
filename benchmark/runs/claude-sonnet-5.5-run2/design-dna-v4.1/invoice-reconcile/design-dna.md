---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices for accounting firms with hundreds of small-business clients, and flags mismatches for review.
  audience: [Firm partners who buy it, Bookkeepers who work in it for hours every day]
  personality: [forensic, unhurried, exact, dry-witted]
direction:
  name: Split Stick
  concept: The medieval tally stick was notched, then split lengthwise so creditor and debtor each kept half; a match was proven when the notches lined up. Tally's whole page is that object. Bank and invoice are the two halves, a match is notches that meet, a mismatch is a notch that does not. Dark, oiled-wood ground, brass notches, a serif that reads like a ledger hand.
  references: [English Exchequer tally sticks, Ledger rulings and column paper, Brass instrument engraving]
  seed: { total: 70, source: Materials, ground: Dark, hue: 70, type: Serif, font: Newsreader }
  explored:
    - { name: Carbon Copy, reason: Printed-artifact concept (triplicate invoice forms, pastel on paper) is warm but light grounds read as stationery and weaken the fast, trustworthy signal for partners. }
    - { name: Night Shift Console, reason: Instrument-panel concept for bookkeepers at a desk all day is accurate but is the default look of fintech dashboards. }
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: Headlines, large figures, italic for emphasis }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: Paragraphs, UI labels, form fields }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Amounts, dates, references, status tags }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    oiled-wood: { value: "#17150a", role: page background, deep shade of hue 70 }
    cut-wood: { value: "#221f10", role: raised surfaces }
    grain: { value: "#3a3620", role: rules and notch shadows }
    parchment: { value: "#efe9d2", role: body text }
    dust: { value: "#aaa58a", role: secondary text }
    brass: { value: "#e3b94f", role: accent, matched notches, primary action }
    clay: { value: "#e8785a", role: mismatch and flagged items only }
  roles:
    background: oiled-wood
    surface: cut-wood
    text: parchment
    muted: dust
    accent: brass
    rule: grain
    alert: clay
layout:
  grid: 12-column, left-aligned, wide gutters; horizontal stick motif spans the full width and breaks the column grid
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: Notches slide into alignment once on load and on scroll into view; no looping animation, disabled for reduced motion, durationMs: 700 }
components:
  split-stick:
    kind: illustration
    purpose: Hero and section dividers; shows bank half and invoice half
    look: Two horizontal wooden bars stacked with a zigzag split line between them. Each carries vertical brass notches of varying width. Matched notches share a vertical position; one clay notch sits offset.
    fill: cut-wood
    border: grain
    states: { empty: bars shown without notches }
  match-row:
    kind: table
    purpose: Reconciliation ledger rows, bank amount left, invoice right, reason in the middle
    look: Mono figures in a ruled ledger. Matched rows carry a brass tick; flagged rows carry a clay left edge and a short reason.
    fill: cut-wood
    text: parchment
    border: grain
    states: { hover: row lifts to oiled-wood with a brass left edge, focus: 2px brass outline offset 2px, flagged: clay left edge }
  demo-button:
    kind: button
    purpose: Book a demo
    look: Solid brass rectangle, dark text, 2px radius, mono-weight label with an arrow.
    fill: brass
    text: oiled-wood
    states: { hover: lightens slightly and arrow shifts 4px, focus: 2px parchment outline offset 3px, disabled: grain fill }
  status-tag:
    kind: tag
    purpose: Matched, Review, Split payment labels
    look: Small mono uppercase label with a 1px border, colour by status.
    border: brass
    text: brass
  booking-field:
    kind: input
    purpose: Demo request form
    look: Underlined field on cut-wood, label above in mono caps, parchment text.
    fill: cut-wood
    text: parchment
    border: grain
    states: { focus: brass bottom border 2px plus outline, error: clay border and message }
signatures:
  - The split stick - paired bank and invoice bars whose brass notches align, with one clay notch offset - opens the page and recurs as the section divider.
  - Reconciliation shown as notch alignment - matched rows get a brass tick, mismatches a clay offset - instead of green and red badges.
  - Amounts and dates set in mono against a serif headline, laid out in ruled ledger columns.
avoid:
  - Purple or blue gradients, glassmorphism, glowing blobs
  - Three equal feature cards with icons
  - Logo cloud and testimonial carousel with invented customers
  - Stock photography of people at laptops
  - Green and red traffic-light success badges
---

## Rationale

Partners buy on trust and speed; bookkeepers live in the product for hours. A tally stick is the oldest proof of matching: two halves that fit. That makes the product's single promise visible without a screenshot. The dark oiled-wood ground (hue 70, from the seed) is easy on eyes during long sessions and feels like an archive rather than a dashboard. Brass on near-black gives 10:1 contrast; clay is reserved for mismatches so it always means one thing. Mono figures keep amounts scannable and signal precision; the serif keeps the voice human and unhurried.
