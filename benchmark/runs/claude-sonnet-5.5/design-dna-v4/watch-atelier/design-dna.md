---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces, sells a few restored ones and takes appointment requests.
  audience:
    - Collectors who want a restoration that keeps original character
    - People who inherited a family watch and do not know what it needs
  personality:
    - unhurried
    - exacting
    - warm
    - candid
direction:
  name: North Window, Late Afternoon
  concept: A watchmaker's bench is lit by one low north window and a lamp. The whole site is that light. The ground is the burnt-orange of a bench at the last hour of sun, and the page is organised as the atelier's day, with each section stamped with the time of day it belongs to. The three generations are three positions of the sun on one arc. Before-and-afters are revealed by dragging a beam of raking light across the watch.
  references:
    - Dial enamel and the stamped hour numerals on old pocket-watch cases
    - Workshop day-books with times pencilled in the margin
    - Low sun through a north-facing studio window
  seed:
    total: 137
    source: Nature and light
    ground: Color field
    hue: 29
    type: Condensed or compressed display sans
    font: Barlow Condensed
  explored:
    - name: Bench Ledger
      reason: Dark walnut ground with a printed repair-ticket concept. Handsome, but the dark luxury-watch look is exactly what competitors do, and it ignores the seeded colour field.
    - name: Pale Dial
      reason: Light enamel-white page, Didone type, hairline rules. Quiet and credible, but it reads as a jeweller's brochure and says nothing about repair work or the family.
typography:
  display:
    family: Barlow Condensed
    fallback: "Arial Narrow, sans-serif"
    weights: [500, 600, 700]
    usage: Headlines, hour stamps, numerals, uppercase labels
  body:
    family: Newsreader
    fallback: "Georgia, serif"
    weights: [400, 500]
    usage: Paragraphs, form text, captions
  mono:
    family: DM Mono
    fallback: "ui-monospace, monospace"
    weights: [400]
    usage: Caliber numbers, turnaround times, tiny data
  scale: { base: 18, ratio: 1.333 }
color:
  mode: light
  palette:
    amber-field: { value: "#d8701f", role: "Main page ground, the low-sun orange" }
    bench-ink: { value: "#1c0f08", role: "Text on the field, dark bands" }
    walnut: { value: "#2a1710", role: "Dark bench sections" }
    enamel: { value: "#f4e6cf", role: "Paper and text on dark bands" }
    brass: { value: "#e9b85a", role: "Light accents on dark bands only" }
    ember: { value: "#6e2406", role: "Accent text and rules on the field" }
    umber: { value: "#3d1b0b", role: "Secondary text on the field" }
  roles:
    background: amber-field
    surface: enamel
    text: bench-ink
    muted: umber
    accent: ember
    dark-surface: walnut
    light-accent: brass
layout:
  grid: 12 columns, wide outer margins, sections alternate between the amber field, enamel paper and walnut bands; large hour stamps hang in the left margin
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104, 160] }
motion:
  style: Slow and mechanical, light sweeps and eased reveals; all disabled under reduced motion
  durationMs: 500
components:
  hour-stamp:
    kind: heading
    purpose: Labels each section with the time of day it belongs to
    look: Condensed uppercase numerals such as 07:00 in a large size, a thin rule and a mono label beside it
    text: ember
  light-slider:
    kind: input
    purpose: Reveals a restoration before and after by dragging a beam of light
    look: A square watch frame on walnut, the worn state clipped over the restored one, a 2px brass beam as the divider with a round brass grip, a native range input stretched over it
    fill: walnut
    text: enamel
    border: brass
    states:
      focus: 3px enamel outline offset 3px around the frame and a larger grip
      hover: grip grows to 56px
  appointment-button:
    kind: button
    purpose: Main action, request an appointment
    look: Solid bench-ink rectangle, enamel uppercase condensed label, square corners, small arrow
    fill: bench-ink
    text: enamel
    states:
      hover: fill shifts to walnut and an enamel underline slides in
      focus: 3px enamel outline plus 3px bench-ink ring
      disabled: 50% opacity
  service-line:
    kind: list-row
    purpose: One service on the services list with scope, turnaround and indicative price
    look: Full-width row split by a hairline rule, condensed name at left, serif description in the middle, mono turnaround at right
    text: bench-ink
    states:
      hover: row background becomes enamel
      focus: 3px bench-ink outline offset 2px
  request-form:
    kind: input
    purpose: Appointment request fields
    look: Enamel panel, labels above in uppercase condensed, fields with a bottom rule and no box, error text in ember
    fill: enamel
    text: bench-ink
    border: bench-ink
    states:
      focus: bottom rule thickens to 4px and a 3px ember outline appears
      error: ember message with an icon-free text prefix
signatures:
  - Sun-path timeline in the hero area, one arc with three suns for the three generations, stamped 1962, 1989 and 2016
  - Every section opens with an hour stamp (07:00 Services, 11:00 Restorations, and so on) in huge condensed numerals
  - Before-and-after revealed by dragging a brass beam of raking light across the watch
  - Whole page on a saturated burnt-orange ground with enamel and walnut bands
avoid:
  - Dark luxury black and gold watch-brand styling
  - Stock photography of watches and hands in macro
  - Three icon cards in a row
  - Centered hero with two buttons
  - Testimonial carousel
  - Gradient glows and glass panels
---

## Rationale

Watch repair is a trade of patience, and the people who come are either connoisseurs or grieving or sentimental heirs. Competitors default to black and gold luxury, which treats the watch as a status object. Maison Ferrand sells the opposite: time spent at a bench under real light. The seed placed us on "nature and light", a colour-field ground at hue 29 and condensed display type. That fits: the orange is the low sun on a north window, the condensed face echoes stamped dial numerals, and the page runs as the atelier's day. Body text is bench-ink on the field at over 5:1; brass is used only on walnut where it passes. Motion is slow and optional.
