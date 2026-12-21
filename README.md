# Design DNA

<p align="center">
  <strong>Give every AI-built product its own visual identity.</strong>
</p>

<p align="center">
  An open-source design intelligence toolkit for AI coding agents: an Agent Skill, a CLI, an MCP server and a GitHub Action.
</p>

<p align="center">
  <a href="https://mouhamedkl.github.io/DesignDNA/"><strong>Website</strong></a> · <a href="https://mouhamedkl.github.io/DesignDNA/docs/"><strong>Docs</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@medkl/designdna"><img src="https://img.shields.io/npm/v/@medkl/designdna?color=cb3837" alt="npm version" /></a>
  <img src="https://img.shields.io/badge/license-MIT-green" alt="MIT license" />
  <img src="https://img.shields.io/badge/agents-Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor%20%C2%B7%20Gemini%20CLI-purple" alt="Supported agents" />
</p>

<p align="center">
  <img src="benchmark/gallery/demo.gif" alt="Eight product briefs built by the same AI agent, each shown without and then with Design DNA" width="800" />
</p>

<p align="center">
  Same agent, same brief, without and with Design DNA. <a href="benchmark/gallery/index.html">See all eight</a>.
</p>

```bash
npx @medkl/designdna init
```

---

## Why Design DNA

AI coding agents write frontend code fast, and more and more of the web is starting to look the same: the same centered hero, the same row of three cards, the same purple-to-blue gradient, the same default fonts. Different products, different audiences, one look.

These patterns are not bad in themselves. The problem is that an agent picks them by default, without asking whether they fit the product.

Design DNA gives the agent a design process before it writes any UI code. It makes the agent understand the product, explore contrasting art directions, commit to one, and write that decision down as a `design-dna.md` file. Then it checks the real page in a browser against that decision.

The result is not just a nice page. It is a page that looks like its own product.

## Results

We built eight product briefs with the same agent, with and without Design DNA, three runs per brief:

| | Without | With Design DNA |
|---|---|---|
| Generic patterns per page | 1.58 | **0.21** |
| Visual diversity across products | 0.57 | **0.65** |
| Pages built around a row of equal cards | 88% | **0%** |

A [layout run](benchmark/runs/claude-sonnet-5.5-layout/RESULTS.md) with skill v5, which also seeds the page composition, took "headline left, panel right" first screens from 50% of pages to 0%.

See the [before/after gallery](benchmark/gallery/index.html), the [three-run results](benchmark/runs/THREE-RUNS.md), or rate the pages yourself on the [blind A/B page](benchmark/eval/index.html).

## How it works

The Agent Skill walks the agent through seven steps:

1. **Read the project.** Detect what already exists: framework, styling, component library, fonts, colors.
2. **Understand the product and study real references.** Its type, users, how often and how expertly they use it, their 2 to 5 journeys, and each page's goal, primary object and density. Then live sites in the category are measured with `designdna refs` to find the conventions to move away from and the principles worth borrowing.
3. **Seed the direction.** A seed computed from the product name picks a concept, a ground, a hue, three typefaces, a page composition and two style vocabularies to start from, so two products never begin from the same place.
4. **Explore three art directions.** Contrasting directions, each with a reason, before choosing one. Named styles (brutalist, Swiss, editorial, Bauhaus...) are vocabularies the agent blends into a new style of its own, never presets to copy.
5. **Write the Design DNA.** Typography, color roles, spacing, layout, motion, signature moves, an avoid list and component rules, saved as `design-dna.md`.
6. **Implement.** Generate tokens (CSS, Tailwind, shadcn/ui or JSON) and component guidelines, and restyle what exists instead of replacing it.
7. **Check the real page.** Inspect the rendered page in a browser, then score it with a visual self-critique and fix it, for up to two rounds.

## Principles

- **Product before pixels.** Decide how it should look only after understanding what it is.
- **Distinctiveness over templates.** Different products should not inherit the same visual language.
- **Art direction matters.** Composition, hierarchy, rhythm and personality, not just colors and components.
- **Consistency without repetition.** One recognizable identity across pages, without every section looking the same.
- **Validate real interfaces.** Judge the browser output, not the generated code.
- **Accessibility is part of design.** Contrast, focus states and readable sizes are checked, not hoped for.

## What's inside

