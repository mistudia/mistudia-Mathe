// tools/lehrplan-abdeckung.mjs – zeigt, welche Lernbereiche des LehrplanPLUS schon eine Kachel haben.
// Aufruf: npm run lehrplan   (Phase 2, 14.12.2026)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "apps", "math", "curriculum");
const themen = new Map(JSON.parse(fs.readFileSync(path.join(DIR, "themen.json"), "utf8")).themen.map((t) => [t.id, t]));
const by = JSON.parse(fs.readFileSync(path.join(DIR, "by.json"), "utf8"));
let alle = 0, ok = 0; const fehlend = new Map();
for (const s of Object.values(by.schularten)) {
  for (const [st, v] of Object.entries(s.stufen)) {
    const zeilen = v.lernbereiche.map((l) => {
      alle++;
      const k = [...new Set(l.themen.flatMap((id) => themen.get(id).kacheln))];
      if (k.length) ok++; else l.themen.forEach((id) => fehlend.set(id, (fehlend.get(id) || 0) + 1));
      return `  ${k.length ? "✓" : "–"} ${l.lb.padEnd(9)} ${l.titel}${k.length ? "  → " + k.join(", ") : ""}`;
    });
    console.log(`\n${s.name}, Jahrgangsstufe ${st}`); console.log(zeilen.join("\n"));
  }
}
console.log(`\nAbgedeckt: ${ok} von ${alle} Lernbereichen (${Math.round(100 * ok / alle)} %).`);
console.log("Fehlende Themen (Anzahl Lernbereiche): " + [...fehlend].sort((a, b) => b[1] - a[1]).map(([id, n]) => `${themen.get(id).t.de} (${n})`).join(", "));
console.log("Noch nicht erfasst: " + by.offen.join(", "));
