---
version: 1
product:
  name: Design DNA
  summary: Toolkit that gives AI coding agents a product-specific art direction before they write UI code, then checks the rendered page.
  audience:
    - Developers who build front ends with Claude Code, Codex, Cursor or Gemini CLI
    - Designers who want AI-built pages to stop looking the same
  personality: [scientific, bold, unapologetic, precise]
direction:
  name: Gel Run
  concept: >
    An agarose gel after electrophoresis: every sample runs down its own lane and leaves a
    band pattern no other sample has. The site is the gel. A saturated magenta field, lanes
    drawn as thin vertical rules, and bands as short glowing bars. Generic AI pages leave the
    same bands in every lane; Design DNA pages do not. Numbers and commands are set like lab
    labels on the gel tray.
  references:
    - Stained agarose gels under UV light
    - DNA ladders and sequencing autoradiographs
    - Lab tray labels written in marker on tape
  seed:
    total: 77
    source: Materials
    ground: Color field
    hue: 329
    type: Condensed or compressed display sans
    font: Antonio
  explored:
    - name: Blueprint Helix
      reason: A dark ground with a 3D double helix is the first image anyone would reach for, and it reads as a biotech startup.
    - name: Specimen Book
      reason: A pale type-specimen page was elegant but sat too close to the cream-and-serif look the benchmark shows agents already default to.
typography:
  display:
    family: Antonio
    fallback: Arial Narrow, sans-serif
    weights: [600, 700]
    usage: Headlines and big benchmark numbers, uppercase only for short labels.
  body:
    family: Public Sans
    fallback: system-ui, sans-serif
    weights: [400, 600]
  mono:
    family: JetBrains Mono
    fallback: ui-monospace, monospace
    usage: Commands, file names and lane labels.
  scale:
    base: 17
    ratio: 1.333
color:
  mode: both
  palette:
    field: { value: "#a30d55", role: Landing page background, the stained gel }
    ink: { value: "#1c0611", role: Terminal panels, docs text, buttons on the docs ground }
    glow: { value: "#fff4f9", role: Text on the field and on ink, glowing bands }
    blush: { value: "#ffc2de", role: Secondary text on the field and on ink }
    gel: { value: "#fbe9f1", role: Docs page background }
    tray: { value: "#f3d3e2", role: Docs code blocks and table rules }
    stain: { value: "#8a0b48", role: Links and accents on the docs ground }
  roles:
    background: field
    surface: ink
    text: glow
    muted: blush
    accent: glow
    docs-background: gel
    docs-text: ink
    docs-accent: stain
layout:
  grid: Twelve narrow lanes across the page; content sits in lanes 2 to 9, the gel illustration runs the full width.
  density: balanced
  radius: "0"
  spacing:
    base: 4
    scale: [4, 8, 12, 16, 24, 32, 48, 72, 112]
motion:
  style: Bands slide down their lane once on load, like a gel running; nothing loops.
  durationMs: 900
components:
  gel-lanes:
    kind: illustration
    purpose: The hero and benchmark section; each lane is one product page.
    look: Thin glow rules for lanes, short rounded-off bars for bands in glow at varying opacity, lane labels in JetBrains Mono under each lane.
    text: glow
    do:
      - Give every gel a text equivalent (caption or table) so the bars are not the only signal.
  run-button:
    kind: button
    purpose: Main action, copy the install command or open the docs.
    look: Glow fill, ink text, square corners, JetBrains Mono for commands, Public Sans 600 for words, 48px tall. On the docs ground it inverts to ink fill and glow text.
    fill: glow
    text: ink
    states:
      hover: Fill shifts to ink and text to glow.
      focus: 3px glow outline offset 3px on the field, ink outline on the docs ground.
  terminal:
    kind: code
    purpose: Commands on the landing page.
    look: Ink panel, square corners, a lane-label tab on top in mono, prompt sign in blush.
    fill: ink
    text: glow
  docs-nav:
    kind: nav
    purpose: Docs sidebar.
    look: Mono labels down a single lane rule; the current section gets a short band bar beside it.
    text: ink
    states:
      focus: 2px ink outline.
signatures:
  - The hero is a gel with eight lanes per condition; baseline lanes share the same bands, Design DNA lanes differ.
  - Benchmark numbers set huge in Antonio and labelled like a gel tray in mono.
  - Section dividers are lane rules with a ladder of tick marks, never cards.
avoid:
  - Centered hero with a gradient blob and three feature cards.
  - Purple-blue gradients and glassmorphism.
  - A 3D double helix or stock lab photography.
  - Inter or system fonts for headings.
---

# Design DNA site

## Rationale

The product exists to show that AI-built pages all look alike and that they don't have to.
An electrophoresis gel is the literal picture of that idea: identical samples leave identical
bands, different samples leave different ones. The benchmark data maps straight onto lanes, so
the signature illustration is also the evidence. The magenta color field comes from the seed
and from stained gels under UV light; it is loud on purpose, because a quiet developer-tool
look is exactly what the product argues against. The docs switch to the pale gel tint so long
reading stays comfortable while keeping the same hue, type and lane rules.
