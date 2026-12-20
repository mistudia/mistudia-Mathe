// exponential/karte.js – 20.12.2026: Exponentialfunktionen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Zahlen · 2 Wachstum & Zerfall in Prozent · 3 Mit Logarithmus
// Arten:  Funktionswert · Wachstumsfaktor · Funktion bestimmen · Verdoppeln & Halbieren · Verlauf · Gleichung
(function(){
  "use strict";
  var P = {
    de: { runden3: "Runde auf drei Nachkommastellen.", st: ["Ganze Zahlen", "Wachstum & Zerfall in Prozent", "Mit Logarithmus"], a: ["Funktionswert", "Wachstumsfaktor", "Funktion bestimmen", "Verdoppeln & Halbieren", "Verlauf", "Gleichung"],
      q_wert: "Berechne:", q_kap: "Ein Guthaben von {k} € wird mit {p} % pro Jahr verzinst. Wie hoch ist es nach {t} Jahren?", q_fak: "Ein Bestand wächst pro Schritt um {p} %. Wie groß ist der Wachstumsfaktor b?", q_fakAb: "Ein Bestand nimmt pro Schritt um {p} % ab. Wie groß ist der Wachstumsfaktor b?", q_proz: "Der Wachstumsfaktor ist b = {b}. Um wie viel Prozent ändert sich der Bestand pro Schritt? (Abnahme mit Minus)", q_jahr: "Ein Bestand verdoppelt sich in {t} Jahren. Wie groß ist der jährliche Wachstumsfaktor?",
      q_b: "f(x) = a · bˣ geht durch {p} und {q}. Bestimme b.", q_a: "f(x) = a · bˣ geht durch {p} und {q}. Bestimme a.", q_verd: "Eine Bakterienkultur hat {n} Bakterien und verdoppelt sich alle {T} Stunden. Wie viele sind es nach {t} Stunden?", q_halb: "Ein Stoff hat {n} mg und eine Halbwertszeit von {T} Tagen. Wie viel ist nach {t} Tagen noch da?", q_hwz: "Ein Stoff nimmt pro Jahr auf das {b}-Fache ab. Wie groß ist die Halbwertszeit (in Jahren)?",
      q_mono: "Ist der Graph von f steigend oder fallend?", q_asym: "Welche waagerechte Asymptote hat der Graph? Gib c in y = c an.", q_gl: "Löse die Gleichung.", steigt: "steigend", faellt: "fallend",
      h_wert: "Erst die Potenz bˣ, dann mal a.", h_fak: "b = 1 + p/100 (Zunahme) bzw. b = 1 − p/100 (Abnahme).", h_b: "Teile die beiden Funktionswerte: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Anzahl der Verdopplungen n = t : T, dann · 2ⁿ (bzw. : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 und b > 1 → steigend; a > 0 und 0 < b < 1 → fallend; a < 0 kehrt es um.", h_asym: "bˣ geht gegen 0 – übrig bleibt c.", h_gl: "Erst durch a teilen, dann x = log(y) : log(b).",
      geteilt: "geteilt", n_verd: "Verdopplungen", n_halb: "Halbierungen" },
    en: { runden3: "Round to three decimal places.", st: ["Whole numbers", "Percentage growth & decay", "With logarithms"], a: ["Function value", "Growth factor", "Find the function", "Doubling & halving", "Behaviour", "Equation"],
      q_wert: "Calculate:", q_kap: "€{k} earns {p} % interest per year. How much is it after {t} years?", q_fak: "A quantity grows by {p} % per step. What is the growth factor b?", q_fakAb: "A quantity decreases by {p} % per step. What is the growth factor b?", q_proz: "The growth factor is b = {b}. By what percentage does the quantity change per step? (decrease with minus)", q_jahr: "A quantity doubles in {t} years. What is the yearly growth factor?",
      q_b: "f(x) = a · bˣ passes through {p} and {q}. Find b.", q_a: "f(x) = a · bˣ passes through {p} and {q}. Find a.", q_verd: "A culture has {n} bacteria and doubles every {T} hours. How many are there after {t} hours?", q_halb: "A substance has {n} mg and a half-life of {T} days. How much is left after {t} days?", q_hwz: "A substance shrinks to {b} times its amount each year. What is its half-life (in years)?",
      q_mono: "Is the graph of f increasing or decreasing?", q_asym: "Which horizontal asymptote does the graph have? Give c in y = c.", q_gl: "Solve the equation.", steigt: "increasing", faellt: "decreasing",
      h_wert: "First the power bˣ, then times a.", h_fak: "b = 1 + p/100 (growth) or b = 1 − p/100 (decay).", h_b: "Divide the two values: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Number of doublings n = t : T, then · 2ⁿ (or : 2ⁿ).", h_hwz: "bᵀ = 0.5 → T = log(0.5) : log(b)", h_mono: "a > 0 and b > 1 → increasing; a > 0 and 0 < b < 1 → decreasing; a < 0 reverses it.", h_asym: "bˣ tends to 0 – what is left is c.", h_gl: "First divide by a, then x = log(y) : log(b).",
      geteilt: "divided", n_verd: "doublings", n_halb: "halvings" },
    es: { runden3: "Redondea a tres cifras decimales.", st: ["Números enteros", "Crecimiento y decrecimiento en %", "Con logaritmos"], a: ["Valor de la función", "Factor de crecimiento", "Hallar la función", "Duplicar y reducir a la mitad", "Comportamiento", "Ecuación"],
      q_wert: "Calcula:", q_kap: "Un ahorro de {k} € gana un {p} % anual. ¿Cuánto hay después de {t} años?", q_fak: "Una cantidad crece un {p} % por paso. ¿Cuál es el factor de crecimiento b?", q_fakAb: "Una cantidad disminuye un {p} % por paso. ¿Cuál es el factor b?", q_proz: "El factor es b = {b}. ¿En qué porcentaje cambia la cantidad por paso? (disminución con signo menos)", q_jahr: "Una cantidad se duplica en {t} años. ¿Cuál es el factor de crecimiento anual?",
      q_b: "f(x) = a · bˣ pasa por {p} y {q}. Halla b.", q_a: "f(x) = a · bˣ pasa por {p} y {q}. Halla a.", q_verd: "Un cultivo tiene {n} bacterias y se duplica cada {T} horas. ¿Cuántas hay después de {t} horas?", q_halb: "Una sustancia tiene {n} mg y un periodo de semidesintegración de {T} días. ¿Cuánto queda después de {t} días?", q_hwz: "Una sustancia se reduce cada año a {b} veces su cantidad. ¿Cuál es su periodo de semidesintegración (en años)?",
      q_mono: "¿La gráfica de f es creciente o decreciente?", q_asym: "¿Qué asíntota horizontal tiene la gráfica? Da c en y = c.", q_gl: "Resuelve la ecuación.", steigt: "creciente", faellt: "decreciente",
      h_wert: "Primero la potencia bˣ, luego por a.", h_fak: "b = 1 + p/100 (crece) o b = 1 − p/100 (decrece).", h_b: "Divide los dos valores: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Número de duplicaciones n = t : T, luego · 2ⁿ (o : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 y b > 1 → creciente; a > 0 y 0 < b < 1 → decreciente; a < 0 lo invierte.", h_asym: "bˣ tiende a 0 – queda c.", h_gl: "Primero divide entre a, luego x = log(y) : log(b).",
      geteilt: "dividido", n_verd: "duplicaciones", n_halb: "reducciones a la mitad" },
    zh: { runden3: "保留三位小数。", st: ["整数", "百分比增长与衰减", "用对数"], a: ["函数值", "增长因子", "求函数", "翻倍与减半", "单调性", "方程"],
      q_wert: "计算：", q_kap: "{k} 欧元按年利率 {p}% 计息。{t} 年后是多少？", q_fak: "某量每一步增长 {p}%。增长因子 b 是多少？", q_fakAb: "某量每一步减少 {p}%。增长因子 b 是多少？", q_proz: "增长因子 b = {b}。每一步变化百分之几？（减少用负号）", q_jahr: "某量 {t} 年翻一倍。每年的增长因子是多少？",
      q_b: "f(x) = a · bˣ 经过 {p} 和 {q}。求 b。", q_a: "f(x) = a · bˣ 经过 {p} 和 {q}。求 a。", q_verd: "一个培养皿有 {n} 个细菌，每 {T} 小时翻一倍。{t} 小时后有多少个？", q_halb: "某物质有 {n} 毫克，半衰期为 {T} 天。{t} 天后还剩多少？", q_hwz: "某物质每年减少到原来的 {b} 倍。半衰期是多少年？",
      q_mono: "f 的图像是递增还是递减？", q_asym: "图像的水平渐近线是什么？写出 y = c 中的 c。", q_gl: "解方程。", steigt: "递增", faellt: "递减",
      h_wert: "先算 bˣ，再乘 a。", h_fak: "b = 1 + p/100（增长）或 b = 1 − p/100（减少）。", h_b: "两个函数值相除：f(x₂) ÷ f(x₁) = b^(x₂ − x₁)。", h_verd: "翻倍次数 n = t ÷ T，再 · 2ⁿ（或 ÷ 2ⁿ）。", h_hwz: "bᵀ = 0.5 → T = log(0.5) ÷ log(b)", h_mono: "a > 0 且 b > 1 → 递增；a > 0 且 0 < b < 1 → 递减；a < 0 则相反。", h_asym: "bˣ 趋于 0——剩下 c。", h_gl: "先除以 a，再 x = log(y) ÷ log(b)。",
      geteilt: "除以", n_verd: "翻倍次数", n_halb: "减半次数" },
    fr: { runden3: "Arrondis au millième.", st: ["Nombres entiers", "Croissance et décroissance en %", "Avec logarithmes"], a: ["Image", "Coefficient multiplicateur", "Trouver la fonction", "Doubler et diviser par deux", "Variations", "Équation"],
      q_wert: "Calcule :", q_kap: "Un capital de {k} € rapporte {p} % par an. Combien vaut-il après {t} ans ?", q_fak: "Une quantité augmente de {p} % par étape. Quel est le coefficient b ?", q_fakAb: "Une quantité diminue de {p} % par étape. Quel est le coefficient b ?", q_proz: "Le coefficient est b = {b}. De quel pourcentage la quantité change-t-elle par étape ? (baisse avec un moins)", q_jahr: "Une quantité double en {t} ans. Quel est le coefficient annuel ?",
      q_b: "f(x) = a · bˣ passe par {p} et {q}. Trouve b.", q_a: "f(x) = a · bˣ passe par {p} et {q}. Trouve a.", q_verd: "Une culture compte {n} bactéries et double toutes les {T} heures. Combien y en a-t-il après {t} heures ?", q_halb: "Une substance a {n} mg et une demi-vie de {T} jours. Combien en reste-t-il après {t} jours ?", q_hwz: "Une substance est multipliée par {b} chaque année. Quelle est sa demi-vie (en années) ?",
      q_mono: "La courbe de f est-elle croissante ou décroissante ?", q_asym: "Quelle asymptote horizontale a la courbe ? Donne c dans y = c.", q_gl: "Résous l’équation.", steigt: "croissante", faellt: "décroissante",
      h_wert: "D’abord la puissance bˣ, puis fois a.", h_fak: "b = 1 + p/100 (hausse) ou b = 1 − p/100 (baisse).", h_b: "Divise les deux valeurs : f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Nombre de doublements n = t : T, puis · 2ⁿ (ou : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 et b > 1 → croissante ; a > 0 et 0 < b < 1 → décroissante ; a < 0 inverse.", h_asym: "bˣ tend vers 0 – il reste c.", h_gl: "D’abord diviser par a, puis x = log(y) : log(b).",
      geteilt: "divisé par", n_verd: "doublements", n_halb: "divisions par deux" },
    ru: { runden3: "Округли до тысячных.", st: ["Целые числа", "Рост и убывание в процентах", "С логарифмами"], a: ["Значение функции", "Множитель роста", "Найди функцию", "Удвоение и уменьшение вдвое", "Поведение", "Уравнение"],
      q_wert: "Вычисли:", q_kap: "Вклад {k} € растёт на {p} % в год. Сколько будет через {t} лет?", q_fak: "Величина растёт на {p} % за шаг. Каков множитель роста b?", q_fakAb: "Величина уменьшается на {p} % за шаг. Каков множитель b?", q_proz: "Множитель b = {b}. На сколько процентов меняется величина за шаг? (убывание с минусом)", q_jahr: "Величина удваивается за {t} лет. Каков годовой множитель роста?",
      q_b: "f(x) = a · bˣ проходит через {p} и {q}. Найди b.", q_a: "f(x) = a · bˣ проходит через {p} и {q}. Найди a.", q_verd: "В культуре {n} бактерий, число удваивается каждые {T} ч. Сколько их будет через {t} ч?", q_halb: "Вещества {n} мг, период полураспада {T} дней. Сколько останется через {t} дней?", q_hwz: "Каждый год количество вещества умножается на {b}. Каков период полураспада (в годах)?",
      q_mono: "График f возрастает или убывает?", q_asym: "Какая у графика горизонтальная асимптота? Укажи c в y = c.", q_gl: "Реши уравнение.", steigt: "возрастает", faellt: "убывает",
      h_wert: "Сначала степень bˣ, потом умножить на a.", h_fak: "b = 1 + p/100 (рост) или b = 1 − p/100 (убывание).", h_b: "Раздели значения: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Число удвоений n = t : T, затем · 2ⁿ (или : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 и b > 1 → возрастает; a > 0 и 0 < b < 1 → убывает; a < 0 меняет на противоположное.", h_asym: "bˣ стремится к 0 – остаётся c.", h_gl: "Сначала раздели на a, затем x = log(y) : log(b).",
      geteilt: "делим", n_verd: "удвоений", n_halb: "уменьшений вдвое" },
    ar: { runden3: "قرّب لثلاث منازل عشرية.", st: ["أعداد صحيحة", "النمو والاضمحلال بالنسبة المئوية", "باللوغاريتم"], a: ["قيمة الدالة", "معامل النمو", "إيجاد الدالة", "المضاعفة والتنصيف", "السلوك", "معادلة"],
      q_wert: "احسب:", q_kap: "مبلغ {k} € بفائدة {p} % سنويًا. كم يصبح بعد {t} سنوات؟", q_fak: "تزداد كمية بنسبة {p} % في كل خطوة. ما معامل النمو b؟", q_fakAb: "تنقص كمية بنسبة {p} % في كل خطوة. ما المعامل b؟", q_proz: "المعامل b = {b}. بكم بالمئة تتغير الكمية في كل خطوة؟ (النقص بإشارة سالبة)", q_jahr: "تتضاعف كمية في {t} سنوات. ما معامل النمو السنوي؟",
      q_b: "الدالة f(x) = a · bˣ تمر بالنقطتين {p} و{q}. أوجد b.", q_a: "الدالة f(x) = a · bˣ تمر بالنقطتين {p} و{q}. أوجد a.", q_verd: "مزرعة فيها {n} بكتيريا وتتضاعف كل {T} ساعات. كم عددها بعد {t} ساعة؟", q_halb: "مادة كتلتها {n} ملغ وعمر نصفها {T} أيام. كم يبقى بعد {t} يومًا؟", q_hwz: "تصبح كمية مادة كل سنة {b} من قيمتها. ما عمر النصف (بالسنوات)؟",
      q_mono: "هل منحنى f متزايد أم متناقص؟", q_asym: "ما الخط المقارب الأفقي للمنحنى؟ أعطِ c في y = c.", q_gl: "حلّ المعادلة.", steigt: "متزايد", faellt: "متناقص",
      h_wert: "أولًا القوة bˣ ثم الضرب في a.", h_fak: "b = 1 + p/100 (زيادة) أو b = 1 − p/100 (نقص).", h_b: "اقسم القيمتين: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "عدد المضاعفات n = t : T ثم · 2ⁿ (أو : 2ⁿ).", h_hwz: "bᵀ = 0.5 → T = log(0.5) : log(b)", h_mono: "a > 0 وb > 1 → متزايد؛ a > 0 و0 < b < 1 → متناقص؛ a < 0 يعكس ذلك.", h_asym: "bˣ يقترب من 0 – يبقى c.", h_gl: "اقسم أولًا على a ثم x = log(y) : log(b).",
      geteilt: "مقسومًا على", n_verd: "مضاعفات", n_halb: "تنصيفات" },
    ja: { runden3: "小数第3位まで求めよう。", st: ["整数", "％で増える・減る", "対数を使う"], a: ["関数の値", "増加率", "関数を求める", "2倍・半分", "増減", "方程式"],
      q_wert: "計算しよう：", q_kap: "{k} € を年利 {p} % で預ける。{t} 年後はいくら？", q_fak: "量が1回ごとに {p} % 増える。増加の倍率 b は？", q_fakAb: "量が1回ごとに {p} % 減る。倍率 b は？", q_proz: "倍率は b = {b}。1回ごとに何％変化する？（減少はマイナス）", q_jahr: "量が {t} 年で2倍になる。1年あたりの倍率は？",
      q_b: "f(x) = a · bˣ が {p} と {q} を通る。b を求めよう。", q_a: "f(x) = a · bˣ が {p} と {q} を通る。a を求めよう。", q_verd: "細菌が {n} 個あり、{T} 時間ごとに2倍になる。{t} 時間後は何個？", q_halb: "物質が {n} mg あり、半減期は {T} 日。{t} 日後はどれだけ残る？", q_hwz: "物質が毎年 {b} 倍に減る。半減期は何年？",
      q_mono: "f のグラフは増加？ 減少？", q_asym: "グラフの水平な漸近線は？ y = c の c を答えよう。", q_gl: "方程式を解こう。", steigt: "増加", faellt: "減少",
      h_wert: "先に bˣ、それから a をかける。", h_fak: "b = 1 + p/100（増加）、b = 1 − p/100（減少）。", h_b: "2つの値をわる：f(x₂) ÷ f(x₁) = b^(x₂ − x₁)。", h_verd: "2倍になる回数 n = t ÷ T、それから · 2ⁿ（または ÷ 2ⁿ）。", h_hwz: "bᵀ = 0.5 → T = log(0.5) ÷ log(b)", h_mono: "a > 0 で b > 1 → 増加、a > 0 で 0 < b < 1 → 減少、a < 0 なら逆。", h_asym: "bˣ は 0 に近づく――残るのは c。", h_gl: "まず a でわり、x = log(y) ÷ log(b)。",
      geteilt: "わる", n_verd: "2倍の回数", n_halb: "半分の回数" },
    pt: { runden3: "Arredonde para três casas decimais.", st: ["Números inteiros", "Crescimento e decaimento em %", "Com logaritmos"], a: ["Valor da função", "Fator de crescimento", "Encontrar a função", "Dobrar e reduzir à metade", "Comportamento", "Equação"],
      q_wert: "Calcule:", q_kap: "Um saldo de {k} € rende {p} % ao ano. Quanto há depois de {t} anos?", q_fak: "Uma quantidade cresce {p} % por etapa. Qual é o fator de crescimento b?", q_fakAb: "Uma quantidade diminui {p} % por etapa. Qual é o fator b?", q_proz: "O fator é b = {b}. Em quantos por cento a quantidade muda por etapa? (diminuição com sinal de menos)", q_jahr: "Uma quantidade dobra em {t} anos. Qual é o fator de crescimento anual?",
      q_b: "f(x) = a · bˣ passa por {p} e {q}. Encontre b.", q_a: "f(x) = a · bˣ passa por {p} e {q}. Encontre a.", q_verd: "Uma cultura tem {n} bactérias e dobra a cada {T} horas. Quantas há depois de {t} horas?", q_halb: "Uma substância tem {n} mg e meia-vida de {T} dias. Quanto resta depois de {t} dias?", q_hwz: "Uma substância fica {b} vezes menor a cada ano. Qual é a meia-vida (em anos)?",
      q_mono: "O gráfico de f é crescente ou decrescente?", q_asym: "Qual é a assíntota horizontal do gráfico? Dê c em y = c.", q_gl: "Resolva a equação.", steigt: "crescente", faellt: "decrescente",
      h_wert: "Primeiro a potência bˣ, depois vezes a.", h_fak: "b = 1 + p/100 (crescimento) ou b = 1 − p/100 (diminuição).", h_b: "Divida os dois valores: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Número de duplicações n = t : T, depois · 2ⁿ (ou : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 e b > 1 → crescente; a > 0 e 0 < b < 1 → decrescente; a < 0 inverte.", h_asym: "bˣ tende a 0 – sobra c.", h_gl: "Primeiro divida por a, depois x = log(y) : log(b).",
      geteilt: "dividido por", n_verd: "duplicações", n_halb: "reduções à metade" },
    it: { runden3: "Arrotonda a tre decimali.", st: ["Numeri interi", "Crescita e decadimento in %", "Con i logaritmi"], a: ["Valore della funzione", "Fattore di crescita", "Trovare la funzione", "Raddoppio e dimezzamento", "Andamento", "Equazione"],
      q_wert: "Calcola:", q_kap: "Un capitale di {k} € rende il {p} % all’anno. Quanto vale dopo {t} anni?", q_fak: "Una quantità cresce del {p} % a ogni passo. Qual è il fattore di crescita b?", q_fakAb: "Una quantità diminuisce del {p} % a ogni passo. Qual è il fattore b?", q_proz: "Il fattore è b = {b}. Di quanti punti percentuali cambia la quantità a ogni passo? (diminuzione con il meno)", q_jahr: "Una quantità raddoppia in {t} anni. Qual è il fattore di crescita annuo?",
      q_b: "f(x) = a · bˣ passa per {p} e {q}. Trova b.", q_a: "f(x) = a · bˣ passa per {p} e {q}. Trova a.", q_verd: "Una coltura ha {n} batteri e raddoppia ogni {T} ore. Quanti sono dopo {t} ore?", q_halb: "Una sostanza ha {n} mg e un tempo di dimezzamento di {T} giorni. Quanto ne resta dopo {t} giorni?", q_hwz: "Una sostanza ogni anno diventa {b} volte la quantità. Qual è il tempo di dimezzamento (in anni)?",
      q_mono: "Il grafico di f è crescente o decrescente?", q_asym: "Quale asintoto orizzontale ha il grafico? Indica c in y = c.", q_gl: "Risolvi l’equazione.", steigt: "crescente", faellt: "decrescente",
      h_wert: "Prima la potenza bˣ, poi per a.", h_fak: "b = 1 + p/100 (crescita) o b = 1 − p/100 (diminuzione).", h_b: "Dividi i due valori: f(x₂) : f(x₁) = b^(x₂ − x₁).", h_verd: "Numero di raddoppi n = t : T, poi · 2ⁿ (o : 2ⁿ).", h_hwz: "bᵀ = 0,5 → T = log(0,5) : log(b)", h_mono: "a > 0 e b > 1 → crescente; a > 0 e 0 < b < 1 → decrescente; a < 0 lo inverte.", h_asym: "bˣ tende a 0 – resta c.", h_gl: "Prima dividi per a, poi x = log(y) : log(b).",
      geteilt: "diviso", n_verd: "raddoppi", n_halb: "dimezzamenti" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function k(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  function pkt(x, y, l){ return '<bdi dir="ltr">(' + z(x, l) + (l === "de" ? " | " : l === "fr" ? " ; " : ", ") + z(y, l) + ")</bdi>"; }
  function rund(A, n){ A.tol = n === 1 ? 0.051 : n === 2 ? 0.006 : 0.0006; A.stellen = n; A.rund = n; }
  function gen(st, art){
    var A = { ein: "zahl" };
    switch(art){
      case "wert":
        if(st === 1){ A.a = wahl([1, 2, 3, 5]); A.b = wahl([2, 3, 10]); A.x = rnd(1, A.b === 10 ? 3 : 4); A.lsg = A.a * Math.pow(A.b, A.x); return A; }
        if(st === 2){ A.a = wahl([2, 4, 8, 16, 32]); A.b = wahl([0.5, 2, 4, 1.5]); A.x = rnd(-2, 3); A.lsg = r(A.a * Math.pow(A.b, A.x), 4); if(!Number.isInteger(A.lsg)) rund(A, 2); return A; }
        A.kap = true; A.k0 = rnd(2, 20) * 100; A.p = wahl([1.5, 2, 2.5, 3, 3.5, 4]); A.t = rnd(3, 12); A.wert = A.k0 * Math.pow(1 + A.p / 100, A.t); A.lsg = r(A.wert, 2); rund(A, 2); A.einheit = "€"; return A;
      case "fak":
        if(st === 1){ A.p = wahl([10, 20, 25, 50, 100]); A.lsg = 1 + A.p / 100; A.typ = "fak"; return A; }
        if(st === 2){ if(Math.random() < 0.5){ A.p = wahl([5, 12, 15, 30, 40, 2.5]); A.lsg = r(1 - A.p / 100, 4); A.typ = "fakAb"; } else { A.b = wahl([0.85, 0.7, 1.08, 1.35, 0.96, 1.025]); A.lsg = r((A.b - 1) * 100, 4); A.typ = "proz"; } return A; }
        A.t = rnd(3, 12); A.wert = Math.pow(2, 1 / A.t); A.lsg = r(A.wert, 3); rund(A, 3); A.typ = "jahr"; return A;
      case "best":
        if(st === 1){ A.a = rnd(1, 6); A.b = wahl([2, 3, 4, 5]); A.x1 = 0; A.x2 = 1; A.ges = "b"; }
        else if(st === 2){ A.a = rnd(1, 9) * wahl([1, 2]); A.b = wahl([2, 3, 0.5]); A.x1 = 0; A.x2 = 2; A.ges = "b"; }
        else { A.a = wahl([2, 3, 4, 5, 6]); A.b = wahl([2, 3, 0.5]); A.x1 = 1; A.x2 = 3; A.ges = wahl(["a", "b"]); }
        A.y1 = A.a * Math.pow(A.b, A.x1); A.y2 = A.a * Math.pow(A.b, A.x2); A.lsg = A.ges === "a" ? A.a : A.b; return A;
      case "verd":
        if(st === 1){ A.typ = "verd"; A.n0 = rnd(1, 12) * 10; A.T = wahl([2, 3, 4, 5]); A.n = rnd(2, 5); A.t = A.T * A.n; A.lsg = A.n0 * Math.pow(2, A.n); return A; }
        if(st === 2){ A.typ = "halb"; A.n = rnd(2, 4); A.n0 = Math.pow(2, A.n) * rnd(2, 12); A.T = wahl([3, 5, 8, 10, 12]); A.t = A.T * A.n; A.lsg = A.n0 / Math.pow(2, A.n); return A; }
        A.typ = "hwz"; A.b = wahl([0.9, 0.95, 0.8, 0.85, 0.97]); A.wert = Math.log(0.5) / Math.log(A.b); A.lsg = r(A.wert, 1); rund(A, 1); return A;
      case "mono":
        if(st < 3){ A.a = st === 1 ? rnd(1, 5) : wahl([2, 3, 0.5, -1, -2]); A.b = wahl([1.5, 2, 3, 0.2, 0.5, 0.8]); A.ein = "wahl"; A.optT = ["steigt", "faellt"]; A.lsg = (A.a > 0) === (A.b > 1) ? "0" : "1"; return A; }
        A.a = wahl([2, 3, -1, 0.5]); A.b = wahl([2, 0.5, 3]); A.c = rnd(-5, 5) || 2; A.lsg = A.c; A.asym = true; return A;
      default:
        if(st === 1){ A.a = 1; A.b = wahl([2, 3, 5, 10]); A.x = rnd(2, A.b === 2 ? 7 : 4); A.y = Math.pow(A.b, A.x); A.lsg = A.x; return A; }
        if(st === 2){ A.a = rnd(2, 6); A.b = wahl([2, 3]); A.x = rnd(2, 5); A.y = A.a * Math.pow(A.b, A.x); A.lsg = A.x; return A; }
        A.a = rnd(2, 9); A.b = wahl([1.5, 2, 3, 1.2]); A.y = A.a * rnd(5, 40); A.wert = Math.log(A.y / A.a) / Math.log(A.b); A.lsg = r(A.wert, 2); rund(A, 2); return A;
    }
  }
  function fH(A, l){ return (A.a === 1 ? "" : z(A.a, l) + " · ") + k(A.b, l) + (A.c != null ? "ˣ " + (A.c < 0 ? "− " + z(-A.c, l) : "+ " + z(A.c, l)) : "ˣ"); }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function h(n){ return String(n).split("").map(function(c){ return SUP[c] || c; }).join(""); }
  function gross(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    var ph = function(key, v){ var s = E(T(key, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }, b = function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; },
      rd = A.rund ? '<p class="mk-tipp">' + E(T("runden" + A.rund, null, l)) + "</p>" : "";
    switch(A.art){
      case "wert": return A.kap ? "<p>" + ph("q_kap", { k: z(A.k0, l), p: z(A.p, l), t: A.t }) + "</p>" + rd : "<p>" + E(T("q_wert", null, l)) + "</p>" + gross("f(x) = " + fH(A, l) + " &nbsp; f(" + z(A.x, l) + ") = ?") + rd;
      case "fak": return "<p>" + ph("q_" + A.typ, { p: z(A.p, l), b: b(z(A.b, l)), t: A.t }) + "</p>" + rd;
      case "best": return "<p>" + ph(A.ges === "a" ? "q_a" : "q_b", { p: pkt(A.x1, A.y1, l), q: pkt(A.x2, A.y2, l) }) + "</p>";
      case "verd": return "<p>" + ph("q_" + A.typ, { n: z(A.n0, l), T: A.T, t: A.t, b: b(z(A.b, l)) }) + "</p>" + rd;
      case "mono": return "<p>" + E(T(A.asym ? "q_asym" : "q_mono", null, l)) + "</p>" + gross("f(x) = " + fH(A, l));
      default: return "<p>" + E(T("q_gl", null, l)) + "</p>" + gross(fH(A, l).replace("ˣ", "ˣ") + " = " + z(A.y, l)) + rd;
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "wert": return A.kap ? Z("K = K₀ · (1 + p/100)ᵗ", z(A.k0, l) + " · " + z(1 + A.p / 100, l) + "" + h(A.t) + " ≈ <b>" + z(A.lsg, l) + " €</b>") : Z("f(" + z(A.x, l) + ")", (A.a === 1 ? "" : z(A.a, l) + " · ") + k(A.b, l) + "" + h(A.x) + " = " + (A.a === 1 ? "" : z(A.a, l) + " · " + z(Math.pow(A.b, A.x), l) + " = ") + "<b>" + z(A.lsg, l) + "</b>");
      case "fak": return A.typ === "jahr" ? Z("b" + h(A.t) + " = 2", "b = 2^(1/" + A.t + ") ≈ <b>" + z(A.lsg, l) + "</b>") : A.typ === "proz" ? Z("(b − 1) · 100", "(" + z(A.b, l) + " − 1) · 100 = <b>" + z(A.lsg, l) + " %</b>") : Z("b", "1 " + (A.typ === "fakAb" ? "−" : "+") + " " + z(A.p, l) + "/100 = <b>" + z(A.lsg, l) + "</b>");
      case "best": { var d = A.x2 - A.x1, q = A.y2 / A.y1; return Z("f(" + A.x2 + ") : f(" + A.x1 + ")", z(A.y2, l) + " : " + z(A.y1, l) + " = " + z(q, l) + " = b" + (d > 1 ? h(d) : "")) + (d > 1 ? Z("", "b = " + z(A.b, l)) : "") + (A.ges === "a" ? Z("a = f(" + A.x1 + ") : b" + (A.x1 > 1 ? h(A.x1) : ""), z(A.y1, l) + " : " + z(Math.pow(A.b, A.x1), l) + " = <b>" + z(A.a, l) + "</b>") : Z("", "<b>b = " + z(A.b, l) + "</b>")); }
      case "verd": if(A.typ === "hwz") return Z("T", "log(0,5) : log(" + z(A.b, l) + ") ≈ <b>" + z(A.lsg, l) + "</b>".replace("0,5", z(0.5, l)));
        return Z("n = t : T", A.t + " : " + A.T + " = " + A.n + " " + E(T(A.typ === "verd" ? "n_verd" : "n_halb", null, l))) + Z("", z(A.n0, l) + (A.typ === "verd" ? " · " : " : ") + "2" + h(A.n) + " = <b>" + z(A.lsg, l) + "</b>");
      case "mono": return A.asym ? Z("x → −∞ / +∞", "bˣ → 0 ⇒ <b>y = " + z(A.c, l) + "</b>") : Z("a = " + z(A.a, l) + ", b = " + z(A.b, l), "<b>" + E(T(A.lsg === "0" ? "steigt" : "faellt", null, l)) + "</b>");
      default: return (A.a !== 1 ? Z(": " + A.a, z(A.b, l) + "ˣ = " + z(A.y / A.a, l)) : "") + (A.rund ? Z("x = log(" + z(A.y / A.a, l) + ") : log(" + z(A.b, l) + ")", "≈ <b>" + z(A.lsg, l) + "</b>") : Z("", z(A.b, l) + "" + h(A.lsg) + " = " + z(A.y / A.a, l) + " ⇒ <b>x = " + A.lsg + "</b>"));
    }
  }
  function hinweise(A, l){ var m = { wert: "h_wert", fak: "h_fak", best: "h_b", verd: A.typ === "hwz" ? "h_hwz" : "h_verd", mono: A.asym ? "h_asym" : "h_mono", gl: "h_gl" }; return [T(m[A.art], null, l)]; }
  K.einfach({ id: "exK", typ: "math.exponential.mix", alt: ["math.exponential"], topics: ["exponentialfunktion"], P: P, arten: ["wert", "fak", "best", "verd", "mono", "gl"],
    gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
