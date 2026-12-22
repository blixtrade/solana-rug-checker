import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("gather" in api, "missing export gather");
  assert.ok("assess" in api, "missing export assess");
  assert.ok("check" in api, "missing export check");
  assert.ok("isAddress" in api, "missing export isAddress");
  assert.ok("parseBatchMints" in api, "missing export parseBatchMints");
  assert.ok("toCsv" in api, "missing export toCsv");
});

test("parseBatchMints strips comments, blank lines, and commas", () => {
  const mints = api.parseBatchMints("# watchlist\n\nMintA, MintB\nMintC # inline note\n");
  assert.deepEqual(mints, ["MintA", "MintB", "MintC"]);
});

test("toCsv produces RFC 4180 CSV with escaped quotes and commas", () => {
  const csv = api.toCsv([
    {
      mint: "So11111111111111111111111111111111111111112",
      name: 'Dog, "Coin"',
      symbol: "DOG",
      score: 65,
      verdict: "HIGH RISK",
      market: { priceUsd: 0.01, liquidityUsd: 4000, marketCap: 50000 },
      findings: [{ level: "danger", title: "Mint authority is active" }, { level: "ok", title: "Freeze revoked" }],
    },
  ]);
  const lines = csv.split("\n");
  assert.equal(lines.length, 2);
  assert.ok(lines[1].includes('"Dog, ""Coin"""'));
  assert.ok(lines[1].includes("Mint authority is active"));
  assert.ok(!lines[1].includes("Freeze revoked"));
});

test("CLI rejects invalid --fail-on values before network calls", () => {
  const bin = fileURLToPath(new URL("../bin/rug-check.js", import.meta.url));
  const r = spawnSync(process.execPath, [bin, "So11111111111111111111111111111111111111112", "--fail-on", "150"], { encoding: "utf8" });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--fail-on must be a number/i);
});

test("CLI --version and -v print package version", () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const bin = fileURLToPath(new URL("../bin/rug-check.js", import.meta.url));
  for (const flag of ["--version", "-v"]) {
    const r = spawnSync(process.execPath, [bin, flag], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), version);
  }
});
