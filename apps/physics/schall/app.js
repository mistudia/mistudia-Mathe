// ============================================================
// physik/schall/app.js – Kachel „Schall“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Oszilloskop – Frequenz (50 Hz … 4 kHz, logarithmischer Regler) und Lautstärke; Ton über Web Audio (Sinus, leise begrenzt).
// Erklärung 2: Echo – Abstand zur Wand 5 … 200 m, Klatschen: Schallpuls läuft in echter Zeit hin und zurück, Echo erklingt nach t = 2s : c.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.schall:
//   Stufe 1 Frequenz/Periodendauer · 2 Schallgeschwindigkeit (s = c·t) · 3 Echo (s = c·t : 2) · 4 Wellenlänge (λ = c : f)
//   Thema „schall“, Stufe 4 „schwingungen-wellen“ (task.thema).
// ============================================================
(function(){
  "use strict";
  var PD = window.PSC, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var C_LUFT = 343, C_WASSER = 1480;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return e ? MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }) : zahl(si); }
  function zahl(x){ var s = String(Math.round(x * 1000) / 1000); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, c;
    if(lv === 1){
      A.art = wahl(["fT", "Tf", "nt"]);
      if(A.art === "fT"){ w.f = wahl([100, 125, 200, 250, 400, 500, 800, 1000]); w.T = 1 / w.f; A.geg = [["T", w.T, "ms"]]; A.ges = ["f", "Hz"]; A.si = w.f; }
      else if(A.art === "Tf"){ w.f = wahl([50, 100, 200, 250, 400, 500, 1000, 2000]); w.T = 1 / w.f; A.geg = [["f", w.f, "Hz"]]; A.ges = ["T", "ms"]; A.si = w.T; }
      else { w.n = wahl([20, 30, 50, 100, 150, 200]); w.t = wahl([0.1, 0.2, 0.25, 0.5]); w.f = w.n / w.t; A.geg = [["n", w.n, ""], ["t", w.t, "s"]]; A.ges = ["f", "Hz"]; A.si = w.f; }
    } else if(lv === 2){
      A.art = wahl(["gew", "gew", "gewT", "wasser"]); c = w.c = A.art === "wasser" ? C_WASSER : C_LUFT;
      if(A.art === "gewT"){ w.s = wahl([0.5, 1, 1.5, 2, 3, 5]) * 1000; w.t = w.s / c; A.geg = [["s", w.s, "km"], ["c", c, "m/s"]]; A.ges = ["t", "s"]; A.si = w.t; }
      else { w.t = A.art === "wasser" ? wahl([0.5, 1, 2, 3]) : wahl([2, 3, 4.5, 6, 9, 12]); w.s = c * w.t; A.geg = [["t", w.t, "s"], ["c", c, "m/s"]]; A.ges = ["s", w.s >= 1000 ? "km" : "m"]; A.si = w.s; }
    } else if(lv === 3){
      A.art = wahl(["berg", "berg", "lot", "echoZeit"]); c = w.c = A.art === "lot" ? C_WASSER : C_LUFT;
      if(A.art === "echoZeit"){ w.s = wahl([17, 34, 50, 85, 100, 170]); w.t = 2 * w.s / c; A.geg = [["s", w.s, "m"], ["c", c, "m/s"]]; A.ges = ["t", "s"]; A.si = w.t; }
      else { w.t = A.art === "lot" ? wahl([0.2, 0.5, 1, 2, 4]) : wahl([0.4, 0.6, 1, 1.5, 2, 3]); w.s = c * w.t / 2; A.geg = [["t", w.t, "s"], ["c", c, "m/s"]]; A.ges = ["s", w.s >= 1000 ? "km" : "m"]; A.si = w.s; }
    } else {
      A.art = wahl(["lambda", "lambda", "lambdaF", "ultra"]); c = w.c = C_LUFT;
      if(A.art === "lambdaF"){ w.l = wahl([0.25, 0.5, 1, 2, 3.43]); w.f = c / w.l; A.geg = [["λ", w.l, w.l < 1 ? "cm" : "m"], ["c", c, "m/s"]]; A.ges = ["f", "Hz"]; A.si = w.f; }
      else { w.f = A.art === "ultra" ? wahl([40, 50, 60, 80]) * 1000 : wahl([100, 200, 440, 1000, 2000, 5000]); w.l = c / w.f; A.geg = [["f", w.f, A.art === "ultra" ? "kHz" : "Hz"], ["c", c, "m/s"]]; A.ges = ["λ", w.l >= 1 ? "m" : w.l >= 0.02 ? "cm" : "mm"]; A.si = w.l; }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return G(A.geg[i][1], A.geg[i][2], 4); return ""; }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3);
    switch(A.art){
      case "fT": return ["f = 1 : T", "f = 1 : " + geg(A, "T") + " = " + e];
      case "Tf": return ["T = 1 : f", "T = 1 : " + geg(A, "f") + " = " + e];
      case "nt": return ["f = n : t", "f = " + zahl(w.n) + " : " + geg(A, "t") + " = " + e];
      case "gewT": return ["s = c · t → t = s : c", "t = " + G(w.s, "m", 4) + " : " + geg(A, "c") + " = " + e];
      case "gew": case "wasser": return ["s = c · t", "s = " + geg(A, "c") + " · " + geg(A, "t") + " = " + e];
      case "echoZeit": return ["s = c · t : 2 → t = 2 · s : c", "t = 2 · " + geg(A, "s") + " : " + geg(A, "c") + " = " + e];
      case "berg": case "lot": return ["s = c · t : 2", "s = " + geg(A, "c") + " · " + geg(A, "t") + " : 2 = " + e];
      case "lambdaF": return ["λ = c : f → f = c : λ", "f = " + geg(A, "c") + " : " + G(w.l, "m", 3) + " = " + e];
      default: return ["λ = c : f", "λ = " + geg(A, "c") + " : " + G(w.f, "Hz", 3) + " = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t("f" + A.lv)), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.schall", topics: ["schall", "schwingungen-wellen"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = level === 4 ? "schwingungen-wellen" : "schall"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Ton (Web Audio) ----------
  var AC = null, OSZ = null, GAIN = null, AUS = 0;
  function ac(){ if(!AC){ var K = window.AudioContext || window.webkitAudioContext; if(!K) return null; try { AC = new K(); } catch(e){ return null; } } if(AC.state === "suspended") AC.resume(); return AC; }
  function pegel(v){ return 0.18 * Math.pow(v / 100, 2); }   // höchstens 0,18 – bewusst leise
  function tonAn(){
    var a = ac(); if(!a){ $("oHinw").textContent = t("keinTon"); return; }
    if(!OSZ){ OSZ = a.createOscillator(); GAIN = a.createGain(); OSZ.type = "sine"; GAIN.gain.value = 0; OSZ.connect(GAIN); GAIN.connect(a.destination); OSZ.start(); }
    OSZ.frequency.setTargetAtTime(OS.f, a.currentTime, 0.01); GAIN.gain.setTargetAtTime(pegel(OS.v), a.currentTime, 0.02);
    clearTimeout(AUS); AUS = setTimeout(tonAus, 2500); $("oPlay").textContent = t("stopp"); document.body.dataset.ton = "an";
  }
  function tonAus(){
    clearTimeout(AUS); $("oPlay").textContent = t("spielen"); document.body.dataset.ton = "aus";
    if(!OSZ) return; var o = OSZ, g = GAIN; OSZ = null; GAIN = null;
    g.gain.setTargetAtTime(0, AC.currentTime, 0.02); setTimeout(function(){ try { o.stop(); o.disconnect(); g.disconnect(); } catch(e){} }, 200);
  }
  function knall(wann, staerke){   // kurzer Rauschstoß für Klatschen und Echo
    var a = ac(); if(!a) return;
    var n = Math.floor(a.sampleRate * 0.05), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for(var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    var q = a.createBufferSource(), g = a.createGain(); q.buffer = b; g.gain.value = 0.35 * staerke; q.connect(g); g.connect(a.destination); q.start(a.currentTime + wann);
  }

  // ---------- Erklärung 1: Oszilloskop ----------
  var OS = { f: 440, v: 60 }, FMIN = 50, FMAX = 4000, FENSTER = 0.02;   // 20 ms Zeitfenster
  function fAusRegler(x){ var f = FMIN * Math.pow(FMAX / FMIN, x / 1000); return f < 200 ? Math.round(f) : f < 1000 ? Math.round(f / 5) * 5 : Math.round(f / 10) * 10; }
  function reglerAusF(f){ return Math.round(1000 * Math.log(f / FMIN) / Math.log(FMAX / FMIN)); }
  function oszi(){
    var W = 600, H = 220, x0 = 40, x1 = 580, ym = 105, amp = 80 * OS.v / 100, d = "", N = 1400;
    for(var i = 0; i <= N; i++){ var tt = FENSTER * i / N, x = x0 + (x1 - x0) * i / N, y = ym - amp * Math.sin(2 * Math.PI * OS.f * tt); d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
    var h = '<line x1="' + x0 + '" y1="' + ym + '" x2="' + x1 + '" y2="' + ym + '" stroke="currentColor" opacity=".35"/><line x1="' + x0 + '" y1="20" x2="' + x0 + '" y2="190" stroke="currentColor" opacity=".35"/>';
    for(var ms = 0; ms <= 20; ms += 5){ var xx = x0 + (x1 - x0) * ms / 20; h += '<line x1="' + xx + '" y1="186" x2="' + xx + '" y2="194" stroke="currentColor"/><text x="' + xx + '" y="210" class="kt" text-anchor="middle">' + ms + "</text>"; }
    h += '<text x="' + x1 + '" y="182" class="kt" text-anchor="end">' + esc(t("zeitachse")) + " (ms)</text>";
    h += '<path d="' + d + '" fill="none" stroke="#6d28d9" stroke-width="2.2"/>';
    var T = 1 / OS.f;
    if(T >= 0.002 && amp > 6){   // eine Periode markieren
      var xa = x0 + (x1 - x0) * (0.25 / OS.f) / FENSTER, xb = xa + (x1 - x0) * T / FENSTER, yy = ym - amp - 10;
      h += '<path d="M' + xa.toFixed(1) + " " + (yy + 6) + " L" + xa.toFixed(1) + " " + yy + " L" + xb.toFixed(1) + " " + yy + " L" + xb.toFixed(1) + " " + (yy + 6) + '" fill="none" stroke="#dc2626" stroke-width="2"/><text x="' + ((xa + xb) / 2).toFixed(1) + '" y="' + (yy - 5) + '" class="kt b" text-anchor="middle" fill="#dc2626">T</text>';
    }
    $("oBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgO" data-f="' + OS.f + '" role="img" aria-label="' + esc(t("o_h")) + '">' + h + "</svg>";
    var art = OS.f < 250 ? "ton_tief" : OS.f < 1000 ? "ton_mittel" : "ton_hoch";
    $("vF").textContent = G(OS.f, OS.f >= 1000 ? "kHz" : "Hz", 3); $("vV").textContent = OS.v + " %";
    $("oWerte").innerHTML = '<p><b>' + esc(t(art)) + '</b></p><p><bdi dir="ltr">' + esc(t("periode") + ": T = 1 : f = 1 : " + G(OS.f, "Hz", 4) + " = " + G(T, "ms", 2)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("wellenl") + ": λ = c : f = " + G(C_LUFT, "m/s", 3) + " : " + G(OS.f, "Hz", 4) + " = " + G(C_LUFT / OS.f, C_LUFT / OS.f >= 1 ? "m" : "cm", 2)) + "</bdi></p>";
    if(OSZ) tonAn();
  }

  // ---------- Erklärung 2: Echo ----------
  var EC = { s: 50, lauf: 0 };
  function echoBild(p){   // p = Anteil der Laufzeit (0 … 1) oder null
    var W = 600, H = 170, xp = 50, xw = xp + 22 + (W - 100) * EC.s / 200, yb = 140, h = "";
    h += '<line x1="10" y1="' + yb + '" x2="590" y2="' + yb + '" stroke="currentColor" opacity=".4"/>';
    h += '<g transform="translate(' + xp + " " + yb + ')"><circle cx="0" cy="-62" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M0 -52 L0 -22 M0 -22 L-10 0 M0 -22 L10 0 M0 -44 L14 -36 M0 -44 L14 -50" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    h += '<rect x="' + xw.toFixed(1) + '" y="30" width="16" height="' + (yb - 30) + '" class="wand"/>';
    h += '<path d="M' + (xp + 14) + " 15 L" + xw.toFixed(1) + ' 15" stroke="currentColor" stroke-width="1.5" marker-start="url(#ep)" marker-end="url(#ep)"/><text x="' + ((xp + 14 + xw) / 2).toFixed(1) + '" y="12" class="kt" text-anchor="middle">s = ' + esc(G(EC.s, "m", 3)) + "</text>";
    if(p != null && p < 1){
      var hin = p < 0.5, q = hin ? p * 2 : (p - 0.5) * 2, x = hin ? xp + 14 + (xw - xp - 14) * q : xw - (xw - xp - 14) * q, k = hin ? 1 : -1;
      for(var j = 0; j < 3; j++) h += '<path d="M' + (x - k * j * 9).toFixed(1) + " " + (yb - 85) + " Q" + (x - k * j * 9 + k * 16).toFixed(1) + " " + (yb - 55) + " " + (x - k * j * 9).toFixed(1) + " " + (yb - 25) + '" fill="none" stroke="#2563eb" stroke-width="3" opacity="' + (1 - j * 0.3) + '"/>';
    }
    $("eBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis" id="svgE" role="img" aria-label="' + esc(t("e_h")) + '"><defs><marker id="ep" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs>' + h + "</svg>";
  }
  function echoWerte(){
    var tl = 2 * EC.s / C_LUFT;
    $("vS").textContent = G(EC.s, "m", 3);
    $("eWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("laufzeit") + ": t = 2 · s : c = 2 · " + G(EC.s, "m", 3) + " : " + G(C_LUFT, "m/s", 3) + " = " + G(tl, "s", 2)) + '</bdi></p><p id="eUrteil"><b>' + esc(t(tl >= 0.1 ? "echoJa" : "echoNein")) + "</b></p>";
  }
  function klatschen(){
    var tl = 2 * EC.s / C_LUFT, t0 = performance.now(), nr = ++EC.lauf;
    knall(0, 1); knall(tl, 0.45);
    (function schritt(){ if(nr !== EC.lauf) return; var p = (performance.now() - t0) / 1000 / tl; echoBild(p); if(p < 1) requestAnimationFrame(schritt); else document.body.dataset.echo = String(nr); })();
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    if(TASK){ A = MS_TASK.erzeuge(TASK.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){ return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + wegZeilen(A).map(esc).join("<br>") + "</bdi>"; }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefe(){
    if(fertig) return;
    var Cc = checkA(A, $("eingabe").value), m = $("meldung");
    if(Cc.ungueltig){ m.className = "meldung schlecht"; m.textContent = Cc.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(Cc.ungueltig); return; }
    versuch++;
    if(Cc.ok){ m.className = "meldung gut"; m.textContent = t("richtig"); ende(true); return; }
    m.className = "meldung schlecht";
    if(Cc.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }
    if(versuch < 2){ m.textContent = t("falsch"); return; }
    m.textContent = t("falsch2"); ende(false);
  }
  function stand(){ $("stand").textContent = anzahl ? t("stand", { r: richtig, n: anzahl }) : ""; }
  function stufenKnoepfe(){ document.querySelectorAll("#stufen button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.s === stufe)); b.textContent = t("s" + b.dataset.s); }); }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k !== "erkl") tonAus();
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "o_h", "o_intro", "e_h", "e_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tF").textContent = t("frequenz"); $("tV").textContent = t("lautst"); $("oPlay").textContent = t(OSZ ? "stopp" : "spielen"); $("oGabel").textContent = t("stimmgabel"); $("oHinw").textContent = t("leise");
    $("tS").textContent = t("abstand"); $("eKlatsch").textContent = t("klatschen");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); oszi(); echoBild(null); echoWerte();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("oF").value = reglerAusF(OS.f);
  $("oF").addEventListener("input", function(){ OS.f = fAusRegler(+$("oF").value); oszi(); });
  $("oV").addEventListener("input", function(){ OS.v = +$("oV").value; oszi(); });
  $("oPlay").addEventListener("click", function(){ if(OSZ) tonAus(); else tonAn(); });
  $("oGabel").addEventListener("click", function(){ OS.f = 440; $("oF").value = reglerAusF(440); oszi(); tonAn(); });
  $("eS").addEventListener("input", function(){ EC.s = +$("eS").value; EC.lauf++; echoBild(null); echoWerte(); });
  $("eKlatsch").addEventListener("click", klatschen);
  document.addEventListener("visibilitychange", function(){ if(document.hidden) tonAus(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.schall") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.schall") ? "ueben" : "erkl");
})();
