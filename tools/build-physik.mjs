// ============================================================
// tools/build-physik.mjs – eigene Website für physics.mistudia.com (15.12.2026)
// Voraussetzung: npm run build (dist/ mit /physik/ und den gemeinsamen Teilen).
// Ergebnis: dist-physik/ = Physik-App im Hauptordner (/ = Physik-Startseite, /bewegung/ …) plus die gemeinsamen
// Dateien, die die Seiten brauchen (Kopfzeile, Konto, Engine, Größen, Bilder, Schriften). Mathe-Kacheln bleiben draußen.
// Veröffentlicht wird aus dem Repo mistudia/mistudia-physik: dessen Ablauf (.github/workflows/pages.yml) holt dieses
// Repo, baut beides und lädt dist-physik/ auf GitHub Pages hoch. math.mistudia.com/physik/ bleibt als Vorschau.
// ============================================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist"), OUT = path.join(ROOT, "dist-physik");
if (!fs.existsSync(path.join(DIST, "physik", "index.html"))) throw new Error("Erst npm run build ausführen (dist/physik/ fehlt)");

// Gemeinsame Ordner und Einzeldateien aus dist/ (keine Mathe-Seiten, keine Mathe-Sitemap, kein Mathe-Manifest)
const ORDNER = ["core", "ui", "learning", "physics-core", "img", "icons", "fonts", "assets"];
const OHNE = new Set(["index.html", "CNAME", "sitemap.xml", "robots.txt", "manifest.webmanifest", "sw.js", "math_diploma_top.sql", "suchindex.js"]);

let dateien = 0;
function kopiere(von, nach) {
  fs.mkdirSync(nach, { recursive: true });
  for (const e of fs.readdirSync(von, { withFileTypes: true })) {
    const a = path.join(von, e.name), b = path.join(nach, e.name);
    if (e.isDirectory()) kopiere(a, b); else if (e.isFile()) { fs.copyFileSync(a, b); dateien++; }
  }
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const e of fs.readdirSync(DIST, { withFileTypes: true })) {
  if (e.isFile() && !OHNE.has(e.name) && !/^google.*\.html$/.test(e.name)) { fs.copyFileSync(path.join(DIST, e.name), path.join(OUT, e.name)); dateien++; }
}
for (const o of ORDNER) if (fs.existsSync(path.join(DIST, o))) kopiere(path.join(DIST, o), path.join(OUT, o));
if (fs.existsSync(path.join(DIST, ".well-known"))) { /* assetlinks gehören zur Mathe-App – bewusst nicht kopiert */ }
kopiere(path.join(DIST, "physik"), OUT);                    // Physik-App in den Hauptordner
fs.writeFileSync(path.join(OUT, "CNAME"), "physics.mistudia.com\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n");   // Seiten tragen noch noindex (Vorschau)
fs.writeFileSync(path.join(OUT, "404.html"), '<!DOCTYPE html><meta charset="utf-8"><title>miStudia Physik</title><meta http-equiv="refresh" content="0; url=/"><a href="/">miStudia Physik</a>\n');
console.log(`dist-physik/: ${dateien} Dateien`);
