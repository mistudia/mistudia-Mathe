// ============================================================
// physik/hebel/app.js – Kachel „Kräfte und Hebel“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Wippe mit zwei Gewichten (100–500 g) an Löchern 10–50 cm vom Drehpunkt; Gewichte mit Finger/Maus ziehen
//   (rasten am nächsten Loch ein) oder per Regler; die Wippe neigt sich je nach F₁·a₁ und F₂·a₂.
// Erklärung 2: Flaschenzug mit n = 1, 2, 4, 6 tragenden Seilstücken; Last 10–100 kg; Last anheben 0–1 m → Seilweg n·h.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.hebel, Thema „kraftwandler“:
//   Stufe 1 Hebelgesetz · 2 Wippe mit Massen · 3 Werkzeuge (Zange, Schubkarre, Brechstange) · 4 Flaschenzug (F, Seilweg, Arbeit)
// ============================================================
(function(){
  "use strict";
  var PD = window.PHB, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var g = 9.81;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return e ? MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }) : zahl(si); }
  function zahl(x, st){ var f = Math.pow(10, st == null ? 3 : st), s = String(Math.round(x * f) / f); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  var SUB = function(a, b){ return a + "<sub>" + b + "</sub>"; };
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["F2", "F2", "a2"]); w.F1 = wahl([10, 20, 30, 40, 50, 60, 80, 100]); w.a1 = wahl([10, 20, 25, 30, 40, 50, 60]) / 100;
      if(A.art === "F2"){ do { w.a2 = wahl([10, 20, 25, 30, 40, 50, 60, 80]) / 100; } while(w.a2 === w.a1); w.F2 = w.F1 * w.a1 / w.a2;
        A.geg = [[SUB("F", "1"), w.F1, "N"], [SUB("a", "1"), w.a1, "cm"], [SUB("a", "2"), w.a2, "cm"]]; A.ges = [SUB("F", "2"), "N"]; A.si = w.F2; }
      else { do { w.F2 = wahl([10, 20, 25, 40, 50, 75, 100, 120]); } while(w.F2 === w.F1); w.a2 = w.F1 * w.a1 / w.F2;
        A.geg = [[SUB("F", "1"), w.F1, "N"], [SUB("a", "1"), w.a1, "cm"], [SUB("F", "2"), w.F2, "N"]]; A.ges = [SUB("a", "2"), "cm"]; A.si = w.a2; }
    } else if(lv === 2){
      A.art = wahl(["wippeA", "wippeA", "wippeM"]); w.m1 = wahl([25, 30, 35, 40, 45]); w.a1 = wahl([1, 1.2, 1.5, 1.8, 2]);
      if(A.art === "wippeA"){ do { w.m2 = wahl([20, 30, 40, 50, 60]); } while(w.m2 === w.m1 || w.m1 * w.a1 / w.m2 > 3.5); w.a2 = w.m1 * w.a1 / w.m2;
        A.geg = [[SUB("m", "1"), w.m1, "kg"], [SUB("a", "1"), w.a1, "m"], [SUB("m", "2"), w.m2, "kg"]]; A.ges = [SUB("a", "2"), "m"]; A.si = w.a2; }
      else { do { w.a2 = wahl([1, 1.5, 2, 2.5]); } while(w.a2 === w.a1); w.m2 = w.m1 * w.a1 / w.a2;
        A.geg = [[SUB("m", "1"), w.m1, "kg"], [SUB("a", "1"), w.a1, "m"], [SUB("a", "2"), w.a2, "m"]]; A.ges = [SUB("m", "2"), "kg"]; A.si = w.m2; }
    } else if(lv === 3){
      A.art = wahl(["zange", "karre", "stange"]);
      if(A.art === "zange"){ w.FL = wahl([200, 300, 400, 500, 600]); w.aL = wahl([1, 1.5, 2]) / 100; w.aH = wahl([10, 12, 15, 18, 20]) / 100; w.e = "cm"; }
      else if(A.art === "karre"){ w.FL = wahl([300, 400, 500, 600, 800]); w.aL = wahl([0.3, 0.4, 0.5]); w.aH = wahl([1.2, 1.4, 1.5]); w.e = "m"; }
      else { w.FL = wahl([600, 800, 1000, 1200, 1500]); w.aL = wahl([10, 15, 20]) / 100; w.aH = wahl([100, 120, 150]) / 100; w.e = "cm"; }
      w.FH = w.FL * w.aL / w.aH;
      A.geg = [[SUB("F", "L"), w.FL, "N"], [SUB("a", "L"), w.aL, w.e], [SUB("a", "H"), w.aH, w.e]]; A.ges = [SUB("F", "H"), "N"]; A.si = w.FH;
    } else {
      A.art = wahl(["fz", "fz", "fzS", "fzW"]); w.n = wahl([2, 3, 4, 6]); w.m = wahl([20, 40, 50, 60, 80, 100, 120]); w.h = wahl([0.5, 1, 1.5, 2, 3]);
      if(A.art === "fz"){ w.F = w.m * g / w.n; A.geg = [["n", w.n, ""], ["m", w.m, "kg"], ["g", g, "N/kg"]]; A.ges = ["F", "N"]; A.si = w.F; }
      else if(A.art === "fzS"){ w.s = w.n * w.h; A.geg = [["n", w.n, ""], ["h", w.h, "m"]]; A.ges = ["s", "m"]; A.si = w.s; }
      else { w.W = w.m * g * w.h; A.geg = [["n", w.n, ""], ["m", w.m, "kg"], ["h", w.h, "m"], ["g", g, "N/kg"]]; A.ges = ["W", "J"]; A.si = w.W; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 2);
    switch(A.art){
      case "F2": return ["F₁ · a₁ = F₂ · a₂ → F₂ = F₁ · a₁ : a₂", "F₂ = " + G(w.F1, "N", 2) + " · " + G(w.a1, "cm", 2) + " : " + G(w.a2, "cm", 2) + " = " + e];
      case "a2": return ["F₁ · a₁ = F₂ · a₂ → a₂ = F₁ · a₁ : F₂", "a₂ = " + G(w.F1, "N", 2) + " · " + G(w.a1, "cm", 2) + " : " + G(w.F2, "N", 2) + " = " + e];
      case "wippeA": return ["m₁ · g · a₁ = m₂ · g · a₂ → a₂ = m₁ · a₁ : m₂", "a₂ = " + G(w.m1, "kg", 2) + " · " + G(w.a1, "m", 2) + " : " + G(w.m2, "kg", 2) + " = " + e];
      case "wippeM": return ["m₁ · g · a₁ = m₂ · g · a₂ → m₂ = m₁ · a₁ : a₂", "m₂ = " + G(w.m1, "kg", 2) + " · " + G(w.a1, "m", 2) + " : " + G(w.a2, "m", 2) + " = " + e];
      case "fz": return ["F = F_G : n = m · g : n", "F = " + G(w.m, "kg", 2) + " · " + G(g, "N/kg", 2) + " : " + w.n + " = " + e];
      case "fzS": return ["s = n · h", "s = " + w.n + " · " + G(w.h, "m", 2) + " = " + e];
      case "fzW": return ["W = F · s = (F_G : n) · (n · h) = m · g · h", "W = " + G(w.m, "kg", 2) + " · " + G(g, "N/kg", 2) + " · " + G(w.h, "m", 2) + " = " + e];
      default: return ["F_H · a_H = F_L · a_L → F_H = F_L · a_L : a_H", "F_H = " + G(w.FL, "N", 2) + " · " + G(w.aL, w.e, 2) + " : " + G(w.aH, w.e, 2) + " = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 2); }
  function hinweise(A){ return [esc(t(A.lv === 4 ? "f4" : A.lv === 3 ? "f3" : "f2")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.hebel", topics: ["kraftwandler"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Wippe ----------
  var WP = { L: { m: 300, k: 2 }, R: { m: 200, k: 3 } }, PX = 300, PY = 160, ST = 50, ZIEH = null;   // 50 px = 10 cm
  function wippeSvg(){
    var h = '<path d="M' + PX + " " + (PY + 6) + " L" + (PX - 26) + " " + (PY + 52) + " L" + (PX + 26) + " " + (PY + 52) + ' Z" class="dreh"/><line x1="40" y1="' + (PY + 52) + '" x2="560" y2="' + (PY + 52) + '" stroke="currentColor" opacity=".4"/>';
    h += '<g id="wBalken"><rect x="' + (PX - 275) + '" y="' + (PY - 6) + '" width="550" height="12" rx="6" class="balken"/>';
    for(var k = -5; k <= 5; k++) if(k) h += '<circle cx="' + (PX + k * ST) + '" cy="' + PY + '" r="3.2" class="loch"/><text x="' + (PX + k * ST) + '" y="' + (PY - 12) + '" class="kt" text-anchor="middle">' + Math.abs(k) * 10 + "</text>";
    h += '<circle cx="' + PX + '" cy="' + PY + '" r="5" class="achse"/></g><g id="wL" class="gew"></g><g id="wR" class="gew"></g>';
    return '<svg viewBox="0 70 600 250" class="kreis wippe" id="svgW" role="img" aria-label="' + esc(t("h_h")) + '">' + h + "</svg>";
  }
  function gewicht(m, farbe){
    var n = m / 100, hgt = n * 13, s = '<rect x="-48" y="-8" width="96" height="' + (hgt + 44) + '" fill="transparent" stroke="none" class="gGriff"/><line x1="0" y1="0" x2="0" y2="12" stroke="currentColor" stroke-width="2.5"/>';
    for(var i = 0; i < n; i++) s += '<rect x="-21" y="' + (12 + i * 13) + '" width="42" height="12" rx="3" fill="' + farbe + '"/>';
    return s + '<text x="0" y="' + (12 + hgt + 17) + '" class="kt b" text-anchor="middle">' + m + " g</text>";
  }
  function wippe(){
    var ML = WP.L.m * WP.L.k, MR = WP.R.m * WP.R.k, th = Math.max(-14, Math.min(14, (MR - ML) / 2500 * 14)), r = th * Math.PI / 180;
    $("wBalken").setAttribute("transform", "rotate(" + th.toFixed(2) + " " + PX + " " + PY + ")");
    [["L", -1, "#2563eb"], ["R", 1, "#dc2626"]].forEach(function(x){
      var d = x[1] * WP[x[0]].k * ST, gx = PX + d * Math.cos(r), gy = PY + d * Math.sin(r), el = $("w" + x[0]);
      el.setAttribute("transform", "translate(" + gx.toFixed(1) + " " + gy.toFixed(1) + ")"); el.innerHTML = gewicht(WP[x[0]].m, x[2]);
    });
    $("svgW").setAttribute("data-winkel", th.toFixed(1));
    ["L", "R"].forEach(function(s){ $("m" + s).value = WP[s].m; $("k" + s).value = WP[s].k; $("vm" + s).textContent = WP[s].m + " g"; $("vk" + s).textContent = G(WP[s].k / 10, "cm", 0); });
    var FL = WP.L.m / 1000 * g, FR = WP.R.m / 1000 * g, aL = WP.L.k / 10, aR = WP.R.k / 10;
    $("wWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("links") + ": F₁ · a₁ = " + G(FL, "N", 2) + " · " + G(aL, "m", 1) + " = " + zahl(FL * aL, 2) + " N·m") + '</bdi></p><p><bdi dir="ltr">' + esc(t("rechts") + ": F₂ · a₂ = " + G(FR, "N", 2) + " · " + G(aR, "m", 1) + " = " + zahl(FR * aR, 2) + " N·m") + '</bdi></p><p id="wUrteil"><b>' + esc(t(ML === MR ? "gleich" : ML > MR ? "kipptL" : "kipptR")) + "</b></p>";
  }
  function wippeAufbauen(){
    $("wBild").innerHTML = wippeSvg(); wippe();
    var svg = $("svgW");
    ["L", "R"].forEach(function(s){
      var el = $("w" + s);
      el.addEventListener("pointerdown", function(e){ e.preventDefault(); ZIEH = { s: s, id: e.pointerId }; try { el.setPointerCapture(e.pointerId); } catch(x){} el.classList.add("zieht"); });
      el.addEventListener("pointermove", function(e){
        if(!ZIEH || ZIEH.s !== s || e.pointerId !== ZIEH.id) return;
        var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * 600 / r.width, k = Math.max(1, Math.min(5, Math.round((s === "L" ? PX - x : x - PX) / ST)));
        if(k !== WP[s].k){ WP[s].k = k; wippe(); }
      });
      function los(){ ZIEH = null; el.classList.remove("zieht"); }
      el.addEventListener("pointerup", los); el.addEventListener("pointercancel", los); el.addEventListener("lostpointercapture", los);
    });
  }

  // ---------- Erklärung 2: Flaschenzug ----------
  var FZ = { n: 2, m: 40, h: 0 }, K = 30;   // 30 px je Meter (n = 6, h = 1 m → Zugseil 180 px länger)
  function flaschenzug(){
    var n = FZ.n, lift = FZ.h * K, yt = 70, yb0 = 190, yb = yb0 - lift, x0 = 250, dx = 22, xs = [], h = "", i;
    for(i = 0; i < n; i++) xs.push(x0 + i * dx);
    var xp = xs[n - 1] + dx, yP = 230 + n * FZ.h * K;
    h += '<line x1="150" y1="20" x2="470" y2="20" stroke="currentColor" stroke-width="4"/>';
    for(i = 0; i < 9; i++) h += '<line x1="' + (160 + i * 34) + '" y1="20" x2="' + (150 + i * 34) + '" y2="10" stroke="currentColor" stroke-width="1.5"/>';
    var bogen = function(xa, xb, y, oben){ var r = (xb - xa) / 2, cx = (xa + xb) / 2; return '<line x1="' + cx + '" y1="20" x2="' + cx + '" y2="' + y + '" stroke="currentColor" stroke-width="2" class="' + (oben ? "" : "ausb") + '"/>' + '<circle cx="' + cx + '" cy="' + y + '" r="' + (r + 3) + '" class="rolle"/><path d="M' + xa + " " + y + " A" + r + " " + r + " 0 0 " + (oben ? 1 : 0) + " " + xb + " " + y + '" fill="none" class="seil"/>'; };
    // Seilstücke
    for(i = 0; i < n; i++) h += '<line x1="' + xs[i] + '" y1="' + yt + '" x2="' + xs[i] + '" y2="' + yb + '" class="seil trag"/>';
    // Umlenkungen: zwischen Seilstück j und j+1 unten, wenn (n-1-j) ungerade, sonst oben; letzte Umlenkung oben zum Zugseil
    var unten = [];
    for(var j = n - 2; j >= 0; j--){ var obenJ = (n - 1 - j) % 2 === 0; if(obenJ) h += bogen(xs[j], xs[j + 1], yt, true); else unten.push([xs[j], xs[j + 1]]); }
    h += bogen(xs[n - 1], xp, yt, true);
    if(n % 2 === 0) h += '<line x1="' + xs[0] + '" y1="20" x2="' + xs[0] + '" y2="' + yt + '" class="seil"/>';
    // Last mit unteren Rollen
    var lx = (xs[0] + xs[n - 1]) / 2;
    unten.forEach(function(p){ var r = (p[1] - p[0]) / 2, cx = (p[0] + p[1]) / 2; h += '<circle cx="' + cx + '" cy="' + yb + '" r="' + (r + 3) + '" class="rolle"/><path d="M' + p[0] + " " + yb + " A" + r + " " + r + " 0 0 0 " + p[1] + " " + yb + '" fill="none" class="seil"/><line x1="' + cx + '" y1="' + yb + '" x2="' + cx + '" y2="' + (yb + 22) + '" stroke="currentColor" stroke-width="2"/>'; });
    var ly = yb + (unten.length ? 22 : 0);
    h += '<rect x="' + (lx - 40) + '" y="' + ly + '" width="80" height="46" rx="5" class="last" id="fLast"/><text x="' + lx + '" y="' + (ly + 29) + '" class="kt b" text-anchor="middle" fill="#ffffff">' + FZ.m + " kg</text>";
    // Zugseil mit Hand-Pfeil
    h += '<line x1="' + xp + '" y1="' + yt + '" x2="' + xp + '" y2="' + yP + '" class="seil"/><circle cx="' + xp + '" cy="' + yP + '" r="7" fill="#16a34a" id="fZug" data-y="' + yP.toFixed(1) + '"/><path d="M' + xp + " " + (yP + 10) + " L" + xp + " " + (yP + 40) + '" stroke="#16a34a" stroke-width="4" marker-end="url(#fp)"/><text x="' + (xp + 14) + '" y="' + (yP + 32) + '" class="kt b" fill="#16a34a">F</text>';
    if(FZ.h > 0) h += '<path d="M' + (lx - 58) + " " + (ly + lift) + " L" + (lx - 58) + " " + ly + '" stroke="currentColor" stroke-width="2" marker-end="url(#fp2)"/><text x="' + (lx - 64) + '" y="' + (ly + lift / 2 + 4) + '" class="kt" text-anchor="end">h</text>';
    $("fBild").innerHTML = '<svg viewBox="110 0 400 460" class="kreis" id="svgF" data-n="' + n + '" role="img" aria-label="' + esc(t("r_h")) + '"><defs><marker id="fp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#16a34a"/></marker><marker id="fp2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs>' + h + "</svg>";
    var FG = FZ.m * g, F = FG / n, s = n * FZ.h;
    $("vLast").textContent = G(FZ.m, "kg", 0); $("vH").textContent = G(FZ.h, "m", 1);
    $("fWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("kraftZ") + ": F = F_G : n = " + G(FG, "N", 1) + " : " + n + " = " + G(F, "N", 1)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("seilweg") + ": s = n · h = " + n + " · " + G(FZ.h, "m", 1) + " = " + G(s, "m", 1)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("arbeit") + ": W = F · s = " + G(F, "N", 1) + " · " + G(s, "m", 1) + " = " + G(F * s, "J", 0) + " = F_G · h") + "</bdi></p>";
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
    ["titel", "vorschau", "h_h", "h_intro", "r_h", "r_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tL").textContent = t("links"); $("tR").textContent = t("rechts"); $("tmL").textContent = $("tmR").textContent = t("masse"); $("tkL").textContent = $("tkR").textContent = t("arm");
    $("tAufbau").textContent = t("aufbau"); $("tLast").textContent = t("last"); $("tH").textContent = t("hoehe");
    document.querySelectorAll("#fN button").forEach(function(b){ b.textContent = t("r" + b.dataset.n); b.setAttribute("aria-pressed", String(+b.dataset.n === FZ.n)); });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); wippeAufbauen(); flaschenzug();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  ["L", "R"].forEach(function(s){
    $("m" + s).addEventListener("input", function(){ WP[s].m = +$("m" + s).value; wippe(); });
    $("k" + s).addEventListener("input", function(){ WP[s].k = +$("k" + s).value; wippe(); });
  });
  document.querySelectorAll("#fN button").forEach(function(b){ b.addEventListener("click", function(){ FZ.n = +b.dataset.n; document.querySelectorAll("#fN button").forEach(function(c){ c.setAttribute("aria-pressed", String(c === b)); }); flaschenzug(); }); });
  $("fM").addEventListener("input", function(){ FZ.m = +$("fM").value; flaschenzug(); });
  $("fH").addEventListener("input", function(){ FZ.h = +$("fH").value; flaschenzug(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.hebel") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.hebel") ? "ueben" : "erkl");
})();
