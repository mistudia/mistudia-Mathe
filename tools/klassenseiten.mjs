// tools/klassenseiten.mjs – erzeugt beim Build die Klassenseiten aus den Lehrplandaten (14.12.2026).
// Quelle: apps/math/curriculum/by.json (Schulart → Stufe → Lernbereich → Themen) und themen.json (Thema → Kacheln),
// Kachel-Namen und -Farben aus APPS in apps/math/index.html. Ergebnis (nur in dist/, nicht im Repo):
//   /klasse/                       Übersicht aller Schularten und Stufen
//   /klasse/<schulart>-<stufe>/    z. B. /klasse/gymnasium-7/, /klasse/realschule-7/, /klasse/grundschule-3-4/
// und Einträge in dist/sitemap.xml. Sprache: Deutsch (Entscheidung 14.12.2026: neue Inhalte zuerst deutsch).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const URL0 = "https://math.mistudia.com";
let I18N_V = "0";   // Prüfsumme von /klasse/i18n.js, wird in klassenseiten() gesetzt
const SA = { gs: ["grundschule", "Grundschule"], ms_r: ["mittelschule", "Mittelschule"], ms_m: ["mittelschule-m", "Mittelschule, Mittlere-Reife-Klasse"],
  rs1: ["realschule", "Realschule (Wahlpflichtfächergruppe I)"],
  rs23: ["realschule-ii-iii", "Realschule (Wahlpflichtfächergruppe II/III)"], gym: ["gymnasium", "Gymnasium"] };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function apps(root) {
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const a = idx.indexOf("var APPS = ["), e = idx.indexOf("\n];", a);
  return new Function("return " + idx.slice(a + "var APPS = ".length, e + 2))();
}
const stufeName = (st) => "Klasse " + st.replace("-", "/");
const pfad = (sa, st) => `/klasse/${SA[sa][0]}-${st}/`;

