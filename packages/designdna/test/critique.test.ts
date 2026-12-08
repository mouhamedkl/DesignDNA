import { createServer } from "node:http";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { aiCritique, criteria, critiqueImages, inspectPage, renderCritiquePacket, validateDesignDna } from "../src/index.js";

const dna = validateDesignDna(
  readFileSync(fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url)), "utf8"),
).dna!;
const fixture = pathToFileURL(fileURLToPath(new URL("./fixtures/on-dna.html", import.meta.url))).href;

const answer = {
  scores: criteria.map((c, i) => ({ criterion: c.id, score: 3 + (i % 3), evidence: `Evidence for ${c.id}.`, fix: i % 3 === 2 ? "" : "Do one thing." })),
  verdict: "Carries the direction, but the first screen is thin.",
};

// A stand-in for the Messages API that records the request.
let requestBody: any;
const server = createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    requestBody = JSON.parse(body);
    res.setHeader("content-type", "application/json");
    res.end(
      JSON.stringify({
        id: "msg_test",
        type: "message",
        role: "assistant",
        model: requestBody.model,
        content: [{ type: "text", text: JSON.stringify(answer) }],
        stop_reason: "end_turn",
        stop_sequence: null,
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
    );
  });
});

beforeAll(async () => {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const { port } = server.address() as { port: number };
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${port}`;
  process.env.ANTHROPIC_API_KEY = "test-key";
});
afterAll(() => {
  server.close();
  delete process.env.ANTHROPIC_BASE_URL;
  delete process.env.ANTHROPIC_API_KEY;
});

describe("visual critic", () => {
  it("builds a packet and sends screenshots, brief and schema to Claude", async () => {
    const outDir = mkdtempSync(join(tmpdir(), "dna-critique-"));
    const result = await inspectPage({ url: fixture, dna, widths: [375, 1280], outDir, firstScreens: true });
    const images = critiqueImages(result, outDir);
    expect(images.map((i) => i.label)).toEqual([
      "on-dna.html, first screen at 375px",
      "on-dna.html, first screen at 1280px",
      "on-dna.html, full page at 1280px",
    ]);
    const packet = renderCritiquePacket(dna, result, images, outDir);
    expect(packet).toContain("| identity |  |  |  |");
    expect(packet).toContain("first-375.png");
    expect(packet).toContain(dna.signatures[0]);

    const { critique, model } = await aiCritique(dna, result, images);
    expect(model).toBe("claude-opus-5-5");
    expect(critique).toEqual(answer);
    expect(requestBody.model).toBe("claude-opus-5-5");
    expect(requestBody.output_config.format.type).toBe("json_schema");
    expect(requestBody.output_config.effort).toBe("high");
    const blocks = requestBody.messages[0].content;
    expect(blocks.filter((b: { type: string }) => b.type === "image")).toHaveLength(3);
    expect(blocks.at(-1).text).toContain(dna.direction.name);
  }, 60_000);
});

describe("critique brief with product intelligence", () => {
  it("lists page goals for the critic", async () => {
    const { readFileSync } = await import("node:fs");
    const { fileURLToPath } = await import("node:url");
    const { critiqueBrief, validateDesignDna } = await import("../src/index.js");
    const ev = validateDesignDna(readFileSync(fileURLToPath(new URL("../../../examples/ev-charging.design-dna.md", import.meta.url)), "utf8")).dna!;
    const brief = critiqueBrief(ev, { url: "http://x", viewports: [], errors: 0, warnings: 0 });
    expect(brief).toContain("Product type: Live map app for EV drivers, used weekly by mixed users.");
    expect(brief).toContain("- Map: The driver knows within five seconds");
  });
});
