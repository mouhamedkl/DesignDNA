---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices for accounting firms with hundreds of small-business clients, and flags mismatches for review.
  audience:
    - Accounting firm partners who sign off on the tool
    - Bookkeepers who work in it for hours every day
  personality:
    - forensic
    - unhurried
    - exact
    - dry
direction:
  name: Split Stick
  concept: The medieval tally stick was a notched hazel rod split lengthwise; the creditor kept the stock and the debtor the foil, and a debt was settled only when the two halves fitted. Reconciliation is that act. The page is dark oiled wood and cut cream, every figure is a notch, and a mismatch is the one notch that does not line up.
  references:
    - English Exchequer tally sticks
    - Ledger rulings and green-bar paper
    - Hand-cut wood type labels
  seed: { total: 70, source: Materials, ground: Dark, hue: 70, type: Serif, font: Newsreader }
  explored:
    - { name: Green Bar, reason: "Light ground and printed-ledger concept; correct for the domain but the ground differs from the seed and it reads as nostalgia for software meant to feel fast." }
    - { name: Night Desk, reason: "Dark instrument-panel concept with condensed type and a glowing ticker; fits the all-day bookkeeper but is the generic fintech dark dashboard and weak for partners." }
typography:
  display: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: Headlines and large figures, optical size at large sizes }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: Body copy, UI labels, buttons }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Amounts, dates, references, ledger rows }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    oiled-wood: { value: "#14160a", role: page ground, deep shade of hue 70 }
    plank: { value: "#1e2110", role: raised surface }
    grain: { value: "#3b4022", role: hairlines and notch shadows }
    cut-cream: { value: "#ece8d2", role: body text and fresh-cut wood }
    dust: { value: "#a9ac90", role: muted text }
    hazel-green: { value: "#c6d65a", role: matched, primary action }
    ember: { value: "#f29a63", role: mismatch and flagged for review }
  roles:
    background: oiled-wood
    surface: plank
    text: cut-cream
    muted: dust
    accent: hazel-green
    border: grain
    warning: ember
layout:
  grid: 12 columns, left-aligned asymmetric; the stick spans edge to edge, copy sits on a narrow column
  density: balanced
  radius: 2px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: Notches settle into place on load; the split halves slide together once. Nothing loops., durationMs: 500 }
components:
  split-stick:
    kind: illustration
    purpose: Hero and section dividers; shows two halves with a zigzag cut and notches that match, plus one that does not
    look: Two horizontal cream bars with a stepped cut between them, vertical notches of varying width on the top edge, one notch in ember offset by a few pixels.
    fill: cut-cream
    border: grain
    states: { focus: not interactive, hover: not interactive }
  ledger-row:
    kind: table
    purpose: The bank line against its invoice, with status
    look: Mono amounts right-aligned, a hairline between rows, a status notch at the left in hazel-green when matched or ember when flagged, flagged rows tinted with a faint ember wash.
    fill: plank
    text: cut-cream
    border: grain
    states: { hover: row background lifts to oiled-wood, focus: 2px hazel-green outline inset, flagged: ember notch and wash }
  book-demo-button:
    kind: button
    purpose: The single primary action
    look: Solid hazel-green block, dark text, 2px radius, a small notch cut out of the top edge, 52px tall.
    fill: hazel-green
    text: oiled-wood
    states: { hover: lifts 2px and brightens, focus: 3px cut-cream outline with 3px offset, disabled: dust fill at 50 percent }
  field:
    kind: input
    purpose: Demo booking form inputs
    look: Underlined input on plank, label above in dust, mono for numbers, ember border and message on error.
    fill: plank
    text: cut-cream
    border: grain
    states: { focus: bottom border becomes 3px hazel-green, error: ember border and inline message }
  nav-link:
    kind: link
    purpose: Top navigation and inline links
    look: Plain text in cut-cream, underline drawn as a single notch on hover.
    text: cut-cream
    states: { hover: hazel-green underline, focus: 2px hazel-green outline offset 4px }
signatures:
  - The hero is a tally stick split lengthwise across the full page width, directly under the headline; one notch is ember and misaligned.
  - Every matched or flagged status anywhere is a physical notch shape, not a pill or dot.
  - Figures and ledger rows are set in mono with hairline rules, like a bookkeeper's ruled sheet cut into the wood.
avoid:
  - Purple or blue gradients, glassmorphism and glowing blobs
  - Centered hero with two buttons and a dashboard screenshot
  - Row of three equal icon cards
  - Logo cloud and testimonial carousel with invented customers
  - Inter or system font for everything
  - Invented performance statistics
---

## Rationale

Tally's job is to find the other half of every transaction. The tally stick is exactly that object, and it carries a 800-year-old reputation for being an honest record, which is what a partner needs to believe. The dark oiled-wood ground (hue 70 shade) keeps hours-long bookkeeping sessions easy on the eyes, while cream text clears 13:1 contrast. A transitional serif (Newsreader) gives partners the gravity of a ledger, Hanken Grotesk keeps the UI plain, and mono makes every amount scannable. Ember is reserved for the one thing the product exists to surface: what does not match.

## Page notes

Hero, a sample reconciliation as a ledger, how it works as split steps of different sizes, trust commitments written as plain statements, and a demo booking form. No invented customers or metrics: sample data is labelled as a sample.
