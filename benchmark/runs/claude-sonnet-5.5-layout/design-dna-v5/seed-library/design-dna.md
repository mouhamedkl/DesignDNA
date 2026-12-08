---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library at a public library branch where members borrow heirloom seeds in spring, return saved seeds in autumn, and meet at the monthly swap.
  audience: [First-time home gardeners, Experienced seed savers, Elderly volunteers and members]
  personality: [Sun-warmed, trusting, hand-stamped, patient, communal]
direction:
  name: Spring Field Ledger
  concept: The page is the first warm field of spring, a saturated new-growth green-yellow, and the library's stock sits on it as paper seed packets and stamped checkout cards. Light is the structural idea; a sun-arc across the year shows when to borrow and when to give back.
  references: [Library book-pocket checkout cards, Hand-printed seed packets, Sun path diagrams, Almanac planting tables]
  seed: { total: 158, source: Nature and light, ground: Color field, hue: 86, type: Slab serif or monospace, font: Zilla Slab, composition: Uneven modules }
  explored:
    - { name: Cold Frame, reason: "Dark soil-brown ground with a Poster composition was striking but made small seed names hard to read for elderly members and lost the warmth of spring." }
    - { name: Card Catalog Index, reason: "A pure ruled Index in cream paper was clearest but a different feel from the seeded direction, read as a generic library OPAC, and ignored the sun and season idea." }
typography:
  display: { family: Zilla Slab, fallback: "Georgia, serif", weights: [500, 700], usage: Headlines, seed names, big numerals }
  body: { family: Public Sans, fallback: "system-ui, sans-serif", weights: [400, 600], usage: Running text at 18px }
  mono: { family: DM Mono, fallback: "ui-monospace, monospace", weights: [400, 500], usage: Stamps, dates, counts, labels }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    field: { value: "#c3d63a", role: Main page ground, new-growth yellow-green }
    paper: { value: "#f6f2dc", role: Packet and card surfaces }
    ink: { value: "#17210a", role: Text }
    moss: { value: "#3b4a12", role: Secondary text and rules }
    tomato: { value: "#b3321a", role: Stamp ink and action accent }
    sun: { value: "#f2c230", role: Sun arc highlight }
    packet: { value: "#fffdf0", role: Seed packet face on paper }
    paper-dim: { value: "#e6e2c6", role: Secondary text on ink }
  roles:
    background: field
    surface: paper
    text: ink
    muted: moss
    accent: tomato
    highlight: sun
layout:
  composition: Uneven modules
  grid: "12-column asymmetric module grid; one stock module spans 8 columns and about two thirds of the first screen height, with smaller modules of different sizes beside and below it."
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Slow, small: packets tilt a few degrees on hover, the sun marker eases along the arc once on load.", durationMs: 240 }
components:
  seed-packet:
    kind: card
    purpose: One variety in the season's stock, the most repeated object.
    look: Cream paper envelope with a folded top flap, variety name in Zilla Slab, a mono line for type and days to harvest, and a stamped count of packets left. Packets vary in height by availability.
    fill: paper
    text: ink
    border: moss
    states: { hover: "Tilts 1.5 degrees and lifts 4px", focus: "3px ink outline offset 3px", empty: "Stamp reads ON LOAN in tomato and the packet is dimmed with a diagonal band" }
  checkout-card:
    kind: card
    purpose: How borrowing and returning works, written as a library due-date card.
    look: Ruled card with a punched hole, rows of stamped dates in DM Mono, steps written as entries on the lines.
    fill: paper
    text: ink
    border: moss
    states: { focus: "3px ink outline" }
  season-filter:
    kind: tab
    purpose: Filter the stock by plant type.
    look: Tab strip styled like drawer index tabs; selected tab is ink with paper text.
    fill: paper
    text: ink
    border: ink
    states: { hover: "Underline in tomato", focus: "3px ink outline offset 2px", selected: "Ink fill, paper text" }
  stamp-button:
    kind: button
    purpose: Main actions such as Join, Add to swap list.
    look: Rectangular ink button with tomato rubber-stamp border offset, mono uppercase label at 16px, minimum 48px tall.
    fill: ink
    text: paper
    border: ink
    states: { hover: "Fill shifts to tomato", focus: "3px paper then 3px ink double outline", disabled: "Moss fill at 60 percent" }
  sun-arc:
    kind: figure
    purpose: Shows the year as a half circle of daylight with Borrow and Return windows and today's marker.
    look: Semicircle drawn in thin ink line with a sun-colored band for borrow and tomato band for return, months in DM Mono.
    fill: paper
    text: ink
    border: ink
signatures:
  - Seed stock shown as paper seed packets with folded flaps, varying in height by how many are left, each carrying a rubber-stamped count in tomato ink.
  - A sun-arc of the year with today's marker, marking the Borrow and Return windows, used as the season indicator and the borrowing explainer.
  - Borrowing steps written as entries on a library due-date checkout card with a punched hole and stamped dates.
  - The whole page is a saturated yellow-green field; paper objects sit on it with a hard 4px ink offset shadow rather than soft blur.
avoid:
  - Centered hero with two buttons and a mockup
  - Row of three equal feature cards with icons
  - Pastel sage and cream "organic wellness" palette
  - Stock photos of hands holding soil
  - Purple or blue gradients, glassmorphism
  - Leaf icons as decoration
  - Every section sharing one container width
---

## Rationale

The seed gave Nature and light, a color field at hue 86, a slab or mono display face and Uneven modules. A seed library is about seasons and sun, so a sun-arc turns the borrow-and-return cycle into one glanceable figure. The field is a strong yellow-green; all reading happens on cream paper surfaces or in ink on the field, both above 4.5:1, which matters for older members.

The primary object is the season's stock, a Set that is scanned and filtered. It fills the dominant module, about two thirds of the first screen, as a shelf of seed packets of different heights with drawer-tab filters. Smaller modules of unequal size hold the sun-arc (Sequence), the next swap (a date Quantity), library hours and the join action. Below the first screen the page changes width: a narrow checkout card for the how-it-works Story, a wide swap schedule, and a full-bleed closing band.

Libraries are trusted, slow, tactile places. Stamps, due-date cards and paper packets keep the site human and low-tech without nostalgia kitsch. Type is 18px body with 48px touch targets, plain wording and no dependence on hover.
