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

If the `designdna_*` MCP tools are available, use them instead of the CLI commands below
(`designdna_detect`, `designdna_refs`, `designdna_validate`, `designdna_tokens`, `designdna_components`,
`designdna_inspect`). Otherwise, if the `designdna` CLI is available, run `npx @medkl/designdna detect` first: it lists the
framework, styling, component and icon libraries, loaded fonts, named colors and RTL/dark-mode
support it finds in the repo. Check its findings against the code; it is a starting point.

Write down what you found in 3 to 6 bullets. Note which decisions are fixed (an existing
brand color, a component library the team relies on) and which are open.

## Step 2: Understand the product

A design that fits the product's *name* is not enough: an accounting firm's dashboard and
a sneaker shop need different screens even before they need different colors. Follow
[references/product.md](references/product.md) and answer these from what you found. Ask
the user only about what you truly cannot infer, in one short message:

1. What does the product do, in one sentence a customer would say? What **type** of product
   is it, in plain words ("B2B accounting workspace", "single-shop online store",
   "portfolio of a type designer")?
2. Who uses it, in what situation, how often (`once`, `occasional`, `weekly`, `daily`,
   `all-day`) and how expert are they (`newcomer`, `mixed`, `expert`)? Different user groups
   may answer differently: name the one the design is for first.
3. What are the 2 to 5 **journeys**, the things users come to do, as short steps from
   arrival to done? Name each in kebab-case.
4. Which **pages** (or screens) does this work cover? For each: its goal in one sentence,
   the primary object users came for, its density, what must be visible without scrolling
   (most important first), its one main action, and the journeys that pass through it.
5. What should users feel? Pick 2 to 5 personality traits that are specific
   ("unhurried", "forensic", "mischievous"), not generic ("modern", "clean", "professional").
6. What do competitors in this space usually look like? Do not answer from memory: study
   them in Step 2b.

Frequency and expertise decide density, not the industry: people who live in a tool all day
want more on one screen; people who come once need it staged. The journeys and page goals
decide what each page shows first, and they feed the layout in Step 3 (the primary object)
and the critique in Step 7.

## Step 2b: Study real references

Your memory of "what sites in this category look like" is the average you are trying to
escape, and it is out of date. Look at the real thing. Follow
[references/research.md](references/research.md):

1. Use web search to find 4 to 6 live products in the same category and for the same
   audience, plus 1 or 2 excellent sites from outside it that solve a similar problem
   (a dense schedule, a calm checkout, a long read).
2. Measure them: `npx @medkl/designdna refs <url> <url> ...` (or the `designdna_refs` MCP
   tool). It records type, colors, composition, navigation, density and corners for each,
   saves first-screen screenshots, and lists the **conventions** most of them share.
3. Open the screenshots. For each reference write one **principle** worth borrowing: how it
   orders information, paces the page, makes the main action obvious, handles density.
   A principle never names a color, a font or a layout to copy.
4. Write down the conventions you will move away from and the principles you will use.

If you cannot search the web or load the pages, say so to the user, name the references you
would have studied, and mark the conventions as "from memory".

## Step 3: Explore three art directions

### 3a. Compute the seed

Agents left to their own taste converge on the same few looks. The seed gives every product
a different starting point. Take the product name, keep only the letters, and add up their
positions in the alphabet (a=1, b=2, ... z=26; treat accented letters as their base letter).
Call the total **S**. For example "Crux Yard" is 3+18+21+24+25+1+18+4 = 114.

- Concept source = **S mod 7**, from "Where good concepts come from" in
  [references/art-direction.md](references/art-direction.md).
- Ground = **S mod 3**, and display type category = **S mod 5**, from "Grounds and type
  categories" in the same file.
- Ground hue = **(S × 37) mod 360**, in degrees on the color wheel; if it falls from 250 to
  289 (violet, the most common AI accent), add 60. A light ground is a pale
  tint of this hue, a dark ground a deep shade of it, a color field a strong version of it.
  Stay within 30° of it.
- Display face: three candidates from [references/type-catalog.md](references/type-catalog.md):
  in the seeded category's list, entries number **K**, **K+5** and **K+10** (wrapping past
  11), where K = (S ÷ 5, rounded down) mod 12. Pick one of the three for the display face.
