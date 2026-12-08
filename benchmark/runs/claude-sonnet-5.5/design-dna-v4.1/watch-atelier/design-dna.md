---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces, and takes appointment requests from collectors and heirs.
  audience:
    - Collectors who want a movement serviced or a dial conserved without losing its history
    - People who inherited a family watch and do not know what it needs or what it is worth
  personality:
    - unhurried
    - exacting
    - warm
    - candid
direction:
  name: Raking Light
  concept: The atelier at the hour the bench window catches low sun. Everything is lit from the side, so every surface reveals its texture, scratches and repair. The page is a saturated amber field, like the glow of a bench lamp through a loupe, with ink-dark type and one long, slowly turning shadow cast by a watch hand. Restoration is shown as light revealed across a dial, not as a gallery of glossy stock photos.
  references:
    - Raking light photography used by conservators to read a surface
    - Sundial gnomons and their long shadows
    - Engraved dial lettering and railway timetable condensed type
  seed:
    total: 137
    source: Nature and light
    ground: Color field
    hue: 29
    type: Condensed or compressed display sans
    font: Antonio
  explored:
    - name: Bench Ledger
      reason: A paper job-ticket and service-log concept (printed artifacts). Differs in ground (light paper), but felt like the familiar cream heritage-brand default and did not use the seeded light concept.
    - name: Movement Black
      reason: A near-black, brass-and-lume instrument-panel concept (motion and machines). It is what most luxury watch sites already look like, so it would not help this atelier stand out.
typography:
  display:
    family: Antonio
    fallback: "'Arial Narrow', Impact, sans-serif"
    weights: [500, 700]
    usage: Uppercase, tight leading, for headlines, big numerals and dial-style labels
  body:
    family: Source Serif 4
    fallback: Georgia, serif
    weights: [400, 600]
    usage: Running text, form fields, captions; italic for provenance notes
  mono:
    family: IBM Plex Mono
    fallback: ui-monospace, monospace
    weights: [400, 500]
    usage: Reference numbers, calibre codes, tiny technical labels
  scale:
    base: 18
    ratio: 1.25
color:
  mode: light
  palette:
    amber-field: { value: "#e4762b", role: Page background, the saturated field }
    ink: { value: "#1b0e06", role: Text and primary buttons }
    cream-plate: { value: "#f7e9d4", role: Surfaces, dial plates and form fields }
    umber: { value: "#3a1a09", role: Muted text on the field, dark sections }
    burnt: { value: "#6b2308", role: Accent for rules, links and markers on the field }
    lume: { value: "#ffd98a", role: Highlight on dark umber sections only }
  roles:
    background: amber-field
    surface: cream-plate
    text: ink
    muted: umber
    accent: burnt
    highlight: lume
layout:
  grid: 12-column grid with deliberate breaks; sections alternate between a wide left-aligned headline column and an offset content column, with hour marks (12, 3, 6, 9) as section numerals
  density: balanced
  radius: "0 for plates and buttons; full circles only for dials"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104, 160] }
motion:
  style: Slow and mechanical. The hand shadow turns with scroll; the restoration slider reveals along a straight edge. All of it stops under prefers-reduced-motion.
  durationMs: 240
components:
  hand-shadow:
    kind: decoration
    purpose: Hero and section dividers, the long shadow of a watch hand
    look: A tapered wedge of ink at 22% opacity, anchored at the dial centre, rotating from 20 degrees as the page scrolls. A live "sun angle" readout in the nav shows the same number.
    fill: ink
  before-after-dial:
    kind: input
    purpose: The main proof; compares a piece as received with the same piece restored
    look: A cream plate holding one round or cushion dial. A hard vertical edge splits tarnished (left) and restored (right); drag the handle or use arrow keys. Reference number and hours of work sit in mono beneath.
    fill: cream-plate
    text: ink
    border: ink
    states:
      hover: Handle grows to a 48px target with a lume ring on dark, ink ring on light
      focus: 3px burnt outline offset 3px around the handle
      empty: Starts at 50 percent so both states are visible
  service-line:
    kind: list-item
    purpose: A service, its scope and its price band, in a ruled list rather than cards
    look: Full-width row, 2px ink rule above, huge condensed numeral at left, service name in display type, one sentence of body copy and a mono turnaround at right. The lead service is double height.
    text: ink
    border: ink
    states:
      hover: Row fills with cream-plate
      focus: 3px burnt outline inset
  appointment-form:
    kind: form
    purpose: The main action; requests a bench consultation
    look: Cream plate fields with a 2px ink bottom rule, labels in mono caps above, one full-width ink submit button. Sits on the umber section.
    fill: cream-plate
    text: ink
    border: ink
    states:
      focus: 3px lume outline outside the field
      error: Burnt message in the helper line with an icon-free text prefix
  request-button:
    kind: button
    purpose: Primary action, Request an appointment
    look: Rectangular ink block with cream condensed uppercase label and a small arrow of a watch hand pointing right
    fill: ink
    text: cream-plate
    border: ink
    states:
      hover: Label shifts 4px, fill goes to umber
      focus: 3px burnt outline offset 3px
      disabled: Opacity 50 percent
  bench-piece:
    kind: card
    purpose: A restored watch offered for sale
    look: A tall cream plate with a dial drawing, calibre in mono, provenance in italic and a price; two sizes, one large and one small, never a matching row
    fill: cream-plate
    text: ink
    border: ink
    states:
      hover: Plate lifts 4px with an ink offset shadow
      focus: 3px burnt outline offset 3px
signatures:
  - A long ink wedge shadow of a watch hand, anchored on the hero dial, that rotates as you scroll with a matching sun-angle readout in the nav
  - The before-and-after as a hard-edged raking-light sweep over a single dial, dragged left and right
  - Section numerals set as dial hours (12, 3, 6, 9) in giant condensed type instead of 01, 02, 03
  - The page itself is a full saturated amber field with ink type, with cream plates as the only light surfaces
avoid:
  - Black and gold luxury watch palette
  - Stock photography of watchmakers' hands or gleaming close-ups
  - Three equal feature cards with icons
  - Centered hero with two buttons
  - Serif script logo, wax seals, and faux-parchment textures
  - Purple or blue gradients, glass effects
  - Inter or system fonts as the voice of the page
---

## Rationale

Watch repair is about reading small surfaces closely, and conservators do that with raking light: a lamp held low and to the side so every scratch, repaint and re-lume shows. That gives Maison Ferrand its concept source (nature and light) and a reason for the seeded orange field, which reads as late sun on a bench rather than as a tech accent. Heirs arriving with a family watch are nervous; a warm, candid page with plain prices and a visible process lowers that. Collectors want proof, so the before-and-after is the largest interactive element, and the lead service is physically larger than the others instead of one of three equal cards.

Contrast: ink on amber is about 7:1, ink on cream over 15:1, umber on amber about 4.9:1, so body text stays above 4.5:1 everywhere. Lume is used only on umber, never on the amber field. The shadow wedge is decorative, hidden from assistive tech, and stops under reduced motion.

Condensed Antonio gives the dial-lettering voice and fits long German-style and French compound headings on mobile; Source Serif 4 keeps long explanations readable and human.
