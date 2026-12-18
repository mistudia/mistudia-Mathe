// ============================================================
// physik/druck/app.js – Kachel „Druck und Auftrieb“ (miStudia Physik, 15.12.2026)
// Erklärung: Kiste auf weichem Boden (p = F : A), Taucher in Wasser/Meerwasser/Öl (p = ρ · g · h),
//            Körper unter Wasser mit Pfeilen für Gewichtskraft und Auftrieb (F_A = ρ_Fl · g · V).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.druck, Thema „druck-auftrieb“:
//   Stufe 1 p = F : A (N, cm², N/cm²) · 2 mit Pa, hPa, kPa, m² · 3 Schweredruck · 4 Auftrieb
// Antworten als Größen mit Einheit (/physics-core/groessen.js), Toleranz 1 %.
// ============================================================
(function(){
  "use strict";
  var PD = window.PDR, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var FL = { wasser: 1000, meer: 1030, oel: 900 };                    // kg/m³
  var ST = { holz: 500, eis: 920, alu: 2700, eisen: 7900 };            // kg/m³
  var GG = 9.81;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function si(w, e){ return w * MS_GR.einheit(e).f; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var g, E, re, ziel, f, ctx, cv = {};
    if(lv === 1){
      var a1 = wahl([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 250]), p1 = wahl([0.5, 1, 2, 2.5, 4, 5, 8, 10, 20, 25]);
      g = { p: p1, F: p1 * a1, A: a1 }; E = { p: "N/cm²", F: "N", A: "cm²" }; re = E;
      ziel = wahl(["p", "p", "F", "A"]); ctx = wahl(["kiste", "stempel"]);
      f = { p: "p = F : A", F: "F = p · A", A: "A = F : p" }[ziel];
    } else if(lv === 2){
      var a2 = wahl([200, 250, 400, 500, 1000, 2000, 2500, 4000]), F2 = wahl([500, 600, 700, 750, 800, 900, 1000]), ae = wahl(["cm²", "cm²", "m²"]);
      g = { p: F2 / (a2 / 1e4), F: F2, A: a2 / 1e4 }; E = { p: wahl(["kPa", "Pa", "hPa"]), F: "N", A: ae }; re = { p: "Pa", F: "N", A: "m²" };
      ziel = wahl(["p", "p", "F", "A"]); ctx = "schnee"; if(ziel === "A") E.A = "cm²";
      f = { p: "p = F : A", F: "F = p · A", A: "A = F : p" }[ziel];
    } else if(lv === 3){
      var fl = wahl(["wasser", "wasser", "meer", "oel"]), h = wahl([2, 3, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
      g = { p: FL[fl] * GG * h, "ρ": FL[fl], g: GG, h: h }; E = { p: wahl(["kPa", "bar", "hPa"]), "ρ": "kg/m³", g: "N/kg", h: "m" }; re = { p: "Pa", "ρ": "kg/m³", g: "N/kg", h: "m" };
      ziel = wahl(["p", "p", "h"]); ctx = ziel === "p" ? "taucher" : "tauchT"; cv.f = fl;
      if(ziel === "h"){ E.p = "kPa"; g.p = Math.round(g.p / 100) * 100; g.h = g.p / (FL[fl] * GG); }
      f = { p: "p = ρ · g · h", h: "h = p : (ρ · g)" }[ziel];
    } else {
      var fl4 = wahl(["wasser", "wasser", "meer", "oel"]), Vc = wahl([100, 200, 250, 400, 500, 1000, 2000, 2500, 5000]), ve = wahl(["cm³", "cm³", "l", "dm³"]);
      g = { "F_A": FL[fl4] * GG * Vc / 1e6, "ρ": FL[fl4], g: GG, V: Vc / 1e6 }; E = { "F_A": "N", "ρ": "kg/m³", g: "N/kg", V: ve }; re = { "F_A": "N", "ρ": "kg/m³", g: "N/kg", V: "m³" };
      ziel = wahl(["F_A", "F_A", "V"]); ctx = ziel === "V" ? "koerperV" : "koerper"; cv.f = fl4;
      if(ziel === "V") E.V = "cm³";
      f = { "F_A": "F_A = ρ · g · V", V: "V = F_A : (ρ · g)" }[ziel];
    }
    var S = {}; Object.keys(g).forEach(function(k){ S[k] = si(g[k], re[k]); });   // g in Recheneinheiten (re), angezeigt in E
    var geg = Object.keys(g).filter(function(k){ return k !== ziel; }), e = MS_GR.einheit(E[ziel]);
    return { lv: lv, ctx: ctx, cv: cv, f: f, re: re, geg: geg.map(function(k){ return [k, S[k], E[k]]; }), ges: [ziel, E[ziel]], si: S[ziel], dim: e.dim.slice() };
  }
  function wert(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return A.geg[i]; return null; }
  function einsetzen(A){
    var zeilen = [], umr = A.geg.filter(function(x){ return x[2] !== A.re[x[0]]; });
    if(umr.length) zeilen.push(umr.map(function(x){ return x[0] + " = " + G(x[1], x[2]) + " = " + G(x[1], A.re[x[0]], 4); }).join(" · "));
    var rechts = A.f.split(" = ")[1].replace(/F_A|ρ|[pFAghV]/g, function(m){ var w = wert(A, m); return w ? G(w[1], A.re[m], 4) : m; });
    return { zeilen: zeilen, ein: A.ges[0] + " = " + rechts };
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.01 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 4).replace(" ", " "); }
  function hinweise(A){ var E = einsetzen(A); return [t(A.lv <= 2 ? "f1" : A.lv === 3 ? "f2" : "f3"), E.zeilen.concat([E.ein + " = ?"]).join("<br>")]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.druck", topics: ["druck-auftrieb"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung ----------
  var PFEIL = '<marker id="MID" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="FARBE"/></marker>';
  function pfeil(id, farbe){ return PFEIL.replace("MID", id).replace("FARBE", farbe); }
  function bildDruck(F, Acm, p){
    // Kiste: Breite ~ Wurzel der Fläche, Einsinken ~ log(Druck); vorne eine halbdurchsichtige Bodenschicht, damit das Einsinken sichtbar wird
    var b = Math.max(16, Math.min(220, Math.sqrt(Acm) * 7)), tief = Math.max(2, Math.min(50, 14 * Math.log10(1 + p * 4))), x = 150 - b / 2, h = 60, oben = 120 + tief - h;
    return '<svg viewBox="0 0 300 200" class="kreis" role="img" aria-hidden="true"><rect x="10" y="120" width="280" height="70" fill="var(--boden)"/>' +
      '<rect x="' + x + '" y="' + oben + '" width="' + b + '" height="' + h + '" rx="3" fill="var(--wuerfel)" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="' + (x - 6) + '" y="120" width="' + (b + 12) + '" height="' + tief + '" fill="var(--boden)" opacity=".75"/><line x1="10" y1="120" x2="290" y2="120" stroke="currentColor" stroke-width="1" opacity=".5"/>' +
      '<line x1="150" y1="' + (oben - 42) + '" x2="150" y2="' + (oben - 8) + '" stroke="#b91c1c" stroke-width="4" marker-end="url(#pf)"/>' +
      '<text x="160" y="' + (oben - 24) + '" class="kt">F</text><defs>' + pfeil("pf", "#b91c1c") + "</defs></svg>";
  }
  function bildTief(h){
    var y = 60 + h * 1.2, l = Math.min(28, 6 + h * 0.3), r = 9;
    return '<svg viewBox="0 0 300 200" class="kreis" role="img" aria-hidden="true"><rect x="20" y="30" width="260" height="165" fill="var(--wasser)"/>' +
      '<line x1="20" y1="30" x2="280" y2="30" stroke="currentColor" stroke-width="2"/><line x1="50" y1="30" x2="50" y2="' + y + '" stroke="#7c3aed" stroke-width="2"/><text x="56" y="' + ((30 + y) / 2 + 4).toFixed(0) + '" class="kt">h</text>' +
      '<circle cx="160" cy="' + y + '" r="' + r + '" fill="var(--wuerfel)" stroke="currentColor" stroke-width="2"/>' +
      [[-1, 0], [1, 0], [0, -1], [0, 1]].map(function(d){ var a = r + 6 + l, e = r + 6; return '<line x1="' + (160 + d[0] * a) + '" y1="' + (y + d[1] * a) + '" x2="' + (160 + d[0] * e) + '" y2="' + (y + d[1] * e) + '" stroke="#b91c1c" stroke-width="3" marker-end="url(#pt)"/>'; }).join("") +
      "<defs>" + pfeil("pt", "#b91c1c") + "</defs></svg>";
  }
  function bildAuftrieb(FG, FA){
    var m = Math.max(FG, FA), lg = 15 + 60 * FG / m, la = 15 + 60 * FA / m, y = 125;
    return '<svg viewBox="0 0 300 240" class="kreis" role="img" aria-hidden="true"><rect x="20" y="30" width="260" height="200" fill="var(--wasser)"/>' +
      '<path d="M20 15 V230 H280 V15" fill="none" stroke="currentColor" stroke-width="3"/><rect x="130" y="' + (y - 20) + '" width="40" height="40" rx="3" fill="var(--wuerfel)" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="140" y1="' + (y + 20) + '" x2="140" y2="' + (y + 20 + lg) + '" stroke="#b91c1c" stroke-width="4" marker-end="url(#pa1)"/>' +
      '<line x1="160" y1="' + (y - 20) + '" x2="160" y2="' + (y - 20 - la) + '" stroke="#1d4ed8" stroke-width="4" marker-end="url(#pa2)"/>' +
      '<text x="104" y="' + (y + 20 + lg / 2) + '" class="kt">F_G</text><text x="168" y="' + (y - 20 - la / 2) + '" class="kt">F_A</text>' +
      "<defs>" + pfeil("pa1", "#b91c1c") + pfeil("pa2", "#1d4ed8") + "</defs></svg>";
  }
  function zeile(s){ return '<p><bdi dir="ltr">' + s + "</bdi></p>"; }
  function erklaeren(){
    var F = +$("eF").value, Ac = +$("eA").value, p = F / Ac;      // N/cm²
    $("vF").textContent = G(F, "N", 0); $("vA").textContent = G(Ac / 1e4, "cm²", 0);
    $("pBild").innerHTML = bildDruck(F, Ac, p);
    $("pRech").innerHTML = zeile("p = F : A = " + esc(G(F, "N", 0) + " : " + G(Ac / 1e4, "cm²", 0) + " = " + G(p * 1e4, "N/cm²", 3) + " = " + G(p * 1e4, "kPa", 3)));
    var fl = $("eFl").value, h = +$("eH").value, ps = FL[fl] * GG * h;
    $("vH").textContent = G(h, "m", 0);
    $("sBild").innerHTML = bildTief(h);
    $("sRech").innerHTML = zeile("p = ρ · g · h = " + esc(G(FL[fl], "kg/m³", 4) + " · " + G(GG, "N/kg", 3) + " · " + G(h, "m", 0) + " = " + G(ps, "kPa", 3) + " ≈ " + G(ps, "bar", 2))) +
      zeile("<b>" + esc(t("luft")) + ":</b> " + esc(G(ps + 101300, "bar", 3)));
    var st = $("eSt").value, fl2 = $("eFl2").value, V = +$("eV").value / 1e6, FG = ST[st] * GG * V, FA = FL[fl2] * GG * V;
    $("vV").textContent = G(V, "cm³", 0);
    $("aBild").innerHTML = bildAuftrieb(FG, FA);
    $("aRech").innerHTML = zeile("<b>" + esc(t("gewicht")) + ":</b> F_G = ρ_K · g · V = " + esc(G(FG, "N", 3))) + zeile("<b>" + esc(t("auftrieb")) + ":</b> F_A = ρ_Fl · g · V = " + esc(G(FA, "N", 3))) +
      "<p><b>" + esc(FA > FG ? t("steigt") : FA < FG ? t("sinkt") : t("schwebt")) + "</b> (F_A " + (FA > FG ? "&gt;" : FA < FG ? "&lt;" : "=") + " F_G)</p>";
  }

  // ---------- Üben ----------
  function ctxText(A){ return t("ctx")[A.ctx].replace("{f}", A.cv.f ? t("fl")[A.cv.f] : ""); }
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = ctxText(A);
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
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
  function loesungHtml(){
    var E = einsetzen(A), r = A.re[A.ges[0]];
    return "<b>" + esc(t("loesungIst")) + ":</b><br><bdi dir=\"ltr\">" + esc(A.f) + "<br>" + E.zeilen.map(esc).join("<br>") + (E.zeilen.length ? "<br>" : "")
      + esc(E.ein) + " = " + esc(G(A.si, r, 4)) + (A.ges[1] !== r ? " = " + esc(G(A.si, A.ges[1], 4)) : "") + "</bdi>";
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
  function optionen(id, L, text){ var w = $(id).value || Object.keys(L)[0]; $(id).innerHTML = Object.keys(L).map(function(k){ return '<option value="' + k + '">' + esc(text(k)) + "</option>"; }).join(""); $(id).value = w; }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "p_h", "p_intro", "s_h", "s_intro", "a_h", "a_intro", "f1", "f2", "f3", "f4", "zeichen", "lehrplan", "fl_h", "fl_t", "fl_a"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tF").textContent = t("kraft"); $("tA").textContent = t("flaeche"); $("tFl").textContent = t("fluessigkeit"); $("tH").textContent = t("tiefe");
    $("tSt").textContent = t("stoff"); $("tFl2").textContent = t("fluessigkeit"); $("tV").textContent = t("volumen");
    var flT = function(k){ return t("fl")[k] + " (" + G(FL[k], "kg/m³", 4) + ")"; };
    optionen("eFl", FL, flT); optionen("eFl2", FL, flT); optionen("eSt", ST, function(k){ return t("st")[k] + " (" + G(ST[k], "kg/m³", 4) + ")"; });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); erklaeren();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  ["eF", "eA", "eFl", "eH", "eSt", "eFl2", "eV"].forEach(function(id){ $(id).addEventListener("input", erklaeren); $(id).addEventListener("change", erklaeren); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.druck") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.druck") ? "ueben" : "erkl");
})();
