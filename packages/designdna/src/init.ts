import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SKILL_NAME = "design-dna";

/**
 * Where each agent loads project skills from.
 * `.agents/skills` is the shared location read by Codex, Cursor and Gemini CLI.
 */
export const agentSkillDirs = {
  claude: ".claude/skills",
  codex: ".agents/skills",
  cursor: ".agents/skills",
  gemini: ".agents/skills",
} as const;

export type Agent = keyof typeof agentSkillDirs;
export const agents = Object.keys(agentSkillDirs) as Agent[];

export function isAgent(value: string): value is Agent {
  return value in agentSkillDirs;
}

/** Locate the bundled skill: next to dist/ when installed, or in the repo during development. */
export function findSkillSource(): string {
  const candidates = [
    new URL("../skill", import.meta.url),
    new URL("../../../skills/design-dna", import.meta.url),
  ].map((u) => fileURLToPath(u));
  const found = candidates.find((dir) => existsSync(join(dir, "SKILL.md")));
  if (!found) throw new Error("Could not find the bundled design-dna skill");
  return found;
}

export interface InitOptions {
  projectDir: string;
  agents: Agent[];
  force?: boolean;
  source?: string;
}

export interface InitResult {
  installed: string[];
  skipped: string[];
}

export function initSkill(options: InitOptions): InitResult {
  const source = options.source ?? findSkillSource();
  const root = resolve(options.projectDir);
  const dirs = [...new Set(options.agents.map((a) => agentSkillDirs[a]))];
  const result: InitResult = { installed: [], skipped: [] };

  for (const dir of dirs) {
    const target = join(root, dir, SKILL_NAME);
    const relative = join(dir, SKILL_NAME);
    if (existsSync(target) && !options.force) {
      result.skipped.push(relative);
      continue;
    }
    mkdirSync(join(root, dir), { recursive: true });
    cpSync(source, target, { recursive: true, force: true });
    result.installed.push(relative);
  }
  return result;
}
