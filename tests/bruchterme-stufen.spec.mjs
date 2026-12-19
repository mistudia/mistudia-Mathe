// tests/bruchterme-stufen.spec.mjs – 19.12.2026: Bruchterme Stufe 1–3 (je 400 Aufgaben): eigene Lösung wird angenommen,
// verfälschte Lösung abgelehnt; Term-Prüfung erkennt „noch nicht gekürzt“ und „nicht als ein Bruch“.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";
test("bruchterme stufen", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  const f = await vorbereiten(page); await page.goto("/bruchterme/?tab=ueben");
  const r = await page.evaluate(() => {
    const B = MS_BT_TEST, out = [], typen = {}, bsp = {};
    for (let lv = 1; lv <= 3; lv++) for (let s = 1; s <= 400; s++) {
      const A = MS_TASK.erzeuge("math.bruchterme", { seed: s, level: lv }), d = MS_TASK.typ("math.bruchterme");
      typen[lv + A.typ] = (typen[lv + A.typ] || 0) + 1;
      const ans = d.answer(A), ok = B.checkA(A, ans);
      if (!ok.ok) out.push(lv + " " + A.typ + " " + ans + " " + JSON.stringify(ok));
      if (A.term) {
        if (!bsp[A.typ]) bsp[A.typ] = A.html.replace(/<[^>]+>/g, " ") + "  ⇒  " + ans;
        const falsch = B.checkA(A, ans + "+1"); if (falsch.ok) out.push("falsch akzeptiert " + A.typ + " " + ans);
      }
    }
    // Ausgangsterm selbst darf nicht als „gekürzt“ gelten
    const K = { typ: "kuerzen2", term: true, N: [3, 1], D: [-3, 1] };
    const tests = [["(x^2+6x+9)/(x^2-9)", "kuerzMehr"], ["(x+3)/(x-3)", true], ["(-x-3)/(3-x)", true], ["(2x+6)/(2x-6)", "kuerzMehr"], ["1+6/(x-3)", "einBruch"], ["(x+3)(x-3)", false], ["x+3/x-3", false], ["((x+3))/((x-3))", true], ["-(x+3)/(3-x)", true]];
    const t2 = tests.map(([s, w]) => { const c = B.checkA(K, s); return [s, c.ok ? true : c.ungueltig || false, w]; }).filter(x => x[1] !== x[2]);
    return { out: out.slice(0, 20), n: out.length, typen, bsp, t2 };
  });
  expect(r.out).toEqual([]); expect(r.t2).toEqual([]); expect(f).toEqual([]);
});