| Part | What it does |
|---|---|
| [Agent Skill](skills/design-dna/SKILL.md) | The seven-step design process, with references for art direction, style vocabularies, typefaces and the `design-dna.md` format |
| [`@medkl/designdna` CLI](packages/designdna) | `init`, `detect`, `seed`, `refs`, `validate`, `tokens`, `components`, `inspect`, `critique`, `compare`, `bench` and `mcp` |
| MCP server | The same tools for agents that call MCP servers, including an `inspect` tool that returns screenshots so the agent can look at its own page |
| GitHub Action | Checks every pull request against `design-dna.md` and keeps one comment on the PR up to date |
| [Benchmark](benchmark) | Eight briefs, a protocol, a scorer, a gallery and a blind A/B page |
| [Examples](examples) | Complete `design-dna.md` files |

## Quick start

Install the skill into your project:

```bash
npx @medkl/designdna init
```

Then ask your agent to design or redesign the UI. The skill runs before any UI code is written.

| Agent | Skill folder |
|---|---|
| Claude Code | `.claude/skills/design-dna` |
| Codex, Cursor, Gemini CLI | `.agents/skills/design-dna` (the shared Agent Skills folder) |

Use `--agent claude` (or `codex`, `cursor`, `gemini`, comma-separated) to install for specific agents only, and `--force` to overwrite an existing copy.

## Using the CLI

### Read an existing project

```bash
npx @medkl/designdna detect path/to/app
```

Lists what the project already decided: framework, styling (Tailwind v3/v4, CSS modules, CSS-in-JS), component and icon libraries (shadcn/ui, Radix, MUI, Chakra, Lucide...), fonts, named colors, the most used hex colors, dark mode and RTL. Add `--json` for machine-readable output.

### Validate a Design DNA file

```bash
npx @medkl/designdna validate design-dna.md
```

Checks the file against the schema and warns about low contrast, missing alternatives, missing rationale and components without a focus state. Add `--strict` to treat warnings as errors.

### Generate design tokens

```bash
npx @medkl/designdna tokens design-dna.md --format css -o src/design-dna.css
```

