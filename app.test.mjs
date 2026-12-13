import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DOWNLOAD_MS, TOTAL_CLICKS, schermVoor } from "./app.mjs";

test("het cadeau blijft een korte, irritante klikflow", () => {
  assert.equal(TOTAL_CLICKS, 3);
  assert.ok(DOWNLOAD_MS >= 1000 && DOWNLOAD_MS <= 2500);
});

test("de onthulling verraadt de voetbalwedstrijd", () => {
  const cadeau = schermVoor("cadeau");
  assert.match(cadeau, /TADAAA/i);
  assert.match(cadeau, /KAA GENT/i);
  assert.match(cadeau, /ROYAL ANTWERP FC/i);
  assert.match(cadeau, /27 december/);
  assert.match(cadeau, /18u30/);
});

test("de startsite spoilt de match niet in de linkpreview", async () => {
  const html = await readFile(new URL("index.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /KAA|Antwerp|27 december|18u30/i);
  assert.doesNotMatch(html, /user-scalable=no|maximum-scale=1/);
  assert.match(html, /noindex, nofollow/);
  assert.match(html, /lang="nl"/);
});

test("de pagina gebruikt geen externe trackers, fonts of scripts", async () => {
  const html = await readFile(new URL("index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("app.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(app, /fetch\(|XMLHttpRequest|gtag|analytics/i);
});
