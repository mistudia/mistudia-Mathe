// sinus/karte.js – 20.12.2026: Parameter bei Sinusfunktionen in der Aufgaben-Karte (MS_KARTE.einfach).
// f(x) = a · sin(b · (x − c)) + d
// Stufen: 1 Nur a und d · 2 Mit b (Periode) · 3 Mit Verschiebung c
// Arten:  Amplitude · Periode · Verschiebung nach oben/unten · Größter Wert · Kleinster Wert · Graph zuordnen
// Ablesen und Nachbauen mit den Reglern bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Nur a und d", "Mit b (Periode)", "Mit Verschiebung c"], a: ["Amplitude", "Periode", "Verschiebung nach oben/unten", "Größter Wert", "Kleinster Wert", "Graph zuordnen"],
      q_amp: "Wie groß ist die Amplitude?", q_per: "Wie lang ist die Periode? Gib sie als Vielfaches von π an (z. B. 2 für 2π).", q_d: "Um wie viel ist der Graph nach oben (+) oder unten (−) verschoben?", q_max: "Welchen größten Wert nimmt f an?", q_min: "Welchen kleinsten Wert nimmt f an?", q_gr: "Welche Funktion gehört zum Graphen?",
      amp: "Amplitude = |a|", per: "Periode = 2π : b", mitte: "Mittellinie y = d", max: "größter Wert = d + |a|", min: "kleinster Wert = d − |a|", h_gr: "Lies ab: Mittellinie (d), Abstand Mittellinie–Hochpunkt (|a|), Länge einer Schwingung (2π : b)." },
    en: { st: ["Only a and d", "With b (period)", "With shift c"], a: ["Amplitude", "Period", "Shift up/down", "Maximum value", "Minimum value", "Match the graph"],
      q_amp: "What is the amplitude?", q_per: "How long is the period? Give it as a multiple of π (e.g. 2 for 2π).", q_d: "By how much is the graph shifted up (+) or down (−)?", q_max: "What is the maximum value of f?", q_min: "What is the minimum value of f?", q_gr: "Which function belongs to the graph?",
      amp: "amplitude = |a|", per: "period = 2π ÷ b", mitte: "midline y = d", max: "maximum = d + |a|", min: "minimum = d − |a|", h_gr: "Read off: midline (d), distance midline–peak (|a|), length of one wave (2π ÷ b)." },
    es: { st: ["Solo a y d", "Con b (período)", "Con desplazamiento c"], a: ["Amplitud", "Período", "Desplazamiento vertical", "Valor máximo", "Valor mínimo", "Asociar la gráfica"],
      q_amp: "¿Cuál es la amplitud?", q_per: "¿Cuánto mide el período? Dalo como múltiplo de π (p. ej. 2 para 2π).", q_d: "¿Cuánto está desplazada la gráfica hacia arriba (+) o hacia abajo (−)?", q_max: "¿Cuál es el valor máximo de f?", q_min: "¿Cuál es el valor mínimo de f?", q_gr: "¿Qué función corresponde a la gráfica?",
      amp: "amplitud = |a|", per: "período = 2π : b", mitte: "línea media y = d", max: "máximo = d + |a|", min: "mínimo = d − |a|", h_gr: "Lee: línea media (d), distancia línea media–máximo (|a|), longitud de una onda (2π : b)." },
    zh: { st: ["只有 a 和 d", "含 b（周期）", "含平移 c"], a: ["振幅", "周期", "上下平移", "最大值", "最小值", "匹配图像"],
      q_amp: "振幅是多少？", q_per: "周期是多少？用 π 的倍数表示（例如 2π 写 2）。", q_d: "图像向上（+）或向下（−）平移了多少？", q_max: "f 的最大值是多少？", q_min: "f 的最小值是多少？", q_gr: "哪个函数对应这个图像？",
      amp: "振幅 = |a|", per: "周期 = 2π ÷ b", mitte: "中线 y = d", max: "最大值 = d + |a|", min: "最小值 = d − |a|", h_gr: "读出：中线（d）、中线到最高点的距离（|a|）、一个完整波形的长度（2π ÷ b）。" },
    fr: { st: ["Seulement a et d", "Avec b (période)", "Avec décalage c"], a: ["Amplitude", "Période", "Décalage vertical", "Valeur maximale", "Valeur minimale", "Associer la courbe"],
      q_amp: "Quelle est l’amplitude ?", q_per: "Quelle est la période ? Donne-la comme multiple de π (p. ex. 2 pour 2π).", q_d: "De combien la courbe est-elle décalée vers le haut (+) ou le bas (−) ?", q_max: "Quelle est la valeur maximale de f ?", q_min: "Quelle est la valeur minimale de f ?", q_gr: "Quelle fonction correspond à la courbe ?",
      amp: "amplitude = |a|", per: "période = 2π : b", mitte: "ligne médiane y = d", max: "maximum = d + |a|", min: "minimum = d − |a|", h_gr: "Lis : ligne médiane (d), écart médiane–sommet (|a|), longueur d’une oscillation (2π : b)." },
    ru: { st: ["Только a и d", "С b (период)", "Со сдвигом c"], a: ["Амплитуда", "Период", "Сдвиг вверх/вниз", "Наибольшее значение", "Наименьшее значение", "Подобрать график"],
      q_amp: "Чему равна амплитуда?", q_per: "Чему равен период? Укажи его в долях π (например, 2 для 2π).", q_d: "На сколько график сдвинут вверх (+) или вниз (−)?", q_max: "Каково наибольшее значение f?", q_min: "Каково наименьшее значение f?", q_gr: "Какая функция соответствует графику?",
      amp: "амплитуда = |a|", per: "период = 2π : b", mitte: "средняя линия y = d", max: "максимум = d + |a|", min: "минимум = d − |a|", h_gr: "Определи: среднюю линию (d), расстояние до вершины (|a|), длину одной волны (2π : b)." },
    ar: { st: ["a وd فقط", "مع b (الدورة)", "مع الإزاحة c"], a: ["السعة", "الدورة", "إزاحة لأعلى/لأسفل", "أكبر قيمة", "أصغر قيمة", "مطابقة المنحنى"],
      q_amp: "ما السعة؟", q_per: "ما طول الدورة؟ أعطها كمضاعف لـ π (مثلًا 2 لـ 2π).", q_d: "بكم أُزيح المنحنى لأعلى (+) أو لأسفل (−)؟", q_max: "ما أكبر قيمة للدالة f؟", q_min: "ما أصغر قيمة للدالة f؟", q_gr: "أي دالة تنتمي إلى المنحنى؟",
      amp: "السعة = |a|", per: "الدورة = 2π ÷ b", mitte: "الخط الأوسط y = d", max: "أكبر قيمة = d + |a|", min: "أصغر قيمة = d − |a|", h_gr: "اقرأ: الخط الأوسط (d)، المسافة إلى القمة (|a|)، طول موجة واحدة (2π ÷ b)." },
    ja: { st: ["a と d だけ", "b あり（周期）", "平行移動 c あり"], a: ["振幅", "周期", "上下の平行移動", "最大値", "最小値", "グラフを選ぶ"],
      q_amp: "振幅はいくつ？", q_per: "周期は？ π の何倍かで答えよう（2π なら 2）。", q_d: "グラフは上（+）または下（−）にいくつ平行移動している？", q_max: "f の最大値は？", q_min: "f の最小値は？", q_gr: "グラフに合う関数はどれ？",
      amp: "振幅 = |a|", per: "周期 = 2π ÷ b", mitte: "中心線 y = d", max: "最大値 = d + |a|", min: "最小値 = d − |a|", h_gr: "読み取ろう：中心線（d）、中心線から山までの高さ（|a|）、1 回の波の長さ（2π ÷ b）。" },
    pt: { st: ["Só a e d", "Com b (período)", "Com deslocamento c"], a: ["Amplitude", "Período", "Deslocamento vertical", "Valor máximo", "Valor mínimo", "Associar o gráfico"],
      q_amp: "Qual é a amplitude?", q_per: "Qual é o período? Dê como múltiplo de π (por ex. 2 para 2π).", q_d: "Quanto o gráfico está deslocado para cima (+) ou para baixo (−)?", q_max: "Qual é o valor máximo de f?", q_min: "Qual é o valor mínimo de f?", q_gr: "Qual função corresponde ao gráfico?",
      amp: "amplitude = |a|", per: "período = 2π : b", mitte: "linha média y = d", max: "máximo = d + |a|", min: "mínimo = d − |a|", h_gr: "Leia: linha média (d), distância linha média–pico (|a|), comprimento de uma onda (2π : b)." },
    it: { st: ["Solo a e d", "Con b (periodo)", "Con traslazione c"], a: ["Ampiezza", "Periodo", "Traslazione verticale", "Valore massimo", "Valore minimo", "Abbinare il grafico"],
      q_amp: "Qual è l’ampiezza?", q_per: "Quanto vale il periodo? Indicalo come multiplo di π (ad es. 2 per 2π).", q_d: "Di quanto è traslato il grafico verso l’alto (+) o il basso (−)?", q_max: "Qual è il valore massimo di f?", q_min: "Qual è il valore minimo di f?", q_gr: "Quale funzione corrisponde al grafico?",
      amp: "ampiezza = |a|", per: "periodo = 2π : b", mitte: "linea mediana y = d", max: "massimo = d + |a|", min: "minimo = d − |a|", h_gr: "Leggi: linea mediana (d), distanza mediana–picco (|a|), lunghezza di un’onda (2π : b)." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 1e6) / 1e6, l); }
  function pi(x){ if(!x) return "0"; var s = x === 1 ? "π" : x === -1 ? "−π" : x === 0.5 ? "π/2" : x === -0.5 ? "−π/2" : x === 0.25 ? "π/4" : x === -0.25 ? "−π/4" : String(x).replace("-", "−") + "π"; return s; }
  function par(st){ var a = st === 1 ? wahl([1, 2, 3, 0.5]) : wahl([1, 2, 3, 0.5, 1.5, -1, -2]), b = st === 1 ? 1 : wahl([2, 3, 0.5, 4, 1]), c = st === 3 ? wahl([0.5, -0.5, 0.25, 1, -0.25]) : 0, d = st === 1 ? rnd(-2, 3) : rnd(-3, 3); return { a: a, b: b, c: c, d: d }; }
  function fT(p, l){
    var s = "f(x) = " + (p.a === 1 ? "" : p.a === -1 ? "−" : z(p.a, l) + " · ") + "sin(";
    var inn = p.c ? "x " + (p.c > 0 ? "− " + pi(p.c) : "+ " + pi(-p.c)) : "x";
    s += p.b === 1 ? inn : z(p.b, l) + (p.c ? " · (" + inn + ")" : "x"); s += ")";
    return s + (p.d ? (p.d > 0 ? " + " : " − ") + z(Math.abs(p.d), l) : "");
  }
  function gen(st, art){
    var A = { ein: "zahl", p: par(st) }, p = A.p;
    switch(art){
      case "amp": A.lsg = Math.abs(p.a); return A;
      case "per": if(st === 1) p.b = wahl([1, 2, 0.5]); A.lsg = 2 / p.b; if(p.b === 3){ A.tol = 0.006; A.stellen = 2; } return A;
      case "d": if(!p.d) p.d = wahl([-2, 1, 2]); A.lsg = p.d; return A;
      case "max": A.lsg = p.d + Math.abs(p.a); return A;
      case "min": A.lsg = p.d - Math.abs(p.a); return A;
      default: { var O = [p]; for(var i = 0; O.length < 3 && i < 40; i++){ var q = par(st); q.c = 0; if(st === 1){ q.a = wahl([p.a, -p.a, p.a * 2]); q.d = wahl([p.d, p.d + 1, p.d - 1]); } if(!O.some(function(o){ return o.a === q.a && o.b === q.b && o.c === q.c && o.d === q.d; })) O.push(q); }
        p.c = 0; K.mische(O); A.O = O; A.ein = "wahl"; A.lsg = String(O.indexOf(p)); A.wahl = O.map(function(o){ var x = {}; ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"].forEach(function(l){ x[l] = '<bdi dir="ltr">' + fT(o, l).replace("f(x) = ", "") + "</bdi>"; }); return x; }); return A; }
    }
  }
  // kleiner Graph (x von 0 bis 4π, y von −5 bis 5)
  function graph(p){
    var W = 320, Hh = 170, X = function(x){ return 20 + x / (4 * Math.PI) * (W - 30); }, Y = function(y){ return Hh / 2 - y * 15; }, s = "";
    for(var k = -5; k <= 5; k++) s += '<line x1="20" x2="' + (W - 10) + '" y1="' + Y(k) + '" y2="' + Y(k) + '" stroke="currentColor" stroke-opacity="' + (k ? 0.12 : 0.6) + '" stroke-width="1"/>';
    for(var j = 0; j <= 8; j++){ var xx = X(j * Math.PI / 2); s += '<line y1="' + Y(5) + '" y2="' + Y(-5) + '" x1="' + xx + '" x2="' + xx + '" stroke="currentColor" stroke-opacity="' + (j ? 0.12 : 0.6) + '" stroke-width="1"/>'; if(j && j % 2 === 0) s += '<text x="' + xx + '" y="' + (Y(0) + 13) + '" font-size="10" text-anchor="middle" fill="currentColor">' + (j / 2 === 1 ? "π" : j / 2 + "π") + "</text>"; }
    [-4, -2, 2, 4].forEach(function(k){ s += '<text x="14" y="' + (Y(k) + 3) + '" font-size="10" text-anchor="end" fill="currentColor">' + k + "</text>"; });
    var d = ""; for(var i = 0; i <= 200; i++){ var x = i / 200 * 4 * Math.PI, y = p.a * Math.sin(p.b * (x - p.c * Math.PI)) + p.d; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(Math.max(-5.4, Math.min(5.4, y))).toFixed(1); }
    s += '<path d="' + d + '" fill="none" stroke="#1E6FE8" stroke-width="2.6"/>';
    return '<svg class="mk-skizze" viewBox="0 0 ' + W + " " + Hh + '" width="' + Math.round(W * 1.25) + '" height="' + Math.round(Hh * 1.25) + '" dir="ltr" aria-hidden="true" style="display:block;max-width:100%;height:auto;margin:6px 0">' + s + "</svg>";
  }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    if(A.art === "gr") return "<p>" + E(T("q_gr", null, l)) + "</p>" + graph(A.p);
    return "<p>" + E(T({ amp: "q_amp", per: "q_per", d: "q_d", max: "q_max", min: "q_min" }[A.art], null, l)) + "</p>" + g(fT(A.p, l));
  }
  function weg(A, l){
    var Z = K.zeile, p = A.p;
    switch(A.art){
      case "amp": return Z(T("amp", null, l), "|" + z(p.a, l) + "| = <b>" + z(A.lsg, l) + "</b>");
      case "per": return Z(T("per", null, l), "2π : " + z(p.b, l) + " = <b>" + (p.b === 3 ? "2π/3" : pi(A.lsg)) + "</b> → " + (p.b === 3 ? "2/3" : z(A.lsg, l)));
      case "d": return Z(T("mitte", null, l), "d = <b>" + z(p.d, l) + "</b>");
      case "max": return Z(T("max", null, l), z(p.d, l) + " + " + z(Math.abs(p.a), l) + " = <b>" + z(A.lsg, l) + "</b>");
      case "min": return Z(T("min", null, l), z(p.d, l) + " − " + z(Math.abs(p.a), l) + " = <b>" + z(A.lsg, l) + "</b>");
      default: return Z("a, b, d", z(p.a, l) + ", " + z(p.b, l) + ", " + z(p.d, l)) + Z("", "<b>" + E(fT(p, l)) + "</b>");
    }
  }
  function hinweise(A, l){ return [A.art === "gr" ? T("h_gr", null, l) : T({ amp: "amp", per: "per", d: "mitte", max: "max", min: "min" }[A.art], null, l)]; }
  K.einfach({ id: "snK", vor: ".haupt", verstecke: ".haupt:has(#uebBox:not([hidden]))", folge: "#uebBox", typ: "math.sinus.mix", alt: ["math.sinus"], topics: ["sinusfunktion"], P: P, arten: ["amp", "per", "d", "max", "min", "gr"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
