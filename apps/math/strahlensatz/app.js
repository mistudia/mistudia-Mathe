// ============================================================
// strahlensatz/app.js – Ähnlichkeit & Strahlensatz (14.12.2026)
// Reiter „Ähnlichkeit“: Dreieck und ähnliches Bilddreieck (Faktor k) mit Seiten, Winkeln, Flächen.
// Reiter „Strahlensätze“: zwei Strahlen ab Z, Parallelen AB ∥ A′B′, beide Strahlensätze in Zahlen.
// Reiter „Üben“: 6 Aufgabentypen (1./2. Strahlensatz vorwärts/rückwärts, ähnliche Dreiecke,
//   Fläche · k², Baumhöhe über Schattenlänge). Texte: strahlensatz/texte.js (SR). Lehrplan-Thema „aehnlichkeit“.
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg", BLAU = "#1E6FE8", ORANGE = "#EA580C";
  var lang = window.MS_CORE ? MS_CORE.sprache(SR) : "de";
  var S = { tab: "aehn", k: 2, za: 3, kf: 2 };
  var D = [[0, 0], [4, 0], [1, 3]];   // Grunddreieck A, B, C in cm
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (SR[lang] && SR[lang][k]) || SR.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function komma(){ return !(lang === "en" || lang === "zh" || lang === "ja" || lang === "ar"); }
  function z(v, d){ d = d == null ? 2 : d; var r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d); var s = String(r).replace("-", "−"); return komma() ? s.replace(".", ",") : s; }
  function lies(s){ s = String(s).trim().replace(/[−–]/g, "-").replace(/\s/g, "").replace(/cm²|cm|m/g, "").replace(/,/g, "."); return s === "" ? NaN : Number(s); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function len(p, q){ return Math.hypot(q[0] - p[0], q[1] - p[1]); }
  function winkel(p, q, r){ var a = Math.atan2(q[1] - p[1], q[0] - p[0]), b = Math.atan2(r[1] - p[1], r[0] - p[0]), w = Math.abs(a - b) * 180 / Math.PI; return w > 180 ? 360 - w : w; }
  function flaeche(P){ return Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])) / 2; }
  function txt(svg, x, y, s, farbe, gr){ svg.appendChild(el("text", { x: x, y: y, "font-size": gr || 16, "font-weight": 700, fill: farbe, "text-anchor": "middle" }, s)); }

  // ---------- Ähnlichkeit ----------
  function aehnlich(){
    var svg = $("bild"); svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 330");
    var u = 30, y0 = 305, B = D.map(function(p){ return [p[0] * S.k, p[1] * S.k]; });
    function zeichne(P, ox, farbe, namen){
      var q = P.map(function(p){ return [ox + p[0] * u, y0 - p[1] * u]; });
      svg.appendChild(el("polygon", { points: q.map(function(p){ return p.join(","); }).join(" "), fill: farbe, "fill-opacity": 0.16, stroke: farbe, "stroke-width": 3 }));
      var off = [[-12, 16], [12, 16], [0, -10]];
      q.forEach(function(p, i){ txt(svg, p[0] + off[i][0], p[1] + off[i][1], namen[i], farbe); });
      // Seitenlängen an die Seitenmitten
      [[1, 2, "a"], [0, 2, "b"], [0, 1, "c"]].forEach(function(s){ var m = [(q[s[0]][0] + q[s[1]][0]) / 2, (q[s[0]][1] + q[s[1]][1]) / 2];
        var L = len(P[s[0]], P[s[1]]); txt(svg, m[0] + (s[2] === "c" ? 0 : s[2] === "a" ? 22 : -22), m[1] + (s[2] === "c" ? 18 : 0), z(L, 1), "#0b1e3f", 13); });
    }
    zeichne(D, 20, BLAU, ["A", "B", "C"]);
    zeichne(B, 20 + 4 * u + 50, ORANGE, ["A′", "B′", "C′"]);
    var Sd = [[1, 2], [0, 2], [0, 1]], Wd = [[0, 1, 2], [1, 0, 2], [2, 0, 1]], nm = ["a", "b", "c"], wn = ["α", "β", "γ"];
    var h = "<tr><th></th><th>△ABC</th><th>△A′B′C′</th><th>" + t("verh") + "</th></tr>";
    Sd.forEach(function(s, i){ var l1 = len(D[s[0]], D[s[1]]), l2 = len(B[s[0]], B[s[1]]);
      h += "<tr><td>" + t("seite") + " " + nm[i] + "</td><td>" + z(l1) + " cm</td><td>" + z(l2) + " cm</td><td>" + z(l2 / l1) + "</td></tr>"; });
    Wd.forEach(function(w, i){ h += "<tr><td>" + t("winkel") + " " + wn[i] + "</td><td>" + z(winkel(D[w[0]], D[w[1]], D[w[2]]), 1) + "°</td><td>" + z(winkel(B[w[0]], B[w[1]], B[w[2]]), 1) + "°</td><td>=</td></tr>"; });
    h += "<tr><td>" + t("flaeche") + "</td><td>" + z(flaeche(D)) + " cm²</td><td>" + z(flaeche(B)) + " cm²</td><td>" + z(S.k * S.k) + " = k²</td></tr>";
    $("tab").innerHTML = ""; $("satz").innerHTML = '<div class="tabwrap"><table class="wt">' + h + "</table></div>"; $("satz").hidden = false;
    $("merke").textContent = t("m_aehn");
  }

  // ---------- Strahlensätze ----------
  function strahl(){
    var svg = $("bild"); svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 360");
    var u = 34, Z = [40, 330], w1 = -8 * Math.PI / 180, w2 = -38 * Math.PI / 180;
    function P(w, d){ return [Z[0] + d * u * Math.cos(w), Z[1] + d * u * Math.sin(w)]; }
    var zb = S.za * 0.8, A1 = P(w1, S.za), A2 = P(w1, S.za * S.kf), B1 = P(w2, zb), B2 = P(w2, zb * S.kf);
    var ende = 16;
    [w1, w2].forEach(function(w){ var E = P(w, ende); svg.appendChild(el("line", { x1: Z[0], y1: Z[1], x2: E[0], y2: E[1], stroke: "#0b1e3f", "stroke-width": 2 })); });
    // Parallelen etwas verlängert
    function par(p, q, farbe){ var dx = q[0] - p[0], dy = q[1] - p[1]; svg.appendChild(el("line", { x1: p[0] - dx * 0.25, y1: p[1] - dy * 0.25, x2: q[0] + dx * 0.25, y2: q[1] + dy * 0.25, stroke: farbe, "stroke-width": 3 })); }
    par(A1, B1, BLAU); par(A2, B2, ORANGE);
    svg.appendChild(el("circle", { cx: Z[0], cy: Z[1], r: 5, fill: "#0b1e3f" })); txt(svg, Z[0] - 14, Z[1] + 6, "Z", "#0b1e3f");
    [[A1, "A", BLAU, 16], [A2, "A′", ORANGE, 16], [B1, "B", BLAU, -12], [B2, "B′", ORANGE, -12]].forEach(function(q){
      svg.appendChild(el("circle", { cx: q[0][0], cy: q[0][1], r: 5, fill: q[2] })); txt(svg, q[0][0] + (q[3] > 0 ? 4 : -16), q[0][1] + q[3] + (q[3] > 0 ? 6 : 0), q[1], q[2]); });
    var ZA = S.za, ZA2 = S.za * S.kf, ZB = zb, ZB2 = zb * S.kf, AB = len(A1, B1) / u, AB2 = len(A2, B2) / u;
    $("tab").innerHTML = "<tr><td>ZA = " + z(ZA) + " cm</td><td>ZA′ = " + z(ZA2) + " cm</td></tr><tr><td>ZB = " + z(ZB) + " cm</td><td>ZB′ = " + z(ZB2) + " cm</td></tr><tr><td>AB = " + z(AB, 1) + " cm</td><td>A′B′ = " + z(AB2, 1) + " cm</td></tr>";
    $("satz").innerHTML = "<p><b>" + t("s1") + "</b><br><bdi dir=\"ltr\">ZA′ : ZA = " + z(ZA2) + " : " + z(ZA) + " = " + z(S.kf) + " &nbsp;&nbsp; ZB′ : ZB = " + z(ZB2) + " : " + z(ZB) + " = " + z(S.kf) + "</bdi></p>" +
      "<p><b>" + t("s2") + "</b><br><bdi dir=\"ltr\">A′B′ : AB = " + z(AB2, 1) + " : " + z(AB, 1) + " = " + z(S.kf) + " = ZA′ : ZA</bdi></p><p class=\"muted\">" + t("achtung") + "</p>";
    $("satz").hidden = false;
    $("merke").textContent = t("m_strahl");
  }
  function regler(){
    var L = S.tab === "aehn" ? [["k", 0.5, 3, 0.25, "k"]] : [["za", 2, 5, 0.5, "za"], ["kf", 1.25, 2.75, 0.25, "kf"]];
    $("regler").innerHTML = L.map(function(r){ return '<label class="regler"><span>' + t(r[4]) + '</span><input type="range" data-r="' + r[0] + '" min="' + r[1] + '" max="' + r[2] + '" step="' + r[3] + '" value="' + S[r[0]] + '"><b data-w="' + r[0] + '">' + z(S[r[0]]) + (r[0] === "za" ? " cm" : "") + "</b></label>"; }).join("");
  }
  function zeichne(){ if(S.tab === "aehn") aehnlich(); else if(S.tab === "strahl") strahl(); }
  $("regler").addEventListener("input", function(e){ var k = e.target.getAttribute("data-r"); if(!k) return; S[k] = +e.target.value;
    var b = $("regler").querySelector('[data-w="' + k + '"]'); if(b) b.textContent = z(S[k]) + (k === "za" ? " cm" : ""); zeichne(); });

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  var DREI = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [4, 5, 7], [2, 3, 4]];
  function erzeugeA(){
    var typ = wahl(["s1", "s2", "s2r", "aehn", "fl", "baum", "mk", "mm", "mf"]), k = wahl([1.5, 2, 2.5, 3]);   // 19.12.2026: mk/mm/mf = Maßstab
    var A = { typ: typ, e: "cm" };
    if(typ === "s1"){ A.a = 2 * zuf(1, 3); A.a2 = A.a * k; A.b = zuf(2, 7); A.l = A.b * k; }
    else if(typ === "s2"){ A.a = 2 * zuf(1, 3); A.a2 = A.a * k; A.c = zuf(2, 6); A.l = A.c * k; }
    else if(typ === "s2r"){ A.a = zuf(2, 6); A.a2 = A.a * k; A.c = 2 * zuf(1, 3); A.c2 = A.c * k; A.l = A.a; }
    else if(typ === "aehn"){ var d = wahl(DREI); k = wahl([2, 3, 1.5]); A.s1 = d[0]; A.s2 = d[1]; A.s3 = d[2]; A.t1 = d[0] * k; A.k = k; A.l = d[2] * k; }
    else if(typ === "fl"){ A.f = wahl([6, 8, 10, 12, 15, 20]); A.k = wahl([2, 3, 1.5]); A.l = A.f * A.k * A.k; A.e = "cm²"; }
    else if(typ === "mk"){ A.M = wahl([25000, 50000, 100000]); A.c = wahl(A.M === 25000 ? [2, 3, 4, 5, 6, 8] : [2, 3, 4, 5, 6, 8, 2.5, 3.5]); A.cm = A.c * A.M; A.l = A.cm / 100000; A.e = "km"; }
    else if(typ === "mm"){ A.M = wahl([87, 160, 50, 100]); var mc = wahl([8, 10, 12, 15, 20, 24, 25]); A.Lcm = mc * A.M; A.L = A.Lcm / 100; A.l = mc; A.e = "cm"; }
    else if(typ === "mf"){ var P = wahl([[100, [6, 8, 12, 15, 20, 24]], [50, [20, 40, 60, 80]], [200, [3, 4, 5, 6]]]); A.M = P[0]; A.F = wahl(P[1]); A.MM = A.M * A.M; A.cm2 = A.F * A.MM; A.l = A.cm2 / 10000; A.e = "m²"; }
    else { A.h = wahl([1, 1.5, 2]); A.s = wahl([1, 1.5, 2, 2.5]); var m = wahl([4, 5, 6, 8]); A.s2 = A.s * m; A.l = A.h * m; A.e = "m"; }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.strahlensatz", topics: ["aehnlichkeit"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(X){ var alt = A; A = X; try { return (function(A){ return [t(A.typ === "aehn" || A.typ === "fl" || A.typ === "mk" || A.typ === "mm" || A.typ === "mf" ? "m_aehn" : "m_strahl"), MS_TASK.ohneErgebnis(t("l_" + A.typ, werte()))]; })(X); } finally { A = alt; } },   // loesText()/werte() lesen das äußere A
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return String(A.l); }
  }) : null;
  function checkA(A, ans){
    var v = lies(ans == null ? "" : ans);
    if(!isFinite(v)) return { ok: false, ungueltig: "leer" };
    return { ok: Math.abs(v - A.l) < 0.011 };
  }

  function werte(){ var v = {}; ["a", "a2", "b", "c", "c2", "s1", "s2", "s3", "t1", "k", "f", "h", "s", "l", "M", "cm", "L", "Lcm", "F", "MM", "cm2"].forEach(function(n){ if(A[n] != null) v[n] = z(A[n]); }); return v; }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = t("a_" + A.typ, werte());
    $("einheit").textContent = A.e;
    if(!fertig){ $("eingabe").value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; }
    else $("uLoes").textContent = t("l_" + A.typ, werte()) + " " + A.e;
    $("eingabe").disabled = $("pruefBtn").disabled = $("loesBtn").disabled = fertig;
    $("eingabe").setAttribute("aria-label", t("antwort")); $("eingabe").placeholder = t("antwort");
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: z(A.l) + " " + A.e }); zeigeAufgabe(); }
  function pruefe(){ if(fertig || !A) return;
    var r = checkA(A, $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok); }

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
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  window.MS_LANG = { apply: function(l){ if(SR[l]){ lang = l; alles(); } } };
  alles();
  var m = /(?:^|[?&])tab=(aehn|strahl|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
