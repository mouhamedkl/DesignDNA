---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience:
    - Every resident, including older people reading at arm's length
    - People on slow, old phones with patchy data
  personality:
    - unhurried
    - plain-spoken
    - dependable
    - evening-calm
direction:
  name: Night Before
  concept: Bins go out the evening before, in the dark, with a torch or a porch light. The page is that moment. A deep navy night ground, and on it the printed things a household actually keeps about bins - the sticker inside the lid, the torn pickup stub, the council's holiday notice. Each pickup is a cream paper ticket with a perforated edge and a colour band that matches the real bin lid. Printed artifacts are lit by a single warm lamp-yellow.
  references:
    - Sticker on the underside of a wheelie bin lid
    - Cloakroom and raffle tickets with a perforated stub
    - Council leaflet pinned to a fridge
  seed: { total: 55, source: "6 Printed artifacts of the domain", ground: "1 Dark", hue: 235, type: "0 Serif", font: Gloock }
  explored:
    - name: Fridge Magnet
      reason: A light, warm calendar-grid on paper white. Safe, close to every council site, and it lost the seeded dark ground and printed-artifact concept for no product reason.
    - name: Dispatch Board
      reason: Airport-departures style flip board in a monospace face. Fun and slightly uncomfortable, but cryptic for older residents and heavy to render on old phones.
typography:
  display: { family: Gloock, fallback: "Georgia, 'Times New Roman', serif", weights: [400], usage: "Headlines, ticket dates, bin names. Sparingly, never below 24px." }
  body: { family: Atkinson Hyperlegible, fallback: "Verdana, Arial, sans-serif", weights: [400, 700], usage: "All reading text, forms, labels. Designed for low vision; 18px minimum." }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: dark
  palette:
    night: { value: "#0e1530", role: "page ground, deep indigo-navy at hue 228" }
    ink-blue: { value: "#18224d", role: "raised panels and inputs on the night ground" }
    paper: { value: "#f4efe2", role: "text on night, and the ticket stock" }
    mist: { value: "#bcc4e0", role: "secondary text" }
    lamp: { value: "#ffd54a", role: "the single accent: actions, focus, today" }
    bin-blue: { value: "#6cb4ff", role: "recycling lid" }
    bin-green: { value: "#7ddc8a", role: "garden lid" }
    bin-grey: { value: "#d3d6df", role: "rubbish lid" }
    bin-brown: { value: "#e6a766", role: "food caddy" }
  roles:
    background: night
    surface: ink-blue
    text: paper
    muted: mist
    accent: lamp
    recycling: bin-blue
    garden: bin-green
    rubbish: bin-grey
    food: bin-brown
layout:
  grid: "Single left-aligned column up to 68rem with an offset 12-col grid at wide sizes. Tickets break the rhythm: the next pickup is full width and large, later ones are narrower."
  density: balanced
  radius: "6px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 96] }
motion: { style: "Almost still. A short fade on results and a ticket that settles 4px. All of it off under prefers-reduced-motion.", durationMs: 150 }
components:
  street-form:
    kind: input
    purpose: Enter your street once; remembered on this device.
    look: A 56px tall input with a 2px paper border on ink-blue, a big label above in bold, and a lamp-yellow button on the same row that wraps under it on phones.
    fill: ink-blue
    text: paper
    border: paper
    states:
      focus: 4px lamp outline with 3px offset
      hover: border becomes lamp
      error: message in plain words below the field, with a bold "Check" prefix, never colour alone
      disabled: not used
  pickup-ticket:
    kind: card
    purpose: One collection day and the bins that go out on it.
    look: Cream paper ticket on the night ground. Left stub holds weekday and day number in Gloock; a dotted perforation with half-circle notches separates it from the body that lists the bins. The next pickup is large; later tickets are shorter. On phones the perforation turns horizontal.
    fill: paper
    text: night
    border: mist
    states:
      hover: none, it is not interactive
      moved: a lamp-yellow tape label reading "Moved by a day" on the stub
      empty: "Choose your street to see your pickups"
  bin-tag:
    kind: tag
    purpose: Names a bin by colour word, shape icon and label, so colour is never the only cue.
    look: A pill with a thick colour swatch on the left, the colour word in bold caps, and the waste type. Night text on the bin colour.
    fill: bin-blue
    text: night
    border: night
    states:
      focus: not interactive in tickets; in filters, 4px lamp outline
      selected: filled solid with a check mark
  guide-search:
    kind: input
    purpose: Search for where does this go, with live results.
    look: Full-width search field with a bold label, below it four filter buttons by bin, then a ruled list of items with the bin-tag on the right and a plain-language note under each item.
    fill: ink-blue
    text: paper
    border: mist
    states:
      focus: 4px lamp outline with 3px offset
      empty: Says what was not found and tells people to ask the helpline, with the number
  holiday-notice:
    kind: list
    purpose: Holiday schedule changes.
    look: A ledger of dated rows set like a pinned notice, date in Gloock on the left, the change in one sentence, and the resident's own new day in bold when a street is chosen.
    fill: ink-blue
    text: paper
    border: mist
    states:
      focus: not interactive
      affects-you: lamp left rule and the words "Your collection moves to"
signatures:
  - Every pickup is a cream paper ticket with perforated stub and half-circle notches, lit on the dark navy ground.
  - Bin lid colours as thick swatch bands, always paired with the colour word, so the page matches the bins at the kerb.
  - The page headline answers in plain words for the chosen street ("Blue bin out by Wednesday 7am"), set in Gloock.
  - One lamp-yellow accent only, used like a porch light for the action and today.
avoid:
  - Purple or blue gradients, glass cards, glow effects
  - A row of three identical feature cards with icons
  - Green leaf and recycling-arrow eco clip art
  - Colour as the only way to tell bins apart
  - Light grey text, text under 16px, and hover-only information
  - Heavy JavaScript, carousels, autoplay or large images
---

## Rationale

Bin Day is read by everyone: a retired resident at arm's length with one pair of glasses, and someone on an old phone at the kerb at dusk. The seed gave a dark ground, a serif display face and printed artifacts as the concept, and that fits the real ritual: bins go out the night before, in the dark. The dark is a deep indigo-navy, never black, with cream text at very high contrast, so it works in a dim hallway rather than fighting it.

The printed-artifact idea is the product's own: the sticker on the bin lid, the stub you tear off. The pickup ticket is the main object, and varying its size makes the next collection unmistakable. Gloock is a heavy, bookish serif that stays legible at large sizes; the body face, Atkinson Hyperlegible, was designed for low vision. Colour never carries meaning alone: every bin has a colour word and a label. The page is static HTML and CSS with a few lines of script, no images, one font request per face, and it works without script by showing the whole schedule logic as a plain table.
