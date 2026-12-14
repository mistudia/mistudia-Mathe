// tests/server.mjs – kleiner statischer Server für die Tests (ohne Abhängigkeiten).
// Liefert apps/math/ (oder SITE_ROOT) aus wie GitHub Pages: Ordner → index.html, sonst 404.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// SITE_ROOT=../dist testet die gebaute Fassung (tools/build.mjs) statt der Dateien im Repo
const HIER = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HIER, process.env.SITE_ROOT || "../apps/math");
// Ohne SITE_ROOT (Quellordner): /ui/… kommt aus packages/ui/, wie es der Build nach dist/ui/ legt
const UI = process.env.SITE_ROOT ? null : path.resolve(HIER, "../packages/ui");
const PORT = Number(process.env.PORT || 8790);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8" };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const basis = UI && p.startsWith("/ui/") ? UI : ROOT;
  let f = basis === UI ? path.join(UI, p.slice(3)) : path.join(ROOT, p);
  if (!f.startsWith(basis)) { res.writeHead(403); return res.end(); }
  try { if (fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); } catch {}
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("404"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(data);
  });
}).listen(PORT, () => console.log("Test-Server auf http://localhost:" + PORT));
