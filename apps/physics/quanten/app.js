// ============================================================
// physik/quanten/app.js – Kachel „Quantenphysik: Photonen und Elektronenwellen“ (miStudia Physik, 16.12.2026, Wunsch Markus: Lehrplan-Lücke Ph13)
// Erklärung 1: Photoeffekt – Lampe mit Wellenlänge (200–700 nm) und Helligkeit, Metall (Cäsium, Kalium, Natrium, Zink); Photonen fliegen
//   zur Platte, Elektronen treten nur bei h·f ≥ W aus (Anzahl ∝ Helligkeit, Tempo ∝ √E_kin).
// Erklärung 2: Elektronenbeugung – Beschleunigungsspannung 0,5–10 kV, de-Broglie-Wellenlänge, Ringe an Graphit (zwei Netzebenen).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.quanten:
//   Stufe 1 Photonenenergie / Grenzwellenlänge · 2 Photoeffekt E_kin = h·f − W · 3 de Broglie λ = h/(m·v) · 4 Elektronen nach Spannung U
//   Thema „quantenphysik“ (Stufe 1 auch Photonenmodell Ph9).
// ============================================================
(function(){
  "use strict";
  var PD = window.PQU, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var H = 6.62607015e-34, C = 299792458, E0 = 1.602176634e-19, ME = 9.1093837e-31;
  var METALL = { caesium: 2.14, kalium: 2.29, natrium: 2.36, zink: 4.33 };   // Austrittsarbeit in eV
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function dez(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function sci(x, e){ var p = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, p); if(m >= 9.995){ m = 1; p++; }
    return dez(m.toFixed(2).replace(/\.?0+$/, "")) + " · 10" + (p < 0 ? "⁻" : "") + String(Math.abs(p)).split("").map(function(d){ return HOCH[+d]; }).join("") + (e ? " " + e : ""); }
  function G(si, e, st){ var f = MS_GR.einheit(e), x = si / f.f;
    if(Math.abs(x) >= 1e6 || (Math.abs(x) < 1e-3 && x !== 0)) return sci(x, f.sym);
    return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function rgb(nm){ var r = 0, g = 0, b = 0;
    if(nm < 440){ r = -(nm - 440) / 60; b = 1; } else if(nm < 490){ g = (nm - 440) / 50; b = 1; } else if(nm < 510){ g = 1; b = -(nm - 510) / 20; }
    else if(nm < 580){ r = (nm - 510) / 70; g = 1; } else if(nm < 645){ r = 1; g = -(nm - 645) / 65; } else { r = 1; }
    var f = nm < 380 ? 0.35 : nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
    if(nm < 380){ r = 0.55; g = 0.35; b = 1; }   // UV: violett-grau dargestellt
    function k(c){ return Math.round(255 * Math.pow(Math.max(0, c) * f, 0.8)); } return "rgb(" + k(r) + "," + k(g) + "," + k(b) + ")"; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["eL", "eL", "gL"]);
      if(A.art === "eL"){ w.l = wahl([250, 300, 400, 450, 500, 550, 600, 650]) * 1e-9; w.E = H * C / w.l; A.geg = [["λ", w.l, "nm"]]; A.ges = ["E", "eV"]; A.si = w.E; }
      else { w.k = wahl(Object.keys(METALL)); w.W = METALL[w.k] * E0; w.l = H * C / w.W; A.geg = [["W", w.W, "eV"]]; A.ges = ["λ_G", "nm"]; A.si = w.l; }
    } else if(lv === 2){
      A.art = wahl(["ek", "ek", "ekF"]); w.k = wahl(["caesium", "kalium", "natrium"]); w.W = METALL[w.k] * E0;
      if(A.art === "ek"){ w.l = wahl([250, 300, 350, 400, 450]) * 1e-9; w.f = C / w.l; A.geg = [["λ", w.l, "nm"], ["W", w.W, "eV"]]; }
      else { w.f = wahl([7, 8, 1e1, 1.2e1, 1.5e1]) * 1e14; A.geg = [["f", w.f, "Hz"], ["W", w.W, "eV"]]; }
      w.E = H * w.f - w.W; A.ges = ["E_kin", "eV"]; A.si = w.E;
    } else if(lv === 3){
      A.art = wahl(["dbE", "dbE", "dbBall"]);
      if(A.art === "dbE"){ w.v = wahl([1, 2, 3, 5, 7.3]) * 1e6; w.m = ME; w.l = H / (w.m * w.v); A.geg = [["v", w.v, "m/s"], ["m", ME, "kg"]]; A.ges = ["λ", w.l < 1e-9 ? "pm" : "nm"]; A.si = w.l; }
      else { w.m = 0.058; w.v = wahl([20, 30, 50]); w.l = H / (w.m * w.v); A.geg = [["m", w.m, "g"], ["v", w.v, "m/s"]]; A.ges = ["λ", "m"]; A.si = w.l; }
    } else {
      A.art = wahl(["dbU", "dbU", "dbV"]); w.U = wahl([100, 150, 500, 1000, 2000, 4000]); w.v = Math.sqrt(2 * E0 * w.U / ME);
      A.geg = [["U", w.U, "V"], ["m", ME, "kg"], ["e", E0, ""]];
      if(A.art === "dbU"){ w.l = H / Math.sqrt(2 * ME * E0 * w.U); A.ges = ["λ", "pm"]; A.si = w.l; }
      else { A.ges = ["v", "km/s"]; A.si = w.v; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){
    if(x[0] === "e") return dez("1.602") + " · 10⁻¹⁹ C";
    if(x[0] === "m" && x[2] === "kg") return dez("9.11") + " · 10⁻³¹ kg";
    return G(x[1], x[2], 4);
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function ergebnis(A){ var e = A.ges[1]; return G(A.si, e, e === "eV" ? 2 : e === "nm" ? 0 : e === "pm" ? 1 : e === "km/s" ? 0 : 3); }
  var HTXT = function(){ return dez("6.63") + " · 10⁻³⁴ J·s"; };
  function wegZeilen(A){
    var w = A.w, e = ergebnis(A);
    switch(A.art){
      case "eL": return ["E = h · c : λ", "E = " + HTXT() + " · 3 · 10⁸ m/s : " + geg(A, "λ") + " = " + sci(w.E, "J") + " = " + e];
      case "gL": return ["h · c : λ_G = W → λ_G = h · c : W", "λ_G = " + HTXT() + " · 3 · 10⁸ m/s : " + sci(w.W, "J") + " = " + e];
      case "ek": return ["E_kin = h · f − W = h · c : λ − W", "E_kin = " + G(H * w.f, "eV", 2) + " − " + geg(A, "W") + " = " + e];
      case "ekF": return ["E_kin = h · f − W", "E_kin = " + G(H * w.f, "eV", 2) + " − " + geg(A, "W") + " = " + e];
      case "dbE": case "dbBall": return ["λ = h : (m · v)", "λ = " + HTXT() + " : (" + G(w.m, "kg", 4) + " · " + geg(A, "v") + ") = " + e];
      case "dbU": return ["λ = h : √(2 · m · e · U)", "λ = " + HTXT() + " : √(2 · " + dez("9.11") + " · 10⁻³¹ kg · " + dez("1.602") + " · 10⁻¹⁹ C · " + geg(A, "U") + ") = " + e];
      default: return ["e · U = ½ · m · v² → v = √(2 · e · U : m)", "v = √(2 · " + dez("1.602") + " · 10⁻¹⁹ C · " + geg(A, "U") + " : " + dez("9.11") + " · 10⁻³¹ kg) = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.03 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 3 ? "f3" : "f4")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.quanten", topics: ["quantenphysik"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "quantenphysik"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Photoeffekt ----------
  var PE = { nm: 450, hell: 50, met: "caesium", t: 0, raf: 0 };
  function photoBild(tt){
    var W = 600, Hh = 260, Eph = 1239.84 / PE.nm, Wa = METALL[PE.met], Ek = Eph - Wa, farbe = rgb(PE.nm), h = "";
    // Lampe links oben, Platte rechts unten
    h += '<circle cx="70" cy="60" r="26" class="lampe" style="fill:' + farbe + '"/><rect x="58" y="86" width="24" height="18" rx="3" class="sockel"/>';
    h += '<rect x="330" y="200" width="200" height="22" rx="3" class="platte"/><text x="430" y="242" class="kt" text-anchor="middle">' + esc(t(PE.met)) + " (W = " + esc(G(Wa * E0, "eV", 2)) + ")</text>";
    var nPh = Math.round(2 + PE.hell / 10);
    for(var i = 0; i < nPh; i++){ var ph = ((tt * 0.9 + i / nPh) % 1), x = 90 + (430 - 90 + (i % 5 - 2) * 30) * ph, y = 70 + (198 - 70) * ph;
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + farbe + '" class="photon"/>'; }
    if(Ek > 0){
      var nEl = nPh, sp = Math.sqrt(Ek) * 0.7;
      for(var j = 0; j < nEl; j++){ var q = ((tt * sp + j / nEl) % 1), ang = -Math.PI / 2 + (j % 5 - 2) * 0.32, ex = 360 + (j * 37) % 150 + Math.cos(ang) * q * 220, ey = 198 + Math.sin(ang) * q * 190;
        if(ey > 8) h += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="5" class="elektron"/><text x="' + ex.toFixed(1) + '" y="' + (ey + 3.5).toFixed(1) + '" class="minus" text-anchor="middle">−</text>'; }
    }
    $("pBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis photo" role="img" aria-label="' + esc(t("p_h")) + '">' + h + "</svg>";
  }
  function photoWerte(){
    var Eph = 1239.84 / PE.nm, Wa = METALL[PE.met], Ek = Eph - Wa, lg = 1239.84 / Wa;
    $("vPl").textContent = G(PE.nm * 1e-9, "nm", 0); $("vPh").textContent = PE.hell + " %"; $("pFarbe").style.background = rgb(PE.nm);
    var z = ['<b>' + esc(t("photon")) + ":</b> E = h · c : λ = " + esc(G(Eph * E0, "eV", 2)), '<b>' + esc(t("austritt")) + ":</b> W = " + esc(G(Wa * E0, "eV", 2)) + " · " + esc(t("grenz")) + ": λ_G = " + esc(G(lg * 1e-9, "nm", 0))];
    if(Ek > 0) z.push('<b>' + esc(t("ekin")) + ":</b> E_kin = h · f − W = " + esc(G(Ek * E0, "eV", 2)));
    $("pWerte").innerHTML = z.map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("") + (Ek > 0 ? '<p class="muted">' + esc(t("anzahl")) + "</p>" : '<p class="warn" id="pKeine">' + esc(t("keine")) + "</p>");
  }
  // ---------- Erklärung 2: Elektronenbeugung ----------
  var EB = { U: 4000 };
  function beugung(){
    var U = EB.U, v = Math.sqrt(2 * E0 * U / ME), l = H / Math.sqrt(2 * ME * E0 * U), W = 600, Hh = 300, cx = 300, cy = 150, h = "";
    h += '<rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="10" class="schirm"/>';
    // Ringradius r ≈ L · λ / d (L = 13,5 cm Röhre, d = 0,213 nm und 0,123 nm), Bildmaßstab
    [0.213e-9, 0.123e-9].forEach(function(d, i){ var r = 0.135 * l / d * 5600; if(r < 290) h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '" class="ring r' + i + '"/>'; });
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="9" class="mitte"/>';
    $("bBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis beugung" role="img" aria-label="' + esc(t("b_h")) + '">' + h + "</svg>";
    $("vBu").textContent = G(U, U >= 1000 ? "kV" : "V", 2);
    $("bWerte").innerHTML = ['<b>' + esc(t("tempo")) + ":</b> v = √(2 · e · U : m) = " + esc(G(v, "km/s", 0)) + " (" + dez((v / C * 100).toFixed(1)) + " % c)", '<b>' + esc(t("wlB")) + ":</b> λ = h : (m · v) = " + esc(G(l, "pm", 1))]
      .map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("");
  }
  function lauf(){ cancelAnimationFrame(PE.raf); var start = performance.now() - PE.t * 1000;
    (function schritt(now){ PE.t = (now - start) / 1000; photoBild(PE.t); if(!document.hidden && !$("s_erkl").hidden) PE.raf = requestAnimationFrame(schritt); })(start); }

  // ---------- Üben (wie die anderen Kacheln) ----------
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
    if(k === "erkl") lauf(); else cancelAnimationFrame(PE.raf);
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "p_h", "p_intro", "b_h", "b_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tPl").textContent = t("wellenl"); $("tPh").textContent = t("hell"); $("tPm").textContent = t("metall"); $("tBu").textContent = t("spannung");
    $("pMet").innerHTML = Object.keys(METALL).map(function(k){ return '<option value="' + k + '"' + (k === PE.met ? " selected" : "") + ">" + esc(t(k)) + " (W = " + esc(G(METALL[k] * E0, "eV", 2)) + ")</option>"; }).join("");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); photoWerte(); photoBild(PE.t); beugung();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pL").addEventListener("input", function(){ PE.nm = +$("pL").value; photoWerte(); });
  $("pH").addEventListener("input", function(){ PE.hell = +$("pH").value; photoWerte(); });
  $("pMet").addEventListener("change", function(){ PE.met = $("pMet").value; photoWerte(); });
  $("bU").addEventListener("input", function(){ EB.U = +$("bU").value; beugung(); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) lauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.quanten") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.quanten") ? "ueben" : "erkl");
})();
