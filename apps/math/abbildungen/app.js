// ============================================================
// abbildungen/app.js – Abbildungen: Verschiebung, Drehung, zentrische Streckung (14.12.2026)
// Ein Koordinatengitter (−8 … 8) mit Dreieck ABC (blau) und Bild A′B′C′ (orange);
// Regler je Abbildung, Hilfslinien (Verschiebungspfeile, Kreisbögen um Z, Strahlen von Z),
// Koordinatentabelle. Üben: Bildpunkt bzw. Vektor bestimmen (6 Aufgabentypen).
// Texte: abbildungen/texte.js (AB), Sprache aus dem Startmenü (MS_LANG). Lehrplan-Thema „abbildungen“.
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg", BLAU = "#1E6FE8", ORANGE = "#EA580C", GRUEN = "#15803d";
  var lang = window.MS_CORE ? MS_CORE.sprache(AB) : "de";
  var F = [[1, 1], [4, 1], [2, 3]], N = ["A", "B", "C"];
  var S = { tab: "ver", vx: 3, vy: -2, zx: 0, zy: 0, w: 90, k: 2 };
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (AB[lang] && AB[lang][k]) || AB.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function komma(){ return !(lang === "en" || lang === "zh" || lang === "ja" || lang === "ar"); }
  function z(v, d){ d = d == null ? 2 : d; var r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d); if(Object.is(r, -0)) r = 0; var s = String(r).replace("-", "−"); return komma() ? s.replace(".", ",") : s; }
  function lies(s){ s = String(s).trim().replace(/[−–]/g, "-").replace(/\s/g, "").replace(/,/g, "."); return s === "" ? NaN : Number(s); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function pt(p){ return "(" + z(p[0]) + " | " + z(p[1]) + ")"; }

  // ---------- Abbildungen ----------
  function abbilden(p){
    if(S.tab === "ver") return [p[0] + S.vx, p[1] + S.vy];
    if(S.tab === "dreh"){ var a = S.w * Math.PI / 180, dx = p[0] - S.zx, dy = p[1] - S.zy;
      return [S.zx + dx * Math.cos(a) - dy * Math.sin(a), S.zy + dx * Math.sin(a) + dy * Math.cos(a)]; }
    return [S.zx + S.k * (p[0] - S.zx), S.zy + S.k * (p[1] - S.zy)];
  }
  function laenge(p, q){ return Math.hypot(q[0] - p[0], q[1] - p[1]); }
  function flaeche(P){ return Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])) / 2; }

  // ---------- Zeichnen ----------
  var R = 8, G = 600, M = 30, E = (G - 2 * M) / (2 * R);
  function X(x){ return M + (x + R) * E; } function Y(y){ return M + (R - y) * E; }
  function gitter(svg){
    svg.innerHTML = "";
    for(var i = -R; i <= R; i++){
      svg.appendChild(el("line", { x1: X(i), y1: Y(-R), x2: X(i), y2: Y(R), stroke: i ? "#e2e8f0" : "#4a5b78", "stroke-width": i ? 1 : 2 }));
      svg.appendChild(el("line", { x1: X(-R), y1: Y(i), x2: X(R), y2: Y(i), stroke: i ? "#e2e8f0" : "#4a5b78", "stroke-width": i ? 1 : 2 }));
      if(i && i % 2 === 0){ svg.appendChild(el("text", { x: X(i), y: Y(0) + 16, "text-anchor": "middle", "font-size": 12, fill: "#4a5b78" }, z(i)));
        svg.appendChild(el("text", { x: X(0) - 6, y: Y(i) + 4, "text-anchor": "end", "font-size": 12, fill: "#4a5b78" }, z(i))); }
    }
    var d = el("defs", {}); var m = el("marker", { id: "spitze", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
    m.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", fill: GRUEN })); d.appendChild(m); svg.appendChild(d);
  }
  function dreieck(svg, P, farbe, strich, namen){
    svg.appendChild(el("polygon", { points: P.map(function(p){ return X(p[0]) + "," + Y(p[1]); }).join(" "), fill: farbe, "fill-opacity": 0.18, stroke: farbe, "stroke-width": 3, "stroke-dasharray": strich || "" }));
    P.forEach(function(p, i){ svg.appendChild(el("circle", { cx: X(p[0]), cy: Y(p[1]), r: 5, fill: farbe }));
      svg.appendChild(el("text", { x: X(p[0]) + 8, y: Y(p[1]) - 8, "font-size": 16, "font-weight": 700, fill: farbe }, namen[i])); });
  }
  function zeichne(){
    var svg = $("bild"); gitter(svg);
    var B = F.map(abbilden);
    if(S.tab === "ver"){
      F.forEach(function(p, i){ svg.appendChild(el("line", { x1: X(p[0]), y1: Y(p[1]), x2: X(B[i][0]), y2: Y(B[i][1]), stroke: GRUEN, "stroke-width": 2, "stroke-dasharray": "6 4", "marker-end": "url(#spitze)" })); });
    } else {
      svg.appendChild(el("circle", { cx: X(S.zx), cy: Y(S.zy), r: 6, fill: "#0b1e3f" }));
      svg.appendChild(el("text", { x: X(S.zx) - 10, y: Y(S.zy) + 20, "font-size": 16, "font-weight": 700, fill: "#0b1e3f", "text-anchor": "end" }, "Z"));
      F.forEach(function(p, i){
        if(S.tab === "dreh"){
          var r = laenge([S.zx, S.zy], p); if(r < 1e-9) return;
          var a1 = Math.atan2(p[1] - S.zy, p[0] - S.zx), a2 = a1 + S.w * Math.PI / 180, gross = Math.abs(S.w) > 180 ? 1 : 0, sw = S.w > 0 ? 0 : 1;
          svg.appendChild(el("line", { x1: X(S.zx), y1: Y(S.zy), x2: X(p[0]), y2: Y(p[1]), stroke: "#94a3b8", "stroke-width": 1.5 }));
          svg.appendChild(el("line", { x1: X(S.zx), y1: Y(S.zy), x2: X(B[i][0]), y2: Y(B[i][1]), stroke: "#94a3b8", "stroke-width": 1.5 }));
          if(S.w) svg.appendChild(el("path", { d: "M " + X(p[0]) + " " + Y(p[1]) + " A " + r * E + " " + r * E + " 0 " + gross + " " + sw + " " + X(S.zx + r * Math.cos(a2)) + " " + Y(S.zy + r * Math.sin(a2)), fill: "none", stroke: GRUEN, "stroke-width": 2, "stroke-dasharray": "6 4", "marker-end": "url(#spitze)" }));
        } else {
          var fern = Math.abs(S.k) >= 1 ? B[i] : p, gegen = S.k < 0 ? B[i] : [S.zx, S.zy];
          svg.appendChild(el("line", { x1: X(gegen[0]), y1: Y(gegen[1]), x2: X(fern[0]), y2: Y(fern[1]), stroke: GRUEN, "stroke-width": 1.5, "stroke-dasharray": "6 4" }));
          if(S.k < 0) svg.appendChild(el("line", { x1: X(S.zx), y1: Y(S.zy), x2: X(p[0]), y2: Y(p[1]), stroke: GRUEN, "stroke-width": 1.5, "stroke-dasharray": "6 4" }));
        }
      });
    }
    dreieck(svg, F, BLAU, "", N);
    dreieck(svg, B, ORANGE, "8 5", N.map(function(n){ return n + "′"; }));
    // Tabelle
    var h = "<tr><th>" + t("tabUr") + "</th><th>" + t("tabBild") + "</th></tr>";
    F.forEach(function(p, i){ h += '<tr><td><bdi dir="ltr">' + N[i] + pt(p) + '</bdi></td><td><bdi dir="ltr">' + N[i] + "′" + pt(B[i]) + "</bdi></td></tr>"; });
    if(S.tab === "str") h += "<tr><td>" + t("laenge") + ": " + z(laenge(F[0], F[1])) + "<br>" + t("flaeche") + ": " + z(flaeche(F)) + "</td><td>" + t("laenge") + ": " + z(laenge(B[0], B[1])) + " = " + z(Math.abs(S.k)) + " · " + z(laenge(F[0], F[1])) + "<br>" + t("flaeche") + ": " + z(flaeche(B)) + " = " + z(S.k * S.k) + " · " + z(flaeche(F)) + "</td></tr>";
    $("tab").innerHTML = h;
    $("merke").textContent = t("m_" + S.tab); $("regel").textContent = t("r_" + S.tab);
  }
  function regler(){
    var box = $("regler"), L = S.tab === "ver" ? [["vx", -6, 6, 1], ["vy", -6, 6, 1]] : S.tab === "dreh" ? [["zx", -4, 4, 1], ["zy", -4, 4, 1], ["w", -180, 180, 15]] : [["zx", -4, 4, 1], ["zy", -4, 4, 1], ["k", -3, 3, 0.5]];
    var nm = { vx: "vx", vy: "vy", zx: "zx", zy: "zy", w: "winkel", k: "k" };
    box.innerHTML = L.map(function(r){ return '<label class="regler"><span>' + t(nm[r[0]]) + '</span><input type="range" data-r="' + r[0] + '" min="' + r[1] + '" max="' + r[2] + '" step="' + r[3] + '" value="' + S[r[0]] + '"><b data-w="' + r[0] + '">' + z(S[r[0]]) + (r[0] === "w" ? "°" : "") + "</b></label>"; }).join("");
  }
  $("regler").addEventListener("input", function(e){ var k = e.target.getAttribute("data-r"); if(!k) return;
    var v = +e.target.value; if(k === "k" && v === 0) v = 0.5; S[k] = v;
    var b = $("regler").querySelector('[data-w="' + k + '"]'); if(b) b.textContent = z(v) + (k === "w" ? "°" : ""); zeichne(); });

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function erzeugeA(){
    var typ = wahl(["ver", "vek", "dreh0", "drehZ", "str0", "strZ"]), x = zuf(-5, 5), y = zuf(-5, 5);
    if(!x && !y) x = 2;
    var A = { typ: typ, x: x, y: y };
    if(typ === "ver"){ A.a = zuf(-5, 5); A.b = zuf(-5, 5); A.l = [x + A.a, y + A.b]; }
    else if(typ === "vek"){ A.x2 = zuf(-6, 6); A.y2 = zuf(-6, 6); A.l = [A.x2 - x, A.y2 - y]; }
    else if(typ === "dreh0"){ A.w = wahl([90, 180, 270]); A.l = A.w === 90 ? [-y, x] : A.w === 180 ? [-x, -y] : [y, -x]; }
    else if(typ === "drehZ"){ A.zx = zuf(-3, 3); A.zy = zuf(-3, 3); A.l = [2 * A.zx - x, 2 * A.zy - y]; }
    else if(typ === "str0"){ A.k = wahl([2, 3, -1, -2, 0.5]); if(A.k === 0.5){ x = 2 * zuf(-3, 3) || 2; y = 2 * zuf(-3, 3); A.x = x; A.y = y; } A.l = [A.k * x, A.k * y]; }
    else { A.zx = zuf(-2, 2); A.zy = zuf(-2, 2); if(!A.zx && !A.zy) A.zx = 1; A.k = wahl([2, 3, -1]); A.l = [A.zx + A.k * (x - A.zx), A.zy + A.k * (y - A.zy)]; }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.abbildungen", topics: ["abbildungen"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(X){ var alt = A; A = X; try { return (function(A){
      var tab = { ver: "ver", vek: "ver", dreh0: "dreh", drehZ: "dreh", str0: "str", strZ: "str" }[A.typ];
      return [t("r_" + tab), loesText().split(pt(A.l)).join("( ? | ? )")]; })(X); } finally { A = alt; } },   // loesText()/werte() lesen das äußere A
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return [String(A.l[0]), String(A.l[1])]; }
  }) : null;
  function checkA(A, ans){
    var x = lies(ans && ans[0]), y = lies(ans && ans[1]);
    if(!isFinite(x) || !isFinite(y)) return { ok: false, ungueltig: "leer" };
    return { ok: Math.abs(x - A.l[0]) < 0.011 && Math.abs(y - A.l[1]) < 0.011 };
  }

  function loesText(){
    function zk(w){ return w < 0 ? "(" + z(w) + ")" : z(w); }   // negative Zahlen in Rechnungen in Klammern
    var v = { x: zk(A.x), y: zk(A.y), a: zk(A.a), b: zk(A.b), x2: z(A.x2), y2: z(A.y2), k: zk(A.k), rx: z(A.l[0]), ry: z(A.l[1]) };
    if(A.typ === "dreh0") return t("l_dreh" + A.w) + " → " + pt(A.l);
    return t("l_" + A.typ, v);
  }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = t("a_" + A.typ, { x: z(A.x), y: z(A.y), a: z(A.a), b: z(A.b), x2: z(A.x2), y2: z(A.y2), w: A.w, zx: z(A.zx), zy: z(A.zy), k: z(A.k) });
    if(!fertig){ $("ex").value = ""; $("ey").value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; }
    else $("uLoes").textContent = loesText();
    $("ex").disabled = $("ey").disabled = $("pruefBtn").disabled = $("loesBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt });
    fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht");
    m.textContent = ok ? t("richtig") : t("falsch", { l: pt(A.l) });
    zeigeAufgabe();
  }
  function pruefe(){
    if(fertig || !A) return;
    var r = checkA(A, [$("ex").value, $("ey").value]); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter");
    if(S.tab !== "ueben"){ regler(); zeichne(); }
    zeigeAufgabe();
  }
  function zeigeTab(k){
    S.tab = k;
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    $("s_erkl").hidden = k === "ueben"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben"){ if(!A) neueAufgabe(); } else { regler(); zeichne(); }
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  ["ex", "ey"].forEach(function(id){ $(id).addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } }); });
  window.MS_LANG = { apply: function(l){ if(AB[l]){ lang = l; alles(); } } };
  alles();
  var m = /(?:^|[?&])tab=(ver|dreh|str|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
