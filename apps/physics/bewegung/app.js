// ============================================================
// physik/bewegung/app.js – Kachel „Bewegung“ (miStudia Physik, Vorschau, 15.12.2026)
// Erklärung: Diagramm-Vergleich aus /bewegung.js (gleichförmig ↔ gleichmäßig beschleunigt) + Formeln.
// Üben über die Aufgaben-Engine (/learning/task.js, Typ physics.bewegung, Fach physics):
//   Stufe 1 gleichförmig (s, v, t in m, m/s, s) · Stufe 2 mit Umrechnen (km/h, km, min) · Stufe 3 aus dem Stand beschleunigt (a, v, s, t).
// Antworten sind Größen mit Einheit (/physics-core/groessen.js): „60 m“, „0,06 km“ und „6000 cm“ gelten gleich;
// fehlt die Einheit oder passt sie nicht, gibt es einen Hinweis statt „falsch“. Toleranz 1 % (Rundung).
// Lehrplan Bayern: Ph8 3.1 (Geschwindigkeit, Beschleunigung), Ph10 3 (Bewegungen) – apps/physics/curriculum/by.json.
// ============================================================
(function(){
  "use strict";
  var PB = window.PB, lang = window.MS_CORE ? MS_CORE.sprache(PB) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PB[lang] && PB[lang][k]) || PB.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 2 : st }); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  // Größe im Aufgabenobjekt: [Zeichen, SI-Wert, Anzeige-Einheit]
  function erzeugeA(lv){
    var ctx, g = {}, ges, art;
    if(lv === 1){
      var C = wahl([["lauf", 3, 6, 10, 120], ["rad", 4, 8, 20, 300], ["zug", 20, 40, 30, 600], ["auto", 25, 35, 10, 300]]);
      ctx = C[0]; var v = zuf(C[1], C[2]), tt = zuf(C[3] / 5, C[4] / 5) * 5;
      g = { s: v * tt, v: v, t: tt }; ges = wahl(["s", "v", "t"]);
      art = "gl"; return baue(lv, ctx, art, g, ges, { s: "m", v: "m/s", t: "s" });
    }
    if(lv === 2){
      ctx = wahl(["auto", "zug"]);
      var kmh = wahl([36, 54, 72, 90, 108, 126]), ms = kmh / 3.6;
      var variante = zuf(1, 4);
      if(variante === 1){ var tm = wahl([5, 10, 12, 15, 20, 30, 40]); g = { s: ms * tm * 60, v: ms, t: tm * 60 }; return baue(lv, ctx, "gl", g, "s", { s: "km", v: "km/h", t: "min" }); }
      if(variante === 2){ var tm2 = wahl([5, 10, 12, 15, 20, 30, 40]); g = { s: ms * tm2 * 60, v: ms, t: tm2 * 60 }; return baue(lv, ctx, "gl", g, "v", { s: "km", v: "km/h", t: "min" }); }
      if(variante === 3){ var ts = zuf(2, 12) * 5; g = { s: ms * ts, v: ms, t: ts }; return baue(lv, ctx, "gl", g, "s", { s: "m", v: "km/h", t: "s" }); }
      var ts2 = zuf(2, 12) * 5; g = { s: ms * ts2, v: ms, t: ts2 }; return baue(lv, ctx, "gl", g, "v", { s: "m", v: "km/h", t: "s" });
    }
    var C3 = wahl([["autoA", 2, 4], ["radA", 1, 2], ["skate", 1, 3]]);
    ctx = C3[0]; var a = zuf(C3[1], C3[2]), t3 = zuf(2, 10);
    g = { a: a, t: t3, v: a * t3, s: a * t3 * t3 / 2 };
    var ziel = wahl(["v", "s", "a", "t"]), geg;
    if(ziel === "v") geg = ["a", "t"]; else if(ziel === "s") geg = ["a", "t"]; else if(ziel === "a") geg = ["v", "t"]; else geg = ["v", "a"];
    return baue(lv, ctx, "be", g, ziel, { s: "m", v: "m/s", t: "s", a: "m/s²" }, geg);
  }
  function baue(lv, ctx, art, g, ges, E, geg){
    geg = geg || ["s", "v", "t"].filter(function(k){ return k !== ges; });
    var e = MS_GR.einheit(E[ges]);
    return { lv: lv, ctx: ctx, art: art, geg: geg.map(function(k){ return [k, g[k], E[k]]; }), ges: [ges, E[ges]], si: g[ges], dim: e.dim.slice() };
  }
  function formelVon(A){
    var k = A.ges[0];
    if(A.art === "gl") return k === "s" ? "s = v · t" : k === "v" ? "v = s : t" : "t = s : v";
    if(k === "v") return "v = a · t"; if(k === "s") return "s = ½ · a · t²"; if(k === "a") return "a = v : t"; return "t = v : a";
  }
  function wert(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return A.geg[i]; return null; }
  // Einsetzen (in SI, bei Stufe 2 mit Umrechnung davor)
  function einsetzen(A){
    var k = A.ges[0], f = formelVon(A), rechts = f.split(" = ")[1], si = { s: "m", v: "m/s", t: "s", a: "m/s²" };
    var zeilen = [];
    var umr = A.geg.filter(function(x){ return x[2] !== si[x[0]]; });
    if(umr.length) zeilen.push(umr.map(function(x){ return x[0] + " = " + G(x[1], x[2]) + " = " + G(x[1], si[x[0]], 3); }).join(" · "));
    var ein = rechts.replace(/\b([svat])\b/g, function(m){ var w = wert(A, m); return w ? G(w[1], si[m], 3) : m; });
    return { zeilen: zeilen, ein: k + " = " + ein };
  }

  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.01 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.bewegung", subject: "physics", topics: ["geschwindigkeit"], levels: [1, 2],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); },
    check: checkA,
    answer: function(A){ return G(A.si, A.ges[1], 3).replace(" ", " "); },
    hints: function(A){ var E = einsetzen(A); return [t(A.art === "gl" ? "f1" : "f2"), E.zeilen.concat([E.ein + " = ?"]).join("<br>")]; }
  }) : null;
  // Stufe 3 als eigener Typ, damit sie beim Thema „beschleunigung“ zählt (der Server nimmt das erste Thema eines Typs)
  var TASK3 = window.MS_TASK ? MS_TASK.register({ id: "physics.beschleunigung", subject: "physics", topics: ["beschleunigung"], levels: [3],
    generate: function(seed){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(3); }); },
    check: checkA, answer: TASK && TASK.answer, hints: TASK && TASK.hints
  }) : null;

  // ---------- Oberfläche ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2])) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    var id = stufe === 3 && TASK3 ? TASK3.id : TASK ? TASK.id : null;
    if(id){
      A = MS_TASK.erzeuge(id, { level: stufe });
      if(A.__t.level !== stufe || (A.__t.id === "physics.beschleunigung" && stufe !== 3)){ stufe = A.__t.level; stufenKnoepfe(); }
    } else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){
    var E = einsetzen(A);
    return "<b>" + esc(t("loesungIst")) + ":</b><br><bdi dir=\"ltr\">" + esc(formelVon(A)) + "<br>" + E.zeilen.map(esc).join("<br>") + (E.zeilen.length ? "<br>" : "")
      + esc(E.ein) + " = " + esc(G(A.si, { s: "m", v: "m/s", t: "s", a: "m/s²" }[A.ges[0]], 3)) + (A.ges[1] !== { s: "m", v: "m/s", t: "s", a: "m/s²" }[A.ges[0]] ? " = " + esc(G(A.si, A.ges[1], 3)) : "") + "</bdi>";
  }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefe(){
    if(fertig) return;
    var C = checkA(A, $("eingabe").value), m = $("meldung");
    if(C.ungueltig){ m.className = "meldung schlecht"; m.textContent = C.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(C.ungueltig); return; }
    versuch++;
    if(C.ok){ m.className = "meldung gut"; m.textContent = t("richtig"); ende(true); return; }
    m.className = "meldung schlecht";
    if(C.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }   // falsche Einheit: Hinweis, kein Versuch
    if(versuch < 2){ m.textContent = t("falsch"); return; }
    m.textContent = t("falsch2"); ende(false);
  }
  function stand(){ $("stand").textContent = anzahl ? t("stand", { r: richtig, n: anzahl }) : ""; }
  function stufenKnoepfe(){ document.querySelectorAll("#stufen button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.s === stufe)); b.textContent = t("s" + b.dataset.s); }); }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    $("titel").textContent = t("titel"); $("vorschau").textContent = t("vorschau");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("merkeH").textContent = t("merke_h"); $("f1").textContent = t("f1"); $("f2").textContent = t("f2"); $("f3").textContent = t("f3"); $("zeichen").textContent = t("zeichen");
    $("lehrplan").textContent = t("lehrplan"); $("zurueck").textContent = "‹ " + t("zurueck");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe();
    if(A){ var alt = $("meldung").textContent; zeigeAufgabe(); if(fertig) $("uLoes").innerHTML = loesungHtml(); if(!alt) $("meldung").textContent = ""; }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PB[l]){ lang = l; alles(); if(window.MS_BEW && MS_BEW.sprache) MS_BEW.sprache(l); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && /^physics\.(bewegung|beschleunigung)$/.test(v.type)) stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || v ? "ueben" : "erkl");
})();
