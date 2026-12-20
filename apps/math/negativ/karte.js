// negativ/karte.js – 20.12.2026: Negative Zahlen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Bis 20 · 2 Bis 100 & Klammern · 3 Kommazahlen & längere Terme
// Arten:  Addieren · Subtrahieren · Multiplizieren · Dividieren · Ordnen · Sachaufgabe
(function(){
  "use strict";
  var P = {
    de: { st: ["Bis 20", "Bis 100 & Klammern", "Kommazahlen & längere Terme"], a: ["Addieren", "Subtrahieren", "Multiplizieren", "Dividieren", "Ordnen", "Sachaufgabe"],
      q_r: "Rechne aus:", q_gr: "Welche Zahl ist die größte?", q_kl: "Welche Zahl ist die kleinste?", q_bet: "Welche Zahl hat den größten Betrag?",
      s_temp: "Am Morgen ist es {a} °C. Bis zum Mittag steigt die Temperatur um {b} °C. Wie warm ist es mittags?", s_fall: "Am Abend ist es {a} °C. In der Nacht fällt die Temperatur um {b} °C. Wie kalt ist es nachts?", s_konto: "Auf einem Konto sind {a} €. Es werden {b} € abgebucht. Wie ist der Kontostand?", s_diff: "Die tiefste Temperatur war {a} °C, die höchste {b} °C. Wie groß ist der Unterschied?", s_lift: "Ein Aufzug ist im Stockwerk {a}. Er fährt {b} Stockwerke nach unten. In welchem Stockwerk ist er?",
      regel: "Vorzeichenregel", gleich: "gleiche Vorzeichen → plus", versch: "verschiedene Vorzeichen → minus", minusMinus: "Minus einer negativen Zahl = plus",
      h_add: "Gleiche Vorzeichen: Beträge addieren. Verschiedene: Beträge subtrahieren, Vorzeichen der Zahl mit dem größeren Betrag.", h_sub: "Subtrahieren heißt die Gegenzahl addieren: a − (−b) = a + b.", h_mul: "Gleiche Vorzeichen → Ergebnis positiv, verschiedene → negativ. Bei mehreren Faktoren: Minuszeichen zählen.", h_div: "Wie beim Multiplizieren: gleiche Vorzeichen → plus, verschiedene → minus.", h_ord: "Auf der Zahlengeraden ist rechts immer größer: −8 < −3 < 0 < 2.", h_sach: "Steigen = plus, fallen/abbuchen = minus. Unterschied = größere − kleinere Zahl." },
    en: { st: ["Up to 20", "Up to 100 & brackets", "Decimals & longer terms"], a: ["Adding", "Subtracting", "Multiplying", "Dividing", "Ordering", "Word problem"],
      q_r: "Calculate:", q_gr: "Which number is the largest?", q_kl: "Which number is the smallest?", q_bet: "Which number has the largest absolute value?",
      s_temp: "In the morning it is {a} °C. By noon the temperature rises by {b} °C. How warm is it at noon?", s_fall: "In the evening it is {a} °C. During the night it falls by {b} °C. How cold is it at night?", s_konto: "An account holds €{a}. €{b} is withdrawn. What is the balance?", s_diff: "The lowest temperature was {a} °C, the highest {b} °C. What is the difference?", s_lift: "A lift is on floor {a}. It goes down {b} floors. Which floor is it on?",
      regel: "sign rule", gleich: "same signs → plus", versch: "different signs → minus", minusMinus: "minus a negative number = plus",
      h_add: "Same signs: add the absolute values. Different: subtract them, sign of the number with the larger absolute value.", h_sub: "Subtracting means adding the opposite: a − (−b) = a + b.", h_mul: "Same signs → positive, different → negative. Several factors: count the minus signs.", h_div: "As with multiplying: same signs → plus, different → minus.", h_ord: "On the number line, right is always larger: −8 < −3 < 0 < 2.", h_sach: "Rise = plus, fall/withdraw = minus. Difference = larger − smaller number." },
    es: { st: ["Hasta 20", "Hasta 100 y paréntesis", "Decimales y expresiones largas"], a: ["Sumar", "Restar", "Multiplicar", "Dividir", "Ordenar", "Problema"],
      q_r: "Calcula:", q_gr: "¿Qué número es el mayor?", q_kl: "¿Qué número es el menor?", q_bet: "¿Qué número tiene el mayor valor absoluto?",
      s_temp: "Por la mañana hay {a} °C. Hasta mediodía la temperatura sube {b} °C. ¿Qué temperatura hay a mediodía?", s_fall: "Por la tarde hay {a} °C. Por la noche baja {b} °C. ¿Qué temperatura hay de noche?", s_konto: "En una cuenta hay {a} €. Se cargan {b} €. ¿Cuál es el saldo?", s_diff: "La temperatura mínima fue {a} °C y la máxima {b} °C. ¿Cuál es la diferencia?", s_lift: "Un ascensor está en la planta {a}. Baja {b} plantas. ¿En qué planta está?",
      regel: "regla de los signos", gleich: "signos iguales → más", versch: "signos distintos → menos", minusMinus: "restar un negativo = sumar",
      h_add: "Signos iguales: suma los valores absolutos. Distintos: réstalos y pon el signo del de mayor valor absoluto.", h_sub: "Restar es sumar el opuesto: a − (−b) = a + b.", h_mul: "Signos iguales → positivo, distintos → negativo. Con varios factores: cuenta los signos menos.", h_div: "Como al multiplicar: signos iguales → más, distintos → menos.", h_ord: "En la recta numérica, a la derecha siempre es mayor: −8 < −3 < 0 < 2.", h_sach: "Subir = más, bajar/cargar = menos. Diferencia = mayor − menor." },
    zh: { st: ["20 以内", "100 以内与括号", "小数与较长算式"], a: ["加法", "减法", "乘法", "除法", "排序", "应用题"],
      q_r: "计算：", q_gr: "哪个数最大？", q_kl: "哪个数最小？", q_bet: "哪个数的绝对值最大？",
      s_temp: "早上气温 {a} °C，到中午升高了 {b} °C。中午气温是多少？", s_fall: "晚上气温 {a} °C，夜里下降了 {b} °C。夜里气温是多少？", s_konto: "账户里有 {a} 欧元，扣除了 {b} 欧元。余额是多少？", s_diff: "最低气温 {a} °C，最高气温 {b} °C。温差是多少？", s_lift: "电梯在 {a} 层，向下运行 {b} 层。现在在几层？",
      regel: "符号法则", gleich: "同号得正", versch: "异号得负", minusMinus: "减去负数 = 加上它的相反数",
      h_add: "同号：绝对值相加。异号：绝对值相减，符号取绝对值较大的数的符号。", h_sub: "减去一个数等于加上它的相反数：a − (−b) = a + b。", h_mul: "同号得正，异号得负。多个因数：数一数负号个数。", h_div: "和乘法一样：同号得正，异号得负。", h_ord: "数轴上越往右越大：−8 < −3 < 0 < 2。", h_sach: "升高 = 加，下降/扣除 = 减。差 = 大数 − 小数。" },
    fr: { st: ["Jusqu’à 20", "Jusqu’à 100 et parenthèses", "Décimaux et expressions longues"], a: ["Additionner", "Soustraire", "Multiplier", "Diviser", "Ranger", "Problème"],
      q_r: "Calcule :", q_gr: "Quel nombre est le plus grand ?", q_kl: "Quel nombre est le plus petit ?", q_bet: "Quel nombre a la plus grande valeur absolue ?",
      s_temp: "Le matin il fait {a} °C. Jusqu’à midi la température monte de {b} °C. Quelle température fait-il à midi ?", s_fall: "Le soir il fait {a} °C. La nuit la température baisse de {b} °C. Quelle température fait-il la nuit ?", s_konto: "Un compte contient {a} €. On débite {b} €. Quel est le solde ?", s_diff: "La température la plus basse était {a} °C, la plus haute {b} °C. Quel est l’écart ?", s_lift: "Un ascenseur est à l’étage {a}. Il descend de {b} étages. À quel étage est-il ?",
      regel: "règle des signes", gleich: "même signe → plus", versch: "signes différents → moins", minusMinus: "moins un négatif = plus",
      h_add: "Même signe : additionner les distances à zéro. Signes différents : les soustraire, signe du nombre le plus éloigné de zéro.", h_sub: "Soustraire, c’est ajouter l’opposé : a − (−b) = a + b.", h_mul: "Même signe → positif, signes différents → négatif. Plusieurs facteurs : compter les signes moins.", h_div: "Comme pour multiplier : même signe → plus, signes différents → moins.", h_ord: "Sur la droite graduée, plus à droite = plus grand : −8 < −3 < 0 < 2.", h_sach: "Monter = plus, baisser/débiter = moins. Écart = plus grand − plus petit." },
    ru: { st: ["До 20", "До 100 и скобки", "Десятичные дроби и длинные выражения"], a: ["Сложение", "Вычитание", "Умножение", "Деление", "Упорядочивание", "Текстовая задача"],
      q_r: "Вычисли:", q_gr: "Какое число наибольшее?", q_kl: "Какое число наименьшее?", q_bet: "У какого числа наибольший модуль?",
      s_temp: "Утром {a} °C. К полудню температура поднимается на {b} °C. Какая температура в полдень?", s_fall: "Вечером {a} °C. Ночью температура падает на {b} °C. Какая температура ночью?", s_konto: "На счёте {a} €. Списывают {b} €. Каков остаток?", s_diff: "Самая низкая температура {a} °C, самая высокая {b} °C. Какова разница?", s_lift: "Лифт на этаже {a}. Он опускается на {b} этажей. На каком он этаже?",
      regel: "правило знаков", gleich: "одинаковые знаки → плюс", versch: "разные знаки → минус", minusMinus: "минус отрицательное = плюс",
      h_add: "Одинаковые знаки: сложи модули. Разные: вычти модули, знак – как у числа с большим модулем.", h_sub: "Вычитать – значит прибавлять противоположное: a − (−b) = a + b.", h_mul: "Одинаковые знаки → плюс, разные → минус. Несколько множителей: посчитай минусы.", h_div: "Как при умножении: одинаковые знаки → плюс, разные → минус.", h_ord: "На числовой прямой правее – больше: −8 < −3 < 0 < 2.", h_sach: "Поднимается = плюс, падает/списывают = минус. Разница = большее − меньшее." },
    ar: { st: ["حتى 20", "حتى 100 والأقواس", "أعداد عشرية وعبارات أطول"], a: ["الجمع", "الطرح", "الضرب", "القسمة", "الترتيب", "مسألة"],
      q_r: "احسب:", q_gr: "أي عدد هو الأكبر؟", q_kl: "أي عدد هو الأصغر؟", q_bet: "أي عدد قيمته المطلقة الأكبر؟",
      s_temp: "في الصباح {a} °C. حتى الظهر ترتفع الحرارة {b} °C. كم الحرارة ظهرًا؟", s_fall: "في المساء {a} °C. في الليل تنخفض الحرارة {b} °C. كم الحرارة ليلًا؟", s_konto: "في حساب {a} €. سُحب {b} €. كم الرصيد؟", s_diff: "أدنى حرارة {a} °C وأعلاها {b} °C. كم الفرق؟", s_lift: "مصعد في الطابق {a}. ينزل {b} طوابق. في أي طابق هو؟",
      regel: "قاعدة الإشارات", gleich: "إشارتان متشابهتان → موجب", versch: "إشارتان مختلفتان → سالب", minusMinus: "طرح عدد سالب = جمع",
      h_add: "إشارات متشابهة: اجمع القيم المطلقة. مختلفة: اطرحها وخذ إشارة العدد ذي القيمة المطلقة الأكبر.", h_sub: "الطرح هو جمع المعاكس: a − (−b) = a + b.", h_mul: "إشارات متشابهة → موجب، مختلفة → سالب. عدة عوامل: عُدّ الإشارات السالبة.", h_div: "كما في الضرب: متشابهة → موجب، مختلفة → سالب.", h_ord: "على مستقيم الأعداد اليمين دائمًا أكبر: −8 < −3 < 0 < 2.", h_sach: "ارتفاع = جمع، انخفاض/سحب = طرح. الفرق = الأكبر − الأصغر." },
    ja: { st: ["20 まで", "100 までとかっこ", "小数と長い式"], a: ["たし算", "ひき算", "かけ算", "わり算", "大小", "文章題"],
      q_r: "計算しよう：", q_gr: "いちばん大きい数は？", q_kl: "いちばん小さい数は？", q_bet: "絶対値がいちばん大きい数は？",
      s_temp: "朝の気温は {a} °C。昼までに {b} °C 上がる。昼の気温は？", s_fall: "夕方の気温は {a} °C。夜に {b} °C 下がる。夜の気温は？", s_konto: "口座に {a} € ある。{b} € 引き落とされる。残高は？", s_diff: "最低気温は {a} °C、最高気温は {b} °C。差は？", s_lift: "エレベーターは {a} 階にいる。{b} 階下がる。何階にいる？",
      regel: "符号のきまり", gleich: "同じ符号 → プラス", versch: "ちがう符号 → マイナス", minusMinus: "負の数をひく = たす",
      h_add: "同じ符号：絶対値をたす。ちがう符号：絶対値をひき、絶対値の大きいほうの符号。", h_sub: "ひき算は反対の数をたすこと：a − (−b) = a + b。", h_mul: "同じ符号 → 正、ちがう符号 → 負。いくつもあるときはマイナスの個数を数える。", h_div: "かけ算と同じ：同じ符号 → プラス、ちがう符号 → マイナス。", h_ord: "数直線では右ほど大きい：−8 < −3 < 0 < 2。", h_sach: "上がる = たす、下がる・引き落とし = ひく。差 = 大きい数 − 小さい数。" },
    pt: { st: ["Até 20", "Até 100 e parênteses", "Decimais e expressões longas"], a: ["Somar", "Subtrair", "Multiplicar", "Dividir", "Ordenar", "Problema"],
      q_r: "Calcule:", q_gr: "Qual número é o maior?", q_kl: "Qual número é o menor?", q_bet: "Qual número tem o maior valor absoluto?",
      s_temp: "De manhã faz {a} °C. Até o meio-dia a temperatura sobe {b} °C. Qual é a temperatura ao meio-dia?", s_fall: "À noite faz {a} °C. Durante a madrugada cai {b} °C. Qual é a temperatura de madrugada?", s_konto: "Numa conta há {a} €. São debitados {b} €. Qual é o saldo?", s_diff: "A menor temperatura foi {a} °C e a maior {b} °C. Qual é a diferença?", s_lift: "Um elevador está no andar {a}. Desce {b} andares. Em que andar está?",
      regel: "regra dos sinais", gleich: "sinais iguais → mais", versch: "sinais diferentes → menos", minusMinus: "menos um negativo = mais",
      h_add: "Sinais iguais: some os valores absolutos. Diferentes: subtraia-os e use o sinal do de maior valor absoluto.", h_sub: "Subtrair é somar o oposto: a − (−b) = a + b.", h_mul: "Sinais iguais → positivo, diferentes → negativo. Vários fatores: conte os sinais de menos.", h_div: "Como na multiplicação: sinais iguais → mais, diferentes → menos.", h_ord: "Na reta numérica, à direita é sempre maior: −8 < −3 < 0 < 2.", h_sach: "Subir = mais, cair/debitar = menos. Diferença = maior − menor." },
    it: { st: ["Fino a 20", "Fino a 100 e parentesi", "Decimali ed espressioni lunghe"], a: ["Addizione", "Sottrazione", "Moltiplicazione", "Divisione", "Ordinare", "Problema"],
      q_r: "Calcola:", q_gr: "Qual è il numero più grande?", q_kl: "Qual è il numero più piccolo?", q_bet: "Quale numero ha il valore assoluto maggiore?",
      s_temp: "Al mattino ci sono {a} °C. Fino a mezzogiorno la temperatura sale di {b} °C. Quanti gradi ci sono a mezzogiorno?", s_fall: "La sera ci sono {a} °C. Di notte la temperatura scende di {b} °C. Quanti gradi ci sono di notte?", s_konto: "Su un conto ci sono {a} €. Vengono addebitati {b} €. Qual è il saldo?", s_diff: "La temperatura minima era {a} °C, la massima {b} °C. Qual è la differenza?", s_lift: "Un ascensore è al piano {a}. Scende di {b} piani. A che piano è?",
      regel: "regola dei segni", gleich: "segni uguali → più", versch: "segni diversi → meno", minusMinus: "meno un negativo = più",
      h_add: "Segni uguali: somma i valori assoluti. Diversi: sottraili e prendi il segno del numero con valore assoluto maggiore.", h_sub: "Sottrarre significa sommare l’opposto: a − (−b) = a + b.", h_mul: "Segni uguali → positivo, diversi → negativo. Più fattori: conta i segni meno.", h_div: "Come nella moltiplicazione: segni uguali → più, diversi → meno.", h_ord: "Sulla retta dei numeri a destra è sempre più grande: −8 < −3 < 0 < 2.", h_sach: "Salire = più, scendere/addebitare = meno. Differenza = maggiore − minore." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1000) / 1000; }
  function z(x, l){ return K.zahl(r(x), l); }
  function k(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  function zahl(st, nn){ var v = st === 1 ? rnd(1, 20) : st === 2 ? rnd(2, 100) : rnd(5, 200) / 10; return nn === false ? v : (Math.random() < 0.6 ? -v : v); }
  function gen(st, art){
    var A = { ein: "zahl" }, a, b, c;
    switch(art){
      case "add": a = zahl(st); b = zahl(st); if(a > 0 && b > 0) a = -a; if(st === 3){ c = zahl(st); A.t = [a, "+", b, "+", c]; A.lsg = r(a + b + c); return A; } A.t = [a, "+", b]; A.lsg = r(a + b); return A;
      case "sub": a = zahl(st); b = zahl(st); if(b > 0 && Math.random() < 0.6) b = -b; if(st === 3){ c = zahl(st); A.t = [a, "−", b, "−", c]; A.lsg = r(a - b - c); return A; } A.t = [a, "−", b]; A.lsg = r(a - b); return A;
      case "mul": a = st === 3 ? rnd(-12, 12) / 2 || -1.5 : rnd(-12, 12) || -3; b = rnd(-9, 9) || 4; if(a > 0 && b > 0) b = -b; if(st > 1){ c = rnd(-5, 5) || -2; A.t = [a, "·", b, "·", c]; A.lsg = r(a * b * c); return A; } A.t = [a, "·", b]; A.lsg = r(a * b); return A;
      case "div": b = rnd(-12, 12) || -4; c = st === 3 ? rnd(-20, 20) / 2 || 2.5 : rnd(-12, 12) || 3; a = r(b * c); if(st === 3 && Math.random() < 0.5){ var d = rnd(-5, 5) || 2; A.t = [a, ":", b, "·", d]; A.lsg = r(c * d); return A; } if(a > 0 && b > 0){ a = -a; c = -c; } A.t = [a, ":", b]; A.lsg = r(c); return A;
      case "ord": { var L = [], ty = st === 3 ? "bet" : wahl(["gr", "kl"]); while(L.length < 4){ var v = st === 1 ? rnd(-15, 15) : st === 2 ? rnd(-99, 99) : rnd(-150, 150) / 10; if(L.indexOf(v) < 0 && L.every(function(x){ return Math.abs(Math.abs(x) - Math.abs(v)) > 1e-9; })) L.push(v); }
        if(L.every(function(x){ return x > 0; })) L[0] = -L[0]; var ziel = ty === "gr" ? Math.max.apply(null, L) : ty === "kl" ? Math.min.apply(null, L) : L.reduce(function(m, x){ return Math.abs(x) > Math.abs(m) ? x : m; }, 0);
        A.ein = "wahl"; A.L = L; A.ty = ty; A.lsg = String(L.indexOf(ziel)); return A; }
      default: { var s = wahl(st === 1 ? ["s_temp", "s_fall", "s_lift"] : st === 2 ? ["s_temp", "s_fall", "s_konto", "s_lift"] : ["s_diff", "s_konto", "s_fall"]); A.s = s;
        if(s === "s_temp"){ A.a = -rnd(1, st === 1 ? 10 : 15); A.b = rnd(3, 20); A.lsg = A.a + A.b; }
        else if(s === "s_fall"){ A.a = st === 3 ? rnd(-30, 30) / 10 : rnd(-5, 8); A.b = st === 3 ? rnd(20, 120) / 10 : rnd(4, 15); A.lsg = r(A.a - A.b); }
        else if(s === "s_konto"){ A.a = st === 3 ? rnd(-5000, 20000) / 100 : rnd(-80, 150); A.b = st === 3 ? rnd(5000, 30000) / 100 : rnd(50, 250); A.lsg = r(A.a - A.b); }
        else if(s === "s_lift"){ A.a = rnd(-2, 8); A.b = rnd(2, 10); A.lsg = A.a - A.b; }
        else { A.a = -rnd(5, 30) + (st === 3 ? rnd(0, 9) / 10 : 0); A.b = rnd(5, 35) + (st === 3 ? rnd(0, 9) / 10 : 0); A.lsg = r(A.b - A.a); }
        return A; }
    }
  }
  function term(t, l){ return t.map(function(x, i){ return typeof x === "number" ? (i ? k(x, l) : z(x, l)) : " " + x + " "; }).join(""); }
  function frage(A, l){
    if(A.t) return "<p>" + E(T("q_r", null, l)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>' + term(A.t, l) + " = ?</span></span></p>";
    if(A.art === "ord") return "<p>" + E(T("q_" + A.ty, null, l)) + "</p>";
    return "<p>" + E(T(A.s, { a: z(A.a, l), b: z(A.b, l) }, l)) + "</p>";
  }
  function weg(A, l){
    var Z = K.zeile;
    if(A.t){
      var t = A.t, s = "", erg = t[0];
      for(var i = 1; i < t.length; i += 2){ var o = t[i], v = t[i + 1], vor = erg; erg = o === "+" ? erg + v : o === "−" ? erg - v : o === "·" ? erg * v : erg / v; erg = r(erg); s += Z(i === 1 ? (o === "−" && v < 0 ? T("minusMinus", null, l) : (o === "·" || o === ":") ? T((vor < 0) === (v < 0) ? "gleich" : "versch", null, l) : "") : "", (i === 1 ? z(vor, l) : "= " + k(vor, l)) + " " + o + " " + k(v, l) + " = " + (i + 2 >= t.length ? "<b>" + z(erg, l) + "</b>" : z(erg, l))); }
      return s;
    }
    if(A.art === "ord") return Z("", A.L.slice().sort(function(a, b){ return A.ty === "bet" ? Math.abs(a) - Math.abs(b) : a - b; }).map(function(x){ return A.ty === "bet" ? "|" + z(x, l) + "|" : z(x, l); }).join(" < ")) + Z("", "<b>" + z(A.L[+A.lsg], l) + "</b>");
    var op = A.s === "s_temp" ? z(A.a, l) + " + " + z(A.b, l) : A.s === "s_diff" ? z(A.b, l) + " − " + k(A.a, l) : z(A.a, l) + " − " + z(A.b, l);
    return Z("", op + " = <b>" + z(A.lsg, l) + "</b>");
  }
  function hinweise(A, l){ return [T({ add: "h_add", sub: "h_sub", mul: "h_mul", div: "h_div", ord: "h_ord", sach: "h_sach" }[A.art], null, l)]; }
  K.einfach({ id: "ngK", typ: "math.negativ.mix", alt: ["math.negativ"], topics: ["ganze-zahlen"], P: P, arten: ["add", "sub", "mul", "div", "ord", "sach"],
    gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl") A.wahl = A.L.map(function(v){ var o = {}; ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"].forEach(function(l){ o[l] = '<bdi dir="ltr">' + z(v, l) + "</bdi>"; }); return o; }); return A; },
    frage: frage, weg: weg, hinweise: hinweise });
})();
