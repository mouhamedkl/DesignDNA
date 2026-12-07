---
version: 1
product:
  name: Tally
  summary: Invoice reconciliation software that matches bank transactions to invoices across hundreds of small-business clients and flags only the mismatches.
  audience: [Accounting firm partners (buyers), Bookkeepers (daily users)]
  personality: [exacting, fast, unflappable, plainspoken]
direction:
  name: Departures Board
  concept: A firm with 400 clients is a station at rush hour. Every client is a service that is either on time (matched) or delayed (needs review). The page borrows the visual language of transit departure boards, dark matte panels, condensed signage type and a single amber signal, so partners see their whole book at a glance and bookkeepers see only what needs them.
  references: [Airport and rail departure boards, Wayfinding signage, Control-room status walls]
  explored:
    - { name: Bench Ledger, reason: "Warm paper and ledger rules is the obvious accounting default and matches the AI house style." }
    - { name: Clean Glass, reason: "Cool pale blue-white dashboard look is what every fintech competitor already does." }
typography:
  display: { family: "Barlow Condensed", fallback: "Arial Narrow, sans-serif", weights: [600, 700], usage: "Headlines, big figures, status words" }
  body: { family: "Public Sans", fallback: "system-ui, sans-serif", weights: [400, 500, 600], usage: "Body copy and UI" }
  mono: { family: "IBM Plex Mono", fallback: "monospace", weights: [400, 500], usage: "Amounts and references only" }
  scale: { base: 17, ratio: 1.25 }
color:
  mode: dark
  palette:
    panel-black: { value: "#0f1512", role: "Page ground, green-tinted black" }
    panel-raised: { value: "#18211c", role: "Board rows and cards" }
    signal-white: { value: "#eef2ec", role: "Body text" }
    gray-sage: { value: "#a3b0a6", role: "Secondary text" }
    amber: { value: "#ffb81c", role: "Primary signal and CTA" }
    cleared: { value: "#5ad18a", role: "Matched status" }
    flag: { value: "#ff6a4d", role: "Mismatch status" }
  roles:
    background: panel-black
    surface: panel-raised
    text: signal-white
    muted: gray-sage
    accent: amber
    success: cleared
    danger: flag
layout:
  grid: "12-column, left-aligned, full-bleed board strips alternating with 7/5 asymmetric splits"
  density: dense
  radius: "2px"
  spacing: { base: 8, scale: [4, 8, 16, 24, 40, 64, 104] }
motion: { style: "Split-flap style status flips, short and mechanical", durationMs: 260 }
signatures:
  - "Hero is a live departures board of client accounts whose status cells flip from MATCHING to ON TIME or CHECK"
  - "Mismatches shown as a two-line diff of bank line against invoice with the differing characters in the flag color"
  - "Giant condensed figures in amber for speed claims, set like platform numbers"
  - "Amber full-bleed band for the demo booking with selectable time slots like a timetable"
avoid:
  - "Cream paper backgrounds, ledger or receipt metaphors"
  - "Centered hero with two buttons and a dashboard screenshot"
  - "Three icon cards in a row, logo clouds, testimonial carousels"
  - "Purple or blue gradients, glassmorphism, glow blobs"
  - "Uppercase mono eyebrows on every section"
---

## Rationale

Partners buy on trust and throughput; bookkeepers live in the tool for hours. A departures board communicates both: dense, legible, exception-first, and calm under volume. Dark matte panels reduce fatigue for all-day users, and the one amber signal keeps attention on action. Status colors always pair with words so meaning never depends on color alone.
