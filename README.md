# Design DNA

<p align="center">
  <strong>Give every AI-built product its own visual identity.</strong>
</p>

<p align="center">
  A universal design intelligence toolkit for AI coding agents.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-early%20development-orange" />
  <img src="https://img.shields.io/badge/license-MIT-green" />
  <img src="https://img.shields.io/badge/focus-Design%20Intelligence-purple" />
</p>

<p align="center">
  <img src="benchmark/gallery/demo.gif" alt="Eight product briefs built by the same AI agent, each shown without and then with Design DNA" width="800" />
</p>

<p align="center">
  Same agent, same brief, without and with Design DNA. <a href="benchmark/gallery/index.html">See all eight</a>.
</p>

---

## The Vision

AI has made building websites faster than ever.

But something is happening to the web: more websites are starting to look the same.

Different products. Different companies. Different audiences.

Yet the same layouts, the same hero sections, the same card grids, the same gradients, and the same visual patterns.

AI coding agents are becoming incredibly good at writing frontend code, but they often lack a strong understanding of product identity, visual direction, and intentional design decisions.

**Design DNA aims to change that.**

It is an open-source design intelligence toolkit that helps AI coding agents create distinctive, coherent, and product-specific user interfaces.

Our goal is simple:

**Make AI-generated interfaces more creative, intentional, and visually diverse.**

## The Problem

Most AI-generated interfaces rely heavily on familiar design patterns.

This often results in:

- Generic SaaS layouts.
- Repetitive hero sections.
- Predictable card-based interfaces.
- Overused gradients and visual effects.
- Weak typography decisions.
- Little distinction between different product identities.
- Inconsistent design decisions across pages.

The issue is not that these patterns are inherently bad.

The issue is that they are often selected without understanding why they are appropriate for a particular product.

We believe every product deserves a visual language that reflects its purpose, audience, and personality.

## What Is Design DNA?

Design DNA is a design intelligence layer that works alongside AI coding agents.

Before implementation, it helps the agent understand the product and establish a deliberate visual identity.

Instead of immediately generating components, it encourages a structured design process:

1. Understand the product.
2. Analyze its users and context.
3. Explore different art directions.
4. Establish a distinctive visual identity.
5. Define a coherent design system.
6. Guide frontend implementation.
7. Validate the actual browser output.

The result should not simply be a beautiful website.

It should be a website that looks and feels like its own product.

## Core Principles

### 1. Product Before Pixels

Understand the product before deciding how it should look.

Design decisions must reflect the product's purpose, audience, industry, and user experience.

### 2. Distinctiveness Over Templates

Different products should not automatically inherit the same visual language.

Explore meaningful differences in composition, typography, layout, visual hierarchy, and interaction.

### 3. Art Direction Matters

Design is more than choosing colors and components.

It involves visual storytelling, composition, hierarchy, rhythm, proportion, and personality.

### 4. Consistency Without Repetition

A product should have a recognizable identity across its pages without making every section look identical.

### 5. Quality Over Speed

A distinctive and well-executed interface is more valuable than a generic interface generated in seconds.

### 6. Validate Real Interfaces

Design quality must be evaluated through actual browser output, not just generated code.

### 7. Accessibility Is Part of Design

Good visual design must remain usable, readable, responsive, and accessible.

## The Design DNA Workflow

```text
       EXISTING PROJECT
              |
              v
      PROJECT DISCOVERY
              |
              v
      PRODUCT UNDERSTANDING
              |
              v
       ART DIRECTION
              |
              v
    VISUAL IDENTITY DEFINITION
              |
              v
       DESIGN DNA SYSTEM
              |
              v
     AI AGENT IMPLEMENTATION
              |
              v
       VISUAL VALIDATION
              |
              v
     DISTINCTIVE USER INTERFACE
```

## Planned Capabilities

Design DNA is being developed around the following capabilities.

| Capability | Purpose |
|---|---|
| Product Intelligence | Understand product context and users |
| Project Analysis | Understand existing frontend architecture |
| Art Direction | Explore meaningfully different design approaches |
| Visual Identity | Establish a unique product identity |
| Design System Generation | Define typography, colors, layouts, and components |
| Design Tokens | Generate structured and reusable design tokens |
| Agent Integration | Work across different AI coding environments |
| Visual QA | Inspect real browser output and identify design issues |
| Design Consistency | Preserve design decisions across the project |

These capabilities represent the project vision and roadmap, not a claim that they are already implemented.

## Universal AI Agent Support

Design DNA aims to work across the AI coding ecosystem.

Target integrations include:

- OpenAI Codex
- Claude Code
- Cursor
- Gemini CLI
- Other compatible AI coding agents

The project will prioritize open standards and reusable instructions rather than depending on a single AI provider.

The core design principles should remain portable across agents.

## Technology Direction

The initial development direction includes:

- TypeScript
- Node.js
- Agent Skills Standard
- Playwright
- Zod
- pnpm
- Vitest
- GitHub Actions

