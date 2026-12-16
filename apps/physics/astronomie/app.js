// ============================================================
// physik/astronomie/app.js – Kachel „Astronomie: Planeten und Weltall“ (miStudia Physik, 16.12.2026, Wunsch Markus: Lehrplan-Lücke Kepler/Urknall)
// Erklärung 1: Kepler-Bahn – große Halbachse (AE) und Exzentrizität, Planet läuft nach der Kepler-Gleichung (schnell nah, langsam fern),
//   wahlweise gleich große Flächen in gleichen Zeiten; Umlaufzeit aus T² = a³; Knöpfe für Planeten und den Halleyschen Kometen.
// Erklärung 2: wachsendes Universum – „Rosinenkuchen“-Galaxien, Zeit-Regler, Abstände wachsen, v = H₀ · d.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.astronomie:
//   Stufe 1 Lichtlaufzeit / Lichtjahr · 2 3. Keplersches Gesetz · 3 Gravitation g = G·M/r², Gewichtskraft · 4 Hubble-Gesetz
//   Thema „astronomie“ (Stufe 3 zusätzlich Gravitationsgesetz im Lehrplan Ph11).
// ============================================================
(function(){
  "use strict";
  var PD = window.PAS, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var C = 299792458, GK = 6.674e-11, AE = 1.495978707e11, LJ = 9.4607304725808e15, MPC = 3.0856775814913673e22, H0 = 70;   // H₀ in km/s pro Mpc
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function dez(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function sci(x, e){ var p = Math.floor(Math.log10(x)), m = x / Math.pow(10, p); if(m >= 9.995){ m = 1; p++; }
    return dez(m.toFixed(2).replace(/\.?0+$/, "")) + " · 10" + (p < 0 ? "⁻" : "") + String(Math.abs(p)).split("").map(function(d){ return HOCH[+d]; }).join("") + (e ? " " + e : ""); }
  function U(k){ return k === "AE" ? (lang === "de" ? "AE" : "AU") : k === "Lj" ? (lang === "de" ? "Lj" : "ly") : k; }   // Anzeige-Einheit je Sprache
  function G(si, e, st){ e = U(e); var f = MS_GR.einheit(e), x = si / f.f;
    if(Math.abs(x) >= 1e6 || (Math.abs(x) < 1e-3 && x !== 0)) return sci(x, MS_GR.einheit(e).sym);
    return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  var KOERPER = { mond: [7.35e22, 1737e3], mars: [6.42e23, 3390e3], venus: [4.87e24, 6052e3], jupiter: [1.898e27, 69911e3], erde: [5.97e24, 6371e3] };
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["lzSonne", "lzMond", "lzPlanet", "lj"]);
      if(A.art === "lzSonne"){ w.s = AE; w.t = w.s / C; A.geg = [["s", w.s, "AE"], ["c", C, "km/s"]]; A.ges = ["t", "min"]; A.si = w.t; }
      else if(A.art === "lzMond"){ w.s = 384400e3; w.t = w.s / C; A.geg = [["s", w.s, "km"], ["c", C, "km/s"]]; A.ges = ["t", "s"]; A.si = w.t; }
      else if(A.art === "lzPlanet"){ w.s = wahl([78, 150, 225, 400, 630]) * 1e9; w.t = w.s / C; A.geg = [["s", w.s, "km"], ["c", C, "km/s"]]; A.ges = ["t", "min"]; A.si = w.t; }
      else { w.n = wahl([4.24, 8.6, 25, 100, 640]); w.s = w.n * LJ; A.geg = [["s", w.s, "Lj"]]; A.ges = ["s", "km"]; A.si = w.s; }
    } else if(lv === 2){
      A.art = wahl(["kT", "kT", "ka"]);
      if(A.art === "kT"){ w.a = wahl([0.39, 0.72, 1.52, 2.8, 5.2, 9.54, 17.8]); w.T = Math.pow(w.a, 1.5); A.geg = [["a", w.a * AE, "AE"]]; A.ges = ["T", "a"]; A.si = w.T * 365.25 * 86400; }
      else { w.T = wahl([0.24, 0.62, 1.88, 11.9, 29.5, 76]); w.a = Math.pow(w.T, 2 / 3); A.geg = [["T", w.T * 365.25 * 86400, "a"]]; A.ges = ["a", "AE"]; A.si = w.a * AE; }
    } else if(lv === 3){
      A.art = wahl(["gPlanet", "gPlanet", "gGew"]); w.k = wahl(["mond", "mars", "venus", "jupiter"]); w.M = KOERPER[w.k][0]; w.r = KOERPER[w.k][1]; w.g = GK * w.M / (w.r * w.r);
      if(A.art === "gPlanet"){ A.geg = [["M", w.M, "kg"], ["r", w.r, "km"], ["G", GK, ""]]; A.ges = ["g", "m/s²"]; A.si = w.g; }
      else { w.g = Math.round(w.g * 100) / 100; w.m = wahl([60, 75, 80, 90]); w.F = w.m * w.g; A.geg = [["m", w.m, "kg"], ["g", w.g, "m/s²"]]; A.ges = ["F", "N"]; A.si = w.F; }
    } else {
      A.art = wahl(["hv", "hv", "hd"]);
      if(A.art === "hv"){ w.d = wahl([10, 20, 50, 100, 300, 1000]); w.v = H0 * w.d; A.geg = [["d", w.d * MPC, "Mpc"], ["H₀", H0, ""]]; A.ges = ["v", "km/s"]; A.si = w.v * 1000; }
      else { w.v = wahl([700, 1400, 3500, 7000, 14000, 21000]); w.d = w.v / H0; A.geg = [["v", w.v * 1000, "km/s"], ["H₀", H0, ""]]; A.ges = ["d", "Mpc"]; A.si = w.d * MPC; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(U(A.ges[1])).dim.slice();
    return A;
  }
  function gTxt(x){
    if(x[0] === "G") return dez("6.67") + " · 10⁻¹¹ N·m²/kg²";
    if(x[0] === "H₀") return x[1] + " km/s " + (lang === "de" ? "pro" : "/") + " Mpc";
    if(x[0] === "c") return "300 000 km/s";
    return G(x[1], x[2], 4);
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function ergebnis(A){ var e = A.ges[1]; return G(A.si, e, e === "km" ? 0 : e === "Mpc" ? 0 : e === "km/s" ? 0 : 2); }
  function wegZeilen(A){
    var w = A.w, e = ergebnis(A);
    switch(A.art){
      case "lzSonne": return ["s = c · t → t = s : c", "t = " + dez("1.496") + " · 10⁸ km : 300 000 km/s ≈ " + G(w.t, "s", 0) + " = " + e];
      case "lzMond": case "lzPlanet": return ["s = c · t → t = s : c", "t = " + geg(A, "s") + " : 300 000 km/s = " + e];
      case "lj": return ["1 " + U("Lj") + " ≈ " + dez("9.46") + " · 10¹² km", "s = " + dez(String(w.n)) + " · " + dez("9.46") + " · 10¹² km = " + e];
      case "kT": return ["T² = a³ (T in a, a in " + U("AE") + ")", "T = √(" + dez(String(w.a)) + "³) = " + e];
      case "ka": return ["T² = a³ → a = ∛(T²)", "a = ∛(" + dez(String(w.T)) + "²) = " + e];
      case "gPlanet": return ["g = G · M : r²", "g = " + geg(A, "G") + " · " + geg(A, "M") + " : (" + G(w.r, "m", 0) + ")² = " + e];
      case "gGew": return ["F = m · g", "F = " + geg(A, "m") + " · " + geg(A, "g") + " = " + e];
      case "hv": return ["v = H₀ · d", "v = " + H0 + " km/s " + (lang === "de" ? "pro" : "/") + " Mpc · " + G(w.d * MPC, "Mpc", 0) + " = " + e];
      default: return ["v = H₀ · d → d = v : H₀", "d = " + G(w.v * 1000, "km/s", 0) + " : " + H0 + " km/s " + (lang === "de" ? "pro" : "/") + " Mpc = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.03 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 3 ? "f3" : "f4")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.astronomie", topics: ["astronomie"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "astronomie"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Kepler-Bahn ----------
  var PLAN = { merkur: [0.387, 0.206], venus: [0.723, 0.007], erde: [1, 0.017], mars: [1.524, 0.093], jupiter: [5.2, 0.049], saturn: [9.54, 0.057], halley: [17.8, 0.967] };
  var KP = { a: 1.524, e: 0.093, fl: true, t: 0, raf: 0, sel: "mars" };
  function exzAnomalie(M, e){ var E = e < 0.8 ? M : Math.PI; for(var i = 0; i < 40; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
  function keplerBild(tt){
    var W = 600, Hh = 340, cx = 300, cy = 170, e = KP.e, aPx = 250 / (1 + e), bPx = aPx * Math.sqrt(1 - e * e), c_ = aPx * e;
    if(bPx > 150){ var f = 150 / bPx; aPx *= f; bPx *= f; c_ *= f; }
    var sx = cx + c_, sy = cy;   // Sonne im rechten Brennpunkt
    var pos = function(M){ var E = exzAnomalie(M, e); return { x: cx + aPx * Math.cos(E), y: cy - bPx * Math.sin(E) }; };
    var Tumlauf = 6;   // Sekunden pro Umlauf in der Animation
    var M = (2 * Math.PI * tt / Tumlauf) % (2 * Math.PI), P = pos(M), h = "";
    h += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + aPx.toFixed(1) + '" ry="' + bPx.toFixed(1) + '" class="bahn"/>';
    if(KP.fl){   // zwei Flächen gleicher Zeit (1/12 Umlauf) – nah an der Sonne und weit weg
      [0, Math.PI].forEach(function(M0, i){ var d = "M" + sx.toFixed(1) + " " + sy; for(var k = 0; k <= 20; k++){ var q = pos(M0 - Math.PI / 12 + Math.PI / 6 * k / 20); d += " L" + q.x.toFixed(1) + " " + q.y.toFixed(1); } h += '<path d="' + d + ' Z" class="flaeche f' + i + '"/>'; });
    }
    h += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy + '" r="13" class="sonne"/>';
    h += '<line x1="' + sx.toFixed(1) + '" y1="' + sy + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" class="fahrstrahl"/>';
    h += '<circle cx="' + P.x.toFixed(1) + '" cy="' + P.y.toFixed(1) + '" r="8" class="planet"/>';
    h += '<text x="' + (cx + aPx + 6).toFixed(1) + '" y="' + (cy + 18) + '" class="kt klein">' + esc(t("nah")) + '</text><text x="' + (cx - aPx - 6).toFixed(1) + '" y="' + (cy + 18) + '" class="kt klein" text-anchor="end">' + esc(t("fern")) + "</text>";
    $("kBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis kepler" role="img" aria-label="' + esc(t("k_h")) + '">' + h + "</svg>";
  }
  function keplerWerte(){
    var T = Math.pow(KP.a, 1.5), e = KP.e;
    $("vKa").textContent = G(KP.a * AE, "AE", 2); $("vKe").textContent = dez(KP.e.toFixed(3));
    $("kWerte").innerHTML = ['<b>' + esc(t("umlauf")) + ":</b> T = √(a³) = " + esc(G(T * 365.25 * 86400, "a", 2)) + (T < 2 ? " = " + esc(G(T * 365.25 * 86400, "d", 0)) : ""),
      esc(t("nah")) + ": " + esc(G(KP.a * (1 - e) * AE, "AE", 2)) + " · " + esc(t("fern")) + ": " + esc(G(KP.a * (1 + e) * AE, "AE", 2)),
      esc(t("tempo")) + " = " + dez(((1 + e) / (1 - e)).toFixed(2)) + " : 1"].map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("");
    document.querySelectorAll("#kPlan button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.p === KP.sel)); });
  }
  // ---------- Erklärung 2: wachsendes Universum ----------
  var UN = { z: 50 };   // Zeit in % von heute (13,8 Mrd. Jahre)
  var GAL = (function(){ var r = [], s = 7; function rnd(){ s = (s * 16807) % 2147483647; return s / 2147483647; } for(var i = 0; i < 26; i++) r.push([rnd() * 2 - 1, rnd() * 2 - 1, 0.6 + rnd() * 0.8]); r[0] = [0, 0, 1.2]; r[1] = [0.62, -0.18, 1.1]; return r; })();
  function universum(){
    var W = 600, Hh = 300, cx = 300, cy = 150, f = 0.25 + 0.75 * Math.pow(UN.z / 100, 2 / 3), h = "";
    h += '<rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="10" class="all"/>';
    GAL.forEach(function(g, i){ var x = cx + g[0] * 270 * f, y = cy + g[1] * 135 * f, r = 4 * g[2];
      if(i === 1) h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="abst"/>';
      h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (r * 1.6).toFixed(1) + '" ry="' + r.toFixed(1) + '" class="gal' + (i === 0 ? " wir" : i === 1 ? " ziel" : "") + '"/>'; });
    $("uBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis universum" role="img" aria-label="' + esc(t("u_h")) + '">' + h + "</svg>";
    var dHeute = 100, d = dHeute * f;   // Mpc
    $("vUz").textContent = dez((13.8 * UN.z / 100).toFixed(1)) + (lang === "de" ? " Mrd. Jahre" : " · 10⁹ a");
    $("uWerte").innerHTML = ['<b>' + esc(t("abstand")) + ":</b> d = " + esc(G(d * MPC, "Mpc", 0)) + " (" + esc(G(d * MPC, "Lj", 2)) + ")", '<b>' + esc(t("flucht")) + ":</b> v = H₀ · d = " + esc(G(H0 * d * 1000, "km/s", 0)) + " (" + t("heute") + ": H₀ = 70 km/s / Mpc)"]
      .map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("") + '<p class="muted">' + esc(t("alter")) + "</p><p class=\"muted\">" + esc(t("rosinen")) + "</p>";
  }
  function keplerLauf(){ cancelAnimationFrame(KP.raf); var start = performance.now() - KP.t * 1000;
    (function schritt(now){ KP.t = (now - start) / 1000; keplerBild(KP.t); if(!document.hidden && !$("s_erkl").hidden) KP.raf = requestAnimationFrame(schritt); })(start); }

  // ---------- Üben (wie die anderen Kacheln) ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(gTxt(x)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: U(A.ges[1]) })) + ")</small>";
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
    if(k === "erkl") keplerLauf(); else cancelAnimationFrame(KP.raf);
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "k_h", "k_intro", "u_h", "u_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tKa").textContent = t("halbachse"); $("tKe").textContent = t("exz"); $("tKf").textContent = t("flaechen"); $("tUz").textContent = t("zeit");
    $("kPlan").innerHTML = Object.keys(PLAN).map(function(k){ return '<button type="button" data-p="' + k + '" aria-pressed="false">' + esc(t(k)) + "</button>"; }).join("");
    document.querySelectorAll("#kPlan button").forEach(function(b){ b.addEventListener("click", function(){ var p = PLAN[b.dataset.p]; KP.sel = b.dataset.p; KP.a = p[0]; KP.e = p[1]; $("kA").value = Math.round(Math.log10(KP.a) * 100); $("kE").value = Math.round(KP.e * 100); keplerWerte(); }); });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); keplerWerte(); keplerBild(KP.t); universum();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("kA").value = Math.round(Math.log10(KP.a) * 100); $("kE").value = Math.round(KP.e * 100);
  $("kA").addEventListener("input", function(){ KP.a = Math.round(Math.pow(10, +$("kA").value / 100) * 100) / 100; KP.sel = ""; keplerWerte(); });
  $("kE").addEventListener("input", function(){ KP.e = +$("kE").value / 100; KP.sel = ""; keplerWerte(); });
  $("kF").addEventListener("change", function(){ KP.fl = $("kF").checked; keplerBild(KP.t); });
  $("uZ").addEventListener("input", function(){ UN.z = +$("uZ").value; universum(); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) keplerLauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.astronomie") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.astronomie") ? "ueben" : "erkl");
})();
