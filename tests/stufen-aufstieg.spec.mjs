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

// 19.12.2026: Kacheln ohne eigenen Einbau – MS_AUFSTIEG.auto (Tabelle K in /stufen-aufstieg.js) hört auf „task:result“
const AUTO = ["brueche", "prozent", "groessen", "matrizen", "potenzen", "sachaufgaben", "binome", "schriftlich", "waage", "linear", "quadratisch", "zinsen"];
for (const k of AUTO) {
  test(`${k}: 5 richtig in Folge → nächste Stufe angeboten, Ja holt eine Aufgabe der nächsten Stufe`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "Logik – einmal genügt");
    const f = await vorbereiten(page);
    await page.addInitScript(() => document.addEventListener("task:neu", (e) => { (window.__neu = window.__neu || []).push(e.detail.type); }));
    await page.goto(`/${k}/?tab=ueben`);
    await page.waitForFunction(() => window.MS_AUFSTIEG && MS_AUFSTIEG.aktiv && window.MS_TASK);
    await page.evaluate(() => { const b = [...document.querySelectorAll("button,[role=tab]")].filter((e) => /^\s*Üben\s*$/.test(e.textContent)); if (b.length) b[b.length - 1].click(); });
    if (k === "waage") await page.click("#glNeu");
    const ex = { binome: "#bnKEx", schriftlich: "#srKEx", linear: "#fkKEx", quadratisch: "#fkKEx" }[k];
    if (ex) await page.click(ex);   // klassische Übung neben der Aufgaben-Karte
    const r = await page.evaluate(async () => {
      const c = MS_AUFSTIEG.K[location.pathname.split("/")[1]];
      for (let i = 0; i < 4; i++) MS_TASK.melde(MS_TASK.erzeuge(c.typ, { level: c.reihe[0], anzeige: false }), true);
      const vorher = document.querySelectorAll(".ms-auf").length;
      MS_TASK.melde(MS_TASK.erzeuge(c.typ, { level: c.reihe[0], anzeige: false }), true);
      return { vorher, typ: c.typ, naechste: c.reihe[1] };
    });
    expect(r.vorher).toBe(0);
    await expect(page.locator(".ms-auf")).toBeVisible();
    // ein Ergebnis aus einer anderen Stufe beginnt die Zählung neu, „Noch hierbleiben“ blendet aus
    await page.click(".ms-auf .ms-auf-nein");
    await expect(page.locator(".ms-auf")).toHaveCount(0);
    await page.evaluate(() => { const c = MS_AUFSTIEG.K[location.pathname.split("/")[1]]; for (let i = 0; i < 5; i++) MS_TASK.melde(MS_TASK.erzeuge(c.typ, { level: c.reihe[0], anzeige: false }), true); });
    await expect(page.locator(".ms-auf")).toBeVisible();
    const lv = await page.evaluate(() => new Promise((res) => {
      const c = MS_AUFSTIEG.K[location.pathname.split("/")[1]], alt = MS_TASK.erzeuge;
      MS_TASK.erzeuge = function (id, o) { const t = alt.apply(this, arguments); if (id === c.typ) res(t.__t.level); return t; };   // Funktions-Kacheln holen immer mit anzeige:false
      document.querySelector(".ms-auf .ms-auf-ja").click();
      setTimeout(() => res(null), 2000);
    }));
    expect(lv).toBe(r.naechste);
    await expect(page.locator(".ms-auf")).toHaveCount(0);
    expect(f).toEqual([]);
  });
}

test("Aufstiegs-Angebot nicht in Runden (?aufgabe=…)", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/matrizen/?tab=ueben&aufgabe=" + encodeURIComponent("math.matrizen:1:4242"));
  await page.waitForFunction(() => window.MS_AUFSTIEG && MS_AUFSTIEG.aktiv);
  await page.evaluate(() => { for (let i = 0; i < 5; i++) MS_TASK.melde(MS_TASK.erzeuge("math.matrizen", { level: 1, anzeige: false }), true); });
  await page.waitForTimeout(200);
  await expect(page.locator(".ms-auf")).toHaveCount(0);
  expect(f).toEqual([]);
});
