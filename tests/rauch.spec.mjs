// tests/rauch.spec.mjs – Rauchtests: Jede Kachel lädt ohne JS-Fehler und ohne fehlende Dateien,
// zeigt Inhalt, und der Reiter „Üben“ (wo vorhanden) öffnet ohne Fehler eine Aufgabe.
// Läuft auf Desktop und Handy (siehe playwright.config.mjs).
import { test, expect } from "@playwright/test";
import { kacheln, vorbereiten, uebenKnopf } from "./helpers.mjs";

const KACHELN = kacheln();

test("Startseite: lädt und verlinkt alle Kacheln", async ({ page }) => {
  const fehler = await vorbereiten(page);
  await page.goto("/");
  await expect(page.locator("#stufen")).toBeVisible();
  expect(KACHELN.length, "Kacheln im Array APPS").toBeGreaterThanOrEqual(45);
  // jede Kachel hat einen Link auf der Startseite (Stufen ggf. zugeklappt → im DOM prüfen)
  const hrefs = await page.$$eval("a.tile", (as) => as.map((a) => new URL(a.href).pathname));
  for (const s of KACHELN) expect(hrefs.some((h) => h.startsWith("/" + s + "/")), "Link auf /" + s + "/").toBeTruthy();
  expect(fehler).toEqual([]);
});

for (const extra of ["/fortschritt/", "/waage/system.html", "/privacy.html"]) {
  test(`Seite lädt: ${extra}`, async ({ page }) => {
    const fehler = await vorbereiten(page);
    await page.goto(extra);
    await page.waitForTimeout(400);
    expect((await page.locator("body").innerText()).length).toBeGreaterThan(80);
    expect(fehler).toEqual([]);
  });
}

for (const slug of KACHELN) {
  test(`Kachel ${slug}: lädt, Üben öffnet`, async ({ page }) => {
    const fehler = await vorbereiten(page);
    await page.goto(`/${slug}/`);
    await page.waitForTimeout(500);
    const text = await page.locator("body").innerText();
    expect(text.length, "sichtbarer Inhalt").toBeGreaterThan(100);
    expect(await page.locator(".ms-home-btn").count(), "Home-Knopf (home-button.js)").toBe(1);

    const knopf = await uebenKnopf(page);
    if (knopf) {
      await knopf.click();
      await page.waitForTimeout(500);
      // nach dem Wechsel muss es etwas zum Antworten geben
      const bedienbar = await page.locator("input:visible, button:visible, select:visible, [contenteditable]:visible").count();
      expect(bedienbar, "Eingabe oder Knöpfe im Reiter Üben").toBeGreaterThan(0);
    }
    expect(fehler).toEqual([]);
  });
}
