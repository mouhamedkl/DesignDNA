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

export const colorRoleNames = [
  "background",
  "surface",
  "text",
  "muted",
  "accent",
] as const;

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
    }),
    direction: z.object({
      name: nonEmpty,
      concept: nonEmpty,
      references: z.array(nonEmpty).optional(),
      seed: z
        .object({
          total: z.number().int().nonnegative(),
          source: nonEmpty,
          ground: nonEmpty,
          type: nonEmpty,
        })
        .optional(),
      explored: z
        .array(z.object({ name: nonEmpty, reason: nonEmpty }))
        .min(1, "Record at least one alternative direction you explored and why it lost")
        .optional(),
    }),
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
      grid: nonEmpty,
      density: z.enum(["compact", "balanced", "airy"]),
      radius: z.string().optional(),
      spacing: z
        .object({
          base: z.number().positive(),
          scale: z.array(z.number().nonnegative()).min(3),
        })
        .optional(),
    }),
    motion: z
      .object({
        style: nonEmpty,
        durationMs: z.number().nonnegative().optional(),
      })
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
  });

export type DesignDna = z.infer<typeof designDnaSchema>;
