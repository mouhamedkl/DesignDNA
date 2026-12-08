---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices for accounting firms with hundreds of small-business clients and flags mismatches for review.
  audience:
    - Accounting firm partners who sign off on the purchase
    - Bookkeepers who work in the review queue for hours every day
  personality:
    - forensic
    - unhurried
    - exact
    - quietly confident
direction:
  name: Split Hazel
  concept: A tally stick was a hazel rod notched with the amount owed, then split lengthwise so debtor and creditor each kept a half. Only two halves cut from the same stick fit back together, and that fit was the proof. Tally reconciles the same way, with a bank line on one half and an invoice on the other. A clean match is a seam that closes. A mismatch is a notch that fails to line up. The page is dark like a counting-house after hours, with cut-wood ochre as the only warm light.
  references:
    - Exchequer tally sticks (English medieval records)
    - Counting-house ledgers and notched rule marks
    - Hand-set printer's rules and figures
  seed: { total: 70, source: Materials, ground: Dark, hue: 70, type: Serif, font: Newsreader }
  explored:
    - name: Night Desk
      reason: Ritual and time of use, with a lamp-lit midnight bookkeeper theme on a color field. It was atmospheric but sentimental, and it said little about matching.
    - name: Signal Board
      reason: Departure-board and instrument-panel concept on a light ground. It read as fast but cold, and it felt like every other ops dashboard.
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: Headlines, large figures, italic emphasis }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: Body copy, UI labels, buttons }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Amounts, dates, invoice numbers, key hints }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    hazel-night: { value: "#14160b", role: Page background, a deep shade of hue 70 }
    hazel-bark: { value: "#1e2113", role: Raised surface }
    cut-ochre: { value: "#e0b85c", role: Accent, the freshly cut wood }
    parchment: { value: "#efead6", role: Body text }
    lichen: { value: "#a9ab8f", role: Muted text }
    seam-green: { value: "#a6c97e", role: Matched }
    notch-rust: { value: "#f08a63", role: Mismatch and flag }
    grain-line: { value: "#3a3e26", role: Hairlines and borders }
  roles:
    background: hazel-night
    surface: hazel-bark
    text: parchment
    muted: lichen
    accent: cut-ochre
    matched: seam-green
    flag: notch-rust
    border: grain-line
layout:
  grid: 12 columns, 1180px max, asymmetric. Copy takes the left 7 columns and stick-like exhibits bleed to the right edge. Sections alternate narrow and wide.
  density: balanced
  radius: 2px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: Seams close slowly on scroll into view; reduced to none with prefers-reduced-motion, durationMs: 700 }
components:
  split-stick:
    kind: card
    purpose: One reconciled item, bank transaction on the left half and invoice on the right half
    look: Two panels joined by a zigzag cut seam made with clip-path. Notch ticks run along the top edge of each half. Left half holds the date, payer and amount in mono. Right half holds the invoice number, client and amount.
    fill: hazel-bark
    text: parchment
    border: grain-line
    states:
      matched: Seam is closed, ticks align, small seam-green check label
      mismatch: Halves sit apart with a gap, one tick is offset in notch-rust, with a reason label
      hover: Border shifts to cut-ochre
      focus: 2px cut-ochre outline with 3px offset
  demo-button:
    kind: button
    purpose: Main action, Book a demo
    look: Solid cut-ochre block, dark text, 2px radius, with a small notched corner cut on the top right. Label is semibold body font.
    fill: cut-ochre
    text: hazel-night
    states:
      hover: Lifts 2px and brightens
      focus: 3px parchment outline with 3px offset
      disabled: 50 percent opacity
  review-row:
    kind: table
    purpose: The mismatch queue shown in the bookkeeper section
    look: Dense mono rows with a status mark at the left, amounts right-aligned, hairline dividers, and a key hint chip on the active row.
    fill: hazel-bark
    text: parchment
    border: grain-line
    states:
      active: Left rule in cut-ochre and a lighter surface
      accepted: Row dims and the status mark turns seam-green
      focus: 2px cut-ochre outline
  tally-marks:
    kind: marker
    purpose: Step numbers in how-it-works
    look: Vertical strokes in cut-ochre grouped by five, with a diagonal strike for the fifth.
    fill: hazel-night
    text: cut-ochre
  booking-form:
    kind: input
    purpose: Demo booking
    look: Underlined fields with no boxes, mono labels above, and a large submit block.
    fill: hazel-bark
    text: parchment
    border: grain-line
    states:
      focus: Underline thickens to 2px cut-ochre
      error: Underline and message in notch-rust
      hover: Underline brightens
signatures:
  - The hero exhibit is a column of bank-to-invoice pairs, each cut as a split tally stick with a zigzag seam. Matched pairs close, and mismatched pairs sit apart with an offset notch.
  - Step numbers are drawn as tally marks, strokes in fives, rather than digits.
  - Amounts and invoice numbers are always set in mono with tabular figures, so columns line up like a ledger.
  - A live keyboard-driven review queue demo, where J and K move and Enter accepts, shows the speed instead of describing it.
avoid:
  - Centered hero with two buttons and a dashboard screenshot
  - Blue or purple gradients, glass cards and glowing blobs
  - Rows of three icon feature cards
  - Logo cloud and testimonial carousel
  - Inter or system fonts for the whole page
  - Stock photos of people at laptops
---

## Rationale

Partners buy on trust and bookkeepers live in the tool, so the page has to feel exact before it claims anything. A tally stick is the original reconciliation instrument: two halves that either fit or do not. Using it as the material concept (seed: Materials) gives a product-specific visual in which a mismatch can be seen as a notch that fails to line up. That is also the product's core promise.

The dark hazel ground (hue 70, seeded) suits people who stare at it for hours and reads as a counting-house rather than a SaaS dashboard. Newsreader gives the headline the weight of a ledger. Mono figures give the numbers the authority of a printed record. Parchment on hazel-night is about 15:1, and lichen muted text is above 7:1, so long reading stays comfortable. Ochre is used only for action and for the sense of cut wood, and rust is reserved for what needs a human.
