---
version: 1
product:
  name: The Seed Commons
  summary: A community seed library in a public library branch where members borrow heirloom seeds in spring, return saved seeds in autumn, and meet at a monthly seed-swap.
  audience:
    - First-time home gardeners of all ages
    - Elderly volunteers who run the desk and read the site on tablets and large phones
  personality:
    - sun-warmed
    - patient
    - handed-over
    - plainspoken
direction:
  name: Packet Light
  concept: The page is the green of new leaves seen with the sun behind them, and everything placed on it is a paper seed packet, the kind with a hand-stamped label, a tear-off top and a window of light. Stock is shown as packets laid on the leaf-green field; borrowing is a seasonal arc that follows the sun from spring lending to autumn returning.
  references:
    - Hand-stamped envelope seed packets and library catalogue cards
    - Late-afternoon light through young leaves
    - Wooden card-catalogue drawers
  seed: { total: 158, source: "Nature and light", ground: "Color field", hue: 86, type: "Slab serif or monospace", font: "Zilla Slab" }
  explored:
    - { name: Catalogue Drawer, reason: "Printed-artifact concept on a light paper ground; handsome but reads as a generic archive and loses the living, seasonal feel." }
    - { name: Night Soil, reason: "Dark earth ground with glowing seed specimens; low-contrast risk for elderly readers and cold for a friendly library desk." }
typography:
  display: { family: "Zilla Slab", fallback: "Rockwell, Georgia, serif", weights: [500, 700], usage: "Headings, packet names, big numerals" }
  body: { family: "Atkinson Hyperlegible", fallback: "Verdana, system-ui, sans-serif", weights: [400, 700], usage: "All reading text, 18px base" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    leaf: { value: "#92cd3e", role: "Page ground, sun through leaves" }
    ink: { value: "#14210a", role: "Text on leaf and paper" }
    paper: { value: "#fbf5e1", role: "Packet and card surface" }
    sun: { value: "#f4c63a", role: "Highlight, sun arc, focus ring partner" }
    rust: { value: "#8a3410", role: "Accent: stamps, links on paper" }
    bark: { value: "#2f4a12", role: "Muted text and deep green panels" }
  roles:
    background: leaf
    surface: paper
    text: ink
    muted: bark
    accent: rust
    highlight: sun
layout:
  grid: "12-column, packets on a slightly rotated rhythm; wide hero, narrower reading columns (max 62ch)"
  density: airy
  radius: "4px with a zigzag tear-top on packets"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Slow sun sweep across the arc and gentle packet lift on hover; none under reduced motion", durationMs: 250 }
components:
  seed-packet:
    kind: card
    purpose: One variety in stock this season
    look: "Cream paper envelope with zigzag torn top, stamped slab name, latin name in small caps, a round window with the seed colour, and a stamped stock count in rust."
    fill: paper
    text: ink
    border: ink
    states:
      hover: "Lifts 4px and straightens its tilt"
      focus: "3px ink outline with sun halo"
      empty: "Stamp reads BORROWED OUT in rust, packet is flattened"
  season-arc:
    kind: diagram
    purpose: Shows the borrow and return year
    look: "Half-circle sun path across the hero with four stops (Borrow, Grow, Save, Return) on a sun-yellow track over ink."
    fill: ink
    text: paper
    states:
      focus: "Each stop is a link with a 3px sun outline"
  stamp-button:
    kind: button
    purpose: Primary action such as Join the swap
    look: "Ink rectangle with paper text, slab 700, 56px tall, offset sun-yellow hard shadow like an ink pad."
    fill: ink
    text: paper
    states:
      hover: "Shadow collapses, button moves into it"
      focus: "4px sun outline plus 2px paper gap"
  swap-ticket:
    kind: card
    purpose: Seed-swap date and details
    look: "Cream ticket with perforated left stub holding the date numeral, rust stamp text."
    fill: paper
    text: ink
    border: rust
    states:
      focus: "3px ink outline"
signatures:
  - "Stock list built as seed packets with zigzag torn tops and a round seed window, laid on the green field at slight tilts"
  - "A sun-arc season dial in the hero tracing borrow (spring) to return (autumn) with a sun-yellow dot"
  - "Large stamped numerals and rust ink-stamp labels (IN STOCK, 12 LEFT) instead of badges"
  - "Seed-swap shown as a perforated ticket with a tear-off date stub"
avoid:
  - "Centered hero with two buttons and stock photo"
  - "Three-icon feature card row"
  - "Pastel gradients, blobs and glassmorphism"
  - "Inter or system font for everything"
  - "Low-contrast grey body text on the green ground"
---

## Rationale

The seed set a leaf-green colour field, nature-and-light as the concept and a slab serif for display. That suits a seed library: slab serifs echo stamped library labels and are sturdy at large sizes for older eyes, and the field green is the colour of the thing being grown. The risk of a saturated ground is legibility, so all reading text sits in near-black ink on either the field (over 7:1) or cream packet paper (over 14:1), and the body size starts at 18px. First-timers need to understand the loop quickly, so the season arc shows the whole year (borrow, grow, save, return) before any detail. Packets double as the stock list, which keeps the page concrete: you can see what you could take home.

## Pages

Single page: hero with season arc, in-stock packets, how it works, seed-swap, visit and rules.
