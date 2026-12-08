import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Writable } from "node:stream";
import { describe, expect, it } from "vitest";
import { run } from "../src/cli.js";

const example = fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url));

function capture() {
  let text = "";
  const stream = new Writable({
    write(chunk, _enc, cb) {
      text += chunk.toString();
      cb();
    },
  });
  return { stream: stream, text: () => text };
}

describe("designdna CLI", () => {
  it("passes a valid file", async () => {
    const out = capture();
    expect(await run(["validate", example], out.stream, out.stream)).toBe(0);
    expect(out.text()).toContain("✓");
  });

  it("fails an invalid file and prints the error path", async () => {
    const dir = mkdtempSync(join(tmpdir(), "dna-"));
    const file = join(dir, "design-dna.md");
    writeFileSync(file, "---\nversion: 1\n---\n");
    const out = capture();
    expect(await run(["validate", file], out.stream, out.stream)).toBe(1);
    expect(out.text()).toMatch(/error\s+product/);
  });

  it("fails on warnings with --strict", async () => {
    const dir = mkdtempSync(join(tmpdir(), "dna-"));
    const file = join(dir, "design-dna.md");
    const { readFileSync } = await import("node:fs");
    writeFileSync(file, readFileSync(example, "utf8").replace("## Rationale", "## Notes"));
    const out = capture();
    expect(await run(["validate", file], out.stream, out.stream)).toBe(0);
    expect(await run(["validate", "--strict", file], out.stream, out.stream)).toBe(1);
  });

  it("rejects unknown commands", async () => {
    const out = capture();
    expect(await run(["build"], out.stream, out.stream)).toBe(1);
  });
});

describe("designdna inspect --viewports", () => {
  it("rejects an unknown viewport name", async () => {
    const out = capture();
    expect(await run(["inspect", "http://localhost:1", "--viewports", "mobile,phablet"], out.stream, out.stream)).toBe(1);
    expect(out.text()).toContain('Unknown viewport "phablet"');
  });

  it("runs named viewports", async () => {
    const dir = mkdtempSync(join(tmpdir(), "dna-vp-"));
    const page = new URL("./fixtures/on-dna.html", import.meta.url).href;
    const out = capture();
    await run(["inspect", page, "--dna", example, "--viewports", "tablet", "--width", "375", "--out", dir], out.stream, out.stream);
    expect(out.text()).toMatch(/^375px[\s\S]*\n768px/);
  }, 60_000);
});