Technology choices may evolve during development.

The project should remain lightweight, modular, and easy to integrate into existing frontend workflows.

## Non-Goals

Design DNA is not intended to be:

- Another component library.
- Another collection of generic UI prompts.
- A website builder.
- A replacement for professional designers.
- A tool that blindly prohibits popular design patterns.
- A framework-specific design system.

It should enhance the design capabilities of existing AI coding agents.

## Development Philosophy

Design DNA will be developed incrementally.

We prioritize:

1. A genuinely useful core design workflow.
2. Strong art direction principles.
3. Meaningful visual differences between generated interfaces.
4. Compatibility with multiple AI agents.
5. Measurable design quality.
6. Real-world testing.
7. Community-driven improvement.

We prefer a small, high-quality implementation over a large collection of unfinished features.

## Getting Started

This repository currently contains the first building blocks:

- [`skills/design-dna`](skills/design-dna/SKILL.md): an Agent Skill that walks an AI coding agent through project discovery, product understanding, three contrasting art directions, and writing a `design-dna.md` before any UI code.
- [`packages/designdna`](packages/designdna): the `design-dna.md` schema (Zod) and the `designdna` CLI (`init`, `seed`, `detect`, `validate`, `tokens`, `components`, `inspect`, `bench` and `mcp`).
- [`examples/`](examples): example Design DNA files.

### Install the skill into a project

From npm:

```bash
npx @medkl/designdna init
```

Or from a clone of this repository:

```bash
pnpm install
pnpm build
node packages/designdna/dist/cli.js init path/to/your-project
```

This copies the skill to:

| Agent | Folder |
|---|---|
| Claude Code | `.claude/skills/design-dna` |
| Codex, Cursor, Gemini CLI | `.agents/skills/design-dna` (the shared Agent Skills folder) |

Use `--agent claude` (or `codex`, `cursor`, `gemini`, comma-separated) to install for specific agents only, and `--force` to overwrite an existing copy.

### Validate a Design DNA file

```bash
pnpm install
pnpm build
node packages/designdna/dist/cli.js validate path/to/design-dna.md
```

Add `--strict` to treat warnings (low contrast, no explored alternatives, missing rationale) as errors.

### Generate design tokens

```bash
node packages/designdna/dist/cli.js tokens design-dna.md --format css -o src/design-dna.css
```

