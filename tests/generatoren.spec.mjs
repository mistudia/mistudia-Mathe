// tests/generatoren.spec.mjs – Eigenschafts-Tests der vorhandenen Rechenkerne (Phase 0, 14.12.2026).
// Die Generatoren nutzen heute Math.random() ohne Startwert, daher keine Schnappschüsse, sondern
// viele Zufallsaufgaben mit Eigenschaften, die immer gelten müssen:
//   • MS_GL (gleichungen/gen.js): ganzzahlige Lösung, Lösung erfüllt die Ausgangsgleichung, Lösungsweg endet bei x = Lösung
//   • FK (funktionen/kern.js): Nullstellen exakt, Ableitung passt zur Steigung
//   • FU (funktionen/ueben.js): die eigene Musterlösung jedes Schritts wird von pruefe() als richtig erkannt
//   • MS_TERM (terme/app.js): ausmultiplizierter Term hat an Zufallsstellen denselben Wert wie der Ausgangsterm
// Nur im Projekt „desktop“ (reine Rechenprüfung, Bildschirmgröße egal).
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

const N = Number(process.env.GEN_N || 300);   // Aufgaben je Typ und Stufe

test.beforeEach(async ({}, info) => { test.skip(info.project.name !== "desktop", "nur einmal nötig"); });

test("MS_GL: Gleichungen Stufe 1–5 sind lösbar und der Lösungsweg stimmt", async ({ page }) => {
  const fehler = await vorbereiten(page);
  await page.goto("/gleichungen/");
  await page.addScriptTag({ url: "/funktionen/texte.js" });
  await page.addScriptTag({ url: "/funktionen/kern.js" });
  const probleme = await page.evaluate((N) => {
    const out = [], norm = (s) => String(s).replace(/−/g, "-").replace(/\s+/g, "");
    for (let st = 1; st <= 5; st++) {
      for (let i = 0; i < N; i++) {
        const a = MS_GL.neu(st);
        const tag = `Stufe ${st}: ${a.wl} = ${a.wr} (x = ${a.x})`;
        if (!Number.isInteger(a.x)) { out.push(tag + " – Lösung nicht ganzzahlig"); continue; }
        const L = FK.wertN(FK.parse(a.wl), a.x), R = FK.wertN(FK.parse(a.wr), a.x);
        if (!(Math.abs(L - R) < 1e-9)) out.push(tag + ` – Probe falsch (${L} ≠ ${R})`);
        const z = a.zeilen[a.zeilen.length - 1];
        if (!(norm(z.L) === "x" && norm(z.R) === String(a.x))) out.push(tag + ` – Lösungsweg endet mit ${z.L} = ${z.R}`);
        if (out.length > 20) return out;
      }
    }
    return out;
  }, N);
  expect(probleme).toEqual([]);
  expect(fehler).toEqual([]);
});

test("FK: Nullstellen exakt und Ableitung passt zur Steigung", async ({ page }) => {
  const fehler = await vorbereiten(page);
  await page.goto("/quadratisch/");
  const probleme = await page.evaluate((N) => {
    const out = [], B = FK.B, zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    for (let i = 0; i < N; i++) {
      const k = zuf(1, 4), wurzeln = new Set();
      while (wurzeln.size < k) wurzeln.add(zuf(-6, 6));
      const ws = [...wurzeln].sort((a, b) => a - b);
      let a = zuf(1, 3) * (Math.random() < 0.5 ? -1 : 1), p = [B(a)];
      for (const w of ws) p = FK.pmul(p, [B(-w), B(1)]);
      const tag = FK.ptxt(p);
      const ns = FK.nullstellen(p).map((n) => n.x).sort((a, b) => a - b);
      if (ns.length !== ws.length || ns.some((x, j) => Math.abs(x - ws[j]) > 1e-9)) out.push(`${tag}: Nullstellen ${ns} statt ${ws}`);
      const x0 = zuf(-5, 5) + 0.5, h = 1e-5;
      const num = (FK.wertN(p, x0 + h) - FK.wertN(p, x0 - h)) / (2 * h), abl = FK.wertN(FK.ableitung(p), x0);
      if (Math.abs(num - abl) > 1e-3 * Math.max(1, Math.abs(abl))) out.push(`${tag}: f′(${x0}) = ${abl}, Steigung ≈ ${num}`);
      if (out.length > 20) return out;
    }
    return out;
  }, N);
  expect(probleme).toEqual([]);
  expect(fehler).toEqual([]);
});

