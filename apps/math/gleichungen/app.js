// ============================================================
// gleichungen/app.js – Gleichungen lösen (miStudia Mathe)
// Reiter „Erklärung“ (bis 19.12.2026 „So geht’s“): Regeln, Reihenfolge, je Stufe ein Beispiel mit Lösungsweg (+ Waage-Link).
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

  // ---------- 19.12.2026: Stufe 9 – Ungleichungen ----------
  var REL_H = { "<": "&lt;", ">": "&gt;", "≤": "≤", "≥": "≥" };
  function eh(s){ return String(s).replace(/ < /g, " &lt; ").replace(/ > /g, " &gt; "); }   // Relationszeichen in Text (Tags bleiben)
  // Antwort lesen: „x < 3“, „3 > x“, „x <= 3“, „−1 < x ≤ 4“, „]−∞; 3[“, „(−inf, 3)“, „[2; 5)“ → { lo, hi, loC, hiC } oder null
  function lesUngl(s){
    s = String(s == null ? "" : s).replace(/[−–]/g, "-").replace(/≤|=</g, "<=").replace(/≥|=>/g, ">=").replace(/∞|unendlich|infinity|inf/gi, "I").replace(/\s+/g, "").replace(/^L=/i, "");
    if(!s) return null;
    var Z = "(-?\\d+(?:[.,]\\d+)?(?:/\\d+)?)", num = function(v){ v = v.replace(",", "."); var m = /^(-?\d+(?:\.\d+)?)\/(\d+)$/.exec(v); return m ? Number(m[1]) / Number(m[2]) : Number(v); };
    var R = "(<=|<|>=|>)", m, U = null;
    var vonRel = function(r, k){ return r === "<" ? { lo: -Infinity, hi: k, loC: false, hiC: false } : r === "<=" ? { lo: -Infinity, hi: k, loC: false, hiC: true } : r === ">" ? { lo: k, hi: Infinity, loC: false, hiC: false } : { lo: k, hi: Infinity, loC: true, hiC: false }; };
    var dreh = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };
    if((m = new RegExp("^" + Z + R + "x" + R + Z + "$", "i").exec(s))){
      var a = num(m[1]), b = num(m[4]);
      if(/</.test(m[2]) && /</.test(m[3])) U = { lo: a, hi: b, loC: m[2] === "<=", hiC: m[3] === "<=" };
      else if(/>/.test(m[2]) && />/.test(m[3])) U = { lo: b, hi: a, loC: m[3] === ">=", hiC: m[2] === ">=" };
      else return null;
    }
    else if((m = new RegExp("^x" + R + Z + "$", "i").exec(s))) U = vonRel(m[1], num(m[2]));
    else if((m = new RegExp("^" + Z + R + "x$", "i").exec(s))) U = vonRel(dreh[m[2]], num(m[1]));
    else if((m = /^([\[\]\(])([^;]+?)(?:;|,(?=[^,]*$))(.+)([\[\]\)])$/.exec(s))){
      var w = function(v){ if(/^[-+]?I$/i.test(v)) return v.charAt(0) === "-" ? -Infinity : Infinity; var x = num(v); return isFinite(x) ? x : NaN; };
      var lo = w(m[2]), hi = w(m[3]); if(isNaN(lo) || isNaN(hi)) return null;
      U = { lo: lo, hi: hi, loC: m[1] === "[" && isFinite(lo), hiC: m[4] === "]" && isFinite(hi) };
    }
    if(!U || [U.lo, U.hi].some(function(v){ return isNaN(v); }) || !(U.lo < U.hi)) return null;
    return U;
  }
  function unglGleich(U, T){ var eq = function(a, b){ return a === b || Math.abs(a - b) < 1e-9; };
    return eq(U.lo, T.lo) && eq(U.hi, T.hi) && (!isFinite(T.lo) || U.loC === T.loC) && (!isFinite(T.hi) || U.hiC === T.hiC); }
  function unglTxt(A){   // „x < 3“ bzw. „−1 < x ≤ 4“ (HTML-sicher)
    var U = A.ungl, h = function(r){ return REL_H[r]; };
    if(isFinite(U.lo) && isFinite(U.hi)) return n(U.lo) + " " + h(U.loC ? "≤" : "<") + " x " + h(U.hiC ? "≤" : "<") + " " + n(U.hi);
    return isFinite(U.hi) ? "x " + h(U.hiC ? "≤" : "<") + " " + n(U.hi) : "x " + h(U.loC ? "≥" : ">") + " " + n(U.lo);
  }
  function unglAscii(A){ return unglTxt(A).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/−/g, "-"); }
  function unglWegHTML(A){
    var Z = A.zeilen;
    return '<table class="weg" dir="ltr">' + Z.map(function(z, i){
      return '<tr' + (i === Z.length - 1 ? ' class="end"' : "") + '><td class="l">' + bdi(eh(z.L)) + '</td><td class="g u">' + REL_H[z.rel] + '</td><td class="r">' + bdi(z.R) + '</td><td class="o"' + (z.op ? ' style="color:' + opFarbe(z.op) + '"' : "") + ">" + (z.op ? MS_GL.op(z.op) : "") + "</td></tr>";
    }).join("") + '</table><p class="zeile"><b>' + t("unglL") + "</b> " + bdi("L = " + MS_GL.ivTxt(A.ungl)) + "</p>";
  }
  function unglProbe(A){
    var U = A.ungl, x;
    if(isFinite(U.lo) && isFinite(U.hi)) x = U.hi - U.lo >= 2 ? Math.floor((U.lo + U.hi) / 2) : (U.lo + U.hi) / 2;
    else x = isFinite(U.hi) ? U.hi - 2 : U.lo + 2;
    var F = A.f, h = "<b>" + t("unglProbe", { x: bdi(n(x)) }) + "</b><br>";
    if(A.doppel){ var mi = F.a * x + F.b;
      h += t("unglMitte") + " " + bdi(n(F.a) + " · " + np(x) + (F.b < 0 ? " − " + n(-F.b) : " + " + n(F.b)) + " = " + n(mi)) + "<br>" + bdi(n(F.c1) + " " + REL_H[A.rel[0]] + " " + n(mi) + " " + REL_H[A.rel[1]] + " " + n(F.c2)) + " ✓ " + t("stimmt"); return h; }
    var l = F.a * x + F.b, r = F.c * x + F.d;
    h += t("unglLinks") + " " + bdi(n(l)) + ", " + t("unglRechts") + " " + bdi(n(r)) + "<br>" + bdi(n(l) + " " + REL_H[F.rel] + " " + n(r)) + " ✓ " + t("stimmt");
    return h;
  }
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

  // 17.12.2026 (Wunsch Markus): Lösungsweg mit farbigen Umformungen und kleiner Waage je Zeile.
  //  Farbe je Umformung: Plus/Minus orange, Mal/Geteilt lila, Klammer blau. Markiert wird, was verschwindet (in der Zeile mit der
  //  Umformung) und was auf der anderen Seite dazukommt (in der nächsten Zeile).
  var WAAGE_AN = (function(){ try { return localStorage.getItem("msGlWaage") !== "0"; } catch(e){ return true; } })();
  function opFarbe(op){ return /^\| [+−]/.test(op) ? "#c2410c" : /^\| [·:]/.test(op) ? "#7c3aed" : op === "#kl" ? "#0369a1" : "#475569"; }   // 18.12.2026 Kontrast
  function mark(txt, c){ return '<span class="gl-mk" style="color:' + c + ";border-bottom-color:" + c + '">' + txt + "</span>"; }
  function markEnde(h, teil, c){ return h.slice(-teil.length) === teil ? h.slice(0, -teil.length) + " " + mark(teil.trim(), c) : null; }
  function markAnfang(h, teil, c){ return h.indexOf(teil) === 0 && /^[ x]/.test(h.slice(teil.length) || " ") ? mark(teil, c) + h.slice(teil.length) : null; }
  function wegFarbig(Z){
    var L = Z.map(function(z){ return { L: z.L, R: z.R }; });
    Z.forEach(function(z, i){
      var m = /^\| ([+−·:]) (.+)$/.exec(z.op || ""); if(!m) return;
      var c = opFarbe(z.op), s0 = m[1], v = m[2], gegen = s0 === "+" ? "−" : s0 === "−" ? "+" : null;
      // was verschwindet: „x − 3“ bei „| + 3“, „4x + 22“ rechts bei „| − 4x“, „9x“ bei „| : 9“
      if(gegen){
        L[i].L = markEnde(L[i].L, " " + gegen + " " + v, c) || L[i].L;
        L[i].R = markEnde(L[i].R, " " + gegen + " " + v, c) || (s0 === "−" ? markAnfang(L[i].R, v, c) : null) || L[i].R;
        if(s0 === "−" && L[i].L === Z[i].L) L[i].L = markAnfang(Z[i].L, v, c) || L[i].L;
      } else if(s0 === ":" && /^\(?−?\d/.test(v)){ var v0 = v.replace(/^\((.*)\)$/, "$1"); L[i].L = markAnfang(Z[i].L, v0 + "x", c) ? mark(v0, c) + Z[i].L.slice(v0.length) : L[i].L; }
      // was dazukommt (nächste Zeile): „15 + 3“, „(−18) : 9“, „(−4) · 7“
      var n = Z[i + 1]; if(!n) return;
      var teil = " " + s0 + " " + v;
      L[i + 1].R = markEnde(L[i + 1].R, teil, c) || L[i + 1].R;
      if(L[i + 1].L === n.L) L[i + 1].L = markEnde(n.L, teil, c) || L[i + 1].L;
    });
    return L;
  }
  // kleine Waage: Seite als a·x + b (nur wenn linear und endlich), x als grüner Block, Zahlen als Gewichte (+) bzw. Ballons (−)
  function seiteLin(h){ var b = wert(h, 0), a = wert(h, 1) - b, p = wert(h, 2); if(!isFinite(a) || !isFinite(b) || !isFinite(p) || Math.abs(p - (2 * a + b)) > 1e-6) return null; return { a: Math.round(a * 1e6) / 1e6, b: Math.round(b * 1e6) / 1e6 }; }
  // 21.12.2026 (Rückmeldung Markus, Screenshot): Waage neu gezeichnet – Anzahl VOR dem Teil („5×“ statt „×5“, sonst liest man
  //  „x×5“ wie x mal 5), Brüche als Bruch („x/3“ statt „x×0,333333“), Inhalt jeder Schale mittig und ohne Überlappen,
  //  breitere Waage mit Schalen. Legende unter dem Lösungsweg (waageLeg).
  var WS = { w: 236, L: 62, R: 174, y: 48 };
  function bruchTxt(k){ for(var q = 2; q <= 12; q++){ var pz = k * q; if(Math.abs(pz - Math.round(pz)) < 1e-4) return Math.round(pz) + "/" + q; } return String(Math.round(k * 100) / 100).replace(".", ","); }
  function schale(S, cx, y, dunkel){
    var tc = dunkel ? "#e2e8f0" : "#1e293b", teile = [];
    function txt(sx, s0){ return '<text x="' + sx + '" y="' + (y - 4) + '" font-size="12" font-weight="800" fill="' + tc + '">' + s0 + "</text>"; }
    function xBox(neg, w, lab){ return function(xx){
      var fc = neg ? "#7f1d1d" : "#14532d", fr = /^(.+)\/(\d+)$/.exec(lab);
      if(fr){   // 21.12.2026: Bruch im Kästchen mit Bruchstrich (Zähler über Nenner), Kästchen dafür höher
        var bw = Math.max(fr[1].length, fr[2].length) * 6 + 6;
        return '<rect x="' + xx + '" y="' + (y - 24) + '" width="' + bw + '" height="23" rx="2" fill="' + (neg ? "#fecaca" : "#86efac") + '" stroke="' + (neg ? "#dc2626" : "#15803d") + '"/>' +
          '<text x="' + (xx + bw / 2) + '" y="' + (y - 15) + '" font-size="9" font-weight="700" text-anchor="middle" fill="' + fc + '">' + fr[1] + '</text><line x1="' + (xx + 2) + '" y1="' + (y - 12.5) + '" x2="' + (xx + bw - 2) + '" y2="' + (y - 12.5) + '" stroke="' + fc + '" stroke-width="1"/>' +
          '<text x="' + (xx + bw / 2) + '" y="' + (y - 4) + '" font-size="9" font-weight="700" text-anchor="middle" fill="' + fc + '">' + fr[2] + "</text>"; }
      return '<rect x="' + xx + '" y="' + (y - 16) + '" width="' + w + '" height="15" rx="2" fill="' + (neg ? "#fecaca" : "#86efac") + '" stroke="' + (neg ? "#dc2626" : "#15803d") + '"/><text x="' + (xx + w / 2) + '" y="' + (y - 5) + '" font-size="' + (lab.length > 1 ? 9 : 10) + '" font-weight="700" text-anchor="middle" fill="' + fc + '">' + lab + "</text>"; }; }
    var muenze = function(xx){ return '<circle cx="' + (xx + 5) + '" cy="' + (y - 6) + '" r="5" fill="#fde68a" stroke="#d97706"/>'; };
    var ballon = function(xx){ return '<circle cx="' + (xx + 5) + '" cy="' + (y - 20) + '" r="5" fill="#fecaca" stroke="#dc2626"/><line x1="' + (xx + 5) + '" y1="' + (y - 15) + '" x2="' + (xx + 5) + '" y2="' + (y - 1) + '" stroke="#dc2626" stroke-width="0.9"/>'; };
    function gruppe(n, zeichne, w, bruchLab){
      var k = Math.abs(n); if(!k) return;
      if(k <= 3 && Number.isInteger(k)){ for(var i = 0; i < k; i++) teile.push({ w: w, f: zeichne(w) }); return; }
      if(bruchLab && !Number.isInteger(k)){ var bl = bruchTxt(k), lab = /^1\//.test(bl) ? "x/" + bl.slice(2) : bl.replace("/", "x/"); var bw = Math.max(lab.split("/")[0].length, lab.split("/")[1].length) * 6 + 8; teile.push({ w: bw, f: zeichne(bw, lab) }); return; }
      var a0 = (Number.isInteger(k) ? String(k) : String(Math.round(k * 100) / 100).replace(".", ",")) + "×", tw = a0.length * 6.6 + 2;
      teile.push({ w: tw, f: function(xx){ return txt(xx, a0); } }); teile.push({ w: w, f: zeichne(w) });
    }
    gruppe(S.a, function(w, lab){ return xBox(S.a < 0, w === 14 ? 12 : w - 2, lab || "x"); }, 14, true);
    if(S.a && S.b) teile.push({ w: 6, f: function(){ return ""; } });
    gruppe(S.b, function(){ return S.b > 0 ? muenze : ballon; }, 12);
    var W = teile.reduce(function(a, e){ return a + e.w; }, 0), x = cx - W / 2, o = "";
    teile.forEach(function(e){ o += e.f(x); x += e.w; });
    return o;
  }
  function waageSvg(z){
    var A = seiteLin(z.L), B = seiteLin(z.R); if(!A || !B) return "";
    var d = document.body.classList.contains("night"), st = d ? "#cbd5e1" : "#475569", y = WS.y, m = /^\| ([+−·:]) (.+)$/.exec(z.op || ""), c = opFarbe(z.op || ""), M = WS.w / 2;
    var o = '<svg class="gl-ws" viewBox="0 0 ' + WS.w + ' 66" width="' + WS.w + '" height="66" aria-hidden="true">';
    o += '<line x1="' + M + '" y1="' + y + '" x2="' + M + '" y2="64" stroke="' + st + '" stroke-width="2"/><path d="M' + (M - 12) + ' 65h24" stroke="' + st + '" stroke-width="2.5" stroke-linecap="round"/>';
    o += '<line x1="6" y1="' + y + '" x2="' + (WS.w - 6) + '" y2="' + y + '" stroke="' + st + '" stroke-width="2.5" stroke-linecap="round"/><circle cx="' + M + '" cy="' + y + '" r="3" fill="' + st + '"/>';
    o += schale(A, WS.L, y - 1, d) + schale(B, WS.R, y - 1, d);
    if(m){ var tx2 = (m[1] === "−" ? "−" : m[1]) + " " + m[2].replace(/<[^>]+>/g, ""); [WS.L, WS.R].forEach(function(cx){ o += '<text x="' + cx + '" y="12" font-size="12.5" font-weight="800" text-anchor="middle" fill="' + c + '">' + tx2 + "</text>"; }); }
    return o + "</svg>";
  }
  // 17.12.2026 (Wunsch Markus): Waage als kurze Animation – Zeile für Zeile; bei einer Umformung fallen auf beide Schalen
  //  gleichzeitig Gewichte/Ballons/x-Kästen (Plus/Minus) bzw. „: 5“ / „· 7“ erscheint über beiden Schalen, dann der neue Stand.
  var WEGE = {}, WEG_ID = 0, ANIM = 0;
  function animSpielen(id){
    var Z = WEGE[id], tb = document.querySelector('table.weg[data-weg="' + id + '"]'); if(!Z || !tb) return;
    var box = tb.parentNode.querySelector('.gl-wanim[data-weg="' + id + '"]');
    if(!box){ box = document.createElement("div"); box.className = "gl-wanim"; box.dataset.weg = id; tb.parentNode.insertBefore(box, tb); }
    var ruhig = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, zeilen = tb.querySelectorAll("tr");
    var idx = Z.map(function(z, i){ return seiteLin(z.L) && seiteLin(z.R) ? i : -1; }).filter(function(i){ return i >= 0; });
    function markiere(i){ zeilen.forEach(function(r, k){ r.classList.toggle("an", k === i); }); }
    // 19.12.2026 (Rückmeldung Markus: zu schnell, keine Pause): Abspieler aus /waage-anim.js – Pause, Schritt vor/zurück, Tempo
    if(!window.MS_WANIM || !MS_WANIM.player) return;
    MS_WANIM.player({ box: box, n: idx.length, ende: function(){ markiere(-1); }, zeige: function(n, U){
      var i = idx[n], z = Z[i]; U.bild.innerHTML = waageSvg({ L: z.L, R: z.R, op: "" }); markiere(i);
      var m = /^\| ([+−·:]) (.+)$/.exec(z.op || "");
      if(!m || ruhig || n === idx.length - 1){ U.warte(ruhig ? 1800 : 2200, U.weiter); return; }
      var sv = U.bild.querySelector("svg"), c = opFarbe(z.op), NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g");
      var plusMinus = m[1] === "+" || m[1] === "−", v = m[2].replace(/<[^>]+>/g, ""), xTerm = /x$/.test(v), k = xTerm ? (parseFloat(v.replace("x", "")) || 1) : parseFloat(v.replace("−", "-"));
      var neg = m[1] === "−", h = "";   // 20.12.2026 (Hinweis Markus): fallende Teile landen über den Gewichten/Ballons, nicht darauf
      [WS.L, WS.R].forEach(function(cx){
        if(plusMinus){
          var anz = Math.abs(k) > 3 || !Number.isInteger(Math.abs(k)) ? 1 : Math.abs(k), pre = anz === 1 && Math.abs(k) !== 1 ? String(Math.abs(k)).replace(".", ",") + "×" : "", pw = pre ? pre.length * 7 + 2 : 0, x0 = cx - (anz * 14 + pw) / 2 + pw;
          if(pre) h += '<text x="' + (x0 - pw) + '" y="14" font-size="11" font-weight="800" fill="' + c + '">' + pre + "</text>";
          for(var q = 0; q < anz; q++){
            var xx = x0 + q * 14;
            if(xTerm) h += '<rect x="' + xx + '" y="3" width="12" height="15" rx="2" fill="' + (neg ? "#fecaca" : "#86efac") + '" stroke="' + (neg ? "#dc2626" : "#15803d") + '"/><text x="' + (xx + 6) + '" y="14" font-size="10" text-anchor="middle" fill="#14532d">x</text>';
            else h += neg ? '<circle cx="' + (xx + 5) + '" cy="9" r="5" fill="#fecaca" stroke="#dc2626"/><line x1="' + (xx + 5) + '" y1="14" x2="' + (xx + 5) + '" y2="19" stroke="#dc2626" stroke-width="0.9"/>' : '<circle cx="' + (xx + 5) + '" cy="13" r="5" fill="#fde68a" stroke="#d97706"/>';
          }
        } else h += '<text x="' + cx + '" y="26" font-size="16" font-weight="800" text-anchor="middle" fill="' + c + '">' + m[1] + " " + v + "</text>";
      });
      g.innerHTML = h; sv.appendChild(g); g.setAttribute("opacity", "0");
      // Stand zeigen, fallen bzw. einblenden, stehen lassen, dann der nächste Stand
      U.warte(900, function(){
        U.tween(1000, function(p){ var e = 1 - Math.pow(1 - p, 3); g.setAttribute("transform", "translate(0 " + (plusMinus ? (-30 * (1 - e)).toFixed(1) : 0) + ")"); g.setAttribute("opacity", String(Math.min(1, p * 1.6))); },
          function(){ U.warte(1300, function(){ U.tween(500, function(p){ g.setAttribute("opacity", String(1 - p)); sv.querySelectorAll("rect,circle,line,text").forEach(function(e){ if(!g.contains(e)) e.setAttribute("opacity", String(1 - p * 0.6)); }); }, U.weiter); }); });
      });
    } });
  }
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".glWaageSpiel"); if(b) animSpielen(b.dataset.weg); });
  window.MS_GL_WAAGE = { svg: function(z){ return waageSvg(z); }, weg: function(Z){ return wegHTML(Z); } };   // 21.12.2026: für Tests und das Übersichtsbild
  function wegHTML(Z){
    var F = wegFarbig(Z), mitW = Z.some(function(z){ return seiteLin(z.L) && seiteLin(z.R); }), id = String(++WEG_ID); WEGE[id] = Z;
    return '<p class="gl-wschalt"><label><input type="checkbox" class="glWaageAn"' + (WAAGE_AN ? " checked" : "") + "> " + t("waageWeg") + "</label>" +
      (mitW ? ' <button type="button" class="glWaageSpiel" data-weg="' + id + '">' + t("waageSpiel") + "</button>" : "") + "</p>" +
      '<table class="weg" dir="ltr" data-weg="' + id + '">' + Z.map(function(z, i){
      return '<tr' + (i === Z.length - 1 ? ' class="end"' : "") + '><td class="l">' + bdi(F[i].L) + '</td><td class="g">=</td><td class="r">' + bdi(F[i].R) + '</td><td class="o"' + (z.op ? ' style="color:' + opFarbe(z.op) + '"' : "") + ">" + (z.op ? bdi(MS_GL.op(z.op)) : "") + "</td>" +
        (mitW ? '<td class="w"' + (WAAGE_AN ? "" : " hidden") + ">" + waageSvg(z) + "</td>" : "") + "</tr>";
    }).join("") + "</table>" + (mitW ? '<p class="gl-wleg" data-nomz data-nofz' + (WAAGE_AN ? "" : " hidden") + ">" + t("waageLeg") + "</p>" : "");
  }
  document.addEventListener("change", function(e){
    if(!e.target.classList || !e.target.classList.contains("glWaageAn")) return;
    WAAGE_AN = e.target.checked; try { localStorage.setItem("msGlWaage", WAAGE_AN ? "1" : "0"); } catch(_){}
    document.querySelectorAll(".glWaageAn").forEach(function(c){ c.checked = WAAGE_AN; });
    document.querySelectorAll("table.weg").forEach(function(tb){ tb.querySelectorAll("td.w").forEach(function(td){ td.hidden = !WAAGE_AN; }); });
    document.querySelectorAll(".gl-wleg").forEach(function(p){ p.hidden = !WAAGE_AN; });
  });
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

  // ---------- Erklärung (früher „So geht’s“) ----------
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
  // 19.12.2026: nach 5 richtigen in Folge die nächste Stufe anbieten (/stufen-aufstieg.js)
  var AUF = window.MS_AUFSTIEG ? MS_AUFSTIEG.neu({ nach: "meldung", reihe: [1, 2, 3, 4, 5, 6, 7, 8, 9], stufe: function(){ return stufe; },
    name: function(s){ return s <= 5 ? MS_GL.stufen()[s][1] : MS_GL.t("s" + s); }, setze: function(s){ stufe = s; stufenKnoepfe(); neueAufgabe(); } }) : null;
  function stufenKnoepfe(){
    $("stufen").innerHTML = MS_GL.stufen().slice(1).concat([[6, MS_GL.t("s6")], [7, MS_GL.t("s7")], [8, MS_GL.t("s8")], [9, MS_GL.t("s9")], MS_GL.stufen()[0]]).map(function(s){
      return '<button type="button" data-s="' + s[0] + '" aria-pressed="' + (s[0] === stufe ? "true" : "false") + '">' + s[1] + "</button>";
    }).join("");
    $("stufen").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; if(AUF) AUF.zuruecksetzen(); stufenKnoepfe(); neueAufgabe(); }); });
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
  var TASK_U = window.MS_TASK ? MS_TASK.register({
    id: "math.gleichung.ungleichung", topics: ["lineare-gleichungen"], levels: [9],
    generate: function(seed){ return MS_TASK.mitSeed(seed, function(){ return MS_GL.neu(9); }); },
    check: function(A, ans){ var U = lesUngl(ans); if(!U) return { ok: false, ungueltig: true }; return { ok: unglGleich(U, A.ungl) }; },
    answer: function(A){ return unglAscii(A); },
    hints: function(A){ var Z = A.zeilen || [], L = [t("unglMerke")]; if(Z[0] && Z[0].op) L.push(MS_GL.op(Z[0].op)); return L; }
  }) : null;
  function neueAufgabe(){
    if(AUF) AUF.weg();
    var st = stufe === 0 ? Math.floor(Math.random() * 7) + 1 : stufe;   // „Gemischt“ = Stufen 1–7
    A = st === 6 ? textAufgabe() : TASK ? MS_TASK.erzeuge(st === 8 ? TASK_Q.id : st === 9 ? TASK_U.id : TASK.id, { level: st }) : MS_GL.neu(st); beantwortet = false; zweiterV = false;
    $("unglIn").value = "";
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
    } else if(A.ungl){
      $("gleichung").hidden = false;
      $("gleichung").innerHTML = bdi(eh(z.L) + " " + REL_H[z.rel] + " " + z.R);
      $("auftrag").innerHTML = t("unglAuf") + ' <span class="muted">' + t("unglTipp") + "</span>";
    } else {
      $("gleichung").hidden = false;
      $("gleichung").innerHTML = bdi(z.L + " = " + z.R);
      $("auftrag").innerHTML = (A.eigen ? t("eigAuf") : t("aufgabe")) + (A.stufe === 7 ? ' <span class="muted">' + t("bruchTipp") + "</span>" : A.quad ? ' <span class="muted">' + t("quadTipp") + "</span>" : "");
    }
    // Stufe 8: zwei Felder x₁, x₂ und „keine Lösung“
    $("xLbl").textContent = A.quad ? "x₁ =" : "x ="; $("x2Lbl").hidden = !A.quad; $("antwort2").hidden = !A.quad; $("keineBtn").hidden = !A.quad;
    $("textLinkU").hidden = A.stufe !== 6;
    var p6 = A.stufe === 6 && A.phase === "auf";
    $("aufst").hidden = !p6; document.querySelector(".antwortzeile").style.display = p6 || A.ungl ? "none" : ""; $("waageBtn").style.display = p6 || A.ungl ? "none" : "";
    $("unglZ").hidden = !A.ungl; $("unglIn").disabled = false; $("unglPr").disabled = false;
    if(p6){ $("glIn").value = A.glU || ""; $("glIn").className = A.glOk === false ? "schlecht" : ""; $("glMeld").textContent = A.glM || ""; $("glMeld").className = "meldung" + (A.glM ? " schlecht" : ""); $("glZeig").hidden = !A.glV; }
    $("meldung").textContent = ""; $("meldung").className = "meldung";
    $("loesung").hidden = true;
    $("waageBtn").href = waageURL(A);
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
  }
  function loesungZeigen(){
    if(A.ungl){ $("weg").innerHTML = unglWegHTML(A); $("probe").innerHTML = unglProbe(A); $("loesung").hidden = false; return; }
    $("weg").innerHTML = (A.stufe === 6 ? '<p class="zeile"><b>' + t("glAuf") + "</b> " + bdi(t("xIst", { m: "" })) + txT(A, 1) + "</p>" : "") + wegHTML(A.zeilen)
      + (A.stufe === 6 ? '<p class="zeile antwort6"><b>' + t("antw") + "</b> " + txT(A, 2) + "</p>" : "");
    $("probe").innerHTML = probeHTML(A);
    $("loesung").hidden = false;
  }
  function lies(s){ s = String(s).replace(/\s/g, "").replace(/^x=/i, "").replace(/[−–]/g, "-").replace(",", ".").replace(/[÷:]/g, "/");
    var m = /^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s); if(m) return (m[1] ? -1 : 1) * Number(m[2]) / Number(m[3]);   // Bruch 3/4
    return s === "" ? NaN : Number(s); }
  // Stufe 9: Ungleichung – Antwort als x < 3 oder Intervall
  function pruefeU(){
    if(beantwortet || !A.ungl) return;
    var e = $("unglIn").value, U = lesUngl(e), m = $("meldung");
    if(!U){ if(String(e).trim()){ m.className = "meldung schlecht"; m.textContent = t("unglFehl"); } return; }
    var ok = unglGleich(U, A.ungl);
    if(!ok && !zweiterV){ zweiterV = true; msNochmal(m); return; }
    beantwortet = true; anzahl++; if(TASK_U && A.__t) MS_TASK.melde(A, ok, { tries: zweiterV ? 2 : 1 });
    if(ok){ punkte++; serie++; m.className = "meldung gut"; m.innerHTML = t("richtig") + " " + bdi(unglTxt(A)) + (serie >= 5 && serie % 5 === 0 ? " " + t("serie", { n: serie }) : "");
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); if(AUF) AUF.melde(true); }
    else { serie = 0; if(AUF) AUF.melde(false); m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi(unglTxt(A)) }); }
    $("unglIn").disabled = true; $("unglPr").disabled = true;
    loesungZeigen();
    $("punkte").textContent = t("punkte", { p: punkte, n: anzahl });
    $("weiter").focus();
  }
  $("unglPr").addEventListener("click", pruefeU);
  $("unglIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefeU(); } });
  function pruefe(){
    if(beantwortet) return;
    if(A.ungl) return pruefeU();
    if(A.quad) return pruefeQ(false);
    var e = $("antwort").value, v = lies(e);
    if(!isFinite(v)) return;
    var ok = Math.abs(v - A.x) < 1e-6;
    if(!ok && !zweiterV && msTippbar(e)){ zweiterV = true; msNochmal($("meldung")); return; }
    beantwortet = true; anzahl++; if(TASK && A.__t) MS_TASK.melde(A, ok, { tries: zweiterV ? 2 : 1 });
    var m = $("meldung");
    if(ok){ punkte++; serie++; m.className = "meldung gut"; m.innerHTML = t("richtig") + " " + bdi("x = " + loesTxt(A)) + (serie >= 5 && serie % 5 === 0 ? " " + t("serie", { n: serie }) : "");
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); if(AUF) AUF.melde(true); }
    else { serie = 0; if(AUF) AUF.melde(false); m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi("x = " + loesTxt(A)) }); }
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
      if(serie >= 5 && serie % 5 === 0 && window.vbJubel) window.vbJubel(); if(AUF) AUF.melde(true); }
    else { serie = 0; if(AUF) AUF.melde(false); m.className = "meldung schlecht"; m.innerHTML = t("falsch", { l: bdi(mengeTxt(A)) }); }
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
    if(!beantwortet){ beantwortet = true; anzahl++; serie = 0; if(AUF) AUF.melde(false); if(TASK && A.__t) MS_TASK.melde(A, false, { shown: true }); $("meldung").className = "meldung schlecht"; $("meldung").innerHTML = t("falsch", { l: bdi(A.ungl ? unglTxt(A) : "x = " + loesTxt(A)) }); if(A.ungl){ $("unglIn").disabled = true; $("unglPr").disabled = true; } $("punkte").textContent = t("punkte", { p: punkte, n: anzahl }); }
    loesungZeigen();
  });
  $("weiter").addEventListener("click", neueAufgabe);
  // ---------- 18.12.2026 (Wunsch Markus): eigene Gleichung eintippen → wie eine Übungsaufgabe lösen, prüfen, Lösungsweg ----------
  function eigAuf(offen){ $("eigBox").hidden = !offen; $("eigBtn").setAttribute("aria-expanded", offen ? "true" : "false"); if(offen) try { $("eigIn").focus({ preventScroll: true }); } catch(e){} }
  function eigUebernehmen(){
    var m = $("eigMeld"), roh = $("eigIn").value, neu;
    try { neu = MS_GL.eigen(roh); }
    catch(e){ m.className = "meldung schlecht"; m.textContent = t("e_" + ((e && e.code) || "parse")); return; }
    m.className = "meldung"; m.textContent = "";
    A = neu; beantwortet = false; zweiterV = false;
    zeige();
    $("antwort").value = ""; $("antwort2").value = ""; try { $("antwort").focus({ preventScroll: true }); } catch(e){}
  }
  $("eigBtn").addEventListener("click", function(){ eigAuf($("eigBox").hidden); });
  $("eigOk").addEventListener("click", eigUebernehmen);
  $("eigIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); eigUebernehmen(); } });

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
    $("unglPr").textContent = t("pruefen"); $("unglIn").placeholder = t("unglPh");
    $("pruefen").textContent = t("pruefen"); $("weiter").textContent = t("weiter"); $("loesBtn").textContent = t("loes");
    $("waageBtn").textContent = t("waageLoes"); $("wegH").textContent = t("weg");
    $("antwort").placeholder = t("zahl"); $("antwort2").placeholder = t("zahl"); $("keineBtn").textContent = t("keineL");
    $("eigBtn").textContent = t("eigBtn"); $("eigIn").placeholder = t("eigPh"); $("eigOk").textContent = t("eigOk"); $("eigHilfe").textContent = t("eigHilfe"); $("eigMeld").textContent = "";
    $("textLinkU").textContent = t("textLink"); $("glPruef").textContent = t("glPr"); $("glZeig").textContent = t("glZg"); $("glIn").placeholder = t("glPh");
    if(!BSP.length) neueBeispiele(); else beispiele();
    stufenKnoepfe();
    if(A){ var war = beantwortet, msg = $("meldung").className; zeige(); if(war){ beantwortet = true; loesungZeigen(); $("meldung").className = msg; var lt = A.ungl ? unglTxt(A) : "x = " + loesTxt(A); $("meldung").innerHTML = msg.indexOf("gut") >= 0 ? t("richtig") + " " + bdi(lt) : t("falsch", { l: bdi(lt) }); if(A.ungl){ $("unglIn").disabled = true; $("unglPr").disabled = true; } } }
  }
  // Start: ?stufe=N → gleich „Üben“ mit dieser Stufe
  (function(){
    var m = /[?&]stufe=(\d)/.exec(location.search);
    var v = window.MS_TASK && MS_TASK.vorgabe();      // Runde/Wiederholen: ?aufgabe=math.gleichung.…:<stufe>:<startwert>
    if(v && /^math\.gleichung\.(?!mix)/.test(v.type)){ stufe = v.level; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(m && +m[1] >= 0 && +m[1] <= 9){ stufe = +m[1]; setTimeout(function(){ zeigeTab("ueben"); }, 0); }
    else if(location.hash === "#ueben" || /[?&]tab=ueben/.test(location.search)) setTimeout(function(){ zeigeTab("ueben"); }, 0);   // 20.12.2026: auch ?tab=ueben
  })();
  window.MS_GL_TEST = { textAufgabe: textAufgabe, wert: wert, lesUngl: lesUngl, unglGleich: unglGleich };   // für automatische Prüfungen
  window.MS_LANG = { apply: function(l){ if(GLT[l]){ lang = l; alles(); } } };
  lang = window.MS_MATH_LANG && GLT[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de";
  alles();
})();