- Composition = **(S ÷ 7, rounded down) mod 8**, from "Compositions" in
  [references/layout.md](references/layout.md). It sets the structure of the first screen
  and the page, independently of the look.

Record the seed (including `hue`, the chosen `font` and `composition`) in `direction.seed` of `design-dna.md`. If the `designdna` CLI is
available, `npx @medkl/designdna seed "<product name>"` computes it for you. Do not recompute it to
get a result you prefer.

### 3b. Three directions

- **Direction 1 (seeded)** must use the seeded concept source, ground, hue, type category,
  composition and one of the three seeded display faces, and invent its style by blending
  the seeded vocabularies.
  Make it as good and as specific to this product as you can, not a token effort.
- **Directions 2 and 3** are free, but each must differ from direction 1 in ground, concept
  source and composition, and from each other in at least one of the three. Each blends its
  own pair of vocabularies, not direction 1's pair, and at least one of them blends in a
  vocabulary you invent from the product's world.

All three must also differ on at least three axes from the art-direction reference, and each
must break at least two of the conventions from Step 2b. Build on the principles you found;
never on one reference's look. For each direction give:

- A short evocative name and a one-paragraph concept rooted in the product's world
  (its materials, rituals, history, or users), not in other websites.
- **Style:** the new style's name and how it was made, following "How to blend" in
  [references/styles.md](references/styles.md): the logic from one vocabulary, 2 or 3 moves
  from the other, each translated into the product's world, plus at least one rule of its
  own. Named styles are vocabularies, not presets: if the direction could be called "the
  brutalist one", it is not finished.
- Typography pairing, a 4 to 6 color palette with hex values, and one signature move nobody
  else in the category would make.
- Layout: the composition, how the primary object (step 1 of
  [references/layout.md](references/layout.md)) fills its dominant area, and the navigation
  pattern, on desktop and on phones.
- Why it fits the product, and its main risk.

At least one direction should feel slightly uncomfortable to you. Safe is the failure mode.

## Step 4: Choose with the user

Present the three directions briefly and recommend one. **Recommend the seeded direction**
unless it would clearly hurt the product: it fails accessibility for the audience, it
contradicts a fixed brand decision from Step 1, or it misreads what the product is. If you
recommend another, state that reason in one sentence. If the user is not available,
pick the recommendation and say so. Keep the losing directions: they go into
`direction.explored` with the reason each lost.

## Step 5: Write design-dna.md

Create `design-dna.md` at the project root following
[references/format.md](references/format.md). It is YAML frontmatter (machine-checked) plus
a Markdown body that must include a `## Rationale` section.

Rules:

- `product.type`, `frequency`, `expertise` and `journeys`, and `pages`, come from Step 2.
  Each page's `density` follows from who uses it; if it goes against the guidance in
  [references/product.md](references/product.md), say why in the Rationale.
- `direction.style` records the chosen direction's style: its name, the `blend` (each
  vocabulary and what it `takes`) and its own `rules`.
- `signatures` are concrete, buildable moves ("order summary styled as a torn receipt"),
  not adjectives.
- `avoid` names the specific generic patterns this product will not use, starting with the
  category conventions from Step 2b.
- `research.references` lists each site you studied with its principle as `takeaway`
  (`outside: true` for the ones from another category), and `research.conventions` the
  conventions you moved away from.
- Body text must reach 4.5:1 contrast against background and surface.
- `layout.composition` names the chosen composition; the Rationale says how the primary
  object fills it.
- `layout.grid` is numbers (columns, gutter, margin, max width, and a mobile grid),
  `layout.spacing` the scale and at least two section gaps, and `layout.navigation` the
  pattern, its phone version and its items, following sections 4 to 6 of
  [references/layout.md](references/layout.md). Give each page its `sections`, top to
  bottom, with a density and a width; two in a row should not share both.
- `components` covers the 3 to 6 components this product leans on most (its main action,
  the object it shows most, its main input), not a generic kit. Name them in the product's
  words (`order-slip`, not `card-2`), and give every interactive one a `focus` state.

If the `designdna` CLI is available, run `npx @medkl/designdna validate design-dna.md` and fix
every error. Then run `npx @medkl/designdna refs` again: with no URLs it re-measures the
references in `research.references` and checks the DNA against them. If it reports the DNA
**too close** to a reference (same faces, colors and composition), change at least two of
them. Treat warnings as things to fix unless you can say why they do not apply.

## Step 6: Implement from the DNA

