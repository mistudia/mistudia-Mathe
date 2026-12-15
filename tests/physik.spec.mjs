// tests/physik.spec.mjs – 15.12.2026: Physik-Vorschau (/physik/), Größen mit Einheit (/physics-core/groessen.js),
// Kachel „Bewegung“ mit Aufgaben-Engine (Fach physics, eigener Abgleich je Fach), Sterne je Thema auf Klassen- und
// Themenseiten (/learning/meister.js, nur gegen dist/, dort entstehen die Seiten), neu angeschlossene Mathe-Kacheln.
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { ROOT, vorbereiten } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

const DIST = fs.existsSync(path.join(ROOT, "klasse", "index.html"));
const SPRACHEN = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
async function ereignisse(page) { await page.evaluate(() => { window.__ev = []; document.addEventListener("task:result", (e) => window.__ev.push(e.detail)); }); }

test.describe("Physik-Vorschau und Größen", () => {
  test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "Logik – einmal genügt"); });

  test("Größen: gleiche Größe in anderer Einheit gilt, fehlende/falsche Einheit wird erkannt", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/bewegung/");
    const r = await page.evaluate(() => {
      const v = (a, s, o) => MS_GR.vergleiche(a, s, o).grund;
      return [v("60 m", "60 m"), v("0,06 km", "60 m"), v("6000cm", "60 m"), v("60", "60 m"), v("60 s", "60 m"), v("59 m", "60 m"),
        v("90 km/h", "25 m/s"), v("2,5 m/s²", "2.5 m/s^2"), v("1,2·10^3 m", "1.2 km"), v("1.2e3 m", "1,2 km"), v("12 Sekunden", "12 s"),
        v("1.250 m", "1250 m"), v("1.250 m", "1.25 m", { lang: "en" }), v("5 kWh", "18 MJ"), v("5 parsec", "1 m"), v("", "1 m")];
    });
    expect(r).toEqual(["ok", "ok", "ok", "ohneEinheit", "dimension", "wert", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "unbekannt", "leer"]);
    expect(f).toEqual([]);
  });

  test("Startseite Physik: Lehrplan je Schulart (Gymnasium 7–13, Realschule I und II/III, Mittelschule), Kacheln verlinkt, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/");
    await expect(page.locator("details.jg")).toHaveCount(7);
    for (const [sa, n] of [["rs1", 4], ["rs23", 3], ["ms", 5], ["gy", 7]]) { await page.click(`#saWahl [data-sa="${sa}"]`); await expect(page.locator("details.jg")).toHaveCount(n); }
    await expect(page.locator('#lehrplan .niv').first()).toBeAttached();
    await expect(page.locator('a.chip[href="strom/"]').first()).toBeAttached();
    await expect(page.locator('a.chip[href="dichte/"]').first()).toBeAttached();
    await expect(page.locator('a.chip[href="bewegung/"]').first()).toBeVisible();
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      expect(await page.locator("html").getAttribute("dir")).toBe(l === "ar" ? "rtl" : "ltr");
      if (l !== "de") expect(await page.locator("#kB").textContent()).not.toBe("Bewegung");
    }
    expect(f).toEqual([]);
  });

  test("Bewegung: Einheit fehlt → Hinweis ohne Versuch, richtige Größe in anderer Einheit → richtig, Ergebnis im Fach Physik", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/bewegung/?tab=ueben&aufgabe=physics.bewegung:2:7");
    await ereignisse(page);
    await expect(page.locator("#stufen button[data-s='2']")).toHaveAttribute("aria-pressed", "true");
    const soll = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.bewegung", { seed: 7, level: 2, anzeige: false }); return { si: A.si, ges: A.ges }; });
    await page.fill("#eingabe", String(Math.round(soll.si * 1000) / 1000).replace(".", ","));
    await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    expect(await page.evaluate(() => window.__ev.length)).toBe(0);
    // in SI-Einheit statt der gesuchten Einheit eingeben – gilt trotzdem
    const si = { s: "m", v: "m/s", t: "s", a: "m/s²" }[soll.ges[0]];
    await page.fill("#eingabe", (Math.round(soll.si * 1000) / 1000 + " " + si).replace(".", ","));
    await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    const ev = await page.evaluate(() => window.__ev);
    expect(ev[0]).toMatchObject({ subject: "physics", type: "physics.bewegung", level: 2, seed: 7, ok: true, topic: "geschwindigkeit" });
    // Mathe-Kachelfortschritt bleibt unberührt
    expect(await page.evaluate(() => Object.keys((window.MS_FS && MS_FS.summe().kacheln) || {}).filter((k) => /physik/.test(k)).length)).toBe(0);
    // Stufe 3 läuft als eigener Typ für das Thema „beschleunigung“
    await page.click("#stufen button[data-s='3']");
    await page.click("#loesBtn");
    expect((await page.evaluate(() => window.__ev))[1]).toMatchObject({ type: "physics.beschleunigung", topic: "beschleunigung", shown: true });
    expect(f).toEqual([]);
  });

  test("Elektrischer Strom: mA statt A gilt, falsche Einheit gibt Hinweis, Stufe 4 meldet Thema elektrische-energie", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/strom/?tab=ueben&aufgabe=physics.strom:1:3");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.strom", { seed: 3, level: 1, anzeige: false }); return { si: A.si, z: A.ges[0] }; });
    const alt = { U: [A.si * 1000, "mV"], I: [A.si * 1000, "mA"], R: [A.si / 1000, "kΩ"] }[A.z];
    await page.fill("#eingabe", "5 s"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", (Math.round(alt[0] * 10000) / 10000 + " " + alt[1]).replace(".", ","));
    await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.strom", level: 1, seed: 3, ok: true, topic: "elektrischer-strom", subject: "physics" });
    await page.click("#stufen button[data-s='4']"); await page.click("#loesBtn");
    expect((await page.evaluate(() => window.__ev))[1]).toMatchObject({ type: "physics.leistung", topic: "elektrische-energie", shown: true });
    // Erklärung: Parallelschaltung rechnet den Gesamtwiderstand
    await page.click('[data-tab="erkl"]'); await page.click('#artWahl [data-a="parallel"]');
    await page.fill("#eR1", "10"); await page.fill("#eR2", "10"); await page.dispatchEvent("#eR2", "input");
    await expect(page.locator("#eRech")).toContainText("= 5 Ω");
    expect(f).toEqual([]);
  });

  test("Dichte und Kräfte: g/ml statt g/cm³ gilt, Erklärung rechnet und zeigt schwimmt/sinkt, Stufe 3 meldet Thema kraefte, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/dichte/?tab=ueben&aufgabe=physics.dichte:1:4");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.dichte", { seed: 4, level: 1, anzeige: false }); return { si: A.si, z: A.ges[0] }; });
    const alt = { "ρ": [A.si / 1000, "g/ml"], m: [A.si * 1000, "g"], V: [A.si * 1000, "l"] }[A.z];
    await page.fill("#eingabe", "5 s"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", (Math.round(alt[0] * 1e6) / 1e6 + " " + alt[1]).replace(".", ","));
    await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.dichte", level: 1, seed: 4, ok: true, topic: "dichte", subject: "physics" });
    await page.click("#stufen button[data-s='3']"); await page.click("#loesBtn");
    expect((await page.evaluate(() => window.__ev))[1]).toMatchObject({ type: "physics.kraft", topic: "kraefte", shown: true });
    await page.click('[data-tab="erkl"]');
    await page.selectOption("#eStoff", "eisen"); await page.fill("#eV", "100"); await page.dispatchEvent("#eV", "input");
    await expect(page.locator("#dRech")).toContainText("790 g"); await expect(page.locator("#dRech")).toContainText("sinkt");
    await page.selectOption("#eStoff", "holz"); await expect(page.locator("#dRech")).toContainText("schwimmt");
    await page.selectOption("#eOrt", "mond"); await page.fill("#eM", "1"); await page.dispatchEvent("#eM", "input");
    await expect(page.locator("#kRech")).toContainText("1,62 N");
    await page.click('[data-tab="ueben"]');
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#ctx").textContent()) + (await page.locator("#dRech").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Druck und Auftrieb: kPa statt Pa gilt, Erklärung rechnet Druck, Schweredruck und Auftrieb, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/druck/?tab=ueben&aufgabe=physics.druck:2:5");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.druck", { seed: 5, level: 2, anzeige: false }); return { si: A.si, z: A.ges[0] }; });
    const alt = { p: [A.si / 1000, "kPa"], F: [A.si / 1000, "kN"], A: [A.si * 1e4, "cm²"] }[A.z];
    await page.fill("#eingabe", "5 s"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", (Math.round(alt[0] * 1e6) / 1e6 + " " + alt[1]).replace(".", ","));
    await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.druck", level: 2, seed: 5, ok: true, topic: "druck-auftrieb", subject: "physics" });
    await page.click('[data-tab="erkl"]');
    await page.fill("#eF", "600"); await page.fill("#eA", "300"); await page.dispatchEvent("#eA", "input");
    await expect(page.locator("#pRech")).toContainText("= 2 N/cm²");
    await page.selectOption("#eFl", "wasser"); await page.fill("#eH", "10"); await page.dispatchEvent("#eH", "input");
    await expect(page.locator("#sRech")).toContainText("98,1 kPa");
    await page.selectOption("#eSt", "holz"); await expect(page.locator("#aRech")).toContainText("steigt");
    await page.selectOption("#eSt", "eisen"); await expect(page.locator("#aRech")).toContainText("sinkt");
    await page.click('[data-tab="ueben"]');
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#ctx").textContent()) + (await page.locator("#aRech").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Optik: Winkel in ° (auch rad), Ziehen ändert den Einfallswinkel, Totalreflexion, Linse reell/virtuell, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/optik/?tab=ueben&aufgabe=physics.optik:2:3");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.optik", { seed: 3, level: 2, anzeige: false }); return { si: A.si }; });
    await page.fill("#eingabe", String(Math.round(A.si * 180 / Math.PI * 10) / 10).replace(".", ",")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    await page.fill("#eingabe", "3 cm"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", (Math.round(A.si * 10000) / 10000 + " rad").replace(".", ",")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.optik", level: 2, seed: 3, ok: true, topic: "optik", subject: "physics" });
    await page.click('[data-tab="erkl"]');
    await page.locator("#svgR").scrollIntoViewIfNeeded();
    const bb = await page.locator("#svgR").boundingBox();
    await page.mouse.move(bb.x + bb.width * 0.2, bb.y + bb.height * 0.5); await page.mouse.down();
    await page.mouse.move(bb.x + bb.width * 0.45, bb.y + bb.height * 0.1, { steps: 4 }); await page.mouse.up();
    await expect(page.locator("#rRech")).not.toContainText("α = 40°");
    await page.click('#richtung [data-r="raus"]'); await page.selectOption("#eSt", "glas"); await page.fill("#eB", "50"); await page.dispatchEvent("#eB", "input");
    await expect(page.locator("#bRech")).toContainText("Totalreflexion"); await expect(page.locator("#bRech")).toContainText("41,8°");
    await page.fill("#eF", "4"); await page.dispatchEvent("#eF", "input"); await page.fill("#eG", "12"); await page.dispatchEvent("#eG", "input");
    await expect(page.locator("#lRech")).toContainText("b = 6 cm");
    await page.fill("#eG", "3"); await page.dispatchEvent("#eG", "input");
    await expect(page.locator("#lRech")).toContainText("virtuell");
    await page.click('[data-tab="ueben"]');
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#ctx").textContent()) + (await page.locator("#lRech").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Energie und Arbeit: kJ statt J und km/h statt m/s gelten, Halfpipe läuft, Reibung erzeugt Wärme, Kran rechnet, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/energie/?tab=ueben&aufgabe=physics.energie:3:2");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.energie", { seed: 2, level: 3, anzeige: false }); return { si: A.si, z: A.ges[0] }; });
    const alt = A.z === "v" ? (Math.round(A.si * 3.6 * 100) / 100 + " km/h") : (Math.round(A.si * 100 * 10) / 10 + " cm");
    await page.fill("#eingabe", "5 kg"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", alt.replace(".", ",")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.energie", level: 3, seed: 2, ok: true, topic: "mechanische-energie", subject: "physics" });
    await page.click("#stufen button[data-s='4']");
    const B4 = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.energie", { seed: 9, level: 4, anzeige: false }); return MS_TASK.typ("physics.energie").answer(A); });
    expect(B4).toMatch(/J|W|%/);
    await page.click('[data-tab="erkl"]');
    await page.fill("#kM", "200"); await page.fill("#kH", "10"); await page.fill("#kT", "20"); await page.fill("#kEta", "50"); await page.dispatchEvent("#kEta", "input");
    await expect(page.locator("#kRech")).toContainText("= 19,62 kJ"); await expect(page.locator("#kRech")).toContainText("= 981 W"); await expect(page.locator("#kRech")).toContainText("= 39,24 kJ");
    await page.check("#eReib"); await page.click("#eLos"); await page.waitForTimeout(2500);
    const q = await page.evaluate(() => document.getElementById("eBalken").textContent);
    expect(q).toMatch(/Wärme[1-9]/);
    await page.click("#eLos");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#b_intro").textContent()) + (await page.locator("#kRech").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Wärme: °C und K für Temperaturunterschiede, Kurve ziehen zeigt Schmelzen/Sieden, Rechner, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/waerme/?tab=ueben&aufgabe=physics.waerme:1:4");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.waerme", { seed: 4, level: 1, anzeige: false }); return { si: A.si }; });
    await page.fill("#eingabe", "5 kg"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", String(Math.round(A.si) + " J")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.waerme", level: 1, seed: 4, ok: true, topic: "waerme-klima", subject: "physics" });
    const dt = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.waerme", { seed: 7, level: 2, anzeige: false }); return [A.ges[1], A.si]; });
    expect(["kg", "K", "°C"]).toContain(dt[0]);
    await page.click('[data-tab="erkl"]');
    const bb = await page.locator("#svgK").boundingBox();
    await page.mouse.click(bb.x + bb.width * (54 + 0.06 * 536) / 600, bb.y + 100);
    await expect(page.locator("#kWerte")).toContainText("schmilzt");
    await page.mouse.click(bb.x + bb.width * (54 + 0.6 * 536) / 600, bb.y + 100);
    await expect(page.locator("#kWerte")).toContainText("siedet");
    await page.selectOption("#wSt", "wasser"); await page.fill("#wM", "1"); await page.fill("#wT", "80"); await page.fill("#wP", "2000"); await page.dispatchEvent("#wP", "input");
    await expect(page.locator("#wRech")).toContainText("335,2 kJ"); await expect(page.locator("#wRech")).toContainText("168 s");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#k_intro").textContent()) + (await page.locator("#kWerte").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Abgleich je Fach: Physik geht mit p_subject physics, Mathe getrennt", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/bewegung/?tab=ueben");
    await page.waitForFunction(() => window.MS_LERN && window.MS_TASK);
    await page.evaluate(() => localStorage.setItem("msLernQueue", JSON.stringify([{ id: "m1", subject: "math", type: "math.daten", topic: "daten", level: 1, seed: 1, ok: true, hintsUsed: 0, shown: false, day: "2026-12-15", nlv: 1, xp: 10 }])));
    await page.click("#loesBtn");
    const r = await page.evaluate(async () => {
      const calls = [];
      window.MS_KONTO = { verbindung: () => ({ code: "TEST" }), client: () => Promise.resolve({ rpc: (n, a) => { calls.push([n, a.p_subject, (a.p_events || []).map((e) => e.type)]); return Promise.resolve({ error: null, data: { subject: a.p_subject, xp: a.p_subject === "physics" ? 0 : 10, level: 1, today: { xp: 0 }, streak: 1, topics: {}, reviews_due: [], achievements: [] } }); } }) };
      await MS_LERN.senden(); await MS_LERN.senden();
      return { calls, rest: JSON.parse(localStorage.getItem("msLernQueue")).length, phys: !!localStorage.getItem("msLernStand.physics"), mathe: !!localStorage.getItem("msLernStand") };
    });
    expect(r.calls.map((c) => c[1]).sort()).toEqual(["math", "physics"]);
    expect(r.calls.find((c) => c[1] === "physics")[2]).toEqual(["physics.bewegung"]);
    expect(r).toMatchObject({ rest: 0, phys: true, mathe: true });
    expect(f).toEqual([]);
  });

  test("Bewegung: 10 Sprachen ohne Fehler, Nachtmodus nicht kontrastärmer als der Tag", async ({ page, browser }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/bewegung/?tab=ueben");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = await page.locator("#ctx").textContent();
      expect(ctx.length, l).toBeGreaterThan(5);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
    for (const nacht of [false, true]) {
      const p = await browser.newPage(); const fe = await vorbereiten(p);
      await p.addInitScript((n) => localStorage.setItem("msNacht", n ? "1" : "0"), nacht);
      for (const u of ["/physik/bewegung/?tab=ueben", "/physik/strom/", "/physik/strom/?tab=ueben", "/physik/dichte/", "/physik/dichte/?tab=ueben", "/physik/druck/", "/physik/druck/?tab=ueben", "/physik/optik/", "/physik/optik/?tab=ueben", "/physik/energie/", "/physik/energie/?tab=ueben", "/physik/waerme/", "/physik/waerme/?tab=ueben", "/physik/"]) {
        await p.goto(u); await p.waitForTimeout(400);
        expect(await kontrastFehler(p, 50), (nacht ? "Nacht " : "Tag ") + u).toEqual([]);
      }
      expect(await p.evaluate(() => document.documentElement.classList.contains("ms-nacht"))).toBe(nacht);
      expect(fe).toEqual([]); await p.close();
    }
  });

  test("Einmaleins, Schriftlich, Rechengesetze, Waage, Geschichte, Berufe, Griechisch: Vorgabe öffnet die Übung und meldet einmal", async ({ page }) => {
    const f = await vorbereiten(page);
    const erz = (typ, lv, seed) => page.evaluate(([typ, lv, seed]) => { const A = MS_TASK.erzeuge(typ, { seed, level: lv, anzeige: false }); return { ans: MS_TASK.typ(typ).answer(A), A: JSON.parse(JSON.stringify(A)) }; }, [typ, lv, seed]);
    const ev1 = async (typ, lv, seed, extra) => { const ev = await page.evaluate(() => window.__ev); expect(ev.length, typ).toBe(1); expect(ev[0], typ).toMatchObject(Object.assign({ type: typ, level: lv, seed, subject: "math" }, extra)); };
    // Einmaleins: Karte „Wiederholen“ mit genau 7 × 8
    await page.goto("/einmaleins/?aufgabe=math.einmaleins:1:7008"); await ereignisse(page);
    await expect(page.locator("#eeWdh")).toContainText("7 × 8"); await page.fill("#eeWdhIn", "56"); await page.click("#eeWdhPr");
    await ev1("math.einmaleins", 1, 7008, { ok: true, topic: "einmaleins" });
    // Schriftlich: Blatt (Startwert 20 → plus, leicht), „Lösungen“ zählt als gezeigt
    await page.goto("/schriftlich/?aufgabe=math.schriftlich:1:20"); await ereignisse(page);
    await expect(page.locator(".art.aktiv")).toHaveAttribute("data-art", "plus"); await page.click("#loesung");
    await ev1("math.schriftlich", 1, 20, { ok: false, shown: true, topic: "schriftlich-rechnen" });
    // Rechengesetze: Gesetz erkennen
    await page.goto("/rechengesetze/?aufgabe=math.rechengesetze:7:11"); await ereignisse(page);
    const r = await erz("math.rechengesetze", 7, 11); await page.click(`.gw[data-g="${r.ans}"]`);
    await ev1("math.rechengesetze", 7, 11, { ok: true, topic: "rechengesetze" });
    // Waage: Vorgabe lädt die Gleichung, „Lösung“ vorher zählt als gezeigt
    await page.goto("/waage/?aufgabe=math.waage:1:11"); await ereignisse(page);
    const w = await erz("math.waage", 1, 11);
    await expect(page.locator("#leftEquationInput")).toHaveValue(w.A.wl);
    await page.evaluate(() => showSolution());
    await ev1("math.waage", 1, 11, { ok: false, shown: true, topic: "lineare-gleichungen" });
    // Geschichte: Zahnräder
    await page.goto("/geschichte/?aufgabe=math.geschichte.zahnrad:1:11#zahnrad"); await ereignisse(page);
    await expect(page.locator("#s_zahnrad")).toBeVisible();
    const g = await erz("math.geschichte.zahnrad", 1, 11); await page.fill("#zgIn", g.ans); await page.click("#zgPr");
    await ev1("math.geschichte.zahnrad", 1, 11, { ok: true, topic: null });
    // Berufe: IT (Stufe 3)
    await page.goto("/berufe/?aufgabe=math.berufe:3:11"); await ereignisse(page);
    const b = await erz("math.berufe", 3, 11); await page.fill("#antw", b.ans); await page.click("#pruefen");
    await ev1("math.berufe", 3, 11, { ok: true });
    // Griechisch: Name zum Buchstaben
    await page.goto("/griechisch/?aufgabe=math.griechisch:1:11"); await ereignisse(page);
    const q = await erz("math.griechisch", 1, 11); const n = q.A.opts.findIndex((o) => o.k === q.A.richtig);
    await page.click(`#optionen .opt[data-n="${n}"]`);
    await ev1("math.griechisch", 1, 11, { ok: true });
    expect(f).toEqual([]);
  });

  test("Dreieck, Binome, Differential, Sinus, Größen: Vorgabe öffnet die Übung, richtige Antwort meldet einmal", async ({ page }) => {
    const f = await vorbereiten(page);
    const ans = async (typ, lv, seed) => page.evaluate(([typ, lv, seed]) => { const A = MS_TASK.erzeuge(typ, { seed, level: lv, anzeige: false }); return MS_TASK.typ(typ).answer(A); }, [typ, lv, seed]);
    const melden = async (typ, lv, seed, thema) => {
      await page.evaluate(() => window.MS_LANG && window.MS_LANG.apply("en"));
      const ev = await page.evaluate(() => window.__ev);
      expect(ev.length, typ).toBe(1);
      expect(ev[0], typ).toMatchObject({ type: typ, level: lv, seed, ok: true, topic: thema, subject: "math" });
    };
    // Differential
    await page.goto("/differential/?tab=ueben&aufgabe=math.differential:2:11"); await ereignisse(page);
    await page.fill("#uAntwort", await ans("math.differential", 2, 11)); await page.click("#pruefen");
    await expect(page.locator("#meldung")).toHaveClass(/gut/); await melden("math.differential", 2, 11, "differentialrechnung");
    // Binome
    await page.goto("/binome/?aufgabe=math.binome:2:11"); await ereignisse(page);
    const b = await ans("math.binome", 2, 11);
    await page.locator("#ergebnis").evaluate((el, b) => { el.textContent = b; }, b); await page.click("#btnPruefen");
    await expect(page.locator("#ergebnis")).toHaveClass(/ok/); await melden("math.binome", 2, 11, "terme");
    // Sinus (Ablesen: a, d, Periode, b)
    await page.goto("/sinus/?aufgabe=math.sinus:1:11"); await ereignisse(page);
    const [a, d, bb] = (await ans("math.sinus", 1, 11)).split(";").map(Number);
    for (const [i, w] of [[0, a], [1, d], [2, 2 * Math.PI / bb], [3, bb]]) { await page.fill(`#uebBox input[data-i="${i}"]`, String(Math.round(w * 1000) / 1000)); await page.locator(`#uebBox section[data-i="${i}"] [data-u="pruefen"]`).click(); }
    await expect(page.locator("#uebBox .u-ende")).toBeVisible(); await melden("math.sinus", 1, 11, "sinusfunktion");
    // Größen (Startwert 14 → Kategorie Länge, Stufe 1)
    await page.goto("/groessen/?aufgabe=math.groessen:1:14"); await ereignisse(page);
    await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe().benutzt)).toBe(true);
    const g = (await ans("math.groessen", 1, 14)).split(";");
    const felder = page.locator("#aufgaben .antwort"); await expect(felder).toHaveCount(7);
    for (let i = 0; i < 7; i++) await felder.nth(i).fill(g[i].replace(".", ","));
    await page.click("#pruefen"); await expect(page.locator("#aufgaben .antwort.falsch")).toHaveCount(0);
    await melden("math.groessen", 1, 14, "groessen");
    // Dreieck: Vorgabe öffnet „Aufgaben“ mit der vorgegebenen Aufgabe (geprüft wird später das gezeichnete Dreieck)
    await page.goto("/dreieck/?aufgabe=math.dreieck:3:11");
    await expect(page.locator("#aufgabe")).toBeVisible(); await expect(page.locator("#aufgabe .typ")).toContainText("WSW");
    expect(f).toEqual([]);
  });

  test("Symmetrie, Winkel, Gleichungssysteme, Schnittpunkte, Graphen: Vorgabe öffnet die Übung, richtige Antwort meldet einmal", async ({ page }) => {
    const f = await vorbereiten(page);
    const FAELLE = [
      ["math.symmetrie", "/symmetrie/", 2, "symmetrie", async (a) => { const [x, y] = a.split("|"); await page.fill("#uA0", x); await page.fill("#uA1", y); await page.locator("#antwortzeile button.knopf").first().click(); }, "#meldung"],
      ["math.winkel", "/winkel/", 1, "winkel", async (a) => { await page.fill("#pqEin", a); await page.click("#pqPr"); }, "#pqMeld"],
      ["math.gleichungssysteme", "/gleichungssysteme/", 1, "gleichungssysteme", async (a) => { const w = a.split(";"); for (let i = 0; i < w.length; i++) await page.fill("#u" + i, w[i]); await page.click("#uPruefen"); }, "#uMeld"],
      ["math.schnittpunkte", "/schnittpunkte/", 1, "lineare-funktionen", async (a) => {
        const P = a === "0" ? [] : a.split(";").map((q) => q.replace(/[()]/g, "").split("|"));
        await page.locator("#uAnz button").nth(P.length).click();
        for (let i = 0; i < P.length; i++){ await page.fill("#ux" + i, P[i][0]); await page.fill("#uy" + i, P[i][1]); }
        await page.click("#uPruefen"); }, "#uMeld"],
      ["math.graphen", "/graphen/", 1, "funktionsbegriff", async (a) => { await page.fill("#in0", a); await page.click("#pr0"); }, "#me0"],
    ];
    for (const [typ, pfad, lv, thema, antworten, meld] of FAELLE) {
      await page.goto(`${pfad}?tab=ueben&aufgabe=${typ}:${lv}:11`);
      await ereignisse(page);
      await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe() && MS_TASK.vorgabe().benutzt), { message: typ }).toBe(true);
      const ans = await page.evaluate(([typ, lv]) => { const A = MS_TASK.erzeuge(typ, { seed: 11, level: lv, anzeige: false }); return MS_TASK.typ(typ).answer(A); }, [typ, lv]);
      await antworten(ans);
      await expect(page.locator(meld), typ + " " + ans).toHaveClass(/gut/);
      await page.evaluate(() => window.MS_LANG.apply("en"));
      const ev = await page.evaluate(() => window.__ev);
      expect(ev.length, typ).toBe(1);
      expect(ev[0], typ).toMatchObject({ type: typ, level: lv, seed: 11, ok: true, topic: thema, subject: "math" });
    }
    expect(f).toEqual([]);
  });

  test("Fünf weitere Mathe-Kacheln: Vorgabe → Üben, richtige Antwort meldet einmal (auch nach Sprachwechsel)", async ({ page }) => {
    const f = await vorbereiten(page);
    for (const [typ, pfad, feld, thema] of [["math.grosses-einmaleins", "/grosses-einmaleins/", "#uAntwort", "einmaleins"], ["math.teilbarkeit", "/teilbarkeit/", "#uAntwort", "teilbarkeit"],
      ["math.negativ", "/negativ/", "#antwort", "ganze-zahlen"], ["math.flaechen", "/flaechen/", "#uAntwort", "flaechen"], ["math.koerper", "/koerper/", "#uAntwort", "koerper"]]) {
      await page.goto(`${pfad}?tab=ueben&aufgabe=${typ}:2:7`);
      await ereignisse(page);
      await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe() && MS_TASK.vorgabe().benutzt), { message: typ }).toBe(true);
      const ans = await page.evaluate((typ) => { const A = MS_TASK.erzeuge(typ, { seed: 7, level: 2, anzeige: false }); return MS_TASK.typ(typ).answer(A); }, typ);
      await page.fill(feld, ans); await page.click("#pruefen");
      await expect(page.locator("#meldung"), typ).toHaveClass(/gut/);
      await page.evaluate(() => window.MS_LANG.apply("en"));
      const ev = await page.evaluate(() => window.__ev);
      expect(ev.length, typ).toBe(1);
      expect(ev[0], typ).toMatchObject({ type: typ, level: 2, seed: 7, ok: true, topic: thema, subject: "math" });
    }
    expect(f).toEqual([]);
  });

  test("Neue Mathe-Kacheln: Runde öffnet direkt Üben und meldet (Dreisatz, Integral, Pythagoras, Vektoren, berühmte Aufgaben)", async ({ page }) => {
    const f = await vorbereiten(page);
    for (const [typ, pfad] of [["math.dreisatz", "/dreisatz/"], ["math.integral", "/integral/"], ["math.pythagoras", "/pythagoras/"], ["math.vektoren", "/vektoren/"]]) {
      await page.goto(`${pfad}?tab=ueben&aufgabe=${typ}:1:99`);
      await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe() && MS_TASK.vorgabe().benutzt), { message: typ }).toBe(true);
      await expect(page.locator("#s_ueben")).toBeVisible();
    }
    // berühmte Aufgabe: Adresse aus MS_TASK.seite mit #Abschnitt
    const url = await page.evaluate(() => MS_TASK.adresse("math.beruehmt.rubik", 1, 5));
    expect(url).toBe("/beruehmt/?tab=ueben&aufgabe=math.beruehmt.rubik%3A1%3A5#rubik");
    await page.goto(url);
    await ereignisse(page);
    await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe().benutzt)).toBe(true);
    await page.evaluate(() => { const A = MS_TASK.erzeuge("math.beruehmt.rubik", { seed: 5, level: 1, anzeige: false }); document.getElementById("antw").value = MS_TASK.typ("math.beruehmt.rubik").answer(A); });
    await page.click("#pruefen");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.beruehmt.rubik", seed: 5, ok: true, topic: null });
    expect(f).toEqual([]);
  });
});

