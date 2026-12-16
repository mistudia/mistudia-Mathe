// ============================================================
// physik/stromkreis/app.js – Kachel „Stromkreise“ (miStudia Physik, 15.12.2026, Wunsch Markus: zum Zusammenstecken + Vergleich mit dem Wasserkreislauf)
// Steckbrett: 5 × 3 Punkte, jede Lücke (waagrecht/senkrecht) nimmt ein Bauteil auf: Kabel, Lampe (10 Ω), Widerstand (20 Ω), Schalter (an/aus), Batterie (4,5 V, Innenwiderstand 0,2 Ω, umdrehbar).
// Rechnung: Knotenpotentialverfahren (Leitwerte, Batterie als Stromquelle mit Innenleitwert), kleine Ableitung je Knoten gegen Masse → immer lösbar.
// Kurzschluss: Batteriestrom > 3 A. Lampenhelligkeit ~ Leistung. Strompfeile/Wasserfluss als laufende Striche, Tempo ~ Stromstärke.
// 16.12.2026: Karte „Nebeneinander“ (Vorlage „Strom & Wasser“ von Markus): Strom- und Wasserkreis mit gemeinsamen Reglern U und R, I = Q; Tabelle mit Spalte „Bedeutung“.
// Ansicht „Wasserkreislauf“: dieselbe Schaltung als Rohre, Pumpe, Wasserräder, Engstellen, Ventile (Modell aus dem Merke-Kasten).
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.stromkreis, Thema stromkreise:
//   Stufe 1 Reihe: I = U : (R₁ + R₂) · 2 Parallel: I = U : R₁ + U : R₂ · 3 Teilspannung U₁ = R₁ · I · 4 Ersatzwiderstand (Reihe/parallel)
// ============================================================
(function(){
  "use strict";
  var PD = window.PK, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function IA(i){ return Math.abs(i) >= 1 ? G(i, "A", 2) : G(i, "mA", 0); }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    w.R1 = wahl([10, 20, 30, 40, 50, 60, 100]); w.R2 = wahl([10, 20, 30, 40, 60, 80]); w.U = wahl([3, 4.5, 6, 9, 12, 24]);
    if(lv === 1){ A.art = "reiheI"; w.I = w.U / (w.R1 + w.R2); A.geg = [["U", w.U, "V"], ["R₁", w.R1, "Ω"], ["R₂", w.R2, "Ω"]]; A.ges = ["I", w.I < 1 ? "mA" : "A"]; A.si = w.I; }
    else if(lv === 2){ A.art = "parI"; w.I = w.U / w.R1 + w.U / w.R2; A.geg = [["U", w.U, "V"], ["R₁", w.R1, "Ω"], ["R₂", w.R2, "Ω"]]; A.ges = ["I", w.I < 1 ? "mA" : "A"]; A.si = w.I; }
    else if(lv === 3){ A.art = "teilU"; w.I = w.U / (w.R1 + w.R2); w.U1 = w.R1 * w.I; A.geg = [["U", w.U, "V"], ["R₁", w.R1, "Ω"], ["R₂", w.R2, "Ω"]]; A.ges = ["U₁", "V"]; A.si = w.U1; }
    else { A.art = wahl(["ersatzR", "ersatzR", "reiheR"]); w.R = A.art === "reiheR" ? w.R1 + w.R2 : w.R1 * w.R2 / (w.R1 + w.R2); A.geg = [["R₁", w.R1, "Ω"], ["R₂", w.R2, "Ω"]]; A.ges = ["R", "Ω"]; A.si = w.R; }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return G(A.geg[i][1], A.geg[i][2], 4); return ""; }
  function wegZeilen(A){
    var w = A.w, e = G(A.si, A.ges[1], 3);
    switch(A.art){
      case "reiheI": return ["R = R₁ + R₂; I = U : R", "R = " + geg(A, "R₁") + " + " + geg(A, "R₂") + " = " + G(w.R1 + w.R2, "Ω", 2) + "; I = " + geg(A, "U") + " : " + G(w.R1 + w.R2, "Ω", 2) + " = " + e];
      case "parI": return ["I = I₁ + I₂ = U : R₁ + U : R₂", "I = " + geg(A, "U") + " : " + geg(A, "R₁") + " + " + geg(A, "U") + " : " + geg(A, "R₂") + " = " + IA(w.U / w.R1) + " + " + IA(w.U / w.R2) + " = " + e];
      case "teilU": return ["I = U : (R₁ + R₂); U₁ = R₁ · I", "I = " + geg(A, "U") + " : " + G(w.R1 + w.R2, "Ω", 2) + " = " + IA(w.I) + "; U₁ = " + geg(A, "R₁") + " · " + IA(w.I) + " = " + e];
      case "reiheR": return ["R = R₁ + R₂", "R = " + geg(A, "R₁") + " + " + geg(A, "R₂") + " = " + e];
      default: return ["1 : R = 1 : R₁ + 1 : R₂ → R = R₁ · R₂ : (R₁ + R₂)", "R = " + geg(A, "R₁") + " · " + geg(A, "R₂") + " : (" + geg(A, "R₁") + " + " + geg(A, "R₂") + ") = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return G(A.si, A.ges[1], 3); }
  function hinweise(A){ return [esc(t(A.lv === 1 || A.lv === 3 ? "f2" : A.lv === 2 ? "f3" : A.art === "reiheR" ? "f2" : "f3")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.stromkreis", topics: ["stromkreise"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = "stromkreise"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Steckbrett ----------
  var NX = 5, NY = 3, DX = 120, DY = 105, X0 = 60, Y0 = 45, UB = 4.5, RI = 0.2, RL = 10, RW = 20;
  var B = {}, werkzeug = "lampe", wasser = false;   // B[kante] = { typ, an (Schalter), um (Batterie umgedreht) }
  function knoten(i, j){ return j * NX + i; }
  function kanten(){ var L = []; for(var j = 0; j < NY; j++) for(var i = 0; i < NX; i++){ if(i < NX - 1) L.push("h-" + i + "-" + j); if(j < NY - 1) L.push("v-" + i + "-" + j); } return L; }
  function enden(k){ var p = k.split("-"), i = +p[1], j = +p[2]; return p[0] === "h" ? [knoten(i, j), knoten(i + 1, j)] : [knoten(i, j), knoten(i, j + 1)]; }
  function pos(n){ return [X0 + DX * (n % NX), Y0 + DY * Math.floor(n / NX)]; }
  var VORLAGEN = {
    reihe: { "h-0-0": "kabel", "h-1-0": "lampe", "h-2-0": "kabel", "h-3-0": "lampe", "v-4-0": "kabel", "v-4-1": "kabel", "h-0-2": "kabel", "h-1-2": "kabel", "h-2-2": "kabel", "h-3-2": "kabel", "v-0-0": "kabel", "v-0-1": "batt" },
    par: { "h-0-0": "kabel", "h-1-0": "kabel", "h-2-0": "kabel", "h-3-0": "kabel", "v-2-0": "lampe", "v-2-1": "kabel", "v-4-0": "lampe", "v-4-1": "kabel", "h-0-2": "kabel", "h-1-2": "kabel", "h-2-2": "kabel", "h-3-2": "kabel", "v-0-0": "kabel", "v-0-1": "batt" },
    schalter: { "h-0-0": "kabel", "h-1-0": "kabel", "h-2-0": "lampe", "h-3-0": "kabel", "v-4-0": "kabel", "v-4-1": "kabel", "h-0-2": "kabel", "h-1-2": "kabel", "h-2-2": "schalter", "h-3-2": "kabel", "v-0-0": "kabel", "v-0-1": "batt" },
    kurz: { "h-0-0": "kabel", "h-1-0": "kabel", "h-2-0": "kabel", "h-3-0": "kabel", "v-2-0": "kabel", "v-2-1": "kabel", "v-4-0": "lampe", "v-4-1": "kabel", "h-0-2": "kabel", "h-1-2": "kabel", "h-2-2": "kabel", "h-3-2": "kabel", "v-0-0": "kabel", "v-0-1": "batt" }
  };
  function vorlage(n){ B = {}; var V = VORLAGEN[n] || {}; Object.keys(V).forEach(function(k){ B[k] = { typ: V[k], an: false, um: false }; }); brett(); }
  // Knotenanalyse: G · φ = J
  function rechne(){
    var N = NX * NY, M = [], J = [], i, k, hatBatt = false;
    for(i = 0; i < N; i++){ M.push(new Array(N).fill(0)); J.push(0); M[i][i] = 1e-9; }
    function leit(a, b, g){ M[a][a] += g; M[b][b] += g; M[a][b] -= g; M[b][a] -= g; }
    Object.keys(B).forEach(function(k){
      var e = B[k], ab = enden(k), a = ab[0], b = ab[1];
      if(e.typ === "kabel") leit(a, b, 1e3);
      else if(e.typ === "lampe") leit(a, b, 1 / RL);
      else if(e.typ === "wid") leit(a, b, 1 / RW);
      else if(e.typ === "schalter"){ if(e.an) leit(a, b, 1e3); }
      else if(e.typ === "batt"){ hatBatt = true; var plus = e.um ? a : b, minus = e.um ? b : a; leit(a, b, 1 / RI); J[plus] += UB / RI; J[minus] -= UB / RI; }
    });
    // Gauß mit Pivot
    for(var c = 0; c < N; c++){
      var p = c; for(var r = c + 1; r < N; r++) if(Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      var tmp = M[c]; M[c] = M[p]; M[p] = tmp; var tj = J[c]; J[c] = J[p]; J[p] = tj;
      for(r = c + 1; r < N; r++){ var f = M[r][c] / M[c][c]; if(!f) continue; for(k = c; k < N; k++) M[r][k] -= f * M[c][k]; J[r] -= f * J[c]; }
    }
    var phi = new Array(N).fill(0);
    for(i = N - 1; i >= 0; i--){ var s = J[i]; for(k = i + 1; k < N; k++) s -= M[i][k] * phi[k]; phi[i] = s / M[i][i]; }
    var R = { phi: phi, I: {}, U: {}, batt: 0, hatBatt: hatBatt };
    Object.keys(B).forEach(function(k){
      var e = B[k], ab = enden(k), u = phi[ab[0]] - phi[ab[1]], g = e.typ === "kabel" || (e.typ === "schalter" && e.an) ? 1e3 : e.typ === "lampe" ? 1 / RL : e.typ === "wid" ? 1 / RW : 0;
      if(e.typ === "batt"){ var plus = e.um ? ab[0] : ab[1], minus = e.um ? ab[1] : ab[0], ub = phi[plus] - phi[minus], ib = (UB - ub) / RI; R.I[k] = e.um ? -ib : ib; R.batt = Math.max(R.batt, Math.abs(ib)); R.U[k] = ub; }   // I[k] > 0: Strom von a nach b
      else { R.I[k] = u * g; R.U[k] = u; }
    });
    return R;
  }
  function bauteil(k, e, x1, y1, x2, y2, R){
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, rot = y1 === y2 ? 0 : 90, h = "", I = R.I[k] || 0;
    var g = '<g transform="translate(' + mx + " " + my + ") rotate(" + rot + ')">';
    if(e.typ === "lampe"){
      var hell = Math.min(1, Math.abs(I * I * RL) / (UB * UB / RL * 0.9));
      if(!wasser) h = g + '<circle r="17" class="bt" fill="#fde047" fill-opacity="' + (0.08 + 0.92 * hell).toFixed(2) + '"/>' + (hell > 0.05 ? '<circle r="' + (18 + 14 * hell).toFixed(1) + '" fill="#facc15" opacity="' + (0.35 * hell).toFixed(2) + '"/>' : "") + '<path d="M-12 -12 L12 12 M-12 12 L12 -12" class="bt"/></g>';
      else { var sp = Math.abs(I) > 1e-4 ? Math.max(0.4, Math.min(6, 0.3 / Math.abs(I))) : 0; h = g + '<circle r="17" class="rohrteil"/><g class="rad"' + (sp ? ' style="animation-duration:' + sp.toFixed(2) + "s;animation-direction:" + (I > 0 ? "normal" : "reverse") + '"' : "") + '><path d="M0 -15 L0 15 M-15 0 L15 0 M-10.6 -10.6 L10.6 10.6 M-10.6 10.6 L10.6 -10.6" class="speiche"/></g></g>'; }
      return h;
    }
    if(e.typ === "wid") return g + (wasser ? '<path d="M-22 -9 L-8 -3 L8 -3 L22 -9 L22 9 L8 3 L-8 3 L-22 9 Z" class="rohrteil"/>' : '<rect x="-20" y="-8" width="40" height="16" class="bt" fill="#fff"/>') + "</g>";
    if(e.typ === "schalter") return g + (wasser ? '<path d="M-14 -10 L14 10 L14 -10 L-14 10 Z" class="rohrteil"/>' + (e.an ? "" : '<line x1="0" y1="-14" x2="0" y2="14" class="ventilzu"/>') : '<circle cx="-16" cy="0" r="3" class="bt"/><circle cx="16" cy="0" r="3" class="bt"/><line x1="-16" y1="0" x2="' + (e.an ? 16 : 10) + '" y2="' + (e.an ? 0 : -14) + '" class="bt dick"/>') + "</g>";
    if(e.typ === "batt"){
      var s = e.um ? -1 : 1;   // Plus am Ende b (rechts/unten), umgedreht am Anfang
      return g + (wasser ? '<circle r="18" class="pumpe"/><path d="M' + (-9 * s) + " 0 L" + (9 * s) + ' 0" class="pfeilw" marker-end="url(#pw)"/>' : '<line x1="' + (6 * s) + '" y1="-18" x2="' + (6 * s) + '" y2="18" class="bt dick"/><line x1="' + (-6 * s) + '" y1="-9" x2="' + (-6 * s) + '" y2="9" class="bt dick2"/><text x="' + (16 * s) + '" y="-16" class="kt b" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-rot) + " " + (16 * s) + ' -16)">+</text><text x="' + (-16 * s) + '" y="-16" class="kt b" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-rot) + " " + (-16 * s) + ' -16)">−</text>') + "</g>";   // lange Platte = Pluspol (Seite b), kurze dicke = Minuspol
    }
    return "";
  }
  function brett(){
    var R = rechne(), W = 600, H = 300, h = "", lampen = [], n = 0;
    kanten().forEach(function(k){
      var ab = enden(k), p1 = pos(ab[0]), p2 = pos(ab[1]), e = B[k];
      if(e){
        var I = R.I[k] || 0, fl = Math.abs(I) > 1e-4 && !(e.typ === "schalter" && !e.an), dauer = fl ? Math.max(0.25, Math.min(5, 0.25 / Math.abs(I))) : 0;
        var leit = e.typ === "schalter" || e.typ === "lampe" || e.typ === "wid" || e.typ === "batt";
        h += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" class="' + (wasser ? "rohr" : "draht") + '"/>';
        if(fl) h += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" class="fluss' + (wasser ? " w" : "") + '" style="animation-duration:' + dauer.toFixed(2) + "s;animation-direction:" + (I > 0 ? "normal" : "reverse") + '"/>';
        if(leit) h += bauteil(k, e, p1[0], p1[1], p2[0], p2[1], R);
        if(e.typ === "lampe"){ n++; lampen.push({ n: n, I: Math.abs(I), U: Math.abs(R.U[k] || 0), k: k }); var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2; h += '<text x="' + (mx + (p1[1] === p2[1] ? 0 : 26)) + '" y="' + (my + (p1[1] === p2[1] ? -24 : 5)) + '" class="kt klein" text-anchor="middle">' + n + "</text>"; }
      }
      var hz = p1[1] === p2[1], rx = hz ? p1[0] + 10 : p1[0] - 20, ry = hz ? p1[1] - 20 : p1[1] + 10;   // Trefferfläche (Rechteck, auch für Finger)
      h += '<rect x="' + rx + '" y="' + ry + '" width="' + (hz ? DX - 20 : 40) + '" height="' + (hz ? 40 : DY - 20) + '" class="treffer" data-k="' + k + '"/>';
    });
    for(var q = 0; q < NX * NY; q++){ var pp = pos(q); h += '<circle cx="' + pp[0] + '" cy="' + pp[1] + '" r="5" class="punkt"/>'; }
    var defs = '<defs><marker id="pw" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#fff"/></marker></defs>';
    var kurz = R.hatBatt && R.batt > 3;
    $("brett").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" class="kreis brett' + (wasser ? " wasser" : "") + '" id="svgBrett" data-batt="' + R.batt.toFixed(4) + '" data-kurz="' + (kurz ? 1 : 0) + '" role="img" aria-label="' + esc(t("bau_h")) + '">' + defs + h + "</svg>";
    var info = !R.hatBatt ? t("i_keine") : kurz ? t("i_kurz") : R.batt < 1e-4 ? t("i_offen") : t("i_ok", { i: IA(R.batt) });
    var z = '<p id="bInfo" class="' + (kurz ? "warn" : "") + '"><b>' + esc(info) + "</b></p>";
    if(R.hatBatt && !kurz && R.batt >= 1e-4 && wasser) z += '<p class="muted">' + esc(t("i_wasser", { i: IA(R.batt) })) + "</p>";
    if(R.hatBatt && R.batt >= 1e-4) z += lampen.map(function(l){ return '<p class="lampe" data-n="' + l.n + '"><bdi dir="ltr">' + esc(t("i_lampe", { n: l.n, i: IA(l.I), u: G(l.U, "V", 2) })) + "</bdi></p>"; }).join("");
    $("bWerte").innerHTML = z;
    document.querySelectorAll("#svgBrett .treffer").forEach(function(el){ el.addEventListener("click", function(){ klick(el.dataset.k); }); });
  }
  function klick(k){
    var e = B[k];
    if(werkzeug === "leer"){ delete B[k]; }
    else if(e && e.typ === "schalter" && werkzeug === "schalter"){ e.an = !e.an; }
    else if(e && e.typ === "batt" && werkzeug === "batt"){ e.um = !e.um; }
    else B[k] = { typ: werkzeug, an: false, um: false };
    brett();
  }
  function werkzeugKnoepfe(){ document.querySelectorAll("#werkzeug button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.w === werkzeug)); b.querySelector("span").textContent = t("w_" + b.dataset.w); }); }
  function modellKnoepfe(){ $("mStrom").setAttribute("aria-pressed", String(!wasser)); $("mWasser").setAttribute("aria-pressed", String(wasser)); $("mStrom").textContent = t("m_strom"); $("mWasser").textContent = t("m_wasser"); }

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
    if(k === "ueben" && !A) neueAufgabe();
  }
  // ---------- 16.12.2026 (Wunsch Markus, Vorlage „Strom & Wasser“): Strom- und Wasserkreislauf nebeneinander, gleiche Regler ----------
  var NBP = "M 80 60 H 320 A 40 40 0 0 1 360 100 V 200 A 40 40 0 0 1 320 240 H 80 A 40 40 0 0 1 40 200 V 100 A 40 40 0 0 1 80 60 Z";
  function nbZahl(x, st){ var s = x.toFixed(st); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function nbBild(){
    var u = +$("nbU").value, r = +$("nbR").value, i = u / r, d = Math.max(0.35, Math.min(6, 3.2 / i)), eng = Math.max(0, Math.min(1, (r - 1) / 11)), zz = 5 + eng * 12, py = 14 - eng * 13;
    var gl = Math.max(0.15, Math.min(1, i / 6));
    var e = '<svg viewBox="0 0 400 300" style="direction:ltr" role="img" aria-label="' + esc(t("e_tag")) + '"><path class="bahn0" d="' + NBP + '"/><path class="puls" style="--d:' + d.toFixed(2) + 's" d="' + NBP + '"/>' +
      '<g transform="translate(40,150)"><rect x="-9" y="-12" width="18" height="24" fill="#f2dfb0" stroke="#a15c02" stroke-width="2"/><rect x="-6" y="-32" width="12" height="20" fill="#f7ecd2" stroke="#a15c02" stroke-width="2"/><text x="16" y="-18">+</text><text x="16" y="14">−</text></g>' +
      '<text x="62" y="155">' + esc(t("batt")) + '</text>' +
      '<g transform="translate(200,60)"><rect x="-50" y="-23" width="100" height="46" rx="6" fill="#ffe0a3" stroke="#7a4a02" stroke-width="3"/><path d="M -36 0 L -24 ' + (-zz) + ' L -12 ' + zz + ' L 0 ' + (-zz) + ' L 12 ' + zz + ' L 24 ' + (-zz) + ' L 36 0" fill="none" stroke="#7a4a02" stroke-width="3.4" stroke-linejoin="round"/><text x="0" y="44" text-anchor="middle">' + esc(t("wid")) + '</text></g>' +
      '<g transform="translate(200,240)"><circle r="' + (22 + gl * 10).toFixed(1) + '" fill="#fde047" opacity="' + (gl * 0.55).toFixed(2) + '"/><circle r="20" fill="#fff7cc" stroke="#a15c02" stroke-width="2.4"/><path d="M -8 -6 L 8 6 M 8 -6 L -8 6" stroke="#a15c02" stroke-width="2"/><text x="0" y="-30" text-anchor="middle">' + esc(t("lampe")) + '</text></g>' +
      '<g transform="translate(360,150)"><circle r="16" fill="#fff8ec" stroke="#a15c02" stroke-width="2"/><text class="mt" x="0" y="5" text-anchor="middle">A</text></g></svg>';
    var w = '<svg viewBox="0 0 400 300" style="direction:ltr" role="img" aria-label="' + esc(t("w_tag")) + '"><path class="bahn0" d="' + NBP + '"/><path class="puls" style="--d:' + d.toFixed(2) + 's" d="' + NBP + '"/>' +
      '<g transform="translate(40,150)"><circle r="18" fill="#cfe6f5" stroke="#1565c0" stroke-width="2.4"/><path class="dreh" style="--d:' + (d * 1.1).toFixed(2) + 's" d="M -10 0 L 10 0 M 0 -10 L 0 10 M -7 -7 L 7 7 M -7 7 L 7 -7" stroke="#1565c0" stroke-width="2"/></g>' +
      '<text x="64" y="155">' + esc(t("pumpe")) + '</text>' +
      '<g transform="translate(200,60)"><rect x="-50" y="-14" width="100" height="28" rx="6" fill="#cfe6f5" stroke="#0d47a1" stroke-width="3"/><path d="M -34 -14 Q 0 ' + (-py).toFixed(1) + ' 34 -14 M -34 14 Q 0 ' + py.toFixed(1) + ' 34 14" fill="none" stroke="#0d47a1" stroke-width="3.4" stroke-linecap="round"/><text x="0" y="36" text-anchor="middle">' + esc(t("ventil")) + '</text></g>' +
      '<g transform="translate(200,240)"><circle r="20" fill="#f4f9ff" stroke="#1565c0" stroke-width="2.4"/><g class="dreh" style="--d:' + (d * 1.1).toFixed(2) + 's"><path d="M -16 0 L 16 0 M 0 -16 L 0 16 M -11 -11 L 11 11 M -11 11 L 11 -11" stroke="#1565c0" stroke-width="2"/></g><text x="0" y="-30" text-anchor="middle">' + esc(t("rad")) + '</text></g>' +
      '<g transform="translate(360,150)"><circle r="16" fill="#f4f9ff" stroke="#1565c0" stroke-width="2"/><text class="mt" x="0" y="5" text-anchor="middle">Q</text></g></svg>';
    $("nbSvgE").innerHTML = e; $("nbSvgW").innerHTML = w;
    function z(lbl, v){ return "<div><small>" + esc(lbl) + '</small><b dir="ltr">' + esc(v) + "</b></div>"; }
    $("nbWE").innerHTML = z(t("nU"), nbZahl(u, 1) + " V") + z(t("nR"), nbZahl(r, 1) + " Ω") + z(t("nI"), nbZahl(i, 2) + " A");
    $("nbWW").innerHTML = z(t("nH"), nbZahl(u, 1) + " m") + z(t("nV"), nbZahl(r, 1)) + z(t("nQ"), nbZahl(i, 2) + " L/s");
    $("vNbU").textContent = nbZahl(u, 1); $("vNbR").textContent = nbZahl(r, 1);
  }
  function nbTexte(){
    ["nb_h", "nb_intro"].forEach(function(k){ $(k).textContent = t(k); });
    $("nbE").textContent = t("e_tag"); $("nbW").textContent = t("w_tag"); $("tNbU").textContent = t("sU"); $("tNbR").textContent = t("sR");
    $("nbFormel").textContent = t("formel"); $("nbHinw").textContent = t("modellHinw"); nbBild();
  }
  function tabelle(){
    var B = t("wa_b") || [], rows = t("wa_t").concat([t("wa_m")]);   // 16.12.2026: 3. Spalte „Bedeutung“ + Strommesser/Durchflussmesser
    $("waTab").innerHTML = "<thead><tr><th>" + esc(t("wa_s1")) + "</th><th>" + esc(t("wa_s2")) + "</th><th>" + esc(t("wa_s3")) + "</th></tr></thead><tbody>" + rows.map(function(r, i){ return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(B[i] || "") + "</td></tr>"; }).join("") + "</tbody>";
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "bau_h", "bau_intro", "wa_h", "wa_intro", "wa_grenze", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    nbTexte();
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tVor").textContent = t("vor") + ":"; $("tModell").textContent = t("modell") + ":";
    document.querySelectorAll("#vorlagen button").forEach(function(b){ b.textContent = t("v_" + b.dataset.v); });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); werkzeugKnoepfe(); modellKnoepfe(); tabelle(); brett();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  document.querySelectorAll("#werkzeug button").forEach(function(b){ b.addEventListener("click", function(){ werkzeug = b.dataset.w; werkzeugKnoepfe(); }); });
  document.querySelectorAll("#vorlagen button").forEach(function(b){ b.addEventListener("click", function(){ vorlage(b.dataset.v); }); });
  $("mStrom").addEventListener("click", function(){ wasser = false; modellKnoepfe(); brett(); });
  $("mWasser").addEventListener("click", function(){ wasser = true; modellKnoepfe(); brett(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("nbU").addEventListener("input", nbBild); $("nbR").addEventListener("input", nbBild);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  vorlage("reihe");
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(q.get("modell") === "wasser"){ wasser = true; modellKnoepfe(); brett(); }
  if(v && v.type === "physics.stromkreis") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.stromkreis") ? "ueben" : "erkl");
})();
