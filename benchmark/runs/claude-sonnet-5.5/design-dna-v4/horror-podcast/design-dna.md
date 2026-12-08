---
version: 1
product:
  name: Static Between Stations
  summary: An independent fiction podcast of ghost stories told as found late-night radio broadcasts, with in-browser playback, cast credits and a small run of cassette tapes.
  audience:
    - Adults who like slow, unsettling stories over gore
    - Listeners who play episodes late at night, alone, often on headphones or a phone
  personality:
    - hushed
    - patient
    - analogue
    - watchful
    - faintly wrong
direction:
  name: Safelight Frequency
  concept: The page is a room lit only by a red darkroom safelight and the glow of a radio dial at 2 a.m. The whole ground is a deep, saturated red field, as if the screen were the lit window of a tuner. Episodes are stations on a dial scale; choosing one slides the needle there. The light does the unsettling work, not imagery.
  references:
    - Darkroom safelights and the way they flatten colour
    - Analogue tuner dial faces with etched frequency scales
    - Cassette J-card typography
  seed:
    total: 263
    source: Nature and light
    ground: Color field
    hue: 11
    type: Slab serif or monospace
    font: Arvo
  explored:
    - name: Dead Air Log
      reason: A pale, typewritten broadcast-log paper direction (printed artifacts, light ground). Credible but reads as archive, not as late-night listening, and it is bright for a night audience.
    - name: Cassette Shell
      reason: Materials-led, charcoal ground with tape-case plastic and J-card layouts. Strong for the merch block but it would make episodes secondary and leans on skeuomorphic gimmicks.
typography:
  display:
    family: Arvo
    fallback: Rockwell, Georgia, serif
    weights: [400, 700]
    usage: Titles, episode names, big numerals. Set large, tight, sentence case.
  body:
    family: Spectral
    fallback: Georgia, serif
    weights: [400, 500, 600]
    usage: Story descriptions and credits at 18px with generous leading.
  mono:
    family: JetBrains Mono
    fallback: ui-monospace, monospace
    weights: [400, 600]
    usage: Frequencies, timestamps, labels, buttons, log lines.
  scale:
    base: 18
    ratio: 1.333
color:
  mode: dark
  palette:
    safelight-red:
      value: "#8a1f14"
      role: Page field, the lit ground
    deep-red:
      value: "#5e130c"
      role: Panels and the dial housing
    cream:
      value: "#fbeedd"
      role: Body and headline text
    rose-dust:
      value: "#f0c4ae"
      role: Secondary text
    dial-amber:
      value: "#ffc857"
      role: Needle, active state, primary action
    tube-black:
      value: "#1d0705"
      role: Text on amber, deepest shadows
  roles:
    background: safelight-red
    surface: deep-red
    text: cream
    muted: rose-dust
    accent: dial-amber
    ink: tube-black
layout:
  grid: 12-column, content max 1120px; the hero and dial break the grid with one oversized frequency numeral; episodes sit on a horizontal dial scale above a stacked list.
  density: airy
  radius: "2px"
  spacing:
    base: 8
    scale: [4, 8, 16, 24, 40, 64, 112]
motion:
  style: Slow and mechanical. Needle slides with a heavy ease; static grain flickers subtly. All of it stops under prefers-reduced-motion.
  durationMs: 700
components:
  dial-scale:
    kind: tabs
    purpose: Episode selector shaped as a tuner frequency scale
    look: A deep-red housing with etched tick marks across the width, one tick label per episode in mono (88.1, 91.7 ...), and an amber vertical needle that slides to the chosen station with a soft glow.
    fill: deep-red
    text: cream
    border: rose-dust
    states:
      hover: Tick and label brighten to amber
      focus: 3px amber outline offset 3px around the station button
      active: Needle sits on the station, label turns amber and bold
  transport:
    kind: button
    purpose: Play, pause and seek the current episode
    look: Large amber rectangle button with tube-black mono label, square corners, beside a thin seek bar drawn like a dial wire with elapsed time in mono.
    fill: dial-amber
    text: tube-black
    border: dial-amber
    states:
      hover: Fill lightens slightly, 2px lift on the shadow
      focus: 3px cream outline offset 3px
      disabled: Fill drops to deep-red with rose-dust text, label reads SIGNAL LOST
  broadcast-log-row:
    kind: card
    purpose: One episode in the list with number, title, runtime and one-line premise
    look: Full-width row separated by a hairline, mono episode code at left, Arvo title, Spectral premise, runtime at right. No box, no shadow.
    fill: safelight-red
    text: cream
    border: rose-dust
    states:
      hover: Row background shifts to deep-red
      focus: 3px amber outline inset
  cassette-slip:
    kind: card
    purpose: Cassette order block laid out like a J-card
    look: A cream panel with tube-black ink, a vertical spine strip with the title in mono, a track list, a price in Arvo and an order button.
    fill: cream
    text: tube-black
    border: tube-black
    states:
      hover: Slight rotation of 0.6 degrees
      focus: 3px amber outline with tube-black inner line
  order-field:
    kind: input
    purpose: Email field for the cassette waiting list
    look: Bottom-ruled field on deep-red with mono label above, cream text, amber caret.
    fill: deep-red
    text: cream
    border: rose-dust
    states:
      focus: Amber 2px bottom rule plus amber outline
      error: Rose-dust message in mono below the field
signatures:
  - Episodes are stations on a tuner dial; an amber needle slides to the selected frequency and changes the player and the details below.
  - The entire page ground is a saturated safelight red with a fine animated static grain and a dark vignette at the edges, like a lit window in a dark room.
  - A single oversized mono frequency numeral in the hero that drifts slightly out of tune (a slow blur and offset) and snaps clear on hover or focus.
  - The cassette is sold as a cream J-card slip with a spine strip, set at a slight angle against the red.
avoid:
  - Gore, blood spatter, skulls, eyes, or any literal horror imagery
  - Black and green hacker terminal look, or glitch effects that scramble readable text
  - Centered hero with two buttons and a screenshot
  - Three equal feature cards with icons
  - Podcast-app cover-art grids and generic waveform decoration
  - Glassmorphism, gradients in purple or blue, glowing blobs
---

## Rationale

The seed picked Nature and light, a colour-field ground at hue 11 (red) and a slab or mono display face. A hushed ghost story heard in the dark suggests the one light that is still on: a red tuner dial or a darkroom safelight. Red as the entire ground is uncomfortable in the right way, a bit like a warning lamp, yet it is not gory because it is deep and used as light rather than as paint. Cream text on this red passes comfortably, and amber is reserved for the single live thing on screen: the needle and the play button.

Arvo gives the slab warmth of old broadcast and cassette lettering, Spectral keeps long reading calm for adults, and JetBrains Mono carries the machine voice (frequencies, times, log lines). The page is airy and slow, because the audience wants patience. Episodes as dial stations make the structure of the site the metaphor: you tune in, you do not browse a catalogue.

## Page notes

1. Hero: oversized drifting frequency, one line of premise, one action (tune in to the newest episode).
2. Dial and player: episode selection and in-browser playback.
3. Broadcast log: all episodes as rows.
4. Voices: cast credits, set as a plain credit roll.
5. Cassettes: the J-card slip and a waiting-list form.
