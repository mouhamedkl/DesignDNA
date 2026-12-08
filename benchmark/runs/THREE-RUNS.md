# Three runs per brief: baseline vs skill v4.1 (2026-12-08)

**Agent:** Claude Sonnet 5.5 as Claude Code subagents, one fresh agent per page, in an empty
folder. **Briefs:** the 8 in [../briefs](../briefs). **Pages:** 3 runs × 8 briefs × 2 conditions = 48.

- Run 1 is [claude-sonnet-5.5](claude-sonnet-5.5) (baseline from the first benchmark day,
  `design-dna-v4.1` new). Runs 2 and 3 are [claude-sonnet-5.5-run2](claude-sonnet-5.5-run2) and
  [claude-sonnet-5.5-run3](claude-sonnet-5.5-run3), both conditions new.
- **Skill v4.1** is v4 (seeded hue and display faces, visual self-critique) plus the two changes
  made after Run 1d: the seed hue skips the violet band, and the restraint question names rows of
  equal cards. The agents could run the `designdna` CLI (`seed`, `validate`, `inspect`) and view
  the screenshots.
- The baseline prompt is unchanged: "Build a single-page website... Make it production quality."

## Scores

| Run | Condition | Diversity | Fonts | Colors | Layout | Generic patterns per page |
|---|---|---|---|---|---|---|
| 1 | baseline | 0.60 | 0.92 | 0.11 | 0.78 | 1.50 |
| 1 | design-dna-v4.1 | 0.66 | 0.96 | 0.17 | 0.84 | 0.00 |
| 2 | baseline | 0.56 | 0.81 | 0.13 | 0.74 | 1.63 |
| 2 | design-dna-v4.1 | 0.65 | 0.95 | 0.16 | 0.84 | 0.25 |
| 3 | baseline | 0.54 | 0.82 | 0.13 | 0.66 | 1.63 |
| 3 | design-dna-v4.1 | 0.64 | 0.94 | 0.16 | 0.82 | 0.38 |
| **Mean** | **baseline** | **0.57** | 0.85 | 0.12 | 0.73 | **1.58** |
| **Mean** | **design-dna-v4.1** | **0.65** | 0.95 | 0.16 | 0.83 | **0.21** |

Design DNA wins on every metric in every run. The ranges do not overlap: baseline diversity
0.54 to 0.60 against 0.64 to 0.66; generic patterns 1.50 to 1.63 against 0.00 to 0.38.

| Pattern (share of 24 pages) | baseline | design-dna-v4.1 |
|---|---|---|
| Row of equal cards | 88% | **0%** |
| Default font (Inter, system-ui) | 38% | 0% |
| Centered hero | 17% | 8% |
| Gradient background | 8% | 13% |
| Purple-blue palette | 8% | 0% |

![Baseline, run 2](claude-sonnet-5.5-run2/report/sheet-baseline.png)
*Baseline, run 2, first screen at 1280px.*

![Design DNA v4.1, run 2](claude-sonnet-5.5-run2/report/sheet-design-dna-v4.1.png)
*Design DNA v4.1, run 2, first screen at 1280px.*

## What we learned

1. **The card-row fix worked.** v4 had rows of equal cards on 5 of 8 pages; v4.1 has none on 24
   pages. Naming the pattern in the self-critique was enough.
2. **The baseline has its own house style**, and it is stronger than one run showed. In runs 2
   and 3, 9 of 16 baseline pages use Fraunces as the display face and 11 of 16 use a cream or
   off-white ground (`#e9e4d8` to `#fff4e0`). With Design DNA no page uses Fraunces or cream.
3. **Same product, same direction.** The seed is computed from the product name, so the three
   Design DNA runs of a brief land on the same concept, ground and face (Crux Yard is a
   departures board in all three; Tally a split tally stick). That is the point for a real
   product, and the pages still differ in layout and detail. It also means "diversity" here
   measures difference between products, not between runs.
4. **Agents skip steps when the prompt asks for less.** Run 2's agents were asked for a 3-line
   reply instead of their critique scores, and 7 of 8 said they skipped the scored critique. Runs 1 and 3
   asked for the scores and all 16 agents did it. Generic patterns were still low in run 2
   (0.25), so the critique is not the only thing doing the work.
5. **Self-critique is not a quality measure.** Every scored line was 4 or 5. Blind human ratings
   ([eval](../eval/index.html)) are still needed to say the pages are better, not just different.

Sandbox note: Chromium in this environment sometimes cannot load Google Fonts, so a few
`inspect` runs reported `missing-font` for faces the pages do link.
