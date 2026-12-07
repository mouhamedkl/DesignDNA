import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { findSkillSource, initSkill } from "../src/init.js";
import { run } from "../src/cli.js";

const project = () => mkdtempSync(join(tmpdir(), "dna-init-"));
const sink = () => {
  let text = "";
  return { write: (s: string) => (text += s), text: () => text };
};

describe("initSkill", () => {
  it("finds the skill source", () => {
    expect(existsSync(join(findSkillSource(), "SKILL.md"))).toBe(true);
  });

  it("installs into .claude/skills and the shared .agents/skills once", () => {
    const dir = project();
    const result = initSkill({ projectDir: dir, agents: ["claude", "codex", "cursor", "gemini"] });
    expect(result.installed.sort()).toEqual([
      join(".agents/skills", "design-dna"),
      join(".claude/skills", "design-dna"),
    ]);
    for (const base of [".claude/skills", ".agents/skills"]) {
      expect(existsSync(join(dir, base, "design-dna", "SKILL.md"))).toBe(true);
      expect(existsSync(join(dir, base, "design-dna", "references", "format.md"))).toBe(true);
    }
  });

  it("does not overwrite an existing skill without force", () => {
    const dir = project();
    initSkill({ projectDir: dir, agents: ["claude"] });
    const skill = join(dir, ".claude/skills/design-dna/SKILL.md");
    writeFileSync(skill, "custom");

    expect(initSkill({ projectDir: dir, agents: ["claude"] }).skipped).toHaveLength(1);
    expect(readFileSync(skill, "utf8")).toBe("custom");

    expect(initSkill({ projectDir: dir, agents: ["claude"], force: true }).installed).toHaveLength(1);
    expect(readFileSync(skill, "utf8")).not.toBe("custom");
  });
});

describe("designdna init", () => {
  it("installs for a single agent", async () => {
    const dir = project();
    const out = sink();
    expect(await run(["init", dir, "--agent", "claude"], out, out)).toBe(0);
    expect(out.text()).toContain("installed");
    expect(existsSync(join(dir, ".claude/skills/design-dna/SKILL.md"))).toBe(true);
    expect(existsSync(join(dir, ".agents"))).toBe(false);
  });

  it("accepts comma-separated agents", async () => {
    const dir = project();
    const out = sink();
    expect(await run(["init", dir, "--agent", "cursor,gemini"], out, out)).toBe(0);
    expect(existsSync(join(dir, ".agents/skills/design-dna/SKILL.md"))).toBe(true);
    expect(existsSync(join(dir, ".claude"))).toBe(false);
  });

  it("rejects unknown agents", async () => {
    const out = sink();
    expect(await run(["init", project(), "--agent", "vim"], out, out)).toBe(1);
    expect(out.text()).toMatch(/Unknown agent/);
  });
});
