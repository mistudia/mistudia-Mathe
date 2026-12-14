// ============================================================
// wurzelfunktion/app.js – Wurzelfunktion (14.12.2026)
// Reiter „Graph & Parameter“: f(x) = a·√(x − c) + d mit Reglern, Grundfunktion gestrichelt,
// Startpunkt, Definitions- und Wertemenge. Reiter „Umkehrfunktion“: y = xⁿ (x ≥ 0) und y = ⁿ√x
// gespiegelt an y = x, mit wanderndem Punkt P(t | tⁿ) und P′(tⁿ | t).
// Üben: kleinster x-Wert, Startpunkt, Funktionswert, Gleichung f(x) = y (auch ohne Lösung).
// Texte: wurzelfunktion/texte.js (WF). Lehrplan-Thema „wurzelfunktion“ (Gymnasium 12).
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var lang = window.MS_CORE ? MS_CORE.sprache(WF) : "de";
  var S = { tab: "graph", a: 1.5, c: 2, d: -1, hoch: 2, t: 1.2 };
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (WF[lang] && WF[lang][k]) || WF.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function nz(a, b){ var v; do v = zuf(a, b); while(v === 0); return v; }
  function komma(){ return ["de", "es", "fr", "ru", "pt", "it"].indexOf(lang) >= 0; }
  function z(v, st){ v = Math.round(v * 1000) / 1000; var s = String(Math.abs(v)); if(st) s = Math.abs(v).toFixed(st); if(komma()) s = s.replace(".", ","); return (v < 0 ? "−" : "") + s; }
  function inner(c){ return c === 0 ? "x" : c > 0 ? "x − " + z(c) : "x + " + z(-c); }
  function termTxt(a, c, d){ var w = c === 0 ? "√x" : "√(" + inner(c) + ")";
    var s = a === 1 ? w : a === -1 ? "−" + w : z(a) + "·" + w; return "f(x) = " + s + (d ? (d < 0 ? " − " + z(-d) : " + " + z(d)) : ""); }

  // ---------- Koordinatensystem ----------
  function gitter(svg, x0, x1, y0, y1, W, H, schritt){
    svg.innerHTML = ""; var sx = W / (x1 - x0), sy = H / (y1 - y0);
    var P = { x: function(x){ return (x - x0) * sx; }, y: function(y){ return (y1 - y) * sy; } };
    for(var x = Math.ceil(x0); x <= x1; x++) svg.appendChild(el("line", { x1: P.x(x), y1: 0, x2: P.x(x), y2: H, stroke: x === 0 ? "#4a5b78" : "#dde3ee", "stroke-width": x === 0 ? 1.5 : 1 }));
    for(var y = Math.ceil(y0); y <= y1; y++) svg.appendChild(el("line", { x1: 0, y1: P.y(y), x2: W, y2: P.y(y), stroke: y === 0 ? "#4a5b78" : "#dde3ee", "stroke-width": y === 0 ? 1.5 : 1 }));
    for(x = Math.ceil(x0); x <= x1; x += schritt) if(x && x > x0 + 0.3 && x < x1 - 0.3) svg.appendChild(el("text", { x: P.x(x), y: P.y(0) + 15, "text-anchor": "middle", "font-size": 11, fill: "#4a5b78" }, z(x)));
    for(y = Math.ceil(y0); y <= y1; y += schritt) if(y && y > y0 + 0.3 && y < y1 - 0.3) svg.appendChild(el("text", { x: P.x(0) - 5, y: P.y(y) + 4, "text-anchor": "end", "font-size": 11, fill: "#4a5b78" }, z(y)));
    return P;
  }
  function kurve(svg, P, f, xa, xb, farbe, extra){
    var d = "", schritte = 240;
    for(var i = 0; i <= schritte; i++){ var x = xa + (xb - xa) * Math.pow(i / schritte, 2), y = f(x); d += (i ? "L" : "M") + P.x(x).toFixed(1) + " " + P.y(y).toFixed(1); }
    var a = { d: d, fill: "none", stroke: farbe, "stroke-width": 3, "stroke-linecap": "round" }; for(var k in extra) a[k] = extra[k];
    svg.appendChild(el("path", a));
  }
  function graph(){
    var svg = $("gSvg"), a = S.a, c = S.c, d = S.d, P = gitter(svg, -6, 10, -6, 8, 400, 350, 2);
    var clip = el("clipPath", { id: "wfClip" }); clip.appendChild(el("rect", { x: 0, y: 0, width: 400, height: 350 })); svg.appendChild(clip);
    var g = el("g", { "clip-path": "url(#wfClip)" }); svg.appendChild(g);
    kurve(g, P, Math.sqrt, 0, 10, "#94a3b8", { "stroke-dasharray": "6 5", "stroke-width": 2 });
    kurve(g, P, function(x){ return a * Math.sqrt(Math.max(0, x - c)) + d; }, c, 10, "#1d4ed8");
    g.appendChild(el("circle", { cx: P.x(c), cy: P.y(d), r: 6, fill: "#EA580C" }));
    g.appendChild(el("text", { x: P.x(c) + 8, y: P.y(d) + (a > 0 ? 18 : -10), "font-size": 14, "font-weight": 700, fill: "#c2410c" }, "S(" + z(c) + " | " + z(d) + ")"));
    $("gTerm").textContent = termTxt(a, c, d);
    $("gInfo").innerHTML = "<b>" + t("D") + ":</b> " + (c === 0 ? "D = ℝ₀⁺" : "D = [" + z(c) + "; ∞[") + "<br><b>" + t("W") + ":</b> " + (a > 0 ? "W = [" + z(d) + "; ∞[" : "W = ]−∞; " + z(d) + "]") +
      "<br><b>" + t("start") + ":</b> S(" + z(c) + " | " + z(d) + ")";
    $("gLeg").textContent = "- - " + t("grund");
    ["a", "c", "d"].forEach(function(k){ $("v_" + k).textContent = z(S[k]); });
  }
  function umkehr(){
    var svg = $("uSvg"), n = S.hoch, P = gitter(svg, -0.5, 4.5, -0.5, 4.5, 360, 360, 1), tt = S.t;
    svg.appendChild(el("line", { x1: P.x(-0.5), y1: P.y(-0.5), x2: P.x(4.5), y2: P.y(4.5), stroke: "#64748b", "stroke-width": 1.5, "stroke-dasharray": "5 5" }));
    var clip = el("clipPath", { id: "wfClip2" }); clip.appendChild(el("rect", { x: 0, y: 0, width: 360, height: 360 })); svg.appendChild(clip);
    var g = el("g", { "clip-path": "url(#wfClip2)" }); svg.appendChild(g);
    kurve(g, P, function(x){ return Math.pow(x, n); }, 0, Math.pow(4.6, 1 / n), "#c2410c");
    kurve(g, P, function(x){ return Math.pow(x, 1 / n); }, 0, 4.6, "#1d4ed8");
    var p = { x: tt, y: Math.pow(tt, n) }, q = { x: p.y, y: p.x };
    g.appendChild(el("line", { x1: P.x(p.x), y1: P.y(p.y), x2: P.x(q.x), y2: P.y(q.y), stroke: "#15803d", "stroke-width": 2, "stroke-dasharray": "3 4" }));
    [[p, "P", "#c2410c", -1], [q, "P′", "#1d4ed8", 1]].forEach(function(r){ g.appendChild(el("circle", { cx: P.x(r[0].x), cy: P.y(r[0].y), r: 6, fill: r[2] }));
      g.appendChild(el("text", { x: P.x(r[0].x) + 9 * r[3], y: P.y(r[0].y) + (r[3] < 0 ? -8 : 20), "text-anchor": r[3] < 0 ? "end" : "start", "font-size": 14, "font-weight": 700, fill: r[2] }, r[1] + "(" + z(r[0].x, 2) + " | " + z(r[0].y, 2) + ")")); });
    var hz = n === 2 ? "²" : "³", wz = n === 2 ? "√x" : "∛x";
    $("uLeg").innerHTML = '<span style="color:#c2410c">━ y = x' + hz + " (x ≥ 0)</span> &nbsp; " + '<span style="color:#1d4ed8">━ y = ' + wz + "</span> &nbsp; " + '<span class="muted">- - ' + t("spiegel") + "</span>";
    $("v_t").textContent = z(tt, 2); $("tR").max = n === 2 ? 2 : 1.6; if(S.t > +$("tR").max){ S.t = +$("tR").max; return umkehr(); }
  }
  function erkl(){ $("p_graph").hidden = S.tab !== "graph"; $("p_umkehr").hidden = S.tab !== "umkehr";
    if(S.tab === "graph") graph(); else umkehr(); $("merke").textContent = t(S.tab === "graph" ? "m_graph" : "m_umkehr"); }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function erzeugeA(){
    var a = wahl([1, 1, 2, 3, -1, -2, 0.5]), c = zuf(-5, 5), d = zuf(-5, 5), typ = wahl(["D", "S", "wert", "wert", "gl", "gl"]), k = zuf(0, 4);
    if(a === 0.5) k = wahl([0, 2, 4]);
    var A = { typ: typ, a: a, c: c, d: d, term: termTxt(a, c, d) };
    if(typ === "D"){ A.frage = t("a_D"); A.l = [c]; A.weg = inner(c) + " ≥ 0 ⇒ x ≥ " + z(c); }
    else if(typ === "S"){ A.frage = t("a_S"); A.l = [c, d]; A.paar = true; A.weg = "S(" + z(c) + " | " + z(d) + ")"; }
    else if(typ === "wert"){ var x = c + k * k; A.frage = t("a_wert", { x: z(x) }); A.l = [a * k + d];
      A.weg = "f(" + z(x) + ") = " + z(a) + "·√" + (k * k) + (d ? (d < 0 ? " − " + z(-d) : " + " + z(d)) : "") + " = " + z(a) + "·" + k + (d ? (d < 0 ? " − " + z(-d) : " + " + z(d)) : "") + " = " + z(a * k + d); }
    else { if(k === 0) k = a === 0.5 ? 2 : 1;
      if(Math.random() < 0.2){ var y0 = d - (a > 0 ? zuf(1, 4) : -zuf(1, 4)); A.frage = t("a_gl", { y: z(y0) }); A.l = null;
        A.weg = z(a) + "·√(…) = " + z(y0 - d) + " ⇒ √(…) = " + z((y0 - d) / a) + " < 0 ⇒ " + t("keine"); }
      else { var y = a * k + d; A.frage = t("a_gl", { y: z(y) }); A.l = [c + k * k];
        A.weg = z(a) + "·√(" + inner(c) + ") = " + z(y - d) + " ⇒ √(" + inner(c) + ") = " + k + " ⇒ " + inner(c) + " = " + (k * k) + " ⇒ x = " + z(c + k * k); } }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.wurzelfunktion", topics: ["wurzelfunktion"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(A){ return A.typ === "S" ? [t("m_graph")] : [t("m_graph"), A.weg.replace(/⇒[^⇒]*$/, "⇒ …").replace(/= [^=]*$/, "= ?")]; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return A.l === null ? "∅" : A.paar ? "(" + A.l[0] + " | " + A.l[1] + ")" : String(A.l[0]); }
  }) : null;
  function checkA(A, ans){
    var roh = String(ans == null ? "" : ans).trim();
    if(roh === "∅") return { ok: A.l === null };
    if(!roh) return { ok: false, ungueltig: "leer" };
    var L = A.typ === "S" ? zahlen(roh.replace(/^\s*S/i, "")) : zahlen(roh.replace(/^\s*x\s*=/i, ""));
    if(!L || L.length !== (A.paar ? 2 : 1)) return { ok: false, ungueltig: A.paar ? "tipp_S" : "leer" };
    return { ok: A.l !== null && L.every(function(v, i){ return Math.abs(v - A.l[i]) < 1e-9; }) };
  }

  function soll(){ return A.l === null ? t("keine") : A.paar ? "(" + z(A.l[0]) + " | " + z(A.l[1]) + ")" : z(A.l[0]); }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = A.frage; $("uTerm").textContent = A.term;
    $("tipp").hidden = !A.paar; $("tipp").textContent = t("tipp_S"); $("keineBtn").hidden = A.typ !== "gl"; $("keineBtn").textContent = t("keine");
    var e = $("eingabe"); e.placeholder = t("antwort"); e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; }
    else $("uLoes").textContent = A.weg;
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = $("keineBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: soll() }); zeigeAufgabe(); }
  function zahlen(s){
    var L = String(s).replace(/[−–]/g, "-").replace(/[()|;]/g, " ").replace(/^\s*[a-zA-Z]+\s*=?/, " ").trim().split(/\s+/).filter(Boolean);
    if(L.length === 1 && /^-?\d+,\d+,-?\d+/.test(L[0])) L = L[0].split(/,(?=-?\d)/).length === 2 ? L[0].split(",") : L;
    var out = []; for(var i = 0; i < L.length; i++){ var w = L[i].replace(",", "."); if(!/^-?\d+(\.\d+)?$/.test(w)) return null; out.push(Number(w)); } return out;
  }
  function pruefe(keine){
    if(fertig || !A) return;
    var r = checkA(A, keine ? "∅" : $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter, Regler ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("hochL").textContent = t("hoch"); $("tL").textContent = t("punkt") + " t =";
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter");
    if(S.tab !== "ueben") erkl();
    zeigeAufgabe();
  }
  function zeigeTab(k){
    S.tab = k;
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    $("s_erkl").hidden = k === "ueben"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben"){ if(!A) neueAufgabe(); } else erkl();
  }
  [["aR", "a", true], ["cR", "c"], ["dR", "d"]].forEach(function(r){ var e = $(r[0]); e.value = S[r[1]];
    e.addEventListener("input", function(){ var v = +e.value; if(r[2] && v === 0){ v = S.a > 0 ? -0.5 : 0.5; e.value = v; } S[r[1]] = v; graph(); }); });
  $("tR").value = S.t; $("tR").addEventListener("input", function(){ S.t = +this.value; umkehr(); });
  $("hoch").addEventListener("change", function(){ S.hoch = +this.value; umkehr(); });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", function(){ pruefe(false); });
  $("keineBtn").addEventListener("click", function(){ pruefe(true); });
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(false); } });
  window.MS_LANG = { apply: function(l){ if(WF[l]){ lang = l; alles(); } } };
  window.MS_WF_TEST = { zahlen: zahlen };
  alles();
  var m = /(?:^|[?&])tab=(graph|umkehr|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
