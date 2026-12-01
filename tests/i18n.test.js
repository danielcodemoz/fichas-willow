#!/usr/bin/env node
/* UI language checks (Node built-in test runner, no dependencies). */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const I = require("../js/i18n.js");
const G = require("../js/generator.js");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const html = read("index.html");
const app = read("js/app.js");
const manifest = JSON.parse(read("data/index.json"));

test("Portuguese (Mozambique) is the default and lang is not hard-coded to en", () => {
  assert.equal(I.DEFAULT_LANG, "pt");
  assert.equal(I.HTML_LANG.pt, "pt-MZ");
  assert.equal(I.resolveLang(undefined), "pt");
  assert.equal(I.resolveLang("xx"), "pt");
  assert.equal(I.resolveLang("en"), "en");
  const m = html.match(/<html[^>]*\blang="([^"]+)"/);
  assert.ok(m, "index.html must declare lang");
  assert.match(m[1], /^pt/);
  assert.match(html, /<title>[^<]*Gerador de Fichas[^<]*<\/title>/);
  assert.ok(!/<html[^>]*lang="en"/.test(html));
  assert.match(app, /documentElement\.lang\s*=/, "app.js must set <html lang> from the chosen language");
});

test("English stays available and both languages have the same keys", () => {
  assert.deepEqual(I.LANGS, ["pt", "en"]);
  assert.deepEqual(Object.keys(I.STRINGS.pt).sort(), Object.keys(I.STRINGS.en).sort());
  assert.match(html, /data-lang="en"/);
  assert.match(html, /data-lang="pt"/);
});

test("Portuguese strings exist, are non-empty and really differ from English", () => {
  const same = new Set(["grade.7", "grade.8", "grade.9"]); // none expected; allow-list kept explicit
  for (const key of Object.keys(I.STRINGS.pt)) {
    const pt = I.t("pt", key, { label: "X", n: 2, total: 3, q: 2, m: 5, seed: "ABC", err: "e", isFile: true, type: "t", diff: "d", exact: 1, have: 1, want: 2 });
    const en = I.t("en", key, { label: "X", n: 2, total: 3, q: 2, m: 5, seed: "ABC", err: "e", isFile: true, type: "t", diff: "d", exact: 1, have: 1, want: 2 });
    assert.ok(typeof pt === "string" && pt.trim(), "empty pt string: " + key);
    if (!same.has(key) && !["foot.b"].includes(key)) assert.notEqual(pt, en, "pt equals en: " + key);
  }
  assert.equal(I.t("pt", "generate"), "Gerar ficha");
  assert.equal(I.t("pt", "total.some", { q: 1, m: 1 }), "1 pergunta · cerca de 1 ponto");
});

test("every key used by index.html and app.js exists in both languages", () => {
  const used = new Set();
  for (const m of html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) used.add(m[1]);
  for (const m of app.matchAll(/\bT\("([^"]+)"/g)) if (!m[1].endsWith(".")) used.add(m[1]); // "type." + id etc. are covered below
  for (const t of G.TYPES) used.add("type." + t.id);
  for (const d of ["mixed", ...G.DIFFICULTIES]) used.add("diff." + d);
  for (const n of ["none", "topup", "short"]) used.add("note." + n);
  for (const g of manifest.grades) { used.add("grade." + g.grade); for (const t of g.topics) used.add("topic." + t.id); }
  for (const k of used) {
    assert.ok(k in I.STRINGS.pt, "missing pt: " + k);
    assert.ok(k in I.STRINGS.en, "missing en: " + k);
  }
  assert.ok(html.includes('src="js/i18n.js"'), "index.html must load js/i18n.js");
});

test("language choice is remembered in localStorage (guarded)", () => {
  assert.match(app, /localStorage\.getItem\(I\.STORAGE_KEY\)/);
  assert.match(app, /localStorage\.setItem\(I\.STORAGE_KEY/);
});

test("worksheet notes can be translated from structured info", () => {
  const pool = [{ id: "a", type: "mcq", difficulty: "easy", q: "q", options: ["a", "b", "c", "d"], answer: 0 }];
  const s = G.buildWorksheet(pool, { seed: "X", counts: { mcq: 2, tf: 1 }, difficulty: "hard" });
  assert.deepEqual(s.noteInfo.map((n) => n.kind).sort(), ["none", "short", "topup"]);
});

test("the student sheet renderer never touches answer fields (answer-key separation)", () => {
  const start = app.indexOf("function renderQuestion");
  const end = app.indexOf("function renderKey");
  assert.ok(start > 0 && end > start);
  const sheetCode = app.slice(start, end);
  assert.ok(!/answerIndex|answerLetter|matchLetters|\.answers\b|\.answer\b|\.explain\b/.test(sheetCode), "sheet code must not read answers");
  assert.match(app.slice(end), /matchLetters/, "answers belong to renderKey");
});
