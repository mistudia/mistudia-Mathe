// ============================================================
// gleichungen/gen.js – Aufgaben-Generator für lineare Gleichungen (MS_GL)
// 09.12.2026 (Wunsch Markus): gemeinsam genutzt von /gleichungen/ (Üben mit Lösungsweg)
// und /waage/ (Knopf „Neue Aufgabe“). Jede Aufgabe hat eine ganzzahlige Lösung.
//   MS_GL.neu(stufe)   → { stufe, x, zeilen: [{ L, R, op }], wl, wr }
//       zeilen: Lösungsweg, eine Gleichung pro Zeile (L = R), op = Umformung zur nächsten Zeile
//       wl / wr: linke/rechte Seite in Waage-Schreibweise (z. B. "3x+2", "1/4(x+3)")
//   MS_GL.stufen()     → Namen der Stufen in der Sprache (1–5, dazu „gemischt“ = 0)
//   MS_GL.t(key)       → kurze gemeinsame Texte
// Stufen: 1 ein Schritt · 2 zwei Schritte · 3 x auf beiden Seiten · 4 Klammern · 5 Brüche
// ============================================================
(function(){
  "use strict";
  var T = {
    de: { s8: "8 · Quadratische Gleichungen", pq: "p-q-Formel", aus: "x ausklammern", nul: "ein Faktor ist 0", wz: "Wurzel ziehen", keine: "keine Lösung", nf: "Normalform", s7: "7 · Dezimalzahlen & Brüche", zf: "zusammenfassen", s6: "6 · Textaufgaben", ta: "Seiten tauschen", s0: "Gemischt", s1: "1 · Ein Schritt", s2: "2 · Zwei Schritte", s3: "3 · x auf beiden Seiten", s4: "4 · Klammern", s5: "5 · Brüche", kl: "Klammer auflösen" },
    en: { s8: "8 · Quadratic equations", pq: "p-q formula", aus: "factor out x", nul: "one factor is 0", wz: "take the square root", keine: "no solution", nf: "normal form", s7: "7 · Decimals & fractions", zf: "combine like terms", s6: "6 · Word problems", ta: "swap sides", s0: "Mixed", s1: "1 · One step", s2: "2 · Two steps", s3: "3 · x on both sides", s4: "4 · Brackets", s5: "5 · Fractions", kl: "expand the brackets" },
    es: { s8: "8 · Ecuaciones de segundo grado", pq: "fórmula p-q", aus: "sacar x factor común", nul: "un factor es 0", wz: "sacar la raíz", keine: "sin solución", nf: "forma normal", s7: "7 · Decimales y fracciones", zf: "agrupar términos", s6: "6 · Problemas", ta: "cambiar los lados", s0: "Mezcla", s1: "1 · Un paso", s2: "2 · Dos pasos", s3: "3 · x a ambos lados", s4: "4 · Paréntesis", s5: "5 · Fracciones", kl: "quitar paréntesis" },
    zh: { s8: "8 · 一元二次方程", pq: "p-q 公式", aus: "提取 x", nul: "有一个因数为 0", wz: "开平方", keine: "无解", nf: "标准形式", s7: "7 · 小数和分数", zf: "合并同类项", s6: "6 · 应用题", ta: "交换两边", s0: "混合", s1: "1 · 一步", s2: "2 · 两步", s3: "3 · 两边都有 x", s4: "4 · 括号", s5: "5 · 分数", kl: "去括号" },
    fr: { s8: "8 · Équations du second degré", pq: "formule p-q", aus: "mettre x en facteur", nul: "un facteur est nul", wz: "prendre la racine", keine: "pas de solution", nf: "forme normale", s7: "7 · Décimaux et fractions", zf: "réduire", s6: "6 · Problèmes", ta: "échanger les côtés", s0: "Mélangé", s1: "1 · Une étape", s2: "2 · Deux étapes", s3: "3 · x des deux côtés", s4: "4 · Parenthèses", s5: "5 · Fractions", kl: "développer" },
    ru: { s8: "8 · Квадратные уравнения", pq: "формула p-q", aus: "вынести x", nul: "один множитель равен 0", wz: "извлечь корень", keine: "нет решений", nf: "приведённый вид", s7: "7 · Десятичные и дроби", zf: "привести подобные", s6: "6 · Текстовые задачи", ta: "поменять стороны местами", s0: "Вперемешку", s1: "1 · Один шаг", s2: "2 · Два шага", s3: "3 · x с обеих сторон", s4: "4 · Скобки", s5: "5 · Дроби", kl: "раскрыть скобки" },
    ar: { s8: "8 · المعادلات التربيعية", pq: "صيغة p-q", aus: "إخراج x", nul: "أحد العاملين صفر", wz: "أخذ الجذر", keine: "لا حل", nf: "الصورة القياسية", s7: "7 · كسور عشرية وكسور", zf: "جمع الحدود المتشابهة", s6: "6 · مسائل كلامية", ta: "تبديل الطرفين", s0: "مختلطة", s1: "1 · خطوة واحدة", s2: "2 · خطوتان", s3: "3 · x في الطرفين", s4: "4 · أقواس", s5: "5 · كسور", kl: "فكّ الأقواس" },
    ja: { s8: "8 · 2次方程式", pq: "p-q 公式", aus: "x でくくる", nul: "どちらかの因数が 0", wz: "平方根をとる", keine: "解なし", nf: "標準形", s7: "7 · 小数と分数", zf: "同類項をまとめる", s6: "6 · 文章題", ta: "左右を入れかえる", s0: "ミックス", s1: "1 · 1ステップ", s2: "2 · 2ステップ", s3: "3 · 両辺に x", s4: "4 · かっこ", s5: "5 · 分数", kl: "かっこをはずす" },
    pt: { s8: "8 · Equações do 2.º grau", pq: "fórmula p-q", aus: "pôr x em evidência", nul: "um fator é 0", wz: "tirar a raiz", keine: "sem solução", nf: "forma normal", s7: "7 · Decimais e frações", zf: "juntar os termos semelhantes", s6: "6 · Problemas", ta: "trocar os lados", s0: "Misturado", s1: "1 · Um passo", s2: "2 · Dois passos", s3: "3 · x dos dois lados", s4: "4 · Parênteses", s5: "5 · Frações", kl: "eliminar os parênteses" },
    it: { s8: "8 · Equazioni di secondo grado", pq: "formula p-q", aus: "raccogliere x", nul: "un fattore è 0", wz: "estrarre la radice", keine: "nessuna soluzione", nf: "forma normale", s7: "7 · Decimali e frazioni", zf: "sommare i termini simili", s6: "6 · Problemi", ta: "scambiare i lati", s0: "Misto", s1: "1 · Un passaggio", s2: "2 · Due passaggi", s3: "3 · x da entrambi i lati", s4: "4 · Parentesi", s5: "5 · Frazioni", kl: "togliere le parentesi" }
  };
  // 19.12.2026 (serlo-Vergleich): Stufe 9 – lineare Ungleichungen
  (function(){ var U = {
    de: { s9: "9 · Ungleichungen", umd: "Zeichen umdrehen!", kl9: "Klammer auflösen", ueb: "auf allen drei Seiten" },
    en: { s9: "9 · Inequalities", umd: "flip the sign!", kl9: "expand the brackets", ueb: "on all three parts" },
    es: { s9: "9 · Inecuaciones", umd: "¡invierte el signo!", kl9: "quitar paréntesis", ueb: "en las tres partes" },
    zh: { s9: "9 · 不等式", umd: "不等号要变向！", kl9: "去括号", ueb: "三部分同时" },
    fr: { s9: "9 · Inéquations", umd: "inverser le signe !", kl9: "développer", ueb: "dans les trois parties" },
    ru: { s9: "9 · Неравенства", umd: "знак меняется!", kl9: "раскрыть скобки", ueb: "во всех трёх частях" },
    ar: { s9: "9 · المتباينات", umd: "اقلب الإشارة!", kl9: "فكّ الأقواس", ueb: "في الأجزاء الثلاثة" },
    ja: { s9: "9 · 不等式", umd: "不等号の向きが変わる！", kl9: "かっこをはずす", ueb: "3つの部分すべてで" },
    pt: { s9: "9 · Inequações", umd: "inverta o sinal!", kl9: "eliminar os parênteses", ueb: "nas três partes" },
    it: { s9: "9 · Disequazioni", umd: "inverti il segno!", kl9: "togliere le parentesi", ueb: "in tutte e tre le parti" }
  }; for(var l in U) if(T[l]) for(var k in U[l]) T[l][k] = U[l][k]; })();
  function lang(){ return window.MS_MATH_LANG && T[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de"; }
  function t(k){ return T[lang()][k] || T.de[k] || k; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function ohne0(a, b){ var v; do { v = zuf(a, b); } while(v === 0); return v; }

  // ---------- Schreibweise ----------
  var M = "−";
  // Zahlen ohne Rundungsreste (0.1 + 0.2); Dezimalpunkt – die Seite setzt je Sprache das Komma (Stufe 7)
  function f(v){ return String(Math.round(v * 1e6) / 1e6); }
  function n(v){ return v < 0 ? M + f(Math.abs(v)) : f(v); }
  function np(v){ return v < 0 ? "(" + M + f(Math.abs(v)) + ")" : f(v); }
  function ggT(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t0 = b; b = a % b; a = t0; } return a; }
  function bruch(p, q){ if(q < 0){ p = -p; q = -q; } return (p < 0 ? M : "") + fr(String(Math.abs(p)), String(q)); }            // negative Zahl in Klammern (für · und :)
  function lin(a, b){                                                                  // a·x + b als HTML
    var s = "";
    if(a !== 0) s = (a === 1 ? "" : a === -1 ? M : n(a)) + "x";
    if(b !== 0) s += s ? (b > 0 ? " + " + f(b) : " " + M + " " + f(Math.abs(b))) : n(b);
    return s || "0";
  }
  function w(a, b){                                                                    // a·x + b in Waage-Schreibweise
    var s = "";
    if(a !== 0) s = (a === 1 ? "" : a === -1 ? "-" : f(a)) + "x";
    if(b !== 0) s += s ? (b > 0 ? "+" + f(b) : f(b)) : f(b);
    return s || "0";
  }
  function fr(o, u){ return '<span class="gl-fr"><span>' + o + "</span><span>" + u + "</span></span>"; }
  function plusOp(v){ return v >= 0 ? "| " + M + " " + f(v) : "| + " + f(Math.abs(v)); }      // v auf beiden Seiten abziehen
  function z(L, R, op){ return { L: L, R: R, op: op || "" }; }

  // a·x = c  →  x = c : a  →  x = Lösung   (an zeilen anhängen; Lösung steht immer links: x = …)
  function teilen(Z, a, c){
    if(a === 1) return;
    if(a === -1){ Z[Z.length - 1].op = "| · (" + M + "1)"; Z.push(z("x", n(-c))); return; }
    Z[Z.length - 1].op = "| : " + np(a);
    // 09.12.2026 (Stufe 7): geht die Division nicht auf, steht die Lösung als (gekürzter) Bruch da
    if(Number.isInteger(a) && Number.isInteger(Math.round(c * 1e6) / 1e6) && Math.round(c) % a !== 0){
      c = Math.round(c); var g = ggT(c, a);
      Z.push(z("x", np(c) + " : " + np(a)));
      Z.push(z("x", bruch(c, a)));
      if(g > 1) Z.push(z("x", bruch(c / g, a / g)));
      if([2, 4, 5, 8, 10, 20, 25].indexOf(Math.abs(a / g)) >= 0) Z.push(z("x", n(c / a)));   // endlicher Dezimalbruch: auch als Dezimalzahl
      return;
    }
    Z.push(z("x", np(c) + " : " + np(a)));
    Z.push(z("x", n(c / a)));
  }

  // ---------- Stufen ----------
  function stufe1(){
    var x = zuf(1, 20), typ = wahl(["plus", "minus", "mal", "durch", "vorn"]), Z = [];
    if(typ === "plus"){ var a = zuf(2, 25); Z.push(z("x + " + a, String(x + a), "| " + M + " " + a)); Z.push(z("x", (x + a) + " " + M + " " + a)); Z.push(z("x", String(x))); return { x: x, Z: Z, wl: "x+" + a, wr: String(x + a) }; }
    if(typ === "vorn"){ var a2 = zuf(2, 25); Z.push(z(a2 + " + x", String(x + a2), "| " + M + " " + a2)); Z.push(z("x", (x + a2) + " " + M + " " + a2)); Z.push(z("x", String(x))); return { x: x, Z: Z, wl: a2 + "+x", wr: String(x + a2) }; }
    if(typ === "minus"){ var b = zuf(2, 15); x = b + zuf(1, 15); var r = x - b; Z.push(z("x " + M + " " + b, n(r), "| + " + b)); Z.push(z("x", n(r) + " + " + b)); Z.push(z("x", String(x))); return { x: x, Z: Z, wl: "x-" + b, wr: String(r) }; }
    if(typ === "mal"){ var c = zuf(2, 10); x = zuf(1, 12); Z.push(z(c + "x", String(c * x))); teilen(Z, c, c * x); return { x: x, Z: Z, wl: c + "x", wr: String(c * x) }; }
    var d = zuf(2, 9), e = zuf(2, 10); x = d * e;
    Z.push(z(fr("x", d), String(e), "| · " + d)); Z.push(z("x", e + " · " + d)); Z.push(z("x", String(x)));
    return { x: x, Z: Z, wl: "x/" + d, wr: String(e) };
  }
  function stufe2(){
    var x = ohne0(-6, 12), a = zuf(2, 9), b = ohne0(-20, 20), c = a * x + b, Z = [];
    if(Math.random() < 0.3){ // b + a·x = c
      Z.push(z(n(b) + (b ? " + " : "") + a + "x", n(c), plusOp(b)));
    } else Z.push(z(lin(a, b), n(c), plusOp(b)));
    Z.push(z(a + "x", n(c) + (b >= 0 ? " " + M + " " + b : " + " + Math.abs(b))));
    Z.push(z(a + "x", n(c - b)));
    teilen(Z, a, c - b);
    return { x: x, Z: Z, wl: w(a, b), wr: String(c) };
  }
  // a·x + b = c·x + d  (Lösungsweg ab einer beliebigen ersten Zeile)
  function beideSeiten(Z, a, b, c, d){
    if(a > c){
      Z[Z.length - 1].op = "| " + M + " " + (c === 1 ? "" : c) + "x";
      if(c < 0) Z[Z.length - 1].op = "| + " + (c === -1 ? "" : Math.abs(c)) + "x";
      Z.push(z(lin(a - c, b), n(d), plusOp(b)));
      Z.push(z(lin(a - c, 0), n(d) + (b >= 0 ? " " + M + " " + b : " + " + Math.abs(b))));
      Z.push(z(lin(a - c, 0), n(d - b)));
      teilen(Z, a - c, d - b);
    } else { // x-Term links abziehen → x rechts; danach Seiten tauschen
      Z[Z.length - 1].op = a < 0 ? "| + " + (a === -1 ? "" : Math.abs(a)) + "x" : "| " + M + " " + (a === 1 ? "" : a) + "x";
      Z.push(z(n(b), lin(c - a, d), plusOp(d)));
      Z.push(z(n(b) + (d >= 0 ? " " + M + " " + d : " + " + Math.abs(d)), lin(c - a, 0)));
      Z.push(z(n(b - d), lin(c - a, 0), "#tausch"));
      Z.push(z(lin(c - a, 0), n(b - d)));
      teilen(Z, c - a, b - d);
    }
  }
  function stufe3(){
    var x = ohne0(-8, 10), a, c;
    do { a = zuf(1, 9); c = zuf(1, 9); } while(a === c);
    var b = ohne0(-15, 15), d = (a - c) * x + b, Z = [];
    if(d === 0) d = 0;
    Z.push(z(lin(a, b), lin(c, d)));
    beideSeiten(Z, a, b, c, d);
    return { x: x, Z: Z, wl: w(a, b), wr: w(c, d) };
  }
  function stufe4(){
    var x = ohne0(-6, 10), a = zuf(2, 6), b = ohne0(-9, 9), Z = [], innen = lin(1, b);
    var L = a + "(" + innen + ")", wl = a + "(" + w(1, b) + ")";
    if(Math.random() < 0.5){ // a(x + b) = c
      var c0 = a * (x + b);
      Z.push(z(L, n(c0), "#kl"));
      Z.push(z(lin(a, a * b), n(c0), plusOp(a * b)));
      Z.push(z(a + "x", n(c0) + (a * b >= 0 ? " " + M + " " + a * b : " + " + Math.abs(a * b))));
      Z.push(z(a + "x", n(c0 - a * b)));
      teilen(Z, a, c0 - a * b);
      return { x: x, Z: Z, wl: wl, wr: String(c0) };
    }
    var c; do { c = zuf(1, 8); } while(c === a);
    var d = a * (x + b) - c * x;
    Z.push(z(L, lin(c, d), "#kl"));
    Z.push(z(lin(a, a * b), lin(c, d)));
    beideSeiten(Z, a, a * b, c, d);
    return { x: x, Z: Z, wl: wl, wr: w(c, d) };
  }
  function stufe5(){
    var a = zuf(2, 8), Z = [];
    if(Math.random() < 0.5){ // x/a + b = c
      var q = ohne0(-6, 10), x = a * q, b = ohne0(-12, 12), c = q + b;
      Z.push(z(fr("x", a) + (b > 0 ? " + " + b : " " + M + " " + Math.abs(b)), n(c), plusOp(b)));
      Z.push(z(fr("x", a), n(c) + (b >= 0 ? " " + M + " " + b : " + " + Math.abs(b))));
      Z.push(z(fr("x", a), n(q), "| · " + a));
      Z.push(z("x", np(q) + " · " + a));
      Z.push(z("x", n(x)));
      return { x: x, Z: Z, wl: "x/" + a + (b > 0 ? "+" + b : String(b)), wr: String(c) };
    }
    // (x + b)/a = c
    var c2 = ohne0(-6, 9), b2 = ohne0(-10, 10), x2 = a * c2 - b2;
    Z.push(z(fr(lin(1, b2), a), n(c2), "| · " + a));
    Z.push(z(lin(1, b2), np(c2) + " · " + a));
    Z.push(z(lin(1, b2), n(a * c2), plusOp(b2)));
    Z.push(z("x", n(a * c2) + (b2 >= 0 ? " " + M + " " + b2 : " + " + Math.abs(b2))));
    Z.push(z("x", n(x2)));
    return { x: x2, Z: Z, wl: "1/" + a + "(" + w(1, b2) + ")", wr: String(c2) };
  }
  // a·x + b = c (letzte Zeile in Z) → x
  function zweiSchritte(Z, a, b, c){
    if(b !== 0){ Z[Z.length - 1].op = plusOp(b); Z.push(z(lin(a, 0), n(c) + (b >= 0 ? " " + M + " " + b : " + " + Math.abs(b)))); Z.push(z(lin(a, 0), n(c - b))); }
    teilen(Z, a, c - b);
  }
  // Lösungsweg ab der letzten Zeile a·x + b = c·x + d (c = 0: nur rechts eine Zahl)
  function loese(Z, a, b, c, d){ if(c === 0) zweiSchritte(Z, a, b, d); else beideSeiten(Z, a, b, c, d); return Z; }
  // Stufe 7 (09.12.2026): Dezimalzahlen und Lösungen als Bruch
  function stufe7(){
    var typ = wahl(["dez1", "dez2", "br1", "br2", "br3", "br4", "br4", "br5"]), Z = [];
    if(typ === "br4"){ // 🆕 09.12.2026: Bruch vor x in der Aufgabe, z. B. ½x + 3 = 5  →  · Kehrwert
      var q4 = zuf(2, 5), p4; do { p4 = zuf(1, q4 + 1); } while(p4 === q4 || ggT(p4, q4) !== 1);
      var k4 = ohne0(-4, 6), x4 = q4 * k4, b5 = ohne0(-12, 12), r4 = p4 * k4, c4 = r4 + b5, fx = fr(String(p4), String(q4)) + "x";
      var kw = p4 === 1 ? String(q4) : fr(String(q4), String(p4));
      Z.push(z(fx + (b5 > 0 ? " + " + b5 : " " + M + " " + Math.abs(b5)), n(c4), plusOp(b5)));
      Z.push(z(fx, n(c4) + (b5 >= 0 ? " " + M + " " + b5 : " + " + Math.abs(b5))));
      Z.push(z(fx, n(r4), "| · " + kw));
      Z.push(z("x", np(r4) + " · " + kw));
      if(p4 > 1) Z.push(z("x", bruch(r4 * q4, p4)));
      Z.push(z("x", n(x4)));
      return { x: x4, Z: Z, wl: p4 + "/" + q4 + "x" + (b5 > 0 ? "+" + b5 : String(b5)), wr: String(c4) };
    }
    if(typ === "br5"){ // 🆕 09.12.2026: Brüche als Zahlen, z. B. 3x − ¼ = ¾
      var a5 = zuf(1, 4), q5 = zuf(3, 9), p5, r5, s5 = wahl([1, -1]), m5;
      do { p5 = zuf(1, q5 - 1); r5 = ohne0(-q5 * 2, q5 * 3); m5 = r5 - s5 * p5; } while(ggT(p5, q5) !== 1 || ggT(r5, q5) !== 1 || m5 === 0);
      Z.push(z(lin(a5, 0) + (s5 > 0 ? " + " : " " + M + " ") + fr(String(p5), String(q5)), bruch(r5, q5), s5 > 0 ? "| " + M + " " + fr(String(p5), String(q5)) : "| + " + fr(String(p5), String(q5))));
      Z.push(z(lin(a5, 0), bruch(r5, q5) + (s5 > 0 ? " " + M + " " : " + ") + fr(String(p5), String(q5))));
      Z.push(z(lin(a5, 0), bruch(m5, q5)));
      var g0 = ggT(m5, q5), zz = m5 / g0, nn = q5 / g0;
      if(g0 > 1) Z.push(z(lin(a5, 0), nn === 1 ? n(zz) : bruch(zz, nn)));       // z. B. 3/3 → 1 sofort kürzen
      var vor = nn === 1 ? np(zz) : bruch(zz, nn);
      if(a5 > 1){ Z[Z.length - 1].op = "| : " + a5; Z.push(z("x", vor + " : " + a5)); nn = nn * a5; Z.push(z("x", bruch(zz, nn))); }
      var g5 = ggT(zz, nn);
      if(g5 > 1){ zz /= g5; nn /= g5; Z.push(z("x", nn === 1 ? n(zz) : bruch(zz, nn))); }
      return { x: m5 / (q5 * a5), Z: Z, wl: (a5 === 1 ? "" : a5) + "x" + (s5 > 0 ? "+" : "-") + p5 + "/" + q5, wr: r5 + "/" + q5, bruch: nn !== 1 };
    }
    if(typ === "dez1"){ // 0,5x + 1,2 = 3,7  (x ganz)
      var a = wahl([0.5, 0.2, 0.4, 1.5, 2.5, 0.25, 1.2]), x = zuf(2, 12), b = ohne0(-40, 40) / 10, c = Math.round((a * x + b) * 1000) / 1000;
      Z.push(z(lin(a, b), n(c))); zweiSchritte(Z, a, b, c); return { x: x, Z: Z, wl: w(a, b), wr: f(c) };
    }
    if(typ === "dez2"){ // 4x − 1,5 = 8,5  (x mit einer Nachkommastelle)
      var a2 = zuf(2, 8), x2 = ohne0(-40, 60) / 10, b2 = ohne0(-50, 50) / 10, c2 = Math.round((a2 * x2 + b2) * 1000) / 1000;
      if(Number.isInteger(x2)) x2 += 0.5, c2 = Math.round((a2 * x2 + b2) * 1000) / 1000;
      Z.push(z(lin(a2, b2), n(c2))); zweiSchritte(Z, a2, b2, c2); return { x: x2, Z: Z, wl: w(a2, b2), wr: f(c2) };
    }
    // Bruchlösungen: a·x = c, a·x + b = c, a·x + b = e·x + d mit (c − b) nicht durch a teilbar
    var A0 = zuf(2, 9), P; do { P = ohne0(-20, 20); } while(P % A0 === 0);
    if(typ === "br1"){ Z.push(z(A0 + "x", n(P))); teilen(Z, A0, P); return { x: P / A0, Z: Z, wl: A0 + "x", wr: String(P), bruch: true }; }
    if(typ === "br2"){ var b3 = ohne0(-12, 12), c3 = P + b3; Z.push(z(lin(A0, b3), n(c3))); zweiSchritte(Z, A0, b3, c3); return { x: P / A0, Z: Z, wl: w(A0, b3), wr: String(c3), bruch: true }; }
    var e = zuf(1, 6), a4 = A0 + e, b4 = ohne0(-12, 12), d4 = P + b4;   // (a4 − e)·x + b4 = d4
    Z.push(z(lin(a4, b4), lin(e, d4))); beideSeiten(Z, a4, b4, e, d4);
    return { x: P / A0, Z: Z, wl: w(a4, b4), wr: w(e, d4), bruch: true };
  }
  // Stufe 8 (09.12.2026): quadratische Gleichungen – Wurzelziehen, Ausklammern oder p-q-Formel (eine Gleichung pro Zeile)
  // Wurzel (nur ganze Zahlen im SVG – die Seite setzt sonst Dezimalkommas hinein): SVG-Haken, der über die ganze Höhe geht und lückenlos in den Strich übergeht
  function wz(v){ return '<span class="gl-wz"><svg viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path d="M5 125 L30 110 L60 193 L96 6" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span>' + v + "</span></span>"; }
  function qs(a, b, c){ // a·x² + b·x + c als HTML
    var s = a ? (a === 1 ? "" : a === -1 ? M : n(a)) + "x²" : "";
    if(b) s += s ? (b > 0 ? " + " : " " + M + " ") + (Math.abs(b) === 1 ? "" : f(Math.abs(b))) + "x" : (b === 1 ? "" : b === -1 ? M : n(b)) + "x";
    if(c) s += s ? (c > 0 ? " + " + f(c) : " " + M + " " + f(Math.abs(c))) : n(c);
    return s || "0";
  }
  function qw(a, b, c){ // Waage-Schreibweise
    var s = a ? (a === 1 ? "" : a === -1 ? "-" : f(a)) + "x²" : "";
    if(b) s += (s && b > 0 ? "+" : "") + (b === 1 ? "" : b === -1 ? "-" : f(b)) + "x";
    if(c) s += (s && c > 0 ? "+" : "") + f(c);
    return s || "0";
  }
  function pqWeg(Z, p, q){ // ab x² + px + q = 0 (letzte Zeile) → Lösungen
    var m = -p / 2, d = p * p / 4 - q;
    Z[Z.length - 1].op = "#pq";
    Z.push(z("x₁,₂", M + fr(np(p), "2") + " ± " + wz("(" + fr(np(p), "2") + ")² " + M + " " + np(q))));
    Z.push(z("x₁,₂", n(m) + " ± " + wz(n(d))));
    if(d < 0){ Z.push(z("L", "{ }  (" + t("keine") + ")")); return []; }
    var w = Math.sqrt(d);
    // √d nicht glatt? (d hat höchstens Nenner 4 → eine glatte Wurzel hat Nenner 1 oder 2)
    if(Math.abs(w * 2 - Math.round(w * 2)) > 1e-9){ Z.push(z("x₁", n(m) + " " + M + " " + wz(n(d)))); Z.push(z("x₂", n(m) + " + " + wz(n(d)))); return [m - w, m + w]; }
    Z.push(z("x₁,₂", n(m) + " ± " + n(w)));
    if(w === 0){ Z.push(z("x", n(m))); return [m]; }
    Z.push(z("x₁", n(m - w))); Z.push(z("x₂", n(m + w)));
    return [m - w, m + w];
  }
  function stufe8(typ0){
    // 09.12.2026: typ0 (z. B. "wurzel", "aus", "pq") erzwingt eine Art – für die Beispiele unter „So geht’s“
    var typ = typ0 || wahl(["wurzel", "wurzel", "aus", "aus", "pq", "pq", "pq", "pqA", "beide", "keine"]), Z = [], L;
    if(typ === "wurzel"){ // a·x² + c = d
      var a = wahl([1, 1, 2, 3]), w = zuf(1, 9), c = ohne0(-12, 12), d = a * w * w + c;
      Z.push(z(qs(a, 0, c), n(d), plusOp(c))); Z.push(z(qs(a, 0, 0), n(d - c)));
      if(a !== 1){ Z[Z.length - 1].op = "| : " + a; Z.push(z("x²", n(w * w))); }
      Z[Z.length - 1].op = "#wz"; Z.push(z("x", "±" + wz(n(w * w)))); Z.push(z("x₁", n(-w))); Z.push(z("x₂", n(w)));
      return { x: [-w, w], loes: [-w, w], quad: true, Z: Z, wl: qw(a, 0, c), wr: f(d) };
    }
    if(typ === "aus"){ // a·x² + b·x = 0
      var a2 = wahl([1, 2, 3, -1]), b2 = ohne0(-9, 9), x2 = -b2 / a2;
      Z.push(z(qs(a2, b2, 0), "0", "#aus")); Z.push(z("x · (" + qs(0, a2, b2) + ")", "0", "#nul"));
      Z.push(z("x₁", "0")); Z.push(z(qs(0, a2, b2), "0", plusOp(b2))); Z.push(z(qs(0, a2, 0), n(-b2)));
      if(a2 !== 1){ Z[Z.length - 1].op = a2 === -1 ? "| · (" + M + "1)" : "| : " + np(a2); Z.push(z("x₂", Number.isInteger(x2) ? n(x2) : bruch(-b2, a2))); }
      else Z[Z.length - 1].L = "x₂";
      var Ls = [0, x2].sort(function(u, v){ return u - v; });
      return { x: Ls, loes: Ls, quad: true, Z: Z, wl: qw(a2, b2, 0), wr: "0" };
    }
    var r1 = ohne0(-7, 7), r2 = ohne0(-7, 7), p = -(r1 + r2), q = r1 * r2;
    if(typ === "keine"){ p = 2 * ohne0(-4, 4); q = p * p / 4 + zuf(1, 6); }
    if(typ === "pqA"){ // a·(x² + px + q) = 0 → erst durch a teilen
      var k = wahl([2, 3, -2]);
      Z.push(z(qs(k, k * p, k * q), "0", "| : " + np(k)));
      Z.push(z(qs(1, p, q), "0")); L = pqWeg(Z, p, q);
      return { x: L, loes: L, quad: true, Z: Z, wl: qw(k, k * p, k * q), wr: "0" };
    }
    if(typ === "beide"){ // x² + (p+e)x + (q+g) = e·x + g
      var e = ohne0(-5, 5), g = ohne0(-8, 8);
      Z.push(z(qs(1, p + e, q + g), qs(0, e, g), (e > 0 ? "| " + M + " " + (e === 1 ? "" : e) + "x" : "| + " + (e === -1 ? "" : -e) + "x") + " " + (g > 0 ? M + " " + g : "+ " + (-g))));
      Z.push(z(qs(1, p, q), "0")); L = pqWeg(Z, p, q);
      return { x: L, loes: L, quad: true, Z: Z, wl: qw(1, p + e, q + g), wr: qw(0, e, g) };
    }
    Z.push(z(qs(1, p, q), "0")); L = pqWeg(Z, p, q);
    return { x: L, loes: L, quad: true, Z: Z, wl: qw(1, p, q), wr: "0" };
  }
  // ---------- Stufe 9: lineare Ungleichungen (19.12.2026) ----------
  // Zeilen wie sonst { L, R, op }, dazu rel ("<" "≤" ">" "≥"; HTML-sicher: "&lt;" … beim Anzeigen); Doppel-Ungleichung: L enthält „c₁ rel₁ Term“.
  // Ergebnis: ungl: { lo, hi, loC, hiC } (Grenzen ganzzahlig; ±Infinity offen), menge: Intervall-Text, rel/grenze für „x < 3“.
  var DREH = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
  function ivTxt(U){ return (U.loC ? "[" : "]") + (U.lo === -Infinity ? M + "∞" : n(U.lo)) + "; " + (U.hi === Infinity ? "∞" : n(U.hi)) + (U.hiC ? "]" : "["); }
  function relU(rel, k){ return rel === "<" ? { lo: -Infinity, hi: k, loC: false, hiC: false } : rel === "≤" ? { lo: -Infinity, hi: k, loC: false, hiC: true } : rel === ">" ? { lo: k, hi: Infinity, loC: false, hiC: false } : { lo: k, hi: Infinity, loC: true, hiC: false }; }
  function zr(L, rel, R, op){ return { L: L, R: R, op: op || "", rel: rel }; }
  function teilenU(Z, a, rhs, rel){   // a·x rel rhs → x rel' rhs/a
    if(a === 1) return rel;
    var neu = a < 0 ? DREH[rel] : rel;
    Z[Z.length - 1].op = "| : " + np(a) + (a < 0 ? "  " + t("umd") : "");
    Z.push(zr("x", neu, n(rhs / a))); return neu;
  }
  function stufe9(){
    var typ = wahl(["ein", "neg", "beide", "beide", "klammer", "doppel"]), Z = [], k = zuf(-9, 9), rel = wahl(["<", "≤", ">", "≥"]), A;
    if(typ === "doppel"){
      var a = zuf(2, 5), b = ohne0(-12, 12), k2 = k + zuf(1, 8), r1 = wahl(["<", "≤"]), r2 = wahl(["<", "≤"]), c1 = a * k + b, c2 = a * k2 + b;
      Z.push(zr(n(c1) + " " + r1 + " " + lin(a, b), r2, n(c2), (b > 0 ? "| " + M + " " + b : "| + " + (-b)) + "  (" + t("ueb") + ")"));
      Z.push(zr(n(c1 - b) + " " + r1 + " " + lin(a, 0), r2, n(c2 - b), "| : " + a + "  (" + t("ueb") + ")"));
      Z.push(zr(n(k) + " " + r1 + " x", r2, n(k2)));
      A = { lo: k, hi: k2, loC: r1 === "≤", hiC: r2 === "≤" };
      return { ungl: A, doppel: true, rel: [r1, r2], f: { a: a, b: b, c1: c1, c2: c2 }, Z: Z, x: null };
    }
    var a1, b1, c1, d1;   // a1·x + b1 rel c1·x + d1
    if(typ === "ein"){ a1 = zuf(2, 9); b1 = ohne0(-15, 15); c1 = 0; d1 = a1 * k + b1; }
    else if(typ === "neg"){ a1 = -zuf(2, 9); b1 = ohne0(-15, 15); c1 = 0; d1 = a1 * k + b1; }
    else if(typ === "beide"){ do { a1 = ohne0(-6, 8); c1 = ohne0(-6, 8); } while(a1 === c1); b1 = ohne0(-12, 12); d1 = (a1 - c1) * k + b1; }
    else { var m = wahl([2, 3, 4, 5, -2, -3]), p0 = ohne0(-6, 6); a1 = m; b1 = m * p0; c1 = 0; d1 = a1 * k + b1;
      Z.push(zr(n(m) + "(" + lin(1, p0) + ")", rel, n(d1), "#kl")); }
    var f0 = { a: a1, b: b1, c: c1, d: d1, rel: rel };
    Z.push(zr(lin(a1, b1), rel, c1 ? lin(c1, d1) : n(d1)));
    var r = rel, A1 = a1 - c1;
    if(c1){ Z[Z.length - 1].op = c1 > 0 ? "| " + M + " " + (c1 === 1 ? "" : c1) + "x" : "| + " + (c1 === -1 ? "" : -c1) + "x"; Z.push(zr(lin(A1, b1), r, n(d1))); }
    if(b1){ Z[Z.length - 1].op = plusOp(b1); Z.push(zr(lin(A1, 0), r, n(d1 - b1))); }
    r = teilenU(Z, A1, d1 - b1, r);
    A = relU(r, k);
    return { ungl: A, rel: r, grenze: k, f: f0, Z: Z, x: null };
  }
  var F = [null, stufe1, stufe2, stufe3, stufe4, stufe5, null, stufe7, stufe8, stufe9];
  // 20.12.2026 (Wunsch Markus: „immer eine Zeile“): keine Zwischenzeile mit nur ausgerechneter Zahl („4x = 35 − 3“ vor „4x = 32“,
  //  „x = 32 : 4“ vor „x = 8“) – die Umformung steht in der Zeile davor, die nächste Zeile zeigt gleich das Ergebnis.
  var NUM = /^\(?−?\d+(,\d+)?\)?\s[+−·:]\s\(?−?\d+(,\d+)?\)?$/;
  function kompakt(Z){
    if(!Z || Z.length < 3) return Z;
    return Z.filter(function(z, j){
      if(j === 0 || j === Z.length - 1 || z.op) return true;
      var nx = Z[j + 1];
      if(NUM.test(z.R) && z.L === nx.L) return false;
      if(NUM.test(z.L) && z.R === nx.R) return false;
      return true;
    });
  }
  function neu(s, typ){
    s = +s || 0; var st = (s >= 1 && s <= 5) || s === 7 || s === 8 || s === 9 ? s : zuf(1, 5);
    var r = st === 8 && typ ? stufe8(typ) : F[st](); r.zeilen = kompakt(r.Z); delete r.Z; r.stufe = st;
    return r;
  }
  // ---------- 18.12.2026 (Wunsch Markus): eigene Gleichung (linear oder quadratisch) → Aufgabe mit Lösungsweg ----------
  // Einlesen über /funktionen/kern.js (FK, exakte Brüche, Klammern, ^2). Ablauf wie in den Stufen: Klammern auflösen /
  // zusammenfassen → mit dem Hauptnenner malnehmen → x-Terme nach links, Zahlen nach rechts → teilen bzw. p-q-Formel.
  // Fehler als { code }: "fk" (Kern fehlt) | "eq" (kein/zu viele =) | "x" (kein x) | "parse" | "grad" (> x²) | "alle" | "keine"
  function eigen(text){
    var K = window.FK; if(!K) throw { code: "fk" };
    var roh = String(text || "").replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/[:÷]/g, "/").replace(/[·×∙⋅]/g, "*").replace(/X/g, "x").replace(/²/g, "^2").trim();
    if(!roh || roh.length > 80) throw { code: "parse" };
    var sd = roh.split("="); if(sd.length !== 2 || !sd[0].trim() || !sd[1].trim()) throw { code: "eq" };
    if(roh.indexOf("x") < 0) throw { code: "x" };
    var P, Q, D, g;
    try { P = K.parse(sd[0]); Q = K.parse(sd[1]); } catch(e){ throw { code: e && e.code === "errExp" ? "grad" : "parse" }; }
    if(K.grad(P) > 2 || K.grad(Q) > 2) throw { code: "grad" };
    D = K.padd(P, K.pneg(Q)); g = K.grad(D);
    if(g < 0) throw { code: "alle" };
    if(g === 0) throw { code: "keine" };
    // Anzeige der eingegebenen Gleichung (Leerzeichen um + und −, · und :, x²); HTML-sicher
    function zeig(t){ return t.replace(/\s+/g, "").replace(/([0-9x)])([+\-])/g, "$1 $2 ").replace(/\*/g, " · ").replace(/\//g, " : ").replace(/\^2/g, "²").replace(/-/g, M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
    // Polynom (Koeffizienten als Brüche { n, d }, Grad ≤ 2) als HTML wie qs(), Brüche als gl-fr
    function polyH(p){
      var tl = [];
      for(var k = p.length - 1; k >= 0; k--){ var c = p[k]; if(!c || c.n === 0) continue;
        var an = Math.abs(c.n), zh = c.d === 1 ? String(an) : fr(String(an), String(c.d));
        tl.push({ neg: c.n < 0, s: k === 0 ? zh : (an === 1 && c.d === 1 ? "" : zh) + (k === 2 ? "x²" : "x") }); }
      if(!tl.length) return "0";
      return tl.map(function(x, i){ return i === 0 ? (x.neg ? M : "") + x.s : (x.neg ? " " + M + " " : " + ") + x.s; }).join("");
    }
    // Term auf beiden Seiten abziehen: „| − 2x“, „| + 3x²“ bei einem Glied, sonst „| − (x² + 4)“
    function wegOp(h){ return / [+−] /.test(h) ? "| " + M + " (" + h + ")" : h.charAt(0) === M ? "| + " + h.slice(1) : "| " + M + " " + h; }
    var ohneLeer = function(h){ return String(h).replace(/\s+/g, ""); };
    var Z = [], L0 = zeig(sd[0]), R0 = zeig(sd[1]);
    Z.push(z(L0, R0));
    var Lc = polyH(P), Rc = polyH(Q);
    if(ohneLeer(Lc) !== ohneLeer(L0) || ohneLeer(Rc) !== ohneLeer(R0)){ Z[0].op = roh.indexOf("(") >= 0 ? "#kl" : "#zf"; Z.push(z(Lc, Rc)); }
    // Hauptnenner: mit k malnehmen → ganze Zahlen
    var k = 1; P.concat(Q).forEach(function(c){ k = k / ggT(k, c.d) * c.d; });
    if(k > 10000) throw { code: "parse" };
    function I(p, i){ var c = p[i]; return c ? c.n * (k / c.d) : 0; }
    var a2 = I(P, 2), a = I(P, 1), b = I(P, 0), c2 = I(Q, 2), c = I(Q, 1), d = I(Q, 0);
    if(k > 1){ Z[Z.length - 1].op = "| · " + k; Z.push(z(qs(a2, a, b), qs(c2, c, d))); }
    if(g === 1){
      // x² hebt sich weg (z. B. x² + x = x² + 3)
      if(a2 !== 0){ Z[Z.length - 1].op = a2 > 0 ? "| " + M + " " + (a2 === 1 ? "" : a2) + "x²" : "| + " + (a2 === -1 ? "" : -a2) + "x²"; Z.push(z(lin(a, b), lin(c, d))); }
      var x = (d - b) / (a - c);
      if(a === 0){ Z[Z.length - 1].op = "#tausch"; Z.push(z(lin(c, d), lin(0, b))); var t1 = a; a = c; c = t1; t1 = b; b = d; d = t1; }   // x nur rechts → Seiten tauschen
      if(c !== 0){ Z[Z.length - 1].op = c > 0 ? "| " + M + " " + (c === 1 ? "" : c) + "x" : "| + " + (c === -1 ? "" : -c) + "x"; a = a - c; c = 0; Z.push(z(lin(a, b), n(d))); }
      if(b !== 0){ Z[Z.length - 1].op = plusOp(b); Z.push(z(lin(a, 0), n(d) + (b >= 0 ? " " + M + " " + b : " + " + Math.abs(b)))); d = d - b; b = 0; Z.push(z(lin(a, 0), n(d))); }
      teilen(Z, a, d);
      return { eigen: true, stufe: Number.isInteger(Math.round(x * 1e9) / 1e9) ? 3 : 7, x: x, Z: Z, wl: w(I(P, 1), I(P, 0)), wr: w(I(Q, 1), I(Q, 0)), bruch: !Number.isInteger(Math.round(x * 1e9) / 1e9) };
    }
    // quadratisch: A·x² + B·x + C = 0
    var A = a2 - c2, Bq = a - c, C = b - d, L;
    if(Bq === 0){                                                       // kein x-Glied: A·x² + b = d → Wurzel ziehen (ohne Umweg über „= 0“)
      var r, rest = d - b;
      if(c2 !== 0 || c !== 0){ Z[Z.length - 1].op = wegOp(qs(c2, c, 0)); Z.push(z(qs(A, 0, b), n(d))); }
      if(b !== 0){ Z[Z.length - 1].op = plusOp(b); Z.push(z(qs(A, 0, 0), n(rest))); }
      if(A !== 1){ Z[Z.length - 1].op = A === -1 ? "| · (" + M + "1)" : "| : " + np(A); Z.push(z("x²", Number.isInteger(rest / A) ? n(rest / A) : bruch(rest, A))); }
      r = rest / A;
      if(r < 0){ Z.push(z("L", "{ }  (" + t("keine") + ")")); L = []; }
      else if(r === 0){ Z.push(z("x", "0")); L = [0]; }
      else {
        var wr = Math.sqrt(r); Z[Z.length - 1].op = "#wz";
        if(Math.abs(wr * 1000 - Math.round(wr * 1000)) < 1e-9){ Z.push(z("x", "±" + wz(n(r)))); Z.push(z("x₁", n(-wr))); Z.push(z("x₂", n(wr))); }
        else { Z.push(z("x₁", M + wz(n(r)))); Z.push(z("x₂", wz(n(r)))); }
        L = [-wr, wr];
      }
      L = L.slice().sort(function(u, v){ return u - v; });
      return { eigen: true, stufe: 8, quad: true, x: L, loes: L, Z: Z, wl: qw(a2, a, b), wr: qw(c2, c, d) };
    }
    if(c2 !== 0 || c !== 0 || d !== 0){
      Z[Z.length - 1].op = (c2 === 0 && c === 0) ? plusOp(d) : wegOp(qs(c2, c, d));
      Z.push(z(qs(A, Bq, C), "0"));
    }
    if(C === 0){                                                 // A·x² + B·x = 0 → x ausklammern
      Z[Z.length - 1].op = "#aus"; Z.push(z("x · (" + qs(0, A, Bq) + ")", "0", "#nul"));
      Z.push(z("x₁", "0")); Z.push(z(qs(0, A, Bq), "0", plusOp(Bq))); Z.push(z(qs(0, A, 0), n(-Bq)));
      var x2 = -Bq / A;
      if(A !== 1){ Z[Z.length - 1].op = A === -1 ? "| · (" + M + "1)" : "| : " + np(A); Z.push(z("x₂", Number.isInteger(x2) ? n(x2) : bruch(-Bq, A))); }
      else Z[Z.length - 1].L = "x₂";
      L = [0, x2];
    } else {                                                            // p-q-Formel
      if(A !== 1){ Z[Z.length - 1].op = "| : " + np(A); Z.push(z(polyH([K.B(C, A), K.B(Bq, A), K.B(1)]), "0")); }
      L = pqWeg(Z, Bq / A, C / A);
    }
    L = L.slice().sort(function(u, v){ return u - v; });
    return { eigen: true, stufe: 8, quad: true, x: L, loes: L, Z: Z, wl: qw(a2, a, b), wr: qw(c2, c, d) };
  }
  window.MS_GL = {
    neu: neu, t: t, ivTxt: ivTxt, relU: relU,
    eigen: function(txt){ var r = eigen(txt); r.zeilen = kompakt(r.Z); delete r.Z; return r; }, kompakt: kompakt,
    op: function(o){ return o === "#kl" ? t("kl") : o === "#zf" ? t("zf") : o === "#tausch" ? "⇄ " + t("ta") : o === "#pq" ? t("pq") : o === "#aus" ? t("aus") : o === "#nul" ? t("nul") : o === "#wz" ? t("wz") : o; },
    // Bausteine für Textaufgaben (gleichungen/app.js, Stufe 6)
    loese: loese, zeile: z, lin: lin, n: n, w: w, bruch: bruch,
    stufen: function(){ return [0, 1, 2, 3, 4, 5].map(function(i){ return [i, t("s" + i)]; }); },
    css: ".gl-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .1em}.gl-fr>span:first-child{border-bottom:2px solid currentColor;padding:0 .2em}.gl-fr>span:last-child{padding:0 .2em}.gl-wz{display:inline-block;position:relative;vertical-align:middle;white-space:nowrap;padding-left:.6em;margin-left:.05em}.gl-wz>svg{position:absolute;left:0;top:0;width:.64em;height:100%;overflow:visible}.gl-wz>span{display:inline-block;border-top:1.5px solid currentColor;padding:.08em .15em 0;line-height:1.2}"
  };
})();
// ---------- Stufe 6: Textaufgaben (aus gleichungen/app.js hierher verschoben, 09.12.2026 – auch für die Mathe-Waage) ----------
// Texte: gleichungen/texte.js → GLT[lang].tx[id] = [Aufgabe, Bedeutung von x, Antwortsatz]
(function(){
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  var TXT = {
    zahl: function(){ var x = zuf(2, 20), a = zuf(2, 9), b = zuf(1, 30), c = a * x + b, G = window.MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; },
    sticker: function(){ var x = zuf(2, 15), a = zuf(2, 8), b = zuf(3, 30), c = a * x + b, G = window.MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; },
    alter: function(){ var x = zuf(5, 20), a = zuf(2, 9), c = 2 * x + a, G = window.MS_GL, Z = [G.zeile("x + (x + " + a + ")", String(c), "#zf"), G.zeile(G.lin(2, a), String(c))];
      return { x: x, p: { a: a, c: c, y: x + a }, Z: G.loese(Z, 2, a, 0, c), wl: "x+(x+" + a + ")", wr: String(c) }; },
    rechteck: function(){ var x = zuf(2, 15), a = zuf(1, 8), c = 4 * x + 2 * a, G = window.MS_GL, Z = [G.zeile("2(x + x + " + a + ")", String(c), "#zf"), G.zeile("2(" + G.lin(2, a) + ")", String(c), "#kl"), G.zeile(G.lin(4, 2 * a), String(c))];
      return { x: x, p: { a: a, c: c, y: x + a }, Z: G.loese(Z, 4, 2 * a, 0, c), wl: "2(2x+" + a + ")", wr: String(c) }; },
    folge: function(){ var x = zuf(3, 40), c = 3 * x + 3, G = window.MS_GL, Z = [G.zeile("x + (x + 1) + (x + 2)", String(c), "#zf"), G.zeile(G.lin(3, 3), String(c))];
      return { x: x, p: { c: c, x1: x + 1, x2: x + 2 }, Z: G.loese(Z, 3, 3, 0, c), wl: "x+(x+1)+(x+2)", wr: String(c) }; },
    murmel: function(){ var x = zuf(2, 12), e = zuf(1, 5), a = e + zuf(1, 5), b = zuf(2, 20), d = b + (a - e) * x, G = window.MS_GL, Z = [G.zeile(G.lin(a, b), G.lin(e, d))];
      return { x: x, p: { a: a, b: b, d: d, e: e, y: a * x + b }, Z: G.loese(Z, a, b, e, d), wl: G.w(a, b), wr: G.w(e, d) }; },
    bus: function(){ var x = zuf(18, 45), a = zuf(2, 5), b = zuf(3, 15), c = a * x + b, G = window.MS_GL, Z = [G.zeile(G.lin(a, b), String(c))];
      return { x: x, p: { a: a, b: b, c: c }, Z: G.loese(Z, a, b, 0, c), wl: G.w(a, b), wr: String(c) }; }
  };
  window.MS_GL.text6 = function(){
    var ids = Object.keys(TXT), id = ids[Math.floor(Math.random() * ids.length)], r = TXT[id]();
    r.p.x = r.x; return { stufe: 6, id: id, x: r.x, p: r.p, zeilen: window.MS_GL.kompakt(r.Z), wl: r.wl, wr: r.wr };
  };
})();

