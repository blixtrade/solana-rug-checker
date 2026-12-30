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

test("CLI validates every mint before gathering any of them (#8)", () => {
  const bin = fileURLToPath(new URL("../bin/rug-check.js", import.meta.url));
  const r = spawnSync(process.execPath, [bin, "So11111111111111111111111111111111111111112", "bad", "--json"], { encoding: "utf8", timeout: 10000, env: { ...process.env, SOLANA_RPC_URL: "http://127.0.0.1:9" } });
  assert.equal(r.error, undefined);
  assert.equal(r.status, 1);
  assert.equal(r.stdout, "");
  assert.match(r.stderr, /"bad" is not a Solana address/);
});

test("CLI keeps going when one mint fails in a batch (#8)", () => {
  const bin = fileURLToPath(new URL("../bin/rug-check.js", import.meta.url));
  const bad = "So11111111111111111111111111111111111111112";
  const good = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
  const init = `globalThis.fetch = async (url, init = {}) => {
    const u = String(url);
    const mint = u.includes('${bad}') || String(init.body || '').includes('${bad}') ? '${bad}' : '${good}';
    if (init.method === 'POST') {
      const parsed = mint === '${bad}'
        ? { type: 'account', info: {} }
        : { type: 'mint', info: { mintAuthority: null, freezeAuthority: null, decimals: 6, supply: '1000' } };
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { value: { data: { program: 'spl-token', parsed } } } }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (u.includes('rugcheck')) return new Response(JSON.stringify({ tokenMeta: { name: 'Good', symbol: 'GOOD' }, topHolders: [] }), { status: 200, headers: { 'content-type': 'application/json' } });
    return new Response(JSON.stringify([]), { status: 200, headers: { 'content-type': 'application/json' } });
  };`;
  const runCli = (extra) => spawnSync(process.execPath, ["--import", `data:text/javascript,${encodeURIComponent(init)}`, bin, bad, good, ...extra], { encoding: "utf8", timeout: 10000, env: { ...process.env, SOLANA_RPC_URL: "http://127.0.0.1:9" } });
  const r = runCli(["--json"]);
  assert.equal(r.error, undefined);
  assert.equal(r.status, 1, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.length, 2);
  assert.equal(out[0].mint, bad);
  assert.match(out[0].error, /not a token mint/);
  assert.equal(out[0].score, undefined);
  assert.equal(out[1].mint, good);
  assert.equal(typeof out[1].score, "number");
  const risky = runCli(["--json", "--only-risky"]);
  assert.equal(risky.status, 1, risky.stderr);
  assert.ok(JSON.parse(risky.stdout).some((e) => e.mint === bad && /not a token mint/.test(e.error)));
  const csv = runCli(["--csv"]);
  assert.equal(csv.status, 1, csv.stderr);
  assert.match(csv.stdout, new RegExp(bad + ",,,,,,,,.*not a token mint"));
  const text = runCli([]);
  assert.equal(text.status, 1, text.stderr);
  assert.match(text.stdout, /not a token mint/);
  assert.match(text.stdout, /Risk score/);
});
