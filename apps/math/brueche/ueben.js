// ============================================================
// brueche/ueben.js – 19.12.2026 (Wunsch Markus): neuer Übungsteil „Bruchrechnen“ nach dem einheitlichen Aufbau
// (Entwurf https://claude.ai/artifact/QTJqf9HDbb42VT7j2woYex):
//   Stufen 1 · 2 · 3 · 4 · Gemischt (höher = schwerer) und Aufgabenarten als Chips
//   (Rechnen, Kürzen & Erweitern, Vergleichen, Am Bild ablesen, Von einer Menge, Textaufgabe – jede Stufe hat alle sechs).
//   Knopfleiste Prüfen · Hinweis (Engine) · Lösungsweg · Nächste Aufgabe · Eigene Aufgabe (= alter Rechner mit Pizza).
// Engine-Typ math.brueche, Stufen 1–4; Aufgabenart = Startwert % 6 (gleicher Startwert + Stufe = gleiche Aufgabe).
// Texte: ueben-texte.js (BR_UTX, 10 Sprachen).
// ============================================================
(function(){
  "use strict";
  var ARTEN = ["rechnen", "kuerzen", "vgl", "bild", "menge", "text"];
  var STUFEN = [1, 2, 3, 4];

  // ---------- Sprache ----------
  function sprache(){ var l = window.MS_MATH_LANG || (typeof aktivSprache !== "undefined" ? aktivSprache : "de"); return BR_UTX[l] ? l : "de"; }
  function T(k, v, lang){ var L = BR_UTX[lang || sprache()] || BR_UTX.de, s = L[k] != null ? L[k] : BR_UTX.de[k]; if(v && typeof s === "string") for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }

  // ---------- Bruchrechnung (exakt, ganze Zahlen) ----------
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function kgv(a, b){ return a / ggt(a, b) * b; }
  function B(z, n){ if(n < 0){ z = -z; n = -n; } return { z: z, n: n }; }
  function red(f){ var g = ggt(f.z, f.n); return B(f.z / g, f.n / g); }
  function add(a, b){ return red(B(a.z * b.n + b.z * a.n, a.n * b.n)); }
  function sub(a, b){ return red(B(a.z * b.n - b.z * a.n, a.n * b.n)); }
  function mul(a, b){ return red(B(a.z * b.z, a.n * b.n)); }
  function dvd(a, b){ return red(B(a.z * b.n, a.n * b.z)); }
  function cmp(a, b){ var d = a.z * b.n - b.z * a.n; return d < 0 ? "<" : d > 0 ? ">" : "="; }
  function gleich(a, b){ return a.z * b.n === b.z * a.n; }
  function istRed(f){ return ggt(f.z, f.n) === 1; }

  // ---------- Zufall (unter MS_TASK.mitSeed = Startwert-Zufall) ----------
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function echt(nMin, nMax){ var n = rnd(nMin, nMax); return B(rnd(1, n - 1), n); }
  function echtRed(nMin, nMax){ var f; do { f = echt(nMin, nMax); } while(!istRed(f)); return f; }

  // ---------- Generatoren je Aufgabenart und Stufe ----------
  // Aufgabe: { art, st, ein: "bruch"|"zahl"|"vgl", lsg, gek (muss gekürzt sein), form ("gem"|"un"|null), q (Fragetext-Schlüssel),
  //            ausdr: [Teile] (Brüche {z,n}, gemischte {g,z,n}, Zeichen, Zahlen, "□"), text: {k, f:[…], a, b}, bild: {…}, hilf: {…} }
  function gemischt(f){ return { g: Math.floor(f.z / f.n), z: f.z % f.n, n: f.n }; }
  var GEN = {
    rechnen: function(st){
      if(st === 1){
        var n = rnd(3, 12), plus = Math.random() < 0.55, a, b;
        if(plus){ a = rnd(1, n - 2); b = rnd(1, n - a); } else { a = rnd(2, n - 1); b = rnd(1, a - 1); }
        var f1 = B(a, n), f2 = B(b, n);
        return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: [f1, plus ? "+" : "−", f2], lsg: plus ? add(f1, f2) : sub(f1, f2), hilf: { typ: "gleich", op: plus ? "+" : "−", f: [f1, f2] } };
      }
      if(st === 2){
        var f1, f2, h;
        do { f1 = echtRed(2, 12); f2 = echtRed(2, 12); h = kgv(f1.n, f2.n); } while(f1.n === f2.n || h > 36);
        var plus2 = Math.random() < 0.5;
        if(!plus2 && cmp(f1, f2) === "<"){ var t2 = f1; f1 = f2; f2 = t2; }
        if(!plus2 && gleich(f1, f2)) plus2 = true;
        return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: [f1, plus2 ? "+" : "−", f2], lsg: plus2 ? add(f1, f2) : sub(f1, f2), hilf: { typ: "hn", op: plus2 ? "+" : "−", f: [f1, f2], h: h } };
      }
      if(st === 3){
        var m = Math.random() < 0.5, a3 = echt(2, 10), b3 = echt(2, 10);
        return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: [a3, m ? "·" : ":", b3], lsg: m ? mul(a3, b3) : dvd(a3, b3), hilf: { typ: m ? "mal" : "durch", f: [a3, b3] } };
      }
      // Stufe 4: drei Brüche, Klammer oder gemischte Zahlen
      var art = wahl(["drei", "drei", "klammer", "gem"]);
      if(art === "drei"){
        var x, y, z, hh, r;
        do { x = echtRed(2, 10); y = echtRed(2, 10); z = echtRed(2, 10); hh = kgv(kgv(x.n, y.n), z.n); r = sub(add(x, y), z); } while(hh > 60 || r.z <= 0 || (x.n === y.n && y.n === z.n));
        return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: [x, "+", y, "−", z], lsg: r, hilf: { typ: "hn", op: "3", f: [x, y, z], h: hh } };
      }
      if(art === "klammer"){
        var p, q, s, hk;
        do { p = echtRed(2, 8); q = echtRed(2, 8); s = echtRed(2, 9); hk = kgv(p.n, q.n); } while(p.n === q.n || hk > 24);
        return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: ["(", p, "+", q, ")", "·", s], lsg: mul(add(p, q), s), hilf: { typ: "klammer", f: [p, q, s], h: hk } };
      }
      var g1 = { g: rnd(1, 4), z: 0, n: rnd(2, 6) }, g2 = { g: rnd(1, 3), z: 0, n: rnd(2, 6) };
      g1.z = rnd(1, g1.n - 1); g2.z = rnd(1, g2.n - 1);
      var u1 = B(g1.g * g1.n + g1.z, g1.n), u2 = B(g2.g * g2.n + g2.z, g2.n), pl = Math.random() < 0.6 || cmp(u1, u2) !== ">";
      return { ein: "bruch", gek: true, q: "q_rechnen", ausdr: [g1, pl ? "+" : "−", g2], lsg: pl ? add(u1, u2) : sub(u1, u2), hilf: { typ: "gem", op: pl ? "+" : "−", f: [u1, u2], g: [g1, g2], h: kgv(g1.n, g2.n) } };
    },
    kuerzen: function(st){
      if(st === 1 || (st === 2 && Math.random() < 0.5)){
        var f = st === 1 ? echtRed(2, 6) : echtRed(2, 9), k = rnd(2, st === 1 ? 5 : 8);
        return { ein: "zahl", q: "q_erw", ausdr: [f, "=", { z: "□", n: f.n * k }], lsg: B(f.z * k, 1), hilf: { typ: "erw", f: f, k: k } };
      }
      if(st === 2 || st === 4){
        var b = echtRed(2, st === 4 ? 12 : 9), k2 = st === 4 ? rnd(6, 15) : rnd(2, 9), gross = B(b.z * k2, b.n * k2);
        return { ein: "bruch", gek: true, q: "q_kuerz", ausdr: [gross], lsg: b, hilf: { typ: "kuerz", f: gross, g: k2 } };
      }
      // Stufe 3: gemischte Zahl ↔ unechter Bruch
      var n = rnd(2, 9), g = rnd(1, 5), zz = rnd(1, n - 1), u = B(g * n + zz, n);
      if(Math.random() < 0.5) return { ein: "bruch", form: "gem", q: "q_zuGem", ausdr: [u], lsg: u, hilf: { typ: "zuGem", f: u } };
      return { ein: "bruch", form: "un", q: "q_zuUn", ausdr: [{ g: g, z: zz, n: n }], lsg: u, hilf: { typ: "zuUn", m: { g: g, z: zz, n: n } } };
    },
    vgl: function(st){
      var a, b, linksTeile, rechtsTeile, hilf;
      if(st === 1){
        if(Math.random() < 0.5){ var n = rnd(3, 12); a = B(rnd(1, n - 1), n); b = B(rnd(1, n - 1), n); hilf = { typ: "gleichN" }; }
        else { var z = rnd(1, 5), n1 = rnd(z + 1, 12), n2 = rnd(z + 1, 12); a = B(z, n1); b = B(z, n2); hilf = { typ: "gleichZ" }; }
        linksTeile = [a]; rechtsTeile = [b];
      } else if(st === 2){
        do { a = echt(2, 12); b = echt(2, 12); } while(a.n === b.n);
        if(Math.random() < 0.15){ var k = rnd(2, 4); b = B(a.z * k, a.n * k); }
        linksTeile = [a]; rechtsTeile = [b]; hilf = { typ: "vglHn", h: kgv(a.n, b.n) };
      } else if(st === 3){
        var n3 = rnd(2, 8), m = { g: rnd(1, 4), z: 0, n: n3 }; m.z = rnd(1, n3 - 1);
        a = B(m.g * n3 + m.z, n3);
        var n4 = rnd(2, 9); b = B(Math.max(n4 + 1, Math.round(a.z / a.n * n4) + rnd(-1, 1)), n4);
        if(Math.random() < 0.15){ b = B(a.z * 2, a.n * 2); }
        linksTeile = [m]; rechtsTeile = [b]; hilf = { typ: "gemV", h: kgv(a.n, b.n) };
      } else {
        var x, y, w;
        do { x = echtRed(2, 8); y = echtRed(2, 8); w = B(rnd(1, 11), rnd(2, 6)); } while(kgv(kgv(x.n, y.n), w.n) > 48);
        a = add(x, y); b = w;
        linksTeile = [x, "+", y]; rechtsTeile = [w]; hilf = { typ: "summeV", h: kgv(kgv(x.n, y.n), w.n), s: a };
      }
      return { ein: "vgl", q: "q_vgl", ausdr: linksTeile.concat(["?"], rechtsTeile), lsg: cmp(a, b), werte: [a, b], hilf: hilf };
    },
    bild: function(st){
      if(st <= 2){
        var n, k;
        if(st === 1){ n = rnd(2, 12); k = rnd(1, n - 1); }
        else { do { n = wahl([4, 6, 8, 9, 10, 12]); k = rnd(1, n - 1); } while(ggt(k, n) === 1); }
        var form = n <= 8 && Math.random() < 0.5 ? "kreis" : "streifen";
        return { ein: "bruch", gek: st === 2, q: st === 2 ? "q_bildK" : "q_bild", ausdr: [], bild: { form: form, n: n, ganze: [k] }, lsg: red(B(k, n)), roh: B(k, n), hilf: { typ: "bild", n: n, k: k } };
      }
      var n2 = rnd(2, st === 3 ? 6 : 8), anz = st === 3 ? rnd(2, 3) : rnd(3, 4), voll = rnd(1, anz - 1), rest = rnd(1, n2 - 1), ganze = [];
      for(var i = 0; i < anz; i++) ganze.push(i < voll ? n2 : i === voll ? rest : 0);
      var t = voll * n2 + rest;
      return { ein: "bruch", q: "q_bildM", ausdr: [], bild: { form: "streifen", n: n2, ganze: ganze }, lsg: red(B(t, n2)), roh: B(t, n2), hilf: { typ: "bildM", n: n2, k: t } };
    },
    menge: function(st){
      if(st === 1){ var n = rnd(2, 10), N = n * rnd(2, 10); return { ein: "zahl", q: "q_menge", ausdr: [B(1, n), "von", N], lsg: B(N / n, 1), hilf: { typ: "menge", f: B(1, n), N: N } }; }
      if(st === 2){ var f = echtRed(2, 10), M = f.n * rnd(2, 12); return { ein: "zahl", q: "q_menge", ausdr: [f, "von", M], lsg: B(M / f.n * f.z, 1), hilf: { typ: "menge", f: f, N: M } }; }
      if(st === 3){ var a = echt(2, 8), b = echt(2, 8); return { ein: "bruch", gek: true, q: "q_menge", ausdr: [a, "von", b], lsg: mul(a, b), hilf: { typ: "vonB", f: [a, b] } }; }
      var p = echtRed(2, 6), q = echtRed(2, 6), K = p.n * q.n * rnd(1, 6);
      return { ein: "zahl", q: "q_menge", ausdr: [p, "von", q, "von", K], lsg: B(K / q.n * q.z / p.n * p.z, 1), hilf: { typ: "menge2", f: [p, q], N: K } };
    },
    text: function(st){
      var nm = Math.floor(Math.random() * 6), nb = (nm + 1 + Math.floor(Math.random() * 5)) % 6;
      if(st === 1){
        var n = wahl([4, 6, 8, 10, 12]), a = rnd(1, n - 2), b = rnd(1, n - 1 - a), f1 = B(a, n), f2 = B(b, n);
        if(Math.random() < 0.5) return { ein: "bruch", gek: true, text: { k: "t_pizza", f: [f1, f2], a: nm, b: nb }, lsg: add(f1, f2), rech: [f1, "+", f2], hilf: { typ: "gleich", op: "+", f: [f1, f2] } };
        var v = B(rnd(Math.ceil(n / 2), n - 1), n), w = B(rnd(1, v.z - 1), n);
        return { ein: "bruch", gek: true, text: { k: "t_flasche", f: [v, w], a: nm }, lsg: sub(v, w), rech: [v, "−", w], hilf: { typ: "gleich", op: "−", f: [v, w] } };
      }
      if(st === 2){
        var x, y, h;
        do { x = echtRed(2, 10); y = echtRed(2, 10); h = kgv(x.n, y.n); } while(x.n === y.n || h > 30 || add(x, y).z >= add(x, y).n);
        return { ein: "bruch", gek: true, text: { k: "t_buch", f: [x, y], a: nm }, lsg: add(x, y), rech: [x, "+", y], hilf: { typ: "hn", op: "+", f: [x, y], h: h } };
      }
      if(st === 3){
        if(Math.random() < 0.5){
          var m = B(rnd(1, 4), wahl([2, 3, 4, 5])), anteil = wahl([B(1, 2), B(1, 3), B(2, 3), B(3, 4), B(1, 4)]); m = red(m);
          return { ein: "bruch", gek: true, text: { k: "t_rezept", f: [m, anteil], a: nm }, lsg: mul(m, anteil), rech: [m, "·", anteil], hilf: { typ: "mal", f: [m, anteil] } };
        }
        var glas = wahl([B(1, 4), B(1, 5), B(1, 3), B(1, 2), B(3, 4)]), anz = rnd(2, 9), ges = red(B(glas.z * anz, glas.n));
        return { ein: "zahl", text: { k: "t_glaeser", f: [ges, glas] }, lsg: B(anz, 1), rech: [ges, ":", glas], hilf: { typ: "durch", f: [ges, glas] } };
      }
      var p, q, r, e, hh;
      do { p = echtRed(2, 8); q = echtRed(2, 8); r = echtRed(2, 8); e = sub(add(p, q), r); hh = kgv(kgv(p.n, q.n), r.n); } while(hh > 48 || e.z <= 0 || e.z >= e.n);
      return { ein: "bruch", gek: true, text: { k: "t_tank", f: [p, q, r] }, lsg: e, rech: [p, "+", q, "−", r], hilf: { typ: "hn", op: "3", f: [p, q, r], h: hh } };
    }
  };
  function erzeuge(seed, level){
    return MS_TASK.mitSeed(seed, function(){
      var art = ARTEN[seed % 6], st = STUFEN.indexOf(level) >= 0 ? level : 1;
      var A = GEN[art](st); A.art = art; A.st = st; A.gek = !!A.gek; A.form = A.form || null; return A;
    });
  }

  // ---------- Eingabe lesen ----------
  function lies(s){
    s = String(s || "").replace(/[−–]/g, "-").replace(/,/g, ".").replace(/\s+/g, " ").trim();
    var m;
    if((m = /^(-?)(\d+) (\d+)\/(\d+)$/.exec(s))){ var n = +m[4]; if(!n || +m[3] >= n) return null; var u = B(+m[2] * n + +m[3], n); if(m[1]) u.z = -u.z; return { f: u, gem: true, roh: B(+m[3], n) }; }
    if((m = /^(-?\d+)\/(\d+)$/.exec(s))){ if(!+m[2]) return null; return { f: B(+m[1], +m[2]), gem: false, roh: B(+m[1], +m[2]) }; }
    if((m = /^-?\d+$/.exec(s))) return { f: B(+s, 1), gem: false, ganz: true, roh: B(+s, 1) };
    return null;
  }
  function pruefe(A, ans){
    var s = String(ans == null ? "" : ans).trim();
    if(!s) return { ok: false, ungueltig: "leer" };
    if(A.ein === "vgl"){ if(["<", "=", ">"].indexOf(s) < 0) return { ok: false, ungueltig: "leer" }; return { ok: s === A.lsg }; }
    var e = lies(s); if(!e) return { ok: false, ungueltig: "form" };
    if(!gleich(e.f, A.lsg)) return { ok: false };
    var ganzZahl = A.lsg.n === 1 || red(A.lsg).n === 1;
    if(A.form === "gem" && !e.gem && !ganzZahl) return { ok: false, fast: "fastG" };
    if(A.form === "un" && (e.gem || e.ganz)) return { ok: false, fast: "fastU" };
    if(A.gek && !istRed(e.roh)) return { ok: false, fast: "fastK" };
    if(A.gek && ganzZahl && !e.ganz && e.roh.n !== 1) return { ok: false, fast: "fastK" };
    return { ok: true };
  }
  function antwortText(A){
    if(A.ein === "vgl") return A.lsg;
    var f = red(A.lsg);
    if(f.n === 1) return String(f.z);
    if(A.form === "gem" || (A.form !== "un" && f.z > f.n && A.art !== "bild")){ var m = gemischt(f); return m.g + " " + m.z + "/" + m.n; }
    return f.z + "/" + f.n;
  }

  // ---------- Darstellung ----------
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function F(f){
    if(f && f.g != null) return '<span class="bru-mx"><span class="bru-g">' + f.g + "</span>" + (f.z ? F({ z: f.z, n: f.n }) : "") + "</span>";
    if(f.n === 1 && f.z !== "□") return '<span class="bru-zahl">' + f.z + "</span>";
    return '<span class="bru-b" role="math" aria-label="' + f.z + "/" + f.n + '"><span class="bru-z">' + (f.z === "□" ? '<span class="bru-box">□</span>' : f.z) + '</span><span class="bru-n">' + f.n + "</span></span>";
  }
  function FG(f){ f = red(f); if(f.n !== 1 && f.z > f.n){ return F(f) + ' <span class="bru-op">=</span> ' + F(gemischt(f)); } return F(f); }
  function teile(L, lang){
    return L.map(function(x){
      if(x === "von") return '<span class="bru-von">' + esc(T("von", null, lang)) + "</span>";
      if(x === "?") return '<span class="bru-luecke" aria-label="?">?</span>';
      if(typeof x === "string") return '<span class="bru-op">' + esc(x) + "</span>";
      if(typeof x === "number") return '<span class="bru-zahl">' + x + "</span>";
      return F(x);
    }).join(" ");
  }
  function textMitBruechen(A, lang){
    var L = T("namen", null, lang), s = esc(T(A.text.k, null, lang));
    s = s.split("{a}").join(esc(L[A.text.a || 0])).split("{b}").join(esc(L[A.text.b || 1]));
    (A.text.f || []).forEach(function(f, i){ s = s.split("{f" + (i + 1) + "}").join(F(f)); });
    return s;
  }
  function bildSVG(b){
    var farbe = "#3B9CE8", rand = "#0B1E3F";
    if(b.form === "kreis"){
      var r = 70, cx = 80, cy = 80, h = '<svg class="bru-svg" width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="' + b.ganze[0] + "/" + b.n + '">';
      for(var i = 0; i < b.n; i++){
        var a0 = -Math.PI / 2 + i * 2 * Math.PI / b.n, a1 = a0 + 2 * Math.PI / b.n;
        var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        h += '<path d="M' + cx + " " + cy + " L" + x0.toFixed(2) + " " + y0.toFixed(2) + " A" + r + " " + r + " 0 0 1 " + x1.toFixed(2) + " " + y1.toFixed(2) + ' Z" fill="' + (i < b.ganze[0] ? farbe : "#FFFFFF") + '" stroke="' + rand + '" stroke-width="2.5"/>';
      }
      return h + "</svg>";
    }
    var w = Math.min(360, 34 * b.n), out = "";
    b.ganze.forEach(function(k){
      var s = '<svg class="bru-svg" width="' + (w + 6) + '" height="52" viewBox="0 0 ' + (w + 6) + ' 52" role="img" aria-label="' + k + "/" + b.n + '">';
      for(var i = 0; i < b.n; i++) s += '<rect x="' + (3 + i * w / b.n).toFixed(2) + '" y="3" width="' + (w / b.n).toFixed(2) + '" height="46" fill="' + (i < k ? farbe : "#FFFFFF") + '" stroke="' + rand + '" stroke-width="2.5"/>';
      out += s + "</svg>";
    });
    return out;
  }

  // ---------- Hinweise und Lösungsweg ----------
  function hinweise(A, lang){
    var H = A.hilf || {}, t = function(k, v){ return T(k, v, lang); };
    switch(H.typ){
      case "gleich": return [t("h_gleich"), t("h_kuerz")];
      case "hn": return [t("h_hn"), t("h_hnZ", { n: H.h })];
      case "mal": return [t("h_mal")];
      case "durch": return [t("h_durch"), t("h_mal")];
      case "klammer": return [t("h_hn"), t("h_hnZ", { n: H.h }), t("h_mal")];
      case "gem": return [t("h_gemR"), t("h_hnZ", { n: H.h })];
      case "erw": return [t("h_erw"), H.f.n + " · " + H.k + " = " + H.f.n * H.k];
      case "kuerz": return [t("h_kuerz"), t("h_ggt", { g: ggt(H.f.z, H.f.n) })];
      case "zuGem": return [t("h_gem")];
      case "zuUn": return [t("h_un")];
      case "gleichN": return [t("w_vgl")];
      case "gleichZ": return [t("h_vglZ")];
      case "vglHn": return [t("h_vgl"), t("h_hnZ", { n: H.h })];
      case "gemV": return [t("h_gemR"), t("h_vgl")];
      case "summeV": return [t("h_hnZ", { n: H.h }), t("h_vgl")];
      case "bild": case "bildM": return [t("h_bild"), t("h_bild2")];
      case "menge": case "menge2": return [t("h_menge"), t("h_menge2")];
      case "vonB": return [t("h_menge"), t("h_mal")];
    }
    return A.ein === "vgl" ? [t("h_vgl")] : [t("h_text")];
  }
  function zeile(label, html){ return '<div class="bru-wz"><span class="bru-wl">' + esc(label) + '</span><span class="bru-wr">' + html + "</span></div>"; }
  function erweitert(f, h){ return B(f.z * h / f.n, h); }
  function weg(A, lang){
    var H = A.hilf || {}, t = function(k, v){ return T(k, v, lang); }, Z = [], eq = ' <span class="bru-op">=</span> ';
    if(A.text) Z.push(zeile(t("w_rech"), teile(A.rech, lang)));
    function ergebnis(){ var f = red(A.lsg), roh = A.roh; if(roh && !istRed(roh)){ Z.push(zeile(t("w_kuerz", { g: ggt(roh.z, roh.n) }), F(roh) + eq + F(f))); } Z.push(zeile(t("w_erg"), FG(f))); }
    function hnZeilen(fs, ops){
      var h = fs.reduce(function(a, f){ return kgv(a, f.n); }, 1), E = fs.map(function(f){ return erweitert(f, h); });
      Z.push(zeile(t("w_hn", { n: h }), ""));
      var l = [], r = [];
      fs.forEach(function(f, i){ if(i) { l.push(ops[i - 1]); r.push(ops[i - 1]); } l.push(f); r.push(E[i]); });
      Z.push(zeile(t("w_erw"), teile(l, lang) + eq + teile(r, lang)));
      var zSum = E[0].z; for(var i = 1; i < E.length; i++) zSum = ops[i - 1] === "+" ? zSum + E[i].z : zSum - E[i].z;
      var roh = B(zSum, h); Z.push(zeile(t("w_rechne"), teile(r, lang) + eq + F(roh)));
      if(!istRed(roh)) Z.push(zeile(t("w_kuerz", { g: ggt(roh.z, roh.n) }), F(roh) + eq + F(red(roh))));
      return red(roh);
    }
    switch(H.typ){
      case "gleich": { var r1 = B(H.op === "+" ? H.f[0].z + H.f[1].z : H.f[0].z - H.f[1].z, H.f[0].n); Z.push(zeile(t("w_rechne"), teile([H.f[0], H.op, H.f[1]], lang) + eq + F(r1))); if(!istRed(r1)) Z.push(zeile(t("w_kuerz", { g: ggt(r1.z, r1.n) }), F(r1) + eq + F(red(r1)))); break; }
      case "hn": hnZeilen(H.f, H.op === "3" ? ["+", "−"] : [H.op]); break;
      case "klammer": { var s = hnZeilen([H.f[0], H.f[1]], ["+"]); var p = B(s.z * H.f[2].z, s.n * H.f[2].n); Z.push(zeile(t("w_rechne"), teile([s, "·", H.f[2]], lang) + eq + F(p))); if(!istRed(p)) Z.push(zeile(t("w_kuerz", { g: ggt(p.z, p.n) }), F(p) + eq + F(red(p)))); break; }
      case "gem": Z.push(zeile(t("w_un"), teile([H.g[0], H.op, H.g[1]], lang) + eq + teile([H.f[0], H.op, H.f[1]], lang))); hnZeilen(H.f, [H.op]); break;
      case "mal": { var pm = B(H.f[0].z * H.f[1].z, H.f[0].n * H.f[1].n); Z.push(zeile(t("w_rechne"), teile([H.f[0], "·", H.f[1]], lang) + eq + F({ z: H.f[0].z + " · " + H.f[1].z, n: H.f[0].n + " · " + H.f[1].n }) + eq + F(pm))); if(!istRed(pm)) Z.push(zeile(t("w_kuerz", { g: ggt(pm.z, pm.n) }), F(pm) + eq + F(red(pm)))); break; }
      case "durch": { var kw = B(H.f[1].n, H.f[1].z), pd = B(H.f[0].z * kw.z, H.f[0].n * kw.n); Z.push(zeile(t("w_kehr"), teile([H.f[0], ":", H.f[1]], lang) + eq + teile([H.f[0], "·", kw], lang) + eq + F(pd))); if(!istRed(pd)) Z.push(zeile(t("w_kuerz", { g: ggt(pd.z, pd.n) }), F(pd) + eq + F(red(pd)))); break; }
      case "erw": Z.push(zeile(t("w_erw"), F({ z: H.f.z + " · " + H.k, n: H.f.n + " · " + H.k }) + eq + F(B(H.f.z * H.k, H.f.n * H.k)))); break;
      case "kuerz": { var g = ggt(H.f.z, H.f.n); Z.push(zeile(t("w_kuerz", { g: g }), F(H.f) + eq + F({ z: H.f.z + " : " + g, n: H.f.n + " : " + g }) + eq + F(red(H.f)))); break; }
      case "zuGem": { var m = gemischt(H.f); Z.push(zeile(t("w_gem"), esc(t("w_ganze", { z: H.f.z, n: H.f.n, g: m.g, r: m.z })))); Z.push(zeile(t("w_erg"), F(H.f) + eq + F(m))); break; }
      case "zuUn": Z.push(zeile(t("w_un"), F(H.m) + eq + F({ z: H.m.g + " · " + H.m.n + " + " + H.m.z, n: H.m.n }) + eq + F(A.lsg))); break;
      case "gleichN": Z.push(zeile(t("w_vgl"), teile([A.werte[0], A.lsg, A.werte[1]], lang))); break;
      case "gleichZ": Z.push(zeile(t("w_vglZ"), teile([A.werte[0], A.lsg, A.werte[1]], lang))); break;
      case "vglHn": { var h3 = kgv(A.werte[0].n, A.werte[1].n); Z.push(zeile(t("w_hn", { n: h3 }), teile([erweitert(A.werte[0], h3), A.lsg, erweitert(A.werte[1], h3)], lang))); break; }
      case "gemV": case "summeV": { var a = A.werte[0], b = A.werte[1], h2 = kgv(a.n, b.n); if(H.typ === "summeV") Z.push(zeile(t("w_rechne"), teile(A.ausdr.slice(0, 3), lang) + eq + F(a))); else Z.push(zeile(t("w_un"), F(A.ausdr[0]) + eq + F(a))); Z.push(zeile(t("w_hn", { n: h2 }), teile([erweitert(a, h2), A.lsg, erweitert(b, h2)], lang))); break; }
      case "bild": case "bildM": Z.push(zeile(t("w_bild", { k: H.typ === "bild" ? H.k : H.k, n: H.n }), F(B(H.k, H.n)))); break;
      case "menge": { var f = H.f, x = H.N / f.n; Z.push(zeile(t("w_von"), teile([f, "·", H.N], lang))); Z.push(zeile(t("w_rechne"), H.N + " : " + f.n + " = " + x + (f.z !== 1 ? ", " + x + " · " + f.z + " = " + x * f.z : ""))); break; }
      case "menge2": { var a1 = H.N / H.f[1].n * H.f[1].z; Z.push(zeile(t("w_von"), teile([H.f[0], "·", H.f[1], "·", H.N], lang))); Z.push(zeile(t("w_rechne"), teile([H.f[1], "·", H.N], lang) + eq + a1 + "; " + teile([H.f[0], "·", a1], lang) + eq + (a1 / H.f[0].n * H.f[0].z))); break; }
      case "vonB": { var pv = B(H.f[0].z * H.f[1].z, H.f[0].n * H.f[1].n); Z.push(zeile(t("w_von"), teile([H.f[0], "·", H.f[1]], lang) + eq + F(pv))); if(!istRed(pv)) Z.push(zeile(t("w_kuerz", { g: ggt(pv.z, pv.n) }), F(pv) + eq + F(red(pv)))); break; }
    }
    if(A.ein !== "vgl") ergebnis();
    return Z.join("");
  }

  // ---------- Engine ----------
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "math.brueche", topics: ["brueche"], levels: STUFEN, hinweisAnker: "#bruLoes",
    generate: function(seed, level){ return erzeuge(seed, level); },
    check: function(A, ans){ return pruefe(A, ans); },
    answer: function(A){ return antwortText(A); },
    hints: function(A){ return hinweise(A, sprache()); }
  }) : null;

  // ---------- Oberfläche ----------
  var $ = function(id){ return document.getElementById(id); };
  var S = { stufe: 1, art: "alle", A: null, versuche: 0, fertig: false, richtig: 0, anzahl: 0, eigen: false };
  try { var gs = JSON.parse(localStorage.getItem("msBrUeben") || "{}"); if([0, 1, 2, 3, 4].indexOf(gs.stufe) >= 0) S.stufe = gs.stufe; if(gs.art === "alle" || ARTEN.indexOf(gs.art) >= 0) S.art = gs.art; } catch(e){}
  function merke(){ try { localStorage.setItem("msBrUeben", JSON.stringify({ stufe: S.stufe, art: S.art })); } catch(e){} }
  function seedFuer(){ var s = Math.floor(MS_TASK.neuerSeed() / 12) * 6 + 6; return s + (S.art === "alle" ? Math.floor(Math.random() * 6) : ARTEN.indexOf(S.art)); }

  function leisten(){
    var st = [1, 2, 3, 4, 0].map(function(s){ return '<button type="button" data-s="' + s + '" aria-pressed="' + (s === S.stufe) + '">' + esc(T("st" + s)) + "</button>"; }).join("");
    $("bruStufen").innerHTML = st;
    $("bruArten").innerHTML = ["alle"].concat(ARTEN).map(function(a){ return '<button type="button" data-a="' + a + '" aria-pressed="' + (a === S.art) + '">' + esc(T("a_" + a)) + "</button>"; }).join("");
    $("bruStufenL").textContent = T("stufe"); $("bruArtenL").textContent = T("art");
    $("bruStufen").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ S.stufe = +b.dataset.s; merke(); leisten(); neu(); }); });
    $("bruArten").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ S.art = b.dataset.a; merke(); leisten(); neu(); }); });
  }
  function knoepfe(){
    $("bruPruef").textContent = T("pruefen"); $("bruLoes").textContent = T("loesung"); $("bruWeiter").textContent = T("weiter");
    $("bruEigen").textContent = T("eigene"); $("bruZurueck").textContent = T("eigeneZu");
    $("bruEin").setAttribute("aria-label", T("eingabe")); $("bruTipp").textContent = T("tipp");
    $("bruStand").textContent = T("stand", { r: S.richtig, n: S.anzahl });
  }
  function neu(){
    if(!TASK) return;
    var lv = S.stufe || STUFEN[Math.floor(Math.random() * 4)];
    S.A = MS_TASK.erzeuge(TASK.id, { level: lv, seed: seedFuer() });
    S.versuche = 0; S.fertig = false;
    zeige();
  }
  // Runde/Wiederholen: Vorgabe hat Vorrang (die Engine nimmt sie nur ohne eigenen Startwert)
  function neuMitVorgabe(){
    var v = MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && !v.benutzt && v.type === TASK.id){ S.A = MS_TASK.erzeuge(TASK.id); S.stufe = S.A.__t.level; S.art = "alle"; leisten(); S.versuche = 0; S.fertig = false; zeige(); return; }
    neu();
  }
  function zeige(){
    var A = S.A, lang = sprache();
    $("bruFrage").innerHTML = A.text ? textMitBruechen(A, lang) + " " + esc(A.gek && A.ein === "bruch" ? T("t_kuerzen") : "") : esc(T(A.q));
    $("bruAufgabe").innerHTML = (A.bild ? '<div class="bru-bild">' + bildSVG(A.bild) + "</div>" : "") + (A.ausdr && A.ausdr.length ? '<div class="bru-ausdr" dir="ltr">' + teile(A.ausdr, lang) + (A.ein === "vgl" ? "" : ' <span class="bru-op">=</span>') + "</div>" : "");
    var vgl = A.ein === "vgl";
    $("bruEinZeile").hidden = vgl; $("bruVgl").hidden = !vgl; $("bruTipp").hidden = vgl || A.ein === "zahl";
    $("bruEin").value = ""; $("bruEin").className = ""; $("bruEin").disabled = false;
    $("bruVgl").querySelectorAll("button").forEach(function(b){ b.disabled = false; b.className = ""; });
    $("bruPruef").hidden = vgl; $("bruPruef").disabled = false; $("bruLoes").disabled = false;
    $("bruMeldung").textContent = ""; $("bruMeldung").className = "bru-meldung"; $("bruWeg").innerHTML = ""; $("bruWeg").hidden = true;
    knoepfe();
    if(!vgl) try { $("bruEin").focus({ preventScroll: true }); } catch(e){}
  }
  function melde(text, klasse){ var m = $("bruMeldung"); m.textContent = text; m.className = "bru-meldung " + (klasse || ""); }
  function wegZeigen(){ var w = $("bruWeg"); w.innerHTML = '<div class="bru-wt">' + esc(T("wegT")) + "</div>" + weg(S.A, sprache()); w.hidden = false; }
  function abschluss(ok, gezeigt){
    S.fertig = true; S.anzahl++; if(ok) S.richtig++;
    if(TASK && S.A.__t) MS_TASK.melde(S.A, ok, { shown: !!gezeigt, tries: Math.max(1, S.versuche) });
    $("bruEin").disabled = true; $("bruPruef").disabled = true; $("bruLoes").disabled = true;
    $("bruVgl").querySelectorAll("button").forEach(function(b){ b.disabled = true; });
    knoepfe();
    if(ok){ if(typeof window.jubel === "function") try { window.jubel(); } catch(e){} else if(window.vbJubel) window.vbJubel(); if(window.msRichtig) window.msRichtig(); }
  }
  function pruefen(ans){
    if(S.fertig) return;
    var r = MS_TASK.pruefe(S.A, ans);
    if(r.ungueltig){ melde(T(r.ungueltig === "form" ? "ungueltig" : "leer"), "info"); return; }
    if(r.fast){ melde(T(r.fast), "info"); $("bruEin").className = "fast"; return; }
    S.versuche++;
    if(r.ok){ $("bruEin").className = "gut"; melde(T("richtig"), "gut"); abschluss(true); return; }
    if(S.versuche < 2){ $("bruEin").className = "nein"; melde(T("nochmal"), "nein"); return; }
    $("bruEin").className = "nein"; melde(T("falsch") + " " + antwortText(S.A), "nein"); wegZeigen(); abschluss(false);
  }
  function eigen(an){
    S.eigen = an; document.body.classList.toggle("bru-eigen", an);
    if(an && typeof window.stufeAktiv === "function"){ try { stufe = "eigene"; } catch(e){} window.stufeAktiv("eigene"); if(typeof window.neueBrueche === "function") window.neueBrueche(); }   // „stufe“: let im alten Seiten-Skript
    if(!an){ var p = $("eigenePanel"); if(p) p.style.display = "none"; }
  }
  function bauen(){
    var host = $("brUeben"); if(!host) return;
    $("bruEin").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(S.fertig) neu(); else pruefen($("bruEin").value); } });
    $("bruPruef").addEventListener("click", function(){ pruefen($("bruEin").value); });
    $("bruVgl").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ if(S.fertig) return; var r = MS_TASK.pruefe(S.A, b.dataset.v); S.versuche++; b.className = r.ok ? "gut" : "nein"; if(r.ok){ melde(T("richtig"), "gut"); abschluss(true); } else if(S.versuche < 2){ melde(T("nochmal"), "nein"); b.disabled = true; } else { melde(T("falsch") + " " + S.A.lsg, "nein"); wegZeigen(); abschluss(false); } }); });
    $("bruLoes").addEventListener("click", function(){ if(S.fertig) return; wegZeigen(); melde("", ""); abschluss(false, true); });   // nur ansehen – keine „falsch“-Meldung
    $("bruWeiter").addEventListener("click", neu);
    $("bruEigen").addEventListener("click", function(){ eigen(true); });
    $("bruZurueck").addEventListener("click", function(){ eigen(false); });
    leisten(); knoepfe(); neuMitVorgabe();
    // Sprache: an die vorhandene Umschaltung der Seite anhängen
    var alt = window.MS_LANG && window.MS_LANG.apply;
    if(window.MS_LANG) window.MS_LANG.apply = function(l){ if(alt) alt(l); leisten(); knoepfe(); if(S.A) { var w = !$("bruWeg").hidden; var mt = $("bruMeldung").textContent; zeige(); if(S.fertig){ $("bruEin").disabled = true; $("bruPruef").disabled = true; $("bruLoes").disabled = true; } if(w) wegZeigen(); if(mt && S.fertig) melde(mt, $("bruMeldung").className.replace("bru-meldung", "").trim()); } };
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", bauen); else bauen();
  window.MS_BR_UEBEN = { erzeuge: erzeuge, pruefe: pruefe, antwort: antwortText, weg: weg, hinweise: hinweise, lies: lies, ARTEN: ARTEN, aktuell: function(){ return S.A; }, neu: neu };
})();
