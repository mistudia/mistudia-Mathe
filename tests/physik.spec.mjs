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

  test("Startseite Physik: Suche wie bei Mathe (Kacheln, Erklärungen, Aufgaben)", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/");
    await page.fill("#suche", "Halbwertszeit");
    await expect(page.locator('#treffer a.kachel[href="atom/"]')).toBeVisible();
    await expect(page.locator("#ohneSuche")).toBeHidden();
    await expect(page.locator("#treffer mark").first()).toBeVisible();
    await page.fill("#suche", "");
    await expect(page.locator("#ohneSuche")).toBeVisible();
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
    await page.click("#ePause");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const ctx = (await page.locator("#b_intro").textContent()) + (await page.locator("#kRech").textContent());
      expect(ctx.length, l).toBeGreaterThan(20);
      expect(ctx).not.toMatch(/undefined|\{/);
    }
    expect(f).toEqual([]);
  });

  test("Magnetismus: Auswahl-Aufgaben mit Thema je Stufe, Spule in mT/T, Transformator, Magnet ziehen und umdrehen, Elektromagnet, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/magnet/?tab=ueben&aufgabe=physics.magnet:1:3");
    await ereignisse(page);
    const ok1 = await page.evaluate(() => MS_TASK.erzeuge("physics.magnet", { seed: 3, level: 1, anzeige: false }).ok);
    await expect(page.locator("#auswahl button")).not.toHaveCount(0);
    await expect(page.locator("#eingabe")).toBeHidden();
    await page.click(`#auswahl button[data-k="${ok1}"]`);
    await expect(page.locator("#meldung")).toContainText("Richtig");
    await expect(page.locator("#auswahl button.richtig")).toHaveCount(1);
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.magnet", level: 1, seed: 3, ok: true, topic: "magnetismus", subject: "physics" });
    // Stufe 2: falsche Wahl → Thema Elektromagnetismus, Fehler wird gemerkt
    await page.click('#stufen [data-s="2"]');
    await page.locator("#auswahl button").first().click();
    const e2 = (await page.evaluate(() => window.__ev))[1];
    expect(e2).toMatchObject({ type: "physics.magnet", level: 2, topic: "elektromagnetismus" });
    // Stufe 3: Spule
    const S = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.magnet", { seed: 11, level: 3, anzeige: false }); return { si: A.si, e: A.ges[1], art: A.art }; });
    const r3 = await page.evaluate((S) => { const A = MS_TASK.erzeuge("physics.magnet", { seed: 11, level: 3, anzeige: false });
      return [MS_TASK.pruefe(A, S.e === "mT" ? (S.si * 1000).toFixed(3).replace(".", ",") + " mT" : S.si + " A").ok, MS_TASK.pruefe(A, S.e === "mT" ? S.si.toPrecision(4) + " T" : S.si * 1000 + " mA").ok, MS_TASK.pruefe(A, "5 V").ok]; }, S);
    expect(r3).toEqual([true, true, false]);
    // Stufe 4: Transformator rechnet U₂ : U₁ = N₂ : N₁ und I₂ : I₁ = N₁ : N₂
    const t4 = await page.evaluate(() => { const o = []; for (let s = 1; s <= 40; s++){ const A = MS_TASK.erzeuge("physics.magnet", { seed: s, level: 4, anzeige: false }), w = A.w;
      o.push(Math.abs(w.U2 / w.U1 - w.N2 / w.N1) < 1e-9 && Math.abs(w.I2 / w.I1 - w.N1 / w.N2) < 1e-9 && w.N2 >= 10 && isFinite(A.si) && A.si > 0); } return o.every(Boolean); });
    expect(t4).toBe(true);
    await page.click('#stufen [data-s="4"]');
    await expect(page.locator("#eingabe")).toBeVisible(); await expect(page.locator("#ggBox")).toBeVisible();
    // Erklärung: Magnet ziehen dreht die Nadeln, Umdrehen dreht sie um 180°
    await page.click('[data-tab="erkl"]');
    const nadel = () => page.locator("#svgM .nadel").first().getAttribute("transform");
    const n0 = await nadel();
    await page.locator("#mag").scrollIntoViewIfNeeded();
    const mb = await page.locator("#mag").boundingBox();
    await page.mouse.move(mb.x + mb.width / 2, mb.y + mb.height / 2); await page.mouse.down();
    await page.mouse.move(mb.x + mb.width / 2 - 120, mb.y + mb.height / 2 + 60, { steps: 6 }); await page.mouse.up();
    const n1 = await nadel(); expect(n1).not.toBe(n0);
    const w = (s) => +/rotate\((-?[\d.]+)\)/.exec(s)[1];
    await page.click("#kUm"); const n2 = await nadel();
    expect(Math.abs(((w(n2) - w(n1)) % 360 + 360) % 360 - 180)).toBeLessThan(1);
    await page.uncheck("#kFl"); await expect(page.locator("#svgM path[stroke-width='1.4']")).toHaveCount(0);
    // Elektromagnet
    await expect(page.locator("#eNaegel")).toContainText("Nägel");
    await page.uncheck("#eK"); await expect(page.locator("#eNaegel")).toContainText("kein Nagel");
    const k0 = await page.locator("#eKompass").getAttribute("data-winkel"); await page.click("#eUm");
    expect(await page.locator("#eKompass").getAttribute("data-winkel")).not.toBe(k0);
    await page.fill("#eI", "0"); await page.dispatchEvent("#eI", "input");
    await expect(page.locator("#eKompass")).toHaveAttribute("data-winkel", "-90");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 12; s++){ const A = MS_TASK.erzeuge("physics.magnet", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.magnet").answer(A)); } return o.join("|") + document.getElementById("e_intro").textContent + document.getElementById("eWerte").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de"));
    await page.click('[data-tab="ueben"]'); await page.click('#stufen [data-s="1"]');
    for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); expect(await page.locator("#ctx").textContent(), l).not.toMatch(/undefined|\{/); }
    expect(f).toEqual([]);
  });

  test("Physik-Startseite: Sprache per Flagge wählen (gilt für alle Physik-Seiten), Name übersetzt, Sterne in eigener Zeile", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript(() => { localStorage.setItem("msLernStand.physics", JSON.stringify({ topics: { "elektrischer-strom": { m: 1 } }, zeit: Date.now() })); });
    await page.goto("/physik/");
    await expect(page.locator(".langs button")).toHaveCount(10);
    await page.click('.langs [data-l="es"]');
    await expect(page.locator("#titel")).toHaveText("miStudia Física");
    await expect(page.locator('.langs [data-l="es"]')).toHaveAttribute("aria-pressed", "true");
    expect(await page.title()).toBe("miStudia Física");
    expect(await page.evaluate(() => localStorage.getItem("msMathLang"))).toBe("es");
    await page.click('.langs [data-l="de"]');
    await expect(page.locator("#titel")).toHaveText("miStudia Physik");
    await page.click('.langs [data-l="es"]');
    // Sterne der Strom-Kachel stehen unter dem Titel, nicht in der Zeile des Untertitels
    const z = await page.evaluate(() => { const a = document.querySelector('.kachel[data-slug="strom"]'), m = a.querySelector(".msMeister"), b = a.querySelector("b"), sm = a.querySelector("small"); if (!m) return null; const rm = m.getBoundingClientRect(), rb = b.getBoundingClientRect(), rs = sm.getBoundingClientRect(); return rm.top >= rb.bottom - 1 && rs.top >= rm.bottom - 1; });
    expect(z).toBe(true);
    // Unterseite übernimmt die gewählte Sprache (Adresse ohne ?lang) – neue Seite ohne die Deutsch-Vorgabe der Test-Hilfe
    const p2 = await page.context().newPage();
    await p2.route((url) => url.hostname !== "localhost", (r) => r.abort());
    await p2.goto("/physik/schall/");
    await expect(p2.locator("#titel")).toHaveText("Sonido");
    await p2.close();
    expect(f).toEqual([]);
  });

  test("Physik-Seiten: keine doppelten IDs (Startseite hatte zwei Kacheln mit id=kS)", async ({ page }) => {
    for (const u of ["/physik/", "/physik/bewegung/", "/physik/abitur/", "/physik/quanten/", "/physik/relativ/", "/physik/strom/", "/physik/dichte/", "/physik/druck/", "/physik/optik/", "/physik/energie/", "/physik/waerme/", "/physik/magnet/", "/physik/schall/", "/physik/hebel/", "/physik/haushalt/", "/physik/atom/", "/physik/wellen/", "/physik/impuls/", "/physik/felder/", "/physik/stromkreis/", "/physik/induktion/", "/physik/magnetfeld/", "/physik/fliegen/", "/physik/kernenergie/", "/physik/teilchen/", "/physik/wiederholen/"]) {
      await page.goto(u); await page.waitForTimeout(200);
      const d = await page.evaluate(() => { const c = {}; document.querySelectorAll("[id]").forEach((e) => { c[e.id] = (c[e.id] || 0) + 1; }); return Object.keys(c).filter((k) => c[k] > 1); });
      expect(d, u).toEqual([]);
    }
  });

  test("Atom: Anzahlen als ganze Zahl, Zerfall α/β, Halbwertszeit und Aktivität mit Einheiten, Baukasten, Zerfall, Abschirmung, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/atom/?tab=ueben&aufgabe=physics.atom:2:4");
    await ereignisse(page);
    const si = await page.evaluate(() => MS_TASK.erzeuge("physics.atom", { seed: 4, level: 2, anzeige: false }).si);
    await page.fill("#eingabe", "abc"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("ganze Zahl");
    await page.fill("#eingabe", String(si)); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.atom", level: 2, seed: 4, ok: true, topic: "kernphysik", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = []; let zerf = true;
      for (let lv = 1; lv <= 5; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.atom", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && (a.zaehl ? a.si >= 0 : a.si > 0) && MS_TASK.pruefe(a, MS_TASK.typ("physics.atom").answer(a)).ok);   // Wasserstoff-1: 0 Neutronen
        if (lv === 2) { const w = a.w; zerf = zerf && (w.typ === "a" ? w.a2 === w.a - 4 && w.z2 === w.z - 2 : w.a2 === w.a && w.z2 === w.z + 1); } }
      return { alle: o.every(Boolean), zerf, jahr: MS_GR.vergleiche("5730 a", { si: 5730 * 365.25 * 86400, dim: MS_GR.einheit("s").dim }, { lang: "de" }).ok }; });
    expect(r).toEqual({ alle: true, zerf: true, jahr: true });
    await page.click('[data-tab="erkl"]');
    // Baukasten: Kohlenstoff-12 → +1 Proton = Stickstoff, −1 Elektron = Ion
    await expect(page.locator("#aName")).toHaveText("Kohlenstoff-12");
    await page.click('[data-plus="p"][data-d="1"]');
    await expect(page.locator("#aName")).toHaveText("Stickstoff-13");
    await expect(page.locator("#aLadung")).toContainText("positives Ion");
    await page.click('[data-plus="e"][data-d="1"]');
    await expect(page.locator("#aLadung")).toContainText("neutral");
    await expect(page.locator("#svgA .proton")).toHaveCount(7);
    // Zerfall: 1 T → 50, 2 T → 25, 3 T → 13 (gerundet 12,5)
    for (const [x, n] of [["1", "50"], ["2", "25"], ["0", "100"]]) { await page.fill("#zT", x); await page.dispatchEvent("#zT", "input"); await expect(page.locator("#svgZ")).toHaveAttribute("data-rest", n); }
    await expect(page.locator("#svgZ .aktiv")).toHaveCount(100);
    await page.selectOption("#zStoff", "2"); await expect(page.locator("#zWerte")).toContainText("5730");
    // Abschirmung
    await page.click('#sWand [data-w="papier"]'); await expect(page.locator("#sWerte")).toContainText("α: wird gestoppt");
    await page.click('#sWand [data-w="blei"]'); await expect(page.locator("#sWerte")).toContainText("γ: stark abgeschwächt");
    // C14-Methode (Stufe 5, 15.12.2026): 50 % → 1 Halbwertszeit, 25 % → 2, 100 % → 0
    for (const [x, a] of [["50", "5730"], ["25", "11460"], ["100", "0"]]) { await page.fill("#cP", x); await page.dispatchEvent("#cP", "input"); await expect(page.locator("#svgC")).toHaveAttribute("data-alter", a); }
    await page.fill("#cP", "53"); await page.dispatchEvent("#cP", "input"); await expect(page.locator("#cAlter")).toContainText("5250");
    const c5 = await page.evaluate(() => { let ok = true; for (let s = 1; s <= 80; s++) { const a = MS_TASK.erzeuge("physics.atom", { seed: s, level: 5, anzeige: false }); if (a.art === "c14p") ok = ok && Math.abs(a.si / (365.25 * 86400) - 5730 * Math.log(100 / a.w.p) / Math.LN2) < 1; if (a.art === "ez") ok = ok && Math.abs(a.si - a.w.A0 * Math.pow(0.5, a.w.f)) < 1e-6 * a.w.A0; } return ok; });
    expect(c5).toBe(true);
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 5; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.atom", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.atom").answer(A)); } return o.join("|") + document.getElementById("aWerte").textContent + document.getElementById("zWerte").textContent + document.getElementById("cWerte").textContent + document.getElementById("sWerte").textContent + document.getElementById("zStoff").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN|\?/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4, 5]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); const c = await page.locator("#ctx").textContent(); expect(c, l + lv).not.toMatch(/undefined|\{|ctx/); await page.click("#loesBtn").catch(() => {}); expect(await page.locator("#uLoes").textContent(), l + lv).not.toMatch(/undefined|NaN/); await page.click("#weiterBtn"); } await page.evaluate(() => window.MS_LANG.apply("de")); }
    expect(f).toEqual([]);
  });

  test("Kernspaltung und Kernfusion: E = mc², Massendefekt, Reaktionsgleichungen (Erhaltung A und Z), Kettenreaktion, Reaktionen, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/kernenergie/?tab=ueben&aufgabe=physics.kernenergie:3:4");
    await ereignisse(page);
    const si = await page.evaluate(() => MS_TASK.erzeuge("physics.kernenergie", { seed: 4, level: 3, anzeige: false }).si);
    await page.fill("#eingabe", "abc"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("ganze Zahl");
    await page.fill("#eingabe", String(si)); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.kernenergie", level: 3, seed: 4, ok: true, topic: "kernphysik", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = []; let erh = true;
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.kernenergie", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && (a.zaehl ? a.si >= 0 : a.si > 0) && MS_TASK.pruefe(a, MS_TASK.typ("physics.kernenergie").answer(a)).ok);   // Neutron: Z = 0
        if (lv === 3 && a.w.f) { const x = a.w.f; erh = erh && x[1] + x[3] + x[4] === 236 && x[0] + x[2] === 92; } }
      const em = MS_GR.vergleiche("9e13 J", { si: 1e-3 * 299792458 ** 2, dim: MS_GR.einheit("J").dim }, { lang: "de", tol: 0.02 }).ok;
      const mev = MS_GR.vergleiche("931,5 MeV", { si: 1.66053906660e-27 * 299792458 ** 2, dim: MS_GR.einheit("J").dim }, { lang: "de" }).ok;
      return { alle: o.every(Boolean), erh, em, mev }; });
    expect(r).toEqual({ alle: true, erh: true, em: true, mev: true });
    await page.click('[data-tab="erkl"]');
    // Massendefekt: Helium-4 hat etwa 7,07 MeV pro Nukleon, Eisen-56 etwa 8,79 MeV
    await expect(page.locator("#mName")).toHaveText("Helium-4");
    await expect(page.locator("#mBA")).toContainText("7,07");
    await page.selectOption("#mKern", "5"); await expect(page.locator("#mName")).toHaveText("Eisen-56"); await expect(page.locator("#mBA")).toContainText("8,79");
    await expect(page.locator("#svgM")).toHaveAttribute("data-a", "56");
    // Kettenreaktion: ohne Steuerstäbe überkritisch, 60 % kritisch, 80 % unterkritisch
    for (const [x, reg] of [["0", "ueber"], ["60", "krit"], ["80", "unter"]]) { await page.fill("#kStab", x); await page.dispatchEvent("#kStab", "input"); await expect(page.locator("#svgK")).toHaveAttribute("data-reg", reg); }
    await expect(page.locator("#kReg")).toHaveText("unterkritisch");
    // Reaktionen: D + T etwa 17,6 MeV, Spaltung Ba + Kr etwa 173 MeV, Sonne etwa 26,7 MeV
    for (const [i, lo, hi] of [[2, 17.5, 17.7], [0, 172, 175], [4, 26.6, 26.8], [3, 3.2, 3.35]]) {
      await page.click(`#rWahl [data-r="${i}"]`);
      const e = +(await page.locator("#rE").textContent()); expect(e, String(i)).toBeGreaterThan(lo); expect(e, String(i)).toBeLessThan(hi);
    }
    await expect(page.locator("#rKohle")).toContainText("Steinkohle");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.kernenergie", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.kernenergie").answer(A)); } return o.join("|") + document.getElementById("mWerte").textContent + document.getElementById("kWerte").textContent + document.getElementById("rWerte").textContent + document.getElementById("svgM").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN|\?/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); const c = await page.locator("#ctx").textContent(); expect(c, l + lv).not.toMatch(/undefined|\{|ctx/); await page.click("#loesBtn").catch(() => {}); expect(await page.locator("#uLoes").textContent(), l + lv).not.toMatch(/undefined|NaN|\?/); await page.click("#weiterBtn"); } await page.evaluate(() => window.MS_LANG.apply("de")); }
    expect(f).toEqual([]);
  });

  test("Teilchenphysik: Ladung aus Quarks (auch negativ), Quarkinhalt, Erhaltungssätze, Energie, Baukasten, Standardmodell, Prozesse, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/teilchen/?tab=ueben&aufgabe=physics.teilchen:1:3");
    await ereignisse(page);
    const si = await page.evaluate(() => MS_TASK.erzeuge("physics.teilchen", { seed: 3, level: 1, anzeige: false }).si);
    await page.fill("#eingabe", "abc"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("ganze Zahl");
    await page.fill("#eingabe", si < 0 ? "−" + (-si) : "+" + si); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.teilchen", level: 1, seed: 3, ok: true, topic: "teilchenphysik", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = []; let ganz = true, neg = false;
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.teilchen", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && (a.zaehl || a.si > 0) && MS_TASK.pruefe(a, MS_TASK.typ("physics.teilchen").answer(a)).ok);
        if (a.zaehl) { ganz = ganz && Number.isInteger(a.si); if (a.si < 0) neg = neg || MS_TASK.pruefe(a, "−" + (-a.si)).ok; } }
      return { alle: o.every(Boolean), ganz, neg }; });
    expect(r).toEqual({ alle: true, ganz: true, neg: true });
    await page.click('[data-tab="erkl"]');
    // Baukasten: Start uud = Proton; u + Anti-d = Pion; zwei Quarks allein = nicht frei
    await expect(page.locator("#qName")).toContainText("Proton");
    await page.click("#qLeer"); await page.click('#qKnoepfe [data-q="u"]'); await page.click("#qAnti"); await page.click('#qKnoepfe [data-q="d"]');
    await expect(page.locator("#qName")).toContainText("π⁺"); await expect(page.locator("#qFrei")).toHaveClass(/ok/);
    await page.click("#qAnti"); await page.click("#qZurueck"); await page.click('#qKnoepfe [data-q="u"]');
    await expect(page.locator("#qFrei")).toHaveClass(/nein/);
    await page.click('#qKnoepfe [data-q="d"]'); await expect(page.locator("#qName")).toContainText("Proton");
    await expect(page.locator('#qKnoepfe [data-q="s"]')).toBeDisabled();
    // Standardmodell: Elektron antippen
    await page.click('#smGitter [data-i="8"]'); await expect(page.locator("#smName")).toHaveText("e⁻ – Elektron");
    await expect(page.locator("#smGitter button")).toHaveCount(17);
    // Prozesse: Erhaltung überall erfüllt
    for (let i = 0; i < 6; i++) { await page.click(`#pWahl [data-p="${i}"]`); await expect(page.locator("#pWerte table")).not.toContainText("✗"); }
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.teilchen", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.teilchen").answer(A)); } return o.join("|") + document.getElementById("qWerte").textContent + document.getElementById("smInfo").textContent + document.getElementById("pWerte").textContent + document.getElementById("smGitter").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN|\?/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); const c = await page.locator("#ctx").textContent(); expect(c, l + lv).not.toMatch(/undefined|\{|ctx/); await page.click("#loesBtn").catch(() => {}); expect(await page.locator("#uLoes").textContent(), l + lv).not.toMatch(/undefined|NaN/); await page.click("#weiterBtn"); } await page.evaluate(() => window.MS_LANG.apply("de")); }
    expect(f).toEqual([]);
  });

  test("Haushalt: Kosten in €, falsche Einheit kWh erkannt, Thema elektrische-energie, Geräteliste, Strompreis, Sicherung 16 A, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/haushalt/?tab=ueben&aufgabe=physics.haushalt:3:9");
    await ereignisse(page);
    const si = await page.evaluate(() => MS_TASK.erzeuge("physics.haushalt", { seed: 9, level: 3, anzeige: false }).si);
    await page.fill("#eingabe", String(si.toFixed(2)) + " kWh"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", String(si.toFixed(2)).replace(".", ",") + " €"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.haushalt", level: 3, seed: 9, ok: true, topic: "elektrische-energie", subject: "physics" });
    const r = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 50; s++) { const a = MS_TASK.erzeuge("physics.haushalt", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.haushalt").answer(a)).ok); }
      return { alle: o.every(Boolean), cent: MS_GR.vergleiche("350 ct", { si: 3.5, dim: MS_GR.einheit("€").dim }, { lang: "de" }).ok }; });
    expect(r).toEqual({ alle: true, cent: true });
    // Geräteliste: Heizlüfter 2 h/Tag → +4 kWh pro Tag
    await page.click('[data-tab="erkl"]');
    const vor = +(await page.evaluate(() => document.body.dataset.kwhTag));
    const sl = page.locator('.gz[data-g="heizl"] input'); await sl.fill("2"); await sl.dispatchEvent("input");
    expect(+(await page.evaluate(() => document.body.dataset.kwhTag)) - vor).toBeCloseTo(4, 3);
    await expect(page.locator('.gz[data-g="heizl"] .ge')).toHaveText("4,00 kWh");
    const k35 = await page.locator("#gKosten").textContent();
    await page.fill("#gPreis", "50"); await page.dispatchEvent("#gPreis", "input");
    await expect(page.locator("#vPreis")).toHaveText("50 ct/kWh");
    expect(await page.locator("#gKosten").textContent()).not.toBe(k35);
    // Sicherung: Wasserkocher + Fernseher (2100 W, 9,1 A) ok, + Föhn → 3900 W, 17 A → Sicherung löst aus
    await expect(page.locator("body")).toHaveAttribute("data-sicherung", "ok");
    await expect(page.locator("#sWerte")).toContainText("9,1 A");
    await page.click('#sChips [data-g="foehn"]');
    await expect(page.locator("body")).toHaveAttribute("data-sicherung", "aus");
    await expect(page.locator("#sUrteil")).toContainText("16 A");
    await page.click('#sChips [data-g="kocher"]');
    await expect(page.locator("body")).toHaveAttribute("data-sicherung", "ok");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.haushalt", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.haushalt").answer(A)); } return o.join("|") + document.getElementById("gListe").textContent + document.getElementById("gSumme").textContent + document.getElementById("sWerte").textContent + document.getElementById("sChips").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); const c = await page.locator("#ctx").textContent(); expect(c, l + lv).not.toMatch(/undefined|\{|ctx/); await page.click('#loesBtn').catch(() => {}); expect(await page.locator("#uLoes").textContent(), l + lv).not.toMatch(/undefined|NaN/); await page.click("#weiterBtn"); } await page.evaluate(() => window.MS_LANG.apply("de")); }
    expect(f).toEqual([]);
  });

  test("Flaggen auf den Physik-Kacheln: Sprache wechseln, Adresse behält tab/aufgabe, Wahl gilt seitenübergreifend", async ({ page }) => {
    const f = await vorbereiten(page);
    for (const u of ["/physik/bewegung/", "/physik/abitur/", "/physik/quanten/", "/physik/relativ/", "/physik/strom/", "/physik/dichte/", "/physik/druck/", "/physik/optik/", "/physik/energie/", "/physik/waerme/", "/physik/magnet/", "/physik/schall/", "/physik/hebel/", "/physik/haushalt/", "/physik/atom/", "/physik/wellen/", "/physik/impuls/", "/physik/felder/", "/physik/stromkreis/", "/physik/induktion/", "/physik/magnetfeld/", "/physik/fliegen/", "/physik/kernenergie/", "/physik/teilchen/", "/physik/wiederholen/"]) {
      await page.goto(u); await expect(page.locator(".langs.klein button"), u).toHaveCount(10);
      await expect(page.locator('.langs.klein [data-l="de"]'), u).toHaveAttribute("aria-pressed", "true");
    }
    await page.goto("/physik/schall/?tab=ueben&aufgabe=physics.schall:2:7");
    await page.click('.langs.klein [data-l="es"]');
    await expect(page.locator("#titel")).toHaveText("Sonido");
    await expect(page.locator('.langs.klein [data-l="es"]')).toHaveAttribute("aria-pressed", "true");
    expect(page.url()).toMatch(/tab=ueben/); expect(page.url()).toMatch(/aufgabe=physics\.schall/); expect(page.url()).toMatch(/lang=es/);
    expect(await page.evaluate(() => localStorage.getItem("msMathLang"))).toBe("es");
    await page.click('.langs.klein [data-l="ar"]');
    expect(await page.evaluate(() => document.documentElement.dir)).toBe("rtl");
    expect(f).toEqual([]);
  });

  test("Wellen und Licht: λ und f, Radio, Photonenenergie in eV, Gitter; Spektrum mit Farbe, Gitter-Maxima, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/wellen/?tab=ueben&aufgabe=physics.wellen:3:5");
    await ereignisse(page);
    const ant = await page.evaluate(() => { const a = MS_TASK.erzeuge("physics.wellen", { seed: 5, level: 3, anzeige: false }); return MS_TASK.typ("physics.wellen").answer(a); });
    await page.fill("#eingabe", ant.replace(/\s*eV$/, "")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.wellen", level: 3, seed: 5, ok: true, topic: "atome", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = [];
      for (let lv = 1; lv <= 5; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.wellen", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.wellen").answer(a)).ok && a.thema === (lv === 3 ? "atome" : "em-wellen")); }
      return { alle: o.every(Boolean), thz: MS_GR.vergleiche("545 THz", { si: 3e8 / 550e-9, dim: MS_GR.einheit("Hz").dim }, { lang: "de" }).ok, ev: MS_GR.vergleiche("2,25 eV", { si: 6.626e-34 * 3e8 / 550e-9, dim: MS_GR.einheit("J").dim }, { lang: "de" }).ok };
    });
    expect(r).toEqual({ alle: true, thz: true, ev: true });
    // 16.12.2026: Stufe 5 Doppelspalt – Streifenabstand Δx = λ · e : d (633 nm, 2 m, 0,2 mm → 6,33 mm), Antwort in cm wird auch erkannt
    const ds = await page.evaluate(() => { for (let s = 1; s < 400; s++){ const a = MS_TASK.erzeuge("physics.wellen", { seed: s, level: 5, anzeige: false });
      if(a.art === "dsAbst" && Math.abs(a.w.l - 633e-9) < 1e-12 && a.w.e === 2 && Math.abs(a.w.d - 2e-4) < 1e-12) return { si: a.si, ok: MS_TASK.pruefe(a, "6,33 mm").ok, cm: MS_TASK.pruefe(a, "0,633 cm").ok, falsch: MS_TASK.pruefe(a, "3,2 mm").ok }; } return null; });
    expect(ds).not.toBeNull(); expect(ds.ok && ds.cm && !ds.falsch).toBe(true); expect(Math.abs(ds.si - 6.33e-3) < 1e-6).toBe(true);
    await page.click('[data-tab="erkl"]');
    // Spektrum: grünes Licht 532 nm, roter Laser, Röntgen
    await expect(page.locator("#spFarbe")).toHaveText("Grün");
    await page.click('#spPre button:has-text("roter Laser")');
    await expect(page.locator("#spFarbe")).toHaveText("Rot");
    await page.click('#spPre button:has-text("Röntgen")');
    await expect(page.locator("#spBer")).toContainText("Röntgenstrahlung");
    await expect(page.locator("#spFarbe")).toHaveCount(0);
    // Gitter: 633 nm, 300 Linien/mm → 1. Maximum bei 10,9°
    await expect(page.locator("#gWerte")).toContainText("10,9°");
    await page.fill("#gN", "1000");
    await expect(page.locator("#gWerte")).toContainText("gibt es nicht");
    await page.check("#gWeiss");
    expect(await page.locator("#svgG circle.fleck").count()).toBeGreaterThan(10);
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.click(`.langs.klein [data-l="${l}"]`); await page.waitForLoadState("load"); await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  test("Impuls und Kreisbewegung: p in kg·m/s oder N·s, Stoß/Rückstoß, v auf dem Kreis, Zentripetalkraft; Luftkissenbahn, Faden reißt, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/impuls/?tab=ueben&aufgabe=physics.impuls:4:3");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.impuls").answer(MS_TASK.erzeuge("physics.impuls", { seed: 3, level: 4, anzeige: false })));
    await page.fill("#eingabe", ant.replace(/[^0-9,.].*$/s, "") + " kg"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit passt nicht");
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.impuls", level: 4, seed: 3, ok: true, topic: "kreisbewegung", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = [];
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.impuls", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.impuls").answer(a)).ok && a.thema === (lv <= 2 ? "impuls" : "kreisbewegung")); }
      const p = { si: 12, dim: MS_GR.einheit("kg·m/s").dim };
      return { alle: o.every(Boolean), ns: MS_GR.vergleiche("12 N·s", p, { lang: "de" }).ok, kgms: MS_GR.vergleiche("12 kg*m/s", p, { lang: "de" }).ok };
    });
    expect(r).toEqual({ alle: true, ns: true, kgms: true });
    await page.click('[data-tab="erkl"]');
    // gleiche Massen, elastisch: A bleibt stehen, B fährt mit 0,6 m/s weiter
    await expect(page.locator("#stWerte")).toContainText("0,6 m/s");
    await expect(page.locator("#stWerte tr").nth(1)).toContainText("0 m/s");
    await page.click("#stUn");
    await expect(page.locator("#stWerte")).toContainText("0,3 m/s");
    await expect(page.locator("#stWerte")).toContainText("verloren");
    await page.click("#stGo");
    await page.waitForFunction(() => document.body.dataset.stoss, null, { timeout: 8000 });
    // Kreis: v = 2π · 1 m : 2 s = 3,14 m/s, F = 0,5 kg · v² : 1 m = 4,93 N
    await expect(page.locator("#krWerte")).toContainText("3,14 m/s");
    await expect(page.locator("#krF")).toContainText("4,93 N");
    await page.click("#krRiss");
    await expect(page.locator("#svgKr")).toHaveAttribute("data-riss", "1");
    await expect(page.locator("#krWerte")).toContainText("geradlinig");
    await page.click("#krNeu");
    await expect(page.locator("#svgKr")).toHaveAttribute("data-riss", "0");
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.click(`.langs.klein [data-l="${l}"]`); await page.waitForLoadState("load"); await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  // 17.12.2026 (Wunsch Markus): Kachel Fliegen – Auftrieb an Flügel und Foil
  test("Fliegen: F_A = ½·ρ·v²·A·c_A, Abheben (Foil, Segelflugzeug, Verkehrsflugzeug), Strömungsabriss, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/fliegen/?tab=ueben&aufgabe=physics.fliegen:1:4");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.fliegen").answer(MS_TASK.erzeuge("physics.fliegen", { seed: 4, level: 1, anzeige: false })));
    await page.fill("#eingabe", ant.replace(/[^0-9,.].*$/s, "")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.fliegen", level: 1, seed: 4, ok: true, topic: "druck-auftrieb", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = [];
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.fliegen", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.fliegen").answer(a)).ok && a.thema === "druck-auftrieb"); }
      return o.every(Boolean);
    });
    expect(r).toBe(true);
    await page.click('[data-tab="erkl"]');
    // Luft, 100 km/h, 15 m², α = 6° → c_A = 0,85: ½ · 1,2 · (27,8 m/s)² · 15 · 0,85 ≈ 5903 N
    await expect(page.locator("#wF")).toContainText("5903 N");
    await page.locator("#wa").fill("18"); await expect(page.locator("#wText")).toContainText("Strömungsabriss");
    await expect(page.locator("#wBild svg")).toHaveAttribute("data-abriss", "1");
    // Foilboard 80 kg, 1200 cm², c_A 0,8 → hebt bei 15 km/h ab
    await expect(page.locator("#sV")).toContainText("15 km/h");
    await page.locator("#sV0").fill("10"); await expect(page.locator("#sBild")).toHaveAttribute("data-ab", "0");
    await page.locator("#sV0").fill("16"); await expect(page.locator("#sBild")).toHaveAttribute("data-ab", "1");
    await page.click('#sArt [data-a="jet"]'); await expect(page.locator("#sV")).toContainText("284 km/h");
    // 18.12.2026: Versuche und Verbindung zur Druck-Seite (beide Richtungen)
    await expect(page.locator("#x2_h")).toContainText("Papierflügel");
    await expect(page.locator("#x_link_a")).toHaveAttribute("href", "../druck/");
    await page.goto("/physik/druck/"); await expect(page.locator("#fl_a")).toContainText("Fliegen");
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.goto("/physik/fliegen/?lang=" + l);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined") || document.body.innerText.includes("NaN")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  // 17.12.2026 (Wunsch Markus): Kachel Magnetische Felder – Feld von Leiter/Spule, Leiterschaukel, Handregeln 3D, Felder im Vergleich
  test("Magnetische Felder: B = F : (I·l), Leiterfeld, Lorentzkraft, Vergleich g/E/B; Erklärungen, Vergleichstabelle, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.route("https://cdnjs.cloudflare.com/**", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "window.THREE = undefined;" }));
    await page.goto("/physik/magnetfeld/?tab=ueben&aufgabe=physics.magnetfeld:1:4");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.magnetfeld").answer(MS_TASK.erzeuge("physics.magnetfeld", { seed: 4, level: 1, anzeige: false })));
    await page.fill("#eingabe", ant.replace(/[^0-9,.].*$/s, "")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.magnetfeld", level: 1, seed: 4, ok: true, topic: "elektrische-felder", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = [];
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.magnetfeld", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.magnetfeld").answer(a)).ok && a.thema === "elektrische-felder"); }
      return { alle: o.every(Boolean), mt: MS_GR.vergleiche("50 mT", { si: 0.05, dim: MS_GR.einheit("T").dim }, { lang: "de" }).ok };
    });
    expect(r).toEqual({ alle: true, mt: true });
    await page.click('[data-tab="erkl"]');
    // 10 A im Abstand 2 cm → 100 µT; Spule 400 Windungen, 10 A, 20 cm → 25,1 mT
    await expect(page.locator("#lfB")).toContainText("100 µT");
    await page.click("#fSpule"); await expect(page.locator("#lfB")).toContainText("25,1 mT");
    await expect(page.locator("#svgLf")).toBeVisible();
    // Leiterschaukel: 2 A · 5 cm · 100 mT = 10 mN, nach oben (aus dem Magneten); umpolen → hinein
    await expect(page.locator("#lsF")).toContainText("10 mN");
    await expect(page.locator("#svgLs")).toHaveAttribute("data-up", "1");
    await page.click("#lsUmI"); await expect(page.locator("#svgLs")).toHaveAttribute("data-up", "0");
    await page.click("#lsUmB"); await expect(page.locator("#svgLs")).toHaveAttribute("data-up", "1");
    await page.click('[data-tab="vgl"]');
    await expect(page.locator("table.vgl tbody tr")).toHaveCount(8);
    await expect(page.locator("table.vgl")).toContainText("B = F");   // 18.12.2026: F : (I · l) steht jetzt als Bruch mit Bruchstrich
    await expect(page.locator("table.vgl .msf-br").first()).toBeVisible();
    await page.click('[data-tab="hand"]');
    await expect(page.locator("#h3Text")).toContainText("Mittelfinger");
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.goto("/physik/magnetfeld/?lang=" + l + "&tab=vgl");
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  test("Elektrische Felder: kV/m = kN/C, nC, pF, µN; Plattenkondensator (E = U : d, Kraftrichtung), Feldlinien zweier Ladungen, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/felder/?tab=ueben&aufgabe=physics.felder:2:7");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.felder").answer(MS_TASK.erzeuge("physics.felder", { seed: 7, level: 2, anzeige: false })));
    await page.fill("#eingabe", ant.replace(/[^0-9,.].*$/s, "")); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Einheit fehlt");
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.felder", level: 2, seed: 7, ok: true, topic: "elektrische-felder", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = [];
      for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.felder", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.felder").answer(a)).ok); }
      return { alle: o.every(Boolean), kv: MS_GR.vergleiche("5 kN/C", { si: 5000, dim: MS_GR.einheit("V/m").dim }, { lang: "de" }).ok, pf: MS_GR.vergleiche("44,3 pF", { si: 4.43e-11, dim: MS_GR.einheit("F").dim }, { lang: "de" }).ok };
    });
    expect(r).toEqual({ alle: true, kv: true, pf: true });
    await page.click('[data-tab="erkl"]');
    // 200 V über 4 cm → 5 kV/m; 2 nC → 10 µN
    await expect(page.locator("#pkE")).toContainText("5 kV/m");
    await expect(page.locator("#pkF")).toContainText("10 µN");
    await page.click("#pkNeg");
    await expect(page.locator("#pkWerte")).toContainText("Plus-Platte");
    await page.fill("#sU", "800");
    await expect(page.locator("#pkE")).toContainText("20 kV/m");
    // +2 nC und −2 nC: Feldlinien, Anziehung; zwei gleiche → Abstoßung; eine 0 → keine Kraft
    expect(Number(await page.locator("#svgPl").getAttribute("data-linien"))).toBe(12);
    await expect(page.locator("#plArt")).toContainText("ziehen sich an");
    await page.fill("#sQ2", "2");
    await expect(page.locator("#plArt")).toContainText("stoßen sich ab");
    await page.fill("#sQ1", "0");
    await expect(page.locator("#plArt")).toContainText("Keine Kraft");
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.click(`.langs.klein [data-l="${l}"]`); await page.waitForLoadState("load"); await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  test("Stromkreise: Steckbrett rechnet (Reihe, parallel, Schalter, Kurzschluss, Batterie umdrehen), Wasserkreislauf, Übungen mit Ω/mA, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/stromkreis/");
    const batt = async () => Number(await page.locator("#svgBrett").getAttribute("data-batt"));
    // Reihe: 4,5 V : (10 Ω + 10 Ω + 0,2 Ω) = 0,223 A
    expect(Math.abs(await batt() - 4.5 / 20.2)).toBeLessThan(0.002);
    await expect(page.locator("#bWerte .lampe")).toHaveCount(2);
    await page.click('#vorlagen [data-v="par"]');
    expect(Math.abs(await batt() - 4.5 / 5.2)).toBeLessThan(0.005);
    await page.click('#vorlagen [data-v="kurz"]');
    await expect(page.locator("#svgBrett")).toHaveAttribute("data-kurz", "1");
    await expect(page.locator("#bInfo")).toContainText("Kurzschluss");
    await page.click('#vorlagen [data-v="schalter"]');
    await expect(page.locator("#bInfo")).toContainText("nicht geschlossen");
    await page.click('#werkzeug [data-w="schalter"]'); await page.locator('#svgBrett .treffer[data-k="h-2-2"]').click();
    await expect(page.locator("#bInfo")).toContainText("geschlossen. Strom");
    await page.click('#werkzeug [data-w="leer"]'); await page.locator('#svgBrett .treffer[data-k="h-2-0"]').click();
    await expect(page.locator("#bInfo")).toContainText("nicht geschlossen");
    await page.click('#werkzeug [data-w="wid"]'); await page.locator('#svgBrett .treffer[data-k="h-2-0"]').click();
    expect(Math.abs(await batt() - 4.5 / 20.2)).toBeLessThan(0.002);
    await page.click("#mWasser");
    await expect(page.locator("#svgBrett")).toHaveClass(/wasser/);
    await expect(page.locator("#bWerte")).toContainText("Pumpe");
    await expect(page.locator("#waTab tr")).toHaveCount(10);
    await page.goto("/physik/stromkreis/?tab=ueben&aufgabe=physics.stromkreis:4:2");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.stromkreis").answer(MS_TASK.erzeuge("physics.stromkreis", { seed: 2, level: 4, anzeige: false })));
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.stromkreis", level: 4, seed: 2, ok: true, topic: "stromkreise", subject: "physics" });
    const alle = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.stromkreis", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.stromkreis").answer(a)).ok); } return o.every(Boolean); });
    expect(alle).toBe(true);
    await page.click('[data-tab="erkl"]');
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.click(`.langs.klein [data-l="${l}"]`); await page.waitForLoadState("load"); await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  test("Induktion: Faustregel ⊙/⊗, Drei-Finger-Regel (rechte/linke Hand), Spannung nur bei Bewegung, Schwingkreis f, Übungen, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/induktion/");
    await expect(page.locator("#svgFa")).toHaveAttribute("data-dir", "ccw");
    await page.click("#faRein");
    await expect(page.locator("#svgFa")).toHaveAttribute("data-dir", "cw");
    // + Ladung nach rechts, B in die Ebene → Kraft nach oben; Elektron → nach unten; B heraus → wieder oben
    await expect(page.locator("#svgDf")).toHaveAttribute("data-f", "o");
    await page.click("#dfNeg");
    await expect(page.locator("#svgDf")).toHaveAttribute("data-f", "u");
    await page.click("#dfRaus");
    await expect(page.locator("#svgDf")).toHaveAttribute("data-f", "o");
    await page.click('#dfV [data-v="o"]');
    await expect(page.locator("#dfF")).toHaveText("links");   // Elektron, v nach oben, B heraus: v × B nach rechts, für − nach links
    // Magnet ruht → U ≈ 0; schnell bewegen → Spannung
    await page.waitForTimeout(400);
    expect(Math.abs(Number(await page.locator("#svgIn").getAttribute("data-u")))).toBeLessThan(0.01);
    await page.click("#inAuto"); await page.waitForTimeout(900);
    const u = await page.evaluate(() => { let m = 0; return new Promise((res) => { let n = 0; const iv = setInterval(() => { m = Math.max(m, Math.abs(Number(document.getElementById("svgIn").dataset.u))); if (++n > 20) { clearInterval(iv); res(m); } }, 50); }); });
    expect(u).toBeGreaterThan(0.1);
    await page.click("#inAuto");
    // 50 mH, 10 µF → f = 225 Hz
    await expect(page.locator("#skF")).toContainText("225");
    await page.goto("/physik/induktion/?tab=ueben&aufgabe=physics.induktion:2:5");
    await ereignisse(page);
    const ant = await page.evaluate(() => MS_TASK.typ("physics.induktion").answer(MS_TASK.erzeuge("physics.induktion", { seed: 5, level: 2, anzeige: false })));
    await page.fill("#eingabe", ant); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.induktion", level: 2, seed: 5, ok: true, topic: "elektrische-felder", subject: "physics" });
    const alle = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 60; s++) { const a = MS_TASK.erzeuge("physics.induktion", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.induktion").answer(a)).ok && a.thema === (lv <= 2 ? "elektrische-felder" : "induktion-schwingungen")); } return o.every(Boolean) && MS_GR.vergleiche("20 mH", { si: 0.02, dim: MS_GR.einheit("H").dim }, { lang: "de" }).ok; });
    expect(alle).toBe(true);
    await page.click('[data-tab="erkl"]');
    for (const l of ["en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"]) {
      await page.click(`.langs.klein [data-l="${l}"]`); await page.waitForLoadState("load"); await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.body.innerText.includes("undefined")), l).toBe(false);
    }
    expect(f).toEqual([]);
  });

  test("Energie: Pause hält die Kugel an Ort und Stelle an, Weiter läuft weiter, „Zurück zum Start“ setzt zurück", async ({ page }) => {
    // 20.12.2026: Hauptknopf Los / Pause / Weiter, zweiter Knopf „Zurück zum Start“
    const f = await vorbereiten(page);
    await page.goto("/physik/energie/");
    await expect(page.locator("#ePause")).toBeHidden();
    const start = await page.locator("#eBahn").innerHTML();
    await page.click("#eLos"); await page.waitForTimeout(300);
    await page.click("#eLos");
    await expect(page.locator("#eLos")).toContainText("Weiter");
    const a = await page.locator("#eBahn").innerHTML(); await page.waitForTimeout(400);
    expect(await page.locator("#eBahn").innerHTML()).toBe(a);
    expect(a).not.toBe(start);
    await page.click("#eLos"); await page.waitForTimeout(400);
    expect(await page.locator("#eBahn").innerHTML()).not.toBe(a);
    await page.click("#ePause"); await expect(page.locator("#ePause")).toBeHidden();
    expect(await page.locator("#eBahn").innerHTML()).toBe(start);
    expect(f).toEqual([]);
  });

  test("Physik-Startseite: Kacheln nach Klasse sortiert und gefiltert, je Schulart", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/");
    await expect(page.locator('#kKl button[data-kl="9"]')).toBeVisible();
    // Gymnasium (Standard), „Alle“: zuerst Kacheln aus Klasse 7
    const erste = await page.locator("#kacheln .kachel").first().getAttribute("data-slug");
    expect(["dichte", "magnet"]).toContain(erste);
    await page.click('#kKl button[data-kl="9"]');
    const g9 = await page.locator("#kacheln .kachel:not(.ausgeblendet)").evaluateAll((a) => a.map((x) => x.dataset.slug).sort());
    expect(g9).toEqual(["druck", "energie", "haushalt", "strom", "waerme", "wellen"]);
    await expect(page.locator("#kInfo")).toContainText("6 Übungen");
    // Mittelschule, Klasse 6
    await page.click('#kSa button[data-sa="ms"]');
    await page.click('#kKl button[data-kl="6"]');
    const m6 = await page.locator("#kacheln .kachel:not(.ausgeblendet)").evaluateAll((a) => a.map((x) => x.dataset.slug).sort());
    expect(m6).toEqual(["bewegung", "dichte", "energie", "hebel"]);
    await expect(page.locator('#saWahl button[data-sa="ms"]')).toHaveAttribute("aria-pressed", "true");   // Lehrplan-Reiter folgt
    await page.click('#kKl button[data-kl="9"]');
    expect(await page.locator("#kacheln .kachel:not(.ausgeblendet)").evaluateAll((a) => a.map((x) => x.dataset.slug))).toEqual(["atom", "kernenergie"]);
    // Gymnasium 12 und 13: seit 15.12.2026 mit „Wellen und Licht“ (vorher leer)
    await page.click('#kSa button[data-sa="gy"]'); await page.click('#kKl button[data-kl="12"]');
    expect(await page.locator("#kacheln .kachel:not(.ausgeblendet)").evaluateAll((a) => a.map((x) => x.dataset.slug).sort())).toEqual(["abitur", "felder", "induktion", "magnetfeld", "wellen"]);
    await expect(page.locator("#kLeer")).toBeHidden();
    await page.click('#kKl button[data-kl="13"]');
    expect(await page.locator("#kacheln .kachel:not(.ausgeblendet)").evaluateAll((a) => a.map((x) => x.dataset.slug).sort())).toEqual(["abitur", "atom", "kernenergie", "quanten", "teilchen", "wellen"]);
    await page.click('#kKl button[data-kl=""]');
    await expect(page.locator("#kacheln .kachel:not(.ausgeblendet)")).toHaveCount(await page.locator("#kacheln .kachel").count());
    // Sprache wechseln behält die Auswahl
    await page.click('#kKl button[data-kl="8"]'); await page.click('.langs [data-l="en"]');
    await expect(page.locator('#kKl button[data-kl="8"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#kKl")).toContainText("Grade");
    expect(f).toEqual([]);
  });

  test("Links zwischen Mathe und Physik auf beiden Startseiten, mit Sprache", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/");
    await expect(page.locator("#zuFach")).toHaveAttribute("href", "https://physics.mistudia.com/?lang=de");
    await expect(page.locator("#zuFachT")).toHaveText("miStudia Physik");
    await page.click('.langs [data-l="es"]');
    await expect(page.locator("#zuFach")).toHaveAttribute("href", "https://physics.mistudia.com/?lang=es");
    await expect(page.locator("#zuFachT")).toHaveText("miStudia Física");
    await page.goto("/physik/");
    await expect(page.locator("#zuFach")).toHaveAttribute("href", "https://math.mistudia.com/?lang=de");
    await page.click('.langs [data-l="fr"]');
    await expect(page.locator("#zuFachT")).toHaveText("miStudia Maths");
    await expect(page.locator("#zuFach")).toHaveAttribute("href", "https://math.mistudia.com/?lang=fr");
    expect(f).toEqual([]);
  });

  test("Hebel: Aufgaben mit Thema kraftwandler, Wippe (Gleichgewicht, Ziehen, Regler), Flaschenzug n = 1/2/4/6, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/hebel/?tab=ueben&aufgabe=physics.hebel:3:5");
    await ereignisse(page);
    const si = await page.evaluate(() => MS_TASK.erzeuge("physics.hebel", { seed: 5, level: 3, anzeige: false }).si);
    await page.fill("#eingabe", String(si.toFixed(2)).replace(".", ",") + " N"); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.hebel", level: 3, seed: 5, ok: true, topic: "kraftwandler", subject: "physics" });
    const alle = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 50; s++) { const a = MS_TASK.erzeuge("physics.hebel", { seed: s, level: lv, anzeige: false }); o.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.hebel").answer(a)).ok); } return o.every(Boolean); });
    expect(alle).toBe(true);
    // Hebelgesetz in den Aufgaben: F₁·a₁ = F₂·a₂
    const hg = await page.evaluate(() => { const o = []; for (let s = 1; s <= 30; s++) { const w = MS_TASK.erzeuge("physics.hebel", { seed: s, level: 1, anzeige: false }).w; o.push(Math.abs(w.F1 * w.a1 - w.F2 * w.a2) < 1e-9); } return o.every(Boolean); });
    expect(hg).toBe(true);
    // Wippe: Start 300 g · 20 cm = 200 g · 30 cm → Gleichgewicht
    await page.click('[data-tab="erkl"]');
    await expect(page.locator("#wUrteil")).toContainText("Gleichgewicht");
    await expect(page.locator("#svgW")).toHaveAttribute("data-winkel", "0.0");
    // Gewicht rechts mit der Maus nach außen ziehen → kippt nach rechts
    await page.locator("#wR").scrollIntoViewIfNeeded();
    const b = await page.locator("#wR rect:not(.gGriff)").first().boundingBox(), sv = await page.locator("#svgW").boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
    await page.mouse.move(sv.x + sv.width * (550 / 600), b.y + b.height / 2, { steps: 8 }); await page.mouse.up();
    await expect(page.locator("#kR")).toHaveValue("5");
    await expect(page.locator("#wUrteil")).toContainText("nach rechts");
    expect(+(await page.locator("#svgW").getAttribute("data-winkel"))).toBeGreaterThan(0);
    // Regler links: 500 g auf 50 cm → kippt nach links
    await page.fill("#mL", "500"); await page.dispatchEvent("#mL", "input"); await page.fill("#kL", "5"); await page.dispatchEvent("#kL", "input");
    await expect(page.locator("#wUrteil")).toContainText("nach links");
    // Flaschenzug
    for (const n of ["1", "2", "4", "6"]) { await page.click(`#fN [data-n="${n}"]`); await expect(page.locator("#svgF")).toHaveAttribute("data-n", n); expect(await page.locator("#svgF line.trag").count()).toBe(+n); }
    await page.click('#fN [data-n="4"]');
    await expect(page.locator("#fWerte")).toContainText("98,1 N");
    const y0 = +(await page.locator("#fZug").getAttribute("data-y"));
    await page.fill("#fH", "1"); await page.dispatchEvent("#fH", "input");
    expect(+(await page.locator("#fZug").getAttribute("data-y")) - y0).toBeCloseTo(120, 0);   // 4 · 1 m · 30 px/m
    await page.click('#fN [data-n="6"]');
    const bb = await page.evaluate(() => { const s = document.getElementById("svgF"), b = s.getBBox(), v = s.viewBox.baseVal; return b.y + b.height <= v.y + v.height + 1 && b.x >= v.x - 1 && b.x + b.width <= v.x + v.width + 1; });
    expect(bb).toBe(true);   // n = 6, h = 1 m: alles im Bild
    await page.click('#fN [data-n="4"]');
    await expect(page.locator("#fWerte")).toContainText("s = n · h = 4 · 1 m = 4 m");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.hebel", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.hebel").answer(A)); } return o.join("|") + document.getElementById("wWerte").textContent + document.getElementById("fWerte").textContent + document.getElementById("fN").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); expect(await page.locator("#ctx").textContent(), l + lv).not.toMatch(/undefined|\{|ctx/); } await page.evaluate(() => window.MS_LANG.apply("de")); }
    expect(f).toEqual([]);
  });

  test("Schall: Aufgaben mit Einheiten (kHz, km, ms), Thema je Stufe, Oszilloskop, Ton an/aus, Echo-Laufzeit, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/physik/schall/?tab=ueben&aufgabe=physics.schall:2:7");
    await ereignisse(page);
    const A = await page.evaluate(() => { const A = MS_TASK.erzeuge("physics.schall", { seed: 7, level: 2, anzeige: false }); return { si: A.si, e: A.ges[1] }; });
    const ein = A.e === "s" ? String(A.si.toFixed(3)).replace(".", ",") + " s" : String((A.si / 1000).toFixed(4)).replace(".", ",") + " km";
    await page.fill("#eingabe", ein); await page.click("#pruefBtn");
    await expect(page.locator("#meldung")).toContainText("Richtig");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "physics.schall", level: 2, seed: 7, ok: true, topic: "schall", subject: "physics" });
    const r = await page.evaluate(() => {
      const o = {}; const Ah = MS_TASK.erzeuge("physics.schall", { seed: 3, level: 4, anzeige: false }); o.thema4 = Ah.thema;
      o.alle = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 40; s++) { const a = MS_TASK.erzeuge("physics.schall", { seed: s, level: lv, anzeige: false }); o.alle.push(isFinite(a.si) && a.si > 0 && MS_TASK.pruefe(a, MS_TASK.typ("physics.schall").answer(a)).ok); }
      o.alle = o.alle.every(Boolean);
      o.khz = MS_GR.vergleiche("0,44 kHz", { si: 440, dim: MS_GR.einheit("Hz").dim }, { lang: "de" }).ok;
      return o; });
    expect(r).toEqual({ thema4: "schwingungen-wellen", alle: true, khz: true });
    // Oszilloskop und Ton
    await page.click('[data-tab="erkl"]');
    await page.click("#oGabel");
    await expect(page.locator("#svgO")).toHaveAttribute("data-f", "440");
    await expect(page.locator("body")).toHaveAttribute("data-ton", "an");
    await expect(page.locator("#oWerte")).toContainText("2,27 ms");
    await page.click("#oPlay"); await expect(page.locator("body")).toHaveAttribute("data-ton", "aus");
    await page.fill("#oF", "1000"); await page.dispatchEvent("#oF", "input");
    await expect(page.locator("#svgO")).toHaveAttribute("data-f", "4000");
    await expect(page.locator("#oWerte")).toContainText("hoher Ton");
    // Echo
    await page.fill("#eS", "10"); await page.dispatchEvent("#eS", "input");
    await expect(page.locator("#eUrteil")).toContainText("verschmelzen");
    await page.fill("#eS", "100"); await page.dispatchEvent("#eS", "input");
    await expect(page.locator("#eWerte")).toContainText("0,58 s");
    await expect(page.locator("#eUrteil")).toContainText("getrennt");
    await page.click("#eKlatsch");
    await expect(page.locator("body")).toHaveAttribute("data-echo", /\d/, { timeout: 3000 });
    for (const l of SPRACHEN) {
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const txt = await page.evaluate(() => { const o = []; for (let lv = 1; lv <= 4; lv++) for (let s = 1; s <= 8; s++){ const A = MS_TASK.erzeuge("physics.schall", { seed: s, level: lv, anzeige: false }); o.push(MS_TASK.typ("physics.schall").answer(A)); } return o.join("|") + document.getElementById("oWerte").textContent + document.getElementById("eWerte").textContent + document.getElementById("o_intro").textContent; });
      expect(txt, l).not.toMatch(/undefined|\{|NaN/);
    }
    await page.evaluate(() => window.MS_LANG.apply("de")); await page.click('[data-tab="ueben"]');
    for (const lv of [1, 2, 3, 4]) { await page.click(`#stufen [data-s="${lv}"]`); for (const l of SPRACHEN) { await page.evaluate((l) => window.MS_LANG.apply(l), l); expect(await page.locator("#ctx").textContent(), l + lv).not.toMatch(/undefined|\{|ctx/); } await page.evaluate(() => window.MS_LANG.apply("de")); }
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
    test.setTimeout(180000);   // inzwischen über 40 Physik-Seiten, je Tag und Nacht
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
      for (const u of ["/physik/bewegung/?tab=ueben", "/physik/strom/", "/physik/strom/?tab=ueben", "/physik/dichte/", "/physik/dichte/?tab=ueben", "/physik/druck/", "/physik/druck/?tab=ueben", "/physik/optik/", "/physik/optik/?tab=ueben", "/physik/energie/", "/physik/energie/?tab=ueben", "/physik/waerme/", "/physik/waerme/?tab=ueben", "/physik/magnet/", "/physik/magnet/?tab=ueben", "/physik/magnet/?tab=ueben&aufgabe=physics.magnet:1:3", "/physik/schall/", "/physik/schall/?tab=ueben", "/physik/hebel/", "/physik/hebel/?tab=ueben", "/physik/haushalt/", "/physik/haushalt/?tab=ueben", "/physik/atom/", "/physik/wellen/", "/physik/impuls/", "/physik/felder/", "/physik/stromkreis/", "/physik/induktion/", "/physik/wellen/?tab=ueben", "/physik/impuls/", "/physik/impuls/?tab=ueben", "/physik/felder/", "/physik/felder/?tab=ueben", "/physik/stromkreis/", "/physik/stromkreis/?modell=wasser", "/physik/stromkreis/?tab=ueben", "/physik/induktion/", "/physik/induktion/?tab=ueben", "/physik/kernenergie/", "/physik/kernenergie/?tab=ueben", "/physik/teilchen/", "/physik/teilchen/?tab=ueben", "/physik/atom/?tab=ueben", "/physik/wiederholen/", "/physik/"]) {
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
    await expect(page.locator("#uebZahnrad #zgIn")).toBeVisible();   // 19.12.2026: Übungen liegen im Reiter „Üben“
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

test.describe("Physik: Wiederholen und Sterne (15.12.2026)", () => {
  test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "einmal genügt"); });
  const FEHLER = [
    { k: "physics.waerme|2|77", type: "physics.waerme", level: 2, seed: 77, topic: "waerme-klima", day: "2026-01-01", due: "2026-01-02", step: 0, fixed: false },
    { k: "math.prozent|1|5", type: "math.prozent", level: 1, seed: 5, topic: "prozent", day: "2026-01-01", due: "2026-01-02", step: 0, fixed: false }];

  test("Wiederholen trennt die Fächer: Physik-Seite nur physics.*, Mathe-Seite nur math.*; Runde springt zur Physik-Kachel", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript((F) => localStorage.setItem("msTaskFehler", JSON.stringify(F)), FEHLER);
    await page.goto("/physik/wiederholen/");
    await expect(page.locator("#whBox .whName")).toHaveCount(1);
    await expect(page.locator("#whBox .whName")).toContainText("Wärme");
    await expect(page.locator("#erfBox li")).toHaveCount(8);   // Erfolge-Karte Physik (physics.<id>), ohne Anmeldung alle offen
    expect(await page.title()).toContain("Physik");
    await page.goto("/wiederholen/");
    await expect(page.locator("#whBox .whName")).toHaveCount(1);
    await expect(page.locator("#whBox .whName")).not.toContainText("Wärme");
    await page.goto("/physik/wiederholen/");
    await page.click("#whStart");
    await page.waitForURL(/\/physik\/waerme\/\?tab=ueben&aufgabe=physics\.waerme%3A2%3A77/);
    expect(f).toEqual([]);
  });

  test("Erfolge-Karte Physik: physics.*-Erfolge leuchten, Mathe-Erfolge nicht", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript(() => {
      localStorage.setItem("msLernStand.physics", JSON.stringify({ xp: 120, achievements: [{ id: "physics.erste_aufgabe" }, { id: "physics.serie_7" }], topics: {}, zeit: Date.now() }));
      localStorage.setItem("msLernStand", JSON.stringify({ xp: 999, achievements: [{ id: "math.aufgaben_100" }], topics: {}, zeit: Date.now() }));
    });
    await page.goto("/physik/wiederholen/");
    await expect(page.locator("#erfBox li")).toHaveCount(8);
    await expect(page.locator("#erfBox li.an")).toHaveCount(2);
    await page.goto("/wiederholen/");
    await expect(page.locator("#erfBox li.an")).toHaveCount(1);
    expect(f).toEqual([]);
  });

  test("Auf physics.* zeigen Runden-Adressen auf den Hauptordner (/waerme/ statt /physik/waerme/)", async ({ page, baseURL }) => {
    const u = new URL(baseURL); u.hostname = "physics.localhost";
    await page.goto(u.origin + "/physik/wiederholen/");
    const r = await page.evaluate(() => [MS_TASK.adresse("physics.waerme", 1, 5), MS_TASK.adresse("math.prozent", 1, 5), MS_TASK.pfad("/physik/wiederholen/?fertig=1")]);
    expect(r[0]).toMatch(/^\/waerme\/\?tab=ueben/);
    expect(r[1]).toMatch(/^\/prozent\//);
    expect(r[2]).toBe("/wiederholen/?fertig=1");
  });

  test("Physik-Startseite: Sterne hinter Lehrplan-Themen und auf Kacheln, Wiederholen-Knopf mit fälligen Aufgaben, 10 Sprachen", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript((F) => {
      localStorage.setItem("msTaskFehler", JSON.stringify(F));
      localStorage.setItem("msLernStand.physics", JSON.stringify({ topics: { "waerme-klima": { c: 14, m: 3 } }, zeit: Date.now() }));
      localStorage.setItem("msLernStand", JSON.stringify({ topics: { "optik": { c: 14, m: 4 } }, zeit: Date.now() }));   // Mathe-Stand zählt hier nicht
    }, FEHLER);
    await page.goto("/physik/");
    await expect(page.locator('.kachel[data-slug="waerme"] .msMeister .msM.an')).toHaveCount(3);
    await expect(page.locator('.kachel[data-slug="optik"] .msMeister')).toHaveCount(0);
    await page.locator("details.jg").evaluateAll((d) => d.forEach((x) => x.open = true));
    expect(await page.locator('#lehrplan [data-th="waerme-klima"] .msMeister').count()).toBeGreaterThan(0);
    await expect(page.locator("#whAnz")).toContainText("1");
    await expect(page.locator("#whLink")).toHaveAttribute("href", "wiederholen/");
    for (const l of SPRACHEN) {
      await page.evaluate((l) => MS_LANG.apply(l), l);
      const t = await page.locator("#whLink").textContent();
      expect(t.length, l).toBeGreaterThan(3);
      if (l !== "de") expect(t).not.toContain("Wiederholen");
    }
    expect(f).toEqual([]);
  });

  test("Physik-Startseite mit Sternen und Wiederholen-Knopf im Nachtmodus lesbar", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript((F) => { localStorage.setItem("msNacht", "1"); localStorage.setItem("msTaskFehler", JSON.stringify(F)); localStorage.setItem("msLernStand.physics", JSON.stringify({ topics: { "waerme-klima": { m: 2 } }, zeit: Date.now() })); }, FEHLER);
    await page.goto("/physik/"); await page.waitForTimeout(300);
    expect(await kontrastFehler(page, 50)).toEqual([]);
    await page.goto("/physik/wiederholen/"); await page.waitForTimeout(300);
    expect(await kontrastFehler(page, 50)).toEqual([]);
    expect(f).toEqual([]);
  });
});

