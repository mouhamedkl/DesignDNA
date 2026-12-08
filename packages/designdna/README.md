# @medkl/designdna

Give every AI-built product its own visual identity.

`@medkl/designdna` provides the `designdna` command-line tool of [Design DNA](https://github.com/mouhamedkl/DesignDNA),
an open-source design intelligence toolkit for AI coding agents (Claude Code, Codex, Cursor,
Gemini CLI). It installs the Design DNA skill into your project, validates the `design-dna.md`
your agent writes, turns it into design tokens, and checks the rendered page against it.

## Quick start

```bash
npx @medkl/designdna init          # install the skill for Claude Code, Codex, Cursor and Gemini CLI
```

Then ask your agent to design or redesign your UI. It will explore three art directions and
write a `design-dna.md` before writing any UI code.

## Commands

After `npm i -D @medkl/designdna`, run them as `npx designdna <command>`.

| Command | What it does |
|---|---|
| `designdna init [dir]` | Copy the skill to `.claude/skills` and `.agents/skills` (`--agent`, `--force`) |
| `designdna seed "<name>"` | Show the seeded starting point for the first art direction |
| `designdna detect [dir]` | List the stack, component libraries, fonts and colors a project already uses (`--json`) |
| `designdna validate [files]` | Check `design-dna.md` (errors, WCAG contrast and rationale warnings, `--strict`) |
| `designdna tokens [file]` | Generate tokens: `--format css` (default), `tailwind` (v4 `@theme`), `shadcn` (shadcn/ui variables) or `json` (DTCG), `-o` to write a file |
| `designdna components [file]` | Write component guidelines (colors, tokens, contrast, states, do/avoid) from the DNA, `-o` to write a file |
| `designdna refs [url...]` | Measure real reference sites in the product's category: faces, type scale, ground and accent, first-screen composition, navigation, density, corners. Lists the conventions most of them share and saves first-screen screenshots. With a `design-dna.md`, reports which conventions it follows and whether it is too close to one reference. With no URLs, uses the DNA's `research.references` |
| `designdna inspect <url...>` | Render pages with Playwright at 375px and 1280px and check fonts, palette, contrast, overflow, text size, visual hierarchy, composition and tap targets (`--viewports mobile,tablet,laptop,desktop,wide`). Several URLs also compare headings, body text, buttons and backgrounds across pages. `--baseline <dir>` compares the screenshots with earlier ones |
| `designdna critique <url...>` | Inspect, then write an art-director critique packet (six criteria scored 1 to 5); `--ai` asks Claude for the scores (needs `@anthropic-ai/sdk`) |
| `designdna compare <a.png> <b.png>` | Compare two screenshots: share of changed pixels, changed regions and a diff image |
| `designdna mcp` | Run an MCP server (stdio) exposing detect, seed, validate, tokens, components and inspect as agent tools, e.g. `claude mcp add designdna -- npx -y @medkl/designdna mcp` |
| `designdna bench <runs-dir>` | Score a set of pages for visual diversity, first-screen composition and generic patterns |

`inspect` and `bench` need Playwright:

```bash
npm i -D playwright && npx playwright install chromium
```

## Library

```ts
import { validateDesignDna, generateTokens } from "@medkl/designdna";

const { ok, dna, errors, warnings } = validateDesignDna(source);
if (ok) console.log(generateTokens(dna!, "css"));
```

## License

MIT
