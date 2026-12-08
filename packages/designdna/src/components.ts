import type { ComponentGuideline, DesignDna } from "./schema.js";
import { contrastRatio } from "./contrast.js";

/**
 * Components to fall back on when the DNA has no `components` section: the three almost
 * every product needs, derived from the color roles.
 */
export function defaultComponents(dna: DesignDna): Record<string, ComponentGuideline> {
  const { roles, palette } = dna.color;
  const hex = (ref: string) => palette[ref]!.value;
  const onAccent = [roles.background, roles.text, roles.surface].reduce((best, ref) =>
    contrastRatio(hex(ref), hex(roles.accent)) > contrastRatio(hex(best), hex(roles.accent)) ? ref : best,
  );
  const radius = dna.layout.radius ? `${dna.layout.radius} corners` : "the DNA corner radius";
  return {
    "primary-button": {
      kind: "button",
      purpose: "The one main action on a screen.",
      look: `Accent fill with high-contrast text, ${radius}, body font at a heavier weight.`,
      fill: roles.accent,
      text: onAccent,
      states: {
        hover: "Shift the fill slightly toward the text color; no movement or glow.",
        focus: `A visible 2px outline in ${roles.text}, offset from the edge.`,
        disabled: `Muted text (${roles.muted}) on the surface color, no pointer.`,
      },
    },
    "text-input": {
      kind: "input",
      look: `Surface fill, text color, a 1px border in the muted color, ${radius}. Label above, never only a placeholder.`,
      fill: roles.surface,
      text: roles.text,
      border: roles.muted,
      states: {
        focus: `Border and 2px outline in ${roles.accent}.`,
        error: "Message under the field in words, not only a red border.",
      },
    },
    card: {
      kind: "container",
      look: `Surface fill on the page background, ${radius}. Only when grouping helps; not every section is a card.`,
      fill: roles.surface,
      text: roles.text,
    },
  };
}

const cssVar = (ref: string) => `var(--color-${ref})`;

/** Markdown component guidelines for humans and agents, built from design-dna.md. */
export function renderComponentGuide(dna: DesignDna): string {
  const own = dna.components && Object.keys(dna.components).length > 0;
  const components = own ? dna.components! : defaultComponents(dna);
  const { palette } = dna.color;
  const lines = [
    `# ${dna.product.name} component guidelines`,
    "",
    `Direction: **${dna.direction.name}**. ${dna.direction.concept.trim()}`,
    "",
  ];
  if (!own) {
    lines.push(
      "> This DNA has no `components` section, so these are starting points derived from the",
      "> color roles. Add a `components` section to design-dna.md to make them specific to the product.",
      "",
    );
  }
  lines.push(
    "## Shared rules",
    "",
    `- Headings: ${dna.typography.display.family} (\`var(--font-display)\`). Body and controls: ${dna.typography.body.family} (\`var(--font-body)\`).`,
    `- Corners: ${dna.layout.radius ?? "not set in the DNA"}. Density: ${dna.layout.density}.`,
    "- Use the generated tokens (`designdna tokens`), never raw hex values or font names.",
    "- Every interactive component has a visible focus state and works at 360px wide.",
    "",
  );

  for (const [name, c] of Object.entries(components)) {
    lines.push(`## ${name}${c.kind ? ` (${c.kind})` : ""}`, "");
    if (c.purpose) lines.push(c.purpose.trim(), "");
    lines.push(c.look.trim(), "");
    const colors = (["fill", "text", "border"] as const).filter((k) => c[k]);
    if (colors.length) {
      lines.push("| Part | Color | Token |", "|---|---|---|");
      for (const k of colors) {
        const ref = c[k]!;
        lines.push(`| ${k} | ${ref} \`${palette[ref]?.value ?? "?"}\` | \`${cssVar(ref)}\` |`);
      }
      lines.push("");
      if (c.fill && c.text && palette[c.fill] && palette[c.text]) {
        const ratio = contrastRatio(palette[c.text]!.value, palette[c.fill]!.value);
        lines.push(`Text contrast: ${ratio.toFixed(2)}:1${ratio < 4.5 ? " (below WCAG AA 4.5:1)" : ""}.`, "");
      }
    }
    if (c.states && Object.keys(c.states).length) {
      lines.push("States:", "");
      for (const [state, how] of Object.entries(c.states)) lines.push(`- **${state}**: ${how}`);
      lines.push("");
    }
    if (c.do?.length) {
      lines.push("Do:", "");
      for (const d of c.do) lines.push(`- ${d}`);
      lines.push("");
    }
    if (c.avoid?.length) {
      lines.push("Avoid:", "");
      for (const a of c.avoid) lines.push(`- ${a}`);
      lines.push("");
    }
  }

  lines.push("## Product-wide", "", "Signature moves to carry into components:", "");
  for (const s of dna.signatures) lines.push(`- ${s}`);
  lines.push("", "Never:", "");
  for (const a of dna.avoid) lines.push(`- ${a}`);
  return `${lines.join("\n")}\n`;
}
