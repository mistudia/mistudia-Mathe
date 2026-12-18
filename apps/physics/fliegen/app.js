// ============================================================
// physik/fliegen/app.js – Kachel „Fliegen – Auftrieb an Flügel und Foil“ (miStudia Physik, 17.12.2026, Wunsch Markus:
//   „Auftrieb an Flugzeugen oder Foilboards anschaulich/animiert erklären“)
// Erklärung 1: Flügelprofil (gewölbt, NACA 4412) im Windkanal – Anstellwinkel, Geschwindigkeit, Fläche, Luft/Wasser.
//   Strömung schematisch: oben schneller (Teilchen laufen schneller), Abwind hinter dem Flügel, Druckfelder, Kraftpfeile;
//   ab etwa 15° Strömungsabriss (Wirbel, c_A fällt). F_A = ½ · ρ · v² · A · c_A, c_A ≈ 0,25 + 0,1 · α (vereinfacht).
//   Kein „Gleiche-Laufzeit“-Mythos – der wird ausdrücklich als Irrtum erklärt.
// Erklärung 2: Foilboard, Segelflugzeug, Verkehrsflugzeug – Geschwindigkeit, Masse; hebt ab, sobald F_A ≥ F_G.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.fliegen, Thema druck-auftrieb:
//   Stufe 1 Auftriebskraft · 2 nötige Flügelfläche · 3 Abhebegeschwindigkeit (Luft) · 4 Foil im Wasser
// ============================================================
(function(){
  "use strict";
  var PD = window.PFL, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var RHO = { luft: 1.2, wasser: 1000 }, GG = 9.81;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function zahl(x, st){ var p = Math.pow(10, st == null ? 2 : st), s = String(Math.round(x * p) / p); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function sym(s){ return String(s).replace("F_A", t("symF")).replace("c_A", t("symC")); }
  function sub(s){ return esc(s).replace(/([Fc])_([ALz])/g, "$1<sub>$2</sub>"); }
  function svgSub(s){ return esc(s).replace(/([Fc])_([ALz])/g, '$1<tspan baseline-shift="sub" font-size="75%">$2</tspan>'); }   // in SVG kein <sub>
  function kraft(F){ return Math.abs(F) >= 10000 ? G(F, "kN", 1) : G(F, "N", 0); }
  // c_A eines gewölbten Profils (vereinfacht): linear bis 15°, danach Abriss
  function cA(a){ if(a <= 15) return 0.25 + 0.1 * a; return Math.max(0.75, 1.75 - 0.16 * (a - 15)); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = "fa"; w.rho = 1.2; w.v = wahl([20, 25, 30, 35, 40]); w.A = wahl([10, 12, 15, 18]); w.c = wahl([0.6, 0.8, 1, 1.2]);
      w.F = 0.5 * w.rho * w.v * w.v * w.A * w.c;
      A.geg = [["ρ", w.rho, "kg/m³"], ["v", w.v, "m/s"], ["A", w.A, "m²"], ["c_A", w.c, ""]]; A.ges = ["F_A", w.F >= 10000 ? "kN" : "N"]; A.si = w.F;
    } else if(lv === 2){
      A.art = "flA"; w.rho = 1.2; w.m = wahl([300, 400, 500, 600]); w.v = wahl([25, 30, 35]); w.c = wahl([1, 1.2]);
      w.A = 2 * w.m * GG / (w.rho * w.v * w.v * w.c);
      A.geg = [["m", w.m, "kg"], ["v", w.v, "m/s"], ["ρ", w.rho, "kg/m³"], ["c_A", w.c, ""], ["g", GG, "m/s²"]]; A.ges = ["A", "m²"]; A.si = w.A;
    } else if(lv === 3){
      A.art = "vmin"; w.rho = 1.2; w.m = wahl([400, 500, 600, 800]); w.A = wahl([12, 14, 16, 20]); w.c = wahl([1, 1.2, 1.4]);
      w.v = Math.sqrt(2 * w.m * GG / (w.rho * w.A * w.c));
      A.geg = [["m", w.m, "kg"], ["A", w.A, "m²"], ["ρ", w.rho, "kg/m³"], ["c_A", w.c, ""], ["g", GG, "m/s²"]]; A.ges = ["v", "km/h"]; A.si = w.v;
    } else {
      A.art = "foil"; w.rho = 1000; w.m = wahl([60, 70, 80, 90, 100]); w.A = wahl([800, 1000, 1200, 1500]) * 1e-4; w.c = wahl([0.6, 0.8, 1]);
      w.v = Math.sqrt(2 * w.m * GG / (w.rho * w.A * w.c));
      A.geg = [["m", w.m, "kg"], ["A", w.A, "cm²"], ["ρ", w.rho, "kg/m³"], ["c_A", w.c, ""], ["g", GG, "m/s²"]]; A.ges = ["v", "km/h"]; A.si = w.v;
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gz(x){ return x[2] ? G(x[1], x[2], 4) : zahl(x[1], 2); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gz(A.geg[i]); return ""; }
  function ergebnis(A){ return A.ges[1] === "km/h" ? G(A.si, "km/h", 1) : A.ges[1] === "m²" ? G(A.si, "m²", 1) : kraft(A.si); }
  function wegZeilen(A){
    var w = A.w, e = ergebnis(A);
    if(A.art === "fa") return [sym("F_A = ½ · ρ · v² · A · c_A"), sym("F_A = ½ · ") + geg(A, "ρ") + " · (" + geg(A, "v") + ")² · " + geg(A, "A") + " · " + geg(A, "c_A") + " = " + e];
    if(A.art === "flA") return [sym("F_A = F_G → ½ · ρ · v² · A · c_A = m · g → A = 2 · m · g : (ρ · v² · c_A)"),
      "A = 2 · " + geg(A, "m") + " · " + geg(A, "g") + " : (" + geg(A, "ρ") + " · (" + geg(A, "v") + ")² · " + geg(A, "c_A") + ") = " + e];
    return [sym("F_A = F_G → v = √(2 · m · g : (ρ · A · c_A))"),
      "v = √(2 · " + geg(A, "m") + " · " + geg(A, "g") + " : (" + geg(A, "ρ") + " · " + G(w.A, "m²", 4) + " · " + geg(A, "c_A") + ")) = " + G(w.v, "m/s", 2) + " = " + e];
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : "f5")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.fliegen", topics: ["druck-auftrieb"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "druck-auftrieb"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Flügel im Windkanal ----------
  var W = { a: 6, v: 100, A: 15, med: "luft", raf: 0, t: 0, last: 0, teile: null };
  var CX = 300, CY = 175, CH = 250, SW = 600, SH = 340;
  function profil(){   // NACA 4412 → Punkte (Bildschirm), oben und unten getrennt
    var m = 0.04, p = 0.4, th = 0.12, ra = W.a * Math.PI / 180, ca = Math.cos(ra), sa = Math.sin(ra), up = [], lo = [];
    for(var i = 0; i <= 40; i++){
      var x = (1 - Math.cos(Math.PI * i / 40)) / 2;
      var yc = x < p ? m / (p * p) * (2 * p * x - x * x) : m / ((1 - p) * (1 - p)) * (1 - 2 * p + 2 * p * x - x * x);
      var dy = x < p ? 2 * m / (p * p) * (p - x) : 2 * m / ((1 - p) * (1 - p)) * (p - x), te = Math.atan(dy);
      var yt = th / 0.2 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x);
      [[x - yt * Math.sin(te), yc + yt * Math.cos(te), up], [x + yt * Math.sin(te), yc - yt * Math.cos(te), lo]].forEach(function(q){
        var u = (q[0] - 0.35) * CH, ww = q[1] * CH;   // Drehpunkt bei 35 % der Sehne
        q[2].push([CX + u * ca + ww * sa, CY - (-u * sa + ww * ca)]);
      });
    }
    return { up: up, lo: lo };
  }
  function huelle(P){   // obere und untere Kontur als Funktion von x (Bildschirm)
    var pts = P.up.concat(P.lo), x0 = Infinity, x1 = -Infinity;
    pts.forEach(function(q){ x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); });
    var n = 80, top = [], bot = [];
    for(var i = 0; i <= n; i++){ top.push(Infinity); bot.push(-Infinity); }
    function rein(a, b){ var st = Math.max(2, Math.ceil(Math.abs(b[0] - a[0]) / ((x1 - x0) / n))); for(var s = 0; s <= st; s++){ var x = a[0] + (b[0] - a[0]) * s / st, y = a[1] + (b[1] - a[1]) * s / st, k = Math.round((x - x0) / (x1 - x0) * n); if(k >= 0 && k <= n){ top[k] = Math.min(top[k], y); bot[k] = Math.max(bot[k], y); } } }
    for(var j = 1; j < P.up.length; j++){ rein(P.up[j - 1], P.up[j]); rein(P.lo[j - 1], P.lo[j]); }
    for(var k = 0; k <= n; k++){ if(!isFinite(top[k])){ top[k] = top[k - 1] || CY; bot[k] = bot[k - 1] || CY; } }
    return { x0: x0, x1: x1, n: n, top: top, bot: bot, yTE: P.up[P.up.length - 1][1] };
  }
  function interp(Hh, arr, x){ var f = (x - Hh.x0) / (Hh.x1 - Hh.x0) * Hh.n, i = Math.max(0, Math.min(Hh.n - 1, Math.floor(f))), r = Math.max(0, Math.min(1, f - i)); return arr[i] * (1 - r) + arr[i + 1] * r; }
  var ZEILEN = [-150, -118, -90, -66, -46, -30, -18, 18, 32, 50, 72, 98, 128];
  function linieY(Hh, d, x, c, abriss){
    var oben = d < 0, infl = Math.exp(-Math.abs(d) / 80), base;
    var surf = oben ? Hh.top : Hh.bot;
    if(x < Hh.x0){ base = (interp(Hh, surf, Hh.x0) - CY) * Math.exp(-Math.pow((Hh.x0 - x) / 55, 2)) - c * 9 * Math.exp(-Math.pow((Hh.x0 - x) / 110, 2)) * (1 - Math.exp(-(Hh.x0 - x) / 25)); }
    else if(x > Hh.x1){ var bTE = oben && abriss ? Math.min(Hh.yTE, interp(Hh, surf, Hh.x0 + 0.3 * (Hh.x1 - Hh.x0))) - CY : Hh.yTE - CY; base = bTE * Math.exp(-(x - Hh.x1) / 140); }
    else { base = interp(Hh, surf, x) - CY; if(oben && abriss){ var xm = Hh.x0 + 0.3 * (Hh.x1 - Hh.x0); if(x > xm) base = Math.min(base, interp(Hh, surf, xm) - CY); } }
    var down = x > Hh.x0 ? c * 38 * (1 - Math.exp(-(x - Hh.x0) / 170)) * Math.exp(-Math.abs(d) / 170) : 0;
    return CY + d + infl * base + down;
  }
  function tempoFaktor(Hh, d, x, c){ var b = Math.exp(-Math.pow((x - (Hh.x0 + Hh.x1) / 2) / (CH * 0.65), 2)) * Math.exp(-Math.abs(d) / 80); return d < 0 ? 1 + 0.55 * c * b : Math.max(0.45, 1 - 0.3 * c * b); }
  function windBild(dt){
    var P = profil(), Hh = huelle(P), abriss = W.a > 15, c = cA(W.a), h = "";
    var gu = W.med === "wasser";
    h += '<defs><radialGradient id="flU"><stop offset="0" stop-color="#2563eb" stop-opacity=".55"/><stop offset="1" stop-color="#2563eb" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="flD"><stop offset="0" stop-color="#dc2626" stop-opacity=".45"/><stop offset="1" stop-color="#dc2626" stop-opacity="0"/></radialGradient>' +
      '<marker id="flP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
    h += '<rect x="0" y="0" width="' + SW + '" height="' + SH + '" class="' + (gu ? "fl-wasser" : "fl-luft") + '"/>';
    var st = Math.max(0, c) / 1.75;
    if(c > 0){ h += '<ellipse cx="' + (CX - 10) + '" cy="' + (CY - 45) + '" rx="' + (150) + '" ry="' + (40 + 30 * st) + '" fill="url(#flU)" opacity="' + (0.25 + 0.75 * st).toFixed(2) + '"/>';
      h += '<ellipse cx="' + (CX - 10) + '" cy="' + (CY + 40) + '" rx="140" ry="' + (30 + 20 * st) + '" fill="url(#flD)" opacity="' + (0.25 + 0.6 * st).toFixed(2) + '"/>'; }
    // Stromlinien
    ZEILEN.forEach(function(d){ var pth = ""; for(var x = 0; x <= SW; x += 10){ var y = linieY(Hh, d, x, c, abriss); if(abriss && d < 0 && d > -50 && x > Hh.x0 + 0.3 * (Hh.x1 - Hh.x0)) y += Math.sin(x / 13 + W.t * 6 + d) * 4; pth += (x ? " L" : "M") + x + " " + y.toFixed(1); } h += '<path d="' + pth + '" class="fl-linie"/>'; });
    // Teilchen: oben schneller, unten langsamer
    if(!W.teile){ W.teile = []; ZEILEN.forEach(function(d){ for(var k = 0; k < 7; k++) W.teile.push({ d: d, x: k * SW / 7 + Math.random() * 20 }); }); }
    var vBasis = 60 + 1.1 * Math.min(W.v, gu ? 40 : 300) * (gu ? 4 : 1);
    W.teile.forEach(function(q){
      q.x += vBasis * tempoFaktor(Hh, q.d, q.x, abriss && q.d < 0 && q.d > -50 ? 0.2 : c) * dt; if(q.x > SW) q.x -= SW;
      var y = linieY(Hh, q.d, q.x, c, abriss); if(abriss && q.d < 0 && q.d > -50 && q.x > Hh.x0 + 0.3 * (Hh.x1 - Hh.x0)) y += Math.sin(q.x / 13 + W.t * 6 + q.d) * 4;
      h += '<circle cx="' + q.x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3" class="' + (q.d < 0 ? "fl-teil-o" : "fl-teil-u") + '"/>';
    });
    // Wirbel beim Strömungsabriss
    if(abriss){ for(var k = 0; k < 3; k++){ var vx = Hh.x0 + (0.55 + 0.22 * k) * (Hh.x1 - Hh.x0) + 30 * k, vy = interp(Hh, Hh.top, Math.min(Hh.x1, vx)) - 18 - 6 * k, rr = 11 + 3 * k, ph = W.t * 5 + k;
      h += '<path d="M' + (vx + rr * Math.cos(ph)).toFixed(1) + " " + (vy + rr * Math.sin(ph)).toFixed(1) + " A" + rr + " " + rr + " 0 1 1 " + (vx + rr * Math.cos(ph + 4.5)).toFixed(1) + " " + (vy + rr * Math.sin(ph + 4.5)).toFixed(1) + '" class="fl-wirbel"/>'; } }
    // Flügel
    var poly = P.up.map(function(q){ return q[0].toFixed(1) + "," + q[1].toFixed(1); }).concat(P.lo.slice().reverse().map(function(q){ return q[0].toFixed(1) + "," + q[1].toFixed(1); })).join(" ");
    h += '<polygon points="' + poly + '" class="fl-fluegel"/>';
    // Kräfte: Auftrieb senkrecht zur Anströmung, Widerstand in Strömungsrichtung
    var ax = CX - 20, ay = CY - 6, lA = 18 + 78 * c / 1.75, cw = 0.02 + 0.0009 * W.a * W.a + (abriss ? 0.25 : 0), lW = 10 + 120 * cw;
    if(Math.abs(c) > 0.02) h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + (ay - (c > 0 ? 1 : -1) * Math.abs(lA)).toFixed(1) + '" class="fl-fa" marker-end="url(#flP)"/>' +
      '<text x="' + (ax + 10) + '" y="' + (ay - Math.abs(lA) * (c > 0 ? 1 : -1) + (c > 0 ? 14 : -4)).toFixed(1) + '" class="kt b fl-fat">' + svgSub(t("symF")) + "</text>";
    h += '<line x1="' + (ax + 8) + '" y1="' + (ay + 6) + '" x2="' + (ax + 8 + lW).toFixed(1) + '" y2="' + (ay + 6) + '" class="fl-fw" marker-end="url(#flP)"/>';
    // Beschriftung
    if(c > 0.05){ h += '<text x="20" y="28" class="kt fl-blau">− ' + esc(t("oben")) + "</text>" + '<text x="20" y="' + (SH - 14) + '" class="kt fl-rot">+ ' + esc(t("unten")) + "</text>"; }
    h += '<text x="' + (SW - 12) + '" y="' + (SH - 14) + '" class="kt" text-anchor="end">↘ ' + esc(t("abwind")) + "</text>";
    h += '<text x="' + (SW - 12) + '" y="28" class="kt b" text-anchor="end">α = ' + W.a + "°</text>";
    $("wBild").innerHTML = '<svg viewBox="0 0 ' + SW + " " + SH + '" class="kreis fl-wind" role="img" aria-label="' + esc(t("a_h")) + '" data-abriss="' + (abriss ? 1 : 0) + '">' + h + "</svg>";
  }
  function windWerte(){
    var gu = W.med === "wasser", rho = RHO[W.med], v = W.v / 3.6, c = cA(W.a), F = 0.5 * rho * v * v * W.A * c;
    $("vWa").textContent = W.a + "°"; $("vWv").textContent = G(v, "km/h", 0); $("vWA").textContent = gu ? G(W.A, "cm²", 0) : G(W.A, "m²", 0);
    $("wWerte").innerHTML = '<p><bdi dir="ltr"><b>' + esc(t("cA")) + ":</b> " + sub(t("symC")) + " ≈ " + zahl(c, 2) + "</bdi></p>" +
      '<p><bdi dir="ltr"><b>' + esc(t("auftrieb")) + ":</b> " + sub(t("symF")) + " = ½ · " + esc(G(rho, "kg/m³", 4)) + " · (" + esc(G(v, "m/s", 1)) + ")² · " + esc(G(W.A, "m²", 3)) + " · " + zahl(c, 2) + " = <b id=\"wF\">" + esc(kraft(F)) + "</b></bdi></p>" +
      (W.a > 15 ? '<p class="warn" id="wText">' + esc(t("abriss")) + "</p>" : W.a < 0 ? '<p class="muted" id="wText">' + esc(t("negativ")) + "</p>" : "") +
      '<p class="muted">' + esc(t("modell")) + "</p>";
  }
  function setMedium(m){
    W.med = m; var gu = m === "wasser";
    var r = $("wA"); if(gu){ r.min = 0.03; r.max = 0.3; r.step = 0.01; W.A = 0.12; } else { r.min = 5; r.max = 130; r.step = 1; W.A = 15; } r.value = W.A;
    var s = $("wV"); if(gu){ s.max = 40; W.v = Math.min(W.v, 15); } else { s.max = 300; if(W.v < 40) W.v = 100; } s.value = W.v;
    document.querySelectorAll("#wMed button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.m === m)); });
    W.teile = null; windWerte();
  }

  // ---------- Erklärung 2: Abheben ----------
  var VOR = { foil: { m: 80, A: 0.12, c: 0.8, rho: 1000, vmax: 30, mmin: 40, mmax: 120 }, seg: { m: 400, A: 15, c: 1.2, rho: 1.2, vmax: 140, mmin: 250, mmax: 600 }, jet: { m: 70000, A: 122.6, c: 1.5, rho: 1.2, vmax: 350, mmin: 45000, mmax: 79000 } };
  var S = { art: "foil", v: 10, m: 80, h: 0, x: 0 };
  function vStart(){ var p = VOR[S.art]; return Math.sqrt(2 * S.m * GG / (p.rho * p.A * p.c)); }
  function startWerte(){
    var p = VOR[S.art], v = S.v / 3.6, F = 0.5 * p.rho * v * v * p.A * p.c, FG = S.m * GG, ab = F >= FG;
    $("vSv").textContent = G(v, "km/h", 0); $("vSm").textContent = S.m >= 1000 ? G(S.m, "t", 1) : G(S.m, "kg", 0);
    var bal = function(x){ return Math.min(100, 100 * x / Math.max(F, FG, 1)).toFixed(1); };
    $("sWerte").innerHTML = '<div class="fl-balken"><span>' + sub(t("symF")) + '</span><i style="width:' + bal(F) + '%" class="fl-bA"></i><b id="sFA">' + esc(kraft(F)) + '</b></div>' +
      '<div class="fl-balken"><span>F<sub>G</sub></span><i style="width:' + bal(FG) + '%" class="fl-bG"></i><b>' + esc(kraft(FG)) + "</b></div>" +
      '<p><bdi dir="ltr"><b>' + esc(t("vStart")) + ":</b> v = √(2 · m · g : (ρ · A · " + sub(t("symC")) + ")) = <b id=\"sV\">" + esc(G(vStart(), "km/h", 0)) + "</b>  (ρ = " + esc(G(p.rho, "kg/m³", 4)) + ", A = " + esc(p.A < 1 ? G(p.A, "cm²", 0) : G(p.A, "m²", 1)) + ", " + sub(t("symC")) + " = " + zahl(p.c, 1) + ")</bdi></p>" +
      '<p class="' + (ab ? "res-ja" : "muted") + '" id="sText">' + esc(t(ab ? "hebtAb" : "zuLangsam")) + "</p>" +
      (S.art === "seg" ? "" : '<p class="muted">' + esc(t(S.art === "foil" ? "foilHin" : "klappen")) + "</p>");
    $("sBild").setAttribute("data-ab", ab ? "1" : "0");
  }
  function startBild(dt){
    var p = VOR[S.art], v = S.v / 3.6, F = 0.5 * p.rho * v * v * p.A * p.c, FG = S.m * GG, ziel = F >= FG ? Math.min(1, 0.35 + (F / FG - 1) * 2) : 0;
    S.h += (ziel - S.h) * Math.min(1, dt * 2.5); S.x = (S.x + S.v * dt * (S.art === "foil" ? 9 : 1.6)) % 60;
    var Wd = 600, Hd = 240, h = "";
    if(S.art === "foil"){
      var wy = 150, hb = 10 + 70 * S.h;   // Brett über dem Wasser
      h += '<rect x="0" y="0" width="' + Wd + '" height="' + wy + '" class="fl-himmel"/><rect x="0" y="' + wy + '" width="' + Wd + '" height="' + (Hd - wy) + '" class="fl-see"/>';
      for(var i = -1; i < 12; i++){ var wx = i * 60 - S.x; h += '<path d="M' + wx + " " + wy + " q15 -5 30 0 t30 0" + '" class="fl-welle"/>'; }
      var by = wy - hb, bx = 300;
      h += '<line x1="' + bx + '" y1="' + (by + 4) + '" x2="' + bx + '" y2="' + (by + 86) + '" class="fl-mast"/>';
      h += '<path d="M' + (bx - 34) + " " + (by + 86) + " q34 -8 68 0 q-34 6 -68 0z" + '" class="fl-fluegel"/>';
      h += '<rect x="' + (bx - 60) + '" y="' + (by - 4) + '" width="120" height="9" rx="4" class="fl-brett"/>';
      h += '<g transform="translate(' + (bx - 6) + " " + (by - 4) + ')" class="fl-person"><line x1="0" y1="0" x2="8" y2="-22"/><line x1="16" y1="0" x2="8" y2="-22"/><line x1="8" y1="-22" x2="8" y2="-46"/><line x1="8" y1="-40" x2="-8" y2="-30"/><line x1="8" y1="-40" x2="24" y2="-30"/><circle cx="8" cy="-53" r="7"/></g>';
    } else {
      var gy = 200, hy = 10 + 120 * S.h, px = 300, py = gy - hy, gr = S.art === "jet" ? 1.25 : 1;
      h += '<rect x="0" y="0" width="' + Wd + '" height="' + gy + '" class="fl-himmel"/><rect x="0" y="' + gy + '" width="' + Wd + '" height="' + (Hd - gy) + '" class="fl-boden"/>';
      for(var j = -1; j < 12; j++){ h += '<rect x="' + (j * 60 - S.x * 2).toFixed(1) + '" y="' + (gy + 16) + '" width="30" height="4" class="fl-strich"/>'; }
      var rot = -S.h * 8;
      h += '<g transform="translate(' + px + " " + py + ") rotate(" + rot.toFixed(1) + ") scale(" + gr + ')">' +
        (S.art === "jet" ? '<path d="M-90 0 q0 -12 20 -12 h120 q22 0 30 12 q-8 8 -30 8 h-120 q-20 0 -20 -8z" class="fl-rumpf"/><path d="M-10 -2 l-30 -26 h14 l40 26z" class="fl-fluegel"/><path d="M-80 -8 l-12 -22 h10 l18 20z" class="fl-fluegel"/>'
          : '<path d="M-70 0 q0 -8 14 -8 h80 q16 0 22 8 q-6 6 -22 6 h-80 q-14 0 -14 -6z" class="fl-rumpf"/><path d="M-6 -4 l-120 -10 h-6 l0 6 l126 8z" class="fl-fluegel"/><path d="M6 -4 l120 -10 h6 l0 6 l-126 8z" class="fl-fluegel"/><path d="M-62 -6 l-10 -18 h8 l14 16z" class="fl-fluegel"/>') +
        "</g>";
      if(S.h < 0.05) h += '<circle cx="' + (px - 30 * gr) + '" cy="' + (gy - 4) + '" r="4" class="fl-rad"/><circle cx="' + (px + 20 * gr) + '" cy="' + (gy - 4) + '" r="4" class="fl-rad"/>';
    }
    h += '<text x="14" y="26" class="kt b">' + esc(t(S.art)) + " · v = " + esc(G(S.v / 3.6, "km/h", 0)) + "</text>";
    var svg = $("sBild"); svg.innerHTML = h;
  }
  function setArt(a){
    S.art = a; var p = VOR[a]; S.m = p.m; S.h = 0;
    var sv = $("sV0"); sv.max = p.vmax; S.v = Math.round(p.vmax * 0.35); sv.value = S.v;
    var sm = $("sM"); sm.min = p.mmin; sm.max = p.mmax; sm.step = p.mmax > 10000 ? 1000 : p.mmax > 500 ? 10 : 1; sm.value = S.m;
    document.querySelectorAll("#sArt button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.a === a)); });
    startWerte();
  }
  function lauf(){
    cancelAnimationFrame(W.raf); W.last = performance.now();
    (function schritt(now){
      var dt = Math.min(0.05, (now - W.last) / 1000); W.last = now; W.t += dt;
      windBild(dt); startBild(dt);
      if(!document.hidden && !$("s_erkl").hidden) W.raf = requestAnimationFrame(schritt);
    })(W.last);
  }

  // ---------- Üben (wie die anderen Kacheln) ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + sub(sym(x[0])) + "</i> = " + esc(gz(x)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + sub(sym(A.ges[0])) + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    if(TASK){ A = MS_TASK.erzeuge(TASK.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){ return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + wegZeilen(A).map(sub).join("<br>") + "</bdi>"; }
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
    if(Cc.ungueltig){ m.className = "meldung schlecht"; m.textContent = Cc.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(Cc.ungueltig); return; }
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
    if(k === "erkl") lauf(); else cancelAnimationFrame(W.raf);
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "a_h", "a_intro", "mythos_h", "mythos", "b_h", "b_intro", "zeichen", "lehrplan", "x_h", "x_intro", "x1_h", "x1", "x2_h", "x2", "x3_h", "x3", "x_link_h", "x_link", "x_link_a"].forEach(function(k){ $(k).textContent = t(k); });
    ["f1", "f2", "f3", "f4", "f5"].forEach(function(k){ $(k).innerHTML = sub(t(k)); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tWa").textContent = t("winkel"); $("tWv").textContent = t("tempo"); $("tWA").textContent = t("flaeche"); $("tWm").textContent = t("medium");
    document.querySelectorAll("#wMed button").forEach(function(b){ b.textContent = t(b.dataset.m); });
    document.querySelectorAll("#sArt button").forEach(function(b){ b.textContent = t(b.dataset.a); });
    $("tSv").textContent = t("tempo"); $("tSm").textContent = t("masse");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); windWerte(); windBild(0); startWerte(); startBild(0);
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("wa").addEventListener("input", function(){ W.a = +$("wa").value; windWerte(); });
  $("wV").addEventListener("input", function(){ W.v = +$("wV").value; windWerte(); });
  $("wA").addEventListener("input", function(){ W.A = +$("wA").value; windWerte(); });
  document.querySelectorAll("#wMed button").forEach(function(b){ b.addEventListener("click", function(){ setMedium(b.dataset.m); }); });
  document.querySelectorAll("#sArt button").forEach(function(b){ b.addEventListener("click", function(){ setArt(b.dataset.a); }); });
  $("sV0").addEventListener("input", function(){ S.v = +$("sV0").value; startWerte(); });
  $("sM").addEventListener("input", function(){ S.m = +$("sM").value; startWerte(); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) lauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  setMedium("luft"); setArt("foil");
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.fliegen") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.fliegen") ? "ueben" : "erkl");
})();
