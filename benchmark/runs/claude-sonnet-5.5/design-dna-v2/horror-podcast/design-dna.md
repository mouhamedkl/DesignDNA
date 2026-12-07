---
version: 1
product:
  name: Static Between Stations
  summary: An independent ghost-story podcast told as found late-night radio broadcasts, with in-browser playback, cast credits and a small run of cassette tapes.
  audience: ["Adults who prefer slow, unsettling fiction to gore", "Headphone listeners at night, on a phone or laptop", "Collectors of physical media"]
  personality: [patient, nocturnal, analogue, hushed, faintly wrong]
direction:
  name: Dial Glow
  concept: The page is a valve radio left on at 3am. Episodes are stations on a lit frequency dial, the needle is the navigation, and the gaps between stations are where the stories leak in. Dark oxidized-green ground, one amber tube glow, condensed engraved numerals.
  references: ["Valve and transistor radio dial faces", "Shortwave numbers-station logs as sound, not paper", "Cassette J-card typography"]
  explored:
    - { name: Dead Channel, reason: "Saturated blue-tinted test-card brutalism. Loud and distinctive but works against slow, hushed listening and tires the eyes at night." }
    - { name: Field Recording Daylight, reason: "Pale sage grounds, rural survey maps. Too safe, and it loses the late-night ritual that defines the show." }
typography:
  display: { family: Big Shoulders Display, fallback: "Impact, Arial Narrow, sans-serif", weights: [600, 800], usage: "Title, station names, dial numerals" }
  body: { family: Hanken Grotesk, fallback: "system-ui, sans-serif", weights: [400, 600], usage: "Prose, UI" }
  mono: { family: IBM Plex Mono, fallback: "ui-monospace, monospace", weights: [400], usage: "Timecodes and the player only" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    valve-black: { value: "#0b110f", role: "Ground" }
    chassis: { value: "#141d1a", role: "Raised panels" }
    bone-static: { value: "#e9e5d8", role: "Text" }
    moss-grey: { value: "#97a89f", role: "Secondary text" }
    tube-amber: { value: "#ffa13d", role: "The one glow" }
    dead-red: { value: "#e0584a", role: "Rec and needle tip, tiny" }
  roles:
    background: valve-black
    surface: chassis
    text: bone-static
    muted: moss-grey
    accent: tube-amber
    alert: dead-red
layout:
  grid: "12-column, left-weighted; the dial strip runs full bleed and breaks the column"
  density: balanced
  radius: "2px"
  spacing: { base: 8, scale: [8, 16, 24, 40, 64, 112] }
motion: { style: "Needle slides with slight overshoot; static flickers only on tuning; all of it off under reduced motion", durationMs: 600 }
signatures:
  - "Episode navigation is a horizontal frequency dial with a needle; picking a station tunes it with a burst of static"
  - "Everything lit is amber and glows like a valve; nothing else on the page is saturated"
  - "Cassette tapes drawn in SVG, overlapping and slightly rotated, with hand-lettered J-cards"
  - "Cast credited as a roll of voices with the caller's frequency, no headshots"
avoid:
  - "Cream paper background, serif italic headline, ledger or receipt concepts"
  - "Centered hero with two buttons, three icon cards, logo cloud"
  - "Gore, blood splatter, glitch-text clichés, purple gradients"
  - "Uppercase mono eyebrows on every section"
---

## Rationale

Listeners arrive late at night, alone, often with headphones. A dark, low-glare ground with
a single warm glow is easy on tired eyes and feels like the object the show pretends to be.
The dial turns a plain episode list into the show's central ritual: tuning in. Condensed
engraved numerals and a restrained palette keep it unsettling through quiet, not shock.
Mono type is limited to timecodes so it never becomes a decorative habit.
