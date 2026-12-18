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
    else { Lf = function(x){ return a * x / (x - b); }; Rf = function(x){ return a * b / (x - b) + c; }; pole = [b]; }
    var L = r.L === "alle" ? [] : r.L, punkte = L.map(function(q){ var x = q.p / q.q; return { x: x, y: Lf(x) }; });
    var schein = (r.kand || []).filter(function(k){ return !L.some(function(q){ return q.p === k.p && q.q === k.q; }); }).map(function(k){ return k.p / k.q; });
    zeichneGraph($("gGraph"), { kurven: [{ f: Lf, farbe: "#2563eb", name: t("g_links") }, { f: Rf, farbe: "#d97706", name: t("g_rechts") }], pole: pole, punkte: punkte, schein: schein });
  }
  function erkl(){ $("p_term").hidden = S.tab !== "term"; $("p_gleich").hidden = S.tab !== "gleich";
    if(S.tab === "term") term(); else gleichung();
    $("merke").textContent = t(S.tab === "term" ? "m_term" : "m_gleich"); }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function erzeugeA(){
    var typ = wahl(["D", "D", "t1", "t2", "t3", "t4", "wert"]), g;
    var A = { typ: typ };
    if(typ === "D"){
      var v = zuf(0, 2);
      if(v === 0){ var b = zuf(-6, 6), e; do e = zuf(-6, 6); while(e === -b);
        A.html = "T(x) = " + br(n(nz(-5, 5)), lin(b)) + " + " + br(nz(1, 5), lin(-e)); A.L = einzig([zahl(b), zahl(-e)]); }
      else if(v === 1){ var m = zuf(1, 6); A.html = "T(x) = " + br(n(nz(-5, 5)), "x² − " + m * m); A.L = [zahl(-m), zahl(m)]; }
      else { var k = zuf(2, 5), mm = nz(-7, 7); while(mm % k === 0) mm = nz(-7, 7);
        A.html = "T(x) = " + br(kx(nz(-3, 3)), poly(0, k, mm)); A.L = [Q(-mm, k)]; }
      A.frage = t("a_D");
    } else if(typ === "wert"){
      var a = nz(-5, 5), bb = zuf(-4, 4), c = nz(-5, 5), d, x0; do d = zuf(-4, 4); while(d === bb);
      do x0 = zuf(-5, 5); while(x0 === bb || x0 === d);
      A.html = "T(x) = " + br(n(a), lin(bb)) + (c < 0 ? " − " : " + ") + br(Math.abs(c), lin(d));
      A.L = [Q(a * (x0 - d) + c * (x0 - bb), (x0 - bb) * (x0 - d))]; A.frage = t("a_wert", { x: n(x0) }); A.einzeln = true;
    } else {
      if(typ === "t1"){ do { g = { typ: "t1", a: nz(-6, 6), b: zuf(-6, 6), c: nz(-6, 6), d: zuf(-6, 6) }; }
        while(g.a === g.c || g.b === g.d || (g.a * g.d - g.c * g.b) % (g.a - g.c) !== 0 || loese(g).L.length !== 1); }
      else if(typ === "t2"){ var cc = nz(-5, 5); g = { typ: "t2", a: cc * nz(-5, 5), b: zuf(-6, 6), c: cc, d: 0 }; }
      else if(typ === "t3") g = { typ: "t3", a: 1, b: nz(-7, 7), c: 0, d: 0 };
      else { g = { typ: "t4", a: nz(-6, 6), b: nz(-6, 6), c: nz(-6, 6), d: 0 }; while(g.c === g.a) g.c = nz(-6, 6); }
      A.g = g; A.html = formel(g); A.r = loese(g); A.L = A.r.L; A.frage = t("a_loes");
    }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.bruchterme", topics: ["bruchterme"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(A){
      if(A.r) return [t("m_gleich"), A.r.schritte[0][0] + ": " + A.r.schritte[0][1]];
      return [t("m_term")]; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return A.L === "alle" ? "" : A.L.length ? A.L.map(qtxt).join("; ") : "∅"; }
  }) : null;
  function checkA(A, ans){
    var roh = String(ans == null ? "" : ans); if(!roh.trim()) return { ok: false, ungueltig: "leer" };
    var L = lies(roh); if(!L) return { ok: false, ungueltig: "tipp" };
    var ziel = A.L === "alle" ? null : A.L;
    return { ok: !!ziel && ziel.length === L.length && ziel.every(function(z){ return L.some(function(x){ return gleich(x, z); }); }) };
  }

  function soll(){ return A.einzeln ? qtxt(A.L[0]) : A.typ === "D" ? Dtxt(A.L) : A.r.Ltxt; }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = A.frage; $("uFormel").innerHTML = A.html;
    $("tipp").textContent = t("tipp"); $("tipp").hidden = !!A.einzeln && false;
    $("keineBtn").hidden = !/^t\d$/.test(A.typ);
    var e = $("eingabe"); e.placeholder = t("antwort"); e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; }
    else $("uLoes").innerHTML = A.r ? wegHtml(A.r) : '<div class="fz">' + soll() + "</div>";
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = $("keineBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: soll() }); zeigeAufgabe(); }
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
    var r = checkA(A, leerGewollt ? "∅" : $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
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
    zeigeAufgabe();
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
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(false); } });
  window.MS_BT = { formel: formel, loese: loese, wegHtml: wegHtml };   // 18.12.2026: für „Eigene Aufgabe“ (bruchterme/eigen.js)
  window.MS_LANG = { apply: function(l){ if(BT[l]){ lang = l; alles(); } } };
  window.MS_BT_TEST = { loese: loese, lies: lies };
  alles();
  var m = /(?:^|[?&])tab=(term|gleich|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
