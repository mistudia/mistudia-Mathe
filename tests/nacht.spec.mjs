// tests/nacht.spec.mjs – Nachtmodus (14.12.2026)
// Jede in MS_CORE.NACHT_SEITEN freigegebene Seite darf im Nachtmodus nicht mehr Texte mit zu wenig Kontrast
// haben als am Tag – gemessen in der Startansicht und nach dem Öffnen von „Üben“. Dazu: Schalter, Speichern,
// Zurückschalten stellt alle Farben wieder her, nicht freigegebene Seiten bleiben ohne Schalter.
import { test, expect } from "@playwright/test";
import { kacheln, vorbereiten, uebenKnopf } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

async function messen(page, pfad, nacht) {
  await page.addInitScript((n) => { try { localStorage.setItem("msNacht", n ? "1" : "0"); } catch (e) {} }, nacht);
  await page.goto(pfad);
  await page.waitForTimeout(400);
  const a = (await kontrastFehler(page, 300)).length;
  let b = 0;
  const k = pfad === "/" ? null : await uebenKnopf(page);
  if (k) { await k.click(); await page.waitForTimeout(400); b = (await kontrastFehler(page, 300)).length; }
  return [a, b];
}

test.describe("Nachtmodus", () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "nur einmal nötig"));

  test("Schalter: an, gespeichert, aus stellt Farben wieder her", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/winkel/");
    const knopf = page.locator(".ms-nacht-btn");
    await expect(knopf).toHaveAttribute("aria-pressed", "false");
    const vorher = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await knopf.click();
    await expect(page.locator("html")).toHaveClass(/ms-nacht/);
    await expect.poll(() => page.evaluate(() => document.querySelectorAll("[data-ms-n]").length)).toBeGreaterThan(0);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/ms-nacht/);
    await page.locator(".ms-nacht-btn").click();
    await expect(page.locator("html")).not.toHaveClass(/ms-nacht/);
    expect(await page.evaluate(() => document.querySelectorAll("[data-ms-n], [data-ms-papier]").length)).toBe(0);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(vorher);
    expect(await page.evaluate(() => [...document.querySelectorAll("[style]")].filter((e) => /important/.test(e.getAttribute("style"))).length)).toBe(0);
    expect(await page.evaluate(() => document.querySelectorAll('[style=""]').length)).toBe(0);
    expect(f).toEqual([]);
  });

  test("nicht freigegebene Seite: kein Schalter, kein Nachtmodus", async ({ page }) => {
    await vorbereiten(page);
    await page.addInitScript(() => { try { localStorage.setItem("msNacht", "1"); } catch (e) {} });
    await page.goto("/fortschritt/");   // Statistikseite: (noch) nicht freigegeben
    await expect(page.locator(".ms-nacht-btn")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveClass(/ms-nacht/);
  });

  for (const slug of ["", ...kacheln()]) {
    test(`Kontrast nachts nicht schlechter als am Tag: /${slug}`, async ({ browser }) => {
      const pfad = "/" + (slug ? slug + "/" : "");
      const p1 = await browser.newPage(); await vorbereiten(p1);
      await p1.goto(pfad);
      const frei = await p1.evaluate(() => window.MS_CORE && MS_CORE.nachtErlaubt());
      test.skip(!frei, "Nachtmodus auf dieser Seite noch nicht freigegeben");
      const tag = await messen(p1, pfad, false); await p1.close();
      const p2 = await browser.newPage(); const fehler = await vorbereiten(p2);
      const nacht = await messen(p2, pfad, true);
      expect(await p2.evaluate(() => document.documentElement.classList.contains("ms-nacht"))).toBe(true);
      await p2.close();
      expect(nacht[0], "Startansicht").toBeLessThanOrEqual(tag[0]);
      expect(nacht[1], "nach „Üben“").toBeLessThanOrEqual(tag[1]);
      expect(fehler).toEqual([]);
    });
  }
});
