export const conceptSources = [
  "Materials",
  "Rituals and time of use",
  "Motion and machines",
  "Sound and screen",
  "Nature and light",
  "Place and culture",
  "Printed artifacts of the domain",
] as const;
/** First-screen and page compositions, in the same order as references/layout.md. */
export const compositions = [
  "Object first",
  "Poster",
  "Index",
  "Rail",
  "Long column",
  "Bands",
  "Uneven modules",
  "Overlap",
] as const;
/** Style vocabularies, in the same order as references/styles.md. Blended, never used as presets. */
export const styleVocabularies = [
  "Brutalist",
  "Swiss",
  "Editorial",
  "Constructivist",
  "Bauhaus",
  "Memphis",
  "Art Deco",
  "Ma",
  "Op art",
  "Technical drawing",
  "Early web",
  "Zine",
  "Vernacular",
  "Ornamental",
] as const;
export const grounds = ["Light", "Dark", "Color field"] as const;
export const typeCategories = [
  "Serif",
  "Grotesk or neo-grotesk sans",
  "Condensed or compressed display sans",
  "Slab serif or monospace",
  "Rounded, humanist or expressive display face",
] as const;

/**
 * Display faces per type category, in the same order as references/type-catalog.md.
 * Deliberately leaves out the faces agents already reach for (Inter, Fraunces, Playfair Display,
 * Space Grotesk...). The seed shows three of them, so two products rarely get the same three.
 */
export const typeCatalog: Record<(typeof typeCategories)[number], readonly string[]> = {
  Serif: [
    "Newsreader", "Literata", "Source Serif 4", "Spectral", "Cormorant Garamond", "EB Garamond",
    "Libre Caslon Text", "Crimson Pro", "Young Serif", "Gloock", "Bodoni Moda", "Instrument Serif",
  ],
  "Grotesk or neo-grotesk sans": [
    "Archivo", "Schibsted Grotesk", "Hanken Grotesk", "Public Sans", "Familjen Grotesk", "Bricolage Grotesque",
    "Work Sans", "Instrument Sans", "Onest", "Golos Text", "Funnel Display", "Host Grotesk",
  ],
  "Condensed or compressed display sans": [
    "Oswald", "Barlow Condensed", "Big Shoulders Display", "Antonio", "Bebas Neue", "Anton",
    "Saira Condensed", "Sofia Sans Condensed", "Fjalla One", "League Gothic", "Pathway Extreme", "Archivo Narrow",
  ],
  "Slab serif or monospace": [
    "Zilla Slab", "Roboto Slab", "Arvo", "Bitter", "Josefin Slab", "Aleo",
    "IBM Plex Mono", "DM Mono", "Space Mono", "JetBrains Mono", "Martian Mono", "Red Hat Mono",
  ],
  "Rounded, humanist or expressive display face": [
    "Nunito", "Baloo 2", "Fredoka", "Quicksand", "Rubik", "Lexend",
    "Unbounded", "Syne", "Righteous", "Sora", "Shrikhand", "Gluten",
  ],
};

export interface Seed {
  total: number;
  source: (typeof conceptSources)[number];
  ground: (typeof grounds)[number];
  type: (typeof typeCategories)[number];
  /** Hue (0-359) the ground is built on: a pale tint, a deep shade or a saturated field of it. */
  hue: number;
  /** Three display face candidates from the type catalog. */
  fonts: string[];
  /** Composition for the first direction, from references/layout.md. */
  composition: (typeof compositions)[number];
  /** Two style vocabularies to blend: the first lends its logic, the second its moves. */
  vocabularies: [(typeof styleVocabularies)[number], (typeof styleVocabularies)[number]];
}

/**
 * Logic = S mod 14; moves = (logic + 1 + ((S ÷ 14, rounded down) mod 13)) mod 14.
 * Never the same vocabulary twice, and every ordered pair appears once in 182 consecutive totals.
 */
export function seedVocabularies(total: number): Seed["vocabularies"] {
  const n = styleVocabularies.length;
  const logic = total % n;
  const moves = (logic + 1 + (Math.floor(total / n) % (n - 1))) % n;
  return [styleVocabularies[logic]!, styleVocabularies[moves]!];
}

/** (S × 37) mod 360, moved 60° on when it lands in the violet band AI interfaces overuse. */
export function seedHue(total: number): number {
  const hue = (total * 37) % 360;
  return hue >= 250 && hue < 290 ? hue + 60 : hue;
}

/** Plain-language name for a hue, so the agent does not have to picture 258°. */
export function hueName(hue: number): string {
  const names: Array<[number, string]> = [
    [15, "red"], [40, "orange"], [65, "yellow"], [95, "yellow-green"], [150, "green"], [185, "teal"],
    [215, "cyan-blue"], [250, "blue"], [285, "violet"], [320, "magenta"], [345, "pink"], [360, "red"],
  ];
  return names.find(([max]) => hue < max)?.[1] ?? "red";
}

/** One line that says what the seed total is and how it was reached. */
export function explainTotal(name: string, total: number): string {
  return `${total}  (letters of "${name}" by alphabet position, a=1 to z=26, added up; each line below is picked from this number)`;
}

/** The Design DNA seed: alphabet positions of the name's letters, summed (accents folded). */
export function computeSeed(name: string): Seed {
  const letters = name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const total = [...letters].reduce((sum, c) => sum + c.charCodeAt(0) - 96, 0);
  const type = typeCategories[total % 5]!;
  const catalog = typeCatalog[type];
  const start = Math.floor(total / 5) % catalog.length;
  return {
    total,
    source: conceptSources[total % 7]!,
    ground: grounds[total % 3]!,
    type,
    hue: seedHue(total),
    fonts: [0, 1, 2].map((i) => catalog[(start + i * 5) % catalog.length]!),
    composition: compositions[Math.floor(total / 7) % compositions.length]!,
    vocabularies: seedVocabularies(total),
  };
}
