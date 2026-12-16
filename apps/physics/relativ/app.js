// ============================================================
// physik/relativ/app.js – Kachel „Spezielle Relativität: Zeit, Länge und Energie“ (miStudia Physik, 16.12.2026, Wunsch Markus: Lehrplan-Lücke Ph12/13)
// Erklärung 1: Lichtuhr – links ruhende Uhr (Blitz senkrecht), rechts bewegte Uhr (Blitz im Zickzack), Tick-Zähler; v = 0 … 0,99 c, γ.
// Erklärung 2: Myonen – Geschwindigkeit 0,9 … 0,9999 c; Strecke ohne Relativität (v·τ), mit Zeitdilatation (v·γ·τ) gegen 10 km Lufthülle,
//   dazu die Lufthülle aus Sicht des Myons (h : γ).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.relativ:
//   Stufe 1 Zeitdilatation · 2 Längenkontraktion · 3 Myonen · 4 E = m·c²   (Thema „relativitaet“).
// ============================================================
(function(){
  "use strict";
  var PD = window.PRE, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var C = 299792458, TAU = 2.2e-6, HATM = 10000;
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
  function gam(b){ return 1 / Math.sqrt(1 - b * b); }
  function vTxt(b){ return dez(String(b)) + " c"; }
  function gTxt(g){ return dez(g.toFixed(g < 10 ? 3 : 1).replace(/\.?0+$/, "")); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["dt", "dt", "dt0"]); w.b = wahl([0.6, 0.8, 0.9, 0.95, 0.99]); w.g = gam(w.b);
      if(A.art === "dt"){ var e = wahl([["h", 3600, [1, 2, 5, 10]], ["a", 365.25 * 86400, [1, 2, 3, 5]], ["s", 1, [10, 30, 60]]]); w.e = e[0]; w.t0 = wahl(e[2]) * e[1]; w.t = w.g * w.t0;
        A.geg = [["Δt₀", G(w.t0, w.e)], ["v", vTxt(w.b)]]; A.ges = ["Δt", w.e]; A.si = w.t; }
      else { var e2 = wahl([["a", 365.25 * 86400, [10, 20, 50]], ["h", 3600, [10, 24, 100]]]); w.e = e2[0]; w.t = wahl(e2[2]) * e2[1]; w.t0 = w.t / w.g;
        A.geg = [["Δt", G(w.t, w.e)], ["v", vTxt(w.b)]]; A.ges = ["Δt₀", w.e]; A.si = w.t0; }
    } else if(lv === 2){
      A.art = wahl(["L", "L", "L0"]); w.b = wahl([0.6, 0.8, 0.9, 0.95, 0.99]); w.g = gam(w.b);
      if(A.art === "L"){ w.L0 = wahl([50, 100, 200, 300]); w.L = w.L0 / w.g; A.geg = [["L₀", G(w.L0, "m")], ["v", vTxt(w.b)]]; A.ges = ["L", "m"]; A.si = w.L; }
      else { w.L = wahl([1, 2, 5, 10]); w.L0 = w.L * w.g; A.geg = [["L", G(w.L, "m")], ["v", vTxt(w.b)]]; A.ges = ["L₀", "m"]; A.si = w.L0; }
    } else if(lv === 3){
      A.art = wahl(["myS", "myS", "myL"]); w.b = wahl([0.98, 0.99, 0.995, 0.998, 0.999]); w.g = gam(w.b);
      if(A.art === "myS"){ w.s = w.b * C * w.g * TAU; A.geg = [["v", vTxt(w.b)], ["τ", G(TAU, "µs")]]; A.ges = ["s", "km"]; A.si = w.s; }
      else { w.h = wahl([10, 12, 15]) * 1000; w.L = w.h / w.g; A.geg = [["h", G(w.h, "km")], ["v", vTxt(w.b)]]; A.ges = ["h′", w.L < 1000 ? "m" : "km"]; A.si = w.L; }
    } else {
      A.art = wahl(["E", "E", "m"]);
      if(A.art === "E"){ var mm = wahl([["g", 1e-3, [1, 2, 5, 10]], ["kg", 1, [1, 2]], ["mg", 1e-6, [1, 10, 100]]]); w.e = mm[0]; w.m = wahl(mm[2]) * mm[1]; w.E = w.m * C * C;
        A.geg = [["m", G(w.m, w.e)]]; A.ges = ["E₀", "J"]; A.si = w.E; }
      else { w.E = 3.85e26; w.m = w.E / (C * C); A.geg = [["E", sci(w.E, "J")]]; A.ges = ["m", "kg"]; A.si = w.m; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function ergebnis(A){ var e = A.ges[1]; return G(A.si, e, e === "J" || e === "kg" ? 2 : 3); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return A.geg[i][1]; return ""; }
  function gZeile(A){ return "γ = 1 : √(1 − v² : c²) = 1 : √(1 − " + dez(String(A.w.b)) + "²) = " + gTxt(A.w.g); }
  function wegZeilen(A){
    var e = ergebnis(A);
    switch(A.art){
      case "dt": return [gZeile(A), "Δt = γ · Δt₀ = " + gTxt(A.w.g) + " · " + geg(A, "Δt₀") + " = " + e];
      case "dt0": return [gZeile(A), "Δt₀ = Δt : γ = " + geg(A, "Δt") + " : " + gTxt(A.w.g) + " = " + e];
      case "L": return [gZeile(A), "L = L₀ : γ = " + geg(A, "L₀") + " : " + gTxt(A.w.g) + " = " + e];
      case "L0": return [gZeile(A), "L₀ = γ · L = " + gTxt(A.w.g) + " · " + geg(A, "L") + " = " + e];
      case "myS": return [gZeile(A), "s = v · γ · τ = " + dez(String(A.w.b)) + " · 3 · 10⁸ m/s · " + gTxt(A.w.g) + " · " + geg(A, "τ") + " = " + e];
      case "myL": return [gZeile(A), "h′ = h : γ = " + geg(A, "h") + " : " + gTxt(A.w.g) + " = " + e];
      case "E": return ["E₀ = m · c²", "E₀ = " + G(A.w.m, "kg", 4) + " · (3 · 10⁸ m/s)² = " + e];
      default: return ["E = m · c² → m = E : c²", "m = " + geg(A, "E") + " : (3 · 10⁸ m/s)² = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.03 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f3" : A.lv === 2 ? "f4" : A.lv === 3 ? "f3" : "f5")), '<bdi dir="ltr">' + esc(wegZeilen(A)[A.lv === 4 ? 0 : 1].split(" = ").slice(0, 2).join(" = ")) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.relativ", topics: ["relativitaet"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "relativitaet"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Lichtuhr ----------
  var LU = { b: 0.8, t: 0, raf: 0 };
  function uhrBild(tt){
    var W = 600, Hh = 250, h = "", g = gam(LU.b), per = 1.2;   // eine Tick-Zeit der ruhenden Uhr in Sekunden (Bild)
    function uhr(x0, phase, ticks, titel, dx){
      var y1 = 50, y2 = 190, q = phase % 2, y = q < 1 ? y2 - (y2 - y1) * q : y1 + (y2 - y1) * (q - 1), xs = x0 + dx;
      var s = '<text x="' + (x0 + 70) + '" y="22" class="kt b" text-anchor="middle">' + esc(titel) + "</text>";
      s += '<rect x="' + (xs - 30) + '" y="' + (y1 - 8) + '" width="60" height="6" rx="2" class="spiegel"/><rect x="' + (xs - 30) + '" y="' + (y2 + 2) + '" width="60" height="6" rx="2" class="spiegel"/>';
      s += '<line x1="' + (xs - 30) + '" y1="' + (y1 - 2) + '" x2="' + (xs - 30) + '" y2="' + (y2 + 2) + '" class="gestell"/><line x1="' + (xs + 30) + '" y1="' + (y1 - 2) + '" x2="' + (xs + 30) + '" y2="' + (y2 + 2) + '" class="gestell"/>';
      s += '<circle cx="' + xs.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" class="blitz"/>';
      s += '<text x="' + (x0 + 70) + '" y="230" class="kt" text-anchor="middle">' + esc(t("ticks")) + ": " + ticks + "</text>";
      return s;
    }
    var p1 = tt / (per / 2), p2 = tt / (per * g / 2);
    h += uhr(10, p1, Math.floor(p1 / 2), t("ruhend"), 70);
    // bewegte Uhr: läuft über die rechte Hälfte, Zickzack-Spur hinterher
    var breite = 300, x0 = 290, frac = LU.b > 0 ? ((tt * LU.b * 0.25) % 1) : 0, dx = 30 + frac * (breite - 60);
    h += '<line x1="300" y1="30" x2="300" y2="236" class="trenn"/>';
    if(LU.b > 0){
      var schritt = per * g / 2, ges = LU.b * 0.25, t0 = tt - frac / ges;
      var yb = function(tq){ var q = (tq / schritt) % 2; return q < 1 ? 190 - 140 * q : 50 + 140 * (q - 1); };
      var xb = function(tq){ return x0 + 30 + (tq - t0) * ges * (breite - 60); };
      var pkt = [[xb(t0), yb(t0)]];
      for(var k = Math.floor(t0 / schritt) + 1; k * schritt < tt; k++) pkt.push([xb(k * schritt), yb(k * schritt)]);
      pkt.push([xb(tt), yb(tt)]);
      h += '<polyline points="' + pkt.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" class="spur"/>';
    }
    h += uhr(x0, p2, Math.floor(p2 / 2), t("bewegt").replace("v", vTxt(LU.b)), dx);
    $("zBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis lichtuhr" role="img" aria-label="' + esc(t("z_h")) + '">' + h + "</svg>";
  }
  function uhrWerte(){
    var g = gam(LU.b);
    $("vZv").textContent = vTxt(LU.b);
    $("zWerte").innerHTML = '<p><bdi dir="ltr"><b>' + esc(t("gamma")) + ":</b> γ = 1 : √(1 − v² : c²) = " + gTxt(g) + "</bdi></p>" +
      '<p><bdi dir="ltr">Δt = γ · Δt₀: 1 s → ' + esc(G(g, "s", 3)) + "</bdi></p>" + (LU.b < 0.3 ? '<p class="muted">' + esc(t("alltag")) + "</p>" : "");
  }
  function lauf(){ cancelAnimationFrame(LU.raf); var start = performance.now() - LU.t * 1000;
    (function schritt(now){ LU.t = (now - start) / 1000; uhrBild(LU.t); if(!document.hidden && !$("s_erkl").hidden) LU.raf = requestAnimationFrame(schritt); })(start); }

  // ---------- Erklärung 2: Myonen ----------
  var MY = { b: 0.9995 };
  function myon(){
    var b = MY.b, g = gam(b), s1 = b * C * TAU, s2 = s1 * g, kurz = HATM / g, W = 600, Hh = 280, top = 30, bot = 250, sk = (bot - top) / HATM, h = "";
    function saeule(x, hm, cls, txt){ var hh = Math.min(hm, HATM * 1.12) * sk, y = top + (HATM * sk - Math.min(hh, HATM * sk));
      return '<rect x="' + x + '" y="' + Math.max(8, top + HATM * sk - hh).toFixed(1) + '" width="70" height="' + Math.min(hh, bot - 8).toFixed(1) + '" class="' + cls + '"/>' +
        zeilen(txt, x + 35, bot + 18); }
    function zeilen(txt, x, y){ var w = String(txt).split(" "), z = [], a = "";
      w.forEach(function(x2){ if(a && (a + " " + x2).length > 16){ z.push(a); a = x2; } else a = a ? a + " " + x2 : x2; }); if(a) z.push(a);
      return '<text x="' + x + '" y="' + y + '" class="kt klein" text-anchor="middle">' + z.map(function(q, i){ return '<tspan x="' + x + '" dy="' + (i ? 13 : 0) + '">' + esc(q) + "</tspan>"; }).join("") + "</text>"; }
    h += '<rect x="0" y="' + top + '" width="' + W + '" height="' + (bot - top) + '" class="luft"/><rect x="0" y="' + bot + '" width="' + W + '" height="8" class="boden"/>';
    h += '<text x="8" y="' + (top - 8) + '" class="kt">' + esc(t("hoehe")) + ": " + esc(G(HATM, "km", 1)) + "</text>";
    h += saeule(60, HATM, "s0", t("hoehe")) + saeule(200, s1, "s1", t("strecke")) + saeule(340, s2, "s2", t("strecke2")) + saeule(480, kurz, "s3", t("kurz"));
    $("mBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + (Hh + 30) + '" class="kreis myon" role="img" aria-label="' + esc(t("l_h")) + '">' + h + "</svg>";
    $("vMv").textContent = vTxt(b);
    $("mWerte").innerHTML = ['<b>' + esc(t("gamma")) + ":</b> γ = " + gTxt(g), '<b>' + esc(t("lebens")) + ":</b> γ · τ = " + esc(G(g * TAU, "µs", 1)),
      '<b>' + esc(t("strecke")) + ":</b> v · τ = " + esc(G(s1, "m", 0)), '<b>' + esc(t("strecke2")) + ":</b> v · γ · τ = " + esc(G(s2, "km", 2)),
      '<b>' + esc(t("kurz")) + ":</b> h : γ = " + esc(G(kurz, kurz < 1000 ? "m" : "km", kurz < 1000 ? 0 : 2))].map(function(x){ return '<p><bdi dir="ltr">' + x + "</bdi></p>"; }).join("") +
      '<p class="' + (s2 >= HATM ? "gutbox" : "warn") + '">' + esc(t(s2 >= HATM ? "erreicht" : "nicht")) + "</p>";
  }
  var MYB = [0.9, 0.95, 0.98, 0.99, 0.995, 0.998, 0.999, 0.9995, 0.9999];

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(x[1]) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: MS_GR.einheit(A.ges[1]).sym })) + ")</small>";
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
    if(k === "erkl") lauf(); else cancelAnimationFrame(LU.raf);
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "z_h", "z_intro", "l_h", "l_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tZv").textContent = t("tempo"); $("tMv").textContent = t("tempo");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); uhrWerte(); uhrBild(LU.t); myon();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("zV").addEventListener("input", function(){ LU.b = +$("zV").value / 100; uhrWerte(); });
  $("mV").addEventListener("input", function(){ MY.b = MYB[+$("mV").value]; myon(); });
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) lauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.relativ") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.relativ") ? "ueben" : "erkl");
})();
