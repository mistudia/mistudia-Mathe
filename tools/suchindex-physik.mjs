// tools/suchindex-physik.mjs – Suchindex für die Physik-Startseite (16.12.2026, Wunsch Markus: „Suchleiste wie bei Mathe“)
// Liest apps/physics/<kachel>/texte.js (in einer Sandbox), sammelt je Sprache alle kurzen Texte (Reiter, Überschriften,
// Erklärungen, Aufgaben) und schreibt apps/physics/suchindex.js im selben Format wie der Mathe-Index: MS_SUCHE[lang][slug] = [Texte].
// Aufruf: node tools/suchindex-physik.mjs (danach committen; die Startseite lädt die Datei erst beim Suchen).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "apps", "physics");
const LANGS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
const out = {}; LANGS.forEach((l) => (out[l] = {}));
const sauber = (s) => String(s).replace(/<[^>]+>/g, " ").replace(/\{[a-z0-9]+\}/gi, " ").replace(/\s+/g, " ").trim();
for (const slug of fs.readdirSync(ROOT).sort()) {
  const f = path.join(ROOT, slug, "texte.js");
  if (!fs.existsSync(f)) continue;
  const win = {}, ctx = vm.createContext({ window: win, console, Object, Array, JSON, Math });
  try { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { timeout: 2000 }); } catch (e) { console.warn(slug, e.message); }
  const alle = Object.assign({}, win); for (const k of Object.keys(ctx)) if (!["window", "console", "Object", "Array", "JSON", "Math"].includes(k)) alle[k] = ctx[k];
  const sets = {}; LANGS.forEach((l) => (sets[l] = new Set()));
  const sammle = (v, l, tiefe) => {
    if (tiefe > 8 || v == null) return;
    // 16.12.2026: lange Erklärtexte nicht mehr verwerfen (sonst fehlten z. B. „Generator“, „Amplitude“), sondern in Sätze teilen
    if (typeof v === "string"){ const s = sauber(v); if (s.length < 3) return;
      if (s.length <= 160) { sets[l].add(s); return; }
      s.split(/(?<=[.!?。！？])\s*/).forEach((t) => { t = t.trim(); if (t.length >= 3) sets[l].add(t.length > 220 ? t.slice(0, 220) : t); }); return; }
    if (Array.isArray(v)) { v.forEach((x) => sammle(x, l, tiefe + 1)); return; }
    if (typeof v === "object") Object.values(v).forEach((x) => sammle(x, l, tiefe + 1));
  };
  const lauf = (o, tiefe) => {
    if (!o || typeof o !== "object" || tiefe > 6) return;
    if (!Array.isArray(o) && o.de && o.en) { LANGS.forEach((l) => sammle(o[l] || o.en, l, 0)); return; }
    Object.values(o).forEach((x) => lauf(x, tiefe + 1));
  };
  lauf(alle, 0);
  LANGS.forEach((l) => { const a = [...sets[l]].slice(0, 900); if (a.length) out[l][slug] = a; });
}
// 16.12.2026: zusätzliche Stichworte (Lehrplanbegriffe, Synonyme) aus tools/stichworte-physik.json – nach dem Filter unten angehängt
const STW = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "stichworte-physik.json"), "utf8"));
// Texte, die in vielen Kacheln gleich vorkommen (Kopfzeile, „Zur Physik-Übersicht“, Knöpfe), helfen nicht beim Suchen
LANGS.forEach((l) => { const n = {}; Object.values(out[l]).forEach((a) => a.forEach((t) => (n[t] = (n[t] || 0) + 1)));
  Object.keys(out[l]).forEach((k) => (out[l][k] = out[l][k].filter((t) => n[t] < 4))); });
Object.keys(STW).forEach((slug) => { if (slug[0] === "_") return; LANGS.forEach((l) => { const w = (l === "de" ? STW[slug].de : STW[slug].en) || []; if (!w.length) return; out[l][slug] = (out[l][slug] || []).concat(w.filter((x) => !(out[l][slug] || []).includes(x))); }); });
const js = "// Automatisch erzeugt von tools/suchindex-physik.mjs – Suchbegriffe pro Physik-Kachel und Sprache (aus texte.js).\nvar MS_SUCHE = " + JSON.stringify(out) + ";\n";
fs.writeFileSync(path.join(ROOT, "suchindex.js"), js);
console.log("apps/physics/suchindex.js: " + Math.round(js.length / 1024) + " KB, Kacheln de: " + Object.keys(out.de).length + ", Texte de: " + Object.values(out.de).reduce((s, a) => s + a.length, 0));
