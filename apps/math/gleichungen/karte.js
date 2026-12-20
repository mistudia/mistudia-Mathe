// gleichungen/karte.js – 20.12.2026: Gleichungen lösen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Zahlen · 2 Negative Zahlen · 3 Brüche & Dezimalzahlen
// Arten:  Ein Schritt · Zwei Schritte · x auf beiden Seiten · Klammern · Brüche · Textaufgabe
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Zahlen", "Negative Zahlen", "Brüche & Dezimalzahlen"], a: ["Ein Schritt", "Zwei Schritte", "x auf beiden Seiten", "Klammern", "Brüche", "Textaufgabe"],
      q: "Löse die Gleichung. Gib x an.", tipp: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt.", probe: "Probe",
      t_denk: "Ich denke mir eine Zahl, multipliziere sie mit {a} und addiere {b}. Das Ergebnis ist {c}. Wie heißt die Zahl?", t_alter: "Lena ist {a} Jahre älter als Tim. Zusammen sind sie {c} Jahre alt. Wie alt ist Tim?", t_rechteck: "Ein Rechteck ist {a} cm länger als breit. Sein Umfang ist {c} cm. Wie breit ist es (in cm)?", t_handy: "Ein Tarif kostet {a} € Grundgebühr und {b} € pro GB. Die Rechnung beträgt {c} €. Wie viele GB wurden verbraucht?",
      h1: "Mach die Rechnung rückgängig: Plus ↔ Minus, Mal ↔ Geteilt – immer auf beiden Seiten.", h2: "Erst die Zahl ohne x auf die andere Seite bringen, dann durch die Zahl vor x teilen.", h3: "Alle x auf eine Seite, alle Zahlen auf die andere.", h4: "Zuerst die Klammer ausmultiplizieren.", h5: "Mit dem Nenner (bzw. dem Hauptnenner) malnehmen, dann wie gewohnt lösen.", h6: "Die gesuchte Zahl heißt x. Schreib den Text als Gleichung." },
    en: { st: ["Whole numbers", "Negative numbers", "Fractions & decimals"], a: ["One step", "Two steps", "x on both sides", "Brackets", "Fractions", "Word problem"],
      q: "Solve the equation. Give x.", tipp: "Fractions like 3/2 or decimals are allowed.", probe: "Check",
      t_denk: "I think of a number, multiply it by {a} and add {b}. The result is {c}. What is the number?", t_alter: "Lena is {a} years older than Tim. Together they are {c} years old. How old is Tim?", t_rechteck: "A rectangle is {a} cm longer than it is wide. Its perimeter is {c} cm. How wide is it (in cm)?", t_handy: "A tariff costs a base fee of €{a} plus €{b} per GB. The bill is €{c}. How many GB were used?",
      h1: "Undo the operation: plus ↔ minus, times ↔ divide – always on both sides.", h2: "First move the number without x to the other side, then divide by the number in front of x.", h3: "Put all x on one side and all numbers on the other.", h4: "First expand the brackets.", h5: "Multiply by the denominator (or the common denominator), then solve as usual.", h6: "Call the unknown number x. Write the text as an equation." },
    es: { st: ["Números enteros", "Números negativos", "Fracciones y decimales"], a: ["Un paso", "Dos pasos", "x en ambos lados", "Paréntesis", "Fracciones", "Problema"],
      q: "Resuelve la ecuación. Da x.", tipp: "Se permiten fracciones como 3/2 o decimales.", probe: "Comprobación",
      t_denk: "Pienso un número, lo multiplico por {a} y le sumo {b}. El resultado es {c}. ¿Qué número es?", t_alter: "Lena tiene {a} años más que Tim. Juntos tienen {c} años. ¿Cuántos años tiene Tim?", t_rechteck: "Un rectángulo mide {a} cm más de largo que de ancho. Su perímetro es {c} cm. ¿Cuánto mide de ancho (en cm)?", t_handy: "Una tarifa cuesta {a} € fijos más {b} € por GB. La factura es de {c} €. ¿Cuántos GB se usaron?",
      h1: "Deshaz la operación: más ↔ menos, por ↔ entre, siempre en ambos lados.", h2: "Primero pasa el número sin x al otro lado y luego divide por el número delante de x.", h3: "Todas las x a un lado y todos los números al otro.", h4: "Primero quita los paréntesis.", h5: "Multiplica por el denominador (o el común denominador) y resuelve como siempre.", h6: "Llama x al número buscado. Escribe el texto como ecuación." },
    zh: { st: ["整数", "负数", "分数与小数"], a: ["一步", "两步", "两边都有 x", "括号", "分数", "应用题"],
      q: "解方程，写出 x。", tipp: "可以写 3/2 这样的分数或小数。", probe: "检验",
      t_denk: "我想一个数，乘以 {a} 再加 {b}，结果是 {c}。这个数是多少？", t_alter: "莉娜比蒂姆大 {a} 岁，两人年龄之和是 {c} 岁。蒂姆几岁？", t_rechteck: "一个长方形的长比宽多 {a} 厘米，周长是 {c} 厘米。宽是多少厘米？", t_handy: "一个套餐月租 {a} 欧元，每 GB {b} 欧元。账单是 {c} 欧元。用了多少 GB？",
      h1: "做逆运算：加 ↔ 减，乘 ↔ 除，两边同时进行。", h2: "先把不含 x 的数移到另一边，再除以 x 前面的数。", h3: "把含 x 的项移到一边，数移到另一边。", h4: "先去括号。", h5: "两边同乘分母（或公分母），再照常解。", h6: "设所求的数为 x，把文字写成方程。" },
    fr: { st: ["Nombres entiers", "Nombres négatifs", "Fractions et décimaux"], a: ["Une étape", "Deux étapes", "x des deux côtés", "Parenthèses", "Fractions", "Problème"],
      q: "Résous l’équation. Donne x.", tipp: "Les fractions comme 3/2 ou les décimaux sont acceptés.", probe: "Vérification",
      t_denk: "Je pense à un nombre, je le multiplie par {a} et j’ajoute {b}. Le résultat est {c}. Quel est ce nombre ?", t_alter: "Léna a {a} ans de plus que Tim. Ensemble, ils ont {c} ans. Quel âge a Tim ?", t_rechteck: "Un rectangle est {a} cm plus long que large. Son périmètre est {c} cm. Quelle est sa largeur (en cm) ?", t_handy: "Un forfait coûte {a} € d’abonnement plus {b} € par Go. La facture est de {c} €. Combien de Go ont été utilisés ?",
      h1: "Fais l’opération inverse : plus ↔ moins, fois ↔ divisé, toujours des deux côtés.", h2: "D’abord le nombre sans x de l’autre côté, puis diviser par le nombre devant x.", h3: "Tous les x d’un côté, tous les nombres de l’autre.", h4: "Développe d’abord les parenthèses.", h5: "Multiplie par le dénominateur (ou le dénominateur commun), puis résous comme d’habitude.", h6: "Appelle x le nombre cherché. Écris le texte sous forme d’équation." },
    ru: { st: ["Целые числа", "Отрицательные числа", "Дроби и десятичные"], a: ["Один шаг", "Два шага", "x с обеих сторон", "Скобки", "Дроби", "Текстовая задача"],
      q: "Реши уравнение. Укажи x.", tipp: "Можно вводить дроби вроде 3/2 или десятичные числа.", probe: "Проверка",
      t_denk: "Я задумал число, умножил его на {a} и прибавил {b}. Получилось {c}. Какое число я задумал?", t_alter: "Лена на {a} лет старше Тима. Вместе им {c} лет. Сколько лет Тиму?", t_rechteck: "Длина прямоугольника на {a} см больше ширины. Периметр {c} см. Чему равна ширина (см)?", t_handy: "Тариф: {a} € абонентская плата и {b} € за ГБ. Счёт {c} €. Сколько ГБ израсходовано?",
      h1: "Сделай обратное действие: плюс ↔ минус, умножить ↔ разделить – всегда с обеих сторон.", h2: "Сначала перенеси число без x, потом раздели на число перед x.", h3: "Все x в одну сторону, все числа в другую.", h4: "Сначала раскрой скобки.", h5: "Умножь на знаменатель (или общий знаменатель) и реши как обычно.", h6: "Обозначь искомое число через x и запиши текст уравнением." },
    ar: { st: ["أعداد صحيحة", "أعداد سالبة", "كسور وأعداد عشرية"], a: ["خطوة واحدة", "خطوتان", "x في الطرفين", "أقواس", "كسور", "مسألة كلامية"],
      q: "حلّ المعادلة. أعطِ x.", tipp: "يمكن كتابة كسور مثل 3/2 أو أعداد عشرية.", probe: "التحقق",
      t_denk: "أفكر في عدد، أضربه في {a} وأضيف {b}. النتيجة {c}. ما العدد؟", t_alter: "لينا أكبر من تيم بـ {a} سنوات. مجموع عمريهما {c} سنة. كم عمر تيم؟", t_rechteck: "طول مستطيل يزيد على عرضه بـ {a} سم. محيطه {c} سم. كم عرضه (سم)؟", t_handy: "عرض يكلف {a} € رسومًا أساسية و{b} € لكل GB. الفاتورة {c} €. كم GB استُهلك؟",
      h1: "اعكس العملية: جمع ↔ طرح، ضرب ↔ قسمة، دائمًا في الطرفين.", h2: "انقل العدد الذي بلا x أولًا ثم اقسم على العدد أمام x.", h3: "كل x في طرف وكل الأعداد في الطرف الآخر.", h4: "افتح الأقواس أولًا.", h5: "اضرب في المقام (أو المقام المشترك) ثم حلّ كالمعتاد.", h6: "سمِّ العدد المطلوب x واكتب النص معادلة." },
    ja: { st: ["整数", "負の数", "分数と小数"], a: ["1 ステップ", "2 ステップ", "両辺に x", "かっこ", "分数", "文章題"],
      q: "方程式を解いて x を答えよう。", tipp: "3/2 のような分数や小数も使えるよ。", probe: "たしかめ",
      t_denk: "ある数に {a} をかけて {b} をたすと {c} になる。ある数は？", t_alter: "レナはティムより {a} 歳年上で、2 人の年れいの和は {c} 歳。ティムは何歳？", t_rechteck: "長方形の縦は横より {a} cm 長く、周の長さは {c} cm。横は何 cm？", t_handy: "基本料金 {a} € と 1 GB ごとに {b} € のプラン。請求は {c} €。何 GB 使った？",
      h1: "逆の計算をしよう：たす ↔ ひく、かける ↔ わる。いつも両辺に。", h2: "まず x のない数を移項し、x の係数でわる。", h3: "x を一方に、数をもう一方に集める。", h4: "まずかっこをはずす。", h5: "分母（または公分母）をかけてから、いつも通り解く。", h6: "求める数を x として、文を方程式にしよう。" },
    pt: { st: ["Números inteiros", "Números negativos", "Frações e decimais"], a: ["Um passo", "Dois passos", "x dos dois lados", "Parênteses", "Frações", "Problema"],
      q: "Resolva a equação. Dê x.", tipp: "Frações como 3/2 ou decimais são aceitos.", probe: "Verificação",
      t_denk: "Penso em um número, multiplico por {a} e somo {b}. O resultado é {c}. Que número é?", t_alter: "Lena é {a} anos mais velha que Tim. Juntos têm {c} anos. Quantos anos tem Tim?", t_rechteck: "Um retângulo é {a} cm mais comprido do que largo. O perímetro é {c} cm. Qual é a largura (em cm)?", t_handy: "Um plano custa {a} € fixos mais {b} € por GB. A conta é de {c} €. Quantos GB foram usados?",
      h1: "Desfaça a operação: mais ↔ menos, vezes ↔ dividido, sempre dos dois lados.", h2: "Primeiro passe o número sem x para o outro lado, depois divida pelo número na frente de x.", h3: "Todos os x de um lado, todos os números do outro.", h4: "Primeiro elimine os parênteses.", h5: "Multiplique pelo denominador (ou pelo denominador comum) e resolva como sempre.", h6: "Chame de x o número procurado. Escreva o texto como equação." },
    it: { st: ["Numeri interi", "Numeri negativi", "Frazioni e decimali"], a: ["Un passaggio", "Due passaggi", "x da entrambi i lati", "Parentesi", "Frazioni", "Problema"],
      q: "Risolvi l’equazione. Indica x.", tipp: "Sono ammesse frazioni come 3/2 o decimali.", probe: "Verifica",
      t_denk: "Penso un numero, lo moltiplico per {a} e aggiungo {b}. Il risultato è {c}. Qual è il numero?", t_alter: "Lena ha {a} anni più di Tim. Insieme hanno {c} anni. Quanti anni ha Tim?", t_rechteck: "Un rettangolo è {a} cm più lungo che largo. Il perimetro è {c} cm. Quanto è largo (in cm)?", t_handy: "Una tariffa costa {a} € fissi più {b} € per GB. La bolletta è di {c} €. Quanti GB sono stati usati?",
      h1: "Fai l’operazione inversa: più ↔ meno, per ↔ diviso, sempre da entrambi i lati.", h2: "Prima porta il numero senza x dall’altra parte, poi dividi per il numero davanti a x.", h3: "Tutte le x da un lato, tutti i numeri dall’altro.", h4: "Prima togli le parentesi.", h5: "Moltiplica per il denominatore (o il denominatore comune), poi risolvi come al solito.", h6: "Chiama x il numero cercato. Scrivi il testo come equazione." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b){ var x; do { x = rnd(a, b); } while(!x); return x; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1e6) / 1e6; }
  function z(x, l){ return K.zahl(r(x), l); }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function br(x){ for(var n = 1; n <= 12; n++){ var c = Math.round(x * n); if(Math.abs(c / n - x) < 1e-9){ var g = ggt(c, n); return (n / g === 1 ? String(c / g) : (c / g) + "/" + (n / g)).replace("-", "−"); } } return String(r(x)); }
  function k(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  // Term a·x + b als Text
  function tx(a, b, l){ var s = a === 0 ? "" : (a === 1 ? "" : a === -1 ? "−" : z(a, l)) + "x"; if(b){ s += s ? (b > 0 ? " + " : " − ") + z(Math.abs(b), l) : z(b, l); } return s || "0"; }
  function loes(st){ return st === 1 ? rnd(1, 12) : st === 2 ? nz(-12, 12) : wahl([rnd(-9, 9) + 0.5, nz(-12, 12) / 4, rnd(-20, 20) / 10, nz(-9, 9)]); }
  function koef(st){ return st === 1 ? rnd(2, 9) : nz(-9, 9) === 1 ? 3 : (function(){ var c; do { c = nz(-9, 9); } while(c === 1 || c === -1); return c; })(); }
  function gen(st, art){
    var A = { ein: "zahl" }, x = loes(st), a, b, c, d;
    if(st === 3 && art !== "bruch" && art !== "text"){ x = wahl([nz(-9, 9) / 2, nz(-12, 12) / 4, nz(-9, 9) / 5]); if(Number.isInteger(x)) x += 0.5; }
    A.x = r(x); A.lsg = A.x;
    switch(art){
      case "ein": if(Math.random() < 0.5){ a = st === 1 ? rnd(2, 30) : nz(-30, 30); A.f = [1, a, 0, r(x + a)]; } else { a = koef(st); A.f = [a, 0, 0, r(a * x)]; } return A;
      case "zwei": a = koef(st); b = st === 1 ? rnd(1, 20) : nz(-20, 20); A.f = [a, b, 0, r(a * x + b)]; return A;
      case "beid": a = koef(st); do { c = koef(st); } while(c === a); b = st === 1 ? rnd(1, 20) : nz(-20, 20); d = r(a * x + b - c * x); if(st === 1 && d < 0){ var t = a; a = c; c = t; d = r(a * x + b - c * x); } A.f = [a, b, c, d]; return A;
      case "klam": a = koef(st); b = st === 1 ? rnd(1, 9) : nz(-9, 9); if(st === 3 && Math.random() < 0.5){ c = koef(st); while(c === a) c = koef(st); A.kl = [a, b, c]; A.rechts = r(a * (x + b) - c * x); A.f = [a - c, a * b, 0, A.rechts]; return A; }
        A.kl = [a, b, 0]; A.rechts = r(a * (x + b)); A.f = [a, a * b, 0, A.rechts]; return A;
      case "bruch": { var n1 = wahl(st === 1 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6]); if(st < 3){ x = n1 * (st === 1 ? rnd(1, 9) : nz(-9, 9)); b = st === 1 ? rnd(1, 9) : nz(-9, 9); A.x = A.lsg = x; A.b1 = [n1, b, r(x / n1 + b)]; return A; }
        var n2; do { n2 = wahl([2, 3, 4, 5, 6]); } while(n2 === n1); var kgv = n1 * n2 / ggt(n1, n2); x = kgv * nz(-6, 6); A.x = A.lsg = x; A.b2 = [n1, n2, r(x / n1 + x / n2)]; A.kgv = kgv; return A; }
      default: { var ty = st === 1 ? wahl(["denk", "alter"]) : st === 2 ? wahl(["denk", "alter", "rechteck"]) : wahl(["rechteck", "handy", "denk"]); A.ty = ty;
        if(ty === "denk"){ a = rnd(2, 9); b = st === 1 ? rnd(1, 20) : nz(-20, 20); x = st === 1 ? rnd(2, 15) : nz(-15, 15); A.v = { a: a, b: b, c: a * x + b }; A.f = [a, b, 0, a * x + b]; }
        else if(ty === "alter"){ a = rnd(2, 9); x = rnd(5, 40); A.v = { a: a, c: 2 * x + a }; A.f = [2, a, 0, 2 * x + a]; }
        else if(ty === "rechteck"){ a = rnd(2, 12); x = rnd(3, 25); A.v = { a: a, c: 2 * (2 * x + a) }; A.f = [4, 2 * a, 0, 2 * (2 * x + a)]; }
        else { a = rnd(5, 20); b = wahl([0.5, 1, 1.5, 2, 2.5]); x = rnd(2, 20); A.v = { a: a, b: b, c: r(a + b * x) }; A.f = [b, a, 0, r(a + b * x)]; }
        A.x = A.lsg = x; return A; }
    }
  }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function gleichung(A, l){
    if(A.kl){ var kl = (A.kl[0] === -1 ? "−" : z(A.kl[0], l)) + "(" + tx(1, A.kl[1], l) + ")"; return kl + (A.kl[2] ? " = " + tx(A.kl[2], A.rechts, l) : " = " + z(A.rechts, l)); }
    if(A.b1) return "x/" + A.b1[0] + (A.b1[1] < 0 ? " − " : " + ") + z(Math.abs(A.b1[1]), l) + " = " + z(A.b1[2], l);
    if(A.b2) return "x/" + A.b2[0] + " + x/" + A.b2[1] + " = " + z(A.b2[2], l);
    var f = A.f; return tx(f[0], f[1], l) + " = " + (f[2] ? tx(f[2], f[3], l) : z(f[3], l));
  }
  function frage(A, l){
    if(A.art === "text") return "<p>" + E(T("t_" + A.ty, { a: z(A.v.a, l), b: z(A.v.b || 0, l), c: z(A.v.c, l) }, l)) + "</p>";
    return "<p>" + E(T("q", null, l)) + "</p>" + g(gleichung(A, l)) + (A.st === 3 ? '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>" : "");
  }
  // Lösungsweg für a·x + b = c·x + d
  function schritte(f, l){
    var Z = K.zeile, a = f[0], b = f[1], c = f[2], d = f[3], h = "";
    if(c){ h += Z("| " + (c > 0 ? "− " + tx(c, 0, l) : "+ " + tx(-c, 0, l)), tx(r(a - c), b, l) + " = " + z(d, l)); a = r(a - c); }
    if(b){ d = r(d - b); if(a === 1) return h + Z("| " + (b > 0 ? "− " + z(b, l) : "+ " + z(-b, l)), "<b>x = " + z(d, l) + "</b>"); h += Z("| " + (b > 0 ? "− " + z(b, l) : "+ " + z(-b, l)), tx(a, 0, l) + " = " + z(d, l)); }
    if(a === 1) return h + Z("", "<b>x = " + z(d, l) + "</b>");
    if(a !== 1) h += Z("| : " + k(a, l), "x = " + z(d, l) + " : " + k(a, l));
    return h + Z("", "<b>x = " + br(d / a) + "</b>" + (Number.isInteger(r(d / a)) || br(d / a).indexOf("/") < 0 ? "" : " = " + z(d / a, l)));
  }
  function weg(A, l){
    var Z = K.zeile, h = "";
    if(A.art === "text") h += Z("x", tx(A.f[0], A.f[1], l) + " = " + z(A.f[3], l));
    if(A.kl) h += Z(T("a", null, l)[3], tx(A.kl[0], r(A.kl[0] * A.kl[1]), l) + " = " + (A.kl[2] ? tx(A.kl[2], A.rechts, l) : z(A.rechts, l)));
    if(A.b1){ h += Z("| − " + k(A.b1[1], l), "x/" + A.b1[0] + " = " + z(r(A.b1[2] - A.b1[1]), l)) + Z("| · " + A.b1[0], "<b>x = " + z(A.lsg, l) + "</b>"); }
    else if(A.b2){ h += Z("| · " + A.kgv, (A.kgv / A.b2[0]) + "x + " + (A.kgv / A.b2[1]) + "x = " + z(A.b2[2] * A.kgv, l)) + Z("", (A.kgv / A.b2[0] + A.kgv / A.b2[1]) + "x = " + z(A.b2[2] * A.kgv, l)) + Z("| : " + (A.kgv / A.b2[0] + A.kgv / A.b2[1]), "<b>x = " + z(A.lsg, l) + "</b>"); }
    else h += schritte(A.kl ? [A.kl[0], r(A.kl[0] * A.kl[1]), A.kl[2], A.rechts] : A.f, l);
    return h;
  }
  function hinweise(A, l){ return [T({ ein: "h1", zwei: "h2", beid: "h3", klam: "h4", bruch: "h5", text: "h6" }[A.art], null, l)]; }
  K.einfach({ id: "glK", typ: "math.gleichung.mix", alt: ["math.gleichung.linear", "math.gleichung.quadratisch", "math.gleichung.ungleichung"], topics: ["lineare-gleichungen"], P: P, arten: ["ein", "zwei", "beid", "klam", "bruch", "text"],
    gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    // „Eigene Gleichung“ bleibt bei der Karte sichtbar; die eigene Aufgabe läuft in der klassischen Übung
    fertig: function(Kk){ var h = document.getElementById("s_ueben"), z = document.querySelector(".eigZeile"), b = document.getElementById("eigBox"), ok = document.getElementById("eigOk");
      if(/[?&]stufe=\d/.test(location.search) && Kk) Kk.extra(true);   // ?stufe=0…9 meint die Stufen der klassischen Übung (Links von Lehrplan- und Klassenseiten)
      if(h && z) h.appendChild(z); if(h && b) h.appendChild(b); if(ok && Kk) ok.addEventListener("click", function(){ Kk.extra(true); }, true); var ei = document.getElementById("eigIn"); if(ei && Kk) ei.addEventListener("keydown", function(e){ if(e.key === "Enter") Kk.extra(true); }, true); },
    antwortText: function(A, l){ var s = br(A.lsg); return s.indexOf("/") >= 0 ? s + " = " + z(A.lsg, l) : z(A.lsg, l); } });
})();
