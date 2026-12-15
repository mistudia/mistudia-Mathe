// ============================================================
// physik/impuls/app.js – Kachel „Impuls und Kreisbewegung“ (miStudia Physik, 15.12.2026, Gymnasium Ph10 Impulserhaltung, Ph11 Kreisbewegung)
// Erklärung 1: Luftkissenbahn – zwei Wagen (Masse, Geschwindigkeit), elastisch oder unelastisch; Animation, Impulse vorher/nachher, Energieverlust.
// Erklärung 2: Kreisbewegung – Kugel am Faden (Radius, Umlaufdauer, Masse), Pfeile v und F, Werte v, ω, a, F; „Faden reißt“ → Kugel fliegt tangential weg.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.impuls:
//   Stufe 1 Impuls p = m · v · 2 Stoß (zusammenkuppeln) und Rückstoß · 3 Bahngeschwindigkeit · 4 Zentripetalkraft/-beschleunigung
//   Themen: impuls (Stufen 1, 2), kreisbewegung (Stufen 3, 4).
// ============================================================
(function(){
  "use strict";
  var PD = window.PI, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function dez(x){ var s = String(x); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function vz(si, e, st){ return (si < 0 ? "−" : "") + G(Math.abs(si), e, st); }   // mit Vorzeichen (Richtung)

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["p", "p", "pv", "pkmh"]);
      if(A.art === "p"){ w.m = wahl([0.2, 0.5, 2, 5, 60, 75]); w.v = wahl([2, 3, 4, 8, 12, 15]); A.geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["v", w.v, "m/s"]]; A.ges = ["p", "kg·m/s"]; A.si = w.m * w.v; }
      else if(A.art === "pv"){ w.m = wahl([0.5, 1, 2, 4]); w.v = wahl([0.5, 1.5, 2, 3, 6]); w.p = w.m * w.v; A.geg = [["p", w.p, "kg·m/s"], ["m", w.m, "kg"]]; A.ges = ["v", "m/s"]; A.si = w.v; }
      else { w.m = wahl([800, 1000, 1200, 1500, 2000]); w.vk = wahl([36, 54, 72, 90, 108]); w.v = w.vk / 3.6; A.geg = [["m", w.m, w.m >= 1000 ? "t" : "kg"], ["v", w.v, "km/h"]]; A.ges = ["p", "kg·m/s"]; A.si = w.m * w.v; }
    } else if(lv === 2){
      A.art = wahl(["kupp", "kupp", "kupp2", "rueck"]);
      if(A.art === "kupp"){ w.m1 = wahl([0.2, 0.4, 0.5, 1, 2]); w.m2 = wahl([0.2, 0.3, 0.5, 1]); w.v1 = wahl([0.5, 0.6, 0.8, 1, 1.2]); w.v = w.m1 * w.v1 / (w.m1 + w.m2); A.geg = [["m₁", w.m1, w.m1 < 1 ? "g" : "kg"], ["v₁", w.v1, "m/s"], ["m₂", w.m2, w.m2 < 1 ? "g" : "kg"]]; A.ges = ["v′", "m/s"]; A.si = w.v; }
      else if(A.art === "kupp2"){ w.m1 = wahl([1, 2, 3]); w.m2 = wahl([1, 2, 4]); w.v1 = wahl([2, 3, 4]); w.v2 = wahl([0.5, 1]); w.v = (w.m1 * w.v1 + w.m2 * w.v2) / (w.m1 + w.m2); A.geg = [["m₁", w.m1, "kg"], ["v₁", w.v1, "m/s"], ["m₂", w.m2, "kg"], ["v₂", w.v2, "m/s"]]; A.ges = ["v′", "m/s"]; A.si = w.v; }
      else { w.m1 = wahl([30, 40, 45, 50]); w.m2 = wahl([0.4, 0.5, 1, 2, 4]); w.v2 = wahl([5, 6, 8, 10]); w.v = w.m2 * w.v2 / w.m1; A.geg = [["m₁", w.m1, "kg"], ["m₂", w.m2, w.m2 < 1 ? "g" : "kg"], ["v₂", w.v2, "m/s"]]; A.ges = ["v₁′", w.v < 0.1 ? "cm/s" : "m/s"]; A.si = w.v; }
    } else if(lv === 3){
      A.art = wahl(["vT", "vT", "Tv", "drehz"]);
      if(A.art === "vT"){ w.r = wahl([0.5, 1, 2, 5, 10, 50]); w.T = wahl([1, 2, 4, 5, 10, 20]); w.v = 2 * Math.PI * w.r / w.T; A.geg = [["r", w.r, w.r < 1 ? "cm" : "m"], ["T", w.T, "s"]]; A.ges = ["v", "m/s"]; A.si = w.v; }
      else if(A.art === "Tv"){ w.r = wahl([3, 4, 5, 6, 8]); w.v = wahl([2, 3, 4, 5]); w.T = 2 * Math.PI * w.r / w.v; A.geg = [["r", w.r, "m"], ["v", w.v, "m/s"]]; A.ges = ["T", "s"]; A.si = w.T; }
      else { w.r = wahl([0.24, 0.25, 0.27, 0.3]); w.n = wahl([600, 800, 1000, 1200, 1400]); w.T = 60 / w.n; w.v = 2 * Math.PI * w.r / w.T; A.geg = [["r", w.r, "cm"], ["n", w.n / 60, "U/min"]]; A.ges = ["v", "m/s"]; A.si = w.v; }
    } else {
      A.art = wahl(["Fz", "Fz", "az", "Fkurve"]);
      if(A.art === "Fz"){ w.m = wahl([0.1, 0.2, 0.5, 1, 2]); w.v = wahl([2, 3, 4, 5, 6]); w.r = wahl([0.5, 0.8, 1, 1.5, 2]); w.F = w.m * w.v * w.v / w.r; A.geg = [["m", w.m, w.m < 1 ? "g" : "kg"], ["v", w.v, "m/s"], ["r", w.r, w.r < 1 ? "cm" : "m"]]; A.ges = ["F", "N"]; A.si = w.F; }
      else if(A.art === "az"){ w.vk = wahl([36, 54, 72, 90]); w.v = w.vk / 3.6; w.r = wahl([50, 80, 100, 150, 200]); w.a = w.v * w.v / w.r; A.geg = [["v", w.v, "km/h"], ["r", w.r, "m"]]; A.ges = ["a", "m/s²"]; A.si = w.a; }
      else { w.m = wahl([900, 1000, 1200, 1500]); w.vk = wahl([36, 54, 72]); w.v = w.vk / 3.6; w.r = wahl([40, 50, 80, 100]); w.F = w.m * w.v * w.v / w.r; A.geg = [["m", w.m, w.m >= 1000 ? "t" : "kg"], ["v", w.v, "km/h"], ["r", w.r, "m"]]; A.ges = ["F", "kN"]; A.si = w.F; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){ return x[2] === "U/min" ? dez(Math.round(x[1] * 60)) + " U/min" : G(x[1], x[2], 4); }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function SI(A, k){ var w = A.w; return { "m": G(w.m, "kg", 4), "v": G(w.v, "m/s", 3), "r": G(w.r, "m", 3), "m₁": G(w.m1, "kg", 4), "m₂": G(w.m2, "kg", 4) }[k]; }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3);
    switch(A.art){
      case "p": case "pkmh": return ["p = m · v", (A.art === "pkmh" ? "v = " + geg(A, "v") + " = " + SI(A, "v") + "; " : "") + "p = " + SI(A, "m") + " · " + SI(A, "v") + " = " + e];
      case "pv": return ["p = m · v → v = p : m", "v = " + geg(A, "p") + " : " + geg(A, "m") + " = " + e];
      case "kupp": return ["m₁ · v₁ = (m₁ + m₂) · v′", "v′ = " + SI(A, "m₁") + " · " + geg(A, "v₁") + " : (" + SI(A, "m₁") + " + " + SI(A, "m₂") + ") = " + e];
      case "kupp2": return ["m₁ · v₁ + m₂ · v₂ = (m₁ + m₂) · v′", "v′ = (" + geg(A, "m₁") + " · " + geg(A, "v₁") + " + " + geg(A, "m₂") + " · " + geg(A, "v₂") + ") : (" + geg(A, "m₁") + " + " + geg(A, "m₂") + ") = " + e];
      case "rueck": return ["0 = m₁ · v₁′ + m₂ · v₂ → |v₁′| = m₂ · v₂ : m₁", "|v₁′| = " + SI(A, "m₂") + " · " + geg(A, "v₂") + " : " + geg(A, "m₁") + " = " + e];
      case "vT": return ["v = 2 · π · r : T", "v = 2 · π · " + SI(A, "r") + " : " + geg(A, "T") + " = " + e];
      case "Tv": return ["v = 2 · π · r : T → T = 2 · π · r : v", "T = 2 · π · " + geg(A, "r") + " : " + geg(A, "v") + " = " + e];
      case "drehz": return ["T = 60 s : n; v = 2 · π · r : T", "T = 60 s : " + dez(w.n) + " = " + G(w.T, "s", 3) + "; v = 2 · π · " + SI(A, "r") + " : " + G(w.T, "s", 3) + " = " + e];
      case "Fz": return ["F = m · v² : r", "F = " + SI(A, "m") + " · (" + geg(A, "v") + ")² : " + SI(A, "r") + " = " + e];
      case "az": return ["a = v² : r", "v = " + geg(A, "v") + " = " + SI(A, "v") + "; a = (" + SI(A, "v") + ")² : " + geg(A, "r") + " = " + e];
      default: return ["F = m · v² : r", "v = " + geg(A, "v") + " = " + SI(A, "v") + "; F = " + SI(A, "m") + " · (" + SI(A, "v") + ")² : " + geg(A, "r") + " = " + G(A.si, "N", 0) + " = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f3" : A.lv === 3 ? "f4" : "f5")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.impuls", topics: ["impuls", "kreisbewegung"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = level <= 2 ? "impuls" : "kreisbewegung"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Stoß ----------
  var ST = { mA: 1, mB: 1, vA: 0.6, vB: 0, el: true, lauf: 0, xA: 0, xB: 0, nach: null };
  var BAHN = 2.4, BR = 0.3;   // Bahnlänge 2,4 m, Wagenbreite (Darstellung) 0,3 m · Wagenmitten am Anfang bei 0,4 m und 1,6 m
  function nachStoss(){
    var a = ST.mA, b = ST.mB, u1 = ST.vA, u2 = ST.vB;
    if(u1 <= u2) return null;   // A holt B nicht ein
    if(!ST.el){ var v = (a * u1 + b * u2) / (a + b); return { vA: v, vB: v }; }
    return { vA: ((a - b) * u1 + 2 * b * u2) / (a + b), vB: ((b - a) * u2 + 2 * a * u1) / (a + b) };
  }
  function stossBild(){
    var W = 600, H = 140, sx = 540 / BAHN, x0 = 30, h = "";
    h += '<rect x="20" y="96" width="560" height="10" rx="3" class="bahn"/>';
    function wagen(x, m, farbe, nm){
      var w = 40 + 26 * Math.sqrt(m), px = x0 + x * sx;
      return '<g transform="translate(' + px.toFixed(1) + ' 0)"><rect x="' + (-w / 2).toFixed(1) + '" y="' + (94 - 22 - 10 * Math.sqrt(m)).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (22 + 10 * Math.sqrt(m)).toFixed(1) + '" rx="6" fill="' + farbe + '"/><text x="0" y="88" class="kt b weiss" text-anchor="middle">' + nm + "</text></g>";
    }
    h += wagen(ST.xA, ST.mA, "#2563eb", "A") + wagen(ST.xB, ST.mB, "#dc2626", "B");
    $("stBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgSt" data-xa="' + ST.xA.toFixed(3) + '" data-xb="' + ST.xB.toFixed(3) + '" role="img" aria-label="' + esc(t("st_h")) + '">' + h + "</svg>";
  }
  function stossWerte(){
    var a = ST.mA, b = ST.mB, N = nachStoss(), p0 = a * ST.vA + b * ST.vB, E0 = a * ST.vA * ST.vA / 2 + b * ST.vB * ST.vB / 2;
    $("vMA").textContent = G(a, "kg", 2); $("vMB").textContent = G(b, "kg", 2); $("vVA").textContent = vz(ST.vA, "m/s", 2); $("vVB").textContent = vz(ST.vB, "m/s", 2);
    var z = '<table class="tab"><tr><th></th><th>' + esc(t("vorher")) + "</th><th>" + esc(t("nachher")) + "</th></tr>";
    function zeile(n, x, y){ return "<tr><td>" + n + '</td><td><bdi dir="ltr">' + x + '</bdi></td><td><bdi dir="ltr">' + y + "</bdi></td></tr>"; }
    if(N){
      var p1 = a * N.vA + b * N.vB, E1 = a * N.vA * N.vA / 2 + b * N.vB * N.vB / 2;
      z += zeile("v<sub>A</sub>", vz(ST.vA, "m/s", 2), vz(N.vA, "m/s", 2)) + zeile("v<sub>B</sub>", vz(ST.vB, "m/s", 2), vz(N.vB, "m/s", 2));
      z += zeile("p<sub>A</sub> + p<sub>B</sub>", vz(p0, "kg·m/s", 2), vz(p1, "kg·m/s", 2)) + zeile("E<sub>kin</sub>", G(E0, "J", 3), G(E1, "J", 3)) + "</table>";
      z += '<p id="stUrteil"><b>' + esc(t("erhalten")) + "</b></p>" + (!ST.el && E0 - E1 > 1e-9 ? '<p class="muted">' + esc(t("verlust", { e: G(E0 - E1, "J", 3) })) + "</p>" : "");
    } else z += zeile("p", vz(p0, "kg·m/s", 2), "–") + '</table><p id="stUrteil"><b>' + esc(t("keinStoss")) + "</b></p>";
    $("stWerte").innerHTML = z;
  }
  function stossStart(){
    var nr = ++ST.lauf, N = nachStoss(), t0 = performance.now(), xa0 = 0.4, xb0 = 1.6, d = (40 + 26 * Math.sqrt(ST.mA)) / 2 / (540 / BAHN) + (40 + 26 * Math.sqrt(ST.mB)) / 2 / (540 / BAHN);
    var tS = N ? (xb0 - xa0 - d) / (ST.vA - ST.vB) : Infinity, ende = Math.min(tS + 2.5, 6);
    (function schritt(){
      if(nr !== ST.lauf) return;
      var tt = (performance.now() - t0) / 1000;
      if(tt <= tS){ ST.xA = xa0 + ST.vA * tt; ST.xB = xb0 + ST.vB * tt; }
      else { var dt = tt - tS; ST.xA = xa0 + ST.vA * tS + N.vA * dt; ST.xB = xb0 + ST.vB * tS + N.vB * dt; }
      stossBild();
      if(tt < ende && ST.xA > -0.2 && ST.xB < BAHN + 0.2 && ST.xA < BAHN + 0.2 && ST.xB > -0.2) requestAnimationFrame(schritt); else document.body.dataset.stoss = String(nr);
    })();
  }
  function stossReset(){ ST.lauf++; ST.xA = 0.4; ST.xB = 1.6; stossBild(); stossWerte(); }

  // ---------- Erklärung 2: Kreisbewegung ----------
  var KR = { r: 1, T: 2, m: 0.5, phi: 0, riss: null, lauf: 0, last: 0 };
  function kreisBild(){
    var W = 600, H = 340, cx = 300, cy = 170, R = 40 + 55 * KR.r, h = "", v = 2 * Math.PI * KR.r / KR.T;
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R.toFixed(1) + '" fill="none" stroke="currentColor" stroke-dasharray="4 5" opacity=".45"/><circle cx="' + cx + '" cy="' + cy + '" r="4" fill="currentColor"/>';
    var px, py;
    if(KR.riss){ px = KR.riss.x; py = KR.riss.y; }
    else {
      px = cx + R * Math.cos(KR.phi); py = cy - R * Math.sin(KR.phi);
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="currentColor" stroke-width="1.5"/>';
      var fl = Math.min(R - 12, 24 + 6 * KR.m * v * v / KR.r);   // Kraftpfeil zur Mitte
      h += pfeil(px, py, px - fl * Math.cos(KR.phi), py + fl * Math.sin(KR.phi), "#dc2626", "F");
    }
    var vl = Math.min(110, 24 + 12 * v), dir = KR.riss ? KR.riss.dir : KR.phi + Math.PI / 2;
    h += pfeil(px, py, px + vl * Math.cos(dir), py - vl * Math.sin(dir), "#16a34a", "v");
    h += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (8 + 6 * Math.sqrt(KR.m)).toFixed(1) + '" fill="#2563eb"/>';
    $("krBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgKr" data-riss="' + (KR.riss ? 1 : 0) + '" role="img" aria-label="' + esc(t("kr_h")) + '"><defs><marker id="pk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="context-stroke"/></marker></defs>' + h + "</svg>";
  }
  function pfeil(x1, y1, x2, y2, c, nm){
    var L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + c + '" stroke-width="3" marker-end="url(#pk)"/><text x="' + (x2 + 14 * ux).toFixed(1) + '" y="' + (y2 + 14 * uy + 5).toFixed(1) + '" class="kt b" fill="' + c + '" text-anchor="middle">' + nm + "</text>";
  }
  function kreisWerte(){
    var v = 2 * Math.PI * KR.r / KR.T, w = 2 * Math.PI / KR.T, a = v * v / KR.r, F = KR.m * a;
    $("vR").textContent = G(KR.r, "m", 2); $("vT").textContent = G(KR.T, "s", 1); $("vM").textContent = G(KR.m, "kg", 2);
    $("krWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("geschw") + ": v = 2 · π · r : T = " + G(v, "m/s", 2)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("wink") + ": ω = 2 · π : T = " + G(w, "rad/s", 2).replace("rad/s", "1/s")) + '</bdi></p><p><bdi dir="ltr">' + esc(t("zbes") + ": a = v² : r = " + G(a, "m/s²", 2)) + '</bdi></p><p><bdi dir="ltr" id="krF">' + esc(t("zkraft") + ": F = m · v² : r = " + G(F, "N", 2)) + "</bdi></p>" + (KR.riss ? '<p><b>' + esc(t("fliegt")) + "</b></p>" : "");
  }
  function kreisLauf(){
    var nr = ++KR.lauf; KR.last = performance.now();
    (function schritt(now){
      if(nr !== KR.lauf) return;
      var dt = Math.min(0.05, ((now || performance.now()) - KR.last) / 1000); KR.last = now || performance.now();
      if(!KR.riss) KR.phi += 2 * Math.PI * dt / KR.T;
      else { var v = 2 * Math.PI * KR.r / KR.T, s = 80 * v; KR.riss.x += s * dt * Math.cos(KR.riss.dir); KR.riss.y -= s * dt * Math.sin(KR.riss.dir); if(KR.riss.x < -30 || KR.riss.x > 630 || KR.riss.y < -30 || KR.riss.y > 370){ kreisBild(); return; } }
      kreisBild();
      if(!document.hidden && !$("s_erkl").hidden) requestAnimationFrame(schritt); else KR.lauf++;
    })();
  }
  function reissen(){
    if(KR.riss) return;
    var R = 40 + 55 * KR.r;
    KR.riss = { x: 300 + R * Math.cos(KR.phi), y: 170 - R * Math.sin(KR.phi), dir: KR.phi + Math.PI / 2 };
    document.body.dataset.riss = "1"; kreisWerte(); kreisLauf();
  }
  function kreisNeu(){ KR.riss = null; KR.phi = 0; document.body.dataset.riss = "0"; kreisWerte(); kreisLauf(); }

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
  function artKnoepfe(){ $("stEl").setAttribute("aria-pressed", String(ST.el)); $("stUn").setAttribute("aria-pressed", String(!ST.el)); }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k === "erkl") kreisLauf();
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "st_h", "st_intro", "kr_h", "kr_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tMA").textContent = t("mA"); $("tMB").textContent = t("mB"); $("tVA").textContent = t("vA"); $("tVB").textContent = t("vB");
    $("stEl").textContent = t("el"); $("stUn").textContent = t("un"); $("stGo").textContent = t("stoss");
    $("tR").textContent = t("rad"); $("tT").textContent = t("uml"); $("tM").textContent = t("masse"); $("krRiss").textContent = t("reissen"); $("krNeu").textContent = t("neu");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); artKnoepfe(); stossBild(); stossWerte(); kreisBild(); kreisWerte();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  ST.xA = 0.4; ST.xB = 1.6;
  [["sMA", "mA", 1], ["sMB", "mB", 1], ["sVA", "vA", 1], ["sVB", "vB", 1]].forEach(function(x){ $(x[0]).addEventListener("input", function(){ ST[x[1]] = +$(x[0]).value; stossReset(); }); });
  $("stEl").addEventListener("click", function(){ ST.el = true; artKnoepfe(); stossReset(); });
  $("stUn").addEventListener("click", function(){ ST.el = false; artKnoepfe(); stossReset(); });
  $("stGo").addEventListener("click", function(){ stossReset(); stossStart(); });
  $("sR").addEventListener("input", function(){ KR.r = +$("sR").value; kreisWerte(); kreisBild(); });
  $("sT").addEventListener("input", function(){ KR.T = +$("sT").value; kreisWerte(); });
  $("sM").addEventListener("input", function(){ KR.m = +$("sM").value; kreisWerte(); kreisBild(); });
  $("krRiss").addEventListener("click", reissen);
  $("krNeu").addEventListener("click", kreisNeu);
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && !$("s_erkl").hidden) kreisLauf(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.impuls") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.impuls") ? "ueben" : "erkl");
})();
