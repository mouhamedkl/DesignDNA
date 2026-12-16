# Layout: composition from the content's shape

Agents that pick fonts and colors well still tend to build the same page: a headline and
two buttons on the left, a panel or mockup on the right, then a stack of sections that all
share one container width. This file gives the layout its own seed and ties it to what the
page actually shows.

There are no per-industry layouts here on purpose. A layout that "fits fintech" becomes the
fintech template. The composition comes from the seed; the content decides what fills it.

## 1. Find the primary object and its shape

The primary object is the one thing a user came to see or do: today's launch windows, the
list of unmatched payments, the next episode, the bin calendar. Name it in the product's
words, then name its shape. Ask which of these it is most like; it may be two.

| Shape | The content is... | It wants to be read... |
|---|---|---|
| Sequence | things in time: hours, days, episodes, steps | along an axis, in order |
| Ranking | items ordered by one value | top to bottom, first item heaviest |
| Set | peers with no order: products, people, plants | scanned, compared, filtered |
| Quantity | a number or a measurement that changes | at a glance, then in detail |
| Place | locations, routes, rooms, regions | spatially |
| Tool | a thing you operate: a search, a form, a calculator | used right away |
| Story | an argument, a manifesto, a narrative | top to bottom, in one voice |

The shape tells you what goes in the composition's dominant area and how it is arranged
there (an axis for a sequence, a sorted list for a ranking). It does not choose the
composition.

## 2. Compositions

The seed in SKILL.md Step 3a picks one of these for the first direction. Each describes the
structure of the first screen and the page, not a visual style: any of them can be light or
dark, serif or mono, quiet or loud.

0. **Object first.** The primary object itself fills the first screen at full width: the
   real timetable, ledger, map or tool, with working data. The headline is small, a label
   or caption to the object. Explanation comes after.
1. **Poster.** One statement set very large fills most of the first screen, cropped or
   running to the edges if needed. Everything else (navigation, the action, a fact) is small
   and pinned to the corners. The rest of the page changes pace completely.
2. **Index.** The page is a ruled list or table of entries from the top: episodes, items,
   days, services. The headline is the list's title, each row opens or links to more, and the
   entries are the navigation. Rows may differ in height to show importance.
3. **Rail.** A narrow column that stays in place (a timeline, a key number, a table of
   contents, a filter) beside one wide scrolling column. The rail is part of the content, not
   a site menu. On mobile it becomes a sticky bar at the top or bottom.
4. **Long column.** One narrow reading column set off-center, with a wide margin that holds
   notes, figures, dates or small images beside the text it belongs to. Built for reading
   down, like a letter, a manual or an annotated book.
5. **Bands.** Full-width horizontal strata, each a different height, ground and density, like
   layers, lanes or a ticket stub. Content inside a band runs along it (left to right), not
   in a centered box. The first band is the primary object's most important line.
6. **Uneven modules.** An asymmetric grid where one module is several times larger than the
   rest and holds the primary object; the smaller modules hold facts, actions and
   secondary items, each a different size. Never three or more equal boxes in a row.
7. **Overlap.** A large image, illustration or color field with the text and the primary
   object laid across its edges, crossing the grid lines, so layers visibly overlap. Use real
   depth (scale, cropping), not drop shadows.

Left headline with a panel or mockup on the right is not on the list because it is where
agents already go. Use it only for a direction that is not the seeded one, and say why.

## 3. Page rhythm

The first screen is not the whole layout. For the rest of the page:

- **Vary the measure.** Not every section uses the same container width. Let some run full
  bleed, some sit in a narrow column, some break left or right.
- **Vary alignment and density.** If two sections in a row share the same width, alignment
  and padding, change one of them, or merge them.
- **Repeat structure only for repeated content.** Episodes can share a row structure; the
  about section and the pricing section should not look like the same template refilled.
- **Keep it at 360px.** Each composition needs a phone version that keeps its idea: the
  poster's statement still dominates, the rail becomes a sticky bar, bands stay bands. Do not
  just stack everything in one centered column.

## 4. Navigation

Navigation is part of the composition, not a bar added on top of it. Choose it from how
people move through the product (the journeys and pages from Step 2), then check it at 360px.

- **top-bar**: a few destinations in a row at the top. For sites people visit, with 3 to 7
  places to go.
- **sidebar**: a labeled column of destinations. For tools people live in, with many
  sections they switch between all day. Needs a phone pattern of its own.
- **icon-rail**: a narrow column of icons (with labels or tooltips) beside the work. For
  tools where the work needs the width. Needs a phone pattern of its own.
- **bottom-tabs**: 3 to 5 destinations fixed to the bottom of a phone screen. For apps used
  with one hand; each tab is a place, not an action.
- **menu**: everything behind one button. For phones, and for sites with one main path where
  navigation is rarely needed. Hides choices, so never for a tool used all day.
- **index**: the content is the navigation: the list of episodes, days or products links to
  everything. Pairs with the Index composition.
- **command**: a search or command field first, for experts who know what they want.
- **corners**: a few small links pinned to the corners, leaving the page to one statement.
  Pairs with the Poster composition.
- **none**: a single page or a guided flow (a checkout, an onboarding) where leaving is the
  only other way out.

Rules: name the top-level items in the product's words, at most 7 (5 for bottom tabs); a
sidebar or icon rail always needs a `mobile` pattern; and the navigation should never be the
loudest thing on the first screen unless it is the content (index).

## 5. Grid, spacing and whitespace

Write the grid as numbers an implementer can build and `inspect` can check:

- **Columns, gutter and margin** (the space between the screen edge and the content), and a
  **max width** beyond which the margins grow. Give a **mobile** grid too (usually 4 columns
  or fewer, with a smaller margin).
- **A spacing scale**: every margin, padding and gap the product uses, smallest first, built
  on one base (4 or 8 px are common; half-steps are fine). Gutter and margin come from it.
  Fewer values make a calmer page; nothing outside the scale.
- **Section gaps**: the space between page sections, taken from the scale. Give at least two:
  tight between sections that belong together, wide before a change of subject. One gap for
  every section is the "every section the same padding" default again.

Whitespace is a material, not leftover space: an airy section uses the larger steps and fewer
elements; a compact one the smaller steps, not just smaller type.

## 6. Density per section

A page is rarely one density. List each page's sections top to bottom with a density
(`compact`, `balanced`, `airy`) and a width (`full`, `wide`, `text`, `narrow`, `offset`).
Two sections in a row should not share both. A dense table followed by an airy statement,
then a balanced form, reads as a designed page; three balanced, wide sections read as a
template.

## 7. Record it

In `design-dna.md`, put the composition name in `layout.composition`, the grid as numbers in
`layout.grid`, the scale and section gaps in `layout.spacing`, the navigation in
`layout.navigation`, and each page's sections in `pages[].sections`. Say in the Rationale how
the primary object's shape fills the composition, and why the navigation fits the journeys.
