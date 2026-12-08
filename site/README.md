# Design DNA website

Static landing page and docs, no build step. Deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main` that touches `site/`.

The site was designed with Design DNA itself: [design-dna.md](design-dna.md) (seeded direction
"Gel Run"), with `design-dna.css` generated from it.

```bash
# preview
python3 -m http.server -d site 4321

# after editing design-dna.md
node packages/designdna/dist/cli.js validate --strict site/design-dna.md
node packages/designdna/dist/cli.js tokens site/design-dna.md -o site/design-dna.css

# after a new benchmark run (the hero gel uses run 2's page fingerprints)
node site/scripts/build-gel.mjs

# check the rendered pages
node packages/designdna/dist/cli.js inspect http://localhost:4321/ http://localhost:4321/docs/ --dna site/design-dna.md
```

The two pages differ on purpose (magenta field for the landing page, pale gel tint for the
docs), so `inspect` reports consistency warnings for background, headings and buttons.
