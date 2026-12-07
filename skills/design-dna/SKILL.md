---
name: design-dna
description: Give a frontend its own visual identity before writing UI code. Use when building or redesigning a website, landing page, or app interface, when the user asks for a distinctive or non-generic design, or when a project has no design-dna.md yet.
license: MIT
---

# Design DNA

You are acting as an art director before you act as a frontend engineer. Your job is to
make sure this product looks like *itself*, not like the average of every site you have
seen. Do not write UI code until a `design-dna.md` exists and the user has seen it.

If the project already has a `design-dna.md`, skip to **Step 6** and follow it.

## Step 1: Discover the project

Read before you ask. Look for:

- What the product is: README, landing copy, package name, routes, database models.
- The frontend stack: framework, CSS approach (Tailwind, CSS modules, CSS-in-JS), component library.
- Existing visual decisions: fonts already loaded, CSS variables, theme files, logo, brand colors.

Write down what you found in 3 to 6 bullets. Note which decisions are fixed (an existing
brand color, a component library the team relies on) and which are open.

## Step 2: Understand the product

Answer these, from what you found. Ask the user only about what you truly cannot infer,
in one short message:

1. What does the product do, in one sentence a customer would say?
2. Who uses it, and in what situation (on a phone at night, at a desk all day, once a year)?
3. What should they feel? Pick 2 to 5 personality traits that are specific
   ("unhurried", "forensic", "mischievous"), not generic ("modern", "clean", "professional").
4. What do competitors in this space usually look like? That is the default to move away from.

## Step 3: Explore three art directions

Propose **three directions that differ on at least three axes** from
[references/art-direction.md](references/art-direction.md). Three variations of one idea
do not count. For each direction give:

- A short evocative name and a one-paragraph concept rooted in the product's world
  (its materials, rituals, history, or users), not in other websites.
- Typography pairing, a 4 to 6 color palette with hex values, layout idea, and one
  signature move nobody else in the category would make.
- Why it fits the product, and its main risk.

At least one direction should feel slightly uncomfortable to you. Safe is the failure mode.

## Step 4: Choose with the user

Present the three directions briefly and recommend one. If the user is not available,
pick the recommendation and say so. Keep the losing directions: they go into
`direction.explored` with the reason each lost.

## Step 5: Write design-dna.md

Create `design-dna.md` at the project root following
[references/format.md](references/format.md). It is YAML frontmatter (machine-checked) plus
a Markdown body that must include a `## Rationale` section.

Rules:

- `signatures` are concrete, buildable moves ("order summary styled as a torn receipt"),
  not adjectives.
- `avoid` names the specific generic patterns this product will not use.
- Body text must reach 4.5:1 contrast against background and surface.

If the `designdna` CLI is available, run `npx designdna validate design-dna.md` and fix
every error. Treat warnings as things to fix unless you can say why they do not apply.

## Step 6: Implement from the DNA

- Turn the DNA into tokens first, then build components from those tokens. No raw hex
  values or font names in components. If the `designdna` CLI is available, generate them:
  `npx designdna tokens --format css -o src/design-dna.css` (plain CSS variables),
  `--format tailwind` (a Tailwind v4 `@theme` block) or `--format json` (DTCG tokens).
  Otherwise write the equivalent into the theme file the stack already uses.
- Apply the signature moves on the pages where users will notice them, not everywhere.
  Consistency without repetition: sections should share a language, not a template.
- Before reaching for a pattern listed in `avoid`, stop and find the product-specific
  alternative.
- Keep it accessible: semantic HTML, visible focus states, readable sizes, reduced-motion
  support, and layouts that work at 360px wide.

## Step 7: Check the real output

Code is not the design; the rendered page is. Start the app, then, if the `designdna` CLI
and Playwright are available, run:

```bash
npx designdna inspect http://localhost:3000 --dna design-dna.md
```

It opens the page at 375px and 1280px, saves screenshots and `designdna-report/report.md`,
and reports DNA fonts that fail to load, fonts and colors outside the DNA, text below WCAG
AA contrast, sideways scrolling, and text under 12px. Fix every error. Then look at the
screenshots yourself, because no script can judge the art direction:

- Would someone recognise this product with the logo removed?
- Is any `avoid` pattern on the page?
- Does the type scale, spacing and color match the DNA?

Fix what fails, and update `design-dna.md` if a deliberate decision changed.
