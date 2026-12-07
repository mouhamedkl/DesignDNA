import { parse as parseYaml } from "yaml";

export interface Frontmatter {
  data: unknown;
  body: string;
}

const FRONTMATTER = /^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/** Split a Markdown file into its YAML frontmatter and body. */
export function parseFrontmatter(source: string): Frontmatter {
  const match = FRONTMATTER.exec(source);
  if (!match) {
    throw new Error("Missing YAML frontmatter: the file must start with a --- block");
  }
  return { data: parseYaml(match[1] ?? ""), body: match[2] ?? "" };
}
