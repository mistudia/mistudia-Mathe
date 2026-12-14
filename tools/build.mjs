// tools/build.mjs – Phase 1, Schritt 1 (14.12.2026): baut die Website nach dist/.
// Stand jetzt: 1:1-Kopie aller veröffentlichten Dateien (dieselben Adressen wie bisher über GitHub Pages).
// Später kommen hier dazu: gemeinsame Pakete aus packages/ bündeln (esbuild), Dateinamen mit Inhalts-Hash
// statt ?v=…, Themen- und Klassenseiten aus den Lehrplandaten erzeugen.
// Aufruf: npm run build   (im Hauptordner)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");

// Nicht veröffentlichen: Werkzeuge, Tests, Paket-Dateien, Git.
const AUSSEN = new Set([".git", ".github", ".gitignore", "dist", "node_modules", "tests", "tools", "packages", "package.json", "package-lock.json"]);

let dateien = 0, bytes = 0;
function kopiere(von, nach) {
  for (const e of fs.readdirSync(von, { withFileTypes: true })) {
    if (von === ROOT && AUSSEN.has(e.name)) continue;
    const a = path.join(von, e.name), b = path.join(nach, e.name);
    if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); kopiere(a, b); }
    else if (e.isFile()) { fs.copyFileSync(a, b); dateien++; bytes += fs.statSync(a).size; }
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
kopiere(ROOT, OUT);
// GitHub Pages: kein Jekyll, eigene Domain, Digital Asset Links der Android-App (TWA)
for (const f of [".nojekyll", "CNAME", ".well-known/assetlinks.json"]) if (!fs.existsSync(path.join(OUT, f))) throw new Error(f + " fehlt in dist/");
console.log(`dist/: ${dateien} Dateien, ${(bytes / 1048576).toFixed(1)} MB`);
