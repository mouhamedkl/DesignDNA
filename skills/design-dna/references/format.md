# design-dna.md format (version 1)

A Design DNA file is Markdown with YAML frontmatter. The frontmatter is validated by
`designdna validate`; the body explains the reasoning in prose.

```yaml
---
version: 1
product:
  name: string
  summary: string                 # one sentence
  audience: [string]              # at least 1
  personality: [string]           # 2 to 5 specific traits
  type: string                    # optional: "B2B accounting workspace", "single-shop store"
  frequency: once | occasional | weekly | daily | all-day    # optional
  expertise: newcomer | mixed | expert                       # optional
  journeys:                       # optional: the 2 to 5 things users come to do
    - { name: kebab-case, user?: string, goal: string, steps: [string] }   # 2+ steps
pages:                            # optional: the pages or screens this design covers
  - name: string
    goal: string                  # one sentence: what the page must achieve
    primary: string               # the object users came for (references/layout.md)
    density: compact | balanced | airy
    journeys: [string]            # optional: journey names that pass through it
    show: [string]                # optional: visible without scrolling, most important first
    action: string                # optional: the one main action
    sections:                     # optional: top to bottom
      - { name: string, density: compact | balanced | airy, width?: full | wide | text | narrow | offset, space?: px }
direction:
  name: string
  concept: string
  references: [string]            # optional, non-website inspiration
  seed:                           # recommended: the Step 3a seed
    { total: int, source: string, ground: string, hue?: int, type: string, font?: string, composition?: string,
      vocabularies?: [logic, moves] }
  style:                          # recommended: the style this direction invents (references/styles.md)
    name: string                  # in the product's words, never a vocabulary's own name
    blend:                        # ideally 2 vocabularies; named or invented
      - { vocabulary: string, takes: [string], invented?: boolean }   # 2 or 3 takes, translated
    rules: [string]               # the style's own rules, from the product's world
  explored:                       # recommended: the directions that lost
    - { name: string, reason: string }
research:                         # recommended: Step 2b reference study
  references:                     # at least 1, ideally 4 to 7
    - { url: string, takeaway: string, outside?: boolean }   # takeaway = a principle, not a look
  conventions: [string]           # what the references share that this product moves away from
typography:
  display: { family, fallback?, weights?: [int], usage? }
  body:    { family, fallback?, weights?: [int], usage? }
  mono:    { ... }                # optional
  scale:   { base: px (10-24), ratio: 1.05-2 }
color:
  mode: light | dark | both
  palette:                        # kebab-case names
    name: { value: "#rrggbb", role?: string }
  roles:                          # each must name a palette entry
    background: name
    surface: name
    text: name
    muted: name
    accent: name
    # extra roles allowed
layout:
  composition: string             # optional: from references/layout.md, e.g. "Index"
  grid:                           # numbers (a sentence is accepted, with a warning)
    columns: int                  # 1 to 24
    gutter: px
    margin: px                    # screen edge to content
    maxWidth: px                  # optional
    baseline: px                  # optional
    mobile: { columns: int, gutter?: px, margin?: px }   # recommended
    notes: string                 # optional
  density: compact | balanced | airy
  radius: string                  # optional, e.g. "0" or "6px"
  spacing:                        # recommended
    base: px
    scale: [px]                   # every spacing value, smallest first
    section: [px]                 # gaps between page sections, from the scale; 2 or more
  navigation:                     # recommended (references/layout.md, Navigation)
    pattern: top-bar | sidebar | icon-rail | bottom-tabs | menu | index | command | corners | none
    mobile: (same values)         # needed for sidebar and icon-rail
    items: [string]               # top-level destinations; at most 7 (5 for bottom-tabs)
    sticky: boolean               # optional
motion: { style: string, durationMs?: number } # optional
components:                       # optional; kebab-case names
  name:
    kind: string                  # optional: button, input, card, nav, table...
    purpose: string               # optional: where the product uses it
    look: string                  # required: how it looks, specific enough to build
    fill: palette-name            # optional, must be in color.palette
    text: palette-name            # optional
    border: palette-name          # optional
    states: { state: string }     # optional: hover, focus, disabled, error, empty...
    do: [string]                  # optional
    avoid: [string]               # optional
signatures: [string]              # at least 1 concrete, recognisable move
avoid: [string]                   # at least 1 generic pattern to stay away from
---
```

## Body

Must contain a `## Rationale` section that ties the choices to the product and its users.
Anything else (page-by-page notes, component guidance, examples) is welcome.

## Checks

Errors (the file fails):

- Missing or malformed frontmatter, missing required fields, wrong types.
- Colors that are not hex values.
- A color role, or a component `fill`/`text`/`border`, that names a palette entry that does not exist.

Warnings (fail only with `--strict`):

- `text` on `background` or `surface` below 4.5:1 contrast; `muted` or `accent` on
  `background` below 3:1.
- A component's `text` on its `fill` below 4.5:1 contrast.
- An interactive component (button, link, input, tab, nav...) with no `focus` state.
- No `direction.explored` entries.
- A `direction.style` named after a vocabulary, with only one vocabulary in its `blend`, taking
  more than 4 things from one vocabulary, or with no `rules` of its own.
- A free-text `layout.grid`; a grid gutter or margin, or a section gap, off the spacing scale;
  a scale out of order or off its base; a single section gap; a wide grid with no mobile grid.
- No `layout.navigation`; a sidebar or icon rail with no phone pattern; too many items.
- Two sections in a row on a page with the same density and width, or one density for all.
- No `## Rationale` section.

Full examples: [`examples/bakery.design-dna.md`](../../../examples/bakery.design-dna.md) (warm, printed)
and [`examples/ev-charging.design-dna.md`](../../../examples/ev-charging.design-dna.md) (dark, electric).
They show the format, not a style to copy: your direction should come from your product.
