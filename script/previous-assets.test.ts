import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { previousAssets, previousProductionAssets, retainAssets, stageAssets } from "./previous-assets";

test("a clean runner carries one release of hashed JS and CSS without snapshot growth", async t => {
  const output = path.resolve("output");
  await mkdir(output, { recursive: true });
  const root = await mkdtemp(path.join(output, "previous-assets-"));
  t.after(async () => {
    assert.equal(path.dirname(root), output);
    await rm(root, { recursive: true, force: true });
  });
  const client = path.join(root, "client");
  assert.equal((await previousAssets(client)).size, 0);
  await assert.rejects(previousAssets(client, true), /ENOENT/);
  await mkdir(path.join(client, "assets"), { recursive: true });
  await mkdir(path.join(client, ".vite"));
  const manifest = path.join(client, ".vite", "manifest.json");
  await writeFile(manifest, JSON.stringify({
    route: { file: "assets/StartProject-abc_d-12.js", css: ["assets/route-12345678.css"] },
    map: { file: "assets/StartProject-abc_d-12.js.map" },
    unversioned: { file: "assets/config.js" },
    other: { file: "../private-12345678.js" },
  }));
  for (const file of ["StartProject-abc_d-12.js", "route-12345678.css", "stale-12345678.js", "config.js"]) {
    await writeFile(path.join(client, "assets", file), file);
  }
  const seed = path.join(root, "seed");
  assert.equal(await stageAssets(client, seed), 2);
  assert.deepEqual((await readdir(seed)).sort(), [".vite", "assets"]);
  assert.deepEqual((await readdir(path.join(seed, "assets"))).sort(), ["StartProject-abc_d-12.js", "route-12345678.css"]);
  await assert.rejects(stageAssets(client, seed), /EEXIST/);

  const next = path.join(root, "next");
  await mkdir(path.join(next, "assets"), { recursive: true });
  await mkdir(path.join(next, ".vite"));
  await writeFile(path.join(next, "assets", "route-12345678.css"), "current");
  await writeFile(path.join(next, ".vite", "manifest.json"), JSON.stringify({ style: { file: "assets/route-12345678.css" } }));
  assert.equal(await retainAssets(next, await previousAssets(seed, true)), 1);
  assert.equal(await readFile(path.join(next, "assets", "route-12345678.css"), "utf8"), "current");
  const nextSeed = path.join(root, "next-seed");
  assert.equal(await stageAssets(next, nextSeed), 1);
  assert.deepEqual(await readdir(path.join(nextSeed, "assets")), ["route-12345678.css"]);
});

test("Railway bootstrap never carries the old graph after a release or trusts changed code", async () => {
  const calls: string[] = [];
  const current = await previousProductionAssets(async (url) => {
    calls.push(String(url));
    return new Response('<script src="/assets/index-new12345.js"></script>');
  });
  assert.equal(current.size, 0);
  assert.deepEqual(calls, ["https://www.bisolutions.group/"]);
  await assert.rejects(previousProductionAssets(async (url, init) => {
    assert.equal(init?.credentials, "omit");
    assert.equal(init?.redirect, "error");
    return new Response(String(url).endsWith("/")
      ? '<script src="/assets/index-DUgHLn0_.js"></script>' : "unexpected bytes");
  }), /Invalid release digest/);
});
