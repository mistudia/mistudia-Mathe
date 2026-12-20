// ============================================================
// funktionen/ueben.js – Übungsmodus für /linear/, /quadratisch/,
// /polynom/, /rational/. Zufällige Aufgaben mit glatten Ergebnissen,
// Schritt für Schritt; die erwarteten Antworten berechnet derselbe
// Kern (FK/FR), der auch die Untersuchung macht.
// Schritt-Arten: zahl, zahlen (Menge, ";"), punkt (x, y), poly, wahl.
// ============================================================
var FU = (function(){
  "use strict";
  var B = FK.B, Bz = FK.Bz, t = FK.t, M = FK.MINUS;
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
  function mischen(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function poly(koeff){ return FK.trim(koeff.map(function(c){ return typeof c === "number" ? B(c) : c; })); } // aufsteigend
  function lin(a, b){ return poly([B(-b), B(a)]); } // a·x − b  → (x − b) bei a = 1
  function f(s){ return window.FS ? FS.f(s) : '<span class="f" dir="ltr">' + s + '</span>'; }
  function mt(s){ return window.FB ? FB.mathe(s) : s; }
  function eingabeTxt(p){ return FK.ptxt(p).replace(/−/g, "-"); }
  function klammerP(p){ var s = FK.ptxt(p); return FK.grad(p) >= 1 && / [+−] /.test(s) ? "(" + s + ")" : s; }
  // (x − 1)(x + 2)·x  – Linearfaktoren als Text, Faktor x zuerst
  function faktTxt(rs){
    rs = rs.slice().sort(function(a, b){ return (a === 0 ? -99 : a) - (b === 0 ? -99 : b); });
    return rs.map(function(r){ return r === 0 ? "x" : "(x " + (r > 0 ? M + " " + r : "+ " + (-r)) + ")"; }).join("");
  }
  // ---------- Rechenwege (werden nach dem Lösen eines Schritts gezeigt) ----------
  function bt(b){ return FK.btxt(b); }
  function kl(b){ return b.n < 0 ? "(" + bt(b) + ")" : bt(b); }
  function zeilen(L){ return L.map(function(z){ return '<div class="lw-f">' + f(z) + "</div>"; }).join(""); }
  function lw(p, links){ return window.FL ? FL.html(p, links) : zeilen([(links ? links + " = " : "") + FK.ptxt(p) + " = 0"]); }
  // Potenzregel Summand für Summand: 3x² → 6x
  function ablWeg(p, name){
    var L = [];
    for(var i = p.length - 1; i >= 0; i--){ if(Bz.null(p[i])) continue; var term = FK.trim(new Array(i).fill(B(0)).concat([p[i]]));
      L.push(FK.ptxt(term) + " → " + (i === 0 ? "0" : FK.ptxt(FK.ableitung(term)))); }
    L.push(name + " = " + FK.ptxt(FK.ableitung(p)));
    return zeilen(L);
  }
  function einsetzenWeg(p, x, name){ return zeilen([name + "(" + bt(x) + ") = " + bt(FK.wertB(p, x))]); }
  var BRUECHE = [B(1, 2), B(-1, 2), B(3, 2), B(-3, 2), B(1, 3), B(-2, 3)];

  // ---------- 17.12.2026 (Wunsch Markus): Stufe 2 = Parameter, Stufe 3 = Rückwärts (Funktion aus Angaben bestimmen) ----------
  function LIN1(){ return GEN.linear1(); }
  function QUA1(){ return GEN.quadratisch1(); }
  function zt(v){ return FK.btxt(typeof v === "number" ? B(v) : v); }
  function plusT(v){ var n = Bz.num(typeof v === "number" ? B(v) : v); return n === 0 ? "" : (n > 0 ? " + " : " " + M + " ") + zt(Math.abs(n) === n ? v : (typeof v === "number" ? -v : Bz.neg(v))); }
  function pkt(n, x, y){ return FK.punkt(n, zt(x), zt(y)); }
  function LIN2(){
    var art = zuf(1, 3);
    if(art === 1){
      var a = wahl([-3, -2, -1, 1, 2, 3]), t0 = zuf(-5, 5), xp = wahl([-3, -2, -1, 1, 2, 3]), yp = a * xp + t0, p = poly([t0, a]);
      return { text: t("aufgPar1", { f: "f(x) = a · x" + plusT(t0), p: pkt("P", xp, yp) }), eingabe: eingabeTxt(p), schritte: [
        { art: "zahl", q: "qParA", h: "hPar1", praefix: "a =", soll: B(a), weg: function(){ return zeilen([yp + " = a · " + kl(B(xp)) + plusT(t0), "a = (" + yp + plusT(-t0) + ") : " + kl(B(xp)) + " = " + a]); } },
        { art: "zahlen", q: "qNst", h: "hNstLin", soll: [Bz.div(B(-t0), B(a))], weg: function(){ return lw(p, "f(x)"); } } ] };
    }
    if(art === 2){
      var m = wahl([-3, -2, -1, 1, 2, 3, 4]), x0 = wahl([-4, -3, -2, -1, 1, 2, 3, 4]), tt = -m * x0, p2 = poly([tt, m]);
      return { text: t("aufgPar2", { f: "f(x) = " + FK.ptxt(poly([0, m])) + " + t", x0: zt(x0) }), eingabe: eingabeTxt(p2), schritte: [
        { art: "zahl", q: "qParT", h: "hPar2", praefix: "t =", soll: B(tt), weg: function(){ return zeilen(["0 = " + m + " · " + kl(B(x0)) + " + t", "t = " + tt]); } },
        { art: "poly", q: "qFx", h: "hFx", praefix: "f(x) =", soll: p2, weg: function(){ return zeilen(["f(x) = " + FK.ptxt(p2)]); } } ] };
    }
    var mg = wahl([B(2), B(-2), B(3), B(-3), B(1, 2), B(-1, 2), B(1, 3), B(-1, 3), B(4)]), c = zuf(-4, 4), g = FK.trim([B(c), mg]);
    return { text: t("aufgPar3", { g: FK.ptxt(g) }), eingabe: eingabeTxt(g), schritte: [
      { art: "zahl", q: "qParallel", h: "hParallel", praefix: "a =", soll: mg, weg: function(){ return zeilen(["m_f = m_g  ⇒  a = " + bt(mg)]); } },
      { art: "zahl", q: "qSenk", h: "hSenk", praefix: "a =", soll: Bz.div(B(-1), mg), weg: function(){ return zeilen(["a · " + kl(mg) + " = −1  ⇒  a = −1 : " + kl(mg) + " = " + bt(Bz.div(B(-1), mg))]); } } ] };
  }
  function LIN3(){
    var art = zuf(1, 3);
    if(art <= 2){
      var mg = art === 1 ? wahl([B(-3), B(-2), B(-1), B(1), B(2), B(3), B(1, 2), B(-1, 2)]) : wahl([B(-2), B(2), B(-1), B(1), B(1, 2), B(-1, 2), B(1, 3), B(-3)]);
      var g = FK.trim([B(zuf(-4, 4)), mg]), m = art === 1 ? mg : Bz.div(B(-1), mg), x1 = zuf(-3, 3), y1 = zuf(-4, 5);
      if(m.d > 1) x1 = m.d * wahl([-1, 1, 2]);
      var tt = Bz.sub(B(y1), Bz.mul(m, B(x1))), p = FK.trim([tt, m]);
      return { text: t(art === 1 ? "aufgRueck1" : "aufgRueck2", { g: FK.ptxt(g), p: pkt("P", x1, y1) }), eingabe: eingabeTxt(p), schritte: [
        { art: "zahl", q: "qM", h: art === 1 ? "hParallel" : "hSenk", soll: m, weg: function(){ return zeilen([art === 1 ? "m = m_g = " + bt(m) : "m = −1 : " + kl(mg) + " = " + bt(m)]); } },
        { art: "zahl", q: "qBb", h: "hRueckT", soll: tt, weg: function(){ return zeilen(["t = " + y1 + " − " + kl(m) + " · " + kl(B(x1)) + " = " + bt(tt)]); } },
        { art: "poly", q: "qFx", h: "hFx", praefix: "f(x) =", soll: p, weg: function(){ return zeilen(["f(x) = " + FK.ptxt(p)]); } } ] };
    }
    var m3 = wahl([-3, -2, -1, 1, 2, 3]), x0 = wahl([-4, -3, -2, -1, 1, 2, 3, 4]), t3 = -m3 * x0, p3 = poly([t3, m3]);
    return { text: t("aufgRueck3", { x0: zt(x0), t: zt(t3) }), eingabe: eingabeTxt(p3), schritte: [
      { art: "zahl", q: "qM", h: "hRueck3M", soll: B(m3), weg: function(){ return zeilen(["m = (" + t3 + " − 0) : (0 − " + kl(B(x0)) + ") = " + m3]); } },
      { art: "poly", q: "qFx", h: "hFx", praefix: "f(x) =", soll: p3, weg: function(){ return zeilen(["f(x) = " + FK.ptxt(p3)]); } } ] };
  }
  function QUA2(){
    var art = zuf(1, 3);
    if(art === 1){
      var b = wahl([-6, -4, -2, 2, 4, 6]), c = b * b / 4, p = poly([c, b, 1]);
      return { text: t("aufgQPar1", { f: "f(x) = x²" + plusT(b) + "x + c" }), eingabe: eingabeTxt(p), schritte: [
        { art: "zahl", q: "qParC", h: "hQc", praefix: "c =", soll: B(c), weg: function(){ return zeilen(["D = " + kl(B(b)) + "² − 4 · 1 · c = 0", b * b + " − 4c = 0  ⇒  c = " + c]); } },
        { art: "zahlen", q: "qNst", h: "hNstQ", soll: [B(-b / 2)], weg: function(){ return lw(p, "f(x)"); } } ] };
    }
    if(art === 2){
      var a = wahl([B(-2), B(-1), B(1, 2), B(1), B(2), B(3)]), c2 = zuf(-4, 4), xp = wahl([-3, -2, -1, 1, 2, 3]);
      if(a.d > 1) xp = wahl([-2, 2]);
      var yp = Bz.add(Bz.mul(a, B(xp * xp)), B(c2)), p2 = FK.trim([B(c2), B(0), a]);
      return { text: t("aufgQPar2", { f: "f(x) = a · x²" + plusT(c2), p: FK.punkt("P", zt(xp), bt(yp)) }), eingabe: eingabeTxt(p2), schritte: [
        { art: "zahl", q: "qParA", h: "hQa", praefix: "a =", soll: a, weg: function(){ return zeilen([bt(yp) + " = a · " + kl(B(xp)) + "²" + plusT(c2), "a = (" + bt(yp) + plusT(-c2) + ") : " + (xp * xp) + " = " + bt(a)]); } },
        { art: "wahl", q: "qOeff", h: "hOeff", optionen: ["uOben", "uUnten"], soll: Bz.num(a) > 0 ? "uOben" : "uUnten", weg: function(){ return zeilen(["a = " + bt(a) + (Bz.num(a) > 0 ? " > 0" : " < 0")]); } } ] };
    }
    var xs = wahl([-4, -3, -2, -1, 1, 2, 3, 4]), c3 = zuf(-5, 5), b3 = -2 * xs, p3 = poly([c3, b3, 1]);
    return { text: t("aufgQPar3", { f: "f(x) = x² + b · x" + plusT(c3), xs: zt(xs) }), eingabe: eingabeTxt(p3), schritte: [
      { art: "zahl", q: "qParB", h: "hQb", praefix: "b =", soll: B(b3), weg: function(){ return zeilen(["x_S = −b : (2 · 1) = " + xs + "  ⇒  b = −2 · " + kl(B(xs)) + " = " + b3]); } },
      { art: "punkt", q: "qS", h: "hS", soll: [B(xs), B(c3 - xs * xs)], weg: function(){ return zeilen(["y_S = f(" + xs + ") = " + (c3 - xs * xs)]); } } ] };
  }
  function QUA3(){
    var art = zuf(1, 3);
    if(art === 1){
      var a = wahl([B(-2), B(-1), B(1, 2), B(1), B(2)]), d = zuf(-3, 3), e = zuf(-5, 5), k = wahl([-2, -1, 1, 2]);
      if(a.d > 1) k = wahl([-2, 2]);
      var x = d + k, y = Bz.add(Bz.mul(a, B(k * k)), B(e)), p = FK.padd(FK.pmul(poly([a]), FK.pmul(lin(1, d), lin(1, d))), poly([e]));
      return { text: t("aufgQRueck1", { s: pkt("S", d, e), p: FK.punkt("P", zt(x), bt(y)) }), eingabe: eingabeTxt(p), schritte: [
        { art: "zahl", q: "qParA", h: "hQRa", praefix: "a =", soll: a, weg: function(){ return zeilen(["f(x) = a(x" + plusT(-d) + ")²" + plusT(e), bt(y) + " = a · (" + x + plusT(-d) + ")²" + plusT(e) + " = a · " + (k * k) + plusT(e), "a = " + bt(a)]); } },
        { art: "poly", q: "qFx", h: "hQFx", praefix: "f(x) =", soll: p, weg: function(){ return zeilen(["f(x) = " + bt(a) + "(x" + plusT(-d) + ")²" + plusT(e) + " = " + FK.ptxt(p)]); } } ] };
    }
    if(art === 2){
      var x1 = wahl([-4, -3, -2, -1, 1, 2]), x2 = wahl([1, 2, 3, 4, 5].filter(function(v){ return v !== x1; })), a2 = wahl([B(-2), B(-1), B(1), B(2), B(1, 2)]);
      if(a2.d > 1 && (x1 * x2) % 2) x2 = x2 + 1 === x1 ? x2 + 2 : x2 + 1;
      var p2 = FK.pmul(poly([a2]), FK.pmul(lin(1, x1), lin(1, x2))), tt = p2[0];
      return { text: t("aufgQRueck2", { x1: zt(x1), x2: zt(x2), t: bt(tt) }), eingabe: eingabeTxt(p2), schritte: [
        { art: "zahl", q: "qParA", h: "hQRb", praefix: "a =", soll: a2, weg: function(){ return zeilen(["f(x) = a(x" + plusT(-x1) + ")(x" + plusT(-x2) + ")", "f(0) = a · " + (x1 * x2) + " = " + bt(tt) + "  ⇒  a = " + bt(a2)]); } },
        { art: "poly", q: "qFx", h: "hQFx", praefix: "f(x) =", soll: p2, weg: function(){ return zeilen(["f(x) = " + FK.ptxt(p2)]); } } ] };
    }
    var d3 = zuf(-3, 3), k3 = zuf(0, 3), e3 = Math.random() < 0.75 ? -k3 * k3 : zuf(1, 4), p3 = FK.padd(FK.pmul(lin(1, d3), lin(1, d3)), poly([e3]));
    var N = e3 > 0 ? [] : k3 === 0 ? [B(d3)] : [B(d3 - k3), B(d3 + k3)];
    return { text: t("aufgQRueck3", { s: pkt("S", d3, e3) }), eingabe: eingabeTxt(p3), schritte: [
      { art: "poly", q: "qFx", h: "hQR3", praefix: "f(x) =", soll: p3, weg: function(){ return zeilen(["f(x) = (x" + plusT(-d3) + ")²" + plusT(e3) + " = " + FK.ptxt(p3)]); } },
      { art: "zahlen", q: "qNst", h: "hNstQ", soll: N, weg: function(){ return lw(p3, "f(x)"); } } ] };
  }
  // ---------- 19.12.2026 (serlo-Lücke, Wunsch Markus): Stufe 4 = lineare Funktionen im Sachzusammenhang ----------
  // Tarif (Grundgebühr + Preis pro Einheit), Abnahme bis leer (Tank, Kerze → Nullstelle), Formel aus zwei Messwerten (Becken, Akku).
  // Texte über Schlüssel + Werte (a.tk / st.qk), damit sie beim Sprachwechsel neu übersetzt werden.
  function geld(c){ var s = (Math.abs(c) / 100).toFixed(2); return (c < 0 ? M : "") + (FK.kommaSprache() ? s.replace(".", ",") : s); }
  function zB(c){ return B(c, 100); }   // Cent bzw. Hundertstel → Bruch
  function LIN4(){
    var art = wahl(["taxi", "strom", "tank", "kerze", "becken", "akku"]);
    if(art === "taxi" || art === "strom"){
      var taxi = art === "taxi";
      var g = taxi ? wahl([300, 350, 400, 450]) : wahl([900, 1000, 1200, 1500]), pp = taxi ? wahl([180, 200, 220, 240, 250]) : wahl([30, 32, 35, 40]);
      var x1 = taxi ? zuf(5, 15) : wahl([100, 150, 200, 250, 300]), x2 = taxi ? zuf(6, 20) : wahl([120, 160, 180, 220, 240, 260, 280, 320, 350, 400]);
      while(x2 === x1) x2 += taxi ? 1 : 20;
      var k = g + pp * x2, w1 = g + pp * x1, P = FK.trim([zB(g), zB(pp)]), E2 = taxi ? "km" : "kWh";
      return { tk: taxi ? "aSTaxi" : "aSStrom", tv: { g: geld(g), p: geld(pp) }, eingabe: eingabeTxt(P), schritte: [
        { art: "poly", q: "qSF", h: "hSF", praefix: "f(x) =", soll: P, weg: function(){ return zeilen(["f(x) = m · x + t", "m = " + bt(zB(pp)) + ",  t = " + bt(zB(g)), "f(x) = " + FK.ptxt(P)]); } },
        { art: "zahl", q: taxi ? "qTaxi2" : "qStrom2", qv: { x: x1 }, h: "hSW", einheit: "€", soll: zB(w1), weg: function(){ return zeilen(["f(" + x1 + ") = " + bt(zB(pp)) + " · " + x1 + " + " + bt(zB(g)) + " = " + geld(w1) + " €"]); } },
        { art: "zahl", q: taxi ? "qTaxi3" : "qStrom3", qv: { k: geld(k) }, h: "hSX", einheit: E2, soll: B(x2), weg: function(){ return zeilen([FK.ptxt(P) + " = " + bt(zB(k)), bt(zB(pp)) + "x = " + bt(zB(k)) + " " + M + " " + bt(zB(g)) + " = " + bt(zB(k - g)), "x = " + bt(zB(k - g)) + " : " + bt(zB(pp)) + " = " + x2 + " " + E2]); } } ] };
    }
    if(art === "tank" || art === "kerze"){
      var tank = art === "tank", paar;
      if(tank) paar = wahl([[40, 5], [45, 5], [50, 5], [60, 5], [48, 6], [54, 6], [60, 6], [40, 8], [48, 8]]);   // Liter, Liter pro 100 km
      else paar = wahl([[12, 150], [15, 150], [18, 150], [12, 200], [16, 200], [20, 200], [15, 250], [20, 250], [18, 300], [24, 300]]);   // cm, Hundertstel-cm pro Stunde
      var v0 = paar[0], m = tank ? B(-paar[1], 100) : zB(-paar[1]), P2 = FK.trim([B(v0), m]);
      var leer = Bz.div(B(v0), Bz.neg(m)), L = Bz.num(leer), xa = tank ? wahl([100, 150, 200, 250, 300].filter(function(x){ return x < L; })) : zuf(2, Math.max(2, Math.floor(L) - 1));
      var wa = Bz.add(B(v0), Bz.mul(m, B(xa))), E3 = tank ? "l" : "cm", Ex = tank ? "km" : "h";
      return { tk: tank ? "aSTank" : "aSKerze", tv: tank ? { v0: v0, v: paar[1] } : { h: v0, v: bt(zB(paar[1])) }, eingabe: eingabeTxt(P2), schritte: [
        { art: "poly", q: "qSF", h: tank ? "hSFTank" : "hSF", praefix: "f(x) =", soll: P2, weg: function(){ return zeilen(tank ? ["m = " + M + paar[1] + " : 100 = " + bt(m) + ",  t = " + v0, "f(x) = " + FK.ptxt(P2)] : ["m = " + bt(m) + ",  t = " + v0, "f(x) = " + FK.ptxt(P2)]); } },
        { art: "zahl", q: tank ? "qTank2" : "qKerze2", qv: { x: xa }, h: "hSW", einheit: E3, soll: wa, weg: function(){ return zeilen(["f(" + xa + ") = " + bt(m) + " · " + xa + " + " + v0 + " = " + bt(wa) + " " + E3]); } },
        { art: "zahl", q: tank ? "qTank3" : "qKerze3", h: "hSNull", einheit: Ex, soll: leer, weg: function(){ return zeilen([FK.ptxt(P2) + " = 0", bt(Bz.neg(m)) + "x = " + v0, "x = " + v0 + " : " + bt(Bz.neg(m)) + " = " + bt(leer) + " " + Ex]); } } ] };
    }
    // zwei Messwerte
    var akku = art === "akku", mm, tt, x1b, x2b;
    if(akku){ mm = wahl([150, 200, 250, 300]); tt = wahl([5, 10, 15, 20, 25]); while((10000 - tt * 100) % mm) tt += 5; x1b = wahl([4, 5, 6, 8]); x2b = x1b + wahl([6, 8, 10, 12]); if(tt + mm * x2b / 100 >= 100) x2b = x1b + 4; }
    else { mm = 100 * zuf(5, 25); tt = wahl([0, 20, 30, 40, 50, 60, 80, 100, 120]); x1b = zuf(2, 5); x2b = x1b + zuf(2, 8); }
    var mB = zB(mm), tB = B(tt), y1 = Bz.add(Bz.mul(mB, B(x1b)), tB), y2 = Bz.add(Bz.mul(mB, B(x2b)), tB), P3 = FK.trim([tB, mB]);
    var S = [
      { art: "zahl", q: "qSM", h: "hSM", praefix: "m =", soll: mB, weg: function(){ return zeilen(["m = (" + bt(y2) + " " + M + " " + bt(y1) + ") : (" + x2b + " " + M + " " + x1b + ") = " + bt(Bz.sub(y2, y1)) + " : " + (x2b - x1b) + " = " + bt(mB)]); } },
      { art: "zahl", q: "qBb", h: "hST", praefix: "t =", soll: tB, weg: function(){ return zeilen([bt(y1) + " = " + bt(mB) + " · " + x1b + " + t", "t = " + bt(y1) + " " + M + " " + bt(Bz.mul(mB, B(x1b))) + " = " + tt]); } },
      { art: "poly", q: "qSF", h: "hSF", praefix: "f(x) =", soll: P3, weg: function(){ return zeilen(["f(x) = " + FK.ptxt(P3)]); } } ];
    if(akku){ var voll = Bz.div(B(100 - tt), mB);
      S.push({ art: "zahl", q: "qAkku4", h: "hSX", einheit: "min", soll: voll, weg: function(){ return zeilen([FK.ptxt(P3) + " = 100", bt(mB) + "x = " + (100 - tt), "x = " + (100 - tt) + " : " + bt(mB) + " = " + bt(voll) + " min"]); } }); }
    return { tk: akku ? "aSAkku" : "aSBecken", tv: { x1: x1b, y1: bt(y1), x2: x2b, y2: bt(y2) }, eingabe: eingabeTxt(P3), schritte: S };
  }
  // ---------- Aufgaben ----------
  var GEN = {
    linear: function(level){ return level === 4 ? LIN4() : level === 2 ? LIN2() : level === 3 ? LIN3() : LIN1(); },
    quadratisch: function(level){ return level === 2 ? QUA2() : level === 3 ? QUA3() : QUA1(); },
    linear1: function(){
      if(Math.random() < 0.6){
        var m = Math.random() < 0.7 ? B(wahl([-3, -2, -1, 1, 2, 3, 4])) : wahl(BRUECHE), b = B(zuf(-6, 6));
        var p = FK.trim([b, m]);
        return { text: "f(x) = " + FK.ptxt(p), eingabe: eingabeTxt(p), schritte: [
          { art: "zahl", q: "qM", h: "hM", soll: m, weg: function(){ return zeilen(["f(x) = m · x + t", "f(x) = " + FK.ptxt(p) + "  ⇒  m = " + bt(m)]); } },
          { art: "zahl", q: "qB", h: "hB", soll: b, weg: function(){ return zeilen(["f(0) = " + kl(m) + " · 0 + " + kl(b) + " = " + bt(b)]); } },
          { art: "zahlen", q: "qNst", h: "hNstLin", soll: [Bz.div(Bz.neg(b), m)], weg: function(){ return lw(p, "f(x)"); } } ] };
      }
      var m2 = Math.random() < 0.6 ? B(wahl([-3, -2, -1, 1, 2, 3])) : wahl(BRUECHE);
      var x1 = zuf(-4, 3), d = wahl([1, 2, 3, 4]); if(m2.d > 1) d = m2.d * wahl([1, 2]);
      var y1 = zuf(-5, 5), x2 = x1 + d, y2 = Bz.add(B(y1), Bz.mul(m2, B(d)));
      var b2 = Bz.sub(B(y1), Bz.mul(m2, B(x1))), p2 = FK.trim([b2, m2]);
      var P1 = FK.punkt("P₁", FK.zahl(x1, 0), FK.zahl(y1, 0)), P2 = FK.punkt("P₂", FK.zahl(x2, 0), FK.btxt(y2));
      return { text: t("aufg2P", { p1: P1, p2: P2 }), eingabe: eingabeTxt(p2), schritte: [
        { art: "zahl", q: "qM", h: "h2Pm", soll: m2, weg: function(){ return zeilen(["m = (y₂ − y₁) : (x₂ − x₁)", "m = (" + bt(y2) + " − " + kl(B(y1)) + ") : (" + (x2) + " − " + kl(B(x1)) + ") = " + bt(Bz.sub(y2, B(y1))) + " : " + d + " = " + bt(m2)]); } },
        { art: "zahl", q: "qBb", h: "h2Pb", soll: b2, weg: function(){ return zeilen(["y₁ = m · x₁ + t  ⇒  t = y₁ − m · x₁", "t = " + y1 + " − " + kl(m2) + " · " + kl(B(x1)) + " = " + bt(b2)]); } },
        { art: "zahlen", q: "qNst", h: "hNstLin", soll: [Bz.div(Bz.neg(b2), m2)], weg: function(){ return lw(p2, "f(x)"); } } ] };
    },
    quadratisch1: function(){
      var a = wahl([B(1), B(-1), B(2), B(-2), B(1, 2), B(-1, 2)]), p;
      if(Math.random() < 0.75){
        var r1 = zuf(-5, 4), r2 = Math.random() < 0.15 ? r1 : zuf(r1 + 1, 6);
        p = FK.pmul(FK.pmul(poly([a]), lin(1, r1)), lin(1, r2));
      } else {
        var dd = zuf(-4, 4), e = (Bz.num(a) > 0 ? 1 : -1) * zuf(1, 5);
        p = FK.padd(FK.pmul(poly([a]), FK.pmul(lin(1, dd), lin(1, dd))), poly([e]));
      }
      var A = FK.analyse(p), xs = Bz.div(Bz.neg(p[1]), Bz.mul(B(2), p[2])), ys = FK.wertB(p, xs);
      var D = Bz.sub(Bz.mul(p[1], p[1]), Bz.mul(B(4), Bz.mul(p[2], p[0])));
      return { text: "f(x) = " + FK.ptxt(p), eingabe: eingabeTxt(p), schritte: [
        { art: "wahl", q: "qOeff", h: "hOeff", optionen: ["uOben", "uUnten"], soll: Bz.num(a) > 0 ? "uOben" : "uUnten", weg: function(){ return zeilen(["a = " + bt(p[2]) + (Bz.num(p[2]) > 0 ? " > 0" : " < 0")]); } },
        { art: "punkt", q: "qS", h: "hS", soll: [xs, ys], weg: function(){ return zeilen(["x<sub>S</sub> = −b : (2a) = " + bt(Bz.neg(p[1])) + " : " + kl(Bz.mul(B(2), p[2])) + " = " + bt(xs), "y<sub>S</sub> = f(" + bt(xs) + ") = " + bt(ys)]) + (window.FE && !Bz.null(p[1] || B(0)) ? '<div class="lw-h">' + FE.t("oder") + "</div>" + FE.html(p, false) : ""); } },
        { art: "zahl", q: "qD", h: "hD", soll: D, weg: function(){ return zeilen(["D = b² − 4ac = " + kl(p[1]) + "² − 4 · " + kl(p[2]) + " · " + kl(p[0]) + " = " + bt(D)]); } },
        { art: "zahlen", q: "qNst", h: "hNstQ", soll: A.nst.map(function(z){ return z.b; }), weg: function(){ return lw(p, "f(x)"); } },
        { art: "zahl", q: "qY", h: "hY", soll: p[0], weg: function(){ return zeilen(["f(0) = c = " + bt(p[0])]); } } ] };
    },
    polynom: function(){
      if(Math.random() < 0.3){
        var rs = mischen([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3).sort(function(u, v){ return u - v; }), k = wahl([1, -1]);
        var p0 = poly([k]); rs.forEach(function(r){ p0 = FK.pmul(p0, lin(1, r)); });
        return { text: "f(x) = " + (k < 0 ? M : "") + faktTxt(rs), eingabe: eingabeTxt(p0), schritte: [
          { art: "zahlen", q: "qNst", h: "hNstP", soll: rs.map(function(r){ return B(r); }), weg: function(){ return (window.FL ? '<div class="lw-h">' + FL.tx("null_") + "</div>" : "") + zeilen(rs.map(function(r){ return (r === 0 ? "x" : faktTxt([r]).slice(1, -1)) + " = 0  ⇒  x = " + bt(B(r)); })); } },
          { art: "zahl", q: "qY", h: "hY", soll: p0[0], weg: function(){ return einsetzenWeg(p0, B(0), "f"); } } ] };
      }
      var u = zuf(-3, 2), v = zuf(u + 1, 3), kk = wahl([1, -1]), c = zuf(-5, 5);
      var p = poly([c, 6 * u * v * kk, -3 * (u + v) * kk, 2 * kk]);
      var A = FK.analyse(p), H = A.ext.filter(function(e){ return e.art === "H"; })[0], T = A.ext.filter(function(e){ return e.art === "T"; })[0], W = A.wp[0];
      var pk = function(e){ return [e.z.b, FK.wertB(p, e.z.b)]; };
      return { text: "f(x) = " + FK.ptxt(p), eingabe: eingabeTxt(p), schritte: [
        { art: "poly", q: "qA1", h: "hA1", soll: A.a1, weg: function(){ return ablWeg(p, "f′(x)"); } },
        { art: "poly", q: "qA2", h: "hA2", soll: A.a2, weg: function(){ return ablWeg(A.a1, "f″(x)"); } },
        { art: "zahlen", q: "qKand", h: "hKand", soll: [B(u), B(v)], weg: function(){ return lw(A.a1, "f′(x)"); } },
        { art: "punkt", q: "qH", h: "hH", soll: pk(H), weg: function(){ var x = H.z.b; return zeilen(["f″(" + bt(x) + ") = " + bt(FK.wertB(A.a2, x)) + " < 0  ⇒  H", "f(" + bt(x) + ") = " + bt(FK.wertB(p, x)), "H" + FK.punkt("", bt(x), bt(FK.wertB(p, x)))]); } },
        { art: "punkt", q: "qT", h: "hT", soll: pk(T), weg: function(){ var x = T.z.b; return zeilen(["f″(" + bt(x) + ") = " + bt(FK.wertB(A.a2, x)) + " > 0  ⇒  T", "f(" + bt(x) + ") = " + bt(FK.wertB(p, x)), "T" + FK.punkt("", bt(x), bt(FK.wertB(p, x)))]); } },
        { art: "punkt", q: "qW", h: "hW", soll: pk(W), weg: function(){ var x = W.z.b; return lw(A.a2, "f″(x)") + zeilen(["f(" + bt(x) + ") = " + bt(FK.wertB(p, x)), "W" + FK.punkt("", bt(x), bt(FK.wertB(p, x)))]); } } ] };
    },
    rational: function(){
      var v = zuf(1, 4), z, n, tx;
      if(v === 1){ // (a(x − z)) / (x − p)
        var pp = zuf(-4, 4), zz = zuf(-4, 4); while(zz === pp) zz = zuf(-4, 4); var a = wahl([1, 2, -1, 3]);
        z = FK.pmul(poly([a]), lin(1, zz)); n = lin(1, pp);
      } else if(v === 2){ // hebbare Lücke
        var q = mischen([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3);
        z = FK.pmul(lin(1, q[0]), lin(1, q[1])); n = FK.pmul(lin(1, q[0]), lin(1, q[2]));
      } else if(v === 3){ // c / (x² − p²)
        var s = zuf(1, 3), c = wahl([1, 2, 4, -2]);
        z = poly([c]); n = FK.pmul(lin(1, s), lin(1, -s));
      } else { // schräg: (x² − s²)/(x − p) oder (x² + q)/(x − p)
        var p4 = wahl([-3, -2, -1, 1, 2, 3]), s4 = zuf(1, 3); while(s4 === Math.abs(p4)) s4 = zuf(1, 4);
        z = Math.random() < 0.6 ? poly([-s4 * s4, 0, 1]) : poly([zuf(1, 4), 0, 1]); n = lin(1, p4);
      }
      var A = FR.analyse(z, n);
      tx = "f(x) = " + (v === 1 ? (a === 1 ? "" : a === -1 ? M : a) + faktTxt([zz]) + " / " + faktTxt([pp])
                       : v === 2 ? faktTxt([q[0], q[1]]) + " / (" + faktTxt([q[0], q[2]]) + ")"
                       : klammerP(z) + " / " + klammerP(n));
      return { text: tx, eingabe: klammerP(z).replace(/−/g, "-") + "/" + klammerP(n).replace(/−/g, "-"), schritte: [
        { art: "zahlen", q: "qLuecken", h: "hLuecken", soll: A.luecken.map(function(l){ return l.b; }), weg: function(){ return lw(n); } },
        { art: "zahlen", q: "qPole", h: "hPole", soll: A.pole.map(function(p){ return p.z.b; }), weg: function(){ return zaehlerAnLuecken(); } },
        { art: "zahlen", q: "qHebbar", h: "hHebbar", soll: A.hebbar.map(function(h){ return h.z.b; }), weg: function(){ return zaehlerAnLuecken(); } },
        { art: "zahlen", q: "qNst", h: "hNstR", soll: A.nst.map(function(s){ return s.b; }), weg: function(){ return lw(z) + zeilen([A.nst.length ? "x = " + A.nst.map(function(s){ return bt(s.b); }).join("; ") + "   (" + FK.ptxt(n) + " ≠ 0)" : "–"]); } },
        { art: "poly", q: "qAsym", h: "hAsym", soll: A.asym.q, praefix: "y =", weg: function(){
            if(FK.grad(z) < FK.grad(n)) return zeilen(["y = 0"]);
            var r = FK.padd(z, FK.pneg(FK.pmul(A.asym.q, n)));
            return zeilen(["(" + FK.ptxt(z) + ") : (" + FK.ptxt(n) + ") = " + FK.ptxt(A.asym.q) + (FK.grad(FK.trim(r)) >= 0 && !(FK.trim(r).length === 1 && Bz.null(FK.trim(r)[0])) ? " + " + klammerP(r) + " / (" + FK.ptxt(n) + ")" : ""), "y = " + FK.ptxt(A.asym.q)]); } } ] };
      function zaehlerAnLuecken(){ return zeilen(A.luecken.map(function(l){ var w = FK.wertB(z, l.b); return "Z(" + bt(l.b) + ") = " + bt(w) + (Bz.null(w) ? " = 0" : " ≠ 0"); })); }
    }
  };

  // ---------- Eingaben lesen ----------
  function zahlLesen(s){
    s = String(s || "").trim().replace(/^x\s*[₀-₉0-9]*\s*=\s*/i, "");
    if(!s) throw { code: "uLeer" };
    var p = FK.parse(s); if(FK.grad(p) > 0) throw { code: "uLesen" };
    return p[0];
  }
  function mengeLesen(s){
    s = String(s || "").trim();
    if(/^(∅|\{\s*\}|-|—|–)$/.test(s) || s.toLowerCase() === t("keine").toLowerCase()) return [];
    if(!s) throw { code: "uLeer" };
    // 14.12.2026: „x = 6“ bzw. „x₁ = 1; x₂ = 2“ zulassen – vorher wurde eine einzelne Lösung mit „x =“ an den Leerzeichen zerlegt und abgelehnt
    var teile = s.split(/[;|]/).map(function(x){ return x.trim().replace(/^x\s*[₀-₉0-9]*\s*=\s*/i, "").trim(); }).filter(Boolean);
    if(!teile.length) throw { code: "uLeer" };
    if(teile.length === 1 && /\s/.test(teile[0]) && !/[+*\/^]/.test(teile[0].replace(/^-/, ""))) teile = teile[0].split(/\s+/);
    return teile.map(zahlLesen);
  }
  function gleichZ(a, b){ return a.n === b.n && a.d === b.d; }
  function mengeGleich(ist, soll){
    var u = []; ist.forEach(function(x){ if(!u.some(function(y){ return gleichZ(x, y); })) u.push(x); });
    return u.length === soll.length && soll.every(function(s){ return u.some(function(x){ return gleichZ(x, s); }); });
  }
  function polyGleich(a, b){ a = FK.trim(a); b = FK.trim(b); return a.length === b.length && a.every(function(c, i){ return gleichZ(c, b[i]); }); }
  function pruefe(st, w){
    if(st.art === "wahl") return w.wahl === st.soll;
    if(st.art === "zahl") return gleichZ(zahlLesen(w.a), st.soll);
    if(st.art === "zahlen") return mengeGleich(mengeLesen(w.a), st.soll);
    if(st.art === "punkt") return gleichZ(zahlLesen(w.x), st.soll[0]) && gleichZ(zahlLesen(w.y), st.soll[1]);
    if(st.art === "poly"){ var s = String(w.a || "").replace(/^\s*(f\s*['′″]*\s*\(\s*x\s*\)|y)\s*=\s*/i, ""); if(!s.trim()) throw { code: "uLeer" }; return polyGleich(FK.parse(s), st.soll); }
    return false;
  }
  function loesungTxt(st){
    if(st.art === "wahl") return t(st.soll);
    if(st.art === "zahl") return FK.btxt(st.soll) + (st.einheit ? " " + st.einheit : "");
    if(st.art === "zahlen") return st.soll.length ? "x = " + st.soll.slice().sort(function(a, b){ return Bz.num(a) - Bz.num(b); }).map(FK.btxt).join("; ") : t("keine");
    if(st.art === "punkt") return FK.punkt("", FK.btxt(st.soll[0]), FK.btxt(st.soll[1]));
    return (st.praefix ? st.praefix + " " : "") + FK.ptxt(st.soll);
  }

  // ---------- Aufgaben-Engine (14.12.2026) ----------
  // Eine Aufgabe = alle Schritte. Antwort = Liste der Schritt-Antworten (Text bzw. { x, y } / { wahl }).
  // Gemeldet wird, wenn alle Schritte erledigt sind: richtig = jeder Schritt im ersten Versuch; „Tipp“ zählt als Hinweis.
  var THEMA = { linear: "lineare-funktionen", quadratisch: "quadratische-funktionen", polynom: "ganzrationale-funktionen", rational: "gebrochen-rationale-funktionen" };
  function antwortVon(st){
    if(st.art === "wahl") return { wahl: st.soll };
    if(st.art === "punkt") return { x: FK.btxt(st.soll[0]), y: FK.btxt(st.soll[1]) };
    if(st.art === "zahlen") return st.soll.length ? st.soll.map(FK.btxt).join("; ") : "∅";
    if(st.art === "zahl") return FK.btxt(st.soll);
    return FK.ptxt(st.soll);
  }
  var TASKS = {}, STUFEN = { linear: [1, 2, 3, 4], quadratisch: [1, 2, 3] };   // 19.12.2026: linear Stufe 4 (Sachzusammenhang)
  function registriere(typ){   // nur der Typ der eigenen Seite (rational braucht /funktionen/rational.js)
    if(!window.MS_TASK || !THEMA[typ] || TASKS[typ]) return;
    TASKS[typ] = MS_TASK.register({ id: "math.funktion." + typ, topics: [THEMA[typ]], levels: STUFEN[typ] || [1],
      generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return GEN[typ](level || 1); }); },
      check: function(A, ans){
        if(!Array.isArray(ans) || ans.length !== A.schritte.length) return { ok: false, ungueltig: "leer" };
        try { return { ok: A.schritte.every(function(st, i){ var w = ans[i]; return pruefe(st, typeof w === "object" && w ? w : { a: w }); }) }; }
        catch(e){ return { ok: false, ungueltig: e && e.code === "uLeer" ? "leer" : "lesen" }; }
      },
      answer: function(A){ return A.schritte.map(antwortVon); }
    });
  }

  // ---------- Oberfläche ----------
  function Uebung(box, typ, oeffnen){
    this.box = box; this.typ = typ; this.oeffnen = oeffnen; this.richtig = 0; this.gesamt = 0;
    this.stufe = 1; try { this.stufe = +(localStorage.getItem("msFuStufe:" + typ) || 1) || 1; } catch(e){}
    this.neu();
  }
  Uebung.prototype.neu = function(){
    var lv = STUFEN[this.typ] && STUFEN[this.typ].indexOf(this.stufe) >= 0 ? this.stufe : 1;
    this.aufg = TASKS[this.typ] ? MS_TASK.erzeuge(TASKS[this.typ].id, { anzeige: false, level: lv }) : GEN[this.typ](lv);
    if(this.aufg.__t && this.aufg.__t.level && STUFEN[this.typ]) this.stufe = this.aufg.__t.level;
    this.zust = this.aufg.schritte.map(function(){ return { w: {}, versuche: 0, fertig: false, ok: false, meldung: null, tipp: false, gezeigt: false }; });
    this.render();
  };
  Uebung.prototype.aktuell = function(){ for(var i = 0; i < this.zust.length; i++) if(!this.zust[i].fertig) return i; return this.zust.length; };
  Uebung.prototype.render = function(){
    var self = this, a = this.aufg, ak = this.aktuell(), h = "";
    h += '<div class="u-kopf"><span>' + t("uPunkte") + ": <b>" + this.richtig + " / " + this.gesamt + '</b></span><button type="button" class="knopf hell" data-u="neu">' + t("uNeu") + "</button></div>";
    if(STUFEN[this.typ]) h += '<div class="u-stufen" role="group" aria-label="' + esc(t("uStufe")) + '"><span>' + t("uStufe") + ":</span>" + STUFEN[this.typ].map(function(n){ return '<button type="button" class="knopf hell' + (self.stufe === n ? " u-gewaehlt" : "") + '" data-stufe="' + n + '" aria-pressed="' + (self.stufe === n) + '">' + n + " · " + t("uS" + n) + "</button>"; }).join("") + "</div>";
    h += '<div class="u-aufgabe">' + f(a.tk ? t(a.tk, a.tv) : a.text) + "</div>";
    h += '<div class="u-hilfe">' + t("uHilfe") + "</div>";
    a.schritte.forEach(function(st, i){
      if(i > ak) return;
      var z = self.zust[i], dis = z.fertig ? " disabled" : "";
      h += '<section class="karte u-schritt' + (z.fertig ? (z.ok ? " u-ok" : " u-gez") : "") + '" data-i="' + i + '"><h2>' + (i + 1) + ". " + t(st.q, st.qv) + "</h2>";
      if(st.art === "wahl"){
        h += '<div class="u-wahl">' + st.optionen.map(function(o){ return '<button type="button" class="knopf hell' + (z.w.wahl === o ? " u-gewaehlt" : "") + '" data-wahl="' + o + '"' + dis + ">" + t(o) + "</button>"; }).join("") + "</div>";
      } else if(st.art === "punkt"){
        h += '<div class="u-zeile" dir="ltr"><label>x = <input data-f="x" data-bruch value="' + esc(z.w.x) + '"' + dis + '></label><label>y = <input data-f="y" data-bruch value="' + esc(z.w.y) + '"' + dis + "></label></div>";
      } else {
        var pre = st.art === "poly" ? (st.praefix || (st.q === "qA1" ? "f′(x) =" : st.q === "qA2" ? "f″(x) =" : "")) : (st.art === "zahlen" ? "x =" : (st.praefix || ""));
        h += '<div class="u-zeile" dir="ltr"><label>' + pre + ' <input data-f="a"' + (st.art === "zahl" ? " data-bruch" : "") + ' value="' + esc(z.w.a) + '"' + dis + (st.art === "poly" ? ' class="u-breit"' : "") + ">" + (st.einheit ? ' <span class="u-einh">' + esc(st.einheit) + "</span>" : "") + "</label>" +   // 09.12.2026: Zahl-Antworten auch als Bruch (bruchfeld.js)
             (st.art === "zahlen" && !z.fertig ? '<button type="button" class="knopf hell" data-u="keine">' + t("keine") + "</button>" : "") + "</div>";
      }
      if(!z.fertig) h += '<div class="u-knoepfe"><button type="button" class="knopf" data-u="pruefen">' + t("uPruefen") + '</button><button type="button" class="knopf hell" data-u="tipp">' + t("uTipp") + '</button><button type="button" class="knopf hell" data-u="zeigen">' + t("uZeigen") + "</button></div>";
      if(z.meldung) h += '<div class="u-meldung ' + (z.ok ? "gut" : "schlecht") + '">' + t(z.meldung) + "</div>";
      if(z.tipp && !z.fertig) h += '<div class="u-tipp">💡 ' + mt(t(st.h)) + "</div>";
      if(z.gezeigt) h += '<div class="u-loesung">' + t("uLoesung") + " " + f(loesungTxt(st)) + "</div>";
      if(z.fertig && st.weg){ var wg = ""; try { wg = st.weg(); } catch(e){ wg = ""; } if(wg) h += '<details class="rw u-rw"' + (z.gezeigt ? " open" : "") + "><summary>" + t("rwT") + "</summary><div>" + wg + "</div></details>"; }
      h += "</section>";
    });
    if(ak >= a.schritte.length){
      var erst = this.zust.filter(function(z){ return z.ok && z.versuche === 1; }).length;
      h += '<section class="karte u-ende"><b>🎉 ' + t("uFertig", { r: erst, n: a.schritte.length }) + '</b><div class="u-knoepfe"><button type="button" class="knopf" data-u="neu">' + t("uNeu") + '</button><button type="button" class="knopf hell" data-u="graph">' + t("uGraph") + "</button></div></section>";
    }
    this.box.innerHTML = h;
    this.box.querySelectorAll("input").forEach(function(inp){
      inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("spellcheck", "false");
      inp.addEventListener("input", function(){ self.zust[+inp.closest(".u-schritt").dataset.i].w[inp.dataset.f] = inp.value; });
      inp.addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); self.pruefen(+inp.closest(".u-schritt").dataset.i); } });
    });
    this.box.querySelectorAll("[data-stufe]").forEach(function(b){ b.addEventListener("click", function(){ self.stufe = +b.dataset.stufe; try { localStorage.setItem("msFuStufe:" + self.typ, String(self.stufe)); } catch(e){} self.neu(); }); });
    this.box.querySelectorAll("[data-wahl]").forEach(function(b){ b.addEventListener("click", function(){ var i = +b.closest(".u-schritt").dataset.i; self.zust[i].w.wahl = b.dataset.wahl; self.pruefen(i); }); });
    this.box.querySelectorAll("[data-u]").forEach(function(b){
      b.addEventListener("click", function(){
        var u = b.dataset.u, s = b.closest(".u-schritt"), i = s ? +s.dataset.i : -1;
        if(u === "neu") self.neu();
        else if(u === "graph") self.oeffnen(self.aufg.eingabe);
        else if(u === "pruefen") self.pruefen(i);
        else if(u === "tipp"){ if(!self.zust[i].tipp && self.aufg.__t) self.aufg.__t.hints++; self.zust[i].tipp = true; self.render(); }
        else if(u === "zeigen"){ var z = self.zust[i]; z.gezeigt = true; z.fertig = true; z.ok = false; z.meldung = null; if(!z.versuche){ z.versuche = 1; self.gesamt++; } self.melden(); self.render(); }
        else if(u === "keine"){ self.zust[i].w.a = "∅"; self.render(); }
      });
    });
    // 19.12.2026 (Wunsch Markus): Hilfe zum Eingeben von Hochzahlen (x²) bei offenen Funktions-Eingaben (/hoch-tipp.js)
    if(window.MS_HOCH) this.box.querySelectorAll(".u-schritt:not(.u-ok):not(.u-gez) input.u-breit").forEach(function(inp){ var z = inp.closest(".u-zeile"); if(z) MS_HOCH.leiste(z, inp.closest(".u-schritt")); });
    var offen = this.box.querySelector(".u-schritt:not(.u-ok):not(.u-gez) input");
    if(offen && this.fokus) offen.focus();
  };
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  Uebung.prototype.pruefen = function(i){
    var st = this.aufg.schritte[i], z = this.zust[i];
    var ok;
    try { ok = pruefe(st, z.w); } catch(e){ z.meldung = e.code === "uLeer" ? "uLeer" : "uLesen"; z.ok = false; this.fokus = true; this.render(); return; }
    z.versuche++;
    if(z.versuche === 1) this.gesamt++;
    if(ok){ z.ok = true; z.fertig = true; z.meldung = "uRichtig"; if(z.versuche === 1) this.richtig++; }
    else { z.meldung = "uFalsch"; if(z.versuche >= 2) z.tipp = true; }
    this.melden(); this.fokus = true; this.render();
  };
  Uebung.prototype.melden = function(){
    if(!this.aufg.__t || this.aktuell() < this.zust.length) return;
    var Z = this.zust;
    MS_TASK.melde(this.aufg, Z.every(function(z){ return z.ok && z.versuche === 1; }), { shown: Z.some(function(z){ return z.gezeigt; }), tries: Math.max.apply(null, Z.map(function(z){ return z.versuche || 1; })) });
  };
  // Reiter „Untersuchen | Üben“ in eine Funktionsseite einbauen.
  // Erwartet #modErk, #modUeb, #erkunden, #ueben und das Formular #form mit #eingabe.
  function einbauen(typ){
    registriere(typ);
    var bErk = document.getElementById("modErk"), bUeb = document.getElementById("modUeb");
    var erk = document.getElementById("erkunden"), box = document.getElementById("ueben"), ueb = null;
    var basis = window.MS_LANG && window.MS_LANG.apply;
    function zeige(m){
      var u = m === "ueb";
      bErk.setAttribute("aria-selected", u ? "false" : "true"); bUeb.setAttribute("aria-selected", u ? "true" : "false");
      erk.hidden = u; box.hidden = !u;
      if(u && !ueb) ueb = new Uebung(box, typ, oeffnen);
      if(!u && basis) basis(FK.getLang()); // Graph mit echter Größe neu zeichnen
      try { sessionStorage.setItem("msFuModus", m); } catch(e){}
    }
    function oeffnen(eingabe){
      zeige("erk");
      var tMB = document.getElementById("tabMB"); if(tMB && tMB.getAttribute("aria-selected") !== "true") tMB.click();
      document.getElementById("eingabe").value = eingabe;
      var form = document.getElementById("form");
      if(form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit", { cancelable: true }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function texte(){ bErk.textContent = t("mErk"); bUeb.textContent = t("mUeb"); if(ueb) ueb.render(); }
    bErk.addEventListener("click", function(){ zeige("erk"); });
    bUeb.addEventListener("click", function(){ zeige("ueb"); });
    if(window.MS_LANG) window.MS_LANG.apply = function(l){ basis(l); texte(); };
    texte();
    var start = null; try { start = sessionStorage.getItem("msFuModus"); } catch(e){}
    var v = window.MS_TASK && MS_TASK.vorgabe();   // Runde/Wiederholen: ?aufgabe=math.funktion.<typ>:1:<startwert>
    if(start === "ueb" || (v && v.type.indexOf("math.funktion." + typ) === 0) || /[?&]tab=ueben/.test(location.search)) zeige("ueb");   // 20.12.2026: auch Karten-Typ …mix und ?tab=ueben
  }
  return { einbauen: einbauen, Uebung: Uebung, GEN: GEN, pruefe: pruefe, loesungTxt: loesungTxt };
})();
