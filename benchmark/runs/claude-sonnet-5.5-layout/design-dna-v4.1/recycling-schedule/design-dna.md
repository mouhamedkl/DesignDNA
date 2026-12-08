---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience:
    - Every resident, including older people who read slowly and carefully
    - People on slow, old phones with small screens and patchy data
  personality: [plainspoken, dependable, tactile, unhurried]
direction:
  name: Curb Notice
  concept: >
    The printed notice a city crew hangs on a door handle or tapes to a bin lid. The page is the
    dark curb at 6 a.m. before collection; every pickup is a paper tag with a perforated stub,
    stamped with the bin colour, lit against deep blue-night. Big serif day names read like
    the lettering on a collection calendar pinned to a fridge.
  references:
    - Door-hanger notices and bin-lid stickers
    - Printed municipal collection calendars
    - Carbon-copy service tags
  seed: { total: 55, source: Printed artifacts of the domain, ground: Dark, hue: 235, type: Serif, font: Gloock }
  explored:
    - { name: Fridge Calendar, reason: "Light paper ground with a month grid; lovely but dense on a 360px phone and the grid hides what matters this week." }
    - { name: Lid Colours, reason: "Saturated colour-field in bin green with loud condensed type; fails 4.5:1 for small text and tires older eyes." }
typography:
  display: { family: Gloock, fallback: "Georgia, 'Times New Roman', serif", weights: [400], usage: "Day names, headings, big numerals" }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, system-ui, sans-serif", weights: [400, 700], usage: "All running text, labels and inputs; built for low-vision legibility" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#0b1626", role: page background, deep shade of hue 235 }
    deck: { value: "#132640", role: raised panels }
    paper: { value: "#f3ecdc", role: notice tags and primary text }
    ink: { value: "#101c2e", role: text on paper }
    mist: { value: "#b4c0d2", role: secondary text }
    signal: { value: "#f2c230", role: single action and focus colour }
    lid-blue: { value: "#5aa9ff", role: recycling bin }
    lid-green: { value: "#6cc47c", role: food and garden bin }
    lid-grey: { value: "#d3d7de", role: garbage bin }
  roles:
    background: night
    surface: deck
    text: paper
    muted: mist
    accent: signal
    recycling: lid-blue
    organics: lid-green
    garbage: lid-grey
layout:
  grid: "Single column up to 720px; from 960px a 5/7 split. Tags overlap the heading band; sections alternate full-bleed and inset."
  density: airy
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 32, 48, 72] }
motion: { style: "A tag slides in once and settles; no loops. Disabled under reduced motion.", durationMs: 200 }
components:
  pickup-tag:
    kind: card
    purpose: One upcoming pickup, shown for the next few collection days.
    look: Paper-coloured notice with a perforated stub on the left carrying the date numeral in Gloock, a coloured bin-lid bar on top, bin names in bold with a text label (never colour alone).
    fill: paper
    text: ink
    states: { focus: "3px signal outline with 3px offset", hover: "tag lifts 2px", empty: "Prompt tag asking for a street" }
  street-field:
    kind: input
    purpose: Resident enters their street once; it is remembered on the device.
    look: Tall 56px field on deck with a 2px paper border and 20px text, paired with a signal button.
    fill: deck
    text: paper
    border: paper
    states: { focus: "4px signal ring", error: "Message in plain words under the field with an icon-free bold prefix" }
  bin-stamp:
    kind: badge
    purpose: Names a bin and its colour in the guide and schedule.
    look: Rounded-rectangle lid shape in the bin colour with the bin name in dark text inside.
    fill: lid-blue
    text: ink
  sort-search:
    kind: input
    purpose: The where-does-this-go search.
    look: Full-width search field above a list of result rows; each row is item name left, bin-stamp right, with a one-line note beneath.
    fill: deck
    text: paper
    border: mist
    states: { focus: "4px signal ring", empty: "Says nothing found and suggests the garbage bin, plus phone number" }
  action-button:
    kind: button
    purpose: Save street, print/copy, main actions.
    look: Signal-yellow block, ink text, bold 18px, 52px tall, square-ish 2px corners.
    fill: signal
    text: ink
    states: { hover: "paper fill", focus: "3px paper outline offset 3px", disabled: "Not used" }
signatures:
  - Every pickup is a paper notice tag with a perforated tear-off stub holding the date numeral.
  - Bin colours appear as lid-shaped bars and always carry a written bin name.
  - Day names set huge in Gloock, like lettering on a printed collection calendar, against a deep blue-night ground.
avoid:
  - Centered hero with two buttons and a screenshot
  - Row of three identical feature cards with icons
  - Blue-purple gradients, glass blur, glowing blobs
  - Colour as the only way to tell bins apart
  - Inter or system font for everything
  - Low-contrast grey placeholder text
---

## Rationale

The seed (55) produced printed artifacts of the domain, a dark ground at hue 235 and a serif display face. A door-hanger collection notice is precisely what residents already trust from their city, so the tag becomes the page's one repeated object. Dark navy at 6 a.m. matches when people check (the night before, in the dark by the kerb). Paper on night gives contrast above 12:1 for older eyes; Atkinson Hyperlegible, an 18px base, 56px targets and word labels on every bin colour serve low vision and colour-blind readers. The page is one HTML file with inline CSS and about 6KB of script, no images, and one font request with system fallbacks for slow phones.
