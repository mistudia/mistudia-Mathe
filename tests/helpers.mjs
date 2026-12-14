// tests/helpers.mjs – gemeinsame Hilfen für die Tests
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), process.env.SITE_ROOT || "../apps/math");

// Alle Kacheln der Startseite (index.html, Array APPS → slug)
export function kacheln() {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  return [...html.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
}

// Bekannte, harmlose Fehler – bewusst aufgeführt, damit neue sofort auffallen.
export const BEKANNT_404 = new Set([
  "/einmaleins/medaille.png",   // Bild fehlt im Repo; die Seite blendet es per onerror aus (Stand 14.12.2026)
]);

// Seite vorbereiten: Sprache Deutsch, keine Netzanfragen nach außen (Supabase, CDN, Schriften),
// Fehler und eigene 404 mitschreiben.
export async function vorbereiten(page) {
  const fehler = [];
  await page.addInitScript(() => {
    try { localStorage.setItem("msMathLang", "de"); } catch (e) {}
  });
  await page.route((url) => url.hostname !== "localhost", (route) => route.abort());
  page.on("pageerror", (e) => fehler.push("JS-Fehler: " + e.message));
  page.on("response", (r) => {
    const u = new URL(r.url());
    if (u.hostname === "localhost" && r.status() >= 400 && !BEKANNT_404.has(u.pathname)) fehler.push(`HTTP ${r.status()}: ${u.pathname}`);
  });
  return fehler;
}

// Knopf/Reiter „Üben“ (Reiterleiste der Kacheln), falls vorhanden
export async function uebenKnopf(page) {
  const kandidaten = page.locator("button, [role=tab], a").filter({ hasText: /^\s*Üben\s*$/ });
  const n = await kandidaten.count();
  for (let i = 0; i < n; i++) {
    const k = kandidaten.nth(i);
    if (await k.isVisible()) return k;
  }
  return null;
}
