// ============================================================
// physik/atom/app.js – Kachel „Atome und Radioaktivität“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Atom-Baukasten – Protonen/Neutronen/Elektronen mit − und +; Kern und Schalen (2, 8, 8, 2), Element, Schreibweise ᴬ_Z X, Ladung.
// Erklärung 2: Zerfall – 100 Kerne, Stoff wählen (Iod-131, Cäsium-137, Kohlenstoff-14, Radon-222), Zeit-Regler bis 5 Halbwertszeiten,
//   Abklingkurve N(t) mit Punkt; welche Kerne zerfallen, ist zufällig, aber fest (gleiches Bild beim Hin- und Herschieben).
// Erklärung 3: Abschirmung – Wand keine/Papier/Aluminium/Blei; α, β, γ laufen von der Quelle bis zur Wand oder durch.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.atom, Thema „kernphysik“:
//   Stufe 1 Atombau (Anzahl) · 2 Zerfall α/β⁻ (Anzahl) · 3 Halbwertszeit (Masse, Zeit) · 4 Aktivität und Abstandsgesetz
//   · 5 (15.12.2026, Klasse 13) Zerfallsgesetz als e-Funktion, Zerfallskonstante λ, C14-Methode
// Erklärung 4 (15.12.2026): C14-Methode – Regler „noch vorhandenes C-14“ → Alter, Kurve N/N₀ = e^(−λt) bis 6 T.
// Anzahlen (Neutronen, Massenzahl …) werden ohne Einheit als ganze Zahl geprüft, alles andere wie gewohnt als Größe.
// ============================================================
(function(){
  "use strict";
  var PD = window.PAT, EL = window.PAT_EL, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var LI = { de: 1, en: 2, es: 3, zh: 4, fr: 5, ru: 6, ar: 7, ja: 8, pt: 9, it: 10 }, JAHR = 365.25 * 86400, TAG = 86400;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function komma(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  function G(si, e, st){ return e ? MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }) : zahl(si); }
  // signifikante Stellen (für λ und e-Funktion)
  function GS(si, e, sig){ var u = MS_GR.einheit(e), x = si / u.f; return komma(String(+x.toPrecision(sig || 3))).replace("-", "−") + " " + u.sym; }
  var LN2 = Math.LN2, T14 = 5730;
  function zahl(x, st){ var f = Math.pow(10, st == null ? 3 : st); return komma(Math.round(x * f) / f); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function elName(z){ var e = EL[z]; return e ? e[LI[lang] || 1] : "?"; }
  function sym(z){ return EL[z] ? EL[z][0] : "?"; }
  function nuklid(z, a){ var n = elName(z); return (lang === "de" ? n.charAt(0).toUpperCase() + n.slice(1) : n) + "-" + a; }
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" }, TIEF = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  function kern(z, a){ return String(a).replace(/\d/g, function(d){ return HOCH[d]; }) + String(z).replace(/\d/g, function(d){ return TIEF[d]; }) + sym(z); }
  // Stoffe für Zerfall und Halbwertszeit: [Z, A, Zerfall α/β, Halbwertszeit, Einheit]
  var NUK = [[6, 14, "b", 5730, "a"], [55, 137, "b", 30, "a"], [53, 131, "b", 8, "d"], [38, 90, "b", 29, "a"], [27, 60, "b", 5.3, "a"], [86, 222, "a", 3.8, "d"], [88, 226, "a", 1600, "a"],
    [92, 238, "a", 4.5e9, "a"], [84, 210, "a", 138, "d"], [19, 40, "b", 1.3e9, "a"], [95, 241, "a", 432, "a"], [94, 239, "a", 24100, "a"], [90, 234, "b", 24, "d"], [1, 3, "b", 12.3, "a"]];
  var ISO = [[1, 1], [1, 2], [1, 3], [2, 4], [3, 7], [6, 12], [6, 13], [6, 14], [7, 14], [8, 16], [11, 23], [13, 27], [17, 35], [17, 37], [19, 39], [19, 40], [20, 40], [27, 60], [38, 90], [53, 131], [55, 137], [82, 208], [92, 235], [92, 238]];
  function sek(x, e){ return x * (e === "a" ? JAHR : e === "d" ? TAG : 1); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, x;
    if(lv === 1){
      x = wahl(ISO); w.z = x[0]; w.a = x[1]; w.n = w.a - w.z; A.art = wahl(["N", "N", "e", "A"]); A.zaehl = true; w.k = nuklid(w.z, w.a);
      if(A.art === "N"){ A.geg = [["Z", w.z, ""], ["A", w.a, ""]]; A.ges = ["N", ""]; A.si = w.n; }
      else if(A.art === "e"){ w.k = elName(w.z); A.geg = [["Z", w.z, ""]]; A.ges = ["e⁻", ""]; A.si = w.z; }
      else { A.geg = [["Z", w.z, ""], ["N", w.n, ""]]; A.ges = ["A", ""]; A.si = w.a; }
    } else if(lv === 2){
      x = wahl(NUK); w.z = x[0]; w.a = x[1]; w.typ = x[2]; A.zaehl = true; A.art = wahl(["zA", "zZ"]);
      w.z2 = w.typ === "a" ? w.z - 2 : w.z + 1; w.a2 = w.typ === "a" ? w.a - 4 : w.a; w.k = kern(w.z, w.a);
      A.geg = [["Z", w.z, ""], ["A", w.a, ""]]; A.ges = [A.art === "zA" ? "A′" : "Z′", ""]; A.si = A.art === "zA" ? w.a2 : w.z2;
    } else if(lv === 3){
      x = wahl(NUK.filter(function(y){ return y[3] < 1e5; })); w.z = x[0]; w.a = x[1]; w.T = sek(x[3], x[4]); w.e = x[4]; w.k = nuklid(w.z, w.a);
      w.h = wahl([1, 2, 3, 4, 5]); A.art = wahl(["hm", "hm", "ht"]);
      if(A.art === "hm"){ w.m0 = wahl([16, 20, 32, 40, 64, 80, 100]) / 1000; w.t = w.h * w.T; w.m = w.m0 / Math.pow(2, w.h); A.geg = [["m₀", w.m0, "g"], ["T", w.T, w.e], ["t", w.t, w.e]]; A.ges = ["m", w.m < 1e-3 ? "mg" : "g"]; A.si = w.m; }
      else { w.h = Math.max(2, w.h); w.t = w.h * w.T; w.b = "1/" + Math.pow(2, w.h); A.geg = [["T", w.T, w.e]]; A.ges = ["t", w.e]; A.si = w.t; }
    } else if(lv === 4){
      A.art = wahl(["ak", "ak", "ab"]);
      if(A.art === "ak"){ x = wahl(NUK.filter(function(y){ return y[3] < 1e5; })); w.z = x[0]; w.a = x[1]; w.T = sek(x[3], x[4]); w.e = x[4]; w.k = nuklid(w.z, w.a);
        w.h = wahl([1, 2, 3, 4]); w.A0 = wahl([800, 1600, 2000, 4000, 6400, 12000]); w.t = w.h * w.T; w.A = w.A0 / Math.pow(2, w.h);
        A.geg = [["A₀", w.A0, w.A0 >= 1000 ? "kBq" : "Bq"], ["T", w.T, w.e], ["t", w.t, w.e]]; A.ges = ["A", "Bq"]; A.si = w.A; }
      else { w.H1 = wahl([2, 4, 8, 12, 20, 36]) * 1e-6 / 3600; w.r1 = wahl([1, 2]); w.r2 = w.r1 * wahl([2, 3, 4, 0.5]); w.H2 = w.H1 * Math.pow(w.r1 / w.r2, 2);
        A.geg = [["H₁", w.H1, "µSv/h"], ["r₁", w.r1, "m"], ["r₂", w.r2, "m"]]; A.ges = ["H₂", "µSv/h"]; A.si = w.H2; }
    } else {
      // Stufe 5: Zerfallsgesetz als e-Funktion und C14-Methode
      A.art = wahl(["ez", "lam", "c14p", "c14p", "c14a", "tt"]); A.e5 = true;
      if(A.art === "ez" || A.art === "lam" || A.art === "tt"){
        x = wahl(NUK.filter(function(y){ return y[3] < 1e5 && y[4] !== "a" || (y[4] === "a" && y[3] <= 6000); })); w.z = x[0]; w.a = x[1]; w.T = sek(x[3], x[4]); w.e = x[4]; w.k = nuklid(w.z, w.a); w.lam = LN2 / w.T;
        if(A.art === "lam"){ A.geg = [["T", w.T, w.e]]; A.ges = ["λ", "1/" + w.e]; A.si = w.lam; }
        else if(A.art === "ez"){ w.A0 = wahl([500, 1000, 2000, 5000, 8000]); w.f = wahl([0.3, 0.7, 1.5, 2.4, 3.2]); w.t = w.f * w.T; w.A = w.A0 * Math.exp(-w.lam * w.t);
          A.geg = [["A₀", w.A0, "Bq"], ["T", w.T, w.e], ["t", w.t, w.e]]; A.ges = ["A", "Bq"]; A.si = w.A; }
        else { w.A0 = wahl([800, 1200, 2000, 5000]); w.q = wahl([0.6, 0.4, 0.3, 0.15, 0.1]); w.A = w.A0 * w.q; w.t = Math.log(w.A0 / w.A) / w.lam;
          A.geg = [["T", w.T, w.e], ["A₀", w.A0, "Bq"], ["A", w.A, "Bq"]]; A.ges = ["t", w.e]; A.si = w.t; }
      } else {
        w.T = T14 * JAHR; w.lam = LN2 / w.T; w.k = nuklid(6, 14);
        if(A.art === "c14p"){ w.p = wahl([90, 80, 70, 60, 45, 30, 20, 12, 5]); A.geg = [["N : N₀", w.p / 100, "%"], ["T", w.T, "a"]]; A.si = Math.log(100 / w.p) / w.lam; }
        else { w.A0 = 0.25; w.A = wahl([0.22, 0.2, 0.15, 0.12, 0.1, 0.08, 0.05]); A.geg = [["A₀", w.A0, "Bq"], ["A", w.A, "Bq"], ["T", w.T, "a"]]; A.si = Math.log(w.A0 / w.A) / w.lam; }
        A.ges = ["t", "a"];
      }
    }
    if(!A.zaehl) A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    A.ctx = A.art;
    return A;
  }
  function wegZeilen(A){
    var w = A.w;
    switch(A.art){
      case "N": return ["N = A − Z", "N = " + w.a + " − " + w.z + " = " + w.n];
      case "e": return ["e⁻ = Z", "e⁻ = " + w.z];
      case "A": return ["A = Z + N", "A = " + w.z + " + " + w.n + " = " + w.a];
      case "zA": case "zZ": return [w.typ === "a" ? "α: A′ = A − 4, Z′ = Z − 2" : "β⁻: A′ = A, Z′ = Z + 1", kern(w.z, w.a) + " → " + kern(w.z2, w.a2) + (w.typ === "a" ? " + ⁴₂He" : " + e⁻")];
      case "hm": return ["m = m₀ · (1/2)^(t : T)", "t : T = " + w.h + " → m = " + G(w.m0, "g", 3) + " · (1/2)^" + w.h + " = " + G(w.m, A.ges[1], 3)];
      case "ht": return ["(1/2)^(t : T) = " + w.b, "t : T = " + w.h + " → t = " + w.h + " · " + G(w.T, w.e, 2) + " = " + G(w.t, w.e, 2)];
      case "ak": return ["A = A₀ · (1/2)^(t : T)", "t : T = " + w.h + " → A = " + G(w.A0, "Bq", 0) + " · (1/2)^" + w.h + " = " + G(w.A, "Bq", 1)];
      case "lam": return ["λ = ln 2 : T", "λ = " + zahl(LN2, 4) + " : " + G(w.T, w.e, 2) + " = " + GS(A.si, A.ges[1], 3)];
      case "ez": return ["A = A₀ · e^(−λ · t),  λ = ln 2 : T", "λ · t = ln 2 · (t : T) = " + zahl(LN2, 4) + " · " + zahl(w.f, 2) + " = " + zahl(LN2 * w.f, 3) + " → A = " + G(w.A0, "Bq", 0) + " · e^(−" + zahl(LN2 * w.f, 3) + ") = " + GS(A.si, "Bq", 3)];
      case "tt": return ["t = ln(A₀ : A) : λ = T · ln(A₀ : A) : ln 2", "t = " + G(w.T, w.e, 2) + " · ln(" + zahl(w.A0 / w.A, 3) + ") : " + zahl(LN2, 4) + " = " + GS(A.si, w.e, 3)];
      case "c14p": return ["t = T · ln(N₀ : N) : ln 2", "t = 5730 a · ln(100 : " + w.p + ") : " + zahl(LN2, 4) + " = " + GS(A.si, "a", 3)];
      case "c14a": return ["t = T · ln(A₀ : A) : ln 2", "t = 5730 a · ln(" + zahl(w.A0, 2) + " : " + zahl(w.A, 2) + ") : " + zahl(LN2, 4) + " = " + GS(A.si, "a", 3)];
      default: return ["H₂ = H₁ · (r₁ : r₂)²", "H₂ = " + G(w.H1, "µSv/h", 2) + " · (" + G(w.r1, "m", 2) + " : " + G(w.r2, "m", 2) + ")² = " + G(w.H2, "µSv/h", 3)];
    }
  }
  function checkA(A, ans){
    if(A.zaehl){
      var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
      var z = MS_GR.zahl(s, lang); if(isNaN(z)) return { ok: false, ungueltig: "zahl" };
      return { ok: Math.abs(z - A.si) < 1e-9 };
    }
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return A.zaehl ? String(A.si) : A.e5 ? GS(A.si, A.ges[1], 4) : G(A.si, A.ges[1], A.ges[1] === "µSv/h" ? 3 : 2); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 5 ? (A.art === "c14p" || A.art === "c14a" ? "f7" : "f6") : A.art === "ab" ? "f5" : "f3")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.atom", topics: ["kernphysik"], levels: [1, 2, 3, 4, 5],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Atom-Baukasten ----------
  var AT = { p: 6, n: 6, e: 6 }, MAX = { p: 20, n: 30, e: 20 };
  function atom(){
    var h = "", cx = 180, cy = 180, teile = [], i;
    for(i = 0; i < AT.p; i++) teile.push("p"); for(i = 0; i < AT.n; i++) teile.push("n");
    var mix = []; var pi = 0, ni = 0; for(i = 0; i < teile.length; i++){ if((i % 2 === 0 && pi < AT.p) || ni >= AT.n){ mix.push("p"); pi++; } else { mix.push("n"); ni++; } }
    var r0 = 7;
    mix.forEach(function(k, j){ var ang = j * 2.39996, rr = j ? r0 * 1.05 * Math.sqrt(j) : 0; h += '<circle cx="' + (cx + rr * Math.cos(ang)).toFixed(1) + '" cy="' + (cy + rr * Math.sin(ang)).toFixed(1) + '" r="' + r0 + '" class="' + (k === "p" ? "proton" : "neutron") + '"/>'; });
    var schalen = [2, 8, 8, 2], rest = AT.e, rad = [62, 98, 132, 164];
    for(var s = 0; s < 4; s++){
      var anz = Math.min(rest, schalen[s]); rest -= anz;
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad[s] + '" class="schale"/>';
      for(i = 0; i < anz; i++){ var a = 2 * Math.PI * i / schalen[s] - Math.PI / 2; h += '<circle cx="' + (cx + rad[s] * Math.cos(a)).toFixed(1) + '" cy="' + (cy + rad[s] * Math.sin(a)).toFixed(1) + '" r="6" class="elektron"/>'; }
    }
    $("aBild").innerHTML = '<svg viewBox="0 0 360 360" class="kreis" id="svgA" data-p="' + AT.p + '" data-n="' + AT.n + '" data-e="' + AT.e + '" role="img" aria-label="' + esc(t("a_h")) + '">' + h + "</svg>";
    ["p", "n", "e"].forEach(function(k){ $("v" + k).textContent = AT[k]; });
    var q = AT.p - AT.e, name = AT.p ? (EL[AT.p] ? nuklid(AT.p, AT.p + AT.n) : "Z = " + AT.p) : t("unbekannt_el");
    var ladung = q === 0 ? t("neutral") : (q > 0 ? t("ionP") : t("ionN")) + " (" + (q > 0 ? "+" : "−") + Math.abs(q) + ")";
    $("aWerte").innerHTML = '<p class="gross"><b id="aName">' + esc(name) + "</b>" + (AT.p && EL[AT.p] ? ' <span class="kern" dir="ltr">' + esc(kern(AT.p, AT.p + AT.n)) + "</span>" : "") + "</p>" +
      '<p><bdi dir="ltr">' + esc(t("ordnungszahl") + ": Z = " + AT.p + " · " + t("massenzahl") + ": A = Z + N = " + AT.p + " + " + AT.n + " = " + (AT.p + AT.n)) + '</bdi></p><p id="aLadung">' + esc(t("ladung") + ": " + ladung) + '</p><p class="muted">' + esc(t("isotop")) + "</p>";
  }

  // ---------- Erklärung 2: Zerfall ----------
  var ZF = { i: 0, x: 0 }, STOFFE = [[53, 131, 8, "d"], [55, 137, 30, "a"], [6, 14, 5730, "a"], [86, 222, 3.8, "d"]];
  var REIHE = (function(){ var a = [], s = 7; for(var i = 0; i < 100; i++) a.push(i); for(i = 99; i > 0; i--){ s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; })();
  function zerfall(){
    var st = STOFFE[ZF.i], T = st[2], e = st[3], x = ZF.x, rest = Math.round(100 * Math.pow(0.5, x)), weg = {};
    REIHE.slice(0, 100 - rest).forEach(function(k){ weg[k] = 1; });
    var d = "", h = "";
    for(var k = 0; k < 100; k++) d += '<circle cx="' + (14 + (k % 10) * 22) + '" cy="' + (14 + Math.floor(k / 10) * 22) + '" r="8" class="' + (weg[k] ? "zerf" : "aktiv") + '"/>';
    // Kurve N(t) von 0 bis 5 T
    var X0 = 250, X1 = 590, Y0 = 210, Y1 = 14, p = "";
    for(var i = 0; i <= 100; i++){ var u = 5 * i / 100; p += (i ? " L" : "M") + (X0 + (X1 - X0) * u / 5).toFixed(1) + " " + (Y0 - (Y0 - Y1) * Math.pow(0.5, u)).toFixed(1); }
    h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="currentColor" opacity=".5"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="currentColor" opacity=".5"/>';
    for(i = 1; i <= 5; i++){ var xx = X0 + (X1 - X0) * i / 5; h += '<line x1="' + xx + '" y1="' + (Y0 - 4) + '" x2="' + xx + '" y2="' + (Y0 + 4) + '" stroke="currentColor"/><text x="' + xx + '" y="' + (Y0 + 18) + '" class="kt" text-anchor="middle">' + i + "T</text>"; }
    [100, 50, 25].forEach(function(v){ var yy = Y0 - (Y0 - Y1) * v / 100; h += '<text x="' + (X0 - 6) + '" y="' + (yy + 4) + '" class="kt" text-anchor="end">' + v + "</text>"; });
    h += '<path d="' + p + '" fill="none" stroke="#6d28d9" stroke-width="2.5"/><circle cx="' + (X0 + (X1 - X0) * x / 5).toFixed(1) + '" cy="' + (Y0 - (Y0 - Y1) * Math.pow(0.5, x)).toFixed(1) + '" r="7" fill="#dc2626"/>';
    $("zBild").innerHTML = '<svg viewBox="0 0 600 232" class="kreis" id="svgZ" data-rest="' + rest + '" role="img" aria-label="' + esc(t("z_h")) + '">' + d + h + "</svg>";
    $("vZ").textContent = G(sek(x * T, e), e, x * T < 10 ? 1 : 0) + " = " + zahl(x, 2) + " · T";
    $("zWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("halbw") + ": T = " + G(sek(T, e), e, 1) + " · N = N₀ · (1/2)^(t : T) = 100 · (1/2)^" + zahl(x, 2) + " ≈ " + rest) + '</bdi></p><p><b id="zRest">' + rest + " " + esc(t("uebrig")) + "</b></p>";
  }
  function stoffeListe(){ $("zStoff").innerHTML = STOFFE.map(function(s, i){ return '<option value="' + i + '"' + (i === ZF.i ? " selected" : "") + ">" + esc(nuklid(s[0], s[1])) + " (T = " + esc(G(sek(s[2], s[3]), s[3], 1)) + ")</option>"; }).join(""); }

  // ---------- Erklärung 3: Abschirmung ----------
  var WAND = "keine", STOPP = { keine: [0, 0, 0], papier: [1, 0, 0], alu: [1, 1, 0], blei: [1, 1, 2] };   // 0 durch, 1 gestoppt, 2 abgeschwächt
  function abschirmung(){
    var s = STOPP[WAND], h = '<circle cx="40" cy="100" r="22" class="quelle"/><text x="40" y="106" class="kt b" text-anchor="middle" fill="#ffffff">☢</text>', xw = 300;
    if(WAND !== "keine") h += '<rect x="' + (xw - (WAND === "blei" ? 14 : WAND === "alu" ? 8 : 3)) + '" y="20" width="' + (WAND === "blei" ? 28 : WAND === "alu" ? 16 : 6) + '" height="160" class="w-' + WAND + '"/>';
    [["α", "#dc2626", 50], ["β", "#2563eb", 100], ["γ", "#16a34a", 150]].forEach(function(r, i){
      var ende = s[i] === 1 ? xw - 16 : 560, y = r[2];
      h += '<path d="M66 ' + y + " L" + ende + " " + y + '" stroke="' + r[1] + '" stroke-width="' + (i === 2 ? 3 : 4) + '"' + (i === 2 ? ' stroke-dasharray="10 6"' : "") + ' marker-end="url(#pf' + i + ')"/>';
      if(s[i] === 2) h += '<path d="M' + (xw + 16) + " " + y + " L560 " + y + '" stroke="' + r[1] + '" stroke-width="1.2" stroke-dasharray="4 8"/>';
      h += '<text x="80" y="' + (y - 8) + '" class="kt b" fill="' + r[1] + '">' + r[0] + "</text>";
    });
    var defs = ["#dc2626", "#2563eb", "#16a34a"].map(function(c, i){ return '<marker id="pf' + i + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="' + c + '"/></marker>'; }).join("");
    $("sBild").innerHTML = '<svg viewBox="0 0 600 200" class="kreis" id="svgS" data-wand="' + WAND + '" role="img" aria-label="' + esc(t("s_h")) + '"><defs>' + defs + "</defs>" + h + "</svg>";
    $("sWerte").innerHTML = ["α", "β", "γ"].map(function(n, i){ return '<p><b>' + n + ":</b> " + esc(t(s[i] === 1 ? "gestoppt" : s[i] === 2 ? "geschwaecht" : "durch")) + "</p>"; }).join("");
    document.querySelectorAll("#sWand button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.w === WAND)); b.textContent = t(b.dataset.w); });
  }

  // ---------- Erklärung 4: Zerfallsgesetz und C14-Methode ----------
  var C14P = 50;
  function c14(){
    var q = C14P / 100, lam = LN2 / T14, alter = Math.log(1 / q) / lam;
    var X0 = 50, X1 = 590, Y0 = 200, Y1 = 14, tmax = 6 * T14, ax = function(tt){ return X0 + (X1 - X0) * tt / tmax; }, ay = function(v){ return Y0 - (Y0 - Y1) * v; }, p = "", h = "";
    for(var i = 0; i <= 120; i++){ var tt = tmax * i / 120; p += (i ? " L" : "M") + ax(tt).toFixed(1) + " " + ay(Math.exp(-lam * tt)).toFixed(1); }
    h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="currentColor" opacity=".5"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="currentColor" opacity=".5"/>';
    [0, 10000, 20000, 30000].forEach(function(tt){ h += '<text x="' + ax(tt) + '" y="' + (Y0 + 16) + '" class="kt" text-anchor="middle">' + esc(zahl(tt, 0)) + "</text>"; });
    [100, 50, 25].forEach(function(v){ h += '<text x="' + (X0 - 6) + '" y="' + (ay(v / 100) + 4) + '" class="kt" text-anchor="end">' + v + " %</text>"; });
    for(i = 1; i <= 5; i++) h += '<line x1="' + ax(i * T14) + '" y1="' + ay(Math.pow(0.5, i)) + '" x2="' + ax(i * T14) + '" y2="' + Y0 + '" stroke="currentColor" opacity=".18" stroke-dasharray="3 4"/>';
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" class="kt" text-anchor="end">t in a</text>';
    var xa = Math.min(ax(alter), X1);
    h += '<path d="' + p + '" fill="none" stroke="#6d28d9" stroke-width="2.5"/><line x1="' + xa.toFixed(1) + '" y1="' + ay(q).toFixed(1) + '" x2="' + xa.toFixed(1) + '" y2="' + Y0 + '" stroke="#dc2626" stroke-dasharray="5 4"/><circle cx="' + xa.toFixed(1) + '" cy="' + ay(q).toFixed(1) + '" r="7" fill="#dc2626"/>';
    $("cBild").innerHTML = '<svg viewBox="0 0 600 240" class="kreis" id="svgC" data-alter="' + Math.round(alter) + '" role="img" aria-label="' + esc(t("c_h")) + '">' + h + "</svg>";
    $("vC").textContent = C14P + " %";
    $("cWerte").innerHTML = '<p><bdi dir="ltr">' + esc("λ = ln 2 : T = " + zahl(LN2, 4) + " : 5730 a = " + GS(lam / JAHR, "1/a", 3)) + "</bdi></p>" +
      '<p><bdi dir="ltr">' + esc("N = N₀ · e^(−λ · t)  →  t = ln(N₀ : N) : λ = ln(100 : " + C14P + ") : " + GS(lam / JAHR, "1/a", 3)) + "</bdi></p>" +
      '<p class="gross"><b id="cAlter">' + esc(t("alter") + ": " + (C14P >= 100 ? "0 a" : t("etwa", { n: zahl(Math.round(alter / 10) * 10, 0) }))) + "</b></p>";
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false; var w = A.w;
    $("ctx").textContent = t("ctx")[A.ctx].split("{k}").join(w.k || "").split("{art}").join(w.typ ? t(w.typ === "a" ? "artA" : "artB") : "").split("{b}").join(w.b || "");
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(A.zaehl ? t("anzahl") : t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").placeholder = t(A.zaehl ? "eingabeZ" : "eingabe"); $("eingabe").setAttribute("aria-label", t(A.zaehl ? "eingabeZ" : "eingabe")); $("eingabe").inputMode = A.zaehl ? "numeric" : "text";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    if(TASK){ A = MS_TASK.erzeuge(TASK.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){ return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + wegZeilen(A).map(esc).join("<br>") + "</bdi>"; }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefe(){
    if(fertig) return;
    var Cc = checkA(A, $("eingabe").value), m = $("meldung");
    if(Cc.ungueltig){ m.className = "meldung schlecht"; m.textContent = Cc.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(A.zaehl && Cc.ungueltig === "zahl" ? "ganz" : Cc.ungueltig); return; }
    versuch++;
    if(Cc.ok){ m.className = "meldung gut"; m.textContent = t("richtig"); ende(true); return; }
    m.className = "meldung schlecht";
    if(Cc.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }
    if(versuch < 2){ m.textContent = t("falsch"); return; }
    m.textContent = t("falsch2"); ende(false);
  }
  function stand(){ $("stand").textContent = anzahl ? t("stand", { r: richtig, n: anzahl }) : ""; }
  function stufenKnoepfe(){ document.querySelectorAll("#stufen button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.s === stufe)); b.textContent = t("s" + b.dataset.s); }); }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "a_h", "a_intro", "z_h", "z_intro", "s_h", "s_intro", "c_h", "c_intro", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tp").textContent = t("protonen"); $("tn").textContent = t("neutronen"); $("te").textContent = t("elektronen"); $("tStoff").textContent = t("stoff"); $("tZeit").textContent = t("zeit"); $("tWand").textContent = t("wand"); $("tC").textContent = t("cRest");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); atom(); stoffeListe(); zerfall(); abschirmung(); c14();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    else { $("eingabe").placeholder = t("eingabe"); }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  document.querySelectorAll("[data-plus]").forEach(function(b){ b.addEventListener("click", function(){ var k = b.dataset.plus, d = +b.dataset.d; AT[k] = Math.max(0, Math.min(MAX[k], AT[k] + d)); atom(); }); });
  $("zStoff").addEventListener("change", function(){ ZF.i = +$("zStoff").value; zerfall(); });
  $("zT").addEventListener("input", function(){ ZF.x = +$("zT").value; zerfall(); });
  $("cP").addEventListener("input", function(){ C14P = +$("cP").value; c14(); });
  document.querySelectorAll("#sWand button").forEach(function(b){ b.addEventListener("click", function(){ WAND = b.dataset.w; abschirmung(); }); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.atom") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.atom") ? "ueben" : "erkl");
})();
