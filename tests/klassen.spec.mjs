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
