// tests/engine.spec.mjs – Aufgaben-Engine (Phase 2, packages/learning/task.js), 14.12.2026
// Für jede Kachel, die ihre Aufgaben über MS_TASK anbietet, und jede Stufe mit vielen Startwerten:
//   • gleicher Startwert + Stufe → genau dieselbe Aufgabe (Voraussetzung für „falsche Aufgaben wiederholen“)
//   • die eigene Lösung (answer) wird von check als richtig erkannt
//   • eine leere Antwort ist nie richtig
// Dazu: das Ereignis „task:result“ kommt beim Üben mit allen Feldern an und zählt einmal in /fortschritt.js.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

const KACHELN = { gleichungen: 4, stellenwert: 2, bruchterme: 1, wurzelfunktion: 2, signifikanz: 2, raum: 2, sachaufgaben: 1, abbildungen: 2, strahlensatz: 2, daten: 2, terme: 1, linear: 2, quadratisch: 2, polynom: 2, rational: 2, prozent: 2, brueche: 1,
  dreisatz: 1, integral: 2, pythagoras: 2, vektoren: 2, beruehmt: 0, "physik/bewegung": 2,
  zinsen: 1, exponential: 2, logarithmus: 2, binomial: 2, normalverteilung: 2, "physik/strom": 2, "physik/dichte": 2, "physik/druck": 1, "physik/optik": 1, "physik/energie": 1, "physik/waerme": 1, "physik/magnet": 1, "physik/schall": 1, "physik/hebel": 1, "physik/haushalt": 1, "physik/atom": 1, "physik/wellen": 1, "physik/impuls": 1, "physik/felder": 1, "physik/stromkreis": 1, "physik/induktion": 1, "physik/kernenergie": 1, "physik/teilchen": 1, "physik/schwingung": 1, "physik/astronomie": 1, "physik/quanten": 1, "physik/relativ": 1,
  potenzen: 1, wahrscheinlichkeit: 2, trigonometrie: 2, kombinatorik: 1, matrizen: 1,
  "grosses-einmaleins": 1, teilbarkeit: 2, negativ: 2, flaechen: 2, koerper: 2,
  symmetrie: 2, winkel: 2, gleichungssysteme: 2, schnittpunkte: 2, graphen: 2,
  dreieck: 2, binome: 2, differential: 2, sinus: 1, groessen: 1,
  einmaleins: 1, schriftlich: 2, rechengesetze: 2, waage: 1, geschichte: 3, berufe: 1, griechisch: 2 };   // 0 = mindestens einer (je berühmte Aufgabe ein Typ)
const N = 300;

test.describe("Aufgaben-Engine", () => {
  test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "Logik – einmal genügt"); });

  for (const [k, typen] of Object.entries(KACHELN)) {
    test(`${k}: Startwert reproduzierbar, eigene Lösung richtig (${N} je Stufe)`, async ({ page }) => {
      const f = await vorbereiten(page);
      await page.goto(`/${k}/`);
      await page.waitForFunction(() => window.MS_TASK && MS_TASK.typen().length > 0);
      const r = await page.evaluate((N) => {
        const fehler = [], zaehl = {};
        for (const id of MS_TASK.typen()) {
          const d = MS_TASK.typ(id);
          for (const level of d.levels) {
            for (let seed = 1; seed <= N; seed++) {
              let a, b;
              try { a = MS_TASK.erzeuge(id, { seed, level }); b = MS_TASK.erzeuge(id, { seed, level }); }
              catch (e) { fehler.push(`${id} L${level} s${seed}: ${e.message}`); continue; }
              if (JSON.stringify(a) !== JSON.stringify(b)) fehler.push(`${id} L${level} s${seed}: nicht reproduzierbar`);
              const ans = d.answer(a), ok = MS_TASK.pruefe(a, ans);
              if (!ok.ok) fehler.push(`${id} L${level} s${seed}: eigene Lösung ${JSON.stringify(ans)} abgelehnt`);
              if (MS_TASK.pruefe(a, "").ok) fehler.push(`${id} L${level} s${seed}: leere Antwort gilt als richtig`);
              zaehl[id] = (zaehl[id] || 0) + 1;
            }
          }
        }
        return { fehler: fehler.slice(0, 15), anzahl: fehler.length, zaehl };
      }, N);
      if (typen) expect(Object.keys(r.zaehl).length, JSON.stringify(r.zaehl)).toBe(typen);
      else expect(Object.keys(r.zaehl).length, JSON.stringify(r.zaehl)).toBeGreaterThan(5);
      expect(r.fehler, `${r.anzahl} Fehler`).toEqual([]);
      expect(f).toEqual([]);
    });
  }

  test("Üben meldet task:result (mit Startwert, Dauer, „Lösung gezeigt“) und zählt einmal im Fortschritt", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/stellenwert/?tab=ueben&aufgabe=math.stellenwert:1:4242");   // 20.12.2026: alte Übung = Klassische Übung (Karte wartet)
    await page.waitForFunction(() => window.MS_TASK && window.MS_FS);
    await page.evaluate(() => { window.__ev = []; document.addEventListener("task:result", (e) => window.__ev.push(e.detail)); });
    const vorher = await page.evaluate(() => { const k = MS_FS.summe().kacheln.stellenwert; return k ? k.r + k.f : 0; });
    await page.click("#loesBtn");
    await page.waitForTimeout(300);
    const ev = await page.evaluate(() => window.__ev);
    expect(ev.length).toBe(1);
    expect(ev[0]).toMatchObject({ subject: "math", topic: "zahlen-stellenwert", type: "math.stellenwert", level: 1, ok: false, shown: true });
    expect(typeof ev[0].seed).toBe("number");
    const nachher = await page.evaluate(() => { const k = MS_FS.summe().kacheln.stellenwert; return k ? k.r + k.f : 0; });
    expect(nachher - vorher).toBe(1);
    const fehlerListe = await page.evaluate(() => MS_TASK.fehler());
    expect(fehlerListe.some((x) => x.type === "math.stellenwert" && x.seed === ev[0].seed)).toBe(true);
    expect(f).toEqual([]);
  });
});