test.describe("Sterne je Thema (Klassen- und Themenseiten)", () => {
  test.beforeEach(({}, info) => {
    test.skip(!DIST, "nur gegen dist/ (SITE_ROOT=../dist)");
    test.skip(info.project.name !== "desktop", "einmal genügt");
  });
  test("Server-Stand und lokales Protokoll ergeben Sterne hinter den Themen-Links und „Dein Stand“ auf der Themenseite", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript(() => {
      const log = []; for (let i = 0; i < 6; i++) log.push({ topic: "lineare-funktionen", level: 1, ok: true, shown: false, day: "2026-12-10", nlv: 6 });
      localStorage.setItem("msTaskLog", JSON.stringify(log));
      localStorage.setItem("msLernStand", JSON.stringify({ xp: 100, topics: { pythagoras: { c: 14, w: 1, m: 3, b: 5 } }, zeit: Date.now() }));
    });
    await page.goto("/klasse/gymnasium-8/");
    const g = page.locator('a[href$="/thema/lineare-funktionen/"] + .msMeister').first();
    await expect(g).toHaveAttribute("aria-label", "geübt");
    await expect(g.locator(".msM.an")).toHaveCount(2);
    await page.goto("/thema/pythagoras/");
    await expect(page.locator("#msMBox")).toContainText("sicher");
    await expect(page.locator("#msMBox .msM.an")).toHaveCount(3);
    await page.goto("/en/thema/pythagoras/");
    await expect(page.locator("#msMBox")).toContainText("confident");
    await page.goto("/thema/vektoren/");
    await expect(page.locator("#msMBox")).toContainText("noch nicht geübt");
    expect(f).toEqual([]);
  });
  test("Sterne im Nachtmodus lesbar", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript(() => { localStorage.setItem("msNacht", "1"); localStorage.setItem("msLernStand", JSON.stringify({ topics: { pythagoras: { c: 14, m: 3 } }, zeit: Date.now() })); });
    await page.goto("/thema/pythagoras/"); await page.waitForTimeout(300);
    expect(await kontrastFehler(page, 50)).toEqual([]);
    expect(f).toEqual([]);
  });
});
