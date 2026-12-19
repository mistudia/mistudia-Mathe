// tests/brueche-ueben.spec.mjs – 19.12.2026: neuer Übungsteil Bruchrechnen (brueche/ueben.js)
// Stufen 1–4 × sechs Aufgabenarten, Prüfen mit „fast richtig“ (ungekürzt), zwei Versuche, Eigene Aufgabe = alter Rechner.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "Logik – einmal genügt"); });

test("jede Stufe hat alle sechs Aufgabenarten, Lösungsweg und Hinweise ohne Lücken", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/brueche/?tab=ueben");
  await page.waitForFunction(() => window.MS_BR_UEBEN && window.MS_TASK);
  const r = await page.evaluate(() => {
    const out = [], arten = {};
    for (const lv of [1, 2, 3, 4]) for (let s = 1; s <= 300; s++) {
      const A = MS_BR_UEBEN.erzeuge(s, lv); (arten[lv] = arten[lv] || new Set()).add(A.art);
      const w = MS_BR_UEBEN.weg(A, "de"); if (!w || /undefined|NaN/.test(w)) out.push(`S${lv} s${s} ${A.art}: Lösungsweg`);
      for (const l of ["de", "en", "ar", "zh"]) if (MS_BR_UEBEN.hinweise(A, l).some((h) => !h || /undefined|\{/.test(h))) out.push(`S${lv} s${s} ${A.art}: Hinweis ${l}`);
    }
    for (const lv of [1, 2, 3, 4]) if (arten[lv].size !== 6) out.push(`S${lv}: nur ${arten[lv].size} Aufgabenarten`);
    return out;
  });
  expect(r).toEqual([]);
  expect(f).toEqual([]);
});

test("Prüfen: ungekürzt = fast richtig, richtig per Enter, zwei Fehlversuche zeigen den Lösungsweg", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/brueche/?tab=ueben");
  await page.waitForFunction(() => window.MS_BR_UEBEN);
  await page.click('#bruStufen button[data-s="2"]'); await page.click('#bruArten button[data-a="rechnen"]');
  const roh = await page.evaluate(() => { const L = MS_BR_UEBEN.aktuell().lsg; return L.z * 3 + "/" + L.n * 3; });
  await page.fill("#bruEin", roh); await page.click("#bruPruef");
  await expect(page.locator("#bruMeldung")).toHaveClass(/info/);
  await page.fill("#bruEin", await page.evaluate(() => MS_BR_UEBEN.antwort(MS_BR_UEBEN.aktuell())));
  await page.press("#bruEin", "Enter");
  await expect(page.locator("#bruMeldung")).toHaveClass(/gut/);
  await page.click("#bruWeiter");
  await page.fill("#bruEin", "999/7"); await page.click("#bruPruef");
  await expect(page.locator("#bruMeldung")).toHaveClass(/nein/);
  await expect(page.locator("#bruWeg")).toBeHidden();
  await page.fill("#bruEin", "998/7"); await page.click("#bruPruef");
  await expect(page.locator("#bruWeg")).toBeVisible();
  await expect(page.locator("#bruStand")).toContainText("1 von 2");
  expect(f).toEqual([]);
});

test("Eigene Aufgabe zeigt den alten Rechner, zurück zeigt wieder die Aufgaben; keine Stufen in der Kopfleiste", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/brueche/?tab=ueben");
  await page.waitForFunction(() => window.MS_BR_UEBEN);
  await expect(page.locator("#btnLeicht")).toBeHidden();
  await page.click("#bruEigen");
  await expect(page.locator("#eigenePanel")).toBeVisible();
  await expect(page.locator("#bruKarte")).toBeHidden();
  await page.click("#bruZurueck");
  await expect(page.locator("#bruKarte")).toBeVisible();
  await expect(page.locator("#eigenePanel")).toBeHidden();
  expect(f).toEqual([]);
});
