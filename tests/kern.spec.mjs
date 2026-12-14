// tests/kern.spec.mjs – gemeinsamer Kern (/core/ms-core.js) und gemeinsames Design (/ui/)
// Phase 1, Schritte 3 und 4 (14.12.2026)
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { ROOT, kacheln, vorbereiten } from "./helpers.mjs";

test.describe("Kern", () => {
  test("jede Kachel lädt /core/ms-core.js vor /sprache-url.js", () => {
    const fehlt = [];
    for (const slug of kacheln()) {
      const html = fs.readFileSync(path.join(ROOT, slug, "index.html"), "utf8");
      const k = html.indexOf("/core/ms-core.js"), s = html.indexOf("/sprache-url.js");
      if (k < 0 || s < 0 || k > s) fehlt.push(slug);
    }
    expect(fehlt).toEqual([]);
  });

  test("?lang=fr: Kern, Startseiten-Knopf und <html> sind Französisch", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/brueche/?lang=fr");
    expect(await page.evaluate(() => MS_CORE.sprache())).toBe("fr");
    await expect(page.locator(".ms-home-btn")).toHaveAttribute("aria-label", "Toutes les applis de maths");
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("fr");
    expect(f).toEqual([]);
  });

  test("?lang=ar: von rechts nach links", async ({ page }) => {
    await vorbereiten(page);
    await page.goto("/winkel/?lang=ar");
    expect(await page.evaluate(() => [MS_CORE.sprache(), MS_CORE.rtl(), document.documentElement.dir])).toEqual(["ar", true, "rtl"]);
  });

  test("gespeicherte Sprache ohne ?lang gilt überall", async ({ page }) => {
    await page.route((url) => url.hostname !== "localhost", (route) => route.abort());
    await page.addInitScript(() => { try { localStorage.setItem("msMathLang", "ja"); } catch (e) {} });
    await page.goto("/teilbarkeit/");
    expect(await page.evaluate(() => MS_CORE.sprache())).toBe("ja");
    await expect(page.locator(".ms-home-btn")).toHaveAttribute("aria-label", "すべての算数アプリ");
  });

  test("sprache(tabelle), t() und Speicher-Hilfen", async ({ page }) => {
    await vorbereiten(page);
    await page.goto("/?lang=it");
    const r = await page.evaluate(() => {
      const tab = { de: { a: "Hallo {n}", b: "nur de" }, it: { a: "Ciao {n}" } };
      const ok = MS_CORE.schreibenJSON("msTestKern", { x: 1 });
      const back = MS_CORE.lesenJSON("msTestKern");
      MS_CORE.schreiben("msTestKern", null);
      return { s: MS_CORE.sprache(), nurDe: MS_CORE.sprache({ de: {} }), a: MS_CORE.t(tab, "a", { n: 3 }), b: MS_CORE.t(tab, "b"),
        fehlt: MS_CORE.t(tab, "zz"), ok, back, weg: MS_CORE.lesen("msTestKern", "leer"), kaputt: (localStorage.setItem("msTestKern", "{"), MS_CORE.lesenJSON("msTestKern", 7)) };
    });
    expect(r).toEqual({ s: "it", nurDe: "de", a: "Ciao 3", b: "nur de", fehlt: "zz", ok: true, back: { x: 1 }, weg: "leer", kaputt: 7 });
  });

  test("Design: Startseite nutzt /ui/tokens.css", async ({ page }) => {
    await vorbereiten(page);
    await page.goto("/");
    const blau = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ms-blue").trim());
    expect(blau.toUpperCase()).toBe("#1E6FE8");
  });
});
