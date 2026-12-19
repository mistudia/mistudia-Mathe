// tools/klassenseiten.mjs – erzeugt beim Build die Klassenseiten aus den Lehrplandaten (14.12.2026).
// Quelle: apps/math/curriculum/by.json (Schulart → Stufe → Lernbereich → Themen), themen.json (Thema → Kacheln),
// lb-i18n.json (Lernbereichs-Titel in 9 Sprachen), klasse-texte.json (Seitentexte in 10 Sprachen),
// Kachel-Namen und -Farben aus APPS in apps/math/index.html. Ergebnis (nur in dist/, nicht im Repo):
//   /klasse/                         Übersicht (Deutsch), /en/klasse/, /fr/klasse/ … in den anderen Sprachen
//   /klasse/<schulart>-<stufe>/      z. B. /klasse/gymnasium-7/, englisch /en/klasse/gymnasium-7/
// Jede Seite: eigene canonical-Adresse, hreflang-Verweise auf alle 10 Sprachen + x-default (Deutsch),
// fertig übersetzter Text (für Suchmaschinen), Einträge in dist/sitemap.xml.
// Dazu /klasse/i18n.js (MS_KL_T: Texte für /klasse-sprache.js und /klasse-fortschritt.js)
// und /klasse/kacheln.json (deutscher Pfad → Kacheln; die Startseite rechnet damit „Meine Klasse … %“ aus).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const URL0 = "https://math.mistudia.com";
const LANGS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
const LOCALE = { de: "de_DE", en: "en_GB", es: "es_ES", zh: "zh_CN", fr: "fr_FR", ru: "ru_RU", ar: "ar_SA", ja: "ja_JP", pt: "pt_BR", it: "it_IT" };
const SA = { gs: "grundschule", ms_r: "mittelschule", ms_m: "mittelschule-m", rs1: "realschule", rs23: "realschule-ii-iii", gym: "gymnasium" };
const HW = { "Lernbereiche 2–4 hier zusammengefasst": "gs12", "Lernbereiche wie im ISB-Dokument „Schwerpunktsetzungen R9“": "r9", "erhöhtes Anforderungsniveau": "erh" };
let I18N_V = "0";   // Prüfsumme von /klasse/i18n.js
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const vor = (l) => (l === "de" ? "" : "/" + l);                 // Sprach-Präfix der Adresse
const basis = (sa, st) => `/klasse/${SA[sa]}-${st}/`;            // deutsche (Basis-)Adresse
const stufe = (st) => st.replace("-", "/");

// Kurzliste der Kacheln für /learning/apps.json (Seite „Wiederholen“): slug → { n: Namen je Sprache, c: Farbe, b: Abzeichen }
export function appsKurz(root) { const o = {}; for (const a of apps(root)) o[a.slug] = { n: a.name, c: a.color, b: a.badge }; return o; }
export function apps(root) {
  const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const a = idx.indexOf("var APPS = ["), e = idx.indexOf("\n];", a);
  return new Function("return " + idx.slice(a + "var APPS = ".length, e + 2))();
}

