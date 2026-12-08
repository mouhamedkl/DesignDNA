---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces and takes appointment requests.
  audience:
    - Collectors who want a vintage piece restored without losing its character
    - People who have inherited a family watch and do not know where to begin
  personality: [unhurried, tactile, candid, warm, exacting]
direction:
  name: Low Sun on the Dial
  concept: >
    The hour when raking amber light hits a bench and every scratch, stain and lume
    spot on an old dial becomes legible. The page is a field of that late-afternoon
    orange; the restoration is the light moving across a dial, from tarnish to clarity.
    A fixed rail on the left is a bench clock whose single hand turns as the page is read.
  references: [Raking light on a workbench at 5pm, Patina on tropical dials, Hour markers on a dial edge]
  seed: { total: 137, source: Nature and light, ground: Color field, hue: 29, type: Condensed or compressed display sans, font: Antonio, composition: Rail }
  explored:
    - { name: Bench Ledger, reason: "Index composition on pale paper with a serif display; a safe, expected look for an atelier and no stronger than the seeded concept." }
    - { name: Night Case, reason: "Dark Overlap composition with a giant crop of a movement; moody but luxury-watch generic and weak for the inherited-watch audience who want reassurance." }
typography:
  display: { family: Antonio, fallback: "Impact, 'Arial Narrow', sans-serif", weights: [400, 700], usage: "Uppercase headlines, rail labels, numerals" }
  body: { family: Newsreader, fallback: "Georgia, serif", weights: [400, 500, 600], usage: "Running text, forms, captions" }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: light
  palette:
    low-sun: { value: "#e4742a", role: "Main color field" }
    dial-cream: { value: "#f8e8cf", role: "Panels, form, aged-paper surface" }
    bench-ink: { value: "#1b0d05", role: "Text" }
    umber: { value: "#3f1d07", role: "Muted text on the field" }
    night-blue: { value: "#0c2a36", role: "Accent, focus, restored hands" }
    lume: { value: "#d6f06a", role: "Tiny highlights only (lume dots)" }
  roles:
    background: low-sun
    surface: dial-cream
    text: bench-ink
    muted: umber
    accent: night-blue
    highlight: lume
layout:
  composition: Rail
  grid: "Fixed 220px rail plus one wide column; sections inside vary: full-bleed object, ruled index, off-center reading column, uneven case modules, form panel."
  density: balanced
  radius: "0, except dials which are circles"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion: { style: "Slow, light-like: hand turns with scroll, reveal edge follows the pointer; all off under reduced motion", durationMs: 400 }
components:
  bench-clock-rail:
    kind: nav
    purpose: Section navigation as six hours on a dial, with a hand that turns with scroll
    look: "Left column, 220px, bench-ink hairline on right. Small dial (SVG) with six numbered hours; the six stage names below as a vertical list with the current one in bold and a filled dot. Becomes a sticky top bar with the name and horizontal hour chips below 900px."
    fill: low-sun
    text: bench-ink
    border: bench-ink
    states: { hover: "Underline offset 4px", focus: "3px night-blue outline, 3px offset", active: "Bold with filled dot" }
  before-after-dial:
    kind: slider
    purpose: Primary object; drag a raking light edge across a dial to reveal its restoration
    look: "Large circular watch dial, aged (patina, foxing, tarnished hands) on one side and restored on the other, divided by a thin lume-yellow edge with a handle. Captions in Antonio at each side."
    fill: dial-cream
    text: bench-ink
    states: { hover: "Handle grows", focus: "Handle shows 3px night-blue ring; arrow keys move 2%", disabled: "Static at 50%" }
  service-row:
    kind: list
    purpose: Ruled index of services with turnaround
    look: "Full-width row with ruled bottom line, Antonio name at large size, serif description, turnaround written as weeks with a short bar. Rows differ in height by importance."
    text: bench-ink
    border: bench-ink
    states: { hover: "Row fills dial-cream", focus: "3px night-blue outline" }
  appointment-slip:
    kind: form
    purpose: Request an appointment
    look: "dial-cream panel with a perforated top edge like a repair tag; underlined fields, Antonio labels, one night-blue button."
    fill: dial-cream
    text: bench-ink
    border: bench-ink
    states: { focus: "Field underline thickens and turns night-blue, plus 3px outline", error: "Underline bench-ink with message in serif italic" }
  request-button:
    kind: button
    purpose: Main action
    look: "Rectangle, night-blue fill, dial-cream Antonio uppercase text, no radius, arrow glyph."
    fill: night-blue
    text: dial-cream
    states: { hover: "Fill bench-ink", focus: "3px bench-ink outline, 3px offset", disabled: "50% opacity" }
signatures:
  - "Before-after restoration slider on a large watch dial, split by a raking-light edge, as the first-screen object."
  - "A fixed rail that is a bench clock: six hours are the six sections of the page, and a hand turns with scroll."
  - "Dials drawn in SVG with real patina (turbulence stains, foxing, tarnish) versus clean restored versions, used for every case."
  - "The appointment form styled as a perforated repair tag."
avoid:
  - "Centered hero with two buttons and a mockup"
  - "Gold-and-black luxury watch palette and serif-italic swagger"
  - "Row of three equal service cards with icons"
  - "Stock photos of hands holding watches"
  - "Violet or blue-purple gradients"
---

## Rationale

Watch repair is about seeing small damage clearly, so the concept is raking light: the
hour when amber sun makes everything legible. The seeded orange color field gives the site a warmth
that reassures inherited-watch clients and avoids the black-and-gold luxury default.
Dark bench-ink on orange passes AA easily; cream panels carry long reading and the form.

The primary object is the restoration, a Story/Set hybrid: one watch, before and after.
In the Rail composition it fills the wide column's first screen as a full-width slider,
with a small headline as its label. The rail is content: six hours of work
(restoration, services, cases, family, sale, appointment) double as the page navigation, so
the dial the user came to see is also the map of the work.

Below, the page changes pace: a ruled index of services, a narrow reading column for the family
story with margin notes, uneven case modules, and a cream appointment tag.
