---
version: 1
product:
  name: Static Between Stations
  summary: An independent fiction podcast of ghost stories told as found late-night radio broadcasts, with in-browser playback, a cast list and a small run of cassettes.
  audience:
    - Adults who like slow, unsettling stories rather than gore
    - Late-night listeners on headphones, often on a phone in a dark room
  personality:
    - hushed
    - patient
    - analogue
    - faintly wrong
direction:
  name: Safelight Dial
  concept: The page is lit like a darkroom safelight, one saturated red field that is the only light in the room. Everything on it is a tuning dial, frequency listing or cassette label. Episodes are stations you tune to along a dial scale, and the needle is the one thing that moves. Nature and light is the source, read as the glow of a single lamp in a dark house at 3 a.m.
  references:
    - Darkroom safelight glow
    - Analogue radio dial faces and frequency logs
    - Handwritten cassette J-cards
  seed: { total: 263, source: Nature and light, ground: Color field, hue: 11, type: Slab serif or monospace, font: Arvo }
  explored:
    - { name: Night Log, reason: "A near-black ground with typewritten transmission logs. Handsome but it is the default look for horror audio, and the red field is more specific to the lamp-in-the-dark concept." }
    - { name: Dead Air Paper, reason: "A pale printed ground built on cassette inserts and station programme sheets. Too warm and friendly for slow dread, and it lost the single-light-source idea." }
typography:
  display: { family: Arvo, fallback: "Rockwell, Georgia, serif", weights: [400, 700], usage: Headlines, episode titles, prices }
  body: { family: Literata, fallback: "Georgia, serif", weights: [400, 600], usage: Story blurbs and paragraphs }
  mono: { family: JetBrains Mono, fallback: "ui-monospace, monospace", weights: [400, 700], usage: Frequencies, timecodes, labels, buttons }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    safelight: { value: "#9e1f10", role: Page ground, the only light in the room }
    deep-red: { value: "#6e1409", role: Raised panels and the player }
    ink: { value: "#1a0805", role: Near-black for the footer and dial strip }
    paper: { value: "#f8ead8", role: Body text and cassette labels }
    peach: { value: "#f2c7ad", role: Muted text }
    amber: { value: "#ffd27a", role: Needle, focus ring, active state }
  roles:
    background: safelight
    surface: deep-red
    text: paper
    muted: peach
    accent: amber
    inverse: ink
layout:
  grid: 12-column grid that breaks on the episode log, which is a left-aligned ruled list with one featured episode set wider. Dial strip is pinned to the top.
  density: balanced
  radius: 2px
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 72, 120] }
motion: { style: Slow and mechanical. The needle glides, static flickers only on hover and play, all of it off under reduced motion., durationMs: 600 }
components:
  dial-strip:
    kind: nav
    purpose: Sticky navigation shaped like a radio tuning scale
    look: A thin ink strip with tick marks and frequencies as links, a amber needle that sits under the current section.
    fill: ink
    text: paper
    states:
      hover: Link text turns amber
      focus: 2px amber outline with 3px offset
      active: Needle moves under the link
  station-row:
    kind: link
    purpose: One episode in the log
    look: Large mono frequency, Arvo title, one line of blurb and runtime, separated by hairline rules. Not a card.
    text: paper
    border: peach
    states:
      hover: Row background deepens and the title slides 8px
      focus: 2px amber outline
      playing: Amber frequency and a small level meter
  tape-deck-player:
    kind: player
    purpose: Plays the selected episode in the browser
    look: A deep-red panel with a mono timecode, a scrub bar styled as a dial scale and large square play button.
    fill: deep-red
    text: paper
    states:
      hover: Button inverts to amber
      focus: 2px amber outline
      error: Message in mono reading signal lost
  cassette-tag:
    kind: card
    purpose: A tape for sale, drawn as a cassette with a handwritten label
    look: Paper-colored label with mono catalogue number, Arvo title, and a price. Sizes differ per tape.
    fill: paper
    text: ink
    states:
      hover: Tape tilts 2 degrees
      focus: 2px amber outline
  reserve-button:
    kind: button
    purpose: Reserve a tape
    look: Square paper button with ink mono caps text.
    fill: paper
    text: ink
    states:
      hover: Fill becomes amber
      focus: 2px amber outline with 3px offset
      disabled: Outline only, 60 percent opacity
signatures:
  - A tuning dial scale pinned to the top whose amber needle slides to the section being read
  - Episodes listed as radio frequencies (88.1, 91.7, ...) in large mono, not as cards
  - The tape for sale drawn as a cassette with a handwritten J-card label, each one a different size
  - Whole page as a single red safelight field with no gradients, and a canvas of faint static that is only visible near the player
avoid:
  - Black ground with blood-red accents, which is stock horror
  - Gore, splatters, skulls and cracked glass
  - Three equal cards in a row for episodes or tapes
  - Centered hero with two buttons
  - Purple or blue neon glows and glassmorphism
  - Inter and system fonts
---

## Rationale

The audience listens late, in the dark, on a phone. A strong red field is the one light source in the room and is also easy on dark-adapted eyes, as a safelight is. It gives slow dread through atmosphere, not gore. Paper on safelight red gives about 7:1 contrast, so reading stays comfortable.

Arvo is a slab serif that looks like the lettering on old broadcast equipment, and JetBrains Mono carries frequencies and timecodes. Literata keeps long blurbs readable. The log of frequencies replaces the usual card grid, and the cassettes vary in size so the shop does not become a row of equals.
