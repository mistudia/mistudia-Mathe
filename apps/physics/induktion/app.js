// ============================================================
// physik/induktion/app.js – Kachel „Induktion und Lorentzkraft“ (miStudia Physik, 15.12.2026, Gymnasium Ph12; Wunsch Markus: Faust- und Daumenregeln)
// Erklärung 1: Rechte-Faust-Regel – Leiterquerschnitt ⊙/⊗, kreisförmige Feldlinien mit Richtungspfeilen.
// Erklärung 2: Drei-Finger-Regel (UVW) – Bewegung (4 Richtungen), Feld ⊗/⊙, positive Ladung (rechte Hand) oder Elektron (linke Hand);
//              Kraftpfeil aus F = q · v × B, Kreisbahn gestrichelt.
// Erklärung 3: Induktion – Magnet per Regler in die Spule, U ~ −N · dΦ/dt live mit U-t-Kurve (4 s), „Hin und her“ automatisch.
// Erklärung 4: Schwingkreis – L und C einstellen, f = 1 : (2π √(LC)), Energie pendelt (Zeitlupe 3 s pro Schwingung).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.induktion:
//   Stufe 1 Lorentzkraft auf Leiter · 2 Kreisbahn von Elektronen (Thema elektrische-felder) · 3 Induktion Spule/Stab · 4 Schwingkreis (Thema induktion-schwingungen)
// ============================================================
(function(){
  "use strict";
  var PD = window.PIN, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var EL = 1.602e-19, ME = 9.109e-31;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function dez(x){ var s = String(x); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function UV(u){ return Math.abs(u) >= 1 ? G(u, "V", 2) : G(u, "mV", 1); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["leiter", "leiter", "leiterB"]); w.I = wahl([1, 2, 3, 5]); w.l = wahl([5, 10, 20, 30]) * 0.01;
      if(A.art === "leiter"){ w.B = wahl([20, 50, 100, 200]) * 1e-3; w.F = w.I * w.l * w.B; A.geg = [["I", w.I, "A"], ["l", w.l, "cm"], ["B", w.B, "mT"]]; A.ges = ["F", "mN"]; A.si = w.F; }
      else { w.F = wahl([5, 10, 20, 30]) * 1e-3; w.B = w.F / (w.I * w.l); A.geg = [["I", w.I, "A"], ["l", w.l, "cm"], ["F", w.F, "mN"]]; A.ges = ["B", "mT"]; A.si = w.B; }
    } else if(lv === 2){
      A.art = wahl(["bahn", "bahn", "bahnV"]); w.B = wahl([1, 2, 3, 5]) * 1e-3;
      if(A.art === "bahn"){ w.v = wahl([1, 2, 3, 5, 8]) * 1e6; w.r = ME * w.v / (EL * w.B); A.geg = [["v", w.v, "km/s"], ["B", w.B, "mT"]]; A.ges = ["r", w.r < 0.01 ? "mm" : "cm"]; A.si = w.r; }
      else { w.r = wahl([2, 4, 5, 8, 10]) * 0.01; w.v = EL * w.B * w.r / ME; A.geg = [["r", w.r, "cm"], ["B", w.B, "mT"]]; A.ges = ["v", "km/s"]; A.si = w.v; }
    } else if(lv === 3){
      A.art = wahl(["spule", "spule", "stab"]);
      if(A.art === "spule"){ w.N = wahl([100, 200, 500, 1000]); w.A = wahl([10, 20, 25, 50]) * 1e-4; w.B = wahl([50, 100, 200]) * 1e-3; w.t = wahl([0.1, 0.2, 0.5, 1]); w.U = w.N * w.B * w.A / w.t; A.geg = [["N", w.N, ""], ["A", w.A, "cm²"], ["B", w.B, "mT"], ["Δt", w.t, "s"]]; A.ges = ["U", w.U >= 1 ? "V" : "mV"]; A.si = w.U; }
      else { w.B = wahl([0.1, 0.2, 0.5]); w.l = wahl([10, 20, 50]) * 0.01; w.v = wahl([2, 5, 10]); w.U = w.B * w.l * w.v; A.geg = [["B", w.B, "T"], ["l", w.l, "cm"], ["v", w.v, "m/s"]]; A.ges = ["U", w.U >= 1 ? "V" : "mV"]; A.si = w.U; }
    } else {
      A.art = wahl(["schwF", "schwF", "schwT"]); w.L = wahl([10, 20, 50, 100]) * 1e-3; w.C = wahl([1, 10, 47, 100]) * 1e-6; w.T = 2 * Math.PI * Math.sqrt(w.L * w.C); w.f = 1 / w.T;
      A.geg = [["L", w.L, "mH"], ["C", w.C, "µF"]];
      if(A.art === "schwF"){ A.ges = ["f", "Hz"]; A.si = w.f; } else { A.ges = ["T", "ms"]; A.si = w.T; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){ return x[2] ? G(x[1], x[2], 4) : String(x[1]); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3), me = dez("9.11") + " · 10⁻³¹ kg", el = dez("1.60") + " · 10⁻¹⁹ C";
    switch(A.art){
      case "leiter": return ["F = I · l · B", "F = " + geg(A, "I") + " · " + G(w.l, "m", 3) + " · " + G(w.B, "T", 4) + " = " + e];
      case "leiterB": return ["F = I · l · B → B = F : (I · l)", "B = " + G(w.F, "N", 4) + " : (" + geg(A, "I") + " · " + G(w.l, "m", 3) + ") = " + e];
      case "bahn": return ["e · v · B = m · v² : r → r = m · v : (e · B)", "r = " + me + " · " + G(w.v, "m/s", 0) + " : (" + el + " · " + G(w.B, "T", 4) + ") = " + e];
      case "bahnV": return ["r = m · v : (e · B) → v = e · B · r : m", "v = " + el + " · " + G(w.B, "T", 4) + " · " + G(w.r, "m", 3) + " : " + me + " = " + e];
      case "spule": return ["U = N · ΔΦ : Δt = N · B · A : Δt", "U = " + w.N + " · " + G(w.B, "T", 3) + " · " + G(w.A, "m²", 4) + " : " + geg(A, "Δt") + " = " + e];
      case "stab": return ["U = B · l · v", "U = " + geg(A, "B") + " · " + G(w.l, "m", 3) + " · " + geg(A, "v") + " = " + e];
      case "schwF": return ["f = 1 : (2π · √(L · C))", "f = 1 : (2π · √(" + G(w.L, "H", 4) + " · " + G(w.C, "F", 6) + ")) = " + e];
      default: return ["T = 2π · √(L · C)", "T = 2π · √(" + G(w.L, "H", 4) + " · " + G(w.C, "F", 6) + ") = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t("f" + (A.lv === 1 ? 2 : A.lv === 2 ? 3 : A.lv === 3 ? 4 : 5))), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.induktion", topics: ["elektrische-felder", "induktion-schwingungen"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = level <= 2 ? "elektrische-felder" : "induktion-schwingungen"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  var DEFS = '<defs><marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="context-stroke"/></marker></defs>';
  function sym(x, y, rein, r, c){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="1.6"/>' + (rein ? '<path d="M' + (x - r * 0.6) + " " + (y - r * 0.6) + " L" + (x + r * 0.6) + " " + (y + r * 0.6) + " M" + (x - r * 0.6) + " " + (y + r * 0.6) + " L" + (x + r * 0.6) + " " + (y - r * 0.6) + '" stroke="' + c + '" stroke-width="1.6"/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.25) + '" fill="' + c + '"/>'); }

  // ---------- Erklärung 1: Rechte-Faust-Regel ----------
  var FA = { raus: true };
  function faust(){
    var W = 600, H = 240, cx = 300, cy = 120, h = "", ccw = FA.raus;
    [45, 75, 105].forEach(function(r){
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2563eb" stroke-width="2" opacity=".75"/>';
      [0, 90, 180, 270].forEach(function(gr){   // Pfeilspitzen tangential
        var a = gr * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), d = ccw ? 1 : -1, tx = -Math.sin(a) * d, ty = -Math.cos(a) * d;
        h += '<path d="M' + (x - 8 * tx - 5 * Math.cos(a)).toFixed(1) + " " + (y - 8 * ty + 5 * Math.sin(a)).toFixed(1) + " L" + (x + 4 * tx).toFixed(1) + " " + (y + 4 * ty).toFixed(1) + " L" + (x - 8 * tx + 5 * Math.cos(a)).toFixed(1) + " " + (y - 8 * ty - 5 * Math.sin(a)).toFixed(1) + '" fill="#2563eb"/>';
      });
    });
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="#f59e0b"/>' + sym(cx, cy, !FA.raus, 13, "#1a2233");
    h += '<text x="' + cx + '" y="' + (H - 6) + '" class="kt klein" text-anchor="middle">I ' + (FA.raus ? "⊙" : "⊗") + " · B ↻</text>";
    $("faBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgFa" data-dir="' + (ccw ? "ccw" : "cw") + '" role="img" aria-label="' + esc(t("fa_h")) + '">' + h + "</svg>";
    $("faInfo").textContent = t(FA.raus ? "fa_info_raus" : "fa_info_rein");
    $("faRaus").setAttribute("aria-pressed", String(FA.raus)); $("faRein").setAttribute("aria-pressed", String(!FA.raus));
  }

  // ---------- Erklärung 2: Drei-Finger-Regel ----------
  var DF = { v: "r", rein: true, pos: true };
  var VEC = { r: [1, 0], l: [-1, 0], o: [0, 1], u: [0, -1] };
  function richtung(x, y){ return x > 0.5 ? "r" : x < -0.5 ? "l" : y > 0.5 ? "o" : "u"; }
  function dreiFinger(){
    var W = 600, H = 300, cx = 300, cy = 150, h = "", v = VEC[DF.v], bz = DF.rein ? -1 : 1, q = DF.pos ? 1 : -1;
    var F = [q * v[1] * bz, -q * v[0] * bz], fr = richtung(F[0], F[1]);
    for(var x = 40; x < W; x += 70) for(var y = 30; y < H; y += 60) h += sym(x, y, DF.rein, 9, "#93c5fd");
    var R = 95, mx = cx + R * F[0], my = cy - R * F[1];   // Kreisbahn: Mittelpunkt in Kraftrichtung
    h += '<circle cx="' + mx + '" cy="' + my + '" r="' + R + '" fill="none" stroke="currentColor" stroke-dasharray="5 6" opacity=".45"/>';
    h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 85 * v[0]) + '" y2="' + (cy - 85 * v[1]) + '" stroke="#dc2626" stroke-width="5" marker-end="url(#pa)"/>';
    h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 85 * F[0]) + '" y2="' + (cy - 85 * F[1]) + '" stroke="#16a34a" stroke-width="5" marker-end="url(#pa)"/>';
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + (DF.pos ? "#dc2626" : "#2563eb") + '"/><text x="' + cx + '" y="' + (cy + 6) + '" class="kt b weiss" text-anchor="middle">' + (DF.pos ? "+" : "−") + "</text>";
    h += '<text x="' + (cx + 105 * v[0]) + '" y="' + (cy - 105 * v[1] + 5) + '" class="kt b" fill="#dc2626" text-anchor="middle">v</text><text x="' + (cx + 105 * F[0]) + '" y="' + (cy - 105 * F[1] + 5) + '" class="kt b" fill="#16a34a" text-anchor="middle">F</text>';
    $("dfBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgDf" data-f="' + fr + '" role="img" aria-label="' + esc(t("df_h")) + '">' + DEFS + h + "</svg>";
    $("dfWerte").innerHTML = '<p><span class="punktf" style="background:#dc2626"></span> ' + esc(t("df_u")) + ": <b>" + esc(t(DF.v)) + '</b></p><p><span class="punktf" style="background:#93c5fd"></span> ' + esc(t("df_vv")) + ": <b>" + esc(t(DF.rein ? "df_rein" : "df_raus")) + '</b></p><p><span class="punktf" style="background:#16a34a"></span> ' + esc(t("df_w")) + ': <b id="dfF">' + esc(t(fr)) + '</b></p><p class="muted">' + esc(t("df_info")) + "</p>";
    document.querySelectorAll("#dfV button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.v === DF.v)); });
    $("dfRein").setAttribute("aria-pressed", String(DF.rein)); $("dfRaus").setAttribute("aria-pressed", String(!DF.rein));
    $("dfPos").setAttribute("aria-pressed", String(DF.pos)); $("dfNeg").setAttribute("aria-pressed", String(!DF.pos));
  }

  // ---------- Erklärung 3: Induktion ----------
  var IN = { pos: 0, N: 500, nord: true, auto: false, t0: 0, last: null, U: 0, hist: [], lauf: 0 };
  var XC = 420;   // Spulenmitte (px)
  function magX(p){ return 90 + 3.3 * p; }   // Reglerwert 0 … 100 → Magnetmitte
  function fluss(x){ var d = (x + 60 - XC) / 55; return 1 / Math.pow(1 + d * d, 1.5); }   // Nordpol-Ende rechts am Magneten
  function induktionBild(){
    var W = 600, H = 170, h = "", x = magX(IN.pos);
    for(var k = 0; k < 9; k++){ var xx = XC - 56 + 14 * k; h += '<ellipse cx="' + xx + '" cy="80" rx="7" ry="42" fill="none" stroke="#b45309" stroke-width="4"/>'; }
    h += '<path d="M' + (XC - 60) + " 122 L" + (XC - 60) + " 150 L" + (XC + 70) + " 150 M" + (XC + 60) + " 122 L" + (XC + 60) + ' 138" stroke="currentColor" stroke-width="2" fill="none"/>';
    var c1 = IN.nord ? "#16a34a" : "#dc2626", c2 = IN.nord ? "#dc2626" : "#16a34a";
    h += '<rect x="' + (x - 60) + '" y="64" width="60" height="32" fill="' + c1 + '"/><rect x="' + x + '" y="64" width="60" height="32" fill="' + c2 + '"/>';
    h += '<text x="' + (x - 30) + '" y="86" class="kt b weiss" text-anchor="middle">' + (IN.nord ? "S" : "N") + '</text><text x="' + (x + 30) + '" y="86" class="kt b weiss" text-anchor="middle">' + (IN.nord ? "N" : "S") + "</text>";
    // Messgerät
    var ang = Math.max(-60, Math.min(60, IN.U * 20)) * Math.PI / 180, mx = XC + 120, my = 150;
    h += '<path d="M' + (mx - 40) + " " + my + " A 40 40 0 0 1 " + (mx + 40) + " " + my + '" fill="none" stroke="currentColor" stroke-width="2"/><line x1="' + mx + '" y1="' + my + '" x2="' + (mx + 36 * Math.sin(ang)).toFixed(1) + '" y2="' + (my - 36 * Math.cos(ang)).toFixed(1) + '" stroke="#dc2626" stroke-width="3"/><text x="' + mx + '" y="' + (my - 46) + '" class="kt klein" text-anchor="middle">V</text>';
    $("inBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgIn" data-u="' + IN.U.toFixed(3) + '" role="img" aria-label="' + esc(t("in_h")) + '">' + h + "</svg>";
    // U-t-Kurve (letzte 4 s)
    var GW = 600, GH = 120, now = performance.now(), d = "", ym = 60, mx2 = IN.hist.reduce(function(m, p){ return Math.max(m, Math.abs(p[1])); }, 0.5), sk = 52 / mx2;   // Kurve passt sich an die größte Spannung an
    IN.hist.forEach(function(p, i){ var xx = GW - (now - p[0]) / 4000 * GW, yy = ym - p[1] * sk; d += (i ? " L" : "M") + xx.toFixed(1) + " " + yy.toFixed(1); });
    $("inKurve").innerHTML = '<svg viewBox="0 0 ' + GW + " " + GH + '" class="kreis"><line x1="0" y1="' + ym + '" x2="' + GW + '" y2="' + ym + '" stroke="currentColor" opacity=".35"/><text x="4" y="14" class="kt klein">U</text><text x="' + (GW - 4) + '" y="' + (GH - 4) + '" class="kt klein" text-anchor="end">t (4 s)</text><path d="' + d + '" fill="none" stroke="#dc2626" stroke-width="2"/></svg>';
    $("vPos").textContent = Math.round(IN.pos); $("vN").textContent = IN.N;
    $("inWerte").innerHTML = '<p><bdi dir="ltr" id="inU">' + esc(t("in_u") + ": U = " + UV(IN.U)) + "</bdi></p><p class=\"muted\">" + esc(t(Math.abs(IN.U) < 0.005 ? "in_ruht" : "in_lenz")) + "</p>";
  }
  function induktionSchritt(now){
    if(IN.auto){ IN.pos = 50 + 45 * Math.sin((now - IN.t0) / 1000 * Math.PI / 2); $("inX").value = Math.round(IN.pos); }
    var x = magX(IN.pos), phi = fluss(x) * (IN.nord ? 1 : -1);
    if(IN.last){ var dt = Math.max(0.008, (now - IN.last.t) / 1000), dphi = phi - IN.last.phi, u = -IN.N * 0.0015 * dphi / dt; IN.U = IN.U * 0.7 + u * 0.3; }
    IN.last = { t: now, phi: phi };
    IN.hist.push([now, IN.U]); while(IN.hist.length && now - IN.hist[0][0] > 4000) IN.hist.shift();
    induktionBild();
  }

  // ---------- Erklärung 4: Schwingkreis ----------
  var SK = { L: 0.05, C: 1e-5, t0: performance.now() };
  function schwingBild(now){
    var ph = 2 * Math.PI * (((now - SK.t0) / 3000) % 1), eel = Math.cos(ph) * Math.cos(ph), emg = 1 - eel, q = Math.cos(ph), W = 600, H = 170, h = "";
    h += '<path d="M120 40 L120 20 L480 20 L480 40 M120 130 L120 150 L480 150 L480 130" stroke="currentColor" stroke-width="2.5" fill="none"/>';
    h += '<line x1="95" y1="78" x2="145" y2="78" stroke="currentColor" stroke-width="5"/><line x1="95" y1="92" x2="145" y2="92" stroke="currentColor" stroke-width="5"/><path d="M120 40 L120 78 M120 92 L120 130" stroke="currentColor" stroke-width="2.5"/>';
    h += '<text x="150" y="72" class="kt b" fill="#dc2626" opacity="' + Math.abs(q).toFixed(2) + '">' + (q >= 0 ? "+" : "−") + '</text><text x="150" y="108" class="kt b" fill="#2563eb" opacity="' + Math.abs(q).toFixed(2) + '">' + (q >= 0 ? "−" : "+") + "</text>";
    for(var k = 0; k < 6; k++) h += '<ellipse cx="480" cy="' + (50 + 14 * k) + '" rx="22" ry="7" fill="none" stroke="#b45309" stroke-width="3" opacity="' + (0.4 + 0.6 * emg).toFixed(2) + '"/>';
    h += '<rect x="250" y="55" width="40" height="' + (90 * eel).toFixed(1) + '" fill="#f59e0b" transform="translate(0 ' + (90 - 90 * eel).toFixed(1) + ')"/><rect x="310" y="55" width="40" height="' + (90 * emg).toFixed(1) + '" fill="#2563eb" transform="translate(0 ' + (90 - 90 * emg).toFixed(1) + ')"/>';
    h += '<text x="270" y="162" class="kt klein" text-anchor="middle">E<tspan baseline-shift="sub" font-size="9">el</tspan></text><text x="330" y="162" class="kt klein" text-anchor="middle">E<tspan baseline-shift="sub" font-size="9">mag</tspan></text>';
    $("skBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgSk" role="img" aria-label="' + esc(t("sk_h")) + '">' + h + "</svg>";
  }
  function schwingWerte(){
    var T = 2 * Math.PI * Math.sqrt(SK.L * SK.C), f = 1 / T;
    $("vL").textContent = G(SK.L, "mH", 0); $("vC").textContent = G(SK.C, "µF", 0);
    $("skWerte").innerHTML = '<p><bdi dir="ltr" id="skF">f = 1 : (2π · √(L · C)) = ' + esc(f >= 1000 ? G(f, "kHz", 2) : G(f, "Hz", 1)) + '</bdi></p><p><bdi dir="ltr">T = ' + esc(G(T, "ms", 2)) + '</bdi></p><p class="muted"><span class="punktf" style="background:#f59e0b"></span> ' + esc(t("sk_el")) + ' · <span class="punktf" style="background:#2563eb"></span> ' + esc(t("sk_mag")) + " · " + esc(t("sk_zeit")) + "</p>";
  }

  function schleife(){
    var nr = ++IN.lauf;
    (function s(now){
      if(nr !== IN.lauf) return;
      if(!document.hidden && !$("s_erkl").hidden){ induktionSchritt(now); schwingBild(now); }
      requestAnimationFrame(s);
    })(performance.now());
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
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "fa_h", "fa_intro", "df_h", "df_intro", "in_h", "in_intro", "sk_h", "sk_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("faRaus").textContent = t("fa_raus"); $("faRein").textContent = t("fa_rein");
    $("tDfV").textContent = t("df_v") + ":"; $("tDfB").textContent = t("df_b") + ":"; $("tDfQ").textContent = t("df_q") + ":";
    document.querySelectorAll("#dfV button").forEach(function(b){ b.setAttribute("aria-label", t(b.dataset.v)); });
    $("dfRein").textContent = t("df_rein"); $("dfRaus").textContent = t("df_raus"); $("dfPos").textContent = t("df_pos"); $("dfNeg").textContent = t("df_neg");
    $("tPos").textContent = t("in_pos"); $("tN").textContent = t("in_n"); $("inAuto").textContent = t(IN.auto ? "in_stopp" : "in_auto"); $("tPol").textContent = t("in_pol");
    $("tL").textContent = t("sk_l"); $("tC").textContent = t("sk_c");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); faust(); dreiFinger(); induktionBild(); schwingWerte(); schwingBild(performance.now());
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("faRaus").addEventListener("click", function(){ FA.raus = true; faust(); });
  $("faRein").addEventListener("click", function(){ FA.raus = false; faust(); });
  document.querySelectorAll("#dfV button").forEach(function(b){ b.addEventListener("click", function(){ DF.v = b.dataset.v; dreiFinger(); }); });
  $("dfRein").addEventListener("click", function(){ DF.rein = true; dreiFinger(); });
  $("dfRaus").addEventListener("click", function(){ DF.rein = false; dreiFinger(); });
  $("dfPos").addEventListener("click", function(){ DF.pos = true; dreiFinger(); });
  $("dfNeg").addEventListener("click", function(){ DF.pos = false; dreiFinger(); });
  $("inX").addEventListener("input", function(){ IN.auto = false; $("inAuto").textContent = t("in_auto"); IN.pos = +$("inX").value; });
  $("inNs").addEventListener("input", function(){ IN.N = +$("inNs").value; });
  $("inNord").addEventListener("change", function(){ IN.nord = $("inNord").checked; IN.last = null; });
  $("inAuto").addEventListener("click", function(){ IN.auto = !IN.auto; IN.t0 = performance.now(); $("inAuto").textContent = t(IN.auto ? "in_stopp" : "in_auto"); });
  $("skLs").addEventListener("input", function(){ SK.L = +$("skLs").value * 1e-3; schwingWerte(); });
  $("skCs").addEventListener("input", function(){ SK.C = +$("skCs").value * 1e-6; schwingWerte(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles(); schleife();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.induktion") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.induktion") ? "ueben" : "erkl");
})();
