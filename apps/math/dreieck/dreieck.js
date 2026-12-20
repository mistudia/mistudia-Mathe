// ============================================================
// dreieck/dreieck.js – Dreiecke konstruieren wie auf Papier
// Blatt (kariert, Einheit mm), Werkzeuge: Punkt, Lineal, Zirkel,
// Geodreieck, Messen, Radieren, Verschieben; Schnittpunkte von
// Strecken und Kreisbögen werden automatisch zu Fangpunkten.
// Aufgabenmodus: SSS, SWS, WSW, SsW – Prüfung über Kongruenz
// (alle drei Seiten gleich ⇒ Dreieck richtig).
// Texte: dreieck/texte.js (DT), Sprache aus dem Startmenü.
// ============================================================
(function(){
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("blatt");
  var lang = "de";
  function t(k, v){ var s = (DT[lang] && DT[lang][k]) || DT.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function zahl(v, d){ var s = (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); return lang === "en" || lang === "zh" || lang === "ja" || lang === "ar" ? s : s.replace(".", ","); }
  function cm(mm){ return zahl(mm / 10, 1); }
  function grad(rad){ return zahl(rad * 180 / Math.PI, 0); }
  function el(n, a, txt){ var e = document.createElementNS(NS, n); for(var k in a) e.setAttribute(k, a[k]); if(txt != null) e.textContent = txt; return e; }

  // ---------- Zustand (Welt in mm, y nach unten) ----------
  function leeresBlatt(){ return { pts: [], lines: [], arcs: [], texte: [], dims: [], nr: 0 }; }
  var S = leeresBlatt();
  var hist = [];
  var tool = "lineal", step = 0, tmp = {};
  var view = { x: -15, y: -15, w: 180, h: 120 };
  var zeigeMasse = true;
  var modus = "frei", aufg = null, meldung = null;
  var schnitte = [], schnitteAlt = true;
  var hilfen = true, letzteKopie = null, raster = false, auswahl = null, zukunft = [];
  // Geodreieck (Overlay): Nullpunkt x/y in mm, Drehung w; lokale Hypotenuse von −80 bis 80 mm, Spitze bei (0, −80)
  var GD = { on: false, x: 60, y: 60, w: 0 };

  function merke(){ hist.push(JSON.stringify(S)); if(hist.length > 100) hist.shift(); zukunft = []; auswahl = null; schnitteAlt = true; }
  function laden(json){ if(massEdit){ massEdit = null; feldZurueck(); } if(nameEdit){ nameEdit = null; if(namePop) namePop.hidden = true; } S = JSON.parse(json); S.texte = S.texte || []; S.dims = S.dims || []; letzteKopie = null; auswahl = null; schnitteAlt = true; reset(); speichern(); zeichne(); hinweis(); }
  function rueck(){ if(!hist.length) return; zukunft.push(JSON.stringify(S)); laden(hist.pop()); }
  function vor(){ if(!zukunft.length) return; hist.push(JSON.stringify(S)); laden(zukunft.pop()); }
  function speichern(){ try{ localStorage.setItem("msDreieckBlatt", JSON.stringify(S)); }catch(e){} }
  function name(i){ var b = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; return i < 26 ? b[i] : b[i % 26] + "′".repeat(Math.floor(i / 26)); }
  function freierName(){ for(var i = 0; ; i++){ var n = name(i); if(!S.pts.some(function(q){ return q.n === n; })) return n; } }
  function neuerPunkt(x, y){ var p = { id: ++S.nr, x: x, y: y, n: freierName() }; S.pts.push(p); return p; }
  function punkt(id){ for(var i = 0; i < S.pts.length; i++) if(S.pts[i].id === id) return S.pts[i]; return null; }
  // 16.12.2026 (Wunsch Markus): Eckpunkte, Seiten und Winkel umbenennen.
  // Seiten/Winkel-Namen liegen in S.sn / S.wn (Schlüssel aus Punkt-IDs, damit sie Verschieben/Drehen überstehen).
  // Ohne eigenen Namen: Seite = Kleinbuchstabe der gegenüberliegenden Ecke (A → a, D → d), Winkel = α β γ δ ε ζ für A–F.
  var EIN_BUCHSTABE = /^[A-Za-zÀ-ÖØ-öø-ÿ][′'’″0-9₀-₉]*$/;
  function seitenSchluessel(p, q){ return [p.id, q.id].sort(function(a, b){ return a - b; }).join("-"); }
  function winkelSchluessel(v, p, q){ return v.id + "|" + [p.id, q.id].sort(function(a, b){ return a - b; }).join(","); }
  function seitenName(gegen, p, q, ersatz){
    var e = S.sn && S.sn[seitenSchluessel(p, q)]; if(e) return e;
    return gegen && EIN_BUCHSTABE.test(gegen.n || "") ? gegen.n.toLowerCase() : ersatz;
  }
  function winkelName(v, p, q, ersatz){
    var e = S.wn && S.wn[winkelSchluessel(v, p, q)]; if(e) return e;
    var i = "ABCDEF".indexOf(v.n || "");
    return (v.n || "").length === 1 && i >= 0 ? "αβγδεζ"[i] : ersatz;
  }

  // ---------- Geometrie ----------
  function dist(a, b){ return Math.hypot(a.x - b.x, a.y - b.y); }
  function normWinkel(a){ a %= 2 * Math.PI; return a < 0 ? a + 2 * Math.PI : a; }
  function imBogen(arc, w){
    var s = Math.min(arc.a0, arc.a1), e = Math.max(arc.a0, arc.a1);
    if(e - s >= 2 * Math.PI - 1e-6) return true;
    return normWinkel(w - s) <= e - s + 1e-6;
  }
  function kk(a, b){ // Kreis-Kreis
    var d = Math.hypot(b.cx - a.cx, b.cy - a.cy);
    if(d < 1e-6 || d > a.r + b.r + 1e-6 || d < Math.abs(a.r - b.r) - 1e-6) return [];
    var l = (a.r * a.r - b.r * b.r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a.r * a.r - l * l));
    var mx = a.cx + l * (b.cx - a.cx) / d, my = a.cy + l * (b.cy - a.cy) / d;
    var ox = -h * (b.cy - a.cy) / d, oy = h * (b.cx - a.cx) / d;
    return h < 1e-6 ? [{ x: mx, y: my }] : [{ x: mx + ox, y: my + oy }, { x: mx - ox, y: my - oy }];
  }
  function kl(c, l){ // Kreis-Strecke
    var dx = l.x2 - l.x1, dy = l.y2 - l.y1, fx = l.x1 - c.cx, fy = l.y1 - c.cy;
    var A = dx * dx + dy * dy, Bq = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - c.r * c.r, D = Bq * Bq - 4 * A * C;
    if(A < 1e-9 || D < 0) return [];
    var r = [], sq = Math.sqrt(D);
    [(-Bq - sq) / (2 * A), (-Bq + sq) / (2 * A)].forEach(function(u){ if(u >= -1e-6 && u <= 1 + 1e-6) r.push({ x: l.x1 + u * dx, y: l.y1 + u * dy }); });
    return r;
  }
  function ll(a, b){ // Strecke-Strecke
    var d = (a.x2 - a.x1) * (b.y2 - b.y1) - (a.y2 - a.y1) * (b.x2 - b.x1);
    if(Math.abs(d) < 1e-9) return [];
    var u = ((b.x1 - a.x1) * (b.y2 - b.y1) - (b.y1 - a.y1) * (b.x2 - b.x1)) / d;
    var v = ((b.x1 - a.x1) * (a.y2 - a.y1) - (b.y1 - a.y1) * (a.x2 - a.x1)) / d;
    return (u >= -1e-6 && u <= 1 + 1e-6 && v >= -1e-6 && v <= 1 + 1e-6) ? [{ x: a.x1 + u * (a.x2 - a.x1), y: a.y1 + u * (a.y2 - a.y1) }] : [];
  }
  function abstandStrecke(p, l){
    var dx = l.x2 - l.x1, dy = l.y2 - l.y1, A = dx * dx + dy * dy;
    var u = A ? ((p.x - l.x1) * dx + (p.y - l.y1) * dy) / A : 0; u = Math.max(0, Math.min(1, u));
    return Math.hypot(p.x - (l.x1 + u * dx), p.y - (l.y1 + u * dy));
  }
  function schnittpunkte(){
    if(!schnitteAlt) return schnitte;
    var r = [], A = S.arcs, L = S.lines, i, j;
    function add(q, ok){ q.forEach(function(p){ if(ok(p)) r.push(p); }); }
    for(i = 0; i < A.length; i++) for(j = i + 1; j < A.length; j++){
      var a = A[i], b = A[j];
      if(Math.abs(a.cx - b.cx) < 1e-6 && Math.abs(a.cy - b.cy) < 1e-6) continue;
      add(kk(a, b), function(p){ return imBogen(a, Math.atan2(p.y - a.cy, p.x - a.cx)) && imBogen(b, Math.atan2(p.y - b.cy, p.x - b.cx)); });
    }
    for(i = 0; i < A.length; i++) for(j = 0; j < L.length; j++){
      var c = A[i]; add(kl(c, L[j]), function(p){ return imBogen(c, Math.atan2(p.y - c.cy, p.x - c.cx)); });
    }
    for(i = 0; i < L.length; i++) for(j = i + 1; j < L.length; j++) add(ll(L[i], L[j]), function(){ return true; });
    schnitte = r; schnitteAlt = false; return r;
  }
  // Fangen: Punkte vor Schnittpunkten vor Strecken-Enden
  function ppm(){ return (svg.clientWidth || 600) / view.w; }
  function fang(p){
    var tol = 18 / ppm(), best = null, bd = tol;
    S.pts.forEach(function(q){ var d = dist(p, q); if(d < bd){ bd = d; best = { x: q.x, y: q.y, pid: q.id }; } });
    if(best) return best;
    schnittpunkte().forEach(function(q){ var d = dist(p, q); if(d < bd){ bd = d; best = { x: q.x, y: q.y, schnitt: true }; } });
    if(best) return best;
    S.lines.forEach(function(l){ [{ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }].forEach(function(q){ var d = dist(p, q); if(d < bd){ bd = d; best = { x: q.x, y: q.y }; } }); });
    if(!best && GD.on && hilfen && (tool === "punkt" || tool === "lineal")) best = gradFang(p);
    if(!best && raster) best = { x: Math.round(p.x / 5) * 5, y: Math.round(p.y / 5) * 5, raster: true };
    return best;
  }
  // 17.12.2026 (Wunsch Markus): Gradfang am Geodreieck – auf der Winkelskala rastet der Punkt auf ganze Grad ein (Anzeige innen/außen wie auf der Skala)
  function gradFang(p){
    var c = Math.cos(GD.w), s0 = Math.sin(GD.w), dx = p.x - GD.x, dy = p.y - GD.y, lx = dx * c + dy * s0, ly = -dx * s0 + dy * c, r = Math.hypot(lx, ly);
    if(ly <= 0 || r < 18 || r > 79 || ly > 80 - Math.abs(lx)) return null;
    var g = Math.atan2(ly, lx) * 180 / Math.PI, gr = Math.round(g);
    if(Math.abs(g - gr) * Math.PI / 180 * r > 6 / ppm()) return null;
    var q = { x: GD.x + r * Math.cos(gr * Math.PI / 180) * c - r * Math.sin(gr * Math.PI / 180) * s0, y: GD.y + r * Math.cos(gr * Math.PI / 180) * s0 + r * Math.sin(gr * Math.PI / 180) * c };
    q.grad = gr; return q;
  }
  function sicherePunkt(f, x, y){ // vorhandenen Punkt nehmen oder neuen anlegen
    if(f && f.pid) return punkt(f.pid);
    return neuerPunkt(f ? f.x : x, f ? f.y : y);
  }

  // ---------- Fanghilfen (waagrecht, senkrecht, parallel, rechtwinklig, gleich lang, tangential) ----------
  function modPi(d){ d %= Math.PI; if(d < 0) d += Math.PI; return Math.min(d, Math.PI - d); }
  function richtungen(){
    var r = [[0, "—", null], [Math.PI / 2, "|", null]];
    S.lines.forEach(function(l){ var w = Math.atan2(l.y2 - l.y1, l.x2 - l.x1); r.push([w, "||", l]); r.push([w + Math.PI / 2, "⊥", l]); });
    return r;
  }
  function richtungsFang(a, b, festL){
    var L = festL || dist(a, b), w = Math.atan2(b.y - a.y, b.x - a.x), info = null;
    if(L < 0.5 || !hilfen) return { p: festL ? { x: a.x + L * Math.cos(w), y: a.y + L * Math.sin(w) } : b, info: null };
    var best = null, bd = 3 * Math.PI / 180;
    // 17.12.2026 (Wunsch Markus): Linie von B durch A – zieht die Linie nahe an einem Punkt (oder Schnittpunkt) vorbei, rastet sie durch ihn ein
    var durch = durchPunkt(a, b, L);
    if(durch){ w = Math.atan2(durch.y - a.y, durch.x - a.x); info = { sym: "→ " + (durch.n || "•"), ref: null, durch: durch }; }
    else {
      richtungen().forEach(function(c){ var d = modPi(w - c[0]); if(d < bd - 1e-9){ bd = d; best = c; } });
      if(best){ w = best[0] + Math.round((w - best[0]) / Math.PI) * Math.PI; info = { sym: best[1], ref: best[2] }; }
    }
    if(!festL){
      var L0 = L, tol = 8 / ppm(), gl = null;
      S.lines.forEach(function(l){ var len = Math.hypot(l.x2 - l.x1, l.y2 - l.y1); if(!l.h && Math.abs(len - L0) < tol){ tol = Math.abs(len - L0); gl = l; L = len; } });
      if(gl){ info = info || { sym: "", ref: null }; info.gleich = gl; info.sym = (info.sym ? info.sym + " " : "") + "="; }
    }
    return { p: { x: a.x + L * Math.cos(w), y: a.y + L * Math.sin(w) }, info: info };
  }
  // Punkt (vorhandener Punkt oder Schnittpunkt), durch den die Linie a → b gerade fast läuft: senkrechter Abstand < 9 px, zwischen a und b (etwas darüber hinaus erlaubt)
  function durchPunkt(a, b, L){
    var w = Math.atan2(b.y - a.y, b.x - a.x), ux = Math.cos(w), uy = Math.sin(w), tol = 9 / ppm(), best = null;
    S.pts.concat(schnittpunkte()).forEach(function(q){
      var dx = q.x - a.x, dy = q.y - a.y, u = dx * ux + dy * uy, d = Math.abs(dx * uy - dy * ux);
      if(u < 3 || u > L + 12 / ppm() || dist(q, b) < 18 / ppm()) return;   // ganz in der Nähe des Endes fängt fang() den Punkt selbst
      if(d < tol){ tol = d; best = q; }
    });
    return best;
  }
  function abstandGerade(p, l){ // Abstand zur Strecke, nur wenn der Lotfußpunkt auf ihr liegt
    var dx = l.x2 - l.x1, dy = l.y2 - l.y1, A = dx * dx + dy * dy; if(A < 1e-9) return Infinity;
    var u = ((p.x - l.x1) * dx + (p.y - l.y1) * dy) / A; if(u < 0 || u > 1) return Infinity;
    return Math.abs((p.x - l.x1) * dy - (p.y - l.y1) * dx) / Math.sqrt(A);
  }
  function radFang(c, r){ // Radius so, dass der Kreis eine Linie/einen Kreis berührt
    if(!hilfen) return null;
    var tol = 10 / ppm(), best = null;
    S.lines.forEach(function(l){ var d = abstandGerade(c, l); if(d > 0.5 && Math.abs(d - r) < tol){ tol = Math.abs(d - r); best = { r: d, ref: l }; } });
    S.arcs.forEach(function(a){ var d = Math.hypot(a.cx - c.x, a.cy - c.y); if(d < 0.01) return;
      [d - a.r, d + a.r, a.r - d].forEach(function(rr){ if(rr > 0.5 && Math.abs(rr - r) < tol){ tol = Math.abs(rr - r); best = { r: rr, refA: a }; } }); });
    return best;
  }
  // ---------- Geodreieck ----------
  function gdWelt(lx, ly){ var c = Math.cos(GD.w), s = Math.sin(GD.w); return { x: GD.x + lx * c - ly * s, y: GD.y + lx * s + ly * c }; }
  function gdLokal(p){ var c = Math.cos(GD.w), s = Math.sin(GD.w), dx = p.x - GD.x, dy = p.y - GD.y; return { x: dx * c + dy * s, y: -dx * s + dy * c }; }
  function kanteProj(p){ var l = gdLokal(p); return gdWelt(Math.max(-80, Math.min(80, l.x)), 0); }
  function kanteAbstand(p){ var l = gdLokal(p); return Math.abs(l.x) <= 80 ? Math.abs(l.y) : Infinity; }
  function kantePunkt(p){ var f = fang(p); if(f && kanteAbstand(f) < 1.2) return { p: { x: f.x, y: f.y }, f: f }; return { p: kanteProj(p), f: null }; }
  var GRIFF = { zieh: [0, 61.5], drehL: [-64, 12], drehR: [64, 12] };
  function gdGriff(p){
    if(!GD.on) return null;
    var tol = 22 / ppm();
    var best = null;
    for(var k in GRIFF){ var q = gdWelt(GRIFF[k][0], GRIFF[k][1]), d = dist(p, q); if(d < tol){ tol = d; best = k; } }
    return best;
  }
  function gdZiehen(p){
    tmp.info = null;
    if(tmp.gd.art === "zieh"){
      var nx = p.x + tmp.gd.ox, ny = p.y + tmp.gd.oy, f = fang({ x: nx, y: ny });
      GD.x = f ? f.x : nx; GD.y = f ? f.y : ny;
    } else {
      var gh = GRIFF[tmp.gd.art], w = Math.atan2(p.y - GD.y, p.x - GD.x) - Math.atan2(gh[1], gh[0]);
      w = Math.round(w * 180 / Math.PI) * Math.PI / 180;
      if(hilfen){
        var bd = 2 * Math.PI / 180, best = null;
        richtungen().forEach(function(c){ var d = modPi(w - c[0]); if(d < bd - 1e-9){ bd = d; best = c; } });
        if(best){ w = best[0] + Math.round((w - best[0]) / Math.PI) * Math.PI; tmp.info = { sym: best[1], ref: best[2] }; }
      }
      GD.w = w;
      var g = Math.round(normWinkel(-w) * 180 / Math.PI) % 180;
      tmp.info = tmp.info || { sym: "" }; tmp.info.sym = (tmp.info.sym ? tmp.info.sym + "  " : "") + g + "°";
      tmp.infoPos = gdWelt(gh[0], gh[1]);
    }
    zeichne();
  }
  // Bild des Geodreiecks (geodreieck.png, 1036 × 522 px, 6,475 px/mm; Nullpunkt der Kante bei x = 518, y = 2; kleines Logo entfernt)
  var GD_BILD = { src: "geodreieck.png", pxmm: 6.475, x0: 518, y0: 2, w: 1036, h: 522 };
  function zeichneGeo(){
    if(!GD.on) return;
    var k = 1 / ppm(), B = GD_BILD, g = el("g", { "class": "gd", transform: "translate(" + GD.x + " " + GD.y + ") rotate(" + (GD.w * 180 / Math.PI) + ")" });
    g.appendChild(el("polygon", { points: "-80,0 80,0 0,80", "class": "gdkoerper" }));
    var bild = el("image", { x: -B.x0 / B.pxmm, y: -B.y0 / B.pxmm, width: B.w / B.pxmm, height: B.h / B.pxmm, preserveAspectRatio: "none" });
    bild.setAttribute("href", B.src); bild.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", B.src);
    g.appendChild(bild);
    // Griffe (Bildschirmgröße): Verschieben (Kreuz) und Drehen (Pfeil)
    var icon = { zieh: "M0 -8V8M-8 0H8M0 -8l-3 3M0 -8l3 3M0 8l-3 -3M0 8l3 -3M-8 0l3 -3M-8 0l3 3M8 0l-3 -3M8 0l-3 3",
      drehL: "M5.5 -4A7 7 0 1 0 7 2M5.5 -4l0.5 -4.5M5.5 -4l-4.3 -1", drehR: "M5.5 -4A7 7 0 1 0 7 2M5.5 -4l0.5 -4.5M5.5 -4l-4.3 -1" };
    for(var h in GRIFF){
      var q = el("g", { transform: "translate(" + GRIFF[h][0] + " " + GRIFF[h][1] + ") scale(" + k + ")", "class": "gdgriff" });
      q.appendChild(el("circle", { r: 14 })); q.appendChild(el("path", { d: icon[h] })); g.appendChild(q);
    }
    svg.appendChild(g);
  }



  // ---------- Kopieren (kongruente Figuren) ----------
  function inDreieck(p, P){
    function s(a, b, c){ return (a.x - c.x) * (b.y - c.y) - (b.x - c.x) * (a.y - c.y); }
    var d1 = s(p, P[0], P[1]), d2 = s(p, P[1], P[2]), d3 = s(p, P[2], P[0]);
    return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
  }
  function kopieTrafo(f){
    if(!letzteKopie) return;
    var lk = letzteKopie; merke(); letzteKopie = lk;
    lk.pids.forEach(function(id){ var q = punkt(id); if(q){ var r = f(q.x, q.y); q.x = r.x; q.y = r.y; } });
    lk.lis.forEach(function(i){ var l = S.lines[i]; if(!l) return; var a = f(l.x1, l.y1), b = f(l.x2, l.y2); l.x1 = a.x; l.y1 = a.y; l.x2 = b.x; l.y2 = b.y; });
    schnitteAlt = true; zeichne(); hinweis();
  }
  function kopieMitte(){
    var x = 0, y = 0, n = 0;
    letzteKopie.lis.forEach(function(i){ var l = S.lines[i]; if(l){ x += l.x1 + l.x2; y += l.y1 + l.y2; n += 2; } });
    return n ? { x: x / n, y: y / n } : { x: 0, y: 0 };
  }
  function kopieDrehen(g){
    if(!letzteKopie) return;
    var c = kopieMitte(), w = g * Math.PI / 180, co = Math.cos(w), si = Math.sin(w);
    kopieTrafo(function(x, y){ return { x: c.x + (x - c.x) * co - (y - c.y) * si, y: c.y + (x - c.x) * si + (y - c.y) * co }; });
  }
  function kopieSpiegeln(){ if(!letzteKopie) return; var c = kopieMitte(); kopieTrafo(function(x, y){ return { x: 2 * c.x - x, y: y }; }); }

  // ---------- Konstruieren (wie GeoGebra): Mittelpunkt, Lot, Parallele, Mittelsenkrechte, Winkelhalbierende, Kreis durch 3 Punkte ----------
  var KONSTR = ["mitte", "lot", "parallele", "msenk", "whalb", "kreis3"];
  function linieBei(p){ var tol = 14 / ppm(), best = -1; S.lines.forEach(function(l, i){ var d = abstandStrecke(p, l); if(d < tol){ tol = d; best = i; } }); return best; }
  function hilfslinie(q, dx, dy, L){ var n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n; S.lines.push({ x1: q.x - dx * L, y1: q.y - dy * L, x2: q.x + dx * L, y2: q.y + dy * L, h: 1 }); }
  function abstandUnendlich(p, l){ var dx = l.x2 - l.x1, dy = l.y2 - l.y1, n = Math.hypot(dx, dy) || 1; return Math.abs((p.x - l.x1) * dy - (p.y - l.y1) * dx) / n; }
  function punktDa(q){ return S.pts.some(function(r){ return dist(r, q) < 0.01; }); }
  function konstruiere(p){
    var f = fang(p), q = f ? { x: f.x, y: f.y } : null;
    if(tool === "lot" || tool === "parallele"){
      if(step === 0){ var i = linieBei(p); if(i < 0){ hinweis("hLinieWaehlen"); return; } tmp = { l: S.lines[i] }; step = 1; zeichne(); hinweis(); return; }
      var z = q || p, l = tmp.l, dx = l.x2 - l.x1, dy = l.y2 - l.y1, L;
      if(tool === "lot"){ var t0 = dx; dx = -dy; dy = t0; L = Math.max(60, abstandUnendlich(z, l) + 30); } else L = Math.max(60, Math.hypot(l.x2 - l.x1, l.y2 - l.y1) * 0.75);
      merke(); hilfslinie(z, dx, dy, L); reset(); fertig(); return;
    }
    if(tool === "mitte" || tool === "msenk"){
      var A, B;
      if(q){ tmp.m = (tmp.m || []).concat([q]); if(tmp.m.length < 2){ zeichne(); return; } A = tmp.m[0]; B = tmp.m[1]; }
      else {
        if(tmp.m && tmp.m.length){ zeichne(); return; }
        var i2 = linieBei(p); if(i2 < 0){ hinweis("hLinieWaehlen"); return; }
        var l2 = S.lines[i2]; A = { x: l2.x1, y: l2.y1 }; B = { x: l2.x2, y: l2.y2 };
      }
      tmp = {};
      if(dist(A, B) < 0.5){ zeichne(); return; }
      var M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
      merke();
      if(tool === "mitte"){ if(!punktDa(M)) neuerPunkt(M.x, M.y); }
      else hilfslinie(M, -(B.y - A.y), B.x - A.x, Math.max(40, dist(A, B) * 0.8));
      fertig(); return;
    }
    // whalb, kreis3: drei Punkte
    tmp.m = (tmp.m || []).concat([q || { x: p.x, y: p.y }]);
    if(tmp.m.length < 3){ zeichne(); return; }
    var P = tmp.m; tmp = {};
    if(tool === "whalb"){
      var S0 = P[1], u1 = { x: P[0].x - S0.x, y: P[0].y - S0.y }, u2 = { x: P[2].x - S0.x, y: P[2].y - S0.y }, n1 = Math.hypot(u1.x, u1.y), n2 = Math.hypot(u2.x, u2.y);
      if(n1 < 0.5 || n2 < 0.5){ zeichne(); return; }
      var bx = u1.x / n1 + u2.x / n2, by = u1.y / n1 + u2.y / n2;
      if(Math.hypot(bx, by) < 1e-6){ bx = -u1.y / n1; by = u1.x / n1; }
      var bn = Math.hypot(bx, by), Lw = Math.max(60, Math.max(n1, n2) * 1.2);
      merke(); S.lines.push({ x1: S0.x, y1: S0.y, x2: S0.x + bx / bn * Lw, y2: S0.y + by / bn * Lw, h: 1 }); fertig(); return;
    }
    var ax = P[0].x, ay = P[0].y, bx2 = P[1].x, by2 = P[1].y, cx = P[2].x, cy = P[2].y, d = 2 * (ax * (by2 - cy) + bx2 * (cy - ay) + cx * (ay - by2));
    if(Math.abs(d) < 1e-3){ zeichne(); hinweis("hKollinear"); return; }
    var a2 = ax * ax + ay * ay, b2 = bx2 * bx2 + by2 * by2, c2 = cx * cx + cy * cy;
    var ux = (a2 * (by2 - cy) + b2 * (cy - ay) + c2 * (ay - by2)) / d, uy = (a2 * (cx - bx2) + b2 * (ax - cx) + c2 * (bx2 - ax)) / d;
    merke(); S.arcs.push({ cx: ux, cy: uy, r: Math.hypot(ax - ux, ay - uy), a0: 0, a1: 2 * Math.PI });
    if(!punktDa({ x: ux, y: uy })) neuerPunkt(ux, uy);
    fertig();
  }

  // ---------- Trimmen (wie Onshape): Stück bis zu den nächsten Schnittpunkten entfernen ----------
  function winkelVon(a, p){ return Math.atan2(p.y - a.cy, p.x - a.cx); }
  function punkteAuf(typ, idx){
    var o = typ === "l" ? S.lines[idx] : S.arcs[idx], r = [];
    S.lines.forEach(function(l, i){
      if(typ === "l" && i === idx) return;
      r = r.concat(typ === "l" ? ll(o, l) : kl(o, l).filter(function(q){ return imBogen(o, winkelVon(o, q)); }));
    });
    S.arcs.forEach(function(a, i){
      if(typ === "a" && i === idx) return;
      if(typ === "l") r = r.concat(kl(a, o).filter(function(q){ return imBogen(a, winkelVon(a, q)); }));
      else if(Math.abs(a.cx - o.cx) > 1e-6 || Math.abs(a.cy - o.cy) > 1e-6) r = r.concat(kk(o, a).filter(function(q){ return imBogen(o, winkelVon(o, q)) && imBogen(a, winkelVon(a, q)); }));
    });
    S.pts.forEach(function(q){
      var d = typ === "l" ? abstandStrecke(q, o) : Math.abs(Math.hypot(q.x - o.cx, q.y - o.cy) - o.r);
      if(d < 0.3 && (typ === "l" || imBogen(o, winkelVon(o, q)))) r.push({ x: q.x, y: q.y });
    });
    return r;
  }
  function trimme(p){
    var tol = 14 / ppm(), best = null, eps = 1e-4;
    S.lines.forEach(function(l, i){ var d = abstandStrecke(p, l); if(d < tol){ tol = d; best = ["l", i]; } });
    S.arcs.forEach(function(a, i){ var d = Math.abs(Math.hypot(p.x - a.cx, p.y - a.cy) - a.r); if(d < tol && imBogen(a, winkelVon(a, p))){ tol = d; best = ["a", i]; } });
    if(!best){ hinweis("hTrimNix"); return; }
    var Q = punkteAuf(best[0], best[1]);
    merke(); letzteKopie = null;
    if(best[0] === "l"){
      var l = S.lines[best[1]], dx = l.x2 - l.x1, dy = l.y2 - l.y1, A = dx * dx + dy * dy || 1;
      var us = Q.map(function(q){ return ((q.x - l.x1) * dx + (q.y - l.y1) * dy) / A; }).filter(function(u){ return u > eps && u < 1 - eps; });
      var u0 = Math.max(0, Math.min(1, ((p.x - l.x1) * dx + (p.y - l.y1) * dy) / A)), lo = 0, hi = 1;
      us.forEach(function(u){ if(u < u0 && u > lo) lo = u; if(u > u0 && u < hi) hi = u; });
      var neu = [];
      var st = function(a, b){ var o = { x1: l.x1 + a * dx, y1: l.y1 + a * dy, x2: l.x1 + b * dx, y2: l.y1 + b * dy }; if(l.h) o.h = 1; return o; };
      if(lo > eps) neu.push(st(0, lo)); if(hi < 1 - eps) neu.push(st(hi, 1));
      Array.prototype.splice.apply(S.lines, [best[1], 1].concat(neu));
    } else {
      var a = S.arcs[best[1]], s0 = Math.min(a.a0, a.a1), e0 = Math.max(a.a0, a.a1), voll = e0 - s0 >= 2 * Math.PI - 1e-6, span = voll ? 2 * Math.PI : e0 - s0;
      var ts = Q.map(function(q){ return normWinkel(winkelVon(a, q) - s0); }).filter(function(t){ return voll || (t > eps && t < span - eps); }).sort(function(x, y){ return x - y; });
      var t1 = normWinkel(winkelVon(a, p) - s0), neuA = [];
      var bg = function(x, y){ return { cx: a.cx, cy: a.cy, r: a.r, a0: x, a1: y }; };
      if(voll){
        if(ts.length >= 2){
          var lo2 = null, hi2 = null;
          ts.forEach(function(t){ if(t < t1) lo2 = t; if(t > t1 && hi2 === null) hi2 = t; });
          if(lo2 === null) lo2 = ts[ts.length - 1] - 2 * Math.PI; if(hi2 === null) hi2 = ts[0] + 2 * Math.PI;
          if(lo2 + 2 * Math.PI - hi2 > eps) neuA.push(bg(s0 + hi2, s0 + lo2 + 2 * Math.PI));
        }
      } else {
        var lo3 = 0, hi3 = span;
        ts.forEach(function(t){ if(t < t1 && t > lo3) lo3 = t; if(t > t1 && t < hi3) hi3 = t; });
        if(lo3 > eps) neuA.push(bg(s0, s0 + lo3)); if(hi3 < span - eps) neuA.push(bg(s0 + hi3, e0));
      }
      Array.prototype.splice.apply(S.arcs, [best[1], 1].concat(neuA));
    }
    fertig();
  }

  // ---------- Auswählen (Fenster wie im CAD), verschieben, löschen; Punkte ziehen ----------
  function leereAuswahl(){ return { pts: [], lines: [], arcs: [], texte: [], dims: [] }; }
  function auswahlZahl(){ return auswahl ? auswahl.pts.length + auswahl.lines.length + auswahl.arcs.length + auswahl.texte.length + auswahl.dims.length : 0; }
  function bogenProben(a){ var s0 = Math.min(a.a0, a.a1), e0 = Math.max(a.a0, a.a1), r = []; for(var i = 0; i <= 48; i++){ var w = s0 + (e0 - s0) * i / 48; r.push({ x: a.cx + a.r * Math.cos(w), y: a.cy + a.r * Math.sin(w) }); } return r; }
  function textBox(n){ return [{ x: n.x, y: n.y - 5 }, { x: n.x + n.s.length * 2.9, y: n.y + 1 }]; }
  function inRect(q, R){ return q.x >= R.x0 && q.x <= R.x1 && q.y >= R.y0 && q.y <= R.y1; }
  function streckeTrifft(l, R){
    if(inRect({ x: l.x1, y: l.y1 }, R) || inRect({ x: l.x2, y: l.y2 }, R)) return true;
    return [[R.x0, R.y0, R.x1, R.y0], [R.x1, R.y0, R.x1, R.y1], [R.x1, R.y1, R.x0, R.y1], [R.x0, R.y1, R.x0, R.y0]].some(function(e){ return ll(l, { x1: e[0], y1: e[1], x2: e[2], y2: e[3] }).length > 0; });
  }
  function fensterWahl(a, b){
    var R = { x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), y0: Math.min(a.y, b.y), y1: Math.max(a.y, b.y) }, kreuz = b.x < a.x, W = leereAuswahl();
    var test = function(P){ return kreuz ? P.some(function(q){ return inRect(q, R); }) : P.every(function(q){ return inRect(q, R); }); };
    S.pts.forEach(function(q){ if(inRect(q, R)) W.pts.push(q.id); });
    S.lines.forEach(function(l, i){ if(kreuz ? streckeTrifft(l, R) : test([{ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }])) W.lines.push(i); });
    S.arcs.forEach(function(c, i){ if(test(bogenProben(c))) W.arcs.push(i); });
    S.texte.forEach(function(n, i){ var B = textBox(n); if(kreuz ? !(B[1].x < R.x0 || B[0].x > R.x1 || B[1].y < R.y0 || B[0].y > R.y1) : test(B)) W.texte.push(i); });
    S.dims.forEach(function(d, i){ if(test(d.t === "l" ? [{ x: d.x1, y: d.y1 }, { x: d.x2, y: d.y2 }] : [{ x: d.x1, y: d.y1 }, { x: d.sx, y: d.sy }, { x: d.x2, y: d.y2 }])) W.dims.push(i); });
    return W;
  }
  function treffer(p){ // nächstes Element unter dem Finger: [Art, Index]
    var tol = 14 / ppm(), best = null, bd = tol;
    S.pts.forEach(function(q, i){ var d = dist(p, q); if(d < bd){ bd = d; best = ["pts", i]; } });
    if(best) return best;
    S.texte.forEach(function(n, i){ if(p.x > n.x - 1 && p.x < n.x + n.s.length * 2.9 + 1 && p.y > n.y - 5.5 && p.y < n.y + 1.5){ bd = 0; best = ["texte", i]; } });
    S.dims.forEach(function(d0, i){ var d = dist(p, bemMitte(d0)); if(d < bd + 2){ bd = d; best = ["dims", i]; } });
    if(best) return best;
    S.lines.forEach(function(l, i){ var d = abstandStrecke(p, l); if(d < bd){ bd = d; best = ["lines", i]; } });
    S.arcs.forEach(function(a, i){ var d = Math.abs(Math.hypot(p.x - a.cx, p.y - a.cy) - a.r); if(d < bd && imBogen(a, winkelVon(a, p))){ bd = d; best = ["arcs", i]; } });
    return best;
  }
  function auswahlAus(tr){ var W = leereAuswahl(); if(tr[0] === "pts") W.pts.push(S.pts[tr[1]].id); else W[tr[0]].push(tr[1]); return W; }
  function imAuswahl(tr){ if(!auswahl || !tr) return false; return tr[0] === "pts" ? auswahl.pts.indexOf(S.pts[tr[1]].id) >= 0 : auswahl[tr[0]].indexOf(tr[1]) >= 0; }
  function verschiebeAuswahl(orig, dx, dy){
    S = JSON.parse(orig);
    var A = auswahl, alt = [];
    A.pts.forEach(function(id){ var q = punkt(id); if(q){ alt.push({ x: q.x, y: q.y }); q.x += dx; q.y += dy; } });
    var haengt = function(x, y){ return alt.some(function(o){ return Math.abs(o.x - x) < 0.01 && Math.abs(o.y - y) < 0.01; }); };
    S.lines.forEach(function(l, i){ var g = A.lines.indexOf(i) >= 0; if(g || haengt(l.x1, l.y1)){ l.x1 += dx; l.y1 += dy; } if(g || haengt(l.x2, l.y2)){ l.x2 += dx; l.y2 += dy; } });
    S.arcs.forEach(function(a, i){ if(A.arcs.indexOf(i) >= 0 || haengt(a.cx, a.cy)){ a.cx += dx; a.cy += dy; } });
    S.texte.forEach(function(n, i){ if(A.texte.indexOf(i) >= 0){ n.x += dx; n.y += dy; } });
    S.dims.forEach(function(d, i){
      var g = A.dims.indexOf(i) >= 0;
      if(g || haengt(d.x1, d.y1)){ d.x1 += dx; d.y1 += dy; } if(g || haengt(d.x2, d.y2)){ d.x2 += dx; d.y2 += dy; }
      if(d.t === "w" && (g || haengt(d.sx, d.sy))){ d.sx += dx; d.sy += dy; }
    });
    schnitteAlt = true;
  }
  // 🆕 01.12.2026: Auswahl drehen (Knöpfe ↺/↻ 15° und runder Griff über der Auswahl, rastet in 5°-Schritten)
  function auswahlPunkte(){ // alle Punkte, die zur Auswahl gehören (für Mitte und Griff)
    var A = auswahl, P = [];
    if(!A) return P;
    A.pts.forEach(function(id){ var q = punkt(id); if(q) P.push(q); });
    A.lines.forEach(function(i){ var l = S.lines[i]; if(l){ P.push({ x: l.x1, y: l.y1 }); P.push({ x: l.x2, y: l.y2 }); } });
    A.arcs.forEach(function(i){ var a = S.arcs[i]; if(a) P = P.concat(bogenProben(a)); });
    A.texte.forEach(function(i){ var n = S.texte[i]; if(n) P = P.concat(textBox(n)); });
    A.dims.forEach(function(i){ var d = S.dims[i]; if(d){ P.push({ x: d.x1, y: d.y1 }); P.push({ x: d.x2, y: d.y2 }); } });
    return P;
  }
  function auswahlRahmen(){ var P = auswahlPunkte(); if(!P.length) return null; var R = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; P.forEach(function(q){ R.x0 = Math.min(R.x0, q.x); R.x1 = Math.max(R.x1, q.x); R.y0 = Math.min(R.y0, q.y); R.y1 = Math.max(R.y1, q.y); }); return R; }
  function drehGriff(){ var R = auswahlRahmen(); if(!R || Math.max(R.x1 - R.x0, R.y1 - R.y0) < 1) return null; return { c: { x: (R.x0 + R.x1) / 2, y: (R.y0 + R.y1) / 2 }, g: { x: (R.x0 + R.x1) / 2, y: R.y0 - 26 / ppm() } }; }
  function drehGriffTreffer(p){ var G = drehGriff(); return G && dist(p, G.g) < 16 / ppm(); }
  function dreheAuswahl(orig, c, w){
    S = JSON.parse(orig);
    var A = auswahl, co = Math.cos(w), si = Math.sin(w), alt = [];
    var rot = function(x, y){ return { x: c.x + (x - c.x) * co - (y - c.y) * si, y: c.y + (x - c.x) * si + (y - c.y) * co }; };
    A.pts.forEach(function(id){ var q = punkt(id); if(q){ alt.push({ x: q.x, y: q.y }); var r = rot(q.x, q.y); q.x = r.x; q.y = r.y; } });
    var haengt = function(x, y){ return alt.some(function(o){ return Math.abs(o.x - x) < 0.01 && Math.abs(o.y - y) < 0.01; }); };
    S.lines.forEach(function(l, i){ var g = A.lines.indexOf(i) >= 0, r;
      if(g || haengt(l.x1, l.y1)){ r = rot(l.x1, l.y1); l.x1 = r.x; l.y1 = r.y; }
      if(g || haengt(l.x2, l.y2)){ r = rot(l.x2, l.y2); l.x2 = r.x; l.y2 = r.y; } });
    S.arcs.forEach(function(a, i){ if(A.arcs.indexOf(i) >= 0 || haengt(a.cx, a.cy)){ var r = rot(a.cx, a.cy); a.cx = r.x; a.cy = r.y; a.a0 += w; a.a1 += w; } });
    S.texte.forEach(function(n, i){ if(A.texte.indexOf(i) >= 0){ var r = rot(n.x, n.y); n.x = r.x; n.y = r.y; } });
    S.dims.forEach(function(d, i){ var g = A.dims.indexOf(i) >= 0, r;
      if(g || haengt(d.x1, d.y1)){ r = rot(d.x1, d.y1); d.x1 = r.x; d.y1 = r.y; }
      if(g || haengt(d.x2, d.y2)){ r = rot(d.x2, d.y2); d.x2 = r.x; d.y2 = r.y; }
      if(d.t === "w" && (g || haengt(d.sx, d.sy))){ r = rot(d.sx, d.sy); d.sx = r.x; d.sy = r.y; } });
    schnitteAlt = true;
  }
  function auswahlDrehen(grad){
    var G = drehGriff(); if(!G) return;
    var aw = auswahl; merke(); auswahl = aw;
    dreheAuswahl(JSON.stringify(S), G.c, grad * Math.PI / 180); fertig();
  }
  function auswahlDrehenStart(p){
    var G = drehGriff();
    tmp = { dreh: { c: G.c, w0: Math.atan2(p.y - G.c.y, p.x - G.c.x), orig: JSON.stringify(S), moved: false } };
  }
  function auswahlDrehenZiehen(p){
    var D = tmp.dreh, w = Math.atan2(p.y - D.c.y, p.x - D.c.x) - D.w0;
    w = Math.round(w * 180 / Math.PI / 5) * 5;
    if(!D.moved){ if(!w) return; var aw = auswahl; merke(); auswahl = aw; D.moved = true; }
    dreheAuswahl(D.orig, D.c, w * Math.PI / 180);
    tmp.info = null; meldeMessung(t("drehen") + ": " + (w > 0 ? "+" : "") + w + "°");
    zeichne();
  }
  function auswahlLoeschen(){
    if(!auswahlZahl()) return;
    var A = auswahl; merke();
    S.pts = S.pts.filter(function(q){ return A.pts.indexOf(q.id) < 0; });
    ["lines", "arcs", "texte", "dims"].forEach(function(k){ S[k] = S[k].filter(function(x, i){ return A[k].indexOf(i) < 0; }); });
    auswahl = null; letzteKopie = null; fertig();
  }
  function allesWaehlen(){
    auswahl = leereAuswahl();
    S.pts.forEach(function(q){ auswahl.pts.push(q.id); });
    ["lines", "arcs", "texte", "dims"].forEach(function(k){ S[k].forEach(function(x, i){ auswahl[k].push(i); }); });
    if(!auswahlZahl()) auswahl = null;
    zeichne(); hinweis();
  }

  // ---------- Bild speichern (PNG) ----------
  function bildSpeichern(){
    var gdAn = GD.on, tAlt = tmp, aAlt = auswahl; GD.on = false; tmp = {}; auswahl = null; zeichne();
    var w = svg.clientWidth, h = svg.clientHeight, klon = svg.cloneNode(true), css = "";
    GD.on = gdAn; tmp = tAlt; auswahl = aAlt; zeichne();
    Array.prototype.forEach.call(document.styleSheets, function(sh){ try{ Array.prototype.forEach.call(sh.cssRules, function(r){ css += r.cssText + "\n"; }); }catch(e){} });
    klon.insertBefore(el("rect", { x: view.x, y: view.y, width: view.w, height: view.h, fill: "#ffffff" }), klon.firstChild);
    klon.insertBefore(el("style", {}, css), klon.firstChild);
    klon.setAttribute("xmlns", NS); klon.setAttribute("width", w); klon.setAttribute("height", h);
    var img = new Image();
    img.onload = function(){
      var c = document.createElement("canvas"), f = 2; c.width = w * f; c.height = h * f;
      var g = c.getContext("2d"); g.fillStyle = "#ffffff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function(b){
        if(!b) return;
        var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "konstruktion.png";
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 3000);
      }, "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(klon));
  }

  // ---------- Dreiecke finden ----------
  function verbunden(p, q){
    return S.lines.some(function(l){ return !l.h && abstandStrecke(p, l) < 0.6 && abstandStrecke(q, l) < 0.6; });
  }
  function dreiecke(){
    var P = S.pts, n = P.length, r = [];
    if(n > 40) return r;
    for(var i = 0; i < n; i++) for(var j = i + 1; j < n; j++){
      if(!verbunden(P[i], P[j])) continue;
      for(var k = j + 1; k < n; k++){
        var A = P[i], B = P[j], C = P[k];
        if(!verbunden(A, C) || !verbunden(B, C)) continue;
        var fl = Math.abs((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x)) / 2;
        if(fl > 4) r.push(masse(A, B, C));
      }
    }
    return r;
  }
  function winkelBei(P, Q, R){ // Winkel bei Q
    var a = Math.atan2(P.y - Q.y, P.x - Q.x), b = Math.atan2(R.y - Q.y, R.x - Q.x), d = Math.abs(a - b);
    return d > Math.PI ? 2 * Math.PI - d : d;
  }
  function masse(A, B, C){
    return { P: [A, B, C], a: dist(B, C), b: dist(A, C), c: dist(A, B), al: winkelBei(B, A, C), be: winkelBei(A, B, C), ga: winkelBei(A, C, B) };
  }

  // ---------- Maße antippen und ändern, Aussehen (Farbe, Linienart, Füllung) ----------
  var FARBEN = ["#1a2233", "#dc2626", "#16a34a", "#1565c0", "#ea580c", "#7c3aed"];
  var massLabels = [], massEdit = null, nameLabels = [], nameEdit = null;
  function gleichP(a, b){ return Math.abs(a.x - b.x) < 0.01 && Math.abs(a.y - b.y) < 0.01; }
  function massTreffer(p, auchFest){
    var tol = 24 / ppm(), best = null;
    massLabels.forEach(function(m){ if(m.fest && !(auchFest && m.di != null)) return; var d = Math.hypot(p.x - m.x, p.y - m.y); if(d < tol){ tol = d; best = m; } });   // fest = abgeleitetes Maß (Lot, gespiegelter Winkel): nur anzeigen
    return best;
  }
  function bewegePunkt(alt, neu){
    var a = { x: alt.x, y: alt.y }, dx = neu.x - a.x, dy = neu.y - a.y;
    var mv = function(o, kx, ky){ if(gleichP({ x: o[kx], y: o[ky] }, a)){ o[kx] += dx; o[ky] += dy; } };
    S.pts.forEach(function(q){ mv(q, "x", "y"); });
    S.lines.forEach(function(l){ mv(l, "x1", "y1"); mv(l, "x2", "y2"); });
    S.arcs.forEach(function(c){ mv(c, "cx", "cy"); });
    S.dims.forEach(function(d){ mv(d, "x1", "y1"); mv(d, "x2", "y2"); if(d.t === "w") mv(d, "sx", "sy"); });
    schnitteAlt = true;
  }
  function massWertJetzt(m){
    if(m.art === "l") return (m.ax === "h" ? Math.abs(m.Q.x - m.P.x) : m.ax === "v" ? Math.abs(m.Q.y - m.P.y) : dist(m.P, m.Q)) / 10;
    return winkelBei(m.P1, m.V, m.P2) * 180 / Math.PI;
  }
  // 16.12.2026 (Wunsch Markus, wie in Onshape): Maß antippen und ziehen = Maßlinie (Seite/Abstand) bzw. Winkelbogen verschieben
  function massLage(d, p){
    if(d.t === "w") return Math.hypot(p.x - d.sx, p.y - d.sy);
    if(d.ax === "h") return p.y - (d.y1 + d.y2) / 2;
    if(d.ax === "v") return p.x - (d.x1 + d.x2) / 2;
    var dx = d.x2 - d.x1, dy = d.y2 - d.y1, L = Math.hypot(dx, dy) || 1;
    return ((p.x - d.x1) * dy - (p.y - d.y1) * dx) / L;
  }
  function massZiehen(p){
    var mt = tmp.massTap, d = mt.di != null ? S.dims[mt.di] : null; if(!d) return;
    if(!tmp.massZug){
      if(dist(p, tmp.start) * ppm() < 6) return;   // kleines Zittern bleibt ein Tipp
      var k = 1 / ppm(), jetzt;
      if(d.t === "w") jetzt = d.r || 26 * k;
      else if(d.o != null) jetzt = d.o;
      else { var ddx = d.x2 - d.x1, ddy = d.y2 - d.y1, LL = Math.hypot(ddx, ddy) || 1, ny = -ddx / LL, nx = ddy / LL; jetzt = (ny > 1e-9 || (Math.abs(ny) <= 1e-9 && nx > 0)) ? -18 * k : 18 * k; }
      merke(); tmp.massZug = { d0: massLage(d, tmp.start) - jetzt };
    }
    var v = massLage(d, p) - tmp.massZug.d0;
    if(d.t === "w") d.r = Math.max(10 / ppm(), v); else d.o = v;
    zeichne();
  }
  function massOeffnen(m){
    if(nameEdit){ nameEdit = null; if(namePop) namePop.hidden = true; }
    massEdit = m;
    var feld = document.getElementById("feldbox"), fe = document.getElementById("feld");
    feld.hidden = false; feld.classList.remove("breit"); fe.setAttribute("inputmode", "decimal");
    var v = massWertJetzt(m); fe.value = zahl(v, m.art === "l" ? 1 : 0);
    feld.hidden = true; // Eingabe jetzt direkt am Maß (massPop)
    feldTexte(); zeichne(); hinweis();
    massPopOeffnen(massEdit);
  }
  function feldZurueck(){
    var feld = document.getElementById("feldbox"), fe = document.getElementById("feld");
    feld.hidden = !FELD[tool]; fe.setAttribute("inputmode", tool === "text" ? "text" : "decimal");
    feld.classList.toggle("breit", tool === "text" || tool === "rechteck"); fe.value = ""; feldTexte();
  }
  // 🆕 01.12.2026 (Wunsch Markus): Bemaßung benutzerfreundlicher – statt orangem Kreis wird die Strecke bzw. der Winkel
  // selbst markiert, das Maß bekommt ein farbiges Schild, und direkt daneben öffnet sich ein kleines Eingabefeld mit − / +.
  function gleichesMass(a, b){
    if(!a || !b || a.art !== b.art) return false;
    if(a.art === "l") return (gleichP(a.P, b.P) && gleichP(a.Q, b.Q)) || (gleichP(a.P, b.Q) && gleichP(a.Q, b.P));
    return gleichP(a.V, b.V) && ((gleichP(a.P1, b.P1) && gleichP(a.P2, b.P2)) || (gleichP(a.P1, b.P2) && gleichP(a.P2, b.P1)));
  }
  function massHervorheben(k){
    var klickbar = tool === "auswahl" || tool === "bemassung" || tool === "messen";
    massLabels.forEach(function(m){ if(m.el && klickbar) m.el.classList.add("massklick"); });
    var m = massEdit && massLabels.filter(function(x){ return gleichesMass(x, massEdit); })[0];
    if(!massEdit){ massPopZu(); return; }
    if(m) massEdit.el = m.el, massEdit.x = m.x, massEdit.y = m.y;
    var vorn = svg.firstChild;
    if(massEdit.art === "l"){
      svg.insertBefore(el("line", { x1: massEdit.P.x, y1: massEdit.P.y, x2: massEdit.Q.x, y2: massEdit.Q.y, "class": "massmark", "vector-effect": "non-scaling-stroke" }), vorn);
    } else {
      var V = massEdit.V, a1 = Math.atan2(massEdit.P1.y - V.y, massEdit.P1.x - V.x), a2 = Math.atan2(massEdit.P2.y - V.y, massEdit.P2.x - V.x), w = a2 - a1, R = 30 * k;
      while(w > Math.PI) w -= 2 * Math.PI; while(w <= -Math.PI) w += 2 * Math.PI;
      svg.insertBefore(el("path", { d: "M" + V.x + " " + V.y + "L" + (V.x + R * Math.cos(a1)) + " " + (V.y + R * Math.sin(a1)) + "A" + R + " " + R + " 0 0 " + (w > 0 ? 1 : 0) + " " + (V.x + R * Math.cos(a2)) + " " + (V.y + R * Math.sin(a2)) + "Z", "class": "masssektor" }), vorn);
    }
    if(m && m.el){
      try{ var bb = m.el.getBBox(), pd = 4 * k;
        m.el.parentNode.insertBefore(el("rect", { x: bb.x - pd, y: bb.y - pd * 0.6, width: bb.width + 2 * pd, height: bb.height + 1.2 * pd, rx: 5 * k, "class": "massschild" }), m.el);
        m.el.classList.add("massaktiv");
      }catch(e){}
    }
    massPopSetzen();
  }
  // ---------- Umbenennen (Punkte direkt; Seiten/Winkel zusätzlich im Maß-Fenster) ----------
  function nameTreffer(p){
    var best = null, bd = Infinity;
    nameLabels.forEach(function(n){
      var bb; try{ bb = n.el.getBBox(); }catch(e){ return; }
      var pd = 6 / ppm();
      if(p.x >= bb.x - pd && p.x <= bb.x + bb.width + pd && p.y >= bb.y - pd && p.y <= bb.y + bb.height + pd){
        var d = Math.hypot(p.x - (bb.x + bb.width / 2), p.y - (bb.y + bb.height / 2)); if(d < bd){ bd = d; best = n; }
      }
    });
    return best;
  }
  function nameSauber(v){ return String(v || "").replace(/\s+/g, " ").trim().slice(0, 12); }
  function nameSetzen(m, neu){   // true = übernommen
    neu = nameSauber(neu);
    if(m.art === "p"){
      var q = punkt(m.id); if(!q) return false;
      if(!neu){ hinweis("hNameLeer"); return false; }
      if(neu === q.n) return true;
      merke(); q.n = neu; return true;   // gleiche Namen sind erlaubt (z. B. zweites Dreieck wieder mit A)
    }
    var key = m.sk || m.wk, feld = m.sk ? "sn" : "wn"; if(!key) return true;
    if(neu === m.nm) return true;
    merke(); S[feld] = S[feld] || {};
    if(neu) S[feld][key] = neu; else delete S[feld][key];   // leer = wieder Standardname
    return true;
  }
  var namePop = null;
  function namePopBauen(){
    if(namePop) return namePop;
    namePop = document.createElement("div"); namePop.className = "masspop namepop"; namePop.hidden = true;
    namePop.innerHTML = '<div class="mp-kopf"></div><div class="mp-zeile"><input class="mp-feld mp-name" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><div class="mp-zeile"><button type="button" class="mp-ok"></button><button type="button" class="mp-zu" aria-label="✕">✕</button></div><button type="button" class="mp-weg"></button>';
    document.body.appendChild(namePop);
    namePop.querySelector(".mp-weg").addEventListener("click", function(){
      var m = nameEdit; if(!m || m.art !== "p") return;
      nameEdit = null; namePop.hidden = true;
      merke(); S.pts = S.pts.filter(function(q){ return q.id !== m.id; }); auswahl = null; letzteKopie = null; fertig();
    });
    var fe = namePop.querySelector(".mp-feld");
    var ok = function(){ var m = nameEdit; if(!m) return; if(nameSetzen(m, fe.value)){ nameEdit = null; namePop.hidden = true; fertig(); } else fe.focus(); };
    namePop.querySelector(".mp-ok").addEventListener("click", ok);
    namePop.querySelector(".mp-zu").addEventListener("click", nameSchliessen);
    fe.addEventListener("keydown", function(e){
      if(e.key === "Enter"){ e.preventDefault(); ok(); }
      else if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); nameSchliessen(); }
    });
    window.addEventListener("scroll", function(){ if(nameEdit) popAnSetzen(namePop, nameEdit); }, true);
    window.addEventListener("resize", function(){ if(nameEdit) popAnSetzen(namePop, nameEdit); });
    return namePop;
  }
  function popAnSetzen(P, m){
    var ctm = svg.getScreenCTM(); if(!ctm) return;
    var pt = svg.createSVGPoint(); pt.x = m.x; pt.y = m.y; pt = pt.matrixTransform(ctm);
    var pz = P.currentCSSZoom || 1, w = (P.offsetWidth || 220) * pz, h = (P.offsetHeight || 110) * pz;
    var x = Math.max(8, Math.min(window.innerWidth - w - 8, pt.x - w / 2));
    var y = pt.y + 22; if(y + h > window.innerHeight - 8) y = pt.y - h - 22;
    P.style.left = (x / pz) + "px"; P.style.top = (Math.max(8, y) / pz) + "px";
  }
  function nameOeffnen(m){
    if(massEdit) massSchliessen();
    nameEdit = m;
    var P = namePopBauen(), fe = P.querySelector(".mp-feld");
    P.querySelector(".mp-kopf").textContent = t("nameAendern", { n: m.nm });
    P.querySelector(".mp-ok").textContent = "✓ " + t("uebernehmen");
    var weg = P.querySelector(".mp-weg"); weg.hidden = m.art !== "p"; weg.textContent = "🗑 " + t("punktLoeschen");
    fe.value = m.nm;
    P.hidden = false; popAnSetzen(P, m); hinweis("hName");
    setTimeout(function(){ try{ fe.focus(); fe.select(); }catch(e){} }, 30);
  }
  function nameSchliessen(){ nameEdit = null; if(namePop) namePop.hidden = true; zeichne(); hinweis(); }

  var massPop = null;
  function massPopBauen(){
    if(massPop) return massPop;
    massPop = document.createElement("div"); massPop.className = "masspop"; massPop.hidden = true;
    massPop.innerHTML = '<div class="mp-kopf"></div><div class="mp-zeile"><button type="button" class="mp-minus" aria-label="−">−</button><input class="mp-feld" type="text" inputmode="decimal" autocomplete="off"><span class="mp-einheit"></span><button type="button" class="mp-plus" aria-label="+">+</button></div><div class="mp-zeile mp-namezeile"><span class="mp-namelbl"></span><input class="mp-nfeld" type="text" maxlength="12" autocomplete="off" spellcheck="false"></div><div class="mp-zeile"><button type="button" class="mp-ok"></button><button type="button" class="mp-zu" aria-label="✕">✕</button></div>';
    document.body.appendChild(massPop);
    var fe = massPop.querySelector(".mp-feld");
    var schritt = function(r){ var v = parseFloat(String(fe.value).replace(",", ".")) || 0, st = massEdit && massEdit.art === "w" ? 1 : 0.1; v = Math.max(st, Math.round((v + r * st) / st) * st); fe.value = zahl(v, st < 1 ? 1 : 0); fe.focus(); };
    massPop.querySelector(".mp-minus").addEventListener("click", function(){ schritt(-1); });
    massPop.querySelector(".mp-plus").addEventListener("click", function(){ schritt(1); });
    massPop.querySelector(".mp-ok").addEventListener("click", massOk);
    massPop.querySelector(".mp-nfeld").addEventListener("keydown", function(e){
      if(e.key === "Enter"){ e.preventDefault(); massOk(); } else if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); massSchliessen(); }
    });
    massPop.querySelector(".mp-zu").addEventListener("click", massSchliessen);
    fe.addEventListener("keydown", function(e){
      if(e.key === "Enter"){ e.preventDefault(); massOk(); }
      else if(e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); massSchliessen(); }
      else if(e.key === "ArrowUp"){ e.preventDefault(); schritt(1); } else if(e.key === "ArrowDown"){ e.preventDefault(); schritt(-1); }
    });
    window.addEventListener("scroll", function(){ if(massEdit) massPopSetzen(); }, true);
    window.addEventListener("resize", function(){ if(massEdit) massPopSetzen(); });
    return massPop;
  }
  function massPopZu(){ if(massPop) massPop.hidden = true; }
  // ✓ im Maß-Fenster: erst einen geänderten Namen (Seite/Winkel) übernehmen, dann – falls geändert – den Wert
  function massOk(){
    var m = massEdit; if(!m || !massPop) return;
    var fe = massPop.querySelector(".mp-feld"), nf = massPop.querySelector(".mp-nfeld");
    var wertNeu = String(fe.value).trim() !== String(massPop.dataset.wert0 || "").trim();
    if((m.sk || m.wk) && nameSauber(nf.value) !== m.nm){
      nameSetzen(m, nf.value);
      if(!wertNeu){ massEdit = null; feldZurueck(); fertig(); return; }
      m.nm = nameSauber(nf.value);
    }
    if(!wertNeu){ massSchliessen(); return; }
    document.getElementById("feld").value = fe.value; massUebernehmen();
  }
  function massPopSetzen(){
    var P = massPopBauen(); if(!massEdit) return;
    var m = massEdit, ctm = svg.getScreenCTM(); if(!ctm) return;
    var pt = svg.createSVGPoint(); pt.x = m.x; pt.y = m.y; pt = pt.matrixTransform(ctm);
    var rs = svg.getBoundingClientRect();
    P.hidden = !(pt.x >= rs.left - 20 && pt.x <= rs.right + 20 && pt.y >= rs.top - 20 && pt.y <= rs.bottom + 20);
    var pz = P.currentCSSZoom || 1, w = (P.offsetWidth || 220) * pz, h = (P.offsetHeight || 110) * pz;   // 08.12.2026 Zoom-Korrektur
    var x = Math.max(8, Math.min(window.innerWidth - w - 8, pt.x - w / 2));
    var y = pt.y + 22; if(y + h > window.innerHeight - 8) y = pt.y - h - 22;
    P.style.left = (x / pz) + "px"; P.style.top = (Math.max(8, y) / pz) + "px";
  }
  function massPopOeffnen(m){
    var P = massPopBauen(), fe = P.querySelector(".mp-feld");
    var name = m.el ? String(m.el.textContent).split("=")[0].trim() : "";
    P.querySelector(".mp-kopf").textContent = (name && /=/.test(m.el.textContent) ? name + " – " : "") + t("massWert");
    P.querySelector(".mp-einheit").textContent = m.art === "w" ? "°" : "cm";
    P.querySelector(".mp-ok").textContent = "✓ " + t("uebernehmen");
    fe.value = document.getElementById("feld").value; P.dataset.wert0 = fe.value;
    var nz = P.querySelector(".mp-namezeile"), mitName = !!(m.sk || m.wk);
    nz.hidden = !mitName;
    if(mitName){ P.querySelector(".mp-namelbl").textContent = t("nameFeld"); P.querySelector(".mp-nfeld").value = m.nm || ""; }
    P.hidden = false; massPopSetzen();
    setTimeout(function(){ try{ fe.focus(); fe.select(); }catch(e){} }, 30);
  }
  function massSchliessen(){ massEdit = null; feldZurueck(); zeichne(); hinweis(); }
  function massUebernehmen(){
    var m = massEdit; if(!m) return;
    var v = feldWert();
    if(!v || (m.art === "w" && v >= 180)){ hinweis("hMassFehler"); return; }
    var P1, V, P2;
    if(m.art === "l"){
      var L = dist(m.P, m.Q); if(L < 0.01){ hinweis("hMassFehler"); return; }
      merke();
      if(m.ax === "h") bewegePunkt(m.Q, { x: m.P.x + (m.Q.x >= m.P.x ? 1 : -1) * v * 10, y: m.Q.y });
      else if(m.ax === "v") bewegePunkt(m.Q, { x: m.Q.x, y: m.P.y + (m.Q.y >= m.P.y ? 1 : -1) * v * 10 });
      else bewegePunkt(m.Q, { x: m.P.x + (m.Q.x - m.P.x) / L * v * 10, y: m.P.y + (m.Q.y - m.P.y) / L * v * 10 });
    } else {
      V = m.V; P1 = m.P1; P2 = m.P2;
      var a1 = Math.atan2(P1.y - V.y, P1.x - V.x), a2 = Math.atan2(P2.y - V.y, P2.x - V.x), w = a2 - a1, r = dist(V, P2);
      while(w > Math.PI) w -= 2 * Math.PI; while(w <= -Math.PI) w += 2 * Math.PI;
      var an = a1 + (w < 0 ? -1 : 1) * v * Math.PI / 180;
      merke();
      bewegePunkt(P2, { x: V.x + r * Math.cos(an), y: V.y + r * Math.sin(an) });
    }
    massEdit = null; feldZurueck(); fertig();
  }
  function dreieckSchluessel(P){ return P.map(function(q){ return q.id; }).sort(function(a, b){ return a - b; }).join(","); }
  function dreieckLinien(P){
    var r = [];
    S.lines.forEach(function(l, i){
      if(l.h) return;
      for(var a = 0; a < 3; a++){ var p = P[a], q = P[(a + 1) % 3]; if(abstandStrecke(p, l) < 0.6 && abstandStrecke(q, l) < 0.6){ r.push(i); return; } }
    });
    return r;
  }
  function dreieckAuswahl(P){ var W = leereAuswahl(); W.pts = P.map(function(q){ return q.id; }); W.lines = dreieckLinien(P); return W; }
  function stilSetzen(o){
    if(!auswahl || !auswahl.lines.length) return;
    var aw = auswahl; merke(); auswahl = aw;
    aw.lines.forEach(function(i){
      var l = S.lines[i]; if(!l) return;
      if(o.c){ if(o.c === FARBEN[0]) delete l.c; else l.c = o.c; }
      if("d" in o){ if(o.d) l.d = 1; else delete l.d; }
    });
    if(o.c){
      S.fuell = S.fuell || {};
      dreiecke().forEach(function(d){
        var li = dreieckLinien(d.P);
        if(li.length >= 3 && li.every(function(i){ return aw.lines.indexOf(i) >= 0; })){
          var key = dreieckSchluessel(d.P);
          if(o.c === FARBEN[0]) delete S.fuell[key]; else S.fuell[key] = o.c;
        }
      });
    }
    fertig();
  }

  // ---------- Ansicht ----------
  function setzeView(){
    var w = svg.clientWidth || 600, h = svg.clientHeight || 400;
    view.h = view.w * h / w;
    svg.setAttribute("viewBox", view.x + " " + view.y + " " + view.w + " " + view.h);
  }
  function welt(ev){
    var r = svg.getBoundingClientRect();
    return { x: view.x + (ev.clientX - r.left) / r.width * view.w, y: view.y + (ev.clientY - r.top) / r.height * view.h };
  }
  function zoom(f, cx, cy){
    var nw = Math.max(30, Math.min(600, view.w / f)); f = view.w / nw;
    if(cx == null){ cx = view.x + view.w / 2; cy = view.y + view.h / 2; }
    view.x = cx - (cx - view.x) / f; view.y = cy - (cy - view.y) / f; view.w = nw; setzeView(); zeichne();
  }
  function einpassen(){
    var xs = [], ys = [];
    S.pts.forEach(function(p){ xs.push(p.x); ys.push(p.y); });
    S.lines.forEach(function(l){ if(!l.h){ xs.push(l.x1, l.x2); ys.push(l.y1, l.y2); } });
    S.texte.forEach(function(n){ xs.push(n.x, n.x + n.s.length * 2.9); ys.push(n.y - 5, n.y); });
    S.arcs.forEach(function(a){ xs.push(a.cx - a.r, a.cx + a.r); ys.push(a.cy - a.r, a.cy + a.r); });
    if(!xs.length){ view = { x: -15, y: -15, w: 180, h: 120 }; setzeView(); zeichne(); return; }
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var asp = (svg.clientHeight || 400) / (svg.clientWidth || 600), w = Math.max(60, x1 - x0 + 30, (y1 - y0 + 30) / asp);
    view.w = w; view.h = w * asp; view.x = (x0 + x1) / 2 - w / 2; view.y = (y0 + y1) / 2 - view.h / 2; setzeView(); zeichne();
  }

  // ---------- Zeichnen ----------
  function bogenPfad(a){
    var s = Math.min(a.a0, a.a1), e = Math.max(a.a0, a.a1);
    if(e - s >= 2 * Math.PI - 1e-6) return null;
    var x0 = a.cx + a.r * Math.cos(s), y0 = a.cy + a.r * Math.sin(s), x1 = a.cx + a.r * Math.cos(e), y1 = a.cy + a.r * Math.sin(e);
    return "M" + x0 + " " + y0 + "A" + a.r + " " + a.r + " 0 " + (e - s > Math.PI ? 1 : 0) + " 1 " + x1 + " " + y1;
  }
  function bogenEl(a, cls){
    var d = bogenPfad(a);
    return d ? el("path", { d: d, "class": cls, "vector-effect": "non-scaling-stroke" }) : el("circle", { cx: a.cx, cy: a.cy, r: a.r, "class": cls, "vector-effect": "non-scaling-stroke" });
  }
  function text(x, y, s, cls, px){ var k = 1 / ppm(); return el("text", { x: x, y: y, "class": cls, "font-size": (px || 14) * k, "stroke-width": 4 * k }, s); }
  function zeichne(){
    setzeView();
    var k = 1 / ppm();
    while(svg.lastChild) svg.removeChild(svg.lastChild);
    // Karopapier (5 mm)
    var defs = el("defs", {}), pat = el("pattern", { id: "karo", width: 5, height: 5, patternUnits: "userSpaceOnUse" });
    pat.appendChild(el("path", { d: "M5 0L0 0L0 5", fill: "none", stroke: "#7fa8d6", "stroke-width": 0.9, "vector-effect": "non-scaling-stroke" }));
    defs.appendChild(pat); svg.appendChild(defs);
    svg.appendChild(el("rect", { x: view.x, y: view.y, width: view.w, height: view.h, fill: "url(#karo)" }));
    S.arcs.forEach(function(a){ svg.appendChild(bogenEl(a, "bogen")); });
    massLabels = [];
    var FU = S.fuell || {};
    if(Object.keys(FU).length) dreiecke().forEach(function(d){
      var c = FU[dreieckSchluessel(d.P)];
      if(c) svg.appendChild(el("polygon", { points: d.P.map(function(p){ return p.x + "," + p.y; }).join(" "), fill: c, "fill-opacity": 0.16, stroke: "none" }));
    });
    S.lines.forEach(function(l){
      var a = { x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, "class": l.h ? "strecke hilf" : "strecke", "vector-effect": "non-scaling-stroke" };
      var st = ""; if(l.c) st += "stroke:" + l.c + ";"; if(l.d) st += "stroke-dasharray:9 6;";
      if(st) a.style = st;
      svg.appendChild(el("line", a));
    });
    S.dims.forEach(function(d, i){ zeichneBem(d, false, i); });
    S.texte.forEach(function(n){ svg.appendChild(el("text", { x: n.x, y: n.y, "class": "notiz", "font-size": 5, "stroke-width": 1 }, n.s)); });
    // Dreiecke + Maße
    var D = dreiecke();
    if(D.length && (zeigeMasse || modus === "aufg")){
      var d0 = D[D.length - 1];
      svg.appendChild(el("polygon", { points: d0.P.map(function(p){ return p.x + "," + p.y; }).join(" "), "class": "dreieck" }));
      // rechter Winkel: Bogen mit Punkt
      [0, 1, 2].forEach(function(i){
        var p = d0.P[i], q1 = d0.P[(i + 1) % 3], q2 = d0.P[(i + 2) % 3];
        if(Math.abs(winkelBei(q1, p, q2) - Math.PI / 2) > 0.004) return;
        var s = 13 * k, u1 = { x: (q1.x - p.x) / dist(p, q1), y: (q1.y - p.y) / dist(p, q1) }, u2 = { x: (q2.x - p.x) / dist(p, q2), y: (q2.y - p.y) / dist(p, q2) };
        var sw = (u1.x * u2.y - u1.y * u2.x) > 0 ? 1 : 0;
        svg.appendChild(el("path", { d: "M" + (p.x + u1.x * s) + " " + (p.y + u1.y * s) + "A" + s + " " + s + " 0 0 " + sw + " " + (p.x + u2.x * s) + " " + (p.y + u2.y * s), "class": "rw", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(el("circle", { cx: p.x + (u1.x + u2.x) * s * 0.36, cy: p.y + (u1.y + u2.y) * s * 0.36, r: 1.6 * k, "class": "rwpunkt" }));
      });
      if(zeigeMasse){
        var mx = (d0.P[0].x + d0.P[1].x + d0.P[2].x) / 3, my = (d0.P[0].y + d0.P[1].y + d0.P[2].y) / 3;
        [[1, 2, "a", 0], [0, 2, "b", 1], [0, 1, "c", 2]].forEach(function(s){
          var p = d0.P[s[0]], q = d0.P[s[1]], cx = (p.x + q.x) / 2, cy = (p.y + q.y) / 2, ox = cx - mx, oy = cy - my, o = Math.hypot(ox, oy) || 1;
          var sn = seitenName(d0.P[s[3]], p, q, s[2]);
          svg.appendChild(text(cx + ox / o * 16 * k, cy + oy / o * 16 * k + 5 * k, sn + " = " + cm(d0[s[2]]) + " cm", "mass", 13));
          massLabels.push({ el: svg.lastChild, x: cx + ox / o * 16 * k, y: cy + oy / o * 16 * k, art: "l", P: { x: p.x, y: p.y }, Q: { x: q.x, y: q.y }, sk: seitenSchluessel(p, q), nm: sn });
        });
        [["al", 0, "α"], ["be", 1, "β"], ["ga", 2, "γ"]].forEach(function(w){
          var p = d0.P[w[1]], ox = mx - p.x, oy = my - p.y, o = Math.hypot(ox, oy) || 1;
          var q1w = d0.P[(w[1] + 1) % 3], q2w = d0.P[(w[1] + 2) % 3], wn = winkelName(p, q1w, q2w, w[2]);
          svg.appendChild(text(p.x + ox / o * 38 * k, p.y + oy / o * 38 * k + 5 * k, wn + " = " + grad(d0[w[0]]) + "°", "mass winkel", 13));
          massLabels.push({ el: svg.lastChild, x: p.x + ox / o * 38 * k, y: p.y + oy / o * 38 * k, art: "w", V: { x: p.x, y: p.y }, P1: { x: q1w.x, y: q1w.y }, P2: { x: q2w.x, y: q2w.y }, wk: winkelSchluessel(p, q1w, q2w), nm: wn });
        });
      }
    }
    // Kongruenz zweier Dreiecke
    var kon = "";
    for(var i = 0; i < D.length && !kon; i++) for(var j = i + 1; j < D.length && !kon; j++){
      var s1 = [D[i].a, D[i].b, D[i].c].sort(function(x, y){ return x - y; }), s2 = [D[j].a, D[j].b, D[j].c].sort(function(x, y){ return x - y; });
      if(Math.abs(s1[0] - s2[0]) < 0.6 && Math.abs(s1[1] - s2[1]) < 0.6 && Math.abs(s1[2] - s2[2]) < 0.6)
        kon = t("kongruent", { a: D[i].P.map(function(q){ return q.n; }).join(""), b: D[j].P.map(function(q){ return q.n; }).join("") });
    }
    var inf = [];
    if(D.length && zeigeMasse){
      var dU = D[D.length - 1], sU = (dU.a + dU.b + dU.c) / 2, fl = Math.sqrt(Math.max(0, sU * (sU - dU.a) * (sU - dU.b) * (sU - dU.c)));
      inf.push(t("umfang", { n: dU.P.map(function(q){ return q.n; }).join(""), u: cm(dU.a + dU.b + dU.c), a: zahl(fl / 100, 2) }));
    }
    if(kon) inf.push(kon);
    document.getElementById("info").textContent = inf.join("\n");
    // Auswahl hervorheben
    if(auswahl){
      auswahl.lines.forEach(function(i){ var l = S.lines[i]; if(l) svg.appendChild(el("line", { x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, "class": "sel", "vector-effect": "non-scaling-stroke" })); });
      auswahl.arcs.forEach(function(i){ if(S.arcs[i]) svg.appendChild(bogenEl(S.arcs[i], "sel")); });
      auswahl.texte.forEach(function(i){ var n = S.texte[i]; if(!n) return; var B = textBox(n); svg.appendChild(el("rect", { x: B[0].x - 1, y: B[0].y - 1, width: B[1].x - B[0].x + 2, height: B[1].y - B[0].y + 2, "class": "selbox", "vector-effect": "non-scaling-stroke" })); });
      auswahl.dims.forEach(function(i){ if(S.dims[i]){ var m = bemMitte(S.dims[i]); svg.appendChild(el("circle", { cx: m.x, cy: m.y, r: 9 * k, "class": "selp", "vector-effect": "non-scaling-stroke" })); } });
      auswahl.pts.forEach(function(id){ var q = punkt(id); if(q) svg.appendChild(el("circle", { cx: q.x, cy: q.y, r: 10 * k, "class": "selp", "vector-effect": "non-scaling-stroke" })); });
      // 🆕 Drehgriff über der Auswahl
      var DG = tool === "auswahl" && auswahlZahl() ? drehGriff() : null;
      if(DG){
        var R0 = auswahlRahmen();
        svg.appendChild(el("line", { x1: DG.c.x, y1: R0.y0, x2: DG.g.x, y2: DG.g.y, "class": "drehstiel", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(el("circle", { cx: DG.g.x, cy: DG.g.y, r: 11 * k, "class": "drehgriff", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(el("path", { d: "M" + (DG.g.x - 5 * k) + " " + (DG.g.y + 1 * k) + " A" + 5 * k + " " + 5 * k + " 0 1 1 " + (DG.g.x + 1 * k) + " " + (DG.g.y + 5 * k), "class": "drehpfeil", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(el("circle", { cx: DG.c.x, cy: DG.c.y, r: 3 * k, "class": "drehmitte" }));
      }
    }
    // Radierer-Spur
    if(tool === "radieren" && tmp.radSpur && tmp.radSpur.length > 1){
      svg.appendChild(el("polyline", { points: tmp.radSpur.map(function(q){ return q.x + "," + q.y; }).join(" "), "class": "radspur", "vector-effect": "non-scaling-stroke" }));
    }
    // Punkte
    nameLabels = [];
    var dz = D.length ? D[D.length - 1] : null;
    S.pts.forEach(function(p){
      var g = el("g", { "class": "punkt" }), s = 5 * k;
      g.appendChild(el("path", { d: "M" + (p.x - s) + " " + (p.y - s) + "L" + (p.x + s) + " " + (p.y + s) + "M" + (p.x - s) + " " + (p.y + s) + "L" + (p.x + s) + " " + (p.y - s), "vector-effect": "non-scaling-stroke" }));
      var nx = p.x + 7 * k, ny = p.y - 7 * k;
      if(dz){ // Ecke eines Dreiecks: Name nach außen, damit er nicht auf den Winkel fällt
        var mx2 = (dz.P[0].x + dz.P[1].x + dz.P[2].x) / 3, my2 = (dz.P[0].y + dz.P[1].y + dz.P[2].y) / 3;
        if(dz.P.some(function(q){ return dist(q, p) < 0.6; })){ var ox2 = p.x - mx2, oy2 = p.y - my2, o2 = Math.hypot(ox2, oy2) || 1; nx = p.x + ox2 / o2 * 16 * k - 5 * k; ny = p.y + oy2 / o2 * 16 * k + 6 * k; }
      }
      g.appendChild(text(nx, ny, p.n, "pname", 17));
      svg.appendChild(g);
      nameLabels.push({ id: p.id, el: g.lastChild, x: nx, y: ny });
    });
    massHervorheben(k);
    zeichneGeo();
    vorschau();
    document.getElementById("rueck").disabled = !hist.length; document.getElementById("vor").disabled = !zukunft.length;
  }
  function zeichneBem(d, vor, di){
    var k = 1 / ppm(), p, pf = 7 * k, cls = vor ? "bem bem-vor" : "bem";
    var pfeil = function(tx, ty, dx, dy){   // Pfeilspitze bei (tx, ty), zeigt in Richtung (dx, dy)
      var L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      return "M" + (tx - dx * pf - dy * pf * 0.4) + " " + (ty - dy * pf + dx * pf * 0.4) + "L" + tx + " " + ty + "L" + (tx - dx * pf + dy * pf * 0.4) + " " + (ty - dy * pf - dx * pf * 0.4);
    };
    if(d.t === "l" && d.ax){
      // 16.12.2026: waagrechtes/senkrechtes Maß zwischen zwei Punkten (wie in Onshape); o = Lage der Maßlinie ab der Mitte
      var ax, ay, bx, by, ex, ey, ux, uy, L;
      if(d.ax === "h"){ var yl = (d.y1 + d.y2) / 2 + (d.o || 0); ax = d.x1; ay = yl; bx = d.x2; by = yl; ex = 0; ey = yl >= (d.y1 + d.y2) / 2 ? 1 : -1; }
      else { var xl = (d.x1 + d.x2) / 2 + (d.o || 0); ax = xl; ay = d.y1; bx = xl; by = d.y2; ey = 0; ex = xl >= (d.x1 + d.x2) / 2 ? 1 : -1; }
      L = Math.hypot(bx - ax, by - ay) || 1; ux = (bx - ax) / L; uy = (by - ay) / L;
      var hl = function(Px, Py, Qx, Qy){ var vx = Qx - Px, vy = Qy - Py, vl = Math.hypot(vx, vy); if(vl < 3.5 * k) return ""; vx /= vl; vy /= vl;
        return "M" + (Px + vx * 3 * k) + " " + (Py + vy * 3 * k) + "L" + (Qx + vx * 5 * k) + " " + (Qy + vy * 5 * k); };
      p = hl(d.x1, d.y1, ax, ay) + hl(d.x2, d.y2, bx, by);
    } else if(d.t === "l"){
      var dx = d.x2 - d.x1, dy = d.y2 - d.y1, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L, ux = dx / L, uy = dy / L, o;
      if(d.o != null) o = d.o;
      else { o = 18 * k; if(ny > 1e-9 || (Math.abs(ny) <= 1e-9 && nx > 0)){ nx = -nx; ny = -ny; } }
      var sg = o < 0 ? -1 : 1, ex = nx * sg, ey = ny * sg, oa = Math.abs(o);
      var ax = d.x1 + nx * o, ay = d.y1 + ny * o, bx = d.x2 + nx * o, by = d.y2 + ny * o;
      // Hilfslinien (mit kleiner Lücke an der Kante, 5 px über die Maßlinie hinaus) wie in Onshape
      p = "M" + (d.x1 + ex * 3 * k) + " " + (d.y1 + ey * 3 * k) + "L" + (ax + ex * 5 * k) + " " + (ay + ey * 5 * k) + "M" + (d.x2 + ex * 3 * k) + " " + (d.y2 + ey * 3 * k) + "L" + (bx + ex * 5 * k) + " " + (by + ey * 5 * k);
      if(oa < 3.5 * k) p = "";
    }
    if(d.t === "l"){
      var innen = L > 2.6 * pf + 30 * k;   // zu kurz: Pfeile von außen
      p += "M" + ax + " " + ay + "L" + bx + " " + by;
      if(innen) p += pfeil(ax, ay, -ux, -uy) + pfeil(bx, by, ux, uy);
      else p += "M" + (ax - ux * 2.2 * pf) + " " + (ay - uy * 2.2 * pf) + "L" + ax + " " + ay + pfeil(ax, ay, ux, uy) + "M" + (bx + ux * 2.2 * pf) + " " + (by + uy * 2.2 * pf) + "L" + bx + " " + by + pfeil(bx, by, -ux, -uy);
      svg.appendChild(el("path", { d: p, "class": cls, "vector-effect": "non-scaling-stroke" }));
      var to = (9 + 20 * Math.abs(ex)) * k, tx = (ax + bx) / 2 + ex * to, ty = (ay + by) / 2 + ey * to;   // senkrechte Maßlinie: Text weiter weg, damit er die Linie nicht kreuzt
      svg.appendChild(text(tx, ty + 5 * k, cm(L) + " cm", "bemtext", 13));
      if(!vor) massLabels.push({ el: svg.lastChild, x: tx, y: ty, art: "l", ax: d.ax || null, di: di, fest: !!d.fest, P: { x: d.x1, y: d.y1 }, Q: { x: d.x2, y: d.y2 } });
    } else {
      var a1 = Math.atan2(d.y1 - d.sy, d.x1 - d.sx) + (d.f1 ? Math.PI : 0), a2 = Math.atan2(d.y2 - d.sy, d.x2 - d.sx) + (d.f2 ? Math.PI : 0), w = a2 - a1, R = d.r || 26 * k;
      while(w > Math.PI) w -= 2 * Math.PI; while(w <= -Math.PI) w += 2 * Math.PI;
      var c1 = Math.cos(a1), s1 = Math.sin(a1), c2 = Math.cos(a2), s2 = Math.sin(a2), dr = w > 0 ? 1 : -1;
      p = "M" + (d.sx + R * c1) + " " + (d.sy + R * s1) + "A" + R + " " + R + " 0 0 " + (w > 0 ? 1 : 0) + " " + (d.sx + R * c2) + " " + (d.sy + R * s2);
      // Hilfslinien, wenn der Bogen außerhalb der Schenkel liegt
      var arm1 = d.f1 ? 0 : Math.hypot(d.x1 - d.sx, d.y1 - d.sy), arm2 = d.f2 ? 0 : Math.hypot(d.x2 - d.sx, d.y2 - d.sy);
      if(R > arm1 + 3 * k) p += "M" + (d.sx + (arm1 + 3 * k) * c1) + " " + (d.sy + (arm1 + 3 * k) * s1) + "L" + (d.sx + (R + 5 * k) * c1) + " " + (d.sy + (R + 5 * k) * s1);
      if(R > arm2 + 3 * k) p += "M" + (d.sx + (arm2 + 3 * k) * c2) + " " + (d.sy + (arm2 + 3 * k) * s2) + "L" + (d.sx + (R + 5 * k) * c2) + " " + (d.sy + (R + 5 * k) * s2);
      if(R * Math.abs(w) > 2.6 * pf) p += pfeil(d.sx + R * c1, d.sy + R * s1, s1 * dr, -c1 * dr) + pfeil(d.sx + R * c2, d.sy + R * s2, -s2 * dr, c2 * dr);
      svg.appendChild(el("path", { d: p, "class": cls, "vector-effect": "non-scaling-stroke" }));
      var m = a1 + w / 2, tr = R + 16 * k;
      svg.appendChild(text(d.sx + tr * Math.cos(m), d.sy + tr * Math.sin(m) + 5 * k, grad(Math.abs(w)) + "°", "bemtext", 13));
      if(!vor) massLabels.push({ el: svg.lastChild, x: d.sx + tr * Math.cos(m), y: d.sy + tr * Math.sin(m), art: "w", di: di, fest: !!d.fest, V: { x: d.sx, y: d.sy }, P1: { x: d.x1, y: d.y1 }, P2: { x: d.x2, y: d.y2 } });
    }
  }
  // ---------- 16.12.2026: Bemaßung wie in Onshape ----------
  // Objekt unter dem Finger: Punkt (vorhandener Punkt, Streckenende, Schnittpunkt) vor Strecke
  function bemObjekt(p, f){
    if(f && !f.raster) return { k: "p", x: f.x, y: f.y };
    var tol = 14 / ppm(), best = -1;
    S.lines.forEach(function(l, i){ var d = abstandGerade(p, l); if(d < tol){ tol = d; best = i; } });
    if(best < 0) return null;
    var l = S.lines[best]; return { k: "l", i: best, x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2 };
  }
  function bemGleich(a, b){ return a.k === b.k && (a.k === "l" ? a.i === b.i : gleichP(a, b)); }
  function bemLotfuss(P, l){ var dx = l.x2 - l.x1, dy = l.y2 - l.y1, A = dx * dx + dy * dy || 1, u = ((P.x - l.x1) * dx + (P.y - l.y1) * dy) / A; return { x: l.x1 + u * dx, y: l.y1 + u * dy }; }
  // Maß aus der Auswahl; c = Zeigerposition (bestimmt Seite/Abstand bzw. Winkelfeld und Bogenradius), null = Standardlage
  function bemAus(sel, c){
    if(!sel || !sel.length) return null;
    var k = 1 / ppm();
    var laenge = function(A, B, fest){
      if(dist(A, B) < 0.5) return null;
      var d = { t: "l", x1: A.x, y1: A.y, x2: B.x, y2: B.y };
      if(fest) d.fest = 1;
      if(c){ var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), o = ((c.x - A.x) * dy - (c.y - A.y) * dx) / L;
        if(Math.abs(o) < 8 * k) o = (o < 0 ? -8 : 8) * k; d.o = o; }
      return d;
    };
    if(sel.length === 1) return sel[0].k === "l" ? laenge({ x: sel[0].x1, y: sel[0].y1 }, { x: sel[0].x2, y: sel[0].y2 }) : null;
    var a = sel[0], b = sel[1];
    if(a.k === "p" && b.k === "p"){
      // wie Onshape: Zeiger rechts/links neben den Punkten (innerhalb ihrer Höhe) = senkrechtes Maß,
      // darüber/darunter (innerhalb ihrer Breite) = waagrechtes Maß, sonst schräg (wahre Länge)
      if(c && Math.abs(b.x - a.x) > 0.5 && Math.abs(b.y - a.y) > 0.5){
        var inX = c.x > Math.min(a.x, b.x) && c.x < Math.max(a.x, b.x), inY = c.y > Math.min(a.y, b.y) && c.y < Math.max(a.y, b.y);
        if(inX !== inY){ var hz = inX; return { t: "l", ax: hz ? "h" : "v", x1: a.x, y1: a.y, x2: b.x, y2: b.y, o: hz ? c.y - (a.y + b.y) / 2 : c.x - (a.x + b.x) / 2 }; }
      }
      return laenge(a, b);
    }
    if(a.k !== b.k){ var P = a.k === "p" ? a : b, Ln = a.k === "l" ? a : b; return laenge(P, bemLotfuss(P, Ln), 1); }
    // zwei Strecken: Winkel am Schnittpunkt der Geraden (parallel: Abstand)
    var d1x = a.x2 - a.x1, d1y = a.y2 - a.y1, d2x = b.x2 - b.x1, d2y = b.y2 - b.y1, kr = d1x * d2y - d1y * d2x;
    var n1 = Math.hypot(d1x, d1y) || 1, n2 = Math.hypot(d2x, d2y) || 1;
    if(Math.abs(kr) / (n1 * n2) < 0.01){ var M = { x: (a.x1 + a.x2) / 2, y: (a.y1 + a.y2) / 2 }; return laenge(M, bemLotfuss(M, b), 1); }
    var tt = ((b.x1 - a.x1) * d2y - (b.y1 - a.y1) * d2x) / kr, V = { x: a.x1 + tt * d1x, y: a.y1 + tt * d1y };
    var u1 = { x: d1x / n1, y: d1y / n1 }, u2 = { x: d2x / n2, y: d2y / n2 };
    var ende = function(l, u, s){   // Streckenende auf der gewünschten Seite des Scheitels (sonst das andere, Strahl gespiegelt)
      var E = [{ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }], pr = E.map(function(q){ return ((q.x - V.x) * u.x + (q.y - V.y) * u.y) * s; });
      var i = pr[0] >= pr[1] ? 0 : 1;
      if(pr[i] > 0.5) return { E: E[i], f: 0, arm: pr[i] };
      return { E: E[1 - i], f: 1, arm: 0 };
    };
    var s1, s2;
    if(c){ var cx = c.x - V.x, cy = c.y - V.y, det = u1.x * u2.y - u1.y * u2.x;
      s1 = (cx * u2.y - cy * u2.x) / det >= 0 ? 1 : -1; s2 = (u1.x * cy - u1.y * cx) / det >= 0 ? 1 : -1; }
    else {   // Standard: das Feld, in dem die Strecken liegen
      var mA = { x: (a.x1 + a.x2) / 2 - V.x, y: (a.y1 + a.y2) / 2 - V.y }, mB = { x: (b.x1 + b.x2) / 2 - V.x, y: (b.y1 + b.y2) / 2 - V.y };
      s1 = mA.x * u1.x + mA.y * u1.y >= 0 ? 1 : -1; s2 = mB.x * u2.x + mB.y * u2.y >= 0 ? 1 : -1; }
    var e1 = ende(a, u1, s1), e2 = ende(b, u2, s2);
    var d = { t: "w", x1: e1.E.x, y1: e1.E.y, sx: V.x, sy: V.y, x2: e2.E.x, y2: e2.E.y };
    if(e1.f) d.f1 = 1; if(e2.f) d.f2 = 1;
    if(c) d.r = Math.max(10 * k, dist(c, V));
    var echt = S.pts.some(function(q){ return gleichP(q, V); });
    if(d.f1 || d.f2 || !echt) d.fest = 1;   // Ändern per Zahl nur bei echtem Scheitelpunkt ohne gespiegelte Schenkel
    return d;
  }
  // Ecke unter dem Finger: Scheitel V (Endpunkt von mind. 2 Strecken) in der Nähe, Tipp liegt im (kleineren) Winkel zwischen zwei Strecken
  function eckWinkel(p){
    var best = null, bd = 30 / ppm() + 12;
    var enden = [];
    S.lines.forEach(function(l){ enden.push({ v: { x: l.x1, y: l.y1 }, o: { x: l.x2, y: l.y2 } }, { v: { x: l.x2, y: l.y2 }, o: { x: l.x1, y: l.y1 } }); });
    var gleich = function(a, b){ return Math.abs(a.x - b.x) < 0.01 && Math.abs(a.y - b.y) < 0.01; };
    var winkel = function(a){ return Math.atan2(a.y, a.x); };
    var gesehen = [];
    enden.forEach(function(e){
      if(gesehen.some(function(g){ return gleich(g, e.v); })) return; gesehen.push(e.v);
      var dv = dist(p, e.v); if(dv > bd || dv < 1e-6) return;
      var arme = enden.filter(function(x){ return gleich(x.v, e.v) && dist(x.o, e.v) > 0.5; });
      if(arme.length < 2) return;
      var tp = winkel({ x: p.x - e.v.x, y: p.y - e.v.y });
      for(var i = 0; i < arme.length; i++) for(var j = i + 1; j < arme.length; j++){
        var a1 = winkel({ x: arme[i].o.x - e.v.x, y: arme[i].o.y - e.v.y }), a2 = winkel({ x: arme[j].o.x - e.v.x, y: arme[j].o.y - e.v.y });
        var w = a2 - a1; while(w > Math.PI) w -= 2 * Math.PI; while(w <= -Math.PI) w += 2 * Math.PI;
        if(Math.abs(w) < 0.02 || Math.abs(Math.abs(w) - Math.PI) < 0.02) continue;
        var u = tp - a1; while(u > Math.PI) u -= 2 * Math.PI; while(u <= -Math.PI) u += 2 * Math.PI;
        var drin = w > 0 ? (u > 0 && u < w) : (u < 0 && u > w);
        if(drin && (!best || dv < best.d || (Math.abs(dv - best.d) < 1e-6 && Math.abs(w) < best.w))) best = { d: dv, w: Math.abs(w), v: e.v, a: arme[i].o, b: arme[j].o };
      }
    });
    return best;
  }
  function bemMitte(d){
    if(d.t === "l"){ var dx = d.x2 - d.x1, dy = d.y2 - d.y1, L = Math.hypot(dx, dy) || 1, o = d.o || 0; return { x: (d.x1 + d.x2) / 2 + dy / L * o, y: (d.y1 + d.y2) / 2 - dx / L * o }; }
    var a1 = Math.atan2(d.y1 - d.sy, d.x1 - d.sx) + (d.f1 ? Math.PI : 0), a2 = Math.atan2(d.y2 - d.sy, d.x2 - d.sx) + (d.f2 ? Math.PI : 0), w = a2 - a1;
    while(w > Math.PI) w -= 2 * Math.PI; while(w <= -Math.PI) w += 2 * Math.PI;
    var R = d.r || 30 / ppm(); return { x: d.sx + R * Math.cos(a1 + w / 2), y: d.sy + R * Math.sin(a1 + w / 2) };
  }
  // Werkzeug-Vorschau (Zirkel, Lineal-Linie, Geodreieck, neue Werkzeuge)
  // Zirkel als Bild: c = Einstich (Nadel), m = Mine, h = Gelenk, n = Richtung „oben“ (Einheitsvektor), k = 1 Bildschirm-Pixel
  function zirkelBild(c, m, h, n, k){
    var g = el("g", { "class": "zirkelbild" });
    var keil = function(a, b, w1, w2, cls){ // Trapez von a (Breite w1) nach b (Breite w2)
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
      return el("path", { d: "M" + (a.x + px * w1 / 2) + " " + (a.y + py * w1 / 2) + "L" + (b.x + px * w2 / 2) + " " + (b.y + py * w2 / 2) + "L" + (b.x - px * w2 / 2) + " " + (b.y - py * w2 / 2) + "L" + (a.x - px * w1 / 2) + " " + (a.y - py * w1 / 2) + "Z", "class": cls });
    };
    var auf = function(a, b, f){ return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; };
    // Nadel-Schenkel: Metall, unten feine Nadel
    var n1 = auf(h, c, 0.86);
    g.appendChild(keil(h, n1, 9 * k, 6 * k, "zk-metall"));
    g.appendChild(keil(n1, auf(h, c, 0.9), 6 * k, 4.5 * k, "zk-dunkel"));
    g.appendChild(keil(auf(h, c, 0.9), c, 2 * k, 0.6 * k, "zk-nadel"));
    // Bleistift-Schenkel: Metall, Halteklammer, gelber Stift, Holzkegel, Mine
    var p1 = auf(h, m, 0.55), p2 = auf(h, m, 0.62), p3 = auf(h, m, 0.86), p4 = auf(h, m, 0.96);
    g.appendChild(keil(h, p1, 9 * k, 7 * k, "zk-metall"));
    g.appendChild(keil(auf(h, m, 0.45), p3, 10 * k, 10 * k, "zk-stift"));
    g.appendChild(keil(p1, p2, 12 * k, 12 * k, "zk-dunkel"));
    g.appendChild(keil(p3, p4, 10 * k, 3 * k, "zk-holz"));
    g.appendChild(keil(p4, m, 3 * k, 0.8 * k, "zk-mine"));
    // Griff oben und Gelenk
    var gr = { x: h.x + n.x * 22 * k, y: h.y + n.y * 22 * k };
    g.appendChild(keil(h, gr, 9 * k, 7 * k, "zk-griff"));
    for(var i = 1; i <= 3; i++){ var a = auf(h, gr, 0.3 + i * 0.17), qx = -n.y * 3.2 * k, qy = n.x * 3.2 * k;
      g.appendChild(el("line", { x1: a.x - qx, y1: a.y - qy, x2: a.x + qx, y2: a.y + qy, "class": "zk-rille", "stroke-width": 1.2 * k })); }
    g.appendChild(el("circle", { cx: h.x, cy: h.y, r: 7.5 * k, "class": "zk-gelenk" }));
    g.appendChild(el("circle", { cx: h.x, cy: h.y, r: 2.6 * k, "class": "zk-schraube" }));
    return g;
  }
  function vorschau(){
    var k = 1 / ppm();
    if(tmp.info){
      [tmp.info.ref, tmp.info.gleich].forEach(function(l){ if(l) svg.appendChild(el("line", { x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, "class": "ref", "vector-effect": "non-scaling-stroke" })); });
      if(tmp.info.refA) svg.appendChild(bogenEl(tmp.info.refA, "ref"));
      if(tmp.info.durch){ var dq = tmp.info.durch; svg.appendChild(el("circle", { cx: dq.x, cy: dq.y, r: 11 * k, "class": "fang durch", "vector-effect": "non-scaling-stroke" })); }
      var ip = tmp.infoPos || tmp.b || tmp.cur || tmp.stift;
      if(ip && tmp.info.sym) svg.appendChild(text(ip.x + 14 * k, ip.y + 26 * k, tmp.info.sym, "sym", 18));
    }
    if(tool === "kreis" && tmp.c){
      var rk = feldWert() ? feldWert() * 10 : (tmp.rFix || (tmp.stift ? dist(tmp.c, tmp.stift) : 0));
      if(rk > 0){
        var wk = tmp.stift ? Math.atan2(tmp.stift.y - tmp.c.y, tmp.stift.x - tmp.c.x) : -Math.PI / 4;
        svg.appendChild(el("circle", { cx: tmp.c.x, cy: tmp.c.y, r: rk, "class": "bogen vor", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(el("line", { x1: tmp.c.x, y1: tmp.c.y, x2: tmp.c.x + rk * Math.cos(wk), y2: tmp.c.y + rk * Math.sin(wk), "class": "strecke vor", "vector-effect": "non-scaling-stroke" }));
        svg.appendChild(text(tmp.c.x + rk / 2 * Math.cos(wk) + 8 * k, tmp.c.y + rk / 2 * Math.sin(wk) - 8 * k, "r = " + cm(rk) + " cm", "live", 15));
      }
      svg.appendChild(el("circle", { cx: tmp.c.x, cy: tmp.c.y, r: 3 * k, "class": "einstich" }));
      if(tmp.konz) svg.appendChild(text(tmp.c.x - 22 * k, tmp.c.y - 10 * k, "◎", "sym", 18));
    }
    if(tool === "rechteck" && tmp.a && tmp.b){
      var a = tmp.a, b = tmp.b;
      svg.appendChild(el("polygon", { points: [a.x, a.y, b.x, a.y, b.x, b.y, a.x, b.y].join(" "), "class": "strecke vor flaeche", "vector-effect": "non-scaling-stroke" }));
      svg.appendChild(text(Math.min(a.x, b.x), Math.min(a.y, b.y) - 8 * k, cm(Math.abs(b.x - a.x)) + " × " + cm(Math.abs(b.y - a.y)) + " cm", "live", 15));
    }
    if(tool === "vieleck" && tmp.poly && tmp.poly.length && tmp.cur){
      var lp = tmp.poly[tmp.poly.length - 1];
      svg.appendChild(el("line", { x1: lp.x, y1: lp.y, x2: tmp.cur.x, y2: tmp.cur.y, "class": "strecke vor", "vector-effect": "non-scaling-stroke" }));
      svg.appendChild(text((lp.x + tmp.cur.x) / 2, (lp.y + tmp.cur.y) / 2 - 10 * k, cm(dist(lp, tmp.cur)) + " cm", "live", 15));
      if(tmp.poly.length >= 3) svg.appendChild(el("circle", { cx: tmp.poly[0].x, cy: tmp.poly[0].y, r: 10 * k, "class": "fang", "vector-effect": "non-scaling-stroke" }));
    }
    if(tool === "kopieren" && tmp.kop){
      svg.appendChild(el("polygon", { points: tmp.kop.P.map(function(q){ return (q.x + tmp.kop.dx) + "," + (q.y + tmp.kop.dy); }).join(" "), "class": "kopie", "vector-effect": "non-scaling-stroke" }));
    }
    if(tmp.rahmen){
      var ra = tmp.rahmen.a, rb = tmp.rahmen.b;
      svg.appendChild(el("rect", { x: Math.min(ra.x, rb.x), y: Math.min(ra.y, rb.y), width: Math.abs(rb.x - ra.x), height: Math.abs(rb.y - ra.y), "class": rb.x < ra.x ? "rahmen kreuz" : "rahmen", "vector-effect": "non-scaling-stroke" }));
    }
    if((tool === "lot" || tool === "parallele") && tmp.l){
      var tl0 = tmp.l;
      svg.appendChild(el("line", { x1: tl0.x1, y1: tl0.y1, x2: tl0.x2, y2: tl0.y2, "class": "ref", "vector-effect": "non-scaling-stroke" }));
      if(tmp.cur){
        var ddx = tl0.x2 - tl0.x1, ddy = tl0.y2 - tl0.y1, dn = Math.hypot(ddx, ddy) || 1; if(tool === "lot"){ var sw = ddx; ddx = -ddy; ddy = sw; }
        svg.appendChild(el("line", { x1: tmp.cur.x - ddx / dn * 80, y1: tmp.cur.y - ddy / dn * 80, x2: tmp.cur.x + ddx / dn * 80, y2: tmp.cur.y + ddy / dn * 80, "class": "strecke hilf vor", "vector-effect": "non-scaling-stroke" }));
      }
    }
    if(tool === "bemassung" && tmp.bs && tmp.bs.length){
      tmp.bs.forEach(function(e){ if(e.k === "l") svg.appendChild(el("line", { x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2, "class": "ref", "vector-effect": "non-scaling-stroke" }));
        else svg.appendChild(el("circle", { cx: e.x, cy: e.y, r: 8 * k, "class": "fang", "vector-effect": "non-scaling-stroke" })); });
      var bv = bemAus(tmp.bs, tmp.cur); if(bv) zeichneBem(bv, true);
    }
    if(tmp.m && tmp.m.length) tmp.m.forEach(function(q){ svg.appendChild(el("circle", { cx: q.x, cy: q.y, r: 8 * k, "class": "fang", "vector-effect": "non-scaling-stroke" })); });
    if(tmp.fang) svg.appendChild(el("circle", { cx: tmp.fang.x, cy: tmp.fang.y, r: 9 * k, "class": "fang", "vector-effect": "non-scaling-stroke" }));
    var gf = (tmp.fang && tmp.fang.grad != null) ? tmp.fang : (tmp.bf && tmp.bf.grad != null ? tmp.bf : null);
    if(gf){ svg.appendChild(el("line", { x1: GD.x, y1: GD.y, x2: gf.x, y2: gf.y, "class": "gradstrahl", "vector-effect": "non-scaling-stroke" })); svg.appendChild(text(gf.x + 12 * k, gf.y - 12 * k, gf.grad + "° / " + (180 - gf.grad) + "°", "sym", 17)); }
    // 17.12.2026: Element unter der Maus hervorheben (Messen, Bemaßen, Radieren, Auswählen, Trimmen, Kopieren)
    if(tmp.hovT){ var hv = tmp.hovT;
      if(hv[0] === "lines" && S.lines[hv[1]]){ var hl = S.lines[hv[1]]; svg.appendChild(el("line", { x1: hl.x1, y1: hl.y1, x2: hl.x2, y2: hl.y2, "class": "hov" + (tool === "radieren" ? " weg" : ""), "vector-effect": "non-scaling-stroke" })); }
      else if(hv[0] === "arcs" && S.arcs[hv[1]]) svg.appendChild(bogenEl(S.arcs[hv[1]], "hov" + (tool === "radieren" ? " weg" : "")));
      else if(hv[0] === "pts" && S.pts[hv[1]]) svg.appendChild(el("circle", { cx: S.pts[hv[1]].x, cy: S.pts[hv[1]].y, r: 10 * k, "class": "hov punkt" + (tool === "radieren" ? " weg" : ""), "vector-effect": "non-scaling-stroke" }));
    }
    if(tool === "lineal" && tmp.kette){
      if(!tmp.a && tmp.hov) svg.appendChild(el("line", { x1: tmp.kette.x, y1: tmp.kette.y, x2: tmp.hov.x, y2: tmp.hov.y, "class": "strecke vor", "vector-effect": "non-scaling-stroke" }));
      svg.appendChild(el("circle", { cx: tmp.kette.x, cy: tmp.kette.y, r: 4 * k, "class": "einstich" }));
      if(tmp.start && tmp.start.n >= 2) svg.appendChild(el("circle", { cx: tmp.start.x, cy: tmp.start.y, r: 10 * k, "class": "fang", "vector-effect": "non-scaling-stroke" }));
    }
    if(tool === "lineal" && tmp.a && tmp.b){
      svg.appendChild(el("line", { x1: tmp.a.x, y1: tmp.a.y, x2: tmp.b.x, y2: tmp.b.y, "class": "strecke vor", "vector-effect": "non-scaling-stroke" }));
      svg.appendChild(text((tmp.a.x + tmp.b.x) / 2, (tmp.a.y + tmp.b.y) / 2 - 10 * k, cm(dist(tmp.a, tmp.b)) + " cm", "live", 16));
    }
    if(tool === "zirkel" && tmp.c){
      var c = tmp.c, r = tmp.r || tmp.rFix || (tmp.stift ? dist(c, tmp.stift) : 0);
      if(r > 0){
        svg.appendChild(el("circle", { cx: c.x, cy: c.y, r: r, "class": "hilfskreis", "vector-effect": "non-scaling-stroke" }));
        if(tmp.bogen) svg.appendChild(bogenEl({ cx: c.x, cy: c.y, r: r, a0: tmp.bogen.a0, a1: tmp.bogen.a1 }, "bogen vor"));
        // Zirkel: zwei Schenkel mit Gelenk
        var w = tmp.bogen ? tmp.bogen.a1 : (tmp.stift ? Math.atan2(tmp.stift.y - c.y, tmp.stift.x - c.x) : -Math.PI / 4);
        var sx = c.x + r * Math.cos(w), sy = c.y + r * Math.sin(w);
        // 🆕 01.12.2026: echter Zirkel (Griff, Gelenk, Nadel-Schenkel, Bleistift-Schenkel) statt zweier Striche
        var Lg = Math.max(r * 0.8, 95 * k), hoehe = Math.sqrt(Math.max(Lg * Lg - r * r / 4, (30 * k) * (30 * k)));
        var nxz = -Math.sin(w), nyz = Math.cos(w); if(nyz > 0 || (nyz === 0 && nxz > 0)){ nxz = -nxz; nyz = -nyz; } // Gelenk nach oben
        var hx = (c.x + sx) / 2 + nxz * hoehe, hy = (c.y + sy) / 2 + nyz * hoehe;
        svg.appendChild(zirkelBild(c, { x: sx, y: sy }, { x: hx, y: hy }, { x: nxz, y: nyz }, k));
        svg.appendChild(text(hx + 14 * k, hy - 10 * k, "r = " + cm(r) + " cm", "live", 15));
      }
      svg.appendChild(el("circle", { cx: c.x, cy: c.y, r: 3 * k, "class": "einstich" }));
    }
    if(tool === "geo" && tmp.s){
      var s = tmp.s;
      if(tmp.basis){
        var b0 = Math.atan2(tmp.basis.y - s.y, tmp.basis.x - s.x), R = 25 * k;
        svg.appendChild(el("path", { d: "M" + (s.x + 60 * k * Math.cos(b0)) + " " + (s.y + 60 * k * Math.sin(b0)) + "L" + s.x + " " + s.y, "class": "basis", "vector-effect": "non-scaling-stroke" }));
        if(tmp.w != null){
          var e = b0 + tmp.w, L = Math.max(view.w, view.h);
          svg.appendChild(el("line", { x1: s.x, y1: s.y, x2: s.x + L * Math.cos(e), y2: s.y + L * Math.sin(e), "class": "strecke vor", "vector-effect": "non-scaling-stroke" }));
          var lg = Math.abs(tmp.w) > Math.PI ? 1 : 0, sw = tmp.w > 0 ? 1 : 0;
          svg.appendChild(el("path", { d: "M" + (s.x + R * Math.cos(b0)) + " " + (s.y + R * Math.sin(b0)) + "A" + R + " " + R + " 0 " + lg + " " + sw + " " + (s.x + R * Math.cos(e)) + " " + (s.y + R * Math.sin(e)), "class": "winkelbogen", "vector-effect": "non-scaling-stroke" }));
          svg.appendChild(text(s.x + (R + 18 * k) * Math.cos(b0 + tmp.w / 2), s.y + (R + 18 * k) * Math.sin(b0 + tmp.w / 2), grad(Math.abs(tmp.w)) + "°", "live" + (tmp.wRund ? " rund" : ""), 16));
        }
        // Geodreieck-Andeutung: Halbkreis um den Scheitel
        svg.appendChild(el("circle", { cx: s.x, cy: s.y, r: 70 * k, "class": "geo", "vector-effect": "non-scaling-stroke" }));
      }
    }
    if(tool === "messen" && tmp.m && tmp.m.length) tmp.m.forEach(function(p){ svg.appendChild(el("circle", { cx: p.x, cy: p.y, r: 8 * k, "class": "fang", "vector-effect": "non-scaling-stroke" })); });
  }

  // ---------- Eingabe ----------
  function feldWert(){ var v = parseFloat(String(document.getElementById("feld").value).replace(",", ".")); return isFinite(v) && v > 0 ? v : null; }
  var zeiger = {}, pinch = null, drag = false;
  svg.addEventListener("pointerdown", function(ev){
    svg.setPointerCapture(ev.pointerId);
    zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
    var ids = Object.keys(zeiger);
    if(ids.length === 2){ // Zwei Finger: zoomen/verschieben, laufende Aktion abbrechen
      abbrechen();
      var a = zeiger[ids[0]], b = zeiger[ids[1]];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), m: welt({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }), v: Object.assign({}, view) };
      return;
    }
    if(ids.length > 2) return;
    drag = true;
    var pw = welt(ev), gg = gdGriff(pw);
    if(gg){ tmp.gd = { art: gg, ox: GD.x - pw.x, oy: GD.y - pw.y }; tmp.infoPos = null; return; }
    // 12.12.2026 (Wunsch Markus): Geodreieck auch in der Mitte und unten (an der Spitze) anfassen und verschieben –
    // nur ein schmaler Streifen an der Zeichenkante bleibt fürs Zeichnen am Lineal frei
    if(GD.on){ var gl = gdLokal(pw), rand = 14 / ppm(); if(gl.y > rand && gl.y < 80 && Math.abs(gl.x) <= 80 - gl.y){ tmp.gd = { art: "zieh", ox: GD.x - pw.x, oy: GD.y - pw.y }; tmp.infoPos = null; return; } }
    if(tool === "hand"){ tmp.pan = { cx: ev.clientX, cy: ev.clientY, v: Object.assign({}, view) }; return; }
    runter(welt(ev));
  });
  svg.addEventListener("pointermove", function(ev){
    if(!zeiger[ev.pointerId]) { if(ev.pointerType === "mouse") hover(welt(ev)); return; }
    zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
    var ids = Object.keys(zeiger);
    if(pinch && ids.length === 2){
      var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = svg.getBoundingClientRect();
      var f = d / (pinch.d || 1), nw = Math.max(30, Math.min(600, pinch.v.w / f)), mxp = (a.x + b.x) / 2 - r.left, myp = (a.y + b.y) / 2 - r.top;
      view.w = nw; view.h = nw * r.height / r.width;
      view.x = pinch.m.x - mxp / r.width * view.w; view.y = pinch.m.y - myp / r.height * view.h;
      setzeView(); zeichne(); return;
    }
    if(drag && tmp.gd){ gdZiehen(welt(ev)); return; }
    if(drag && tool === "hand" && tmp.pan){
      var rr = svg.getBoundingClientRect();
      view.x = tmp.pan.v.x - (ev.clientX - tmp.pan.cx) / rr.width * view.w;
      view.y = tmp.pan.v.y - (ev.clientY - tmp.pan.cy) / rr.height * view.h;
      setzeView(); zeichne(); return;
    }
    if(drag) bewegt(welt(ev));
  });
  function hoch(ev){
    delete zeiger[ev.pointerId];
    if(pinch){ if(!Object.keys(zeiger).length) pinch = null; return; }
    if(drag && tmp.gd){ drag = false; delete tmp.gd; tmp.info = null; tmp.infoPos = null; zeichne(); return; }
    if(drag){ drag = false; los(welt(ev)); }
  }
  svg.addEventListener("pointerup", hoch);
  svg.addEventListener("pointercancel", function(ev){ delete zeiger[ev.pointerId]; pinch = null; if(drag){ drag = false; abbrechen(); } });
  svg.addEventListener("wheel", function(ev){ ev.preventDefault(); var p = welt(ev); zoom(ev.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y); }, { passive: false });
  var HOVER_WZ = ["messen", "bemassung", "radieren", "auswahl", "trimmen", "kopieren"];
  function hoverTreffer(p){
    if(HOVER_WZ.indexOf(tool) < 0) return null;
    if(tool === "bemassung" || tool === "trimmen"){ var near = S.pts.some(function(q){ return dist(p, q) < 8 / ppm(); }); if(!near){ var li = linieBei(p); if(li >= 0) return ["lines", li]; } }
    var tr = treffer(p); return tr && (tr[0] === "lines" || tr[0] === "arcs" || tr[0] === "pts") ? tr : null;
  }
  function hover(p){
    var hvA = tmp.hovT, hvN = hoverTreffer(p); tmp.hovT = hvN;
    var hvW = String(hvA) !== String(hvN);
    if(tool === "hand" || tool === "radieren" || tool === "auswahl" || tool === "trimmen"){ if(hvW) zeichne(); return; } var f = fang(p);
    if(tool === "bemassung" && tmp.bs && tmp.bs.length){ tmp.cur = p; tmp.fang = f; zeichne(); return; }
    if(tool === "lineal" && tmp.kette && !tmp.a){ tmp.hov = f || p; tmp.fang = f; zeichne(); return; } var alt = tmp.fang; tmp.fang = f; if(hvW || (alt && !f) || f && (!alt || alt.x !== f.x || alt.y !== f.y)) zeichne(); }

  function abbrechen(){ drag = false; delete tmp.gd; tmp.info = null; if(tool === "auswahl"){ if(tmp.zieh && tmp.zieh.moved){ var aw = auswahl; S = JSON.parse(tmp.zieh.orig); hist.pop(); auswahl = aw; schnitteAlt = true; } tmp = {}; } else if(KONSTR.indexOf(tool) >= 0 || tool === "trimmen"){ tmp = {}; step = 0; } else if(tool === "lineal"){ tmp = tmp.kette ? { kette: tmp.kette, start: tmp.start } : {}; } else if(tool === "kreis" || tool === "rechteck" || tool === "kopieren"){ tmp = {}; if(tool === "kreis") step = 0; } else if(tool === "vieleck") tmp.cur = null; else if(tool === "zirkel"){ if(tmp.bogen) tmp.bogen = null; else if(!tmp.r){ tmp = {}; step = 0; } } else if(tool === "hand" || tool === "bemassung") tmp = {}; zeichne(); hinweis(); }
  function reset(){ tmp = {}; step = 0; }

  function runter(p){
    var f = fang(p);
    if(tool === "radieren"){ tmp = { rad: p, radSpur: [p] }; radiere(p, true); return; }
    if(tool === "auswahl" && auswahlZahl() && drehGriffTreffer(p)){ auswahlDrehenStart(p); return; }
    if((tool === "auswahl" || tool === "bemassung" || tool === "messen") && !(tmp.m && tmp.m.length) && !(tmp.bs && tmp.bs.length)){
      var nz = nameTreffer(p); if(nz){ tmp = { nameTap: nz, start: p }; return; }
      var mz = massTreffer(p, true); if(mz){ tmp = { massTap: mz, start: p }; return; }
    }
    if(tool === "lineal"){
      if(tmp.kette){ // Linie ohne Absetzen: neues Stück beginnt am letzten Endpunkt
        var ke = tmp.kette, ks = tmp.start;
        tmp = { a: { x: ke.x, y: ke.y }, af: { x: ke.x, y: ke.y, pid: ke.pid }, b: f || p, bf: f, kette: ke, start: ks };
        bewegt(p); return;
      }
      if(GD.on && kanteAbstand(p) < 16 / ppm()){ var kp = kantePunkt(p); tmp = { a: kp.p, af: kp.f, b: kp.p, kante: true }; zeichne(); return; }
      tmp = { a: f || p, af: f, b: f || p }; zeichne(); return;
    }
    if(tool === "kreis"){
      var kz = f ? S.arcs.filter(function(a){ return Math.abs(a.cx - f.x) < 0.01 && Math.abs(a.cy - f.y) < 0.01; })[0] : null;
      tmp = { c: f || p, cf: f, stift: null, konz: kz }; step = 1; zeichne(); hinweis(); return;
    }
    if(tool === "rechteck"){ tmp = { a: f || p, af: f, b: f || p }; zeichne(); return; }
    if(tool === "auswahl"){
      var tr = treffer(p);
      var schonMarkiert = !!(tr && tr[0] === "pts" && imAuswahl(tr) && auswahlZahl() === 1);
      if(tr && tr[0] === "pts" && !imAuswahl(tr)) auswahl = auswahlAus(tr); // Punkt direkt ziehen (Zugmodus)
      if(auswahlZahl() && imAuswahl(tr)){ tmp = { zieh: { start: p, orig: JSON.stringify(S), p0: tr[0] === "pts" ? { x: S.pts[tr[1]].x, y: S.pts[tr[1]].y } : null, moved: false, pid: schonMarkiert ? S.pts[tr[1]].id : null } }; zeichne(); return; }
      if(!tr){ // in ein Dreieck getippt → ganzes Dreieck wählen (und gleich verschiebbar)
        var Dd = dreiecke();
        for(var di = Dd.length - 1; di >= 0; di--) if(inDreieck(p, Dd[di].P)){
          auswahl = dreieckAuswahl(Dd[di].P);
          tmp = { zieh: { start: p, orig: JSON.stringify(S), p0: null, moved: false } }; zeichne(); hinweis(); return;
        }
      }
      tmp = { rahmen: { a: p, b: p } }; return;
    }
    if((tool === "lot" || tool === "parallele") && step === 1){ tmp.cur = f ? { x: f.x, y: f.y } : p; zeichne(); return; }
    if(tool === "vieleck"){ tmp.poly = tmp.poly || []; tmp.cur = vieleckPunkt(p); zeichne(); return; }
    if(tool === "kopieren"){
      var D = dreiecke(), d = null;
      for(var i = D.length - 1; i >= 0; i--) if(inDreieck(p, D[i].P)){ d = D[i]; break; }
      if(!d){ tmp = {}; hinweis("hKopieNix"); return; }
      tmp = { kop: { P: d.P.map(function(q){ return { x: q.x, y: q.y }; }), start: p, dx: 0, dy: 0 } }; zeichne(); return;
    }
    if(tool === "zirkel"){
      if(step === 2 && tmp.c && tmp.r){ var w = Math.atan2(p.y - tmp.c.y, p.x - tmp.c.x); tmp.bogen = { a0: w, a1: w, last: w }; zeichne(); return; }
      tmp = { c: f || p, cf: f, stift: null }; step = 1; zeichne(); hinweis(); return;
    }
    if(tool === "geo"){
      if(step === 2 && tmp.s && tmp.basis){ geoWinkel(p); zeichne(); return; }
      tmp.fang = f; zeichne(); return;
    }
    tmp.fang = f; zeichne();
  }
  function bewegt(p){
    var f;
    if(tmp.massTap){ massZiehen(p); return; }
    if(tmp.nameTap) return;
    if(tool === "radieren" && tmp.rad){ var sp = tmp.rad, schritte = Math.max(1, Math.ceil(dist(sp, p) * ppm() / 6));
      for(var si = 1; si <= schritte; si++) radiere({ x: sp.x + (p.x - sp.x) * si / schritte, y: sp.y + (p.y - sp.y) * si / schritte }, true);
      tmp.rad = p; tmp.radSpur = (tmp.radSpur || []).concat([p]).slice(-30); tmp.radBewegt = true; zeichne(); return; }
    if(tool === "auswahl" && tmp.dreh){ auswahlDrehenZiehen(p); return; }
    if(tool === "lineal" && tmp.a){
      var L = feldWert(), r;
      tmp.info = null;
      if(tmp.kante){
        if(L){ var q0 = gdLokal(tmp.a).x, q1 = gdLokal(p).x, sg = q1 >= q0 ? 1 : -1; tmp.b = { x: tmp.a.x + sg * L * 10 * Math.cos(GD.w), y: tmp.a.y + sg * L * 10 * Math.sin(GD.w) }; tmp.bf = null; }
        else { var kp = kantePunkt(p); tmp.b = kp.p; tmp.bf = kp.f; }
      }
      else if(L){ r = richtungsFang(tmp.a, p, L * 10); tmp.b = r.p; tmp.bf = null; tmp.info = r.info; }
      else { f = fang(p); if(f){ tmp.b = f; tmp.bf = f; } else { r = richtungsFang(tmp.a, p); tmp.b = r.p; tmp.bf = null; tmp.info = r.info; } }
      zeichne(); return;
    }
    if(tool === "kreis" && step === 1 && tmp.c){
      tmp.info = null; tmp.rFix = null;
      if(!feldWert()){
        f = fang(p); if(f && f.x === tmp.c.x && f.y === tmp.c.y) f = null; tmp.stift = f || p;
        if(!f){ var rs = radFang(tmp.c, dist(tmp.c, p)); if(rs){ tmp.rFix = rs.r; tmp.info = { sym: "⌒", ref: rs.ref, refA: rs.refA }; } }
      } else tmp.stift = p;
      zeichne(); return;
    }
    if(tool === "rechteck" && tmp.a){
      var wh = feldZwei();
      if(wh){ tmp.b = { x: tmp.a.x + (p.x >= tmp.a.x ? 1 : -1) * wh[0] * 10, y: tmp.a.y + (p.y >= tmp.a.y ? 1 : -1) * wh[1] * 10 }; tmp.bf = null; }
      else { f = fang(p); tmp.b = f || p; tmp.bf = f; }
      zeichne(); return;
    }
    if(tool === "vieleck" && tmp.poly){ tmp.cur = vieleckPunkt(p); zeichne(); return; }
    if(tool === "auswahl"){
      if(tmp.zieh){
        var zx = p.x - tmp.zieh.start.x, zy = p.y - tmp.zieh.start.y;
        if(!tmp.zieh.moved){ if(Math.hypot(zx, zy) * ppm() < 4) return; var aw = auswahl; merke(); auswahl = aw; tmp.zieh.moved = true; }
        if(tmp.zieh.p0 && raster){ zx = Math.round((tmp.zieh.p0.x + zx) / 5) * 5 - tmp.zieh.p0.x; zy = Math.round((tmp.zieh.p0.y + zy) / 5) * 5 - tmp.zieh.p0.y; }
        verschiebeAuswahl(tmp.zieh.orig, zx, zy); zeichne(); return;
      }
      if(tmp.rahmen){ tmp.rahmen.b = p; zeichne(); return; }
      return;
    }
    if((tool === "lot" || tool === "parallele") && step === 1){ f = fang(p); tmp.cur = f ? { x: f.x, y: f.y } : p; zeichne(); return; }
    if(tool === "kopieren" && tmp.kop){
      var dx = p.x - tmp.kop.start.x, dy = p.y - tmp.kop.start.y, tol = 18 / ppm(), best = null;
      tmp.kop.P.forEach(function(v){ S.pts.forEach(function(q){ var dd = Math.hypot(v.x + dx - q.x, v.y + dy - q.y); if(dd < tol){ tol = dd; best = { dx: q.x - v.x, dy: q.y - v.y }; } }); });
      if(best){ dx = best.dx; dy = best.dy; }
      tmp.kop.dx = dx; tmp.kop.dy = dy; zeichne(); return;
    }
    if(tool === "zirkel"){
      if(tmp.bogen){
        var w2 = Math.atan2(p.y - tmp.c.y, p.x - tmp.c.x), d = w2 - tmp.bogen.last;
        if(d > Math.PI) d -= 2 * Math.PI; if(d < -Math.PI) d += 2 * Math.PI;
        tmp.bogen.a1 += d; tmp.bogen.last = w2;
        if(tmp.bogen.a1 - tmp.bogen.a0 > 2 * Math.PI) tmp.bogen.a1 = tmp.bogen.a0 + 2 * Math.PI;
        if(tmp.bogen.a0 - tmp.bogen.a1 > 2 * Math.PI) tmp.bogen.a1 = tmp.bogen.a0 - 2 * Math.PI;
        zeichne(); return;
      }
      if(step === 1 && tmp.c && !feldWert()){
        f = fang(p); if(f && f.x === tmp.c.x && f.y === tmp.c.y) f = null; tmp.stift = f || p; tmp.rFix = null; tmp.info = null;
        if(!f){ var rz = radFang(tmp.c, dist(tmp.c, p)); if(rz){ tmp.rFix = rz.r; tmp.info = { sym: "⌒", ref: rz.ref, refA: rz.refA }; } }
        zeichne(); return;
      }
    }
    if(tool === "geo" && step === 2){ geoWinkel(p); zeichne(); return; }
    if(tool !== "hand"){ tmp.fang = fang(p); zeichne(); }
  }
  function geoWinkel(p){
    var b0 = Math.atan2(tmp.basis.y - tmp.s.y, tmp.basis.x - tmp.s.x), wf = Math.atan2(p.y - tmp.s.y, p.x - tmp.s.x), d = wf - b0;
    while(d > Math.PI) d -= 2 * Math.PI; while(d <= -Math.PI) d += 2 * Math.PI;
    var A = feldWert();
    // 17.12.2026 (Wunsch Markus): Gradfang wie am Geodreieck – ganze Grad, und runde Werte ziehen stärker an
    // (15°-Schritte wie 30°, 45°, 60°, 90° auf ±2,5°, 5°-Schritte auf ±1,2°), damit man sie mit der Maus sicher trifft
    var g = d * 180 / Math.PI, ag = Math.abs(g), sg = g < 0 ? -1 : 1, r15 = Math.round(ag / 15) * 15, r5 = Math.round(ag / 5) * 5;
    var gg = Math.abs(ag - r15) <= 2.5 ? r15 : Math.abs(ag - r5) <= 1.2 ? r5 : Math.round(ag);
    tmp.wRund = !A && gg % 5 === 0;
    tmp.w = A ? sg * Math.min(A, 180) * Math.PI / 180 : sg * gg * Math.PI / 180;
  }
  function los(p){
    if(tmp.nameTap){ var nt = tmp.nameTap, ns = tmp.start; tmp = {};
      if(dist(p, ns) * ppm() < 8) nameOeffnen({ art: "p", id: nt.id, x: nt.x, y: nt.y, nm: (punkt(nt.id) || {}).n || "" });
      return; }
    if(tmp.massTap){ var mt = tmp.massTap, gez = tmp.massZug; tmp = {};
      if(gez){ fertig(); return; }
      if(mt.fest){ zeichne(); hinweis(); return; }
      massOeffnen(mt); return; }
    var f = fang(p);
    if(tool === "hand"){ tmp = {}; return; }
    if(tool === "punkt"){
      tmp.fang = null;
      if(f && f.pid) { zeichne(); return; }
      merke(); neuerPunkt(f ? f.x : p.x, f ? f.y : p.y); fertig(); return;
    }
    if(tool === "lineal" && tmp.a){
      var b = tmp.b, bf = tmp.bf, kt = tmp.kette, st = tmp.start, kante = tmp.kante;
      if(!b || dist(tmp.a, b) < 1){
        if(kt || kante){ tmp = {}; zeichne(); hinweis(); return; } // letzten Punkt noch mal angetippt → Linie fertig
        // nur angetippt: Startpunkt der Linie festlegen
        var aw0 = tmp.af && tmp.af.pid ? punkt(tmp.af.pid) : null;
        if(!aw0){ merke(); aw0 = sicherePunkt(tmp.af, tmp.a.x, tmp.a.y); speichern(); }
        tmp = { kette: { x: aw0.x, y: aw0.y, pid: aw0.id }, start: { x: aw0.x, y: aw0.y, pid: aw0.id, n: 0 } };
        zeichne(); hinweis(); return;
      }
      merke();
      // 17.12.2026 (Wunsch Markus): Linie verlängern – beginnt die neue Strecke am Ende einer vorhandenen und läuft in derselben Richtung weiter,
      // wird die vorhandene Strecke länger (statt eines zweiten Stücks); am Startpunkt entsteht kein neuer Punkt.
      var lang = null;
      S.lines.forEach(function(l){ if(lang || l.h) return;
        [[l.x1, l.y1, l.x2, l.y2, 1], [l.x2, l.y2, l.x1, l.y1, 2]].forEach(function(e){ if(lang) return;
          if(Math.hypot(e[0] - tmp.a.x, e[1] - tmp.a.y) > 0.01) return;
          var ox = e[0] - e[2], oy = e[1] - e[3], nx = b.x - e[0], ny = b.y - e[1], lo = Math.hypot(ox, oy), ln = Math.hypot(nx, ny);
          if(lo < 1e-6 || ln < 1e-6) return;
          if(Math.abs(ox * ny - oy * nx) / (lo * ln) < 0.003 && ox * nx + oy * ny > 0) lang = { l: l, ende: e[4] }; }); });
      var A = lang && !(tmp.af && tmp.af.pid) ? { x: tmp.a.x, y: tmp.a.y, id: tmp.af && tmp.af.pid } : sicherePunkt(tmp.af, tmp.a.x, tmp.a.y), B = sicherePunkt(bf, b.x, b.y);
      if(lang){ if(lang.ende === 1){ lang.l.x1 = B.x; lang.l.y1 = B.y; } else { lang.l.x2 = B.x; lang.l.y2 = B.y; } meldeMessung(t("verlaengert")); }
      else S.lines.push({ x1: A.x, y1: A.y, x2: B.x, y2: B.y });
      if(kante){ tmp = {}; fertig(); return; }
      if(!st) st = { x: A.x, y: A.y, pid: A.id, n: 0 };
      st.n++;
      if(st.n >= 2 && B.id === st.pid){ tmp = {}; fertig(); return; } // zurück am Start → geschlossen, fertig
      tmp = { kette: { x: B.x, y: B.y, pid: B.id }, start: st };
      fertig(); return;
    }
    if(tool === "zirkel"){
      if(tmp.bogen){
        var bg = tmp.bogen; tmp.bogen = null;
        if(Math.abs(bg.a1 - bg.a0) > 0.03){ merke(); S.arcs.push({ cx: tmp.c.x, cy: tmp.c.y, r: tmp.r, a0: bg.a0, a1: bg.a1 }); fertig(); return; }
        zeichne(); return;
      }
      if(step === 1 && tmp.c){
        var R = feldWert() ? feldWert() * 10 : (tmp.rFix || (tmp.stift ? dist(tmp.c, tmp.stift) : 0)); tmp.info = null;
        if(R < 1){ hinweis("hZ0"); zeichne(); return; }
        // Einstich als Punkt festhalten (sonst kann man später nicht messen/verbinden)
        if(!(tmp.cf && tmp.cf.pid)){ merke(); var c = sicherePunkt(tmp.cf, tmp.c.x, tmp.c.y); tmp.c = { x: c.x, y: c.y }; schnitteAlt = true; }
        tmp.r = R; tmp.rFix = null; step = 2; zeichne(); hinweis(); return;
      }
    }
    if(tool === "geo"){
      if(step === 0){ if(!f){ hinweis("hGeoPunkt"); return; } merke(); var s = sicherePunkt(f, p.x, p.y); tmp = { s: { x: s.x, y: s.y } }; step = 1; zeichne(); hinweis(); return; }
      if(step === 1){ if(!f || (f.x === tmp.s.x && f.y === tmp.s.y)){ hinweis("hGeoPunkt"); return; } tmp.basis = { x: f.x, y: f.y }; tmp.w = null; step = 2; zeichne(); hinweis(); return; }
      if(step === 2 && tmp.w != null && Math.abs(tmp.w) > 0.002){
        geoWinkel(p);
        var b0 = Math.atan2(tmp.basis.y - tmp.s.y, tmp.basis.x - tmp.s.x), e = b0 + tmp.w, L = 150;
        merke(); S.lines.push({ x1: tmp.s.x, y1: tmp.s.y, x2: tmp.s.x + L * Math.cos(e), y2: tmp.s.y + L * Math.sin(e), strahl: true });
        tmp = {}; step = 0; fertig(); return;
      }
    }
    if(tool === "messen"){
      if(!f){ return; }
      tmp.m = (tmp.m || []).concat([{ x: f.x, y: f.y, n: f.pid ? punkt(f.pid).n : "•" }]);
      if(tmp.m.length === 2) meldeMessung(t("messL", { p: tmp.m[0].n + tmp.m[1].n, v: cm(dist(tmp.m[0], tmp.m[1])) }));
      if(tmp.m.length === 3){ meldeMessung(t("messW", { p: tmp.m[0].n + tmp.m[1].n + tmp.m[2].n, v: zahl(winkelBei(tmp.m[0], tmp.m[1], tmp.m[2]) * 180 / Math.PI, 1) })); tmp.m = []; }
      zeichne(); return;
    }
    if(tool === "radieren"){ var gem = tmp.radGemerkt; tmp = {}; if(gem) fertig(); else zeichne(); return; }
    if(tool === "auswahl" && tmp.dreh){ var dm = tmp.dreh.moved; tmp = {}; if(dm) fertig(); else zeichne(); hinweis(); return; }
    if(tool === "trimmen"){ trimme(p); return; }
    if(KONSTR.indexOf(tool) >= 0){ tmp.fang = null; tmp.cur = null; konstruiere(p); return; }
    if(tool === "auswahl"){
      if(tmp.zieh){ var mv = tmp.zieh.moved, zp = tmp.zieh.pid; tmp = {}; if(mv) fertig(); else { zeichne(); hinweis();
        // 16.12.2026: markierten Punkt noch einmal antippen → Umbenennen / Löschen
        if(zp){ var nl = nameLabels.filter(function(n){ return n.id === zp; })[0], qz = punkt(zp); if(qz) nameOeffnen({ art: "p", id: zp, x: nl ? nl.x : qz.x, y: nl ? nl.y : qz.y, nm: qz.n }); } } return; }
      if(tmp.rahmen){
        var rr = tmp.rahmen; tmp = {};
        if(dist(rr.a, rr.b) * ppm() < 6){ var tq = treffer(p); auswahl = tq ? auswahlAus(tq) : null; }
        else auswahl = fensterWahl(rr.a, rr.b);
        if(!auswahlZahl()) auswahl = null;
        zeichne(); hinweis(); return;
      }
      return;
    }
    if(tool === "kreis" && tmp.c){
      var Rk = feldWert() ? feldWert() * 10 : (tmp.rFix || (tmp.stift ? dist(tmp.c, tmp.stift) : 0));
      if(Rk < 1){ tmp = {}; step = 0; zeichne(); hinweis(); return; }
      merke(); var M = sicherePunkt(tmp.cf, tmp.c.x, tmp.c.y);
      S.arcs.push({ cx: M.x, cy: M.y, r: Rk, a0: 0, a1: 2 * Math.PI }); tmp = {}; step = 0; fertig(); return;
    }
    if(tool === "rechteck" && tmp.a){
      var a = tmp.a, e = tmp.b, ef = tmp.bf, af = tmp.af; tmp = {};
      if(!e || Math.abs(e.x - a.x) < 1 || Math.abs(e.y - a.y) < 1){ zeichne(); return; }
      merke();
      var P1 = sicherePunkt(af, a.x, a.y), P2 = neuerPunkt(e.x, a.y), P3 = sicherePunkt(ef, e.x, e.y), P4 = neuerPunkt(a.x, e.y);
      [[P1, P2], [P2, P3], [P3, P4], [P4, P1]].forEach(function(s){ S.lines.push({ x1: s[0].x, y1: s[0].y, x2: s[1].x, y2: s[1].y }); });
      fertig(); return;
    }
    if(tool === "vieleck" && tmp.poly){
      var q = tmp.cur || vieleckPunkt(p), poly = tmp.poly; tmp.cur = null; tmp.info = null;
      if(poly.length >= 3 && q.f && q.f.pid === poly[0].pid){
        merke(); var l0 = poly[poly.length - 1]; S.lines.push({ x1: l0.x, y1: l0.y, x2: poly[0].x, y2: poly[0].y }); tmp = {}; fertig(); return;
      }
      var last = poly[poly.length - 1];
      if(last && dist(last, q) < 1){ zeichne(); return; }
      merke(); var P = sicherePunkt(q.f, q.x, q.y);
      if(last) S.lines.push({ x1: last.x, y1: last.y, x2: P.x, y2: P.y });
      poly.push({ x: P.x, y: P.y, pid: P.id }); fertig(); return;
    }
    if(tool === "bemassung"){
      // 16.12.2026 (Wunsch Markus: „Winkel GHI bemaßen gibt immer einen Abstand“, „wie in Onshape“): ein Werkzeug, das am
      // Angetippten erkennt, was gemessen wird – Strecke = Länge, zwei Punkte = Abstand, zwei Strecken = Winkel,
      // Punkt + Strecke = Abstand zur Geraden. Danach folgt das Maß dem Zeiger; ein Tipp an eine freie Stelle setzt es ab
      // (Seite und Abstand der Maßlinie bzw. welcher der Winkel und wie groß der Bogen). Tipp in eine Ecke = Winkel sofort.
      var ent = bemObjekt(p, f), sel = tmp.bs || [], schon = !!ent && sel.some(function(e){ return bemGleich(e, ent); });
      if(ent && !schon && sel.length === 2 && sel[0].k === "p" && sel[1].k === "p" && ent.k === "p"){   // dritter Punkt: Winkel P1 – Scheitel P2 – P3
        if(dist(sel[0], sel[1]) > 0.5 && dist(ent, sel[1]) > 0.5){ merke(); S.dims.push({ t: "w", x1: sel[0].x, y1: sel[0].y, sx: sel[1].x, sy: sel[1].y, x2: ent.x, y2: ent.y }); }
        tmp = {}; fertig(); return;
      }
      if(ent && !schon && sel.length < 2){ tmp.bs = sel.concat([ent]); zeichne(); hinweis(); return; }
      if(sel.length){   // absetzen: freie Stelle (oder ein schon gewähltes Objekt) bestimmt die Lage
        var dn = bemAus(sel, p);
        if(dn){ merke(); S.dims.push(dn); tmp = {}; fertig(); return; }
        tmp = {}; zeichne(); hinweis(); return;
      }
      if(!sel.length && !ent){ var ew = eckWinkel(p); if(ew){ merke(); S.dims.push({ t: "w", x1: ew.a.x, y1: ew.a.y, sx: ew.v.x, sy: ew.v.y, x2: ew.b.x, y2: ew.b.y }); tmp = {}; fertig(); return; } }
      zeichne(); hinweis(); return;
    }
    if(tool === "text"){
      var tx = String(document.getElementById("feld").value).trim();
      if(!tx){ hinweis("hTextLeer"); document.getElementById("feld").focus(); return; }
      merke(); S.texte.push({ x: p.x, y: p.y, s: tx }); fertig(); return;
    }
    if(tool === "kopieren" && tmp.kop){
      var kop = tmp.kop; tmp = {};
      var ddx = kop.dx, ddy = kop.dy;
      if(Math.hypot(ddx, ddy) < 1){ var xs = kop.P.map(function(v){ return v.x; }); ddx = Math.max.apply(null, xs) - Math.min.apply(null, xs) + 10; ddy = 0; }
      merke();
      var neu = [], pids = [], lis = [];
      kop.P.forEach(function(v){
        var x = v.x + ddx, y = v.y + ddy, alt = null;
        S.pts.forEach(function(q){ if(Math.hypot(q.x - x, q.y - y) < 0.01) alt = q; });
        if(alt) neu.push(alt); else { var np = neuerPunkt(x, y); neu.push(np); pids.push(np.id); }
      });
      [[0, 1], [1, 2], [2, 0]].forEach(function(s){ lis.push(S.lines.length); S.lines.push({ x1: neu[s[0]].x, y1: neu[s[0]].y, x2: neu[s[1]].x, y2: neu[s[1]].y }); });
      letzteKopie = { pids: pids, lis: lis };
      fertig(); return;
    }
  }
  function vieleckPunkt(p){
    tmp.info = null;
    var f = fang(p), last = tmp.poly && tmp.poly.length ? tmp.poly[tmp.poly.length - 1] : null;
    if(f) return { x: f.x, y: f.y, f: f };
    if(last){ var r = richtungsFang(last, p); tmp.info = r.info; return { x: r.p.x, y: r.p.y }; }
    return { x: p.x, y: p.y };
  }
  function feldZwei(){
    var z = String(document.getElementById("feld").value).replace(/,/g, ".").match(/\d+(\.\d+)?/g);
    if(!z) return null;
    var w = parseFloat(z[0]), h = z.length > 1 ? parseFloat(z[1]) : w;
    return w > 0 && h > 0 ? [w, h] : null;
  }
  function fertig(){ schnitteAlt = true; meldung = null; speichern(); zeichne(); hinweis(); aufgabeAnzeigen(); }
  // 🆕 01.12.2026: Radierer auch zum Darüberwischen – ein Wisch = ein Rückgängig-Schritt
  function radiere(p, wisch){
    var best = treffer(p);
    if(!best) return;
    if(!wisch || !tmp.radGemerkt){ merke(); if(wisch) tmp.radGemerkt = true; }
    S[best[0]].splice(best[1], 1); letzteKopie = null;
    if(wisch){ schnitteAlt = true; zeichne(); } else fertig();
  }
  function meldeMessung(s){ document.getElementById("messung").textContent = s; }

  // ---------- Werkzeugleiste ----------
  var GRUPPEN = { zeichnen: ["punkt", "lineal", "zirkel", "kreis", "geo", "rechteck", "vieleck"], konstr: ["mitte", "lot", "parallele", "msenk", "whalb", "kreis3"],
    messen: ["messen", "bemassung", "text"], bearb: ["auswahl", "trimmen", "kopieren", "radieren", "hand"] };
  var TOOLS = [].concat(GRUPPEN.zeichnen, GRUPPEN.konstr, GRUPPEN.messen, GRUPPEN.bearb), gruppe = "zeichnen";
  function zeigeGruppe(g){ gruppe = g; } // alle Werkzeuge stehen jetzt in einer Leiste (keine Reiter mehr)
  var FELD = { lineal: ["fLaenge", "cm", "frei"], zirkel: ["fRadius", "cm", "frei"], kreis: ["fRadius", "cm", "frei"], geo: ["fWinkel", "°", "frei"], rechteck: ["fMasse", "cm", "frei2"], text: ["fText", "", "textPh"] };
  function feldTexte(){
    var fc = massEdit ? ["massWert", massEdit.art === "w" ? "°" : "cm", "massWert"] : FELD[tool]; if(!fc) return;
    document.getElementById("feldlabel").textContent = t(fc[0]);
    document.getElementById("einheit").textContent = fc[1];
    document.getElementById("feld").placeholder = t(fc[2]);
  }
  function waehle(tl){
    tool = tl; reset(); tmp = {}; massEdit = null; if(nameEdit){ nameEdit = null; if(namePop) namePop.hidden = true; }
    if(tl !== "auswahl") auswahl = null;
    for(var g in GRUPPEN) if(GRUPPEN[g].indexOf(tl) >= 0 && g !== gruppe) zeigeGruppe(g);
    document.querySelectorAll(".wz").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.t === tl ? "true" : "false"); });
    var feld = document.getElementById("feldbox");
    feld.hidden = !FELD[tl];
    var fe = document.getElementById("feld");
    fe.setAttribute("inputmode", tl === "text" ? "text" : "decimal");
    feld.classList.toggle("breit", tl === "text" || tl === "rechteck");
    fe.value = "";
    feldTexte();
    meldeMessung("");
    zeichne(); hinweis();
  }
  function hinweis(key){
    var k = key;
    if(!k && massEdit) k = "hMassEdit";
    if(!k){
      k = { punkt: "hPunkt", lineal: "hLineal", messen: "hMessen", radieren: "hRad", hand: "hHand", rechteck: "hRechteck", vieleck: "hVieleck", text: "hText", kopieren: "hKopie",
        bemassung: tmp.bs && tmp.bs.length ? (bemAus(tmp.bs, null) ? "hBemSetzen" : "hBemZweites") : "hBem", kreis: step === 1 ? "hKreis1" : "hKreis0",
        mitte: "hMitte", lot: step === 1 ? "hLot1" : "hLot0", parallele: step === 1 ? "hPar1" : "hPar0", msenk: "hMsenk", whalb: "hWhalb", kreis3: "hKreis3", auswahl: "hAuswahl", trimmen: "hTrim" }[tool] || (tool === "zirkel" ? (step === 2 ? "hZ2" : step === 1 ? "hZ1" : "hZ0") : (step === 2 ? "hG2" : step === 1 ? "hG1" : "hG0"));
    }
    var h = document.getElementById("hinweis");
    h.textContent = t(k) + (!key && !massEdit && tool === "lineal" ? " " + t("hLinieX") : "") + (!key && !massEdit && GD.on && (tool === "punkt" || tool === "lineal") ? " " + t("hGradfang") : "") + (!key && !massEdit && tool === "geo" && step === 2 ? " " + t("hWinkelFang") : "") + (!key && !massEdit && (tool === "auswahl" || tool === "bemassung" || tool === "messen") && (S.dims.length || dreiecke().length) ? " " + t("hMassTipp") + (tool === "auswahl" ? " " + t("hAuswahlDreieck") : "") : "");
    if(!key && !massEdit && tool === "auswahl" && auswahlZahl()) h.textContent += " " + t("hDrehGriff");
    h.classList.toggle("warn", !!key);
    optionen();
  }
  // werkzeugabhängige Knöpfe neben dem Eingabefeld (werden bei jedem hinweis() neu beschriftet → Sprachwechsel)
  function optionen(){
    var o = document.getElementById("optionen"), B = [];
    if(tool === "zirkel" && step === 2) B.push(["neuEinstich", t("neuEinstich"), function(){ reset(); zeichne(); hinweis(); }]);
    // Übernehmen/✕ stehen jetzt im Eingabefeld direkt am Maß
    if(!massEdit && tool === "lineal" && tmp.kette) B.push(["linieEnde", t("linieEnde"), function(){ reset(); zeichne(); hinweis(); }]);
    if(!massEdit && tool === "auswahl" && auswahl && auswahl.lines.length){
      FARBEN.forEach(function(c, i){ B.push(["farbe" + i, "●", function(){ stilSetzen({ c: c }); }, null, t("farbe"), c]); });
      var gestr = auswahl.lines.every(function(i){ return S.lines[i] && S.lines[i].d; });
      B.push(["strich", gestr ? t("durchgezogen") : t("gestrichelt"), function(){ stilSetzen({ d: !gestr }); }]);
    }
    if(tool === "vieleck" && tmp.poly && tmp.poly.length) B.push(["fertigV", t("fertig"), function(){ reset(); zeichne(); hinweis(); }]);
    if(tool === "auswahl"){
      B.push(["alle", t("alle"), allesWaehlen]);
      if(auswahlZahl()){
        B.push(["loeschen", t("loeschen", { n: auswahlZahl() }), auswahlLoeschen]);
        B.push(["selDrehL", "↺ 15°", function(){ auswahlDrehen(-15); }, null, t("drehL")]);
        B.push(["selDrehR", "↻ 15°", function(){ auswahlDrehen(15); }, null, t("drehR")]);
        B.push(["aufheben", t("aufheben"), function(){ auswahl = null; zeichne(); hinweis(); }]);
      }
    }
    if(tool === "kopieren" && letzteKopie){
      B.push(["drehL", "↺ 15°", function(){ kopieDrehen(-15); }, null, t("drehen")]);
      B.push(["drehR", "↻ 15°", function(){ kopieDrehen(15); }, null, t("drehen")]);
      B.push(["spiegeln", t("spiegeln"), kopieSpiegeln]);
    }
    o.innerHTML = "";
    B.forEach(function(b){
      var e = document.createElement("button"); e.type = "button"; e.className = "knopf hell"; e.id = b[0]; e.textContent = b[1];
      if(b[3] != null) e.setAttribute("aria-pressed", b[3] ? "true" : "false");
      if(b[4]) e.title = b[4];
      if(b[5]){ e.style.color = b[5]; e.className = "knopf hell farbknopf"; e.setAttribute("aria-label", b[4]); }
      e.addEventListener("click", b[2]); o.appendChild(e);
    });
  }
  document.getElementById("feld").addEventListener("keydown", function(e){ if(e.key === "Enter" && massEdit){ e.preventDefault(); massUebernehmen(); } else if(e.key === "Escape" && massEdit){ e.preventDefault(); massSchliessen(); } else if(e.key === "Escape"){ e.preventDefault(); this.blur(); abbrechen(); reset(); if(tool !== "auswahl" && tool !== "hand") waehle("auswahl"); else { zeichne(); hinweis(); } } });
  document.getElementById("feld").addEventListener("input", function(){ if(tool === "zirkel" && step === 2 && feldWert()){ tmp.r = feldWert() * 10; zeichne(); } });
  document.getElementById("rueck").addEventListener("click", rueck);
  document.getElementById("vor").addEventListener("click", vor);
  document.getElementById("bild").addEventListener("click", bildSpeichern);
  document.getElementById("raster").addEventListener("change", function(){ raster = this.checked; try{ localStorage.setItem("msDreieckRaster", raster ? "1" : "0"); }catch(e){} });
  document.getElementById("leer").addEventListener("click", function(){ if(!S.pts.length && !S.lines.length && !S.arcs.length && !S.texte.length && !S.dims.length) return; merke(); S = leeresBlatt(); letzteKopie = null; reset(); fertig(); });
  document.getElementById("fit").addEventListener("click", einpassen);
  document.getElementById("zplus").addEventListener("click", function(){ zoom(1.3); });
  document.getElementById("zminus").addEventListener("click", function(){ zoom(1 / 1.3); });
  document.getElementById("masse").addEventListener("change", function(){ zeigeMasse = this.checked; zeichne(); });
  document.getElementById("hilfen").addEventListener("change", function(){ hilfen = this.checked; });
  document.getElementById("gdBtn").addEventListener("click", function(){
    GD.on = !GD.on; this.setAttribute("aria-pressed", GD.on ? "true" : "false");
    if(GD.on){ GD.w = 0; GD.x = view.x + view.w / 2; GD.y = view.y + view.h / 2 - Math.min(40, view.h / 4); }
    zeichne();
    var h = document.getElementById("hinweis"); h.classList.remove("warn"); h.textContent = GD.on ? t("hGeo") : ""; if(!GD.on) hinweis();
  });
  TOOLS.forEach(function(tl){ document.querySelector('.wz[data-t="' + tl + '"]').addEventListener("click", function(){ waehle(tl); }); });
  document.addEventListener("keydown", function(e){
    var imFeld = e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
    var k = (e.key || "").toLowerCase();
    if((e.ctrlKey || e.metaKey) && (k === "y" || (k === "z" && e.shiftKey))){ e.preventDefault(); vor(); return; }
    if((e.ctrlKey || e.metaKey) && k === "z"){ e.preventDefault(); rueck(); return; }
    if(imFeld) return;
    if((e.ctrlKey || e.metaKey) && k === "a"){ e.preventDefault(); if(tool !== "auswahl") waehle("auswahl"); allesWaehlen(); return; }
    if((e.key === "Delete" || e.key === "Backspace") && auswahlZahl()){ e.preventDefault(); auswahlLoeschen(); return; }
    // 🆕 01.12.2026: Esc bricht ab UND legt das Zeichenwerkzeug weg (wechselt zu „Auswählen“) – sonst begann der nächste Klick wieder eine Linie
    if(e.key === "Escape"){ var warMass = !!massEdit; massEdit = null; feldZurueck(); abbrechen(); reset(); if(tool === "auswahl") auswahl = null; if(!warMass && tool !== "auswahl" && tool !== "hand") waehle("auswahl"); else { zeichne(); hinweis(); } }
  });
  window.addEventListener("resize", function(){ zeichne(); });
  // 16.12.2026: Ändert sich die Höhe des Blatts (Hinweis- oder Info-Zeile wird länger/kürzer), neu zeichnen –
  // sonst liegen Namen und Maße außerhalb der Ansicht und lassen sich nicht antippen
  if(window.ResizeObserver){
    var blattGr = svg.clientWidth + "x" + svg.clientHeight, roPlan = 0;
    new ResizeObserver(function(){
      var g = svg.clientWidth + "x" + svg.clientHeight; if(g === blattGr || roPlan) return; blattGr = g;
      roPlan = requestAnimationFrame(function(){ roPlan = 0; zeichne(); if(massEdit) massPopSetzen(); if(nameEdit && namePop) popAnSetzen(namePop, nameEdit); });
    }).observe(svg);
  }

  // ---------- Aufgaben ----------
  function zuf(a, b, s){ var n = Math.round((b - a) / s); return a + Math.floor(Math.random() * (n + 1)) * s; }
  function loesung(A, B, C){ return masse(A, B, C); }
  // ---------- Aufgaben-Engine (15.12.2026): Stufe 1 SSS, 2 SWS, 3 WSW, 4 SsW – geprüft wird das gezeichnete Dreieck ----------
  var TYPEN_D = ["SSS", "SWS", "WSW", "SsW"];
  function seitenSort(m){ return [m.a, m.b, m.c].sort(function(x, y){ return x - y; }); }
  function checkD(A, e){ var w = Array.isArray(e) ? e : String(e == null ? "" : e).split(/[;|]/), v = w.map(function(x){ return Number(String(x).trim().replace(",", ".")); });
    if(v.length !== 3 || v.some(function(x){ return !isFinite(x) || !String(w[0]).trim(); })) return { ok: false, ungueltig: "leer" };
    v.sort(function(x, y){ return x - y; }); var s = seitenSort(A.m); return { ok: v.every(function(x, i){ return Math.abs(x - s[i] / 10) <= 0.15; }) }; }
  var D_TASK = window.MS_TASK ? MS_TASK.register({ id: "math.dreieck", topics: ["dreiecke"], levels: [1, 2, 3, 4], hinweisAnker: "#neuA",
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeD(level); }); },
    check: checkD, answer: function(A){ return seitenSort(A.m).map(function(x){ return Math.round(x) / 10; }).join(";"); },
    hints: function(A){ return [t("typ" + A.typ)]; }
  }) : null;
  function neueAufgabe(typ){
    var lv = typ ? TYPEN_D.indexOf(typ) + 1 : 1 + Math.floor(Math.random() * 4);
    aufg = D_TASK ? MS_TASK.erzeuge(D_TASK.id, { level: lv }) : erzeugeD(lv);
    meldung = null; aufgabeAnzeigen();
  }
  function erzeugeD(lv){
    var typ = TYPEN_D[lv - 1], aufg = null;
    var A = { x: 0, y: 0 }, B, C, g = {};
    for(var v = 0; v < 200; v++){
      if(typ === "SSS"){ var a = zuf(3, 8, 0.5), b = zuf(3, 8, 0.5), c = zuf(4, 8, 0.5); if(a + b < c + 1 || a + c < b + 1 || b + c < a + 1) continue; B = { x: c * 10, y: 0 };
        var cc = kk({ cx: 0, cy: 0, r: b * 10 }, { cx: B.x, cy: 0, r: a * 10 }); C = cc[0].y < cc[1].y ? cc[0] : cc[1]; g = { a: a, b: b, c: c }; }
      else if(typ === "SWS"){ var b2 = zuf(3, 8, 0.5), c2 = zuf(4, 8, 0.5), al = zuf(30, 120, 5); B = { x: c2 * 10, y: 0 }; C = { x: b2 * 10 * Math.cos(al * Math.PI / 180), y: -b2 * 10 * Math.sin(al * Math.PI / 180) }; g = { b: b2, c: c2, al: al }; }
      else if(typ === "WSW"){ var c3 = zuf(4, 8, 0.5), al3 = zuf(30, 100, 5), be3 = zuf(30, 100, 5); if(al3 + be3 > 140) continue; B = { x: c3 * 10, y: 0 };
        var r1 = { x1: 0, y1: 0, x2: 300 * Math.cos(-al3 * Math.PI / 180), y2: 300 * Math.sin(-al3 * Math.PI / 180) }, r2 = { x1: B.x, y1: 0, x2: B.x + 300 * Math.cos(Math.PI + be3 * Math.PI / 180), y2: 300 * Math.sin(Math.PI + be3 * Math.PI / 180) };
        C = ll(r1, r2)[0]; if(!C) continue; g = { c: c3, al: al3, be: be3 }; }
      else { var c4 = zuf(3, 6, 0.5), b4 = zuf(c4 + 1, 8, 0.5), be4 = zuf(30, 110, 5); B = { x: c4 * 10, y: 0 };
        var r4 = { x1: B.x, y1: 0, x2: B.x + 300 * Math.cos(Math.PI + be4 * Math.PI / 180), y2: 300 * Math.sin(Math.PI + be4 * Math.PI / 180) };
        var cs = kl({ cx: 0, cy: 0, r: b4 * 10 }, r4); if(!cs.length) continue; C = cs[0]; g = { b: b4, c: c4, be: be4 }; }
      var m = loesung(A, B, C);
      if(Math.max(m.a, m.b, m.c) > 95 || Math.abs(C.y) > 90 || Math.min(m.al, m.be, m.ga) < 15 * Math.PI / 180) continue;
      aufg = { typ: typ, g: g, m: m }; break;
    }
    return aufg;
  }
  function wertText(g){
    var s = [];
    ["a", "b", "c"].forEach(function(k){ if(g[k] != null) s.push(k + " = " + zahl(g[k], 1) + " cm"); });
    [["al", "α"], ["be", "β"], ["ga", "γ"]].forEach(function(k){ if(g[k[0]] != null) s.push(k[1] + " = " + g[k[0]] + "°"); });
    return s.join(", ");
  }
  function schritte(){
    var g = aufg.g, v = { a: g.a != null ? zahl(g.a, 1) : "", b: g.b != null ? zahl(g.b, 1) : "", c: zahl(g.c, 1), al: g.al, be: g.be };
    var L = { SSS: ["s1", "sssA", "sssB", "sssC", "verbAB"], SWS: ["s1", "wA", "zA", "verbB"], WSW: ["s1", "wA", "wB", "wswC"], SsW: ["s1", "wB", "zA", "verbA"] }[aufg.typ];
    return L.map(function(k){ return t(k, v); });
  }
  function aufgabeAnzeigen(){
    var box = document.getElementById("aufgabe");
    box.hidden = modus !== "aufg";
    if(modus !== "aufg") return;
    if(!aufg) neueAufgabe();
    var h = '<p class="auftrag">' + t("auftrag") + ' <b><bdi dir="ltr">' + wertText(aufg.g) + '</bdi></b> <span class="typ">(' + t("typ" + aufg.typ) + ")</span></p>";
    h += '<details class="schritte"><summary>' + t("schritte") + "</summary><ol>" + schritte().map(function(s){ return "<li>" + s + "</li>"; }).join("") + "</ol></details>";
    h += '<div class="knoepfe"><button type="button" class="knopf" id="pruefen" data-noleer>' + t("pruefen") + '</button><button type="button" class="knopf hell" id="neuA">' + t("neueAufg") + "</button></div>";
    if(meldung) h += '<p class="meldung ' + meldung[0] + '">' + meldung[1] + "</p>";
    box.innerHTML = h;
    document.getElementById("pruefen").addEventListener("click", pruefen);
    document.getElementById("neuA").addEventListener("click", function(){ merke(); S = leeresBlatt(); letzteKopie = null; reset(); neueAufgabe(); fertig(); einpassenStart(); });
  }
  function pruefen(){
    var D = dreiecke(), soll = [aufg.m.a, aufg.m.b, aufg.m.c].sort(function(x, y){ return x - y; }), best = null, be = 1e9;
    D.forEach(function(d){
      var ist = [d.a, d.b, d.c].sort(function(x, y){ return x - y; }), f = Math.max(Math.abs(ist[0] - soll[0]), Math.abs(ist[1] - soll[1]), Math.abs(ist[2] - soll[2]));
      if(f < be){ be = f; best = d; }
    });
    if(!best) meldung = ["schlecht", t("keinD")];
    else {
      var ist = "a = " + cm(best.a) + " cm, b = " + cm(best.b) + " cm, c = " + cm(best.c) + " cm, α = " + grad(best.al) + "°, β = " + grad(best.be) + "°, γ = " + grad(best.ga) + "°";
      var sl = "a = " + cm(aufg.m.a) + " cm, b = " + cm(aufg.m.b) + " cm, c = " + cm(aufg.m.c) + " cm, α = " + grad(aufg.m.al) + "°, β = " + grad(aufg.m.be) + "°, γ = " + grad(aufg.m.ga) + "°";
      var iso = function(x){ return '<bdi dir="ltr">' + x + "</bdi>"; };
      meldung = be <= 1.5 ? ["gut", t("richtig", { w: iso(sl) })] : ["schlecht", t("fast", { ist: iso(ist), soll: iso(sl) })];
      if(D_TASK && aufg.__t) MS_TASK.melde(aufg, be <= 1.5);
    }
    aufgabeAnzeigen();
  }
  function einpassenStart(){ // Grundseite c auf y = 0, Dreieck darüber
    var asp = (svg.clientHeight || 400) / (svg.clientWidth || 600), w = 140;
    if(aufg) w = Math.max(120, aufg.m.c + 50, (Math.max(aufg.m.b, aufg.m.a) + 40) / asp);
    view.w = w; view.h = w * asp; view.x = -22 - (w - 120) / 4; view.y = -view.h + 25; zeichne();
  }
  function setzeModus(m){
    modus = m;
    document.getElementById("tabFrei").setAttribute("aria-selected", m === "frei"); document.getElementById("tabAufg").setAttribute("aria-selected", m === "aufg");
    if(m === "aufg"){ if(!aufg) neueAufgabe(); einpassenStart(); }
    aufgabeAnzeigen(); zeichne();
  }
  document.getElementById("tabFrei").addEventListener("click", function(){ setzeModus("frei"); });
  document.getElementById("tabAufg").addEventListener("click", function(){ setzeModus("aufg"); });

  // ---------- Texte ----------
  function texte(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia – " + t("titel");
    document.getElementById("titel").textContent = t("titel");
    document.getElementById("tabFrei").textContent = t("tabFrei"); document.getElementById("tabAufg").textContent = t("tabAufg");
    TOOLS.forEach(function(tl){ var b = document.querySelector('.wz[data-t="' + tl + '"]'); b.querySelector("span").textContent = t("w_" + tl); b.title = t("w_" + tl); });
    ["rueck", "vor"].forEach(function(id){ var b = document.getElementById(id); b.title = t(id); b.setAttribute("aria-label", t(id)); });
    document.querySelectorAll(".wzgr").forEach(function(b){ b.textContent = t("k_" + b.dataset.k); });
    document.getElementById("bild").title = t("bild"); document.getElementById("bild").querySelector("span").textContent = t("bild");
    document.getElementById("tRaster").textContent = t("raster");
    document.getElementById("leer").title = t("leer"); document.getElementById("leer").querySelector("span").textContent = t("leer");
    document.getElementById("fit").title = t("fit"); document.getElementById("zplus").title = t("zplus"); document.getElementById("zminus").title = t("zminus");
    document.getElementById("tMasse").textContent = t("masse");
    feldTexte();
    document.getElementById("gdBtn").title = t("geoEin"); document.getElementById("gdBtn").setAttribute("aria-label", t("geoEin"));
    document.getElementById("tHilfen").textContent = t("hilfen"); document.getElementById("hilfenBox").title = t("hilfenTitel");
    hinweis(); aufgabeAnzeigen(); zeichne();
  }
  window.MS_LANG = { apply: function(l){ if(DT[l]){ lang = l; texte(); } } };
  var hatBlatt = false;
  try{
    var gs = JSON.parse(localStorage.getItem("msDreieckBlatt") || "null");
    if(gs && Array.isArray(gs.pts) && Array.isArray(gs.lines) && Array.isArray(gs.arcs)){ S = gs; S.texte = S.texte || []; S.dims = S.dims || []; S.nr = S.nr || 0; hatBlatt = S.pts.length + S.lines.length + S.arcs.length + S.texte.length > 0; }
    raster = localStorage.getItem("msDreieckRaster") === "1"; document.getElementById("raster").checked = raster;
  }catch(e){}
  zeigeGruppe("zeichnen");
  waehle("lineal");
  setzeModus("frei");
  texte();
  (function(){ var v = window.MS_TASK && MS_TASK.vorgabe();   // Runde/Wiederholen (15.12.2026): direkt „Aufgaben“
    if((v && v.type.indexOf("math.dreieck") === 0) || /[?&]tab=ueben/.test(location.search)) setzeModus("aufg"); })();
  setTimeout(function(){ if(hatBlatt) einpassen(); else zeichne(); }, 50);
})();
