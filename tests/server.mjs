// tests/server.mjs – kleiner statischer Server für die Tests (ohne Abhängigkeiten).
// Liefert apps/math/ (oder SITE_ROOT) aus wie GitHub Pages: Ordner → index.html, sonst 404.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { appsKurz } from "../tools/klassenseiten.mjs";

// SITE_ROOT=../dist testet die gebaute Fassung (tools/build.mjs) statt der Dateien im Repo
const HIER = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HIER, process.env.SITE_ROOT || "../apps/math");
// Ohne SITE_ROOT (Quellordner): /ui/… und /core/… kommen aus packages/, wie es der Build nach dist/ legt
const PAKETE = process.env.SITE_ROOT ? {} : { ui: path.resolve(HIER, "../packages/ui"), core: path.resolve(HIER, "../packages/core"), learning: path.resolve(HIER, "../packages/learning"),
  "physics-core": path.resolve(HIER, "../packages/physics-core"), physik: path.resolve(HIER, "../apps/physics") };   // Physik-Vorschau unter /physik/
const PORT = Number(process.env.PORT || 8790);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8" };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  // /learning/apps.json entsteht sonst erst beim Build (tools/build.mjs)
  if (p === "/learning/apps.json" && !process.env.SITE_ROOT) { res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }); return res.end(JSON.stringify(appsKurz(ROOT))); }
  const paket = (p.match(/^\/(ui|core|learning|physics-core|physik)\//) || [])[1];
  const basis = (paket && PAKETE[paket]) || ROOT;
  let f = basis === ROOT ? path.join(ROOT, p) : path.join(basis, p.slice(paket.length + 1));
  if (!f.startsWith(basis)) { res.writeHead(403); return res.end(); }
  try { if (fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); } catch {}
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("404"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(data);
  });
}).listen(PORT, () => console.log("Test-Server auf http://localhost:" + PORT));
