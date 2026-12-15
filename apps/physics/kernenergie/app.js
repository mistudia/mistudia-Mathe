// ============================================================
// physik/kernenergie/app.js – Kachel „Kernspaltung und Kernfusion“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Massendefekt und Bindungsenergie – Kern wählen; Masse der einzelnen Nukleonen gegen Kernmasse, Δm, E = Δm·c²,
//   Bindungsenergie je Nukleon; Kurve B/A über A mit Pfeilen für Fusion (links) und Spaltung (rechts).
// Erklärung 2: Kettenreaktion – Steuerstäbe-Regler bestimmt den Vermehrungsfaktor k (k = 2,5 · (1 − s)); Spaltungen je Generation
//   als Balken (logarithmisch), unterkritisch / kritisch / überkritisch.
// Erklärung 3: Reaktionen – Spaltung (2 Beispiele), Fusion (D-T, D-D), Sonne (4 ¹H → ⁴He): Massen vorher/nachher, Δm, Energie,
//   Energie je Kilogramm Brennstoff im Vergleich mit Steinkohle.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.kernenergie, Thema „kernphysik“:
//   Stufe 1 E = m·c² · 2 Massendefekt/Bindungsenergie · 3 Reaktionsgleichungen ergänzen (Anzahl) · 4 Kettenreaktion und Energie
// Massen in u (Atommassen, AME 2020 gerundet); Kernmasse = Atommasse − Z · mₑ.
// ============================================================
(function(){
  "use strict";
  var PD = window.PKE, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var LI = { de: 1, en: 2, es: 3, zh: 4, fr: 5, ru: 6, ar: 7, ja: 8, pt: 9, it: 10 };
  var MP = 1.007276467, MN = 1.008664916, ME = 0.000548580, U_KG = 1.66053906660e-27, U_MEV = 931.494, C = 299792458, MEV = 1.602176634e-13, H1 = 1.007825032;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function punkt(){ return ["en", "zh", "ja"].indexOf(lang) >= 0; }
  function komma(s){ return punkt() ? String(s) : String(s).replace(".", ","); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" }, TIEF = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  // Zahl schön: kleine/große Werte als Mantisse · 10ⁿ (so auch wieder eintippbar)
  function zahl(x, sig){
    if(x === 0) return "0"; sig = sig || 4;
    var a = Math.abs(x);
    if(a >= 1e5 || a < 1e-3){
      var e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e), r = +m.toPrecision(sig);
      if(Math.abs(r) >= 10){ r = r / 10; e++; }
      return komma(String(r)).replace("-", "−") + " · 10" + String(e).replace(/[-\d]/g, function(d){ return HOCH[d]; });
    }
    return komma(String(+x.toPrecision(sig))).replace("-", "−");
  }
  function G(si, e, sig){ var u = MS_GR.einheit(e); return zahl(si / u.f, sig) + " " + u.sym; }
  // Elemente (Symbol, Name in 10 Sprachen) – nur was vorkommt
  var EL = window.PKE_EL;
  function sym(z){ return EL[z] ? EL[z][0] : "?"; }
  function elName(z){ var e = EL[z]; return e ? e[LI[lang] || 1] : "?"; }
  function nuklid(z, a){ var n = elName(z); return (lang === "de" ? n.charAt(0).toUpperCase() + n.slice(1) : n) + "-" + a; }
  function kern(z, a, s){ return String(a).replace(/\d/g, function(d){ return HOCH[d]; }) + String(z).replace(/\d/g, function(d){ return TIEF[d]; }) + (s || sym(z)); }
  var NEU = "¹₀n", PROT = "¹₁p";
  // Kerne für Massendefekt: [Z, A, Atommasse in u]
  var KERNE = [[1, 2, 2.014101778], [2, 4, 4.002603254], [3, 7, 7.016003437], [6, 12, 12], [8, 16, 15.99491462], [26, 56, 55.934936], [36, 92, 91.926173], [56, 141, 140.914403], [82, 208, 207.976652], [92, 235, 235.043928], [92, 238, 238.050788]];
  function kernmasse(k){ return k[2] - k[0] * ME; }
  function defekt(k){ return k[0] * MP + (k[1] - k[0]) * MN - kernmasse(k); }
  // Kurve B/A (MeV) für die Grafik
  var KURVE = [[2, 1.11], [3, 2.57], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [24, 8.26], [28, 8.45], [32, 8.49], [40, 8.55], [56, 8.79], [62, 8.79], [80, 8.71], [92, 8.51], [100, 8.6], [120, 8.5], [141, 8.33], [160, 8.2], [180, 8.04], [208, 7.87], [235, 7.59], [238, 7.57]];

  // ---------- Aufgaben ----------
  // Spaltungen von U-235 (+n): [Z1, A1, Z2, A2, Neutronen]; Fusionen: [[Z,A]…links], [[Z,A]…rechts]
  var SPALT = [[56, 141, 36, 92, 3], [54, 140, 38, 94, 2], [55, 137, 37, 96, 3], [52, 134, 40, 100, 2], [56, 144, 36, 89, 3], [57, 147, 35, 87, 2]];
  var FUS = [[[1, 2], [1, 3], [2, 4], [0, 1]], [[1, 2], [1, 2], [2, 3], [0, 1]], [[1, 2], [1, 2], [1, 3], [1, 1]], [[1, 2], [2, 3], [2, 4], [1, 1]]];
  function teil(z, a){ return z === 0 && a === 1 ? NEU : z === 1 && a === 1 ? PROT : kern(z, a); }
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, x;
    if(lv === 1){
      A.art = wahl(["em", "em", "me", "um"]);
      if(A.art === "em"){ w.m = wahl([1, 2, 5, 10, 20, 50, 100, 250]) * wahl([1e-6, 1e-3]); A.geg = [["m", w.m, w.m < 1e-3 ? "mg" : "g"]]; A.ges = ["E", "J"]; A.si = w.m * C * C; }
      else if(A.art === "me"){ w.P = wahl([3.8e26, 3.85e26]); w.E = w.P; A.geg = [["E", w.E, "J"]]; A.ges = ["m", "kg"]; A.si = w.E / (C * C); }
      else { w.dm = wahl([0.0189, 0.0304, 0.1860, 0.0035, 0.0287, 0.5285, 0.2]) ; A.geg = [["Δm", w.dm * U_KG, "u"]]; A.ges = ["E", "MeV"]; A.si = w.dm * U_MEV * MEV; }
    } else if(lv === 2){
      x = wahl(KERNE.slice(1)); w.z = x[0]; w.a = x[1]; w.n = x[1] - x[0]; w.mk = kernmasse(x); w.dm = defekt(x); w.B = w.dm * U_MEV; w.k = nuklid(x[0], x[1]); w.kk = kern(x[0], x[1]);
      A.art = wahl(["dm", "B", "BA"]);
      A.geg = [["Z", w.z, ""], ["N", w.n, ""], ["m_K", w.mk * U_KG, "u"]];
      if(A.art === "dm"){ A.ges = ["Δm", "u"]; A.si = w.dm * U_KG; }
      else if(A.art === "B"){ A.ges = ["E_B", "MeV"]; A.si = w.B * MEV; }
      else { A.ges = ["E_B/A", "MeV"]; A.si = w.B / w.a * MEV; }
    } else if(lv === 3){
      A.zaehl = true;
      if(Math.random() < 0.6){
        x = wahl(SPALT); w.f = x; A.art = wahl(["sn", "sz", "sa"]);
        var re = [kern(x[0], x[1]), kern(x[2], x[3]), (x[4] > 1 ? x[4] + " " : "") + NEU];
        if(A.art === "sn"){ re[2] = "x " + NEU; A.si = x[4]; A.ges = ["x", ""]; }
        else if(A.art === "sz"){ re[1] = String(x[3]).replace(/\d/g, function(d){ return HOCH[d]; }) + "?" + sym(x[2]); A.si = x[2]; A.ges = ["Z", ""]; }
        else { re[1] = "?" + String(x[2]).replace(/\d/g, function(d){ return TIEF[d]; }) + sym(x[2]); A.si = x[3]; A.ges = ["A", ""]; }
        w.gl = kern(92, 235) + " + " + NEU + " → " + re.join(" + "); w.typ = "s";
      } else {
        x = wahl(FUS); A.art = wahl(["fz", "fa"]); var L = x.slice(0, 2), R = x.slice(2), lueck = Math.random() < 0.5 ? 0 : 1;
        var rs = R.map(function(p, i){ if(i !== lueck) return teil(p[0], p[1]); return A.art === "fz" ? String(p[1]).replace(/\d/g, function(d){ return HOCH[d]; }) + "?X" : "?" + String(p[0]).replace(/\d/g, function(d){ return TIEF[d]; }) + "X"; });
        w.gl = L.map(function(p){ return teil(p[0], p[1]); }).join(" + ") + " → " + rs.join(" + "); w.typ = "f";
        A.si = A.art === "fz" ? R[lueck][0] : R[lueck][1]; A.ges = [A.art === "fz" ? "Z" : "A", ""]; w.x = R[lueck];
      }
      A.geg = [];
    } else {
      A.art = wahl(["ke", "kw", "km", "fu"]);
      if(A.art === "ke"){ A.zaehl = true; w.k = wahl([2, 3]); w.g = w.k === 2 ? wahl([4, 5, 6, 8, 10]) : wahl([3, 4, 5]); A.geg = [["k", w.k, ""], ["g", w.g, ""]]; A.ges = ["N", ""]; A.si = Math.pow(w.k, w.g); }
      else if(A.art === "kw"){ w.P = wahl([1, 2, 3, 4]) * 1e9; w.E1 = 200; A.geg = [["P", w.P, "GW"], ["E₁", w.E1 * MEV, "MeV"]]; A.ges = ["N : t", "1/s"]; A.si = w.P / (w.E1 * MEV); }
      else if(A.art === "km"){ w.m = wahl([1, 2, 5, 10, 100]) * 1e-3; w.E1 = 200; w.N = w.m / (235 * U_KG); A.geg = [["m", w.m, "g"], ["m_U", 235 * U_KG, "u"], ["E₁", w.E1 * MEV, "MeV"]]; A.ges = ["E", "J"]; A.si = w.N * w.E1 * MEV; }
      else { w.N = wahl([1, 2, 5]) * Math.pow(10, wahl([20, 22, 24])); w.E1 = 17.6; A.geg = [["N", w.N, ""], ["E₁", w.E1 * MEV, "MeV"]]; A.ges = ["E", "J"]; A.si = w.N * w.E1 * MEV; }
    }
    if(!A.zaehl) A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    A.ctx = A.art;
    return A;
  }
  function wegZeilen(A){
    var w = A.w;
    switch(A.art){
      case "em": return ["E = m · c²", "E = " + G(w.m, "kg") + " · (3 · 10⁸ m/s)² = " + G(A.si, "J", 3)];
      case "me": return ["m = E : c²", "m = " + G(w.E, "J", 3) + " : (3 · 10⁸ m/s)² = " + G(A.si, "kg", 3)];
      case "um": return ["1 u · c² = 931,5 MeV".replace(",", punkt() ? "." : ","), "E = " + zahl(w.dm, 4) + " · 931,5 MeV = ".replace(",", punkt() ? "." : ",") + G(A.si, "MeV", 4)];
      case "dm": return ["Δm = Z · mₚ + N · mₙ − m_K", "Δm = " + w.z + " · " + zahl(MP, 7) + " u + " + w.n + " · " + zahl(MN, 7) + " u − " + zahl(w.mk, 7) + " u = " + zahl(w.dm, 5) + " u"];
      case "B": return ["E_B = Δm · c²   (1 u ≙ 931,5 MeV)".replace(",", punkt() ? "." : ","), "Δm = " + zahl(w.dm, 5) + " u → E_B = " + G(A.si, "MeV", 4)];
      case "BA": return ["E_B : A", "E_B = " + zahl(w.B, 4) + " MeV → E_B : A = " + zahl(w.B, 4) + " MeV : " + w.a + " = " + G(A.si, "MeV", 3)];
      case "sn": case "sz": case "sa": var f = w.f; return [t("erhalt"), "A: 235 + 1 = " + f[1] + " + " + f[3] + " + " + f[4] + " · 1 · Z: 92 + 0 = " + f[0] + " + " + f[2] + " + 0", w.gl.replace("x ", f[4] + " ").replace(/\?/g, A.art === "sa" ? String(f[3]).replace(/\d/g, function(d){ return HOCH[d]; }) : String(f[2]).replace(/\d/g, function(d){ return TIEF[d]; }))];
      case "fz": case "fa": return [t("erhalt"), (A.art === "fz" ? "Z = " : "A = ") + A.si + " → " + teil(w.x[0], w.x[1])];
      case "ke": return ["N = k^g", "N = " + w.k + "^" + w.g + " = " + A.si];
      case "kw": return ["N : t = P : E₁", "N : t = " + G(w.P, "W", 3) + " : " + G(w.E1 * MEV, "J", 3) + " = " + G(A.si, "1/s", 3)];
      case "km": return ["N = m : m_U,  E = N · E₁", "N = " + G(w.m, "kg", 3) + " : " + G(235 * U_KG, "kg", 4) + " = " + zahl(w.N, 3) + " → E = " + zahl(w.N, 3) + " · " + G(w.E1 * MEV, "J", 3) + " = " + G(A.si, "J", 3)];
      default: return ["E = N · E₁", "E = " + zahl(w.N, 3) + " · " + G(w.E1 * MEV, "J", 3) + " = " + G(A.si, "J", 3)];
    }
  }
  function checkA(A, ans){
    if(A.zaehl){
      var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
      var z = MS_GR.zahl(s, lang); if(isNaN(z)) return { ok: false, ungueltig: "zahl" };
      return { ok: Math.abs(z - A.si) < 1e-9 };
    }
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: A.art === "dm" ? 0.01 : 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return A.zaehl ? String(A.si) : G(A.si, A.ges[1], A.art === "dm" ? 5 : 4); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 3 ? "f3" : A.art === "ke" ? "f4" : "f5")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.kernenergie", topics: ["kernphysik"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Massendefekt ----------
  var KI = 1;
  function massendefekt(){
    var k = KERNE[KI], z = k[0], n = k[1] - z, mk = kernmasse(k), teile = z * MP + n * MN, dm = defekt(k), B = dm * U_MEV;
    $("mWerte").innerHTML = '<p class="gross"><b id="mName">' + esc(nuklid(z, k[1])) + '</b> <span class="kern" dir="ltr">' + esc(kern(z, k[1])) + "</span></p>" +
      '<p><bdi dir="ltr">' + esc(t("teile") + ": " + z + " · " + zahl(MP, 7) + " u + " + n + " · " + zahl(MN, 7) + " u = " + zahl(teile, 7) + " u") + "</bdi></p>" +
      '<p><bdi dir="ltr">' + esc(t("kernm") + ": m_K = " + zahl(mk, 7) + " u") + "</bdi></p>" +
      '<p><b><bdi dir="ltr" id="mDm">' + esc("Δm = " + zahl(dm, 5) + " u") + "</bdi></b> " + esc(t("fehlt", { p: zahl(dm / teile * 100, 2) })) + "</p>" +
      '<p><bdi dir="ltr">' + esc("E_B = Δm · c² = " + zahl(dm, 5) + " · 931,5 MeV".replace(",", punkt() ? "." : ",") + " = " + zahl(B, 4) + " MeV = " + zahl(B * MEV, 3) + " J") + "</bdi></p>" +
      '<p><b><bdi dir="ltr" id="mBA">' + esc("E_B : A = " + zahl(B / k[1], 3) + " MeV") + "</bdi></b> " + esc(t("jeNukleon")) + "</p>";
    // Kurve
    var X0 = 50, X1 = 590, Y0 = 220, Y1 = 20, ax = function(a){ return X0 + (X1 - X0) * a / 240; }, ay = function(b){ return Y0 - (Y0 - Y1) * b / 9; };
    var h = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="currentColor" opacity=".5"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="currentColor" opacity=".5"/>';
    [0, 3, 6, 9].forEach(function(b){ h += '<text x="' + (X0 - 6) + '" y="' + (ay(b) + 4) + '" class="kt" text-anchor="end">' + b + "</text>"; });
    [0, 50, 100, 150, 200, 240].forEach(function(a){ h += '<text x="' + ax(a) + '" y="' + (Y0 + 16) + '" class="kt" text-anchor="middle">' + a + "</text>"; });
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" class="kt" text-anchor="end">' + esc(t("achseA")) + '</text><text x="' + (X0 + 4) + '" y="' + (Y1 - 6) + '" class="kt">' + esc(t("achseB")) + "</text>";
    h += '<path d="' + KURVE.map(function(p, i){ return (i ? "L" : "M") + ax(p[0]).toFixed(1) + " " + ay(p[1]).toFixed(1); }).join(" ") + '" fill="none" stroke="#b45309" stroke-width="2.5"/>';
    h += '<path d="M' + ax(8) + " " + ay(5.2) + " Q" + ax(14) + " " + ay(8.6) + " " + ax(44) + " " + ay(8.75) + '" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#pfB)"/><text x="' + ax(20) + '" y="' + ay(4.6) + '" class="kt b" fill="#2563eb">' + esc(t("fusion")) + "</text>";
    h += '<path d="M' + ax(232) + " " + ay(7.3) + " Q" + ax(180) + " " + ay(7.2) + " " + ax(130) + " " + ay(8.2) + '" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#pfR)"/><text x="' + ax(190) + '" y="' + ay(6.6) + '" class="kt b" fill="#dc2626" text-anchor="middle">' + esc(t("spaltung")) + "</text>";
    h += '<circle cx="' + ax(k[1]).toFixed(1) + '" cy="' + ay(B / k[1]).toFixed(1) + '" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2"/><text x="' + (ax(k[1]) + 10).toFixed(1) + '" y="' + (ay(B / k[1]) + 22).toFixed(1) + '" class="kt b" dir="ltr">' + esc(kern(z, k[1])) + "</text>";
    var defs = '<defs><marker id="pfB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2563eb"/></marker><marker id="pfR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#dc2626"/></marker></defs>';
    $("mBild").innerHTML = '<svg viewBox="0 0 600 260" class="kreis" id="svgM" data-a="' + k[1] + '" role="img" aria-label="' + esc(t("m_h")) + '">' + defs + h + "</svg>";
  }
  function kernListe(){ $("mKern").innerHTML = KERNE.map(function(k, i){ return '<option value="' + i + '"' + (i === KI ? " selected" : "") + ">" + esc(nuklid(k[0], k[1])) + "</option>"; }).join(""); }

  // ---------- Erklärung 2: Kettenreaktion ----------
  var STAB = 0;   // Anteil der Neutronen, die die Steuerstäbe schlucken (0 … 0,8)
  function kette(){
    var k = 2.5 * (1 - STAB), reg = Math.abs(k - 1) < 0.03 ? "krit" : k < 1 ? "unter" : "ueber", h = "", X0 = 40, W = 52, Y0 = 200, Hmax = 170, max = Math.log10(Math.pow(2.5, 8)) + 1;
    for(var g = 0; g <= 8; g++){
      var N = Math.pow(k, g), hh = Math.max(2, Hmax * (Math.log10(Math.max(N, 0.01)) + 2) / (max + 2)), x = X0 + g * (W + 8);
      h += '<rect x="' + x + '" y="' + (Y0 - hh).toFixed(1) + '" width="' + W + '" height="' + hh.toFixed(1) + '" rx="4" fill="' + (reg === "ueber" ? "#dc2626" : reg === "krit" ? "#ca8a04" : "#2563eb") + '"/>';
      h += '<text x="' + (x + W / 2) + '" y="' + (Y0 - hh - 5).toFixed(1) + '" class="kt" text-anchor="middle">' + esc(N >= 10 ? zahl(Math.round(N), 3) : zahl(N, 2)) + "</text>";
      h += '<text x="' + (x + W / 2) + '" y="' + (Y0 + 16) + '" class="kt" text-anchor="middle">' + g + "</text>";
    }
    h += '<line x1="' + (X0 - 6) + '" y1="' + Y0 + '" x2="' + (X0 + 9 * (W + 8)) + '" y2="' + Y0 + '" stroke="currentColor" opacity=".5"/><text x="' + (X0 + 9 * (W + 8)) + '" y="' + (Y0 + 32) + '" class="kt" text-anchor="end">' + esc(t("generation")) + "</text>";
    $("kBild").innerHTML = '<svg viewBox="0 0 600 236" class="kreis" id="svgK" data-reg="' + reg + '" role="img" aria-label="' + esc(t("k_h")) + '">' + h + "</svg>";
    $("vStab").textContent = Math.round(STAB * 100) + " %";
    $("kWerte").innerHTML = '<p><bdi dir="ltr">' + esc("k = 2,5 · (1 − " + zahl(STAB, 2) + ") = " + zahl(k, 3)).replace("2,5", punkt() ? "2.5" : "2,5") + '</bdi></p><p><b id="kReg" class="reg-' + reg + '">' + esc(t(reg)) + "</b> – " + esc(t(reg + "T")) + "</p>";
  }

  // ---------- Erklärung 3: Reaktionen ----------
  // [Schlüssel, links [[Z,A,Anzahl]], rechts, Brennstoffmasse (u) für „je kg“]; Z=0,A=1 Neutron; Massen über Atommassen (Elektronen gleichen sich aus)
  var M = { "0-1": MN, "1-1": H1, "1-2": 2.014101778, "1-3": 3.016049281, "2-3": 3.016029322, "2-4": 4.002603254, "92-235": 235.043928, "56-141": 140.914403, "36-92": 91.926173, "54-140": 139.921646, "38-94": 93.915356 };
  var REAK = [["rS1", [[92, 235, 1], [0, 1, 1]], [[56, 141, 1], [36, 92, 1], [0, 1, 3]], 235.043928], ["rS2", [[92, 235, 1], [0, 1, 1]], [[54, 140, 1], [38, 94, 1], [0, 1, 2]], 235.043928],
              ["rDT", [[1, 2, 1], [1, 3, 1]], [[2, 4, 1], [0, 1, 1]], 2.014101778 + 3.016049281], ["rDD", [[1, 2, 2]], [[2, 3, 1], [0, 1, 1]], 2 * 2.014101778], ["rSo", [[1, 1, 4]], [[2, 4, 1]], 4 * H1]];
  var RI = 0, KOHLE = 3e7;
  function reaktion(){
    var r = REAK[RI], seite = function(L){ return L.map(function(p){ return (p[2] > 1 ? p[2] + " " : "") + teil(p[0], p[1]); }).join(" + "); }, masse = function(L){ return L.reduce(function(s, p){ return s + p[2] * M[p[0] + "-" + p[1]]; }, 0); };
    var m1 = masse(r[1]), m2 = masse(r[2]), dm = m1 - m2, E = dm * U_MEV, proKg = E * MEV / (r[3] * U_KG);
    $("rWerte").innerHTML = '<p class="gross" dir="ltr" id="rGl">' + esc(seite(r[1]) + " → " + seite(r[2]) + (RI === 4 ? " (+ 2 e⁺ + 2 ν)" : "")) + "</p>" +
      '<p><bdi dir="ltr">' + esc(t("vorher") + ": " + zahl(m1, 7) + " u · " + t("nachher") + ": " + zahl(m2, 7) + " u") + "</bdi></p>" +
      '<p><b><bdi dir="ltr">' + esc("Δm = " + zahl(dm, 5) + " u → E = " + zahl(E, 4) + " MeV") + '</bdi></b> <span id="rE" hidden>' + E.toFixed(2) + "</span></p>" +
      '<p><bdi dir="ltr">' + esc(t("jeKg") + ": " + zahl(proKg, 2) + " J/kg") + "</bdi></p>" +
      '<p id="rKohle">' + esc(t("kohle", { f: zahl(Math.round(proKg / KOHLE / 1e4) * 1e4, 2) })) + "</p>" + '<p class="muted">' + esc(t(r[0] + "T")) + "</p>";
    document.querySelectorAll("#rWahl button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.r === RI)); b.textContent = t(REAK[+b.dataset.r][0]); });
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false; var w = A.w;
    $("ctx").textContent = t("ctx")[A.ctx].split("{k}").join(w.k || "");
    $("gl").hidden = !w.gl; $("gl").textContent = w.gl || "";
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(x[2] ? G(x[1], x[2], x[2] === "u" ? 7 : 4) : zahl(x[1], 4)) + "</bdi></li>"; }).join("");
    $("ggBox").classList.toggle("ohneGeg", !A.geg.length);
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(A.zaehl ? t("anzahl") : t("inSI", { e: MS_GR.einheit(A.ges[1]).sym })) + ")</small>";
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
    ["titel", "vorschau", "m_h", "m_intro", "k_h", "k_intro", "r_h", "r_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tKern").textContent = t("kernW"); $("tStab").textContent = t("stab");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); kernListe(); massendefekt(); kette(); reaktion();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    else { $("eingabe").placeholder = t("eingabe"); }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("mKern").addEventListener("change", function(){ KI = +$("mKern").value; massendefekt(); });
  $("kStab").addEventListener("input", function(){ STAB = +$("kStab").value / 100; kette(); });
  document.querySelectorAll("#rWahl button").forEach(function(b){ b.addEventListener("click", function(){ RI = +b.dataset.r; reaktion(); }); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.kernenergie") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.kernenergie") ? "ueben" : "erkl");
})();
