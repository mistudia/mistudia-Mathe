// ============================================================
// physik/strom/app.js – Kachel „Elektrischer Strom“ (miStudia Physik, 15.12.2026)
// Erklärung: Stromkreis zum Einstellen (U, R₁, R₂; einzeln / Reihe / parallel) mit Lampe und Strommesser, Formeln.
// Üben über die Aufgaben-Engine (Fach physics):
//   physics.strom      Stufe 1 Ohm’sches Gesetz (V, A, Ω) · 2 mit mA und kΩ · 3 Reihen- und Parallelschaltung
//   physics.leistung   Stufe 4 Leistung P = U · I und Energie E = P · t (W, Wh, kWh)
// Antworten als Größen mit Einheit (/physics-core/groessen.js), Toleranz 1 %.
// Lehrplan: Gymnasium Ph8 1, Ph9 1.2 · Realschule Ph9 3, Ph10 2 · Mittelschule NT7 4, NT8 2 (apps/physics/curriculum/by.json).
// ============================================================
(function(){
  "use strict";
  var PS = window.PS, lang = window.MS_CORE ? MS_CORE.sprache(PS) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PS[lang] && PS[lang][k]) || PS.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function si(w, e){ return w * MS_GR.einheit(e).f; }

  // ---------- Aufgaben ----------
  // Größe: [Zeichen, SI-Wert, Anzeige-Einheit]; R.f = Formel, in der die Zeichen ersetzt werden; R.e = Rechen-Einheiten
  function erzeugeA(lv){
    var g = {}, E = {}, ziel, ctx, f, geg, re = { U: "V", I: "A", R: "Ω", "R₁": "Ω", "R₂": "Ω", P: "W", E: "Wh", t: "h" };
    if(lv === 1){
      ctx = wahl(["lampe", "draht", "wid"]);
      if(ctx === "draht"){ var I0 = wahl([2, 4, 5, 8, 10]); g = { U: 230, I: I0, R: 230 / I0 }; }
      else { var R0 = wahl([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 50]), I1 = wahl([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1, 1.2, 1.5, 2]); if(R0 * I1 > 24) I1 = wahl([0.1, 0.2, 0.25]); g = { U: R0 * I1, I: I1, R: R0 }; }
      E = { U: "V", I: "A", R: "Ω" }; ziel = wahl(["U", "I", "R"]);
    } else if(lv === 2){
      ctx = wahl(["led", "wid"]);
      if(ctx === "led"){ var U2 = wahl([3, 4.5, 5, 6, 9, 12]), Im = wahl([5, 10, 15, 20, 25, 30]), Rr = U2 / (Im / 1000); g = { U: U2, I: Im / 1000, R: Rr }; E = { U: "V", I: "mA", R: Rr >= 1000 ? "kΩ" : "Ω" }; }
      else { var Rk = wahl([1, 2, 2.5, 4, 5, 10]), U3 = wahl([5, 9, 10, 12, 20]); g = { U: U3, I: U3 / (Rk * 1000), R: Rk * 1000 }; E = { U: "V", I: "mA", R: "kΩ" }; }
      ziel = wahl(["U", "I", "R"]);
    } else if(lv === 3){
      ctx = wahl(["reihe", "parallel"]);
      var P2 = ctx === "reihe" ? wahl([[2, 4], [3, 9], [5, 10], [10, 20], [4, 8], [6, 6], [15, 5], [20, 40]]) : wahl([[6, 3], [12, 6], [10, 10], [20, 30], [12, 4], [60, 30], [4, 4], [15, 10]]);
      var Rg = ctx === "reihe" ? P2[0] + P2[1] : P2[0] * P2[1] / (P2[0] + P2[1]), U4 = wahl([6, 9, 12, 24]);
      g = { "R₁": P2[0], "R₂": P2[1], R: Rg, U: U4, I: U4 / Rg }; E = { "R₁": "Ω", "R₂": "Ω", R: "Ω", U: "V", I: "A" };
      ziel = wahl(["R", "I"]); geg = ziel === "R" ? ["R₁", "R₂"] : ["R₁", "R₂", "U"];
      f = ziel === "R" ? (ctx === "reihe" ? "R = R₁ + R₂" : "R = R₁ · R₂ : (R₁ + R₂)") : (ctx === "reihe" ? "I = U : (R₁ + R₂)" : "I = U : R");
      if(ziel === "I" && ctx === "parallel") geg = ["R₁", "R₂", "U"];
    } else {
      ctx = wahl(["kocher", "lade", "lampeP"]);
      if(ctx === "kocher"){ var Ik = wahl([3, 5, 8, 10]); g = { U: 230, I: Ik, P: 230 * Ik, t: wahl([0.05, 0.1, 0.25, 0.5]) }; }
      else if(ctx === "lade"){ var Il = wahl([1, 2, 3]); g = { U: 5, I: Il, P: 5 * Il, t: wahl([1, 2, 3, 4]) }; }
      else { var Pl = wahl([5, 8, 10, 12, 20]); g = { U: 230, I: Pl / 230, P: Pl, t: wahl([2, 4, 5, 10, 50, 100]) }; }
      g.E = g.P * g.t;
      E = { U: "V", I: "A", P: "W", t: "h", E: g.E >= 1000 ? "kWh" : "Wh" };
      ziel = ctx === "lampeP" ? wahl(["E", "E", "I"]) : wahl(["P", "I", "E"]);
      geg = ziel === "P" ? ["U", "I"] : ziel === "I" ? ["P", "U"] : ["P", "t"];
      f = ziel === "P" ? "P = U · I" : ziel === "I" ? "I = P : U" : "E = P · t";
    }
    if(!f) f = ziel === "U" ? "U = R · I" : ziel === "I" ? "I = U : R" : "R = U : I";
    if(!geg) geg = ["U", "I", "R"].filter(function(k){ return k !== ziel; });
    // SI-Werte (Rechnung oben in Rechen-Einheiten V, A, Ω, W, h, Wh)
    var S = {}; Object.keys(g).forEach(function(k){ S[k] = si(g[k], re[k]); });
    var e = MS_GR.einheit(E[ziel]);
    return { lv: lv, ctx: ctx, f: f, re: re, geg: geg.map(function(k){ return [k, S[k], E[k]]; }), ges: [ziel, E[ziel]], si: S[ziel], dim: e.dim.slice() };
  }
  function wert(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return A.geg[i]; return null; }
  function einsetzen(A){
    var zeilen = [], umr = A.geg.filter(function(x){ return x[2] !== A.re[x[0]]; });
    if(umr.length) zeilen.push(umr.map(function(x){ return x[0] + " = " + G(x[1], x[2]) + " = " + G(x[1], A.re[x[0]]); }).join(" · "));
    var rechts = A.f.split(" = ")[1].replace(/R₁|R₂|[UIRPEt]/g, function(m){ var w = wert(A, m); return w ? G(w[1], A.re[m]) : m; });
    return { zeilen: zeilen, ein: A.ges[0] + " = " + rechts };
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.01 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 4).replace(" ", " "); }
  function hinweise(A){ var E = einsetzen(A); return [t(A.lv === 4 ? "f3" : A.lv === 3 ? "f2" : "f1"), E.zeilen.concat([E.ein + " = ?"]).join("<br>")]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.strom", topics: ["elektrischer-strom"], levels: [1, 2, 3],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;
  var TASK4 = window.MS_TASK ? MS_TASK.register({ id: "physics.leistung", topics: ["elektrische-energie"], levels: [4],
    generate: function(seed){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(4); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Schaltbild (für Aufgaben der Stufe 3 und die Erklärung) ----------
  function schaltung(art, werte){
    // art: "einzeln" | "reihe" | "parallel"; werte: { U, R1, R2, I, hell (0–1) }
    var W = 360, H = art === "parallel" ? 220 : 170, s = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" role="img" aria-hidden="true">';
    var D = 'stroke="currentColor" stroke-width="3" fill="none"';
    function wid(x, y, txt, quer){ return quer ? '<rect x="' + (x - 26) + '" y="' + (y - 10) + '" width="52" height="20" rx="3" fill="var(--wid)" stroke="currentColor" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 32) + '" text-anchor="middle" class="kt">' + txt + "</text>" : ""; }
    // Batterie unten links, Leitung als Rechteck
    s += '<path d="M40 ' + (H - 40) + ' V40 H320 V' + (H - 40) + ' H200" ' + D + '/><path d="M160 ' + (H - 40) + ' H40" ' + D + "/>";
    s += '<line x1="168" y1="' + (H - 56) + '" x2="168" y2="' + (H - 24) + '" stroke="currentColor" stroke-width="3"/><line x1="190" y1="' + (H - 48) + '" x2="190" y2="' + (H - 32) + '" stroke="currentColor" stroke-width="6"/>';
    s += '<text x="179" y="' + (H - 8) + '" text-anchor="middle" class="kt">U = ' + esc(werte.U) + "</text>";
    // Strommesser links
    s += '<circle cx="40" cy="' + (H / 2) + '" r="15" fill="var(--bg)" stroke="currentColor" stroke-width="2.5"/><text x="40" y="' + (H / 2 + 5) + '" text-anchor="middle" class="kt b">A</text>';
    if(werte.I) s += '<text x="62" y="' + (H / 2 + 5) + '" class="kt">' + esc(werte.I) + "</text>";
    if(art === "parallel"){
      s += '<path d="M140 40 V115 H280 V40" ' + D + "/>";
      s += wid(210, 40, "R₁ = " + esc(werte.R1), true) + wid(210, 115, "R₂ = " + esc(werte.R2), true);
    } else if(art === "reihe"){
      s += wid(140, 40, "R₁ = " + esc(werte.R1), true) + wid(250, 40, "R₂ = " + esc(werte.R2), true);
    } else {
      // Lampe oben rechts: Glühfaden + Schein
      var h = Math.max(0, Math.min(1, werte.hell || 0));
      s += '<circle cx="200" cy="40" r="' + (14 + 22 * h) + '" fill="#fde047" fill-opacity="' + (0.15 + 0.6 * h).toFixed(2) + '"/>';
      s += '<circle cx="200" cy="40" r="14" fill="var(--bg)" stroke="currentColor" stroke-width="2.5"/><path d="M190 30 L210 50 M210 30 L190 50" stroke="currentColor" stroke-width="2.5"/>';
      s += '<text x="200" y="80" text-anchor="middle" class="kt">R = ' + esc(werte.R1) + "</text>";
    }
    return s + "</svg>";
  }

  // ---------- Erklärung: Stromkreis zum Einstellen ----------
  var art = "einzeln";
  function erklaeren(){
    var U = +$("eU").value, R1 = +$("eR1").value, R2 = +$("eR2").value, Rg = art === "einzeln" ? R1 : art === "reihe" ? R1 + R2 : R1 * R2 / (R1 + R2), I = U / Rg, P = U * I;
    $("vU").textContent = G(U, "V", 1); $("vR1").textContent = G(R1, "Ω", 0); $("vR2").textContent = G(R2, "Ω", 0);
    $("r2Zeile").hidden = art === "einzeln";
    $("eBild").innerHTML = schaltung(art, { U: G(U, "V", 1), R1: G(R1, "Ω", 0), R2: G(R2, "Ω", 0), I: G(I, "A", 2), hell: P / 6 });
    var z = [];
    if(art !== "einzeln") z.push(t("gesamt") + ": R = " + (art === "reihe" ? G(R1, "Ω", 0) + " + " + G(R2, "Ω", 0) : G(R1, "Ω", 0) + " · " + G(R2, "Ω", 0) + " : (" + G(R1, "Ω", 0) + " + " + G(R2, "Ω", 0) + ")") + " = " + G(Rg, "Ω", 2));
    z.push(t("strom") + ": I = U : R = " + G(U, "V", 1) + " : " + G(Rg, "Ω", 2) + " = " + G(I, "A", 3));
    z.push(t("leistung") + ": P = U · I = " + G(U, "V", 1) + " · " + G(I, "A", 3) + " = " + G(P, "W", 2));
    $("eRech").innerHTML = z.map(function(l){ return '<p><bdi dir="ltr">' + esc(l).replace(/^([^:]+:)/, "<b>$1</b>") + "</bdi></p>"; }).join("");
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("uBild").innerHTML = A.lv === 3 ? schaltung(A.ctx, { U: wert(A, "U") ? G(wert(A, "U")[1], "V") : "?", R1: G(wert(A, "R₁")[1], "Ω"), R2: G(wert(A, "R₂")[1], "Ω") }) : "";
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2])) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    var D = stufe === 4 ? TASK4 : TASK;
    if(D){ A = MS_TASK.erzeuge(D.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){
    var E = einsetzen(A), r = A.re[A.ges[0]];
    return "<b>" + esc(t("loesungIst")) + ":</b><br><bdi dir=\"ltr\">" + esc(A.f) + "<br>" + E.zeilen.map(esc).join("<br>") + (E.zeilen.length ? "<br>" : "")
      + esc(E.ein) + " = " + esc(G(A.si, r)) + (A.ges[1] !== r ? " = " + esc(G(A.si, A.ges[1])) : "") + "</bdi>";
  }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefe(){
    if(fertig) return;
    var C = checkA(A, $("eingabe").value), m = $("meldung");
    if(C.ungueltig){ m.className = "meldung schlecht"; m.textContent = C.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(C.ungueltig); return; }
    versuch++;
    if(C.ok){ m.className = "meldung gut"; m.textContent = t("richtig"); ende(true); return; }
    m.className = "meldung schlecht";
    if(C.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }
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
    ["titel", "vorschau", "e_h", "e_intro", "f1", "f2", "f3", "zeichen", "sicher", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    document.querySelectorAll("#artWahl button").forEach(function(b){ b.textContent = t(b.dataset.a); b.setAttribute("aria-pressed", String(b.dataset.a === art)); });
    $("tR1").textContent = t("r1"); $("tR2").textContent = t("r2");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); erklaeren();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  document.querySelectorAll("#artWahl button").forEach(function(b){ b.addEventListener("click", function(){ art = b.dataset.a; alles(); }); });
  ["eU", "eR1", "eR2"].forEach(function(id){ $(id).addEventListener("input", erklaeren); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PS[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && /^physics\.(strom|leistung)$/.test(v.type)) stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && /^physics\.(strom|leistung)$/.test(v.type)) ? "ueben" : "erkl");
})();
