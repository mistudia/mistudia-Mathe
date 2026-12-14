// ============================================================
// sachaufgaben/app.js – Sachaufgaben & Rechengeschichten (Grundschule, 14.12.2026)
// Reiter „Lösungsplan“: Geschichte Schritt für Schritt lösen (Lesen → Frage → Rechnung → Antwortsatz).
// Reiter „Rechnung & Geschichte“: Rechenart wählen (+ − · :), passende Geschichte mit Rechnung und Antwort.
// Üben: Geschichte lesen und rechnen (Zahl eingeben) oder passende Rechnung wählen (A–C);
//       Schwierigkeit Klasse 1/2 (plus, minus, Vergleich) oder 3/4 (auch mal, geteilt, Rückgeld in zwei Schritten).
// Lehrplan: GS 1/2 1.3 „Sachsituationen und Mathematik in Beziehung setzen“ (Thema sachsituationen).
// Texte und Geschichten-Vorlagen: sachaufgaben/texte.js (SA).
// ============================================================
(function(){
  "use strict";
  var lang = window.MS_CORE ? MS_CORE.sprache(SA) : "de";
  var S = { tab: "plan", stufe: 1, op: "+" };
  function $(id){ return document.getElementById(id); }
  function L(){ return SA[lang] || SA.de; }
  function t(k, v){ var s = (SA[lang] && SA[lang][k]) || SA.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(X){ return X[Math.floor(Math.random() * X.length)]; }
  function mischen(X){ X = X.slice(); for(var i = X.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), h = X[i]; X[i] = X[j]; X[j] = h; } return X; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ruForm(n, f){ var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]; }
  // Vorlage füllen; html = Zahlen fett
  function fuelle(tpl, V, html){
    var z = function(n){ return html ? '<b class="zahl" dir="ltr">' + n + "</b>" : String(n); };
    tpl = tpl.replace(/\{(\w):([^|}]+)\|([^|}]+)\|([^}]+)\}/g, function(_, k, f1, f2, f3){ return z(V[k]) + " " + ruForm(V[k], [f1, f2, f3]); });
    return tpl.replace(/\{(\w)\}/g, function(_, k){ return k === "n" || k === "m" ? (html ? esc(V[k]) : V[k]) : z(V[k]); });
  }

  // ---------- Vorlesen (speechSynthesis, robuster gemacht durch /speakFix.js) ----------
  var STIMME = { de: "de-DE", en: "en-GB", es: "es-ES", zh: "zh-CN", fr: "fr-FR", ru: "ru-RU", ar: "ar-SA", ja: "ja-JP", pt: "pt-BR", it: "it-IT" };
  var SPK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var spricht = null;
  function sprich(text, knopf){
    var ss = window.speechSynthesis;
    if(!ss || typeof SpeechSynthesisUtterance === "undefined"){ if(knopf) knopf.title = t("keineStimme"); return; }
    if(spricht === knopf && ss.speaking){ ss.cancel(); spricht = null; return; }     // zweiter Tipp = Stopp
    ss.cancel();
    var u = new SpeechSynthesisUtterance(text); u.lang = STIMME[lang] || "de-DE"; u.rate = 0.9;
    u.onend = u.onerror = function(){ if(spricht === knopf) spricht = null; };
    spricht = knopf; ss.speak(u);
  }
  function vorleseKnopf(art){ return '<button type="button" class="knopf hell vorlesen" data-vl="' + art + '">' + SPK + "<span>" + esc(t("vorlesen")) + "</span></button>"; }
  function vorleseText(V, mitAntwort){ return fuelle(V.G.g, V, false) + " " + fuelle(V.G.f, V, false) + (mitAntwort ? " " + fuelle(V.G.a, V, false) : ""); }
  function auto(){ try { return localStorage.getItem("msSaAuto") === "1"; } catch(e){ return false; } }

  // ---------- Aufgaben erzeugen ----------
  function erzeuge(op, st){
    var N = mischen(L().N), V = { n: N[0], m: N[1] }, a, b;
    if(op === "add" || op === "vgl"){ a = st === 1 ? zuf(3, 12) : zuf(15, 60); b = st === 1 ? zuf(2, 8) : zuf(12, 39); V.x = a + b; V.r = [a + " + " + b + " = " + V.x]; V.ok = a + " + " + b; V.falsch = [a + " − " + b, a + " · " + b]; }
    else if(op === "sub"){ a = st === 1 ? zuf(8, 20) : zuf(30, 95); b = st === 1 ? zuf(2, a - 2) : zuf(11, a - 5); V.x = a - b; V.r = [a + " − " + b + " = " + V.x]; V.ok = a + " − " + b; V.falsch = [a + " + " + b, b + " − " + a]; }
    else if(op === "mul"){ a = st === 1 ? zuf(2, 4) : zuf(3, 9); b = st === 1 ? zuf(2, 5) : zuf(3, 10); V.x = a * b; V.r = [a + " · " + b + " = " + V.x]; V.ok = a + " · " + b; V.falsch = [a + " + " + b, Math.max(a, b) + " − " + Math.min(a, b)]; }
    else if(op === "div"){ b = st === 1 ? zuf(2, 4) : zuf(3, 9); V.x = st === 1 ? zuf(2, 5) : zuf(3, 9); a = b * V.x; V.r = [a + " : " + b + " = " + V.x]; V.ok = a + " : " + b; V.falsch = [a + " · " + b, a + " − " + b]; }
    else { a = zuf(2, 5); b = zuf(2, 9); var p = a * b, c = [10, 20, 50].filter(function(c){ return c > p; })[0]; V.c = c; V.x = c - p;
      V.r = [a + " · " + b + " = " + p, c + " − " + p + " = " + V.x]; V.ok = c + " − " + a + " · " + b; V.falsch = [c + " − " + a + " − " + b, a + " · " + b + " + " + c]; }
    V.a = a; V.b = b; V.op = op; V.G = L().G[op];
    return V;
  }
  function opsFuer(st){ return st === 1 ? ["add", "add", "sub", "sub", "vgl"] : ["add", "sub", "vgl", "mul", "mul", "div", "div", "geld", "geld"]; }
  function geschichte(V){ return '<p class="gesch">' + fuelle(V.G.g, V, true) + ' <span class="frage">' + fuelle(V.G.f, V, true) + "</span></p>"; }
  function weg(V){ return '<div class="rech" dir="ltr">' + V.r.map(esc).join("<br>") + '</div><p class="antwortSatz">' + fuelle(V.G.a, V, true) + "</p>"; }

  // ---------- Lösungsplan ----------
  var P = null, schritt = 0;
  function plan(neu){
    if(neu || !P){ var st = wahl([1, 2]); P = erzeuge(wahl(opsFuer(st)), st); schritt = 1; }
    $("plGesch").innerHTML = geschichte(P) + vorleseKnopf("plan");
    var zahlen = [P.a, P.b].concat(P.c ? [P.c] : []).join(", ");
    var S4 = [[t("s_lesen"), '<span dir="ltr">' + zahlen + "</span>"], [t("s_frage"), esc(fuelle(P.G.f, P, false))], [t("s_rechnung"), '<span class="rech" dir="ltr">' + P.r.map(esc).join("<br>") + "</span>"], [t("s_antwort"), fuelle(P.G.a, P, true)]];
    $("plSchritte").innerHTML = S4.slice(0, schritt).map(function(s, i){ return '<li class="sch' + (i + 1) + '"><b>' + esc(s[0]) + "</b><div>" + s[1] + "</div></li>"; }).join("");
    $("plWeiter").disabled = schritt >= 4;
  }
  // ---------- Rechnung & Geschichte ----------
  var E = null;
  function erfinden(neu){
    if(neu || !E){ var op = { "+": wahl(["add", "vgl"]), "−": "sub", "·": "mul", ":": "div" }[S.op]; E = erzeuge(op, S.op === "+" || S.op === "−" ? 1 : 2); }
    document.querySelectorAll("#opWahl button").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.op === S.op ? "true" : "false"); });
    $("efRech").textContent = E.r[0];
    $("efGesch").innerHTML = geschichte(E) + '<p class="antwortSatz">' + fuelle(E.G.a, E, true) + "</p>" + vorleseKnopf("erf");
  }
  function erkl(){
    $("p_plan").hidden = S.tab !== "plan"; $("p_erfinden").hidden = S.tab !== "erfinden";
    if(S.tab === "plan") plan(false); else erfinden(false);
    $("merke").textContent = t(S.tab === "plan" ? "m_plan" : "m_erfinden");
  }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false, BUCH = ["A", "B", "C"];
  function erzeugeA(st){
    var V = erzeuge(wahl(opsFuer(st)), st);
    var A = { V: V, typ: Math.random() < 0.35 ? "passt" : "rechnen" };
    if(A.typ === "passt"){ A.opts = mischen([V.ok].concat(V.falsch)); A.l = A.opts.indexOf(V.ok); }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id, { level: S.stufe }) : erzeugeA(S.stufe); zeigeAufgabe();
    if(auto()) sprich(vorleseText(A.V, false), document.querySelector('[data-vl="ueb"]')); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.sachaufgaben", topics: ["sachsituationen"], levels: [1, 2],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); },
    hints: function(A){ return [t("s_frage") + " " + fuelle(A.V.G.f, A.V, false), MS_TASK.ohneErgebnis(A.V.r[0])]; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return A.typ === "passt" ? A.l : String(A.V.x); }
  }) : null;
  function checkA(A, ans){
    if(A.typ === "passt") return { ok: ans === A.l };
    var roh = String(ans == null ? "" : ans).replace(/[^\d]/g, "");
    if(!roh) return { ok: false, ungueltig: "leer" };
    return { ok: Number(roh) === A.V.x };
  }

  function zeigeAufgabe(){
    if(!A) return;
    var V = A.V;
    $("auftrag").textContent = t(A.typ === "passt" ? "a_passt" : "a_rechnen");
    $("uGesch").innerHTML = geschichte(V) + vorleseKnopf("ueb");
    $("eingZeile").hidden = A.typ === "passt"; $("wahlZeile").hidden = A.typ !== "passt";
    var w = $("wahlZeile"); w.innerHTML = "";
    if(A.typ === "passt") A.opts.forEach(function(o, i){
      var b = document.createElement("button"); b.type = "button"; b.className = "knopf wahlK" + (fertig && i === A.l ? " ok" : ""); b.innerHTML = "<b>" + BUCH[i] + '</b><span dir="ltr">' + esc(o) + "</span>"; b.disabled = fertig;
      b.addEventListener("click", function(){ if(!fertig) ende(i === A.l); }); w.appendChild(b); });
    var e = $("eingabe"); e.placeholder = t("antwort"); e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; }
    else $("uLoes").innerHTML = weg(V);
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  var serie = 0;
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    serie = ok ? serie + 1 : 0;
    if(ok && serie % 5 === 0 && window.vbJubel) window.vbJubel();          // Konfetti-Elefant nach 5 richtigen in Folge
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: A.typ === "passt" ? BUCH[A.l] + ": " + A.V.ok : A.V.x }); zeigeAufgabe(); }
  function pruefe(){
    if(fertig || !A || A.typ === "passt") return;
    var r = checkA(A, $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("plWeiter").textContent = t("schritt"); $("plNeu").textContent = t("neu"); $("efNeu").textContent = t("neu"); $("tRech").textContent = t("rechnung") + ":";
    $("stufeL").textContent = t("stufeL"); $("autoL").textContent = t("auto"); $("stufe").innerHTML = '<option value="1"' + (S.stufe === 1 ? " selected" : "") + ">" + esc(t("stufe12")) + '</option><option value="2"' + (S.stufe === 2 ? " selected" : "") + ">" + esc(t("stufe34")) + "</option>";
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter");
    // Geschichten in der neuen Sprache neu erzeugen (Namen und Sätze gehören zur Sprache)
    P = null; E = null; if(A && !fertig) neueAufgabe();
    if(S.tab !== "ueben") erkl();
    zeigeAufgabe();
  }
  function zeigeTab(k){
    S.tab = k;
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    $("s_erkl").hidden = k === "ueben"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben"){ if(!A) neueAufgabe(); } else erkl();
  }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".vorlesen"); if(!b) return;
    var art = b.getAttribute("data-vl");
    sprich(art === "plan" ? vorleseText(P, schritt >= 4) : art === "erf" ? vorleseText(E, true) : vorleseText(A.V, fertig), b);
  });
  $("autoVl").checked = auto();
  $("autoVl").addEventListener("change", function(){ try { localStorage.setItem("msSaAuto", this.checked ? "1" : "0"); } catch(e){} if(this.checked && A) sprich(vorleseText(A.V, fertig), document.querySelector('[data-vl="ueb"]')); });
  $("plWeiter").addEventListener("click", function(){ schritt = Math.min(4, schritt + 1); plan(false); });
  $("plNeu").addEventListener("click", function(){ plan(true); });
  $("efNeu").addEventListener("click", function(){ erfinden(true); });
  document.querySelectorAll("#opWahl button").forEach(function(b){ b.addEventListener("click", function(){ S.op = b.dataset.op; erfinden(true); }); });
  $("stufe").addEventListener("change", function(){ S.stufe = +this.value; neueAufgabe(); });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  window.MS_LANG = { apply: function(l){ if(SA[l]){ lang = l; alles(); } } };
  window.MS_SA_TEST = { erzeuge: erzeuge, fuelle: fuelle };
  alles();
  var m = /(?:^|[?&])tab=(plan|erfinden|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
