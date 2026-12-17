// ============================================================
// physik/magnet/app.js – Kachel „Magnetismus und Elektromagnet“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Stabmagnet zum Ziehen auf einem Feld aus 45 Kompassnadeln, Feldlinien zuschaltbar, Magnet umdrehen.
// Erklärung 2: Elektromagnet – Windungen, Stromstärke, Eisenkern, Umpolen; Pole, Kompass und gehaltene Nägel ändern sich.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.magnet, Themen „magnetismus“ und „elektromagnetismus“:
//   Stufe 1 Pole und Stoffe (Auswahl) · 2 Elektromagnet (Auswahl) · 3 Spule B = μ₀·N·I : l · 4 Transformator
// ============================================================
(function(){
  "use strict";
  var PD = window.PMA, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var MU0 = 4 * Math.PI * 1e-7;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return e ? MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }) : zahl(si); }
  function zahl(x){ var s = String(Math.round(x * 1000) / 1000); return ["en", "zh", "ja"].indexOf(lang) < 0 ? s.replace(".", ",") : s; }
  function mu0(){ return zahl(1.257) + " · 10⁻⁶ T·m/A"; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }

  // ---------- Aufgaben ----------
  var ZIEHT = { eisen: 1, nickel: 1, kobalt: 1, stahl: 1 }, STAERKER = { mehrW: "staerker", mehrI: "staerker", kernRein: "staerker", wenigerW: "schwaecher", wenigerI: "schwaecher", kernRaus: "schwaecher", umpolen: "gleichStark" };
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.wahl = true; A.art = wahl(["pole", "pole", "stoff", "stoff", "teilen", "kompass", "linien"]); A.h = A.art; A.q = A.art;
      if(A.art === "pole"){ w.a = wahl(["N", "S"]); w.b = wahl(["N", "S"]); A.opts = ["an", "ab"]; A.ok = w.a === w.b ? "ab" : "an"; }
      else if(A.art === "stoff"){ w.st = wahl(["eisen", "nickel", "kobalt", "stahl", "kupfer", "alu", "holz", "glas", "messing"]); A.opts = ["angezogen", "nicht"]; A.ok = ZIEHT[w.st] ? "angezogen" : "nicht"; }
      else if(A.art === "linien"){ A.opts = ["NS", "SN"]; A.ok = "NS"; }
      else { A.opts = ["N", "S"]; A.ok = "S"; }
    } else if(lv === 2){
      A.wahl = true; A.art = wahl(["spulePol", "spulePol", "aendern", "aendern", "aendern", "aus", "leiter"]); A.h = A.art; A.q = A.art;
      if(A.art === "spulePol"){ w.dir = wahl(["uzs", "guzs"]); A.opts = ["N", "S"]; A.ok = w.dir === "guzs" ? "N" : "S"; }
      else if(A.art === "aendern"){ w.ae = wahl(Object.keys(STAERKER)); A.opts = ["staerker", "schwaecher", "gleichStark"]; A.ok = STAERKER[w.ae]; }
      else if(A.art === "aus"){ A.opts = ["fallen", "bleiben"]; A.ok = "fallen"; }
      else { w.strom = Math.random() < 0.7; A.q = w.strom ? "leiterJa" : "leiterNein"; A.opts = ["kraft", "keine"]; A.ok = w.strom ? "kraft" : "keine"; }
    } else if(lv === 3){
      w.N = wahl([200, 300, 400, 500, 600, 800, 1000]); w.I = wahl([0.5, 1, 1.5, 2, 2.5, 3]); w.l = wahl([10, 12, 15, 20, 25, 30]) / 100; w.B = MU0 * w.N * w.I / w.l;
      A.art = Math.random() < 0.6 ? "B" : "I"; A.ctx = A.art === "B" ? "spuleB" : "spuleI";
      if(A.art === "B"){ A.geg = [["N", w.N, ""], ["I", w.I, "A"], ["l", w.l, "cm"]]; A.ges = ["B", "mT"]; A.si = w.B; }
      else { w.Bg = Math.round(w.B * 1e5) / 1e5; A.geg = [["N", w.N, ""], ["B", w.Bg, "mT"], ["l", w.l, "cm"]]; A.ges = ["I", "A"]; A.si = w.I; }
    } else {
      var N1 = wahl([200, 400, 500, 600, 800, 1000, 1200]), r = wahl([0.05, 0.1, 0.2, 0.25, 0.5, 2, 5, 10]); if(N1 * r < 20) r = 0.25;
      w.N1 = N1; w.N2 = Math.round(N1 * r); w.U1 = wahl([230, 230, 230, 12, 24, 400]); w.U2 = w.U1 * w.N2 / w.N1; w.I1 = wahl([0.1, 0.2, 0.5, 1, 2]); w.I2 = w.I1 * w.N1 / w.N2;
      A.art = wahl(["U2", "U2", "U1", "I2"]); A.ctx = "tr" + A.art;
      if(A.art === "U2"){ A.geg = [["U₁", w.U1, "V"], ["N₁", w.N1, ""], ["N₂", w.N2, ""]]; A.ges = ["U₂", "V"]; A.si = w.U2; }
      else if(A.art === "U1"){ A.geg = [["U₂", w.U2, "V"], ["N₁", w.N1, ""], ["N₂", w.N2, ""]]; A.ges = ["U₁", "V"]; A.si = w.U1; }
      else { A.geg = [["I₁", w.I1, "A"], ["N₁", w.N1, ""], ["N₂", w.N2, ""]]; A.ges = ["I₂", w.I2 < 0.1 ? "mA" : "A"]; A.si = w.I2; }
    }
    if(!A.wahl) A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function wegZeilen(A){
    var w = A.w;
    if(A.wahl) return [t("h")[A.h]];
    if(A.lv === 3){
      if(A.art === "B") return ["B = μ₀ · N · I : l", "B = " + mu0() + " · " + zahl(w.N) + " · " + G(w.I, "A", 2) + " : " + G(w.l, "m", 2) + " = " + G(w.B, "mT", 2)];
      return ["B = μ₀ · N · I : l → I = B · l : (μ₀ · N)", "I = " + G(w.Bg, "T", 5) + " · " + G(w.l, "m", 2) + " : (" + mu0() + " · " + zahl(w.N) + ") = " + G(w.I, "A", 2)];
    }
    if(A.art === "U2") return ["U₂ : U₁ = N₂ : N₁ → U₂ = U₁ · N₂ : N₁", "U₂ = " + G(w.U1, "V", 1) + " · " + zahl(w.N2) + " : " + zahl(w.N1) + " = " + G(w.U2, "V", 2)];
    if(A.art === "U1") return ["U₂ : U₁ = N₂ : N₁ → U₁ = U₂ · N₁ : N₂", "U₁ = " + G(w.U2, "V", 2) + " · " + zahl(w.N1) + " : " + zahl(w.N2) + " = " + G(w.U1, "V", 1)];
    return ["I₂ : I₁ = N₁ : N₂ → I₂ = I₁ · N₁ : N₂", "I₂ = " + G(w.I1, "A", 2) + " · " + zahl(w.N1) + " : " + zahl(w.N2) + " = " + G(w.I2, A.ges[1], 3)];
  }
  function checkA(A, ans){
    if(A.wahl){ if(!ans) return { ok: false, ungueltig: "leer" }; ans = String(ans).trim(); return { ok: ans === A.ok || Object.keys(PD).some(function(l){ return PD[l].o[A.ok] === ans; }) }; }   // Schlüssel oder Antworttext (jede Sprache)
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.015 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return A.wahl ? t("o")[A.ok] : G(A.si, A.ges[1], 3); }
  function hinweise(A){ return A.wahl ? [t("h")[A.h]] : [t(A.lv === 3 ? "f3" : "f4"), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.magnet", topics: ["magnetismus", "elektromagnetismus"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = level >= 2 ? "elektromagnetismus" : "magnetismus"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Stabmagnet und Kompassnadeln ----------
  var SM = { x: 300, y: 160, s: 1, linien: true }, W1 = 600, H1 = 320, HL = 70, HH = 18, PA = 55;
  function pole(){ return [{ x: SM.x + SM.s * PA, y: SM.y, q: 1 }, { x: SM.x - SM.s * PA, y: SM.y, q: -1 }]; }
  function feld(x, y, P){ var bx = 0, by = 0; P.forEach(function(p){ var dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 30, r3 = r2 * Math.sqrt(r2); bx += p.q * dx / r3; by += p.q * dy / r3; }); return [bx, by]; }
  function inMagnet(x, y, m){ return Math.abs(x - SM.x) < HL + m && Math.abs(y - SM.y) < HH + m; }
  function linienPfade(P){
    var out = "", n = 16, N = P[0], S = P[1];
    for(var k = 0; k < n; k++){
      var a = (k + 0.5) / n * 2 * Math.PI, x = N.x + 10 * Math.cos(a), y = N.y + 10 * Math.sin(a), d = "M" + x.toFixed(1) + " " + y.toFixed(1);
      for(var i = 0; i < 700; i++){
        var B = feld(x, y, P), b = Math.hypot(B[0], B[1]) || 1; x += 3 * B[0] / b; y += 3 * B[1] / b;
        if(i % 3 === 0) d += " L" + x.toFixed(1) + " " + y.toFixed(1);
        if(Math.hypot(x - S.x, y - S.y) < 8 || x < -40 || x > W1 + 40 || y < -40 || y > H1 + 40) break;
      }
      out += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/>';
    }
    return out;
  }
  // Das SVG wird einmal gebaut; beim Ziehen ändern sich nur Nadel-Drehungen, Feldlinien und die Lage des Magneten.
  // So bleibt das Element unter dem Finger erhalten (Touch: sonst bricht der Zug ab) – 15.12.2026.
  var NAD = [];
  for(var cx = 40; cx <= 560; cx += 65) for(var cy = 40; cy <= 280; cy += 60) NAD.push([cx, cy]);
  function magInnen(){
    var l = SM.s > 0 ? ["#16a34a", "S", "#dc2626", "N"] : ["#dc2626", "N", "#16a34a", "S"];
    return '<rect x="' + (-HL - 24) + '" y="' + (-HH - 24) + '" width="' + (2 * HL + 48) + '" height="' + (2 * HH + 48) + '" fill="transparent" stroke="none" class="magGriff"/>' +
      '<rect x="' + (-HL) + '" y="' + (-HH) + '" width="' + HL + '" height="' + (2 * HH) + '" fill="' + l[0] + '" rx="4"/><rect x="0" y="' + (-HH) + '" width="' + HL + '" height="' + (2 * HH) + '" fill="' + l[2] + '" rx="4"/>' +
      '<text x="' + (-HL / 2) + '" y="7" class="pol" text-anchor="middle">' + l[1] + '</text><text x="' + (HL / 2) + '" y="7" class="pol" text-anchor="middle">' + l[3] + "</text>";
  }
  function stabSvg(){
    var h = '<g id="mLin"></g><g id="mNad">';
    NAD.forEach(function(p, k){ h += '<g transform="translate(' + p[0] + " " + p[1] + ')"><g class="nadel" id="mn' + k + '"><circle r="15" class="kompass"/><path d="M0 -4 L13 0 L0 4 Z" fill="#dc2626"/><path d="M0 -4 L-13 0 L0 4 Z" class="sued"/></g></g>'; });
    h += '</g><g id="mag" class="mag">' + magInnen() + "</g>";
    return '<svg viewBox="0 0 ' + W1 + " " + H1 + '" class="kreis stab" id="svgM" role="img" aria-label="' + esc(t("k_h")) + '">' + h + "</svg>";
  }
  function stabAktuell(){
    var P = pole();
    $("mLin").innerHTML = SM.linien ? linienPfade(P) : "";
    NAD.forEach(function(p, k){
      var n = $("mn" + k), innen = inMagnet(p[0], p[1], 14); n.parentNode.style.display = innen ? "none" : "";
      if(!innen){ var B = feld(p[0], p[1], P); n.setAttribute("transform", "rotate(" + (Math.atan2(B[1], B[0]) * 180 / Math.PI).toFixed(1) + ")"); }
    });
    $("mag").setAttribute("transform", "translate(" + SM.x.toFixed(1) + " " + SM.y.toFixed(1) + ")");
  }
  var ZIEH = null, wartet = false;
  function stabZeigen(){
    $("kBild").innerHTML = stabSvg(); stabAktuell();
    var svg = $("svgM"), mag = $("mag");
    function punkt(e){ var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W1 / r.width, (e.clientY - r.top) * H1 / r.height]; }
    mag.addEventListener("pointerdown", function(e){ e.preventDefault(); var q = punkt(e); ZIEH = { dx: q[0] - SM.x, dy: q[1] - SM.y, id: e.pointerId }; try { mag.setPointerCapture(e.pointerId); } catch(x){} mag.classList.add("zieht"); });
    mag.addEventListener("pointermove", function(e){
      if(!ZIEH || e.pointerId !== ZIEH.id) return; var q = punkt(e);
      SM.x = Math.max(HL + 4, Math.min(W1 - HL - 4, q[0] - ZIEH.dx)); SM.y = Math.max(HH + 4, Math.min(H1 - HH - 4, q[1] - ZIEH.dy));
      if(!wartet){ wartet = true; requestAnimationFrame(function(){ wartet = false; stabAktuell(); }); }
    });
    function los(){ ZIEH = null; mag.classList.remove("zieht"); }
    mag.addEventListener("pointerup", los); mag.addEventListener("pointercancel", los); mag.addEventListener("lostpointercapture", los);
  }

  // ---------- Erklärung 2: Elektromagnet ----------
  var EM = { pol: 1 };
  function elektro(){
    var N = +$("eN").value, I = +$("eI").value, kern = $("eK").checked, mr = kern ? 100 : 1, B = MU0 * mr * N * I / 0.1, nag = Math.min(20, Math.floor(B * 1000 / 40));
    $("vN").textContent = zahl(N); $("vI").textContent = G(I, "A", 1);
    var h = "", x0 = 190, x1 = 410, yc = 110, n = Math.max(1, Math.round(N / 100));
    if(kern) h += '<rect x="160" y="' + (yc - 22) + '" width="280" height="44" rx="6" class="kernF"/>';
    for(var i = 0; i < n; i++){ var x = x0 + (x1 - x0) * (i + 0.5) / n; h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + yc + '" rx="7" ry="40" fill="none" stroke="#b45309" stroke-width="4"/>'; }
    h += '<path d="M' + x0 + " " + (yc + 40) + " L" + x0 + ' 215 L270 215 M330 215 L' + x1 + " 215 L" + x1 + " " + (yc + 40) + '" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="290" y1="203" x2="290" y2="227" stroke="currentColor" stroke-width="3"/><line x1="306" y1="209" x2="306" y2="221" stroke="currentColor" stroke-width="5"/>';
    if(I > 0){ var r = EM.pol > 0; h += '<path d="M' + (r ? 345 : 395) + " 215 L" + (r ? 395 : 345) + ' 215" stroke="#2563eb" stroke-width="3" marker-end="url(#pf)"/><text x="370" y="240" class="kt" text-anchor="middle">I</text>'; }
    var rechtsN = EM.pol > 0;
    if(I > 0 && N > 0){
      h += '<text x="' + (x0 - 40) + '" y="' + (yc - 34) + '" class="kt b" text-anchor="middle" fill="' + (rechtsN ? "#16a34a" : "#dc2626") + '">' + (rechtsN ? "S" : "N") + "</text>" +
        '<text x="' + (x1 + 40) + '" y="' + (yc - 34) + '" class="kt b" text-anchor="middle" fill="' + (rechtsN ? "#dc2626" : "#16a34a") + '">' + (rechtsN ? "N" : "S") + "</text>";
    }
    // Kompass links: Nordspitze zeigt zum Südpol der Spule; ohne Strom nach oben (Erdmagnetfeld)
    var ang = I > 0 ? (rechtsN ? 0 : 180) : -90;
    h += '<g transform="translate(70 ' + yc + ") rotate(" + ang + ')" id="eKompass" data-winkel="' + ang + '"><circle r="22" class="kompass"/><path d="M0 -5 L19 0 L0 5 Z" fill="#dc2626"/><path d="M0 -5 L-19 0 L0 5 Z" class="sued"/></g>';
    for(var k = 0; k < nag; k++){ var nx = (x1 + 30) + (k % 5) * 12, ny = yc + 30 + Math.floor(k / 5) * 22; h += '<g class="nagel"><line x1="' + nx + '" y1="' + ny + '" x2="' + nx + '" y2="' + (ny + 18) + '" stroke="#64748b" stroke-width="3"/><line x1="' + (nx - 4) + '" y1="' + ny + '" x2="' + (nx + 4) + '" y2="' + ny + '" stroke="#64748b" stroke-width="3"/></g>'; }
    $("eBild").innerHTML = '<svg viewBox="0 0 600 260" class="kreis" id="svgE" role="img" aria-label="' + esc(t("e_h")) + '"><defs><marker id="pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2563eb"/></marker></defs>' + h + "</svg>";
    $("eWerte").innerHTML = '<p><bdi dir="ltr">' + esc("B = μ₀ · μr · N · I : l = " + mu0() + " · " + mr + " · " + zahl(N) + " · " + G(I, "A", 1) + " : " + G(0.1, "m", 1) + " = " + G(B, "mT", 2)) + "</bdi></p>" +
      '<p id="eNaegel"><b>' + esc(nag ? t("naegel", { n: nag }) : t("keineNaegel")) + "</b></p><p class=\"muted\">" + esc(t("vereinfacht")) + "</p>";
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false; A.gewaehlt = null;
    var w = A.w, P = t("pol");
    if(A.wahl){
      $("ctx").textContent = t("q")[A.q].split("{a}").join(P[w.a] || "").split("{b}").join(P[w.b] || "").split("{st}").join(w.st ? t("st")[w.st] : "").split("{dir}").join(w.dir ? t("dir")[w.dir] : "").split("{ae}").join(w.ae ? t("ae")[w.ae] : "");
      $("auswahl").innerHTML = A.opts.map(function(k){ return '<button type="button" data-k="' + k + '">' + esc(t("o")[k]) + "</button>"; }).join("");
      $("auswahl").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ pruefeWahl(b.dataset.k); }); });
    } else {
      $("ctx").textContent = t("ctx")[A.ctx];
      $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(G(x[1], x[2], 4)) + "</bdi></li>"; }).join("");
      $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
    }
    $("auswahl").hidden = !A.wahl; $("ggBox").hidden = !!A.wahl; $("antwortzeile").hidden = !!A.wahl;
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    if(TASK){ A = MS_TASK.erzeuge(TASK.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){
    if(A.wahl) return "<b>" + esc(t("loesungIst")) + ":</b> " + esc(t("o")[A.ok]) + "<br>" + esc(t("h")[A.h]);
    return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + wegZeilen(A).map(esc).join("<br>") + "</bdi>";
  }
  function wahlMarkieren(){
    if(!A.wahl) return;
    $("auswahl").querySelectorAll("button").forEach(function(b){ b.disabled = fertig; b.classList.toggle("richtig", fertig && b.dataset.k === A.ok); b.classList.toggle("falsch", fertig && b.dataset.k === A.gewaehlt && A.gewaehlt !== A.ok); });
  }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand(); wahlMarkieren();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefeWahl(k){
    if(fertig) return; A.gewaehlt = k; versuch = 1;
    var ok = checkA(A, k).ok, m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = t(ok ? "richtig" : "falsch2"); ende(ok);
  }
  function pruefe(){
    if(fertig) return;
    if(A.wahl){ $("meldung").className = "meldung schlecht"; $("meldung").textContent = t("waehle"); return; }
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
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "k_h", "k_intro", "e_h", "e_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck"); $("kUm").textContent = t("umdrehen"); $("tFl").textContent = t("feldlinien");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tN").textContent = t("windungen"); $("tI").textContent = t("strom"); $("tK").textContent = t("kern"); $("eUm").textContent = t("umpolen");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); stabZeigen(); elektro();
    if(A){ var war = fertig, gw = A.gewaehlt; zeigeAufgabe(); if(war){ fertig = true; A.gewaehlt = gw; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); wahlMarkieren(); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("kUm").addEventListener("click", function(){ SM.s = -SM.s; $("mag").innerHTML = magInnen(); stabAktuell(); });
  $("kFl").addEventListener("change", function(){ SM.linien = $("kFl").checked; stabAktuell(); });
  $("eUm").addEventListener("click", function(){ EM.pol = -EM.pol; elektro(); });
  ["eN", "eI", "eK"].forEach(function(id){ $(id).addEventListener("input", elektro); $(id).addEventListener("change", elektro); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.magnet") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.magnet") ? "ueben" : "erkl");
})();
