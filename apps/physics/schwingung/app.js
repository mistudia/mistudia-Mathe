// ============================================================
// physik/schwingung/app.js – Kachel „Schwingungen und Pendel“ (miStudia Physik, 16.12.2026, Wunsch Markus: Lehrplan-Lücke Fadenpendel/Resonanz)
// Erklärung 1: Fadenpendel – Länge, Ort (Erde, Mond, Mars, Jupiter), Masse, Auslenkung; schwingt in echter Zeit, T = 2π·√(l/g), Zähler 10 s.
// Erklärung 2: Federpendel und Resonanz – Masse, Federkonstante, Anregungsfrequenz; Resonanzkurve mit Markierung, Körper schwingt mit
//   der Amplitude aus der Kurve (gedämpft angeregter Schwinger).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.schwingung:
//   Stufe 1 Fadenpendel T bzw. f · 2 Länge aus T, andere Himmelskörper · 3 Federpendel T bzw. D · 4 Eigenfrequenz bzw. Masse
//   Thema „schwingungen-wellen“.
// ============================================================
(function(){
  "use strict";
  var PD = window.PSW, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var G_ORT = { erde: 9.81, mond: 1.62, mars: 3.71, jupiter: 24.79 };
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function zahl(x, st){ var p = Math.pow(10, st == null ? 2 : st), s = String(Math.round(x * p) / p); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var PI2 = 2 * Math.PI;

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["pT", "pT", "pF"]); w.l = wahl([0.25, 0.5, 0.8, 1, 1.5, 2, 2.5, 4]); w.g = 9.81; w.T = PI2 * Math.sqrt(w.l / w.g);
      A.geg = [["l", w.l, w.l < 1 ? "cm" : "m"], ["g", w.g, "m/s²"]];
      if(A.art === "pT"){ A.ges = ["T", "s"]; A.si = w.T; } else { A.ges = ["f", "Hz"]; A.si = 1 / w.T; }
    } else if(lv === 2){
      A.art = wahl(["pL", "pL", "pOrt"]);
      if(A.art === "pL"){ w.T = wahl([1, 1.5, 2, 3, 4]); w.g = 9.81; w.l = w.g * Math.pow(w.T / PI2, 2); A.geg = [["T", w.T, "s"], ["g", w.g, "m/s²"]]; A.ges = ["l", w.l < 1 ? "cm" : "m"]; A.si = w.l; }
      else { w.ort = wahl(["mond", "mars", "jupiter"]); w.g = G_ORT[w.ort]; w.l = wahl([0.5, 1, 2]); w.T = PI2 * Math.sqrt(w.l / w.g); A.geg = [["l", w.l, "m"], ["g", w.g, "m/s²"]]; A.ges = ["T", "s"]; A.si = w.T; }
    } else if(lv === 3){
      A.art = wahl(["fT", "fT", "fD"]);
      w.m = wahl([0.1, 0.2, 0.25, 0.5, 1, 2]); w.D = wahl([10, 20, 25, 40, 50, 100]);
      if(A.art === "fT"){ w.T = PI2 * Math.sqrt(w.m / w.D); A.geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["D", w.D, "N/m"]]; A.ges = ["T", "s"]; A.si = w.T; }
      else { w.T = Math.round(PI2 * Math.sqrt(w.m / w.D) * 100) / 100; w.D = w.m * Math.pow(PI2 / w.T, 2); A.geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["T", w.T, "s"]]; A.ges = ["D", "N/m"]; A.si = w.D; }
    } else {
      A.art = wahl(["f0", "f0", "fm"]);
      if(A.art === "f0"){ w.m = wahl([0.1, 0.2, 0.5, 1, 2]); w.D = wahl([20, 40, 50, 80, 200]); w.f = Math.sqrt(w.D / w.m) / PI2; A.geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["D", w.D, "N/m"]]; A.ges = ["f₀", "Hz"]; A.si = w.f; }
      else { w.D = wahl([20, 40, 50, 100, 200]); w.f = wahl([1, 1.5, 2, 2.5, 3]); w.m = w.D / Math.pow(PI2 * w.f, 2); A.geg = [["D", w.D, "N/m"], ["f₀", w.f, "Hz"]]; A.ges = ["m", w.m < 1 ? "g" : "kg"]; A.si = w.m; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return G(A.geg[i][1], A.geg[i][2], 4); return ""; }
  function ergebnis(A){ return G(A.si, A.ges[1], A.ges[1] === "g" || A.ges[1] === "cm" ? 1 : A.ges[1] === "N/m" ? 1 : 2); }
  function wegZeilen(A){
    var w = A.w, e = ergebnis(A);
    switch(A.art){
      case "pT": case "pOrt": return ["T = 2π · √(l : g)", "T = 2π · √(" + geg(A, "l") + " : " + geg(A, "g") + ") = " + e];
      case "pF": return ["T = 2π · √(l : g),  f = 1 : T", "T = 2π · √(" + geg(A, "l") + " : " + geg(A, "g") + ") = " + G(w.T, "s", 2) + ",  f = 1 : " + G(w.T, "s", 2) + " = " + e];
      case "pL": return ["T = 2π · √(l : g) → l = g · (T : 2π)²", "l = " + geg(A, "g") + " · (" + geg(A, "T") + " : 2π)² = " + e];
      case "fT": return ["T = 2π · √(m : D)", "T = 2π · √(" + G(w.m, "kg", 3) + " : " + geg(A, "D") + ") = " + e];
      case "fD": return ["T = 2π · √(m : D) → D = m · (2π : T)²", "D = " + G(w.m, "kg", 3) + " · (2π : " + geg(A, "T") + ")² = " + e];
      case "f0": return ["f₀ = 1 : (2π) · √(D : m)", "f₀ = 1 : (2π) · √(" + geg(A, "D") + " : " + G(w.m, "kg", 3) + ") = " + e];
      default: return ["f₀ = 1 : (2π) · √(D : m) → m = D : (2π · f₀)²", "m = " + geg(A, "D") + " : (2π · " + geg(A, "f₀") + ")² = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t(A.lv <= 2 ? "f2" : A.lv === 3 ? "f3" : "f4")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.schwingung", topics: ["schwingungen-wellen"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "schwingungen-wellen"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Fadenpendel ----------
  var PE = { l: 1, ort: "erde", m: 0.2, a: 20, lauf: false, t0: 0, tAkt: 0, raf: 0 };
  function pT(){ return PI2 * Math.sqrt(PE.l / G_ORT[PE.ort]); }
  function pendelBild(tt){
    var W = 600, Hh = 300, ax = 300, ay = 24, Lp = 50 + 210 * Math.sqrt(Math.min(1, PE.l / 3)), T = pT();
    var phi = PE.a * Math.PI / 180 * Math.cos(PI2 * tt / T), bx = ax + Lp * Math.sin(phi), by = ay + Lp * Math.cos(phi), r = 9 + 10 * Math.cbrt(PE.m / 0.2) * 0.6;
    var h = '<rect x="200" y="14" width="200" height="10" rx="3" class="decke"/>';
    var amax = PE.a * Math.PI / 180;
    var bp = ""; for(var j = 0; j <= 30; j++){ var q = -amax + 2 * amax * j / 30; bp += (j ? " L" : "M") + (ax + Lp * Math.sin(q)).toFixed(1) + " " + (ay + Lp * Math.cos(q)).toFixed(1); }
    h += '<path d="' + bp + '" class="bahn"/>';
    h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + (ay + Lp + 14) + '" class="lot"/>';
    h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" class="faden"/>';
    h += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + r.toFixed(1) + '" class="kugel"/>';
    h += '<text x="20" y="40" class="kt b">' + esc(t(PE.ort)) + ": g = " + esc(G(G_ORT[PE.ort], "m/s²", 2)) + "</text>";
    if(PE.lauf){ var n = Math.floor(Math.min(tt, 10) / T); h += '<text x="20" y="62" class="kt">' + esc(t("schwingungen")) + ": " + (tt >= 10 ? zahl(10 / T, 1) : n) + "</text>"; }
    $("pBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis pendel" role="img" aria-label="' + esc(t("p_h")) + '">' + h + "</svg>";
  }
  function pendelWerte(){
    var T = pT();
    $("vPl").textContent = G(PE.l, PE.l < 1 ? "cm" : "m", 2); $("vPm").textContent = G(PE.m, "g", 0); $("vPa").textContent = PE.a + "°";
    $("pWerte").innerHTML = ['<b>' + esc(t("periode")) + ":</b> T = 2π · √(l : g) = " + esc(G(T, "s", 2)), '<b>' + esc(t("frequenz")) + ":</b> f = 1 : T = " + esc(G(1 / T, "Hz", 2)), esc(t("schwingungen")) + ": " + zahl(10 / T, 1)]
      .map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("") + '<p class="muted">' + esc(t("massehin")) + "</p>";
  }
  function pendelLauf(){
    cancelAnimationFrame(PE.raf);
    if(!PE.lauf){ pendelBild(0); return; }
    var start = performance.now() - PE.tAkt * 1000;
    (function schritt(now){ PE.tAkt = (now - start) / 1000; pendelBild(PE.tAkt); if(PE.lauf) PE.raf = requestAnimationFrame(schritt); })(start);
  }
  function pendelNeu(){ PE.tAkt = 0; pendelWerte(); pendelLauf(); }

  // ---------- Erklärung 2: Federpendel und Resonanz ----------
  var RS = { m: 0.5, D: 20, fa: 0.6, raf: 0, t: 0 };
  function f0(){ return Math.sqrt(RS.D / RS.m) / PI2; }
  function amp(f){   // Amplitude des angeregten, schwach gedämpften Schwingers (relativ, Anregung mit fester Kraft)
    var w0 = PI2 * f0(), w = PI2 * f, d = 0.08 * w0;
    return (w0 * w0) / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(2 * d * w, 2));
  }
  function resBild(tt){
    var W = 600, Hh = 260, Amax = amp(f0()), a = amp(RS.fa), sk = 70 / Amax;
    var y = 150 + a * sk * Math.sin(PI2 * RS.fa * tt), h = "";
    // Feder links
    var x0 = 90, ytop = 30, n = 12, d = "M" + x0 + " " + ytop;
    for(var i = 1; i <= n; i++) d += " L" + (x0 + (i % 2 ? 14 : -14)) + " " + (ytop + (y - 24 - ytop) * i / (n + 1)).toFixed(1);
    d += " L" + x0 + " " + (y - 24).toFixed(1);
    h += '<rect x="40" y="18" width="100" height="10" rx="3" class="decke"/><path d="' + d + '" class="feder"/>';
    h += '<rect x="' + (x0 - 26) + '" y="' + (y - 24).toFixed(1) + '" width="52" height="40" rx="6" class="koerper"/>';
    // Resonanzkurve rechts
    var gx0 = 220, gx1 = 580, gy0 = 230, gy1 = 30, fMax = 3 * f0(), P = "";
    for(var k = 0; k <= 200; k++){ var f = fMax * k / 200 + 1e-6, v = Math.min(amp(f) / Amax, 1.05); P += (k ? " L" : "M") + (gx0 + (gx1 - gx0) * k / 200).toFixed(1) + " " + (gy0 - (gy0 - gy1) * v).toFixed(1); }
    h += '<line x1="' + gx0 + '" y1="' + gy0 + '" x2="' + gx1 + '" y2="' + gy0 + '" class="achse"/><line x1="' + gx0 + '" y1="' + gy0 + '" x2="' + gx0 + '" y2="' + gy1 + '" class="achse"/>';
    h += '<path d="' + P + '" class="kurve"/>';
    var xf0 = gx0 + (gx1 - gx0) * f0() / fMax, xa = gx0 + (gx1 - gx0) * Math.min(RS.fa, fMax) / fMax, ya = gy0 - (gy0 - gy1) * Math.min(a / Amax, 1.05);
    h += '<line x1="' + xf0.toFixed(1) + '" y1="' + gy0 + '" x2="' + xf0.toFixed(1) + '" y2="' + gy1 + '" class="f0lin"/><text x="' + xf0.toFixed(1) + '" y="' + (gy0 + 16) + '" class="kt" text-anchor="middle">f₀</text>';
    h += '<circle cx="' + xa.toFixed(1) + '" cy="' + ya.toFixed(1) + '" r="7" class="marke"/>';
    h += '<text x="' + gx1 + '" y="' + (gy0 + 16) + '" class="kt" text-anchor="end">' + esc(t("anreg")) + " f</text><text x=\"" + (gx0 + 6) + '" y="' + (gy1 + 4) + '" class="kt">' + esc(t("ampl")) + "</text>";
    $("rBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis resonanz" role="img" aria-label="' + esc(t("kurve")) + '">' + h + "</svg>";
  }
  function resWerte(){
    var fz = f0(), nah = Math.abs(RS.fa - fz) / fz < 0.08;
    $("vRm").textContent = G(RS.m, "g", 0); $("vRd").textContent = G(RS.D, "N/m", 0); $("vRf").textContent = G(RS.fa, "Hz", 2);
    $("rWerte").innerHTML = '<p><bdi dir="ltr"><b>' + esc(t("eigen")) + ":</b> f₀ = 1 : (2π) · √(D : m) = " + esc(G(fz, "Hz", 2)) + "</bdi></p>" +
      '<p><bdi dir="ltr"><b>' + esc(t("anreg")) + ":</b> f = " + esc(G(RS.fa, "Hz", 2)) + "</bdi></p>" +
      '<p class="' + (nah ? "res-ja" : "muted") + '" id="rText">' + esc(t(nah ? "resJa" : "resNein")) + "</p>";
  }
  function resLauf(){
    cancelAnimationFrame(RS.raf); var start = performance.now() - RS.t * 1000;
    (function schritt(now){ RS.t = (now - start) / 1000; resBild(RS.t); if(!document.hidden && !$("s_erkl").hidden) RS.raf = requestAnimationFrame(schritt); })(start);
  }

  // ---------- Üben (wie die anderen Kacheln) ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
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
    if(k === "erkl") resLauf(); else { cancelAnimationFrame(RS.raf); PE.lauf = false; $("pStart").textContent = t("loslassen"); pendelLauf(); }
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "p_h", "p_intro", "r_h", "r_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tPl").textContent = t("laenge"); $("tPo").textContent = t("ort"); $("tPm").textContent = t("masse"); $("tPa").textContent = t("ausl");
    $("pOrt").innerHTML = ["erde", "mond", "mars", "jupiter"].map(function(k){ return '<option value="' + k + '"' + (k === PE.ort ? " selected" : "") + ">" + esc(t(k)) + "</option>"; }).join("");
    $("pStart").textContent = t(PE.lauf ? "anhalten" : "loslassen");
    $("tRm").textContent = t("masse2"); $("tRd").textContent = t("federk"); $("tRf").textContent = t("anreg");
    $("rEigen").textContent = t("eigen") + " →";
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); pendelWerte(); pendelBild(PE.tAkt); resWerte(); resBild(RS.t);
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pL").addEventListener("input", function(){ PE.l = +$("pL").value / 100; pendelNeu(); });
  $("pM").addEventListener("input", function(){ PE.m = +$("pM").value / 1000; pendelWerte(); pendelBild(PE.tAkt); });
  $("pA").addEventListener("input", function(){ PE.a = +$("pA").value; pendelWerte(); pendelBild(PE.tAkt); });
  $("pOrt").addEventListener("change", function(){ PE.ort = $("pOrt").value; pendelNeu(); });
  $("pStart").addEventListener("click", function(){ PE.lauf = !PE.lauf; if(PE.lauf) PE.tAkt = 0; $("pStart").textContent = t(PE.lauf ? "anhalten" : "loslassen"); pendelLauf(); });
  $("rM").addEventListener("input", function(){ RS.m = +$("rM").value / 1000; resWerte(); });
  $("rD").addEventListener("input", function(){ RS.D = +$("rD").value; resWerte(); });
  $("rF").addEventListener("input", function(){ RS.fa = +$("rF").value / 100; resWerte(); });
  $("rEigen").addEventListener("click", function(){ RS.fa = Math.round(f0() * 100) / 100; $("rF").value = Math.round(RS.fa * 100); resWerte(); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) resLauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.schwingung") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.schwingung") ? "ueben" : "erkl");
})();