function seite({ titel, beschr, kanon, h1, sub, inhalt, krumen, klasse, body = "" }) {
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: krumen.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: URL0 + u })) };
  return `<!DOCTYPE html>
<!-- Automatisch erzeugt von tools/klassenseiten.mjs aus apps/math/curriculum/by.json – nicht von Hand ändern. -->
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beschr)}">
<link rel="canonical" href="${URL0}${kanon}">
<meta property="og:type" content="website"><meta property="og:site_name" content="miStudia Mathe"><meta property="og:locale" content="de_DE">
<meta property="og:title" content="${esc(titel)}"><meta property="og:description" content="${esc(beschr)}"><meta property="og:url" content="${URL0}${kanon}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="/core/ms-core.js?v=20261214h"></script>
<link rel="icon" type="image/png" href="/icons/favicon-32.png?v=20261208">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/ui/tokens.css?v=20261214b">
<link rel="stylesheet" href="/ui/basis.css?v=20261214b">
<link rel="stylesheet" href="/home-button.css?v=20261214f">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--ms-bg); color: var(--ms-ink); font-family: var(--ms-font-body); padding: 12px; padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .app { max-width: 1000px; margin: 0 auto; background: var(--ms-surface); border-radius: var(--ms-r-card); padding: 16px; box-shadow: var(--ms-shadow-card); }
  #logoOben { display: block; margin: 0 auto 10px; max-width: 280px; width: 100%; height: auto; }
  h1 { text-align: center; font: 700 28px/1.2 var(--ms-font-head); color: var(--ms-navy); margin: 0 0 6px; }
  .sub { text-align: center; color: var(--ms-ink-muted); margin: 0 0 14px; }
  nav.krumen { font-size: 14px; color: var(--ms-ink-muted); margin: 0 0 10px; }
  nav.krumen a, .wechsel a, .quelle a { color: var(--ms-navy-2); }
  .wechsel { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin: 0 0 16px; }
  .wechsel a { padding: 6px 12px; border-radius: var(--ms-r-pill); background: var(--ms-surface-soft); text-decoration: none; font-weight: 700; font-size: 14px; }
  .wechsel a[aria-current="page"] { background: var(--ms-blue); color: #fff; }
  section.lb { border: 1px solid var(--ms-line); border-radius: var(--ms-r-card); padding: 12px 14px; margin: 0 0 12px; }
  section.lb h2 { font: 700 18px/1.3 var(--ms-font-head); color: var(--ms-navy); margin: 0 0 8px; }
  section.lb h2 small { display: inline-block; font: 700 13px var(--ms-font-body); color: var(--ms-navy-2); background: var(--ms-surface-soft); border-radius: var(--ms-r-pill); padding: 2px 8px; margin-inline-end: 6px; vertical-align: 2px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; }
  a.tile { display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 16px; text-decoration: none; color: var(--ms-ink); border: 1px solid var(--ms-line); background: var(--ms-surface); box-shadow: var(--ms-shadow-card); }
  a.tile:hover { border-color: var(--ms-blue-logo); }
  a.tile:focus-visible { outline: var(--ms-focus); outline-offset: 2px; }
  .badge { flex: 0 0 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #fff; font: 900 18px/1 system-ui, sans-serif; text-shadow: 0 1px 2px rgba(0,0,0,.45); }
  a.tile b { display: block; font: 700 16px/1.2 var(--ms-font-head); color: var(--ms-navy); }
  a.tile span.desc { display: block; font-size: 13px; color: var(--ms-ink-muted); line-height: 1.3; }
  .bald { color: var(--ms-ink-muted); font-style: italic; margin: 2px 0; }
  .quelle { font-size: 13px; color: var(--ms-ink-muted); margin: 16px 0 0; }
  .uebersicht h2 { font: 700 20px var(--ms-font-head); color: var(--ms-navy); margin: 18px 0 8px; }
  .kfStand { border: 2px solid var(--ms-blue); border-radius: var(--ms-r-card); padding: 12px 14px; margin: 0 0 14px; background: var(--ms-surface); }
  .kfStand h2 { font: 700 18px/1.3 var(--ms-font-head); color: var(--ms-navy); margin: 0 0 8px; }
  .kfBalken { height: 16px; border-radius: 999px; background: var(--ms-surface-soft); border: 1px solid #b0b0b8; overflow: hidden; }
  .kfBalken span { display: block; height: 100%; background: #15803d; border-radius: 999px; min-width: 2px; }
  .kfText { margin: 8px 0 0; color: var(--ms-ink); }
  .kfKlein { margin: 6px 0 0; font-size: 13px; color: var(--ms-ink-muted); }
  .kfKlein a { color: var(--ms-navy-2); font-weight: 700; }
  .kfZeile { display: block; font-size: 13px; color: var(--ms-ink-muted); margin-top: 3px; }
  .kfZeile.geuebt { color: #166534; font-weight: 700; }
  .kfSterne { letter-spacing: 1px; }
  .kfS { color: #64748b; } .kfS.an { color: #b45309; }
  .kfLb { display: inline-block; font: 700 13px var(--ms-font-body); border-radius: var(--ms-r-pill); padding: 2px 8px; margin-inline-start: 8px; vertical-align: 2px; background: var(--ms-surface-soft); color: var(--ms-ink-muted); }
  .kfLb.teil { background: #fef3c7; color: #92400e; } .kfLb.voll { background: #dcfce7; color: #166534; }
  .klLeiste { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; align-items: center; margin: 0 0 8px; }
  .klLeiste select { padding: 4px 8px; border: 1px solid #b0b0b8; border-radius: 10px; background: var(--ms-surface); color: var(--ms-ink); font: inherit; font-size: 14px; }
  .klMeine { padding: 6px 12px; border-radius: var(--ms-r-pill); border: 2px solid var(--ms-blue); background: var(--ms-surface); color: var(--ms-navy-2); font-weight: 700; font-size: 14px; cursor: pointer; }
  .klMeine[aria-pressed="true"] { background: var(--ms-blue); color: #fff; }
  .footer { text-align: center; color: var(--ms-ink-muted); font-size: 13px; margin-top: 14px; }
  .footer a { color: var(--ms-navy-2); }
  @media (max-width: 600px) { body { padding: 6px; } .app { padding: 10px; } }
</style>
</head>
<body${body}>
<div class="app" data-nofz data-nobr>
  <a href="/"><img id="logoOben" src="/img/mistudia-logo-learnbygame.png" alt="miStudia – Learn by Game" width="900" height="467"></a>
  <nav class="krumen" aria-label="Brotkrumen">${krumen.map(([n, u], i) => i < krumen.length - 1 ? `<a href="${u}">${esc(n)}</a> › ` : esc(n)).join("")}</nav>
  <h1 id="titel">${esc(h1)}</h1>
  <p class="sub">${esc(sub)}</p>
${inhalt}
  <div class="footer">© 2026 miStudia – <a href="https://mistudia.com" target="_blank" rel="noopener">mistudia.com</a> · <a href="/privacy.html">Datenschutz</a></div>
</div>
<script src="/klasse/i18n.js?v=${I18N_V}"></script>
<script src="/klasse-sprache.js?v=20261214a"></script>
<script src="/home-button.js?v=20261214b"></script>
${klasse ? '<script src="/klasse-fortschritt.js?v=20261214b"></script>\n' : ""}</body>
</html>
`;
}

