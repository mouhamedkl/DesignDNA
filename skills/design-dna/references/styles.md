# Style vocabularies: blend, never pick

Named styles (brutalist, Swiss, editorial...) are useful words, and dangerous ones. Ask an
agent for "a brutalist site" and you get the same brutalist site every time: black borders,
yellow, monospace, everything uppercase. That is a preset, and presets are what this skill
exists to avoid.

So this file does not describe looks. It treats each style as a **vocabulary**: the belief
behind it (its logic) and the moves that belief produces. You borrow a logic and a few
moves, translate them into the product's world, and add rules of your own. The result is
a new style with its own name. Nobody should be able to point at it and say "that is the
Swiss one".

## How to blend

1. **Take two vocabularies.** For direction 1 the seed gives the pair (SKILL.md Step 3a).
   Directions 2 and 3 choose their own pairs; between them they should not reuse direction
   1's pair, and at least one of them should use a vocabulary you invent (see below).
2. **Take the logic from one and 2 or 3 moves from the other.** The logic is why things are
   where they are; the moves are what you can see. Logic from Swiss with moves from zine is
   a rigorous grid that has been photocopied and annotated by hand. Logic from zine with
   moves from Swiss is a raw, personal voice set in strict columns. Same pair, two styles.
3. **Translate every move through the concept.** A move is never used in its textbook form.
   Brutalism's "exposed structure" in a bakery is the proofing schedule printed as the page
   grid; in a freight tool it is the container manifest's raw table borders. If a move
   cannot be translated into the product's world, drop it.
4. **Add at least one rule neither vocabulary has**, from the product's world: a material,
   a ritual, a printed artifact of the domain.
5. **Name the result** in the product's words ("proofing-board modernism", "manifest
   grotesque"). Never with a vocabulary's own name.
6. **Check it.** Read the direction back. If someone could call it "a brutalist site" or
   "an editorial site", you took too much from one side: swap one move for a translated one
   or for a rule of your own.

The vocabularies do not choose colors or faces. Those still come from the seed's ground,
hue and type category, which every vocabulary below can live with. A Bauhaus logic on a
pale ground in a humanist face is allowed, and probably more interesting than the default.

## Vocabularies

Each entry: the logic, the moves to borrow, and the cliché, which is what agents produce
when they "do" this style. The cliché is never the goal.

### 0. Brutalist

- **Logic:** show the structure instead of hiding it; the material is the decoration.
- **Moves:** visible rules, borders and table lines; default-like elements used on purpose;
  hard, unsoftened edges; raw content density; no transitions between blocks.
- **Cliché:** thick black borders, acid yellow, monospace everywhere, all caps.

### 1. Swiss

- **Logic:** clarity through a rigorous, visible system; content is organized, not decorated.
- **Moves:** a strict column grid with flush-left, ragged-right text; hierarchy by size and
  position, not by color; generous, structured white space; asymmetric balance.
- **Cliché:** Helvetica on white with a red square.

### 2. Editorial

- **Logic:** the page is read; pacing and voice matter more than components.
- **Moves:** a strong headline-deck-body cascade; captions and pull quotes; varying column
  widths; image crops that tell part of the story; drop caps or folios.
- **Cliché:** big serif headline, thin rule, centered byline.

### 3. Constructivist

- **Logic:** design as an argument; the composition pushes the reader somewhere.
- **Moves:** strong diagonals; type rotated or set along a path of force; a few solid shapes
  with real weight; sharp scale jumps; type as image.
- **Cliché:** red, black and a slanted banner.

### 4. Bauhaus

- **Logic:** form from function and from basic geometry; nothing that cannot be built.
- **Moves:** circles, squares and triangles as structural elements; primary relationships
  (one of each kind); modular construction; type and shape locked to one grid.
- **Cliché:** primary-colored circles and a geometric sans.

### 5. Memphis

- **Logic:** good taste is a convention to play with; joy is a function.
- **Moves:** clashing patterns as surfaces; objects that look stacked or balanced; deliberately
  awkward proportions; outlines offset from their fills.
- **Cliché:** squiggles, confetti and pastel triangles.

### 6. Art Deco

- **Logic:** progress and luxury expressed as order, repetition and verticality.
- **Moves:** symmetry and stepped forms; vertical rhythm; fine parallel lines; metallic
  or high-contrast accents; tall, tight letterforms.
- **Cliché:** gold on black with fan shapes.

### 7. Ma

- **Logic:** the Japanese idea of the interval: the space between things carries meaning; less, placed precisely.
- **Moves:** large deliberate voids; one element per view; off-center placement with tension;
  quiet transitions; materials and textures shown close up.
- **Cliché:** beige minimalism with one centered word.

### 8. Op art

- **Logic:** perception is the material; the eye does work.
- **Moves:** repeated lines or dots that shift in rhythm; figure-ground reversal; contrast
  used as movement; patterns that change density to show a value.
- **Cliché:** black-and-white wavy stripes.

### 9. Technical drawing

- **Logic:** precision you can check; every element is measured and labeled.
- **Moves:** dimension lines, leaders and callouts; hairline strokes; title blocks; numbered
  views and sections; coordinates or scale bars.
- **Cliché:** a blue blueprint grid with white lines.

### 10. Early web

- **Logic:** the document is the interface; links and text are enough.
- **Moves:** visible links; plain lists and tables doing the layout's work; system-ish
  controls; content in reading order; honest page lengths.
- **Cliché:** a fake Windows 95 window or a tiled background.

### 11. Zine

- **Logic:** personal, made by hand, made fast; the voice is the design.
- **Moves:** collage and cut edges; annotations and marks over the content; photocopy
  contrast; mixed type that looks gathered, not chosen; uneven alignment.
- **Cliché:** torn paper, tape and a ransom-note headline.

### 12. Vernacular

- **Logic:** the visual language of everyday local trade and streets.
- **Moves:** hand-lettered or sign-painted forms; price and offer as the headline; local
  materials (enamel, cardboard, chalk, neon) as surfaces; dense, direct information.
- **Cliché:** a chalkboard menu font on a dark board.

### 13. Ornamental

- **Logic:** craft shown through decoration that frames and honors the content.
- **Moves:** borders and frames; patterned dividers; initials; layered ornament around a
  plain center; careful symmetry inside each frame.
- **Cliché:** flourishes and a fake vintage label.

## Inventing a vocabulary

The list above is a start, not the whole language. A product's world often has a visual
tradition no art history book names: departure boards, seed packets, lab notebooks, race
cards, ferry timetables, dispatch slips. To make one a vocabulary, write:

- **Logic:** the one belief behind how that artifact looks, in one sentence.
- **Moves:** 3 to 5 things that belief makes visible.
- **Cliché:** the obvious costume version you will not make.

Then blend it like any other. An invented vocabulary blended with a named one is often the
strongest direction of the three.

## Record it

In `design-dna.md`, `direction.style` holds the new style: its `name`, the `blend` (each
vocabulary with what it `takes` from it: its logic, or moves), and the `rules` you added. Put the seeded pair in
`direction.seed.vocabularies`. The Rationale says, in a sentence, how each borrowed move was
translated into the product's world.
