---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices across hundreds of client books and flags only the mismatches for review.
  audience: ["Accounting firm partners deciding whether to trust it", "Bookkeepers who work in it for hours every day"]
  personality: [forensic, unhurried, exact, dry]
direction:
  name: Split Stick
  concept: The medieval tally stick was the first reconciliation tool. It was notched, split lengthwise, and each party kept a half. If the halves fit, the debt was true. Tally is that, for bank lines and invoices. The page is a ledger index in dark oiled wood and chalk, and every row carries a pair of notched halves that either align or do not.
  references: ["English Exchequer tally sticks", "Ruled ledger paper", "Brass stamping on account books"]
  seed: { total: 70, source: Materials, ground: Dark, hue: 70, type: Serif, font: Newsreader, composition: Index }
  explored:
    - { name: Night Close, reason: "Rituals source with a month-end clock as the primary object. Loses because a clock says urgency, not trust, and it echoes generic dashboards." }
    - { name: Carbon Copy, reason: "Printed-artifact concept on pale paper, Bands composition, with a mismatch shown as a torn carbon slip. Strong, but light cream paper is the default accounting look and a partner would not read it as new." }
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: "Headlines, row titles, large amounts in italic" }
  body: { family: Instrument Sans, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Running text, labels, buttons" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Amounts, dates, references, ledger cells" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    oiled-wood: { value: "#14160a", role: "page ground, deep shade of hue 70" }
    ledger-green: { value: "#1c1f0f", role: "raised rows and panels" }
    rule: { value: "#3a3d22", role: "ruled lines" }
    chalk: { value: "#efeBd6", role: "body text" }
    dust: { value: "#a8a68a", role: "secondary text" }
    brass: { value: "#d8b650", role: "accent, primary action, notches" }
    lichen: { value: "#a9c46a", role: "matched" }
    rust: { value: "#e8825a", role: "mismatch" }
  roles:
    background: oiled-wood
    surface: ledger-green
    text: chalk
    muted: dust
    accent: brass
    border: rule
    match: lichen
    flag: rust
layout:
  composition: Index
  grid: "Ruled table of full-width rows, 12 columns inside; rows vary in height by importance; sections alternate full-bleed, narrow column and left-hung."
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Notch halves slide together once on entering view; nothing loops", durationMs: 600 }
components:
  ledger-row:
    kind: table row link
    purpose: Primary object and site navigation. A bank line paired with an invoice, opening a section.
    look: Hairline rules above and below, date and amount in mono at left, payer name in Newsreader, a stick-pair of notches in the middle, status word at right. Mismatched rows are taller and show the difference.
    fill: ledger-green
    text: chalk
    border: rule
    states: { hover: "Row background lifts to ledger-green and the notch halves move 4px closer", focus: "2px brass outline offset 2px", flagged: "Rust left edge, difference shown in rust mono" }
  stick-pair:
    kind: graphic
    purpose: Shows a match; two halves with notches that align or are visibly offset.
    look: Two thin horizontal bars with notch cuts. Aligned is lichen, offset is rust with a gap.
    fill: ledger-green
    text: chalk
  book-demo-button:
    kind: button
    purpose: The single main action.
    look: Solid brass rectangle, square corners, dark text, a small split-notch glyph.
    fill: brass
    text: oiled-wood
    states: { hover: "Chalk fill", focus: "2px chalk outline offset 3px", disabled: "Dust text on rule fill" }
  demo-field:
    kind: input
    purpose: Demo booking form fields.
    look: Underline-only field on ground, label above in small caps, mono value.
    border: rule
    text: chalk
    states: { focus: "Brass underline 2px", error: "Rust underline with message" }
signatures:
  - "Every ledger row carries a stick-pair graphic: two notched halves that align (matched) or are offset (mismatch)."
  - "The first screen is the ledger itself, a live-looking ruled index of bank lines, with a taller flagged row that shows the exact difference."
  - "Amounts set in italic Newsreader at display size, with cents in mono."
avoid:
  - "Centered hero with two buttons and a dashboard screenshot"
  - "Row of three equal feature cards with icons"
  - "Blue or purple gradients, glassmorphism, glow"
  - "Logo cloud and testimonial carousel with invented customers"
  - "Green check-mark confetti for success"
---

## Rationale

Partners buy trust; bookkeepers live in tables. The tally stick makes the product's whole claim physical: two halves that fit. The Index composition puts the primary object, a list of bank transactions with their matches (a ranking shaped by what needs attention, plus a set), in the dominant area from the first pixel. Rows are the navigation: each opens to How matching works, Exceptions, Speed, Security and Demo. Dark oiled ground in hue 70 with brass and chalk reads as serious, tactile and unhurried, and lowers fatigue for all-day users. Contrast: chalk on ground is above 13:1, rust and lichen are used on ground at above 4.5:1.

Risk: dark pages can feel moody for a finance buyer. Mitigated with generous chalk text, plain language and hard numbers.
