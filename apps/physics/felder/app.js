// ============================================================
// physik/felder/app.js – Kachel „Elektrische Felder“ (miStudia Physik, 15.12.2026, Gymnasium Ph12 statische elektrische Felder)
// Erklärung 1: Plattenkondensator – Spannung, Plattenabstand, Vorzeichen der Probeladung; homogene Feldlinien, E = U : d, Kraft F = q · E mit Pfeil.
// Erklärung 2: zwei Punktladungen (−3 … +3 nC) im Abstand r; Feldlinien numerisch verfolgt, Coulombkraft und anziehend/abstoßend.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.felder, Thema elektrische-felder:
//   Stufe 1 E = F : q · 2 Plattenkondensator E = U : d · 3 Kapazität C = ε₀ · A : d und Q = C · U · 4 Coulomb-Gesetz, Feld einer Punktladung
// ============================================================
(function(){
  "use strict";
  var PD = window.PF, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var K = 8.9875e9, EPS = 8.854e-12;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function dez(x){ var s = String(x); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function kraftE(F){ return F >= 1 ? G(F, "N", 3) : F >= 1e-3 ? G(F, "mN", 3) : G(F, "µN", 3); }
  function feldE(E){ return E >= 1e3 ? G(E, "kV/m", 3) : G(E, "V/m", 1); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["EF", "EF", "FE"]);
      if(A.art === "EF"){ w.q = wahl([2, 4, 5, 10, 20]) * 1e-9; w.F = wahl([0.1, 0.2, 0.5, 1, 2]) * 1e-3; w.E = w.F / w.q; A.geg = [["q", w.q, "nC"], ["F", w.F, "mN"]]; A.ges = ["E", "kN/C"]; A.si = w.E; }
      else { w.E = wahl([5, 10, 20, 50, 100]) * 1e3; w.q = wahl([1, 2, 5, 10]) * 1e-9; w.F = w.q * w.E; A.geg = [["q", w.q, "nC"], ["E", w.E, "kV/m"]]; A.ges = ["F", w.F >= 1e-3 ? "mN" : "µN"]; A.si = w.F; }
    } else if(lv === 2){
      A.art = wahl(["Ud", "Ud", "dU"]);
      if(A.art === "Ud"){ w.U = wahl([100, 200, 230, 400, 1000, 5000]); w.d = wahl([0.5, 1, 2, 4, 5]) * 0.01; w.E = w.U / w.d; A.geg = [["U", w.U, w.U >= 1000 ? "kV" : "V"], ["d", w.d, "cm"]]; A.ges = ["E", "kV/m"]; A.si = w.E; }
      else { w.E = wahl([10, 20, 25, 50, 100]) * 1e3; w.d = wahl([1, 2, 4, 5]) * 0.01; w.U = w.E * w.d; A.geg = [["E", w.E, "kV/m"], ["d", w.d, "cm"]]; A.ges = ["U", "V"]; A.si = w.U; }
    } else if(lv === 3){
      A.art = wahl(["kap", "kap", "lad"]);
      if(A.art === "kap"){ w.a = wahl([10, 20, 30, 40]) * 0.01; w.A = w.a * w.a; w.d = wahl([1, 2, 4, 5]) * 1e-3; w.C = EPS * w.A / w.d; A.geg = [["A", w.A, "cm²"], ["d", w.d, "mm"]]; A.ges = ["C", "pF"]; A.si = w.C; }
      else { w.C = wahl([10, 47, 100, 220, 470]) * 1e-6; w.U = wahl([5, 9, 12, 24]); w.Q = w.C * w.U; A.geg = [["C", w.C, "µF"], ["U", w.U, "V"]]; A.ges = ["Q", w.Q >= 1e-3 ? "mC" : "µC"]; A.si = w.Q; }
    } else {
      A.art = wahl(["coul", "coul", "coulE"]);
      if(A.art === "coul"){ w.q1 = wahl([1, 2, 5, 10]) * 1e-9; w.q2 = wahl([1, 2, 4, 5]) * 1e-9; w.r = wahl([1, 2, 3, 5, 10]) * 0.01; w.F = K * w.q1 * w.q2 / (w.r * w.r); A.geg = [["q₁", w.q1, "nC"], ["q₂", w.q2, "nC"], ["r", w.r, "cm"]]; A.ges = ["F", w.F >= 1e-3 ? "mN" : "µN"]; A.si = w.F; }
      else { w.q = wahl([1, 2, 5, 10]) * 1e-9; w.r = wahl([5, 10, 20, 50]) * 0.01; w.E = K * w.q / (w.r * w.r); A.geg = [["q", w.q, "nC"], ["r", w.r, "cm"]]; A.ges = ["E", w.E >= 1e3 ? "kN/C" : "N/C"]; A.si = w.E; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){ return G(x[1], x[2], 4); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function sci(x, e){ var p = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, p), H = "⁰¹²³⁴⁵⁶⁷⁸⁹"; return dez(Math.round(m * 100) / 100) + " · 10" + (p < 0 ? "⁻" : "") + String(Math.abs(p)).split("").map(function(d){ return H[+d]; }).join("") + (e ? " " + e : ""); }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3);
    switch(A.art){
      case "EF": return ["E = F : q", "E = " + geg(A, "F") + " : " + geg(A, "q") + " = " + sci(w.F, "N") + " : " + sci(w.q, "C") + " = " + e];
      case "FE": return ["E = F : q → F = q · E", "F = " + sci(w.q, "C") + " · " + geg(A, "E") + " = " + e];
      case "Ud": return ["E = U : d", "E = " + geg(A, "U") + " : " + G(w.d, "m", 3) + " = " + e];
      case "dU": return ["E = U : d → U = E · d", "U = " + geg(A, "E") + " · " + G(w.d, "m", 3) + " = " + e];
      case "kap": return ["C = ε₀ · A : d", "C = " + dez("8.85") + " · 10⁻¹² As/(Vm) · " + G(w.A, "m²", 4) + " : " + G(w.d, "m", 4) + " = " + e];
      case "lad": return ["Q = C · U", "Q = " + geg(A, "C") + " · " + geg(A, "U") + " = " + e];
      case "coul": return ["F = k · q₁ · q₂ : r²", "F = " + dez("8.99") + " · 10⁹ N·m²/C² · " + sci(w.q1, "C") + " · " + sci(w.q2, "C") + " : (" + G(w.r, "m", 3) + ")² = " + e];
      default: return ["E = k · q : r²", "E = " + dez("8.99") + " · 10⁹ N·m²/C² · " + sci(w.q, "C") + " : (" + G(w.r, "m", 3) + ")² = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t("f" + (A.lv === 1 ? 1 : A.lv === 2 ? 2 : A.lv === 3 ? 3 : A.art === "coul" ? 4 : 5))), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.felder", topics: ["elektrische-felder"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "elektrische-felder"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Plattenkondensator ----------
  var PK = { U: 200, d: 0.04, pos: true, Q: 2e-9 };
  function platte(){
    var W = 600, H = 240, xl = 170, xr = 430, h = "", E = PK.U / PK.d, n = Math.max(3, Math.min(14, Math.round(3 + E / 6000)));
    h += '<rect x="' + (xl - 12) + '" y="20" width="12" height="200" fill="#dc2626"/><rect x="' + xr + '" y="20" width="12" height="200" fill="#2563eb"/>';
    h += '<text x="' + (xl - 6) + '" y="14" class="kt b" text-anchor="middle">+</text><text x="' + (xr + 6) + '" y="14" class="kt b" text-anchor="middle">−</text>';
    for(var i = 0; i < n; i++){ var y = 30 + 180 * (i + 0.5) / n; h += '<line x1="' + (xl + 4) + '" y1="' + y.toFixed(1) + '" x2="' + (xr - 6) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-width="1.3" opacity=".55" marker-end="url(#pf)"/>'; }
    var F = PK.Q * E, L = Math.min(120, 18 + 22 * Math.log10(1 + F / 1e-6)), cx = 300, cy = 120, dir = PK.pos ? 1 : -1;
    h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + dir * L).toFixed(1) + '" y2="' + cy + '" stroke="#16a34a" stroke-width="4" marker-end="url(#pf2)"/>';
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (PK.pos ? "#dc2626" : "#2563eb") + '"/><text x="' + cx + '" y="' + (cy + 5) + '" class="kt b weiss" text-anchor="middle">' + (PK.pos ? "+" : "−") + "</text>";
    h += '<text x="' + (cx + dir * (L + 14)).toFixed(1) + '" y="' + (cy - 10) + '" class="kt b" fill="#16a34a" text-anchor="middle">F</text>';
    h += '<path d="M' + xl + ' 230 L' + xr + ' 230" stroke="currentColor" marker-start="url(#pf3)" marker-end="url(#pf3)"/><text x="300" y="228" class="kt klein" text-anchor="middle" dy="-4">d = ' + esc(G(PK.d, "cm", 1)) + "</text>";
    var defs = '<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker><marker id="pf2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#16a34a"/></marker><marker id="pf3" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs>';
    $("pkBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgPk" data-n="' + n + '" role="img" aria-label="' + esc(t("pk_h")) + '">' + defs + h + "</svg>";
    $("vU").textContent = G(PK.U, "V", 0); $("vD").textContent = G(PK.d, "cm", 1);
    $("pkWerte").innerHTML = '<p><bdi dir="ltr" id="pkE">' + esc(t("feld") + ": E = U : d = " + G(PK.U, "V", 0) + " : " + G(PK.d, "m", 3) + " = " + feldE(E)) + '</bdi></p><p><bdi dir="ltr" id="pkF">' + esc(t("kraft") + ": F = q · E = " + G(PK.Q, "nC", 0) + " · " + feldE(E) + " = " + kraftE(F)) + "</bdi></p><p><b>" + esc(t(PK.pos ? "rPos" : "rNeg")) + "</b></p>";
    $("pkPos").setAttribute("aria-pressed", String(PK.pos)); $("pkNeg").setAttribute("aria-pressed", String(!PK.pos));
  }

  // ---------- Erklärung 2: Punktladungen ----------
  var PL = { q1: 2, q2: -2, r: 0.1 };
  function ladungen(){
    var W = 600, H = 300, dpx = 60 + 2000 * PL.r, Q = [{ x: 300 - dpx / 2, y: 150, q: PL.q1 }, { x: 300 + dpx / 2, y: 150, q: PL.q2 }], h = "", linien = 0;
    function feld(x, y){ var ex = 0, ey = 0; Q.forEach(function(c){ if(!c.q) return; var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r3 = r2 * Math.sqrt(r2); ex += c.q * dx / r3; ey += c.q * dy / r3; }); return [ex, ey]; }
    var start = Q.filter(function(c){ return c.q > 0; }), sgn = 1;
    if(!start.length){ start = Q.filter(function(c){ return c.q < 0; }); sgn = -1; }
    start.forEach(function(c){
      var n = 6 * Math.abs(c.q);
      for(var i = 0; i < n; i++){
        var a = 2 * Math.PI * (i + 0.5) / n, x = c.x + 14 * Math.cos(a), y = c.y + 14 * Math.sin(a), d = "M" + x.toFixed(1) + " " + y.toFixed(1), ende = false;
        for(var s = 0; s < 500 && !ende; s++){
          var e = feld(x, y), l = Math.hypot(e[0], e[1]); if(!l) break;
          x += sgn * 3 * e[0] / l; y += sgn * 3 * e[1] / l; d += " L" + x.toFixed(1) + " " + y.toFixed(1);
          if(x < -20 || x > 620 || y < -20 || y > 320) ende = true;
          Q.forEach(function(o){ if(o !== c && o.q && Math.hypot(x - o.x, y - o.y) < 12) ende = true; });
        }
        h += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"/>'; linien++;
      }
    });
    Q.forEach(function(c){ var f = c.q > 0 ? "#dc2626" : c.q < 0 ? "#2563eb" : "#94a3b8"; h += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y + '" r="12" fill="' + f + '"/><text x="' + c.x.toFixed(1) + '" y="' + (c.y + 5) + '" class="kt b weiss" text-anchor="middle">' + (c.q > 0 ? "+" : c.q < 0 ? "−" : "0") + "</text>"; });
    $("plBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgPl" data-linien="' + linien + '" role="img" aria-label="' + esc(t("pl_h")) + '">' + h + "</svg>";
    var F = K * Math.abs(PL.q1 * PL.q2) * 1e-18 / (PL.r * PL.r), art = !PL.q1 || !PL.q2 ? "keine" : PL.q1 * PL.q2 > 0 ? "abst" : "anz";
    $("vQ1").textContent = (PL.q1 > 0 ? "+" : PL.q1 < 0 ? "−" : "") + G(Math.abs(PL.q1) * 1e-9, "nC", 0); $("vQ2").textContent = (PL.q2 > 0 ? "+" : PL.q2 < 0 ? "−" : "") + G(Math.abs(PL.q2) * 1e-9, "nC", 0); $("vR").textContent = G(PL.r, "cm", 0);
    $("plWerte").innerHTML = '<p><bdi dir="ltr" id="plF">' + esc(t("coul") + ": F = k · |q₁ · q₂| : r² = " + kraftE(F)) + '</bdi></p><p><b id="plArt">' + esc(t(art)) + "</b></p>";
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
    ["titel", "vorschau", "pk_h", "pk_intro", "pl_h", "pl_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tU").textContent = t("tU"); $("tD").textContent = t("tD"); $("tQ").textContent = t("tQ"); $("pkPos").textContent = "+ " + t("pos"); $("pkNeg").textContent = "− " + t("neg");
    $("tQ1").textContent = t("tQ1"); $("tQ2").textContent = t("tQ2"); $("tR").textContent = t("tR");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); platte(); ladungen();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("sU").addEventListener("input", function(){ PK.U = +$("sU").value; platte(); });
  $("sD").addEventListener("input", function(){ PK.d = +$("sD").value / 100; platte(); });
  $("pkPos").addEventListener("click", function(){ PK.pos = true; platte(); });
  $("pkNeg").addEventListener("click", function(){ PK.pos = false; platte(); });
  $("sQ1").addEventListener("input", function(){ PL.q1 = +$("sQ1").value; ladungen(); });
  $("sQ2").addEventListener("input", function(){ PL.q2 = +$("sQ2").value; ladungen(); });
  $("sR").addEventListener("input", function(){ PL.r = +$("sR").value / 100; ladungen(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.felder") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.felder") ? "ueben" : "erkl");
})();
