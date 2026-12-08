# Reference study

The goal is to learn from real products without becoming one of them. You study references
for two things: the **conventions** the category shares (what to move away from) and the
**principles** a few of them get right (what to learn). You never take their look.

## 1. Choose the references

- **4 to 6 from the category**: live products that serve the same users for the same job.
  Search for the job, not the adjectives: "invoice reconciliation software for accountants",
  "climbing gym booking", "tide times app". Prefer the leaders and one or two small,
  well-crafted independents. Skip template marketplaces, Dribbble shots and design galleries:
  they show concepts, not shipped products.
- **1 or 2 from outside the category** that solve the same kind of problem well: a dense
  schedule (a rail timetable), a calm high-stakes decision (a bank's transfer screen), a long
  read (a newspaper's feature), a tool used for hours (a code editor's site). This is where
  original directions come from.
- Use the page that matches what you are building: the product's app or dashboard page if
  it is public, not only its marketing home.

## 2. Measure

`npx @medkl/designdna refs <url...>` opens each page at 1280px and 375px and records:

| Measure | What it tells you |
|---|---|
| Display and body face, H1 and body size | The type voice and how loud the hierarchy is |
| Ground and accent color | The category's default palette |
| First-screen composition | centered, split, poster, object first, rail, text column |
| Navigation | top bar or side, how many links, sticky or not |
| First screen: words, actions, media | How dense the first screen is and what leads it |
| Corners, page length, cards, gradients | The small defaults everyone repeats |

Traits that most references share are listed as **conventions**. Pages that block automated
browsers are reported as "could not load"; study those from screenshots you can find, or
drop them.

## 3. Read the screenshots

Numbers cannot see the idea. Open each first screen and answer, in one line each:

- What is the first thing the eye lands on, and is it the thing users came for?
- How does it handle the amount of information: hide it, stage it, or show it all?
- What would a user of this category miss if it were gone? (That is a requirement, not a style.)
- What is one thing it does better than the others? Write that as a **principle**:
  "shows the next three departures before any marketing", "puts the price next to every
  action", "lets a long table breathe with row rhythm rather than cards".

A principle describes a decision and why it works. If it names a color, a font, or says
"like site X", it is a look, not a principle: rewrite it.

## 4. Turn it into a direction

- Each of the three directions in Step 3 must break at least two conventions. Breaking a
  convention that users rely on (a search box where they expect it, prices in a familiar
  format) is not originality: keep those, and list them as requirements in the Rationale.
- Use principles from several references, and from outside the category, never all from one.
- After writing `design-dna.md`, run `designdna refs` with no URLs: it re-measures the
  references in `research.references` and reports which conventions the DNA still follows
  and whether it is too close to any one reference (same faces, colors and composition).

## 5. Record it

```yaml
research:
  references:
    - url: https://example.com
      takeaway: Shows today's three most urgent items above everything else.
    - url: https://outside.example
      takeaway: Uses row rhythm instead of cards to keep a 200-row table readable.
      outside: true
  conventions:
    - centered hero with two buttons
    - blue accent on white
```
