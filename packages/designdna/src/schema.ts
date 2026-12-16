import { z } from "zod";

const nonEmpty = z.string().trim().min(1);
const hexColor = z
  .string()
  .regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Expected a hex color like #1a1a1a");

export const fontSchema = z.object({
  family: nonEmpty,
  fallback: z.string().optional(),
  weights: z.array(z.number().int().min(100).max(900)).min(1).optional(),
  usage: z.string().optional(),
});

const paletteRef = z.string().regex(/^[a-z][a-z0-9-]*$/, "Use a color.palette name");

export const componentSchema = z.object({
  /** What kind of element this is: button, input, card, nav, table, badge... */
  kind: z.string().optional(),
  /** Where the product uses it. */
  purpose: z.string().optional(),
  /** How it looks, in one or two sentences an implementer can follow. */
  look: nonEmpty,
  fill: paletteRef.optional(),
  text: paletteRef.optional(),
  border: paletteRef.optional(),
  /** How it changes: hover, focus, active, disabled, error, loading, empty... */
  states: z.record(z.string(), nonEmpty).optional(),
  do: z.array(nonEmpty).optional(),
  avoid: z.array(nonEmpty).optional(),
});

export const colorRoleNames = [
  "background",
  "surface",
  "text",
  "muted",
  "accent",
] as const;

export const densities = ["compact", "balanced", "airy"] as const;

/** Navigation patterns, in the same order as "Navigation" in references/layout.md. */
export const navPatterns = [
  "top-bar",
  "sidebar",
  "icon-rail",
  "bottom-tabs",
  "menu",
  "index",
  "command",
  "corners",
  "none",
] as const;

/** How wide a section runs, from edge to edge down to a reading column. */
export const sectionWidths = ["full", "wide", "text", "narrow", "offset"] as const;

/** A structured column grid. Sizes are in px. */
export const gridSpec = z.object({
  columns: z.number().int().min(1).max(24),
  gutter: z.number().nonnegative(),
  /** Space between the viewport edge and the content. */
  margin: z.number().nonnegative(),
  /** Widest the content gets; beyond it the margins grow. */
  maxWidth: z.number().positive().optional(),
  /** Baseline grid unit for vertical rhythm, if any. */
  baseline: z.number().positive().optional(),
  /** The grid on phones (up to 600px). */
  mobile: z
    .object({
      columns: z.number().int().min(1).max(12),
      gutter: z.number().nonnegative().optional(),
      margin: z.number().nonnegative().optional(),
    })
    .optional(),
  notes: z.string().optional(),
});

export const frequencies = ["once", "occasional", "weekly", "daily", "all-day"] as const;
export const expertiseLevels = ["newcomer", "mixed", "expert"] as const;

