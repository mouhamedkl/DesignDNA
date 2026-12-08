# Contributing to Design DNA

Thanks for helping make AI-built interfaces less alike. Contributions of every size are
welcome: issues, ideas, examples, benchmark runs and code.

## Ways to help

- **Benchmark runs.** Build the eight briefs in [`benchmark/`](benchmark) with an agent we
  have not tested yet (Codex, Cursor, Gemini CLI, others), with and without Design DNA, and
  open a pull request with the `runs/` folder and the `designdna bench` report.
- **Examples.** Add a `design-dna.md` to [`examples/`](examples) for a product unlike the
  existing ones. It must pass `designdna validate --strict`.
- **The skill.** Changes to [`skills/design-dna`](skills/design-dna) should come with
  evidence: a benchmark run before and after. Run 1b in the benchmark shows how a reasonable
  change can make results worse.
- **Code.** Bug fixes and features for the CLI in [`packages/designdna`](packages/designdna).

## Development

```bash
pnpm install
pnpm --filter @medkl/designdna exec playwright install chromium   # for inspect and bench tests
pnpm typecheck
pnpm build
pnpm test
pnpm validate:examples
```

Requirements: Node 20 or newer and pnpm 10.

## Pull requests

- Keep each pull request to one change, and say what you changed and how you checked it.
- Add or update tests for code changes. CI runs type checks, build, tests (including real
  browser tests) and example validation.
- Keep the README and the skill references in sync with behaviour.

## Releases

Maintainers release by bumping `version` in `packages/designdna/package.json` and publishing
a GitHub release tagged `vX.Y.Z`. The release workflow tests the package and publishes it to
npm (with provenance once the repository is public). It needs an `NPM_TOKEN` repository
secret: a granular access token with read and write access to packages and **Bypass 2FA**
enabled, or an Automation token.

## Code of conduct

Be kind and specific. Critique designs, not people.
