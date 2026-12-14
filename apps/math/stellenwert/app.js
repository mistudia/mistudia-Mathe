// ============================================================
// stellenwert/app.js – Große Zahlen & Stellenwert (14.12.2026)
// Stellenwerttafel bis 999 999 999 999 mit Zerlegung, Runden mit Zahlenstrahl,
// römische Zahlen (beide Richtungen, mit Zerlegung) und Zweiersystem (Stellenwerte 2^k).
// Üben: Stellenwert einer Ziffer, Runden, römisch ↔ dezimal, binär ↔ dezimal.
// Texte: stellenwert/texte.js (SW). Lehrplan-Thema „zahlen-stellenwert“.
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var lang = window.MS_CORE ? MS_CORE.sprache(SW) : "de";
  var S = { tab: "tafel", zahl: 3754210908, rz: 4738256, rs: 2, rom: 2026, bin: 45 };
  var ROEM = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (SW[lang] && SW[lang][k]) || SW.de[k] || k; if(v && typeof s === "string") for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function g(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }   // Dreiergruppen mit schmalem Leerzeichen
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }
  function ganz(s){ s = String(s).replace(/[\s.,'  ]/g, ""); return /^\d+$/.test(s) ? Number(s) : NaN; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function roemisch(n){ var r = "", teile = []; ROEM.forEach(function(p){ while(n >= p[0]){ r += p[1]; teile.push(p[1] + " = " + p[0]); n -= p[0]; } }); return { r: r, teile: teile }; }
  function ausRoem(s){ s = String(s).toUpperCase().replace(/\s/g, ""); if(!/^[MDCLXVI]+$/.test(s)) return NaN;
    var W = { M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1 }, n = 0;
    for(var i = 0; i < s.length; i++){ var a = W[s[i]], b = W[s[i + 1]] || 0; n += a < b ? -a : a; }
    return n > 0 && n < 4000 && roemisch(n).r === s ? n : NaN; }

  // ---------- Stellenwerttafel ----------
  function tafel(){
    var n = Math.max(0, Math.min(999999999999, Math.floor(S.zahl))), d = String(n).padStart(12, "0"), gr = t("gruppen"), hze = t("hze");
    var h = "<tr>" + gr.map(function(x){ return '<th colspan="3">' + esc(x) + "</th>"; }).join("") + "</tr><tr>" + gr.map(function(){ return hze.map(function(x){ return "<th>" + esc(x) + "</th>"; }).join(""); }).join("") + "</tr><tr>";
    var fuehrend = true;
    for(var i = 0; i < 12; i++){ if(d[i] !== "0") fuehrend = false; h += '<td class="ziffer' + (fuehrend && i < 11 ? " leer" : "") + (i % 3 === 0 ? " grenze" : "") + '">' + (fuehrend && i < 11 ? "" : d[i]) + "</td>"; }
    $("tafelTab").innerHTML = h + "</tr>";
    var teile = []; for(var j = 0; j < 12; j++) if(d[j] !== "0") teile.push(d[j] + "·" + g(Math.pow(10, 11 - j)));
    $("zerlegung").innerHTML = "<b>" + esc(t("zerlegung")) + ":</b> " + bdi(g(n) + " = " + (teile.join(" + ") || "0"));
  }
  // ---------- Runden ----------
  function runden(){
    var n = Math.max(0, Math.floor(S.rz)), st = Math.pow(10, S.rs + 1), lo = Math.floor(n / st) * st, hi = lo + st, r = n - lo >= st / 2 ? hi : lo;
    var svg = $("strahl"); svg.innerHTML = "";
    var x = function(v){ return 40 + (v - lo) / st * 520; };
    svg.appendChild(el("line", { x1: 30, y1: 60, x2: 570, y2: 60, stroke: "#4a5b78", "stroke-width": 2 }));
    for(var k = 0; k <= 10; k++){ var v = lo + k * st / 10; svg.appendChild(el("line", { x1: x(v), y1: k % 5 ? 54 : 46, x2: x(v), y2: k % 5 ? 66 : 74, stroke: "#4a5b78", "stroke-width": k % 5 ? 1 : 2 })); }
    [lo, lo + st / 2, hi].forEach(function(v, i){ svg.appendChild(el("text", { x: x(v), y: 96, "text-anchor": "middle", "font-size": 14, "font-weight": i === 1 ? 400 : 700, fill: v === r ? "#15803d" : "#4a5b78" }, g(v))); });
    svg.appendChild(el("circle", { cx: x(n), cy: 60, r: 8, fill: "#EA580C" }));
    svg.appendChild(el("text", { x: x(n), y: 34, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#c2410c" }, g(n)));
    svg.appendChild(el("line", { x1: x(n), y1: 60, x2: x(r), y2: 60, stroke: "#15803d", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.6 }));
    var s = String(n), pos = s.length - 1 - S.rs, ziff = pos >= 0 ? s[pos] : "0";
    $("rundErg").innerHTML = bdi(g(n) + " ≈ <b>" + g(r) + "</b>") + ' <span class="muted">(' + esc(t("stellen")[S.rs]) + " · " + ziff + (+ziff >= 5 ? " → ↑" : " → ↓") + ")</span>";
  }
  // ---------- Zahlensysteme ----------
  function systeme(){
    var r = roemisch(S.rom);
    $("romAus").innerHTML = bdi(S.rom + " = <b>" + r.r + "</b>") + '<br><span class="muted">' + bdi(r.teile.join(" · ")) + "</span>";
    if(document.activeElement !== $("romIn")) $("romIn").value = r.r;
    var b = S.bin.toString(2), z = "";
    for(var i = 0; i < b.length; i++){ var p = b.length - 1 - i; z += "<td><b>" + b[i] + "</b><br><small>" + Math.pow(2, p) + "</small></td>"; }
    var teile = []; for(var j = 0; j < b.length; j++) if(b[j] === "1") teile.push(Math.pow(2, b.length - 1 - j));
    $("binTab").innerHTML = "<tr>" + z + "</tr>";
    $("binAus").innerHTML = bdi(S.bin + " = <b>" + b + "</b>₂ = " + (teile.join(" + ") || "0"));
    if(document.activeElement !== $("binIn")) $("binIn").value = b;
  }
  function erkl(){ ["tafel", "runden", "systeme"].forEach(function(k){ $("p_" + k).hidden = S.tab !== k; });
    if(S.tab === "tafel") tafel(); else if(S.tab === "runden") runden(); else if(S.tab === "systeme") systeme();
    $("merke").textContent = S.tab === "tafel" ? t("m_tafel") : S.tab === "runden" ? t("m_runden") : t("m_roem") + " " + t("m_bin"); }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function erzeugeA(){
    var typ = wahl(["stelle", "runden", "roemD", "roemR", "binD", "binB"]);
    var A = { typ: typ };
    if(typ === "stelle"){ var n = zuf(1000000, 999999999), s = String(n), i = zuf(0, s.length - 2); while(s[i] === "0") i = zuf(0, s.length - 2);
      A.z = n; A.d = s[i]; A.l = +s[i] * Math.pow(10, s.length - 1 - i);
      // Ziffer nur einmal in der Zahl, sonst wäre die Frage mehrdeutig
      if(s.split(s[i]).length > 2) return erzeugeA(); }
    else if(typ === "runden"){ A.rs = zuf(0, 5); A.z = zuf(Math.pow(10, A.rs + 2), 99999999); var st = Math.pow(10, A.rs + 1); A.l = Math.round(A.z / st) * st; }
    else if(typ === "roemD" || typ === "roemR"){ A.z = zuf(1, 3999); A.r = roemisch(A.z).r; A.l = typ === "roemD" ? A.z : A.r; }
    else { A.z = zuf(2, 255); A.b = A.z.toString(2); A.l = typ === "binD" ? A.z : A.b; }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.stellenwert", topics: ["zahlen-stellenwert"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(X){ var alt = A; A = X; try { return (function(A){
      var m = { stelle: "m_tafel", runden: "m_runden", roemD: "m_roem", roemR: "m_roem", binD: "m_bin", binB: "m_bin" }[A.typ], L = [t(m)];
      if(A.typ === "runden"){ var s = String(A.z), p = s.length - 1 - A.rs; L.push(g(s.slice(0, p)) + " [" + s[p] + "] " + s.slice(p + 1)); }
      else L.push(MS_TASK.ohneErgebnis(loesText()));
      return L; })(X); } finally { A = alt; } },   // loesText()/werte() lesen das äußere A
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return String(A.l); }
  }) : null;
  function checkA(A, ans){
    var roh = String(ans == null ? "" : ans).trim(); if(!roh) return { ok: false, ungueltig: "leer" };
    if(A.typ === "roemR") return { ok: roh.toUpperCase().replace(/\s/g, "") === A.l };
    if(A.typ === "binB") return { ok: roh.replace(/[\s₂]/g, "").replace(/^0+(?=.)/, "") === A.l };
    return { ok: ganz(roh) === A.l };
  }

  function loesText(){
    if(A.typ === "stelle") return A.d + " · " + g(Math.pow(10, String(A.l).length - 1)) + " = " + g(A.l);
    if(A.typ === "runden") return g(A.z) + " ≈ " + g(A.l);
    if(A.typ === "roemD" || A.typ === "roemR") return A.r + " = " + roemisch(A.z).teile.join(" · ").replace(/ = /g, "=") + " = " + A.z;
    var b = A.b, teile = []; for(var j = 0; j < b.length; j++) if(b[j] === "1") teile.push(Math.pow(2, b.length - 1 - j));
    return b + "₂ = " + teile.join(" + ") + " = " + A.z;
  }
  function zeigeAufgabe(){
    if(!A) return;
    var v = { z: g(A.z), d: A.d, s: A.rs != null ? t("stellen")[A.rs] : "", r: A.r, b: A.b };
    $("auftrag").textContent = t("a_" + A.typ, v);
    var e = $("eingabe"); e.setAttribute("inputmode", A.typ === "roemR" ? "text" : "numeric"); e.placeholder = t("antwort"); e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").textContent = ""; }
    else $("uLoes").textContent = loesText();
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht");
    m.textContent = ok ? t("richtig") : t("falsch", { l: typeof A.l === "number" ? g(A.l) : A.l + (A.typ === "binB" ? "₂" : "") }); zeigeAufgabe(); }
  function pruefe(){
    if(fertig || !A) return;
    var r = checkA(A, $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter, Eingaben ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("tZahl").textContent = t("zahl"); $("tRZahl").textContent = t("zahl"); $("tStufe").textContent = t("stufe");
    $("rStufe").innerHTML = t("stellen").map(function(s, i){ return '<option value="' + i + '"' + (i === S.rs ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("");
    $("tRoem").textContent = t("roem"); $("tBin").textContent = t("bin"); $("tDez1").textContent = t("dez"); $("tDez2").textContent = t("dez");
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
  function hinweis(id, ok){ $(id).classList.toggle("falschEin", !ok); }
  $("zahlIn").value = g(S.zahl); $("rIn").value = g(S.rz); $("romDez").value = S.rom; $("binDez").value = S.bin;
  $("zahlIn").addEventListener("input", function(){ var v = ganz(this.value); hinweis("zahlIn", isFinite(v) && v <= 999999999999); if(isFinite(v) && v <= 999999999999){ S.zahl = v; tafel(); } });
  $("rIn").addEventListener("input", function(){ var v = ganz(this.value); hinweis("rIn", isFinite(v)); if(isFinite(v)){ S.rz = v; runden(); } });
  $("rStufe").addEventListener("change", function(){ S.rs = +this.value; runden(); });
  $("romDez").addEventListener("input", function(){ var v = ganz(this.value); hinweis("romDez", v >= 1 && v <= 3999); if(v >= 1 && v <= 3999){ S.rom = v; systeme(); } });
  $("romIn").addEventListener("input", function(){ var v = ausRoem(this.value); hinweis("romIn", isFinite(v)); if(isFinite(v)){ S.rom = v; $("romDez").value = v; systeme(); } });
  $("binDez").addEventListener("input", function(){ var v = ganz(this.value); hinweis("binDez", v >= 0 && v <= 1023); if(v >= 0 && v <= 1023){ S.bin = v; systeme(); } });
  $("binIn").addEventListener("input", function(){ var s = this.value.replace(/\s/g, ""), ok = /^[01]{1,10}$/.test(s); hinweis("binIn", ok); if(ok){ S.bin = parseInt(s, 2); $("binDez").value = S.bin; systeme(); } });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  window.MS_LANG = { apply: function(l){ if(SW[l]){ lang = l; alles(); } } };
  alles();
  var m = /(?:^|[?&])tab=(tafel|runden|systeme|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
