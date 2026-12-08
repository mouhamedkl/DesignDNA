import { readdir, readFile, stat } from "node:fs/promises";
import { basename, extname, join, relative } from "node:path";

/** What an existing project already decided about its UI. */
export interface ProjectDesign {
  root: string;
  packages: string[];
  frameworks: string[];
  styling: string[];
  componentLibraries: string[];
  iconLibraries: string[];
  fonts: Array<{ family: string; source: string }>;
  /** Named colors from Tailwind config, CSS custom properties or @theme blocks. */
  namedColors: Array<{ name: string; value: string; source: string }>;
  /** Hex colors used anywhere in styles or components, most frequent first. */
  frequentColors: Array<{ value: string; count: number }>;
  darkMode: boolean;
  rtl: boolean;
  notes: string[];
}

const SKIP_DIRS = new Set([
  "node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit", ".output",
  "out", "coverage", ".turbo", ".vercel", "vendor", "public", "storybook-static",
]);
const SOURCE_EXT = new Set([".css", ".scss", ".sass", ".less", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".vue", ".svelte", ".astro", ".html"]);
const MAX_FILES = 4000;
const MAX_BYTES = 400_000;

const FRAMEWORKS: Record<string, string> = {
  next: "Next.js", nuxt: "Nuxt", "@remix-run/react": "Remix", "@sveltejs/kit": "SvelteKit",
  svelte: "Svelte", astro: "Astro", vue: "Vue", "@angular/core": "Angular", "solid-js": "Solid",
  react: "React", "react-native": "React Native", gatsby: "Gatsby", vite: "Vite",
};
const STYLING: Record<string, string> = {
  tailwindcss: "Tailwind CSS", "styled-components": "styled-components", "@emotion/react": "Emotion",
  "@vanilla-extract/css": "vanilla-extract", sass: "Sass", "@pandacss/dev": "Panda CSS",
  "@stitches/react": "Stitches", unocss: "UnoCSS", "class-variance-authority": "class-variance-authority (cva)",
};
const COMPONENT_LIBS: Record<string, string> = {
  "@mui/material": "Material UI", "@chakra-ui/react": "Chakra UI", antd: "Ant Design",
  "@mantine/core": "Mantine", "@headlessui/react": "Headless UI", daisyui: "daisyUI",
  bootstrap: "Bootstrap", "react-bootstrap": "React Bootstrap", "@nextui-org/react": "NextUI",
  "@heroui/react": "HeroUI", "@ark-ui/react": "Ark UI", vuetify: "Vuetify", "primevue": "PrimeVue",
  "@radix-ui/themes": "Radix Themes", "@ariakit/react": "Ariakit", "react-aria-components": "React Aria",
};
const ICONS: Record<string, string> = {
  "lucide-react": "Lucide", "@heroicons/react": "Heroicons", "react-icons": "react-icons",
  "@phosphor-icons/react": "Phosphor", "@tabler/icons-react": "Tabler Icons",
  "@fortawesome/fontawesome-svg-core": "Font Awesome", "@mui/icons-material": "Material Icons",
  "@radix-ui/react-icons": "Radix Icons",
};

async function walk(dir: string, out: string[]): Promise<void> {
  if (out.length >= MAX_FILES) return;
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (out.length >= MAX_FILES) return;
    if (e.name.startsWith(".") && e.name !== ".storybook") continue;
    const path = join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) await walk(path, out);
    } else if (e.name === "package.json" || e.name === "components.json" || SOURCE_EXT.has(extname(e.name))) {
      out.push(path);
    }
  }
}

async function readSmall(path: string): Promise<string | undefined> {
  try {
    if ((await stat(path)).size > MAX_BYTES) return undefined;
    return await readFile(path, "utf8");
  } catch {
    return undefined;
  }
}

