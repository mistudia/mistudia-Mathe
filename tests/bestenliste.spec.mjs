// tests/bestenliste.spec.mjs – 18.12.2026 (Meldung Markus: neuer Eintrag stand doppelt in der globalen Liste, Großes Einmaleins)
// Ursache: nach einer Runde speicherte submit() die Runde, danach schickte nachtragen() beim Laden der Liste dieselbe Runde
// noch einmal. Geprüft mit einem gefälschten Konto (MS_KONTO), das die Speicher-Aufrufe zählt – kein Netz, keine Datenbank.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

for (const art of ["konto", "code"]) {
  test(`Großes Einmaleins: Runde wird genau einmal gespeichert, auch nach dem Laden der Bestenliste (${art})`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "nur einmal nötig");
    const f = await vorbereiten(page);
    await page.addInitScript((art) => {
      window.__rpc = [];
      const cl = { auth: { getUser: async () => ({ data: { user: { id: "u1", email: "t@x.de" } } }) }, rpc: async (fn, a) => { window.__rpc.push(fn + ":" + (a.p_score ?? "")); return fn.startsWith("get_") ? { data: [], error: null } : { data: true, error: null }; },
        from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { username: "Test" }, error: null }) }) }) }) };
      window.MS_KONTO = { verbindung: () => art === "konto" ? { sitzung: true } : { sitzung: false, code: "ABC123" }, client: async () => cl };
    }, art);
    await page.goto("/grosses-einmaleins/");
    await page.waitForFunction(() => window.MatrixHunt && window.malHuntOpen);
    const r = await page.evaluate(async () => {
      let cfg = null; const orig = MatrixHunt.open; MatrixHunt.open = (c) => { cfg = c; };
      malHuntOpen(); MatrixHunt.open = orig;
      const v = cfg.variant().key;
      await cfg.board.submit({ variant: v, mode: "type", score: 39, correct: 9 });
      await cfg.board.top("global", { variant: v, mode: "type" });   // wie loadBoard() nach der Runde
      await cfg.board.top("global", { variant: v, mode: "type" });   // und noch einmal (Reiter gewechselt)
      return window.__rpc.filter(x => x.startsWith("submit_"));
    });
    expect(r.length).toBe(1);
    expect(f).toEqual([]);
  });
}

for (const art of ["konto", "code"]) {
  test(`Einmaleins-Diplom: gesendete Bestzeit wird nicht beim Laden der Liste nochmal geschickt (${art})`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "nur einmal nötig");
    const f = await vorbereiten(page);
    await page.addInitScript((art) => {
      window.__rpc = [];
      const cl = { auth: { getUser: async () => ({ data: { user: { id: "u1", email: "t@x.de" } } }) },
        rpc: async (fn, a) => { window.__rpc.push(fn + ":" + (a.p_secs ?? "")); return fn.startsWith("get_") ? { data: [], error: null } : { data: true, error: null }; },
        from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { username: "Test" }, error: null }) }) }) }) };
      window.MS_KONTO = { verbindung: () => art === "konto" ? { sitzung: true } : { sitzung: false, code: "ABC123" }, client: async () => cl };
    }, art);
    await page.goto("/einmaleins/");
    await page.waitForFunction(() => window.msEEDipTest);
    const r = await page.evaluate(async () => {
      window.__rpc.length = 0;
      // neues Diplom: Bestzeit 95 s auf dem Gerät (wie nach zeigeDiplom), dann senden
      const o = JSON.parse(localStorage.getItem("msFS") || "{}"); o.zt = o.zt || {};
      const modus = Object.keys(o.zt)[0] ? Object.keys(o.zt)[0].slice(3) : "mal";
      o.zt["ee-" + modus] = 95; localStorage.setItem("msFS", JSON.stringify(o));
      await msEEDipTest.senden(95, modus);
      await msEEDipTest.nachtragen();   // wie ladeDipTop() danach
      await msEEDipTest.nachtragen();
      return window.__rpc.filter(x => x.startsWith("submit_"));
    });
    expect(r.length).toBe(1);
    expect(f).toEqual([]);
  });
}
