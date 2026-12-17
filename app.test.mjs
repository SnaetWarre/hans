import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DOWNLOAD_MS, TOTAL_CLICKS, schermVoor, validateAnswer } from "./app.mjs";

test("het cadeau heeft genoeg irritante knoppen zonder echt moeilijk te zijn", () => {
  assert.equal(TOTAL_CLICKS, 8);
  assert.ok(DOWNLOAD_MS >= 1000 && DOWNLOAD_MS <= 2500);
  assert.match(schermVoor("cookies"), /zelfde resultaat/);
  assert.match(schermVoor("boete"), /verkeersovertreding/);
  assert.match(schermVoor("bezwaar"), /afgewezen/);
  assert.match(schermVoor("knopjacht"), /NIET KLIKKEN/);
});

test("de makkelijke antwoorden blijven vergevingsgezind", () => {
  for (const answer of ["Hans", "hans", " HANS "]) assert.equal(validateAnswer("naam", answer), true);
  for (const answer of ["2", " twee ", "TWEE"]) assert.equal(validateAnswer("wiskunde", answer), true);
  assert.equal(validateAnswer("naam", "Warre"), false);
  assert.equal(validateAnswer("wiskunde", "3"), false);
});

test("de onthulling verraadt de voetbalwedstrijd en het logo", () => {
  const cadeau = schermVoor("cadeau");
  assert.match(cadeau, /TADAAA/i);
  assert.match(cadeau, /KAA GENT/i);
  assert.match(cadeau, /ROYAL ANTWERP FC/i);
  assert.match(cadeau, /27 december/);
  assert.match(cadeau, /18u30/);
  assert.match(cadeau, /kaa-gent-logo\.svg/);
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
  const css = await readFile(new URL("styles.css", import.meta.url), "utf8");
  const app = await readFile(new URL("app.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(css, /https?:\/\//i);
  assert.doesNotMatch(app, /https?:\/\/|fetch\(|XMLHttpRequest|gtag|analytics/i);
  assert.doesNotMatch(app, /[—–]/);
  assert.doesNotMatch(app, /rijmt op Hans|veel stress|WAAR IS MIJN CADEAU MAN/i);
});

test("de mobiele fallback vermijdt onleesbare cursive-fonts", async () => {
  const css = await readFile(new URL("styles.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /\bcursive\b/i);
  assert.match(css, /font-family:[^;]*sans-serif/i);
});
