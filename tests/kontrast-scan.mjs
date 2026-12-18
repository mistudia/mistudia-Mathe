// tests/kontrast-scan.mjs – 18.12.2026: feste WCAG-AA-Grenzen (4,5:1 bzw. 3:1 für große Schrift) auf ALLEN Themenseiten
// von Mathe (apps/math/*/) und Physik (/physik/*/), jeweils Tag und Nacht, Startansicht.
// Ergänzt nacht.spec.mjs (dort: „nachts nicht schlechter als am Tag“). Aufruf: node kontrast-scan.mjs [mathe|physik]
// Testserver: node server.mjs (Port 8790). Ergebnis als JSON: { "pfad (Tag|Nacht)": ["k | Selektor | Text | Farbe auf Grund"] }.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

const HIER = path.dirname(fileURLToPath(import.meta.url));
const dirs = (p, pre) => fs.readdirSync(p).filter(d => fs.existsSync(path.join(p, d, "index.html"))).map(d => pre + d + "/");
const nur = process.argv[2];
const SEITEN = [
  ...(nur !== "physik" ? ["/", ...dirs(path.join(HIER, "../apps/math"), "/")] : []),
  ...(nur !== "mathe" ? ["/physik/", ...dirs(path.join(HIER, "../apps/physics"), "/physik/")] : []),
];
const b = await chromium.launch(); const res = {};
const auftraege = SEITEN.flatMap(s => [[s, false], [s, true]]);
async function arbeite(){
  for (let a = auftraege.shift(); a; a = auftraege.shift()) {
    const [pfad, nacht] = a;
    const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
    await vorbereiten(p);
    await p.addInitScript((n) => { try { localStorage.setItem("msNacht", n ? "1" : "0"); } catch (e) {} }, nacht);
    try {
      await p.goto("http://localhost:8790" + pfad); await p.waitForTimeout(500);
      // reine Emoji-/Symbol-Texte (z. B. Flaggen 🇩🇪 auf den Sprachknöpfen) sind Bilder, keine Schrift → nicht werten
      const f = (await kontrastFehler(p, 60)).filter(x => /[\p{L}\p{N}]/u.test(x.text));
      if (f.length) res[pfad + (nacht ? " (Nacht)" : " (Tag)")] = f.map(x => `${x.k} | ${x.sel.slice(0, 70)} | „${x.text}“ | ${x.farbe} auf ${x.hinten}`);
    } catch (e) { res[pfad] = ["Fehler: " + e.message.slice(0, 80)]; }
    await p.close();
  }
}
await Promise.all([arbeite(), arbeite(), arbeite(), arbeite()]);
console.log(JSON.stringify({ seiten: SEITEN.length, funde: res }, null, 1)); await b.close();
