// ============================================================
// signifikanz/app.js – Signifikanztest (einseitiger Binomialtest, 14.12.2026)
// Reiter „Test & Ablehnungsbereich“: n, p₀, α, Richtung einstellen; Histogramm von B(n; p₀) mit
// Ablehnungsbereich, tatsächlicher Irrtumswahrscheinlichkeit und Entscheidung für ein beobachtetes X.
// Reiter „Fehler 1. und 2. Art“: zweites Histogramm B(n; p₁), β = P(X ∉ A | p₁).
// Üben: Grenze k bestimmen, entscheiden, Fehler 1. Art, Fehler 2. Art (in %).
// Texte: signifikanz/texte.js (SG). Lehrplan-Thema „signifikanztest“ (Gymnasium 13).
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var lang = window.MS_CORE ? MS_CORE.sprache(SG) : "de";
  var S = { tab: "test", n: 50, p0: 0.3, alpha: 0.05, dir: "rechts", x: 21, p1: 0.45 };
  var LF = [0]; for(var i = 1; i <= 400; i++) LF[i] = LF[i - 1] + Math.log(i);
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (SG[lang] && SG[lang][k]) || SG.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function komma(){ return ["de", "es", "fr", "ru", "pt", "it"].indexOf(lang) >= 0; }
  function z(v, st){ var s = st != null ? Math.abs(v).toFixed(st) : String(Math.round(Math.abs(v) * 1000) / 1000); if(komma()) s = s.replace(".", ","); return (v < 0 ? "−" : "") + s; }
  function pz(p){ return z(p * 100, 1) + " %"; }
  function sep(){ return komma() ? "; " : ", "; }

  // ---------- Binomialverteilung und Ablehnungsbereich ----------
  function B(n, p){ var r = []; for(var k = 0; k <= n; k++) r[k] = p <= 0 ? (k ? 0 : 1) : p >= 1 ? (k === n ? 1 : 0) : Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p)); return r; }
  function summe(v, a, b){ var s = 0; for(var k = Math.max(0, a); k <= Math.min(v.length - 1, b); k++) s += v[k]; return s; }
  // liefert { k, von, bis, a (tatsächliche Irrtumswahrscheinlichkeit), nachbar } oder k = null, wenn A leer ist
  function ablehnung(n, p0, alpha, dir){
    var v = B(n, p0), k;
    if(dir === "rechts"){ for(k = 0; k <= n + 1; k++) if(summe(v, k, n) <= alpha + 1e-12) break;
      if(k > n) return { k: null }; return { k: k, von: k, bis: n, a: summe(v, k, n), nachbar: summe(v, k - 1, n) }; }
    for(k = n; k >= -1; k--) if(k < 0 || summe(v, 0, k) <= alpha + 1e-12) break;
    if(k < 0) return { k: null }; return { k: k, von: 0, bis: k, a: summe(v, 0, k), nachbar: summe(v, 0, k + 1) };
  }
  function Atxt(r, n){ if(r.k === null) return "A = { }"; return "A = {" + (r.von === r.bis ? r.von : r.von + sep() + (r.bis - r.von > 1 ? "…" + sep() : "") + r.bis) + "}"; }
  function Antxt(r, n){ if(r.k === null) return "Ā = {0" + sep() + "…" + sep() + n + "}"; var a = r.von === 0 ? r.bis + 1 : 0, b = r.von === 0 ? n : r.von - 1;
    return "Ā = {" + (a === b ? a : a + sep() + (b - a > 1 ? "…" + sep() : "") + b) + "}"; }
  function Pform(r){ return r.von === 0 ? "P(X ≤ " + r.bis + ")" : "P(X ≥ " + r.von + ")"; }
  function hyp(p0, dir){ return "H₀: p = " + z(p0) + "   H₁: p " + (dir === "rechts" ? ">" : "<") + " " + z(p0); }

  // ---------- Histogramm ----------
  function bereich(n, listen){ var a = n, b = 0;
    listen.forEach(function(v){ for(var k = 0; k <= n; k++) if(v[k] > 0.0008){ a = Math.min(a, k); b = Math.max(b, k); } });
    return [Math.max(0, a - 1), Math.min(n, b + 1)]; }
  function histo(svg, n, v, istMarkiert, farbeM, farbe, beob, ber){
    svg.innerHTML = ""; var W = 600, unten = 190, max = 0, k;
    ber = ber || bereich(n, [v]); var a = ber[0], b = ber[1];
    for(k = a; k <= b; k++) max = Math.max(max, v[k]);
    var bw = (W - 50) / (b - a + 1), sy = (unten - 20) / max, schritt = Math.max(1, Math.ceil((b - a + 1) / 14));
    svg.appendChild(el("line", { x1: 40, y1: unten, x2: W - 6, y2: unten, stroke: "#4a5b78", "stroke-width": 1.5 }));
    for(k = a; k <= b; k++){
      var x = 44 + (k - a) * bw, h = v[k] * sy;
      svg.appendChild(el("rect", { x: x + 1, y: unten - h, width: Math.max(1, bw - 2), height: h, fill: istMarkiert(k) ? farbeM : farbe, stroke: k === beob ? "#0b1e3f" : "none", "stroke-width": k === beob ? 3 : 0 }));
      if((k - a) % schritt === 0) svg.appendChild(el("text", { x: x + bw / 2, y: unten + 16, "text-anchor": "middle", "font-size": 12, fill: "#4a5b78" }, k));
    }
    var stufe = max > 0.2 ? 0.1 : max > 0.1 ? 0.05 : max > 0.04 ? 0.02 : 0.01;
    for(var y = stufe; y <= max + 1e-9; y += stufe){ svg.appendChild(el("line", { x1: 36, y1: unten - y * sy, x2: 40, y2: unten - y * sy, stroke: "#4a5b78" }));
      svg.appendChild(el("text", { x: 33, y: unten - y * sy + 4, "text-anchor": "end", "font-size": 11, fill: "#4a5b78" }, z(y))); }
    if(beob != null && beob >= a && beob <= b){ var bx = 44 + (beob - a) * bw + bw / 2; svg.appendChild(el("text", { x: bx, y: 14, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#0b1e3f" }, "X = " + beob));
      svg.appendChild(el("line", { x1: bx, y1: 18, x2: bx, y2: unten - v[beob] * sy - 3, stroke: "#0b1e3f", "stroke-dasharray": "3 3" })); }
  }
  function erkl(){
    $("p_test").hidden = S.tab !== "test"; $("p_fehler").hidden = S.tab !== "fehler";
    var r = ablehnung(S.n, S.p0, S.alpha, S.dir), inA = function(k){ return r.k !== null && k >= r.von && k <= r.bis; };
    $("v_n").textContent = S.n; $("xR").max = S.n; if(S.x > S.n){ S.x = S.n; $("xR").value = S.n; }
    $("hyp").textContent = hyp(S.p0, S.dir);
    var info = "<b>" + t("A") + ":</b> " + Atxt(r, S.n) + "<br><b>" + t("An") + ":</b> " + Antxt(r, S.n) +
      (r.k !== null ? "<br><b>" + t("tats") + ":</b> " + Pform(r) + " = " + pz(r.a) + " ≤ " + pz(S.alpha) : "");
    if(S.tab === "test"){
      histo($("hist0"), S.n, B(S.n, S.p0), inA, "#dc2626", "#93b4f0", S.x);
      $("v_x").textContent = S.x; $("tInfo").innerHTML = info;
      var ab = inA(S.x); $("entsch").className = "entsch " + (ab ? "ab" : "nab"); $("entsch").textContent = t(ab ? "abl" : "nabl");
    } else {
      var v0 = B(S.n, S.p0), v1 = B(S.n, S.p1), beta = r.k === null ? 1 : 1 - summe(v1, r.von, r.bis), ber = bereich(S.n, [v0, v1]);
      histo($("histA"), S.n, v0, inA, "#dc2626", "#93b4f0", null, ber);
      histo($("histB"), S.n, v1, function(k){ return !inA(k); }, "#d97706", "#cbd5e1", null, ber);
      $("v_p1").textContent = z(S.p1);
      $("fInfoA").innerHTML = "B(" + S.n + "; " + z(S.p0) + "): " + t("f1") + " <b>α′ = " + (r.k === null ? "0" : pz(r.a)) + "</b>";
      $("fInfoB").innerHTML = "B(" + S.n + "; " + z(S.p1) + "): " + t("f2") + " <b>β = " + pz(beta) + "</b>";
      $("fA").innerHTML = info;
    }
    $("merke").textContent = t(S.tab === "test" ? "m_test" : "m_fehler");
  }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function erzeugeA(){
    var g, r; do { g = { n: wahl([20, 25, 30, 40, 50, 80, 100]), p0: wahl([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]), alpha: wahl([0.05, 0.05, 0.1, 0.01]), dir: wahl(["links", "rechts"]) };
      r = ablehnung(g.n, g.p0, g.alpha, g.dir); } while(r.k === null || r.k === 0 || r.k === g.n);
    var A = { g: g, r: r, typ: wahl(["k", "k", "ent", "f1", "f2"]) };
    A.setup = "n = " + g.n + "   " + hyp(g.p0, g.dir) + "   α = " + z(g.alpha * 100) + " %";
    var gr = g.dir === "rechts" ? "P(X ≥ " + (r.k - 1) + ")" : "P(X ≤ " + (r.k + 1) + ")";
    var begr = Pform(r) + " = " + pz(r.a) + " ≤ " + pz(g.alpha) + ";  " + gr + " = " + pz(r.nachbar) + " > " + pz(g.alpha);
    if(A.typ === "k"){ A.frage = t("a_k"); A.zusatz = g.dir === "rechts" ? "A = {k" + sep() + "…" + sep() + g.n + "}" : "A = {0" + sep() + "…" + sep() + "k}"; A.l = r.k; A.soll = "k = " + r.k; A.weg = Atxt(r, g.n) + "   " + begr; }
    else if(A.typ === "ent"){ A.x = Math.max(0, Math.min(g.n, r.k + zuf(-3, 3))); A.frage = t("a_ent", { x: A.x }); A.zusatz = Atxt(r, g.n);
      A.l = A.x >= r.von && A.x <= r.bis; A.soll = t(A.l ? "knopf_abl" : "knopf_nabl"); A.weg = t(A.l ? "abl" : "nabl"); }
    else if(A.typ === "f1"){ A.frage = t("a_f1"); A.zusatz = Atxt(r, g.n); A.l = r.a * 100; A.soll = pz(r.a); A.weg = "α′ = " + Pform(r) + " = " + pz(r.a) + " (p = " + z(g.p0) + ")"; }
    else { var d = wahl([0.1, 0.15, 0.2]), p1 = Math.round((g.dir === "rechts" ? g.p0 + d : g.p0 - d) * 100) / 100; A.p1 = p1;
      var beta = 1 - summe(B(g.n, p1), r.von, r.bis); A.frage = t("a_f2", { p1: z(p1) }); A.zusatz = Atxt(r, g.n); A.l = beta * 100; A.soll = pz(beta);
      A.weg = "β = P(X ∈ Ā) = " + (r.von === 0 ? "P(X ≥ " + (r.bis + 1) + ")" : "P(X ≤ " + (r.von - 1) + ")") + " = " + pz(beta) + " (p = " + z(p1) + ")"; }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.signifikanztest", topics: ["signifikanztest"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(A){
      var L = [t(A.typ === "f2" ? "m_fehler" : "m_test")];
      if(A.typ === "k") L.push(A.g.dir === "rechts" ? "P(X ≥ k) ≤ α" : "P(X ≤ k) ≤ α");
      else if(A.typ !== "ent") L.push(A.weg.split(A.soll).join("?"));
      return L; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return A.typ === "ent" ? (A.l ? "abl" : "nabl") : A.typ === "k" ? String(A.l) : String(Math.round(A.l * 10) / 10); }
  }) : null;
  function checkA(A, ans){
    if(A.typ === "ent") return ans === "abl" || ans === "nabl" ? { ok: (ans === "abl") === A.l } : { ok: false, ungueltig: "leer" };
    var roh = String(ans == null ? "" : ans).trim().replace(/[−–]/g, "-").replace(/%|k\s*=|α′?\s*=|β\s*=/gi, "").trim().replace(",", ".");
    if(!roh) return { ok: false, ungueltig: "leer" };
    var v = Number(roh); if(!isFinite(v)) return { ok: false, ungueltig: "leer" };
    return { ok: A.typ === "k" ? v === A.l : Math.abs(v - Math.round(A.l * 10) / 10) < 0.051 };
  }

  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = A.frage; $("uSetup").textContent = A.setup; $("uZusatz").textContent = A.zusatz;
    var ent = A.typ === "ent";
    $("eingZeile").hidden = ent; $("entZeile").hidden = !ent;
    $("ablBtn").textContent = t("knopf_abl"); $("nablBtn").textContent = t("knopf_nabl");
    var e = $("eingabe"); e.placeholder = A.typ === "k" ? "k" : "%"; e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; }
    else $("uLoes").textContent = A.weg;
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = $("ablBtn").disabled = $("nablBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: A.soll }); zeigeAufgabe(); }
  function pruefe(){
    if(fertig || !A || A.typ === "ent") return;
    var r = checkA(A, $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter, Regler ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("nL").textContent = t("n"); $("p0L").textContent = t("p0"); $("aL").textContent = t("alpha"); $("dL").textContent = t("richtung"); $("xL").textContent = t("beob"); $("p1L").textContent = t("p1") + " =";
    $("p0S").innerHTML = [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9].map(function(p){ return '<option value="' + p + '"' + (p === S.p0 ? " selected" : "") + ">" + z(p) + "</option>"; }).join("");
    $("aS").innerHTML = [0.01, 0.05, 0.1].map(function(a){ return '<option value="' + a + '"' + (a === S.alpha ? " selected" : "") + ">" + z(a * 100) + " %</option>"; }).join("");
    $("dS").innerHTML = ["links", "rechts"].map(function(d){ return '<option value="' + d + '"' + (d === S.dir ? " selected" : "") + ">" + t(d) + "</option>"; }).join("");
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
  $("nR").value = S.n; $("xR").value = S.x; $("p1R").value = S.p1;
  $("nR").addEventListener("input", function(){ S.n = +this.value; erkl(); });
  $("xR").addEventListener("input", function(){ S.x = +this.value; erkl(); });
  $("p1R").addEventListener("input", function(){ S.p1 = +this.value; erkl(); });
  $("p0S").addEventListener("change", function(){ S.p0 = +this.value; erkl(); });
  $("aS").addEventListener("change", function(){ S.alpha = +this.value; erkl(); });
  $("dS").addEventListener("change", function(){ S.dir = this.value; erkl(); });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("ablBtn").addEventListener("click", function(){ if(!fertig && A) ende(A.l === true); });
  $("nablBtn").addEventListener("click", function(){ if(!fertig && A) ende(A.l === false); });
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  window.MS_LANG = { apply: function(l){ if(SG[l]){ lang = l; alles(); } } };
  window.MS_SG_TEST = { ablehnung: ablehnung, B: B, summe: summe };
  alles();
  var m = /(?:^|[?&])tab=(test|fehler|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
