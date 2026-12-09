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
  function n(v){ return v < 0 ? "−" + Math.abs(v) : String(v); }
  function np(v){ return v < 0 ? "(−" + Math.abs(v) + ")" : String(v); }
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }

  // Wert einer Seite (HTML aus gen.js) für ein bestimmtes x – für die Probe
  function wert(h, x){
    var s = h.replace(/<span class="gl-fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "(($1)/($2))").replace(/<[^>]+>/g, "")
      .replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/")
      .replace(/(\d)\s*x/g, "$1*x").replace(/(\d)\s*\(/g, "$1*(").replace(/\)\s*\(/g, ")*(").replace(/\)\s*x/g, ")*x");
    try { return Function("x", "return " + s)(x); } catch(e){ return NaN; }
  }
  // x durch den Wert ersetzen (sichtbar, mit Malpunkt nach einer Zahl)
  function einsetzen(h, x){
    return h.split(/(<[^>]+>)/).map(function(teil){
      if(teil.charAt(0) === "<") return teil;
      return teil.replace(/(\d?)x/g, function(m, d){ return d ? d + " · " + np(x) : np(x); });
    }).join("");
  }
  function istZahl(h){ return /^−?\d+$/.test(h); }
  function rund(v){ return Math.round(v * 1e6) / 1e6; }

  function wegHTML(Z){
    return '<table class="weg" dir="ltr">' + Z.map(function(z, i){
      return '<tr' + (i === Z.length - 1 ? ' class="end"' : "") + '><td class="l">' + bdi(z.L) + '</td><td class="g">=</td><td class="r">' + bdi(z.R) + '</td><td class="o">' + (z.op ? bdi(MS_GL.op(z.op)) : "") + "</td></tr>";
    }).join("") + "</table>";
  }
  function probeHTML(A){
    var z = A.zeilen[0], x = A.x, l = rund(wert(z.L, x)), r = rund(wert(z.R, x));
    var h = "<b>" + t("probeH", { x: bdi("x = " + n(x)) }) + "</b><br>";
    h += t("links") + " " + bdi(einsetzen(z.L, x) + " = " + n(l)) + "<br>";
    h += t("rechts") + " " + bdi(istZahl(z.R) ? z.R : einsetzen(z.R, x) + " = " + n(r)) + "<br>";
    h += bdi(n(l) + " = " + n(r)) + " ✓ " + t("stimmt");
    return h;
  }
  function waageURL(A){ return "/waage/?l=" + encodeURIComponent(A.wl) + "&r=" + encodeURIComponent(A.wr) + "&von=gl&stufe=" + A.stufe; }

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
    $("stufen").innerHTML = MS_GL.stufen().slice(1).concat([MS_GL.stufen()[0]]).map(function(s){
      return '<button type="button" data-s="' + s[0] + '" aria-pressed="' + (s[0] === stufe ? "true" : "false") + '">' + s[1] + "</button>";
    }).join("");
    $("stufen").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  }
  function neueAufgabe(){
    A = MS_GL.neu(stufe); beantwortet = false; zweiterV = false;
    zeige();
    $("antwort").value = ""; try { $("antwort").focus({ preventScroll: true }); } catch(e){}
  }
  function zeige(){
    var z = A.zeilen[0];
    $("gleichung").innerHTML = bdi(z.L + " = " + z.R);
    $("auftrag").textContent = t("aufgabe");
    $("meldung").textContent = ""; $("meldung").className = "meldung";
    $("loesung").hidden = true;
    $("waageBtn").href = waageURL(A);
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
  }
  function loesungZeigen(){
    $("weg").innerHTML = wegHTML(A.zeilen);
    $("probe").innerHTML = probeHTML(A);
    $("loesung").hidden = false;
  }
  function lies(s){ s = String(s).replace(/\s/g, "").replace(/^x=/i, "").replace(/[−–]/g, "-").replace(",", "."); return s === "" ? NaN : Number(s); }
  function pruefe(){
    if(beantwortet) return;
    var e = $("antwort").value, v = lies(e);
    if(!isFinite(v)) return;
    var ok = Math.abs(v - A.x) < 1e-9;
    if(!ok && !zweiterV && msTippbar(e)){ zweiterV = true; msNochmal($("meldung")); return; }
    beantwortet = true; anzahl++;
    var m = $("meldung");
    if(ok){ punkte++; serie++; m.className = "meldung gut"; m.innerHTML = t("richtig") + " " + bdi("x = " + n(A.x)) + (serie >= 5 && serie % 5 === 0 ? " " + t("serie", { n: serie }) : "");
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); }
    else { serie = 0; m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi("x = " + n(A.x)) }); }
    loesungZeigen();
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
    $("weiter").focus();
  }
  $("pruefen").addEventListener("click", pruefe);
  $("antwort").addEventListener("keydown", function(e){ if(e.key === "Enter") pruefe(); });
  $("loesBtn").addEventListener("click", function(){
    if(!beantwortet){ beantwortet = true; anzahl++; serie = 0; $("meldung").className = "meldung schlecht"; $("meldung").innerHTML = t("falsch", { l: bdi("x = " + n(A.x)) }); $("punkte").textContent = t("punkte", { p: punkte, n: anzahl }); }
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
    $("antwort").placeholder = t("zahl");
    if(!BSP.length) neueBeispiele(); else beispiele();
    stufenKnoepfe();
    if(A){ var war = beantwortet, msg = $("meldung").className; zeige(); if(war){ beantwortet = true; loesungZeigen(); $("meldung").className = msg; $("meldung").innerHTML = msg.indexOf("gut") >= 0 ? t("richtig") + " " + bdi("x = " + n(A.x)) : t("falsch", { l: bdi("x = " + n(A.x)) }); } }
  }
  // Start: ?stufe=N → gleich „Üben“ mit dieser Stufe
  (function(){
    var m = /[?&]stufe=(\d)/.exec(location.search);
    if(m && +m[1] >= 0 && +m[1] <= 5){ stufe = +m[1]; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(location.hash === "#ueben") setTimeout(function(){ zeigeTab("ueben"); }, 0);
  })();
  window.MS_LANG = { apply: function(l){ if(GLT[l]){ lang = l; alles(); } } };
  lang = window.MS_MATH_LANG && GLT[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de";
  alles();
})();
