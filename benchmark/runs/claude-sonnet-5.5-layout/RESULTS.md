# Layout run: skill v5 with a seeded composition (2026-12-08)

**Agent:** Claude Sonnet 5.5 as Claude Code subagents, one fresh agent per page, in an empty
folder, with the skill installed and the `designdna` CLI available (`seed`, `validate`,
`inspect`). **Briefs:** the 8 in [../../briefs](../../briefs), one run each.
`baseline` and `design-dna-v4.1` are copies of the Run 1 pages from
[../claude-sonnet-5.5](../claude-sonnet-5.5), so all three conditions are scored together.

## The problem

Skill v4.1 fixed fonts, colors and card rows, but the screenshots still looked alike: on 7 of
8 pages of [run 2](../claude-sonnet-5.5-run2/report/sheet-design-dna-v4.1.png), a big headline
and buttons sit on the left and a panel or mockup on the right. The baseline does the same.
The scorer could not see it, so the bench now detects it (`split-hero`), along with sections
that all share one container width and padding (`uniform-sections`).

Rescoring the earlier three-run pages with the new bench:

| Pattern (share of 24 pages) | baseline | design-dna-v4.1 |
|---|---|---|
| split-hero | 63% | **58%** |
| uniform-sections | 38% | 21% |
| Generic patterns per page (7 patterns) | 2.58 | 0.92 |

So the layout was the remaining house style, shared by both conditions.

## What changed in skill v5

- **[references/layout.md](../../../skills/design-dna/references/layout.md)**: find the page's
  primary object and its shape (sequence, ranking, set, quantity, place, tool, story); eight
  compositions (object first, poster, index, rail, long column, bands, uneven modules,
  overlap); page-rhythm rules. There are no per-industry layouts: Run 1b showed that any list
  in the skill becomes the new template, so the composition comes from the seed and the
  content only decides what fills it. Split hero is left off the list on purpose.
- **Seed:** composition = (S ÷ 7, rounded down) mod 8. `designdna seed` prints it as `layout`,
  and `design-dna.md` records it in `direction.seed.composition` and `layout.composition`.
- **Directions 2 and 3** must also differ from direction 1 in composition; the self-critique's
  hierarchy line now asks whether the first screen follows `layout.composition` and whether
  sections vary in width.

## Scores

| Condition | Diversity | Fonts | Colors | Layout | Composition | Generic patterns per page |
|---|---|---|---|---|---|---|
| baseline | 0.60 | 0.92 | 0.11 | 0.78 | 0.61 | 2.38 |
| design-dna-v4.1 | 0.66 | 0.96 | 0.17 | 0.84 | 0.68 | 0.88 |
| design-dna-v5 | 0.64 | 0.94 | 0.18 | 0.84 | 0.61 | **0.38** |

| Pattern (share of 8 pages) | baseline | v4.1 | v5 |
|---|---|---|---|
| split-hero | 63% | 50% | **0%** |
| uniform-sections | 25% | 38% | **0%** |
| card-row | 75% | 0% | 13% |
| gradient-background | 13% | 0% | 25% |
| centered-hero | 25% | 0% | 0% |

![Design DNA v5](report/sheet-design-dna-v5.png)
*Design DNA v5, first screen at 1280px. Compare with v4.1 in
[run 2](../claude-sonnet-5.5-run2/report/sheet-design-dna-v4.1.png).*

All eight agents built the seeded composition:

| Brief | Seeded composition | Primary object, as built |
|---|---|---|
| Crux Yard | Object first | live crowd count on a split-flap board, hourly bars |
| Static Between Stations | Bands | radio tuning dial for episodes, one band per radio band |
| Tally | Index | ruled ledger of bank lines, the flagged row taller |
| Loop Club | Bands | weekly schedule as a bus route with stops |
| Bin Day | Overlap | pickup slip laid across a cropped bin lid |
| The Seed Commons | Uneven modules | a large module of seed packets, smaller sun-arc and swap modules |
| Tidewell | Long column | off-center almanac column, tide times in the margin |
| Maison Ferrand | Rail | bench-clock rail beside a before/after dial |

## What we learned

1. **The seeded composition removed the split hero.** No v5 page has a headline-left,
   panel-right first screen (v4.1: 4 of 8; three-run mean 58%) and none has uniform sections.
   Generic patterns per page fell from 0.88 to 0.38.
2. **The scorer's composition classes are too coarse to show it.** Bands, index, long column
   and overlap all land in `text-column`, so composition diversity reads 0.61 for v5 against
   0.68 for v4.1, while the screenshots show eight different structures. Trust the split-hero
   and uniform-sections rates, and the screenshots, over that number. A finer classifier is
   future work.
3. **Two old patterns came back a little.** The Seed Commons packets are equal-width boxes in
   a row (card-row), and two pages use a large gradient. Uneven modules invites boxes; its text
   already says never equal ones, and the agent still drew them.
4. **Overall diversity is flat** (0.64 against 0.66): fonts and colors were already spread by
   the v4 seed, and the thumbnail layout signal does not change.
5. **Mobile is the weak spot.** Two agents scored mobile 3: the overlap is mostly lost on a
   phone, and the long column's table only stacks.

One run per brief: a first signal. Self-critique scores were all 3 to 5, as before, so they
say little about quality; blind human ratings are still the real test.
