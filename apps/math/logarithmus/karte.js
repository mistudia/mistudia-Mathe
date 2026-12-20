// logarithmus/karte.js – 20.12.2026: Logarithmen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Logarithmen · 2 Gesetze, Brüche & Gleichungen · 3 Mit Taschenrechner
// Arten:  Logarithmus berechnen · Umschreiben · Logarithmengesetze · Gleichung · Funktion · Anwendung
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Logarithmen", "Gesetze, Brüche & Gleichungen", "Mit Taschenrechner"], a: ["Berechnen", "Umschreiben", "Gesetze", "Gleichung", "Funktion", "Anwendung"],
      q_wert: "Berechne:", q_umk: "Welche Gleichung bedeutet dasselbe?", q_ges: "Fasse zusammen und berechne:", q_gl: "Löse die Gleichung.", q_nst: "Bestimme die Nullstelle von f.", q_def: "Für welche x ist f definiert? Gib die Grenze an (x > ?).",
      q_ph: "Eine Lösung hat die Konzentration [H⁺] = {c} mol/l. Berechne den pH-Wert (pH = −lg [H⁺]).", q_db: "Ein Geräusch ist {k}-mal so intensiv wie die Hörschwelle. Wie laut ist es in dB (L = 10 · lg(I : I₀))?", q_ph2: "Eine Lösung hat den pH-Wert {p}. Wie viel mal so viele H⁺-Ionen wie eine Lösung mit pH {q} enthält sie?",
      h_wert: "log_b(x) = y heißt: bʸ = x. Frage: b hoch wie viel ergibt x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Exponentialform hilft: log_b(x) = y ⇔ x = bʸ; bei bˣ = c: x = log(c) : log(b).", h_fkt: "Nullstelle: f(x) = 0 setzen. Definitionsbereich: Das Argument des Logarithmus muss > 0 sein.", h_anw: "lg ist der Zehnerlogarithmus: lg(10ᵏ) = k." },
    en: { st: ["Whole-number logarithms", "Laws, fractions & equations", "With a calculator"], a: ["Evaluate", "Rewrite", "Laws", "Equation", "Function", "Application"],
      q_wert: "Calculate:", q_umk: "Which equation means the same?", q_ges: "Combine and calculate:", q_gl: "Solve the equation.", q_nst: "Find the zero of f.", q_def: "For which x is f defined? Give the boundary (x > ?).",
      q_ph: "A solution has [H⁺] = {c} mol/l. Calculate the pH (pH = −lg [H⁺]).", q_db: "A sound is {k} times as intense as the threshold of hearing. How loud is it in dB (L = 10 · lg(I : I₀))?", q_ph2: "A solution has pH {p}. How many times as many H⁺ ions does it contain as a solution with pH {q}?",
      h_wert: "log_b(x) = y means bʸ = x. Ask: b to what power gives x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Use the exponential form: log_b(x) = y ⇔ x = bʸ; for bˣ = c: x = log(c) : log(b).", h_fkt: "Zero: set f(x) = 0. Domain: the argument of the logarithm must be > 0.", h_anw: "lg is the base-10 logarithm: lg(10ᵏ) = k." },
    es: { st: ["Logaritmos enteros", "Propiedades, fracciones y ecuaciones", "Con calculadora"], a: ["Calcular", "Reescribir", "Propiedades", "Ecuación", "Función", "Aplicación"],
      q_wert: "Calcula:", q_umk: "¿Qué ecuación significa lo mismo?", q_ges: "Agrupa y calcula:", q_gl: "Resuelve la ecuación.", q_nst: "Halla el cero de f.", q_def: "¿Para qué x está definida f? Da el límite (x > ?).",
      q_ph: "Una disolución tiene [H⁺] = {c} mol/l. Calcula el pH (pH = −lg [H⁺]).", q_db: "Un ruido es {k} veces más intenso que el umbral de audición. ¿Cuántos dB tiene (L = 10 · lg(I : I₀))?", q_ph2: "Una disolución tiene pH {p}. ¿Cuántas veces más iones H⁺ contiene que una de pH {q}?",
      h_wert: "log_b(x) = y significa bʸ = x. Pregunta: ¿b elevado a qué da x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Usa la forma exponencial: log_b(x) = y ⇔ x = bʸ; para bˣ = c: x = log(c) : log(b).", h_fkt: "Cero: f(x) = 0. Dominio: el argumento del logaritmo debe ser > 0.", h_anw: "lg es el logaritmo decimal: lg(10ᵏ) = k." },
    zh: { st: ["整数对数", "运算法则、分数和方程", "用计算器"], a: ["计算", "改写", "运算法则", "方程", "函数", "应用"],
      q_wert: "计算：", q_umk: "哪个等式表示同样的意思？", q_ges: "合并后计算：", q_gl: "解方程。", q_nst: "求 f 的零点。", q_def: "x 取什么值时 f 有定义？写出界限（x > ?）。",
      q_ph: "某溶液的 [H⁺] = {c} mol/l。求 pH 值（pH = −lg [H⁺]）。", q_db: "某声音的强度是听阈的 {k} 倍。它有多少分贝（L = 10 · lg(I ÷ I₀)）？", q_ph2: "某溶液的 pH 为 {p}。它的 H⁺ 离子是 pH 为 {q} 的溶液的多少倍？",
      h_wert: "log_b(x) = y 表示 bʸ = x。想一想：b 的几次方等于 x？", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u ÷ v) · k · log(u) = log(uᵏ)", h_gl: "用指数形式：log_b(x) = y ⇔ x = bʸ；bˣ = c 时 x = log(c) ÷ log(b)。", h_fkt: "零点：令 f(x) = 0。定义域：对数的真数必须 > 0。", h_anw: "lg 是常用对数：lg(10ᵏ) = k。" },
    fr: { st: ["Logarithmes entiers", "Propriétés, fractions et équations", "Avec calculatrice"], a: ["Calculer", "Réécrire", "Propriétés", "Équation", "Fonction", "Application"],
      q_wert: "Calcule :", q_umk: "Quelle équation signifie la même chose ?", q_ges: "Regroupe et calcule :", q_gl: "Résous l’équation.", q_nst: "Trouve le zéro de f.", q_def: "Pour quels x f est-elle définie ? Donne la borne (x > ?).",
      q_ph: "Une solution a [H⁺] = {c} mol/l. Calcule le pH (pH = −lg [H⁺]).", q_db: "Un bruit est {k} fois plus intense que le seuil d’audition. Combien de dB fait-il (L = 10 · lg(I : I₀)) ?", q_ph2: "Une solution a un pH de {p}. Combien de fois plus d’ions H⁺ contient-elle qu’une solution de pH {q} ?",
      h_wert: "log_b(x) = y signifie bʸ = x. Question : b puissance combien donne x ?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Forme exponentielle : log_b(x) = y ⇔ x = bʸ ; pour bˣ = c : x = log(c) : log(b).", h_fkt: "Zéro : poser f(x) = 0. Domaine : l’argument du logarithme doit être > 0.", h_anw: "lg est le logarithme décimal : lg(10ᵏ) = k." },
    ru: { st: ["Целые логарифмы", "Свойства, дроби и уравнения", "С калькулятором"], a: ["Вычисли", "Перепиши", "Свойства", "Уравнение", "Функция", "Применение"],
      q_wert: "Вычисли:", q_umk: "Какое равенство означает то же самое?", q_ges: "Упрости и вычисли:", q_gl: "Реши уравнение.", q_nst: "Найди нуль функции f.", q_def: "При каких x функция f определена? Укажи границу (x > ?).",
      q_ph: "В растворе [H⁺] = {c} моль/л. Вычисли pH (pH = −lg [H⁺]).", q_db: "Звук в {k} раз интенсивнее порога слышимости. Какова громкость в дБ (L = 10 · lg(I : I₀))?", q_ph2: "pH раствора равен {p}. Во сколько раз в нём больше ионов H⁺, чем в растворе с pH {q}?",
      h_wert: "log_b(x) = y означает bʸ = x. В какую степень возвести b, чтобы получить x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Показательная форма: log_b(x) = y ⇔ x = bʸ; при bˣ = c: x = log(c) : log(b).", h_fkt: "Нуль: f(x) = 0. Область определения: аргумент логарифма > 0.", h_anw: "lg – десятичный логарифм: lg(10ᵏ) = k." },
    ar: { st: ["لوغاريتمات صحيحة", "القواعد والكسور والمعادلات", "بالآلة الحاسبة"], a: ["احسب", "أعد الكتابة", "القواعد", "معادلة", "دالة", "تطبيق"],
      q_wert: "احسب:", q_umk: "أي معادلة تعني الشيء نفسه؟", q_ges: "اجمع ثم احسب:", q_gl: "حلّ المعادلة.", q_nst: "أوجد صفر الدالة f.", q_def: "لأي قيم x تكون f معرّفة؟ أعطِ الحد (x > ?).",
      q_ph: "تركيز محلول [H⁺] = {c} مول/لتر. احسب الرقم الهيدروجيني (pH = −lg [H⁺]).", q_db: "صوت شدته {k} ضعف عتبة السمع. كم ديسيبل هو (L = 10 · lg(I : I₀))؟", q_ph2: "الرقم الهيدروجيني لمحلول {p}. كم ضعفًا من أيونات H⁺ يحتوي مقارنة بمحلول pH له {q}؟",
      h_wert: "log_b(x) = y يعني bʸ = x. اسأل: b أُس كم يساوي x؟", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "الصيغة الأسية: log_b(x) = y ⇔ x = bʸ؛ وفي bˣ = c يكون x = log(c) : log(b).", h_fkt: "الصفر: ضع f(x) = 0. مجال التعريف: يجب أن يكون ما داخل اللوغاريتم > 0.", h_anw: "lg هو اللوغاريتم العشري: lg(10ᵏ) = k." },
    ja: { st: ["整数になる対数", "法則・分数・方程式", "電卓を使う"], a: ["計算", "書きかえ", "法則", "方程式", "関数", "応用"],
      q_wert: "計算しよう：", q_umk: "同じ意味の式はどれ？", q_ges: "まとめて計算しよう：", q_gl: "方程式を解こう。", q_nst: "f の零点を求めよう。", q_def: "f が定義される x は？ 境目を答えよう（x > ?）。",
      q_ph: "水溶液の [H⁺] = {c} mol/l。pH を求めよう（pH = −lg [H⁺]）。", q_db: "音の強さが聞こえる限界の {k} 倍。何 dB？（L = 10 · lg(I ÷ I₀)）", q_ph2: "pH {p} の水溶液には、pH {q} の水溶液の何倍の H⁺ イオンがある？",
      h_wert: "log_b(x) = y は bʸ = x のこと。b を何乗すると x になる？", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u ÷ v) · k · log(u) = log(uᵏ)", h_gl: "指数の形にしよう：log_b(x) = y ⇔ x = bʸ、bˣ = c なら x = log(c) ÷ log(b)。", h_fkt: "零点：f(x) = 0。定義域：真数は 0 より大きい。", h_anw: "lg は常用対数：lg(10ᵏ) = k。" },
    pt: { st: ["Logaritmos inteiros", "Propriedades, frações e equações", "Com calculadora"], a: ["Calcular", "Reescrever", "Propriedades", "Equação", "Função", "Aplicação"],
      q_wert: "Calcule:", q_umk: "Qual equação significa o mesmo?", q_ges: "Junte e calcule:", q_gl: "Resolva a equação.", q_nst: "Encontre o zero de f.", q_def: "Para quais x f está definida? Dê o limite (x > ?).",
      q_ph: "Uma solução tem [H⁺] = {c} mol/l. Calcule o pH (pH = −lg [H⁺]).", q_db: "Um som é {k} vezes mais intenso que o limiar da audição. Quantos dB ele tem (L = 10 · lg(I : I₀))?", q_ph2: "Uma solução tem pH {p}. Quantas vezes mais íons H⁺ ela contém que uma solução de pH {q}?",
      h_wert: "log_b(x) = y significa bʸ = x. Pergunte: b elevado a quanto dá x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Use a forma exponencial: log_b(x) = y ⇔ x = bʸ; em bˣ = c: x = log(c) : log(b).", h_fkt: "Zero: faça f(x) = 0. Domínio: o argumento do logaritmo deve ser > 0.", h_anw: "lg é o logaritmo decimal: lg(10ᵏ) = k." },
    it: { st: ["Logaritmi interi", "Proprietà, frazioni ed equazioni", "Con la calcolatrice"], a: ["Calcolare", "Riscrivere", "Proprietà", "Equazione", "Funzione", "Applicazione"],
      q_wert: "Calcola:", q_umk: "Quale equazione significa la stessa cosa?", q_ges: "Raggruppa e calcola:", q_gl: "Risolvi l’equazione.", q_nst: "Trova lo zero di f.", q_def: "Per quali x è definita f? Indica il limite (x > ?).",
      q_ph: "Una soluzione ha [H⁺] = {c} mol/l. Calcola il pH (pH = −lg [H⁺]).", q_db: "Un rumore è {k} volte più intenso della soglia uditiva. Quanti dB ha (L = 10 · lg(I : I₀))?", q_ph2: "Una soluzione ha pH {p}. Quante volte più ioni H⁺ contiene rispetto a una soluzione con pH {q}?",
      h_wert: "log_b(x) = y significa bʸ = x. Domanda: b elevato a quanto dà x?", h_umk: "log_b(x) = y ⇔ bʸ = x", h_ges: "log(u) + log(v) = log(u · v) · log(u) − log(v) = log(u : v) · k · log(u) = log(uᵏ)", h_gl: "Usa la forma esponenziale: log_b(x) = y ⇔ x = bʸ; per bˣ = c: x = log(c) : log(b).", h_fkt: "Zero: poni f(x) = 0. Dominio: l’argomento del logaritmo deve essere > 0.", h_anw: "lg è il logaritmo decimale: lg(10ᵏ) = k." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  var SUB = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" }, SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "/": "ᐟ", "x": "ˣ", "y": "ʸ" };
  function lg(b){ return b === 10 ? "lg" : b === "e" ? "ln" : "log" + String(b).split("").map(function(c){ return SUB[c] || c; }).join(""); }
  function h(n){ return String(n).replace("−", "-").split("").map(function(c){ return SUP[c] || c; }).join(""); }
  function rund(A, n){ A.tol = n === 1 ? 0.051 : 0.006; A.stellen = n; A.rund = n; }
  function gen(st, art){
    var A = { ein: "zahl" }, b, k;
    switch(art){
      case "wert":
        if(st === 1){ b = wahl([2, 3, 5, 10]); k = rnd(b === 2 ? 1 : 0, b === 2 ? 7 : 4); A.b = b; A.x = Math.pow(b, k); A.lsg = k; return A; }
        if(st === 2){ var W = wahl([[2, "1/8", -3], [2, "1/4", -2], [3, "1/9", -2], [10, "0,01", -2], [4, "2", 0.5], [9, "3", 0.5], [8, "2", 1 / 3], [27, "3", 1 / 3], [16, "4", 0.5], [10, "0,001", -3], [5, "1/25", -2]]); A.b = W[0]; A.xs = W[1]; A.lsg = r(W[2], 6); if(!Number.isInteger(W[2] * 2)){ A.tol = 0.006; A.stellen = 2; } return A; }
        A.b = wahl([10, 2, "e", 3]); A.x = wahl([5, 7, 20, 50, 0.5, 3, 15]); A.wert = Math.log(A.x) / (A.b === "e" ? 1 : Math.log(A.b)); A.lsg = r(A.wert, 2); rund(A, 2); return A;
      case "umk": {
        b = st === 3 ? wahl(["e", 10]) : wahl([2, 3, 5, 10]); k = st === 1 ? rnd(2, 4) : rnd(-3, 4) || 2; var x = b === "e" ? "x" : st === 1 ? Math.pow(b, k) : (k < 0 ? "1/" + Math.pow(b, -k) : Math.pow(b, k));
        if(b === "e"){ k = wahl([2, 3, "y"]); }
        var B = b === "e" ? "e" : String(b), y = String(k), X = String(x);
        var opt = [B + h(y) + " = " + X, y + h(B) + " = " + X, X + h(y) + " = " + B, B + h(X === "x" ? "x" : "x") + " = " + y].filter(function(o, i, L){ return L.indexOf(o) === i; });
        A.L = lg(b) + "(" + X + ") = " + y; A.ein = "wahl"; var richtig = opt[0]; opt.sort(function(){ return Math.random() - 0.5; }); A.opt = opt; A.lsg = String(opt.indexOf(richtig)); return A;
      }
      case "ges": {
        if(st === 1){ b = 2; var u = Math.pow(2, rnd(1, 4)), v = Math.pow(2, rnd(1, 4)); A.t = lg(b) + "(" + u + ") + " + lg(b) + "(" + v + ")"; A.w = lg(b) + "(" + u + " · " + v + ") = " + lg(b) + "(" + u * v + ")"; A.lsg = Math.log2(u * v); return A; }
        if(st === 2){ b = wahl([2, 3, 10]); var q = Math.pow(b, rnd(1, 3)), d = rnd(2, 7); A.t = lg(b) + "(" + q * d + ") − " + lg(b) + "(" + d + ")"; A.w = lg(b) + "(" + q * d + " : " + d + ") = " + lg(b) + "(" + q + ")"; A.lsg = Math.round(Math.log(q) / Math.log(b)); return A; }
        b = wahl([2, 10]); var f = rnd(2, 3), g = b === 2 ? 4 : 10, m = rnd(2, 9), n2 = Math.pow(b, rnd(1, 2)) * m;
        A.t = f + " · " + lg(b) + "(" + g + ") + " + lg(b) + "(" + n2 + ") − " + lg(b) + "(" + m + ")"; A.w = lg(b) + "(" + g + h(f) + " · " + n2 + " : " + m + ") = " + lg(b) + "(" + Math.pow(g, f) * n2 / m + ")"; A.lsg = Math.round(Math.log(Math.pow(g, f) * n2 / m) / Math.log(b)); return A;
      }
      case "gl":
        if(st === 1){ b = wahl([2, 3, 10]); k = rnd(1, b === 2 ? 6 : 3); A.g = lg(b) + "(x) = " + k; A.lsg = Math.pow(b, k); A.w = "x = " + b + h(k); return A; }
        if(st === 2){ b = wahl([2, 3, 5]); k = rnd(1, 3); var a = wahl([1, 2]), X2 = Math.pow(b, k), c = rnd(1, Math.max(1, X2 - 1)); if((X2 - c) % a){ a = 1; } A.g = lg(b) + "(" + (a === 1 ? "" : a) + "x + " + c + ") = " + k; A.lsg = (X2 - c) / a; A.w = (a === 1 ? "" : a) + "x + " + c + " = " + b + h(k) + " = " + X2; return A; }
        b = wahl([2, 3, 1.5, 10]); var cc = rnd(5, 90); A.g = z(b, "de").replace(",", ",") + "ˣ = " + cc; A.bb = b; A.c = cc; A.wert = Math.log(cc) / Math.log(b); A.lsg = r(A.wert, 2); rund(A, 2); return A;
      case "fkt":
        if(st === 1){ b = wahl([2, 3, 10]); k = rnd(1, 3); A.f = lg(b) + "(x) − " + k; A.lsg = Math.pow(b, k); A.w = lg(b) + "(x) = " + k + " ⇒ x = " + b + h(k); return A; }
        if(st === 2){ b = wahl([2, 3, 10]); var dd = rnd(-4, 5); A.f = lg(b) + "(x " + (dd < 0 ? "+ " + -dd : "− " + dd) + ")"; A.lsg = dd + 1; A.w = "x " + (dd < 0 ? "+ " + -dd : "− " + dd) + " = 1 ⇒ x = " + (dd + 1); if(!dd) A.f = lg(b) + "(x)"; return A; }
        var aa = rnd(2, 5), c2 = rnd(1, 12); A.def = true; A.f = "lg(" + aa + "x − " + c2 + ")"; A.lsg = r(c2 / aa, 6); A.w = aa + "x − " + c2 + " > 0 ⇒ x > " + c2 + "/" + aa; if(!Number.isInteger(c2 / aa)) rund(A, 2); return A;
      default:
        if(st === 1){ k = rnd(2, 12); A.typ = "ph"; A.c = "10" + h("-" + k); A.lsg = k; A.w = "−lg(10" + h("-" + k) + ") = " + k; return A; }
        if(st === 2){ if(Math.random() < 0.5){ k = rnd(3, 12); A.typ = "db"; A.k = "10" + h(k); A.lsg = 10 * k; A.w = "10 · lg(10" + h(k) + ") = 10 · " + k; } else { var p = rnd(2, 6), q2 = p + rnd(1, 4); A.typ = "ph2"; A.p = p; A.q = q2; A.lsg = Math.pow(10, q2 - p); A.w = "10" + h(q2 - p) + " = " + Math.pow(10, q2 - p); } return A; }
        var m2 = rnd(11, 99) / 10, e = rnd(2, 9); A.typ = "ph"; A.c = K.zahl(m2, "de") + " · 10" + h("-" + e); A.cz = m2 * Math.pow(10, -e); A.wert = -Math.log10(A.cz); A.lsg = r(A.wert, 2); rund(A, 2); A.w = "−lg(" + m2 + " · 10" + h("-" + e) + ")"; return A;
    }
  }
  function ex(x){ return Number.isInteger(x) ? String(x) : Number.isInteger(r(x * 2, 6)) ? r(x * 2, 6) + "/2" : Math.round(x * 3) + "/3"; }
  function gross(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    var rd = A.rund ? '<p class="mk-tipp">' + E(T("runden" + A.rund, null, l)) + "</p>" : "", ph = function(k, v){ var s = E(T(k, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }, b = function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; };
    switch(A.art){
      case "wert": return "<p>" + E(T("q_wert", null, l)) + "</p>" + gross(lg(A.b) + "(" + (A.xs != null ? A.xs.replace(",", K.zahl(0.5, l).charAt(1)) : z(A.x, l)) + ") = ?") + rd;
      case "umk": return "<p>" + E(T("q_umk", null, l)) + "</p>" + gross(A.L);
      case "ges": return "<p>" + E(T("q_ges", null, l)) + "</p>" + gross(A.t + " = ?");
      case "gl": return "<p>" + E(T("q_gl", null, l)) + "</p>" + gross(A.bb != null ? z(A.bb, l) + "ˣ = " + A.c : A.g) + rd;
      case "fkt": return "<p>" + E(T(A.def ? "q_def" : "q_nst", null, l)) + "</p>" + gross("f(x) = " + A.f) + rd;
      default: return "<p>" + ph("q_" + A.typ, { c: b(A.c), k: b(A.k), p: A.p, q: A.q }) + "</p>" + rd;
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "wert": return A.rund ? Z("", lg(A.b) + "(" + z(A.x, l) + ") = " + (A.b === "e" ? "" : "ln(" + z(A.x, l) + ") : ln(" + A.b + ") ") + "≈ <b>" + z(A.lsg, l) + "</b>") : Z(lg(A.b) + "(x) = y ⇔ " + A.b + "ʸ = x", A.b + h(ex(A.lsg)) + " = " + (A.xs || z(A.x, l)) + " ⇒ <b>" + (Number.isInteger(A.lsg) ? "" : ex(A.lsg) + " = ") + z(r(A.lsg, 4), l) + "</b>");
      case "umk": return Z(lg("b") + "(x) = y ⇔ bʸ = x", "<b>" + A.opt[+A.lsg] + "</b>");
      case "ges": return Z("", A.w + " = <b>" + A.lsg + "</b>");
      case "gl": return A.bb != null ? Z("x = log(" + A.c + ") : log(" + z(A.bb, l) + ")", "≈ <b>" + z(A.lsg, l) + "</b>") : Z("", A.w + " ⇒ <b>x = " + z(A.lsg, l) + "</b>");
      case "fkt": return Z(A.def ? "" : "f(x) = 0", A.w.replace(/(\d+)\/(\d+)$/, function(m, a, c){ return z(+a / +c, l); }) + (A.def ? "" : "") + " ⇒ <b>" + z(A.lsg, l) + "</b>");
      default: return Z("", A.w + (A.rund ? " ≈ " : " = ") + "<b>" + z(A.lsg, l) + (A.typ === "db" ? " dB" : "") + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ wert: "h_wert", umk: "h_umk", ges: "h_ges", gl: "h_gl", fkt: "h_fkt", anw: "h_anw" }[A.art], null, l)]; }
  K.einfach({ id: "lgK", typ: "math.logarithmus.mix", alt: ["math.logarithmus"], topics: ["logarithmus"], P: P, arten: ["wert", "umk", "ges", "gl", "fkt", "anw"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
