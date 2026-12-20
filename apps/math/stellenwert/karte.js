// stellenwert/karte.js – 20.12.2026: Große Zahlen & Stellenwert in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Bis eine Million · 2 Bis eine Milliarde · 3 Dezimalzahlen & Zahlensysteme
// Arten:  Wert einer Ziffer · Zahl zusammensetzen · Runden · Vergleichen · Nachbarzahlen · Zahlensysteme
(function(){
  "use strict";
  var P = {
    de: { st: ["Bis eine Million", "Bis eine Milliarde", "Dezimalzahlen & Zahlensysteme"], a: ["Wert einer Ziffer", "Zahl zusammensetzen", "Runden", "Vergleichen", "Nachbarzahlen", "Zahlensysteme"],
      q_ziffer: "Welchen Wert hat die markierte Ziffer {d} in der Zahl?", q_zus: "Welche Zahl ist das?", q_rund: "Runde auf {s}.", q_vgl: "Welche Zahl ist die größte?", q_vglK: "Welche Zahl ist die kleinste?", q_nach: "Welche Zahl ist um {d} größer?", q_vor: "Welche Zahl ist um {d} kleiner?",
      q_roem: "Schreibe als Dezimalzahl:", q_bin: "Die Zahl ist im Zweiersystem geschrieben. Welche Dezimalzahl ist das?",
      S: ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Millionen", "Zehnmillionen", "Hundertmillionen"], Sk: ["Zehntel", "Hundertstel", "Tausendstel"],
      E: "E", Z: "Z", H: "H", T: "T", ZT: "ZT", HT: "HT", M: "M", ZM: "ZM", HM: "HM", z: "z", h: "h", t: "t",
      stelle: "Stelle", ziffer: "Ziffer danach", auf: "aufrunden", ab: "abrunden",
      h_ziffer: "Wert = Ziffer · Stellenwert (Einer 1, Zehner 10, Hunderter 100 …).", h_zus: "Jede Stelle bekommt ihre Ziffer; fehlende Stellen sind 0.", h_rund: "Ziffer rechts der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden.", h_vgl: "Erst die Anzahl der Stellen vergleichen, dann von links Ziffer für Ziffer.", h_nach: "Nur die passende Stelle ändert sich – Achtung bei Überträgen.", h_sys: "Römisch: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (kleiner vor größer wird abgezogen). Zweiersystem: Stellen 1, 2, 4, 8, 16 …" },
    en: { st: ["Up to one million", "Up to one billion", "Decimals & number systems"], a: ["Value of a digit", "Building a number", "Rounding", "Comparing", "Neighbouring numbers", "Number systems"],
      q_ziffer: "What is the value of the marked digit {d} in the number?", q_zus: "Which number is this?", q_rund: "Round to the nearest {s}.", q_vgl: "Which number is the largest?", q_vglK: "Which number is the smallest?", q_nach: "Which number is {d} more?", q_vor: "Which number is {d} less?",
      q_roem: "Write as a decimal number:", q_bin: "The number is written in binary. Which decimal number is it?",
      S: ["one", "ten", "hundred", "thousand", "ten thousand", "hundred thousand", "million", "ten million", "hundred million"], Sk: ["tenth", "hundredth", "thousandth"],
      E: "O", Z: "T", H: "H", T: "Th", ZT: "TTh", HT: "HTh", M: "M", ZM: "TM", HM: "HM", z: "t", h: "h", t: "th",
      stelle: "place", ziffer: "next digit", auf: "round up", ab: "round down",
      h_ziffer: "Value = digit · place value (ones 1, tens 10, hundreds 100 …).", h_zus: "Each place gets its digit; missing places are 0.", h_rund: "Digit to the right of the rounding place: 0–4 round down, 5–9 round up.", h_vgl: "First compare the number of digits, then digit by digit from the left.", h_nach: "Only the matching place changes – watch out for carrying.", h_sys: "Roman: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (smaller before larger is subtracted). Binary: places 1, 2, 4, 8, 16 …" },
    es: { st: ["Hasta un millón", "Hasta mil millones", "Decimales y sistemas de numeración"], a: ["Valor de una cifra", "Formar un número", "Redondear", "Comparar", "Números vecinos", "Sistemas de numeración"],
      q_ziffer: "¿Qué valor tiene la cifra marcada {d} en el número?", q_zus: "¿Qué número es?", q_rund: "Redondea a las {s}.", q_vgl: "¿Qué número es el mayor?", q_vglK: "¿Qué número es el menor?", q_nach: "¿Qué número es {d} mayor?", q_vor: "¿Qué número es {d} menor?",
      q_roem: "Escribe como número decimal:", q_bin: "El número está escrito en binario. ¿Qué número decimal es?",
      S: ["unidades", "decenas", "centenas", "unidades de millar", "decenas de millar", "centenas de millar", "millones", "decenas de millón", "centenas de millón"], Sk: ["décimas", "centésimas", "milésimas"],
      E: "U", Z: "D", H: "C", T: "UM", ZT: "DM", HT: "CM", M: "UMi", ZM: "DMi", HM: "CMi", z: "d", h: "c", t: "m",
      stelle: "posición", ziffer: "cifra siguiente", auf: "hacia arriba", ab: "hacia abajo",
      h_ziffer: "Valor = cifra · valor posicional (unidades 1, decenas 10, centenas 100 …).", h_zus: "Cada posición recibe su cifra; las que faltan son 0.", h_rund: "Cifra a la derecha: 0–4 hacia abajo, 5–9 hacia arriba.", h_vgl: "Primero compara el número de cifras, luego cifra a cifra desde la izquierda.", h_nach: "Solo cambia la posición correspondiente – cuidado con las llevadas.", h_sys: "Romano: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (menor delante de mayor se resta). Binario: posiciones 1, 2, 4, 8, 16 …" },
    zh: { st: ["一百万以内", "十亿以内", "小数与记数系统"], a: ["数字的值", "组成数", "取近似数", "比较大小", "相邻的数", "记数系统"],
      q_ziffer: "这个数中标出的数字 {d} 表示多少？", q_zus: "这是哪个数？", q_rund: "精确到{s}位。", q_vgl: "哪个数最大？", q_vglK: "哪个数最小？", q_nach: "比它大 {d} 的数是多少？", q_vor: "比它小 {d} 的数是多少？",
      q_roem: "写成十进制数：", q_bin: "这个数是用二进制写的。它是十进制的多少？",
      S: ["个", "十", "百", "千", "万", "十万", "百万", "千万", "亿"], Sk: ["十分", "百分", "千分"],
      E: "个", Z: "十", H: "百", T: "千", ZT: "万", HT: "十万", M: "百万", ZM: "千万", HM: "亿", z: "十分", h: "百分", t: "千分",
      stelle: "数位", ziffer: "后一位数字", auf: "进一", ab: "舍去",
      h_ziffer: "值 = 数字 · 数位的值（个 1，十 10，百 100 ……）。", h_zus: "每个数位写上对应的数字，没有的数位写 0。", h_rund: "看精确位右边的数字：0–4 舍去，5–9 进一。", h_vgl: "先比位数，再从左往右逐位比较。", h_nach: "只有对应的数位变化——注意进位。", h_sys: "罗马数字：I 1，V 5，X 10，L 50，C 100，D 500，M 1000（小数在大数左边表示减）。二进制：各位是 1、2、4、8、16 ……" },
    fr: { st: ["Jusqu’à un million", "Jusqu’à un milliard", "Décimaux et systèmes de numération"], a: ["Valeur d’un chiffre", "Composer un nombre", "Arrondir", "Comparer", "Nombres voisins", "Systèmes de numération"],
      q_ziffer: "Quelle est la valeur du chiffre marqué {d} dans le nombre ?", q_zus: "Quel est ce nombre ?", q_rund: "Arrondis à la {s} la plus proche.", q_vgl: "Quel nombre est le plus grand ?", q_vglK: "Quel nombre est le plus petit ?", q_nach: "Quel nombre est plus grand de {d} ?", q_vor: "Quel nombre est plus petit de {d} ?",
      q_roem: "Écris en nombre décimal :", q_bin: "Le nombre est écrit en binaire. Quel nombre décimal est-ce ?",
      S: ["unité", "dizaine", "centaine", "unité de mille", "dizaine de mille", "centaine de mille", "unité de million", "dizaine de millions", "centaine de millions"], Sk: ["dixième", "centième", "millième"],
      E: "U", Z: "D", H: "C", T: "UM", ZT: "DM", HT: "CM", M: "UMi", ZM: "DMi", HM: "CMi", z: "d", h: "c", t: "m",
      stelle: "rang", ziffer: "chiffre suivant", auf: "arrondir au-dessus", ab: "arrondir au-dessous",
      h_ziffer: "Valeur = chiffre · valeur du rang (unités 1, dizaines 10, centaines 100 …).", h_zus: "Chaque rang reçoit son chiffre ; les rangs manquants valent 0.", h_rund: "Chiffre à droite du rang : 0–4 on arrondit au-dessous, 5–9 au-dessus.", h_vgl: "D’abord le nombre de chiffres, puis chiffre par chiffre depuis la gauche.", h_nach: "Seul le rang concerné change – attention aux retenues.", h_sys: "Romain : I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (petit avant grand se soustrait). Binaire : rangs 1, 2, 4, 8, 16 …" },
    ru: { st: ["До миллиона", "До миллиарда", "Десятичные дроби и системы счисления"], a: ["Значение цифры", "Составь число", "Округление", "Сравнение", "Соседние числа", "Системы счисления"],
      q_ziffer: "Какое значение имеет выделенная цифра {d} в числе?", q_zus: "Какое это число?", q_rund: "Округли до {s}.", q_vgl: "Какое число наибольшее?", q_vglK: "Какое число наименьшее?", q_nach: "Какое число на {d} больше?", q_vor: "Какое число на {d} меньше?",
      q_roem: "Запиши десятичным числом:", q_bin: "Число записано в двоичной системе. Какое это десятичное число?",
      S: ["единиц", "десятков", "сотен", "тысяч", "десятков тысяч", "сотен тысяч", "миллионов", "десятков миллионов", "сотен миллионов"], Sk: ["десятых", "сотых", "тысячных"],
      E: "ед", Z: "дес", H: "сот", T: "тыс", ZT: "дес. тыс", HT: "сот. тыс", M: "млн", ZM: "дес. млн", HM: "сот. млн", z: "дес.", h: "сот.", t: "тыс.",
      stelle: "разряд", ziffer: "следующая цифра", auf: "округляем вверх", ab: "округляем вниз",
      h_ziffer: "Значение = цифра · разрядная единица (единицы 1, десятки 10, сотни 100 …).", h_zus: "Каждый разряд получает свою цифру; пропущенные разряды – 0.", h_rund: "Цифра справа от разряда: 0–4 вниз, 5–9 вверх.", h_vgl: "Сначала сравни количество цифр, затем слева направо.", h_nach: "Меняется только нужный разряд – осторожно с переносом.", h_sys: "Римские: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (меньшая перед большей вычитается). Двоичная: разряды 1, 2, 4, 8, 16 …" },
    ar: { st: ["حتى مليون", "حتى مليار", "الأعداد العشرية وأنظمة العد"], a: ["قيمة الرقم", "تكوين عدد", "التقريب", "المقارنة", "الأعداد المجاورة", "أنظمة العد"],
      q_ziffer: "ما قيمة الرقم المظلَّل {d} في العدد؟", q_zus: "ما هذا العدد؟", q_rund: "قرّب إلى أقرب {s}.", q_vgl: "أي عدد هو الأكبر؟", q_vglK: "أي عدد هو الأصغر؟", q_nach: "ما العدد الأكبر منه بـ {d}؟", q_vor: "ما العدد الأصغر منه بـ {d}؟",
      q_roem: "اكتب بالنظام العشري:", q_bin: "العدد مكتوب بالنظام الثنائي. ما العدد العشري؟",
      S: ["آحاد", "عشرات", "مئات", "آلاف", "عشرات الآلاف", "مئات الآلاف", "ملايين", "عشرات الملايين", "مئات الملايين"], Sk: ["أعشار", "أجزاء من مئة", "أجزاء من ألف"],
      E: "آ", Z: "ع", H: "م", T: "أ", ZT: "ع أ", HT: "م أ", M: "مل", ZM: "ع مل", HM: "م مل", z: "عُشر", h: "جزء من مئة", t: "جزء من ألف",
      stelle: "المنزلة", ziffer: "الرقم التالي", auf: "التقريب للأعلى", ab: "التقريب للأسفل",
      h_ziffer: "القيمة = الرقم · قيمة المنزلة (آحاد 1، عشرات 10، مئات 100 …).", h_zus: "كل منزلة تأخذ رقمها؛ المنازل الناقصة صفر.", h_rund: "الرقم يمين المنزلة: 0–4 للأسفل، 5–9 للأعلى.", h_vgl: "قارن أولًا عدد الأرقام ثم رقمًا رقمًا من اليسار.", h_nach: "تتغير المنزلة المعنية فقط – انتبه للحمل.", h_sys: "الروماني: I 1، V 5، X 10، L 50، C 100، D 500، M 1000 (الأصغر قبل الأكبر يُطرح). الثنائي: المنازل 1، 2، 4، 8، 16 …" },
    ja: { st: ["100万まで", "10億まで", "小数と記数法"], a: ["数字の表す数", "数をつくる", "がい数", "大小", "となりの数", "記数法"],
      q_ziffer: "色のついた数字 {d} はいくつを表している？", q_zus: "この数はいくつ？", q_rund: "{s}の位までのがい数にしよう。", q_vgl: "いちばん大きい数は？", q_vglK: "いちばん小さい数は？", q_nach: "{d} 大きい数は？", q_vor: "{d} 小さい数は？",
      q_roem: "10進数で書こう：", q_bin: "この数は2進数で書かれている。10進数ではいくつ？",
      S: ["一", "十", "百", "千", "一万", "十万", "百万", "千万", "一億"], Sk: ["1/10", "1/100", "1/1000"],
      E: "一", Z: "十", H: "百", T: "千", ZT: "万", HT: "十万", M: "百万", ZM: "千万", HM: "億", z: "1/10", h: "1/100", t: "1/1000",
      stelle: "位", ziffer: "その下の位の数字", auf: "切り上げ", ab: "切り捨て",
      h_ziffer: "表す数 = 数字 · 位の大きさ（一の位 1、十の位 10、百の位 100 …）。", h_zus: "それぞれの位に数字を入れ、ない位は 0。", h_rund: "すぐ下の位が 0–4 なら切り捨て、5–9 なら切り上げ。", h_vgl: "まずけた数をくらべ、次に上の位から順に。", h_nach: "その位だけが変わる――くり上がりに注意。", h_sys: "ローマ数字：I 1、V 5、X 10、L 50、C 100、D 500、M 1000（小さい数が前ならひく）。2進数：位は 1、2、4、8、16 …" },
    pt: { st: ["Até um milhão", "Até um bilhão", "Decimais e sistemas de numeração"], a: ["Valor de um algarismo", "Formar um número", "Arredondar", "Comparar", "Números vizinhos", "Sistemas de numeração"],
      q_ziffer: "Qual é o valor do algarismo destacado {d} no número?", q_zus: "Que número é esse?", q_rund: "Arredonde para a {s} mais próxima.", q_vgl: "Qual número é o maior?", q_vglK: "Qual número é o menor?", q_nach: "Que número é {d} maior?", q_vor: "Que número é {d} menor?",
      q_roem: "Escreva como número decimal:", q_bin: "O número está escrito em binário. Que número decimal é?",
      S: ["unidade", "dezena", "centena", "unidade de milhar", "dezena de milhar", "centena de milhar", "unidade de milhão", "dezena de milhão", "centena de milhão"], Sk: ["décimo", "centésimo", "milésimo"],
      E: "U", Z: "D", H: "C", T: "UM", ZT: "DM", HT: "CM", M: "UMi", ZM: "DMi", HM: "CMi", z: "d", h: "c", t: "m",
      stelle: "ordem", ziffer: "algarismo seguinte", auf: "para cima", ab: "para baixo",
      h_ziffer: "Valor = algarismo · valor da ordem (unidades 1, dezenas 10, centenas 100 …).", h_zus: "Cada ordem recebe seu algarismo; as que faltam são 0.", h_rund: "Algarismo à direita: 0–4 para baixo, 5–9 para cima.", h_vgl: "Primeiro compare a quantidade de algarismos, depois da esquerda para a direita.", h_nach: "Só a ordem correspondente muda – cuidado com o «vai um».", h_sys: "Romano: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (menor antes de maior é subtraído). Binário: ordens 1, 2, 4, 8, 16 …" },
    it: { st: ["Fino a un milione", "Fino a un miliardo", "Decimali e sistemi di numerazione"], a: ["Valore di una cifra", "Comporre un numero", "Arrotondare", "Confrontare", "Numeri vicini", "Sistemi di numerazione"],
      q_ziffer: "Che valore ha la cifra evidenziata {d} nel numero?", q_zus: "Che numero è?", q_rund: "Arrotonda alle {s}.", q_vgl: "Qual è il numero più grande?", q_vglK: "Qual è il numero più piccolo?", q_nach: "Quale numero è maggiore di {d}?", q_vor: "Quale numero è minore di {d}?",
      q_roem: "Scrivi come numero decimale:", q_bin: "Il numero è scritto in binario. Che numero decimale è?",
      S: ["unità", "decine", "centinaia", "migliaia", "decine di migliaia", "centinaia di migliaia", "milioni", "decine di milioni", "centinaia di milioni"], Sk: ["decimi", "centesimi", "millesimi"],
      E: "u", Z: "da", H: "h", T: "k", ZT: "dak", HT: "hk", M: "M", ZM: "daM", HM: "hM", z: "d", h: "c", t: "m",
      stelle: "posizione", ziffer: "cifra successiva", auf: "per eccesso", ab: "per difetto",
      h_ziffer: "Valore = cifra · valore della posizione (unità 1, decine 10, centinaia 100 …).", h_zus: "Ogni posizione riceve la sua cifra; quelle mancanti sono 0.", h_rund: "Cifra a destra: 0–4 per difetto, 5–9 per eccesso.", h_vgl: "Prima confronta il numero di cifre, poi cifra per cifra da sinistra.", h_nach: "Cambia solo la posizione giusta – attenzione ai riporti.", h_sys: "Romano: I 1, V 5, X 10, L 50, C 100, D 500, M 1000 (minore prima di maggiore si sottrae). Binario: posizioni 1, 2, 4, 8, 16 …" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var DOT = { de: 1, es: 1, it: 1, pt: 1 };
  // Zahl mit Tausendertrennung (de/es/it/pt Punkt, fr/ru schmales Leerzeichen, sonst Komma) und Dezimalkomma je Sprache
  function g(x, l){ var s = String(Math.round(x * 1000) / 1000), t = s.split("."), i = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, DOT[l] ? "." : (l === "fr" || l === "ru") ? "\u202f" : ","); return t[1] ? i + K.zahl(0.5, l).charAt(1) + t[1] : i; }
  function roem(n){ var W = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]], s = ""; W.forEach(function(w){ while(n >= w[0]){ s += w[1]; n -= w[0]; } }); return s; }
  var KEYS = ["E", "Z", "H", "T", "ZT", "HT", "M", "ZM", "HM"];
  function zahl(st){ return st === 1 ? rnd(10000, 999999) : st === 2 ? rnd(1000000, 999999999) : rnd(100000, 99999999) / 1000; }
  function gen(st, art){
    var A = { ein: "zahl" }, x;
    switch(art){
      case "ziffer": { x = zahl(st); var s = String(x).replace(".", ""), komma = String(x).indexOf(".") >= 0 ? String(x).length - String(x).indexOf(".") - 1 : 0, L = s.length, i;
        do { i = rnd(0, L - 1); } while(s[i] === "0"); A.x = x; A.pos = i; A.d = +s[i]; A.exp = L - 1 - i - komma; A.lsg = Math.round(A.d * Math.pow(10, A.exp) * 1000) / 1000; return A; }
      case "zus": { var n = st === 1 ? 6 : st === 2 ? 9 : 6, teile = [], sum = 0; for(var k = 0; k < n; k++){ if(Math.random() < 0.7){ var d = rnd(1, 9), e = st === 3 ? k - 3 : k; teile.push([d, e]); sum += d * Math.pow(10, e); } } if(!teile.length){ teile.push([5, 2]); sum = 500; } A.teile = MS_KARTE.mische(teile); A.lsg = Math.round(sum * 1000) / 1000; return A; }
      case "rund": { x = zahl(st); var e2 = st === 3 ? wahl([-2, -1, 0, 1]) : rnd(1, String(Math.floor(x)).length - 2); var f = Math.pow(10, e2); A.x = x; A.e = e2; A.lsg = Math.round(Math.round(x / f) * f * 1000) / 1000; return A; }
      case "vgl": { var base = zahl(st), opts = [base]; while(opts.length < 4){ var s2 = String(base).split(""), j; do { j = rnd(0, s2.length - 1); } while(s2[j] === "."); var neu = s2.slice(); neu[j] = String(rnd(0, 9)); if(j === 0 && neu[0] === "0") continue; var v = +neu.join(""); if(opts.indexOf(v) < 0) opts.push(v); } if(st === 3 && Math.random() < 0.5) opts[3] = Math.round(opts[0] * 10) / 100;
        A.klein = Math.random() < 0.4; var ziel = A.klein ? Math.min.apply(null, opts) : Math.max.apply(null, opts); MS_KARTE.mische(opts); A.ein = "wahl"; A.opts = opts; A.lsg = String(opts.indexOf(ziel)); return A; }
      case "nach": { x = st === 3 ? rnd(1000, 99999) / 100 : zahl(st); var dd = st === 1 ? wahl([1, 10, 100, 1000]) : st === 2 ? wahl([1000, 10000, 100000, 1000000]) : wahl([0.01, 0.1, 1]); if(st < 3){ var stz = String(dd).length - 1, w = Math.floor(x / dd) % 10; if(Math.random() < 0.6 && w < 9) x += (9 - w) * dd; } A.x = Math.round(x * 100) / 100; A.d = dd; A.vor = Math.random() < 0.4; A.lsg = Math.round((A.vor ? A.x - dd : A.x + dd) * 100) / 100; return A; }
      default: if(st < 3){ A.n = st === 1 ? rnd(1, 50) : rnd(50, 3999); A.r = roem(A.n); A.lsg = A.n; return A; } A.n = rnd(5, 63); A.b = A.n.toString(2); A.lsg = A.n; return A;
    }
  }
  function frage(A, l){
    var gr = function(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; };
    switch(A.art){
      case "ziffer": { var t = g(A.x, l), n = -1, o = ""; for(var i = 0; i < t.length; i++){ var c = t[i]; if(/\d/.test(c)){ n++; o += n === A.pos ? '<span style="background:#FFE08A;color:#0B1E3F;border-radius:4px;padding:0 3px">' + c + "</span>" : c; } else o += c; } return "<p>" + E(T("q_ziffer", { d: A.d }, l)) + "</p>" + gr(o); }
      case "zus": { var S = T("S", null, l), Sk = T("Sk", null, l); return "<p>" + E(T("q_zus", null, l)) + "</p><p>" + A.teile.map(function(p){ return "<b>" + p[0] + "</b> " + E(p[1] >= 0 ? S[p[1]] : Sk[-p[1] - 1]); }).join(" + ") + "</p>"; }
      case "rund": { var S2 = T("S", null, l), Sk2 = T("Sk", null, l); return "<p>" + E(T("q_rund", { s: A.e >= 0 ? S2[A.e] : Sk2[-A.e - 1] }, l)) + "</p>" + gr(g(A.x, l)); }
      case "vgl": return "<p>" + E(T(A.klein ? "q_vglK" : "q_vgl", null, l)) + "</p>";
      case "nach": return "<p>" + E(T(A.vor ? "q_vor" : "q_nach", { d: g(A.d, l) }, l)) + "</p>" + gr(g(A.x, l));
      default: return A.b ? "<p>" + E(T("q_bin", null, l)) + "</p>" + gr(A.b + "<sub>2</sub>") : "<p>" + E(T("q_roem", null, l)) + "</p>" + gr(A.r);
    }
  }
  function weg(A, l){
    var Z = K.zeile, S = T("S", null, l), Sk = T("Sk", null, l), nm = function(e){ return e >= 0 ? S[e] : Sk[-e - 1]; };
    switch(A.art){
      case "ziffer": return Z(T("stelle", null, l), E(nm(A.exp))) + Z("", A.d + " · " + g(Math.pow(10, A.exp), l) + " = <b>" + g(A.lsg, l) + "</b>");
      case "zus": return Z("", A.teile.slice().sort(function(a, b){ return b[1] - a[1]; }).map(function(p){ return g(p[0] * Math.pow(10, p[1]), l); }).join(" + ") + " = <b>" + g(A.lsg, l) + "</b>");
      case "rund": { var d = Math.floor(Math.round(A.x / Math.pow(10, A.e - 1) * 1000) / 1000) % 10; return Z(T("stelle", null, l) + ": " + nm(A.e), T("ziffer", null, l) + " " + d + " → " + E(T(d >= 5 ? "auf" : "ab", null, l))) + Z("", g(A.x, l) + " ≈ <b>" + g(A.lsg, l) + "</b>"); }
      case "vgl": return Z("", A.opts.slice().sort(function(a, b){ return a - b; }).map(function(v){ return g(v, l); }).join(" < ")) + Z("", "<b>" + g(A.opts[+A.lsg], l) + "</b>");
      case "nach": return Z("", g(A.x, l) + (A.vor ? " − " : " + ") + g(A.d, l) + " = <b>" + g(A.lsg, l) + "</b>");
      default: if(A.b){ var b = A.b, p = []; for(var i = 0; i < b.length; i++) if(b[i] === "1") p.push(Math.pow(2, b.length - 1 - i)); return Z(A.b + "₂", p.join(" + ") + " = <b>" + A.lsg + "</b>"); }
        var W = { M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1 }, r = A.r, teil = []; for(var j = 0; j < r.length; j++){ var v = W[r[j]], n = W[r[j + 1]] || 0; teil.push(v < n ? "−" + v : "+" + v); } return Z(A.r, teil.join(" ").replace(/^\+/, "").replace(/ \+/g, " + ").replace(/ −/g, " − ") + " = <b>" + A.lsg + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ ziffer: "h_ziffer", zus: "h_zus", rund: "h_rund", vgl: "h_vgl", nach: "h_nach", sys: "h_sys" }[A.art], null, l)]; }
  K.einfach({ id: "swK", typ: "math.stellenwert.mix", alt: ["math.stellenwert"], topics: ["zahlen-stellenwert"], P: P, arten: ["ziffer", "zus", "rund", "vgl", "nach", "sys"],
    gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl") A.wahl = A.opts.map(function(v){ var o = {}; ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"].forEach(function(l){ o[l] = '<bdi dir="ltr">' + g(v, l) + "</bdi>"; }); return o; }); return A; },
    frage: frage, weg: weg, hinweise: hinweise, antwortText: function(A){ return g(A.lsg, K.sprache()); } });
})();