| Format | Output |
|---|---|
| `css` (default) | `:root` custom properties: `--color-*` (palette and roles), `--font-*`, `--text-*` (modular scale), `--space-*`, `--radius-base`, `--duration-base` |
| `tailwind` | A Tailwind CSS v4 `@theme` block, so utilities like `bg-accent`, `font-display`, `text-2xl` and `p-3` follow the DNA. Numbered spacing utilities map to the DNA spacing scale steps. |
| `shadcn` | The CSS variables shadcn/ui components read (`--background`, `--primary`, `--muted-foreground`, `--border`, `--radius`...), so existing components take on the DNA without being rewritten |
| `json` | [Design Tokens Community Group](https://www.designtokens.org/) JSON, with role colors as aliases |

### Component guidelines

```bash
node packages/designdna/dist/cli.js components design-dna.md -o design-components.md
```

Writes Markdown guidelines from the DNA's optional `components` section: for each component its purpose, look, colors with their tokens and contrast, states (hover, focus, disabled, error...), and do/avoid lists, plus the shared type, corner and product-wide rules. Without a `components` section it derives a primary button, text input and card from the color roles as a starting point. `validate` checks that component colors exist in the palette, that their text contrast reaches 4.5:1 and that interactive components define a focus state.

### Read an existing project

```bash
node packages/designdna/dist/cli.js detect path/to/app
```

Lists what the project already decided: framework, styling (Tailwind v3/v4, CSS modules, CSS-in-JS), component and icon libraries (shadcn/ui, Radix, MUI, Chakra, Lucide...), fonts (`next/font`, Google Fonts, `@fontsource`, CSS), named colors (CSS variables, Tailwind theme), the most used hex colors, dark mode and RTL. Add `--json` for machine-readable output. The skill runs it in Step 1 so the DNA restyles what exists instead of replacing it.

### Check the real page

```bash
npm i -D playwright && npx playwright install chromium
node packages/designdna/dist/cli.js inspect http://localhost:3000 --dna design-dna.md
```

Opens the page in Chromium at 375px and 1280px (change with `--width`), saves full-page screenshots and a `designdna-report/report.md`, and checks the rendered output against the DNA:

| Check | Severity |
|---|---|
| A DNA font is not actually loaded by the page | error |
| Text below WCAG AA contrast (4.5:1, or 3:1 for large text) | error |
| The page scrolls sideways | error |
| Text uses a font outside the DNA | warning |
| Text or background colors outside the DNA palette | warning |
| Text smaller than 12px | warning |

The report ends with a checklist of the DNA's signature moves and avoid list for a human (or the agent) to review against the screenshots. The command exits with 1 when there are errors, or warnings with `--strict`.

Pass several URLs to check a whole product:

```bash
node packages/designdna/dist/cli.js inspect http://localhost:3000 http://localhost:3000/pricing http://localhost:3000/settings
```

Each page gets its own report in `designdna-report/page-N/`, and `designdna-report/report.md` compares the pages at each width: H1, H2, H3 and body text styles, page background, the main button style, and how many corner radii buttons use. Differences are warnings, since a landing page can have a deliberately bigger heading.

### Check every pull request

The repository is also a GitHub Action. It starts your app, checks the pages against `design-dna.md`, uploads the screenshots and reports, and keeps one comment on the pull request up to date:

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

Inputs: `urls` (required), `dna` (default `design-dna.md`), `start`, `wait-timeout` (seconds, default 120), `widths` (default `375,1280`), `fail-on` (`error`, `warning` or `never`), `comment` (default `true`) and `version` (npm version of `@medkl/designdna`, default `latest`). Outputs: `errors` and `warnings`. It needs `@medkl/designdna` 0.5.0 or later.

### Use it as an MCP server

`designdna mcp` runs a [Model Context Protocol](https://modelcontextprotocol.io) server over stdio, so the agent calls Design DNA as tools instead of shelling out. Tools: `designdna_detect`, `designdna_seed`, `designdna_validate`, `designdna_tokens`, `designdna_components` and `designdna_inspect` (which returns the findings and the screenshots, so the agent can look at its own page).

| Agent | Setup |
|---|---|
| Claude Code | `claude mcp add designdna -- npx -y @medkl/designdna mcp` |
| Codex | `codex mcp add designdna -- npx -y @medkl/designdna mcp` |
| Gemini CLI | `gemini mcp add designdna npx -y @medkl/designdna mcp` |
| Cursor | Add to `.cursor/mcp.json`: `{"mcpServers": {"designdna": {"command": "npx", "args": ["-y", "@medkl/designdna", "mcp"]}}}` |

Start the agent from the project folder: tools read `design-dna.md` there. `designdna_inspect` needs Playwright installed in the project.

### Benchmark

[`benchmark/`](benchmark) holds eight product briefs and a protocol for building each one with an AI agent twice, without and with Design DNA. `designdna bench <runs-dir>` renders every page and scores each condition on visual diversity (fonts, colors, layout) and on how many generic defaults it uses (centered hero, gradient backgrounds, card rows, default fonts, purple-blue palettes). See [benchmark/README.md](benchmark/README.md) and the [before/after gallery](benchmark/gallery/index.html) (rebuild it with `node benchmark/gallery/build.mjs`, and the demo video with `node benchmark/gallery/video.mjs`). To rate designs yourself, open the [blind A/B page](benchmark/eval/index.html): it shows each brief's two pages unlabelled and in random order, and lets you download your votes (`node benchmark/eval/tally.mjs votes/*.json` sums them). Latest results, three runs per brief: generic patterns per page **1.58 → 0.21**, visual diversity **0.57 → 0.65** ([details](benchmark/runs/THREE-RUNS.md); history in [Run 1](benchmark/runs/claude-sonnet-5.5/RESULTS.md)).

### Develop

```bash
pnpm install
pnpm typecheck
pnpm test
```

## Roadmap

### Phase 1 — Design Intelligence

- [x] Define the core design principles.
- [x] Build the initial Agent Skill.
- [x] Create the product understanding workflow.
- [x] Develop the art direction system.
- [x] Generate project-specific Design DNA.
- [x] Define the design specification format.

### Phase 2 — Design System Generation

- [x] Generate typography systems.
- [x] Generate color systems.
- [x] Define layout and spacing principles.
- [x] Generate component guidelines.
- [x] Generate structured design tokens.
- [x] Support existing design systems.

### Phase 3 — Universal Integration

- [ ] Codex support.
- [x] Claude Code support.
- [ ] Cursor support.
- [ ] Gemini CLI support.
- [ ] Additional agent integrations.

### Phase 4 — Visual Quality Assurance

- [x] Browser-based inspection.
- [x] Responsive validation.
- [x] Visual consistency checks.
- [x] Design quality reports.
- [x] Before-and-after comparisons.

### Phase 5 — Evaluation and Community

- [x] Create a reproducible benchmark.
- [x] Compare AI-generated interfaces with and without Design DNA.
- [x] Introduce human design evaluation.
- [x] Publish examples and design directions.
- [x] Welcome community contributions.

## Contributing

Design DNA is intended to be an open-source project built with the community.

We welcome contributions from:

- Frontend developers.
- UI/UX designers.
- Product designers.
- AI agent developers.
- Design system engineers.
- Open-source contributors.

Ideas, discussions, issues, and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT License.

See [LICENSE](LICENSE) for details.

---

## Our Belief

AI should make the web more diverse, not more repetitive.

It should help developers explore better ideas, discover new visual directions, and build products with genuine personality.

We do not want every website to look like it was generated by the same machine.

**Every product deserves its own Design DNA.**
