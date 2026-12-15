// tools/build.mjs – Phase 1, Schritt 1 (14.12.2026): baut die Website nach dist/.
// Stand jetzt: 1:1-Kopie von apps/math/ (dieselben Adressen wie bisher über GitHub Pages).
// Später kommen hier dazu: gemeinsame Pakete aus packages/ bündeln (esbuild), Dateinamen mit Inhalts-Hash
// statt ?v=…, Themen- und Klassenseiten aus den Lehrplandaten erzeugen.
// Aufruf: npm run build   (im Hauptordner)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { klassenseiten, appsKurz } from "./klassenseiten.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");

// Phase 1, Schritt 2 (14.12.2026): Die Mathe-Seiten liegen in apps/math/ und werden 1:1 nach dist/ gelegt –
// apps/math/bruche/index.html → dist/brueche/index.html, also dieselben Adressen wie vorher.
// Später bekommt Physik einen eigenen Ordner apps/physik/ (eigene Domain, eigener dist-Unterordner).
const QUELLE = path.join(ROOT, "apps", "math");
const AUSSEN = new Set(["node_modules"]);

let dateien = 0, bytes = 0;
function kopiere(von, nach) {
  for (const e of fs.readdirSync(von, { withFileTypes: true })) {
    if (AUSSEN.has(e.name)) continue;
    const a = path.join(von, e.name), b = path.join(nach, e.name);
    if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); kopiere(a, b); }
    else if (e.isFile()) { fs.copyFileSync(a, b); dateien++; bytes += fs.statSync(a).size; }
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
kopiere(QUELLE, OUT);
// Phase 1, Schritte 3 und 4: gemeinsame Pakete unter eigener Adresse (ohne README):
// packages/ui/ → /ui/ (Design), packages/core/ → /core/ (Sprache, Speicher), packages/learning/ → /learning/ (Aufgaben-Engine)
for (const [paket, ziel] of [["ui", "ui"], ["core", "core"], ["learning", "learning"], ["physics-core", "physics-core"]]) {
  if (fs.existsSync(path.join(OUT, ziel))) throw new Error(`apps/math/${ziel}/ würde von packages/${paket}/ überschrieben`);
  fs.mkdirSync(path.join(OUT, ziel), { recursive: true });
  AUSSEN.add("README.md");
  kopiere(path.join(ROOT, "packages", paket), path.join(OUT, ziel));
  AUSSEN.delete("README.md");
}
// Phase 2: Klassenseiten aus den Lehrplandaten (nur in dist/)
if (fs.existsSync(path.join(OUT, "klasse"))) throw new Error("apps/math/klasse/ würde von den Klassenseiten überschrieben");
const kl = klassenseiten(QUELLE, OUT);
// Physik-Vorschau (15.12.2026): apps/physics → /physik/ auf math.mistudia.com (noindex), bis physics.mistudia.com ein eigenes Pages-Repo hat
if (fs.existsSync(path.join(OUT, "physik"))) throw new Error("apps/math/physik/ würde von apps/physics/ überschrieben");
fs.mkdirSync(path.join(OUT, "physik"), { recursive: true });
kopiere(path.join(ROOT, "apps", "physics"), path.join(OUT, "physik"));
fs.writeFileSync(path.join(OUT, "learning", "apps.json"), JSON.stringify(appsKurz(QUELLE)));   // Kachel-Namen für /wiederholen/
console.log(`Klassenseiten: ${kl.length}`);
// GitHub Pages: kein Jekyll, eigene Domain, Digital Asset Links der Android-App (TWA)
for (const f of [".nojekyll", "CNAME", ".well-known/assetlinks.json"]) if (!fs.existsSync(path.join(OUT, f))) throw new Error(f + " fehlt in dist/");
console.log(`dist/: ${dateien} Dateien, ${(bytes / 1048576).toFixed(1)} MB`);
