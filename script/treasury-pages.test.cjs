const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const tickers = ["bnb", "btc", "sol"];
const origin = "https://www.bisolutions.group";
const read = file => fs.readFileSync(file, "utf8");

for (const asset of tickers) {
  const dir = path.join(__dirname, "..", "apps", asset + "-companies");
  const source = read(path.join(dir, "index.html"));
  const canonical = origin + "/" + asset + "-companies/";

  test(asset + " exposes a ledger guide and links to the other trackers without JavaScript", () => {
    assert.ok(source.includes('<link rel="canonical" href="' + canonical + '">'));
    assert.equal(source.match(/<main\b/g)?.length, 1);
    const main = source.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
    assert.match(main, /<h1\b/);
    assert.ok(main.match(/id="ledger-guide"[^>]*>([^<]+)<\/p>/)[1].includes(asset.toUpperCase()));
    assert.match(main, /href="#methodology"/);
    assert.match(main, /id="methodology"/);
    const nav = main.match(/<nav [^>]+aria-label="Related treasury trackers and tools">([\s\S]*?)<\/nav>/)[1];
    const urls = Array.from(nav.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g),
      match => new URL(match[1], canonical).href);
    assert.deepEqual(urls.sort(), [origin + "/tools",
      ...tickers.filter(t => t !== asset).map(t => origin + "/" + t + "-companies/")].sort());
    assert.doesNotMatch(nav, /nofollow|hidden/);
  });

  test(asset + " identifies the matrix section and gives its controls accessible names", () => {
    const main = source.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
    assert.match(main, /<section id="matrix" aria-labelledby="ledger-title"/);
    assert.match(main, /<h2 id="ledger-title"[^>]*>[^<]+<\/h2>/);
    for (const id of ["tableSearchInput", "simPriceInput", "simPriceSlider"]) {
      assert.match(main, new RegExp('<input [^>]*id="' + id + '"[^>]*aria-label="[^"]+"'));
    }
  });
}
