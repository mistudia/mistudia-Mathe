// dreieck/karte.js – 20.12.2026: Dreiecke in der Aufgaben-Karte (MS_KARTE.einfach, vor den Reitern).
// Stufen: 1 Grundlagen · 2 Arten & Bedingungen · 3 Zwei Schritte
// Arten:  Dritter Winkel · Art nach Winkeln · Art nach Seiten · Konstruierbar? · Kongruenzsatz · Außenwinkel
// Konstruieren mit Lineal, Zirkel und Geodreieck bleibt als „Konstruieren“ (Klassische Übung).
(function(){
  "use strict";
  var P = {
    de: { klass: "Konstruieren", st: ["Grundlagen", "Arten & Bedingungen", "Zwei Schritte"], a: ["Dritter Winkel", "Art nach Winkeln", "Art nach Seiten", "Konstruierbar?", "Kongruenzsatz", "Außenwinkel"],
      q_w3: "Im Dreieck ABC ist α = {a} und β = {b}. Wie groß ist γ?", q_w3g: "Im gleichschenkligen Dreieck ABC (Basis c) ist ein Basiswinkel {a}. Wie groß ist γ?", q_artW: "Ein Dreieck hat die Winkel {l}. Was für ein Dreieck ist es?", q_artW2: "Im Dreieck ABC ist α = {a} und β = {b}. Was für ein Dreieck ist es?",
      spitzw: "spitzwinklig", rechtw: "rechtwinklig", stumpfw: "stumpfwinklig", q_artS: "Ein Dreieck hat die Seiten {l}. Was für ein Dreieck ist es?", gleichs: "gleichseitig", gleichsch: "gleichschenklig", unregel: "unregelmäßig",
      q_mgl: "Lässt sich ein Dreieck mit den Seiten {l} zeichnen?", q_kong: "Gegeben sind {l}. Welcher Kongruenzsatz passt (eindeutig konstruierbar)?", keiner: "keiner – nicht eindeutig",
      q_aus: "Im Dreieck ABC ist α = {a} und β = {b}. Wie groß ist der Außenwinkel bei C?", q_aus3: "Der Außenwinkel bei C ist {c}, und α = {a}. Wie groß ist β?",
      seite: "Seite", winkel: "Winkel", und: "und", rechnung: "Rechnung", regel: "Regel", groesster: "größter Winkel", vergleich: "Vergleich",
      h_w3: "Die Winkelsumme im Dreieck ist 180°.", h_artW: "Größter Winkel < 90° → spitzwinklig, = 90° → rechtwinklig, > 90° → stumpfwinklig.", h_artS: "Drei gleiche Seiten → gleichseitig, zwei → gleichschenklig.", h_mgl: "Dreiecksungleichung: Die beiden kürzeren Seiten zusammen müssen länger sein als die längste.", h_kong: "SSS: drei Seiten · SWS: zwei Seiten und der eingeschlossene Winkel · WSW: eine Seite und die beiden anliegenden Winkel · SsW: zwei Seiten und der Gegenwinkel der größeren.", h_aus: "Ein Außenwinkel ist so groß wie die beiden nicht anliegenden Innenwinkel zusammen." },
    en: { klass: "Construct", st: ["Basics", "Types & conditions", "Two steps"], a: ["Third angle", "Type by angles", "Type by sides", "Possible?", "Congruence rule", "Exterior angle"],
      q_w3: "In triangle ABC, α = {a} and β = {b}. How big is γ?", q_w3g: "In isosceles triangle ABC (base c), one base angle is {a}. How big is γ?", q_artW: "A triangle has the angles {l}. What type of triangle is it?", q_artW2: "In triangle ABC, α = {a} and β = {b}. What type of triangle is it?",
      spitzw: "acute", rechtw: "right-angled", stumpfw: "obtuse", q_artS: "A triangle has the sides {l}. What type of triangle is it?", gleichs: "equilateral", gleichsch: "isosceles", unregel: "scalene",
      q_mgl: "Can you draw a triangle with the sides {l}?", q_kong: "Given: {l}. Which congruence rule applies (unique triangle)?", keiner: "none – not unique",
      q_aus: "In triangle ABC, α = {a} and β = {b}. How big is the exterior angle at C?", q_aus3: "The exterior angle at C is {c} and α = {a}. How big is β?",
      seite: "side", winkel: "angle", und: "and", rechnung: "calculation", regel: "rule", groesster: "largest angle", vergleich: "comparison",
      h_w3: "The angles of a triangle add up to 180°.", h_artW: "Largest angle < 90° → acute, = 90° → right-angled, > 90° → obtuse.", h_artS: "Three equal sides → equilateral, two → isosceles.", h_mgl: "Triangle inequality: the two shorter sides together must be longer than the longest.", h_kong: "SSS: three sides · SAS: two sides and the included angle · ASA: one side and both adjacent angles · SSA: two sides and the angle opposite the longer one.", h_aus: "An exterior angle equals the sum of the two opposite interior angles." },
    es: { klass: "Construir", st: ["Básico", "Tipos y condiciones", "Dos pasos"], a: ["Tercer ángulo", "Tipo por ángulos", "Tipo por lados", "¿Se puede?", "Criterio de congruencia", "Ángulo exterior"],
      q_w3: "En el triángulo ABC, α = {a} y β = {b}. ¿Cuánto mide γ?", q_w3g: "En el triángulo isósceles ABC (base c), un ángulo de la base mide {a}. ¿Cuánto mide γ?", q_artW: "Un triángulo tiene los ángulos {l}. ¿Qué tipo de triángulo es?", q_artW2: "En el triángulo ABC, α = {a} y β = {b}. ¿Qué tipo de triángulo es?",
      spitzw: "acutángulo", rechtw: "rectángulo", stumpfw: "obtusángulo", q_artS: "Un triángulo tiene los lados {l}. ¿Qué tipo de triángulo es?", gleichs: "equilátero", gleichsch: "isósceles", unregel: "escaleno",
      q_mgl: "¿Se puede dibujar un triángulo con los lados {l}?", q_kong: "Datos: {l}. ¿Qué criterio de congruencia se aplica (triángulo único)?", keiner: "ninguno – no es único",
      q_aus: "En el triángulo ABC, α = {a} y β = {b}. ¿Cuánto mide el ángulo exterior en C?", q_aus3: "El ángulo exterior en C mide {c} y α = {a}. ¿Cuánto mide β?",
      seite: "lado", winkel: "ángulo", und: "y", rechnung: "cálculo", regel: "regla", groesster: "ángulo mayor", vergleich: "comparación",
      h_w3: "Los ángulos de un triángulo suman 180°.", h_artW: "Ángulo mayor < 90° → acutángulo, = 90° → rectángulo, > 90° → obtusángulo.", h_artS: "Tres lados iguales → equilátero, dos → isósceles.", h_mgl: "Desigualdad triangular: los dos lados menores juntos deben ser mayores que el mayor.", h_kong: "LLL: tres lados · LAL: dos lados y el ángulo comprendido · ALA: un lado y sus dos ángulos adyacentes · LLA: dos lados y el ángulo opuesto al mayor.", h_aus: "Un ángulo exterior es igual a la suma de los dos ángulos interiores no adyacentes." },
    zh: { klass: "尺规作图", st: ["基础", "分类与条件", "两步"], a: ["第三个角", "按角分类", "按边分类", "能否构成？", "全等判定", "外角"],
      q_w3: "在三角形 ABC 中，α = {a}，β = {b}。γ 是多少度？", q_w3g: "等腰三角形 ABC（底边 c）的一个底角是 {a}。γ 是多少度？", q_artW: "一个三角形的三个角是 {l}。它是什么三角形？", q_artW2: "在三角形 ABC 中，α = {a}，β = {b}。它是什么三角形？",
      spitzw: "锐角三角形", rechtw: "直角三角形", stumpfw: "钝角三角形", q_artS: "一个三角形的三边是 {l}。它是什么三角形？", gleichs: "等边三角形", gleichsch: "等腰三角形", unregel: "不等边三角形",
      q_mgl: "边长为 {l} 能构成三角形吗？", q_kong: "已知 {l}。适用哪条全等判定（唯一确定）？", keiner: "都不适用（不唯一）",
      q_aus: "在三角形 ABC 中，α = {a}，β = {b}。C 处的外角是多少度？", q_aus3: "C 处的外角是 {c}，α = {a}。β 是多少度？",
      seite: "边", winkel: "角", und: "和", rechnung: "计算", regel: "规律", groesster: "最大角", vergleich: "比较",
      h_w3: "三角形内角和是 180°。", h_artW: "最大角 < 90° → 锐角三角形，= 90° → 直角三角形，> 90° → 钝角三角形。", h_artS: "三边相等 → 等边，两边相等 → 等腰。", h_mgl: "三角形两边之和大于第三边：两条短边之和要大于最长边。", h_kong: "SSS：三边 · SAS：两边及其夹角 · ASA：一边及两邻角 · SSA：两边及较大边的对角。", h_aus: "外角等于与它不相邻的两个内角之和。" },
    fr: { klass: "Construire", st: ["Bases", "Types et conditions", "Deux étapes"], a: ["Troisième angle", "Nature (angles)", "Nature (côtés)", "Constructible ?", "Cas d’égalité", "Angle extérieur"],
      q_w3: "Dans le triangle ABC, α = {a} et β = {b}. Combien mesure γ ?", q_w3g: "Dans le triangle isocèle ABC (base c), un angle à la base mesure {a}. Combien mesure γ ?", q_artW: "Un triangle a les angles {l}. Quelle est sa nature ?", q_artW2: "Dans le triangle ABC, α = {a} et β = {b}. Quelle est sa nature ?",
      spitzw: "acutangle", rechtw: "rectangle", stumpfw: "obtusangle", q_artS: "Un triangle a les côtés {l}. Quelle est sa nature ?", gleichs: "équilatéral", gleichsch: "isocèle", unregel: "quelconque",
      q_mgl: "Peut-on tracer un triangle de côtés {l} ?", q_kong: "On connaît {l}. Quel cas d’égalité s’applique (triangle unique) ?", keiner: "aucun – pas unique",
      q_aus: "Dans le triangle ABC, α = {a} et β = {b}. Combien mesure l’angle extérieur en C ?", q_aus3: "L’angle extérieur en C mesure {c} et α = {a}. Combien mesure β ?",
      seite: "côté", winkel: "angle", und: "et", rechnung: "calcul", regel: "règle", groesster: "plus grand angle", vergleich: "comparaison",
      h_w3: "La somme des angles d’un triangle vaut 180°.", h_artW: "Plus grand angle < 90° → acutangle, = 90° → rectangle, > 90° → obtusangle.", h_artS: "Trois côtés égaux → équilatéral, deux → isocèle.", h_mgl: "Inégalité triangulaire : les deux plus petits côtés ensemble doivent dépasser le plus grand.", h_kong: "CCC : trois côtés · CAC : deux côtés et l’angle compris · ACA : un côté et ses deux angles adjacents · CCA : deux côtés et l’angle opposé au plus grand.", h_aus: "Un angle extérieur est égal à la somme des deux angles intérieurs non adjacents." },
    ru: { klass: "Построение", st: ["Основы", "Виды и условия", "Два шага"], a: ["Третий угол", "Вид по углам", "Вид по сторонам", "Можно построить?", "Признак равенства", "Внешний угол"],
      q_w3: "В треугольнике ABC α = {a}, β = {b}. Чему равен γ?", q_w3g: "В равнобедренном треугольнике ABC (основание c) угол при основании равен {a}. Чему равен γ?", q_artW: "Углы треугольника: {l}. Какой это треугольник?", q_artW2: "В треугольнике ABC α = {a}, β = {b}. Какой это треугольник?",
      spitzw: "остроугольный", rechtw: "прямоугольный", stumpfw: "тупоугольный", q_artS: "Стороны треугольника: {l}. Какой это треугольник?", gleichs: "равносторонний", gleichsch: "равнобедренный", unregel: "разносторонний",
      q_mgl: "Можно ли построить треугольник со сторонами {l}?", q_kong: "Даны {l}. Какой признак подходит (треугольник единственный)?", keiner: "никакой – не единственный",
      q_aus: "В треугольнике ABC α = {a}, β = {b}. Чему равен внешний угол при C?", q_aus3: "Внешний угол при C равен {c}, α = {a}. Чему равен β?",
      seite: "сторона", winkel: "угол", und: "и", rechnung: "вычисление", regel: "правило", groesster: "наибольший угол", vergleich: "сравнение",
      h_w3: "Сумма углов треугольника равна 180°.", h_artW: "Наибольший угол < 90° → остроугольный, = 90° → прямоугольный, > 90° → тупоугольный.", h_artS: "Три равные стороны → равносторонний, две → равнобедренный.", h_mgl: "Неравенство треугольника: сумма двух меньших сторон больше наибольшей.", h_kong: "ССС: три стороны · СУС: две стороны и угол между ними · УСУ: сторона и два прилежащих угла · ССУ: две стороны и угол против большей.", h_aus: "Внешний угол равен сумме двух внутренних, не смежных с ним." },
    ar: { klass: "الإنشاء", st: ["أساسيات", "أنواع وشروط", "خطوتان"], a: ["الزاوية الثالثة", "النوع حسب الزوايا", "النوع حسب الأضلاع", "هل يمكن رسمه؟", "حالة التطابق", "الزاوية الخارجية"],
      q_w3: "في المثلث ABC: α = {a} وβ = {b}. كم γ؟", q_w3g: "في المثلث متساوي الساقين ABC (القاعدة c) زاوية القاعدة {a}. كم γ؟", q_artW: "زوايا مثلث هي {l}. ما نوعه؟", q_artW2: "في المثلث ABC: α = {a} وβ = {b}. ما نوعه؟",
      spitzw: "حاد الزوايا", rechtw: "قائم الزاوية", stumpfw: "منفرج الزاوية", q_artS: "أضلاع مثلث هي {l}. ما نوعه؟", gleichs: "متساوي الأضلاع", gleichsch: "متساوي الساقين", unregel: "مختلف الأضلاع",
      q_mgl: "هل يمكن رسم مثلث أضلاعه {l}؟", q_kong: "المعطيات: {l}. أي حالة تطابق تنطبق (مثلث وحيد)؟", keiner: "لا شيء – غير وحيد",
      q_aus: "في المثلث ABC: α = {a} وβ = {b}. كم الزاوية الخارجية عند C؟", q_aus3: "الزاوية الخارجية عند C هي {c} وα = {a}. كم β؟",
      seite: "ضلع", winkel: "زاوية", und: "و", rechnung: "الحساب", regel: "القاعدة", groesster: "أكبر زاوية", vergleich: "المقارنة",
      h_w3: "مجموع زوايا المثلث 180°.", h_artW: "أكبر زاوية < 90° → حاد، = 90° → قائم، > 90° → منفرج.", h_artS: "ثلاثة أضلاع متساوية → متساوي الأضلاع، ضلعان → متساوي الساقين.", h_mgl: "متباينة المثلث: مجموع الضلعين الأقصر أكبر من الأطول.", h_kong: "ض ض ض: ثلاثة أضلاع · ض ز ض: ضلعان والزاوية المحصورة · ز ض ز: ضلع والزاويتان المجاورتان · ض ض ز: ضلعان والزاوية المقابلة للأكبر.", h_aus: "الزاوية الخارجية تساوي مجموع الزاويتين الداخليتين غير المجاورتين." },
    ja: { klass: "作図", st: ["きほん", "種類と条件", "2 ステップ"], a: ["残りの角", "角による分類", "辺による分類", "かける？", "合同条件", "外角"],
      q_w3: "三角形 ABC で α = {a}、β = {b}。γ は何度？", q_w3g: "二等辺三角形 ABC（底辺 c）の底角が {a}。γ は何度？", q_artW: "三角形の角が {l}。どんな三角形？", q_artW2: "三角形 ABC で α = {a}、β = {b}。どんな三角形？",
      spitzw: "鋭角三角形", rechtw: "直角三角形", stumpfw: "鈍角三角形", q_artS: "三角形の辺が {l}。どんな三角形？", gleichs: "正三角形", gleichsch: "二等辺三角形", unregel: "不等辺三角形",
      q_mgl: "辺が {l} の三角形はかける？", q_kong: "わかっているのは {l}。どの合同条件にあてはまる（1 通りに決まる）？", keiner: "あてはまらない（1 通りに決まらない）",
      q_aus: "三角形 ABC で α = {a}、β = {b}。C の外角は何度？", q_aus3: "C の外角が {c}、α = {a}。β は何度？",
      seite: "辺", winkel: "角", und: "と", rechnung: "計算", regel: "きまり", groesster: "いちばん大きい角", vergleich: "くらべる",
      h_w3: "三角形の角の和は 180°。", h_artW: "いちばん大きい角 < 90° → 鋭角、= 90° → 直角、> 90° → 鈍角三角形。", h_artS: "3 辺が等しい → 正三角形、2 辺 → 二等辺三角形。", h_mgl: "短い 2 辺の和が、いちばん長い辺より長くないとかけない。", h_kong: "3 辺 · 2 辺とその間の角 · 1 辺とその両端の角 · 2 辺と長いほうの辺の対角。", h_aus: "外角は、となり合わない 2 つの内角の和に等しい。" },
    pt: { klass: "Construir", st: ["Básico", "Tipos e condições", "Duas etapas"], a: ["Terceiro ângulo", "Tipo pelos ângulos", "Tipo pelos lados", "Dá para desenhar?", "Caso de congruência", "Ângulo externo"],
      q_w3: "No triângulo ABC, α = {a} e β = {b}. Quanto mede γ?", q_w3g: "No triângulo isósceles ABC (base c), um ângulo da base mede {a}. Quanto mede γ?", q_artW: "Um triângulo tem os ângulos {l}. Que tipo de triângulo é?", q_artW2: "No triângulo ABC, α = {a} e β = {b}. Que tipo de triângulo é?",
      spitzw: "acutângulo", rechtw: "retângulo", stumpfw: "obtusângulo", q_artS: "Um triângulo tem os lados {l}. Que tipo de triângulo é?", gleichs: "equilátero", gleichsch: "isósceles", unregel: "escaleno",
      q_mgl: "Dá para desenhar um triângulo com os lados {l}?", q_kong: "Dados: {l}. Qual caso de congruência se aplica (triângulo único)?", keiner: "nenhum – não é único",
      q_aus: "No triângulo ABC, α = {a} e β = {b}. Quanto mede o ângulo externo em C?", q_aus3: "O ângulo externo em C mede {c} e α = {a}. Quanto mede β?",
      seite: "lado", winkel: "ângulo", und: "e", rechnung: "cálculo", regel: "regra", groesster: "maior ângulo", vergleich: "comparação",
      h_w3: "A soma dos ângulos de um triângulo é 180°.", h_artW: "Maior ângulo < 90° → acutângulo, = 90° → retângulo, > 90° → obtusângulo.", h_artS: "Três lados iguais → equilátero, dois → isósceles.", h_mgl: "Desigualdade triangular: os dois lados menores juntos têm de ser maiores que o maior.", h_kong: "LLL: três lados · LAL: dois lados e o ângulo entre eles · ALA: um lado e os dois ângulos adjacentes · LLA: dois lados e o ângulo oposto ao maior.", h_aus: "Um ângulo externo é igual à soma dos dois ângulos internos não adjacentes." },
    it: { klass: "Costruire", st: ["Basi", "Tipi e condizioni", "Due passaggi"], a: ["Terzo angolo", "Tipo per angoli", "Tipo per lati", "Si può costruire?", "Criterio di congruenza", "Angolo esterno"],
      q_w3: "Nel triangolo ABC, α = {a} e β = {b}. Quanto misura γ?", q_w3g: "Nel triangolo isoscele ABC (base c), un angolo alla base misura {a}. Quanto misura γ?", q_artW: "Un triangolo ha gli angoli {l}. Che tipo di triangolo è?", q_artW2: "Nel triangolo ABC, α = {a} e β = {b}. Che tipo di triangolo è?",
      spitzw: "acutangolo", rechtw: "rettangolo", stumpfw: "ottusangolo", q_artS: "Un triangolo ha i lati {l}. Che tipo di triangolo è?", gleichs: "equilatero", gleichsch: "isoscele", unregel: "scaleno",
      q_mgl: "Si può disegnare un triangolo con i lati {l}?", q_kong: "Dati: {l}. Quale criterio di congruenza vale (triangolo unico)?", keiner: "nessuno – non è unico",
      q_aus: "Nel triangolo ABC, α = {a} e β = {b}. Quanto misura l’angolo esterno in C?", q_aus3: "L’angolo esterno in C misura {c} e α = {a}. Quanto misura β?",
      seite: "lato", winkel: "angolo", und: "e", rechnung: "calcolo", regel: "regola", groesster: "angolo maggiore", vergleich: "confronto",
      h_w3: "La somma degli angoli di un triangolo è 180°.", h_artW: "Angolo maggiore < 90° → acutangolo, = 90° → rettangolo, > 90° → ottusangolo.", h_artS: "Tre lati uguali → equilatero, due → isoscele.", h_mgl: "Disuguaglianza triangolare: i due lati minori insieme devono superare il maggiore.", h_kong: "LLL: tre lati · LAL: due lati e l’angolo compreso · ALA: un lato e i due angoli adiacenti · LLA: due lati e l’angolo opposto al maggiore.", h_aus: "Un angolo esterno è uguale alla somma dei due angoli interni non adiacenti." }
  };
  // Namen der Kongruenzsätze je Sprache (Reihenfolge: SSS, SWS, WSW, SsW)
  var KS = { de: ["SSS", "SWS", "WSW", "SsW"], en: ["SSS", "SAS", "ASA", "SSA"], es: ["LLL", "LAL", "ALA", "LLA"], zh: ["SSS", "SAS", "ASA", "SSA"], fr: ["CCC", "CAC", "ACA", "CCA"], ru: ["ССС", "СУС", "УСУ", "ССУ"], ar: ["ض ض ض", "ض ز ض", "ز ض ز", "ض ض ز"], ja: ["3 辺", "2 辺と間の角", "1 辺と両端の角", "2 辺と対角"], pt: ["LLL", "LAL", "ALA", "LLA"], it: ["LLL", "LAL", "ALA", "LLA"] };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 100) / 100, l); }
  function gr(x, l){ return z(x, l) + "°"; }
  function cm(x, l){ return z(x, l) + " cm"; }
  function liste(L, l){ return L.slice(0, -1).join(", ") + " " + T("und", null, l) + " " + L[L.length - 1]; }
  function gen(st, art){
    var A = { ein: "zahl", einheit: "°" };
    switch(art){
      case "w3": { if(st === 3 && Math.random() < 0.5){ A.t = "g"; A.a = rnd(20, 85); A.lsg = 180 - 2 * A.a; return A; }
        A.t = "n"; A.a = st === 1 ? 5 * rnd(4, 20) : rnd(15, 110); A.b = st === 1 ? 5 * rnd(4, 32 - A.a / 5 - 2) : rnd(10, 165 - A.a); A.lsg = 180 - A.a - A.b; return A; }
      case "artW": { var k = wahl(["spitzw", "rechtw", "stumpfw"]), gm = k === "rechtw" ? 90 : k === "spitzw" ? rnd(62, 85) : rnd(95, 140), r = 180 - gm, w1 = rnd(Math.max(5, r - (k === "spitzw" ? gm - 1 : 89)), Math.min(r - 5, k === "spitzw" ? gm - 1 : 89)), W = K.mische([gm, w1, r - w1]);
        if(W.some(function(x){ return x <= 0; }) || (k === "spitzw" && W.some(function(x){ return x >= 90; }))) return gen(st, art);
        A.W = W; A.k = k; A.zwei = st >= 2; A.ein = "wahl"; A.einheit = ""; A.optT = ["spitzw", "rechtw", "stumpfw"]; A.lsg = String(A.optT.indexOf(k)); return A; }
      case "artS": { var k2 = wahl(["gleichs", "gleichsch", "unregel"]), s, L;
        do { s = st === 3 ? rnd(20, 90) / 10 : rnd(3, 12); var t = st === 3 ? rnd(20, 90) / 10 : rnd(3, 12), u = st === 3 ? rnd(20, 90) / 10 : rnd(3, 12);
          L = k2 === "gleichs" ? [s, s, s] : k2 === "gleichsch" ? [s, s, t] : [s, t, u]; } while((k2 === "gleichsch" && L[2] === s) || (k2 === "unregel" && (L[0] === L[1] || L[1] === L[2] || L[0] === L[2])) || Math.max.apply(null, L) * 2 >= L[0] + L[1] + L[2]);
        A.L = K.mische(L); A.k = k2; A.ein = "wahl"; A.einheit = ""; A.optT = ["gleichs", "gleichsch", "unregel"]; A.lsg = String(A.optT.indexOf(k2)); return A; }
      case "mgl": { var ja = Math.random() < 0.5, a = st === 3 ? rnd(20, 90) / 10 : rnd(2, 12), b = st === 3 ? rnd(20, 90) / 10 : rnd(2, 12), c;
        c = ja ? (st === 3 ? rnd(Math.round(Math.abs(a - b) * 10) + 1, Math.round((a + b) * 10) - 1) / 10 : rnd(Math.abs(a - b) + 1, a + b - 1)) : (st === 1 ? a + b + rnd(1, 4) : a + b + (st === 3 ? rnd(0, 5) / 10 : rnd(0, 2)));
        A.L = K.mische([a, b, c]); A.ja = ja; A.ein = "wahl"; A.einheit = ""; A.optT = ["ja", "nein"]; A.lsg = ja ? "0" : "1"; return A; }
      case "kong": { var f = st === 1 ? wahl(["SSS", "SWS", "WSW"]) : st === 2 ? wahl(["SSS", "SWS", "WSW", "SsW"]) : wahl(["SWS", "WSW", "SsW", "keiner", "keiner"]);
        var g = { SSS: ["a", "b", "c"], SWS: ["b", "c", "α"], WSW: ["c", "α", "β"], SsW: ["a", "b", "α"], keiner: wahl([["α", "β", "γ"], ["a", "b", "β"]]) }[f];
        if(f === "SsW") A.hinw = "a > b"; if(f === "keiner" && g[0] === "a") A.hinw = "a > b";
        A.f = f; A.g = g; A.ein = "wahl"; A.einheit = ""; A.optT = ["k0", "k1", "k2", "k3", "keiner"]; A.lsg = String(["SSS", "SWS", "WSW", "SsW", "keiner"].indexOf(f)); return A; }
      default: { if(st === 3){ A.t = "r"; A.a = rnd(20, 80); A.b = rnd(20, 150 - A.a); A.c = A.a + A.b; A.lsg = A.b; return A; }
        A.t = "v"; A.a = st === 1 ? 5 * rnd(4, 16) : rnd(20, 100); A.b = st === 1 ? 5 * rnd(4, 30 - A.a / 5) : rnd(15, 160 - A.a); A.lsg = A.a + A.b; return A; }
    }
  }
  function frage(A, l){
    switch(A.art){
      case "w3": return "<p>" + E(A.t === "g" ? T("q_w3g", { a: gr(A.a, l) }, l) : T("q_w3", { a: gr(A.a, l), b: gr(A.b, l) }, l)) + "</p>";
      case "artW": return "<p>" + E(A.zwei ? T("q_artW2", { a: gr(A.W[0], l), b: gr(A.W[1], l) }, l) : T("q_artW", { l: liste(A.W.map(function(x){ return gr(x, l); }), l) }, l)) + "</p>";
      case "artS": return "<p>" + E(T("q_artS", { l: liste(A.L.map(function(x){ return cm(x, l); }), l) }, l)) + "</p>";
      case "mgl": return "<p>" + E(T("q_mgl", { l: liste(A.L.map(function(x){ return cm(x, l); }), l) }, l)) + "</p>";
      case "kong": return "<p>" + E(T("q_kong", { l: liste(A.g, l) + (A.hinw ? " (" + A.hinw + ")" : "") }, l)) + "</p>";
      default: return "<p>" + E(A.t === "r" ? T("q_aus3", { c: gr(A.c, l), a: gr(A.a, l) }, l) : T("q_aus", { a: gr(A.a, l), b: gr(A.b, l) }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile, R = T("rechnung", null, l), b = function(x){ return "<b>" + gr(x, l) + "</b>"; };
    switch(A.art){
      case "w3": return A.t === "g" ? Z(T("regel", null, l), "α = β = " + gr(A.a, l)) + Z(R, "180° − 2 · " + gr(A.a, l) + " = " + b(A.lsg)) : Z(R, "180° − " + gr(A.a, l) + " − " + gr(A.b, l) + " = " + b(A.lsg));
      case "artW": { var m = Math.max.apply(null, A.W); return (A.zwei ? Z("γ", "180° − " + gr(A.W[0], l) + " − " + gr(A.W[1], l) + " = " + gr(A.W[2], l)) : "") + Z(T("groesster", null, l), gr(m, l) + (m < 90 ? " < 90°" : m === 90 ? " = 90°" : " > 90°") + " → <b>" + E(T(A.k, null, l)) + "</b>"); }
      case "artS": return Z(T("vergleich", null, l), A.L.map(function(x){ return cm(x, l); }).join(", ") + " → <b>" + E(T(A.k, null, l)) + "</b>");
      case "mgl": { var S = A.L.slice().sort(function(x, y){ return x - y; }), su = Math.round((S[0] + S[1]) * 100) / 100; return Z(T("regel", null, l), cm(S[0], l) + " + " + cm(S[1], l) + " = " + cm(su, l) + (su > S[2] ? " > " : su === S[2] ? " = " : " < ") + cm(S[2], l)) + Z("", "<b>" + E(T(A.ja ? "ja" : "nein", null, l)) + "</b>"); }
      case "kong": { var n = KS[l] || KS.de, nm = A.f === "keiner" ? T("keiner", null, l) : n[["SSS", "SWS", "WSW", "SsW"].indexOf(A.f)]; return Z(T("regel", null, l), E(T("h_kong", null, l))) + Z("", "<b>" + E(nm) + "</b>"); }
      default: return A.t === "r" ? Z(T("regel", null, l), "γ′ = α + β") + Z(R, gr(A.c, l) + " − " + gr(A.a, l) + " = " + b(A.lsg)) : Z(T("regel", null, l), "γ′ = α + β") + Z(R, gr(A.a, l) + " + " + gr(A.b, l) + " = " + b(A.lsg));
    }
  }
  function hinweise(A, l){ return [T({ w3: "h_w3", artW: "h_artW", artS: "h_artS", mgl: "h_mgl", kong: "h_kong", aus: "h_aus" }[A.art], null, l)]; }
  // Kongruenzsatz-Namen als eigene Wahl-Texte je Sprache
  for(var l0 in P){ var n0 = KS[l0] || KS.de; P[l0].k0 = n0[0]; P[l0].k1 = n0[1]; P[l0].k2 = n0[2]; P[l0].k3 = n0[3]; }
  // 20.12.2026 (Wunsch Markus): kleine Skizze zu einigen Aufgaben (aufgaben-karte.js MS_KARTE.skizze)
  var frage0 = frage;
  frage = function(A, l){
    var S = K.skizze, h = frage0(A, l); if(!S) return h;
    try {
      if(A.art === "w3" && A.t === "n") h += S.dreieck(A.a, A.b, { A: gr(A.a, l), B: gr(A.b, l), C: "?" });
      else if(A.art === "w3") h += S.dreieck(A.a, A.a, { A: gr(A.a, l), B: null, C: "?" });
      else if(A.art === "artW" && A.zwei) h += S.dreieck(A.W[0], A.W[1], { A: gr(A.W[0], l), B: gr(A.W[1], l), C: "?" });
      else if(A.art === "aus" && A.t === "v") h += S.dreieck(A.a, A.b, { A: gr(A.a, l), B: gr(A.b, l) }, { txt: "?", frage: true });
      else if(A.art === "aus") h += S.dreieck(A.a, A.c - A.a, { A: gr(A.a, l), B: "?" }, { txt: gr(A.c, l) });
    } catch(e){}
    return h;
  };
  K.einfach({ id: "drK", vor: ".app > .tabs", verstecke: ".app > .tabs, #aufgabe, .werkzeuge, .zeile2, .blattbox, .aktionen, #hinweis", typ: "math.dreieck.mix", alt: ["math.dreieck"], topics: ["dreiecke"], P: P, arten: ["w3", "artW", "artS", "mgl", "kong", "aus"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