| Format | Output |
|---|---|
| `css` (default) | `:root` custom properties: `--color-*`, `--font-*`, `--text-*` (modular scale), `--space-*`, `--radius-base`, `--duration-base` |
| `tailwind` | A Tailwind CSS v4 `@theme` block, so utilities like `bg-accent`, `font-display` and `p-3` follow the DNA |
| `shadcn` | The CSS variables shadcn/ui reads (`--background`, `--primary`, `--border`, `--radius`...), so existing components take on the DNA without being rewritten |
| `json` | [Design Tokens Community Group](https://www.designtokens.org/) JSON |

### Component guidelines

```bash
npx @medkl/designdna components design-dna.md -o design-components.md
```

Writes guidelines for each component: purpose, look, colors with their tokens and contrast, states (hover, focus, disabled, error...) and do/avoid lists.

### Study real references

```bash
npx @medkl/designdna refs https://competitor-a.com https://competitor-b.com https://outside-the-category.com
```

Opens each reference in Chromium, measures its type, colors, first-screen composition, navigation and density, and writes `designdna-refs/refs.md` with first-screen screenshots and the **conventions** most of them share: the category's default look, which your design should question. With a `design-dna.md`, it also reports which conventions the DNA follows and flags a DNA that copies one reference (same faces, colors and composition). The skill asks the agent to find the references with web search and to borrow principles, never looks.

### Check the real page

```bash
npm i -D playwright && npx playwright install chromium
npx @medkl/designdna inspect http://localhost:3000 http://localhost:3000/pricing --dna design-dna.md
```

Opens each page in Chromium at 375px and 1280px (or `--viewports mobile,tablet,laptop,desktop,wide`, or `all`), saves full-page screenshots and writes a report to `designdna-report/`:

| Check | Severity |
|---|---|
| A DNA font is not actually loaded by the page | error |
| Text below WCAG AA contrast | error |
| The page scrolls sideways | error |
| Text uses a font outside the DNA | warning |
| Colors outside the DNA palette | warning |
| Text smaller than 12px | warning |
| Headings, body text, buttons or backgrounds differ between pages | warning |
| Hierarchy: no H1 or several, H1 below the first screen, heading levels out of size order, H1 under 1.5× the body size | warning |
| Hierarchy: another text is bigger than the H1, or two texts of the same size compete in the first screen | warning |
| Hierarchy: no button in the first screen, or four or more filled buttons competing there | warning |
| Composition: text drawn over other text, text cut off without an ellipsis, content hidden past the right edge | warning |
| Composition: four or more bands in a row with the same structure and height | warning |
| Tap targets under 24×24px at mobile widths (WCAG 2.5.8, with its spacing exception) | warning |
| Layout: the navigation pattern differs from `layout.navigation` at that width (bottom tabs, sidebar, top bar, menu) | warning |
| Layout: text runs into the page margin of `layout.grid` | warning |
| Layout: more than 30% of margins, paddings and gaps are off `layout.spacing` | warning |
| Avoid list: an item that names a purple-to-blue gradient, or a gradient in no particular color, and the page has one | error |
| Avoid list: an item that names a card grid or row of cards, and the page has three or more equal boxes in a row | warning |

Each viewport in the report also gets a table of measurements: the focal point, H1/body scale, heading sizes, main action, first-screen coverage, where the visual weight sits, alignment lines, and page length in screens.

The report ends with a checklist of the DNA's signature moves and avoid list to review against the screenshots. Avoid items the browser checked are marked found or not found; the rest stay as boxes to tick.

### Catch visual changes

```bash
npx @medkl/designdna inspect http://localhost:3000 --baseline .designdna/baseline
```

The first run saves the screenshots as the baseline. Later runs compare each screenshot with it, write `diff-<width>.png` (changed pixels in red, changed areas boxed) and add a `visual-change` warning when more than 0.1% of the pixels changed (`--max-diff <percent>`). To accept a change, copy the new screenshots over the baseline. Two arbitrary screenshots compare with:

```bash
npx @medkl/designdna compare before.png after.png -o diff.png
```

The comparison runs inside Chromium, so it needs nothing beyond Playwright.

### Ask an art director

```bash
npx @medkl/designdna critique http://localhost:3000            # packet for your agent
npm i -D @anthropic-ai/sdk && npx @medkl/designdna critique http://localhost:3000 --ai
```

`critique` runs `inspect`, saves each first screen, and writes `critique.md`: six criteria (identity, signatures, hierarchy, craft, restraint, mobile) scored 1 to 5, the DNA's direction, signatures and avoid list, what the automated checks already found, and the screenshots to look at. An agent fills it in itself. With `--ai`, Claude (`claude-opus-5-5` by default, `--model` to change) scores the screenshots and the result goes to `critique.md` and `critique.json`; `--min-score 4` makes the command fail when a criterion scores lower. It needs an Anthropic credential: `ant auth login`, or `ANTHROPIC_API_KEY`. Each run is billed to that account.

## Check every pull request

```yaml
# .github/workflows/design-dna.yml
name: Design DNA
on: pull_request
permissions:
  contents: read
  pull-requests: write
jobs:
  inspect:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci && npm run build
      - uses: mouhamedkl/DesignDNA@main
        with:
          start: npm run start
          urls: http://localhost:3000 http://localhost:3000/pricing
```

Inputs: `urls` (required), `dna` (default `design-dna.md`), `start`, `wait-timeout` (seconds, default 120), `widths` (default `375,1280`), `fail-on` (`error`, `warning` or `never`), `comment` (default `true`), `version`, `baseline` (a folder of baseline screenshots in the repository), `max-diff` (percent, default 0.1), `anthropic-api-key` (adds the AI critique scores to the comment; pass it from a secret) and `critic-model`. Outputs: `errors` and `warnings`.

## Use it as an MCP server

`designdna mcp` runs a [Model Context Protocol](https://modelcontextprotocol.io) server over stdio with the tools `designdna_detect`, `designdna_seed`, `designdna_validate`, `designdna_tokens`, `designdna_components`, `designdna_refs` and `designdna_inspect`.

| Agent | Setup |
|---|---|
| Claude Code | `claude mcp add designdna -- npx -y @medkl/designdna mcp` |
| Codex | `codex mcp add designdna -- npx -y @medkl/designdna mcp` |
| Gemini CLI | `gemini mcp add designdna npx -y @medkl/designdna mcp` |
| Cursor | Add to `.cursor/mcp.json`: `{"mcpServers": {"designdna": {"command": "npx", "args": ["-y", "@medkl/designdna", "mcp"]}}}` |

Start the agent from the project folder, since the tools read `design-dna.md` there. `designdna_inspect` needs Playwright installed in the project.

## What Design DNA is not

- Not a component library or a collection of UI prompts.
- Not a website builder or a replacement for designers.
- Not a list of banned patterns: a centered hero is fine when the product calls for it.
- Not tied to one framework or one AI provider.

## Develop

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

Rebuild the gallery with `node benchmark/gallery/build.mjs` and the demo video with `node benchmark/gallery/video.mjs`. See [benchmark/README.md](benchmark/README.md) to run the benchmark yourself.

## Contributing

Frontend developers, designers, design system engineers and AI agent developers are all welcome. Ideas, issues and pull requests help. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).

---

<p align="center">
  AI should make the web more diverse, not more repetitive.<br />
  <strong>Every product deserves its own Design DNA.</strong>
</p>
