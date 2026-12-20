// ============================================================
// physik/energie/app.js – Kachel „Energie und Arbeit“ (miStudia Physik, 15.12.2026)
// Erklärung: Kugel in einer Halfpipe (ziehbar, „Los“ startet die Bewegung, wahlweise mit Reibung) mit Balken für
//   Lageenergie, Bewegungsenergie und Wärme; Kran mit Arbeit, Leistung und Wirkungsgrad (Balken nützlich/Verlust).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.energie, Thema „mechanische-energie“:
//   Stufe 1 Lageenergie · 2 Bewegungsenergie · 3 Energieerhaltung · 4 Arbeit, Leistung, Wirkungsgrad
// Antworten als Größen mit Einheit (/physics-core/groessen.js), Toleranz 1,5 %.
// ============================================================
(function(){
  "use strict";
  var PD = window.PEN, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0, GG = 9.81;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  // A: { lv, art, ctx, geg: [[Zeichen, SI, Einheit]], ges: [Zeichen, Einheit], si, dim, w }
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, geg = [], ges;
    if(lv === 1){
      w.g = GG;
      if(Math.random() < 0.6){
        A.art = "E"; A.ctx = "heben"; var gramm = Math.random() < 0.25;
        w.m = gramm ? wahl([200, 250, 400, 500, 800]) / 1000 : wahl([2, 4, 5, 8, 10, 12, 15, 20, 25]); w.h = wahl([0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4, 5]); w.E = w.m * GG * w.h;
        geg = [["m", w.m, gramm ? "g" : "kg"], ["g", GG, "N/kg"], ["h", w.h, Math.random() < 0.3 ? "cm" : "m"]]; ges = ["E_pot", "J"];
      } else {
        A.art = "h"; A.ctx = "hoehe"; w.m = wahl([5, 8, 10, 12, 15, 20]); w.h = wahl([2, 3, 4, 5, 6, 8, 10, 12, 15]); w.E = w.m * GG * w.h;
        geg = [["E_pot", w.E, w.E >= 1000 ? "kJ" : "J"], ["m", w.m, "kg"], ["g", GG, "N/kg"]]; ges = ["h", "m"];
      }
    } else if(lv === 2){
      if(Math.random() < 0.6){
        A.art = "E"; A.ctx = wahl(["rad", "ball"]); var kmh = Math.random() < 0.4;
        if(A.ctx === "rad"){ w.m = wahl([60, 70, 75, 80, 90]); w.v = kmh ? wahl([18, 21.6, 25.2, 28.8, 36]) / 3.6 : wahl([4, 5, 6, 7, 8, 10]); }
        else { w.m = wahl([0.4, 0.45, 0.5, 0.6]); w.v = kmh ? wahl([36, 54, 72, 90]) / 3.6 : wahl([10, 12, 15, 20, 25]); }
        w.E = 0.5 * w.m * w.v * w.v; geg = [["m", w.m, "kg"], ["v", w.v, kmh ? "km/h" : "m/s"]]; ges = ["E_kin", w.E >= 2000 ? "kJ" : "J"];
      } else {
        A.art = "v"; A.ctx = "tempoE"; w.m = wahl([40, 50, 60, 64, 72, 80]); w.v = wahl([2, 3, 4, 5, 6, 8]); w.E = 0.5 * w.m * w.v * w.v;
        geg = [["E_kin", w.E, "J"], ["m", w.m, "kg"]]; ges = ["v", "m/s"];
      }
    } else if(lv === 3){
      w.g = GG;
      if(Math.random() < 0.65){
        A.art = "v"; A.ctx = wahl(["fall", "bahn"]); w.h = wahl([1.25, 2, 3.2, 5, 7.2, 10, 20, 30, 45]); w.v = Math.sqrt(2 * GG * w.h);
        geg = [["h", w.h, "m"], ["g", GG, "N/kg"]]; if(A.ctx === "bahn"){ w.m = wahl([200, 300, 400, 500]); geg.unshift(["m", w.m, "kg"]); }
        ges = ["v", Math.random() < 0.3 ? "km/h" : "m/s"];
      } else {
        A.art = "h"; A.ctx = "hoch"; w.v = wahl([5, 6, 8, 10, 12, 14]); w.h = w.v * w.v / (2 * GG);
        geg = [["v", w.v, "m/s"], ["g", GG, "N/kg"]]; ges = ["h", "m"];
      }
    } else {
      var r = Math.random();
      if(r < 0.33){ A.art = "W"; A.ctx = "arbeit"; w.F = wahl([50, 80, 120, 150, 200, 250]); w.s = wahl([2, 3, 4, 5, 8, 10, 12]); w.W = w.F * w.s; geg = [["F", w.F, "N"], ["s", w.s, "m"]]; ges = ["W", "J"]; }
      else if(r < 0.66){ A.art = "P"; A.ctx = "leistung"; w.m = wahl([100, 150, 200, 250, 400, 500]); w.h = wahl([5, 8, 10, 12, 15, 20]); w.t = wahl([10, 15, 20, 25, 30, 40]); w.W = w.m * GG * w.h; w.P = w.W / w.t;
        geg = [["m", w.m, "kg"], ["h", w.h, "m"], ["t", w.t, "s"], ["g", GG, "N/kg"]]; ges = ["P", w.P >= 1000 ? "kW" : "W"]; }
      else { A.art = "eta"; A.ctx = "eta"; w.Ezu = wahl([400, 500, 800, 1000, 1200, 2000, 2500]); w.eta = wahl([20, 25, 30, 40, 45, 60, 75, 80, 85, 90]) / 100; w.En = w.Ezu * w.eta;
        geg = [["E_zu", w.Ezu, "J"], ["E_nutz", w.En, "J"]]; ges = ["η", "%"]; }
    }
    A.geg = geg;   // Werte in w und geg sind schon SI (kg, m, m/s, J, W); angezeigt wird in der genannten Einheit
    A.ges = ges; A.si = { E: w.E, h: w.h, v: w.v, W: w.W, P: w.P, eta: w.eta }[A.art]; A.dim = MS_GR.einheit(ges[1]).dim.slice();
    return A;
  }
  function wegZeilen(A){
    var w = A.w, z = [], gS = G(GG, "N/kg", 2);
    if(A.lv === 1){
      if(A.art === "E") z.push("E_pot = m · g · h", "E_pot = " + G(w.m, "kg", 3) + " · " + gS + " · " + G(w.h, "m", 2) + " = " + G(w.E, "J", w.E < 100 ? 2 : 1));
      else z.push("E_pot = m · g · h → h = E_pot : (m · g)", "h = " + G(w.E, "J", 1) + " : (" + G(w.m, "kg", 0) + " · " + gS + ") = " + G(w.h, "m", 2));
    } else if(A.lv === 2){
      if(A.art === "E") z.push("E_kin = ½ · m · v²", (A.geg[1][2] === "km/h" ? "v = " + G(w.v, "km/h", 1) + " = " + G(w.v, "m/s", 2) + " · " : "") + "E_kin = 0,5 · " + G(w.m, "kg", 2) + " · (" + G(w.v, "m/s", 2) + ")² = " + G(w.E, "J", 1));
      else z.push("E_kin = ½ · m · v² → v = √(2 · E_kin : m)", "v = √(2 · " + G(w.E, "J", 0) + " : " + G(w.m, "kg", 0) + ") = " + G(w.v, "m/s", 2));
    } else if(A.lv === 3){
      if(A.art === "v") z.push("m · g · h = ½ · m · v² → v = √(2 · g · h)", "v = √(2 · " + gS + " · " + G(w.h, "m", 2) + ") = " + G(w.v, "m/s", 2) + (A.ges[1] === "km/h" ? " = " + G(w.v, "km/h", 1) : ""));
      else z.push("½ · m · v² = m · g · h → h = v² : (2 · g)", "h = (" + G(w.v, "m/s", 0) + ")² : (2 · " + gS + ") = " + G(w.h, "m", 2));
    } else {
      if(A.art === "W") z.push("W = F · s", "W = " + G(w.F, "N", 0) + " · " + G(w.s, "m", 0) + " = " + G(w.W, "J", 0));
      else if(A.art === "P") z.push("W = m · g · h = " + G(w.m, "kg", 0) + " · " + gS + " · " + G(w.h, "m", 0) + " = " + G(w.W, "J", 0), "P = W : t = " + G(w.W, "J", 0) + " : " + G(w.t, "s", 0) + " = " + G(w.P, "W", 1));
      else z.push("η = E_nutz : E_zu", "η = " + G(w.En, "J", 0) + " : " + G(w.Ezu, "J", 0) + " = " + String(w.eta) .replace(".", ["en", "zh", "ja"].indexOf(lang) >= 0 ? "." : ",") + " = " + G(w.eta, "%", 0));
    }
    return z;
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3).replace(" ", " "); }
  function hinweise(A){ var z = wegZeilen(A); return [t(A.lv === 4 ? "f4" : "f" + A.lv), '<bdi dir="ltr">' + esc(z[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.energie", topics: ["mechanische-energie"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Halfpipe ----------
  var K = 0.25, XM = 3.9, SX = 66, SY = 52, OX = 300, OY = 250;             // Bahn h = K · x² (Meter), Bildmaßstab
  var B = { x: -3.4, x0: -3.4, hmax: K * 3.4 * 3.4, h0: K * 3.4 * 3.4, dir: 1, lauf: false, pause: false, m: 2, reib: false, letzt: 0 };   // pause: 15.12.2026 (Wunsch Markus)
  function hx(x){ return K * x * x; }
  function px(x){ return OX + x * SX; } function py(h){ return OY - h * SY; }
  function bahnSvg(){
    var d = ""; for(var x = -XM - 0.3; x <= XM + 0.31; x += 0.1) d += (d ? " L" : "M") + px(x).toFixed(1) + " " + py(hx(x)).toFixed(1);
    var h = B.lauf ? hx(B.x) : B.h0, bx = px(B.x), by = py(h) - 12;
    var lin = ""; for(var hh = 1; hh <= 4; hh++) lin += '<line x1="20" y1="' + py(hh) + '" x2="580" y2="' + py(hh) + '" stroke="currentColor" stroke-width="1" opacity=".12"/><text x="24" y="' + (py(hh) - 3) + '" class="kt klein">' + G(hh, "m", 0) + "</text>";
    return '<svg viewBox="0 0 600 280" class="kreis energie" id="svgE" role="img" aria-label="' + esc(t("b_h")) + '">' + lin +
      '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="' + px(-XM) + '" y1="' + py(B.hmax) + '" x2="' + px(XM) + '" y2="' + py(B.hmax) + '" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5" opacity=".7"/>' +
      umkehrMarken() + '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="12" class="griff"/></svg>';
  }
  // 16.12.2026 (Wunsch Markus, nach Pendel-Skizzen): Umkehrpunkte (v = 0, nur E_pot) und Tiefpunkt (v_max, nur E_kin) beschriften, Höhe h als Pfeil
  function umkehrMarken(){
    if(B.hmax < 0.05) return "";
    var xu = Math.sqrt(B.hmax / K), yu = py(B.hmax) - 12, yb = py(0), s = "", lab = function(x, y, txt, anchor){ return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="kt klein" text-anchor="' + anchor + '">' + esc(txt).replace(/([Ev])_(kin|pot|max)/g, '$1<tspan baseline-shift="sub" font-size="9">$2</tspan>') + "</text>"; };
    [-1, 1].forEach(function(sg){ var x = px(sg * xu); s += '<circle cx="' + x.toFixed(1) + '" cy="' + yu.toFixed(1) + '" r="12" class="geist"/>';
      var ax = sg < 0 ? x + 18 : x - 18, an = sg < 0 ? "start" : "end";
      s += lab(ax, yu - 26, t("umkehr"), an) + lab(ax, yu - 12, "v = 0 · E_kin = 0", an) + lab(ax, yu + 2, "E_pot = max", an); });
    var vmax = Math.sqrt(2 * GG * B.hmax), xa = px(0) + 46;
    s += '<line x1="' + xa + '" y1="' + yb + '" x2="' + xa + '" y2="' + py(B.hmax).toFixed(1) + '" class="hpfeil" marker-start="url(#epf)" marker-end="url(#epf)"/>' + lab(xa + 6, (yb + py(B.hmax)) / 2 + 4, "h = " + G(B.hmax, "m", 2), "start");
    s += lab(px(0), yb + 22, t("tiefpkt") + ": E_kin = max · E_pot = 0 · v_max = √(2gh) = " + G(vmax, "m/s", 1), "middle");
    return '<defs><marker id="epf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>' + s;
  }
  function balken(){
    var m = B.m, h = B.lauf ? hx(B.x) : B.h0, Ep = m * GG * h, Ek = Math.max(0, m * GG * (B.hmax - h)), Q = Math.max(0, m * GG * (B.h0 - B.hmax)), Eg = m * GG * B.h0, sk = 380 / Math.max(Eg, 1e-9);
    var R = [[t("epot"), Ep, "#2563eb"], [t("ekin"), Ek, "#16a34a"], [t("waerme"), Q, "#dc2626"], [t("gesamt"), Ep + Ek + Q, "#7c3aed"]];
    return '<svg viewBox="0 0 600 132" class="kreis" role="img" aria-hidden="true">' + R.map(function(r, i){ var y = 8 + i * 31;
      return '<text x="0" y="' + (y + 16) + '" class="kt">' + esc(r[0]) + '</text><rect x="170" y="' + y + '" width="' + Math.max(1, r[1] * sk).toFixed(1) + '" height="22" rx="4" fill="' + r[2] + '"/><text x="' + (176 + r[1] * sk).toFixed(1) + '" y="' + (y + 16) + '" class="kt">' + esc(G(r[1], "J", 0)) + "</text>"; }).join("") + "</svg>";
  }
  function bahnZeigen(){
    $("eBahn").innerHTML = bahnSvg(); $("eBalken").innerHTML = balken();
    var h = B.lauf ? hx(B.x) : B.h0, v = Math.sqrt(Math.max(0, 2 * GG * (B.hmax - h)));
    $("eWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("hoehe") + ": h = " + G(h, "m", 2) + " · " + t("tempo") + ": v = " + G(v, "m/s", 1) + " · " + t("vmaxW") + ": v_max = √(2 · g · h) = " + G(Math.sqrt(2 * GG * B.hmax), "m/s", 1)) + '</bdi></p><p class="muted hinw">' + esc(t("b_umkehr")) + "</p>";
    // 20.12.2026 (Hinweis Markus: „Pause“ sprang zurück an den Start): Hauptknopf = Los / Pause / Weiter, daneben „Zurück zum Start“
    $("eLos").textContent = !B.lauf ? t("los") : t(B.pause ? "weiterB" : "pauseB"); $("eLos").setAttribute("aria-pressed", String(B.lauf && B.pause));
    $("ePause").hidden = !B.lauf; $("ePause").textContent = t("zumStartB");
    var svg = $("svgE");
    svg.addEventListener("pointerdown", function(e){ if(B.lauf) return; e.preventDefault(); ZIEH = true; try { svg.setPointerCapture(e.pointerId); } catch(x){} setzeAus(e); });
  }
  var ZIEH = false;
  function setzeAus(e){ var svg = $("svgE"), r = svg.getBoundingClientRect(), x = ((e.clientX - r.left) * 600 / r.width - OX) / SX;
    x = Math.max(-XM, Math.min(XM, x)); if(Math.abs(x) < 0.3) x = x < 0 ? -0.3 : 0.3; B.x = B.x0 = x; B.h0 = B.hmax = hx(x); B.dir = x < 0 ? 1 : -1; bahnZeigen(); }
  document.addEventListener("pointermove", function(e){ if(ZIEH) setzeAus(e); });
  document.addEventListener("pointerup", function(){ ZIEH = false; }); document.addEventListener("pointercancel", function(){ ZIEH = false; });
  function schritt(ts){
    if(!B.lauf || B.pause) return;
    var dt = Math.min(0.05, (ts - (B.letzt || ts)) / 1000); B.letzt = ts;
    for(var i = 0; i < 10; i++){
      var d = dt / 10, h = hx(B.x), v = Math.sqrt(Math.max(0, 2 * GG * (B.hmax - h))), ds = Math.max(v, 0.25) * d, dx = ds / Math.sqrt(1 + Math.pow(2 * K * B.x, 2));
      var nx = B.x + B.dir * dx;
      if(B.reib) B.hmax = Math.max(0, B.hmax - 0.035 * ds);
      if(hx(nx) >= B.hmax){ nx = (B.dir > 0 ? 1 : -1) * Math.sqrt(B.hmax / K); B.dir = -B.dir; }
      B.x = nx;
    }
    if(B.hmax < 0.01){ B.lauf = false; B.x = 0; B.hmax = 0; }
    bahnZeigen(); if(B.lauf) requestAnimationFrame(schritt);
  }
  function zumStart(){ B.pause = false; B.lauf = false; B.x = B.x0; B.h0 = B.hmax = hx(B.x0); B.dir = B.x0 < 0 ? 1 : -1; bahnZeigen(); }
  function losHalt(){
    if(B.lauf){ B.pause = !B.pause; B.letzt = 0; bahnZeigen(); if(!B.pause) requestAnimationFrame(schritt); return; }
    B.pause = false;
    B.x = B.x0; B.h0 = B.hmax = hx(B.x0); B.dir = B.x0 < 0 ? 1 : -1; B.lauf = true; B.letzt = 0; bahnZeigen(); requestAnimationFrame(schritt);
  }

  // ---------- Erklärung 2: Kran, Arbeit, Leistung, Wirkungsgrad ----------
  function kran(){
    var m = +$("kM").value, h = +$("kH").value, ts = +$("kT").value, eta = +$("kEta").value / 100, W = m * GG * h, P = W / ts, Ezu = W / eta;
    $("vKM").textContent = G(m, "kg", 0); $("vKH").textContent = G(h, "m", 0); $("vKT").textContent = G(ts, "s", 0); $("vKEta").textContent = G(eta, "%", 0);
    var bn = 560 * eta;
    $("kBild").innerHTML = '<svg viewBox="0 0 600 70" class="kreis" role="img" aria-hidden="true"><rect x="20" y="8" width="' + bn.toFixed(1) + '" height="30" rx="4" fill="#16a34a"/><rect x="' + (20 + bn).toFixed(1) + '" y="8" width="' + (560 - bn).toFixed(1) + '" height="30" rx="4" fill="#dc2626" opacity=".75"/>' +
      '<text x="24" y="58" class="kt">' + esc(t("nutz") + " " + G(W, "kJ", 1)) + '</text><text x="580" y="58" class="kt" text-anchor="end">' + esc(t("verlust") + " " + G(Ezu - W, "kJ", 1)) + "</text></svg>";
    $("kRech").innerHTML = ['W = m · g · h = ' + G(m, "kg", 0) + " · " + G(GG, "N/kg", 2) + " · " + G(h, "m", 0) + " = " + G(W, "kJ", 2), "P = W : t = " + G(W, "J", 0) + " : " + G(ts, "s", 0) + " = " + G(P, P >= 1000 ? "kW" : "W", 2),
      t("zufuhr") + ": E_zu = W : η = " + G(W, "kJ", 2) + " : " + G(eta, "%", 0) + " = " + G(Ezu, "kJ", 2)].map(function(s){ return '<p><bdi dir="ltr">' + esc(s) + "</bdi></p>"; }).join("");
  }

  // ---------- Üben ----------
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
    ["titel", "vorschau", "b_h", "b_intro", "ziehen", "a_h", "a_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zumStartB");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tBM").textContent = t("masse"); $("tReib").textContent = t("reibung"); $("tKM").textContent = t("masse"); $("tKH").textContent = t("hoehe"); $("tKT").textContent = t("zeit"); $("tKEta").textContent = t("wirkung");
    $("vBM").textContent = G(B.m, "kg", 1);
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); bahnZeigen(); kran();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("eLos").addEventListener("click", losHalt);
  $("ePause").addEventListener("click", zumStart);
  $("eReib").addEventListener("change", function(){ B.reib = $("eReib").checked; });
  $("bM").addEventListener("input", function(){ B.m = +$("bM").value; $("vBM").textContent = G(B.m, "kg", 1); bahnZeigen(); });
  ["kM", "kH", "kT", "kEta"].forEach(function(id){ $(id).addEventListener("input", kran); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.energie") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.energie") ? "ueben" : "erkl");
})();
