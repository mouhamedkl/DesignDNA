---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience:
    - Every resident, including older people who read at large sizes
    - People on slow, old phones with patchy data
  personality:
    - unhurried
    - plainspoken
    - municipal-printed
    - dependable
direction:
  name: The Leaflet on the Bin Lid
  concept: The paper collection leaflet that lives on the fridge, rebuilt as a page. A huge flat disc of bin-lid colour is cropped off the edge of a night-blue ground, and the pickup slip, a cream printed ticket with a perforated edge, lies across the disc's rim. Colours mean bins and nothing else.
  references:
    - Council collection leaflets and fridge calendars
    - Bin lid colour coding and the bin-collar hanger tags left on kerbs
    - Parking and tram tickets with perforations
  seed: { total: 55, source: Printed artifacts of the domain, ground: Dark, hue: 235, type: Serif, font: Gloock, composition: Overlap }
  explored:
    - { name: The Kerbside Ledger, reason: "Light ground, Index composition and a mono display; reads like a timetable but loses the warmth older residents need." }
    - { name: Lid Colour Poster, reason: "Saturated colour field with a single huge weekday word; striking but a colour-field ground weakens contrast for small print and the bin colours." }
typography:
  display: { family: Gloock, fallback: "Georgia, serif", weights: [400], usage: Headlines, weekday names and the big pickup dates }
  body: { family: Atkinson Hyperlegible, fallback: "system-ui, sans-serif", weights: [400, 700], usage: All running text, forms and labels; designed for low vision }
  scale: { base: 19, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#0d1633", role: Page ground, deep shade of hue 235 }
    dusk: { value: "#17234a", role: Raised panels }
    paper: { value: "#f3ecd9", role: The printed slip }
    ink: { value: "#101938", role: Text on paper }
    chalk: { value: "#eef1f8", role: Text on night }
    mist: { value: "#a9b5d3", role: Secondary text }
    lid-blue: { value: "#4a86f2", role: Recycling bin }
    lid-green: { value: "#3fa85f", role: Garden bin }
    lid-grey: { value: "#8d96a8", role: Landfill bin }
    lid-brown: { value: "#b0763a", role: Food caddy }
    marigold: { value: "#f4b73f", role: Action and focus }
  roles:
    background: night
    surface: dusk
    text: chalk
    muted: mist
    accent: marigold
    slip: paper
    slip-text: ink
layout:
  composition: Overlap
  grid: "12 columns, fluid; the lid disc is positioned on the grid edge and crops off it; slip overlaps the disc by about a third"
  density: airy
  radius: "4px on slips, 999px only on the lid disc and bin tags"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Slip slides up 8px and fades on street change; nothing loops; all off under reduced motion", durationMs: 220 }
components:
  pickup-slip:
    kind: card
    purpose: The next pickups for the chosen street
    look: Cream paper ticket with a perforated left edge (dotted circles cut out), a big Gloock date, a bin tag per bin, and a ruled list of the next four pickups.
    fill: paper
    text: ink
    border: ink
    states: { empty: "Prints 'Choose your street' with a dashed outline", focus: "Not interactive itself" }
  street-picker:
    kind: input
    purpose: Choose the street once
    look: Large select, 56px tall, 2px chalk border on dusk, label above in bold.
    fill: dusk
    text: chalk
    border: mist
    states: { focus: "4px marigold outline with 3px offset", hover: "Border becomes chalk", error: "Not needed; select only" }
  bin-tag:
    kind: tag
    purpose: Names a bin by colour and word, never colour alone
    look: Pill with a bin-coloured dot-lid, the bin name in bold and a shape glyph.
    fill: dusk
    text: chalk
    border: mist
    states: { focus: "Not interactive" }
  where-it-goes:
    kind: input
    purpose: Search which bin an item goes in
    look: Wide search field above a ruled list; each row is item left, bin tag right.
    fill: dusk
    text: chalk
    border: mist
    states: { focus: "4px marigold outline", empty: "Says 'Nothing found. Ask us' with the phone number" }
  holiday-row:
    kind: row
    purpose: Holiday schedule changes
    look: Ruled row, date in Gloock, the change in plain words, hairline between rows.
    text: chalk
    border: mist
    states: { focus: "Not interactive" }
signatures:
  - A flat bin-lid disc, enormous, cropped by the viewport edge, with the cream pickup slip laid across its rim.
  - The pickup slip has a perforated edge and prints the next date in huge Gloock.
  - Bin identity is colour plus a word plus a glyph (circle, square, triangle, diamond), so it holds for colour-blind residents.
  - The fortnight strip shows 14 days as a bin-hanger tag row with the selected street's days punched out in colour.
avoid:
  - Left headline with a mockup or card on the right
  - Row of three equal feature cards
  - Gradient blobs, glassmorphism, neon on dark
  - Stock recycling arrows, leaves and globe icons
  - Colour as the only signal for a bin
  - Heavy JS, large images or video (slow phones)
---

## Rationale

Bin Day is a printed thing in people's lives, so the dark Gloock page is a night-blue sheet with a leaflet pinned on it. The seed gave Printed artifacts, a dark blue ground, a serif and the Overlap composition. The primary object is the next pickups, a sequence in time with a one-time tool (the street picker) in front of it. In Overlap the lid disc is the large field and the slip with the picker and next four pickups crosses its edge, so the object is the first thing read. Body text is 19px Atkinson Hyperlegible at 15:1 or better against night; marigold is kept for actions and focus. The page is plain HTML and CSS with a few lines of script, no images, so it loads on old phones; without script the full zone table and item list still read. Mobile keeps the idea: the disc is a half circle behind the top of the slip.

## Page rhythm

Hero overlap, then a full-bleed fortnight strip band, then a narrow left-set "where does this go" column with a wide margin of notes, then an indexed holiday list, then a quiet footer with the phone number.