- Turn the DNA into tokens first, then build components from those tokens. No raw hex
  values or font names in components. If the `designdna` CLI is available, generate them:
  `npx @medkl/designdna tokens --format css -o src/design-dna.css` (plain CSS variables),
  `--format tailwind` (a Tailwind v4 `@theme` block), `--format shadcn` (the variables
  shadcn/ui components read) or `--format json` (DTCG tokens).
  Otherwise write the equivalent into the theme file the stack already uses.
- Build components from the `components` section. If the CLI is available,
  `npx @medkl/designdna components -o design-components.md` writes a guide with colors,
  tokens, contrast and states for each one.
- If the project already uses a component library (shadcn/ui, MUI, Radix, etc.), restyle it
  through its tokens and theme instead of replacing its components.
- Apply the signature moves on the pages where users will notice them, not everywhere.
  Consistency without repetition: sections should share a language, not a template.
- Build each page for its entry in `pages`: its `show` list visible without scrolling, in
  that order, its one `action` as the main action, and the density it names.
- Build the first screen in `layout.composition`, with the primary object in its dominant
  area, then follow "Page rhythm" in [references/layout.md](references/layout.md): sections
  vary in width, alignment and density, and only repeated content repeats a structure.
  Build each page's `sections` with their density and width, and space them with the
  section gaps.
- Build the grid and every margin, padding and gap from the grid and spacing tokens, and the
  navigation in its `layout.navigation` pattern at each width.
- Before reaching for a pattern listed in `avoid`, stop and find the product-specific
  alternative.
- Keep it accessible: semantic HTML, visible focus states, readable sizes, reduced-motion
  support, and layouts that work at 360px wide.

## Step 7: Check the real output

Code is not the design; the rendered page is. Start the app, then, if the `designdna` CLI
and Playwright are available, run:

```bash
npx @medkl/designdna inspect http://localhost:3000 --dna design-dna.md
```

It opens the page at 375px and 1280px, saves screenshots and `designdna-report/report.md`,
and reports DNA fonts that fail to load, fonts and colors outside the DNA, text below WCAG
AA contrast, sideways scrolling, and text under 12px. It also checks the hierarchy (one
H1, heading sizes in order, a clear focal point, one main action in the first screen) and
the composition (text over text, clipped text, content hidden past the edge, identical
bands in a row, small tap targets on mobile), with a table of measurements per viewport.
Against the DNA's layout, it reports a navigation pattern that differs from
`layout.navigation`, text that runs into the grid's margin, and margins, paddings and gaps
off the spacing scale.
Add `--viewports mobile,tablet,laptop` when the layout changes at tablet width. If you built or changed more than one
page, pass every URL (`inspect http://localhost:3000 http://localhost:3000/pricing`): the
report then also compares heading, body text, button and background styles across pages.
Fix every error, and every consistency warning the DNA does not explain.

### Critique the screenshots

No script can judge the art direction, so open the screenshots (if you cannot view images,
read the rendered HTML top to bottom instead) and score each line from 1 to 5, as a strict
art director would. Write one sentence of evidence per score, pointing at something visible.

| # | Question | 5 means |
|---|---|---|
| 1 | Identity: with the logo removed, could this only be this product? | The concept is obvious in the first screen. |
| 2 | Signatures: is every `signatures` move visible where users will notice it? | All present, none buried below the fold. |
| 3 | Hierarchy and layout: one clear first thing to read, one main action per screen, the first screen built in `layout.composition`? | The eye lands on the primary object, and the sections do not share one container width. |
| 4 | Craft: alignment, spacing rhythm, line lengths, type sizes from the scale. | Nothing looks accidental. |
| 5 | Restraint: no `avoid` pattern, no decoration the concept does not explain, no row of equal cards. | Every element earns its place, and repeated items vary in size or form. |
| 6 | Mobile: does the 375px screenshot keep the concept, not just stack it? | It feels designed for the phone. |

`npx @medkl/designdna critique <url>` saves the first screens and writes this table, the
brief and the screenshot list to `designdna-report/critique.md`; fill it in there. When the
user has set up an Anthropic credential, `critique --ai` asks Claude for a second opinion.

Fix every line under 4, then inspect and score again. Stop after two rounds and report the
final scores to the user, with what is still below 4 and why. Update `design-dna.md` if a
deliberate decision changed.
