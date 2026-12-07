export const conceptSources = [
  "Materials",
  "Rituals and time of use",
  "Motion and machines",
  "Sound and screen",
  "Nature and light",
  "Place and culture",
  "Printed artifacts of the domain",
] as const;
export const grounds = ["Light", "Dark", "Color field"] as const;
export const typeCategories = [
  "Serif",
  "Grotesk or neo-grotesk sans",
  "Condensed or compressed display sans",
  "Slab serif or monospace",
  "Rounded, humanist or expressive display face",
] as const;

export interface Seed {
  total: number;
  source: (typeof conceptSources)[number];
  ground: (typeof grounds)[number];
  type: (typeof typeCategories)[number];
}

/** The Design DNA seed: alphabet positions of the name's letters, summed (accents folded). */
export function computeSeed(name: string): Seed {
  const letters = name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const total = [...letters].reduce((sum, c) => sum + c.charCodeAt(0) - 96, 0);
  return {
    total,
    source: conceptSources[total % 7]!,
    ground: grounds[total % 3]!,
    type: typeCategories[total % 5]!,
  };
}