function seite({ lang, T, titel, beschr, basisPfad, h1, sub, inhalt, krumen, klasse, body = "" }) {
  const kanon = vor(lang) + basisPfad;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: krumen.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: URL0 + u })) };
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${URL0}${vor(l)}${basisPfad}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${URL0}${basisPfad}">`;
  return `<!DOCTYPE html>
<!-- Automatisch erzeugt von tools/klassenseiten.mjs aus apps/math/curriculum/ – nicht von Hand ändern. -->
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beschr)}">
<link rel="canonical" href="${URL0}${kanon}">
${alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="miStudia Mathe"><meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:title" content="${esc(titel)}"><meta property="og:description" content="${esc(beschr)}"><meta property="og:url" content="${URL0}${kanon}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="/klasse/i18n.js?v=${I18N_V}"></script>
<script src="/klasse-sprache.js?v=20261214c"></script>
<script src="/core/ms-core.js?v=20261214j"></script>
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
  .thLinks { font-size: 13px; color: var(--ms-ink-muted); margin: -2px 0 8px; }
  .thLinks a, .thKl a, .thAlle a { color: var(--ms-navy-2); font-weight: 700; }
  .thKlassen h2 { font: 700 18px/1.3 var(--ms-font-head); color: var(--ms-navy); margin: 18px 0 6px; }
  .thKlassen h3 { font: 700 15px var(--ms-font-body); color: var(--ms-navy); margin: 12px 0 4px; }
  .thKl { margin: 0; padding-inline-start: 20px; line-height: 1.7; }
  .thKl small { color: var(--ms-navy-2); background: var(--ms-surface-soft); border-radius: var(--ms-r-pill); padding: 1px 6px; margin: 0 4px; }
  .thAlle { columns: 2 260px; padding-inline-start: 20px; line-height: 1.8; }
  .thAlle small { color: var(--ms-ink-muted); }
  .footer { text-align: center; color: var(--ms-ink-muted); font-size: 13px; margin-top: 14px; }
  .footer a { color: var(--ms-navy-2); }
  @media (max-width: 600px) { body { padding: 6px; } .app { padding: 10px; } }
</style>
</head>
<body data-basis="${basisPfad}"${body}>
<div class="app" data-nofz data-nobr>
  <a href="/${lang === "de" ? "" : "?lang=" + lang}"><img id="logoOben" src="/img/mistudia-logo-learnbygame.png" alt="miStudia – Learn by Game" width="900" height="467"></a>
  <nav class="krumen" aria-label="${esc(T.krumen)}">${krumen.map(([n, u], i) => i < krumen.length - 1 ? `<a href="${u}">${esc(n)}</a> › ` : esc(n)).join("")}</nav>
  <h1 id="titel">${esc(h1)}</h1>
  <p class="sub">${esc(sub)}</p>
${inhalt}
  <div class="footer">© 2026 miStudia – <a href="https://mistudia.com" target="_blank" rel="noopener">mistudia.com</a> · <a href="/privacy.html">${esc(T.datenschutz)}</a></div>
</div>
<script src="/home-button.js?v=20261219a"></script>
${klasse ? '<script src="/klasse-fortschritt.js?v=20261214c"></script>\n' : ""}<script src="/learning/meister.js?v=20261215a" defer></script>
</body>
</html>
`;
}

