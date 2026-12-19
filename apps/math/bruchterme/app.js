// ============================================================
// bruchterme/app.js – Bruchterme & Bruchgleichungen (14.12.2026)
// Reiter „Bruchterme“: T(x) = a/(x−b) + c/(x−d) mit Definitionsmenge, Hauptnenner,
// zusammengefasstem Term und Wertetabelle. Reiter „Bruchgleichungen“: vier Gleichungstypen
// mit Lösungsweg (D, Hauptnenner, Auflösen, Probe gegen D – inkl. Scheinlösungen).
// Üben: D bestimmen, Gleichungen lösen (auch „keine Lösung“), Termwerte berechnen.
// Texte: bruchterme/texte.js (BT). Lehrplan-Thema „bruchterme“.
// ============================================================
(function(){
  "use strict";
  var lang = window.MS_CORE ? MS_CORE.sprache(BT) : "de";
  var S = { tab: "term", t: { a: 3, b: 2, c: -1, d: -1 }, g: { typ: "t1", a: 2, b: 1, c: 3, d: -2 } };
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (BT[lang] && BT[lang][k]) || BT.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function nz(a, b){ var v; do v = zuf(a, b); while(v === 0); return v; }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var r = a % b; a = b; b = r; } return a || 1; }
  function Q(p, q){ if(q < 0){ p = -p; q = -q; } var g = ggt(p, q); return { p: p / g, q: q / g }; }
  function n(v){ return v < 0 ? "−" + Math.abs(v) : String(v); }
  function qtxt(r){ return r.q === 1 ? n(r.p) : n(r.p) + "/" + r.q; }
  function br(z, nn){ return '<span class="bruch"><span>' + z + "</span><span>" + nn + "</span></span>"; }
  function qhtml(r){ return r.q === 1 ? n(r.p) : (r.p < 0 ? "−" : "") + br(Math.abs(r.p), r.q); }
  function lin(b){ return b === 0 ? "x" : b > 0 ? "x − " + b : "x + " + (-b); }
  function kx(k){ return k === 1 ? "x" : k === -1 ? "−x" : n(k) + "x"; }
  function plus(v){ return v < 0 ? " − " + (-v) : " + " + v; }       // „+ 3“ bzw. „− 3“ als Anhängsel
  function poly(c2, c1, c0){ var s = c2 ? (c2 === 1 ? "x²" : c2 === -1 ? "−x²" : n(c2) + "x²") : "";
    if(c1) s += s ? (c1 < 0 ? " − " : " + ") + (Math.abs(c1) === 1 ? "x" : Math.abs(c1) + "x") : kx(c1);
    if(c0 || !s) s += s ? plus(c0) : n(c0); return s; }
  function gleich(r, s){ return r.p * s.q === s.p * r.q; }
  function menge(L){ return L.length ? "{" + L.map(qtxt).join(t("sep")) + "}" : "{ }"; }
  function Dtxt(ex){ return "D = ℝ" + (ex.length ? " \\ " + menge(ex) : ""); }
  function einzig(L){ var r = []; L.forEach(function(x){ if(!r.some(function(y){ return gleich(x, y); })) r.push(x); }); return r.sort(function(u, v){ return u.p / u.q - v.p / v.q; }); }
  function zahl(v){ return Q(v, 1); }

  // ---------- Bruchterme ----------
  function term(){
    var a = S.t.a, b = S.t.b, c = S.t.c, d = S.t.d;
    $("tFormel").innerHTML = "T(x) = " + br(n(a), lin(b)) + (c < 0 ? " − " : " + ") + br(Math.abs(c), lin(d));
    $("tD").innerHTML = "<b>" + t("D") + ":</b> " + Dtxt(einzig([zahl(b), zahl(d)]));
    var hn = b === d ? lin(b) : "(" + lin(b) + ")·(" + lin(d) + ")";
    $("tHN").innerHTML = "<b>" + t("hn") + ":</b> " + hn;
    var zus;
    if(b === d) zus = br(n(a + c), lin(b));
    else zus = br(n(a) + "·(" + lin(d) + ")" + (c < 0 ? " − " : " + ") + Math.abs(c) + "·(" + lin(b) + ")", hn) + " = " + br(poly(0, a + c, -(a * d + c * b)), poly(1, -(b + d), b * d));
    $("tZus").innerHTML = "<b>" + t("zus") + ":</b> T(x) = " + zus;
    var k = "<tr><th>x</th>", w = "<tr><th>T(x)</th>";
    for(var x = -4; x <= 4; x++){ k += "<td>" + n(x) + "</td>";
      w += x === b || x === d ? '<td class="nd">' + t("nd") + "</td>" : "<td>" + qtxt(Q(a * (x - d) + c * (x - b), (x - b) * (x - d))) + "</td>"; }
    $("tWert").innerHTML = k + "</tr>" + w + "</tr>";
    $("tWertH").textContent = t("wert");
    grTerm();
  }

  // ---------- Bruchgleichungen: Formel und Lösungsweg ----------
  function formel(g){
    var a = g.a, b = g.b, c = g.c, d = g.d;
    if(g.typ === "t1") return br(n(a), lin(b)) + " = " + br(n(c), lin(d));
    if(g.typ === "t2") return br(n(a), lin(b)) + " = " + n(c);
    if(g.typ === "t3") return br("x²", lin(b)) + " = " + br(b * b, lin(b));
    // 19.12.2026: Stufe 3 – führt auf eine quadratische Gleichung: x + a/(x − b) = c/(x − b)
    if(g.typ === "t5") return "x" + (a < 0 ? " − " : " + ") + br(Math.abs(a), lin(b)) + " = " + br(n(c), lin(b));
    return br(kx(a), lin(b)) + " = " + br(n(a * b), lin(b)) + (c < 0 ? " − " : " + ") + Math.abs(c);
  }
  // liefert { schritte: [[Überschrift, Zeile, …], …], L: Liste von Q oder "alle" }
  function loese(g){
    var a = g.a, b = g.b, c = g.c, d = g.d, ex, hn, Z = [], kand = [], L, W = [];
    // 17.12.2026 (Wunsch Markus): W = Waage-Zustände zu den Zeilen (Seite = a·x + b; null = Zeile mit Klammer) für /waage-anim.js
    function w(la, lb, ra, rb){ return { L: { a: la, b: lb }, R: { a: ra, b: rb } }; }
    if(g.typ === "t1"){
      ex = einzig([zahl(b), zahl(d)]); hn = b === d ? lin(b) : "(" + lin(b) + ")·(" + lin(d) + ")";
      if(b === d){ Z = [n(a) + " = " + n(c)]; L = a === c ? "alle" : []; if(a !== c) Z.push(t("wider")); }
      else { Z = [n(a) + "·(" + lin(d) + ") = " + n(c) + "·(" + lin(b) + ")", poly(0, a, -a * d) + " = " + poly(0, c, -c * b), (a - c ? kx(a - c) : "0") + " = " + n(a * d - c * b)];
        if(a === c){ L = a * d - c * b === 0 ? "alle" : []; if(L !== "alle") Z.push(t("wider")); }
        else { kand = [Q(a * d - c * b, a - c)]; Z.push("x = " + qhtml(kand[0])); }
        W = [null, w(a, -a * d, c, -c * b), w(a - c, 0, 0, a * d - c * b), a === c ? null : w(1, 0, 0, (a * d - c * b) / (a - c))]; }
    } else if(g.typ === "t2"){
      ex = [zahl(b)]; hn = lin(b);
      // 17.12.2026 (Rückmeldung Markus): Zahl auf die andere Seite bringen → erst „−9 = x“ (bzw. „−12 = 3x“), dann „x = …“
      Z = [n(a) + " = " + n(c) + "·(" + lin(b) + ")", n(a) + " = " + poly(0, c, -c * b), n(a + c * b) + " = " + kx(c)];
      kand = [Q(a + c * b, c)]; Z.push("x = " + qhtml(kand[0]));
      W = [null, w(0, a, c, -c * b), w(0, a + c * b, c, 0), w(1, 0, 0, (a + c * b) / c)];
    } else if(g.typ === "t3"){
      ex = [zahl(b)]; hn = lin(b);
      Z = ["x² = " + b * b]; kand = einzig([zahl(b), zahl(-b)]);
      Z.push(kand.map(function(k, i){ return "x" + (kand.length > 1 ? "<sub>" + (i + 1) + "</sub>" : "") + " = " + qhtml(k); }).join(";&nbsp; "));
    } else if(g.typ === "t5"){
      // x·(x − b) + a = c  →  x² − b·x + (a − c) = 0  →  (x − r1)(x − r2) = 0
      ex = [zahl(b)]; hn = lin(b);
      var q0 = a - c, dis = b * b - 4 * q0, wz = Math.round(Math.sqrt(Math.max(0, dis)));
      Z = ["x·(" + lin(b) + ")" + (a < 0 ? " − " : " + ") + Math.abs(a) + " = " + n(c), poly(1, -b, q0) + " = 0"];
      if(dis < 0){ L = []; Z.push(t("keineReell")); }
      else if(wz * wz === dis){ var r1 = Q(b - wz, 2), r2 = Q(b + wz, 2), fz = function(r){ return r.q === 1 ? lin(r.p) : "x " + (r.p < 0 ? "+ " : "− ") + br(Math.abs(r.p), r.q); };
        Z.push(wz === 0 ? "(" + fz(r1) + ")² = 0" : "(" + fz(r1) + ")·(" + fz(r2) + ") = 0");
        kand = einzig([r1, r2]); }
      else { kand = []; L = []; }   // irrationale Lösungen kommen im Üben nicht vor (Erzeuger wählt ganzzahlige Lösungen)
      if(kand.length) Z.push(kand.map(function(k, i){ return "x" + (kand.length > 1 ? "<sub>" + (i + 1) + "</sub>" : "") + " = " + qhtml(k); }).join(";&nbsp; "));
    } else {
      ex = [zahl(b)]; hn = lin(b);
      Z = [kx(a) + " = " + n(a * b) + (c < 0 ? " − " : " + ") + Math.abs(c) + "·(" + lin(b) + ")", kx(a) + " = " + poly(0, c, a * b - c * b), (a - c ? kx(a - c) : "0") + " = " + n(a * b - c * b)];
      if(a === c){ L = "alle"; } else { kand = [zahl(b)]; Z.push("x = " + n(b)); }
      W = [null, w(a, 0, c, a * b - c * b), w(a - c, 0, 0, a * b - c * b), w(1, 0, 0, b)];
    }
    // 17.12.2026: dieselbe Zeile nicht zweimal hintereinander (z. B. „x = 5“, wenn der Faktor vor x schon 1 ist)
    W = Z.map(function(z, i){ return W[i] || null; });
    var behalten = Z.map(function(z, i){ return !i || z !== Z[i - 1]; });
    Z = Z.filter(function(z, i){ return behalten[i]; }); W = W.filter(function(z, i){ return behalten[i]; });
    var probe = [];
    if(L === undefined){ L = [];
      kand.forEach(function(k){ var drin = !ex.some(function(e){ return gleich(e, k); });
        probe.push(t(drin ? "inD" : "nichtD", { x: qtxt(k) })); if(drin) L.push(k); }); }
    else if(L === "alle") probe.push(t("alle"));
    var Ltxt = L === "alle" ? "L = D" : "L = " + menge(L) + (L.length ? "" : " (" + t("keine") + ")");
    return { waage: W, kand: kand, schritte: [[t("s_D"), Dtxt(ex)], [t("s_hn") + ": " + hn].concat([formel(g)]), [t("s_loes")].concat(Z), [t("s_probe")].concat(probe.length ? probe : ["—"])], L: L, Ltxt: Ltxt };
  }
  function wegHtml(r){
    var wid = window.MS_WANIM && r.waage ? MS_WANIM.neu(r.waage) : null;
    return '<ol class="schritte">' + r.schritte.map(function(s, k){ var lw = k === 2 && wid; return "<li><b>" + s[0] + "</b>" + (lw ? "<div>" + MS_WANIM.knopf(wid) + "</div>" : "") + s.slice(1).map(function(z, j){ return '<div class="fz"' + (lw ? ' data-wanim="' + wid + '" data-i="' + j + '"' : "") + ">" + z + "</div>"; }).join("") + "</li>"; }).join("") + '</ol><p class="ergebnis"><b>' + t("L") + ":</b> " + r.Ltxt + "</p>";
  }
  function gleichung(){
    var g = S.g, sichtbar = { t1: "abcd", t2: "abc", t3: "b", t4: "abc" }[g.typ];
    ["a", "b", "c", "d"].forEach(function(k){ $("r_g" + k).hidden = sichtbar.indexOf(k) < 0; $("v_g" + k).textContent = n(g[k]); });
    $("gFormel").innerHTML = formel(g);
    var r = loese(g); $("gWeg").innerHTML = wegHtml(r); grGleich(r);
  }

  // ---------- 17.12.2026 (Wunsch Markus): Graph mit Polstellen (rot gestrichelt) und Definitionslücken (offene Kreise), geht mit den Reglern mit ----------
  var GX = 8, GY = 8, GW = 640, GH = 400;
  function px(x){ return (x + GX) / (2 * GX) * GW; } function py(y){ return GH / 2 - y / GY * (GH / 2); }
  function kurve(f, pole){
    var d = "", an = false, xs = [];
    for(var x = -GX; x <= GX + 1e-9; x += 0.01) xs.push(Math.round(x * 1000) / 1000);
    xs.forEach(function(x){
      var nahPol = pole.some(function(p){ return Math.abs(x - p) < 0.006; }), y = nahPol ? NaN : f(x);
      if(!isFinite(y) || Math.abs(y) > GY * 1.6){ an = false; return; }
      d += (an ? "L" : "M") + px(x).toFixed(1) + " " + py(Math.max(-GY * 1.6, Math.min(GY * 1.6, y))).toFixed(1); an = true;
    });
    return d;
  }
  function zeichneGraph(el, o){ // o: { kurven: [{f, farbe, name}], pole: [x], luecken: [{x, y}], punkte: [{x, y}], schein: [x] }
    if(!el) return;
    var nacht = document.body.classList.contains("night"), gitter = nacht ? "#334155" : "#e2e8f0", achse = nacht ? "#cbd5e1" : "#1a2233", txt = nacht ? "#cbd5e1" : "#475569";
    var h = '<svg viewBox="-28 -8 ' + (GW + 44) + " " + (GH + 30) + '" role="img" aria-label="' + t("g_h") + '"><defs><clipPath id="' + el.id + 'C"><rect x="0" y="0" width="' + GW + '" height="' + GH + '"/></clipPath></defs>';
    for(var i = -GX; i <= GX; i++){ h += '<line x1="' + px(i) + '" y1="0" x2="' + px(i) + '" y2="' + GH + '" stroke="' + gitter + '"/>'; }
    for(var j = -GY; j <= GY; j++){ h += '<line x1="0" y1="' + py(j) + '" x2="' + GW + '" y2="' + py(j) + '" stroke="' + gitter + '"/>'; }
    h += '<line x1="0" y1="' + py(0) + '" x2="' + GW + '" y2="' + py(0) + '" stroke="' + achse + '" stroke-width="1.6"/><line x1="' + px(0) + '" y1="0" x2="' + px(0) + '" y2="' + GH + '" stroke="' + achse + '" stroke-width="1.6"/>';
    for(var k = -GX; k <= GX; k += 2) if(k) h += '<text x="' + px(k) + '" y="' + (py(0) + 15) + '" font-size="12" text-anchor="middle" fill="' + txt + '">' + n(k) + "</text>";
    for(var m = -GY; m <= GY; m += 2) if(m) h += '<text x="' + (px(0) - 6) + '" y="' + (py(m) + 4) + '" font-size="12" text-anchor="end" fill="' + txt + '">' + n(m) + "</text>";
    (o.pole || []).forEach(function(p){ h += '<line x1="' + px(p) + '" y1="0" x2="' + px(p) + '" y2="' + GH + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/><rect x="' + (px(p) + 4) + '" y="' + (GH - 24) + '" width="' + (30 + String(n(p)).length * 7) + '" height="19" rx="4" fill="' + (nacht ? "#0f172a" : "#ffffff") + '" opacity=".9"/><text x="' + (px(p) + 8) + '" y="' + (GH - 10) + '" font-size="13" font-weight="700" fill="#dc2626">x = ' + n(p) + "</text>"; });
    h += '<g clip-path="url(#' + el.id + 'C)">';
    (o.kurven || []).forEach(function(c){ h += '<path d="' + kurve(c.f, o.pole || []) + '" fill="none" stroke="' + c.farbe + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'; });
    h += "</g>";
    (o.luecken || []).forEach(function(q){ if(Math.abs(q.y) <= GY) h += '<circle cx="' + px(q.x) + '" cy="' + py(q.y) + '" r="6" fill="' + (nacht ? "#0f172a" : "#ffffff") + '" stroke="#dc2626" stroke-width="2.5"/>'; });
    (o.punkte || []).forEach(function(q){ if(Math.abs(q.y) <= GY && Math.abs(q.x) <= GX) h += '<circle cx="' + px(q.x) + '" cy="' + py(q.y) + '" r="6.5" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>'; });
    (o.schein || []).forEach(function(x){ if(Math.abs(x) <= GX) h += '<g stroke="#dc2626" stroke-width="3"><line x1="' + (px(x) - 7) + '" y1="' + (py(0) - 7) + '" x2="' + (px(x) + 7) + '" y2="' + (py(0) + 7) + '"/><line x1="' + (px(x) - 7) + '" y1="' + (py(0) + 7) + '" x2="' + (px(x) + 7) + '" y2="' + (py(0) - 7) + '"/></g>'; });
    h += "</svg>";
    var leg = (o.kurven || []).map(function(c){ return '<span><i style="background:' + c.farbe + '"></i>' + c.name + "</span>"; });
    if((o.pole || []).length) leg.push('<span><i class="pol"></i>' + t("g_pol") + "</span>");
    if((o.luecken || []).length) leg.push('<span><i class="lu"></i>' + t("g_luecke") + "</span>");
    if((o.punkte || []).length) leg.push('<span><i class="pk"></i>' + t("g_loes") + "</span>");
    if((o.schein || []).length) leg.push('<span><b class="sx">✕</b>' + t("g_schein") + "</span>");
    el.innerHTML = h + '<p class="bt-leg">' + leg.join("") + "</p>";
  }
  function grTerm(){
    var a = S.t.a, b = S.t.b, c = S.t.c, d = S.t.d, T = function(x){ return a / (x - b) + c / (x - d); }, pole = [], luecken = [];
    // gleicher Nenner und Zähler heben sich auf (a + c = 0) → keine Polstelle, nur eine Lücke bei x = b
    if(b === d && a + c === 0) luecken.push({ x: b, y: 0 });
    else { pole.push(b); if(d !== b) pole.push(d); }
    zeichneGraph($("tGraph"), { kurven: [{ f: T, farbe: "#2563eb", name: t("g_T") }], pole: pole, luecken: luecken });
  }
  function grGleich(r){
    var g = S.g, a = g.a, b = g.b, c = g.c, d = g.d, Lf, Rf, pole;
    if(g.typ === "t1"){ Lf = function(x){ return a / (x - b); }; Rf = function(x){ return c / (x - d); }; pole = b === d ? [b] : [b, d]; }
    else if(g.typ === "t2"){ Lf = function(x){ return a / (x - b); }; Rf = function(){ return c; }; pole = [b]; }
    else if(g.typ === "t3"){ Lf = function(x){ return x * x / (x - b); }; Rf = function(x){ return b * b / (x - b); }; pole = [b]; }
    else if(g.typ === "t5"){ Lf = function(x){ return x + a / (x - b); }; Rf = function(x){ return c / (x - b); }; pole = [b]; }
    else { Lf = function(x){ return a * x / (x - b); }; Rf = function(x){ return a * b / (x - b) + c; }; pole = [b]; }
    var L = r.L === "alle" ? [] : r.L, punkte = L.map(function(q){ var x = q.p / q.q; return { x: x, y: Lf(x) }; });
    var schein = (r.kand || []).filter(function(k){ return !L.some(function(q){ return q.p === k.p && q.q === k.q; }); }).map(function(k){ return k.p / k.q; });
    zeichneGraph($("gGraph"), { kurven: [{ f: Lf, farbe: "#2563eb", name: t("g_links") }, { f: Rf, farbe: "#d97706", name: t("g_rechts") }], pole: pole, punkte: punkte, schein: schein });
  }
  function erkl(){ $("p_term").hidden = S.tab !== "term"; $("p_gleich").hidden = S.tab !== "gleich";
    if(S.tab === "term") term(); else gleichung();
    $("merke").textContent = t(S.tab === "term" ? "m_term" : "m_gleich"); }

  // ---------- Üben ----------
  // 19.12.2026 (Wunsch Markus, Vergleich mit serlo „Aufgaben zum Umgang mit Bruchtermen“): drei Stufen mit deutlich
  // verschiedenen Aufgabenarten – Stufe 1 Einstieg (D, Termwert, Monome kürzen, Erweitern, einfache Gleichungen),
  // Stufe 2 Binome/Faktorisieren (kürzen, addieren mit Hauptnenner, multiplizieren, Gleichungen mit zwei Brüchen),
  // Stufe 3 wie serlo (quadratische Terme kürzen, Nenner (x − m)², Division, Gleichung → quadratische Gleichung mit Scheinlösung).
  // Term-Antworten werden als Bruchterm eingegeben und exakt geprüft (gleichwertig, ein Bruch, vollständig gekürzt).
  var A = null, richtig = 0, anzahl = 0, fertig = false, stufe = 1;
  try { var sv = localStorage.getItem("msBtStufe"); if(sv !== null && +sv >= 0 && +sv <= 3) stufe = +sv; } catch(e){}
  (function(){ var v = window.MS_TASK && MS_TASK.vorgabe(); if(v && v.type === "math.bruchterme" && v.level >= 1 && v.level <= 3) stufe = v.level; })();   // Runde/Wiederholen: Stufe der Vorgabe markieren (19.12.2026)
  var STUFEN = { 1: ["D", "wert", "kuerzen1", "kuerzen1", "erw", "t2", "t3"], 2: ["D2", "kuerzen2", "kuerzen2", "add2", "add2", "mult2", "t1", "t4"], 3: ["kuerzen3", "kuerzen3", "sub3", "sub3", "div3", "t5", "t5", "D3"] };
  var TERMTYP = { kuerzen1: "a_kuerz", kuerzen2: "a_kuerz", kuerzen3: "a_kuerz", add2: "a_zus", sub3: "a_zus", mult2: "a_mult", div3: "a_mult", erw: "a_erw" };

  // --- Polynome in x: Koeffizienten aufsteigend [c0, c1, c2, …] ---
  function pn(a){ a = a.slice(); while(a.length > 1 && Math.abs(a[a.length - 1]) < 1e-12) a.pop(); return a; }
  function pg(a){ a = pn(a); return a.length === 1 && Math.abs(a[0]) < 1e-12 ? -1 : a.length - 1; }
  function padd(a, b){ var r = []; for(var i = 0; i < Math.max(a.length, b.length); i++) r.push((a[i] || 0) + (b[i] || 0)); return pn(r); }
  function pmul(a, b){ var r = []; for(var i = 0; i < a.length; i++) for(var j = 0; j < b.length; j++) r[i + j] = (r[i + j] || 0) + a[i] * b[j]; for(var k = 0; k < r.length; k++) r[k] = r[k] || 0; return pn(r); }
  function psk(a, k){ return pn(a.map(function(c){ return c * k; })); }
  function pprod(L){ return L.reduce(pmul, [1]); }
  function LF(p, q){ return [q, p]; }   // p·x + q
  function pwert(P, x){ return P.reduce(function(s, c, i){ return s + c * Math.pow(x, i); }, 0); }
  function pdivLin(P, r){ var q = [], acc = 0; for(var k = P.length - 1; k >= 1; k--){ acc = P[k] + acc * r; q[k - 1] = acc; } return pn(q); }   // P / (x − r), Rest 0
  function inhalt(a){ return a.reduce(function(g, c){ return ggt(g, Math.round(c)); }, 0) || 1; }
  function ganzP(a){ return a.every(function(c){ return Math.abs(c - Math.round(c)) < 1e-9; }); }
  function kuerzeK(N, D){ var g = ggt(inhalt(N), inhalt(D)); N = psk(N, 1 / g); D = psk(D, 1 / g); if(D[D.length - 1] < 0){ N = psk(N, -1); D = psk(D, -1); } return { N: N, D: D }; }
  var HOCH = ["", "", "²", "³", "⁴", "⁵", "⁶"];
  function ptx(a, ascii){ a = pn(a); var s = "";
    for(var k = a.length - 1; k >= 0; k--){ var c = a[k]; if(!c && (s || k)) continue;
      var ab = Math.abs(c), v = k ? "x" + (ascii ? (k > 1 ? "^" + k : "") : HOCH[k]) : "", z = k && ab === 1 ? "" : String(ab);
      s += (s ? (c < 0 ? (ascii ? "-" : " − ") : (ascii ? "+" : " + ")) : (c < 0 ? (ascii ? "-" : "−") : "")) + z + v; }
    return s || "0"; }
  function lfx(p, q){ return (p === 1 ? "x" : p === -1 ? "−x" : n(p) + "x") + (q ? plus(q) : ""); }   // „2x − 3“
  function kl(p, q){ return "(" + lfx(p, q) + ")"; }
  function mono(c, k){ return (c === 1 && k ? "" : c === -1 && k ? "−" : n(c)) + (k ? "x" + HOCH[k] : ""); }
  function zielHtml(N, D, Df){ return pg(D) === 0 && D[0] === 1 ? ptx(N) : br(ptx(N), Df ? fakTx(Df) : ptx(D)); }
  // Nenner als Produkt von (x − r)-Faktoren, gleiche zusammengefasst: „(x + 5)²(x + 6)“ (ascii: „(x+5)^2(x+6)“)
  function fakTx(Df, ascii){ var z = {}, o = []; Df.forEach(function(r){ if(!z[r]) o.push(r); z[r] = (z[r] || 0) + 1; });
    return o.map(function(r){ var f = ascii ? "(x" + (r > 0 ? "-" + r : r < 0 ? "+" + (-r) : "") + ")" : kl(1, -r); return f + (z[r] > 1 ? (ascii ? "^" + z[r] : HOCH[z[r]]) : ""); }).join(ascii ? "*" : ""); }

  // --- Eingabe eines Terms lesen (x, Zahlen, + − · : / ^ ² ³, Klammern, „2x“, „3(x+1)“, „(x+1)(x−1)“) ---
  function parseT(text){
    var s = String(text).replace(/[−–—]/g, "-").replace(/[·⋅×∙*]/g, "*").replace(/÷/g, ":").replace(/X/g, "x").replace(/\s+/g, "");
    if(!s) throw "leer";
    var tok = [], m, re = /(\d+(?:[.,]\d+)?)|(x)|([+\-*:\/^()²³])/g, pos = 0;
    while((m = re.exec(s))){ if(m.index !== pos) throw "zeichen"; pos = re.lastIndex; tok.push(m[1] ? { t: "n", v: +m[1].replace(",", ".") } : m[2] ? { t: "x" } : { t: "o", v: m[3] }); }
    if(pos !== s.length) throw "zeichen";
    var i = 0;
    function ist(o){ return tok[i] && tok[i].t === "o" && tok[i].v === o; }
    function expr(){ var a; if(ist("-")){ i++; a = { t: "neg", a: term() }; } else { if(ist("+")) i++; a = term(); }
      while(ist("+") || ist("-")){ var op = tok[i].v; i++; a = { t: op, a: a, b: term() }; } return a; }
    function term(){ var a = unar();
      for(;;){ if(ist("*")){ i++; a = { t: "*", a: a, b: unar() }; } else if(ist("/") || ist(":")){ i++; a = { t: "/", a: a, b: unar() }; }
        else if(tok[i] && (tok[i].t === "x" || ist("("))) a = { t: "*", a: a, b: unar() }; else break; }
      return a; }
    function unar(){ if(ist("-")){ i++; return { t: "neg", a: unar() }; } return pot(); }
    function pot(){ var a = atom();
      for(;;){ if(ist("²")){ i++; a = { t: "^", a: a, e: 2 }; } else if(ist("³")){ i++; a = { t: "^", a: a, e: 3 }; }
        else if(ist("^")){ i++; if(!tok[i] || tok[i].t !== "n" || tok[i].v % 1 || tok[i].v > 6) throw "zeichen"; a = { t: "^", a: a, e: tok[i].v }; i++; } else break; }
      return a; }
    function atom(){ var x = tok[i]; if(!x) throw "zeichen";
      if(x.t === "n"){ i++; return { t: "n", v: x.v }; } if(x.t === "x"){ i++; return { t: "x" }; }
      if(ist("(")){ i++; var e = expr(); if(!ist(")")) throw "zeichen"; i++; return { t: ")", a: e }; }
      throw "zeichen"; }
    var r = expr(); if(i !== tok.length) throw "zeichen"; return r;
  }
  function hatX(a){ return !!a && (a.t === "x" || hatX(a.a) || hatX(a.b)); }
  function zaehle(a, f){ return !a ? 0 : (f(a) ? 1 : 0) + zaehle(a.a, f) + zaehle(a.b, f); }
  function rat(a){   // Bruch {n, d} so, wie es dasteht (ohne zu kürzen)
    if(a.t === "n") return { n: [a.v], d: [1] }; if(a.t === "x") return { n: [0, 1], d: [1] };
    if(a.t === ")") return rat(a.a); if(a.t === "neg"){ var u = rat(a.a); return { n: psk(u.n, -1), d: u.d }; }
    if(a.t === "^"){ var r = { n: [1], d: [1] }, b = rat(a.a); for(var k = 0; k < a.e; k++) r = { n: pmul(r.n, b.n), d: pmul(r.d, b.d) }; return r; }
    var p = rat(a.a), q = rat(a.b);
    if(a.t === "*") return { n: pmul(p.n, q.n), d: pmul(p.d, q.d) };
    if(a.t === "/"){ if(pg(q.n) < 0) throw "null"; return { n: pmul(p.n, q.d), d: pmul(p.d, q.n) }; }
    var gl = JSON.stringify(p.d) === JSON.stringify(q.d), s = a.t === "-" ? -1 : 1;
    if(gl) return { n: padd(p.n, psk(q.n, s)), d: p.d };
    return { n: padd(pmul(p.n, q.d), psk(pmul(q.n, p.d), s)), d: pmul(p.d, q.d) };
  }
  function vorschau(a){   // gelesene Eingabe als Formel (HTML)
    if(a.t === "n") return n(a.v); if(a.t === "x") return "x";
    if(a.t === ")") return "(" + vorschau(a.a) + ")"; if(a.t === "neg") return "−" + vorschau(a.a);
    if(a.t === "^") return vorschau(a.a) + (HOCH[a.e] || "^" + a.e);
    var ohne = function(x){ return x.t === ")" ? vorschau(x.a) : vorschau(x); };
    if(a.t === "/") return br(ohne(a.a), ohne(a.b));
    if(a.t === "*") return vorschau(a.a) + (a.b.t === "n" || a.b.t === "/" || a.a.t === "/" || a.b.t === "neg" ? " · " : "") + vorschau(a.b);
    return vorschau(a.a) + (a.t === "+" ? " + " : " − ") + vorschau(a.b);
  }
  function termPruefen(A, roh){
    var a; try { a = parseT(roh); } catch(e){ return { ok: false, ungueltig: e === "leer" ? "leer" : "termFehler" }; }
    var r; try { r = rat(a); } catch(e){ return { ok: false, ungueltig: "termFehler" }; }
    var diff = padd(pmul(r.n, A.D), psk(pmul(A.N, r.d), -1)), sk = Math.max.apply(null, A.N.concat(A.D).map(Math.abs).concat([1]));
    if(!diff.every(function(c){ return Math.abs(c) < 1e-9 * sk * 50; })) return { ok: false };
    var xd = zaehle(a, function(k){ return k.t === "/" && hatX(k.b); }), w = a; while(w.t === ")" || w.t === "neg") w = w.a;
    if(A.nurZaehler && xd) return { ok: false, ungueltig: "nurZaehler" };
    if(xd > 1 || (xd === 1 && w.t !== "/")) return { ok: false, ungueltig: "einBruch" };
    if(pg(r.d) > pg(A.D)) return { ok: false, ungueltig: "kuerzMehr" };
    if(zaehle(a, function(k){ return k.t === "/"; }) <= 1 && ganzP(r.n) && ganzP(r.d) && ggt(inhalt(r.n), inhalt(r.d)) > 1) return { ok: false, ungueltig: "kuerzMehr" };
    return { ok: true };
  }

  // --- Erzeuger ---
  function teilerfremd(){ var a, b; do { a = nz(1, 7); b = nz(1, 7); } while(ggt(a, b) !== 1 || b === 1 && a === 1); return [a, b]; }
  function erzeugeA(lv){
    lv = lv || 1; if(!STUFEN[lv]) lv = 1;
    var typ = wahl(STUFEN[lv]), A = { typ: typ, lv: lv }, g;
    if(typ === "D"){
      var v = wahl([0, 2]);
      if(v === 0){ var b = zuf(-6, 6), e; do e = zuf(-6, 6); while(e === -b);
        A.html = "T(x) = " + br(n(nz(-5, 5)), lin(b)) + " + " + br(nz(1, 5), lin(-e)); A.L = einzig([zahl(b), zahl(-e)]); }
      else { var k = zuf(2, 5), mm = nz(-7, 7); while(mm % k === 0) mm = nz(-7, 7);
        A.html = "T(x) = " + br(kx(nz(-3, 3)), poly(0, k, mm)); A.L = [Q(-mm, k)]; }
      A.frage = t("a_D"); A.typ = "D";
    } else if(typ === "D2" || typ === "D3"){
      var m = zuf(1, 6), p, q; do { p = zuf(-6, 6); q = zuf(-6, 6); } while(p === q);
      if(typ === "D2") A.html = "T(x) = " + br(n(nz(-5, 5)), "x² − " + m * m) + " + " + br(nz(1, 5), poly(1, -(p + q), p * q));
      else A.html = "T(x) = " + br(n(nz(-5, 5)), ptx([0, -m * m, 0, 1])) + " − " + br(kx(nz(1, 4)), poly(1, -(p + q), p * q));
      A.L = einzig(typ === "D2" ? [zahl(m), zahl(-m), zahl(p), zahl(q)] : [zahl(0), zahl(m), zahl(-m), zahl(p), zahl(q)]);
      A.frage = t("a_D"); A.typ = "D";
    } else if(typ === "wert"){
      var a = nz(-5, 5), bb = zuf(-4, 4), c = nz(-5, 5), d, x0; do d = zuf(-4, 4); while(d === bb);
      do x0 = zuf(-5, 5); while(x0 === bb || x0 === d);
      A.html = "T(x) = " + br(n(a), lin(bb)) + (c < 0 ? " − " : " + ") + br(Math.abs(c), lin(d));
      A.L = [Q(a * (x0 - d) + c * (x0 - bb), (x0 - bb) * (x0 - d))]; A.frage = t("a_wert", { x: n(x0) }); A.einzeln = true;
    } else if(/^t\d$/.test(typ)){
      if(typ === "t1"){ do { g = { typ: "t1", a: nz(-6, 6), b: zuf(-6, 6), c: nz(-6, 6), d: zuf(-6, 6) }; }
        while(g.a === g.c || g.b === g.d || (g.a * g.d - g.c * g.b) % (g.a - g.c) !== 0 || loese(g).L.length !== 1); }
      else if(typ === "t2"){ var cc = nz(-5, 5); g = { typ: "t2", a: cc * nz(-5, 5), b: zuf(-6, 6), c: cc, d: 0 }; }
      else if(typ === "t3") g = { typ: "t3", a: 1, b: nz(-7, 7), c: 0, d: 0 };
      else if(typ === "t5"){   // Lösungen r1, r2 ganzzahlig; b = r1 + r2 ≠ 0; Scheinlösung, wenn eine Lösung gleich b ist (dann ist die andere 0)
        var r1, r2; do { r1 = nz(-6, 6); r2 = Math.random() < 0.3 ? 0 : zuf(-6, 6); } while(r1 + r2 === 0);
        var aa; do aa = nz(-9, 9); while(aa === r1 * r2); g = { typ: "t5", a: aa, b: r1 + r2, c: aa - r1 * r2, d: 0 }; }
      else { g = { typ: "t4", a: nz(-6, 6), b: nz(-6, 6), c: nz(-6, 6), d: 0 }; while(g.c === g.a) g.c = nz(-6, 6); }
      A.g = g; A.html = formel(g); A.r = loese(g); A.L = A.r.L; A.frage = t("a_loes");
    } else {
      termAufgabe(A);
      A.frage = t(TERMTYP[typ]); A.term = true;
    }
    return A;
  }
  function termAufgabe(A){
    var typ = A.typ, N, D, Ns, Ds, z, html, W = [];
    if(typ === "kuerzen1"){   // 12x³ / (18x) = 2x²/3
      var f = teilerfremd(), gg = zuf(2, 6), m, k; do { m = zuf(0, 4); k = zuf(1, 4); } while(m === k);
      var a = f[0] * gg * (Math.random() < 0.3 ? -1 : 1), b = f[1] * gg, lo = Math.min(m, k);
      html = br(mono(a, m), mono(b, k));
      var zn = Math.abs(a) / gg, mn = m - lo, kn = k - lo;
      N = new Array(mn + 1).fill(0); N[mn] = (a < 0 ? -1 : 1) * zn; D = new Array(kn + 1).fill(0); D[kn] = f[1];
      W = [[t("s_fakt"), br((a < 0 ? "−" : "") + gg + " · " + zn + (lo ? " · x" + HOCH[lo] : "") + (mn ? " · x" + HOCH[mn] : ""), gg + " · " + f[1] + (lo ? " · x" + HOCH[lo] : "") + (kn ? " · x" + HOCH[kn] : ""))],
           [t("s_kuerz") + " (" + gg + (lo ? " · x" + HOCH[lo] : "") + ")", zielHtml(N, D)]];
    } else if(typ === "erw"){   // 3/(x − 2) = ?/(x² − 4)  bzw.  ?/(k·x − k·r)
      var c = nz(-6, 6), r = nz(-6, 6), wv = zuf(0, 2), fak, fakT;
      if(wv === 0){ fak = [r, 1]; fakT = kl(1, r); } else if(wv === 1){ var s = nz(-5, 5); while(s === -r) s = nz(-5, 5); fak = [s, 1]; fakT = kl(1, s); } else { var kk = zuf(2, 7); fak = [kk]; fakT = String(kk); }
      var D0 = LF(1, -r), D2 = pmul(D0, fak);
      html = br(n(c), lin(r)) + " = " + br("?", ptx(D2));
      N = psk(fak, c); D = [1]; A.nurZaehler = true;
      W = [[t("s_fakt"), ptx(D2) + " = " + (fak.length === 1 ? fakT + "·" + kl(1, -r) : kl(1, -r) + "·" + fakT)],
           [t("s_erwF", { f: fakT }), br(n(c) + "·" + fakT, ptx(D2)) + " = " + br(ptx(N), ptx(D2))]];
    } else if(typ === "kuerzen2"){
      var m2 = zuf(1, 7), k2 = zuf(2, 6), v2 = zuf(0, 3), Fz, Fn;
      if(v2 === 0){ Ns = [-m2 * m2, 0, 1]; Ds = [-k2 * m2, k2]; Fz = kl(1, m2) + "·" + kl(1, -m2); Fn = k2 + "·" + kl(1, -m2); N = LF(1, m2); D = [k2]; }
      else if(v2 === 1){ Ns = [m2 * m2, 2 * m2, 1]; Ds = [-m2 * m2, 0, 1]; Fz = kl(1, m2) + "²"; Fn = kl(1, m2) + "·" + kl(1, -m2); N = LF(1, m2); D = LF(1, -m2); }
      else if(v2 === 2){ Ns = [0, -k2 * m2, k2]; Ds = [-m2 * m2, 0, 1]; Fz = k2 + "x·" + kl(1, -m2); Fn = kl(1, m2) + "·" + kl(1, -m2); N = [0, k2]; D = LF(1, m2); }
      else { Ns = [-m2 * m2, 0, 1]; Ds = [m2 * m2, -2 * m2, 1]; Fz = kl(1, m2) + "·" + kl(1, -m2); Fn = kl(1, -m2) + "²"; N = LF(1, m2); D = LF(1, -m2); }
      html = br(ptx(Ns), ptx(Ds));
      W = [[t("s_fakt"), br(Fz, Fn)], [t("s_kuerz"), zielHtml(N, D)]];
    } else if(typ === "kuerzen3"){   // wie serlo: (10u² − 11u − 6)/(25u² − 4)
      var p3 = wahl([2, 3, 5]), q3, r3, s3; do q3 = nz(-5, 5); while(ggt(p3, q3) !== 1);
      do { r3 = wahl([1, 2, 3]); s3 = nz(-6, 6); } while(ggt(r3, s3) !== 1 || (r3 === p3 && (s3 === q3 || s3 === -q3)));
      var vz = Math.random() < 0.35;   // Nenner mit vertauschten Vorzeichen (−c² + … wie serlo 1.5)
      var Fa = LF(p3, q3), Fb = LF(r3, s3), Fc = LF(p3, -q3);
      Ns = pmul(Fa, Fb); Ds = pmul(Fa, Fc); if(vz) Ds = psk(Ds, -1);
      html = br(ptx(Ns), ptx(Ds));
      var e3 = kuerzeK(Fb, vz ? psk(Fc, -1) : Fc); N = e3.N; D = e3.D;
      W = [[t("s_fakt"), br(kl(p3, q3) + "·" + kl(r3, s3), (vz ? "−" : "") + kl(p3, q3) + "·" + kl(p3, -q3))], [t("s_kuerz") + " " + kl(p3, q3), zielHtml(N, D)]];
    } else if(typ === "add2"){   // a/(x − b) ± c/(x − d)
      var a2 = nz(-6, 6), b2 = zuf(-6, 6), c2 = nz(1, 6), d2, sg = Math.random() < 0.5 ? 1 : -1; do d2 = zuf(-6, 6); while(d2 === b2);
      html = br(n(a2), lin(b2)) + (sg > 0 ? " + " : " − ") + br(c2, lin(d2));
      var A1 = psk(LF(1, -d2), a2), A2 = psk(LF(1, -b2), sg * c2);
      N = padd(A1, A2); D = pmul(LF(1, -b2), LF(1, -d2));
      var e2 = kuerzeK(N, D); N = e2.N; D = e2.D;
      var HN = kl(1, -b2) + "·" + kl(1, -d2);
      W = [[t("hn") + ": " + HN], [t("s_erw2"), br(n(a2) + "·" + kl(1, -d2) + (sg > 0 ? " + " : " − ") + c2 + "·" + kl(1, -b2), HN)],
           [t("s_zus"), br(ptx(N), HN)]];
      A.Df = [b2, d2];
    } else if(typ === "sub3"){   // wie serlo 1.2: c/(x² − 8x + 16) − 2/(x² − 6x + 8)
      var m3 = nz(-5, 5), n3, k3 = nz(1, 6), j3 = nz(1, 6); do n3 = nz(-6, 6); while(n3 === m3);
      var Dq = pmul(LF(1, -m3), LF(1, -m3)), Dr = pmul(LF(1, -m3), LF(1, -n3));
      var zw = Math.random() < 0.4 ? [0, k3] : [k3];   // Zähler k bzw. k·x
      html = br(ptx(zw), ptx(Dq)) + " − " + br(j3, ptx(Dr));
      N = padd(pmul(zw, LF(1, -n3)), psk(LF(1, -m3), -j3)); D = pprod([LF(1, -m3), LF(1, -m3), LF(1, -n3)]);
      // kann sich ein Faktor wegheben? (Zähler bei x = m bzw. x = n gleich 0) – dann durch (x − m) bzw. (x − n) teilen
      var HN3 = kl(1, -m3) + "²·" + kl(1, -n3), zus3 = br(ptx(N), HN3), wz3 = [m3, m3, n3], gek = false;
      for(var iw = 0; iw < wz3.length; iw++){ if(pg(N) >= 1 && Math.abs(pwert(N, wz3[iw])) < 1e-9){ N = pdivLin(N, wz3[iw]); wz3.splice(iw, 1); iw = -1; gek = true; } }
      D = pprod(wz3.map(function(r){ return LF(1, -r); }));
      var e4 = kuerzeK(N, D); N = e4.N; D = e4.D; A.Df = wz3.slice().sort(function(u, v){ return u - v; });
      W = [[t("s_fakt"), br(ptx(zw), kl(1, -m3) + "²") + " − " + br(j3, kl(1, -m3) + "·" + kl(1, -n3))], [t("hn") + ": " + HN3],
           [t("s_erw2"), br((zw.length > 1 ? ptx(zw) + "·" : n(zw[0]) + "·") + kl(1, -n3) + " − " + j3 + "·" + kl(1, -m3), HN3)], [t("s_zus"), zus3 + (gek ? " = " + zielHtml(N, D, A.Df) : "")]];
    } else if(typ === "mult2"){   // (x² − m²)/(k·x) · (j·x²)/(x + m)
      var m4 = zuf(1, 7), k4 = zuf(2, 9), j4 = zuf(2, 9), sw = Math.random() < 0.5;
      html = br(ptx([-m4 * m4, 0, 1]), mono(k4, 1)) + " · " + br(mono(j4, 2), lfx(1, sw ? -m4 : m4));
      var g4 = ggt(j4, k4); N = psk(pmul([0, 1], LF(1, sw ? m4 : -m4)), j4 / g4); D = [k4 / g4];
      var e5 = kuerzeK(N, D); N = e5.N; D = e5.D;
      W = [[t("s_mult"), br(kl(1, m4) + "·" + kl(1, -m4) + " · " + j4 + "x²", k4 + "x · " + kl(1, sw ? -m4 : m4))], [t("s_kuerz"), zielHtml(N, D)]];
    } else if(typ === "div3"){   // (x² − m²)/(a·x) : (x + m)/(b·x²)
      var m5 = zuf(1, 7), a5 = zuf(2, 9), b5 = zuf(2, 9);
      html = br(ptx([-m5 * m5, 0, 1]), mono(a5, 1)) + " : " + br(lfx(1, m5), mono(b5, 2));
      N = psk(pmul([0, 1], LF(1, -m5)), b5); D = [a5]; var e6 = kuerzeK(N, D); N = e6.N; D = e6.D;
      W = [[t("s_div"), br(ptx([-m5 * m5, 0, 1]), mono(a5, 1)) + " · " + br(mono(b5, 2), lfx(1, m5))],
           [t("s_fakt"), br(kl(1, m5) + "·" + kl(1, -m5) + " · " + b5 + "x²", a5 + "x · " + kl(1, m5))], [t("s_kuerz"), zielHtml(N, D)]];
    }
    A.html = html; A.N = N; A.D = D; A.weg = W;
  }
  // 19.12.2026: nach 5 richtigen in Folge die nächste Stufe anbieten (/stufen-aufstieg.js)
  var AUF = window.MS_AUFSTIEG ? MS_AUFSTIEG.neu({ nach: "meldung", reihe: [1, 2, 3], stufe: function(){ return stufe; }, name: function(s){ return t("st" + s); },
    setze: function(s){ stufe = s; try { localStorage.setItem("msBtStufe", String(s)); } catch(e){} stufenKnoepfe(); neueAufgabe(); } }) : null;
  function neueAufgabe(){ if(AUF) AUF.weg(); fertig = false; var lv = stufe || zuf(1, 3); A = TASK ? MS_TASK.erzeuge(TASK.id, { level: lv }) : erzeugeA(lv); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.bruchterme", topics: ["bruchterme"], levels: [1, 2, 3],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); },
    hints: function(A){
      if(A.r) return [t("m_gleich"), A.r.schritte[0][0] + ": " + A.r.schritte[0][1]];
      if(A.term) return [t(A.typ === "add2" || A.typ === "sub3" ? "h_zus" : A.typ === "erw" ? "h_erw" : "h_kuerz"), A.weg[0][0] + (A.weg[0][1] ? ": " + A.weg[0][1] : "")];
      return [t("m_term")]; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ if(A.term) return pg(A.D) === 0 && A.D[0] === 1 ? ptx(A.N, true) : "(" + ptx(A.N, true) + ")/(" + (A.Df ? fakTx(A.Df, true) : ptx(A.D, true)) + ")";
      return A.L === "alle" ? "" : A.L.length ? A.L.map(qtxt).join("; ") : "∅"; }
  }) : null;
  function checkA(A, ans){
    var roh = String(ans == null ? "" : ans); if(!roh.trim()) return { ok: false, ungueltig: "leer" };
    if(A.term) return termPruefen(A, roh);
    var L = lies(roh); if(!L) return { ok: false, ungueltig: "tipp" };
    var ziel = A.L === "alle" ? null : A.L;
    return { ok: !!ziel && ziel.length === L.length && ziel.every(function(z){ return L.some(function(x){ return gleich(x, z); }); }) };
  }

  function soll(){ return A.term ? zielHtml(A.N, A.D, A.Df) : A.einzeln ? qtxt(A.L[0]) : A.typ === "D" ? Dtxt(A.L) : A.r.Ltxt; }
  function wegListe(W){ return '<ol class="schritte">' + W.map(function(s){ return "<li><b>" + s[0] + "</b>" + s.slice(1).map(function(z){ return '<div class="fz" dir="ltr">' + z + "</div>"; }).join("") + "</li>"; }).join("") + "</ol>"; }
  function stufenKnoepfe(){
    $("tStufe").textContent = t("stufe");
    $("stufen").innerHTML = [1, 2, 3, 0].map(function(s){ return '<button type="button" data-s="' + s + '" aria-pressed="' + (s === stufe) + '">' + t("st" + s) + "</button>"; }).join("");
    $("stufen").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; try { localStorage.setItem("msBtStufe", String(stufe)); } catch(e){} if(AUF) AUF.zuruecksetzen(); stufenKnoepfe(); neueAufgabe(); }); });
  }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = A.frage; $("uFormel").innerHTML = '<span dir="ltr">' + A.html + "</span>";
    $("lvMarke").textContent = t("st" + (A.lv || 1));
    $("tipp").textContent = t(A.term ? (A.nurZaehler ? "tipp_z" : "tipp_t") : "tipp");
    $("keineBtn").hidden = !/^t\d$/.test(A.typ);
    var e = $("eingabe"); e.placeholder = t(A.term ? (A.nurZaehler ? "ph_z" : "ph_t") : "antwort"); e.setAttribute("aria-label", t("antwort"));
    e.style.width = A.term ? "16em" : "11em";
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("vorschau").innerHTML = ""; }
    else $("uLoes").innerHTML = A.r ? wegHtml(A.r) : A.term ? wegListe(A.weg) : '<div class="fz">' + soll() + "</div>";
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = $("keineBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function zeigeVorschau(){
    var v = $("vorschau"); if(!A || !A.term || fertig){ v.innerHTML = ""; return; }
    var s = $("eingabe").value; if(!s.trim()){ v.innerHTML = ""; return; }
    try { v.innerHTML = '<span class="vs-l">' + t("vorschau") + '</span> <span dir="ltr" class="formel">' + vorschau(parseT(s)) + "</span>"; } catch(e){ v.innerHTML = '<span class="vs-l">' + t("termFehler") + "</span>"; }
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++; if(AUF) AUF.melde(ok);
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: A.term ? sollTxt() : soll() }); $("vorschau").innerHTML = ""; zeigeAufgabe(); }
  function sollTxt(){ return pg(A.D) === 0 && A.D[0] === 1 ? ptx(A.N) : "(" + ptx(A.N) + ") / (" + (A.Df ? fakTx(A.Df) : ptx(A.D)) + ")"; }
  function lies(s){
    s = String(s).trim().replace(/[{}]/g, "").replace(/^x\s*=|[\s]*x\s*=/gi, " ");
    if(/^[\s∅]*$/.test(s)) return [];
    var teile = s.split(/;|,\s+|\s+/).filter(Boolean), out = [];
    for(var i = 0; i < teile.length; i++){
      var w = teile[i].replace(/[−–]/g, "-"), m = /^(-?\d+)\/(-?\d+)$/.exec(w);
      if(m){ if(+m[2] === 0) return null; out.push(Q(+m[1], +m[2])); continue; }
      if(!/^-?\d+([.,]\d+)?$/.test(w)) return null;
      var f = Number(w.replace(",", ".")), q = 1; while(Math.abs(f * q - Math.round(f * q)) > 1e-9 && q < 1e6) q *= 10;
      out.push(Q(Math.round(f * q), q));
    }
    return einzig(out);
  }
  function pruefe(leerGewollt){
    if(fertig || !A) return;
    var r = checkA(A, leerGewollt ? "∅" : $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung" + (r.ungueltig === "kuerzMehr" || r.ungueltig === "einBruch" ? " fast" : ""); $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter, Regler ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("gTypL").textContent = t("typ");
    $("gTyp").innerHTML = ["t1", "t2", "t3", "t4"].map(function(k, i){ return '<option value="' + k + '"' + (k === S.g.typ ? " selected" : "") + ">" + (i + 1) + ": " +
      ["a/(x − b) = c/(x − d)", "a/(x − b) = c", "x²/(x − b) = b²/(x − b)", "ax/(x − b) = ab/(x − b) + c"][i] + "</option>"; }).join("");
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter"); $("keineBtn").textContent = t("knopf_keine");
    if(S.tab !== "ueben") erkl();
    stufenKnoepfe(); zeigeAufgabe();
  }
  function zeigeTab(k){
    S.tab = k;
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    $("s_erkl").hidden = k === "ueben"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben"){ if(!A) neueAufgabe(); } else erkl();
  }
  function regler(id, obj, key, fn, ohneNull){
    var r = $(id); r.value = obj[key];
    r.addEventListener("input", function(){ var v = +r.value; if(ohneNull && v === 0){ v = obj[key] < 0 ? 1 : -1; r.value = v; } obj[key] = v; fn(); });
  }
  ["a", "b", "c", "d"].forEach(function(k){
    regler("t" + k, S.t, k, function(){ $("v_t" + k).textContent = n(S.t[k]); term(); }, k === "a" || k === "c");
    regler("g" + k, S.g, k, gleichung, k === "a" || k === "c");
    $("v_t" + k).textContent = n(S.t[k]);
  });
  $("gTyp").addEventListener("change", function(){ S.g.typ = this.value; gleichung(); });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", function(){ pruefe(false); });
  $("keineBtn").addEventListener("click", function(){ pruefe(true); });
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("input", zeigeVorschau);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(false); } });
  window.MS_BT = { formel: formel, loese: loese, wegHtml: wegHtml };   // 18.12.2026: für „Eigene Aufgabe“ (bruchterme/eigen.js)
  window.MS_LANG = { apply: function(l){ if(BT[l]){ lang = l; alles(); } } };
  window.MS_BT_TEST = { loese: loese, lies: lies, erzeugeA: erzeugeA, checkA: checkA, parseT: parseT, rat: rat, aktuell: function(){ return A; } };
  alles();
  var m = /(?:^|[?&])tab=(term|gleich|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
