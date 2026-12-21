// tests/aufgaben-karte.spec.mjs – 20.12.2026: gemeinsame Aufgaben-Karte (/aufgaben-karte.js) auf
// Prozent, Teilbarkeit, Graphen und Rechengesetze: je 3 Stufen × 6 Aufgabenarten, Lösung wird angenommen,
// Lösungsweg/Hinweise ohne Lücken, Klassische Übung hin und zurück, Vorgaben (alt und neu).
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "Logik – einmal genügt"); });

const SEITEN = [
  { url: "/prozent/", id: "prK", typ: "math.prozent.mix", alt: "math.prozent", altSel: "#aufgaben" },
  { url: "/teilbarkeit/", id: "tbK", typ: "math.teilbarkeit.mix", alt: "math.teilbarkeit", altSel: "#auftrag" },
  { url: "/graphen/", id: "grK", typ: "math.graphen.mix", alt: "math.graphen", altSel: "#s_ablesen" },
  { url: "/rechengesetze/", id: "rgK", typ: "math.rechengesetze.mix", alt: "math.rechengesetze", altSel: "#auftrag" },
  // vorher nur eine Stufe – jetzt echte Stufen 1–3
  { url: "/pythagoras/", id: "pyK", typ: "math.pythagoras.mix", alt: "math.pythagoras", altSel: "#auftrag" },
  { url: "/vektoren/", id: "veK", typ: "math.vektoren.mix", alt: "math.vektoren", altSel: "#auftrag" },
  { url: "/trigonometrie/", id: "trK", typ: "math.trigonometrie.mix", alt: "math.trigonometrie", altSel: "#auftrag" },
  { url: "/sinus/", id: "snK", typ: "math.sinus.mix", alt: "math.sinus", altSel: ".haupt" },
  { url: "/linear/", id: "fkK", typ: "math.funktion.linear.mix", alt: "math.funktion.linear", altSel: "#ueben" },
  { url: "/quadratisch/", id: "fkK", typ: "math.funktion.quadratisch.mix", alt: "math.funktion.quadratisch", altSel: "#ueben" },
  { url: "/polynom/", id: "fkK", typ: "math.funktion.polynom.mix", alt: "math.funktion.polynom", altSel: "#ueben" },
  { url: "/rational/", id: "fkK", typ: "math.funktion.rational.mix", alt: "math.funktion.rational", altSel: "#ueben" },
  { url: "/griechisch/", id: "gcK", typ: "math.griechisch.mix", alt: "math.griechisch", altSel: "#gcKAlt" },
  { url: "/gleichungssysteme/", id: "gsK", typ: "math.gleichungssysteme.mix", alt: "math.gleichungssysteme", altSel: "#gsKAlt" },
  { url: "/gleichungen/", id: "glK", typ: "math.gleichung.mix", alt: "math.gleichung.linear", altSel: "#glKAlt" },
  { url: "/dreieck/", id: "drK", typ: "math.dreieck.mix", alt: "math.dreieck", altSel: ".blattbox" },
  { url: "/winkel/", id: "wiK", typ: "math.winkel.mix", alt: "math.winkel", altSel: "#s_par" },
  { url: "/schriftlich/", id: "srK", typ: "math.schriftlich.mix", alt: "math.schriftlich", altSel: "#aufgaben" },
  { url: "/binome/", id: "bnK", typ: "math.binome.mix", alt: "math.binome", altSel: "#formelBox" },
  { url: "/symmetrie/", id: "syK", typ: "math.symmetrie.mix", alt: "math.symmetrie", altSel: "#syKAlt" },
  { url: "/differential/", id: "dfK", typ: "math.differential.mix", alt: "math.differential", altSel: "#dfKAlt" },
  { url: "/schnittpunkte/", id: "spK", typ: "math.schnittpunkte.mix", alt: "math.schnittpunkte", altSel: "#spKAlt" },
  { url: "/koerper/", id: "koK", typ: "math.koerper.mix", alt: "math.koerper", altSel: "#koKAlt" },
  { url: "/flaechen/", id: "flK", typ: "math.flaechen.mix", alt: "math.flaechen", altSel: "#flKAlt" },
  { url: "/negativ/", id: "ngK", typ: "math.negativ.mix", alt: "math.negativ", altSel: "#ngKAlt" },
  { url: "/raum/", id: "raK", typ: "math.raum-muster.mix", alt: "math.raum-muster", altSel: "#raKAlt" },
  { url: "/abbildungen/", id: "abK", typ: "math.abbildungen.mix", alt: "math.abbildungen", altSel: "#abKAlt" },
  { url: "/strahlensatz/", id: "ssK", typ: "math.strahlensatz.mix", alt: "math.strahlensatz", altSel: "#ssKAlt" },
  { url: "/stellenwert/", id: "swK", typ: "math.stellenwert.mix", alt: "math.stellenwert", altSel: "#swKAlt" },
  { url: "/daten/", id: "dtK", typ: "math.daten.mix", alt: "math.daten", altSel: "#dtKAlt" },
  { url: "/signifikanz/", id: "sgK", typ: "math.signifikanztest.mix", alt: "math.signifikanztest", altSel: "#sgKAlt" },
  { url: "/wahrscheinlichkeit/", id: "wsK", typ: "math.wahrscheinlichkeit.mix", alt: "math.wahrscheinlichkeit", altSel: "#wsKAlt" },
  { url: "/normalverteilung/", id: "nvK", typ: "math.normalverteilung.mix", alt: "math.normalverteilung", altSel: "#nvKAlt" },
  { url: "/binomial/", id: "biK", typ: "math.binomial.mix", alt: "math.binomial", altSel: "#biKAlt" },
  { url: "/wurzelfunktion/", id: "wuK", typ: "math.wurzelfunktion.mix", alt: "math.wurzelfunktion", altSel: "#wuKAlt" },
  { url: "/logarithmus/", id: "lgK", typ: "math.logarithmus.mix", alt: "math.logarithmus", altSel: "#lgKAlt" },
  { url: "/exponential/", id: "exK", typ: "math.exponential.mix", alt: "math.exponential", altSel: "#exKAlt" },
  { url: "/integral/", id: "inK", typ: "math.integral.mix", alt: "math.integral", altSel: "#inKAlt" },
];

