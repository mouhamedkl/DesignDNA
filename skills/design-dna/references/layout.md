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

## 4. Record it

In `design-dna.md`, put the composition name in `layout.composition`, the grid in
`layout.grid`, and say in the Rationale how the primary object's shape fills it.
