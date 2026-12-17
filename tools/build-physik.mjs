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
// Auf physics.mistudia.com sollen Suchmaschinen die Seiten finden (15.12.2026): „noindex“ der Vorschau entfernen,
// Sitemap aller Physik-Seiten schreiben. Die Vorschau math.mistudia.com/physik/ behält noindex (kein doppelter Inhalt;
// canonical zeigt dort schon auf physics.mistudia.com).
const seiten = [], BILDER = {};
(function lauf(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!["core", "ui", "learning", "physics-core", "img", "icons", "fonts", "assets", "curriculum"].includes(e.name) || rel) lauf(path.join(dir, e.name), rel + e.name + "/"); continue; }
    if (e.name !== "index.html") continue;
    const f = path.join(dir, e.name); let h = fs.readFileSync(f, "utf8");
    if (!/name="robots" content="noindex"/.test(h)) continue;   // nur Physik-Seiten (die tragen in der Quelle noindex)
    h = h.replace(/\s*<meta name="robots" content="noindex">/, "");
    fs.writeFileSync(f, h); seiten.push(rel);
    // 17.12.2026: Übersichtsbilder der Seite (figure.ph-ueb) in die Sitemap, damit Google Bilder sie findet
    BILDER[rel] = [...h.matchAll(/<img src="(\/img\/physik\/[^"]+)"/g), ...h.matchAll(/data-en="(\/img\/physik\/[^"]+)"/g)].map((m) => m[1]);
  }
})(OUT, "");
const heute = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  seiten.sort().map((r) => `  <url><loc>https://physics.mistudia.com/${r}</loc><lastmod>${heute}</lastmod>${(BILDER[r] || []).map((b) => `<image:image><image:loc>https://physics.mistudia.com${b}</image:loc></image:image>`).join("")}</url>`).join("\n") + "\n</urlset>\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: https://physics.mistudia.com/sitemap.xml\n");
console.log("Physik-Seiten indexierbar: " + seiten.map((r) => "/" + r).join(", "));
fs.writeFileSync(path.join(OUT, "404.html"), '<!DOCTYPE html><meta charset="utf-8"><title>miStudia Physik</title><meta http-equiv="refresh" content="0; url=/"><a href="/">miStudia Physik</a>\n');
console.log(`dist-physik/: ${dateien} Dateien`);