export const designDnaSchema = z
  .object({
    version: z.literal(1),
    product: z.object({
      name: nonEmpty,
      summary: nonEmpty,
      audience: z.array(nonEmpty).min(1),
      personality: z
        .array(nonEmpty)
        .min(2, "Give at least 2 personality traits")
        .max(5, "Keep personality to at most 5 traits"),
      /** What kind of product this is, in plain words: "B2B accounting workspace", "single-shop store". */
      type: nonEmpty.optional(),
      /** How often a typical user comes back. Drives density more than the industry does. */
      frequency: z.enum(frequencies).optional(),
      /** How much the typical user already knows about the domain and the product. */
      expertise: z.enum(expertiseLevels).optional(),
      /** The 2 to 5 things users come to do, as steps. */
      journeys: z
        .array(
          z.object({
            name: z.string().regex(/^[a-z][a-z0-9-]*$/, "Journey names must be kebab-case"),
            user: nonEmpty.optional(),
            goal: nonEmpty,
            steps: z.array(nonEmpty).min(2, "A journey has at least 2 steps"),
          }),
        )
        .min(1)
        .optional(),
    }),
    /** The pages (or screens) this design covers, each with one job. */
    pages: z
      .array(
        z.object({
          name: nonEmpty,
          goal: nonEmpty,
          /** The one thing on this page users came for (see references/layout.md). */
          primary: nonEmpty,
          density: z.enum(densities),
          /** Journeys (by name) that pass through this page. */
          journeys: z.array(nonEmpty).optional(),
          /** What must be visible without scrolling, most important first. */
          show: z.array(nonEmpty).optional(),
          /** The one main action, if any. */
          action: nonEmpty.optional(),
          /** The page's sections, top to bottom, each with its own density and width. */
          sections: z
            .array(
              z.object({
                name: nonEmpty,
                density: z.enum(densities),
                width: z.enum(sectionWidths).optional(),
                /** Space above the section, in px; ideally from layout.spacing.section. */
                space: z.number().nonnegative().optional(),
              }),
            )
            .min(1)
            .optional(),
        }),
      )
      .min(1)
      .optional(),
    direction: z.object({
      name: nonEmpty,
      concept: nonEmpty,
      references: z.array(nonEmpty).optional(),
      seed: z
        .object({
          total: z.number().int().nonnegative(),
          source: nonEmpty,
          ground: nonEmpty,
          hue: z.number().int().min(0).max(359).optional(),
          type: nonEmpty,
          font: z.string().optional(),
          composition: z.string().optional(),
          /** The two style vocabularies the seed gives to blend: [logic, moves]. */
          vocabularies: z.array(nonEmpty).length(2).optional(),
        })
        .optional(),
      /** The new style this direction invents by blending vocabularies (references/styles.md). */
      style: z
        .object({
          /** The new style's own name, in the product's words; never a vocabulary's name. */
          name: nonEmpty,
          blend: z
            .array(
              z.object({
                /** A vocabulary from references/styles.md, or one invented from the product's world. */
                vocabulary: nonEmpty,
                /** What was borrowed: its logic, or specific moves, as translated for this product. */
                takes: z.array(nonEmpty).min(1, "Say what this direction takes from the vocabulary"),
                invented: z.boolean().optional(),
              }),
            )
            .min(1),
          /** Rules this style adds that none of its vocabularies has. */
          rules: z.array(nonEmpty).optional(),
        })
        .optional(),
      explored: z
        .array(z.object({ name: nonEmpty, reason: nonEmpty }))
        .min(1, "Record at least one alternative direction you explored and why it lost")
        .optional(),
    }),
    research: z
      .object({
        references: z
          .array(
            z.object({
              url: z.string().url("Give the reference's full URL"),
              takeaway: nonEmpty,
              outside: z.boolean().optional(),
            }),
          )
          .min(1, "List at least one reference you studied"),
        conventions: z.array(nonEmpty).optional(),
      })
      .optional(),
    typography: z.object({
      display: fontSchema,
      body: fontSchema,
      mono: fontSchema.optional(),
      scale: z.object({
        base: z.number().min(10).max(24),
        ratio: z.number().min(1.05).max(2),
      }),
    }),
    color: z.object({
      mode: z.enum(["light", "dark", "both"]),
      palette: z.record(
        z.string().regex(/^[a-z][a-z0-9-]*$/, "Palette names must be kebab-case"),
        z.object({ value: hexColor, role: z.string().optional() }),
      ),
      roles: z
        .object(
          Object.fromEntries(colorRoleNames.map((r) => [r, nonEmpty])) as Record<
            (typeof colorRoleNames)[number],
            typeof nonEmpty
          >,
        )
        .catchall(nonEmpty),
    }),
    layout: z.object({
      /** First-screen and page composition, e.g. "Index" (see the skill's references/layout.md). */
      composition: z.string().optional(),
      /** A structured grid (columns, gutter, margin...), or a sentence in older files. */
      grid: z.union([nonEmpty, gridSpec]),
      density: z.enum(densities),
      radius: z.string().optional(),
      spacing: z
        .object({
          base: z.number().positive(),
          /** Every spacing value the product uses, smallest first, in px. */
          scale: z.array(z.number().nonnegative()).min(3),
          /** The gaps between page sections, in px, from the scale: at least two, for rhythm. */
          section: z.array(z.number().nonnegative()).min(1).optional(),
        })
        .optional(),
      navigation: z
        .object({
          pattern: z.enum(navPatterns),
          /** The pattern on phones, when it differs. */
          mobile: z.enum(navPatterns).optional(),
          /** The top-level destinations, in order. */
          items: z.array(nonEmpty).optional(),
          /** Whether it stays in view while scrolling. */
          sticky: z.boolean().optional(),
          notes: z.string().optional(),
        })
        .optional(),
    }),
    motion: z
      .object({
        style: nonEmpty,
        durationMs: z.number().nonnegative().optional(),
      })
      .optional(),
    components: z
      .record(z.string().regex(/^[a-z][a-z0-9-]*$/, "Component names must be kebab-case"), componentSchema)
      .optional(),
    signatures: z
      .array(nonEmpty)
      .min(1, "List at least one signature move that makes this product recognizable"),
    avoid: z.array(nonEmpty).min(1, "List at least one generic pattern this product avoids"),
  })
  .superRefine((dna, ctx) => {
    for (const [role, ref] of Object.entries(dna.color.roles)) {
      if (!(ref in dna.color.palette)) {
        ctx.addIssue({
          code: "custom",
          path: ["color", "roles", role],
          message: `Color role "${role}" points to "${ref}", which is not in color.palette`,
        });
      }
    }
    const journeys = new Set((dna.product.journeys ?? []).map((j) => j.name));
    for (const [i, page] of (dna.pages ?? []).entries()) {
      for (const [k, j] of (page.journeys ?? []).entries()) {
        if (!journeys.has(j)) {
          ctx.addIssue({
            code: "custom",
            path: ["pages", i, "journeys", k],
            message: `Page "${page.name}" names journey "${j}", which is not in product.journeys`,
          });
        }
      }
    }
    for (const [name, component] of Object.entries(dna.components ?? {})) {
      for (const key of ["fill", "text", "border"] as const) {
        const ref = component[key];
        if (ref && !(ref in dna.color.palette)) {
          ctx.addIssue({
            code: "custom",
            path: ["components", name, key],
            message: `Component "${name}" uses "${ref}" as ${key}, which is not in color.palette`,
          });
        }
      }
    }
  });

export type DesignDna = z.infer<typeof designDnaSchema>;
export type GridSpec = z.infer<typeof gridSpec>;
export type NavPattern = (typeof navPatterns)[number];
export type ComponentGuideline = z.infer<typeof componentSchema>;
