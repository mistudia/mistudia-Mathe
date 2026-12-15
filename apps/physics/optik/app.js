// ============================================================
// physik/optik/app.js – Kachel „Optik: Spiegel und Linsen“ (miStudia Physik, 15.12.2026)
// Erklärung: drei Bilder mit ziehbarem gelben Punkt (Maus/Finger) und Regler –
//   Reflexion am ebenen Spiegel, Brechung Luft ↔ Wasser/Glas/Diamant mit Totalreflexion, Sammellinse mit drei Hauptstrahlen.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.optik, Thema „optik“:
//   Stufe 1 Reflexion · 2 Brechung/Grenzwinkel · 3 Linsengleichung · 4 Bildgröße
// Antworten als Größen mit Einheit (/physics-core/groessen.js, „°“ und „cm“), Toleranz 1,5 %.
// ============================================================
(function(){
  "use strict";
  var PD = window.POP, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var NZ = { wasser: 1.33, glas: 1.5, diamant: 2.42 }, GR = Math.PI / 180;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function Z(x, st){ var r = Math.round(x * Math.pow(10, st)) / Math.pow(10, st), s = String(r); return (["en", "zh", "ja"].indexOf(lang) >= 0 ? s : s.replace(".", ",")).replace("-", "−"); }
  function N(x){ var s = x.toFixed(2); return ["en", "zh", "ja"].indexOf(lang) >= 0 ? s : s.replace(".", ","); }   // Brechzahl immer mit 2 Stellen
  function W(gr, st){ return G(gr * GR, "°", st == null ? 1 : st); }           // Winkel in Grad anzeigen
  function L(cm, st){ return G(cm / 100, "cm", st == null ? 2 : st); }         // Länge in cm anzeigen
  function wahl(L_){ return L_[Math.floor(Math.random() * L_.length)]; }
  function sin(g){ return Math.sin(g * GR); }
  function asin(x){ return Math.asin(x) / GR; }

  // ---------- Aufgaben ----------
  // A: { lv, art, ctx, s (Stoff), geg: [[Zeichen, Text]], ges: [Zeichen, Einheit], si, dim, w: Werte für den Lösungsweg }
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      w.a = wahl([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]);
      A.art = Math.random() < 0.5 ? "refl" : "reflE"; A.ctx = A.art;
      A.geg = A.art === "refl" ? [["α", W(w.a, 0)]] : [["ε", W(90 - w.a, 0)]];
      A.ges = ["α′", "°"]; A.si = w.a * GR;
    } else if(lv === 2){
      var st = wahl(["wasser", "wasser", "glas", "glas", "diamant"]), n = NZ[st], r = Math.random();
      A.s = st; w.n = n;
      if(r < 0.45){ A.art = "rein"; w.a = wahl([20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80]); w.b = asin(sin(w.a) / n); A.geg = [["n₁", N(1)], ["n₂", N(n)], ["α", W(w.a, 0)]]; A.ges = ["β", "°"]; A.si = w.b * GR; }
      else if(r < 0.8){ A.art = "raus"; var L2 = [10, 15, 20, 25, 30, 35, 40].filter(function(a){ return n * sin(a) < 0.98; }); w.a = wahl(L2); w.b = asin(n * sin(w.a)); A.geg = [["n₁", N(n)], ["n₂", N(1)], ["α", W(w.a, 0)]]; A.ges = ["β", "°"]; A.si = w.b * GR; }
      else { A.art = "grenz"; w.g = asin(1 / n); A.geg = [["n", N(n)]]; A.ges = ["α_G", "°"]; A.si = w.g * GR; }
      A.ctx = A.art;
    } else {
      var f = wahl([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), D = [];
      for(var d = 1; d <= 3 * f; d++) if((f * f) % d === 0) D.push(d);
      var dd = wahl(D); w.f = f; w.g = f + dd; w.b = f + f * f / dd;
      if(lv === 3){
        A.art = wahl(["b", "b", "f", "g"]); A.ctx = A.art === "b" ? "linse" : "linseF";
        A.geg = ["f", "g", "b"].filter(function(k){ return k !== A.art; }).map(function(k){ return [k, L(w[k], 0)]; });
        A.ges = [A.art, "cm"]; A.si = w[A.art] / 100;
      } else {
        w.G = wahl([1, 1.5, 2, 3, 4, 5]); w.B = w.G * w.b / w.g;
        A.art = Math.random() < 0.6 ? "Bgb" : "Bfg"; A.ctx = "gross";
        A.geg = (A.art === "Bgb" ? ["G", "g", "b"] : ["G", "f", "g"]).map(function(k){ return [k, L(w[k], 1)]; });
        A.ges = ["B", "cm"]; A.si = w.B / 100;
      }
    }
    A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function wegZeilen(A){
    var w = A.w, z = [];
    if(A.lv === 1){
      if(A.art === "reflE") z.push("α = 90° − ε = 90° − " + W(90 - w.a, 0) + " = " + W(w.a, 0));
      z.push("α′ = α = " + W(w.a, 0));
    } else if(A.lv === 2){
      if(A.art === "rein") z.push("n₁ · sin α = n₂ · sin β", "sin β = " + N(1) + " · sin " + W(w.a, 0) + " : " + N(w.n) + " = " + Z(sin(w.b), 4), "β = " + W(w.b));
      else if(A.art === "raus") z.push("n₁ · sin α = n₂ · sin β", "sin β = " + N(w.n) + " · sin " + W(w.a, 0) + " : " + N(1) + " = " + Z(sin(w.b), 4), "β = " + W(w.b));
      else z.push("sin α_G = 1 : n = 1 : " + N(w.n) + " = " + Z(1 / w.n, 4), "α_G = " + W(w.g));
    } else if(A.lv === 3){
      if(A.art === "b") z.push("1/f = 1/g + 1/b → b = f · g : (g − f)", "b = " + Z(w.f, 0) + " · " + Z(w.g, 0) + " : (" + Z(w.g, 0) + " − " + Z(w.f, 0) + ") = " + L(w.b));
      else if(A.art === "f") z.push("1/f = 1/g + 1/b → f = g · b : (g + b)", "f = " + Z(w.g, 0) + " · " + Z(w.b, 0) + " : (" + Z(w.g, 0) + " + " + Z(w.b, 0) + ") = " + L(w.f));
      else z.push("1/f = 1/g + 1/b → g = f · b : (b − f)", "g = " + Z(w.f, 0) + " · " + Z(w.b, 0) + " : (" + Z(w.b, 0) + " − " + Z(w.f, 0) + ") = " + L(w.g));
    } else {
      if(A.art === "Bfg") z.push("b = f · g : (g − f) = " + Z(w.f, 0) + " · " + Z(w.g, 0) + " : (" + Z(w.g, 0) + " − " + Z(w.f, 0) + ") = " + L(w.b));
      z.push("B : G = b : g → B = G · b : g", "B = " + Z(w.G, 1) + " · " + Z(w.b, 2) + " : " + Z(w.g, 0) + " = " + L(w.B));
    }
    return z;
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 2).replace(" ", " "); }
  function hinweise(A){ var z = wegZeilen(A); return [t("f" + A.lv), '<bdi dir="ltr">' + esc(z[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.optik", topics: ["optik"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung: Zeichnen ----------
  var EIN = { a: 40, b: 45, st: "glas", raus: false, f: 4, g: 10 };
  // Pfeilspitzen einmal im Dokument (unsichtbares SVG), damit die IDs ol/ol2 nicht in jedem Bild doppelt stehen (15.12.2026)
  (function(){ if(document.getElementById("ol")) return; var d = document.createElement("div"); d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ol" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="5.5" refY="5.5" orient="auto"><path d="M0,0 L11,5.5 L0,11 z" fill="#f59e0b"/></marker><marker id="ol2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" refX="5.5" refY="5.5" orient="auto"><path d="M0,0 L11,5.5 L0,11 z" fill="#f59e0b" opacity=".45"/></marker></defs></svg>'; document.body.appendChild(d.firstChild); })();
  function pfeilDefs(){ return ""; }
  function strahl(x1, y1, x2, y2, schwach, gestr){ var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" class="strahl' + (schwach ? " schwach" : "") + (gestr ? " gestr" : "") + '"/>' +
      (gestr ? "" : '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" class="strahl' + (schwach ? " schwach" : "") + '" marker-end="url(#' + (schwach ? "ol2" : "ol") + ')"/>'); }
  function bogen(cx, cy, r, w1, w2, text, tx){   // Winkel w in Grad, 0 = nach oben (−y), im Uhrzeigersinn
    var p = function(w){ return [cx + r * Math.sin(w * GR), cy - r * Math.cos(w * GR)]; }, a = p(w1), b = p(w2), m = p((w1 + w2) / 2 + (tx || 0));
    var gross = Math.abs(w2 - w1) > 180 ? 1 : 0, sw = w2 > w1 ? 1 : 0;
    return '<path d="M' + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + gross + " " + sw + " " + b[0].toFixed(1) + " " + b[1].toFixed(1) + '" class="bogen"/><text x="' + (cx + (r + 14) * Math.sin(((w1 + w2) / 2) * GR) - 6).toFixed(1) + '" y="' + (cy - (r + 14) * Math.cos(((w1 + w2) / 2) * GR) + 5).toFixed(1) + '" class="kt">' + text + "</text>";
  }
  function bildReflexion(){
    var a = EIN.a, H = [200, 200], R = 160, S = [H[0] - R * sin(a), H[1] - R * Math.cos(a * GR)], E = [H[0] + R * sin(a), H[1] - R * Math.cos(a * GR)];
    var schraff = ""; for(var x = 44; x < 360; x += 14) schraff += '<line x1="' + x + '" y1="203" x2="' + (x - 10) + '" y2="215" stroke="currentColor" stroke-width="1" opacity=".5"/>';
    return '<svg viewBox="0 0 400 225" class="kreis optik" id="svgR" role="img" aria-label="' + esc(t("r_h")) + '">' + pfeilDefs() +
      '<line x1="40" y1="200" x2="360" y2="200" stroke="currentColor" stroke-width="4"/>' + schraff +
      '<line x1="200" y1="30" x2="200" y2="200" class="lot"/><text x="205" y="44" class="kt klein">' + esc(t("lot")) + '</text><text x="44" y="192" class="kt klein">' + esc(t("spiegel")) + "</text>" +
      strahl(S[0], S[1], H[0], H[1]) + strahl(H[0], H[1], E[0], E[1]) +
      bogen(200, 200, 46, -a, 0, "α") + bogen(200, 200, 58, 0, a, "α′") +
      '<circle cx="' + S[0].toFixed(1) + '" cy="' + S[1].toFixed(1) + '" r="11" class="griff"/></svg>';
  }
  function bildBrechung(){
    var a = EIN.b, n = NZ[EIN.st], n1 = EIN.raus ? n : 1, n2 = EIN.raus ? 1 : n, H = [200, 130], R = 140, s2 = n1 * sin(a) / n2, tot = s2 > 1;
    var S = [H[0] - R * sin(a), H[1] - R * Math.cos(a * GR)], Rf = [H[0] + R * sin(a), H[1] - R * Math.cos(a * GR)], h = "";
    h += '<rect x="20" y="' + (EIN.raus ? 10 : 130) + '" width="360" height="120" class="medium"/>';
    h += '<text x="28" y="' + (EIN.raus ? 28 : 148) + '" class="kt klein">' + esc(t("st")[EIN.st] + " (n = " + N(n) + ")") + '</text><text x="28" y="' + (EIN.raus ? 148 : 28) + '" class="kt klein">' + esc(t("luft") + " (n = " + N(1) + ")") + "</text>";
    h += '<line x1="20" y1="130" x2="380" y2="130" stroke="currentColor" stroke-width="2"/><line x1="200" y1="14" x2="200" y2="246" class="lot"/>';
    h += strahl(S[0], S[1], H[0], H[1]) + strahl(H[0], H[1], Rf[0], Rf[1], !tot) + bogen(200, 130, 44, -a, 0, "α");
    if(!tot){ var b = asin(s2), T = [H[0] + R * sin(b), H[1] + R * Math.cos(b * GR)]; h += strahl(H[0], H[1], T[0], T[1]) + bogen(200, 130, 44, 180 - b, 180, "β"); }
    return '<svg viewBox="0 0 400 260" class="kreis optik" id="svgB" role="img" aria-label="' + esc(t("b_h")) + '">' + pfeilDefs() + h + '<circle cx="' + S[0].toFixed(1) + '" cy="' + S[1].toFixed(1) + '" r="11" class="griff"/></svg>';
  }
  var LK = 16, LX = 320, LY = 130;                                    // Linse: 16 px je cm, Linse bei x = 320, Achse bei y = 130
  function bis(x1, y1, x2, y2, xz){ var m = (y2 - y1) / (x2 - x1); return [xz, y1 + m * (xz - x1)]; }
  function bildLinse(){
    var f = EIN.f, g = EIN.g, Gc = 1.5, xo = LX - g * LK, yo = LY - Gc * LK, F1 = LX - f * LK, F2 = LX + f * LK, h = "";
    h += '<line x1="0" y1="' + LY + '" x2="640" y2="' + LY + '" stroke="currentColor" stroke-width="1" opacity=".6"/>';
    h += '<ellipse cx="' + LX + '" cy="' + LY + '" rx="9" ry="96" class="linse"/>';
    [F1, F2].forEach(function(x, i){ h += '<circle cx="' + x + '" cy="' + LY + '" r="3.5" fill="currentColor"/><text x="' + (x - 6) + '" y="' + (LY + 20) + '" class="kt">F' + (i ? "′" : "") + "</text>"; });
    h += '<line x1="' + xo + '" y1="' + LY + '" x2="' + xo + '" y2="' + (yo + 6) + '" stroke="#16a34a" stroke-width="4"/><path d="M' + (xo - 6) + " " + (yo + 8) + " L" + xo + " " + yo + " L" + (xo + 6) + " " + (yo + 8) + ' z" fill="#16a34a"/><text x="' + (xo - 6) + '" y="' + (LY + 20) + '" class="kt">G</text>';
    var e1 = bis(LX, yo, F2, LY, 640), e2 = bis(xo, yo, LX, LY, 640);
    h += strahl(xo, yo, LX, yo) + strahl(LX, yo, e1[0], e1[1]) + strahl(xo, yo, e2[0], e2[1]);
    var info;
    if(Math.abs(g - f) < 0.05){ info = t("keinBild"); }
    else if(g > f){
      var y3 = bis(xo, yo, F1, LY, LX)[1]; h += strahl(xo, yo, LX, y3) + strahl(LX, y3, 640, y3);
      var b = f * g / (g - f), B = Gc * b / g, xi = LX + b * LK, yi = LY + B * LK;
      if(xi < 636) h += '<line x1="' + xi.toFixed(1) + '" y1="' + LY + '" x2="' + xi.toFixed(1) + '" y2="' + (yi - 6).toFixed(1) + '" stroke="#dc2626" stroke-width="4"/><path d="M' + (xi - 6).toFixed(1) + " " + (yi - 8).toFixed(1) + " L" + xi.toFixed(1) + " " + yi.toFixed(1) + " L" + (xi + 6).toFixed(1) + " " + (yi - 8).toFixed(1) + ' z" fill="#dc2626"/><text x="' + (xi + 6).toFixed(1) + '" y="' + (LY - 8) + '" class="kt">B</text>';
      info = t("reell") + ", " + t(Math.abs(B - Gc) < 0.05 ? "gleich" : B > Gc ? "vergr" : "verkl") + " · b = " + L(b, 1) + " · B = " + L(B, 1);
    } else {
      var bv = f * g / (f - g), Bv = Gc * bv / g, xv = LX - bv * LK, yv = LY - Bv * LK, r1 = bis(LX, yo, F2, LY, Math.max(0, xv)), r2 = bis(xo, yo, LX, LY, Math.max(0, xv));
      h += strahl(LX, yo, r1[0], r1[1], true, true) + strahl(xo, yo, r2[0], r2[1], true, true);
      if(xv > 4){ yv = Math.max(4, yv); } if(xv > 4) h += '<line x1="' + xv.toFixed(1) + '" y1="' + LY + '" x2="' + xv.toFixed(1) + '" y2="' + yv.toFixed(1) + '" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/><text x="' + (xv + 6).toFixed(1) + '" y="' + (yv + 4).toFixed(1) + '" class="kt">B</text>';
      info = t("virtuell") + " · " + t("vergr");
    }
    return { svg: '<svg viewBox="0 0 640 260" class="kreis optik" id="svgL" role="img" aria-label="' + esc(t("l_h")) + '">' + pfeilDefs() + h + '<circle cx="' + xo + '" cy="' + (yo - 14) + '" r="11" class="griff"/></svg>', info: info };
  }
  function zeile(s){ return '<p><bdi dir="ltr">' + s + "</bdi></p>"; }
  function erklaeren(){
    $("vA").textContent = W(EIN.a, 0); $("rBild").innerHTML = bildReflexion();
    $("rRech").innerHTML = zeile("α = " + esc(W(EIN.a, 0)) + " → α′ = " + esc(W(EIN.a, 0)));
    $("vB").textContent = W(EIN.b, 0); $("bBild").innerHTML = bildBrechung();
    var n = NZ[EIN.st], n1 = EIN.raus ? n : 1, n2 = EIN.raus ? 1 : n, s2 = n1 * sin(EIN.b) / n2;
    $("bRech").innerHTML = zeile(esc(N(n1) + " · sin " + W(EIN.b, 0) + " = " + N(n2) + " · sin β")) +
      (s2 > 1 ? '<p class="warn">' + esc(t("totalref")) + "</p>" : zeile("β = " + esc(W(asin(s2))))) +
      (EIN.raus ? zeile(esc(t("grenz")) + ": α_G = " + esc(W(asin(1 / n)))) : "");
    $("vF").textContent = L(EIN.f, 1); $("vG").textContent = L(EIN.g, 1);
    var Li = bildLinse(); $("lBild").innerHTML = Li.svg; $("lRech").innerHTML = '<p>' + esc(Li.info) + "</p>";
    ziehbar();
  }
  // Ziehen: Pointer-Position in SVG-Koordinaten umrechnen
  function svgPunkt(svg, e){ var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return [(e.clientX - r.left) * vb.width / r.width, (e.clientY - r.top) * vb.height / r.height]; }
  function ziehbar(){
    [["svgR", function(p){ var w = Math.atan2(Math.abs(200 - p[0]), Math.max(1, 200 - p[1])) / GR; EIN.a = Math.round(Math.max(5, Math.min(85, w))); $("eA").value = EIN.a; }],
     ["svgB", function(p){ var w = Math.atan2(Math.abs(200 - p[0]), Math.max(1, 130 - p[1])) / GR; EIN.b = Math.round(Math.max(0, Math.min(85, w))); $("eB").value = EIN.b; }],
     ["svgL", function(p){ EIN.g = Math.max(1, Math.min(19, Math.round((LX - p[0]) / LK * 2) / 2)); $("eG").value = EIN.g; }]].forEach(function(x){
      var svg = $(x[0]); if(!svg) return;
      svg.addEventListener("pointerdown", function(e){ e.preventDefault(); ZIEH = x; try { svg.setPointerCapture(e.pointerId); } catch(err){} x[1](svgPunkt(svg, e)); erklaerenBald(); });
    });
  }
  var ZIEH = null, bald = false;
  function erklaerenBald(){ if(bald) return; bald = true; requestAnimationFrame(function(){ bald = false; erklaeren(); }); }
  document.addEventListener("pointermove", function(e){ if(!ZIEH) return; var svg = $(ZIEH[0]); if(svg){ ZIEH[1](svgPunkt(svg, e)); erklaerenBald(); } });
  document.addEventListener("pointerup", function(){ ZIEH = null; });
  document.addEventListener("pointercancel", function(){ ZIEH = null; });

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx].replace("{s}", A.s ? t("st")[A.s] : "");
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(x[1]) + "</bdi></li>"; }).join("");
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
    ["titel", "vorschau", "r_h", "r_intro", "b_h", "b_intro", "l_h", "l_intro", "f1", "f2", "f3", "f4", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    document.querySelectorAll(".ziehen").forEach(function(e){ e.textContent = t("ziehen"); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tA").textContent = t("winkel"); $("tB").textContent = t("winkel"); $("tSt").textContent = t("stoff"); $("tF").textContent = t("brennweite"); $("tG").textContent = t("gweite");
    $("eSt").innerHTML = Object.keys(NZ).map(function(k){ return '<option value="' + k + '">' + esc(t("st")[k] + " (n = " + N(NZ[k]) + ")") + "</option>"; }).join(""); $("eSt").value = EIN.st;
    $("richtung").querySelectorAll("button").forEach(function(b){ b.textContent = t(b.dataset.r); b.setAttribute("aria-pressed", String((b.dataset.r === "raus") === EIN.raus)); });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); erklaeren();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  [["eA", "a"], ["eB", "b"], ["eF", "f"], ["eG", "g"]].forEach(function(x){ $(x[0]).addEventListener("input", function(){ EIN[x[1]] = +$(x[0]).value; erklaeren(); }); });
  $("eSt").addEventListener("change", function(){ EIN.st = $("eSt").value; erklaeren(); });
  $("richtung").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ EIN.raus = b.dataset.r === "raus"; $("richtung").querySelectorAll("button").forEach(function(c){ c.setAttribute("aria-pressed", String(c === b)); }); erklaeren(); }); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.optik") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.optik") ? "ueben" : "erkl");
})();