for (const seite of ["linear", "quadratisch", "polynom", "rational"]) {
  test(`FU (${seite}): jede Musterlösung wird als richtig erkannt`, async ({ page }) => {
    const fehler = await vorbereiten(page);
    await page.goto(`/${seite}/`);
    const erg = await page.evaluate(([N, seite]) => {
      const out = [], typen = FU.GEN[seite] ? [seite] : [];   // jede Seite lädt nur ihren eigenen Kern (z. B. FR nur auf /rational/)
      let geprueft = 0;
      for (const typ of typen) {
        for (let i = 0; i < N; i++) {
          let a;
          try { a = FU.GEN[typ](); } catch (e) { out.push(`${typ}: Generator wirft ${e && (e.message || e.code)}`); continue; }
          for (const st of a.schritte) {
            let w;
            if (st.art === "wahl") w = { wahl: st.soll };
            else if (st.art === "punkt") w = { x: FK.btxt(st.soll[0]), y: FK.btxt(st.soll[1]) };
            else if (st.art === "zahlen") w = { a: st.soll.length ? st.soll.map(FK.btxt).join("; ") : FU.loesungTxt(st) };   // siehe bekannter Fehler unten
            else w = { a: FU.loesungTxt(st) };
            let ok = false;
            try { ok = FU.pruefe(st, w); } catch (e) { ok = false; }
            geprueft++;
            if (!ok) out.push(`${typ} | ${a.text} | Schritt ${st.q}: Musterlösung „${FU.loesungTxt(st)}“ nicht erkannt`);
            if (out.length > 20) return { out, geprueft, typen };
          }
        }
      }
      return { out, geprueft, typen };
    }, [Math.min(N, 200), seite]);
    expect(erg.typen, `FU.GEN.${seite} vorhanden`).toEqual([seite]);
    expect(erg.geprueft).toBeGreaterThan(0);
    expect(erg.out).toEqual([]);
    expect(fehler).toEqual([]);
  });
}

test("MS_TERM: Ausmultiplizieren ändert den Wert nicht", async ({ page }) => {
  const fehler = await vorbereiten(page);
  await page.goto("/terme/");
  const probleme = await page.evaluate((N) => {
    const out = [], zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const nz = () => { let k = 0; while (k === 0) k = zuf(-6, 6); return k; };
    const vz = (k) => (k < 0 ? " - " + -k : " + " + k);
    // Wert eines ausmultiplizierten Terms: Schlüssel wie "a1b2" = a¹·b², "" = Zahl
    const wert = (poly, v) => Object.entries(poly).reduce((s, [key, c]) => {
      let m = c.n / c.d; for (const [, x, e] of key.matchAll(/([a-z])(\d+)/g)) m *= v[x] ** Number(e); return s + m;
    }, 0);
    for (let i = 0; i < N; i++) {
      const k1 = nz(), k2 = nz(), k3 = nz(), k4 = nz(), k5 = zuf(0, 4);
      const text = `${k1}(a${vz(k2)}b)${vz(k3)}(a${vz(k4)})` + (k5 ? ` + ${k5}a^2` : "") + ` - (b - a)(a + b)`;
      const f = (a, b) => k1 * (a + k2 * b) + k3 * (a + k4) + k5 * a * a - (b - a) * (a + b);
      let e;
      try { e = MS_TERM.expand(MS_TERM.parse(text)); } catch (err) { out.push(`${text}: Parser wirft ${err && (err.message || err.code)}`); continue; }
      for (let j = 0; j < 3; j++) {
        const v = { a: zuf(-9, 9), b: zuf(-9, 9) };
        const ist = wert(e, v), soll = f(v.a, v.b);
        if (Math.abs(ist - soll) > 1e-9) { out.push(`${text} → ${MS_TERM.ptxt(e)}: bei a=${v.a}, b=${v.b} ${ist} statt ${soll}`); break; }
      }
      if (out.length > 20) return out;
    }
    return out;
  }, N);
  expect(probleme).toEqual([]);
  expect(fehler).toEqual([]);
});

// Bekannter Fehler (gefunden 14.12.2026 durch diese Tests): Eine EINZELNE Lösung in der Form „x = 6“ wird bei
// Mengen-Antworten (Nullstellen) abgelehnt – mengeLesen() in funktionen/ueben.js trennt „x = 6“ an den Leerzeichen
// in „x“, „=“, „6“. „6“ allein und „x = 1; x = 2“ funktionieren. test.fail(): Dieser Test MUSS scheitern, solange der
// Fehler besteht. Sobald er behoben ist, meldet Playwright „expected to fail, but passed“ → dann test.fail() entfernen.
test("Bekannter Fehler: Nullstelle als „x = 6“ wird nicht erkannt", async ({ page }) => {
  test.fail();
  await vorbereiten(page);
  await page.goto("/linear/");
  const ok = await page.evaluate(() => {
    let a; do { a = FU.GEN.linear(); } while (!a.schritte.some((s) => s.art === "zahlen" && s.soll.length === 1));
    const st = a.schritte.find((s) => s.art === "zahlen" && s.soll.length === 1);
    try { return FU.pruefe(st, { a: "x = " + FK.btxt(st.soll[0]) }); } catch (e) { return false; }
  });
  expect(ok).toBe(true);
});
