// ============================================================
// daten/app.js – Daten & Diagramme (14.12.2026)
// Reiter „Diagramme“: dieselben Daten als Säulen-, Balken-, Kreis- und Streifendiagramm,
//   Tabelle zum Ändern, Rechnung Anteil · 360° bzw. · 100 %.
// Reiter „Kenngrößen“: Mittelwert, Median, Modalwert, Spannweite mit Rechenweg und
//   Punktdiagramm; Ausreißer-Versuch (Mittelwert springt, Median kaum).
// Reiter „Üben“: 7 Aufgabentypen (Ablesen, Winkel, Prozent, Mittelwert, Median, Spannweite, Modalwert).
// Texte: daten/texte.js (DD), Sprache aus dem Startmenü (MS_LANG). Lehrplan: Thema „daten“.
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var FARBEN = ["#1E6FE8", "#F59E0B", "#16A34A", "#DB2777", "#7C3AED", "#0891B2"];
  var SETS = { obst: [8, 5, 7, 4, 2], weg: [9, 6, 5, 3, 1], tier: [6, 7, 3, 2, 6], sport: [9, 4, 3, 5, 3] };
  var KENN = { k_noten: [2, 3, 1, 4, 2, 3, 2, 5, 3, 2], k_weit: [3.2, 2.8, 3.5, 3.1, 2.9, 3.3], k_temp: [-2, 1, 3, 0, -1, 4, 2] };
  var lang = window.MS_CORE ? MS_CORE.sprache(DD) : "de";
  var D = { set: "obst", werte: SETS.obst.slice(), namen: null, art: "saeule" };
  var K = { bsp: "k_noten", aus: false };

  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (DD[lang] && DD[lang][k]) || DD.de[k] || k; if(v && typeof s === "string") for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function komma(){ return !(lang === "en" || lang === "zh" || lang === "ja" || lang === "ar"); }
  function z(v, d){ d = d == null ? 2 : d; var r = Math.round(v * Math.pow(10, d)) / Math.pow(10, d), s = String(r);
    if(s.indexOf("e") >= 0) s = r.toFixed(d); s = s.replace("-", "−"); return komma() ? s.replace(".", ",") : s; }
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }
  function lies(s){ s = String(s).trim().replace(/[−–]/g, "-").replace(/\s/g, "").replace(/°|%/g, "").replace(/,/g, ".");
    var m = /^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s); if(m && +m[3]) return (m[1] ? -1 : 1) * m[2] / m[3];
    return s === "" ? NaN : Number(s); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function namen(){ return D.namen || t(D.set).slice(); }

  // ---------- Kenngrößen ----------
  function sortiert(L){ return L.slice().sort(function(a, b){ return a - b; }); }
  function summe(L){ return L.reduce(function(s, x){ return s + x; }, 0); }
  function mittel(L){ return summe(L) / L.length; }
  function median(L){ var s = sortiert(L), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function modal(L){ var h = {}, best = null, max = 0, gleich = false;
    L.forEach(function(x){ h[x] = (h[x] || 0) + 1; });
    Object.keys(h).forEach(function(k){ if(h[k] > max){ max = h[k]; best = +k; gleich = false; } else if(h[k] === max) gleich = true; });
    return max < 2 || gleich ? null : { w: best, h: max }; }

  // ---------- Diagramme (SVG) ----------
  function schritt(max){ var r = max / 6, p = Math.pow(10, Math.floor(Math.log10(Math.max(r, 1e-9)))), q = r / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p; }
  function saeulen(svg, N, W, opt){
    opt = opt || {}; svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 330");
    var max = Math.max.apply(null, W.concat([1])), st = opt.einer ? 1 : schritt(max), top = Math.ceil(max / st) * st || 1;
    var x0 = 50, y0 = 270, h = 240, w = 530, bw = w / N.length;
    for(var v = 0; v <= top + 1e-9; v += st){ var y = y0 - v / top * h;
      svg.appendChild(el("line", { x1: x0, y1: y, x2: x0 + w, y2: y, stroke: v ? "#d5ddea" : "#4a5b78", "stroke-width": v ? 1 : 2 }));
      svg.appendChild(el("text", { x: x0 - 8, y: y + 5, "text-anchor": "end", "font-size": 14, fill: "#4a5b78" }, z(v))); }
    N.forEach(function(n, i){ var hh = W[i] / top * h, x = x0 + i * bw + bw * 0.18;
      svg.appendChild(el("rect", { x: x, y: y0 - hh, width: bw * 0.64, height: Math.max(hh, 0), rx: 6, fill: FARBEN[i % 6] }));
      if(!opt.ohneWerte) svg.appendChild(el("text", { x: x + bw * 0.32, y: y0 - hh - 7, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#0b1e3f" }, z(W[i])));
      svg.appendChild(el("text", { x: x + bw * 0.32, y: y0 + 24, "text-anchor": "middle", "font-size": 15, fill: "#0b1e3f" }, n)); });
  }
  function balken(svg, N, W){
    svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 " + (40 + N.length * 52));
    var max = Math.max.apply(null, W.concat([1])), x0 = 150, w = 400;
    N.forEach(function(n, i){ var y = 20 + i * 52, b = W[i] / max * w;
      svg.appendChild(el("text", { x: x0 - 10, y: y + 26, "text-anchor": "end", "font-size": 15, fill: "#0b1e3f" }, n));
      svg.appendChild(el("rect", { x: x0, y: y + 6, width: Math.max(b, 0), height: 30, rx: 6, fill: FARBEN[i % 6] }));
      svg.appendChild(el("text", { x: x0 + b + 8, y: y + 27, "font-size": 16, "font-weight": 700, fill: "#0b1e3f" }, z(W[i]))); });
    svg.appendChild(el("line", { x1: x0, y1: 14, x2: x0, y2: 26 + N.length * 52, stroke: "#4a5b78", "stroke-width": 2 }));
  }
  function kreis(svg, N, W){
    svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 330");
    var n = summe(W) || 1, cx = 165, cy = 165, r = 145, a = -Math.PI / 2;
    W.forEach(function(v, i){ var w = v / n * 2 * Math.PI; if(v <= 0) return;
      var x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a), x2 = cx + r * Math.cos(a + w), y2 = cy + r * Math.sin(a + w);
      var d = v === n ? "M " + (cx - r) + " " + cy + " a " + r + " " + r + " 0 1 0 " + 2 * r + " 0 a " + r + " " + r + " 0 1 0 " + (-2 * r) + " 0"
        : "M " + cx + " " + cy + " L " + x1 + " " + y1 + " A " + r + " " + r + " 0 " + (w > Math.PI ? 1 : 0) + " 1 " + x2 + " " + y2 + " Z";
      svg.appendChild(el("path", { d: d, fill: FARBEN[i % 6], stroke: "#fff", "stroke-width": 2 }));
      if(w > 0.32){ var m = a + w / 2; svg.appendChild(el("text", { x: cx + r * 0.62 * Math.cos(m), y: cy + r * 0.62 * Math.sin(m) + 6, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#fff" }, z(v / n * 360, 1) + "°")); }
      a += w; });
    N.forEach(function(nm, i){ var y = 40 + i * 50;
      svg.appendChild(el("rect", { x: 345, y: y, width: 22, height: 22, rx: 5, fill: FARBEN[i % 6] }));
      svg.appendChild(el("text", { x: 377, y: y + 17, "font-size": 15, fill: "#0b1e3f" }, nm + ": " + z(W[i] / n * 100, 1) + " %")); });
  }
  function streifen(svg, N, W){
    svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 600 " + (120 + Math.ceil(N.length / 3) * 34));
    var n = summe(W) || 1, x = 20, L = 560;
    W.forEach(function(v, i){ var b = v / n * L; if(v <= 0) return;
      svg.appendChild(el("rect", { x: x, y: 20, width: b, height: 60, fill: FARBEN[i % 6], stroke: "#fff", "stroke-width": 2 }));
      if(b > 44) svg.appendChild(el("text", { x: x + b / 2, y: 56, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#fff" }, z(v / n * 100, 1) + " %"));
      x += b; });
    for(var p = 0; p <= 100; p += 10){ var xx = 20 + p / 100 * L;
      svg.appendChild(el("line", { x1: xx, y1: 82, x2: xx, y2: p % 50 ? 88 : 94, stroke: "#4a5b78" }));
      if(p % 50 === 0) svg.appendChild(el("text", { x: xx, y: 108, "text-anchor": "middle", "font-size": 13, fill: "#4a5b78" }, p + " %")); }
    N.forEach(function(nm, i){ var col = i % 3, row = Math.floor(i / 3), xx = 20 + col * 190, y = 122 + row * 34;
      svg.appendChild(el("rect", { x: xx, y: y, width: 18, height: 18, rx: 4, fill: FARBEN[i % 6] }));
      svg.appendChild(el("text", { x: xx + 26, y: y + 15, "font-size": 15, fill: "#0b1e3f" }, nm)); });
  }

  // ---------- Reiter „Diagramme“ ----------
  function diagramm(){
    var N = namen(), W = D.werte, svg = $("dia");
    ({ saeule: saeulen, balken: balken, kreis: kreis, streifen: streifen })[D.art](svg, N, W);
    svg.setAttribute("aria-label", t(D.art));
    $("merke").textContent = t("m_" + D.art);
    var n = summe(W);
    var h = "<tr><th>" + esc(t("kat")) + "</th><th>" + esc(t("anzahl")) + "</th><th>" + esc(t("anteil")) + "</th>" + (D.art === "kreis" ? "<th>" + esc(t("winkel")) + "</th>" : "") + "</tr>";
    N.forEach(function(nm, i){ h += '<tr><td><input class="name" data-i="' + i + '" value="' + esc(nm) + '" maxlength="18" aria-label="' + esc(t("kat")) + '"></td>' +
      '<td><input class="zahl" type="number" min="0" max="999" data-w="' + i + '" value="' + W[i] + '" aria-label="' + esc(t("anzahl")) + '"></td>' +
      "<td>" + bdi(W[i] + "/" + n) + " = " + bdi(z(n ? W[i] / n * 100 : 0, 1) + " %") + "</td>" + (D.art === "kreis" ? "<td>" + bdi(z(n ? W[i] / n * 360 : 0, 1) + "°") + "</td>" : "") + "</tr>"; });
    h += "<tr class=\"summe\"><td>" + esc(t("summe")) + "</td><td>" + bdi(String(n)) + "</td><td>" + bdi("100 %") + "</td>" + (D.art === "kreis" ? "<td>" + bdi("360°") + "</td>" : "") + "</tr>";
    $("tab").innerHTML = h;
    var r = $("rechnung"); r.innerHTML = "";
    if(D.art === "kreis" || D.art === "streifen") N.forEach(function(nm, i){ var p = document.createElement("div");
      p.innerHTML = esc(t(D.art === "kreis" ? "r_kreis" : "r_streifen", { k: nm, a: W[i], n: n, w: z(n ? W[i] / n * 360 : 0, 1), p: z(n ? W[i] / n * 100 : 0, 1) })); r.appendChild(p); });
  }
  function tabEingabe(e){
    var i = e.target.getAttribute("data-w"), j = e.target.getAttribute("data-i");
    if(i != null){ var v = Math.max(0, Math.min(999, Math.round(+e.target.value || 0))); D.werte[+i] = v; }
    if(j != null){ D.namen = namen(); D.namen[+j] = e.target.value; }
    var fokus = e.target.getAttribute("data-w") != null ? "[data-w=\"" + i + "\"]" : "[data-i=\"" + j + "\"]", pos = e.target.selectionStart;
    diagramm();
    var f = $("tab").querySelector(fokus); if(f){ f.focus(); try { if(pos != null) f.setSelectionRange(pos, pos); } catch(x){} }
  }

  // ---------- Reiter „Kenngrößen“ ----------
  function kennZahlen(){ return $("zahlen").value.split(/[;\s]+/).map(function(s){ return lies(s); }).filter(function(v){ return isFinite(v); }); }
  function punktdiagramm(L){
    var svg = $("punkte"), s = sortiert(L), lo = s[0], hi = s[s.length - 1], sp = hi - lo || 1;
    svg.innerHTML = ""; var x0 = 40, w = 520, sx = function(v){ return x0 + (v - lo) / sp * w; };
    svg.appendChild(el("line", { x1: x0 - 10, y1: 120, x2: x0 + w + 10, y2: 120, stroke: "#4a5b78", "stroke-width": 2 }));
    var st = schritt(sp); for(var v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st){ svg.appendChild(el("line", { x1: sx(v), y1: 115, x2: sx(v), y2: 125, stroke: "#4a5b78" })); svg.appendChild(el("text", { x: sx(v), y: 144, "text-anchor": "middle", "font-size": 13, fill: "#4a5b78" }, z(v))); }
    var stapel = {}; s.forEach(function(v){ var k = String(v); stapel[k] = (stapel[k] || 0) + 1; svg.appendChild(el("circle", { cx: sx(v), cy: 120 - stapel[k] * 16, r: 7, fill: "#1E6FE8" })); });
    var mi = mittel(L), me = median(L);
    svg.appendChild(el("line", { x1: sx(mi), y1: 14, x2: sx(mi), y2: 122, stroke: "#16A34A", "stroke-width": 3, "stroke-dasharray": "6 4" }));
    svg.appendChild(el("text", { x: sx(mi), y: 11, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#15803d" }, "x̄ = " + z(mi)));
    svg.appendChild(el("line", { x1: sx(me), y1: 26, x2: sx(me), y2: 122, stroke: "#EA580C", "stroke-width": 3 }));
    svg.appendChild(el("text", { x: sx(me), y: 160, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#c2410c" }, t("median").split(" (")[0] + " = " + z(me)));
  }
  function kenngroessen(){
    var L = kennZahlen(), out = $("kennErg");
    if(L.length < 2){ out.innerHTML = '<p class="meldung schlecht">' + esc(t("zuWenig")) + "</p>"; $("punkte").innerHTML = ""; return; }
    var s = sortiert(L), n = L.length, mi = mittel(L), me = median(L), mo = modal(L);
    var i = n % 2 ? (n + 1) / 2 : n / 2, j = n / 2 + 1;
    var chips = s.map(function(v, k){ var mitte = n % 2 ? k === i - 1 : (k === i - 1 || k === j - 1); return '<span class="chip' + (mitte ? " mitte" : "") + '">' + bdi(z(v)) + "</span>"; }).join("");
    out.innerHTML =
      "<h3>" + esc(t("sortiert")) + '</h3><p class="chips">' + chips + '</p><p class="muted">' + esc(t("anzahlW", { n: n })) + "</p>" +
      '<div class="kenn"><div class="kk"><h3>' + esc(t("mittel")) + '</h3><p class="muted">' + esc(t("mittelR")) + "</p><p>" +
        bdi("(" + L.map(function(v){ return v < 0 ? "(" + z(v) + ")" : z(v); }).join(" + ") + ") : " + n + " = " + z(summe(L)) + " : " + n + " = <b>" + z(mi) + "</b>") + "</p></div>" +
      '<div class="kk"><h3>' + esc(t("median")) + '</h3><p class="muted">' + esc(t(n % 2 ? "medianU" : "medianG", { n: n, i: i, j: j })) + "</p><p>" +
        bdi(n % 2 ? "<b>" + z(me) + "</b>" : "(" + z(s[i - 1]) + " + " + z(s[j - 1]) + ") : 2 = <b>" + z(me) + "</b>") + "</p></div>" +
      '<div class="kk"><h3>' + esc(t("modal")) + "</h3><p>" + (mo ? t("modalR", { m: "<b>" + bdi(z(mo.w)) + "</b>", h: mo.h }) : esc(t("keinModal"))) + "</p></div>" +
      '<div class="kk"><h3>' + esc(t("spann")) + '</h3><p class="muted">' + esc(t("spannR")) + "</p><p>" + bdi(z(s[n - 1]) + " − " + (s[0] < 0 ? "(" + z(s[0]) + ")" : z(s[0])) + " = <b>" + z(s[n - 1] - s[0]) + "</b>") + "</p></div></div>";
    punktdiagramm(L);
  }
  function kennBeispiel(){ K.aus = false; $("zahlen").value = KENN[K.bsp].map(function(v){ return z(v); }).join("; "); $("ausBtn").textContent = t("ausreisserBtn"); kenngroessen(); }

  // ---------- Reiter „Üben“ ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  var TYPEN = ["lesen", "winkel", "prozent", "mittel", "median", "spann", "modal"];
  function liste(n, lo, hi){ var L = []; for(var k = 0; k < n; k++) L.push(zuf(lo, hi)); return L; }
  function erzeugeA(){
    var typ = wahl(TYPEN), set = wahl(Object.keys(SETS)), a, n, L;
    var A = { typ: typ, einheit: "", set: set, ki: zuf(0, 4) };
    if(typ === "lesen"){ var W = liste(5, 1, 10); A.W = W; A.l = W[A.ki]; }
    else if(typ === "winkel"){ n = wahl([12, 18, 20, 24, 30, 36, 40]); a = zuf(1, n - 1); while(a * 360 % n) a = zuf(1, n - 1); A.a = a; A.n = n; A.l = a * 360 / n; A.einheit = "°"; }
    else if(typ === "prozent"){ n = wahl([10, 20, 25, 40, 50]); a = zuf(1, n - 1); while(a * 100 % n) a = zuf(1, n - 1); A.a = a; A.n = n; A.l = a * 100 / n; A.einheit = "%"; }
    else {
      n = zuf(5, 8); L = liste(n, 1, 20);
      if(typ === "mittel"){ var rest = summe(L) % n; L[n - 1] -= rest; if(L[n - 1] < 1) L[n - 1] += n; A.l = mittel(L); }
      if(typ === "median"){ A.l = median(L); }
      if(typ === "spann"){ var s = sortiert(L); A.l = s[n - 1] - s[0]; }
      if(typ === "modal"){ var w = zuf(1, 20), m = zuf(2, 3); L = L.filter(function(x){ return x !== w; }).slice(0, n - m); for(var q = 0; q < m; q++) L.splice(zuf(0, L.length), 0, w);
        var hh = {}; L.forEach(function(x){ hh[x] = (hh[x] || 0) + 1; }); for(var key in hh) if(+key !== w && hh[key] >= m){ L[L.indexOf(+key)] = 21 + zuf(0, 9); }
        A.l = w; A.m = m; }
      A.L = L;
    }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }
  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js) ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.daten", topics: ["daten"], levels: [1],
    generate: function(seed){ return MS_TASK.mitSeed(seed, erzeugeA); },
    hints: function(X){ var alt = A; A = X; try { return (function(A){ return [loesText().split(z(A.l)).join("?")]; })(X); } finally { A = alt; } },   // loesText()/werte() lesen das äußere A
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return String(A.l); }
  }) : null;
  function checkA(A, ans){ var v = lies(ans == null ? "" : ans); if(!isFinite(v)) return { ok: false, ungueltig: "leer" }; return { ok: Math.abs(v - A.l) < 0.011 }; }

  // Lösungsweg in der aktuellen Sprache (auch nach Sprachwechsel)
  function loesText(){
    var N = t(A.set), k = N[A.ki], s;
    switch(A.typ){
      case "lesen": return t("l_lesen", { k: k, a: A.l });
      case "winkel": return t("l_winkel", { a: A.a, n: A.n, w: z(A.l) });
      case "prozent": return t("l_prozent", { a: A.a, n: A.n, p: z(A.l) });
      case "mittel": return t("l_mittel", { s: A.L.join(" + "), n: A.L.length, m: z(A.l) });
      case "median": return t("l_median", { z: sortiert(A.L).join("; "), m: z(A.l) });
      case "spann": s = sortiert(A.L); return t("l_spann", { max: s[s.length - 1], min: s[0], s: A.l });
      default: return t("modalR", { m: A.l, h: A.m });
    }
  }
  function zeigeAufgabe(){
    if(!A) return;
    var p = $("auftrag"), svg = $("uDia"), N = t(A.set), k = N[A.ki];
    if(A.typ === "lesen"){ p.textContent = t("a_lesen", { k: k }); svg.hidden = false; saeulen(svg, N, A.W, { einer: true, ohneWerte: true }); }
    else { svg.hidden = true;
      if(A.typ === "winkel" || A.typ === "prozent") p.textContent = t(A.typ === "winkel" ? "a_winkel" : "a_prozent", { a: A.a, n: A.n, k: k });
      else p.innerHTML = esc(t("a_" + A.typ)) + " " + bdi("<b>" + A.L.join("; ") + "</b>"); }
    $("einheit").textContent = A.einheit;
    var e = $("eingabe"); if(!fertig){ e.value = ""; e.disabled = false; }
    if(!fertig){ $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; } else $("uLoes").textContent = loesText();
    $("pruefBtn").disabled = fertig; $("loesBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function pruefe(){
    if(fertig || !A) return;
    var r = checkA(A, $("eingabe").value), m = $("meldung");
    if(r.ungueltig){ m.className = "meldung"; m.textContent = t(r.ungueltig); return; }
    var ok = r.ok; if(TASK && A.__t) MS_TASK.melde(A, ok);
    fertig = true; anzahl++; if(ok) richtig++;
    m.className = "meldung " + (ok ? "gut" : "schlecht");
    m.textContent = ok ? t("richtig") : t("falsch", { l: z(A.l) + (A.einheit ? " " + A.einheit : "") });
    $("uLoes").textContent = loesText(); $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function loesungZeigen(){
    if(fertig || !A) return;
    if(TASK && A.__t) MS_TASK.melde(A, false, { shown: true });
    fertig = true; anzahl++;
    var m = $("meldung"); m.className = "meldung schlecht"; m.textContent = t("falsch", { l: z(A.l) + (A.einheit ? " " + A.einheit : "") });
    $("uLoes").textContent = loesText(); $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }

  // ---------- Sprache, Reiter, Start ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel");
    $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("tBsp").textContent = t("bsp"); $("tArt").textContent = t("art"); $("tTab").textContent = t("tabH");
    var sel = $("setWahl"); sel.innerHTML = Object.keys(SETS).map(function(k){ return '<option value="' + k + '"' + (k === D.set ? " selected" : "") + ">" + esc(t("s_" + k)) + "</option>"; }).join("");
    document.querySelectorAll("#artWahl button").forEach(function(b){ b.textContent = t(b.dataset.art); b.setAttribute("aria-pressed", b.dataset.art === D.art ? "true" : "false"); });
    $("tKenn").textContent = t("kennH"); $("kennHinweis").textContent = t("kennHinweis"); $("tKBsp").textContent = t("bsp");
    var ks = $("kennWahl"); ks.innerHTML = Object.keys(KENN).map(function(k){ return '<option value="' + k + '"' + (k === K.bsp ? " selected" : "") + ">" + esc(t(k)) + "</option>"; }).join("");
    $("ausHinweis").textContent = t("ausreisser"); $("ausBtn").textContent = K.aus ? t("zurueck") : t("ausreisserBtn");
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter");
    $("eingabe").setAttribute("aria-label", t("antwort")); $("eingabe").placeholder = t("antwort");
    diagramm();
    if(!$("zahlen").value) kennBeispiel(); else kenngroessen();
    zeigeAufgabe();
  }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    ["dia", "kenn", "ueben"].forEach(function(x){ $("s_" + x).hidden = x !== k; });
    if(k === "ueben" && !A) neueAufgabe();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("setWahl").addEventListener("change", function(){ D.set = this.value; D.werte = SETS[D.set].slice(); D.namen = null; diagramm(); });
  document.querySelectorAll("#artWahl button").forEach(function(b){ b.addEventListener("click", function(){ D.art = b.dataset.art;
    document.querySelectorAll("#artWahl button").forEach(function(c){ c.setAttribute("aria-pressed", c === b ? "true" : "false"); }); diagramm(); }); });
  $("tab").addEventListener("input", tabEingabe);
  $("zahlen").addEventListener("input", function(){ kenngroessen(); });
  $("kennWahl").addEventListener("change", function(){ K.bsp = this.value; kennBeispiel(); });
  $("ausBtn").addEventListener("click", function(){
    if(K.aus){ kennBeispiel(); return; }
    var L = kennZahlen(); if(L.length < 2) return; var s = sortiert(L), aus = s[s.length - 1] + Math.max(10, Math.round((s[s.length - 1] - s[0]) * 4));
    $("zahlen").value += "; " + z(aus); K.aus = true; this.textContent = t("zurueck"); kenngroessen(); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("loesBtn").addEventListener("click", loesungZeigen);
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });

  window.MS_LANG = { apply: function(l){ if(DD[l]){ lang = l; alles(); } } };
  alles();
  if(/(^|[?&])tab=ueben\b/.test(location.search)) zeigeTab("ueben");
})();
