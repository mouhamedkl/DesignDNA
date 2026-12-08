---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices for accounting firms and flags mismatches for review.
  audience:
    - Accounting firm partners who decide whether to buy
    - Bookkeepers who work in the matching queue for hours each day
  personality:
    - forensic
    - unhurried
    - tactile
    - exact
direction:
  name: Split Hazel
  concept: A medieval tally stick was notched, then split lengthwise so debtor and creditor each kept a half; the two halves only fit if the record is true. Tally reconciles two records the same way, so the whole page is built as cut wood and ink - dark bark ground, pale heartwood text, notches that match or visibly do not.
  references:
    - Exchequer tally sticks (split hazel, England 12th to 19th century)
    - Ledger book rulings and carpenter's pencil marks
  seed:
    total: 70
    source: Materials
    ground: Dark
    hue: 70
    type: Serif
    font: Newsreader
  explored:
    - name: Bank Slip Mono
      reason: Printed-receipt concept on a pale ground is the expected look for finance tools and would not use the seeded dark ground.
    - name: Night Desk
      reason: Ritual-of-use concept (bookkeeper at 11pm with a single lamp) was moody but drifted toward generic dark dashboard styling.
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: "Headlines, large figures, italic emphasis" }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Paragraphs, UI, buttons" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: "Amounts, dates, references, labels" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    bark: { value: "#14160b", role: "page ground, deep hazel bark" }
    hazel: { value: "#1d2012", role: "raised panels" }
    cut: { value: "#2b2f1b", role: "rules and lines" }
    heartwood: { value: "#ece4c4", role: "primary text, freshly cut wood" }
    sapwood: { value: "#a9a98a", role: "secondary text" }
    lichen: { value: "#c6d46a", role: "matched, primary action" }
    ember: { value: "#f0894a", role: "mismatch, flagged for review" }
    ink: { value: "#14160b", role: "text on light fills" }
  roles:
    background: bark
    surface: hazel
    text: heartwood
    muted: sapwood
    accent: lichen
    flag: ember
    rule: cut
layout:
  grid: 12 columns, content to 1180px, asymmetric 7/5 and 5/7 splits that alternate; one full-bleed stick band
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Halves slide together once on load; notch hover nudges a row. Disabled under reduced motion.", durationMs: 600 }
components:
  tally-stick:
    kind: illustration
    purpose: Hero and section dividers; shows bank half and invoice half
    look: Two horizontal wood slabs separated by a thin gap, edges cut as square tabs and matching slots; matched tabs in heartwood, the one mismatched tab in ember with a small flag label.
    fill: hazel
    text: heartwood
    border: cut
  demo-button:
    kind: button
    purpose: Book a demo
    look: Lichen solid rectangle, ink text, 600 weight, 2px radius, a small notch cut out of the right edge.
    fill: lichen
    text: ink
    states:
      hover: Fill lightens slightly and notch shifts 3px
      focus: 3px heartwood outline offset 3px
      disabled: Fill cut, text sapwood
  match-ledger:
    kind: table
    purpose: Sample reconciliation queue
    look: Mono figures in two columns, bank on the left and invoice on the right, joined by a status mark; flagged rows have an ember left rule.
    fill: hazel
    text: heartwood
    border: cut
    states:
      hover: Row background lifts to cut
      focus: Row outline 2px lichen
  flag-chip:
    kind: badge
    purpose: Marks mismatch reasons
    look: Mono uppercase 12px text with ember border and no fill.
    text: ember
    border: ember
  booking-input:
    kind: input
    purpose: Demo request form
    look: Bottom-ruled field on hazel, mono label above, heartwood text.
    fill: hazel
    text: heartwood
    border: sapwood
    states:
      focus: Bottom rule becomes 2px lichen
      error: Rule and message in ember
  nav-link:
    kind: link
    purpose: Header navigation
    look: Small sapwood text, heartwood on hover with a short notch underline.
    text: sapwood
    states:
      hover: Heartwood text
      focus: 2px lichen outline
signatures:
  - Hero is a tally stick split lengthwise into a bank half and an invoice half whose notches match, with one notch visibly off and flagged in ember.
  - Amounts and dates are set in mono and always shown as paired halves (bank / invoice).
  - Section dividers are notch rows cut into a hairline, with counted tally marks standing in for section numbers.
avoid:
  - Three equal feature cards with icons
  - Blue or violet gradients, glass, glowing blobs
  - Centered hero with two buttons over a dashboard screenshot
  - Logo cloud and invented testimonials
  - Inter or system font for everything
---

## Rationale

Partners buy trust and bookkeepers need to live in it all day. A tally stick is the original two-party proof: either the halves fit or they do not. That idea explains the product in one image and signals exactness without the usual finance blue. The dark hazel ground cuts glare for people staring at queues for hours, while heartwood text holds well above 4.5:1. Newsreader gives the partner-facing voice gravity, Hanken Grotesk keeps UI quiet, and IBM Plex Mono keeps figures aligned. Lichen means matched and is the only action color; ember appears only where a human must look, so it keeps its meaning.
