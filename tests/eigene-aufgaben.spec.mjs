// tests/eigene-aufgaben.spec.mjs – 18.12.2026 (Wunsch Markus): eigene Aufgaben eingeben, selbst lösen, prüfen lassen
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test.describe("Gleichungen: eigene Gleichung", () => {
  test("lineare Gleichung mit Klammer: richtig gelöst → Lösungsweg und Probe", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/gleichungen/#ueben");
    await page.locator("#eigBtn").click();
    await expect(page.locator("#eigBox")).toBeVisible();
    await page.locator("#eigIn").fill("3(x - 2) + 4 = 2x + 10");
    await page.locator("#eigOk").click();
    await expect(page.locator("#auftrag")).toContainText("Deine eigene Gleichung");
    await expect(page.locator("#gleichung")).toContainText("3(x − 2) + 4 = 2x + 10");
    await page.locator("#antwort").fill("12");
    await page.locator("#pruefen").click();
    await expect(page.locator("#meldung")).toHaveClass(/gut/);
    await expect(page.locator("#weg")).toContainText("Klammer auflösen");
    await expect(page.locator("#weg")).toContainText(/x\s*=\s*12/);
    await expect(page.locator("#probe")).toContainText("stimmt");
    expect(f).toEqual([]);
  });

  test("Bruch-Lösung und quadratische Gleichung; falsche Antwort → zweiter Versuch", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/gleichungen/#ueben");
    await page.locator("#eigBtn").click();
    await page.locator("#eigIn").fill("2x = 5");
    await page.locator("#eigIn").press("Enter");
    await page.locator("#antwort").fill("5/2");
    await page.locator("#pruefen").click();
    await expect(page.locator("#meldung")).toHaveClass(/gut/);
    // quadratisch: zwei Lösungen in beliebiger Reihenfolge
    await page.locator("#eigIn").fill("x^2 - 5x + 6 = 0");
    await page.locator("#eigOk").click();
    await expect(page.locator("#antwort2")).toBeVisible();
    await page.locator("#antwort").fill("3"); await page.locator("#antwort2").fill("1");
    await page.locator("#pruefen").click();
    await expect(page.locator("#loesung")).toBeHidden();   // zweiter Versuch: noch kein Lösungsweg
    await expect(page.locator("#meldung")).toContainText("noch einmal");
    await page.locator("#antwort2").fill("2");
    await page.locator("#pruefen").click();
    await expect(page.locator("#meldung")).toHaveClass(/gut/);
    await expect(page.locator("#weg")).toContainText("p-q-Formel");
    expect(f).toEqual([]);
  });

  test("ungültige Eingaben: verständliche Meldungen, Aufgabe bleibt", async ({ page }) => {
    await vorbereiten(page);
    await page.goto("/gleichungen/#ueben");
    await page.locator("#eigBtn").click();
    const vorher = await page.locator("#gleichung").textContent();
    const fall = async (txt, re) => { await page.locator("#eigIn").fill(txt); await page.locator("#eigOk").click(); await expect(page.locator("#eigMeld")).toContainText(re); };
    await fall("2x + 3", /genau ein =/);
    await fall("x + 1 = x + 2", /keine Lösung/);
    await fall("2(x + 1) = 2x + 2", /jedes x/);
    await fall("x^3 = 8", /bis x²/);
    await fall("2x + = 5", /verstehe ich nicht/);
    expect(await page.locator("#gleichung").textContent()).toBe(vorher);
  });

  test("Englisch: Texte übersetzt", async ({ page }) => {
    await vorbereiten(page);
    await page.goto("/gleichungen/?lang=en#ueben");
    await expect(page.locator("#eigBtn")).toHaveText("✏️ My own equation");
    await page.locator("#eigBtn").click();
    await page.locator("#eigIn").fill("x + 1 = x");
    await page.locator("#eigOk").click();
    await expect(page.locator("#eigMeld")).toContainText("no solution");
  });
});

