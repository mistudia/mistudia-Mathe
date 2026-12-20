// schriftlich/karte.js – 20.12.2026: Schriftlich rechnen in der Aufgaben-Karte (MS_KARTE.einfach, vor .stufe-box).
// Stufen: 1 Dreistellig · 2 Vierstellig · 3 Groß & Kommazahlen
// Arten:  Addition · Subtraktion · Multiplikation · Division · Überschlag · Fehlende Zahl
// Das Rechenblatt mit Übertrags-Kästchen bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Dreistellig", "Vierstellig", "Groß & Kommazahlen"], a: ["Addition", "Subtraktion", "Multiplikation", "Division", "Überschlag", "Fehlende Zahl"],
      q_rechne: "Rechne schriftlich:", q_ueb: "Mach einen Überschlag: Runde beide Zahlen auf {s} und rechne dann.", hund: "Hunderter", taus: "Tausender", zehn: "Zehner", q_luecke: "Welche Zahl fehlt?",
      uebertrag: "Übertrag", teil: "Teilprodukte", probe: "Probe", gerundet: "gerundet", umkehr: "Umkehraufgabe",
      h_add: "Stellen genau untereinander schreiben, von rechts beginnen, Übertrag nicht vergessen.", h_sub: "Von rechts nach links; reicht es nicht, borgst du 1 von der nächsten Stelle.", h_mul: "Mit jeder Ziffer der zweiten Zahl einzeln malnehmen, eingerückt untereinander schreiben, dann addieren.", h_div: "Stelle für Stelle: Wie oft passt der Teiler hinein? Rest mit der nächsten Ziffer weiterrechnen.", h_ueb: "Erst runden, dann im Kopf rechnen.", h_luecke: "Nutze die Umkehraufgabe: Plus ↔ Minus, Mal ↔ Geteilt." },
    en: { st: ["Three digits", "Four digits", "Large & decimals"], a: ["Addition", "Subtraction", "Multiplication", "Division", "Estimating", "Missing number"],
      q_rechne: "Work it out in columns:", q_ueb: "Estimate: round both numbers to the nearest {s}, then calculate.", hund: "hundred", taus: "thousand", zehn: "ten", q_luecke: "Which number is missing?",
      uebertrag: "carry", teil: "partial products", probe: "check", gerundet: "rounded", umkehr: "inverse operation",
      h_add: "Line up the place values, start on the right, don’t forget to carry.", h_sub: "Right to left; if it doesn’t go, borrow 1 from the next place.", h_mul: "Multiply by each digit of the second number, shift each row, then add.", h_div: "Digit by digit: how many times does the divisor fit? Bring down the next digit with the remainder.", h_ueb: "Round first, then calculate in your head.", h_luecke: "Use the inverse operation: plus ↔ minus, times ↔ divided by." },
    es: { st: ["Tres cifras", "Cuatro cifras", "Grandes y decimales"], a: ["Suma", "Resta", "Multiplicación", "División", "Estimación", "Número que falta"],
      q_rechne: "Calcula por escrito:", q_ueb: "Estima: redondea ambos números a las {s} y luego calcula.", hund: "centenas", taus: "unidades de millar", zehn: "decenas", q_luecke: "¿Qué número falta?",
      uebertrag: "llevadas", teil: "productos parciales", probe: "comprobación", gerundet: "redondeado", umkehr: "operación inversa",
      h_add: "Coloca las cifras en columna, empieza por la derecha y no olvides las llevadas.", h_sub: "De derecha a izquierda; si no alcanza, pide 1 a la cifra siguiente.", h_mul: "Multiplica por cada cifra del segundo número, desplaza cada fila y suma.", h_div: "Cifra a cifra: ¿cuántas veces cabe el divisor? Baja la siguiente cifra junto al resto.", h_ueb: "Primero redondea, luego calcula mentalmente.", h_luecke: "Usa la operación inversa: más ↔ menos, por ↔ entre." },
    zh: { st: ["三位数", "四位数", "大数与小数"], a: ["加法", "减法", "乘法", "除法", "估算", "求未知数"],
      q_rechne: "列竖式计算：", q_ueb: "估算：把两个数都四舍五入到{s}，再计算。", hund: "百位", taus: "千位", zehn: "十位", q_luecke: "缺的数是多少？",
      uebertrag: "进位", teil: "部分积", probe: "验算", gerundet: "近似数", umkehr: "逆运算",
      h_add: "数位对齐，从右边算起，别忘了进位。", h_sub: "从右往左；不够减就向前一位借 1。", h_mul: "用第二个数的每一位分别去乘，错位写好，再相加。", h_div: "一位一位地除：除数能商几？余数和下一位合起来继续除。", h_ueb: "先取近似数，再口算。", h_luecke: "用逆运算：加 ↔ 减，乘 ↔ 除。" },
    fr: { st: ["Trois chiffres", "Quatre chiffres", "Grands nombres et décimaux"], a: ["Addition", "Soustraction", "Multiplication", "Division", "Ordre de grandeur", "Nombre manquant"],
      q_rechne: "Pose et calcule :", q_ueb: "Estime : arrondis les deux nombres à la {s} près, puis calcule.", hund: "centaine", taus: "unité de mille", zehn: "dizaine", q_luecke: "Quel nombre manque ?",
      uebertrag: "retenue", teil: "produits partiels", probe: "vérification", gerundet: "arrondi", umkehr: "opération inverse",
      h_add: "Aligne les chiffres par rang, commence à droite, n’oublie pas les retenues.", h_sub: "De droite à gauche ; si ça ne va pas, emprunte 1 au rang suivant.", h_mul: "Multiplie par chaque chiffre du second nombre, décale chaque ligne, puis additionne.", h_div: "Chiffre par chiffre : combien de fois le diviseur ? Abaisse le chiffre suivant avec le reste.", h_ueb: "Arrondis d’abord, puis calcule de tête.", h_luecke: "Utilise l’opération inverse : plus ↔ moins, fois ↔ divisé par." },
    ru: { st: ["Трёхзначные", "Четырёхзначные", "Большие числа и дроби"], a: ["Сложение", "Вычитание", "Умножение", "Деление", "Прикидка", "Пропущенное число"],
      q_rechne: "Вычисли столбиком:", q_ueb: "Прикинь: округли оба числа до {s} и посчитай.", hund: "сотен", taus: "тысяч", zehn: "десятков", q_luecke: "Какое число пропущено?",
      uebertrag: "перенос", teil: "неполные произведения", probe: "проверка", gerundet: "округлено", umkehr: "обратное действие",
      h_add: "Пиши разряд под разрядом, начинай справа, не забывай перенос.", h_sub: "Справа налево; если не хватает, займи 1 у следующего разряда.", h_mul: "Умножай на каждую цифру второго числа, сдвигай строки, потом складывай.", h_div: "По одной цифре: сколько раз помещается делитель? Сноси следующую цифру к остатку.", h_ueb: "Сначала округли, потом считай в уме.", h_luecke: "Используй обратное действие: плюс ↔ минус, умножить ↔ разделить." },
    ar: { st: ["ثلاثة أرقام", "أربعة أرقام", "أعداد كبيرة وعشرية"], a: ["الجمع", "الطرح", "الضرب", "القسمة", "التقدير", "العدد الناقص"],
      q_rechne: "احسب عموديًا:", q_ueb: "قدّر: قرّب العددين إلى أقرب {s} ثم احسب.", hund: "مئة", taus: "ألف", zehn: "عشرة", q_luecke: "ما العدد الناقص؟",
      uebertrag: "الحمل", teil: "النواتج الجزئية", probe: "التحقق", gerundet: "مقرَّب", umkehr: "العملية العكسية",
      h_add: "رتّب المنازل تحت بعضها، وابدأ من اليمين، ولا تنسَ الحمل.", h_sub: "من اليمين إلى اليسار؛ إن لم يكفِ فاستلف 1 من المنزلة التالية.", h_mul: "اضرب في كل رقم من العدد الثاني، وأزِح كل سطر، ثم اجمع.", h_div: "رقمًا رقمًا: كم مرة يدخل المقسوم عليه؟ أنزل الرقم التالي مع الباقي.", h_ueb: "قرّب أولًا ثم احسب ذهنيًا.", h_luecke: "استخدم العملية العكسية: جمع ↔ طرح، ضرب ↔ قسمة." },
    ja: { st: ["3 けた", "4 けた", "大きい数と小数"], a: ["たし算", "ひき算", "かけ算", "わり算", "見積もり", "□ にあてはまる数"],
      q_rechne: "筆算で計算しよう：", q_ueb: "見積もろう：2 つの数を{s}の位までのがい数にしてから計算しよう。", hund: "百", taus: "千", zehn: "十", q_luecke: "□ にあてはまる数は？",
      uebertrag: "くり上がり", teil: "部分の積", probe: "たしかめ", gerundet: "がい数", umkehr: "逆の計算",
      h_add: "位をそろえて右から計算、くり上がりを忘れずに。", h_sub: "右から左へ。ひけないときは次の位から 1 かりる。", h_mul: "かける数の各位でかけ、1 けたずつずらして書き、たす。", h_div: "1 けたずつ：わる数が何回入る？ あまりと次の位をおろして続ける。", h_ueb: "まずがい数にして、暗算しよう。", h_luecke: "逆の計算を使おう：たす ↔ ひく、かける ↔ わる。" },
    pt: { st: ["Três algarismos", "Quatro algarismos", "Grandes e decimais"], a: ["Adição", "Subtração", "Multiplicação", "Divisão", "Estimativa", "Número que falta"],
      q_rechne: "Calcule com a conta armada:", q_ueb: "Estime: arredonde os dois números para a {s} mais próxima e depois calcule.", hund: "centena", taus: "unidade de milhar", zehn: "dezena", q_luecke: "Que número está faltando?",
      uebertrag: "vai um", teil: "produtos parciais", probe: "prova real", gerundet: "arredondado", umkehr: "operação inversa",
      h_add: "Alinhe as casas, comece pela direita e não esqueça o vai um.", h_sub: "Da direita para a esquerda; se não der, pegue 1 emprestado da casa seguinte.", h_mul: "Multiplique por cada algarismo do segundo número, desloque cada linha e some.", h_div: "Algarismo por algarismo: quantas vezes cabe o divisor? Abaixe o próximo algarismo junto com o resto.", h_ueb: "Primeiro arredonde, depois calcule de cabeça.", h_luecke: "Use a operação inversa: mais ↔ menos, vezes ↔ dividido." },
    it: { st: ["Tre cifre", "Quattro cifre", "Grandi numeri e decimali"], a: ["Addizione", "Sottrazione", "Moltiplicazione", "Divisione", "Stima", "Numero mancante"],
      q_rechne: "Calcola in colonna:", q_ueb: "Fai una stima: arrotonda entrambi i numeri alle {s} e poi calcola.", hund: "centinaia", taus: "migliaia", zehn: "decine", q_luecke: "Quale numero manca?",
      uebertrag: "riporto", teil: "prodotti parziali", probe: "prova", gerundet: "arrotondato", umkehr: "operazione inversa",
      h_add: "Incolonna le cifre, parti da destra, non dimenticare il riporto.", h_sub: "Da destra a sinistra; se non basta, prendi in prestito 1 dalla cifra successiva.", h_mul: "Moltiplica per ogni cifra del secondo numero, sposta ogni riga, poi somma.", h_div: "Cifra per cifra: quante volte sta il divisore? Abbassa la cifra successiva con il resto.", h_ueb: "Prima arrotonda, poi calcola a mente.", h_luecke: "Usa l’operazione inversa: più ↔ meno, per ↔ diviso." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r2(x){ return Math.round(x * 100) / 100; }
  function z(x, l, d){ return K.zahl(r2(x), l, d); }
  function komma(l){ return K.zahl(1.5, l).replace(/\d/g, "") || ","; }
  // Ziffernfolge (ohne Tausendertrennung) – für Spalten
  function ziff(x, d, l){ var s = d ? Math.abs(x).toFixed(d).replace(".", komma(l)) : String(Math.abs(Math.round(x))); return (x < 0 ? "−" : "") + s; }
  function spalten(zeilen){ var w = 0; zeilen.forEach(function(zl){ w = Math.max(w, zl[1].length); });
    return '<pre class="mk-spalten" dir="ltr" style="font:600 18px/1.35 ui-monospace,Menlo,Consolas,monospace;margin:4px 0;text-align:start">' + zeilen.map(function(zl){ var t = zl[0] + " " + new Array(w - zl[1].length + 1).join(" ") + zl[1]; return zl[2] ? '<span style="border-top:2px solid currentColor;display:inline-block">' + E(t) + "</span>" : zl[3] ? '<span style="font-size:13px;opacity:.75">' + E(t) + "</span>" : E(t); }).join("\n") + "</pre>"; }
  function gen(st, art){
    var A = { ein: "zahl" }, d = st === 3 && Math.random() < 0.5 && (art === "add" || art === "sub") ? 2 : 0; A.d = d;
    var gr = st === 1 ? [100, 999] : st === 2 ? [1000, 9999] : [10000, 99999];
    switch(art){
      case "add": { var n = st === 3 && !d ? 3 : 2; A.zs = []; for(var i = 0; i < n; i++) A.zs.push(d ? rnd(1000, 99999) / 100 : rnd(gr[0], gr[1])); A.lsg = r2(A.zs.reduce(function(s, x){ return s + x; }, 0)); return A; }
      case "sub": { var a = d ? rnd(5000, 99999) / 100 : rnd(gr[0] * 2, gr[1]), b = d ? rnd(100, Math.round(a * 100) - 1) / 100 : rnd(gr[0] / 2 | 0 || 10, a - 1); A.zs = [a, b]; A.lsg = r2(a - b); return A; }
      case "mul": { var x = st === 1 ? rnd(12, 99) : st === 2 ? rnd(102, 999) : rnd(102, 999), y = st === 1 ? rnd(3, 9) : st === 2 ? rnd(12, 99) : rnd(102, 999); A.zs = [x, y]; A.lsg = x * y; return A; }
      case "div": { var t = st === 1 ? rnd(3, 9) : st === 2 ? rnd(3, 9) : rnd(12, 48), q = st === 1 ? rnd(21, 199) : st === 2 ? rnd(201, 1999) : rnd(101, 999); A.zs = [t * q, t]; A.lsg = q; return A; }
      case "ueb": { var s = st === 1 ? 100 : st === 2 ? 1000 : wahl([100, 1000]), op = wahl(["+", "−", "·"]); A.s = s;
        if(op === "·"){ var p1 = rnd(st === 1 ? 110 : 1100, st === 1 ? 990 : 9900), p2 = rnd(2, 9); A.zs = [p1, p2]; A.g = [Math.round(p1 / s) * s, p2]; A.lsg = A.g[0] * p2; }
        else { var u = rnd(s * 2, s * (st === 1 ? 9 : 40)), v = rnd(s, u - s / 2 | 0); A.zs = [u, v]; A.g = [Math.round(u / s) * s, Math.round(v / s) * s]; A.lsg = op === "+" ? A.g[0] + A.g[1] : A.g[0] - A.g[1]; }
        A.op = op; return A; }
      default: { var o = wahl(st === 1 ? ["+", "−"] : ["+", "−", "·", ":"]), m, k, e;
        if(o === "+"){ m = rnd(gr[0], gr[1]); k = rnd(gr[0], gr[1]); e = m + k; } else if(o === "−"){ e = rnd(gr[0], gr[1]); k = rnd(gr[0] / 2 | 0, e - 1); m = e + k; } else if(o === "·"){ m = rnd(st === 2 ? 12 : 102, st === 2 ? 99 : 999); k = rnd(3, st === 2 ? 9 : 25); e = m * k; } else { k = rnd(3, st === 2 ? 9 : 25); e = rnd(st === 2 ? 21 : 101, st === 2 ? 199 : 999); m = e * k; }
        A.o = o; A.m = m; A.k = k; A.e = e; A.lsg = m; return A; }
    }
  }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    var Z = function(x){ return z(x, l, A.d || undefined); };
    switch(A.art){
      case "add": return "<p>" + E(T("q_rechne", null, l)) + "</p>" + g(A.zs.map(Z).join(" + "));
      case "sub": return "<p>" + E(T("q_rechne", null, l)) + "</p>" + g(Z(A.zs[0]) + " − " + Z(A.zs[1]));
      case "mul": return "<p>" + E(T("q_rechne", null, l)) + "</p>" + g(Z(A.zs[0]) + " · " + Z(A.zs[1]));
      case "div": return "<p>" + E(T("q_rechne", null, l)) + "</p>" + g(Z(A.zs[0]) + " : " + Z(A.zs[1]));
      case "ueb": return "<p>" + E(T("q_ueb", { s: T(A.op === "·" ? (A.s === 100 ? "hund" : "taus") : A.s === 100 ? "hund" : "taus", null, l) }, l)) + "</p>" + g(Z(A.zs[0]) + " " + A.op + " " + Z(A.zs[1]) + " ≈ ?");
      default: return "<p>" + E(T("q_luecke", null, l)) + "</p>" + g("□ " + A.o + " " + Z(A.k) + " = " + Z(A.e));
    }
  }
  function uebertraege(zs, d){ // Überträge der Addition, Spalte für Spalte (rechts → links)
    var s = zs.map(function(x){ return Math.round(x * Math.pow(10, d)); }), c = 0, out = [], max = Math.max.apply(null, s.map(function(x){ return String(x).length; }));
    for(var i = 0; i < max + 1; i++){ var sum = c; s.forEach(function(x){ sum += Math.floor(x / Math.pow(10, i)) % 10; }); c = Math.floor(sum / 10); out.push(c); }
    return out; }
  function weg(A, l){
    var Z = K.zeile, d = A.d || 0;
    switch(A.art){
      case "add": { var u = uebertraege(A.zs, d), erg = ziff(A.lsg, d, l), w = erg.length, cs = "", pos = 0;
        for(var j = 0; j < w; j++){ var ch = erg.charAt(w - 1 - j); if(/\d/.test(ch)){ cs = (pos > 0 && u[pos - 1] ? String(u[pos - 1]) : " ") + cs; pos++; } else cs = " " + cs; }
        var zl = A.zs.map(function(x, i){ return [i ? "+" : " ", ziff(x, d, l)]; }); if(/\S/.test(cs)) zl.push([" ", cs, false, true]); zl.push([" ", erg, true]);
        return spalten(zl) + Z(T("uebertrag", null, l), /\S/.test(cs) ? E(cs.replace(/\s+/g, " ").trim()) : "0"); }
      case "sub": return spalten([[" ", ziff(A.zs[0], d, l)], ["−", ziff(A.zs[1], d, l)], [" ", ziff(A.lsg, d, l), true]]) + Z(T("probe", null, l), z(A.lsg, l, d || undefined) + " + " + z(A.zs[1], l, d || undefined) + " = " + z(A.zs[0], l, d || undefined) + " ✓");
      case "mul": { var x = A.zs[0], ys = String(A.zs[1]).split(""), zl2 = [[" ", x + " · " + A.zs[1]]];
        ys.forEach(function(c, i){ zl2.push([i ? "+" : " ", String(x * +c) + new Array(ys.length - i).join(" ")]); }); zl2.push([" ", String(A.lsg), true]);
        return spalten(zl2) + Z(T("teil", null, l), ys.map(function(c){ return x + " · " + c + " = " + x * +c; }).join("; ")); }
      case "div": return Z(A.zs[0] + " : " + A.zs[1], "<b>" + z(A.lsg, l) + "</b>") + Z(T("probe", null, l), z(A.lsg, l) + " · " + A.zs[1] + " = " + z(A.zs[0], l) + " ✓");
      case "ueb": return Z(T("gerundet", null, l), z(A.zs[0], l) + " ≈ " + z(A.g[0], l) + (A.op === "·" ? "" : ", " + z(A.zs[1], l) + " ≈ " + z(A.g[1], l))) + Z("", z(A.g[0], l) + " " + A.op + " " + z(A.g[1], l) + " = <b>" + z(A.lsg, l) + "</b>");
      default: { var inv = { "+": "−", "−": "+", "·": ":", ":": "·" }[A.o]; return Z(T("umkehr", null, l), z(A.e, l) + " " + inv + " " + z(A.k, l) + " = <b>" + z(A.m, l) + "</b>"); }
    }
  }
  function hinweise(A, l){ return [T({ add: "h_add", sub: "h_sub", mul: "h_mul", div: "h_div", ueb: "h_ueb", luecke: "h_luecke" }[A.art], null, l)]; }
  K.einfach({ id: "srK", vor: ".stufe-box", verstecke: ".stufe-box, .art-box, #eigenBox, .aufgaben-box, .merkhilfe, #info", typ: "math.schriftlich.mix", alt: ["math.schriftlich"], topics: ["schriftlich-rechnen"], P: P, arten: ["add", "sub", "mul", "div", "ueb", "luecke"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