test.describe("Physik auf dem Handy (Touch)", () => {
  test("Hebel auf dem Handy: Gewicht mit dem Finger auf ein anderes Loch ziehen", async ({ page }, info) => {
    test.skip(info.project.name !== "handy", "nur Handy");
    const f = await vorbereiten(page);
    await page.goto("/physik/hebel/");
    await page.locator("#wL").scrollIntoViewIfNeeded();
    const g = await page.locator("#wL .gGriff").boundingBox();
    expect(g.width).toBeGreaterThanOrEqual(44);
    const c = await page.context().newCDPSession(page), sv = await page.locator("#svgW").boundingBox();
    const b = await page.locator("#wL rect:not(.gGriff)").first().boundingBox(), y = b.y + b.height / 2, sy = await page.evaluate(() => scrollY);
    await c.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: b.x + b.width / 2, y }] });
    for (let i = 1; i <= 10; i++) { await c.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: b.x + b.width / 2 - i * ((b.x + b.width / 2 - (sv.x + sv.width * 60 / 600)) / 10), y }] }); await page.waitForTimeout(20); }
    await c.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(page.locator("#kL")).toHaveValue("5");
    expect(await page.evaluate(() => scrollY)).toBe(sy);
    expect(f).toEqual([]);
  });
  test("Magnetismus auf dem Handy: Magnet mit dem Finger ziehen (echte Touch-Ereignisse), Seite scrollt dabei nicht mit", async ({ page }, info) => {
    test.skip(info.project.name !== "handy", "nur Handy");
    const f = await vorbereiten(page);
    await page.goto("/physik/magnet/");
    await page.locator("#mag").scrollIntoViewIfNeeded();
    const g = await page.locator("#mag .magGriff").boundingBox();
    expect(g.height).toBeGreaterThanOrEqual(44);   // Greiffläche mindestens 44 px hoch
    const vor = await page.evaluate(() => [document.getElementById("mag").getAttribute("transform"), scrollY, document.getElementById("mn0").getAttribute("transform")]);
    const c = await page.context().newCDPSession(page);
    const m = await page.locator("#mag rect:not(.magGriff)").first().boundingBox();
    let x = m.x + m.width, y = m.y + m.height / 2;
    await c.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 12; i++) { await c.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - i * 8, y: y + i * 5 }] }); await page.waitForTimeout(20); }
    await c.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.waitForTimeout(100);
    const nach = await page.evaluate(() => [document.getElementById("mag").getAttribute("transform"), scrollY, document.getElementById("mn0").getAttribute("transform")]);
    const p = (s) => s.match(/-?[\d.]+/g).map(Number);
    expect(p(vor[0])[0] - p(nach[0])[0]).toBeGreaterThan(80);   // ~96 px nach links gezogen (in SVG-Einheiten mehr)
    expect(p(nach[0])[1] - p(vor[0])[1]).toBeGreaterThan(40);
    expect(nach[1]).toBe(vor[1]);                               // Seite hat nicht gescrollt
    expect(nach[2]).not.toBe(vor[2]);                           // Nadeln haben sich gedreht
    expect(f).toEqual([]);
  });

});
