// ============================================================
// physik/haushalt/app.js – Kachel „Elektrische Leistung im Haushalt“ (miStudia Physik, 15.12.2026)
// Erklärung 1: 14 Geräte mit typischer Leistung; Stunden am Tag je Gerät (0 = aus) → kWh pro Tag, pro Jahr, Kosten
//   (Strompreis-Regler 20–60 ct/kWh), Balken = Anteil am Verbrauch.
// Erklärung 2: Sicherung 16 A – Geräte antippen, die gleichzeitig laufen; P zusammen, I = P : 230 V, Anzeige bis 20 A.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.haushalt, Thema „elektrische-energie“:
//   Stufe 1 P = U · I · 2 E = P · t · 3 Kosten (€) · 4 Sparen (LED statt Glühlampe, Standby)
// Energie unter 1 kWh wird in Wh gefragt (0,1667 kWh würde zu grob gerundet).
// Geld hat in groessen.js eine eigene Dimension (€, ct, ct/kWh) – „4,20 kWh“ ist für Kosten also eine falsche Einheit.
// ============================================================
(function(){
  "use strict";
  var PD = window.PHH, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var U0 = 230, KWH = 3.6e6;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function komma(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  function G(si, e, st){ return e ? MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }) : zahl(si); }
  function zahl(x, st){ var f = Math.pow(10, st == null ? 3 : st); return komma(Math.round(x * f) / f); }
  function eur(x){ return komma((Math.round(x * 100) / 100).toFixed(2)) + " €"; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var GER = { led: [8, 5], gluehl: [60, 0], kuehl: [40, 24], tv: [100, 3], laptop: [50, 3], router: [10, 24], wasch: [2000, 0.5], kocher: [2000, 0.25], foehn: [1800, 0.15], konsole: [150, 1], handy: [10, 2], standby: [8, 24], herd: [1500, 1], heizl: [2000, 0] };
  var REIHE = ["led", "gluehl", "kuehl", "tv", "laptop", "router", "wasch", "kocher", "foehn", "konsole", "handy", "standby", "herd", "heizl"];

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["I", "I", "P"]);
      if(A.art === "I"){ w.g = wahl(["kocher", "foehn", "herd", "heizl", "wasch", "tv", "laptop", "gluehl", "konsole"]); w.P = GER[w.g][0]; w.I = w.P / U0; A.geg = [["P", w.P, "W"], ["U", U0, "V"]]; A.ges = ["I", w.I < 1 ? "mA" : "A"]; A.si = w.I; }
      else { w.g = wahl(["kocher", "foehn", "herd", "tv", "laptop", "konsole"]); w.I = wahl([0.25, 0.5, 2, 4, 6.5, 8.7]); w.P = U0 * w.I; A.geg = [["U", U0, "V"], ["I", w.I, "A"]]; A.ges = ["P", "W"]; A.si = w.P; }
    } else if(lv === 2){
      A.art = wahl(["E", "E", "t"]); w.g = wahl(["kocher", "foehn", "herd", "tv", "laptop", "konsole", "wasch", "led"]); w.P = GER[w.g][0];
      if(A.art === "E"){ var min = w.P >= 1500; w.t = min ? wahl([3, 5, 10, 15, 30]) * 60 : wahl([1, 2, 3, 4, 5, 8]) * 3600; w.E = w.P * w.t;
        A.geg = [["P", w.P, w.P >= 1000 ? "kW" : "W"], ["t", w.t, min ? "min" : "h"]]; A.ges = ["E", w.E >= KWH ? "kWh" : "Wh"]; A.si = w.E; }
      else { w.t = wahl([0.5, 1, 2, 3, 4, 6, 10]) * 3600; w.E = w.P * w.t; A.geg = [["P", w.P, w.P >= 1000 ? "kW" : "W"], ["E", w.E, w.E >= KWH ? "kWh" : "Wh"]]; A.ges = ["t", "h"]; A.si = w.t; }
    } else if(lv === 3){
      A.art = wahl(["K", "K", "KE"]); w.p = wahl([30, 32, 35, 38, 40]) / 100 / KWH;   // € je J
      if(A.art === "K"){ w.g = wahl(["tv", "laptop", "konsole", "kuehl", "router", "herd"]); w.P = GER[w.g][0]; w.h = w.g === "kuehl" || w.g === "router" ? 24 : wahl([1, 2, 3, 4]);
        w.E = w.P * w.h * 3600 * 365; w.K = w.E * w.p; A.geg = [["P", w.P, w.P >= 1000 ? "kW" : "W"], ["t", w.h * 3600, "h"], ["", w.p, "ct/kWh"]]; A.ges = ["K", "€"]; A.si = w.K; }
      else { w.E = wahl([120, 150, 200, 250, 300, 350]) * KWH; w.K = w.E * w.p; A.geg = [["E", w.E, "kWh"], ["", w.p, "ct/kWh"]]; A.ges = ["K", "€"]; A.si = w.K; }
    } else {
      A.art = wahl(["led", "led", "sb"]); w.p = wahl([30, 32, 35, 38, 40]) / 100 / KWH;
      if(A.art === "led"){ w.P1 = wahl([40, 60, 75, 100]); w.P2 = { 40: 5, 60: 8, 75: 10, 100: 13 }[w.P1]; w.h = wahl([2, 3, 4, 5, 6]); w.dE = (w.P1 - w.P2) * w.h * 3600 * 365; w.K = w.dE * w.p;
        A.geg = [["P₁", w.P1, "W"], ["P₂", w.P2, "W"], ["t", w.h * 3600, "h"], ["", w.p, "ct/kWh"]]; A.ges = ["ΔK", "€"]; A.si = w.K; }
      else { w.P = wahl([5, 8, 10, 15, 20, 25]); w.E = w.P * 24 * 3600 * 365; w.K = w.E * w.p; A.geg = [["P", w.P, "W"], ["t", 24 * 3600, "h"], ["", w.p, "ct/kWh"]]; A.ges = ["K", "€"]; A.si = w.K; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function preisText(p){ return G(p, "ct/kWh", 2); }
  function wegZeilen(A){
    var w = A.w, pr = t("preis"), e = A.ges[1] === "€" ? eur(A.si) : G(A.si, A.ges[1], 2), kwh = function(x){ return G(x, "kWh", 2); };
    switch(A.art){
      case "I": return ["P = U · I → I = P : U", "I = " + G(w.P, "W", 0) + " : " + G(U0, "V", 0) + " = " + e];
      case "P": return ["P = U · I", "P = " + G(U0, "V", 0) + " · " + G(w.I, "A", 2) + " = " + e];
      case "E": return ["E = P · t", "E = " + G(w.P, "W", 0) + " · " + G(w.t, "h", 3) + " = " + G(w.E, "Wh", 1) + (A.ges[1] === "kWh" ? " = " + e : "")];
      case "t": return ["E = P · t → t = E : P", "t = " + G(w.E, "Wh", 0) + " : " + G(w.P, "W", 0) + " = " + e];
      case "K": return ["E = P · t · 365 · K = E · " + pr, "E = " + G(w.P, "W", 0) + " · " + G(w.h * 3600, "h", 2) + " · 365 = " + kwh(w.E) + " → K = " + kwh(w.E) + " · " + preisText(w.p) + " = " + e];
      case "KE": return ["K = E · " + pr, "K = " + kwh(w.E) + " · " + preisText(w.p) + " = " + e];
      case "led": return ["ΔE = (P₁ − P₂) · t · 365 · ΔK = ΔE · " + pr, "ΔE = " + G(w.P1 - w.P2, "W", 0) + " · " + G(w.h * 3600, "h", 2) + " · 365 = " + kwh(w.dE) + " → ΔK = " + kwh(w.dE) + " · " + preisText(w.p) + " = " + e];
      default: return ["E = P · 24 h · 365 · K = E · " + pr, "E = " + G(w.P, "W", 0) + " · 24 h · 365 = " + kwh(w.E) + " → K = " + kwh(w.E) + " · " + preisText(w.p) + " = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return A.ges[1] === "€" ? eur(A.si) : G(A.si, A.ges[1], 2); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : "f3")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.haushalt", topics: ["elektrische-energie"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Geräte, Verbrauch, Kosten ----------
  var H = {}, PREIS = 35;   // ct/kWh
  REIHE.forEach(function(k){ H[k] = GER[k][1]; });
  function stdText(h){ return h === 0 ? "0 h" : h < 1 ? Math.round(h * 60) + " min" : zahl(h, 2) + " h"; }
  function liste(){
    $("gListe").innerHTML = REIHE.map(function(k){
      return '<div class="gz" data-g="' + k + '"><div class="gk"><b>' + esc(t("ger")[k]) + '</b><span class="gw">' + esc(G(GER[k][0], "W", 0)) + '</span></div>' +
        '<div class="gr"><input type="range" min="0" max="24" step="0.25" value="' + H[k] + '" aria-label="' + esc(t("ger")[k] + " – " + t("stunden")) + '"><span class="gh"></span><span class="ge"></span></div><div class="gbar"><i></i></div></div>';
    }).join("");
    $("gListe").querySelectorAll(".gz").forEach(function(z){ z.querySelector("input").addEventListener("input", function(e){ H[z.dataset.g] = +e.target.value; rechnen(); }); });
    rechnen();
  }
  function rechnen(){
    var sum = 0, E = {};
    REIHE.forEach(function(k){ E[k] = GER[k][0] * H[k] / 1000; sum += E[k]; });
    var max = Math.max.apply(null, REIHE.map(function(k){ return E[k]; })) || 1;
    $("gListe").querySelectorAll(".gz").forEach(function(z){
      var k = z.dataset.g; z.classList.toggle("aus", H[k] === 0);
      z.querySelector(".gh").textContent = stdText(H[k]); z.querySelector(".ge").textContent = komma((Math.round(E[k] * 100) / 100).toFixed(2)) + " kWh";
      z.querySelector(".gbar i").style.width = (E[k] / max * 100).toFixed(1) + "%";
    });
    var jahr = sum * 365, kosten = jahr * PREIS / 100;
    $("vPreis").textContent = PREIS + " ct/kWh";
    $("gSumme").innerHTML = '<p><b>' + esc(t("summeTag")) + ":</b> <span id=\"gTag\">" + komma((Math.round(sum * 100) / 100).toFixed(2)) + " kWh</span></p><p><b>" + esc(t("summeJahr")) + ":</b> <span id=\"gJahr\">" + komma(Math.round(jahr)) + " kWh</span></p><p class=\"gross\"><b>" + esc(t("kosten")) + ':</b> <span id="gKosten">' + eur(kosten) + "</span></p>";
    document.body.dataset.kwhTag = sum.toFixed(3);
  }

  // ---------- Erklärung 2: Sicherung ----------
  var AN = { kocher: true, tv: true };
  var SICH = ["kocher", "foehn", "heizl", "herd", "wasch", "tv", "laptop", "konsole", "led", "kuehl"];
  function sicherung(){
    $("sChips").innerHTML = SICH.map(function(k){ return '<button type="button" data-g="' + k + '" aria-pressed="' + (AN[k] ? "true" : "false") + '">' + esc(t("ger")[k]) + ' <small>' + esc(G(GER[k][0], "W", 0)) + "</small></button>"; }).join("");
    $("sChips").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ AN[b.dataset.g] = !AN[b.dataset.g]; sicherung(); }); });
    var P = 0; SICH.forEach(function(k){ if(AN[k]) P += GER[k][0]; });
    var I = P / U0, art = I > 16 ? "aus" : I > 13 ? "knapp" : "ok";
    $("sWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("gesamtP") + ": P = " + G(P, "W", 0)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("strom") + ": I = P : U = " + G(P, "W", 0) + " : " + G(U0, "V", 0) + " = " + G(I, "A", 1)) + "</bdi></p>";
    var w = Math.min(100, I / 20 * 100);
    $("sMess").innerHTML = '<div class="mess"><i class="' + art + '" style="width:' + w.toFixed(1) + '%"></i><b class="grenze" style="left:80%"></b></div><div class="skala"><span>0 A</span><span style="left:80%">16 A</span><span style="left:100%">20 A</span></div>';
    $("sUrteil").textContent = t(art === "aus" ? "sicherAus" : art === "knapp" ? "sicherKnapp" : "sicherOk"); $("sUrteil").className = "urteil " + art;
    document.body.dataset.sicherung = art;
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx].split("{g}").join(A.w.g ? t("ger")[A.w.g] : "");
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr">' + (x[0] ? "<i>" + x[0] + "</i> = " : "") + esc(x[2] === "ct/kWh" ? preisText(x[1]) : G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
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
    ["titel", "vorschau", "g_h", "g_intro", "s_h", "s_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck"); $("tPreis").textContent = t("preis");
    $("kopfG").textContent = t("geraet"); $("kopfH").textContent = t("stunden"); $("kopfE").textContent = "kWh " + t("proTag");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); liste(); sicherung();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("gPreis").addEventListener("input", function(){ PREIS = +$("gPreis").value; rechnen(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.haushalt") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.haushalt") ? "ueben" : "erkl");
})();
