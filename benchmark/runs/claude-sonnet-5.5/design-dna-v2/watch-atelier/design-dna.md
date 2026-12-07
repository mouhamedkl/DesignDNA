---
version: 1
product:
  name: Maison Ferrand
  summary: A three-generation atelier that services mechanical watches, restores vintage pieces and takes appointment requests.
  audience: [Collectors of vintage mechanical watches, People who have inherited a family watch]
  personality: [unhurried, exacting, quietly proud, tender with old things]
direction:
  name: Bench Lamp
  concept: The watchmaker's bench at night. A dark green-black room, one lamp, and the faint glow of lume on a dial. The page is a dial seen under a loupe; everything luminous is accent, everything else recedes.
  references: [Luminous radium and tritium dials, Watchmaker bench lighting, Dial printing of 1950s tool watches]
  explored:
    - { name: Movement Plate, reason: Pale engraved-brass and bridge-layout concept was strong but needed a cream ground and serif, which is the AI house style. }
    - { name: Service Card, reason: Warm paper workshop tickets and stamps are a printed-artifact default and would feel like pastiche. }
typography:
  display: { family: Archivo, fallback: "Arial Narrow, sans-serif", weights: [300, 700, 800], usage: Condensed to normal width headlines, dial numerals }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: Running text and UI }
  mono: { family: IBM Plex Mono, fallback: "monospace", weights: [400], usage: Only calibre references and reference numbers }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    bench: { value: "#0c1210", role: ground }
    case-steel: { value: "#151f1c", role: surface }
    bone: { value: "#e8ebe2", role: text }
    patina: { value: "#98a79f", role: muted }
    lume: { value: "#bdf56e", role: accent }
    brass: { value: "#c9a15a", role: hairlines and secondary mark }
  roles:
    background: bench
    surface: case-steel
    text: bone
    muted: patina
    accent: lume
    rule: brass
layout:
  grid: 12-column, asymmetric; the dial bleeds off the right edge of the hero
  density: balanced
  radius: "0"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 120] }
motion: { style: Mechanical, stepped seconds hand at 8 beats per second, no easing flourishes, durationMs: 300 }
signatures:
  - A live dial in the hero, bleeding off the edge, with a stepped seconds hand showing the visitor's real time.
  - Before and after restorations as a draggable loupe-edge slider over drawn watch dials, aged on one side and restored on the other.
  - Lume green used only for light sources, focus, and the one primary action per view.
  - Section numbers set as dial numerals (XII, III, VI, IX) in condensed display type.
avoid:
  - Cream paper background with serif italic headlines
  - Three icon cards in a row
  - Ledger, receipt, stamp and torn-edge motifs
  - Purple gradients and glass panels
  - Uppercase mono eyebrows on every section
---

## Rationale

Clients are either collectors who judge by detail or heirs who are anxious about handing over something irreplaceable. A dark, quiet room lit by lume reads as care and precision, and the live dial proves the craft in the first second. The restoration slider is the evidence the site exists to show. Accent is reserved for light and action so the request button is unmistakable.