export function klassenseiten(appsRoot, out) {
  const DIR = path.join(appsRoot, "curriculum");
  const by = JSON.parse(fs.readFileSync(path.join(DIR, "by.json"), "utf8"));
  const themen = new Map(JSON.parse(fs.readFileSync(path.join(DIR, "themen.json"), "utf8")).themen.map((t) => [t.id, t]));
  const APPS = new Map(apps(appsRoot).map((a) => [a.slug, a]));
  // Übersetzungen für /klasse-sprache.js: Lernbereichs-Titel + Kachelnamen/-beschreibungen (nur genutzte Kacheln)
  const lbI = JSON.parse(fs.readFileSync(path.join(DIR, "lb-i18n.json"), "utf8")); delete lbI._;
  const genutzt = {}; for (const t of themen.values()) for (const k of t.kacheln) { const a = APPS.get(k); if (a) genutzt[k] = { name: a.name, desc: a.desc }; }
  const i18nJs = "// Automatisch erzeugt von tools/klassenseiten.mjs – Übersetzungen der Klassenseiten\nwindow.MS_KL_LB = " + JSON.stringify(lbI) + ";\nwindow.MS_KL_APPS = " + JSON.stringify(genutzt) + ";\n";
  I18N_V = crypto.createHash("sha1").update(i18nJs).digest("hex").slice(0, 10);
  const urls = [];
  const kachel = (slug) => { const a = APPS.get(slug); if (!a) return "";
    return `<a class="tile" href="/${slug}/" data-slug="${slug}"><span class="badge" style="background:${a.color};font-size:${a.badge.length > 4 ? 13 : a.badge.length > 2 ? 16 : 22}px">${esc(a.badge)}</span><span><b>${esc(a.name.de)}</b><span class="desc">${esc(a.desc.de)}</span></span></a>`; };

  for (const [sa, s] of Object.entries(by.schularten)) {
    const stufen = Object.keys(s.stufen);
    for (const st of stufen) {
      const v = s.stufen[st], p = pfad(sa, st);
      const wechsel = `<nav class="wechsel" data-stufen aria-label="Jahrgangsstufe">${stufen.map((x) => `<a href="${pfad(sa, x)}" data-st="${x}"${x === st ? ' aria-current="page"' : ""}>${esc(stufeName(x))}</a>`).join("")}</nav>`;
      const andere = Object.entries(by.schularten).filter(([o, os]) => o !== sa && os.stufen[st]).map(([o, os]) => `<a href="${pfad(o, st)}" data-sa-name="${o}">${esc(SA[o][1])}</a>`);
      let alleKacheln = new Set();
      const lbs = v.lernbereiche.map((l) => {
        const k = [...new Set(l.themen.flatMap((id) => themen.get(id).kacheln))];
        k.forEach((x) => alleKacheln.add(x));
        const titel = (l.themen.map((id) => themen.get(id).t.de));
        return `  <section class="lb"><h2><small>${esc(l.lb)}</small><span class="lbT" data-de="${esc(l.titel)}">${esc(l.titel)}</span></h2>\n` +
          (k.length ? `    <div class="grid">${k.map(kachel).join("")}</div>\n` : `    <p class="bald">Dazu gibt es noch keine Übung – kommt bald (${esc(titel.join(", "))}).</p>\n`) + "  </section>";
      }).join("\n");
      const n = alleKacheln.size, name = `${SA[sa][1]}, ${stufeName(st)}`;
      const inhalt = wechsel + "\n" + `  <div class="kfStand" id="kfStand" hidden></div>\n` + lbs + "\n" +
        (andere.length ? `  <p class="quelle" id="qAndere">Dieselbe Klasse an anderen Schularten: ${andere.join(" · ")}</p>\n` : "") +
        `  <p class="quelle" id="qQuelle">Lernbereiche aus dem LehrplanPLUS Bayern (<a href="${esc(v.url)}" target="_blank" rel="noopener">Fachlehrplan ${esc(name)}</a>). Die Zuordnung der Übungen ist von miStudia.</p>`;
      const html = seite({
        titel: `Mathe ${SA[sa][1].replace(/ \(.*/, "")} ${stufeName(st)} Bayern – üben mit miStudia`,
        beschr: `Mathe üben für ${name} in Bayern: ${n} kostenlose Übungen passend zum LehrplanPLUS, von ${v.lernbereiche[0].titel} bis ${v.lernbereiche[v.lernbereiche.length - 1].titel}.`,
        kanon: p, h1: `Mathe ${stufeName(st)}`, sub: `${SA[sa][1]} · Bayern · LehrplanPLUS${v.hinweis ? " (" + v.hinweis + ")" : ""} · ${n} Übungen`,
        inhalt, klasse: true, body: ` data-sa="${sa}" data-st="${st}" data-n="${n}" data-url="${esc(v.url)}"${v.hinweis ? ` data-hinweis="${esc(v.hinweis)}"` : ""}`, krumen: [["Mathe", "/"], ["Lehrplan Bayern", "/klasse/"], [name, p]] });
      fs.mkdirSync(path.join(out, p), { recursive: true });
      fs.writeFileSync(path.join(out, p, "index.html"), html);
      urls.push(p);
    }
  }
  // Übersicht
  const ueb = `  <div class="uebersicht">\n` + Object.entries(by.schularten).map(([sa, s]) =>
    `    <h2 data-sa-name="${sa}">${esc(SA[sa][1])}</h2><nav class="wechsel" style="justify-content:flex-start">${Object.keys(s.stufen).map((st) => `<a href="${pfad(sa, st)}" data-st="${st}">${esc(stufeName(st))}</a>`).join("")}</nav>`).join("\n") +
    `\n  </div>\n` + (by.offen.length ? `  <p class="quelle">Noch nicht erfasst: ${esc(by.offen.join(", "))}.</p>` : "");
  fs.mkdirSync(path.join(out, "klasse"), { recursive: true });
  fs.writeFileSync(path.join(out, "klasse", "index.html"), seite({ titel: "Mathe nach Lehrplan Bayern – Klasse und Schulart wählen | miStudia",
    beschr: "Kostenlose Mathe-Übungen für Bayern, sortiert nach Schulart und Jahrgangsstufe: Grundschule, Mittelschule, Realschule und Gymnasium – passend zum LehrplanPLUS.",
    kanon: "/klasse/", h1: "Mathe nach Lehrplan Bayern", sub: "Schulart und Klasse wählen", inhalt: ueb, krumen: [["Mathe", "/"], ["Lehrplan Bayern", "/klasse/"]] }));
  urls.unshift("/klasse/");
  fs.writeFileSync(path.join(out, "klasse", "i18n.js"), i18nJs);
  // Sitemap ergänzen
  const sm = path.join(out, "sitemap.xml");
  if (fs.existsSync(sm)) {
    const heute = new Date().toISOString().slice(0, 10);
    const x = urls.map((u) => `  <url><loc>${URL0}${u}</loc><lastmod>${heute}</lastmod></url>\n`).join("");
    fs.writeFileSync(sm, fs.readFileSync(sm, "utf8").replace("</urlset>", x + "</urlset>"));
  }
  return urls;
}