for (const S of SEITEN) {
  test(`${S.url}: 3 Stufen × 6 Arten, Lösung richtig, Weg ohne Lücken`, async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto(S.url + "?tab=ueben");
    await expect(page.locator(`#${S.id}Frage`)).toBeVisible();
    const r = await page.evaluate((typ) => {
      const d = MS_TASK.typ(typ), out = [], arten = {};
      for (const lv of d.levels) for (let s = 1; s <= 240; s++) {
        const A = MS_TASK.erzeuge(typ, { seed: s, level: lv, anzeige: false });
        (arten[lv] = arten[lv] || new Set()).add(A.art);
        if (!MS_TASK.pruefe(A, d.answer(A)).ok) out.push(`S${lv} s${s} ${A.art}: Lösung abgelehnt`);
        if (MS_TASK.pruefe(A, "").ok) out.push(`S${lv} s${s}: leer angenommen`);
        for (const l of ["de", "ar"]) if (d.hints(A, l).some((h) => !h || /undefined|NaN/.test(h))) out.push(`S${lv} s${s} ${A.art}: Hinweis ${l}`);
      }
      for (const lv of d.levels) if (arten[lv].size !== 6) out.push(`S${lv}: nur ${arten[lv].size} Arten`);
      return out.slice(0, 10);
    }, S.typ);
    expect(r).toEqual([]);
    // jede Art einmal anzeigen und den Lösungsweg öffnen
    for (const s of ["1", "2", "3"]) {
      await page.click(`#${S.id}St button[data-s="${s}"]`);
      for (const a of await page.$$eval(`#${S.id}Ar button`, (bs) => bs.map((b) => b.dataset.a).filter((x) => x !== "alle"))) {
        await page.click(`#${S.id}Ar button[data-a="${a}"]`); await page.click(`#${S.id}Loes`);
        const t = (await page.textContent(`#${S.id}Frage`)) + (await page.textContent(`#${S.id}Weg`));
        expect(t, `${s}/${a}`).not.toMatch(/undefined|NaN|\{[a-z]\}/);
      }
    }
    expect(f).toEqual([]);
  });

  test(`${S.url}: Klassische Übung und Vorgaben`, async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto(S.url + "?tab=ueben");
    await page.click(`#${S.id}Ex`);
    await expect(page.locator(S.altSel)).toBeVisible();
    await expect(page.locator(`#${S.id}Frage`)).toBeHidden();
    await page.click(`#${S.id}Zu`);
    await expect(page.locator(`#${S.id}Frage`)).toBeVisible();
    await expect(page.locator(S.altSel)).toBeHidden();
    await page.goto(`${S.url}?tab=ueben&aufgabe=${S.alt}:1:5`);
    await expect(page.locator(S.altSel)).toBeVisible();
    await page.goto(`${S.url}?tab=ueben&aufgabe=${S.typ}:2:7`);
    await expect(page.locator(`#${S.id}Frage`)).toBeVisible();
    expect(f).toEqual([]);
  });
}

test("Antworten in freier Form: Gleichung, Primfaktoren, Teilerliste", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/graphen/?tab=ueben");
  const g = await page.evaluate(() => { const A = { ein: "text", m: { z: 1, n: 2 }, b: { z: -3, n: 1 } }, P = MS_GR_GEN.pruefe;
    return [P(A, "y = 1/2x - 3").ok, P(A, "f(x)=0,5x−3").ok, P(A, "½x-3").ok, !!P(A, "y = 2x - 3").fast, P(A, "y = 2x - 3").ok]; });
  expect(g).toEqual([true, true, true, true, false]);
  await page.goto("/teilbarkeit/?tab=ueben");
  const t = await page.evaluate(() => { const P = MS_TB_GEN.pruefe, A = { art: "pf", ein: "text", n: 12 }, B = { art: "teiler", ein: "text", n: 12 };
    return [P(A, "2*2*3").ok, P(A, "2^2·3").ok, !!P(A, "4·3").fast, P(B, "1, 2, 3, 4, 6, 12").ok, !!P(B, "1,2,3").fast, P(B, "1,2,5").ok]; });
  expect(t).toEqual([true, true, true, true, true, false]);
  await page.goto("/vektoren/?tab=ueben");
  const v = await page.evaluate(() => { const L = MS_VE_GEN.liesVek; return [L("(1 | −2 | 3)", 3), L("1, -2, 3", 3), L("1 -2 3", 3), L("0,5|1", 2), L("1,2", 3)]; });
  expect(v).toEqual([[1, -2, 3], [1, -2, 3], [1, -2, 3], [0.5, 1], null]);
  expect(f).toEqual([]);
});

test("Wahrscheinlichkeit: Einstellungen und Ereignis-Knöpfe auch unter „Erklärung“ (gestapelt)", async ({ page }) => {
  await page.goto("/wahrscheinlichkeit/#sach"); await page.waitForTimeout(800);
  await expect(page.locator("#versuch")).toBeVisible();
  await page.click('#ereignisse [data-id="genau_kopf"]');
  await expect(page.locator('#ereignisse [data-id="genau_kopf"]')).toHaveAttribute("aria-pressed", "true");
  await page.selectOption("#versuch", "urneOhne");
  await expect(page.locator("#nGelb")).toBeVisible();
});
