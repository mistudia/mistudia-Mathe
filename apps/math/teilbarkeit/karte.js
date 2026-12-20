// teilbarkeit/karte.js – 20.12.2026: Teilbarkeit in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Zahlen bis 100 (Regeln 2, 5, 10) · 2 bis 500 (Regeln 3, 4, 9) · 3 bis 2000 (Regeln 6, 8, 12, 25)
// Arten:  Teilbar? · Alle Teiler · Primzahl? · Primfaktoren · ggT · kgV
// Die bisherige Übung (Engine-Typ math.teilbarkeit) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Zahlen bis 100", "Zahlen bis 500", "Zahlen bis 2000"], a: ["Teilbar?", "Alle Teiler", "Primzahl?", "Primfaktoren", "ggT", "kgV"], klass: "Klassische Übung", ja: "Ja", nein: "Nein",
      q_teil: "Ist {n} durch {t} teilbar?", q_teiler: "Schreib alle Teiler von {n} auf (mit Komma getrennt).", q_prim: "Ist {n} eine Primzahl?", q_pf: "Zerlege {n} in Primfaktoren (z. B. 2·2·3).", q_ggt: "Bestimme den größten gemeinsamen Teiler von {a} und {b}.", q_kgv: "Bestimme das kleinste gemeinsame Vielfache von {a} und {b}.",
      fehlt: "Es fehlen noch Teiler.", zuviel: "Da ist eine Zahl dabei, die kein Teiler ist.", nichtPrim: "Das Produkt stimmt – aber nicht alle Faktoren sind Primzahlen.",
      r2: "Durch 2: die letzte Ziffer ist gerade.", r5: "Durch 5: die letzte Ziffer ist 0 oder 5.", r10: "Durch 10: die letzte Ziffer ist 0.", r3: "Durch 3: die Quersumme ist durch 3 teilbar.", r9: "Durch 9: die Quersumme ist durch 9 teilbar.", r4: "Durch 4: die Zahl aus den letzten zwei Ziffern ist durch 4 teilbar.", r6: "Durch 6: durch 2 und durch 3 teilbar.", r8: "Durch 8: die Zahl aus den letzten drei Ziffern ist durch 8 teilbar.", r12: "Durch 12: durch 3 und durch 4 teilbar.", r25: "Durch 25: die letzten zwei Ziffern sind 00, 25, 50 oder 75.",
      qs: "Quersumme", paare: "Teiler kommen in Paaren:", h_prim: "Eine Primzahl hat genau zwei Teiler: 1 und sich selbst.", h_prim2: "Prüfe die Primzahlen 2, 3, 5, 7, … bis zur Wurzel aus {n}.", h_pf: "Teile immer wieder durch die kleinste Primzahl, die passt.", h_ggt: "Zerlege beide Zahlen in Primfaktoren und nimm die gemeinsamen.", h_kgv: "kgV = a · b : ggT(a, b)", h_teiler: "Suche Paare: 1 · {n}, 2 · …, bis sich die Paare wiederholen.", prim: "Primzahl", keinePrim: "keine Primzahl", teilbarJa: "{n} ist durch {t} teilbar.", teilbarNein: "{n} ist nicht durch {t} teilbar.", gemeinsam: "gemeinsame Primfaktoren" },
    en: { st: ["Numbers up to 100", "Numbers up to 500", "Numbers up to 2000"], a: ["Divisible?", "All factors", "Prime?", "Prime factors", "GCD", "LCM"], klass: "Classic practice", ja: "Yes", nein: "No",
      q_teil: "Is {n} divisible by {t}?", q_teiler: "Write down all factors of {n} (separated by commas).", q_prim: "Is {n} a prime number?", q_pf: "Write {n} as a product of prime factors (e.g. 2·2·3).", q_ggt: "Find the greatest common divisor of {a} and {b}.", q_kgv: "Find the least common multiple of {a} and {b}.",
      fehlt: "Some factors are still missing.", zuviel: "One of the numbers is not a factor.", nichtPrim: "The product is right – but not all factors are prime.",
      r2: "By 2: the last digit is even.", r5: "By 5: the last digit is 0 or 5.", r10: "By 10: the last digit is 0.", r3: "By 3: the digit sum is divisible by 3.", r9: "By 9: the digit sum is divisible by 9.", r4: "By 4: the number formed by the last two digits is divisible by 4.", r6: "By 6: divisible by 2 and by 3.", r8: "By 8: the number formed by the last three digits is divisible by 8.", r12: "By 12: divisible by 3 and by 4.", r25: "By 25: the last two digits are 00, 25, 50 or 75.",
      qs: "digit sum", paare: "Factors come in pairs:", h_prim: "A prime number has exactly two factors: 1 and itself.", h_prim2: "Test the primes 2, 3, 5, 7, … up to the square root of {n}.", h_pf: "Keep dividing by the smallest prime that works.", h_ggt: "Factorise both numbers and take the common primes.", h_kgv: "LCM = a · b : GCD(a, b)", h_teiler: "Look for pairs: 1 · {n}, 2 · …, until the pairs repeat.", prim: "prime", keinePrim: "not prime", teilbarJa: "{n} is divisible by {t}.", teilbarNein: "{n} is not divisible by {t}.", gemeinsam: "common prime factors" },
    es: { st: ["Números hasta 100", "Números hasta 500", "Números hasta 2000"], a: ["¿Divisible?", "Todos los divisores", "¿Primo?", "Factores primos", "m.c.d.", "m.c.m."], klass: "Práctica clásica", ja: "Sí", nein: "No",
      q_teil: "¿Es {n} divisible entre {t}?", q_teiler: "Escribe todos los divisores de {n} (separados por comas).", q_prim: "¿Es {n} un número primo?", q_pf: "Descompón {n} en factores primos (p. ej. 2·2·3).", q_ggt: "Halla el máximo común divisor de {a} y {b}.", q_kgv: "Halla el mínimo común múltiplo de {a} y {b}.",
      fehlt: "Todavía faltan divisores.", zuviel: "Hay un número que no es divisor.", nichtPrim: "El producto es correcto, pero no todos los factores son primos.",
      r2: "Entre 2: la última cifra es par.", r5: "Entre 5: la última cifra es 0 o 5.", r10: "Entre 10: la última cifra es 0.", r3: "Entre 3: la suma de las cifras es divisible entre 3.", r9: "Entre 9: la suma de las cifras es divisible entre 9.", r4: "Entre 4: el número formado por las dos últimas cifras es divisible entre 4.", r6: "Entre 6: divisible entre 2 y entre 3.", r8: "Entre 8: el número formado por las tres últimas cifras es divisible entre 8.", r12: "Entre 12: divisible entre 3 y entre 4.", r25: "Entre 25: las dos últimas cifras son 00, 25, 50 o 75.",
      qs: "suma de las cifras", paare: "Los divisores van en parejas:", h_prim: "Un número primo tiene exactamente dos divisores: 1 y él mismo.", h_prim2: "Prueba los primos 2, 3, 5, 7, … hasta la raíz de {n}.", h_pf: "Divide una y otra vez entre el primo más pequeño que sirva.", h_ggt: "Descompón los dos números y toma los factores comunes.", h_kgv: "m.c.m. = a · b : m.c.d.(a, b)", h_teiler: "Busca parejas: 1 · {n}, 2 · …, hasta que se repitan.", prim: "primo", keinePrim: "no es primo", teilbarJa: "{n} es divisible entre {t}.", teilbarNein: "{n} no es divisible entre {t}.", gemeinsam: "factores primos comunes" },
    zh: { st: ["100以内的数", "500以内的数", "2000以内的数"], a: ["能整除吗？", "所有因数", "是质数吗？", "分解质因数", "最大公因数", "最小公倍数"], klass: "经典练习", ja: "是", nein: "不是",
      q_teil: "{n} 能被 {t} 整除吗？", q_teiler: "写出 {n} 的所有因数（用逗号隔开）。", q_prim: "{n} 是质数吗？", q_pf: "把 {n} 分解质因数（例如 2·2·3）。", q_ggt: "求 {a} 和 {b} 的最大公因数。", q_kgv: "求 {a} 和 {b} 的最小公倍数。",
      fehlt: "还缺少因数。", zuviel: "有一个数不是因数。", nichtPrim: "乘积对了——但不是所有因数都是质数。",
      r2: "被2整除：个位是偶数。", r5: "被5整除：个位是0或5。", r10: "被10整除：个位是0。", r3: "被3整除：各位数字之和能被3整除。", r9: "被9整除：各位数字之和能被9整除。", r4: "被4整除：末两位组成的数能被4整除。", r6: "被6整除：能被2和3整除。", r8: "被8整除：末三位组成的数能被8整除。", r12: "被12整除：能被3和4整除。", r25: "被25整除：末两位是00、25、50或75。",
      qs: "数字和", paare: "因数成对出现：", h_prim: "质数恰好有两个因数：1和它本身。", h_prim2: "用质数 2、3、5、7……试除到 {n} 的平方根。", h_pf: "一直用能整除的最小质数去除。", h_ggt: "把两个数分解质因数，取公共的质因数。", h_kgv: "最小公倍数 = a · b ÷ 最大公因数", h_teiler: "找成对的因数：1 · {n}、2 · ……直到重复。", prim: "质数", keinePrim: "不是质数", teilbarJa: "{n} 能被 {t} 整除。", teilbarNein: "{n} 不能被 {t} 整除。", gemeinsam: "公共质因数" },
    fr: { st: ["Nombres jusqu’à 100", "Nombres jusqu’à 500", "Nombres jusqu’à 2000"], a: ["Divisible ?", "Tous les diviseurs", "Premier ?", "Facteurs premiers", "PGCD", "PPCM"], klass: "Exercice classique", ja: "Oui", nein: "Non",
      q_teil: "{n} est-il divisible par {t} ?", q_teiler: "Écris tous les diviseurs de {n} (séparés par des virgules).", q_prim: "{n} est-il un nombre premier ?", q_pf: "Décompose {n} en facteurs premiers (p. ex. 2·2·3).", q_ggt: "Trouve le plus grand diviseur commun de {a} et {b}.", q_kgv: "Trouve le plus petit multiple commun de {a} et {b}.",
      fehlt: "Il manque encore des diviseurs.", zuviel: "Un des nombres n’est pas un diviseur.", nichtPrim: "Le produit est juste – mais tous les facteurs ne sont pas premiers.",
      r2: "Par 2 : le dernier chiffre est pair.", r5: "Par 5 : le dernier chiffre est 0 ou 5.", r10: "Par 10 : le dernier chiffre est 0.", r3: "Par 3 : la somme des chiffres est divisible par 3.", r9: "Par 9 : la somme des chiffres est divisible par 9.", r4: "Par 4 : le nombre formé par les deux derniers chiffres est divisible par 4.", r6: "Par 6 : divisible par 2 et par 3.", r8: "Par 8 : le nombre formé par les trois derniers chiffres est divisible par 8.", r12: "Par 12 : divisible par 3 et par 4.", r25: "Par 25 : les deux derniers chiffres sont 00, 25, 50 ou 75.",
      qs: "somme des chiffres", paare: "Les diviseurs vont par paires :", h_prim: "Un nombre premier a exactement deux diviseurs : 1 et lui-même.", h_prim2: "Teste les nombres premiers 2, 3, 5, 7, … jusqu’à la racine de {n}.", h_pf: "Divise encore et encore par le plus petit nombre premier qui convient.", h_ggt: "Décompose les deux nombres et prends les facteurs communs.", h_kgv: "PPCM = a · b : PGCD(a, b)", h_teiler: "Cherche des paires : 1 · {n}, 2 · …, jusqu’à ce qu’elles se répètent.", prim: "premier", keinePrim: "pas premier", teilbarJa: "{n} est divisible par {t}.", teilbarNein: "{n} n’est pas divisible par {t}.", gemeinsam: "facteurs premiers communs" },
    ru: { st: ["Числа до 100", "Числа до 500", "Числа до 2000"], a: ["Делится?", "Все делители", "Простое?", "Простые множители", "НОД", "НОК"], klass: "Классическое упражнение", ja: "Да", nein: "Нет",
      q_teil: "Делится ли {n} на {t}?", q_teiler: "Запиши все делители числа {n} (через запятую).", q_prim: "Является ли {n} простым числом?", q_pf: "Разложи {n} на простые множители (например, 2·2·3).", q_ggt: "Найди наибольший общий делитель чисел {a} и {b}.", q_kgv: "Найди наименьшее общее кратное чисел {a} и {b}.",
      fehlt: "Ещё не все делители.", zuviel: "Одно из чисел не является делителем.", nichtPrim: "Произведение верное, но не все множители простые.",
      r2: "На 2: последняя цифра чётная.", r5: "На 5: последняя цифра 0 или 5.", r10: "На 10: последняя цифра 0.", r3: "На 3: сумма цифр делится на 3.", r9: "На 9: сумма цифр делится на 9.", r4: "На 4: число из двух последних цифр делится на 4.", r6: "На 6: делится на 2 и на 3.", r8: "На 8: число из трёх последних цифр делится на 8.", r12: "На 12: делится на 3 и на 4.", r25: "На 25: две последние цифры 00, 25, 50 или 75.",
      qs: "сумма цифр", paare: "Делители идут парами:", h_prim: "У простого числа ровно два делителя: 1 и само число.", h_prim2: "Проверь простые 2, 3, 5, 7, … до корня из {n}.", h_pf: "Дели снова и снова на наименьшее подходящее простое число.", h_ggt: "Разложи оба числа и возьми общие множители.", h_kgv: "НОК = a · b : НОД(a, b)", h_teiler: "Ищи пары: 1 · {n}, 2 · …, пока пары не повторятся.", prim: "простое", keinePrim: "не простое", teilbarJa: "{n} делится на {t}.", teilbarNein: "{n} не делится на {t}.", gemeinsam: "общие простые множители" },
    ar: { st: ["أعداد حتى 100", "أعداد حتى 500", "أعداد حتى 2000"], a: ["قابل للقسمة؟", "كل القواسم", "عدد أولي؟", "العوامل الأولية", "القاسم المشترك الأكبر", "المضاعف المشترك الأصغر"], klass: "التمرين التقليدي", ja: "نعم", nein: "لا",
      q_teil: "هل {n} قابل للقسمة على {t}؟", q_teiler: "اكتب كل قواسم {n} (مفصولة بفواصل).", q_prim: "هل {n} عدد أولي؟", q_pf: "حلّل {n} إلى عوامل أولية (مثلًا 2·2·3).", q_ggt: "أوجد القاسم المشترك الأكبر لـ {a} و{b}.", q_kgv: "أوجد المضاعف المشترك الأصغر لـ {a} و{b}.",
      fehlt: "ما زالت هناك قواسم ناقصة.", zuviel: "أحد الأعداد ليس قاسمًا.", nichtPrim: "حاصل الضرب صحيح – لكن ليست كل العوامل أولية.",
      r2: "على 2: الرقم الأخير زوجي.", r5: "على 5: الرقم الأخير 0 أو 5.", r10: "على 10: الرقم الأخير 0.", r3: "على 3: مجموع الأرقام يقبل القسمة على 3.", r9: "على 9: مجموع الأرقام يقبل القسمة على 9.", r4: "على 4: العدد المكوّن من آخر رقمين يقبل القسمة على 4.", r6: "على 6: يقبل القسمة على 2 وعلى 3.", r8: "على 8: العدد المكوّن من آخر ثلاثة أرقام يقبل القسمة على 8.", r12: "على 12: يقبل القسمة على 3 وعلى 4.", r25: "على 25: آخر رقمين 00 أو 25 أو 50 أو 75.",
      qs: "مجموع الأرقام", paare: "القواسم تأتي أزواجًا:", h_prim: "للعدد الأولي قاسمان فقط: 1 والعدد نفسه.", h_prim2: "جرّب الأعداد الأولية 2، 3، 5، 7، … حتى جذر {n}.", h_pf: "اقسم مرارًا على أصغر عدد أولي مناسب.", h_ggt: "حلّل العددين وخذ العوامل المشتركة.", h_kgv: "المضاعف المشترك الأصغر = a · b : القاسم المشترك الأكبر", h_teiler: "ابحث عن أزواج: 1 · {n}، 2 · …، حتى تتكرر الأزواج.", prim: "أولي", keinePrim: "ليس أوليًا", teilbarJa: "{n} يقبل القسمة على {t}.", teilbarNein: "{n} لا يقبل القسمة على {t}.", gemeinsam: "العوامل الأولية المشتركة" },
    ja: { st: ["100までの数", "500までの数", "2000までの数"], a: ["わり切れる？", "約数をすべて", "素数？", "素因数分解", "最大公約数", "最小公倍数"], klass: "いつもの練習", ja: "はい", nein: "いいえ",
      q_teil: "{n} は {t} でわり切れる？", q_teiler: "{n} の約数をすべて書こう（コンマで区切る）。", q_prim: "{n} は素数？", q_pf: "{n} を素因数分解しよう（例：2·2·3）。", q_ggt: "{a} と {b} の最大公約数を求めよう。", q_kgv: "{a} と {b} の最小公倍数を求めよう。",
      fehlt: "まだ約数が足りないよ。", zuviel: "約数でない数が入っているよ。", nichtPrim: "積は合っているけど、素数でない因数があるよ。",
      r2: "2：一の位が偶数。", r5: "5：一の位が0か5。", r10: "10：一の位が0。", r3: "3：各位の数の和が3でわり切れる。", r9: "9：各位の数の和が9でわり切れる。", r4: "4：下2けたの数が4でわり切れる。", r6: "6：2でも3でもわり切れる。", r8: "8：下3けたの数が8でわり切れる。", r12: "12：3でも4でもわり切れる。", r25: "25：下2けたが00、25、50、75。",
      qs: "各位の数の和", paare: "約数はペアになっている：", h_prim: "素数の約数は1とその数自身の2つだけ。", h_prim2: "素数 2、3、5、7、… で {n} の平方根までわってみよう。", h_pf: "わり切れるいちばん小さい素数で何度もわろう。", h_ggt: "両方を素因数分解して、共通の素因数をとろう。", h_kgv: "最小公倍数 ＝ a × b ÷ 最大公約数", h_teiler: "ペアを探そう：1 × {n}、2 × …、ペアがくり返すまで。", prim: "素数", keinePrim: "素数ではない", teilbarJa: "{n} は {t} でわり切れる。", teilbarNein: "{n} は {t} でわり切れない。", gemeinsam: "共通の素因数" },
    pt: { st: ["Números até 100", "Números até 500", "Números até 2000"], a: ["Divisível?", "Todos os divisores", "Primo?", "Fatores primos", "MDC", "MMC"], klass: "Exercício clássico", ja: "Sim", nein: "Não",
      q_teil: "{n} é divisível por {t}?", q_teiler: "Escreva todos os divisores de {n} (separados por vírgula).", q_prim: "{n} é um número primo?", q_pf: "Decomponha {n} em fatores primos (por exemplo, 2·2·3).", q_ggt: "Encontre o máximo divisor comum de {a} e {b}.", q_kgv: "Encontre o mínimo múltiplo comum de {a} e {b}.",
      fehlt: "Ainda faltam divisores.", zuviel: "Um dos números não é divisor.", nichtPrim: "O produto está certo – mas nem todos os fatores são primos.",
      r2: "Por 2: o último algarismo é par.", r5: "Por 5: o último algarismo é 0 ou 5.", r10: "Por 10: o último algarismo é 0.", r3: "Por 3: a soma dos algarismos é divisível por 3.", r9: "Por 9: a soma dos algarismos é divisível por 9.", r4: "Por 4: o número formado pelos dois últimos algarismos é divisível por 4.", r6: "Por 6: divisível por 2 e por 3.", r8: "Por 8: o número formado pelos três últimos algarismos é divisível por 8.", r12: "Por 12: divisível por 3 e por 4.", r25: "Por 25: os dois últimos algarismos são 00, 25, 50 ou 75.",
      qs: "soma dos algarismos", paare: "Os divisores vêm em pares:", h_prim: "Um número primo tem exatamente dois divisores: 1 e ele mesmo.", h_prim2: "Teste os primos 2, 3, 5, 7, … até a raiz de {n}.", h_pf: "Divida várias vezes pelo menor primo que servir.", h_ggt: "Decomponha os dois números e pegue os fatores comuns.", h_kgv: "MMC = a · b : MDC(a, b)", h_teiler: "Procure pares: 1 · {n}, 2 · …, até os pares se repetirem.", prim: "primo", keinePrim: "não é primo", teilbarJa: "{n} é divisível por {t}.", teilbarNein: "{n} não é divisível por {t}.", gemeinsam: "fatores primos comuns" },
    it: { st: ["Numeri fino a 100", "Numeri fino a 500", "Numeri fino a 2000"], a: ["Divisibile?", "Tutti i divisori", "Primo?", "Fattori primi", "MCD", "mcm"], klass: "Esercizio classico", ja: "Sì", nein: "No",
      q_teil: "{n} è divisibile per {t}?", q_teiler: "Scrivi tutti i divisori di {n} (separati da virgole).", q_prim: "{n} è un numero primo?", q_pf: "Scomponi {n} in fattori primi (es. 2·2·3).", q_ggt: "Trova il massimo comune divisore di {a} e {b}.", q_kgv: "Trova il minimo comune multiplo di {a} e {b}.",
      fehlt: "Mancano ancora dei divisori.", zuviel: "Uno dei numeri non è un divisore.", nichtPrim: "Il prodotto è giusto, ma non tutti i fattori sono primi.",
      r2: "Per 2: l’ultima cifra è pari.", r5: "Per 5: l’ultima cifra è 0 o 5.", r10: "Per 10: l’ultima cifra è 0.", r3: "Per 3: la somma delle cifre è divisibile per 3.", r9: "Per 9: la somma delle cifre è divisibile per 9.", r4: "Per 4: il numero formato dalle ultime due cifre è divisibile per 4.", r6: "Per 6: divisibile per 2 e per 3.", r8: "Per 8: il numero formato dalle ultime tre cifre è divisibile per 8.", r12: "Per 12: divisibile per 3 e per 4.", r25: "Per 25: le ultime due cifre sono 00, 25, 50 o 75.",
      qs: "somma delle cifre", paare: "I divisori vanno a coppie:", h_prim: "Un numero primo ha esattamente due divisori: 1 e sé stesso.", h_prim2: "Prova i primi 2, 3, 5, 7, … fino alla radice di {n}.", h_pf: "Dividi più volte per il primo più piccolo che va bene.", h_ggt: "Scomponi i due numeri e prendi i fattori comuni.", h_kgv: "mcm = a · b : MCD(a, b)", h_teiler: "Cerca le coppie: 1 · {n}, 2 · …, finché si ripetono.", prim: "primo", keinePrim: "non primo", teilbarJa: "{n} è divisibile per {t}.", teilbarNein: "{n} non è divisibile per {t}.", gemeinsam: "fattori primi comuni" }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function ggt(a, b){ while(b){ var t = a % b; a = b; b = t; } return a; }
  function istPrim(n){ if(n < 2) return false; for(var d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; }
  function teiler(n){ var L = []; for(var d = 1; d <= n; d++) if(n % d === 0) L.push(d); return L; }
  function pf(n){ var L = []; for(var d = 2; n > 1; d++) while(n % d === 0){ L.push(d); n /= d; } return L; }
  function qs(n){ return String(n).split("").reduce(function(s, c){ return s + +c; }, 0); }
  var REGELN = { 1: [2, 5, 10], 2: [3, 4, 9, 2, 5], 3: [6, 8, 12, 25, 9, 4] }, MAX = { 1: 100, 2: 500, 3: 2000 };
  var ARTEN = ["teil", "teiler", "prim", "pf", "ggt", "kgv"];
  function gen(st, art){
    var M = MAX[st];
    switch(art){
      case "teil": { var t = wahl(REGELN[st]), n; if(Math.random() < 0.5) n = t * rnd(Math.max(2, Math.ceil(11 / t)), Math.floor(M / t)); else { do { n = rnd(11, M); } while(n % t === 0); } return { ein: "wahl", n: n, t: t, lsg: n % t === 0 ? "0" : "1" }; }
      case "teiler": { var n2; do { n2 = rnd(st === 1 ? 6 : 24, st === 1 ? 60 : st === 2 ? 150 : 400); } while(teiler(n2).length < 4 || teiler(n2).length > (st === 1 ? 8 : st === 2 ? 12 : 18)); return { ein: "text", n: n2, lsg: teiler(n2).join(", ") }; }
      case "prim": { var n3; if(Math.random() < 0.5){ do { n3 = rnd(11, M); } while(!istPrim(n3)); } else { do { n3 = rnd(11, M); } while(istPrim(n3) || n3 % 2 === 0 || n3 % 5 === 0); } return { ein: "wahl", n: n3, lsg: istPrim(n3) ? "0" : "1" }; }
      case "pf": { var n4, f; do { n4 = rnd(st === 1 ? 12 : 60, st === 1 ? 100 : st === 2 ? 500 : 2000); f = pf(n4); } while(f.length < (st === 1 ? 2 : 3) || f[f.length - 1] > (st === 1 ? 7 : st === 2 ? 13 : 23)); return { ein: "text", n: n4, lsg: f.join("·") }; }
      case "ggt": { var g = wahl(st === 1 ? [2, 3, 4, 5, 6] : st === 2 ? [4, 6, 8, 9, 12, 15] : [12, 14, 16, 18, 21, 24, 36]), a, b; do { a = g * rnd(2, Math.floor(M / g / (st === 1 ? 2 : 3))); b = g * rnd(2, Math.floor(M / g / (st === 1 ? 2 : 3))); } while(a === b || ggt(a, b) !== g || a > M || b > M); return { ein: "zahl", a: a, b: b, lsg: g }; }
      default: { var a2, b2, k; do { a2 = rnd(st === 1 ? 2 : 4, st === 1 ? 12 : st === 2 ? 20 : 36); b2 = rnd(st === 1 ? 2 : 4, st === 1 ? 12 : st === 2 ? 20 : 36); k = a2 * b2 / ggt(a2, b2); } while(a2 === b2 || k === a2 * b2 && st > 1 && Math.random() < 0.7 || k > (st === 1 ? 60 : st === 2 ? 200 : 600)); return { ein: "zahl", a: a2, b: b2, lsg: k }; }
    }
  }
  function zahlenListe(s){ return String(s).replace(/[−–]/g, "-").split(/[^0-9]+/).filter(Boolean).map(Number); }
  function pruefe(A, ans){
    var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
    if(A.ein === "wahl") return { ok: s === A.lsg };
    if(A.ein === "zahl"){ var x = MS_KARTE.lies(s); if(isNaN(x)) return { ok: false, ungueltig: "form" }; return { ok: x === A.lsg }; }
    var L = zahlenListe(s.replace(/\^(\d+)/g, function(_, e){ return "^" + e; }));
    if(A.art === "teiler"){
      var soll = teiler(A.n), ist = L.filter(function(v, i){ return L.indexOf(v) === i; });
      if(!ist.length) return { ok: false, ungueltig: "form" };
      if(ist.some(function(v){ return soll.indexOf(v) < 0; })) return { ok: false };
      if(ist.length < soll.length) return { ok: false, fast: P_fast("fehlt") };
      return { ok: true };
    }
    // Primfaktoren: 2·2·3, 2*2*3, 2 2 3 oder 2^2·3
    var fak = []; s.replace(/[−–]/g, "-").split(/[·*×x\s,]+/).filter(Boolean).forEach(function(t){ var m = /^(\d+)(?:\^(\d+))?$/.exec(t); if(!m){ fak = null; return; } if(fak) for(var i = 0; i < +(m[2] || 1); i++) fak.push(+m[1]); });
    if(!fak || !fak.length) return { ok: false, ungueltig: "form" };
    var prod = fak.reduce(function(p, v){ return p * v; }, 1);
    if(prod !== A.n) return { ok: false };
    if(fak.some(function(v){ return !istPrim(v); })) return { ok: false, fast: P_fast("nichtPrim") };
    return { ok: true };
  }
  function P_fast(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function frage(A, lang){
    var e = MS_KARTE.esc, k = { teil: "q_teil", teiler: "q_teiler", prim: "q_prim", pf: "q_pf", ggt: "q_ggt", kgv: "q_kgv" }[A.art];
    return "<p>" + e(tx(k, { n: A.n, t: A.t, a: A.a, b: A.b }, lang)) + "</p>";
  }
  function regel(t, lang){ return tx("r" + t, null, lang); }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr">' + r + "</span></div>"; }
  function weg(A, lang){
    var e = MS_KARTE.esc, o = "";
    switch(A.art){
      case "teil": {
        o += zeile("", e(regel(A.t, lang)));
        if([3, 9, 6, 12].indexOf(A.t) >= 0) o += zeile(tx("qs", null, lang), '<bdi dir="ltr">' + String(A.n).split("").join(" + ") + " = " + qs(A.n) + "</bdi>");
        o += zeile("", '<bdi dir="ltr">' + A.n + " : " + A.t + " = " + (A.n % A.t === 0 ? A.n / A.t : Math.floor(A.n / A.t) + " R " + A.n % A.t) + "</bdi>");
        o += zeile("", "<b>" + e(tx(A.n % A.t === 0 ? "teilbarJa" : "teilbarNein", { n: A.n, t: A.t }, lang)) + "</b>"); break;
      }
      case "teiler": { var T = teiler(A.n), pa = []; for(var i = 0; i < Math.ceil(T.length / 2); i++) pa.push(T[i] + " · " + T[T.length - 1 - i]); o += zeile(tx("paare", null, lang), '<bdi dir="ltr">' + pa.join(", ") + "</bdi>"); o += zeile("", '<b dir="ltr">' + T.join(", ") + "</b>"); break; }
      case "prim": { var d = 0; for(var x = 2; x * x <= A.n; x++) if(A.n % x === 0){ d = x; break; } o += zeile("", d ? '<bdi dir="ltr">' + A.n + " = " + d + " · " + A.n / d + "</bdi> → <b>" + e(tx("keinePrim", null, lang)) + "</b>" : e(tx("h_prim2", { n: A.n }, lang)) + " → <b>" + e(tx("prim", null, lang)) + "</b>"); break; }
      case "pf": { var n = A.n, z = []; pf(A.n).forEach(function(p){ z.push(n + " : " + p + " = " + n / p); n /= p; }); o += zeile("", '<bdi dir="ltr">' + z.join("<br>") + "</bdi>"); o += zeile("", '<b dir="ltr">' + A.n + " = " + pf(A.n).join(" · ") + "</b>"); break; }
      case "ggt": case "kgv": {
        var fa = pf(A.a), fb = pf(A.b), gem = [], fb2 = fb.slice(); fa.forEach(function(p){ var i = fb2.indexOf(p); if(i >= 0){ gem.push(p); fb2.splice(i, 1); } });
        o += zeile("", '<bdi dir="ltr">' + A.a + " = " + fa.join(" · ") + "<br>" + A.b + " = " + fb.join(" · ") + "</bdi>");
        var g = ggt(A.a, A.b);
        o += zeile(tx("gemeinsam", null, lang), '<bdi dir="ltr">' + (gem.length ? gem.join(" · ") : "1") + " = " + g + "</bdi>");
        if(A.art === "kgv") o += zeile("", '<bdi dir="ltr">' + A.a + " · " + A.b + " : " + g + " = <b>" + A.lsg + "</b></bdi>");
        else o += zeile("", "<b>" + g + "</b>");
      }
    }
    return o;
  }
  function hinweise(A, lang){
    var t = function(k, v){ return tx(k, v, lang); };
    switch(A.art){
      case "teil": return [regel(A.t, lang)];
      case "teiler": return [t("h_teiler", { n: A.n })];
      case "prim": return [t("h_prim"), t("h_prim2", { n: A.n })];
      case "pf": return [t("h_pf")];
      case "ggt": return [t("h_ggt")];
      default: return [t("h_kgv")];
    }
  }
  function antwortText(A, lang){ if(A.ein === "wahl") return tx(A.lsg === "0" ? "ja" : "nein", null, lang); return String(A.lsg); }
  function start(){
    var host = document.getElementById("s_ueben"); if(!host || !window.MS_KARTE || document.getElementById("tbK")) return;
    var alt = document.createElement("div"); alt.id = "tbAlt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
    function sprachenObj(k, i){ var o = {}; for(var l in P) o[l] = i == null ? P[l][k] : P[l][k][i]; return o; }
    var K = MS_KARTE.neu({ host: host, id: "tbK", typ: "math.teilbarkeit.mix", topics: ["teilbarkeit"],
      stufen: [0, 1, 2].map(function(i){ return sprachenObj("st", i); }),
      arten: ARTEN.map(function(k, i){ return { k: k, n: sprachenObj("a", i) }; }),
      gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl") A.wahl = [sprachenObj("ja"), sprachenObj("nein")]; return A; },
      pruefe: pruefe, frage: frage, weg: weg, hinweise: hinweise, antwort: function(A){ return A.ein === "wahl" ? A.lsg : String(A.lsg); }, antwortText: antwortText,
      extra: { n: sprachenObj("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
    alt.hidden = true;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.teilbarkeit" && K) K.extra(true);
    window.MS_TB_KARTE = K;
  }
  if(document.getElementById("s_ueben")) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_TB_GEN = { gen: gen, pruefe: pruefe, weg: weg };
})();
