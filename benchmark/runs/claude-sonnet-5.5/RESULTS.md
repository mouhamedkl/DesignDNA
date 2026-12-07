# Run 1: Claude Sonnet 5.5, 2026-12-08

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

| Condition | centered-hero | gradient-background | card-row | default-font | purple-blue |
|---|---|---|---|---|---|
| baseline | 25% | 13% | 75% | 38% | 0% |
| design-dna | 0% | 13% | 38% | 0% | 0% |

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
   "Service Ledger", "Freight Board" waybills). The skill's own guidance likely causes this:
   the art-direction reference lists receipts, ledgers and ticket stubs as concept sources and
   textured paper as a surface, and the bundled bakery example is a cream order-book direction.
4. **The baseline is already less generic than the README's framing suggests.** A current
   model with no help avoided purple gradients on all 8 briefs. The remaining generic habit
   is the row of equal cards (75%).

## Next steps suggested by this run

- Add an anti-convergence rule to the skill: name "warm paper + editorial serif + mono
  labels" as a new default to question, require the three directions to differ in
  background temperature, and treat the domain-artifact list as one source among several.
- Replace or diversify the bundled example so it does not anchor every DNA to cream paper.
- Re-run with more runs per brief and with other agents (Codex, Cursor, Gemini CLI).
- Fix the color diversity metric: it is 0.11 in both conditions, so it currently does not
  separate them; weighting by area lets near-white backgrounds dominate.
