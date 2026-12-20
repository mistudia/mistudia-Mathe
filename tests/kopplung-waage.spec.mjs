// tests/kopplung-waage.spec.mjs – 19.12.2026 (Wünsche Markus):
//   • Bestenliste 1×1: Hinweis „So kommst du in die Bestenliste“ mit Knopf zu VocabBoss (Code holen) + Code-Feld; weg, sobald gekoppelt
//   • Physik-Startseite: Kopplung mit VocabBoss (eigene Domain → eigener Speicher)
//   • Waage abspielen (Bruchterme, Gleichungen): langsamer, Pause, Schritt vor/zurück, Tempo
//   • serlo-Lücken: lineare Funktionen Stufe 4 (Sachaufgaben), Flächen Stufe 5 (Kreisteile), Potenzen „Nenner rational machen“
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

test("1×1: Hinweis zur Bestenliste mit Knopf zu VocabBoss, verschwindet nach dem Koppeln", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/einmaleins/");
  const box = page.locator("#eeKoppel .msk-hw");
  await expect(box).toBeVisible({ timeout: 10000 });
  await expect(box).toContainText("Bestenliste");
  const href = await box.locator("a.msk-hol").getAttribute("href");
  expect(href).toContain("https://vocabboss.com/?open=mathLinkBtn");
  expect(decodeURIComponent(href)).toContain("zurueck=http://localhost:8790/einmaleins/");
  await expect(box.locator("input[name=code]")).toBeVisible();
  // falscher Code (Format) → Meldung, ohne Netz
  await box.locator("input[name=code]").fill("12");
  await box.locator("button[type=submit]").click();
  await expect(page.locator("#eeKoppel .msk-err")).toBeVisible();
  // gekoppelt (Code im Speicher) → kein Hinweis mehr
  await page.evaluate(() => localStorage.setItem("msMathVbCode", "ABCD2345"));
  await page.reload();
  await page.waitForTimeout(1500);
  await expect(page.locator("#eeKoppel .msk-hw")).toHaveCount(0);
  expect(f).toEqual([]);
});

test("1×1 und Mathe-Startseite: Kopplungs-Kasten gut lesbar (Tag und Nacht)", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Kontrast einmal reicht");
  for (const nacht of [false, true]) {
    await page.addInitScript((n) => { try { localStorage.setItem("msNacht", n ? "1" : "0"); localStorage.setItem("msMathLang", "de"); } catch (e) {} }, nacht);
    await page.goto("/einmaleins/");
    await expect(page.locator("#eeKoppel .msk-hw")).toBeVisible({ timeout: 10000 });
    const k = (await kontrastFehler(page, 300)).filter((x) => /Bestenliste|VocabBoss|Code|Koppeln|Profil/.test(JSON.stringify(x)));
    expect(k, (nacht ? "Nacht: " : "Tag: ") + JSON.stringify(k)).toEqual([]);
    await page.goto("/");
    await expect(page.locator("#konto.msk-box")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#konto a.msk-hol")).toBeVisible();
    const k2 = (await kontrastFehler(page, 300)).filter((x) => /VocabBoss|Code|Koppeln|Bestenlisten|Profil/.test(JSON.stringify(x)));
    expect(k2, (nacht ? "Nacht: " : "Tag: ") + JSON.stringify(k2)).toEqual([]);
  }
});

test("Physik-Startseite: Kasten zum Koppeln mit VocabBoss", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/");
  const box = page.locator("#konto.msk-box");
  await expect(box).toBeVisible({ timeout: 10000 });
  await expect(box).toContainText("VocabBoss");
  await expect(box.locator("a.msk-hol")).toHaveAttribute("href", /open=mathLinkBtn/);
  expect(f).toEqual([]);
});

