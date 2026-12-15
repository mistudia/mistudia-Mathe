// tests/klassen.spec.mjs – erzeugte Klassenseiten (tools/klassenseiten.mjs), nur gegen dist/ (14.12.2026)
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { ROOT, vorbereiten } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

const DIST = fs.existsSync(path.join(ROOT, "klasse", "index.html"));
const seiten = DIST ? fs.readdirSync(path.join(ROOT, "klasse")).filter((d) => fs.existsSync(path.join(ROOT, "klasse", d, "index.html"))) : [];

test.describe("Klassenseiten", () => {
  test.beforeEach(({}, info) => {
    test.skip(!DIST, "nur gegen dist/ (SITE_ROOT=../dist), dort werden sie erzeugt");
    test.skip(info.project.name !== "desktop", "nur einmal nötig");
  });

  test("Übersicht verlinkt jede Klassenseite, Sitemap enthält alle", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/klasse/");
    const links = await page.locator("a[href^='/klasse/']").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    for (const s of seiten) expect(links, s).toContain(`/klasse/${s}/`);
    const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    for (const s of seiten) expect(sm).toContain(`https://math.mistudia.com/klasse/${s}/`);
    expect(f).toEqual([]);
  });

  test("Sprachfassungen: eigene Adressen mit hreflang, Weiterleitung nach gemerkter Sprache, „Meine Klasse“ mit Prozent", async ({ page }) => {
    const f = await vorbereiten(page);
    // Englische Fassung direkt aufrufen: fertig übersetzt (auch ohne Skript), canonical und 11 hreflang-Verweise
    const html = fs.readFileSync(path.join(ROOT, "en", "klasse", "gymnasium-8", "index.html"), "utf8");
    expect(html).toContain('<html lang="en"');
    expect(html).toContain('<link rel="canonical" href="https://math.mistudia.com/en/klasse/gymnasium-8/">');
    expect((html.match(/rel="alternate" hreflang=/g) || []).length).toBe(11);
    expect(html).toContain("Maths – Grade 8");
    expect(html).not.toMatch(/<span class="lbT">[^<]*[äöüß]/);
    const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    expect(sm).toContain("https://math.mistudia.com/ar/klasse/grundschule-3-4/");
    // gemerkte Sprache → deutsche Adresse leitet weiter
    await page.addInitScript(() => { try { if(!sessionStorage.getItem("x")){ localStorage.setItem("msMathLang", "en"); sessionStorage.setItem("x", "1"); } } catch (e) {} });
    await page.goto("/klasse/gymnasium-8/");
    await expect(page).toHaveURL(/\/en\/klasse\/gymnasium-8\/$/);
    await expect(page.locator("h1")).toHaveText("Maths – Grade 8");
    // Fortschritt vortäuschen, als meine Klasse merken, Startseite rechnet Prozent selbst
    await page.evaluate(() => localStorage.setItem("msFS", JSON.stringify({ me: "a", ep: { id: "0", t: 0 }, dev: { a: { t: 1, gb: 1, k: { linear: { r: 25, f: 0, b: 25, l: "x" } }, d: {} } }, zt: {}, s: {}, sg: 0 })));
    await page.click("#klMeine");
    await expect(page.locator("#klMeine")).toHaveAttribute("aria-pressed", "true");
    await page.goto("/?lang=en");     // (helpers.mjs stellt bei jedem Aufruf Deutsch ein – hier ausdrücklich Englisch)
    await expect(page.locator("#mkLink")).toHaveAttribute("href", "/en/klasse/gymnasium-8/");
    await expect(page.locator("#mkLink")).toHaveText(/ [1-9]\d? %/);
    // Sprachwahl auf der Klassenseite: Arabisch von rechts nach links, keine automatischen Brüche
    await page.goto("/en/klasse/grundschule-3-4/");
    await expect(page.locator("#klSprache")).toBeVisible();
    await page.selectOption("#klSprache", "ar");
    await expect(page).toHaveURL(/\/ar\/klasse\/grundschule-3-4\/$/);
    await page.waitForLoadState("load"); await page.waitForFunction(() => document.body && document.getElementById("klSprache"));   // Seite nach der Sprachwahl fertig geladen (CI war schneller als das Laden)
    expect(await page.evaluate(() => document.documentElement.dir)).toBe("rtl");
    expect(await page.locator(".msf-br").count()).toBe(0);
    expect(await kontrastFehler(page)).toEqual([]);
    await page.evaluate(() => MS_CORE.setzeNacht(true));          // Nachtmodus auch auf /ar/klasse/…
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.documentElement.classList.contains("ms-nacht"))).toBe(true);
    expect(await kontrastFehler(page)).toEqual([]);
    expect(f).toEqual([]);
  });

  test("Themenseiten: Übungen, Klassen-Links, Sprachfassungen, Kontrast Tag/Nacht", async ({ page }) => {
    const f = await vorbereiten(page);
    const themen = fs.readdirSync(path.join(ROOT, "thema")).filter((d) => fs.existsSync(path.join(ROOT, "thema", d, "index.html")));
    expect(themen.length).toBeGreaterThan(50);
    await page.goto("/thema/");
    const links = await page.locator(".thAlle a").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    for (const t of themen) expect(links, t).toContain(`/thema/${t}/`);
    for (const t of themen) {
      const html = fs.readFileSync(path.join(ROOT, "thema", t, "index.html"), "utf8");
      expect((html.match(/rel="alternate" hreflang=/g) || []).length, t).toBe(11);
      for (const [, z] of html.matchAll(/<a (?:class="tile" )?href="(\/[^"?#]*\/)/g)) if (!/^\/(thema\/|$)/.test(z) || z.startsWith("/thema/")) expect(fs.existsSync(path.join(ROOT, z, "index.html")), `${t} → ${z}`).toBe(true);
    }
    await page.goto("/thema/lineare-gleichungen/");
    await expect(page.locator("a.tile")).not.toHaveCount(0);
    await expect(page.locator(".thKl a").first()).toHaveAttribute("href", /^\/klasse\//);
    expect(await kontrastFehler(page)).toEqual([]);
    await page.evaluate(() => MS_CORE.setzeNacht(true)); await page.waitForTimeout(300);
    expect(await kontrastFehler(page)).toEqual([]);
    const en = fs.readFileSync(path.join(ROOT, "en", "thema", "lineare-gleichungen", "index.html"), "utf8");
    expect(en).toContain("<h1 id=\"titel\">Linear equations</h1>");
    // Klassenseiten verlinken die Themen
    const kl = fs.readFileSync(path.join(ROOT, "klasse", "gymnasium-7", "index.html"), "utf8");
    expect(kl).toMatch(/class="thLinks">Thema: <a href="\/thema\/[a-z-]+\/"/);
    expect(f).toEqual([]);
  });

  test("ohne gemerkte Sprache bleibt die deutsche Seite deutsch (auch bei englischem Browser – Suchmaschinen)", async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ locale: "en-US", baseURL });
    const page = await ctx.newPage();
    for (const u of ["/klasse/gymnasium-7/", "/thema/lineare-gleichungen/"]) {
      await page.goto(u); await page.waitForTimeout(800);
      expect(new URL(page.url()).pathname).toBe(u);
    }
    await ctx.close();
  });

  for (const s of seiten) {
    test(`/klasse/${s}/: lädt, Kacheln existieren, Lernbereiche vollständig, Nachtmodus lesbar`, async ({ page }) => {
      const f = await vorbereiten(page);
      await page.goto(`/klasse/${s}/`);
      await expect(page.locator("h1")).toHaveText(/Mathe Klasse/);
      expect(await page.locator("link[rel=canonical]").getAttribute("href")).toBe(`https://math.mistudia.com/klasse/${s}/`);
      const ziele = await page.locator("a.tile").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
      for (const z of ziele) expect(fs.existsSync(path.join(ROOT, z, "index.html")), z).toBe(true);
      expect(await page.locator("section.lb").count()).toBeGreaterThan(3);
      // Fortschritt: Übersicht und eine Zeile je Kachel (klasse-fortschritt.js)
      await expect(page.locator("#kfStand")).toBeVisible();
      expect(await page.locator("a.tile .kfZeile").count()).toBe(ziele.length);
      expect(await kontrastFehler(page)).toEqual([]);
      await page.evaluate(() => MS_CORE.setzeNacht(true));
      await page.waitForTimeout(300);
      expect(await kontrastFehler(page)).toEqual([]);
      expect(f).toEqual([]);
    });
  }
});
