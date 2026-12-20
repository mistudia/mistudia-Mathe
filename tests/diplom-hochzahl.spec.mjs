// tests/diplom-hochzahl.spec.mjs – 19.12.2026 (Wünsche Markus, zweite Runde):
//   1×1-Diplom (Bild mit VocabBoss-Logo), Hochzahl-Hilfe (x²), Binome: erneutes Prüfen sichtbar, Fehler finden ohne „(x)²“,
//   Aufgaben-Leiste („Vorherige Aufgabe“) in weiteren Kacheln, Kopplungs-Hinweis beim Wiederholen, neue serlo-Aufgaben.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test("1×1-Diplom: Bild wird gezeichnet (mit VocabBoss-Logo), Elefant gespiegelt", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "einmal reicht");
  const f = await vorbereiten(page); await page.goto("/einmaleins/");
  await page.evaluate(() => { try { zeigeDiplom(); } catch (e) {} });
  const ok = await page.evaluate(() => EE_DIPLOM_BILD().then((cv) => cv.width > 2000));
  expect(ok).toBe(true);
  await expect(page.locator("#diplomLogoVB")).toHaveAttribute("src", "/img/logo-vocabboss.png");
  // Elefant schaut zur Mitte: Regel mit scaleX(-1) (das Diplom selbst ist hier versteckt, darum über die Stilregeln geprüft)
  expect(await page.evaluate(() => [...document.styleSheets].some((sh) => { try { return [...sh.cssRules].some((r) => /elefantZertifikat/.test(r.selectorText || "") && /scaleX\(-1\)/.test(r.cssText)); } catch (e) { return false; } }))).toBe(true);
  expect(f).toEqual([]);
});

test("Binome: Hochzahl-Knopf schreibt ^2, erneutes Prüfen zeigt „Versuch 2“", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/binome/");
  await page.click("#bnKEx");   // 20.12.2026: Ausmultiplizieren mit Pfeilen = „Klassische Übung“ neben der Aufgaben-Karte
  const e = page.locator("#ergebnis");
  await e.click(); await page.keyboard.type("x");
  await page.locator('.ms-hoch .hk[data-s="^2"]').click();
  expect(await e.textContent()).toBe("x^2");
  await page.click("#btnPruefen");
  await expect(page.locator("#status")).toHaveClass(/schlecht/);
  await e.click(); await page.keyboard.type("+1");
  await expect(page.locator("#status")).toHaveText("");
  await page.click("#btnPruefen");
  await expect(page.locator("#status")).toContainText("Versuch 2");
  await page.locator(".ms-hoch .hh").click();
  await expect(page.locator(".ms-hoch .he")).toContainText("neben der 1");
  await expect(page.locator(".mav-leiste")).toHaveCount(1);
  expect(f).toEqual([]);
});

test("Fehler finden (Binome): nie „(x)²“, drittes Binom richtig als b · (−b)", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Logik");
  const f = await vorbereiten(page); await page.goto("/binome/");
  await page.click("#bnKEx");   // 20.12.2026: Ausmultiplizieren mit Pfeilen = „Klassische Übung“ neben der Aufgaben-Karte
  const r = await page.evaluate(() => { const o = []; for (let i = 0; i < 300; i++) { const A = MS_FF.gen.binome(); o.push(A.zeilen.join(" | ") + " → " + A.richtig); } return o; });
  expect(r.filter((s) => s.includes("(x)"))).toEqual([]);
  expect(r.some((s) => /x² \+ \d · \(−\d\)/.test(s))).toBe(true);
  expect(f).toEqual([]);
});

test("Wiederholen: ohne Kopplung Kasten „Fortschritt sichern“", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/wiederholen/");
  await expect(page.locator("#whKoppel .msk-hw")).toBeVisible({ timeout: 10000 });
  await expect(page.locator("#whKoppel")).toContainText("Fortschritt sichern");
  expect(f).toEqual([]);
});

test("Neue Aufgaben: Maßstab, Laufzeit, Prozent-Vierfeldertafel – eigene Lösung stimmt", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Logik");
  const f = await vorbereiten(page);
  const such = async (url, id, lv, feld, werte) => { await page.goto(url); return page.evaluate(([id, lv, feld, werte]) => {
    const T = MS_TASK.typ(id), gef = {};
    for (let s = 1; s < 1500; s++) { const A = MS_TASK.erzeuge(id, { seed: s, level: lv, anzeige: false }); const k = A[feld]; if (werte.includes(k) && !gef[k]) gef[k] = T.check(A, T.answer(A)).ok; }
    return gef; }, [id, lv, feld, werte]); };
  expect(await such("/strahlensatz/", "math.strahlensatz", 1, "typ", ["mk", "mm", "mf"])).toEqual({ mk: true, mm: true, mf: true });
  expect(await such("/zinsen/", "math.zinsen", 2, "typ", ["laufz", "laufz2"])).toEqual({ laufz: true, laufz2: true });
  expect(await such("/wahrscheinlichkeit/", "math.wahrscheinlichkeit", 1, "art", ["proz"])).toEqual({ proz: true });
  // Laufzeit: Rechnung stimmt (kleinste ganze Zahl n)
  await page.goto("/zinsen/");
  const lz = await page.evaluate(() => { for (let s = 1; s < 800; s++) { const A = MS_TASK.erzeuge("math.zinsen", { seed: s, level: 2, anzeige: false }); if (A.typ === "laufz") { const q = 1 + A.p / 100; return A.K * Math.pow(q, A.l) >= A.Z - 1e-9 && A.K * Math.pow(q, A.l - 1) < A.Z; } } return null; });
  expect(lz).toBe(true);
  expect(f).toEqual([]);
});

test("Aufgaben-Leiste auch in Funktions-Kacheln (nur im Üben) und beim Dreieck (nur Aufgaben)", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "einmal reicht");
  const f = await vorbereiten(page);
  for (const s of ["linear", "rational"]) {
    await page.goto("/" + s + "/");
    await expect(page.locator(".mav-leiste:visible")).toHaveCount(0);
    await page.click("#modUeb");
    await page.click("#fkKEx");   // 20.12.2026: schrittweise Untersuchung = „Klassische Übung“ neben der Aufgaben-Karte
    await expect(page.locator(".mav-leiste:visible")).toHaveCount(1);
    for (let i = 0; i < 6; i++) { const z = page.locator('.u-schritt:not(.u-ok):not(.u-gez) [data-u="zeigen"]').first(); if (!(await z.count())) break; await z.click(); }
    await page.locator('.u-ende [data-u="neu"]').click();
    await expect(page.locator(".mav-punkte button.nein")).toHaveCount(1);
    await page.locator('.mav-pf[data-a="zur"]').click();
    await expect(page.locator(".mav-blick:visible")).toHaveCount(1);
    await page.click("#modErk");
    await expect(page.locator(".mav-leiste:visible")).toHaveCount(0);
  }
  await page.goto("/dreieck/"); await page.click("#drKEx"); await page.click("#tabAufg");
  await expect(page.locator(".mav-leiste:visible")).toHaveCount(1);
  await page.click("#neuA");
  await expect(page.locator(".mav-punkte button.offen")).toHaveCount(1);
  await page.click("#tabFrei");
  await expect(page.locator(".mav-leiste:visible")).toHaveCount(0);
  expect(f).toEqual([]);
});
