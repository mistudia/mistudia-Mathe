// ============================================================
// gleichungen/app.js – Gleichungen lösen (miStudia Mathe)
// Reiter „So geht’s“: Regeln, Reihenfolge, je Stufe ein Beispiel mit Lösungsweg (+ Waage-Link).
// Reiter „Üben“: Stufe 1–5 oder gemischt, x eintippen, zweiter Versuch, Lösungsweg (eine Gleichung
// pro Zeile, Umformung hinter |) und Probe; „Auf der Waage lösen“ öffnet /waage/ mit derselben Gleichung.
// Aufruf mit ?stufe=N (z. B. Rücksprung von der Waage) öffnet „Üben“ mit dieser Stufe.
// Texte: texte.js (GLT), Generator: gen.js (MS_GL).
// ============================================================
(function(){
  "use strict";
  var lang = "de";
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (GLT[lang] && GLT[lang][k]) || GLT.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function np(v){ return v < 0 ? "(−" + Math.abs(v) + ")" : String(v); }
  function bdi(s){ return '<bdi dir="ltr">' + dk(s) + "</bdi>"; }
  // Stufe 7: Dezimalkomma je Sprache (Punkt in en/zh/ja/ar)
  function dk(s){ return ["en", "zh", "ja", "ar"].indexOf(lang) >= 0 ? s : String(s).replace(/(\d)\.(\d)/g, "$1,$2"); }
  // angezeigte Lösung (bei Brüchen die letzte bzw. gekürzte Bruchzeile)
  // Stufe 8: Lösungsmenge
  function zh(v){ if(Math.abs(v - Math.round(v)) < 1e-9) return n(Math.round(v)); for(var d = 2; d <= 60; d++){ var z = Math.round(v * d); if(Math.abs(v - z / d) < 1e-9) return (z < 0 ? "−" : "") + '<span class="gl-fr"><span>' + Math.abs(z) + "</span><span>" + d + "</span></span>"; } return "≈ " + n(Math.round(v * 100) / 100); }
  function mengeTxt(A){ return "L = { " + A.loes.map(zh).join("; ") + " }"; }
  function loesTxt(A){ if(A.quad) return mengeTxt(A); var Z = A.zeilen, r = Z[Z.length - 1].R; if(A.bruch){ for(var i = Z.length - 1; i >= 0; i--) if(/gl-fr/.test(Z[i].R)){ r = Z[i].R; break; } } return r; }

  // Wert einer Seite (HTML aus gen.js) für ein bestimmtes x – für die Probe
  function wert(h, x){
    var s = h.replace(/<span class="gl-fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "(($1)/($2))").replace(/<[^>]+>/g, "")
      .replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/").replace(/x²/g, "(x**2)").replace(/²/g, "**2").replace(/(\d)\s*\(x\*\*2\)/g, "$1*(x**2)").replace(/x\s*\(/g, "x*(")
      .replace(/(\d)\s*x/g, "$1*x").replace(/(\d)\s*\(/g, "$1*(").replace(/\)\s*\(/g, ")*(").replace(/\)\s*x/g, ")*x");
    try { return Function("x", "return " + s)(x); } catch(e){ return NaN; }
  }
  // x durch den Wert ersetzen (sichtbar, mit Malpunkt nach einer Zahl)
  function einsetzen(h, x, xs){
    var e = xs || np(x);
    return h.split(/(<[^>]+>)/).map(function(teil){
      if(teil.charAt(0) === "<") return teil;
      return teil.replace(/(\d?)x/g, function(m, d){ return d ? d + " · " + e : e; });   // x² → (−3)² bzw. 2 · 3²
    }).join("");
  }
  function istZahl(h){ return /^−?\d+(\.\d+)?$/.test(h); }
  function n(v){ v = Math.round(v * 1e6) / 1e6; return v < 0 ? "−" + Math.abs(v) : String(v); }
  function rund(v){ return Math.round(v * 1e6) / 1e6; }

  function wegHTML(Z){
    return '<table class="weg" dir="ltr">' + Z.map(function(z, i){
      return '<tr' + (i === Z.length - 1 ? ' class="end"' : "") + '><td class="l">' + bdi(z.L) + '</td><td class="g">=</td><td class="r">' + bdi(z.R) + '</td><td class="o">' + (z.op ? bdi(MS_GL.op(z.op)) : "") + "</td></tr>";
    }).join("") + "</table>";
  }
  function probeHTML(A){
    if(A.quad){
      if(!A.loes.length) return "<b>" + t("keineL") + "</b>";
      var z0 = A.zeilen[0];
      return A.loes.map(function(x, i){
        var l = rund(wert(z0.L, x)), r = rund(wert(z0.R, x)), xs = "(" + zh(x).replace(/^≈ /, "") + ")";
        return "<b>" + t("probeH", { x: bdi((A.loes.length > 1 ? (i ? "x₂" : "x₁") : "x") + " = " + zh(x)) }) + "</b><br>" +
          t("links") + " " + bdi(einsetzen(z0.L, x, x < 0 || /gl-fr/.test(xs) ? xs : null) + " = " + n(l)) + "<br>" +
          t("rechts") + " " + bdi(istZahl(z0.R) ? z0.R : einsetzen(z0.R, x, x < 0 || /gl-fr/.test(xs) ? xs : null) + " = " + n(r)) + "<br>" +
          bdi(n(l) + " = " + n(r)) + " ✓ " + t("stimmt");
      }).join("<br><br>");
    }
    var z = A.zeilen[0], x = A.x, l = rund(wert(z.L, x)), r = rund(wert(z.R, x)), xs = A.bruch ? "(" + loesTxt(A) + ")" : null;
    var genau = function(v){ return Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6; };
    var wtxt = function(v){ return (genau(v) ? "" : "≈ ") + n(Math.round(v * 1000) / 1000); };
    var h = "<b>" + t("probeH", { x: bdi("x = " + loesTxt(A)) }) + "</b><br>";
    h += t("links") + " " + bdi(einsetzen(z.L, x, xs) + " = " + wtxt(l)) + "<br>";
    h += t("rechts") + " " + bdi(istZahl(z.R) ? z.R : einsetzen(z.R, x, xs) + " = " + wtxt(r)) + "<br>";
    h += bdi(wtxt(l) + " = " + wtxt(r)) + " ✓ " + t("stimmt");
    return h;
  }
  function waageURL(A){ return "/waage/?l=" + encodeURIComponent(A.wlU || A.wl) + "&r=" + encodeURIComponent(A.wrU || A.wr) + "&von=gl&stufe=" + A.stufe; }
  // ---------- 10.12.2026: Stufe 6 – Gleichung aus dem Text aufstellen und prüfen ----------
  // Seiten mit x auswerten (Zahlen, x, + − · * / : und Klammern, „2x“ und „2(…)“ ohne Malzeichen)
  function seiteWert(s, x){
    var str = String(s).replace(/[−–]/g, "-").replace(/[·×*]/g, "*").replace(/[÷:]/g, "/").replace(/,/g, ".").replace(/\s+/g, ""), i = 0;
    function zahl(){ var m = /^\d+(\.\d+)?/.exec(str.slice(i)); if(!m) return null; i += m[0].length; return +m[0]; }
    function faktor(){
      var c = str[i];
      if(c === "-"){ i++; return -faktor(); } if(c === "+"){ i++; return faktor(); }
      var v;
      if(c === "("){ i++; v = summe(); if(str[i] !== ")") throw 0; i++; }
      else if(c === "x" || c === "X"){ i++; v = x; }
      else { v = zahl(); if(v === null) throw 0; }
      while(i < str.length && (str[i] === "(" || str[i] === "x" || str[i] === "X" || (/\d/.test(str[i]) && /[x)]/i.test(str[i - 1])))) v *= faktor();   // implizites Mal
      return v;
    }
    function produkt(){ var v = faktor(); while(str[i] === "*" || str[i] === "/"){ var o = str[i++], w = faktor(); v = o === "*" ? v * w : v / w; } return v; }
    function summe(){ var v = produkt(); while(str[i] === "+" || str[i] === "-"){ var o = str[i++], w = produkt(); v = o === "+" ? v + w : v - w; } return v; }
    var v = summe(); if(i !== str.length) throw 0; return v;
  }
  function glPruefen(){
    var e = $("glIn").value, A6 = A; A6.glU = e;
    var teile = String(e).split("="), f;
    try { if(teile.length !== 2 || !/x/i.test(e)) throw 0; f = function(x){ return seiteWert(teile[0], x) - seiteWert(teile[1], x); }; f(0); }
    catch(x){ A6.glM = t("glUng"); A6.glOk = false; zeige(); return; }
    var lin = Math.abs(f(2) - 2 * f(1) + f(0)) < 1e-9 && Math.abs(f(1) - f(0)) > 1e-9, passt = lin && Math.abs(f(A6.x)) < 1e-6;
    var nackt = /^\s*x\s*=\s*[-−]?[\d.,\/\s]+$|^\s*[-−]?[\d.,\/\s]+=\s*x\s*$/i.test(e);
    if(passt && !nackt){
      A6.phase = "los"; A6.glOk = true; A6.glMsg = t("glOk"); A6.wl6 = e.trim();
      if(/^[\dxX+\-−() .,=]+$/.test(e)){ A6.wlU = teile[0].trim(); A6.wrU = teile[1].trim(); }
      zeige(); try { $("antwort").focus({ preventScroll: true }); } catch(x){} return;
    }
    A6.glOk = false; A6.glV = true; A6.glM = nackt ? t("glGel") : t("glF"); zeige();
  }
  function glZeigen(){ var A6 = A; A6.phase = "los"; A6.glMsg = t("glGez"); A6.wl6 = null; zeige(); try { $("antwort").focus({ preventScroll: true }); } catch(x){} }

  // ---------- Stufe 6: Textaufgaben (09.12.2026, Wunsch Markus) ----------
  // Jede Vorlage liefert Zahlen p, die erste Zeile (Gleichung aus dem Text), ggf. „zusammenfassen“/„Klammer auflösen“
  // und dann den Lösungsweg aus gen.js (MS_GL.loese). Texte: GLT[lang].tx[id] = [Aufgabe, Bedeutung von x, Antwortsatz].
  // Textaufgaben-Generator liegt seit 09.12.2026 in gen.js (MS_GL.text6) – die Mathe-Waage nutzt ihn auch
  function textAufgabe(){ return MS_GL.text6(); }
  function txF(s, p){ for(var k in p) s = s.split("{" + k + "}").join('<bdi dir="ltr">' + n(p[k]) + "</bdi>"); return s; }
  function txT(A, i){ return txF(((GLT[lang].tx || GLT.de.tx)[A.id] || GLT.de.tx[A.id])[i], A.p); }

  // ---------- So geht’s ----------
  var BSP = [];
  // 🆕 09.12.2026 (Wunsch Markus): zusätzlich je ein Beispiel für jede Methode der Stufe 8 (Wurzel ziehen, x ausklammern, p-q-Formel);
  // „Auf der Waage ansehen“ öffnet die Waage mit genau dieser Methode (?m=…)
  var BSP8 = [["wurzel", "wz", "wurzel"], ["aus", "aus", "aus"], ["pq", "pq", "pq"]];
  function neueBeispiele(){
    BSP = [1, 2, 3, 4, 5].map(function(s){ return MS_GL.neu(s); });
    BSP8.forEach(function(b){ var A = MS_GL.neu(8, b[0]); A.titelK = b[1]; A.meth = b[2]; BSP.push(A); });
    beispiele();
  }
  function beispiele(){
    var S = MS_GL.stufen();
    $("bsps").innerHTML = BSP.map(function(A, i){
      var h = A.stufe === 8 ? MS_GL.t("s8") + " – " + MS_GL.t(A.titelK) : S[i + 1][1], url = waageURL(A) + (A.meth ? "&m=" + A.meth : "");
      return '<div class="bsp"><h3>' + h + '</h3><div class="wegwrap">' + wegHTML(A.zeilen) + '</div><p class="knopfreihe" style="justify-content:center"><a class="knopf waage" href="' + url + '">' + t("waageAns") + "</a></p></div>";
    }).join("");
  }
  $("neuBsp").addEventListener("click", neueBeispiele);

  // ---------- Üben ----------
  var stufe = 1, A = null, punkte = 0, anzahl = 0, serie = 0, beantwortet = false, zweiterV = false;
  function stufenKnoepfe(){
    $("stufen").innerHTML = MS_GL.stufen().slice(1).concat([[6, MS_GL.t("s6")], [7, MS_GL.t("s7")], [8, MS_GL.t("s8")], MS_GL.stufen()[0]]).map(function(s){
      return '<button type="button" data-s="' + s[0] + '" aria-pressed="' + (s[0] === stufe ? "true" : "false") + '">' + s[1] + "</button>";
    }).join("");
    $("stufen").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  }
  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Stufen 1–5 und 7 linear, 8 quadratisch (6 = Textaufgaben, noch ohne) ----------
  function lesZahl(s){ s = String(s == null ? "" : s).replace(/\s/g, "").replace(/^x[₁₂12]?=/i, "").replace(/[−–]/g, "-").replace(",", ".").replace(/[÷:]/g, "/");
    var m = /^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s); if(m) return (m[1] ? -1 : 1) * Number(m[2]) / Number(m[3]);
    return s === "" ? NaN : Number(s); }
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.gleichung.linear", topics: ["lineare-gleichungen"], levels: [1, 2, 3, 4, 5, 7],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return MS_GL.neu(level); }); },
    check: function(A, ans){ var v = lesZahl(ans); if(!isFinite(v)) return { ok: false, ungueltig: true }; return { ok: Math.abs(v - A.x) < 1e-6 }; },
    answer: function(A){ return String(A.x); },
    // Hinweise: 1. erste Umformung, 2. Gleichung nach dem ersten Schritt
    hints: function(A){ var Z = A.zeilen || [], L = []; if(Z[0] && Z[0].op) L.push(MS_GL.op(Z[0].op)); if(Z[1]) L.push('<bdi dir="ltr">' + Z[1].L + " = " + Z[1].R + "</bdi>"); return L; }
  }) : null;
  var TASK_Q = window.MS_TASK ? MS_TASK.register({
    id: "math.gleichung.quadratisch", topics: ["quadratische-funktionen"], levels: [8],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return MS_GL.neu(8); }); },
    // Antwort: Liste der Lösungen (Reihenfolge egal) oder "∅" für „keine Lösung“
    check: function(A, ans){
      if(ans === "∅") return { ok: A.loes.length === 0 };
      var vs = (ans || []).filter(function(x){ return String(x).trim(); }).map(lesZahl);
      if(!vs.length || vs.some(function(v){ return !isFinite(v); })) return { ok: false, ungueltig: true };
      return { ok: A.loes.length > 0 && vs.every(function(v){ return A.loes.some(function(l){ return Math.abs(v - l) < 1e-6; }); }) && A.loes.every(function(l){ return vs.some(function(v){ return Math.abs(v - l) < 1e-6; }); }) };
    },
    answer: function(A){ return A.loes.length ? A.loes.map(String) : "∅"; },
    // Hinweise: 1. erste Umformung, 2. Gleichung nach dem ersten Schritt
    hints: function(A){ var Z = A.zeilen || [], L = []; if(Z[0] && Z[0].op) L.push(MS_GL.op(Z[0].op)); if(Z[1]) L.push('<bdi dir="ltr">' + Z[1].L + " = " + Z[1].R + "</bdi>"); return L; }
  }) : null;
  function neueAufgabe(){
    var st = stufe === 0 ? Math.floor(Math.random() * 7) + 1 : stufe;   // „Gemischt“ = Stufen 1–7
    A = st === 6 ? textAufgabe() : TASK ? MS_TASK.erzeuge(st === 8 ? TASK_Q.id : TASK.id, { level: st }) : MS_GL.neu(st); beantwortet = false; zweiterV = false;
    zeige();
    $("antwort").value = ""; $("antwort2").value = ""; try { (A.stufe === 6 ? $("glIn") : $("antwort")).focus({ preventScroll: true }); } catch(e){}   // Bruch-Eingabe: /bruchfeld.js (data-bruch)
  }
  function zeige(){
    var z = A.zeilen[0];
    if(A.stufe === 6){
      // 🆕 10.12.2026 (Wunsch Markus): Schritt 1 Gleichung aus dem Text aufstellen, Schritt 2 lösen (auch auf der Waage)
      if(!A.phase) A.phase = "auf";
      var auf6 = A.phase === "auf";
      $("gleichung").hidden = auf6; $("gleichung").innerHTML = auf6 ? "" : bdi(A.wl6 || (z.L + " = " + z.R));
      $("auftrag").innerHTML = '<span class="text6">' + txT(A, 0) + '</span><br><span class="muted">' + (auf6 ? t("glS1", { m: txT(A, 1) }) : (A.glMsg ? A.glMsg + " " : "") + t("glS2") + " " + t("tipp", { m: txT(A, 1) })) + "</span>";
    } else {
      $("gleichung").hidden = false;
      $("gleichung").innerHTML = bdi(z.L + " = " + z.R);
      $("auftrag").innerHTML = t("aufgabe") + (A.stufe === 7 ? ' <span class="muted">' + t("bruchTipp") + "</span>" : A.quad ? ' <span class="muted">' + t("quadTipp") + "</span>" : "");
    }
    // Stufe 8: zwei Felder x₁, x₂ und „keine Lösung“
    $("xLbl").textContent = A.quad ? "x₁ =" : "x ="; $("x2Lbl").hidden = !A.quad; $("antwort2").hidden = !A.quad; $("keineBtn").hidden = !A.quad;
    $("textLinkU").hidden = A.stufe !== 6;
    var p6 = A.stufe === 6 && A.phase === "auf";
    $("aufst").hidden = !p6; document.querySelector(".antwortzeile").style.display = p6 ? "none" : ""; $("waageBtn").style.display = p6 ? "none" : "";
    if(p6){ $("glIn").value = A.glU || ""; $("glIn").className = A.glOk === false ? "schlecht" : ""; $("glMeld").textContent = A.glM || ""; $("glMeld").className = "meldung" + (A.glM ? " schlecht" : ""); $("glZeig").hidden = !A.glV; }
    $("meldung").textContent = ""; $("meldung").className = "meldung";
    $("loesung").hidden = true;
    $("waageBtn").href = waageURL(A);
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
  }
  function loesungZeigen(){
    $("weg").innerHTML = (A.stufe === 6 ? '<p class="zeile"><b>' + t("glAuf") + "</b> " + bdi(t("xIst", { m: "" })) + txT(A, 1) + "</p>" : "") + wegHTML(A.zeilen)
      + (A.stufe === 6 ? '<p class="zeile antwort6"><b>' + t("antw") + "</b> " + txT(A, 2) + "</p>" : "");
    $("probe").innerHTML = probeHTML(A);
    $("loesung").hidden = false;
  }
  function lies(s){ s = String(s).replace(/\s/g, "").replace(/^x=/i, "").replace(/[−–]/g, "-").replace(",", ".").replace(/[÷:]/g, "/");
    var m = /^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s); if(m) return (m[1] ? -1 : 1) * Number(m[2]) / Number(m[3]);   // Bruch 3/4
    return s === "" ? NaN : Number(s); }
  function pruefe(){
    if(beantwortet) return;
    if(A.quad) return pruefeQ(false);
    var e = $("antwort").value, v = lies(e);
    if(!isFinite(v)) return;
    var ok = Math.abs(v - A.x) < 1e-6;
    if(!ok && !zweiterV && msTippbar(e)){ zweiterV = true; msNochmal($("meldung")); return; }
    beantwortet = true; anzahl++; if(TASK && A.__t) MS_TASK.melde(A, ok, { tries: zweiterV ? 2 : 1 });
    var m = $("meldung");
    if(ok){ punkte++; serie++; m.className = "meldung gut"; m.innerHTML = t("richtig") + " " + bdi("x = " + loesTxt(A)) + (serie >= 5 && serie % 5 === 0 ? " " + t("serie", { n: serie }) : "");
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); }
    else { serie = 0; m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi("x = " + loesTxt(A)) }); }
    loesungZeigen();
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
    $("weiter").focus();
  }
  // Stufe 8: Menge der Lösungen vergleichen (Reihenfolge egal); „keine Lösung“ ist richtig, wenn L = { }
  function pruefeQ(keine){
    if(beantwortet) return;
    var e1 = $("antwort").value, e2 = $("antwort2").value, vs = [e1, e2].filter(function(x){ return String(x).trim(); }).map(lies), ok;
    if(keine) ok = A.loes.length === 0;
    else {
      if(!vs.length || vs.some(function(v){ return !isFinite(v); })) return;
      ok = A.loes.length > 0 && vs.every(function(v){ return A.loes.some(function(l){ return Math.abs(v - l) < 1e-6; }); }) && A.loes.every(function(l){ return vs.some(function(v){ return Math.abs(v - l) < 1e-6; }); });
    }
    if(!ok && !zweiterV){ zweiterV = true; msNochmal($("meldung")); return; }
    beantwortet = true; anzahl++; if(TASK && A.__t) MS_TASK.melde(A, ok, { tries: zweiterV ? 2 : 1 });
    var m = $("meldung");
    if(ok){ punkte++; serie++; m.className = "meldung gut"; m.innerHTML = t("richtig") + " " + bdi(mengeTxt(A)) + (serie >= 5 && serie % 5 === 0 ? " " + t("serie", { n: serie }) : "");
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); }
    else { serie = 0; m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi(mengeTxt(A)) }); }
    loesungZeigen();
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
    $("weiter").focus();
  }
  $("keineBtn").addEventListener("click", function(){ pruefeQ(true); });
  $("antwort2").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefe(); } });
  $("antwort").addEventListener("keydown", function(e){ if(e.key === "Enter" && A && A.quad && !$("antwort2").value.trim() && !beantwortet){ e.stopImmediatePropagation(); e.preventDefault(); $("antwort2").focus(); } });
  $("pruefen").addEventListener("click", pruefe);
  $("glPruef").addEventListener("click", glPruefen); $("glZeig").addEventListener("click", glZeigen);
  $("glIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); glPruefen(); } });
  $("antwort").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefe(); } });   // preventDefault: sonst löst dasselbe Enter gleich „Weiter“ aus
  $("loesBtn").addEventListener("click", function(){
    if(!beantwortet){ beantwortet = true; anzahl++; serie = 0; if(TASK && A.__t) MS_TASK.melde(A, false, { shown: true }); $("meldung").className = "meldung schlecht"; $("meldung").innerHTML = t("falsch", { l: bdi("x = " + loesTxt(A)) }); $("punkte").textContent = t("punkte", { p: punkte, n: anzahl }); }
    loesungZeigen();
  });
  $("weiter").addEventListener("click", neueAufgabe);

  // ---------- Reiter ----------
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"); });
    ["erkl", "ueben"].forEach(function(x){ $("s_" + x).hidden = x !== k; });
    if(k === "ueben" && !A) neueAufgabe();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });

  // ---------- Texte (bei jedem Sprachwechsel alles neu beschriften) ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel");
    $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("erklH").textContent = t("erklH");
    $("erkl").innerHTML = t("erkl").map(function(p){ return '<p class="zeile">' + p + "</p>"; }).join("");
    $("merke").textContent = t("merke");
    $("reiheH").textContent = t("reiheH");
    $("reihe").innerHTML = t("reihe").map(function(p){ return "<li>" + p + "</li>"; }).join("");
    $("bspH").textContent = t("bspH"); $("neuBsp").textContent = t("neuBsp");
    $("waageLink").textContent = "⚖ " + t("waageLink"); $("termeLink").textContent = t("termeLink");
    $("tStufe").textContent = t("stufe");
    $("pruefen").textContent = t("pruefen"); $("weiter").textContent = t("weiter"); $("loesBtn").textContent = t("loes");
    $("waageBtn").textContent = t("waageLoes"); $("wegH").textContent = t("weg");
    $("antwort").placeholder = t("zahl"); $("antwort2").placeholder = t("zahl"); $("keineBtn").textContent = t("keineL");
    $("textLinkU").textContent = t("textLink"); $("glPruef").textContent = t("glPr"); $("glZeig").textContent = t("glZg"); $("glIn").placeholder = t("glPh");
    if(!BSP.length) neueBeispiele(); else beispiele();
    stufenKnoepfe();
    if(A){ var war = beantwortet, msg = $("meldung").className; zeige(); if(war){ beantwortet = true; loesungZeigen(); $("meldung").className = msg; $("meldung").innerHTML = msg.indexOf("gut") >= 0 ? t("richtig") + " " + bdi("x = " + loesTxt(A)) : t("falsch", { l: bdi("x = " + loesTxt(A)) }); } }
  }
  // Start: ?stufe=N → gleich „Üben“ mit dieser Stufe
  (function(){
    var m = /[?&]stufe=(\d)/.exec(location.search);
    var v = window.MS_TASK && MS_TASK.vorgabe();      // Runde/Wiederholen: ?aufgabe=math.gleichung.…:<stufe>:<startwert>
    if(v && /^math\.gleichung\./.test(v.type)){ stufe = v.level; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(m && +m[1] >= 0 && +m[1] <= 8){ stufe = +m[1]; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(location.hash === "#ueben") setTimeout(function(){ zeigeTab("ueben"); }, 0);
  })();
  window.MS_GL_TEST = { textAufgabe: textAufgabe, wert: wert };   // für automatische Prüfungen
  window.MS_LANG = { apply: function(l){ if(GLT[l]){ lang = l; alles(); } } };
  lang = window.MS_MATH_LANG && GLT[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de";
  alles();
})();
