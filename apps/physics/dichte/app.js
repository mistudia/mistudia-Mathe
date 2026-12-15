// ============================================================
// physik/dichte/app.js – Kachel „Dichte und Kräfte“ (miStudia Physik, 15.12.2026)
// Erklärung: Würfel aus verschiedenen Stoffen im Wasserbecken (schwimmt/sinkt), Federkraftmesser auf Erde, Mond, Mars, Jupiter.
// Üben über die Aufgaben-Engine (Fach physics):
//   physics.dichte  Stufe 1 ρ = m : V (g, cm³) · 2 mit kg, l, m³, kg/m³            → Thema „dichte“
//   physics.kraft   Stufe 3 Gewichtskraft F = m · g · 4 Hooke F = D · s             → Thema „kraefte“
// Antworten als Größen mit Einheit (/physics-core/groessen.js), Toleranz 1 %.
// Lehrplan: Gymnasium NT7 1.1, Ph8 3.2 · Realschule Ph7 1, Ph8 1 · Mittelschule NT6 4 (apps/physics/curriculum/by.json).
// ============================================================
(function(){
  "use strict";
  var PD = window.PD, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var RHO = { sty: 0.02, holz: 0.5, eis: 0.92, wasser: 1, alu: 2.7, eisen: 7.9, gold: 19.3 };       // g/cm³
  var GK = { erde: 9.81, mond: 1.62, mars: 3.71, jupiter: 24.79 };                                    // N/kg
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function si(w, e){ return w * MS_GR.einheit(e).f; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var g, E, re, ziel, f, ctx, cv = {};
    if(lv === 1){
      var st = wahl(["holz", "eis", "alu", "eisen", "gold", "wasser"]), V = wahl([10, 20, 25, 40, 50, 80, 100, 125, 200, 250, 500]);
      g = { "ρ": RHO[st], m: RHO[st] * V, V: V }; E = { "ρ": "g/cm³", m: "g", V: "cm³" }; re = E;
      ziel = wahl(["ρ", "m", "V"]); ctx = ziel === "ρ" ? "unbekannt" : st === "wasser" ? "fluessig" : "koerper"; cv.s = st;
      f = { "ρ": "ρ = m : V", m: "m = ρ · V", V: "V = m : ρ" }[ziel];
    } else if(lv === 2){
      var st2 = wahl(["wasser", "holz", "alu", "eisen", "eis"]), Vl = wahl([0.5, 1, 1.5, 2, 2.5, 4, 5, 10]), rk = RHO[st2] * 1000;
      g = { "ρ": rk, m: rk * Vl / 1000, V: Vl / 1000 }; E = { "ρ": "kg/m³", m: "kg", V: "l" }; re = { "ρ": "kg/m³", m: "kg", V: "m³" };
      ziel = wahl(["ρ", "m", "V"]); ctx = ziel === "ρ" ? "unbekannt" : st2 === "wasser" ? "fluessig" : "koerper"; cv.s = st2;
      f = { "ρ": "ρ = m : V", m: "m = ρ · V", V: "V = m : ρ" }[ziel];
    } else if(lv === 3){
      var ko = wahl(["erde", "mond", "mars", "jupiter"]), mk = wahl([0.5, 2, 5, 8, 10, 12, 20, 25, 50, 70]), gr = mk < 1 || Math.random() < 0.25;
      g = { F: mk * GK[ko], m: mk, g: GK[ko] }; E = { F: "N", m: gr ? "g" : "kg", g: "N/kg" }; re = { F: "N", m: "kg", g: "N/kg" };
      ziel = wahl(["F", "F", "m", "g"]); ctx = ziel === "g" ? "kgG" : "kg"; cv.k = ko;
      f = { F: "F = m · g", m: "m = F : g", g: "g = F : m" }[ziel];
    } else {
      var D = wahl([0.5, 1, 2, 2.5, 4, 5, 10]), s = wahl([2, 3, 4, 5, 6, 8, 10, 12]), nm = Math.random() < 0.3;
      g = { F: D * s, D: D, s: s }; E = { F: "N", D: nm ? "N/m" : "N/cm", s: "cm" }; re = { F: "N", D: "N/cm", s: "cm" };
      ziel = wahl(["F", "D", "s"]); ctx = ziel === "D" ? "federD" : "feder";
      f = { F: "F = D · s", D: "D = F : s", s: "s = F : D" }[ziel];
    }
    var S = {}; Object.keys(g).forEach(function(k){ S[k] = si(g[k], re[k]); });
    var geg = Object.keys(g).filter(function(k){ return k !== ziel; }), e = MS_GR.einheit(E[ziel]);
    return { lv: lv, ctx: ctx, cv: cv, f: f, re: re, geg: geg.map(function(k){ return [k, S[k], E[k]]; }), ges: [ziel, E[ziel]], si: S[ziel], dim: e.dim.slice() };
  }
  function wert(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return A.geg[i]; return null; }
  function einsetzen(A){
    var zeilen = [], umr = A.geg.filter(function(x){ return x[2] !== A.re[x[0]]; });
    if(umr.length) zeilen.push(umr.map(function(x){ return x[0] + " = " + G(x[1], x[2]) + " = " + G(x[1], A.re[x[0]], 4); }).join(" · "));
    var rechts = A.f.split(" = ")[1].replace(/ρ|[mVFgDs]/g, function(m){ var w = wert(A, m); return w ? G(w[1], A.re[m], 4) : m; });
    return { zeilen: zeilen, ein: A.ges[0] + " = " + rechts };
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.01 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 4).replace(" ", " "); }
  function hinweise(A){ var E = einsetzen(A); return [t(A.lv <= 2 ? "f1" : A.lv === 3 ? "f2" : "f3"), E.zeilen.concat([E.ein + " = ?"]).join("<br>")]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.dichte", topics: ["dichte"], levels: [1, 2],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;
  var TASK2 = window.MS_TASK ? MS_TASK.register({ id: "physics.kraft", topics: ["kraefte"], levels: [3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung ----------
  function becken(rho, V){
    // Würfel mit Kantenlänge aus V; Wasseroberfläche bei y = 90. Schwimmt: Eintauchtiefe = ρ/ρ_Wasser · Kante
    var k = Math.max(14, Math.min(70, Math.cbrt(V) * 7)), x = 150 - k / 2, y;
    if(rho < 1) y = 90 - k * (1 - rho); else if(rho === 1) y = 120; else y = 200 - k;
    return '<svg viewBox="0 0 300 210" class="kreis" role="img" aria-hidden="true">' +
      '<rect x="20" y="90" width="260" height="110" fill="var(--wasser)"/><path d="M20 20 V200 H280 V20" fill="none" stroke="currentColor" stroke-width="3"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" rx="3" fill="var(--wuerfel)" stroke="currentColor" stroke-width="2"/></svg>';
  }
  function feder(F, D){
    var s = Math.max(6, Math.min(160, F / D * 100 * 8)), y1 = 70 + s, z = "M150 30 L150 40", n = 12;   // 8 px je cm, begrenzt
    for(var i = 0; i < n; i++){ var yy = 40 + (i + 0.5) * (y1 - 50) / n; z += " L" + (i % 2 ? 135 : 165) + " " + yy.toFixed(1); }
    z += " L150 " + (y1 - 10) + " L150 " + y1;
    return '<svg viewBox="0 0 300 ' + (y1 + 40) + '" class="kreis" role="img" aria-hidden="true"><line x1="100" y1="30" x2="200" y2="30" stroke="currentColor" stroke-width="5"/>' +
      '<path d="' + z + '" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="130" y="' + y1 + '" width="40" height="30" rx="4" fill="var(--wuerfel)" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="215" y1="40" x2="215" y2="' + (y1 - 10) + '" stroke="#7c3aed" stroke-width="2"/><text x="222" y="' + ((40 + y1) / 2).toFixed(0) + '" class="kt">s</text></svg>';
  }
  function erklaeren(){
    var st = $("eStoff").value, V = +$("eV").value, rho = RHO[st], m = rho * V;
    $("vV").textContent = G(V / 1e6, "cm³", 0);
    $("dBild").innerHTML = becken(rho, V);
    $("dRech").innerHTML = '<p><bdi dir="ltr"><b>' + esc(t("masse")) + ":</b> m = ρ · V = " + esc(G(rho * 1000, "g/cm³") + " · " + G(V / 1e6, "cm³", 0) + " = " + G(m / 1000, "g", 1)) + "</bdi></p><p><b>" +
      esc(rho < 1 ? t("schwimmt") : rho === 1 ? t("schwebt") : t("sinkt")) + "</b> (ρ " + (rho < 1 ? "<" : rho === 1 ? "=" : ">") + " 1 g/cm³)</p>";
    var ko = $("eOrt").value, mk = +$("eM").value, Dn = +$("eD").value, F = mk * GK[ko];
    $("vM").textContent = G(mk, "kg", 2); $("vD").textContent = G(Dn, "N/m", 0);
    $("kBild").innerHTML = feder(F, Dn);
    $("kRech").innerHTML = '<p><bdi dir="ltr">F_G = m · g = ' + esc(G(mk, "kg", 2) + " · " + G(GK[ko], "N/kg", 2) + " = " + G(F, "N", 2)) + "</bdi></p>" +
      '<p><bdi dir="ltr"><b>' + esc(t("dehnung")) + ":</b> s = F : D = " + esc(G(F, "N", 2) + " : " + G(Dn, "N/m", 0) + " = " + G(F / Dn, "cm", 1)) + "</bdi></p>";
  }

  // ---------- Üben ----------
  function ctxText(A){ return t("ctx")[A.ctx].replace("{s}", A.cv.s ? t("st")[A.cv.s] : "").replace("{k}", A.cv.k ? t("ko")[A.cv.k] : ""); }
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = ctxText(A);
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    var D = stufe >= 3 ? TASK2 : TASK;
    if(D){ A = MS_TASK.erzeuge(D.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){
    var E = einsetzen(A), r = A.re[A.ges[0]];
    return "<b>" + esc(t("loesungIst")) + ":</b><br><bdi dir=\"ltr\">" + esc(A.f) + "<br>" + E.zeilen.map(esc).join("<br>") + (E.zeilen.length ? "<br>" : "")
      + esc(E.ein) + " = " + esc(G(A.si, r, 4)) + (A.ges[1] !== r ? " = " + esc(G(A.si, A.ges[1], 4)) : "") + "</bdi>";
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
    if(C.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }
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
    ["titel", "vorschau", "d_h", "d_intro", "k_h", "k_intro", "f1", "f2", "f3", "f4", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tStoff").textContent = t("stoff"); $("tV").textContent = t("volumen"); $("tOrt").textContent = t("ort"); $("tM").textContent = t("masse"); $("tD").textContent = t("feder");
    var sw = $("eStoff").value || "holz"; $("eStoff").innerHTML = Object.keys(RHO).map(function(k){ return '<option value="' + k + '">' + esc(t("st")[k]) + " (" + esc(G(RHO[k] * 1000, "g/cm³", 2)) + ")</option>"; }).join(""); $("eStoff").value = sw;
    var ow = $("eOrt").value || "erde"; $("eOrt").innerHTML = Object.keys(GK).map(function(k){ return '<option value="' + k + '">' + esc(t("ko")[k]) + " (g = " + esc(G(GK[k], "N/kg", 2)) + ")</option>"; }).join(""); $("eOrt").value = ow;
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); erklaeren();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  ["eStoff", "eV", "eOrt", "eM", "eD"].forEach(function(id){ $(id).addEventListener("input", erklaeren); $(id).addEventListener("change", erklaeren); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && /^physics\.(dichte|kraft)$/.test(v.type)) stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && /^physics\.(dichte|kraft)$/.test(v.type)) ? "ueben" : "erkl");
})();
