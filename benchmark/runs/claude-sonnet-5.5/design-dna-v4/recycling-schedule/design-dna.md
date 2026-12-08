---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week, what goes in each, and how holidays change pickups.
  audience:
    - Every resident, including older people and people with limited sight
    - People on slow, old phones with poor signal
  personality:
    - Plainspoken
    - Dependable
    - Patient
    - Municipal-but-warm
direction:
  name: Collection Ticket
  concept: The council's printed collection notice, the slip pushed through the door or stuck on the fridge. Every pickup is a cream paper ticket with a perforated stub, a stamped bin type and a big date, laid on deep night-blue like the bin lorry's dark round at dawn. Utilitarian print, made kind.
  references:
    - Bus and parking tickets with perforated stubs
    - Council collection calendars on fridge doors
    - Waybills and parcel labels
  seed: { total: 55, source: Printed artifacts of the domain, ground: Dark, hue: 235, type: Serif, font: Gloock }
  explored:
    - { name: Kerbside Dawn, reason: "Light sky-gradient ground from nature and light; pretty but low contrast for older eyes and gradients cost slow phones." }
    - { name: Lorry Signage, reason: "Loud yellow color-field with condensed road-sign type; fast to scan but tiring to read at length in the guide and holiday sections." }
typography:
  display: { family: Gloock, fallback: "Georgia, 'Times New Roman', serif", weights: [400], usage: Headlines, ticket dates, section titles }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, Arial, sans-serif", weights: [400, 700], usage: All running text, labels, inputs }
  scale: { base: 19, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#111a33", role: Page background, deep shade of hue 235 }
    night-raised: { value: "#1b2850", role: Panels and inputs }
    paper: { value: "#f6f0e1", role: Ticket paper and body text on dark }
    ink: { value: "#111a33", role: Text on paper }
    muted-blue: { value: "#b9c3e0", role: Secondary text }
    stamp-amber: { value: "#ffc83d", role: Main action and focus ring }
    bin-green: { value: "#79d79b", role: Food and garden bin }
    bin-blue: { value: "#7fbcff", role: Recycling bin }
    bin-grey: { value: "#d3d6de", role: General rubbish bin }
  roles:
    background: night
    surface: night-raised
    text: paper
    muted: muted-blue
    accent: stamp-amber
    on-paper: ink
layout:
  grid: Single 960px column; hero is two columns on desktop (headline and street form left, ticket stack right), one column on phones. Sections alternate flush and boxed so widths vary.
  density: airy
  radius: 4px
  spacing: { base: 8, scale: [8, 16, 24, 32, 48, 80] }
motion: { style: Almost still; tickets fade in once. No motion under reduced-motion., durationMs: 200 }
components:
  pickup-ticket:
    kind: card
    purpose: One upcoming collection, shown as a paper ticket
    look: Cream paper block with a dotted perforation line and notched circles separating a left date stub (weekday small, day number in Gloock at 3rem) from the body listing bin stamps and a one-line instruction. Ink text on paper.
    fill: paper
    text: ink
    states:
      next: Top ticket gets an amber "NEXT" tab and a slightly larger date
      moved: Shows an amber-bordered "Moved by holiday" line with the old date struck through
      empty: Dashed outline ticket reading "Enter your street to print your tickets"
  street-field:
    kind: input
    purpose: One-time street entry, remembered on the device
    look: Large 56px tall field on raised blue with a 2px paper border, visible label above, suggestions via datalist, amber submit button beside it that stacks below on phones.
    fill: night-raised
    text: paper
    border: paper
    states:
      focus: 4px amber outline offset 3px
      error: Amber message below with text, never color alone
  bin-stamp:
    kind: badge
    purpose: Names a bin by color and shape and word
    look: Outlined rounded rectangle with a bin silhouette icon whose lid shape differs per bin, the bin name in bold, in the bin color on night or ink on paper.
    fill: night-raised
    text: paper
    border: bin-blue
    states:
      focus: Not interactive in tickets; in the guide results it sits inside a focusable row
  guide-search:
    kind: input
    purpose: The "where does this go?" search
    look: Full-width search field with large label, live-filtered list of rows; each row has item name left and bin-stamp right, separated by dotted rules.
    fill: night-raised
    text: paper
    border: paper
    states:
      focus: 4px amber outline offset 3px
      empty: Plain sentence "Nothing matches. Try a shorter word, or call 0800 000 000."
  holiday-notice:
    kind: table
    purpose: Holiday schedule changes
    look: Printed notice with a thick amber top rule, date in Gloock, plain sentence of what moves where; no tiny table, rows stack on phones.
    fill: night-raised
    text: paper
    states:
      focus: Not interactive
  action-button:
    kind: button
    purpose: Main actions
    look: Amber block, ink text, bold 1.1rem, 56px tall, square-ish 4px corners, no gradient.
    fill: stamp-amber
    text: ink
    states:
      hover: Slightly lighter amber and underline
      focus: 4px paper outline offset 3px
      disabled: Never used; show validation text instead
signatures:
  - Every pickup is a cream paper ticket with perforation, notched edge circles and a date stub, stacked on the night-blue page
  - Bin types are printed stamps that differ by silhouette and word as well as color
  - The hero headline answers the question with the resident's own next date once the street is saved, in Gloock at display size
avoid:
  - Centered hero with two buttons and a screenshot
  - Row of three feature cards with icons
  - Gradients, glass, glow
  - Color-only bin identification
  - Light-gray small text and tiny type under 17px for body
  - Heavy JavaScript frameworks or large images
---

## Rationale

The seed gave printed artifacts of the domain, a dark ground at hue 235 and a serif display face. The council notice is exactly that: a printed slip. Cream tickets on night blue give roughly 15:1 contrast, which suits older eyes better than a pale-on-pale scheme, and dark flat color costs nothing on slow phones. Gloock is a sturdy high-contrast serif that stays legible at large sizes; Atkinson Hyperlegible, designed for low vision, carries all reading text at 19px. Bins are told apart by shape and word, not hue alone. There are no images, one small script, system-font fallbacks, and the street is saved on the device so the return visit is a single glance.
