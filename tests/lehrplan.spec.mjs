// tests/lehrplan.spec.mjs – Lehrplandaten (apps/math/curriculum/) passen zu den Kacheln (Phase 2, 14.12.2026)
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { ROOT, kacheln } from "./helpers.mjs";

const lies = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "curriculum", f), "utf8"));

test.describe("Lehrplan", () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "nur einmal nötig"));

  test("themen.json: jede ID einmal, jede Kachel existiert", () => {
    const { themen } = lies("themen.json");
    const ids = themen.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const fehlt = themen.flatMap((t) => t.kacheln).filter((k) => !fs.existsSync(path.join(ROOT, k, "index.html")));
    expect(fehlt).toEqual([]);
    for (const t of themen) expect(t.t.de, t.id).toBeTruthy();
  });

  test("by.json: nur bekannte Themen, jede Stufe mit Quelle", () => {
    const ids = new Set(lies("themen.json").themen.map((t) => t.id));
    const by = lies("by.json");
    const unbekannt = [];
    for (const [sa, s] of Object.entries(by.schularten))
      for (const [st, v] of Object.entries(s.stufen)) {
        expect(v.url, `${sa} ${st}`).toMatch(/^https:\/\/www\.lehrplanplus\.bayern\.de\//);
        for (const l of v.lernbereiche) {
          expect(l.lb && l.titel, `${sa} ${st}`).toBeTruthy();
          for (const th of l.themen) if (!ids.has(th)) unbekannt.push(`${sa} ${st} ${l.lb}: ${th}`);
        }
      }
    expect(unbekannt).toEqual([]);
  });

  test("jede Kachel der Startseite ist einem Thema zugeordnet oder bewusst ohne Lehrplan", () => {
    const zugeordnet = new Set(lies("themen.json").themen.flatMap((t) => t.kacheln));
    for (const k of lies("by.json").ohneLehrplan.kacheln) zugeordnet.add(k);
    expect(kacheln().filter((k) => !zugeordnet.has(k))).toEqual([]);
  });
});
