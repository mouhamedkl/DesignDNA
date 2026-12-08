---
version: 1
product:
  name: Loop Club
  summary: A free after-school coding club for children aged 8 to 12, run by volunteers at three neighbourhood community centres.
  audience:
    - Parents and carers deciding whether to sign a child up, many reading in a second language
    - Children aged 8 to 12 looking over a parent's shoulder
  personality:
    - Neighbourly
    - Hands-on
    - Cheerfully homemade
    - Plain-spoken
direction:
  name: Noticeboard
  concept: The community-centre corkboard. Loop Club lives in church halls and rec rooms, so the site looks like the flyer a volunteer photocopied and pinned up next to the swimming rota. Pale photocopy-pink paper, marker highlights, pinned notes, a schedule you can tear a tab from. Code appears as chunky stackable blocks a child can read, not as terminal screens.
  references:
    - Photocopied community flyers with tear-off phone-number tabs
    - Corkboards in church halls and libraries
    - Block-based coding toys
  seed:
    total: 96
    source: Place and culture
    ground: Light
    hue: 312
    type: Grotesk or neo-grotesk sans
    font: Bricolage Grotesque
  explored:
    - name: Snack Table
      reason: Warm food-and-craft-paper concept on a colour-field ground. It differed in ground, but it said "bake sale" and told parents nothing about coding.
    - name: Night Arcade
      reason: Dark game-screen look with pixel type. Exciting for kids but low-comfort for second-language parents reading long text, and it contradicts a neighbourhood, volunteer feel.
typography:
  display:
    family: Bricolage Grotesque
    fallback: "system-ui, sans-serif"
    weights: [700, 800]
    usage: Headlines, centre names, big numbers
  body:
    family: Atkinson Hyperlegible
    fallback: "system-ui, sans-serif"
    weights: [400, 700]
    usage: All running text, forms, buttons. Chosen for letter clarity at 18px.
  mono:
    family: DM Mono
    fallback: "ui-monospace, monospace"
    weights: [500]
    usage: Code blocks on the pinned note only
  scale:
    base: 18
    ratio: 1.25
color:
  mode: light
  palette:
    paper:
      value: "#fbf0f7"
      role: Photocopy-pink page
    sheet:
      value: "#ffffff"
      role: Flyer sheets and notes
    ink:
      value: "#2b1230"
      role: Text
    ink-soft:
      value: "#6a4670"
      role: Secondary text
    loop-magenta:
      value: "#b0157f"
      role: Primary actions and links
    marker-yellow:
      value: "#ffd84a"
      role: Highlighter and pins
    pin-teal:
      value: "#0b6b6b"
      role: Second accent for blocks and labels
    cut-line:
      value: "#c9a3c6"
      role: Dashed cut lines and soft borders
  roles:
    background: paper
    surface: sheet
    text: ink
    muted: ink-soft
    accent: loop-magenta
    highlight: marker-yellow
    secondary: pin-teal
    border: cut-line
layout:
  grid: 12-column, left-aligned, sheets slightly rotated and overlapping the grid by a few pixels; max width 1120px
  density: balanced
  radius: 6px
  spacing:
    base: 8
    scale: [4, 8, 16, 24, 40, 64, 96]
motion:
  style: Small paper moves. Pinned notes straighten on hover, tabs lift. All disabled under reduced motion.
  durationMs: 180
components:
  pinned-block-note:
    kind: card
    purpose: Hero illustration showing a child-readable block program
    look: White sheet rotated -2deg with a yellow pin at top, holding stacked rounded code blocks in teal and magenta set in DM Mono, reading "when club starts / say Hello! / repeat 10 / make something new".
    fill: sheet
    text: ink
    border: cut-line
    states:
      hover: Straightens to 0deg
      focus: Not interactive
  schedule-flyer:
    kind: table
    purpose: Times and places for the three centres, one row per centre
    look: Large white flyer with a thick ink top band, rows separated by hairlines, day in display type, address and spots in body type. Bottom edge is a row of tear-off tabs separated by dashed cut lines.
    fill: sheet
    text: ink
    border: ink
    states:
      hover: Row background fades to paper
      focus: Not interactive
  tear-tab:
    kind: link
    purpose: Pre-selects a centre in the sign-up form
    look: Narrow white strip under the flyer, dashed cut-line border on the sides, centre name and day in bold, scissors mark on the left, scrolls to the form.
    fill: sheet
    text: ink
    border: cut-line
    states:
      hover: Lifts 4px and fill turns marker-yellow
      focus: 3px ink outline with 3px offset
  join-button:
    kind: button
    purpose: Main action
    look: Solid magenta slab, white bold 18px text, 6px radius, hard 3px ink offset shadow like a stamped label, min height 52px.
    fill: loop-magenta
    text: sheet
    border: ink
    states:
      hover: Shadow collapses and button moves 3px down-right
      focus: 3px ink outline with 3px offset plus yellow ring
      disabled: Paper fill with soft ink text
  sign-up-slip:
    kind: input
    purpose: Registration form, styled as a paper slip
    look: White slip with a dashed top edge, labels above fields in bold, 2px ink borders on fields, 52px high, helper text under each field in plain words.
    fill: sheet
    text: ink
    border: ink
    states:
      focus: 3px magenta outline plus yellow ring
      error: Magenta border and a plain-words message with a warning mark
      empty: Placeholder in soft ink, never used as the label
signatures:
  - Schedule flyer whose bottom edge is a row of dashed tear-off tabs, one per centre, each of which jumps to the sign-up form with that centre chosen
  - Hero is a pinned white note holding stackable code blocks in plain words, rotated slightly with a yellow pin
  - Section dividers are a hand-drawn looping line (a loop-the-loop in magenta) instead of a plain rule
  - Marker-yellow highlighter swipe behind the key phrase of each heading
avoid:
  - Centred hero with two buttons and a screenshot
  - Row of three or four equal feature cards with icons
  - Purple or blue gradients, glassmorphism, glowing blobs
  - Terminal or hacker styling, binary rain, neon on black
  - Cartoon mascots and stock photos of smiling children
  - Idioms and jokes in the copy that do not translate
---

## Rationale

Loop Club is a neighbourhood thing: volunteers, community halls, free. The seed pointed to place and culture, and the most recognisable visual language of a community centre is the corkboard flyer with tear-off tabs. That gives the site a trustworthy, local, unslick feel, which is what a parent weighing up an unknown club needs, and it turns the schedule into the main action: tearing a tab is registering.

The ground is a pale tint of magenta (hue 312), visible next to white, so the white flyer sheets read as paper on paper. Magenta is also the action colour; yellow is only a highlighter and never carries text on its own. Body text is Atkinson Hyperlegible at 18px with generous line height and short lines, because many readers use a second language and need unambiguous letterforms. Bricolage Grotesque gives headlines a slightly irregular, friendly character without being childish. Copy uses short sentences, numerals and concrete words rather than idioms.

Kids get the pinned block note, bigger blocks and bright colour. Parents get plain facts early: free, ages, where, when, who runs it, and what to bring. The loop line divider ties the name to the look without a mascot.

Main risk: rotated sheets can look messy. Rotations are limited to 2 degrees, disabled under 600px where they would crowd the narrow screen, and text never rotates enough to harm reading.