const normHex = (hex: string) => {
  let h = hex.toLowerCase();
  if (h.length === 4) h = `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
  return h.slice(0, 7);
};

function addUnique<T>(list: T[], item: T, key: (t: T) => string) {
  if (!list.some((x) => key(x) === key(item))) list.push(item);
}

/** Scan a project folder for the design decisions it has already made. */
export async function detectProject(root: string): Promise<ProjectDesign> {
  const files: string[] = [];
  await walk(root, files);
  const deps = new Set<string>();
  const result: ProjectDesign = {
    root, packages: [], frameworks: [], styling: [], componentLibraries: [], iconLibraries: [],
    fonts: [], namedColors: [], frequentColors: [], darkMode: false, rtl: false, notes: [],
  };
  const hexCounts = new Map<string, number>();

  for (const file of files) {
    const rel = relative(root, file) || basename(file);
    const text = await readSmall(file);
    if (text === undefined) continue;
    const name = basename(file);

    if (name === "package.json") {
      try {
        const pkg = JSON.parse(text) as { name?: string; dependencies?: object; devDependencies?: object };
        if (pkg.name) result.packages.push(pkg.name);
        for (const d of [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})]) deps.add(d);
      } catch {
        /* ignore invalid package.json */
      }
      continue;
    }
    if (name === "components.json" && /"(style|tailwind|aliases)"/.test(text)) {
      addUnique(result.componentLibraries, "shadcn/ui", (x) => x);
      continue;
    }

    // Fonts
    for (const m of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g)) {
      for (const f of (m[1] ?? "").split(",")) {
        const family = f.trim().split(/\s+as\s+/)[0]?.replace(/_/g, " ");
        if (family) addUnique(result.fonts, { family, source: `next/font (${rel})` }, (x) => x.family);
      }
    }
    for (const m of text.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s)]+)/g)) {
      for (const fam of (m[1] ?? "").matchAll(/family=([^:&]+)/g)) {
        addUnique(result.fonts, { family: decodeURIComponent(fam[1] ?? "").replace(/\+/g, " "), source: `Google Fonts link (${rel})` }, (x) => x.family);
      }
    }
    if (/\.(s?css|less|sass)$/.test(name)) {
      for (const m of text.matchAll(/font-family\s*:\s*([^;}{]+)/g)) {
        const first = (m[1] ?? "").split(",")[0]?.trim().replace(/^["']|["']$/g, "");
        if (first && !first.startsWith("var(") && !/^(inherit|initial|system-ui|sans-serif|serif|monospace)$/i.test(first)) {
          addUnique(result.fonts, { family: first, source: `CSS (${rel})` }, (x) => x.family);
        }
      }
      for (const m of text.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8}|oklch\([^)]+\)|hsl\([^)]+\)|rgb\([^)]+\)|[\d.]+\s+[\d.]+%\s+[\d.]+%)\s*;/g)) {
        addUnique(result.namedColors, { name: m[1]!, value: m[2]!, source: `CSS variable (${rel})` }, (x) => x.name);
      }
      if (/@import\s+["']tailwindcss["']/.test(text)) addUnique(result.styling, "Tailwind CSS v4 (CSS config)", (x) => x);
      if (/\.dark\b|prefers-color-scheme:\s*dark/.test(text)) result.darkMode = true;
    }
    if (/^tailwind\.config\.(t|j|cj|mj)s$/.test(name)) {
      addUnique(result.styling, "Tailwind CSS (JS config)", (x) => x);
      for (const m of text.matchAll(/["']?([\w-]+)["']?\s*:\s*\{[^{}]*?DEFAULT\s*:\s*["'](#[0-9a-fA-F]{3,8})["']/g)) {
        addUnique(result.namedColors, { name: m[1]!, value: normHex(m[2]!), source: `Tailwind config (${rel})` }, (x) => x.name);
      }
      for (const m of text.matchAll(/["']?([a-zA-Z][\w-]*)["']?\s*:\s*["'](#[0-9a-fA-F]{3,8})["']/g)) {
        if (m[1] === "DEFAULT") continue;
        addUnique(result.namedColors, { name: m[1]!, value: normHex(m[2]!), source: `Tailwind config (${rel})` }, (x) => x.name);
      }
      if (/darkMode/.test(text)) result.darkMode = true;
    }
    if (/\bdir=["'{]|\[dir=["']?rtl|\brtl\b/.test(text)) result.rtl = true;

    for (const m of text.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)) {
      const hex = normHex(m[0]);
      hexCounts.set(hex, (hexCounts.get(hex) ?? 0) + 1);
    }
  }

  for (const [dep, label] of Object.entries(FRAMEWORKS)) if (deps.has(dep)) result.frameworks.push(label);
  for (const [dep, label] of Object.entries(STYLING)) {
    if (!deps.has(dep)) continue;
    if (dep === "tailwindcss" && result.styling.some((x) => x.startsWith("Tailwind"))) continue;
    addUnique(result.styling, label, (x) => x);
  }
  for (const [dep, label] of Object.entries(COMPONENT_LIBS)) if (deps.has(dep)) addUnique(result.componentLibraries, label, (x) => x);
  for (const [dep, label] of Object.entries(ICONS)) if (deps.has(dep)) result.iconLibraries.push(label);
  if ([...deps].some((d) => d.startsWith("@radix-ui/react-"))) addUnique(result.componentLibraries, "Radix UI primitives", (x) => x);
  for (const d of deps) {
    if (d.startsWith("@fontsource/") || d.startsWith("@fontsource-variable/")) {
      const family = d.split("/")[1]!.split("-").map((w) => w[0]!.toUpperCase() + w.slice(1)).join(" ");
      addUnique(result.fonts, { family, source: `npm ${d}` }, (x) => x.family);
    }
  }
  if (deps.has("next-intl") || deps.has("react-i18next") || deps.has("vue-i18n") || deps.has("i18next")) {
    result.notes.push("The project is internationalised: typography must cover every shipped language.");
  }
  if (result.componentLibraries.includes("shadcn/ui")) {
    result.notes.push("shadcn/ui reads CSS variables (--background, --primary, ...): use `designdna tokens --format shadcn`.");
  }

  result.frequentColors = [...hexCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([value, count]) => ({ value, count }));
  return result;
}

const list = (xs: string[]) => (xs.length ? xs.join(", ") : "none found");

/** Render detection results as Markdown for the agent and the user. */
export function renderDetection(d: ProjectDesign): string {
  const lines = [
    "# Existing design decisions",
    "",
    `- **Framework:** ${list(d.frameworks)}`,
    `- **Styling:** ${list(d.styling)}`,
    `- **Component libraries:** ${list(d.componentLibraries)}`,
    `- **Icons:** ${list(d.iconLibraries)}`,
    `- **Fonts:** ${d.fonts.length ? d.fonts.map((f) => `${f.family} (${f.source})`).join("; ") : "none found"}`,
    `- **Dark mode:** ${d.darkMode ? "yes" : "not found"}`,
    `- **Right-to-left support:** ${d.rtl ? "yes" : "not found"}`,
    "",
  ];
  if (d.namedColors.length) {
    lines.push("## Named colors", "", "| Name | Value | Where |", "|---|---|---|");
    for (const c of d.namedColors.slice(0, 40)) lines.push(`| ${c.name} | \`${c.value}\` | ${c.source} |`);
    lines.push("");
  }
  if (d.frequentColors.length) {
    lines.push("## Most used hex colors", "", d.frequentColors.map((c) => `\`${c.value}\` x${c.count}`).join(", "), "");
  }
  if (d.notes.length) {
    lines.push("## Notes", "", ...d.notes.map((n) => `- ${n}`), "");
  }
  lines.push(
    "Treat component libraries, i18n and accessibility features as fixed. Fonts and colors are",
    "open unless the user says they are brand decisions. Restyle the existing components through",
    "tokens instead of replacing them.",
    "",
  );
  return lines.join("\n");
}
