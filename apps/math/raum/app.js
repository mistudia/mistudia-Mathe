// ============================================================
// raum/app.js – Raum & Muster (Grundschule, 14.12.2026)
// Reiter „Wege“: Figur mit Pfeilknöpfen durchs Gitter zum Ziel steuern, Pfeil-Code wird mitgeschrieben.
// Reiter „Würfelbauten“: Bauplan antippen → Schrägbild, Anzahl Würfel, Ansichten von vorne, rechts, oben.
// Reiter „Muster“: Formen-Muster (Kern markiert), Zahlenfolgen, wachsende Plättchenmuster.
// Üben: Weg verfolgen (A–D), Würfel zählen, passende Ansicht (A–C), Muster fortsetzen (A–D), Zahlenfolge, Plättchen.
// Lehrplan: GS 3/4 2.1 „Sich im Raum orientieren“, 2.4 „Geometrische Muster“ (Thema raum-orientierung).
// Texte: raum/texte.js (RM). Bilder als SVG-Text (dir=ltr).
// ============================================================
(function(){
  "use strict";
  var lang = window.MS_CORE ? MS_CORE.sprache(RM) : "de";
  var S = { tab: "wege" };
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (RM[lang] && RM[lang][k]) || RM.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function mischen(L){ L = L.slice(); for(var i = L.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), h = L[i]; L[i] = L[j]; L[j] = h; } return L; }
  function svg(w, h, inhalt, extra){ return '<svg class="bild" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" dir="ltr" role="img"' + (extra || "") + ">" + inhalt + "</svg>"; }
  var BUCH = ["A", "B", "C", "D"];
  var PF = { r: ["→", 1, 0], l: ["←", -1, 0], o: ["↑", 0, -1], u: ["↓", 0, 1] };

  // ---------- Vorlesen der Aufgabe (für Kinder, die noch nicht sicher lesen; /speakFix.js) ----------
  var STIMME = { de: "de-DE", en: "en-GB", es: "es-ES", zh: "zh-CN", fr: "fr-FR", ru: "ru-RU", ar: "ar-SA", ja: "ja-JP", pt: "pt-BR", it: "it-IT" };
  function sprich(text){
    var ss = window.speechSynthesis; if(!ss || typeof SpeechSynthesisUtterance === "undefined") return false;
    if(ss.speaking){ ss.cancel(); return true; }
    var u = new SpeechSynthesisUtterance(text.replace(/●/g, "")); u.lang = STIMME[lang] || "de-DE"; u.rate = 0.9; ss.speak(u); return true;
  }

  // ---------- Formen ----------
  var FARBEN = ["#1d4ed8", "#dc2626", "#16a34a", "#f59e0b"];
  function form(f, c, x, y, r){
    var a = 'fill="' + c + '" stroke="#0b1e3f" stroke-width="1.5"';
    if(f === "k") return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + a + "/>";
    if(f === "q") return '<rect x="' + (x - r * 0.88) + '" y="' + (y - r * 0.88) + '" width="' + r * 1.76 + '" height="' + r * 1.76 + '" rx="2" ' + a + "/>";
    if(f === "d") return '<polygon points="' + x + "," + (y - r) + " " + (x + r) + "," + (y + r * 0.8) + " " + (x - r) + "," + (y + r * 0.8) + '" ' + a + "/>";
    var p = []; for(var i = 0; i < 10; i++){ var w = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(w)).toFixed(1) + "," + (y + rr * Math.sin(w)).toFixed(1)); }
    return '<polygon points="' + p.join(" ") + '" ' + a + "/>";
  }
  function gleichF(a, b){ return a.f === b.f && a.c === b.c; }

  // ---------- Gitter / Wege ----------
  var Z = 48;
  function gitter(cols, rows, inhalt){
    var s = "";
    for(var y = 0; y < rows; y++) for(var x = 0; x < cols; x++) s += '<rect x="' + (4 + x * Z) + '" y="' + (4 + y * Z) + '" width="' + Z + '" height="' + Z + '" fill="#fff" stroke="#94a3b8"/>';
    return svg(cols * Z + 8, rows * Z + 8, s + inhalt);
  }
  function mitte(p){ return [4 + p.x * Z + Z / 2, 4 + p.y * Z + Z / 2]; }
  function figur(p){ var m = mitte(p); return '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="15" fill="#1d4ed8"/><circle cx="' + (m[0] - 5) + '" cy="' + (m[1] - 3) + '" r="3" fill="#fff"/><circle cx="' + (m[0] + 5) + '" cy="' + (m[1] - 3) + '" r="3" fill="#fff"/><path d="M' + (m[0] - 6) + " " + (m[1] + 5) + " Q" + m[0] + " " + (m[1] + 10) + " " + (m[0] + 6) + " " + (m[1] + 5) + '" stroke="#fff" stroke-width="2" fill="none"/>'; }
  function linie(L, farbe){ if(L.length < 2) return ""; return '<polyline points="' + L.map(function(p){ return mitte(p).join(","); }).join(" ") + '" fill="none" stroke="' + farbe + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>'; }
  var W = { cols: 7, rows: 5 };
  function key(p){ return p.x + "," + p.y; }
  function erreichbar(st, zi, steine){
    var seen = {}, q = [st]; seen[key(st)] = 1;
    while(q.length){ var p = q.shift(); if(p.x === zi.x && p.y === zi.y) return true;
      for(var k in PF){ var n = { x: p.x + PF[k][1], y: p.y + PF[k][2] }; if(n.x < 0 || n.y < 0 || n.x >= W.cols || n.y >= W.rows || seen[key(n)] || steine[key(n)]) continue; seen[key(n)] = 1; q.push(n); } }
    return false;
  }
  function neuesZiel(){
    var st = { x: 0, y: W.rows - 1 }, zi, steine;
    do { zi = { x: zuf(2, W.cols - 1), y: zuf(0, W.rows - 1) }; steine = {};
      for(var i = 0; i < 5; i++){ var s = { x: zuf(0, W.cols - 1), y: zuf(0, W.rows - 1) }; if(key(s) !== key(st) && key(s) !== key(zi)) steine[key(s)] = 1; }
    } while(Math.abs(zi.x - st.x) + Math.abs(zi.y - st.y) < 5 || !erreichbar(st, zi, steine));
    W.start = st; W.ziel = zi; W.steine = steine; W.pos = { x: st.x, y: st.y }; W.pfad = [{ x: st.x, y: st.y }]; W.code = [];
  }
  function stern(p){ var m = mitte(p); return form("s", "#f59e0b", m[0], m[1], 18); }
  function wege(){
    var s = "";
    for(var k in W.steine){ var a = k.split(","); s += '<rect x="' + (6 + a[0] * Z) + '" y="' + (6 + a[1] * Z) + '" width="' + (Z - 4) + '" height="' + (Z - 4) + '" rx="10" fill="#94a3b8" stroke="#475569"/>'; }
    s += '<rect x="' + (5 + W.start.x * Z) + '" y="' + (5 + W.start.y * Z) + '" width="' + (Z - 2) + '" height="' + (Z - 2) + '" fill="#bbf7d0"/>';
    s += stern(W.ziel) + linie(W.pfad, "#16a34a") + figur(W.pos);
    $("wegBild").innerHTML = gitter(W.cols, W.rows, s);
    $("wegCode").textContent = W.code.length ? W.code.join(" ") : "…";
    var da = W.pos.x === W.ziel.x && W.pos.y === W.ziel.y;
    $("wegMeld").textContent = da ? t("geschafft", { n: W.code.length }) : "";
    document.querySelectorAll("#pfeile button").forEach(function(b){ b.disabled = da; });
  }
  function gehe(d){
    var n = { x: W.pos.x + PF[d][1], y: W.pos.y + PF[d][2] };
    if(n.x < 0 || n.y < 0 || n.x >= W.cols || n.y >= W.rows || W.steine[key(n)]) return;
    W.pos = n; W.pfad.push({ x: n.x, y: n.y }); W.code.push(PF[d][0]); wege();
  }

  // ---------- Würfelbauten ----------
  var B = [[2, 3, 1], [1, 2, 0], [1, 1, 0]];          // B[r][c], r = 0 hinten … 2 vorne
  function schraegbild(P, s){
    s = s || 34; var d = s / 2, H = 0;
    P.forEach(function(z){ z.forEach(function(h){ H = Math.max(H, h); }); });
    H = Math.max(H, 3);
    var w = 3 * s + 3 * d + 12, hgt = H * s + 3 * d + 12, oy = hgt - 6, ox = 6, o = "";
    for(var r = 0; r < 3; r++){ var tief = 2 - r;
      for(var c = 0; c < 3; c++) for(var z = 0; z < P[r][c]; z++){
        var X = ox + c * s + tief * d, Y = oy - z * s - tief * d;
        o += '<polygon points="' + [X, Y - s, X + d, Y - s - d, X + s + d, Y - s - d, X + s, Y - s].join(" ") + '" fill="#bfdbfe" stroke="#0b1e3f" stroke-width="1.2"/>';
        o += '<polygon points="' + [X + s, Y, X + s, Y - s, X + s + d, Y - s - d, X + s + d, Y - d].join(" ") + '" fill="#3b82f6" stroke="#0b1e3f" stroke-width="1.2"/>';
        o += '<rect x="' + X + '" y="' + (Y - s) + '" width="' + s + '" height="' + s + '" fill="#60a5fa" stroke="#0b1e3f" stroke-width="1.2"/>';
      } }
    return svg(w, hgt, o);
  }
  function ansichtHoehen(P, v){
    var h = [0, 0, 0];
    for(var r = 0; r < 3; r++) for(var c = 0; c < 3; c++){ if(v === "vorne") h[c] = Math.max(h[c], P[r][c]); else h[2 - r] = Math.max(h[2 - r], P[r][c]); }
    return h;
  }
  function ansichtBild(h, q){
    q = q || 22; var H = Math.max(3, Math.max.apply(null, h)), o = "";
    for(var j = 0; j < h.length; j++) for(var z = 0; z < h[j]; z++) o += '<rect x="' + (4 + j * q) + '" y="' + (4 + (H - 1 - z) * q) + '" width="' + q + '" height="' + q + '" fill="#60a5fa" stroke="#0b1e3f" stroke-width="1.2"/>';
    o += '<line x1="2" y1="' + (4 + H * q) + '" x2="' + (6 + h.length * q) + '" y2="' + (4 + H * q) + '" stroke="#0b1e3f" stroke-width="2"/>';
    return svg(h.length * q + 8, H * q + 8, o);
  }
  function draufBild(P, q){
    q = q || 22; var o = "";
    for(var r = 0; r < 3; r++) for(var c = 0; c < 3; c++) o += '<rect x="' + (4 + c * q) + '" y="' + (4 + r * q) + '" width="' + q + '" height="' + q + '" fill="' + (P[r][c] ? "#bfdbfe" : "#fff") + '" stroke="' + (P[r][c] ? "#0b1e3f" : "#cbd5e1") + '" stroke-width="1.2"/>';
    return svg(3 * q + 8, 3 * q + 8, o);
  }
  function summe(P){ var n = 0; P.forEach(function(z){ z.forEach(function(h){ n += h; }); }); return n; }
  function bauten(){
    var g = $("bauplan"); g.innerHTML = "";
    for(var r = 0; r < 3; r++) for(var c = 0; c < 3; c++){ (function(r, c){
      var b = document.createElement("button"); b.type = "button"; b.className = "bpZelle" + (B[r][c] ? " voll" : ""); b.textContent = B[r][c]; b.setAttribute("aria-label", (r + 1) + "/" + (c + 1) + ": " + B[r][c]);
      b.addEventListener("click", function(){ B[r][c] = (B[r][c] + 1) % 5; bauten(); }); g.appendChild(b); })(r, c); }
    $("bauBild").innerHTML = schraegbild(B);
    var teile = []; B.forEach(function(z){ z.forEach(function(h){ if(h) teile.push(h); }); });
    $("bauZahl").textContent = (teile.length ? teile.join(" + ") + " = " : "") + summe(B) + " " + t("wuerfel");
    $("ansV").innerHTML = ansichtBild(ansichtHoehen(B, "vorne")); $("ansS").innerHTML = ansichtBild(ansichtHoehen(B, "seite")); $("ansO").innerHTML = draufBild(B);
    $("tVorne").textContent = t("vorne"); $("tSeite").textContent = t("seite"); $("tOben").textContent = t("oben"); $("tBauplan").textContent = t("bauplan");
  }

  // ---------- Muster ----------
  function formMuster(){
    var n = zuf(2, 3), kern = [], fs = mischen(["k", "q", "d", "s"]), cs = mischen(FARBEN);
    for(var i = 0; i < n; i++) kern.push({ f: fs[i % fs.length], c: cs[zuf(0, 1) ? i : 0] });
    if(n === 3 && Math.random() < 0.5) kern[2] = { f: kern[1].f, c: kern[1].c };          // z. B. A B B
    if(kern.every(function(k){ return gleichF(k, kern[0]); })) kern[1] = { f: fs[3], c: cs[2] };
    var reihe = []; while(reihe.length < 12) reihe = reihe.concat(kern);
    return { art: "form", kern: kern, reihe: reihe, zeig: n * 2 + zuf(1, n) };
  }
  function zahlMuster(){
    if(Math.random() < 0.25){ var a = zuf(1, 4); return { art: "zahl", mal: 2, reihe: [a, a * 2, a * 4, a * 8, a * 16, a * 32, a * 64], zeig: 5 }; }
    var st = zuf(1, 20), d = zuf(2, 9), r = []; for(var i = 0; i < 7; i++) r.push(st + i * d);
    return { art: "zahl", plus: d, reihe: r, zeig: 5 };
  }
  var PL = { quadrat: function(n){ var p = []; for(var y = 0; y < n; y++) for(var x = 0; x < n; x++) p.push([x, y]); return p; },
    winkel: function(n){ var p = []; for(var y = 0; y < n; y++) p.push([0, y]); for(var x = 1; x < n; x++) p.push([x, n - 1]); return p; },
    doppel: function(n){ var p = []; for(var x = 0; x < n; x++){ p.push([x, 0]); p.push([x, 1]); } return p; },
    treppe: function(n){ var p = []; for(var y = 0; y < n; y++) for(var x = 0; x <= y; x++) p.push([x, y]); return p; } };
  function plMuster(){ var a = wahl(Object.keys(PL)); return { art: "pl", typ: a, zeig: 3, reihe: [1, 2, 3, 4, 5].map(function(n){ return PL[a](n).length; }) }; }
  function plBild(typ, n, farbe){
    var p = PL[typ](n), q = 14, w = 0, h = 0; p.forEach(function(a){ w = Math.max(w, a[0]); h = Math.max(h, a[1]); });
    var o = p.map(function(a){ return '<circle cx="' + (8 + a[0] * q) + '" cy="' + (8 + a[1] * q) + '" r="5.5" fill="' + farbe + '" stroke="#0b1e3f" stroke-width="1"/>'; }).join("");
    return svg((w + 1) * q + 4, (h + 1) * q + 4, o);
  }
  function musterHtml(M, wieviel, kernZeigen, ohneFrage){
    if(M.art === "form"){
      var r = 20, o = "", n = Math.min(wieviel, M.reihe.length);
      if(kernZeigen) o += '<rect x="2" y="2" width="' + (M.kern.length * 48 - 4) + '" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-dasharray="5 4"/>';
      for(var i = 0; i < n; i++) o += form(M.reihe[i].f, M.reihe[i].c, 24 + i * 48, 28, r);
      if(n < M.reihe.length) o += '<text x="' + (24 + n * 48) + '" y="38" text-anchor="middle" font-size="28" font-weight="800" fill="#0b1e3f">?</text>';
      return svg((n + 1) * 48, 56, o);
    }
    if(M.art === "zahl") return '<p class="folge" dir="ltr">' + M.reihe.slice(0, wieviel).join(", ") + (wieviel < M.reihe.length ? ", <b>?</b>" : "") + "</p>";
    var s = '<div class="plReihe" dir="ltr">';
    for(var k = 1; k <= Math.min(wieviel + (ohneFrage ? 0 : 1), 5); k++) s += '<figure><div>' + (k <= wieviel ? plBild(M.typ, k, "#f59e0b") : '<span class="frage">?</span>') + "</div><figcaption>" + k + "</figcaption></figure>";
    return s + "</div>";
  }
  var MU = null, MUwie = 0;
  function muster(neu){
    if(neu || !MU){ MU = wahl([formMuster, formMuster, zahlMuster, plMuster])(); MUwie = MU.zeig; }
    $("musterBild").innerHTML = musterHtml(MU, MUwie, MU.art === "form");
    var regel = MU.art === "form" ? t("kern") : MU.art === "zahl" ? (MU.mal ? t("regelMal", { d: MU.mal }) : t("regelPlus", { d: MU.plus }))
      : MU.reihe.slice(0, MUwie).map(function(k, i){ return t("regelPl", { n: i + 1, k: k }); }).join(" · ");
    $("musterRegel").textContent = regel;
    $("weiterZeigen").disabled = MUwie >= (MU.art === "pl" ? 5 : MU.reihe.length);
  }
  function erkl(){
    ["wege", "bauten", "muster"].forEach(function(k){ $("p_" + k).hidden = S.tab !== k; });
    if(S.tab === "wege") wege(); else if(S.tab === "bauten") bauten(); else muster(false);
    $("merke").textContent = t("m_" + S.tab);
  }

  // ---------- Üben ----------
  var A = null, richtig = 0, anzahl = 0, fertig = false;
  function zufallsBau(){
    var P, n;
    do { P = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for(var c = 0; c < 3; c++){ var h = zuf(0, 3); for(var r = 2; r >= 0; r--){ h = Math.min(3, h + (r < 2 ? zuf(0, 1) : 0)); P[r][c] = Math.random() < 0.15 ? 0 : h; }
        for(r = 1; r >= 0; r--) P[r][c] = Math.max(P[r][c], P[r + 1][c]); }             // hinten nie niedriger als vorne → alles sichtbar
      n = summe(P);
    } while(n < 4 || n > 16);
    return P;
  }
  function erzeugeA(){
    var typ = wahl(["weg", "weg", "wuerfel", "ansicht", "form", "zahl", "pl"]);
    var A = { typ: typ, wahl: false };
    if(typ === "weg"){
      var cols = 6, rows = 5, st, pos, code, L;
      do { st = { x: zuf(0, cols - 1), y: zuf(0, rows - 1) }; pos = { x: st.x, y: st.y }; code = []; L = [{ x: st.x, y: st.y }];
        var n = zuf(3, 6);
        for(var i = 0; i < n; i++){ var ks = Object.keys(PF).filter(function(k){ var x = pos.x + PF[k][1], y = pos.y + PF[k][2]; return x >= 0 && y >= 0 && x < cols && y < rows; }), k = wahl(ks);
          pos = { x: pos.x + PF[k][1], y: pos.y + PF[k][2] }; code.push(PF[k][0]); L.push({ x: pos.x, y: pos.y }); }
      } while(pos.x === st.x && pos.y === st.y);
      var felder = [pos], nah = [];
      [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [2, 0], [0, 2], [-2, 0], [0, -2]].forEach(function(dd){ var f = { x: pos.x + dd[0], y: pos.y + dd[1] }; if(f.x >= 0 && f.y >= 0 && f.x < cols && f.y < rows && key(f) !== key(st)) nah.push(f); });
      mischen(nah).forEach(function(f){ if(felder.length < 4 && !felder.some(function(g){ return key(g) === key(f); })) felder.push(f); });
      felder = mischen(felder);
      A.cols = cols; A.rows = rows; A.st = st; A.felder = felder; A.pfad = L; A.code = code; A.l = felder.findIndex(function(f){ return key(f) === key(pos); });
      A.frage = t("a_weg"); A.wahl = felder.length;
    } else if(typ === "wuerfel"){ A.P = zufallsBau(); A.l = summe(A.P); A.frage = t("a_wuerfel"); }
    else if(typ === "ansicht"){
      var P = zufallsBau(), v = wahl(["vorne", "seite"]), h = ansichtHoehen(P, v), andere = ansichtHoehen(P, v === "vorne" ? "seite" : "vorne"), opts = [h];
      function neuOpt(x){ if(!opts.some(function(o){ return o.join() === x.join(); }) && Math.max.apply(null, x) > 0) opts.push(x); }
      neuOpt(andere); neuOpt(h.slice().reverse());
      var guard = 0; while(opts.length < 3 && guard++ < 50){ var m = h.slice(), j = zuf(0, 2); m[j] = Math.max(0, Math.min(3, m[j] + wahl([-1, 1]))); neuOpt(m); }
      opts = opts.slice(0, 3); var korrekt = opts[0]; opts = mischen(opts);
      A.P = P; A.opts = opts; A.l = opts.indexOf(korrekt); A.frage = t("a_ansicht", { v: t(v) }); A.wahl = opts.length;
    } else if(typ === "form"){
      var M = formMuster(), nx = M.reihe[M.zeig], o = [nx], fs = ["k", "q", "d", "s"];
      M.kern.forEach(function(k){ if(!o.some(function(x){ return gleichF(x, k); })) o.push(k); });
      while(o.length < 4){ var c = { f: wahl(fs), c: wahl(FARBEN) }; if(!o.some(function(x){ return gleichF(x, c); })) o.push(c); }
      o = mischen(o.slice(0, 4)); A.M = M; A.opts = o; A.l = o.findIndex(function(x){ return gleichF(x, nx); }); A.frage = t("a_form"); A.wahl = 4;
    } else if(typ === "zahl"){ A.M = zahlMuster(); A.l = A.M.reihe[A.M.zeig]; A.frage = t("a_zahl"); }
    else { A.M = plMuster(); A.l = A.M.reihe[3]; A.frage = t("a_pl"); }
    return A;
  }
  function neueAufgabe(){ fertig = false; A = TASK ? MS_TASK.erzeuge(TASK.id) : erzeugeA(); zeigeAufgabe(); }

  // ---------- Aufgaben-Engine (Phase 2, /learning/task.js): Startwert-Zufall, reine Prüfung, Ergebnis-Ereignis ----------
  var TASK = window.MS_TASK ? MS_TASK.register({
    id: "math.raum-muster", topics: ["raum-orientierung"], levels: [1],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(); }); },
    hints: function(A){
      var m = { weg: "m_wege", wuerfel: "m_bauten", ansicht: "m_bauten", form: "m_muster", zahl: "m_muster", pl: "m_muster" }[A.typ], L = [t(m)];
      if(A.typ === "zahl") L.push(A.M.mal ? t("regelMal", { d: A.M.mal }) : t("regelPlus", { d: A.M.plus }));
      if(A.typ === "pl") L.push(A.M.reihe.slice(0, 3).join(", ") + ", …");
      return L; },
    check: function(A, ans){ return checkA(A, ans); },
    answer: function(A){ return A.wahl ? A.l : String(A.l); }
  }) : null;
  function checkA(A, ans){
    if(A.wahl) return { ok: ans === A.l };
    var roh = String(ans == null ? "" : ans).trim();
    if(!/^\d+$/.test(roh)) return { ok: false, ungueltig: "leer" };
    return { ok: Number(roh) === A.l };
  }

  function bildAufgabe(loesung){
    if(A.typ === "weg"){
      var s = "", m0 = mitte(A.st);
      if(loesung) s += linie(A.pfad, "#16a34a");
      s += '<circle cx="' + m0[0] + '" cy="' + m0[1] + '" r="9" fill="#0b1e3f"/>';
      A.felder.forEach(function(f, i){ var m = mitte(f); s += '<text x="' + m[0] + '" y="' + (m[1] + 8) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + (loesung && i === A.l ? "#15803d" : "#c2410c") + '">' + BUCH[i] + "</text>"; });
      return '<p class="code" dir="ltr">' + A.code.join(" ") + "</p>" + (function(){ var cs = W.cols, rs = W.rows; W.cols = A.cols; W.rows = A.rows; var g = gitter(A.cols, A.rows, s); W.cols = cs; W.rows = rs; return g; })();
    }
    if(A.typ === "wuerfel"){ var b = schraegbild(A.P, 40);
      if(loesung){ var teile = []; A.P.forEach(function(z){ z.forEach(function(h){ if(h) teile.push(h); }); });
        b += '<div class="bpKlein">' + A.P.map(function(z){ return z.map(function(h){ return "<span>" + h + "</span>"; }).join(""); }).join("") + '</div><p class="folge" dir="ltr">' + teile.join(" + ") + " = " + A.l + "</p>"; }
      return b; }
    if(A.typ === "ansicht") return schraegbild(A.P, 40);
    if(A.typ === "form") return musterHtml(A.M, loesung ? A.M.zeig + 1 : A.M.zeig, loesung);
    if(A.typ === "zahl") return musterHtml(A.M, loesung ? A.M.zeig + 1 : A.M.zeig, false) + (loesung ? '<p class="regel">' + (A.M.mal ? t("regelMal", { d: A.M.mal }) : t("regelPlus", { d: A.M.plus })) + "</p>" : "");
    return musterHtml(A.M, loesung ? 4 : 3, false, loesung) + (loesung ? '<p class="regel" dir="ltr">' + A.M.reihe.slice(0, 4).join(", ") + "</p>" : "");
  }
  function optHtml(i){
    if(A.typ === "ansicht") return ansichtBild(A.opts[i], 18);
    if(A.typ === "form") return svg(44, 44, form(A.opts[i].f, A.opts[i].c, 22, 22, 18));
    return "";
  }
  function zeigeAufgabe(){
    if(!A) return;
    $("auftrag").textContent = A.frage;
    $("uBild").innerHTML = bildAufgabe(fertig);
    $("eingZeile").hidden = !!A.wahl; $("wahlZeile").hidden = !A.wahl;
    var w = $("wahlZeile"); w.innerHTML = "";
    if(A.wahl) for(var i = 0; i < A.wahl; i++){ (function(i){
      var b = document.createElement("button"); b.type = "button"; b.className = "knopf wahlK" + (fertig && i === A.l ? " ok" : ""); b.innerHTML = "<b>" + BUCH[i] + "</b>" + optHtml(i); b.disabled = fertig;
      b.addEventListener("click", function(){ if(!fertig) ende(i === A.l); }); w.appendChild(b); })(i); }
    var e = $("eingabe"); e.placeholder = t("antwort"); e.setAttribute("aria-label", t("antwort"));
    if(!fertig){ e.value = ""; $("meldung").textContent = ""; $("meldung").className = "meldung"; }
    e.disabled = $("pruefBtn").disabled = $("loesBtn").disabled = fertig;
    $("stand").textContent = t("punkte", { p: richtig, n: anzahl });
  }
  var serie = 0;
  function ende(ok, gezeigt){ if(TASK && A && A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt }); fertig = true; anzahl++; if(ok) richtig++;
    serie = ok ? serie + 1 : 0;
    if(ok && serie % 5 === 0 && window.vbJubel) window.vbJubel();          // Konfetti-Elefant nach 5 richtigen in Folge
    var m = $("meldung"); m.className = "meldung " + (ok ? "gut" : "schlecht"); m.textContent = ok ? t("richtig") : t("falsch", { l: A.wahl ? BUCH[A.l] : A.l }); zeigeAufgabe(); }
  function pruefe(){
    if(fertig || !A || A.wahl) return;
    var r = checkA(A, $("eingabe").value); if(r.ungueltig){ $("meldung").className = "meldung"; $("meldung").textContent = t(r.ungueltig); return; }
    ende(r.ok);
  }

  // ---------- Sprache, Reiter ----------
  function alles(){
    window.MS_MATH_LANG = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel"); $("titel").textContent = t("titel");
    document.querySelectorAll(".tabs button").forEach(function(b){ b.textContent = t("tab_" + b.dataset.tab); });
    $("neuZiel").textContent = t("neu"); $("zumStart").textContent = t("zurueck"); $("tCode").textContent = t("code") + ":";
    $("neuMuster").textContent = t("neuMuster"); $("weiterZeigen").textContent = t("weiterZeigen");
    $("vlBtn").lastChild.textContent = t("vorlesen"); $("vlBtn").title = window.speechSynthesis ? "" : t("keineStimme");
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
  neuesZiel();
  document.querySelectorAll("#pfeile button").forEach(function(b){ b.addEventListener("click", function(){ gehe(b.dataset.d); }); });
  $("neuZiel").addEventListener("click", function(){ neuesZiel(); wege(); });
  $("zumStart").addEventListener("click", function(){ W.pos = { x: W.start.x, y: W.start.y }; W.pfad = [{ x: W.start.x, y: W.start.y }]; W.code = []; wege(); });
  $("wegBild").addEventListener("keydown", function(e){ var m = { ArrowRight: "r", ArrowLeft: "l", ArrowUp: "o", ArrowDown: "u" }[e.key]; if(m){ e.preventDefault(); gehe(m); } });
  $("neuMuster").addEventListener("click", function(){ muster(true); });
  $("weiterZeigen").addEventListener("click", function(){ MUwie++; muster(false); });
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("vlBtn").addEventListener("click", function(){ if(A) sprich(A.frage + (A.typ === "weg" ? " " + A.code.map(function(c){ return { "→": t("r"), "←": t("l"), "↑": t("o"), "↓": t("u") }[c]; }).join(", ") : "")); });
  $("loesBtn").addEventListener("click", function(){ if(!fertig && A) ende(false, true); });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  window.MS_LANG = { apply: function(l){ if(RM[l]){ lang = l; alles(); } } };
  alles();
  var m = /(?:^|[?&])tab=(wege|bauten|muster|ueben)\b/.exec(location.search); if(m) zeigeTab(m[1]);
})();
