// ============================================================
// werkzeuge/seo.js – schreibt sitemap.xml (mit Bildern), robots.txt und in jede Kachel
// <meta description>, canonical und Open-Graph-Angaben (aus APPS in /index.html, Deutsch).
// Aufruf im Ordner der App: node werkzeuge/seo.js  (nach werkzeuge/bilder-export.js)
// 14.12.2026: schreibt /core/ms-core.js vor /sprache-url.js in den SEO-Block (sonst ginge der Kern verloren).
// ============================================================
const fs = require("fs"), path = require("path");
const W = path.join(__dirname, ".."), URL0 = "https://math.mistudia.com";
const idx = fs.readFileSync(path.join(W, "index.html"), "utf8");
const a = idx.indexOf("var APPS = ["), e = idx.indexOf("\n];", a);
const APPS = eval(idx.slice(a + "var APPS = ".length, e + 2));
const BB = (function(){ const s = fs.readFileSync(path.join(W, "beispiel-bilder.js"), "utf8"); return JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1)); })();
function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
const heute = new Date().toISOString().slice(0, 10);
const SPR = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
const ZUSATZ = { de: "Kostenlos üben mit miStudia, in 10 Sprachen.", en: "Free practice with miStudia, in 10 languages.", es: "Practica gratis con miStudia, en 10 idiomas.",
  zh: "用 miStudia 免费练习，支持 10 种语言。", fr: "S’entraîner gratuitement avec miStudia, en 10 langues.", ru: "Бесплатные упражнения с miStudia на 10 языках.",
  ar: "تدرّب مجانًا مع miStudia بعشر لغات.", ja: "miStudia で無料練習（10か国語）。", pt: "Pratique grátis com o miStudia, em 10 idiomas.", it: "Esercizi gratis con miStudia, in 10 lingue." };
