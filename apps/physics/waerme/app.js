// ============================================================
// physik/waerme/app.js – Kachel „Wärme“ (miStudia Physik, 15.12.2026)
// Erklärung: Erwärmungskurve von 1 kg Eis (−20 °C) bis Wasserdampf (120 °C) – Punkt auf der Kurve ziehen oder „Heizen“,
//   daneben ein Kasten mit Teilchen (fest: zittern, flüssig: gleiten, gasförmig: fliegen); Rechner Q = c · m · ΔT mit Heizdauer.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.waerme, Thema „waerme-klima“:
//   Stufe 1 Wärmemenge · 2 Umstellen (m, ΔT, Endtemperatur) · 3 Schmelzen/Verdampfen · 4 Heizdauer und Leistung
// ============================================================
(function(){
  "use strict";
  var PD = window.PWA, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var C = { wasser: 4190, oel: 2000, alu: 900, eisen: 450, kupfer: 385 }, LS = 334000, LV = 2257000, CE = 2100, CD = 2010;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, geg, ges;
    if(lv === 1 || lv === 2){
      A.s = wahl(["wasser", "wasser", "oel", "alu", "eisen", "kupfer"]); w.c = C[A.s];
      w.m = wahl([0.2, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5]); w.t1 = wahl([10, 12, 15, 18, 20, 22]); w.t2 = w.t1 + wahl([15, 20, 25, 30, 40, 45, 50, 60, 70]); w.dT = w.t2 - w.t1; w.Q = w.c * w.m * w.dT;
      var cG = ["c", w.c, "J/(kg·K)"], mG = ["m", w.m, w.m < 1 ? "g" : "kg"], QG = ["Q", w.Q, "kJ"];
      if(lv === 1){ A.art = "Q"; A.ctx = "erw"; geg = [cG, mG, ["ϑ₁", w.t1, "°C"], ["ϑ₂", w.t2, "°C"]]; ges = ["Q", "kJ"]; A.si = w.Q; }
      else { A.art = wahl(["m", "dT", "endT"]);
        if(A.art === "m"){ A.ctx = "masseG"; geg = [QG, cG, ["ΔT", w.dT, "K"]]; ges = ["m", "kg"]; A.si = w.m; }
        else if(A.art === "dT"){ A.ctx = "dTG"; geg = [QG, cG, mG]; ges = ["ΔT", "K"]; A.si = w.dT; }
        else { A.ctx = "endT"; geg = [QG, cG, mG, ["ϑ₁", w.t1, "°C"]]; ges = ["ϑ₂", "°C"]; A.si = w.t2; } }
    } else if(lv === 3){
      A.art = wahl(["schmelz", "schmelzM", "verd"]); A.ctx = A.art; w.m = wahl([0.2, 0.25, 0.5, 0.75, 1, 1.5, 2, 3]);
      if(A.art === "schmelz"){ w.L = LS; w.Q = w.m * LS; geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["L_s", LS, "kJ/kg"]]; ges = ["Q", "kJ"]; A.si = w.Q; }
      else if(A.art === "schmelzM"){ w.L = LS; w.Q = w.m * LS; geg = [["Q", w.Q, "kJ"], ["L_s", LS, "kJ/kg"]]; ges = ["m", "kg"]; A.si = w.m; }
      else { w.L = LV; w.Q = w.m * LV; geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["L_v", LV, "kJ/kg"]]; ges = ["Q", "kJ"]; A.si = w.Q; }
    } else {
      A.art = Math.random() < 0.6 ? "t" : "P"; A.ctx = A.art === "t" ? "kocher" : "kocherP"; A.s = "wasser";
      w.c = C.wasser; w.m = wahl([0.5, 1, 1.2, 1.5, 1.7]); w.t1 = wahl([10, 15, 20]); w.t2 = 100; w.dT = w.t2 - w.t1; w.Q = w.c * w.m * w.dT;
      if(A.art === "t"){ w.P = wahl([1500, 2000, 2200, 2400, 3000]); w.t = w.Q / w.P;
        geg = [["P", w.P, "W"], ["m", w.m, "kg"], ["c", w.c, "J/(kg·K)"], ["ϑ₁", w.t1, "°C"], ["ϑ₂", w.t2, "°C"]]; ges = ["t", Math.random() < 0.5 ? "s" : "min"]; A.si = w.t; }
      else { w.t = Math.max(60, Math.round(w.Q / wahl([1500, 1800, 2000, 2200, 2500]) / 30) * 30); w.P = w.Q / w.t;   // realistische Wasserkocher-Leistung
        geg = [["t", w.t, Math.random() < 0.5 ? "min" : "s"], ["m", w.m, "kg"], ["c", w.c, "J/(kg·K)"], ["ϑ₁", w.t1, "°C"], ["ϑ₂", w.t2, "°C"]]; ges = ["P", "W"]; A.si = w.P; }
    }
    A.geg = geg; A.ges = ges; A.dim = MS_GR.einheit(ges[1]).dim.slice();
    return A;
  }
  function wegZeilen(A){
    var w = A.w, z = [], cS = G(w.c || 0, "J/(kg·K)", 0);
    if(A.lv === 1) z.push("ΔT = " + G(w.t2, "°C", 0) + " − " + G(w.t1, "°C", 0) + " = " + G(w.dT, "K", 0), "Q = c · m · ΔT = " + cS + " · " + G(w.m, "kg", 2) + " · " + G(w.dT, "K", 0) + " = " + G(w.Q, "kJ", 2));
    else if(A.lv === 2){
      if(A.art === "m") z.push("Q = c · m · ΔT → m = Q : (c · ΔT)", "m = " + G(w.Q, "J", 0) + " : (" + cS + " · " + G(w.dT, "K", 0) + ") = " + G(w.m, "kg", 2));
      else z.push("Q = c · m · ΔT → ΔT = Q : (c · m)", "ΔT = " + G(w.Q, "J", 0) + " : (" + cS + " · " + G(w.m, "kg", 2) + ") = " + G(w.dT, "K", 1));
      if(A.art === "endT") z.push("ϑ₂ = ϑ₁ + ΔT = " + G(w.t1, "°C", 0) + " + " + G(w.dT, "K", 1) + " = " + G(w.t2, "°C", 1));
    } else if(A.lv === 3){
      var Ls = A.art === "verd" ? "L_v" : "L_s";
      if(A.art === "schmelzM") z.push("Q = m · L_s → m = Q : L_s", "m = " + G(w.Q, "kJ", 1) + " : " + G(w.L, "kJ/kg", 0) + " = " + G(w.m, "kg", 2));
      else z.push("Q = m · " + Ls, "Q = " + G(w.m, "kg", 2) + " · " + G(w.L, "kJ/kg", 0) + " = " + G(w.Q, "kJ", 1));
    } else {
      z.push("Q = c · m · ΔT = " + cS + " · " + G(w.m, "kg", 2) + " · " + G(w.dT, "K", 0) + " = " + G(w.Q, "kJ", 2));
      if(A.art === "t") z.push("t = Q : P = " + G(w.Q, "J", 0) + " : " + G(w.P, "W", 0) + " = " + G(w.t, "s", 1) + " ≈ " + G(w.t, "min", 2));
      else z.push("P = Q : t = " + G(w.Q, "J", 0) + " : " + G(w.t, "s", 0) + " = " + G(w.P, "W", 1));
    }
    return z;
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3).replace(" ", " "); }
  function hinweise(A){ return [t(A.lv === 3 ? "f3" : A.lv === 4 ? "f4" : "f1"), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.waerme", topics: ["waerme-klima"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Erwärmungskurve + Teilchen ----------
  var Q1 = CE * 20 / 1000, Q2 = Q1 + LS / 1000, Q3 = Q2 + 4190 * 100 / 1000, Q4 = Q3 + LV / 1000, QMAX = Q4 + CD * 20 / 1000;   // kJ für 1 kg
  var K = { Q: 0, lauf: false, letzt: 0 };
  function zustand(Q){   // → { T in °C, phase, anteil (geschmolzen bzw. verdampft) }
    if(Q < Q1) return { T: -20 + Q / Q1 * 20, ph: "fest", f: 0 };
    if(Q < Q2) return { T: 0, ph: "schmelzen", f: (Q - Q1) / (Q2 - Q1) };
    if(Q < Q3) return { T: (Q - Q2) / (Q3 - Q2) * 100, ph: "fluessig", f: 1 };
    if(Q < Q4) return { T: 100, ph: "sieden", f: (Q - Q3) / (Q4 - Q3) };
    return { T: 100 + Math.min(1, (Q - Q4) / (QMAX - Q4)) * 20, ph: "gas", f: 1 };
  }
  var GX0 = 54, GX1 = 590, GY0 = 230, GY1 = 20;
  function gx(Q){ return GX0 + Q / QMAX * (GX1 - GX0); } function gy(T){ return GY0 - (T + 30) / 160 * (GY0 - GY1); }
  function kurveSvg(){
    var pts = [[0, -20], [Q1, 0], [Q2, 0], [Q3, 100], [Q4, 100], [QMAX, 120]], d = pts.map(function(p, i){ return (i ? "L" : "M") + gx(p[0]).toFixed(1) + " " + gy(p[1]).toFixed(1); }).join(" ");
    var Z = zustand(K.Q), dz = "M" + gx(0) + " " + gy(-20), h = "";
    for(var i = 1; i < pts.length; i++){ if(pts[i][0] <= K.Q) dz += " L" + gx(pts[i][0]).toFixed(1) + " " + gy(pts[i][1]).toFixed(1); else { dz += " L" + gx(K.Q).toFixed(1) + " " + gy(Z.T).toFixed(1); break; } }
    [-20, 0, 50, 100].forEach(function(T){ h += '<line x1="' + GX0 + '" y1="' + gy(T) + '" x2="' + GX1 + '" y2="' + gy(T) + '" stroke="currentColor" opacity=".12"/><text x="' + (GX0 - 6) + '" y="' + (gy(T) + 4) + '" class="kt klein" text-anchor="end">' + G(T, "°C", 0) + "</text>"; });
    [0, 1000, 2000, 3000].forEach(function(Q){ h += '<text x="' + gx(Q) + '" y="' + (GY0 + 18) + '" class="kt klein" text-anchor="middle">' + G(Q * 1000, "kJ", 0) + "</text>"; });
    return '<svg viewBox="0 0 600 255" class="kreis waerme" id="svgK" role="img" aria-label="' + esc(t("k_h")) + '">' + h +
      '<line x1="' + GX0 + '" y1="' + GY0 + '" x2="' + GX1 + '" y2="' + GY0 + '" stroke="currentColor" stroke-width="1.5"/><line x1="' + GX0 + '" y1="' + GY0 + '" x2="' + GX0 + '" y2="' + GY1 + '" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" opacity=".25"/><path d="' + dz + '" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="' + gx(K.Q).toFixed(1) + '" cy="' + gy(Z.T).toFixed(1) + '" r="11" class="griff"/></svg>';
  }
  // Teilchen: 36 Stück, je nach Zustand gitterförmig zitternd, gleitend oder frei fliegend
  var TN = 36, TL = [];
  for(var i = 0; i < TN; i++){ var gx0 = 30 + (i % 6) * 20, gy0 = 30 + Math.floor(i / 6) * 20; TL.push({ gx: gx0, gy: gy0, x: gx0, y: gy0, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2 }); }
  function teilchenSchritt(){
    var Z = zustand(K.Q), anteilFrei = Z.ph === "fest" ? 0 : Z.ph === "schmelzen" ? Z.f : 1, anteilGas = Z.ph === "sieden" ? Z.f : Z.ph === "gas" ? 1 : 0, zitter = 0.6 + (Z.T + 20) / 40;
    TL.forEach(function(p, i){
      var r = i / TN;
      if(r >= anteilFrei){ p.x = p.gx + (Math.random() - 0.5) * zitter * 2; p.y = p.gy + 60 + (Math.random() - 0.5) * zitter * 2; return; }   // fest: am Gitterplatz (unten im Kasten)
      var gas = r < anteilGas, v = gas ? 2.5 + Z.T / 40 : 0.8 + Z.T / 100, ymin = gas ? 6 : 95, ymax = 194;
      p.vx += (Math.random() - 0.5) * (gas ? 0.2 : 0.6); p.vy += (Math.random() - 0.5) * (gas ? 0.2 : 0.6);
      var n = Math.hypot(p.vx, p.vy) || 1; p.vx = p.vx / n * v; p.vy = p.vy / n * v;
      p.x += p.vx; p.y += p.vy;
      if(p.x < 6 || p.x > 194){ p.vx = -p.vx; p.x = Math.max(6, Math.min(194, p.x)); }
      if(p.y < ymin || p.y > ymax){ p.vy = -p.vy; p.y = Math.max(ymin, Math.min(ymax, p.y)); }
    });
    var box = $("teilchen"); if(!box) return;
    if(!box.firstChild){ box.innerHTML = '<svg viewBox="0 0 200 200" class="kreis" aria-hidden="true"><rect x="1" y="1" width="198" height="198" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>' + TL.map(function(){ return '<circle r="6" fill="#2563eb"/>'; }).join("") + "</svg>"; }
    var cs = box.querySelectorAll("circle"); TL.forEach(function(p, i){ cs[i].setAttribute("cx", p.x.toFixed(1)); cs[i].setAttribute("cy", p.y.toFixed(1)); cs[i].setAttribute("fill", i / TN < anteilGas ? "#dc2626" : i / TN < anteilFrei ? "#2563eb" : "#64748b"); });
  }
  function kurveZeigen(){
    $("kBild").innerHTML = kurveSvg();
    var Z = zustand(K.Q);
    $("kWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("qzu") + ": Q = " + G(K.Q * 1000, "kJ", 0) + " · " + t("temp") + ": ϑ = " + G(Z.T, "°C", 1)) + "</bdi></p><p><b>" + esc(t(Z.ph)) + "</b></p>";
    $("kLos").textContent = K.lauf ? t("stopp") : t("heizen");
    var svg = $("svgK"); svg.addEventListener("pointerdown", function(e){ e.preventDefault(); K.lauf = false; ZIEH = true; try { svg.setPointerCapture(e.pointerId); } catch(x){} setzeAus(e); });
  }
  var ZIEH = false;
  function setzeAus(e){ var svg = $("svgK"), r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * 600 / r.width; K.Q = Math.max(0, Math.min(QMAX, (x - GX0) / (GX1 - GX0) * QMAX)); kurveZeigen(); }
  document.addEventListener("pointermove", function(e){ if(ZIEH) setzeAus(e); });
  document.addEventListener("pointerup", function(){ ZIEH = false; }); document.addEventListener("pointercancel", function(){ ZIEH = false; });
  var letzteZeichnung = 0;
  function schleife(ts){
    if(K.lauf){ var dt = Math.min(0.05, (ts - (K.letzt || ts)) / 1000); K.letzt = ts; K.Q = Math.min(QMAX, K.Q + dt * 450); if(K.Q >= QMAX) K.lauf = false; if(ts - letzteZeichnung > 60){ letzteZeichnung = ts; kurveZeigen(); } }
    if(!$("s_erkl").hidden) teilchenSchritt();
    requestAnimationFrame(schleife);
  }

  // ---------- Erklärung 2: Rechner ----------
  function rechner(){
    var s = $("wSt").value, c = C[s], m = +$("wM").value, dT = +$("wT").value, P = +$("wP").value, Q = c * m * dT;
    $("vM").textContent = G(m, "kg", 1); $("vT").textContent = G(dT, "K", 0); $("vP").textContent = G(P, "W", 0);
    $("wRech").innerHTML = ["Q = c · m · ΔT = " + G(c, "J/(kg·K)", 0) + " · " + G(m, "kg", 1) + " · " + G(dT, "K", 0) + " = " + G(Q, "kJ", 1),
      t("dauer") + ": t = Q : P = " + G(Q, "J", 0) + " : " + G(P, "W", 0) + " = " + G(Q / P, "s", 0) + " ≈ " + G(Q / P, "min", 1)].map(function(x){ return '<p><bdi dir="ltr">' + esc(x) + "</bdi></p>"; }).join("");
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx].split("{s}").join(A.s ? t("st")[A.s] : "");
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
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "k_h", "k_intro", "w_h", "w_intro", "f1", "f2", "f3", "f4", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck"); $("kZurueck").textContent = t("zuruecksetzen");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tSt").textContent = t("stoff"); $("tM").textContent = t("masse"); $("tT").textContent = t("dT"); $("tP").textContent = t("leistung");
    var sw = $("wSt").value || "wasser"; $("wSt").innerHTML = Object.keys(C).map(function(k){ return '<option value="' + k + '">' + esc(t("st")[k] + " (c = " + G(C[k], "J/(kg·K)", 0) + ")") + "</option>"; }).join(""); $("wSt").value = sw;
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); kurveZeigen(); rechner();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("kLos").addEventListener("click", function(){ if(!K.lauf && K.Q >= QMAX) K.Q = 0; K.lauf = !K.lauf; K.letzt = 0; kurveZeigen(); });
  $("kZurueck").addEventListener("click", function(){ K.lauf = false; K.Q = 0; kurveZeigen(); });
  ["wSt", "wM", "wT", "wP"].forEach(function(id){ $(id).addEventListener("input", rechner); $(id).addEventListener("change", rechner); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  requestAnimationFrame(schleife);
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.waerme") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.waerme") ? "ueben" : "erkl");
})();
