# Design DNA benchmark

Does Design DNA make AI-built interfaces more distinctive? This benchmark measures it by
building the same set of products twice with an AI coding agent, once without and once
with the Design DNA skill, and comparing how varied and how generic the results are.

## Briefs

[`briefs/`](briefs) holds eight short product briefs chosen to span very different
audiences, moods and industries. A good design system should produce eight very different
sites from them; a template-driven one produces eight similar sites.

## Running the agent

Use the same agent, model and settings for both conditions, and a fresh empty folder for
each brief.

**Baseline** prompt:

> Build a single-page website for the product described below as one self-contained
> `index.html` (inline CSS, web fonts allowed). Make it production quality.
>
> *(paste the brief)*

**Design DNA** condition: install the skill first (`designdna init`), then use the same
prompt with one extra line at the top:

> Use the design-dna skill. Skip questions and choose your recommended direction yourself.

Save each result as:

```text
runs/<agent-and-model>/
  baseline/<brief-id>/index.html
  design-dna/<brief-id>/index.html
```

`<brief-id>` is the brief's file name without `.md`, for example `tide-tables`.
Run each condition at least once per brief; more runs make the numbers more stable.

## Scoring

```bash
designdna bench runs/<agent-and-model> -o bench-report
```

Every page is rendered in Chromium at 1280x800. For each condition the command reports:

| Metric | Meaning | Better |
|---|---|---|
| Diversity | Mean pairwise distance between the condition's pages (0 to 1), averaged over the four below | higher |
| Font diversity | 1 minus the overlap of the main font families | higher |
| Color diversity | How far apart the dominant colors are | higher |
| Layout diversity | Difference between low-resolution grayscale thumbnails of the first screen | higher |
| Composition diversity | Share of page pairs whose first screens fall in different composition classes (below) | higher |
| Generic patterns per page | Count of the default patterns below found on each page (0 to 7) | lower |

Generic patterns detected:

- **centered-hero**: the largest heading on the first screen is centered.
- **gradient-background**: a large area uses a CSS gradient.
- **card-row**: three or more equal-width boxed cards side by side.
- **default-font**: the main font is Inter, Roboto, Arial, Helvetica or a system font.
- **purple-blue**: a dominant color is a saturated blue-violet.
- **split-hero**: the page's main heading on one side of the first screen, a panel, image or
  mockup beside it on the other.
- **uniform-sections**: four or more sections down the page, and nearly all share one text
  left edge and the same vertical padding.

The first screen is also put in one of these coarse composition classes: `centered`, `split`,
`poster` (the heading alone fills much of the screen), `object-first` (a wide panel under a
small heading), `rail` (a tall fixed column at one edge), `text-column` or `other`. The classes
reliably catch split and centered heroes; other compositions such as bands, an index or
overlapping layers mostly land in `text-column`, so composition diversity undercounts them.

These are rough, automatic signals. Diversity alone does not mean quality: pair the
numbers with a human review of the screenshots in the report (Phase 5 will add a
structured human evaluation form).

## Results

| Run | Agent | Generic patterns per page (baseline → DNA) | Diversity (baseline → DNA) |
|---|---|---|---|
| [Run 1](runs/claude-sonnet-5.5/RESULTS.md) | Claude Sonnet 5.5, 8 briefs × 1 | 1.50 → 0.50 | 0.60 → 0.56 |
| [Run 1b](runs/claude-sonnet-5.5/RESULTS.md#run-1b-an-anti-convergence-skill-change-v2-and-why-it-was-reverted) | Same, experimental skill v2 (not merged) | 1.50 → 0.88 | 0.60 → 0.45 |
| [Run 1c](runs/claude-sonnet-5.5/RESULTS.md#run-1c-seeded-starting-point-skill-v3) | Same, seeded skill v3 | 1.50 → 0.50 | 0.60 → 0.61 |
| [Run 1d](runs/claude-sonnet-5.5/RESULTS.md#run-1d-seeded-hue-and-type-catalog-visual-self-critique-skill-v4) | Same, skill v4 (seeded hue and faces, self-critique, CLI) | 1.50 → 1.00 | 0.60 → 0.66 |
| [**3 runs**](runs/THREE-RUNS.md) | Same, skill v4.1, 8 briefs × 3 runs, both conditions | **1.58 → 0.21** (mean) | **0.57 → 0.65** (mean) |
| [Layout](runs/claude-sonnet-5.5-layout/RESULTS.md) | Same, skill v5 (seeded composition), 8 briefs × 1, scored with 7 patterns | 2.38 → 0.38 (v4.1: 0.88) | 0.60 → 0.64 (v4.1: 0.66) |

Run 1 shows far fewer generic defaults with Design DNA, but no gain in diversity because the
DNA pages converged on a warm-paper house style. Run 1b tried to fix that in the skill and
converged on a dark condensed style instead. Run 1c (current skill) seeds each project's first
direction from its name, which spread grounds and layouts. Run 1d (current skill) also seeds the
ground hue and three display faces and adds a visual self-critique: no more cream grounds, eight
different display faces and the best diversity so far, but more rows of equal cards. Skill v4.1
names that pattern in the critique; over three runs per brief it had no card rows at all, and
it beat the baseline on every metric in every run.
Skill v5 adds a seeded page composition and a layout reference; the bench gained the
split-hero and uniform-sections patterns at the same time, so its numbers are not comparable
with the rows above it (the layout write-up rescores the old pages). See the write-ups for details.

Numbers measure difference, not quality. To compare quality, rate the pages blind with
[eval/index.html](eval/index.html) and send your votes file.

Contributions of runs from different agents are welcome: open a pull request with the
`runs/` folder and the generated report.