function seoTexte(A){ const o = {}; SPR.forEach(l => { o[l] = [(A.name[l] || A.name.de) + " – miStudia Mathe", (A.desc[l] || A.desc.de) + " – " + (A.grade[l] || A.grade.de) + ". " + ZUSATZ[l]]; }); return o; }
function alternativ(pfad){ return SPR.map(l => '<link rel="alternate" hreflang="' + l + '" href="' + URL0 + pfad + "?lang=" + l + '">\n').join("") + '<link rel="alternate" hreflang="x-default" href="' + URL0 + pfad + '">\n'; }
function smUrl(pfad, bilder, bilderEn){
  const alts = SPR.map(l => '<xhtml:link rel="alternate" hreflang="' + l + '" href="' + URL0 + pfad + "?lang=" + l + '"/>').join("") + '<xhtml:link rel="alternate" hreflang="x-default" href="' + URL0 + pfad + '"/>';
  let x = "  <url><loc>" + URL0 + pfad + "</loc><lastmod>" + heute + "</lastmod>" + alts + "</url>\n";
  SPR.forEach(l => { x += "  <url><loc>" + URL0 + pfad + "?lang=" + l + "</loc><lastmod>" + heute + "</lastmod>" + alts + (l === "de" || (l === "en" && bilderEn) ? (l === "en" ? bilderEn : bilder || []).map(b => "<image:image><image:loc>" + URL0 + "/img/beispiele/" + b + "</image:loc></image:image>").join("") : "") + "</url>\n"; });
  return x;
}
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
sm += smUrl("/", []);
APPS.forEach(function(A){
  const k = A.slug, f = path.join(W, k, "index.html"); if(!fs.existsSync(f)) return;
  const B = BB[k] || {}, bilder = (B.graph ? [B.graph] : []).concat((B.bsp || []).map(x => x.f));
  const en = (B.extra || []).filter(x => x.fe).map(x => x.fe);   // 17.12.2026: englische Übersichtsbilder auf ?lang=en
  sm += smUrl("/" + k + "/", bilder.concat((B.extra || []).map(x => x.f)), en.length ? en : null);   // 🆕 09.12.2026: auch Übersichtsbilder (extra) in die Bild-Sitemap
  // Kopfzeilen der Kachel
  let h = fs.readFileSync(f, "utf8");
  h = h.replace(/\n?<!-- SEO -->[\s\S]*?<!-- \/SEO -->/, "");
  const name = A.name.de, desc = A.desc.de + " – " + A.grade.de + ". " + ZUSATZ.de;
  // 09.12.2026: ohne eigenes Bild das allgemeine Vorschaubild (1200×630) – vorher icon-512.png, das musste jedes Mal von Hand zurückgesetzt werden
  // 17.12.2026: ohne Alltags-/Graph-Bild das erste Übersichtsbild (extra), erst dann das allgemeine Vorschaubild
  const eigen = bilder[0] || ((B.extra || [])[0] || {}).f;
  const bild = eigen ? URL0 + "/img/beispiele/" + eigen : URL0 + "/img/og-mathe.png";
  const kopf = "\n<!-- SEO -->\n" +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    alternativ("/" + k + "/") +
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="miStudia Mathe">\n<meta property="og:locale" content="de_DE">\n' +
    '<meta property="og:title" content="' + esc(name + " – miStudia Mathe") + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + URL0 + "/" + k + '/">\n' +
    '<meta property="og:image" content="' + bild + '">\n' + (eigen ? "" : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n') + '<meta name="twitter:card" content="summary_large_image">\n' +
    "<script>var MS_SEO = " + JSON.stringify(seoTexte(A)) + ";</script>\n" +
    '<script src="/core/ms-core.js?v=20261214j"></script>\n<script src="/sprache-url.js"></script>\n' +
    "<!-- /SEO -->";
  h = h.replace(/(<title>[^<]*<\/title>)/, "$1" + kopf);
  fs.writeFileSync(f, h);
});
// 🆕 09.12.2026 (Wunsch Markus): Unterseiten ohne eigene Kachel (Titel/Untertitel aus ihrem Skript) – Sitemap + SEO-Kopf
[{ pfad: "/waage/system.html", datei: "waage/system.html", js: "waage/system.js", bild: "gleichungssysteme-zwei-waagen.webp", stufe: "Klasse 8–9",
  beschr: { de: "Lineare Gleichungssysteme anschaulich mit zwei Waagen lösen: Additions-, Einsetzungs- und Gleichsetzungsverfahren, auch Textaufgaben", en: "Solve systems of linear equations with two balances: elimination, substitution and equating, including word problems", es: "Resolver sistemas de ecuaciones lineales con dos balanzas: reducción, sustitución e igualación, también problemas de texto", zh: "用两架天平直观地解二元一次方程组：加减消元、代入消元和等值法，也有应用题", fr: "Résoudre des systèmes d’équations linéaires avec deux balances : combinaison, substitution et comparaison, aussi des problèmes", ru: "Решать системы линейных уравнений на двух весах: сложение, подстановка и сравнение, также текстовые задачи", ar: "حل أنظمة المعادلات الخطية بميزانين: الحذف والتعويض والمساواة، ومسائل كلامية أيضًا", ja: "2 つの天びんで連立一次方程式を解こう：加減法・代入法・等置法、文章題も", pt: "Resolver sistemas de equações lineares com duas balanças: adição, substituição e comparação, também problemas", it: "Risolvere sistemi di equazioni lineari con due bilance: riduzione, sostituzione e confronto, anche problemi" } }].forEach(function(U){
  const f = path.join(W, U.datei); if(!fs.existsSync(f)) return;
  const js = fs.readFileSync(path.join(W, U.js), "utf8"), o = {};
  js.replace(/\b([a-z]{2}): \{ titel: "([^"]+)", sub: "([^"]+)"/g, function(_, l, t, sub){ if(SPR.indexOf(l) >= 0 && !o[l]) o[l] = [t + " – miStudia Mathe", ((U.beschr || {})[l] || sub) + ". " + ZUSATZ[l]]; });
  SPR.forEach(l => { if(!o[l]) o[l] = o.de; });
  sm += smUrl(U.pfad, [U.bild]);
  let h = fs.readFileSync(f, "utf8");
  h = h.replace(/\n?<!-- SEO -->[\s\S]*?<!-- \/SEO -->/, "").replace(/\n<meta name="description"[^>]*>/, "").replace(/\n<link rel="canonical"[^>]*>/, "");
  const desc = o.de[1].replace(". " + ZUSATZ.de, " – " + U.stufe + ". " + ZUSATZ.de);
  const kopf = "\n<!-- SEO -->\n" + '<meta name="description" content="' + esc(desc) + '">\n' + alternativ(U.pfad) +
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="miStudia Mathe">\n<meta property="og:locale" content="de_DE">\n' +
    '<meta property="og:title" content="' + esc(o.de[0]) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + URL0 + U.pfad + '">\n<meta property="og:image" content="' + URL0 + "/img/beispiele/" + U.bild + '">\n<meta name="twitter:card" content="summary_large_image">\n' +
    "<script>var MS_SEO = " + JSON.stringify(o) + ";</script>\n" + '<script src="/core/ms-core.js?v=20261214j"></script>\n<script src="/sprache-url.js"></script>\n' + "<!-- /SEO -->";
  h = h.replace(/(<title>[^<]*<\/title>)/, "$1" + kopf);
  fs.writeFileSync(f, h);
});
// Startseite: SEO-Block mit Sprachfassungen (Titel/Untertitel aus UI in index.html)
{
  const u0 = idx.indexOf("var UI = {"), u1 = idx.indexOf("\n};", u0);
  const UI = eval("(" + idx.slice(u0 + "var UI = ".length, u1 + 2) + ")");
  const o = {}; SPR.forEach(l => { o[l] = ["miStudia " + UI[l].title, UI[l].sub + " " + ZUSATZ[l]]; });
  let h = fs.readFileSync(path.join(W, "index.html"), "utf8");
  h = h.replace(/\n?<!-- SEO -->[\s\S]*?<!-- \/SEO -->/, "").replace(/\n<link rel="canonical" href="https:\/\/math\.mistudia\.com\/">/, "");
  h = h.replace(/(<title>[^<]*<\/title>)/, "$1\n<!-- SEO -->\n" + alternativ("/") + "<script>var MS_SEO = " + JSON.stringify(o) + ";</script>\n<script src=\"/core/ms-core.js?v=20261214j\"></script>\n<script src=\"/sprache-url.js\"></script>\n<!-- /SEO -->");
  fs.writeFileSync(path.join(W, "index.html"), h);
}
sm += "</urlset>\n";
fs.writeFileSync(path.join(W, "sitemap.xml"), sm);
fs.writeFileSync(path.join(W, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + URL0 + "/sitemap.xml\n");
console.log("ok", APPS.length);