export function klassenseiten(appsRoot, out) {
  const DIR = path.join(appsRoot, "curriculum");
  const lies = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
  const by = lies("by.json"), TX = lies("klasse-texte.json"), LB = lies("lb-i18n.json"), TI = lies("themen-i18n.json");
  const themen = new Map(lies("themen.json").themen.map((t) => [t.id, t]));
  const APPS = new Map(apps(appsRoot).map((a) => [a.slug, a]));
  const T = (l) => TX[l] || TX.de;
  const f = (s, v) => { for (const k in v) s = s.split("{" + k + "}").join(v[k]); return s; };
  const lb = (titel, l) => (l === "de" ? titel : (LB[titel] || [])[LANGS.indexOf(l) - 1] || titel);
  const saName = (sa, l) => T(l).sa[sa];
  const kl = (st, l) => f(T(l).klasse, { n: stufe(st) });
  const thName = (id, l) => { const de = themen.get(id).t.de; return l === "de" ? de : (TI[de] || [])[LANGS.indexOf(l) - 1] || de; };
  // Thema → Vorkommen in den Klassen (für die Themenseiten /thema/<id>/)
  const vorkommen = new Map();
  for (const [sa, s] of Object.entries(by.schularten)) for (const [st, v] of Object.entries(s.stufen)) for (const x of v.lernbereiche)
    for (const id of x.themen) { if (!vorkommen.has(id)) vorkommen.set(id, []); vorkommen.get(id).push({ sa, st, lb: x.lb, titel: x.titel }); }

  const i18nJs = "// Automatisch erzeugt von tools/klassenseiten.mjs aus curriculum/klasse-texte.json\nwindow.MS_KL_T = " + JSON.stringify(Object.fromEntries(LANGS.map((l) => [l, TX[l]]))) + ";\n";
  I18N_V = crypto.createHash("sha1").update(i18nJs).digest("hex").slice(0, 10);
  const urls = [], kachelListe = {};
  const kachel = (slug, l) => { const a = APPS.get(slug); if (!a) return "";
    return `<a class="tile" href="/${slug}/${l === "de" ? "" : "?lang=" + l}" data-slug="${slug}"><span class="badge" style="background:${a.color};font-size:${a.badge.length > 4 ? 13 : a.badge.length > 2 ? 16 : 22}px">${esc(a.badge)}</span><span><b>${esc(a.name[l] || a.name.de)}</b><span class="desc">${esc(a.desc[l] || a.desc.de)}</span></span></a>`; };
  const schreibe = (l, basisPfad, html) => { const p = vor(l) + basisPfad; fs.mkdirSync(path.join(out, p), { recursive: true }); fs.writeFileSync(path.join(out, p, "index.html"), html); urls.push(p); };

  for (const l of LANGS) {
    const t = T(l), mathe = [t.mathe, "/" + (l === "de" ? "" : "?lang=" + l)], lp = [t.lp, vor(l) + "/klasse/"];
    for (const [sa, s] of Object.entries(by.schularten)) {
      const stufen = Object.keys(s.stufen);
      for (const st of stufen) {
        const v = s.stufen[st], bp = basis(sa, st);
        const wechsel = `<nav class="wechsel" aria-label="${esc(t.stufen)}">${stufen.map((x) => `<a href="${vor(l)}${basis(sa, x)}"${x === st ? ' aria-current="page"' : ""}>${esc(kl(x, l))}</a>`).join("")}</nav>`;
        const andere = Object.entries(by.schularten).filter(([o, os]) => o !== sa && os.stufen[st]).map(([o]) => `<a href="${vor(l)}${basis(o, st)}">${esc(saName(o, l))}</a>`);
        const alle = new Set();
        const lbs = v.lernbereiche.map((x) => {
          const k = [...new Set(x.themen.flatMap((id) => themen.get(id).kacheln))].filter((s) => APPS.has(s));
          k.forEach((s) => alle.add(s));
          const thLinks = x.themen.map((id) => `<a href="${vor(l)}/thema/${id}/">${esc(thName(id, l))}</a>`).join(" · ");
          return `  <section class="lb"><h2><small dir="ltr">${esc(x.lb)}</small><span class="lbT">${esc(lb(x.titel, l))}</span></h2>\n` +
            `    <p class="thLinks">${esc(t.thema_link)}: ${thLinks}</p>\n` +
            (k.length ? `    <div class="grid">${k.map((s) => kachel(s, l)).join("")}</div>\n` : `    <p class="bald">${esc(t.bald)}</p>\n`) + "  </section>";
        }).join("\n");
        if (l === "de") kachelListe[bp] = [...alle];
        const n = alle.size, name = saName(sa, l) + ", " + kl(st, l), hk = HW[v.hinweis];
        const quelle = esc(t.quelle).replace("{link}", `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(f(t.fach, { name }))}</a>`);
        const inhalt = wechsel + "\n" + `  <div class="kfStand" id="kfStand" hidden></div>\n` + lbs + "\n" +
          (andere.length ? `  <p class="quelle">${esc(t.andere)} ${andere.join(" · ")}</p>\n` : "") + `  <p class="quelle">${quelle}</p>`;
        schreibe(l, bp, seite({ lang: l, T: t, basisPfad: bp, klasse: true,
          titel: f(t.titel, { sa: saName(sa, l).replace(/ \(.*/, ""), k: kl(st, l) }),
          beschr: f(t.beschr, { name, n, a: lb(v.lernbereiche[0].titel, l), b: lb(v.lernbereiche[v.lernbereiche.length - 1].titel, l) }),
          h1: f(t.h1, { n: stufe(st) }), sub: f(t.sub, { sa: saName(sa, l), h: hk ? " (" + t.hw[hk] + ")" : "", n }),
          body: ` data-sa="${sa}" data-st="${st}"`, inhalt, krumen: [mathe, lp, [name, vor(l) + bp]] }));
      }
    }
    // Übersicht
    const ueb = `  <div class="uebersicht">\n` + Object.entries(by.schularten).map(([sa, s]) =>
      `    <h2>${esc(saName(sa, l))}</h2><nav class="wechsel" style="justify-content:flex-start">${Object.keys(s.stufen).map((st) => `<a href="${vor(l)}${basis(sa, st)}">${esc(kl(st, l))}</a>`).join("")}</nav>`).join("\n") + `\n  </div>`;
    schreibe(l, "/klasse/", seite({ lang: l, T: t, basisPfad: "/klasse/", titel: t.ueb_titel, beschr: t.ueb_beschr, h1: t.ueb_h1, sub: t.ueb_sub,
      inhalt: ueb + `\n  <p class="quelle"><a href="${vor(l)}/thema/">${esc(t.themen_h1)} ›</a></p>`, krumen: [mathe, lp] }));

    // Themenseiten: /thema/<id>/ – Übungen des Themas und alle Klassen, in denen es vorkommt
    const tp = [t.themen, vor(l) + "/thema/"], liste = [];
    for (const [id, th] of themen) {
      const vk = vorkommen.get(id) || []; if (!vk.length) continue;
      const k = th.kacheln.filter((s) => APPS.has(s)), name = thName(id, l), bp = `/thema/${id}/`;
      const nKl = new Set(vk.map((v) => v.sa + v.st)).size;
      liste.push([id, name, k.length, nKl]);
      const nachSa = {}; vk.forEach((v) => (nachSa[v.sa] = nachSa[v.sa] || []).push(v));
      const klassen = Object.entries(nachSa).map(([sa, L]) => `    <h3>${esc(saName(sa, l))}</h3>\n    <ul class="thKl">${L.map((v) =>
        `<li><a href="${vor(l)}${basis(sa, v.st)}">${esc(kl(v.st, l))}</a> <small dir="ltr">${esc(v.lb)}</small> ${esc(lb(v.titel, l))}</li>`).join("")}</ul>`).join("\n");
      const inhalt = `  <section class="lb"><h2><span class="lbT">${esc(t.thema_uebungen)}</span></h2>\n` +
        (k.length ? `    <div class="grid">${k.map((s) => kachel(s, l)).join("")}</div>\n` : `    <p class="bald">${esc(t.bald)}</p>\n`) + "  </section>\n" +
        `  <section class="thKlassen"><h2>${esc(t.thema_klassen)}</h2>\n${klassen}\n  </section>`;
      schreibe(l, bp, seite({ lang: l, T: t, basisPfad: bp, klasse: true, body: ` data-thema="${id}"`,
        titel: f(t.thema_titel, { t: name }), beschr: f(t.thema_beschr, { t: name, n: k.length }),
        h1: name, sub: f(t.thema_sub, { n: k.length, k: nKl }), inhalt, krumen: [mathe, tp, [name, vor(l) + bp]] }));
    }
    const themenListe = `  <ul class="thAlle">${liste.map(([id, name, n]) => `<li><a href="${vor(l)}/thema/${id}/">${esc(name)}</a> <small>(${n})</small></li>`).join("")}</ul>`;
    schreibe(l, "/thema/", seite({ lang: l, T: t, basisPfad: "/thema/", titel: t.themen_titel, beschr: t.themen_beschr, h1: t.themen_h1, sub: t.themen_sub,
      inhalt: themenListe + `\n  <p class="quelle"><a href="${vor(l)}/klasse/">${esc(t.ueb_h1)} ›</a></p>`, krumen: [mathe, tp] }));
  }
  fs.writeFileSync(path.join(out, "klasse", "i18n.js"), i18nJs);
  fs.writeFileSync(path.join(out, "klasse", "kacheln.json"), JSON.stringify(kachelListe));
  // Sitemap ergänzen (mit hreflang-Verweisen je Eintrag)
  const sm = path.join(out, "sitemap.xml");
  if (fs.existsSync(sm)) {
    const heute = new Date().toISOString().slice(0, 10);
    const basisVon = (u) => u.replace(/^\/[a-z]{2}(?=\/(klasse|thema)\/)/, "");
    const x = urls.map((u) => `  <url><loc>${URL0}${u}</loc><lastmod>${heute}</lastmod>` +
      LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${URL0}${vor(l)}${basisVon(u)}"/>`).join("") + `</url>\n`).join("");
    let alt = fs.readFileSync(sm, "utf8");
    if (!alt.includes("xmlns:xhtml")) alt = alt.replace(/<urlset([^>]*)>/, '<urlset$1 xmlns:xhtml="http://www.w3.org/1999/xhtml">');
    fs.writeFileSync(sm, alt.replace("</urlset>", x + "</urlset>"));
  }
  return urls;
}
