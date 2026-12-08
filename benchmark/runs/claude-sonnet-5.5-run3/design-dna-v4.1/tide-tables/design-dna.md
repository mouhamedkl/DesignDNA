---
version: 1
product:
  name: Tidewell
  summary: Free tide and weather windows that tell small-boat fishers whether to launch today, with a 7-day outlook and a saved home harbour.
  audience:
    - Fishers in small open boats on rocky coasts, checking a phone before dawn with cold or wet hands
    - Harbour regulars deciding about the next few days
  personality:
    - unhurried
    - weathered
    - plain-spoken
    - dependable
direction:
  name: The Pocket Almanac
  concept: A tide table is already a printed artifact fishers trust, a booklet kept in the wheelhouse or a coat pocket, ruled in columns and set in sturdy old type. Tidewell is that booklet printed fresh each morning on pale green-grey almanac stock in two inks, black-green and an oxblood red used only for warnings. The verdict is a printed stamp-like word, never a colour alone, and every row is built to be hit with a thumb.
  references:
    - Printed tide table booklets and chandlery almanacs
    - Admiralty chart legends and hand-ruled logbooks
    - Two-colour letterpress ledgers
  seed: { total: 90, source: "Printed artifacts of the domain", ground: "Light", hue: 90, type: "Serif", font: "Libre Caslon Text" }
  explored:
    - { name: Before First Light, reason: "Dark navy ground with instrument-panel gauges (Motion and machines). Night-adapted, but a dark screen glares less only in the dark, and the same page is read outdoors at dawn; also a common dark-dashboard look." }
    - { name: Signal Flag, reason: "Saturated colour-field ground with huge condensed flag-code lettering (Place and culture). Striking, but pushes body text onto a coloured field and is hard to keep at 4.5:1 for wet-glare reading." }
typography:
  display: { family: "Libre Caslon Text", fallback: "Georgia, serif", weights: [400, 700], usage: "Headlines, verdict words, day names" }
  body: { family: "Atkinson Hyperlegible", fallback: "system-ui, sans-serif", weights: [400, 700], usage: "Body, labels, buttons; chosen for letter distinction at glance and in glare" }
  mono: { family: "IBM Plex Mono", fallback: "ui-monospace, monospace", weights: [500, 600], usage: "Times, heights, wind and swell figures in the table columns" }
  scale: { base: 18, ratio: 1.25 }
color:
  mode: light
  palette:
    almanac-paper: { value: "#e9edcf", role: "page ground, pale yellow-green stock" }
    page-white: { value: "#f6f8e4", role: "table and form surface" }
    ink: { value: "#1b2514", role: "text and rules" }
    faded-ink: { value: "#4a5636", role: "secondary text, hairlines" }
    oxblood: { value: "#8a2a10", role: "second ink: warnings, no-launch, primary action" }
    kelp-green: { value: "#2c5a1e", role: "go windows" }
    brine: { value: "#cfd8a8", role: "window bands, tints" }
  roles:
    background: almanac-paper
    surface: page-white
    text: ink
    muted: faded-ink
    accent: oxblood
    go: kelp-green
    tint: brine
layout:
  grid: "Left-aligned single column up to 68rem; the table is the page. Hero is a masthead plus today's table, not a centred pitch. Wide screens put the tide curve beside the window rows."
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 96] }
motion: { style: "Nearly still. The tide curve draws once on load; a saved-harbour stamp presses in. All off for reduced motion.", durationMs: 400 }
components:
  window-row:
    kind: table-row
    purpose: One launch window for today, the main object of the page
    look: "Full-width ruled row, min 72px tall. Mono time range at left, a printed verdict word in Caslon bold (GO, CAUTION, NO LAUNCH) with a symbol, then wind, swell and tide figures with dotted leaders. Go rows get a brine tint, no-launch rows an oxblood left rule."
    fill: page-white
    text: ink
    border: ink
    states:
      hover: "Tint deepens to brine"
      focus: "3px oxblood outline offset 2px"
  verdict-stamp:
    kind: badge
    purpose: Says go, caution or no launch without relying on colour
    look: "Caslon bold capitals in a 2px ruled box with a leading glyph (check, triangle, cross), slight -1deg tilt like an ink stamp."
    fill: page-white
    text: ink
    border: ink
  harbour-form:
    kind: input
    purpose: Save a home harbour on this phone
    look: "Single ruled field, 56px tall, label above in small caps, a full-width oxblood Save button under it on phones."
    fill: page-white
    text: ink
    border: ink
    states:
      focus: "3px oxblood outline, no glow"
      error: "Oxblood message line under the field"
      empty: "Placeholder in faded ink: e.g. Skerry Cove"
  save-button:
    kind: button
    purpose: Primary action (save harbour, donate)
    look: "Solid oxblood block, page-white Caslon bold label, min 56px tall and 160px wide, square 2px corners, hard offset shadow of ink 3px."
    fill: oxblood
    text: page-white
    states:
      hover: "Shadow collapses, button moves 2px"
      focus: "3px ink outline offset 3px"
      active: "Pressed flat"
  outlook-row:
    kind: table-row
    purpose: One of seven forecast days
    look: "Day name in Caslon, a mono best-window range, a thin 4h-20h strip with the safe window as a filled bar, and a verdict word. Today's row is taller and framed."
    fill: page-white
    text: ink
    border: faded-ink
    states:
      focus: "3px oxblood outline"
signatures:
  - "Today's launch windows drawn as a printed tide curve with ruled hour ticks, safe windows as hatched brine bands underneath, then the same data as ruled table rows with dotted leaders"
  - "Verdicts are printed ink stamps (boxed Caslon capitals with a glyph), never colour alone"
  - "Two-ink discipline: black-green for everything, oxblood only for warnings and the one main action"
  - "7-day outlook as an almanac page: each day has a 4h to 20h strip showing where its safe window sits"
avoid:
  - Centred hero with two buttons and a phone mockup
  - Row of three equal feature cards with icons
  - Blue or purple gradients, glassmorphism, glowing blobs
  - Inter or system font for everything
  - Fake testimonials, user counts or logo clouds
  - Colour as the only carrier of go or no-go
  - Tap targets under 48px or hover-only information
---

## Rationale

Tidewell is read before dawn, on a phone, in cold, with wet hands. That asks for large targets, very high contrast, a verdict that survives glare and colour-blindness, and no hunting. The seed pointed to printed artifacts of the domain, and the fishers' own artifact is the tide table booklet, so the page is that booklet: ruled columns, dotted leaders, sturdy Libre Caslon for headings and verdicts, a hyperlegible sans for reading, mono for numbers that must line up.

The pale yellow-green ground (hue 90) is almanac stock, easy on the eyes in low light without going dark and glaring outdoors. Body ink on paper is above 12:1. A second ink, oxblood, is reserved for danger and the single main action, so the eye learns where to look. The page leads with today's windows, not a pitch, because the first screen is the product. The makers (two retired fishers, no ads, donation funded) are told plainly near the end, in the voice of a colophon.

Sample figures on the page are labelled as an example harbour. A real forecast feed is not wired up in this static build.
