# Run 1: Claude Sonnet 5.5, 2026-12-08

This folder holds three Design DNA conditions against the same baseline: `design-dna` (skill v1),
`design-dna-v2` (an experimental change that was dropped, Run 1b) and `design-dna-v3` (the
seeded skill, Run 1c).

**Agent:** Claude Sonnet 5.5 as a Claude Code subagent. Each site was built by a fresh agent
with no shared context, in an empty folder, using the prompts in
[benchmark/README.md](../../README.md). The Design DNA condition had the skill installed with
`designdna init --agent claude` (skill as of commit `6e79d51`). The `designdna` CLI was not
available to the agents, so they could not run `validate` or `inspect`.

**Size:** 8 briefs × 2 conditions × 1 run. This is a first signal, not a statistically
meaningful result.

## Scores

| Condition | Pages | Diversity | Fonts | Colors | Layout | Generic patterns per page |
|---|---|---|---|---|---|---|
| baseline | 8 | 0.60 | 0.92 | 0.11 | 0.78 | 1.50 |
| design-dna | 8 | 0.56 | 0.90 | 0.11 | 0.66 | **0.50** |
| design-dna-v2 | 8 | 0.45 | 0.88 | 0.13 | 0.34 | 0.88 |
| design-dna-v3 | 8 | **0.61** | 0.85 | 0.14 | **0.84** | **0.50** |

| Condition | centered-hero | gradient-background | card-row | default-font | purple-blue |
|---|---|---|---|---|---|
| baseline | 25% | 13% | 75% | 38% | 0% |
| design-dna | 0% | 13% | 38% | 0% | 0% |
| design-dna-v2 | 13% | 38% | 38% | 0% | 0% |
| design-dna-v3 | 0% | 25% | 25% | 0% | 0% |

Full report with per-page fonts and screenshots: [report/report.md](report/report.md).

![Baseline](report/sheet-baseline.png)
*Baseline, first screen at 1280px.*

![Design DNA](report/sheet-design-dna.png)
*With Design DNA, first screen at 1280px.*

## What we learned

1. **Design DNA cut generic patterns by two thirds** (1.50 to 0.50 per page). No DNA page
   used a default font (Inter, system-ui) or a centered hero; three of eight baseline pages
   used a default font and two used a centered hero. All 8 `design-dna.md` files passed
   `designdna validate`.
2. **Every DNA page has a product-specific signature move** that the baseline lacks: a
   split-flap departures board for the gym in a rail depot, a seed packet with a library
   due-date stamp, a watch-repair bench ticket, a giant "HOLD" verdict for the tide app.
3. **But overall diversity did not go up** (0.60 to 0.56). The DNA pages converged on their
   own house style: **6 of 8 chose a cream "paper" background** (`#ece3d0` to `#f6f1e6`),
   and 5 of 8 directions are paper artifacts ("Ledger", "Card Catalogue", "Stamp Card",
   "Service Ledger", "Freight Board" waybills). The agents only saw the installed skill (not
   the repository's examples), so the likely cause is the skill's art-direction reference: it
   listed receipts, ledgers and ticket stubs as concept sources and textured paper as a surface.
4. **The baseline is already less generic than the README's framing suggests.** A current
   model with no help avoided purple gradients on all 8 briefs. The remaining generic habit
   is the row of equal cards (75%).

## Next steps suggested by this run

- Add an anti-convergence rule to the skill: name "warm paper + editorial serif + mono
  labels" as a new default to question, require the three directions to differ in
  background temperature, and treat the domain-artifact list as one source among several.
- Re-run with more runs per brief and with other agents (Codex, Cursor, Gemini CLI).
- Fix the color diversity metric: it is 0.11 in both conditions, so it currently does not
  separate them; weighting by area lets near-white backgrounds dominate.

## Run 1b: an anti-convergence skill change (v2), and why it was reverted

To break the warm-paper house style, the skill was changed ([skill-v2.patch](skill-v2.patch)):
a new "newer AI house style" list to avoid (cream paper, editorial serif with an italic
word, mono labels, ledgers), more concept sources (machines, transit signage, sound, light),
and a rule that at most one of the three directions may use a light background. Eight fresh
agents rebuilt the Design DNA condition with it.

**It overcorrected.** All 8 v2 pages use a near-black or dark teal background, 7 of 8 use a
condensed or heavy grotesk display face (Barlow Condensed, Big Shoulders, Archivo), most use
a yellow or lime accent, and 4 of 8 directions are a "departures board". Diversity fell to
**0.45** and generic patterns rose to 0.88 per page. One v2 DNA file failed validation
(`layout.density` outside the allowed values).

![Design DNA v2](report/sheet-design-dna-v2.png)
*Skill v2, first screen at 1280px.*

**Lesson:** each agent works alone, so whatever the skill makes most salient becomes the
new template. Swapping one list of defaults for another moves the cluster instead of
spreading it. The v2 change is not merged; the skill stays at v1.

**Idea that became v3:** give each project a different starting point that does not depend on the
model's taste, for example a choice derived from the product name (a "seed") that assigns
the concept source and the ground (light, dark, saturated) for the first direction, while
keeping the free choice among the three directions.

## Run 1c: seeded starting point (skill v3)

The skill now computes a **seed** from the product name (sum of the letters' alphabet
positions). The seed picks the concept source, the ground (light, dark or color field) and
the display type category for the first of the three directions. That direction must be
recommended unless it clearly hurts the product. Directions 2 and 3 stay free but must
differ from it. Eight fresh agents rebuilt the Design DNA condition.

| Brief | Seed | Picks | Direction | Ground |
|---|---|---|---|---|
| tide-tables | 90 | printed artifacts, light, serif | Pocket Tide Table | `#f3eee1` |
| seed-library | 158 | nature and light, color field, slab | Late Light Catalogue | `#f2b230` |
| invoice-reconcile | 70 | materials, dark, serif | Split Stick | `#14110d` |
| horror-podcast | 263 | nature and light, color field, slab | Skywave | `#06483f` |
| kids-coding | 96 | place and culture, light, grotesk | Noticeboard | `#f7f2e7` |
| watch-atelier | 137 | nature and light, color field, condensed | North Light | `#0d5c46` |
| recycling-schedule | 55 | printed artifacts, dark, serif | Lid Stamp and Hang Tag | `#14201a` |
| climbing-gym | 114 | motion and machines, light, rounded | Platform Board | `#f3efe4` |

All 8 agents computed the seed correctly and followed the seeded direction. All 8 DNA files
pass validation.

![Design DNA v3](report/sheet-design-dna-v3.png)
*Skill v3, first screen at 1280px.*

**Result:** diversity **0.61** (best of all conditions, from 0.56 with v1), layout diversity
**0.84** (from 0.66), and generic patterns stay at **0.50** per page. Grounds now spread across
light (3), dark (2) and saturated color fields (3: mustard, deep teal, enamel green).

**Still converging:** all three "light" grounds are cream (`#f3eee1` to `#f7f2e7`), not
white or a pale tint, and Fraunces appears three times. With one run per brief the gain over
the baseline (0.60) is within noise; the gain over v1 is clearer in the screenshots than in
the number.

**Next:** define "light" as white or a cool or colored pale tint and say cream needs a reason;
run each brief at least three times; try other agents.
