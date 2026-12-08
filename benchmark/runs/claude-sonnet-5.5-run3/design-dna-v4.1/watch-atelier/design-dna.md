---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces, and occasionally sells restored ones.
  audience:
    - Collectors of mechanical and vintage watches
    - People who have inherited a family watch and do not know what it needs
  personality:
    - unhurried
    - exacting
    - warm
    - candid
direction:
  name: Raking Light
  concept: A watchmaker reads a movement by tilting it under one low lamp, where a sunburst dial flares, brushed steel turns bright and scratches show. The whole page is that light. The ground is a strong amber field like late sun on a bench, and a single conic beam sweeps across dials, dividers and before/after comparisons.
  references:
    - Sunburst and guilloche dial finishing
    - Low afternoon light across a workbench
    - Hand-written service cards kept in an atelier drawer
  seed: { total: 137, source: Nature and light, ground: Color field, hue: 29, type: Condensed or compressed display sans, font: Antonio }
  explored:
    - { name: Service Ledger, reason: "Printed-artifact direction on cream paper with ruled columns; calm and credible but it is the category default for heritage trades and it buries the before/after images." }
    - { name: Bench Black, reason: "Dark materials direction with brass and leather; flatters the watches but a dark page makes inherited-watch owners feel they are shopping luxury, not asking for care." }
typography:
  display: { family: Antonio, fallback: "Oswald, Impact, sans-serif", weights: [400, 700], usage: "Headlines, numerals, caliber labels; uppercase with open tracking at small sizes" }
  body: { family: Source Serif 4, fallback: "Georgia, serif", weights: [400, 600], usage: "Paragraphs, form labels, captions at 18px" }
  scale: { base: 18, ratio: 1.333 }
color:
  mode: light
  palette:
    field: { value: "#e0701f", role: "Page ground, the amber sunlit field" }
    paper: { value: "#f6e9d4", role: "Service cards, forms, panels" }
    ink: { value: "#1c0d05", role: "Text and heavy rules" }
    ink-soft: { value: "#2e1205", role: "Secondary text" }
    ember: { value: "#5c1a04", role: "Accent: buttons, links, markers" }
    lume: { value: "#ffd98a", role: "Highlights on dark panels, the light beam" }
  roles:
    background: field
    surface: paper
    text: ink
    muted: ink-soft
    accent: ember
    highlight: lume
layout:
  grid: 12 columns, asymmetric; sections alternate between full-bleed amber and inset paper panels, with the dial breaking the grid edge
  density: balanced
  radius: "0 on panels and buttons; dials are true circles"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 104] }
motion:
  style: One slow beam of light sweeping across dials; sliders respond directly to the hand. Disabled under reduced motion.
  durationMs: 600
components:
  dial-hero:
    kind: figure
    purpose: Hero object, a large sunburst dial with a light beam
    look: A 560px circle bleeding off the right edge, conic sunburst in amber and cream with fine minute ticks, a sweeping lume beam, and hands set to 10:10.
  before-after-slider:
    kind: input
    purpose: Compare a watch before and after restoration
    look: Two stacked dials on a paper panel; a vertical lume line with a round handle divides worn from restored; Antonio labels BEFORE and AFTER top corners.
    fill: paper
    text: ink
    border: ink
    states:
      focus: 3px ember outline plus offset on the handle
      hover: Handle grows to 52px
  service-card:
    kind: card
    purpose: Each service with caliber-style numbering and a turnaround
    look: Paper block with a large Antonio number, a title, one sentence and a turnaround line separated by a hairline. Cards differ in width and are not a row of equals.
    fill: paper
    text: ink
    border: ink
  appointment-form:
    kind: form
    purpose: Request an appointment
    look: Paper panel styled as a service card with ruled fields, underlined inputs and one ember submit button.
    fill: paper
    text: ink
    border: ink
    states:
      focus: Field underline thickens to 3px ember
      error: Ember text message beneath the field with a left bar
  primary-button:
    kind: button
    purpose: Request an appointment
    look: Ink-edged rectangle, ember fill, paper text, Antonio uppercase with tracking, no radius, 4px offset hard shadow in ink.
    fill: ember
    text: paper
    border: ink
    states:
      hover: Shadow collapses and button shifts 4px
      focus: 3px ink outline with 3px offset
      disabled: 50 percent opacity
signatures:
  - A sunburst dial built from a conic gradient, bleeding off the hero edge, with a slow lume beam sweeping across it
  - Before/after sliders on real dial illustrations where the dividing line is a beam of raking light
  - Service cards numbered like calibers and given different widths and heights
  - The appointment form styled as an atelier service card with ruled lines
avoid:
  - Centered hero with two buttons and a stock photo
  - Row of identical icon cards
  - Gold on black luxury-watch cliches
  - Purple or blue gradients and glassmorphism
  - Testimonial carousels
---

## Rationale

The seed gave Nature and light, a color-field ground at hue 29 and a condensed display face. This suits an atelier because watch restoration is literally done by reading light: dial finishes, scratches and polish are judged by tilting the piece under one lamp. A saturated amber field makes the page feel warm and human for people inheriting a family watch, and distinguishes it from the black-and-gold look of luxury watch dealers. Antonio gives the tall, engraved numerals of a dial; Source Serif 4 keeps long explanations readable and gentle. Ink on amber is 5.9:1, and all running copy sits on paper panels at much higher contrast.
