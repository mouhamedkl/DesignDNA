import { spawn } from "node:child_process";
import { copyFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { handleMcpMessage } from "../src/index.js";

const example = fileURLToPath(new URL("../../../examples/bakery.design-dna.md", import.meta.url));
const project = () => {
  const dir = mkdtempSync(join(tmpdir(), "dna-mcp-"));
  copyFileSync(example, join(dir, "design-dna.md"));
  return dir;
};
const call = async (name: string, args: object, cwd: string) => {
  const res = (await handleMcpMessage({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }, cwd)) as {
    result: { content: Array<{ type: string; text?: string; data?: string }>; isError?: boolean };
  };
  return res.result;
};

describe("MCP server", () => {
  it("negotiates the protocol version", async () => {
    const res = (await handleMcpMessage({ jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "2025-06-18" } })) as {
      result: { protocolVersion: string; serverInfo: { name: string }; capabilities: object };
    };
    expect(res.result.protocolVersion).toBe("2025-06-18");
    expect(res.result.serverInfo.name).toBe("designdna");
    expect(res.result.capabilities).toHaveProperty("tools");
    const unknown = (await handleMcpMessage({ jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "1999-01-01" } })) as {
      result: { protocolVersion: string };
    };
    expect(unknown.result.protocolVersion).toBe("2025-11-25");
  });

  it("lists tools with input schemas and ignores notifications", async () => {
    const res = (await handleMcpMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" })) as { result: { tools: Array<{ name: string; inputSchema: object }> } };
    expect(res.result.tools.map((t) => t.name)).toEqual([
      "designdna_detect",
      "designdna_seed",
      "designdna_validate",
      "designdna_tokens",
      "designdna_components",
      "designdna_refs",
      "designdna_inspect",
    ]);
    expect(res.result.tools.every((t) => "type" in t.inputSchema)).toBe(true);
    expect(await handleMcpMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeUndefined();
    expect(await handleMcpMessage({ jsonrpc: "2.0", id: 3, method: "nope" })).toMatchObject({ error: { code: -32601 } });
  });

  it("runs validate, tokens, components and seed against the project folder", async () => {
    const dir = project();
    expect((await call("designdna_validate", {}, dir)).content[0]!.text).toContain("is valid");
    expect((await call("designdna_tokens", { format: "tailwind" }, dir)).content[0]!.text).toContain("@theme");
    expect((await call("designdna_components", {}, dir)).content[0]!.text).toContain("## order-button");
    expect((await call("designdna_seed", { name: "Crux Yard" }, dir)).content[0]!.text).toMatch(/^total: \d+/);
    const bad = await call("designdna_tokens", { path: "missing.md" }, dir);
    expect(bad.isError).toBe(true);
  });

  it("returns findings and a screenshot from inspect (real browser)", async () => {
    const dir = project();
    const url = pathToFileURL(fileURLToPath(new URL("./fixtures/on-dna.html", import.meta.url))).href;
    const result = await call("designdna_inspect", { urls: [url], widths: [800] }, dir);
    expect(result.content[0]!.text).toContain("## on-dna.html");
    expect(result.content[0]!.text).toContain("Signature moves that should be visible");
    expect(result.content[0]!.text).toContain("| identity |");
    expect(result.content[1]).toMatchObject({ type: "image" });
    expect(result.content[1]!.data!.length).toBeGreaterThan(1000);
  }, 60_000);

  it("speaks JSON-RPC over stdio from the built CLI", async () => {
    const cli = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
    const child = spawn(process.execPath, [cli, "mcp"], { cwd: project() });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-11-25" } })}\n`);
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" })}\n`);
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "designdna_validate", arguments: {} } })}\n`);
    child.stdin.end();
    await new Promise((r) => child.on("close", r));
    const messages = out.trim().split("\n").map((l) => JSON.parse(l));
    expect(messages.map((m) => m.id)).toEqual([1, 2]);
    expect(messages[1].result.content[0].text).toContain("is valid");
  }, 30_000);
});
