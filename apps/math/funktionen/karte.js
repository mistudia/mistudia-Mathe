// funktionen/karte.js – 20.12.2026: Aufgaben-Karte für die Funktions-Kacheln linear, quadratisch, polynom, rational
// (eine Datei für alle vier; welche Kachel, steht im Pfad). Die schrittweise Untersuchung (/funktionen/ueben.js)
// bleibt als „Klassische Übung“. Karte steht vor #ueben und folgt dessen Modus (Erklären | Üben).
(function(){
  "use strict";
  var typ = (location.pathname.split("/")[1] || "").replace(/^(en|es|zh|fr|ru|ar|ja|pt|it)$/, "") || location.pathname.split("/")[2];
  if(["linear", "quadratisch", "polynom", "rational"].indexOf(typ) < 0) return;
  var ST = {
    linear: { de: ["Ganze Zahlen", "Brüche & negative Werte", "Sachaufgaben & Punkte"], en: ["Whole numbers", "Fractions & negatives", "Word problems & points"], es: ["Enteros", "Fracciones y negativos", "Problemas y puntos"], zh: ["整数", "分数与负数", "应用题与点"], fr: ["Nombres entiers", "Fractions et négatifs", "Problèmes et points"], ru: ["Целые числа", "Дроби и отрицательные", "Задачи и точки"], ar: ["أعداد صحيحة", "كسور وسوالب", "مسائل ونقاط"], ja: ["整数", "分数と負の数", "文章題と点"], pt: ["Inteiros", "Frações e negativos", "Problemas e pontos"], it: ["Interi", "Frazioni e negativi", "Problemi e punti"] },
    quadratisch: { de: ["Scheitelform", "Normalform", "Gestreckt & Sachaufgaben"], en: ["Vertex form", "Standard form", "Stretched & word problems"], es: ["Forma canónica", "Forma general", "Dilatadas y problemas"], zh: ["顶点式", "一般式", "伸缩与应用题"], fr: ["Forme canonique", "Forme développée", "Étirées et problèmes"], ru: ["Вершинная форма", "Общий вид", "Растяжение и задачи"], ar: ["صيغة الرأس", "الصيغة العامة", "تمديد ومسائل"], ja: ["頂点形", "一般形", "伸縮と文章題"], pt: ["Forma canônica", "Forma geral", "Esticadas e problemas"], it: ["Forma canonica", "Forma normale", "Dilatate e problemi"] },
    polynom: { de: ["Grad 2–3", "Grad 3–4", "Faktorisiert & gemischt"], en: ["Degree 2–3", "Degree 3–4", "Factored & mixed"], es: ["Grado 2–3", "Grado 3–4", "Factorizadas y mixtas"], zh: ["2–3 次", "3–4 次", "因式形式与综合"], fr: ["Degré 2–3", "Degré 3–4", "Factorisées et mélangées"], ru: ["Степень 2–3", "Степень 3–4", "Разложенные и смешанные"], ar: ["الدرجة 2–3", "الدرجة 3–4", "محللة ومختلطة"], ja: ["2–3 次", "3–4 次", "因数分解形と総合"], pt: ["Grau 2–3", "Grau 3–4", "Fatoradas e mistas"], it: ["Grado 2–3", "Grado 3–4", "Fattorizzate e miste"] },
    rational: { de: ["a/(x − p) + q", "(ax + b)/(x − p)", "Brüche mit Parametern"], en: ["a/(x − p) + q", "(ax + b)/(x − p)", "Quotients with parameters"], es: ["a/(x − p) + q", "(ax + b)/(x − p)", "Cocientes con parámetros"], zh: ["a/(x − p) + q", "(ax + b)/(x − p)", "带参数的分式"], fr: ["a/(x − p) + q", "(ax + b)/(x − p)", "Quotients avec paramètres"], ru: ["a/(x − p) + q", "(ax + b)/(x − p)", "Дроби с параметрами"], ar: ["a/(x − p) + q", "(ax + b)/(x − p)", "كسور بمعاملات"], ja: ["a/(x − p) + q", "(ax + b)/(x − p)", "係数のある分数関数"], pt: ["a/(x − p) + q", "(ax + b)/(x − p)", "Quocientes com parâmetros"], it: ["a/(x − p) + q", "(ax + b)/(x − p)", "Quozienti con parametri"] }
  };
  var AR = {
    linear: { de: ["Funktionswert", "Steigung aus zwei Punkten", "y-Achsenabschnitt", "Nullstelle", "Steigt oder fällt?", "Sachaufgabe"], en: ["Function value", "Slope from two points", "y-intercept", "Zero", "Increasing or decreasing?", "Word problem"], es: ["Valor de la función", "Pendiente con dos puntos", "Ordenada en el origen", "Raíz", "¿Crece o decrece?", "Problema"], zh: ["函数值", "两点求斜率", "y 轴截距", "零点", "递增还是递减？", "应用题"], fr: ["Image", "Pente par deux points", "Ordonnée à l’origine", "Zéro", "Croissante ou décroissante ?", "Problème"], ru: ["Значение функции", "Наклон по двум точкам", "Пересечение с осью y", "Нуль", "Растёт или убывает?", "Задача"], ar: ["قيمة الدالة", "الميل من نقطتين", "المقطع الصادي", "الصفر", "متزايدة أم متناقصة؟", "مسألة"], ja: ["関数の値", "2 点から傾き", "切片", "x 軸との交点", "増加？ 減少？", "文章題"], pt: ["Valor da função", "Inclinação por dois pontos", "Coeficiente linear", "Raiz", "Cresce ou decresce?", "Problema"], it: ["Valore della funzione", "Pendenza da due punti", "Intercetta", "Zero", "Cresce o decresce?", "Problema"] },
    quadratisch: { de: ["Funktionswert", "Scheitel x", "Scheitel y", "Nullstellen", "Öffnung", "Anzahl der Nullstellen"], en: ["Function value", "Vertex x", "Vertex y", "Zeros", "Opening", "Number of zeros"], es: ["Valor de la función", "Vértice x", "Vértice y", "Raíces", "Apertura", "Número de raíces"], zh: ["函数值", "顶点横坐标", "顶点纵坐标", "零点", "开口方向", "零点个数"], fr: ["Image", "Sommet x", "Sommet y", "Zéros", "Ouverture", "Nombre de zéros"], ru: ["Значение функции", "Вершина x", "Вершина y", "Нули", "Направление ветвей", "Число нулей"], ar: ["قيمة الدالة", "إحداثي x للرأس", "إحداثي y للرأس", "الأصفار", "اتجاه الفتحة", "عدد الأصفار"], ja: ["関数の値", "頂点の x", "頂点の y", "x 軸との交点", "開き方", "交点の個数"], pt: ["Valor da função", "Vértice x", "Vértice y", "Raízes", "Abertura", "Número de raízes"], it: ["Valore della funzione", "Vertice x", "Vertice y", "Zeri", "Apertura", "Numero di zeri"] },
    polynom: { de: ["Funktionswert", "Grad", "Verhalten für x → +∞", "Symmetrie", "Nullstellen", "y-Achsenabschnitt"], en: ["Function value", "Degree", "Behaviour as x → +∞", "Symmetry", "Zeros", "y-intercept"], es: ["Valor de la función", "Grado", "Comportamiento para x → +∞", "Simetría", "Raíces", "Ordenada en el origen"], zh: ["函数值", "次数", "x → +∞ 时的变化", "对称性", "零点", "y 轴截距"], fr: ["Image", "Degré", "Comportement pour x → +∞", "Symétrie", "Zéros", "Ordonnée à l’origine"], ru: ["Значение функции", "Степень", "Поведение при x → +∞", "Симметрия", "Нули", "Пересечение с осью y"], ar: ["قيمة الدالة", "الدرجة", "السلوك عند x → +∞", "التماثل", "الأصفار", "المقطع الصادي"], ja: ["関数の値", "次数", "x → +∞ のとき", "対称性", "x 軸との交点", "切片"], pt: ["Valor da função", "Grau", "Comportamento para x → +∞", "Simetria", "Raízes", "Coeficiente linear"], it: ["Valore della funzione", "Grado", "Andamento per x → +∞", "Simmetria", "Zeri", "Intercetta"] },
    rational: { de: ["Funktionswert", "Polstelle", "Waagrechte Asymptote", "Nullstelle", "y-Achsenabschnitt", "Vorzeichenwechsel"], en: ["Function value", "Pole", "Horizontal asymptote", "Zero", "y-intercept", "Sign change"], es: ["Valor de la función", "Polo", "Asíntota horizontal", "Raíz", "Ordenada en el origen", "Cambio de signo"], zh: ["函数值", "极点", "水平渐近线", "零点", "y 轴截距", "变号"], fr: ["Image", "Pôle", "Asymptote horizontale", "Zéro", "Ordonnée à l’origine", "Changement de signe"], ru: ["Значение функции", "Полюс", "Горизонтальная асимптота", "Нуль", "Пересечение с осью y", "Смена знака"], ar: ["قيمة الدالة", "القطب", "خط التقارب الأفقي", "الصفر", "المقطع الصادي", "تغير الإشارة"], ja: ["関数の値", "極", "水平な漸近線", "x 軸との交点", "切片", "符号の変化"], pt: ["Valor da função", "Polo", "Assíntota horizontal", "Raiz", "Coeficiente linear", "Mudança de sinal"], it: ["Valore della funzione", "Polo", "Asintoto orizzontale", "Zero", "Intercetta", "Cambio di segno"] }
  };
  var Q = {
    de: { wert: "Berechne f({x}).", steig: "Eine Gerade geht durch {p} und {q}. Berechne die Steigung m.", abschn: "Eine Gerade hat die Steigung m = {m} und geht durch {p}. Berechne den y-Achsenabschnitt b.", nst: "Berechne die Nullstelle von f.", nst2: "Berechne die größere Nullstelle von f.", mono: "Steigt oder fällt der Graph von f?", steigt: "steigt", faellt: "fällt", konst: "bleibt gleich",
      taxi: "Ein Taxi kostet {a} € Grundpreis und {b} € pro km. Wie viel kostet eine Fahrt von {x} km (in €)?", kerze: "Eine Kerze ist {a} cm hoch und brennt pro Stunde {b} cm ab. Nach wie vielen Stunden ist sie abgebrannt?",
      sx: "Bestimme die x-Koordinate des Scheitelpunkts.", sy: "Bestimme die y-Koordinate des Scheitelpunkts.", oeff: "Wie ist die Parabel geöffnet?", oben: "nach oben", unten: "nach unten", anz: "Wie viele Nullstellen hat f?", n0: "keine", n1: "genau eine", n2: "zwei",
      wurf: "Ein Ball fliegt auf der Bahn h(t) = {f} (h in m, t in s). Wie hoch ist er höchstens (in m)?", grad: "Welchen Grad hat f?", unend: "Wohin geht f(x) für x → +∞?", plus: "gegen +∞", minus: "gegen −∞", sym: "Welche Symmetrie hat der Graph?", achs: "achsensymmetrisch zur y-Achse", urs: "punktsymmetrisch zum Ursprung", keine: "keine davon", yab: "Berechne den y-Achsenabschnitt f(0).",
      pol: "Bei welchem x hat f eine Polstelle?", asym: "Welche waagrechte Asymptote hat f? Gib y an.", vzw: "Hat f an der Polstelle einen Vorzeichenwechsel?", ja: "ja", nein: "nein", tipp: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt.", einsetzen: "einsetzen", ergebnis: "Ergebnis" },
    en: { wert: "Calculate f({x}).", steig: "A line passes through {p} and {q}. Calculate the slope m.", abschn: "A line has slope m = {m} and passes through {p}. Calculate the y-intercept b.", nst: "Calculate the zero of f.", nst2: "Calculate the larger zero of f.", mono: "Is the graph of f increasing or decreasing?", steigt: "increasing", faellt: "decreasing", konst: "constant",
      taxi: "A taxi costs a base fare of €{a} plus €{b} per km. How much does a {x} km ride cost (in €)?", kerze: "A candle is {a} cm tall and burns down {b} cm per hour. After how many hours has it burnt down?",
      sx: "Find the x-coordinate of the vertex.", sy: "Find the y-coordinate of the vertex.", oeff: "Which way does the parabola open?", oben: "upwards", unten: "downwards", anz: "How many zeros does f have?", n0: "none", n1: "exactly one", n2: "two",
      wurf: "A ball follows the path h(t) = {f} (h in m, t in s). What is its maximum height (in m)?", grad: "What is the degree of f?", unend: "Where does f(x) go as x → +∞?", plus: "to +∞", minus: "to −∞", sym: "What symmetry does the graph have?", achs: "symmetric about the y-axis", urs: "symmetric about the origin", keine: "neither", yab: "Calculate the y-intercept f(0).",
      pol: "At which x does f have a pole?", asym: "What is the horizontal asymptote of f? Give y.", vzw: "Does f change sign at the pole?", ja: "yes", nein: "no", tipp: "Fractions like 3/2 or decimals are allowed.", einsetzen: "substitute", ergebnis: "result" },
    es: { wert: "Calcula f({x}).", steig: "Una recta pasa por {p} y {q}. Calcula la pendiente m.", abschn: "Una recta tiene pendiente m = {m} y pasa por {p}. Calcula la ordenada en el origen b.", nst: "Calcula la raíz de f.", nst2: "Calcula la raíz mayor de f.", mono: "¿La gráfica de f crece o decrece?", steigt: "crece", faellt: "decrece", konst: "constante",
      taxi: "Un taxi cuesta {a} € de bajada de bandera y {b} € por km. ¿Cuánto cuesta un viaje de {x} km (en €)?", kerze: "Una vela mide {a} cm y se consume {b} cm por hora. ¿En cuántas horas se consume?",
      sx: "Halla la coordenada x del vértice.", sy: "Halla la coordenada y del vértice.", oeff: "¿Hacia dónde se abre la parábola?", oben: "hacia arriba", unten: "hacia abajo", anz: "¿Cuántas raíces tiene f?", n0: "ninguna", n1: "exactamente una", n2: "dos",
      wurf: "Una pelota sigue la trayectoria h(t) = {f} (h en m, t en s). ¿Qué altura máxima alcanza (en m)?", grad: "¿De qué grado es f?", unend: "¿Hacia dónde va f(x) cuando x → +∞?", plus: "hacia +∞", minus: "hacia −∞", sym: "¿Qué simetría tiene la gráfica?", achs: "simétrica respecto al eje y", urs: "simétrica respecto al origen", keine: "ninguna", yab: "Calcula la ordenada en el origen f(0).",
      pol: "¿En qué x tiene f un polo?", asym: "¿Cuál es la asíntota horizontal de f? Da y.", vzw: "¿Cambia f de signo en el polo?", ja: "sí", nein: "no", tipp: "Se permiten fracciones como 3/2 o decimales.", einsetzen: "sustituir", ergebnis: "resultado" },
    zh: { wert: "求 f({x})。", steig: "一条直线经过 {p} 和 {q}。求斜率 m。", abschn: "一条直线斜率 m = {m}，经过 {p}。求 y 轴截距 b。", nst: "求 f 的零点。", nst2: "求 f 较大的零点。", mono: "f 的图像是递增还是递减？", steigt: "递增", faellt: "递减", konst: "不变",
      taxi: "出租车起步价 {a} 欧元，每千米 {b} 欧元。行驶 {x} 千米要多少欧元？", kerze: "一支蜡烛高 {a} 厘米，每小时燃烧 {b} 厘米。几小时后烧完？",
      sx: "求顶点的横坐标。", sy: "求顶点的纵坐标。", oeff: "抛物线开口向哪里？", oben: "向上", unten: "向下", anz: "f 有几个零点？", n0: "没有", n1: "恰好一个", n2: "两个",
      wurf: "一个球的飞行高度为 h(t) = {f}（h 单位米，t 单位秒）。最高能到多少米？", grad: "f 是几次函数？", unend: "当 x → +∞ 时 f(x) 趋向哪里？", plus: "趋向 +∞", minus: "趋向 −∞", sym: "图像有什么对称性？", achs: "关于 y 轴对称", urs: "关于原点对称", keine: "都不是", yab: "求 y 轴截距 f(0)。",
      pol: "f 在哪个 x 处有极点？", asym: "f 的水平渐近线是什么？写出 y。", vzw: "f 在极点处变号吗？", ja: "是", nein: "否", tipp: "可以写 3/2 这样的分数或小数。", einsetzen: "代入", ergebnis: "结果" },
    fr: { wert: "Calcule f({x}).", steig: "Une droite passe par {p} et {q}. Calcule la pente m.", abschn: "Une droite a pour pente m = {m} et passe par {p}. Calcule l’ordonnée à l’origine b.", nst: "Calcule le zéro de f.", nst2: "Calcule le plus grand zéro de f.", mono: "La courbe de f est-elle croissante ou décroissante ?", steigt: "croissante", faellt: "décroissante", konst: "constante",
      taxi: "Un taxi coûte {a} € de prise en charge et {b} € par km. Combien coûte une course de {x} km (en €) ?", kerze: "Une bougie mesure {a} cm et diminue de {b} cm par heure. Au bout de combien d’heures est-elle consumée ?",
      sx: "Donne l’abscisse du sommet.", sy: "Donne l’ordonnée du sommet.", oeff: "Dans quel sens la parabole est-elle ouverte ?", oben: "vers le haut", unten: "vers le bas", anz: "Combien de zéros f a-t-elle ?", n0: "aucun", n1: "exactement un", n2: "deux",
      wurf: "Un ballon suit la trajectoire h(t) = {f} (h en m, t en s). Quelle hauteur maximale atteint-il (en m) ?", grad: "Quel est le degré de f ?", unend: "Vers quoi tend f(x) quand x → +∞ ?", plus: "vers +∞", minus: "vers −∞", sym: "Quelle symétrie a la courbe ?", achs: "symétrique par rapport à l’axe des y", urs: "symétrique par rapport à l’origine", keine: "aucune", yab: "Calcule l’ordonnée à l’origine f(0).",
      pol: "En quel x f a-t-elle un pôle ?", asym: "Quelle est l’asymptote horizontale de f ? Donne y.", vzw: "f change-t-elle de signe au pôle ?", ja: "oui", nein: "non", tipp: "Les fractions comme 3/2 ou les décimaux sont acceptés.", einsetzen: "remplacer", ergebnis: "résultat" },
    ru: { wert: "Вычисли f({x}).", steig: "Прямая проходит через {p} и {q}. Найди угловой коэффициент m.", abschn: "Прямая с наклоном m = {m} проходит через {p}. Найди b.", nst: "Найди нуль функции f.", nst2: "Найди больший нуль функции f.", mono: "График f возрастает или убывает?", steigt: "возрастает", faellt: "убывает", konst: "постоянен",
      taxi: "Такси: посадка {a} €, километр {b} €. Сколько стоит поездка на {x} км (в €)?", kerze: "Свеча высотой {a} см сгорает на {b} см в час. Через сколько часов она сгорит?",
      sx: "Найди абсциссу вершины.", sy: "Найди ординату вершины.", oeff: "Куда направлены ветви параболы?", oben: "вверх", unten: "вниз", anz: "Сколько нулей у f?", n0: "нет", n1: "ровно один", n2: "два",
      wurf: "Мяч летит по закону h(t) = {f} (h в м, t в с). Какова наибольшая высота (м)?", grad: "Какой степени f?", unend: "Куда стремится f(x) при x → +∞?", plus: "к +∞", minus: "к −∞", sym: "Какая симметрия у графика?", achs: "симметричен относительно оси y", urs: "симметричен относительно начала координат", keine: "никакой", yab: "Найди f(0).",
      pol: "При каком x у f полюс?", asym: "Какова горизонтальная асимптота f? Укажи y.", vzw: "Меняет ли f знак в полюсе?", ja: "да", nein: "нет", tipp: "Можно вводить дроби вроде 3/2 или десятичные числа.", einsetzen: "подставляем", ergebnis: "результат" },
    ar: { wert: "احسب f({x}).", steig: "مستقيم يمر بالنقطتين {p} و{q}. احسب الميل m.", abschn: "مستقيم ميله m = {m} ويمر بالنقطة {p}. احسب المقطع الصادي b.", nst: "احسب صفر الدالة f.", nst2: "احسب الصفر الأكبر للدالة f.", mono: "هل منحنى f متزايد أم متناقص؟", steigt: "متزايد", faellt: "متناقص", konst: "ثابت",
      taxi: "سيارة أجرة: {a} € أجرة بداية و{b} € لكل كم. كم تكلف رحلة {x} كم (€)؟", kerze: "شمعة طولها {a} سم وتحترق {b} سم كل ساعة. بعد كم ساعة تنتهي؟",
      sx: "أوجد إحداثي x للرأس.", sy: "أوجد إحداثي y للرأس.", oeff: "إلى أين تنفتح القطع المكافئ؟", oben: "إلى الأعلى", unten: "إلى الأسفل", anz: "كم صفرًا للدالة f؟", n0: "لا يوجد", n1: "صفر واحد", n2: "صفران",
      wurf: "تتحرك كرة وفق h(t) = {f} (h بالمتر، t بالثانية). ما أقصى ارتفاع (م)؟", grad: "ما درجة f؟", unend: "إلى أين تتجه f(x) عندما x → +∞؟", plus: "إلى +∞", minus: "إلى −∞", sym: "ما تماثل المنحنى؟", achs: "متماثل حول محور y", urs: "متماثل حول نقطة الأصل", keine: "لا شيء منهما", yab: "احسب المقطع الصادي f(0).",
      pol: "عند أي x للدالة f قطب؟", asym: "ما خط التقارب الأفقي للدالة f؟ أعطِ y.", vzw: "هل تتغير إشارة f عند القطب؟", ja: "نعم", nein: "لا", tipp: "يمكن كتابة كسور مثل 3/2 أو أعداد عشرية.", einsetzen: "التعويض", ergebnis: "الناتج" },
    ja: { wert: "f({x}) を求めよう。", steig: "直線が {p} と {q} を通る。傾き m を求めよう。", abschn: "傾き m = {m} の直線が {p} を通る。切片 b を求めよう。", nst: "f の x 軸との交点（x）を求めよう。", nst2: "f の大きいほうの x 軸との交点を求めよう。", mono: "f のグラフは増加？ 減少？", steigt: "増加", faellt: "減少", konst: "一定",
      taxi: "タクシーは初乗り {a} €、1 km ごとに {b} €。{x} km 乗ると何 €？", kerze: "{a} cm のろうそくが 1 時間に {b} cm ずつ短くなる。何時間で燃えつきる？",
      sx: "頂点の x 座標を求めよう。", sy: "頂点の y 座標を求めよう。", oeff: "放物線はどちらに開いている？", oben: "上に", unten: "下に", anz: "f と x 軸の交点はいくつ？", n0: "ない", n1: "1 つ", n2: "2 つ",
      wurf: "ボールの高さは h(t) = {f}（h は m、t は秒）。最高で何 m？", grad: "f は何次関数？", unend: "x → +∞ のとき f(x) はどうなる？", plus: "+∞ へ", minus: "−∞ へ", sym: "グラフの対称性は？", achs: "y 軸について対称", urs: "原点について対称", keine: "どちらでもない", yab: "切片 f(0) を求めよう。",
      pol: "f が極をもつ x は？", asym: "f の水平な漸近線は？ y を答えよう。", vzw: "極で f の符号は変わる？", ja: "はい", nein: "いいえ", tipp: "3/2 のような分数や小数も使えるよ。", einsetzen: "代入", ergebnis: "答え" },
    pt: { wert: "Calcule f({x}).", steig: "Uma reta passa por {p} e {q}. Calcule a inclinação m.", abschn: "Uma reta tem inclinação m = {m} e passa por {p}. Calcule o coeficiente linear b.", nst: "Calcule a raiz de f.", nst2: "Calcule a maior raiz de f.", mono: "O gráfico de f é crescente ou decrescente?", steigt: "crescente", faellt: "decrescente", konst: "constante",
      taxi: "Um táxi custa {a} € de bandeirada mais {b} € por km. Quanto custa uma corrida de {x} km (em €)?", kerze: "Uma vela tem {a} cm e diminui {b} cm por hora. Em quantas horas ela acaba?",
      sx: "Encontre a coordenada x do vértice.", sy: "Encontre a coordenada y do vértice.", oeff: "Para onde a parábola é aberta?", oben: "para cima", unten: "para baixo", anz: "Quantas raízes f tem?", n0: "nenhuma", n1: "exatamente uma", n2: "duas",
      wurf: "Uma bola segue a trajetória h(t) = {f} (h em m, t em s). Qual é a altura máxima (em m)?", grad: "Qual é o grau de f?", unend: "Para onde vai f(x) quando x → +∞?", plus: "para +∞", minus: "para −∞", sym: "Que simetria tem o gráfico?", achs: "simétrico em relação ao eixo y", urs: "simétrico em relação à origem", keine: "nenhuma", yab: "Calcule o coeficiente linear f(0).",
      pol: "Em que x f tem um polo?", asym: "Qual é a assíntota horizontal de f? Dê y.", vzw: "f muda de sinal no polo?", ja: "sim", nein: "não", tipp: "Frações como 3/2 ou decimais são aceitos.", einsetzen: "substituir", ergebnis: "resultado" },
    it: { wert: "Calcola f({x}).", steig: "Una retta passa per {p} e {q}. Calcola la pendenza m.", abschn: "Una retta ha pendenza m = {m} e passa per {p}. Calcola l’intercetta b.", nst: "Calcola lo zero di f.", nst2: "Calcola lo zero maggiore di f.", mono: "Il grafico di f cresce o decresce?", steigt: "cresce", faellt: "decresce", konst: "costante",
      taxi: "Un taxi costa {a} € di partenza e {b} € al km. Quanto costa una corsa di {x} km (in €)?", kerze: "Una candela è alta {a} cm e si accorcia di {b} cm all’ora. Dopo quante ore è consumata?",
      sx: "Trova l’ascissa del vertice.", sy: "Trova l’ordinata del vertice.", oeff: "Verso dove è aperta la parabola?", oben: "verso l’alto", unten: "verso il basso", anz: "Quanti zeri ha f?", n0: "nessuno", n1: "esattamente uno", n2: "due",
      wurf: "Una palla segue la traiettoria h(t) = {f} (h in m, t in s). Qual è l’altezza massima (in m)?", grad: "Di che grado è f?", unend: "Dove va f(x) per x → +∞?", plus: "verso +∞", minus: "verso −∞", sym: "Che simmetria ha il grafico?", achs: "simmetrico rispetto all’asse y", urs: "simmetrico rispetto all’origine", keine: "nessuna", yab: "Calcola l’intercetta f(0).",
      pol: "In quale x f ha un polo?", asym: "Qual è l’asintoto orizzontale di f? Indica y.", vzw: "f cambia segno nel polo?", ja: "sì", nein: "no", tipp: "Sono ammesse frazioni come 3/2 o decimali.", einsetzen: "sostituire", ergebnis: "risultato" }
  };
  var P = {}; Object.keys(Q).forEach(function(l){ P[l] = Object.assign({ st: ST[typ][l], a: AR[typ][l] }, Q[l]); });
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b){ var x; do { x = rnd(a, b); } while(!x); return x; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1e6) / 1e6; }
  function z(x, l){ return K.zahl(r(x), l); }
  function k(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function br(x){ for(var n = 1; n <= 12; n++){ var c = Math.round(x * n); if(Math.abs(c / n - x) < 1e-9){ var g = ggt(c, n); return (n / g === 1 ? String(c / g) : (c / g) + "/" + (n / g)).replace("-", "−"); } } return z(x, "de"); }
  var H = ["", "", "²", "³", "⁴", "⁵"];
  function poly(c, l, v){ v = v || "x"; var s = "", e = true; for(var i = c.length - 1; i >= 0; i--){ var q = c[i]; if(!q) continue; var a = Math.abs(q), zt = Number.isInteger(a) ? z(a, l) : br(a); s += (e ? (q < 0 ? "−" : "") : (q < 0 ? " − " : " + ")) + (a === 1 && i ? "" : zt) + (i ? v + H[i] : ""); e = false; } return s || "0"; }
  function wert(c, x){ return c.reduce(function(s, q, i){ return s + q * Math.pow(x, i); }, 0); }
  function pt(p, l){ return '<bdi dir="ltr">(' + z(p[0], l) + " | " + z(p[1], l) + ")</bdi>"; }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  // ---------- Generatoren je Kachel ----------
  var G = {
    linear: function(st, art){
      var A = { ein: "zahl" }, m = st === 1 ? nz(-5, 5) : wahl([nz(-9, 9) / 2, nz(-6, 6) / 3, nz(-8, 8)]), b = st === 1 ? rnd(-9, 9) : rnd(-18, 18) / 2; A.c = [b, m];
      switch(art){
        case "wert": A.x = st === 1 ? rnd(-5, 5) : rnd(-8, 8); A.lsg = r(m * A.x + b); return A;
        case "steig": { var x1 = rnd(-6, 3), x2 = x1 + (st === 1 ? 1 : rnd(1, 4)), y1 = r(m * x1 + b), y2 = r(m * x2 + b); if(st === 1){ x2 = x1 + rnd(1, 3); y2 = r(m * x2 + b); } A.p = [x1, y1]; A.q = [x2, y2]; A.lsg = m; return A; }
        case "abschn": A.p = [rnd(-5, 5), 0]; A.p[1] = r(m * A.p[0] + b); A.m = m; A.lsg = b; return A;
        case "nst": { var x0 = st === 1 ? rnd(-6, 6) : rnd(-12, 12) / 2; A.c = [r(-m * x0), m]; A.lsg = x0; return A; }
        case "mono": A.c = [b, m]; A.ein = "wahl"; A.optT = ["steigt", "faellt"]; A.lsg = m > 0 ? "0" : "1"; return A;
        default: if(st < 3 || Math.random() < 0.5){ A.ty = "taxi"; A.v = { a: wahl([3, 3.5, 4, 4.5, 5]), b: wahl([1.5, 2, 2.2, 2.5]), x: rnd(3, 25) }; A.lsg = r(A.v.a + A.v.b * A.v.x); return A; }
          A.ty = "kerze"; var bb = wahl([0.5, 1, 1.5, 2, 2.5]), hh = rnd(4, 12); A.v = { a: r(bb * hh), b: bb }; A.lsg = hh; return A;
      }
    },
    quadratisch: function(st, art){
      var A = { ein: "zahl" }, a = st === 1 ? wahl([1, -1]) : st === 2 ? wahl([1, -1, 2, -2]) : wahl([0.5, -0.5, 2, -2, 3, -3, 1]), d = rnd(-5, 5), e = rnd(-8, 8);
      if(art === "nst" || art === "anz"){ var x1 = rnd(-6, 5), x2 = x1 + rnd(1, 6); A.c = [r(a * x1 * x2), r(-a * (x1 + x2)), a]; if(art === "anz"){ var w = wahl(["n0", "n1", "n2"]); A.s = [(x1 + x2) / 2, r(wert(A.c, (x1 + x2) / 2))]; var dy = w === "n2" ? 0 : w === "n1" ? -A.s[1] : -A.s[1] + (a > 0 ? 1 : -1) * rnd(1, 5); A.c[0] = r(A.c[0] + dy); A.s[1] = r(A.s[1] + dy); A.w = w; A.ein = "wahl"; A.optT = ["n0", "n1", "n2"]; A.lsg = String(A.optT.indexOf(w)); return A; }
        A.x1 = x1; A.x2 = x2; A.lsg = x2; return A; }
      A.s = [d, e]; A.c = [r(a * d * d + e), r(-2 * a * d), a]; A.sf = st === 1;
      switch(art){
        case "wert": A.x = rnd(-4, 4); A.lsg = r(a * Math.pow(A.x - d, 2) + e); return A;
        case "sx": A.lsg = d; return A;
        case "sy": if(st === 3 && Math.random() < 0.5){ A.wurf = true; var aa = wahl([-5, -4.9]), t0 = wahl([1, 1.5, 2]), hm = rnd(6, 30); A.c = [r(hm + aa * t0 * t0), r(-2 * aa * t0), aa]; A.s = [t0, hm]; A.lsg = hm; return A; } A.lsg = e; return A;
        default: A.ein = "wahl"; A.optT = ["oben", "unten"]; A.lsg = a > 0 ? "0" : "1"; return A;
      }
    },
    polynom: function(st, art){
      var A = { ein: "zahl" }, n = st === 1 ? rnd(2, 3) : rnd(3, 4), c = [];
      for(var i = 0; i <= n; i++) c.push(rnd(-5, 5)); c[n] = nz(-3, 3); A.c = c;
      switch(art){
        case "wert": A.x = rnd(-3, 3); A.lsg = wert(c, A.x); return A;
        case "grad": if(st === 3){ var f1 = rnd(1, 3), f2 = rnd(1, 2); A.fakt = [nz(-3, 3), f1, f2]; A.lsg = f1 + f2 + 1; return A; } A.lsg = n; return A;
        case "unend": A.ein = "wahl"; A.optT = ["plus", "minus"]; A.lsg = c[n] > 0 ? "0" : "1"; return A;
        case "sym": { var w = wahl(["achs", "urs", "keine"]); c = [0, 0, 0, 0, 0]; if(w === "achs"){ c[4] = nz(-3, 3); c[2] = rnd(-5, 5); c[0] = rnd(-6, 6); } else if(w === "urs"){ c[3] = nz(-3, 3); c[1] = nz(-6, 6); } else { c[3] = nz(-3, 3); c[2] = nz(-4, 4); c[0] = rnd(-5, 5); } while(c.length > 1 && !c[c.length - 1]) c.pop(); A.c = c; A.w = w; A.ein = "wahl"; A.optT = ["achs", "urs", "keine"]; A.lsg = String(A.optT.indexOf(w)); return A; }
        case "nst": { var N = []; while(N.length < (st === 1 ? 2 : 3)){ var q = rnd(-5, 5); if(N.indexOf(q) < 0) N.push(q); } N.sort(function(a, b){ return a - b; }); A.N = N; A.lf = st === 1 ? 1 : nz(-2, 2); A.lsg = N[N.length - 1]; return A; }
        default: A.lsg = c[0]; return A;
      }
    },
    rational: function(st, art){
      var A = { ein: "zahl" }, p = nz(-5, 5), a, b, q, cc = 1, d;
      if(st === 1){ a = nz(-6, 6); q = rnd(-4, 4); A.f = { t: 1, a: a, p: p, q: q }; }
      else if(st === 2){ a = nz(-4, 4); b = rnd(-8, 8); while(a * p + b === 0) b++; A.f = { t: 2, a: a, b: b, p: p }; }
      else { a = nz(-6, 6); b = rnd(-8, 8); cc = wahl([2, 3, -2]); d = nz(-8, 8); while(d % cc === 0 || a * (-d / cc) + b === 0){ d = nz(-8, 8); } A.f = { t: 3, a: a, b: b, c: cc, d: d }; }
      var F = A.f, wf = function(x){ return F.t === 1 ? F.a / (x - F.p) + F.q : F.t === 2 ? (F.a * x + F.b) / (x - F.p) : (F.a * x + F.b) / (F.c * x + F.d); }, pol = F.t === 3 ? -F.d / F.c : F.p;
      A.pol = pol;
      switch(art){
        case "wert": do { A.x = rnd(-5, 5); } while(A.x === pol); A.lsg = r(wf(A.x)); A.tol = 0.006; return A;
        case "pol": A.lsg = r(pol); return A;
        case "asym": A.lsg = F.t === 1 ? F.q : F.t === 2 ? F.a : r(F.a / F.c); return A;
        case "nst": if(F.t === 1 && !F.q){ F.q = nz(-4, 4); } A.lsg = r(F.t === 1 ? F.p - F.a / F.q : -F.b / F.a); A.tol = 0.006; return A;
        case "yab": if(pol === 0) return G.rational(st, art); A.lsg = r(wf(0)); A.tol = 0.006; return A;
        default: if(Math.random() < 0.4 && st > 1){ A.f = { t: 4, p: p, a: nz(-5, 5), q: rnd(-3, 3) }; A.ja = false; } else A.ja = true; A.ein = "wahl"; A.optT = ["ja", "nein"]; A.lsg = A.ja ? "0" : "1"; return A;
      }
    }
  };
  function fT(A, l){
    if(typ === "rational"){ var F = A.f, p = function(x){ return x < 0 ? "x + " + z(-x, l) : "x − " + z(x, l); };
      if(F.t === 1) return "f(x) = " + z(F.a, l) + "/(" + p(F.p) + ")" + (F.q ? (F.q < 0 ? " − " : " + ") + z(Math.abs(F.q), l) : "");
      if(F.t === 2) return "f(x) = (" + poly([F.b, F.a], l) + ")/(" + p(F.p) + ")";
      if(F.t === 4) return "f(x) = " + z(F.a, l) + "/(" + p(F.p) + ")²" + (F.q ? (F.q < 0 ? " − " : " + ") + z(Math.abs(F.q), l) : "");
      return "f(x) = (" + poly([F.b, F.a], l) + ")/(" + poly([F.d, F.c], l) + ")"; }
    if(typ === "quadratisch" && A.sf && A.s){ var a = A.c[2], d = A.s[0], e = A.s[1]; return "f(x) = " + (a === 1 ? "" : a === -1 ? "−" : z(a, l)) + (d ? "(x " + (d > 0 ? "− " + z(d, l) : "+ " + z(-d, l)) + ")²" : "x²") + (e ? (e > 0 ? " + " : " − ") + z(Math.abs(e), l) : ""); }
    if(typ === "polynom" && A.fakt) return "f(x) = " + z(A.fakt[0], l) + "x" + (A.fakt[1] > 1 ? H[A.fakt[1]] : "") + "(x − 1)" + (A.fakt[2] > 1 ? H[A.fakt[2]] : "");
    if(typ === "polynom" && A.N) return "f(x) = " + (A.lf === 1 ? "" : A.lf === -1 ? "−" : z(A.lf, l)) + A.N.map(function(n){ return n ? "(x " + (n > 0 ? "− " + n : "+ " + (-n)) + ")" : "x"; }).join("");
    return "f(x) = " + poly(A.c, l);
  }
  function gen(st, art){ var A = G[typ](st, art); if(A.ein === "zahl" && Math.abs(A.lsg * 100 - Math.round(A.lsg * 100)) > 1e-6){ A.tol = 0.006; A.stellen = 2; A.lsg = r(A.lsg); } return A; }   // Drittel usw.: gerundete Dezimalzahl oder Bruch
  var TX = { linear: ["wert", "steig", "abschn", "nst", "mono", "text"], quadratisch: ["wert", "sx", "sy", "nst", "oeff", "anz"], polynom: ["wert", "grad", "unend", "sym", "nst", "yab"], rational: ["wert", "pol", "asym", "nst", "yab", "vzw"] };
  function frage(A, l){
    var tp = A.ein === "zahl" && A.st > 1 ? '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>" : "";
    switch(A.art){
      case "wert": return "<p>" + E(T("wert", { x: z(A.x, l) }, l)) + "</p>" + g(fT(A, l)) + tp;
      case "steig": return "<p>" + T("steig", { p: pt(A.p, l), q: pt(A.q, l) }, l).replace(/<(?!\/?bdi)/g, "&lt;") + "</p>" + tp;
      case "abschn": return "<p>" + T("abschn", { m: z(A.m, l), p: pt(A.p, l) }, l).replace(/<(?!\/?bdi)/g, "&lt;") + "</p>" + tp;
      case "nst": return "<p>" + E(T(typ === "linear" || typ === "rational" ? "nst" : "nst2", null, l)) + "</p>" + g(fT(A, l)) + tp;
      case "mono": return "<p>" + E(T("mono", null, l)) + "</p>" + g(fT(A, l));
      case "text": return "<p>" + E(T(A.ty, { a: z(A.v.a, l), b: z(A.v.b, l), x: A.v.x }, l)) + "</p>";
      case "sx": return "<p>" + E(T("sx", null, l)) + "</p>" + g(fT(A, l)) + tp;
      case "sy": return A.wurf ? "<p>" + E(T("wurf", { f: poly(A.c, l, "t") }, l)) + "</p>" : "<p>" + E(T("sy", null, l)) + "</p>" + g(fT(A, l)) + tp;
      case "oeff": return "<p>" + E(T("oeff", null, l)) + "</p>" + g(fT(A, l));
      case "anz": return "<p>" + E(T("anz", null, l)) + "</p>" + g(fT(A, l));
      case "grad": return "<p>" + E(T("grad", null, l)) + "</p>" + g(fT(A, l));
      case "unend": return "<p>" + E(T("unend", null, l)) + "</p>" + g(fT(A, l));
      case "sym": return "<p>" + E(T("sym", null, l)) + "</p>" + g(fT(A, l));
      case "yab": return "<p>" + E(T("yab", null, l)) + "</p>" + g(fT(A, l)) + tp;
      case "pol": return "<p>" + E(T("pol", null, l)) + "</p>" + g(fT(A, l)) + tp;
      case "asym": return "<p>" + E(T("asym", null, l)) + "</p>" + g(fT(A, l)) + tp;
      default: return "<p>" + E(T("vzw", null, l)) + "</p>" + g(fT(A, l));
    }
  }
  function weg(A, l){
    var Z = K.zeile, B = function(x){ return "<b>" + (Number.isInteger(r(x)) || br(x).indexOf("/") < 0 ? z(x, l) : br(x) + " = " + z(x, l)) + "</b>"; };
    switch(A.art){
      case "wert": return Z(T("einsetzen", null, l), "f(" + z(A.x, l) + ") = " + B(A.lsg));
      case "steig": return Z("m = (y₂ − y₁) : (x₂ − x₁)", "(" + z(A.q[1], l) + " − " + k(A.p[1], l) + ") : (" + z(A.q[0], l) + " − " + k(A.p[0], l) + ") = " + B(A.lsg));
      case "abschn": return Z("b = y − m · x", z(A.p[1], l) + " − " + k(A.m, l) + " · " + k(A.p[0], l) + " = " + B(A.lsg));
      case "nst": if(typ === "linear") return Z("f(x) = 0", "x = −b : m = " + B(A.lsg)); if(typ === "quadratisch") return Z("x₁, x₂", z(A.x1, l) + "; " + B(A.x2)); if(typ === "polynom") return Z("x", A.N.join("; ") + " → " + B(A.lsg)); return Z("f(x) = 0", B(A.lsg));
      case "mono": return Z("m", z(A.c[1], l) + (A.c[1] > 0 ? " > 0" : " < 0") + " → <b>" + E(T(A.c[1] > 0 ? "steigt" : "faellt", null, l)) + "</b>");
      case "text": return A.ty === "taxi" ? Z("f(x) = " + z(A.v.a, l) + " + " + z(A.v.b, l) + "x", "f(" + A.v.x + ") = " + B(A.lsg)) : Z(z(A.v.a, l) + " − " + z(A.v.b, l) + "x = 0", "x = " + B(A.lsg));
      case "sx": case "sy": return (A.sf ? "" : Z("xₛ = −b : (2a)", "−(" + z(A.c[1], l) + ") : (2 · " + k(A.c[2], l) + ") = " + z(A.s[0], l))) + Z("S", pt(A.s, l)) + Z("", B(A.lsg));
      case "oeff": return Z("a", z(A.c[2], l) + (A.c[2] > 0 ? " > 0" : " < 0") + " → <b>" + E(T(A.c[2] > 0 ? "oben" : "unten", null, l)) + "</b>");
      case "anz": return Z("S", pt(A.s, l)) + Z("", "<b>" + E(T(A.w, null, l)) + "</b>");
      case "grad": return Z("", B(A.lsg));
      case "unend": { var c = A.c, n = c.length - 1; return Z("", z(c[n], l) + "x" + H[n] + " → <b>" + E(T(c[n] > 0 ? "plus" : "minus", null, l)) + "</b>"); }
      case "sym": return Z("", "<b>" + E(T(A.w, null, l)) + "</b>");
      case "yab": return Z("f(0)", B(A.lsg));
      case "pol": return Z("Nenner = 0", "x = " + B(A.lsg));
      case "asym": return Z("x → ±∞", "y = " + B(A.lsg));
      default: return Z("", "<b>" + E(T(A.ja ? "ja" : "nein", null, l)) + "</b>");
    }
  }
  function hinweise(A, l){ var m = /class="mk-wl">([^<]+)</.exec(weg(A, l)); return [m && m[1] ? m[1] : T("tipp", null, l)]; }
  var THEMA = { linear: "lineare-funktionen", quadratisch: "quadratische-funktionen", polynom: "ganzrationale-funktionen", rational: "gebrochen-rationale-funktionen" };
  K.einfach({ id: "fkK", vor: "#ueben", verstecke: "#ueben", folge: "#ueben", typ: "math.funktion." + typ + ".mix", alt: ["math.funktion." + typ], topics: [THEMA[typ]], P: P, arten: TX[typ], gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    antwortText: function(A, l){ return A.ein === "zahl" ? (br(A.lsg).indexOf("/") >= 0 ? br(A.lsg) + " = " + z(A.lsg, l) : z(A.lsg, l)) : ""; } });
})();
