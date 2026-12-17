// ============================================================
// physik/magnetfeld/app.js – Kachel „Magnetische Felder“ (miStudia Physik, 17.12.2026, Wunsch Markus: Magnetfeld, Vergleich, Handregeln in 3D)
// Erklärung 1: Magnetfeld eines geraden Leiters (Kreise, Kompassnadeln, B = μ₀·I : (2π·r)) oder einer Spule (B = μ₀·N·I : l), Strom umpolen.
// Erklärung 2: Leiterschaukel im Hufeisenmagneten – B, I, l einstellen, F = I · l · B mit Richtung (aus dem Magneten heraus / hinein).
// Handregeln 3D: Rechte-Faust-Regel, Drei-Finger-Regel rechte und linke Hand mit three.js (r128, cdnjs) – Ziehen dreht die Hand.
// Felder im Vergleich: Gravitations-, elektrisches und magnetisches Feld in einer Tabelle mit kleinen Feldlinienbildern.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.magnetfeld, Thema elektrische-felder (Ph12 1: statische elektrische und magnetische Felder):
//   Stufe 1 Kraft auf Leiter (B = F : (I·l)) · 2 Feld eines geraden Leiters · 3 Lorentzkraft auf eine Ladung · 4 Feldstärken vergleichen (g, E, B)
// ============================================================
(function(){
  "use strict";
  var PD = window.PMF, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var MU0 = 4 * Math.PI * 1e-7;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function dez(x){ var s = String(x); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function bTxt(B){ return B >= 0.1 ? G(B, "T", 3) : B >= 1e-3 ? G(B, "mT", 1) : G(B, "µT", 1); }
  function fTxt(F){ return F >= 1 ? G(F, "N", 3) : F >= 1e-3 ? G(F, "mN", 3) : G(F, "µN", 3); }
  function mu0(){ return dez("1.257") + " · 10⁻⁶ T·m/A"; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["BF", "BF", "FB"]);
      w.I = wahl([1, 2, 2.5, 4, 5]); w.l = wahl([2, 4, 5, 8, 10]) / 100; w.B = wahl([20, 40, 50, 80, 100, 150]) / 1000; w.F = w.B * w.I * w.l;
      if(A.art === "BF"){ A.geg = [["I", w.I, "A"], ["l", w.l, "cm"], ["F", w.F, "mN"]]; A.ges = ["B", "mT"]; A.si = w.B; }
      else { A.geg = [["I", w.I, "A"], ["l", w.l, "cm"], ["B", w.B, "mT"]]; A.ges = ["F", "mN"]; A.si = w.F; }
    } else if(lv === 2){
      A.art = wahl(["Bdraht", "Bdraht", "Idraht"]);
      w.I = wahl([2, 5, 10, 20, 50]); w.r = wahl([1, 2, 5, 10]) / 100; w.B = MU0 * w.I / (2 * Math.PI * w.r);
      if(A.art === "Bdraht"){ A.geg = [["I", w.I, "A"], ["r", w.r, "cm"]]; A.ges = ["B", "µT"]; A.si = w.B; }
      else { w.B = Math.round(w.B * 1e7) / 1e7; w.I = w.B * 2 * Math.PI * w.r / MU0; A.geg = [["B", w.B, "µT"], ["r", w.r, "cm"]]; A.ges = ["I", "A"]; A.si = w.I; }
    } else if(lv === 3){
      A.art = wahl(["Fq", "Fq", "vq"]);
      w.q = wahl([1, 2, 5, 10]) * 1e-6; w.v = wahl([100, 200, 500, 1000]); w.B = wahl([0.1, 0.2, 0.5, 1]); w.F = w.q * w.v * w.B;
      if(A.art === "Fq"){ A.geg = [["q", w.q, "µC"], ["v", w.v, "m/s"], ["B", w.B, "T"]]; A.ges = ["F", w.F >= 1e-3 ? "mN" : "µN"]; A.si = w.F; }
      else { A.geg = [["q", w.q, "µC"], ["B", w.B, "T"], ["F", w.F, w.F >= 1e-3 ? "mN" : "µN"]]; A.ges = ["v", "m/s"]; A.si = w.v; }
    } else {
      A.art = wahl(["vg_g", "vg_e", "vg_b"]);
      if(A.art === "vg_g"){ w.m = wahl([2, 5, 10, 20, 50]); w.g = wahl([1.62, 3.71, 9.81, 24.8]); w.F = Math.round(w.m * w.g * 100) / 100; A.geg = [["m", w.m, "kg"], ["F", w.F, "N"]]; A.ges = ["g", "N/kg"]; A.si = w.F / w.m; }
      else if(A.art === "vg_e"){ w.q = wahl([1, 2, 4, 5]) * 1e-6; w.E = wahl([5, 10, 20, 50]) * 1e3; w.F = w.q * w.E; A.geg = [["q", w.q, "µC"], ["F", w.F, "mN"]]; A.ges = ["E", "kN/C"]; A.si = w.E; }
      else { w.I = wahl([1, 2, 4, 5]); w.l = wahl([4, 5, 10]) / 100; w.B = wahl([20, 50, 100, 200]) / 1000; w.F = w.I * w.l * w.B; A.geg = [["I", w.I, "A"], ["l", w.l, "cm"], ["F", w.F, "mN"]]; A.ges = ["B", "mT"]; A.si = w.B; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){ return G(x[1], x[2], 4); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3);
    switch(A.art){
      case "BF": return ["F = I · l · B → B = F : (I · l)", "B = " + geg(A, "F") + " : (" + geg(A, "I") + " · " + G(w.l, "m", 3) + ") = " + e];
      case "FB": return ["F = I · l · B", "F = " + geg(A, "I") + " · " + G(w.l, "m", 3) + " · " + G(w.B, "T", 3) + " = " + e];
      case "Bdraht": return ["B = μ₀ · I : (2π · r)", "B = " + mu0() + " · " + geg(A, "I") + " : (2π · " + G(w.r, "m", 3) + ") = " + e];
      case "Idraht": return ["B = μ₀ · I : (2π · r) → I = 2π · r · B : μ₀", "I = 2π · " + G(w.r, "m", 3) + " · " + G(w.B, "T", 4) + " : " + mu0() + " = " + e];
      case "Fq": return ["F = q · v · B", "F = " + G(w.q, "C", 3) + " · " + geg(A, "v") + " · " + geg(A, "B") + " = " + e];
      case "vq": return ["F = q · v · B → v = F : (q · B)", "v = " + G(w.F, "N", 3) + " : (" + G(w.q, "C", 3) + " · " + geg(A, "B") + ") = " + e];
      case "vg_g": return ["g = F : m", "g = " + geg(A, "F") + " : " + geg(A, "m") + " = " + e];
      case "vg_e": return ["E = F : q", "E = " + G(w.F, "N", 3) + " : " + G(w.q, "C", 3) + " = " + e];
      default: return ["B = F : (I · l)", "B = " + G(w.F, "N", 3) + " : (" + geg(A, "I") + " · " + G(w.l, "m", 3) + ") = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 3 ? "f3" : "vg_intro")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.magnetfeld", topics: ["elektrische-felder"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "elektrische-felder"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Feld von Leiter und Spule ----------
  var LF = { form: "leiter", I: 10, r: 0.02, N: 400, l: 0.2, raus: true };
  // Pfeilspitzen (mfP, mfK) stehen einmal im unsichtbaren <svg id="mfDefs"> in index.html – sonst doppelte IDs
  var DEFS = "";
  function nadel(x, y, ang){ var c = Math.cos(ang) * 10, s = Math.sin(ang) * 10;
    return '<g class="nadel"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="12" class="kompass"/><line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + c).toFixed(1) + '" y2="' + (y + s).toFixed(1) + '" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/><line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x - c).toFixed(1) + '" y2="' + (y - s).toFixed(1) + '" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/></g>'; }
  function leiterBild(){
    var W = 600, H = 320, cx = 300, cy = 160, h = "", dir = LF.raus ? -1 : 1, n = Math.max(2, Math.min(7, Math.round(1 + LF.I / 4)));
    for(var k = 1; k <= n; k++){
      var R = 24 + k * 22;
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".55"/>';
      [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2].forEach(function(a){ var x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), tx = -Math.sin(a) * dir, ty = Math.cos(a) * dir;
        h += '<path d="M' + (x - tx * 6).toFixed(1) + " " + (y - ty * 6).toFixed(1) + " L" + (x + tx * 6).toFixed(1) + " " + (y + ty * 6).toFixed(1) + '" stroke="currentColor" stroke-width="1.6" marker-end="url(#mfP)"/>'; });
    }
    // Kompassnadeln am Rand (Nordpol rot zeigt in Feldrichtung)
    [[70, 50], [530, 50], [70, 270], [530, 270], [300, 24], [300, 296], [40, 160], [560, 160], [160, 100], [440, 220], [160, 220], [440, 100]].forEach(function(p){
      var dx = p[0] - cx, dy = p[1] - cy, a = Math.atan2(dy, dx) + dir * Math.PI / 2; h += nadel(p[0], p[1], a); });
    var rp = 24 + Math.min(150, LF.r * 1500);
    h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + rp).toFixed(1) + '" y2="' + cy + '" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/><circle cx="' + (cx + rp).toFixed(1) + '" cy="' + cy + '" r="5" fill="#16a34a"/><text x="' + (cx + rp / 2).toFixed(1) + '" y="' + (cy - 8) + '" class="kt b" fill="#16a34a" text-anchor="middle">r</text>';
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="18" class="leiter"/>' + (LF.raus ? '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="currentColor"/>' : '<path d="M' + (cx - 9) + " " + (cy - 9) + " L" + (cx + 9) + " " + (cy + 9) + " M" + (cx + 9) + " " + (cy - 9) + " L" + (cx - 9) + " " + (cy + 9) + '" stroke="currentColor" stroke-width="3"/>');
    var B = MU0 * LF.I / (2 * Math.PI * LF.r);
    return { svg: '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgLf" data-n="' + n + '" role="img" aria-label="' + esc(t("lf_h")) + '">' + DEFS + h + "</svg>",
      werte: '<p>' + esc(t(LF.raus ? "raus" : "rein")) + '</p><p><bdi dir="ltr" id="lfB">' + esc(t("bLeiter") + ": B = μ₀ · I : (2π · r) = " + bTxt(B)) + "</bdi></p>" };
  }
  function spuleBild(){
    var W = 600, H = 320, x0 = 170, x1 = 430, yT = 110, yB = 210, h = "", sgn = LF.raus ? 1 : -1, nW = 9, n = Math.max(3, Math.min(9, Math.round(2 + LF.N * LF.I / LF.l / 4000)));
    // Feldlinien innen (parallel), außen gebogen; Richtung innen: sgn = +1 → nach rechts (Nordpol rechts)
    for(var i = 0; i < n; i++){
      var y = yT + 12 + (yB - yT - 24) * (n === 1 ? 0.5 : i / (n - 1));
      var p = sgn > 0 ? "M" + (x0 - 40) + " " + y.toFixed(1) + " L" + (x1 + 40) + " " + y.toFixed(1) : "M" + (x1 + 40) + " " + y.toFixed(1) + " L" + (x0 - 40) + " " + y.toFixed(1);
      h += '<path d="' + p + '" stroke="currentColor" stroke-width="1.4" opacity=".6" fill="none"/>';
      h += '<path d="M' + (sgn > 0 ? 320 : 280) + " " + y.toFixed(1) + " L" + (sgn > 0 ? 330 : 270) + " " + y.toFixed(1) + '" stroke="currentColor" stroke-width="1.6" marker-end="url(#mfP)"/>';
    }
    // äußere Rückführung oben und unten
    [[yT - 6, 18], [yB + 6, 302]].forEach(function(q){ var yy = q[0], ya = q[1];
      var d = "M" + (x1 + 40) + " " + yy + " C" + (x1 + 140) + " " + yy + " " + (x1 + 120) + " " + ya + " 300 " + ya + " C" + (x0 - 120) + " " + ya + " " + (x0 - 140) + " " + yy + " " + (x0 - 40) + " " + yy;
      h += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".45"/>';
      h += '<path d="M' + (sgn > 0 ? 306 : 294) + " " + ya + " L" + (sgn > 0 ? 294 : 306) + " " + ya + '" stroke="currentColor" stroke-width="1.6" marker-end="url(#mfP)"/>'; });
    // Windungen: oben ⊗/⊙, unten umgekehrt
    for(var j = 0; j < nW; j++){ var x = x0 + 14 + (x1 - x0 - 28) * j / (nW - 1);
      [[yT, sgn > 0], [yB, sgn <= 0]].forEach(function(z){ var y = z[0], aus = z[1];
        h += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="9" class="leiter"/>' + (aus ? '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="3" fill="currentColor"/>' : '<path d="M' + (x - 5).toFixed(1) + " " + (y - 5) + " L" + (x + 5).toFixed(1) + " " + (y + 5) + " M" + (x + 5).toFixed(1) + " " + (y - 5) + " L" + (x - 5).toFixed(1) + " " + (y + 5) + '" stroke="currentColor" stroke-width="2"/>'); }); }
    var nord = sgn > 0 ? x1 + 22 : x0 - 22, sued = sgn > 0 ? x0 - 22 : x1 + 22;
    h += '<text x="' + nord + '" y="' + (yT + 56) + '" class="kt b pol-n" text-anchor="middle">N</text><text x="' + sued + '" y="' + (yT + 56) + '" class="kt b pol-s" text-anchor="middle">S</text>';
    h += nadel(300, 160, sgn > 0 ? 0 : Math.PI) + nadel(530, 160, sgn > 0 ? 0 : Math.PI) + nadel(70, 160, sgn > 0 ? 0 : Math.PI) + nadel(300, 300, sgn > 0 ? Math.PI : 0) + nadel(300, 20, sgn > 0 ? Math.PI : 0);
    var B = MU0 * LF.N * LF.I / LF.l;
    return { svg: '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgLf" data-n="' + n + '" role="img" aria-label="' + esc(t("lf_h")) + '">' + DEFS + h + "</svg>",
      werte: '<p>' + esc(t(sgn > 0 ? "nordR" : "nordL")) + '</p><p><bdi dir="ltr" id="lfB">' + esc(t("bSpule") + ": B = μ₀ · N · I : l = " + bTxt(B)) + "</bdi></p>" };
  }
  function feldBild(){
    var r = LF.form === "leiter" ? leiterBild() : spuleBild();
    $("lfBild").innerHTML = r.svg; $("lfWerte").innerHTML = r.werte;
    $("rowR").hidden = LF.form !== "leiter"; $("rowN").hidden = LF.form === "leiter"; $("rowL").hidden = LF.form === "leiter";
    $("vI").textContent = G(LF.I, "A", 1); $("vR").textContent = G(LF.r, "cm", 1); $("vN").textContent = String(LF.N); $("vL").textContent = G(LF.l, "cm", 0);
    $("fLeiter").setAttribute("aria-pressed", String(LF.form === "leiter")); $("fSpule").setAttribute("aria-pressed", String(LF.form === "spule"));
  }

  // ---------- Erklärung 2: Leiterschaukel ----------
  var LS = { B: 0.1, I: 2, l: 0.05, umI: false, umB: false };
  function schaukel(){
    var W = 600, H = 300, h = "", F = LS.I * LS.l * LS.B;
    // Richtung: B von N (links) nach S (rechts) = +x; Strom ⊙ = +z → F = I·(z × x) = +y (nach oben = aus dem Magneten heraus)
    var bx = LS.umB ? -1 : 1, iz = LS.umI ? -1 : 1, up = bx * iz > 0;
    var nL = LS.umB ? "S" : "N", nR = LS.umB ? "N" : "S";
    h += '<path d="M150 70 L150 230 Q150 285 205 285 L395 285 Q450 285 450 230 L450 70 L390 70 L390 220 Q390 235 375 235 L225 235 Q210 235 210 220 L210 70 Z" class="hufeisen"/>';
    h += '<rect x="150" y="60" width="60" height="40" rx="4" fill="' + (nL === "N" ? "#dc2626" : "#16a34a") + '"/><rect x="390" y="60" width="60" height="40" rx="4" fill="' + (nR === "N" ? "#dc2626" : "#16a34a") + '"/>';
    h += '<text x="180" y="87" class="kt b weiss" text-anchor="middle">' + nL + '</text><text x="420" y="87" class="kt b weiss" text-anchor="middle">' + nR + "</text>";
    for(var i = 0; i < 4; i++){ var y = 66 + i * 10; h += '<path d="M' + (bx > 0 ? 214 : 386) + " " + y + " L" + (bx > 0 ? 386 : 214) + " " + y + '" stroke="currentColor" stroke-width="1.2" opacity=".5" marker-end="url(#mfP)"/>'; }
    h += '<text x="300" y="56" class="kt b" text-anchor="middle">B</text>';
    var L = Math.min(110, 20 + 30 * Math.log10(1 + F / 1e-4)), cx = 300, cy = 110, dy = up ? -1 : 1;
    h += '<line x1="300" y1="0" x2="300" y2="' + (cy - 16) + '" stroke="currentColor" stroke-width="2" opacity=".5"/>';
    h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy + dy * L).toFixed(1) + '" stroke="#16a34a" stroke-width="5" marker-end="url(#mfK)"/>';
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="15" class="leiter"/>' + (iz > 0 ? '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="currentColor"/>' : '<path d="M' + (cx - 7) + " " + (cy - 7) + " L" + (cx + 7) + " " + (cy + 7) + " M" + (cx + 7) + " " + (cy - 7) + " L" + (cx - 7) + " " + (cy + 7) + '" stroke="currentColor" stroke-width="2.5"/>');
    h += '<text x="' + (cx + 22) + '" y="' + (cy + dy * L * 0.6).toFixed(1) + '" class="kt b" fill="#16a34a">F</text><text x="' + (cx - 26) + '" y="' + (cy + 5) + '" class="kt b" text-anchor="end">I</text>';
    $("lsBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgLs" data-up="' + (up ? 1 : 0) + '" role="img" aria-label="' + esc(t("ls_h")) + '">' + DEFS + h + "</svg>";
    $("vB").textContent = G(LS.B, "mT", 0); $("vI2").textContent = G(LS.I, "A", 1); $("vLl").textContent = G(LS.l, "cm", 0);
    $("lsWerte").innerHTML = '<p><bdi dir="ltr" id="lsF">' + esc(t("kraftL") + ": F = I · l · B = " + G(LS.I, "A", 1) + " · " + G(LS.l, "m", 2) + " · " + G(LS.B, "T", 3) + " = " + fTxt(F)) + '</bdi></p><p><b id="lsDir">' + esc(t(up ? "aus" : "ein")) + "</b></p>";
  }

  // ---------- Handregeln 3D (three.js) ----------
  var H3 = { regel: "rechts", geladen: false, fehler: false, auto: true };
  function ladeThree(fertig){
    if(window.THREE){ fertig(); return; }
    var s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"; s.crossOrigin = "anonymous";
    s.onload = fertig; s.onerror = function(){ H3.fehler = true; $("h3Fehler").hidden = false; }; document.head.appendChild(s);
  }
  function hatWebgl(){ try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl"))); } catch(e){ return false; } }
  function etikett(text, farbe){
    var c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 512; c.height = 128;
    x.font = "bold 64px system-ui, sans-serif"; var w = Math.min(500, x.measureText(text).width + 40);
    x.fillStyle = "rgba(255,255,255,0.92)"; x.strokeStyle = farbe; x.lineWidth = 6;
    if(x.roundRect){ x.beginPath(); x.roundRect(256 - w / 2, 20, w, 88, 20); x.fill(); x.stroke(); } else { x.fillRect(256 - w / 2, 20, w, 88); x.strokeRect(256 - w / 2, 20, w, 88); }
    x.fillStyle = farbe; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 256, 66);
    var tex = new THREE.CanvasTexture(c), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false })); sp.scale.set(3.2, 0.8, 1); sp.renderOrder = 10; return sp;
  }
  var R3 = null;
  function baue3d(){
    var box = $("h3Box"); if(!box) return;
    if(!hatWebgl()){ $("h3Fehler").hidden = false; return; }
    var T = window.THREE, W = box.clientWidth || 600, Hh = Math.round(Math.min(420, Math.max(300, W * 0.62)));
    if(!R3){
      var ren = new T.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      box.innerHTML = ""; box.appendChild(ren.domElement); ren.domElement.style.touchAction = "none"; ren.domElement.setAttribute("aria-label", t("hr_h")); ren.domElement.setAttribute("role", "img");
      var sc = new T.Scene(), cam = new T.PerspectiveCamera(40, W / Hh, 0.1, 100); cam.position.set(0, 0, 15.5);
      sc.add(new T.AmbientLight(0xffffff, 0.65)); var dl = new T.DirectionalLight(0xffffff, 0.8); dl.position.set(4, 6, 8); sc.add(dl);
      var welt = new T.Group(); sc.add(welt);
      R3 = { ren: ren, sc: sc, cam: cam, welt: welt, rx: 0.35, ry: -0.6, drag: null };
      var el = ren.domElement;
      el.addEventListener("pointerdown", function(e){ R3.drag = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); H3.auto = false; $("h3Auto").checked = false; });
      el.addEventListener("pointermove", function(e){ if(!R3.drag) return; R3.ry += (e.clientX - R3.drag[0]) * 0.01; R3.rx += (e.clientY - R3.drag[1]) * 0.01; R3.rx = Math.max(-1.4, Math.min(1.4, R3.rx)); R3.drag = [e.clientX, e.clientY]; });
      el.addEventListener("pointerup", function(){ R3.drag = null; }); el.addEventListener("pointercancel", function(){ R3.drag = null; });
      (function loop(){ if(!R3) return; if(H3.auto && !document.hidden) R3.ry += 0.006; R3.welt.rotation.set(R3.rx, R3.ry, 0); R3.ren.render(R3.sc, R3.cam); requestAnimationFrame(loop); })();
    }
    R3.ren.setSize(W, Hh); R3.cam.aspect = W / Hh; R3.cam.updateProjectionMatrix();
    while(R3.welt.children.length) R3.welt.remove(R3.welt.children[0]);
    var nacht = document.documentElement.classList.contains("ms-nacht");
    var haut = new T.MeshStandardMaterial({ color: nacht ? 0xe0b48f : 0xf1c7a1, roughness: 0.75, side: T.DoubleSide });
    function glied(a, b, r){   // Zylinder mit runden Enden von Punkt a nach b
      var g = new T.Group(), va = new T.Vector3().fromArray(a), vb = new T.Vector3().fromArray(b), len = va.distanceTo(vb);
      var cyl = new T.Mesh(new T.CylinderGeometry(r, r, len, 20), haut); cyl.position.copy(va.clone().add(vb).multiplyScalar(0.5));
      cyl.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.clone().sub(va).normalize()); g.add(cyl);
      [va, vb].forEach(function(v){ var s = new T.Mesh(new T.SphereGeometry(r, 20, 14), haut); s.position.copy(v); g.add(s); }); return g; }
    function pfeil(dir, farbe, txt, start, len){
      var d = new T.Vector3().fromArray(dir).normalize(), o = new T.Vector3().fromArray(start || [0, 0, 0]), L = len || 4.2;
      var ar = new T.ArrowHelper(d, o, L, farbe, 0.7, 0.4); ar.line.material.linewidth = 3; ar.cone.material = new T.MeshStandardMaterial({ color: farbe });
      var shaft = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, L - 0.7, 12), new T.MeshStandardMaterial({ color: farbe })); shaft.position.copy(o.clone().add(d.clone().multiplyScalar((L - 0.7) / 2))); shaft.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d);
      var g = new T.Group(); g.add(ar); g.add(shaft); var lab = etikett(txt, "#" + farbe.toString(16).padStart(6, "0")); lab.position.copy(o.clone().add(d.clone().multiplyScalar(L + 0.7))); g.add(lab); return g; }
    var welt = R3.welt, ROT = 0xdc2626, BLAU = 0x2563eb, GRUEN = 0x16a34a;
    if(H3.regel === "faust"){
      // Leiter entlang y, Daumen nach oben (Strom), Finger umschließen den Leiter gegen den Uhrzeigersinn (von oben gesehen)
      var draht = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 7.4, 24), new T.MeshStandardMaterial({ color: 0xb87333, metalness: 0.6, roughness: 0.35 })); welt.add(draht);
      var faust = new T.Group();
      var hand = new T.Mesh(new T.BoxGeometry(1.25, 1.7, 0.75), haut); hand.position.set(-1.05, 0, 0); faust.add(hand);
      for(var f = 0; f < 4; f++){ var y = 0.62 - f * 0.42, ring = new T.Mesh(new T.TorusGeometry(0.72, 0.19, 12, 30, Math.PI * 1.55), haut); ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI * 0.72; ring.position.set(0, y, 0); faust.add(ring); }
      faust.add(glied([-0.55, 0.85, 0.15], [-0.15, 2.25, 0.1], 0.22));
      welt.add(faust);
      welt.add(pfeil([0, 1, 0], ROT, "I", [0, 3.2, 0], 1.2));
      [-2.4, 2.4].forEach(function(y){ var arc = new T.Mesh(new T.TorusGeometry(1.55, 0.06, 8, 60, Math.PI * 1.6), new T.MeshStandardMaterial({ color: BLAU })); arc.rotation.x = Math.PI / 2; arc.position.y = y; welt.add(arc);
        // Bogen liegt bei (R·cos θ, y, R·sin θ), θ = 0 … 1,6π; Feld gegen den Uhrzeigersinn von oben (Strom nach +y) → am Bogenanfang Richtung −z
        var cone = new T.Mesh(new T.ConeGeometry(0.2, 0.5, 16), new T.MeshStandardMaterial({ color: BLAU })); cone.position.set(1.55, y, -0.15);
        cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(0, 0, -1)); welt.add(cone); });
      var lb = etikett("B", "#2563eb"); lb.position.set(2.4, -2.4, 0); welt.add(lb);
      $("h3Legende").innerHTML = '<li><span class="farbe" style="background:#dc2626"></span>' + esc(t("faustI")) + '</li><li><span class="farbe" style="background:#2563eb"></span>' + esc(t("faustB")) + "</li>";
      $("h3Text").textContent = t("faustT");
    } else {
      var links = H3.regel === "links", sz = links ? -1 : 1;
      // Hand: Handfläche, Daumen +x, Zeigefinger +y, Mittelfinger ±z, Ring- und kleiner Finger eingerollt
      var hg = new T.Group();
      var palm = new T.Mesh(new T.BoxGeometry(1.5, 1.7, 0.6), haut); palm.position.set(0, -0.5, 0.15 * sz); hg.add(palm);
      hg.add(glied([0.6, -0.6, 0.2 * sz], [2.4, -0.45, 0.2 * sz], 0.25));                 // Daumen
      hg.add(glied([0.35, 0.3, 0.1 * sz], [0.35, 2.4, 0.1 * sz], 0.22));                  // Zeigefinger
      hg.add(glied([-0.05, 0.25, 0.25 * sz], [-0.05, 0.25, 2.3 * sz], 0.22));             // Mittelfinger
      hg.add(glied([-0.42, 0.2, 0.25 * sz], [-0.42, 0.75, 0.7 * sz], 0.19)); hg.add(glied([-0.42, 0.75, 0.7 * sz], [-0.42, 0.25, 1.0 * sz], 0.18));   // Ringfinger eingerollt
      hg.add(glied([-0.72, 0.1, 0.25 * sz], [-0.72, 0.55, 0.6 * sz], 0.16)); hg.add(glied([-0.72, 0.55, 0.6 * sz], [-0.72, 0.15, 0.85 * sz], 0.15));  // kleiner Finger
      hg.add(glied([0, -1.3, 0.15 * sz], [0, -2.4, 0.1 * sz], 0.55));                     // Handgelenk
      welt.add(hg);
      welt.add(pfeil([1, 0, 0], ROT, links ? "v (e⁻)" : "I / v", [2.6, -0.45, 0.2 * sz], 2.2));
      welt.add(pfeil([0, 1, 0], BLAU, "B", [0.35, 2.6, 0.1 * sz], 2.0));
      welt.add(pfeil([0, 0, sz], GRUEN, "F", [-0.05, 0.25, 2.5 * sz], 2.0));
      $("h3Legende").innerHTML = '<li><span class="farbe" style="background:#dc2626"></span>' + esc(t("daumen")) + '</li><li><span class="farbe" style="background:#2563eb"></span>' + esc(t("zeige")) + '</li><li><span class="farbe" style="background:#16a34a"></span>' + esc(t("mittel")) + "</li>";
      $("h3Text").textContent = t(links ? "linksT" : "rechtsT");
    }
    welt.position.set(0, H3.regel === "faust" ? -0.8 : -0.4, 0);
    document.querySelectorAll("#h3Regeln button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.r === H3.regel)); });
    $("h3Box").dataset.regel = H3.regel;
  }
  function zeige3d(){
    document.querySelectorAll("#h3Regeln button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.r === H3.regel)); });
    $("h3Text").textContent = t(H3.regel === "faust" ? "faustT" : H3.regel === "links" ? "linksT" : "rechtsT");
    if(H3.fehler) return;
    ladeThree(function(){ if(window.THREE) baue3d(); });
  }

  // ---------- Felder im Vergleich ----------
  function miniBild(art){
    var h = "";
    if(art === "g"){ for(var i = 0; i < 8; i++){ var a = i * Math.PI / 4, x = 60 + 50 * Math.cos(a), y = 50 + 40 * Math.sin(a), x2 = 60 + 20 * Math.cos(a), y2 = 50 + 16 * Math.sin(a); h += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="currentColor" stroke-width="1.5" marker-end="url(#mfP)"/>'; } h += '<circle cx="60" cy="50" r="13" fill="#64748b"/><text x="60" y="55" class="kt b weiss" text-anchor="middle">M</text>'; }
    else if(art === "e"){ for(var j = 0; j < 8; j++){ var b = j * Math.PI / 4, xa = 60 + 18 * Math.cos(b), ya = 50 + 15 * Math.sin(b), xb = 60 + 52 * Math.cos(b), yb = 50 + 42 * Math.sin(b); h += '<line x1="' + xa.toFixed(1) + '" y1="' + ya.toFixed(1) + '" x2="' + xb.toFixed(1) + '" y2="' + yb.toFixed(1) + '" stroke="currentColor" stroke-width="1.5" marker-end="url(#mfP)"/>'; } h += '<circle cx="60" cy="50" r="13" fill="#dc2626"/><text x="60" y="55" class="kt b weiss" text-anchor="middle">+</text>'; }
    else { [18, 30, 42].forEach(function(R){ h += '<circle cx="60" cy="50" r="' + R + '" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".7"/><path d="M' + (60 + R) + " 47 L" + (60 + R) + ' 53" stroke="currentColor" stroke-width="1.5" marker-end="url(#mfP)"/>'; }); h += '<circle cx="60" cy="50" r="9" class="leiter"/><circle cx="60" cy="50" r="3" fill="currentColor"/>'; }
    return '<svg viewBox="0 0 120 100" class="kreis mini" role="img" aria-label="' + esc(t("c_" + art)) + '">' + DEFS + h + "</svg>";
  }
  function vergleich(){
    var C = ["g", "e", "b"], R = [["r_quelle", ["g_quelle", "e_quelle", "b_quelle"]], ["r_wirkt", ["g_wirkt", "e_wirkt", "b_wirkt"]], ["r_staerke", ["g = F : m", "E = F : q", "B = F : (I · l)"]], ["r_einheit", ["N/kg = m/s²", "N/C = V/m", "T = N/(A·m)"]],
      ["r_kraft", ["F = m · g", "F = q · E", "b_kraft"]], ["r_linien", ["g_linien", "e_linien", "b_linien"]], ["r_hom", ["g_hom", "e_hom", "b_hom"]], ["r_punkt", ["g_punkt", "e_punkt", "b_punkt"]]];
    var h = '<table class="vgl"><thead><tr><th></th>' + C.map(function(c){ return '<th scope="col">' + miniBild(c) + "<span>" + esc(t("c_" + c)) + "</span></th>"; }).join("") + "</tr></thead><tbody>";
    R.forEach(function(r){ h += '<tr><th scope="row">' + esc(t(r[0])) + "</th>" + r[1].map(function(k, i){ var s = PD.de[k] ? t(k) : k; return '<td data-l="' + esc(t("c_" + C[i])) + '"><bdi>' + esc(s) + "</bdi></td>"; }).join("") + "</tr>"; });
    $("vgTab").innerHTML = h + "</tbody></table>";
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(gTxt(x)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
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
  var TABS = ["erkl", "hand", "vgl", "ueben"], aktTab = "erkl";
  function zeigeTab(k){
    if(TABS.indexOf(k) < 0) k = "erkl"; aktTab = k;
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    TABS.forEach(function(x){ $("s_" + x).hidden = x !== k; });
    if(k === "ueben" && !A) neueAufgabe();
    if(k === "hand") zeige3d();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "lf_h", "lf_intro", "ls_h", "ls_intro", "hr_h", "hr_intro", "uvw", "keinWebgl", "vg_h", "vg_intro", "vg_merk", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ var e = $(k === "keinWebgl" ? "h3Fehler" : k); if(e) e.textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    TABS.forEach(function(x){ document.querySelector('[data-tab="' + x + '"]').textContent = t("t_" + x); });
    $("fLeiter").textContent = t("fLeiter"); $("fSpule").textContent = t("fSpule"); $("umpolen").textContent = "⇄ " + t("umpolen");
    $("tI").textContent = t("tI"); $("tR").textContent = t("tR"); $("tN").textContent = t("tN"); $("tL").textContent = t("tL");
    $("tB").textContent = t("tB"); $("tI2").textContent = t("tI"); $("tLl").textContent = t("tLl"); $("lsUmI").textContent = "⇄ " + t("umpolen"); $("lsUmB").textContent = "⇅ N ↔ S";
    document.querySelectorAll("#h3Regeln button").forEach(function(b){ b.textContent = t(b.dataset.r === "faust" ? "rFaust" : b.dataset.r === "links" ? "rLinks" : "rRechts"); });
    $("h3Reset").textContent = t("ansicht"); $("h3AutoT").textContent = t("dreh");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); feldBild(); schaukel(); vergleich();
    if(aktTab === "hand") zeige3d();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("fLeiter").addEventListener("click", function(){ LF.form = "leiter"; feldBild(); });
  $("fSpule").addEventListener("click", function(){ LF.form = "spule"; feldBild(); });
  $("umpolen").addEventListener("click", function(){ LF.raus = !LF.raus; feldBild(); });
  $("sI").addEventListener("input", function(){ LF.I = +$("sI").value; feldBild(); });
  $("sR").addEventListener("input", function(){ LF.r = +$("sR").value / 100; feldBild(); });
  $("sN").addEventListener("input", function(){ LF.N = +$("sN").value; feldBild(); });
  $("sL").addEventListener("input", function(){ LF.l = +$("sL").value / 100; feldBild(); });
  $("sB").addEventListener("input", function(){ LS.B = +$("sB").value / 1000; schaukel(); });
  $("sI2").addEventListener("input", function(){ LS.I = +$("sI2").value; schaukel(); });
  $("sLl").addEventListener("input", function(){ LS.l = +$("sLl").value / 100; schaukel(); });
  $("lsUmI").addEventListener("click", function(){ LS.umI = !LS.umI; schaukel(); });
  $("lsUmB").addEventListener("click", function(){ LS.umB = !LS.umB; schaukel(); });
  document.querySelectorAll("#h3Regeln button").forEach(function(b){ b.addEventListener("click", function(){ H3.regel = b.dataset.r; zeige3d(); }); });
  $("h3Reset").addEventListener("click", function(){ if(R3){ R3.rx = 0.35; R3.ry = -0.6; } });
  $("h3Auto").addEventListener("change", function(){ H3.auto = $("h3Auto").checked; });
  window.addEventListener("resize", function(){ if(R3 && aktTab === "hand") baue3d(); });
  new MutationObserver(function(){ if(R3 && aktTab === "hand") baue3d(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.magnetfeld") stufe = v.level;
  if(q.get("regel") && /^(faust|rechts|links)$/.test(q.get("regel"))) H3.regel = q.get("regel");
  zeigeTab(v && v.type === "physics.magnetfeld" ? "ueben" : (q.get("tab") || "erkl"));
})();
