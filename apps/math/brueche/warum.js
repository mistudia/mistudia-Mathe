// /brueche/warum.js – 17.12.2026 (Wunsch Markus): „Warum rechnet man so?“ – anschauliche Beweise der Rechenregeln
// für Brüche (Plus/Minus mit Hauptnenner, Mal als Flächenmodell, Geteilt als „Wie oft passt …?“). 10 Sprachen.
// Zwei Brüche über Regler; alle drei Bilder rechnen mit denselben Brüchen. Steht im Reiter „Erklärung“ (reiter.js, dazu: .br-karte).
(function(){
  "use strict";
  var TX = {
    de: { titel: "Warum rechnet man so?", intro: "Stelle zwei Brüche ein. Die Bilder zeigen, warum die Rechenregeln stimmen.", b1: "1. Bruch", b2: "2. Bruch", z: "Zähler", n: "Nenner",
      addT: "Plus und Minus: erst gleich große Stücke", add1: "Die Stücke von {a} und {b} sind verschieden groß – so kann man sie nicht zusammenzählen.",
      add2: "Schneidet man beide in {n} gleiche Stücke (Hauptnenner), sind alle Stücke gleich groß:", add3: "Jetzt zählt man nur noch Stücke: Der Nenner bleibt, die Zähler werden zusammengezählt bzw. abgezogen.",
      falsch: "Zähler plus Zähler und Nenner plus Nenner geht nicht: {f} wäre sogar kleiner als {g} allein.", neg: "Minus: Der 2. Bruch ist größer als der 1. – das Ergebnis wäre negativ. Für das Bild den 1. Bruch größer wählen.",
      mulT: "Mal: ein Teil von einem Teil", mul1: "Blau: {a} des Quadrats (senkrecht geteilt). Gelb: {b} (waagrecht geteilt). {a} · {b} heißt: {b} von {a}.",
      mul2: "Das Quadrat hat {n} kleine Felder (Nenner mal Nenner). Grün – blau und gelb zugleich – sind {z} Felder (Zähler mal Zähler).",
      divT: "Geteilt: Wie oft passt der 2. Bruch hinein?", div1: "Beide in {n}-tel: {a} = {A} und {b} = {B}.",
      div2: "Wie oft passen {C} Stücke in {D} Stücke? {D} : {C} = {r}.", div3: "Das ist dasselbe wie „mal Kehrwert“: Beim 2. Bruch Zähler und Nenner tauschen und malnehmen." },
    en: { titel: "Why do we calculate like this?", intro: "Set two fractions. The pictures show why the rules are true.", b1: "1st fraction", b2: "2nd fraction", z: "Numerator", n: "Denominator",
      addT: "Plus and minus: first make the pieces the same size", add1: "The pieces of {a} and {b} have different sizes – you can’t just add them like that.",
      add2: "Cut both into {n} equal pieces (common denominator) and all pieces are the same size:", add3: "Now you only count pieces: the denominator stays, the numerators are added or subtracted.",
      falsch: "Numerator plus numerator and denominator plus denominator doesn’t work: {f} would even be smaller than {g} alone.", neg: "Minus: the 2nd fraction is bigger than the 1st – the result would be negative. Choose a bigger 1st fraction for the picture.",
      mulT: "Times: a part of a part", mul1: "Blue: {a} of the square (cut vertically). Yellow: {b} (cut horizontally). {a} · {b} means {b} of {a}.",
      mul2: "The square has {n} small cells (denominator times denominator). Green – blue and yellow at once – are {z} cells (numerator times numerator).",
      divT: "Divided: how often does the 2nd fraction fit in?", div1: "Both in {n}ths: {a} = {A} and {b} = {B}.",
      div2: "How often do {C} pieces fit into {D} pieces? {D} : {C} = {r}.", div3: "That is the same as “times the reciprocal”: swap numerator and denominator of the 2nd fraction and multiply." },
    es: { titel: "¿Por qué se calcula así?", intro: "Elige dos fracciones. Los dibujos muestran por qué las reglas son ciertas.", b1: "1.ª fracción", b2: "2.ª fracción", z: "Numerador", n: "Denominador",
      addT: "Más y menos: primero trozos del mismo tamaño", add1: "Los trozos de {a} y {b} son de distinto tamaño: así no se pueden sumar.",
      add2: "Si cortas ambas en {n} trozos iguales (denominador común), todos los trozos miden lo mismo:", add3: "Ahora solo se cuentan trozos: el denominador se queda y los numeradores se suman o se restan.",
      falsch: "Numerador más numerador y denominador más denominador no funciona: {f} sería incluso menor que {g} sola.", neg: "Menos: la 2.ª fracción es mayor que la 1.ª y el resultado sería negativo. Para el dibujo elige una 1.ª fracción mayor.",
      mulT: "Por: una parte de una parte", mul1: "Azul: {a} del cuadrado (cortado en vertical). Amarillo: {b} (cortado en horizontal). {a} · {b} significa {b} de {a}.",
      mul2: "El cuadrado tiene {n} casillas (denominador por denominador). Verdes – azules y amarillas a la vez – son {z} casillas (numerador por numerador).",
      divT: "Entre: ¿cuántas veces cabe la 2.ª fracción?", div1: "Las dos en {n}-avos: {a} = {A} y {b} = {B}.",
      div2: "¿Cuántas veces caben {C} trozos en {D} trozos? {D} : {C} = {r}.", div3: "Es lo mismo que «por la inversa»: en la 2.ª fracción se intercambian numerador y denominador y se multiplica." },
    zh: { titel: "为什么这样算？", intro: "设定两个分数。图会告诉你运算规则为什么成立。", b1: "第一个分数", b2: "第二个分数", z: "分子", n: "分母",
      addT: "加和减：先变成一样大的小块", add1: "{a} 和 {b} 的小块大小不同——这样不能直接相加。",
      add2: "把两个都切成 {n} 份（公分母），所有小块就一样大了：", add3: "现在只要数小块：分母不变，分子相加或相减。",
      falsch: "分子加分子、分母加分母是不对的：{f} 甚至比单独的 {g} 还小。", neg: "减法：第二个分数比第一个大，结果会是负数。画图时请让第一个分数更大。",
      mulT: "乘：取一部分的一部分", mul1: "蓝色：正方形的 {a}（竖着分）。黄色：{b}（横着分）。{a} · {b} 就是 {a} 的 {b}。",
      mul2: "正方形有 {n} 个小格（分母乘分母）。绿色——同时是蓝色和黄色——有 {z} 格（分子乘分子）。",
      divT: "除：第二个分数能放进去几次？", div1: "都化成 {n} 分之几：{a} = {A}，{b} = {B}。",
      div2: "{D} 块里能放进几次 {C} 块？{D} : {C} = {r}。", div3: "这和“乘以倒数”一样：把第二个分数的分子分母交换再相乘。" },
    fr: { titel: "Pourquoi calcule-t-on ainsi ?", intro: "Choisis deux fractions. Les images montrent pourquoi les règles sont justes.", b1: "1re fraction", b2: "2e fraction", z: "Numérateur", n: "Dénominateur",
      addT: "Plus et moins : d’abord des parts de même taille", add1: "Les parts de {a} et de {b} n’ont pas la même taille – on ne peut pas les additionner ainsi.",
      add2: "En coupant les deux en {n} parts égales (dénominateur commun), toutes les parts ont la même taille :", add3: "Il ne reste qu’à compter les parts : le dénominateur reste, on additionne ou soustrait les numérateurs.",
      falsch: "Numérateur plus numérateur et dénominateur plus dénominateur, ça ne marche pas : {f} serait même plus petit que {g} seul.", neg: "Moins : la 2e fraction est plus grande que la 1re – le résultat serait négatif. Pour l’image, choisis une 1re fraction plus grande.",
      mulT: "Fois : une partie d’une partie", mul1: "Bleu : {a} du carré (coupé à la verticale). Jaune : {b} (coupé à l’horizontale). {a} · {b} veut dire {b} de {a}.",
      mul2: "Le carré a {n} petites cases (dénominateur fois dénominateur). En vert – bleu et jaune à la fois – il y a {z} cases (numérateur fois numérateur).",
      divT: "Divisé : combien de fois la 2e fraction entre-t-elle ?", div1: "Les deux en {n}-ièmes : {a} = {A} et {b} = {B}.",
      div2: "Combien de fois {C} parts entrent-elles dans {D} parts ? {D} : {C} = {r}.", div3: "C’est la même chose que « fois l’inverse » : on échange numérateur et dénominateur de la 2e fraction et on multiplie." },
    ru: { titel: "Почему считают именно так?", intro: "Задай две дроби. Рисунки показывают, почему правила верны.", b1: "1-я дробь", b2: "2-я дробь", z: "Числитель", n: "Знаменатель",
      addT: "Плюс и минус: сначала одинаковые кусочки", add1: "Кусочки у {a} и {b} разного размера – так их не сложить.",
      add2: "Если разрезать обе на {n} равных частей (общий знаменатель), все кусочки одинаковые:", add3: "Теперь просто считаем кусочки: знаменатель остаётся, числители складываем или вычитаем.",
      falsch: "Числитель плюс числитель и знаменатель плюс знаменатель – неверно: {f} было бы даже меньше, чем одна {g}.", neg: "Минус: 2-я дробь больше 1-й – результат был бы отрицательным. Для рисунка выбери 1-ю дробь больше.",
      mulT: "Умножение: часть от части", mul1: "Синее: {a} квадрата (деление по вертикали). Жёлтое: {b} (по горизонтали). {a} · {b} значит {b} от {a}.",
      mul2: "В квадрате {n} клеточек (знаменатель на знаменатель). Зелёных – синих и жёлтых сразу – {z} (числитель на числитель).",
      divT: "Деление: сколько раз помещается 2-я дробь?", div1: "Обе в {n}-х долях: {a} = {A} и {b} = {B}.",
      div2: "Сколько раз {C} кусочков помещается в {D} кусочках? {D} : {C} = {r}.", div3: "Это то же, что «умножить на обратную»: у 2-й дроби поменять числитель и знаменатель и умножить." },
    ar: { titel: "لماذا نحسب هكذا؟", intro: "اختر كسرين. تُظهر الرسوم لماذا تصح قواعد الحساب.", b1: "الكسر الأول", b2: "الكسر الثاني", z: "البسط", n: "المقام",
      addT: "الجمع والطرح: أولًا قطع بالحجم نفسه", add1: "قطع {a} و{b} مختلفة الحجم – لا يمكن جمعها هكذا.",
      add2: "إذا قسمنا الاثنين إلى {n} قطعة متساوية (مقام مشترك) صارت كل القطع بالحجم نفسه:", add3: "الآن نعدّ القطع فقط: يبقى المقام، ونجمع البسطين أو نطرحهما.",
      falsch: "جمع البسطين وجمع المقامين لا يصح: {f} سيكون أصغر حتى من {g} وحده.", neg: "الطرح: الكسر الثاني أكبر من الأول – ستكون النتيجة سالبة. اختر كسرًا أول أكبر للرسم.",
      mulT: "الضرب: جزء من جزء", mul1: "الأزرق: {a} من المربع (مقسوم عموديًا). الأصفر: {b} (مقسوم أفقيًا). {a} · {b} تعني {b} من {a}.",
      mul2: "في المربع {n} خانة صغيرة (مقام × مقام). الأخضر – أزرق وأصفر معًا – {z} خانات (بسط × بسط).",
      divT: "القسمة: كم مرة يدخل الكسر الثاني؟", div1: "كلاهما بأجزاء من {n}: {a} = {A} و{b} = {B}.",
      div2: "كم مرة تدخل {C} قطع في {D} قطع؟ {D} : {C} = {r}.", div3: "هذا مثل «الضرب في المقلوب»: نبدّل بسط الكسر الثاني ومقامه ثم نضرب." },
    ja: { titel: "どうしてこう計算するの？", intro: "分数を2つ選ぼう。図を見ると計算のきまりが正しい理由がわかるよ。", b1: "1つ目の分数", b2: "2つ目の分数", z: "分子", n: "分母",
      addT: "たし算・ひき算：まず同じ大きさのピースに", add1: "{a} と {b} のピースは大きさがちがう――このままではたせない。",
      add2: "両方を {n} 等分（通分）すると、ピースが全部同じ大きさになる：", add3: "あとはピースを数えるだけ：分母はそのまま、分子をたす・ひく。",
      falsch: "分子どうし・分母どうしをたすのはまちがい：{f} は {g} だけよりも小さくなってしまう。", neg: "ひき算：2つ目の分数のほうが大きいので答えは負になる。図を見るには1つ目を大きくしよう。",
      mulT: "かけ算：一部分のさらに一部分", mul1: "青：正方形の {a}（たてに分ける）。黄：{b}（横に分ける）。{a} · {b} は {a} の {b}。",
      mul2: "正方形は {n} マス（分母×分母）。緑――青と黄が重なったところ――は {z} マス（分子×分子）。",
      divT: "わり算：2つ目の分数はいくつ入る？", div1: "両方を {n} 分の いくつ にすると：{a} = {A}、{b} = {B}。",
      div2: "{D} ピースに {C} ピースはいくつ入る？ {D} : {C} = {r}。", div3: "これは「逆数をかける」と同じ：2つ目の分数の分子と分母を入れかえてかける。" },
    pt: { titel: "Por que se calcula assim?", intro: "Escolhe duas frações. As figuras mostram por que as regras são verdadeiras.", b1: "1.ª fração", b2: "2.ª fração", z: "Numerador", n: "Denominador",
      addT: "Mais e menos: primeiro pedaços do mesmo tamanho", add1: "Os pedaços de {a} e de {b} têm tamanhos diferentes – assim não dá para somar.",
      add2: "Cortando as duas em {n} pedaços iguais (denominador comum), todos os pedaços ficam do mesmo tamanho:", add3: "Agora só se contam pedaços: o denominador fica, os numeradores somam-se ou subtraem-se.",
      falsch: "Numerador mais numerador e denominador mais denominador não funciona: {f} seria até menor que {g} sozinha.", neg: "Menos: a 2.ª fração é maior que a 1.ª – o resultado seria negativo. Para a figura escolhe uma 1.ª fração maior.",
      mulT: "Vezes: uma parte de uma parte", mul1: "Azul: {a} do quadrado (cortado na vertical). Amarelo: {b} (cortado na horizontal). {a} · {b} quer dizer {b} de {a}.",
      mul2: "O quadrado tem {n} quadradinhos (denominador vezes denominador). Verdes – azuis e amarelos ao mesmo tempo – são {z} (numerador vezes numerador).",
      divT: "Dividir: quantas vezes cabe a 2.ª fração?", div1: "As duas em {n} avos: {a} = {A} e {b} = {B}.",
      div2: "Quantas vezes cabem {C} pedaços em {D} pedaços? {D} : {C} = {r}.", div3: "É o mesmo que «vezes o inverso»: troca-se numerador e denominador da 2.ª fração e multiplica-se." },
    it: { titel: "Perché si calcola così?", intro: "Imposta due frazioni. Le figure mostrano perché le regole funzionano.", b1: "1ª frazione", b2: "2ª frazione", z: "Numeratore", n: "Denominatore",
      addT: "Più e meno: prima pezzi della stessa grandezza", add1: "I pezzi di {a} e di {b} hanno grandezze diverse – così non si possono sommare.",
      add2: "Tagliando entrambe in {n} pezzi uguali (denominatore comune), tutti i pezzi sono uguali:", add3: "Ora si contano solo i pezzi: il denominatore resta, i numeratori si sommano o si sottraggono.",
      falsch: "Numeratore più numeratore e denominatore più denominatore non funziona: {f} sarebbe perfino più piccolo di {g} da solo.", neg: "Meno: la 2ª frazione è più grande della 1ª – il risultato sarebbe negativo. Per la figura scegli una 1ª frazione più grande.",
      mulT: "Per: una parte di una parte", mul1: "Blu: {a} del quadrato (diviso in verticale). Giallo: {b} (diviso in orizzontale). {a} · {b} vuol dire {b} di {a}.",
      mul2: "Il quadrato ha {n} quadratini (denominatore per denominatore). Verdi – blu e gialli insieme – sono {z} (numeratore per numeratore).",
      divT: "Diviso: quante volte ci sta la 2ª frazione?", div1: "Entrambe in {n}-esimi: {a} = {A} e {b} = {B}.",
      div2: "Quante volte stanno {C} pezzi in {D} pezzi? {D} : {C} = {r}.", div3: "È lo stesso di «per il reciproco»: nella 2ª frazione si scambiano numeratore e denominatore e si moltiplica." }
  };
  (function(){ var P = {"de": "▶ Abspielen", "en": "▶ Play", "es": "▶ Reproducir", "zh": "▶ 播放", "fr": "▶ Lancer", "ru": "▶ Показать", "ar": "▶ تشغيل", "ja": "▶ 再生", "pt": "▶ Reproduzir", "it": "▶ Avvia"}; for(var l in P) if(TX[l]) TX[l].play = P[l]; })();
  function L(){ var l = typeof aktivSprache !== "undefined" ? aktivSprache : "de"; return TX[l] ? l : "de"; }
  function tx(k, v){ var s = TX[L()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function ggT(a, b){ while(b){ var t = b; b = a % b; a = t; } return a; }
  function kgV(a, b){ return a / ggT(a, b) * b; }
  function br(z, n){ return '<span class="br-b" dir="ltr"><span>' + z + "</span><span>" + n + "</span></span>"; }
  function gek(z, n){ var g = ggT(Math.abs(z), n) || 1; return n / g === 1 ? String(z / g) : br(z / g, n / g); }
  function $(id){ return document.getElementById(id); }
  var S = { a: 1, b: 2, c: 1, d: 3, op: "+" };

  var sec = document.createElement("section"); sec.className = "br-karte br-warum";
  sec.innerHTML = '<h2 id="bwTitel"></h2><p class="br-text" id="bwIntro"></p>' +
    '<div class="bw-wahl" dir="ltr">' +
      '<div class="bw-br"><b id="bwB1"></b><label><span class="bwZ"></span> <input type="range" id="bwA" min="1" max="12"> <b id="bwAW"></b></label><label><span class="bwN"></span> <input type="range" id="bwBn" min="1" max="12"> <b id="bwBW"></b></label></div>' +
      '<div class="bw-br"><b id="bwB2"></b><label><span class="bwZ"></span> <input type="range" id="bwC" min="1" max="12"> <b id="bwCW"></b></label><label><span class="bwN"></span> <input type="range" id="bwDn" min="1" max="12"> <b id="bwDW"></b></label></div>' +
    "</div>" +
    '<h3 id="bwAddT"></h3><div class="bw-op" dir="ltr"><button type="button" data-op="+">+</button><button type="button" data-op="-">−</button></div><div id="bwAdd"></div>' +
    '<h3 id="bwMulT"></h3><div id="bwMul"></div>' +
    '<h3 id="bwDivT"></h3><div id="bwDiv"></div>';
  var f = document.querySelector("footer"); f.parentNode.insertBefore(sec, f);
  var css = document.createElement("style");
  css.textContent = ".br-warum h3{margin:18px 0 4px;color:#1e3a8a;font-size:19px}.bw-wahl{display:flex;flex-wrap:wrap;gap:10px 30px;margin:8px 0}" +
    ".bw-br{display:flex;flex-direction:column;gap:4px}.bw-br label{display:inline-flex;align-items:center;gap:8px;font-weight:bold;color:#334155}" +
    ".bw-br input{width:170px;max-width:50vw;padding:0;border:0;min-height:0;box-shadow:none;margin:0}.bw-br label b{font-size:19px;color:#1d4ed8;min-width:1.4em}" +
    ".bw-op{display:flex;gap:8px;margin:4px 0}.bw-op button{width:auto;min-width:46px;font:700 20px Arial,sans-serif;padding:4px 12px;border-radius:10px;border:2px solid #1d4ed8;background:#fff;color:#1d4ed8;cursor:pointer;box-shadow:none}" +
    ".bw-op button[aria-pressed=true]{background:#1d4ed8;color:#fff}.bw-f{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:21px;font-weight:bold;color:#1e3a8a;margin:6px 0}" +
    ".br-karte button.bw-play{width:auto;font:700 15px Arial,sans-serif;padding:7px 16px;border-radius:999px;border:2px solid #1d4ed8;background:#1d4ed8;color:#ffffff;cursor:pointer;box-shadow:none;min-height:0}" +
    ".bw-falsch{color:#b91c1c}.br-warum svg{max-width:640px}" +
    "body.night .br-warum h3{color:#93c5fd}body.night .bw-br label{color:#e2e8f0}body.night .bw-f{color:#bfdbfe}body.night .bw-op button{background:#0f172a;color:#93c5fd}body.night .bw-op button[aria-pressed=true]{background:#1d4ed8;color:#fff}body.night .bw-falsch{color:#fca5a5}";
  document.head.appendChild(css);

  var BLAU = ["#3b82f6", "#eff6ff"], GRUEN = ["#22c55e", "#f0fdf4"];
  // Streifen: Länge wert (in Ganzen), teile je Ganzes, gefüllt-Bereiche [von, bis, farbe] in kleinen Stücken
  function streifen(y, ganze, teile, felder, W, X0, dunn){
    // felder: [von, bis, farbe, (optional) function(j) → zusätzliche Attribute für die Animation]
    var n = teile * ganze, o = "";
    for(var j = 0; j < n; j++){
      var fill = "#ffffff", extra = ""; felder.forEach(function(F){ if(j >= F[0] && j < F[1]){ fill = F[2]; if(F[3]) extra = F[3](j); } });
      o += '<rect x="' + (X0 + W * j / n).toFixed(2) + '" y="' + y + '" width="' + (W / n).toFixed(2) + '" height="34" fill="' + fill + '" stroke="#1e3a8a" stroke-width="' + (dunn || n > 36 ? 0.6 : 1.2) + '"' + extra + "/>";
    }
    for(var w = 0; w < ganze; w++) o += '<rect x="' + (X0 + W * w / ganze) + '" y="' + y + '" width="' + (W / ganze) + '" height="34" fill="none" stroke="#1e3a8a" stroke-width="3"/>';
    return o;
  }
  function svg(h, inner){ return '<svg viewBox="0 0 640 ' + h + '" role="img">' + inner + "</svg>"; }
  function txt(x, y, s, c){
    // 21.12.2026 (Wunsch Markus): Brüche nicht mit Schrägstrich – Zähler über Nenner mit Bruchstrich
    var m = /^(\d+)\/(\d+)$/.exec(String(s)), f = (c || "#1e3a8a");
    if(m){ var w = Math.max(m[1].length, m[2].length) * 9 + 4, cx = x + w / 2;
      return '<g font-size="13" font-weight="700" fill="' + f + '" font-family="Arial,sans-serif" text-anchor="middle"><text x="' + cx + '" y="' + (y - 7) + '">' + m[1] + '</text><text x="' + cx + '" y="' + (y + 8) + '">' + m[2] + '</text><line x1="' + x + '" y1="' + (y - 3.5) + '" x2="' + (x + w) + '" y2="' + (y - 3.5) + '" stroke="' + f + '" stroke-width="1.6"/></g>'; }
    return '<text x="' + x + '" y="' + y + '" font-size="16" font-weight="700" fill="' + f + '" font-family="Arial,sans-serif">' + s + "</text>"; }

  function addieren(){
    var a = S.a, b = S.b, c = S.c, d = S.d, N = kgV(b, d), A = a * N / b, C = c * N / d, plus = S.op === "+";
    var R = plus ? A + C : A - C, ganze = plus ? 2 : 1, W = 560, X0 = 70, h = "";
    h += "<p class=\"br-text\">" + tx("add1", { a: br(a, b), b: br(c, d) }) + "</p>";
    var s1 = txt(4, 33, a + "/" + b) + streifen(10, ganze, b, [[0, a, BLAU[0]]], W, X0) + txt(4, 77, c + "/" + d) + streifen(54, ganze, d, [[0, c, GRUEN[0]]], W, X0);
    h += svg(96, s1);
    h += "<p class=\"br-text\">" + tx("add2", { n: N }) + "</p>";
    var s2 = txt(4, 33, A + "/" + N) + streifen(10, ganze, N, [[0, A, BLAU[0]]], W, X0) + txt(4, 77, C + "/" + N) + streifen(54, ganze, N, [[0, C, GRUEN[0]]], W, X0);
    if(R >= 0){
      // Ergebnis: Plus – blau, dann grün angehängt; Minus – von den blauen Stücken werden C (rot umrandet) weggenommen
      var stk = W / (N * ganze);
      var F = plus ? [[0, A, BLAU[0], function(j){ return ' class="bw-an" data-dx="0" data-dy="-88"'; }], [A, A + C, GRUEN[0], function(j){ return ' class="bw-an" data-dx="' + (-(A) * stk).toFixed(2) + '" data-dy="-44"'; }]]
        : [[0, R, BLAU[0]], [R, A, "#fecaca", function(j){ return ' class="bw-weg" data-f="#fecaca"'; }]];
      s2 += txt(4, 121, R + "/" + N, "#b45309") + streifen(98, ganze, N, F, W, X0);
      if(!plus && C > 0){ var x1 = X0 + W * R / (N * ganze), x2 = X0 + W * A / (N * ganze); s2 += '<g class="bw-x"><line x1="' + x1 + '" y1="100" x2="' + x2 + '" y2="130" stroke="#b91c1c" stroke-width="2.5"/><line x1="' + x1 + '" y1="130" x2="' + x2 + '" y2="100" stroke="#b91c1c" stroke-width="2.5"/></g>'; }
    }
    h += svg(R >= 0 ? 140 : 96, s2);
    if(R >= 0) h += '<p><button type="button" class="bw-play" data-play="add">' + tx("play") + "</button></p>";
    if(R < 0){ h += '<p class="br-text bw-falsch">' + tx("neg") + "</p>"; }
    else {
      h += "<p class=\"br-text\">" + tx("add3") + "</p>";
      h += '<div class="bw-f" dir="ltr">' + br(a, b) + (plus ? " + " : " − ") + br(c, d) + " = " + br(A, N) + (plus ? " + " : " − ") + br(C, N) + " = " + br(A + (plus ? " + " : " − ") + C, N) + " = " + br(R, N) + (ggT(R, N) > 1 || R === 0 ? " = " + gek(R, N) : "") + "</div>";
    }
    // Gegenbeweis: (a+c)/(b+d) liegt zwischen den beiden Brüchen – kleiner als der größere allein
    if(plus){ var gr = a / b >= c / d ? [a, b] : [c, d]; if((a + c) / (b + d) < gr[0] / gr[1]) h += '<p class="br-text bw-falsch" dir="auto">✗ ' + tx("falsch", { f: br(a + c, b + d), g: br(gr[0], gr[1]) }) + "</p>"; }
    $("bwAdd").innerHTML = h;
  }
  function malnehmen(){
    var a = S.a, b = S.b, c = S.c, d = S.d, Q = 220, X0 = 20, Y0 = 10, o = "";
    for(var i = 0; i < b; i++) for(var j = 0; j < d; j++){
      var bl = i < a, ge = j < c, fill = bl && ge ? "#22c55e" : bl ? "#93c5fd" : ge ? "#fde68a" : "#ffffff";
      o += '<rect class="bw-zelle" data-bl="' + (bl ? 1 : 0) + '" data-ge="' + (ge ? 1 : 0) + '" data-f="' + fill + '" x="' + (X0 + Q * i / b).toFixed(2) + '" y="' + (Y0 + Q * j / d).toFixed(2) + '" width="' + (Q / b).toFixed(2) + '" height="' + (Q / d).toFixed(2) + '" fill="' + fill + '" stroke="#475569" stroke-width="0.8"/>';
    }
    o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + Q + '" height="' + Q + '" fill="none" stroke="#1e3a8a" stroke-width="3"/>';
    o += '<line x1="' + (X0 + Q * a / b) + '" y1="' + (Y0 - 6) + '" x2="' + (X0 + Q * a / b) + '" y2="' + (Y0 + Q + 6) + '" stroke="#1d4ed8" stroke-width="2.5"/>';
    o += '<line x1="' + (X0 - 6) + '" y1="' + (Y0 + Q * c / d) + '" x2="' + (X0 + Q + 6) + '" y2="' + (Y0 + Q * c / d) + '" stroke="#b45309" stroke-width="2.5"/>';
    o += txt(X0 + Q + 24, 40, a + "/" + b, "#1d4ed8") + txt(X0 + Q + 24, 90, c + "/" + d, "#b45309") + txt(X0 + Q + 24, 140, (a * c) + "/" + (b * d), "#15803d");
    var h = "<p class=\"br-text\">" + tx("mul1", { a: br(a, b), b: br(c, d) }) + "</p>" + svg(240, o) +
      '<p><button type="button" class="bw-play" data-play="mul">' + tx("play") + "</button></p>" +
      "<p class=\"br-text\">" + tx("mul2", { n: b * d, z: a * c }) + "</p>" +
      '<div class="bw-f" dir="ltr">' + br(a, b) + " · " + br(c, d) + " = " + br(a + " · " + c, b + " · " + d) + " = " + br(a * c, b * d) + (ggT(a * c, b * d) > 1 ? " = " + gek(a * c, b * d) : "") + "</div>";
    $("bwMul").innerHTML = h;
  }
  function teilen(){
    var a = S.a, b = S.b, c = S.c, d = S.d, N = kgV(b, d), A = a * N / b, C = c * N / d, W = 560, X0 = 70, o = "";
    // Stücke von a/b in Gruppen zu je C Stücken abwechselnd färben
    var F = [], farben = ["#3b82f6", "#93c5fd"];
    for(var s = 0, g = 0; s < A; s += C, g++) (function(g){ F.push([s, Math.min(A, s + C), farben[g % 2], function(){ return ' class="bw-grp" data-grp="' + g + '" data-f="' + farben[g % 2] + '"'; }]); })(g);
    o += txt(4, 33, a + "/" + b) + streifen(10, 1, N, F, W, X0) + txt(4, 77, c + "/" + d) + streifen(54, 1, N, [[0, C, GRUEN[0]]], W, X0);
    // Nummern der Gruppen über dem Streifen
    for(var s2 = 0, g2 = 1; s2 < A; s2 += C, g2++){ var xa = X0 + W * s2 / N, xb = X0 + W * Math.min(A, s2 + C) / N, voll = s2 + C <= A;
      if(xb - xa > 12) o += '<text class="bw-grpt" data-grp="' + (g2 - 1) + '" x="' + ((xa + xb) / 2) + '" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif">' + (voll ? g2 : ((A - s2) + "/" + C)) + "</text>"; }
    var gg = ggT(A, C), r = C / gg === 1 ? String(A / gg) : br(A / gg, C / gg);
    var h = "<p class=\"br-text\">" + tx("div1", { n: N, a: br(a, b), A: br(A, N), b: br(c, d), B: br(C, N) }) + "</p>" + svg(96, o) +
      '<p><button type="button" class="bw-play" data-play="div">' + tx("play") + "</button></p>" +
      "<p class=\"br-text\">" + tx("div2", { C: C, D: A, r: r }) + "</p>" +
      "<p class=\"br-text\">" + tx("div3") + "</p>" +
      '<div class="bw-f" dir="ltr">' + br(a, b) + " : " + br(c, d) + " = " + br(A, N) + " : " + br(C, N) + " = " + A + " : " + C + " = " + r + "</div>" +
      '<div class="bw-f" dir="ltr">' + br(a, b) + " : " + br(c, d) + " = " + br(a, b) + " · " + br(d, c) + " = " + br(a * d, b * c) + (ggT(a * d, b * c) > 1 ? " = " + gek(a * d, b * c) : "") + "</div>";
    $("bwDiv").innerHTML = h;
  }
  // 17.12.2026 (Wunsch Markus): kleine Animationen – Plus: Stücke wandern in den Ergebnis-Streifen; Minus: Stücke werden rot und
  //  durchgestrichen; Geteilt: Gruppen werden nacheinander abgezählt. Bei „weniger Bewegung“ sofort das Endbild.
  var ruhig = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, lauf = 0;
  function tween(dauer, fn, fertig){ var t0 = null, id = lauf; function f(ts){ if(id !== lauf) return; if(t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / dauer); fn(1 - Math.pow(1 - p, 3)); if(p < 1) requestAnimationFrame(f); else if(fertig) fertig(); } requestAnimationFrame(f); }
  function spieleAdd(){
    var box = $("bwAdd"), an = box.querySelectorAll(".bw-an"), weg = box.querySelectorAll(".bw-weg"), kreuz = box.querySelector(".bw-x"); lauf++;
    if(ruhig) return;
    an.forEach(function(r){ r.setAttribute("transform", "translate(" + r.dataset.dx + " " + r.dataset.dy + ")"); r.style.opacity = "0.35"; });
    an.forEach(function(r, i){ setTimeout(function(){ var dx = +r.dataset.dx, dy = +r.dataset.dy; r.style.opacity = "1";
      tween(450, function(p){ r.setAttribute("transform", "translate(" + (dx * (1 - p)).toFixed(2) + " " + (dy * (1 - p)).toFixed(2) + ")"); }); }, 200 + i * 140); });
    if(weg.length){ weg.forEach(function(r){ r.setAttribute("fill", BLAU[0]); }); if(kreuz) kreuz.style.opacity = "0";
      setTimeout(function(){ weg.forEach(function(r, i){ setTimeout(function(){ r.setAttribute("fill", r.dataset.f); }, i * 160); });
        setTimeout(function(){ if(kreuz) tween(400, function(p){ kreuz.style.opacity = String(p); }); }, weg.length * 160 + 200); }, 600); }
  }
  function spieleDiv(){
    var box = $("bwDiv"), r = box.querySelectorAll(".bw-grp"), tt = box.querySelectorAll(".bw-grpt"), n = 0; lauf++;
    if(ruhig) return;
    r.forEach(function(e){ e.setAttribute("fill", "#e5e7eb"); n = Math.max(n, +e.dataset.grp + 1); }); tt.forEach(function(e){ e.style.opacity = "0"; });
    for(var g = 0; g < n; g++) (function(g){ setTimeout(function(){
      r.forEach(function(e){ if(+e.dataset.grp === g) e.setAttribute("fill", e.dataset.f); });
      tt.forEach(function(e){ if(+e.dataset.grp === g) tween(300, function(p){ e.style.opacity = String(p); }); });
    }, 300 + g * 700); })(g);
  }
  // 17.12.2026 (Wunsch Markus): Malnehmen – erst wird der blaue Teil gefärbt, dann der gelbe, dann leuchten die grünen Felder auf
  function spieleMul(){
    var box = $("bwMul"), Z = box.querySelectorAll(".bw-zelle"), linien = box.querySelectorAll("line"); lauf++;
    if(ruhig) return;
    var id = lauf;
    Z.forEach(function(e){ e.setAttribute("fill", "#ffffff"); }); linien.forEach(function(l){ l.style.opacity = "0"; });
    setTimeout(function(){ if(id !== lauf) return; linien[0] && (linien[0].style.opacity = "1");
      Z.forEach(function(e){ if(e.dataset.bl === "1") e.setAttribute("fill", "#93c5fd"); }); }, 300);
    setTimeout(function(){ if(id !== lauf) return; linien[1] && (linien[1].style.opacity = "1");
      Z.forEach(function(e){ if(e.dataset.ge === "1" && e.dataset.bl !== "1") e.setAttribute("fill", "#fde68a"); if(e.dataset.ge === "1" && e.dataset.bl === "1") e.setAttribute("fill", "#bef264"); }); }, 1300);
    setTimeout(function(){ if(id !== lauf) return;
      var gruen = [].filter.call(Z, function(e){ return e.dataset.bl === "1" && e.dataset.ge === "1"; });
      gruen.forEach(function(e, i){ setTimeout(function(){ if(id !== lauf) return; e.setAttribute("fill", "#22c55e");
        tween(500, function(p){ e.setAttribute("stroke-width", String(0.8 + 2.4 * Math.sin(p * Math.PI))); e.setAttribute("stroke", p < 1 ? "#14532d" : "#475569"); }); }, i * 180); });
    }, 2300);
  }
  sec.addEventListener("click", function(e){ var b = e.target.closest(".bw-play"); if(!b) return; if(b.dataset.play === "add") spieleAdd(); else if(b.dataset.play === "mul") spieleMul(); else spieleDiv(); });
  function alles(){
    lauf++;
    $("bwAW").textContent = S.a; $("bwBW").textContent = S.b; $("bwCW").textContent = S.c; $("bwDW").textContent = S.d;
    sec.querySelectorAll(".bw-op button").forEach(function(bt){ bt.setAttribute("aria-pressed", bt.dataset.op === S.op ? "true" : "false"); });
    addieren(); malnehmen(); teilen();
  }
  function texte(){
    $("bwTitel").textContent = tx("titel"); $("bwIntro").textContent = tx("intro"); $("bwB1").textContent = tx("b1"); $("bwB2").textContent = tx("b2");
    sec.querySelectorAll(".bwZ").forEach(function(e){ e.textContent = tx("z"); }); sec.querySelectorAll(".bwN").forEach(function(e){ e.textContent = tx("n"); });
    $("bwAddT").textContent = tx("addT"); $("bwMulT").textContent = tx("mulT"); $("bwDivT").textContent = tx("divT");
    sec.dir = L() === "ar" ? "rtl" : "ltr"; alles();
  }
  // Zähler höchstens Nenner (echte Brüche bis 1), damit Bilder und Hauptnenner übersichtlich bleiben
  function regler(zId, nId, zk, nk){
    var z = $(zId), n = $(nId); z.value = S[zk]; n.value = S[nk]; z.max = S[nk];
    n.addEventListener("input", function(){ S[nk] = +n.value; z.max = S[nk]; if(S[zk] > S[nk]){ S[zk] = S[nk]; } z.value = S[zk]; alles(); });
    z.addEventListener("input", function(){ S[zk] = Math.min(+z.value, S[nk]); alles(); });
  }
  regler("bwA", "bwBn", "a", "b"); regler("bwC", "bwDn", "c", "d");
  sec.querySelector(".bw-op").addEventListener("click", function(e){ var bt = e.target.closest("button"); if(bt){ S.op = bt.dataset.op; alles(); } });
  var alt = window.sprache; window.sprache = function(l){ alt(l); texte(); };
  texte();
})();
