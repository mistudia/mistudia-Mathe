// tests/stufen-aufstieg.spec.mjs – 19.12.2026: nach 5 richtigen Antworten in Folge wird die nächste Stufe angeboten (/stufen-aufstieg.js)
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test("Bruchterme: 5 richtig in Folge → „Stufe 2 probieren?“, Ja wechselt die Stufe", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/bruchterme/?tab=ueben");
  await page.click('#stufen button[data-s="1"]');
  const richtig = async () => {
    const ans = await page.evaluate(() => MS_TASK.typ("math.bruchterme").answer(MS_BT_TEST.aktuell()));
    await page.fill("#eingabe", ans); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toHaveClass(/gut/);
  };
  for (let i = 0; i < 4; i++) { await richtig(); await expect(page.locator(".ms-auf")).toHaveCount(0); await page.click("#weiterBtn"); }
  await richtig();
  await expect(page.locator(".ms-auf")).toBeVisible();
  await expect(page.locator(".ms-auf")).toContainText("Stufe 2");
  await page.click(".ms-auf .ms-auf-ja");
  await expect(page.locator('#stufen button[data-s="2"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#lvMarke")).toContainText("Stufe 2");
  await expect(page.locator(".ms-auf")).toHaveCount(0);
  expect(f).toEqual([]);
});

test("Terme und Gleichungen haben Stufenwahl und den Aufstiegs-Baustein", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/terme/");
  await page.evaluate(() => document.querySelector('.tabs button[data-tab="ueben"]').click());
  await expect(page.locator("#stufen button")).toHaveCount(4);
  await page.click('#stufen button[data-s="3"]');
  await expect(page.locator('#stufen button[data-s="3"]')).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => typeof MS_AUFSTIEG)).toBe("object");
  await page.goto("/gleichungen/");
  expect(await page.evaluate(() => typeof MS_AUFSTIEG)).toBe("object");
  expect(f).toEqual([]);
});
