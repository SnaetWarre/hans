import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateAnswer, TOTAL_STEPS, BLACKOUT_MS } from "./app.mjs";

test("Hans can answer with whitespace or different casing", () => {
  for (const answer of ["Hans", "hans", " HANS "]) assert.equal(validateAnswer("name", answer), true);
  for (const answer of ["", "Warre", null]) assert.equal(validateAnswer("name", answer), false);
});

test("Gent postcode is exactly 9000, not a partial number", () => {
  assert.equal(validateAnswer("postcode", "9000"), true);
  assert.equal(validateAnswer("postcode", " 9000 "), true);
  for (const answer of ["2000", "9000abc", "9e3", "", "09000"]) assert.equal(validateAnswer("postcode", answer), false);
});

test("ready answer is forgiving without accepting an empty answer", () => {
  for (const answer of ["JA", " ja ", "Ja"]) assert.equal(validateAnswer("ready", answer), true);
  assert.equal(validateAnswer("ready", "nee"), false);
  assert.equal(validateAnswer("ready", ""), false);
  assert.equal(validateAnswer("unknown", "ja"), false);
});

test("blackout finishes automatically within a few seconds", () => {
  assert.equal(TOTAL_STEPS, 10);
  assert.ok(BLACKOUT_MS >= 2000 && BLACKOUT_MS <= 5000);
});

test("link preview does not spoil the present or disable phone zoom", async () => {
  const html = await readFile(new URL("index.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /KAA|Antwerp|27 december|18u30/i);
  assert.doesNotMatch(html, /user-scalable=no|maximum-scale=1/);
  assert.match(html, /noindex, nofollow/);
  assert.match(html, /lang="nl"/);
});