test("Waage abspielen (Bruchterme): Pause hält an, Schritt vor, Tempo wird gemerkt", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/bruchterme/");
  await page.locator(".zr-chips button", { hasText: "Bruchgleichungen" }).click();   // 19.12.2026: Thema als Chip in „Erklärung“
  await page.locator(".ms-wanim-knopf").first().click();
  const pause = page.locator('.ms-wanim-b[data-w="pause"]');
  await expect(pause).toContainText("Pause");
  await page.waitForTimeout(300);
  await pause.click();
  await expect(pause).toContainText("Weiter");
  const vor = await page.locator(".ms-wanim-an").first().getAttribute("data-i");
  await page.waitForTimeout(3000);
  expect(await page.locator(".ms-wanim-an").first().getAttribute("data-i")).toBe(vor);
  await page.locator('.ms-wanim-b[data-w="vor"]').click();
  expect(+(await page.locator(".ms-wanim-an").first().getAttribute("data-i"))).toBeGreaterThan(+vor);
  await page.locator('.ms-wanim-t[data-v="1.7"]').click();
  expect(await page.evaluate(() => localStorage.getItem("msWaageTempo"))).toBe("1.7");
  expect(f).toEqual([]);
});

test("Waage abspielen (Gleichungen): gleiche Knöpfe", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/gleichungen/?stufe=3");
  await page.click("#loesBtn");
  const k = page.locator("#weg .glWaageSpiel").first();
  await expect(k).toBeVisible();
  await k.click();
  await expect(page.locator('.gl-wanim .ms-wanim-b[data-w="pause"]')).toBeVisible();
  await page.locator('.gl-wanim .ms-wanim-b[data-w="pause"]').click();
  await expect(page.locator('.gl-wanim .ms-wanim-b[data-w="pause"]')).toContainText("Weiter");
  expect(f).toEqual([]);
});

test("Lineare Funktionen Stufe 4: Sachaufgabe lösen, Text wechselt mit der Sprache", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/linear/");
  await page.click("#modUeb");
  await page.click("#fkKEx");   // 20.12.2026: schrittweise Untersuchung = „Klassische Übung“
  await page.locator('[data-stufe="4"]').click();
  await expect(page.locator(".u-aufgabe")).toContainText(/x = /);
  // alle Schritte mit der eigenen Lösung beantworten
  for (let i = 0; i < 4; i++) {
    const s = page.locator(".u-schritt:not(.u-ok):not(.u-gez)").first();
    if (!(await s.count())) break;
    await s.locator('[data-u="zeigen"]').click();
  }
  await expect(page.locator(".u-ende")).toBeVisible();
  const de = await page.locator(".u-aufgabe").textContent();
  await page.evaluate(() => MS_LANG.apply("en"));
  const en = await page.locator(".u-aufgabe").textContent();
  expect(en).not.toBe(de);
  expect(en).toMatch(/x = /);
  expect(f).toEqual([]);
});

test("Flächen Stufe 5 (Kreisteile) und Potenzen „Nenner rational machen“", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/flaechen/?tab=ueben");
  for (let seed = 1; seed <= 6; seed++) {
    const r = await page.evaluate((s) => { const A = MS_TASK.erzeuge("math.flaechen", { seed: s, level: 5, anzeige: false }); const T = MS_TASK.typ("math.flaechen"); return { k: A.k, ok: T.check(A, T.answer(A)).ok }; }, seed);
    expect(r.ok).toBe(true);
  }
  await page.goto("/potenzen/");
  const tab = page.locator('[data-zr="ueben"]:visible, [data-tab="ueben"]:visible'); if (await tab.count()) await tab.first().click();   // 19.12.2026: zwei Reiter (/zwei-reiter.js)
  await page.locator('[data-typ="nenner"]').click();
  for (const st of [1, 2, 3]) {
    await page.locator(`[data-st="${st}"]`).click();
    await expect(page.locator("#auftrag")).toContainText("Nenner");
    const ans = await page.evaluate(() => { const T = MS_TASK.typ("math.potenzen"); for (let s = 4; s < 400; s += 7) { const A = MS_TASK.erzeuge("math.potenzen", { seed: s * 7 + 4, level: 3, anzeige: false }); if (A.typ === "nenner") return { a: T.answer(A), ok: T.check(A, T.answer(A)).ok }; } return null; });
    expect(ans && ans.ok).toBe(true);
  }
  expect(f).toEqual([]);
});
