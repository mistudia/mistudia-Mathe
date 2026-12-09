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
  function waageURL(A){ return "/waage/?l=" + encodeURIComponent(A.wl) + "&r=" + encodeURIComponent(A.wr) + "&von=gl&stufe=" + A.stufe; }

  // ---------- Stufe 6: Textaufgaben (09.12.2026, Wunsch Markus) ----------
  // Jede Vorlage liefert Zahlen p, die erste Zeile (Gleichung aus dem Text), ggf. „zusammenfassen“/„Klammer auflösen“
  // und dann den Lösungsweg aus gen.js (MS_GL.loese). Texte: GLT[lang].tx[id] = [Aufgabe, Bedeutung von x, Antwortsatz].
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  var TXT = {
    zahl: function(){ var x = zuf(2, 20), a = zuf(2, 9), b = zuf(1, 30), c = a * x + b, G = MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; },
    sticker: function(){ var x = zuf(2, 15), a = zuf(2, 8), b = zuf(3, 30), c = a * x + b, G = MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; },
    alter: function(){ var x = zuf(5, 20), a = zuf(2, 9), c = 2 * x + a, G = MS_GL, Z = [G.zeile("x + (x + " + a + ")", String(c), "#zf"), G.zeile(G.lin(2, a), String(c))];
      return { x: x, p: { a: a, c: c, y: x + a }, Z: G.loese(Z, 2, a, 0, c), wl: "x+(x+" + a + ")", wr: String(c) }; },
    rechteck: function(){ var x = zuf(2, 15), a = zuf(1, 8), c = 4 * x + 2 * a, G = MS_GL, Z = [G.zeile("2(x + x + " + a + ")", String(c), "#zf"), G.zeile("2(" + G.lin(2, a) + ")", String(c), "#kl"), G.zeile(G.lin(4, 2 * a), String(c))];
      return { x: x, p: { a: a, c: c, y: x + a }, Z: G.loese(Z, 4, 2 * a, 0, c), wl: "2(2x+" + a + ")", wr: String(c) }; },
    folge: function(){ var x = zuf(3, 40), c = 3 * x + 3, G = MS_GL, Z = [G.zeile("x + (x + 1) + (x + 2)", String(c), "#zf"), G.zeile(G.lin(3, 3), String(c))];
      return { x: x, p: { c: c, x1: x + 1, x2: x + 2 }, Z: G.loese(Z, 3, 3, 0, c), wl: "x+(x+1)+(x+2)", wr: String(c) }; },
    murmel: function(){ var x = zuf(2, 12), e = zuf(1, 5), a = e + zuf(1, 5), b = zuf(2, 20), d = b + (a - e) * x, G = MS_GL, Z = [G.zeile(G.lin(a, b), G.lin(e, d))];
      return { x: x, p: { a: a, b: b, d: d, e: e, y: a * x + b }, Z: G.loese(Z, a, b, e, d), wl: G.w(a, b), wr: G.w(e, d) }; },
    bus: function(){ var x = zuf(18, 45), a = zuf(2, 5), b = zuf(3, 15), c = a * x + b, G = MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; }
  };
  function textAufgabe(){
    var ids = Object.keys(TXT), id = ids[Math.floor(Math.random() * ids.length)], r = TXT[id]();
    r.p.x = r.x; return { stufe: 6, id: id, x: r.x, p: r.p, zeilen: r.Z, wl: r.wl, wr: r.wr };
  }
  function txF(s, p){ for(var k in p) s = s.split("{" + k + "}").join('<bdi dir="ltr">' + n(p[k]) + "</bdi>"); return s; }
  function txT(A, i){ return txF(((GLT[lang].tx || GLT.de.tx)[A.id] || GLT.de.tx[A.id])[i], A.p); }

  // ---------- So geht’s ----------
  var BSP = [];
  function neueBeispiele(){ BSP = [1, 2, 3, 4, 5].map(function(s){ return MS_GL.neu(s); }); beispiele(); }
  function beispiele(){
    var S = MS_GL.stufen();
    $("bsps").innerHTML = BSP.map(function(A, i){
      return '<div class="bsp"><h3>' + S[i + 1][1] + '</h3><div class="wegwrap">' + wegHTML(A.zeilen) + '</div><p class="knopfreihe" style="justify-content:center"><a class="knopf waage" href="' + waageURL(A) + '">' + t("waageAns") + "</a></p></div>";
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
  function neueAufgabe(){
    var st = stufe === 0 ? Math.floor(Math.random() * 7) + 1 : stufe;   // „Gemischt“ = Stufen 1–7
    A = st === 6 ? textAufgabe() : MS_GL.neu(st); beantwortet = false; zweiterV = false;
    zeige();
    $("antwort").value = ""; $("antwort2").value = ""; try { $("antwort").focus({ preventScroll: true }); } catch(e){}   // Bruch-Eingabe: /bruchfeld.js (data-bruch)
  }
  function zeige(){
    var z = A.zeilen[0];
    if(A.stufe === 6){
      $("gleichung").innerHTML = ""; $("gleichung").hidden = true;
      $("auftrag").innerHTML = '<span class="text6">' + txT(A, 0) + '</span><br><span class="muted">' + t("tipp", { m: txT(A, 1) }) + "</span>";
    } else {
      $("gleichung").hidden = false;
      $("gleichung").innerHTML = bdi(z.L + " = " + z.R);
      $("auftrag").innerHTML = t("aufgabe") + (A.stufe === 7 ? ' <span class="muted">' + t("bruchTipp") + "</span>" : A.quad ? ' <span class="muted">' + t("quadTipp") + "</span>" : "");
    }
    // Stufe 8: zwei Felder x₁, x₂ und „keine Lösung“
    $("xLbl").textContent = A.quad ? "x₁ =" : "x ="; $("x2Lbl").hidden = !A.quad; $("antwort2").hidden = !A.quad; $("keineBtn").hidden = !A.quad;
    $("textLinkU").hidden = A.stufe !== 6;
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
    beantwortet = true; anzahl++;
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
    beantwortet = true; anzahl++;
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
  $("antwort").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefe(); } });   // preventDefault: sonst löst dasselbe Enter gleich „Weiter“ aus
  $("loesBtn").addEventListener("click", function(){
    if(!beantwortet){ beantwortet = true; anzahl++; serie = 0; $("meldung").className = "meldung schlecht"; $("meldung").innerHTML = t("falsch", { l: bdi("x = " + loesTxt(A)) }); $("punkte").textContent = t("punkte", { p: punkte, n: anzahl }); }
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
    $("textLinkU").textContent = t("textLink");
    if(!BSP.length) neueBeispiele(); else beispiele();
    stufenKnoepfe();
    if(A){ var war = beantwortet, msg = $("meldung").className; zeige(); if(war){ beantwortet = true; loesungZeigen(); $("meldung").className = msg; $("meldung").innerHTML = msg.indexOf("gut") >= 0 ? t("richtig") + " " + bdi("x = " + loesTxt(A)) : t("falsch", { l: bdi("x = " + loesTxt(A)) }); } }
  }
  // Start: ?stufe=N → gleich „Üben“ mit dieser Stufe
  (function(){
    var m = /[?&]stufe=(\d)/.exec(location.search);
    if(m && +m[1] >= 0 && +m[1] <= 8){ stufe = +m[1]; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(location.hash === "#ueben") setTimeout(function(){ zeigeTab("ueben"); }, 0);
  })();
  window.MS_GL_TEST = { textAufgabe: textAufgabe, wert: wert };   // für automatische Prüfungen
  window.MS_LANG = { apply: function(l){ if(GLT[l]){ lang = l; alles(); } } };
  lang = window.MS_MATH_LANG && GLT[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de";
  alles();
})();