// ---------- gemeinsamer Baustein /eigene-aufgabe.js ----------
async function eigen(page, url, tab){
  const f = await vorbereiten(page);
  await page.goto(url);
  if(tab) await page.evaluate((t) => document.querySelector(`[data-tab="${t}"]`).click(), tab);
  const k = page.locator(".ms-eig-k").first();
  await k.scrollIntoViewIfNeeded(); await k.click();
  return f;
}
const feld = (page, k) => page.locator(`.ms-eig [data-ek="${k}"]`);
const antw = (page, i) => page.locator(`.ms-eig [data-ea="${i}"]`);
const knopf = (page, a) => page.locator(`.ms-eig [data-act="${a}"]`);

test("Bruchterme: eigene Bruchgleichung lösen, Lösungsweg mit D und Probe", async ({ page }) => {
  const f = await eigen(page, "/bruchterme/", "ueben");
  await feld(page, "typ").selectOption("t1");
  await feld(page, "a").fill("2"); await feld(page, "b").fill("1"); await feld(page, "c").fill("3"); await feld(page, "d").fill("-2");
  await knopf(page, "ok").click();
  await expect(page.locator(".ms-eig-aufg")).toContainText("=");
  // 2(x+2) = 3(x−1) → 2x + 4 = 3x − 3 → x = 7
  await antw(page, 0).fill("7");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("D = ℝ");
  // ungültig: c = 0 bei Art 2
  await feld(page, "typ").selectOption("t2"); await feld(page, "c").fill("0"); await knopf(page, "ok").click();
  await expect(page.locator('.ms-eig [data-m="e"]')).toContainText("c darf");
  expect(f).toEqual([]);
});

test("Differentialrechnung: eigene Funktion ableiten, f′(x₀), falsche Antwort → zweiter Versuch", async ({ page }) => {
  const f = await eigen(page, "/differential/", "ueben");
  await feld(page, "f").fill("x^3 - 2x^2 + 5"); await feld(page, "x0").fill("2");
  await knopf(page, "ok").click();
  await antw(page, 0).fill("3x^2 - 4x"); await antw(page, 1).fill("5");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("noch einmal");   // f′(2) = 4
  await antw(page, 1).fill("4");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("Potenzregel");
  // Schreibweise egal: −4x + 3x^2 zählt auch
  await feld(page, "x0").fill(""); await knopf(page, "ok").click();
  await antw(page, 0).fill("-4x + 3x^2"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Prozente: 3/8 → Dezimalzahl und Prozent; 0,4 → Bruch muss ein Bruch sein", async ({ page }) => {
  const f = await eigen(page, "/prozent/");
  await feld(page, "z").fill("3/8"); await knopf(page, "ok").click();
  await antw(page, 0).fill("0,375"); await antw(page, 1).fill("37,5");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "z").fill("0,4"); await knopf(page, "ok").click();
  await antw(page, 0).fill("40"); await antw(page, 1).fill("0,4");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("als Bruch");
  await antw(page, 1).fill("4/10");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText(/2\s*\/?\s*5 \(gekürzt\)/);
  expect(f).toEqual([]);
});

test("Eigene Aufgabe: Sprachwechsel übersetzt die Karte (Differentialrechnung, Englisch)", async ({ page }) => {
  await vorbereiten(page);
  await page.goto("/differential/?lang=en");
  await page.evaluate(() => document.querySelector('[data-tab="ueben"]').click());
  await expect(page.locator(".ms-eig-k")).toHaveText("✏️ My own exercise");
});

