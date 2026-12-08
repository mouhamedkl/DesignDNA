---
version: 1
product:
  name: Bin Day
  summary: A city service that tells residents which bins go out this week and what goes in each one.
  audience:
    - Every resident of the city, including older people who read slowly and carefully
    - People on slow, old phones with small screens and patchy data
  personality:
    - dependable
    - plainspoken
    - municipal
    - unhurried
    - tactile
direction:
  name: Pickup Notice
  concept: >
    The page is a printed municipal collection notice seen the night before bin day, under a
    streetlight. A deep midnight-blue ground stands for that evening; the information sits on cream
    paper slips with perforated edges, punch holes and rubber-stamped bin names, like the door
    hangers and tear-off tags a city crew leaves behind. Everything is large, high contrast and
    literal, because the person reading is standing at the kerb with a bin.
  references:
    - Tear-off door hangers left by collection crews
    - Municipal wall calendars with stamped dates
    - Mailroom luggage tags and perforated ticket stubs
  seed:
    total: 18
    source: Printed artifacts of the domain
    ground: Dark
    hue: 235
    type: Serif
    font: Gloock
  explored:
    - name: Kerbside Signage
      reason: Condensed black-on-yellow street-sign look is loud and quick, but all-caps condensed type is harder for older readers and drifts into a hazard-warning mood.
    - name: Bright Kitchen Calendar
      reason: A warm pale-paper wall calendar is friendly, but it is the default light municipal look and does not carry a memorable signature.
typography:
  display:
    family: Gloock
    fallback: Georgia, serif
    weights: [400]
    usage: Headlines, the pickup day and date on each slip, bin names
  body:
    family: Atkinson Hyperlegible
    fallback: Verdana, Tahoma, sans-serif
    weights: [400, 700]
    usage: All running text, form fields, guide entries; designed for low vision
  scale:
    base: 19
    ratio: 1.25
color:
  mode: dark
  palette:
    midnight: { value: "#111830", role: Page ground, deep blue shade of hue 235 }
    night-panel: { value: "#1a2447", role: Raised panels and inputs on the ground }
    paper: { value: "#f4edda", role: Notice slips and main text on dark }
    paper-edge: { value: "#d9cfb4", role: Slip borders and perforation }
    ink: { value: "#141a33", role: Text printed on paper slips }
    muted-blue: { value: "#aebadb", role: Secondary text on the ground }
    lamp: { value: "#ffc857", role: Accent, focus ring, primary action }
    bin-black: { value: "#26272f", role: Rubbish bin tag }
    bin-blue: { value: "#1c5fc2", role: Recycling bin tag }
    bin-green: { value: "#1b7443", role: Food and garden bin tag }
    stamp-red: { value: "#a82a1c", role: Holiday change stamp on paper }
  roles:
    background: midnight
    surface: night-panel
    text: paper
    muted: muted-blue
    accent: lamp
    paper: paper
    paper-text: ink
layout:
  grid: Single column up to 44rem for the task, widening to a 12 column grid with an offset left rail at 1000px; sections have deliberately different widths and offsets.
  density: airy
  radius: 4px on slips, 0 on perforation cuts
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion:
  style: Almost still; slips settle in with a 200ms fade, nothing loops, all of it removed under reduced motion.
  durationMs: 200
components:
  street-field:
    kind: input
    purpose: Resident enters their street once; remembered on the device.
    look: Tall 56px field on night-panel with a 2px paper-edge border, large label above in paper, helper text below, and a lamp-yellow Show my bins button attached on the right (stacked on phones).
    fill: night-panel
    text: paper
    border: paper-edge
    states:
      hover: Border brightens to paper.
      focus: 4px lamp outline with 3px offset.
      error: Red-tinted message below the field in plain words, with a warning mark, never colour alone.
      empty: Helper text lists three example streets.
  pickup-slip:
    kind: card
    purpose: The next pickup, shown as a cream notice with day, date, and the bins to put out.
    look: Cream paper block with a perforated tear line and two punch holes along one side, huge Gloock weekday, date in bold body, a row of bin-tags below, and a "Put out after 6 pm the night before" line.
    fill: paper
    text: ink
    border: paper-edge
    states:
      today: A stamped TODAY mark in lamp on ink rotated 3 degrees.
      shifted: A stamp-red holiday stamp reading MOVED 1 DAY.
      empty: Plain sentence asking for the street first.
  bin-tag:
    kind: badge
    purpose: Names a bin by colour, name and a shape icon so colour is never the only cue.
    look: Pill-cornered rectangle in the bin colour with white 700 weight label, a small lid shape icon that differs per bin (flat, ridged, leaf).
    fill: bin-blue
    text: paper
    states:
      hover: None, not interactive.
  guide-search:
    kind: input
    purpose: Search the where-does-this-go guide.
    look: Same construction as the street field with a visible Search label, results update as you type and a count is announced politely.
    fill: night-panel
    text: paper
    border: paper-edge
    states:
      hover: Border brightens.
      focus: 4px lamp outline with 3px offset.
      empty: Message "Nothing matches" with advice to try a simpler word, and the rule for unlisted items.
  guide-entry:
    kind: list-row
    purpose: One item with the bin it goes in and a short how-to note.
    look: Ruled row like a line in a printed ledger, item name in bold paper, note in muted-blue, bin-tag right aligned on wide screens and below on phones.
    text: paper
    states:
      hover: Row background lifts to night-panel.
  holiday-stamp:
    kind: notice
    purpose: One holiday schedule change.
    look: Cream slip with a stamp-red rubber-stamped date and plain sentence saying which day moves to which.
    fill: paper
    text: ink
    border: stamp-red
    states:
      past: Dimmed and labelled Passed.
signatures:
  - Every pickup is a cream notice slip with a dashed perforation line and two punch holes, sitting on the midnight ground.
  - Bin names are rubber-stamped tags that combine colour, text and a distinct lid icon.
  - Holiday changes are stamped in red ink, slightly rotated, on their own slips.
  - The Gloock weekday on the next slip is the largest thing on the page, so the answer is readable in a second.
avoid:
  - Centred hero with two buttons and a screenshot
  - Row of three equal icon cards
  - Purple or blue gradients, glass effects, glowing blobs
  - Inter or a system font everywhere
  - Small grey text, thin weights, or colour as the only bin cue
  - Heavy JavaScript, carousels, or large images
---

## Rationale

Bin Day is read standing at the door on the night before collection, often by older residents and
often on a cheap phone. A dark midnight ground with cream paper and 19px Atkinson Hyperlegible text
gives strong contrast (text on ground about 15:1, ink on paper about 15:1) and the page has no
images, no web-font weight beyond one display face and two body weights, and very little script.

The seed chose printed artifacts of the domain, a dark ground at hue 235, and a serif display face.
Collection notices and door hangers are exactly the printed object of this domain, so the seeded
direction fits and is recommended without changes. Gloock was chosen over Instrument Serif and Cormorant
Garamond because its heavy, low-contrast strokes stay readable at distance and on low-resolution screens.

Bins are identified three ways (name, colour, lid icon) so colour blindness never matters. The street is
asked once and remembered on the device. Holiday changes are shown inside the pickup itself as well as in their own list.
