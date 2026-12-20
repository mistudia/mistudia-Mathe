// tests/serlo-luecken.spec.mjs – 19.12.2026: Aufgabenarten aus dem serlo-Vergleich
//   • Gleichungssysteme „Wie viele Lösungen?“ (Stufe 5), • Zinsen/Prozent Stufe 2 (Prozentpunkte, Kette …), • Gleichungen Stufe 9 Ungleichungen
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test("Ungleichungen: Antworten lesen (x < 3, Intervalle, Doppel-Ungleichung)", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Logik");
  const f = await vorbereiten(page); await page.goto("/gleichungen/");
  const r = await page.evaluate(() => {
    const { lesUngl: L, unglGleich: G } = MS_GL_TEST, I = Infinity;
    const T = (s, z) => { const u = L(s); return [s, !!u && G(u, z)]; };
    const lt3 = { lo: -I, hi: 3, loC: false, hiC: false }, ge2 = { lo: -2, hi: I, loC: true, hiC: false }, dop = { lo: -1, hi: 4, loC: false, hiC: true };
    return [T("x < 3", lt3), T("x<3", lt3), T("3 > x", lt3), T("]−∞; 3[", lt3), T("(-inf, 3)", lt3), T("]-∞;3[", lt3),
      T("x ≥ −2", ge2), T("x >= -2", ge2), T("-2 <= x", ge2), T("[-2; ∞[", ge2), T("[−2, inf)", ge2),
      T("−1 < x ≤ 4", dop), T("-1<x<=4", dop), T("4 >= x > -1", dop), T("]-1; 4]", dop), T("(-1, 4]", dop),
      ["falsch x ≤ 3", !G(L("x ≤ 3"), lt3)], ["falsch x > 3", !G(L("x > 3"), lt3)], ["falsch [−1; 4]", !G(L("[-1; 4]"), dop)], ["Unsinn", L("x = 3") === null && L("abc") === null]];
  });
  expect(r.filter((x) => !x[1])).toEqual([]);
  expect(f).toEqual([]);
});

test("Ungleichungen: Stufe 9 üben – Zeichen umdrehen im Lösungsweg, Antwort als Intervall", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/gleichungen/?stufe=9");
  await expect(page.locator("#unglZ")).toBeVisible();
  await expect(page.locator(".antwortzeile")).toBeHidden();
  const ans = await page.evaluate(() => MS_TASK.typ("math.gleichung.ungleichung").answer(MS_TASK.erzeuge("math.gleichung.ungleichung", { seed: 7, level: 9 })));
  expect(ans).toMatch(/x/);
  // die angezeigte Aufgabe mit ihrer eigenen Lösung beantworten: Lösung aus dem Lösungsweg lesen
  await page.click("#loesBtn");
  await expect(page.locator("#weg")).toContainText("L =");
  await page.click("#weiter");
  await page.fill("#unglIn", "Unsinn"); await page.click("#unglPr");
  await expect(page.locator("#meldung")).toContainText("nicht lesen");
  expect(f).toEqual([]);
});

test("Gleichungssysteme: Wie viele Lösungen? und Zinsen Stufe 2", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/gleichungssysteme/?tab=ueben");
  await page.click("#gsKEx");   // 20.12.2026: bisherige Übung = „Klassische Übung“ neben der Aufgaben-Karte
  await page.locator("#uArt button", { hasText: "Wie viele" }).click();
  await expect(page.locator("[data-anz]")).toHaveCount(3);
  await page.locator("[data-anz]").first().click();
  await expect(page.locator("#uLoesung")).toBeVisible();
  await page.goto("/zinsen/?tab=ueben");
  await page.evaluate(() => document.querySelector('[data-tab="ueben"]').click());
  await page.locator('#uStufe button[data-k="2"]').click();
  await page.fill("#uAntwort", "1"); await page.click("#pruefen"); await page.fill("#uAntwort", "2"); await page.click("#pruefen");
  await expect(page.locator("#uLauf")).toBeVisible();
  expect(f).toEqual([]);
});