// ---------- Rechner-Bereiche: je eine eigene Aufgabe richtig lösen ----------
import { uebenKnopf } from "./helpers.mjs";
const FAELLE = [
  ["terme", { term: "(2x + 3)(x - 4)" }, ["2x^2 - 5x - 12"], "2x · (−4) + 3 · x"],
  ["gleichungssysteme", { a1: "2", b1: "3", c1: "12", a2: "1", b2: "-1", c2: "1" }, ["3", "2"], "L = { (3 | 2) }"],
  ["schnittpunkte", { f: "x^2 - 3", g: "2x" }, ["-1; 3"], "(3 | 6)"],
  ["teilbarkeit", { n: "360" }, ["2^3 · 3^2 · 5", "24"], "360 = 2 · 2 · 2 · 3 · 3 · 5"],
  ["pythagoras", { a: "3", b: "4" }, ["5"], "c = √25 = 5"],
  ["zinsen", { k: "1000", p: "2", n: "3" }, ["20", "1061,21"], "1061,21"],
  ["daten", { z: "2; 3; 3; 1; 4; 2" }, ["2,5", "2,5", "3"], "Median"],
  ["linear", { f: "2x - 3" }, ["1,5", "-3"], "x₀ = 3 : 2 = 1,5"],
  ["quadratisch", { f: "x^2 - 4x + 3" }, ["3; 1", "2", "-1"], "S(2 | −1)"],
  ["potenzen", { a: "1/2", n: "-3" }, ["8"], "Kehrwert"],
  ["flaechen", { a: "4", b: "2,5" }, ["10", "13"], "A = a · b = 4 · 2,5 = 10"],
  ["koerper", { a: "2", b: "3", c: "4" }, ["24", "52"], "2 · (6 + 8 + 12) = 52"],
  ["trigonometrie", { a: "3", c: "5" }, ["4", "36,87", "53,13"], "36,87"],
  ["groessen", { x: "3,5" }, ["3500"], "1 km = 1000 m"],
  ["rechengesetze", { r: "2 + 3 · (4 − 1)^2" }, ["29"], "Potenz vor Punkt"],
  ["negativ", { a: "-7", b: "-3" }, ["-4"], "das Gegenteil dazurechnen"],
  ["logarithmus", { b: "2", x: "1/8" }, ["-3"], "2⁻³"],
  ["wahrscheinlichkeit", { r: "3", b: "7" }, ["3/10", "1/15", "0,53"], "Pfadregel"],
  ["vektoren", { a: "(1|2|3)", b: "(3|-1|0)" }, ["(4|1|3)", "1", "3,74"], "√14"],
  ["integral", { f: "3x^2", a: "0", b: "2" }, ["x^3 + 5", "8"], "F(2)"],
  ["exponential", { n0: "500", p: "-20", t: "2" }, ["0,8", "320"], "320"],
  ["binomial", { n: "4", p: "0,5", k: "2" }, ["0,375", "0,688", "2"], "Bernoulli"],
  ["matrizen", { a: "1 2; 3 4", b: "0 1; 1 0" }, ["1 3; 4 4", "2 1; 4 3", "-2"], "det A"],
  ["stellenwert", { z: "2026" }, ["2 000", "mmxxvi", "11111101010"], "MMXXVI"],
  ["normalverteilung", { mu: "100", s: "15", b: "130" }, ["2", "0,98"], "Φ"],
  ["kombinatorik", { n: "5", k: "2" }, ["25"], "25"],
];
for (const [slug, felder, antworten, imWeg] of FAELLE) {
  test(`Eigene Aufgabe in /${slug}/: richtig gelöst → Lösungsweg`, async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto(`/${slug}/`);
    const u = await uebenKnopf(page); if (u) await u.click();
    const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
    for (const [key, v] of Object.entries(felder)) await feld(page, key).fill(v);
    await knopf(page, "ok").click();
    await expect(page.locator(".ms-eig-aufg")).toBeVisible();
    for (let i = 0; i < antworten.length; i++) await antw(page, i).fill(antworten[i]);
    await knopf(page, "pruefen").click();
    await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
    await expect(page.locator(".ms-eig-weg")).toContainText(imWeg);
    expect(f).toEqual([]);
  });
}

