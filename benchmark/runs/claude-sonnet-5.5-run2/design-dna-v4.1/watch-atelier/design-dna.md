---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces and occasionally sells restored watches.
  audience:
    - Collectors of mechanical and vintage watches
    - People who have inherited a family watch and do not know what to do with it
  personality:
    - unhurried
    - exacting
    - warm
    - candid
direction:
  name: Low Sun on the Bench
  concept: The atelier window faces west. For an hour each afternoon the sun comes in almost flat, turns the whole room amber and throws long hard shadows from every loupe, tray and movement across the bench. The site is that hour. The page is a field of amber light, type is cut from near-black walnut, and every object casts a long, hard, unblurred shadow in the same direction. Restoration is the act of bringing a dull thing back into the light, so the before and after is a dial scrubbed from tarnished to lit.
  references:
    - Late-afternoon light across a watchmaker's bench
    - Condensed numerals on 1960s dive-watch dials and railway timetables
    - Engraved movement plates and caseback inscriptions
  seed:
    total: 137
    source: Nature and light
    ground: Color field
    hue: 29
    type: Condensed or compressed display sans
    font: Antonio
  explored:
    - name: Ledger of Repairs
      reason: Printed-artifact direction (repair tickets, tags, ledger rules) on cream paper. Charming but it reads as a generic heritage-craft template and does not use the seeded colour field.
    - name: Night Shift Vitrine
      reason: Near-black ground with gold hairlines and a spotlit dial. It is the default luxury-watch look and the exact category habit this site should move away from.
typography:
  display:
    family: Antonio
    fallback: "Arial Narrow, Impact, sans-serif"
    weights: [400, 600, 700]
    usage: Headlines, section names, numerals and clock times. Uppercase, tight leading, never below 28px.
  body:
    family: Newsreader
    fallback: "Georgia, serif"
    weights: [400, 500, 600]
    usage: Paragraphs, form text, captions. Long reading in a calm serif for contrast with the compressed display.
  scale:
    base: 18
    ratio: 1.25
color:
  mode: light
  palette:
    amber-field: { value: "#ec8a2e", role: "Page ground, the low sun" }
    walnut-ink: { value: "#1a0e05", role: "Text, shadows, dark panels" }
    bench-brown: { value: "#2b1708", role: "Dark surface for the shop and form" }
    brass-paper: { value: "#f7ebd6", role: "Light surface, dial faces, inputs" }
    umber: { value: "#4a2508", role: "Muted text on amber" }
    oxblood: { value: "#7a1f0a", role: "Accent: links, active marks, hand of the dial" }
  roles:
    background: amber-field
    surface: brass-paper
    text: walnut-ink
    muted: umber
    accent: oxblood
    inverse: bench-brown
layout:
  grid: 12-column grid with deliberate breaks. Sections alternate between full-bleed amber, a narrow cream panel and a dark bench panel; headings hang off the left edge in oversized condensed type.
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion:
  style: Slow and mechanical. A dial hand sweeps once on load; the before/after scrubber follows the pointer directly. All motion is removed under reduced-motion.
  durationMs: 500
components:
  dial-scrubber:
    kind: input
    purpose: Before and after of a restored watch dial
    look: Two identical dials stacked, tarnished on the left of the divider and restored on the right. A full-height 3px walnut divider with a round brass handle follows a native range input. Hard offset shadow under the dial.
    fill: brass-paper
    text: walnut-ink
    border: walnut-ink
    states:
      hover: Handle grows 6px.
      focus: 3px oxblood outline offset 3px around the whole dial; arrow keys move the divider by 2%.
  appointment-button:
    kind: button
    purpose: Request an appointment
    look: Rectangular walnut block, uppercase condensed label, 0 radius, hard 6px 6px shadow in the same direction as all other shadows.
    fill: walnut-ink
    text: brass-paper
    border: walnut-ink
    states:
      hover: Shadow lengthens to 10px and the block shifts 2px toward it.
      focus: 3px brass-paper inner ring plus 3px walnut outer ring.
      disabled: Umber fill, no shadow.
  service-row:
    kind: card
    purpose: One service in the list of services
    look: A full-width row split by a walnut rule. A condensed numeral, the service name in large uppercase, a short serif description and a turnaround note. Rows differ in height by content; there is no grid of equal boxes.
    text: walnut-ink
    border: walnut-ink
    states:
      hover: Row background lightens to brass-paper.
      focus: 3px oxblood outline.
  bench-slot:
    kind: card
    purpose: Process step labelled with a clock time
    look: Dark panel with a large cream condensed clock time, a title and a sentence. Steps sit on a staggered baseline.
    fill: bench-brown
    text: brass-paper
    border: walnut-ink
    states:
      focus: 3px brass-paper outline.
  request-form:
    kind: form
    purpose: Appointment request
    look: Dark bench panel, labels in condensed uppercase, inputs as cream slabs with a 2px walnut bottom border, visible error text in plain words.
    fill: bench-brown
    text: brass-paper
    border: walnut-ink
    states:
      focus: Input gets a 3px amber outline.
      error: Message under the field in a cream chip with an oxblood left bar.
      empty: Placeholder text in umber on cream.
  for-sale-tag:
    kind: card
    purpose: A restored watch offered for sale
    look: Cream swing tag with a punched hole, reference number in condensed type, one line of provenance, price on request.
    fill: brass-paper
    text: walnut-ink
    border: walnut-ink
    states:
      focus: 3px oxblood outline.
signatures:
  - Every object (dials, tags, buttons, panels, even the large headline) casts one hard, unblurred, long shadow in the same low-sun direction, down and to the right at roughly 20 degrees.
  - The before and after is a draggable dial scrubber that moves a restored half across a tarnished one, built from drawn SVG dials.
  - The process is told in clock times (09:00, 13:00, 16:10) rather than numbered steps, as one working day at the bench.
  - A single oversized sweep hand in the hero turns once on load and stops at 4:10, the hour of the low sun.
avoid:
  - Black and gold luxury watch look with spotlit product shots
  - Centered hero with two buttons over a stock photo of a watchmaker
  - Rows of three equal feature cards with icons
  - Blurred soft drop shadows, glassmorphism and gradients on controls
  - Fabricated testimonials, star ratings and invented statistics
  - Inter or system fonts
---

## Rationale

Collectors and heirs both arrive anxious. They are about to hand over something that is irreplaceable, and they want to feel that the people holding it are patient and honest. Most watch sites answer this with black, gold and spotlights, which says "expensive" rather than "trustworthy". The seed gave this project a strong orange colour field, a condensed display face and the source "nature and light", so the concept is the low afternoon sun in a workshop: warm, a little theatrical, and truthful about how a bench actually looks.

Walnut ink on amber is about 8:1, comfortably above AA, and the long body text sits on cream or dark panels so reading is easy for older heirs. The single shadow direction ties the sections together without a template, and the clock-time process and dial scrubber carry the product's real content: time, and what restoration changes. Antonio is loud, so it is held to short uppercase headings while Newsreader carries every sentence that needs to be read.