test("Eigene Aufgabe: Auswahl ändert die Felder (Flächen: Kreis → nur r; Größen: Fläche → m², cm²)", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/flaechen/"); const u = await uebenKnopf(page); if (u) await u.click();
  await page.locator(".ms-eig-k").click();
  await feld(page, "fig").selectOption("kreis");
  await expect(feld(page, "r")).toBeVisible(); await expect(feld(page, "a")).toHaveCount(0);
  await feld(page, "r").fill("2"); await knopf(page, "ok").click();
  await antw(page, 0).fill("12,57"); await antw(page, 1).fill("12,57");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await page.goto("/groessen/"); const u2 = await uebenKnopf(page); if (u2) await u2.click();
  await page.locator(".ms-eig-k").click();
  await feld(page, "kat").selectOption("flaeche");
  await expect(feld(page, "von")).toHaveValue("m²"); await expect(feld(page, "nach")).toHaveValue("cm²");
  await feld(page, "x").fill("2"); await knopf(page, "ok").click();
  await antw(page, 0).fill("20000"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Rechengesetze: Minus vor einer Potenz – −3² + 10 = 1 (nicht 19)", async ({ page }) => {
  await vorbereiten(page); await page.goto("/rechengesetze/"); const u = await uebenKnopf(page); if (u) await u.click();
  await page.locator(".ms-eig-k").click(); await feld(page, "r").fill("-3^2 + 10"); await knopf(page, "ok").click();
  await antw(page, 0).fill("19"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("noch einmal");
  await antw(page, 0).fill("1"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
});

test("Symmetrie: f(−x) bilden und Symmetrie wählen (Auswahl-Antwort)", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/symmetrie/"); const u = await uebenKnopf(page); if (u) await u.click();
  await page.locator(".ms-eig-k").click(); await feld(page, "f").fill("2x^3 - x"); await knopf(page, "ok").click();
  await antw(page, 0).fill("-2x^3 + x"); await antw(page, 1).selectOption("y");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("noch einmal");
  await antw(page, 1).selectOption("o"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("Ursprung");
  expect(f).toEqual([]);
});

test("Kombinatorik: Art wählen (ohne Reihenfolge, ohne Wiederholung = Lotto)", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/kombinatorik/"); const u = await uebenKnopf(page); if (u) await u.click();
  await page.locator(".ms-eig-k").click(); await feld(page, "art").selectOption("oo");
  await feld(page, "n").fill("49"); await feld(page, "k").fill("6"); await knopf(page, "ok").click();
  await antw(page, 0).fill("13983816"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Einmaleins: eigene Mal- und Geteilt-Aufgabe im Reiter Üben", async ({ page }) => {
  const f = await eigen(page, "/einmaleins/", "ueben");
  await feld(page, "a").fill("7"); await feld(page, "b").fill("8"); await knopf(page, "ok").click();
  await antw(page, 0).fill("56"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("7 · 5 + 7 · 3");
  await feld(page, "op").selectOption("durch"); await feld(page, "a").fill("20"); await feld(page, "b").fill("3"); await knopf(page, "ok").click();
  await expect(page.locator('.ms-eig [data-m="e"]')).toContainText("nicht glatt");
  await feld(page, "a").fill("54"); await feld(page, "b").fill("9"); await knopf(page, "ok").click();
  await expect(page.locator('.ms-eig [data-m="e"]')).toContainText("0 bis 20");
  expect(f).toEqual([]);
});

// ---------- Physik (Vorschau /physik/): Größen mit Einheit über /physics-core/eigen-groesse.js ----------
test("Physik Bewegung: v aus s und t, Antwort in jeder Einheit; km/h-Frage verlangt km/h", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/bewegung/"); const u = await uebenKnopf(page); if (u) await u.click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "s").fill("1,5 km"); await feld(page, "t").fill("2 min"); await knopf(page, "ok").click();
  await antw(page, 0).fill("12,5"); await antw(page, 1).fill("12,5 m/s"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("Einheit");
  await antw(page, 0).fill("12,5 m/s"); await antw(page, 1).fill("45 km/h"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("3,6 km/h");
  // beschleunigt aus dem Stand: a = 2 m/s², t = 5 s → v = 10 m/s, s = 25 m
  await feld(page, "art").selectOption("a"); await feld(page, "a").fill("2"); await feld(page, "t").fill("5"); await knopf(page, "ok").click();
  await antw(page, 0).fill("36 km/h"); await antw(page, 1).fill("25 m"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Physik Dichte: ρ aus m und V, schwimmt/sinkt als Auswahl", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/dichte/"); const u = await uebenKnopf(page); if (u) await u.click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "m").fill("540"); await feld(page, "v").fill("200"); await knopf(page, "ok").click();
  await antw(page, 0).fill("2700 kg/m³"); await antw(page, 1).selectOption("si"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("m"); await feld(page, "r").fill("0,8 g/cm³"); await feld(page, "v").fill("1 l"); await knopf(page, "ok").click();
  await antw(page, 0).fill("800 g"); await antw(page, 1).selectOption("sw"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Physik Strom: I aus U und R mit Leistung; Parallelschaltung", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/strom/"); const u = await uebenKnopf(page); if (u) await u.click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "U").fill("12 V"); await feld(page, "R").fill("24"); await knopf(page, "ok").click();
  await antw(page, 0).fill("500 mA"); await antw(page, 1).fill("6 W"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("P = U · I");
  await feld(page, "art").selectOption("pa"); await feld(page, "U").fill("12"); await feld(page, "R1").fill("40"); await feld(page, "R2").fill("60"); await knopf(page, "ok").click();
  await antw(page, 0).fill("24 Ω"); await antw(page, 1).fill("0,5 A"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Physik: Karte auf Englisch (Sprachwahl der Kachel)", async ({ page }) => {
  await vorbereiten(page); await page.goto("/physik/strom/?lang=en"); await page.locator('[data-tab="ueben"]').click();
  await expect(page.locator(".ms-eig-k")).toHaveText("✏️ My own exercise");
  await page.locator(".ms-eig-k").click();
  await expect(page.locator(".ms-eig")).toContainText("Voltage U (V)");
});

test("Physik Druck: p aus F und A (hPa verlangt), Schweredruck, Auftrieb", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/druck/"); await page.locator('[data-tab="ueben"]').click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "F").fill("600 N"); await feld(page, "A").fill("30"); await knopf(page, "ok").click();
  // 600 N : 30 cm² = 20 N/cm² = 200 000 Pa = 2000 hPa
  await antw(page, 0).fill("200000 Pa"); await antw(page, 1).fill("20 N/cm²"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toContainText("verlangten Einheit");
  await antw(page, 1).fill("2000 hPa"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("h"); await feld(page, "h").fill("10"); await knopf(page, "ok").click();
  await antw(page, 0).fill("981 hPa"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("a"); await feld(page, "fl").selectOption("o"); await feld(page, "V").fill("2 l"); await knopf(page, "ok").click();
  await antw(page, 0).fill("17,66 N"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Physik Energie: Lageenergie, Fall (v unten), Arbeit/Leistung, Wirkungsgrad in %", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/energie/"); await page.locator('[data-tab="ueben"]').click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "m").fill("60"); await feld(page, "h").fill("3"); await knopf(page, "ok").click();
  await antw(page, 0).fill("1,77 kJ"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("e"); await feld(page, "h").fill("5 m"); await knopf(page, "ok").click();
  await antw(page, 0).fill("9,9 m/s"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("w"); await feld(page, "F").fill("200"); await feld(page, "s").fill("5"); await feld(page, "t").fill("4"); await knopf(page, "ok").click();
  await antw(page, 0).fill("1000 J"); await antw(page, 1).fill("250 W"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("n"); await feld(page, "en").fill("800"); await feld(page, "ez").fill("1 kJ"); await knopf(page, "ok").click();
  await antw(page, 0).fill("80 %"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  expect(f).toEqual([]);
});

test("Physik Hebel: Hebelgesetz, Wippe, Flaschenzug", async ({ page }) => {
  const f = await vorbereiten(page); await page.goto("/physik/hebel/"); await page.locator('[data-tab="ueben"]').click();
  const k = page.locator(".ms-eig-k"); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "F1").fill("50"); await feld(page, "a1").fill("30"); await feld(page, "a2").fill("20"); await knopf(page, "ok").click();
  await antw(page, 0).fill("75 N"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("w"); await feld(page, "m1").fill("300"); await feld(page, "a1").fill("40"); await feld(page, "a2").fill("30"); await knopf(page, "ok").click();
  await antw(page, 0).fill("400 g"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await feld(page, "art").selectOption("f"); await feld(page, "m").fill("20"); await feld(page, "n").fill("4"); await feld(page, "h").fill("2"); await knopf(page, "ok").click();
  await antw(page, 0).fill("49,05 N"); await antw(page, 1).fill("8 m"); await antw(page, 2).fill("392,4 J"); await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  await expect(page.locator(".ms-eig-weg")).toContainText("F_G · h");
  expect(f).toEqual([]);
});
