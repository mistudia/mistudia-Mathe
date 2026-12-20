// graphen/karte.js – 20.12.2026: Geraden in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Geraden ablesen (ganze Steigung) · 2 Geraden ablesen (Bruch-Steigung) · 3 Rechnen ohne Graph
// Arten:  Steigung · y-Achsenabschnitt · Funktionswert · Nullstelle · Punktprobe · Gleichung
// Das bisherige Ablesen von Parabeln und Polynomen (math.graphen) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Geraden ablesen", "Geraden mit Bruch-Steigung", "Rechnen ohne Graph"], a: ["Steigung", "y-Achsenabschnitt", "Funktionswert", "Nullstelle", "Punktprobe", "Gleichung"], klass: "Parabeln & Polynome ablesen", ja: "Ja", nein: "Nein",
      g_steig: "Lies die Steigung m der Geraden ab.", g_yab: "Lies den y-Achsenabschnitt b ab.", g_fw: "Lies am Graphen ab:", g_nst: "Lies die Nullstelle ab (wo schneidet die Gerade die x-Achse?).", g_punkt: "Liegt der Punkt {p} auf der Geraden?", g_gl: "Gib die Funktionsgleichung der Geraden an (z. B. y = 2x + 1).",
      r_steig: "Eine Gerade geht durch {a} und {b}. Berechne die Steigung m.", r_yab: "Eine Gerade hat die Steigung m = {m} und geht durch {p}. Berechne den y-Achsenabschnitt b.", r_fw: "Berechne den Funktionswert:", r_nst: "Berechne die Nullstelle von", r_punkt: "Liegt der Punkt {p} auf dem Graphen von", r_gl: "Eine Gerade geht durch {a} und {b}. Bestimme die Funktionsgleichung.",
      yAchse: "Schnittpunkt mit der y-Achse", xAchse: "Schnittpunkt mit der x-Achse", dreieck: "Steigungsdreieck", ablesen: "am Graphen", liegt: "{p} liegt auf der Geraden.", liegtNicht: "{p} liegt nicht auf der Geraden.", einsetzen: "einsetzen",
      h_steig: "m = Δy : Δx – wie weit geht es nach oben (oder unten), wenn du nach rechts gehst?", h_yab: "b ist der y-Wert an der Stelle x = 0.", h_fw: "Setze x = {x} ein.", h_nst: "Setze f(x) = 0 und löse nach x auf.", h_nstG: "Gesucht ist der x-Wert, bei dem die Gerade die x-Achse schneidet.", h_punkt: "Setze die x-Koordinate ein und vergleiche mit der y-Koordinate.", h_gl: "Bestimme erst m, dann b: y = m·x + b.", h_yab3: "Setze P in y = m·x + b ein und löse nach b auf.",
      formGl: "Bitte gib eine Gleichung ein, z. B. y = 2x + 1.", mStimmt: "Die Steigung stimmt – prüfe noch b.", bStimmt: "b stimmt – prüfe noch die Steigung.", tippBr: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt." },
    en: { st: ["Reading lines", "Lines with fraction slopes", "Calculating without a graph"], a: ["Slope", "y-intercept", "Function value", "Zero", "Point test", "Equation"], klass: "Reading parabolas & polynomials", ja: "Yes", nein: "No",
      g_steig: "Read off the slope m of the line.", g_yab: "Read off the y-intercept b.", g_fw: "Read off the graph:", g_nst: "Read off the zero (where does the line cross the x-axis?).", g_punkt: "Does the point {p} lie on the line?", g_gl: "Write down the equation of the line (e.g. y = 2x + 1).",
      r_steig: "A line passes through {a} and {b}. Calculate the slope m.", r_yab: "A line has slope m = {m} and passes through {p}. Calculate the y-intercept b.", r_fw: "Calculate the function value:", r_nst: "Calculate the zero of", r_punkt: "Does the point {p} lie on the graph of", r_gl: "A line passes through {a} and {b}. Find its equation.",
      yAchse: "intersection with the y-axis", xAchse: "intersection with the x-axis", dreieck: "slope triangle", ablesen: "on the graph", liegt: "{p} lies on the line.", liegtNicht: "{p} does not lie on the line.", einsetzen: "substitute",
      h_steig: "m = Δy : Δx – how far up (or down) does it go when you move to the right?", h_yab: "b is the y-value at x = 0.", h_fw: "Substitute x = {x}.", h_nst: "Set f(x) = 0 and solve for x.", h_nstG: "You are looking for the x-value where the line crosses the x-axis.", h_punkt: "Substitute the x-coordinate and compare with the y-coordinate.", h_gl: "Find m first, then b: y = m·x + b.", h_yab3: "Substitute P into y = m·x + b and solve for b.",
      formGl: "Please enter an equation, e.g. y = 2x + 1.", mStimmt: "The slope is right – now check b.", bStimmt: "b is right – now check the slope.", tippBr: "Fractions like 3/2 or decimals are allowed." },
    es: { st: ["Leer rectas", "Rectas con pendiente fraccionaria", "Calcular sin gráfica"], a: ["Pendiente", "Ordenada en el origen", "Valor de la función", "Raíz", "¿Está el punto?", "Ecuación"], klass: "Leer parábolas y polinomios", ja: "Sí", nein: "No",
      g_steig: "Lee la pendiente m de la recta.", g_yab: "Lee la ordenada en el origen b.", g_fw: "Lee en la gráfica:", g_nst: "Lee la raíz (¿dónde corta la recta al eje x?).", g_punkt: "¿Está el punto {p} sobre la recta?", g_gl: "Escribe la ecuación de la recta (p. ej. y = 2x + 1).",
      r_steig: "Una recta pasa por {a} y {b}. Calcula la pendiente m.", r_yab: "Una recta tiene pendiente m = {m} y pasa por {p}. Calcula la ordenada en el origen b.", r_fw: "Calcula el valor de la función:", r_nst: "Calcula la raíz de", r_punkt: "¿Está el punto {p} sobre la gráfica de", r_gl: "Una recta pasa por {a} y {b}. Halla su ecuación.",
      yAchse: "corte con el eje y", xAchse: "corte con el eje x", dreieck: "triángulo de pendiente", ablesen: "en la gráfica", liegt: "{p} está sobre la recta.", liegtNicht: "{p} no está sobre la recta.", einsetzen: "sustituir",
      h_steig: "m = Δy : Δx – ¿cuánto sube (o baja) al avanzar hacia la derecha?", h_yab: "b es el valor de y en x = 0.", h_fw: "Sustituye x = {x}.", h_nst: "Pon f(x) = 0 y despeja x.", h_nstG: "Buscas el valor de x donde la recta corta al eje x.", h_punkt: "Sustituye la coordenada x y compara con la coordenada y.", h_gl: "Halla primero m y luego b: y = m·x + b.", h_yab3: "Sustituye P en y = m·x + b y despeja b.",
      formGl: "Escribe una ecuación, p. ej. y = 2x + 1.", mStimmt: "La pendiente está bien; revisa b.", bStimmt: "b está bien; revisa la pendiente.", tippBr: "Se permiten fracciones como 3/2 o decimales." },
    zh: { st: ["读直线", "分数斜率的直线", "不用图像计算"], a: ["斜率", "y轴截距", "函数值", "零点", "点是否在线上", "方程"], klass: "读抛物线和多项式", ja: "是", nein: "不是",
      g_steig: "读出直线的斜率 m。", g_yab: "读出 y 轴截距 b。", g_fw: "从图像上读出：", g_nst: "读出零点（直线与 x 轴的交点在哪里？）。", g_punkt: "点 {p} 在直线上吗？", g_gl: "写出直线的函数方程（例如 y = 2x + 1）。",
      r_steig: "一条直线经过 {a} 和 {b}。求斜率 m。", r_yab: "一条直线的斜率 m = {m}，经过 {p}。求 y 轴截距 b。", r_fw: "计算函数值：", r_nst: "求下面函数的零点：", r_punkt: "点 {p} 在下面函数的图像上吗？", r_gl: "一条直线经过 {a} 和 {b}。求它的方程。",
      yAchse: "与 y 轴的交点", xAchse: "与 x 轴的交点", dreieck: "斜率三角形", ablesen: "从图像上", liegt: "{p} 在直线上。", liegtNicht: "{p} 不在直线上。", einsetzen: "代入",
      h_steig: "m = Δy : Δx——向右走时，向上（或向下）走多少？", h_yab: "b 是 x = 0 时的 y 值。", h_fw: "代入 x = {x}。", h_nst: "令 f(x) = 0，解出 x。", h_nstG: "要找的是直线与 x 轴相交处的 x 值。", h_punkt: "代入 x 坐标，和 y 坐标比较。", h_gl: "先求 m，再求 b：y = m·x + b。", h_yab3: "把 P 代入 y = m·x + b，解出 b。",
      formGl: "请输入一个方程，例如 y = 2x + 1。", mStimmt: "斜率对了——再检查 b。", bStimmt: "b 对了——再检查斜率。", tippBr: "可以输入 3/2 这样的分数或小数。" },
    fr: { st: ["Lire des droites", "Droites à pente fractionnaire", "Calculer sans graphique"], a: ["Pente", "Ordonnée à l’origine", "Image", "Zéro", "Point sur la droite ?", "Équation"], klass: "Lire paraboles et polynômes", ja: "Oui", nein: "Non",
      g_steig: "Lis la pente m de la droite.", g_yab: "Lis l’ordonnée à l’origine b.", g_fw: "Lis sur le graphique :", g_nst: "Lis le zéro (où la droite coupe-t-elle l’axe des x ?).", g_punkt: "Le point {p} est-il sur la droite ?", g_gl: "Donne l’équation de la droite (p. ex. y = 2x + 1).",
      r_steig: "Une droite passe par {a} et {b}. Calcule la pente m.", r_yab: "Une droite a pour pente m = {m} et passe par {p}. Calcule l’ordonnée à l’origine b.", r_fw: "Calcule l’image :", r_nst: "Calcule le zéro de", r_punkt: "Le point {p} est-il sur le graphique de", r_gl: "Une droite passe par {a} et {b}. Trouve son équation.",
      yAchse: "intersection avec l’axe des y", xAchse: "intersection avec l’axe des x", dreieck: "triangle de pente", ablesen: "sur le graphique", liegt: "{p} est sur la droite.", liegtNicht: "{p} n’est pas sur la droite.", einsetzen: "remplacer",
      h_steig: "m = Δy : Δx – de combien monte-t-on (ou descend-on) en allant vers la droite ?", h_yab: "b est la valeur de y pour x = 0.", h_fw: "Remplace x par {x}.", h_nst: "Pose f(x) = 0 et résous en x.", h_nstG: "On cherche la valeur de x où la droite coupe l’axe des x.", h_punkt: "Remplace la coordonnée x et compare avec la coordonnée y.", h_gl: "Trouve d’abord m, puis b : y = m·x + b.", h_yab3: "Remplace P dans y = m·x + b et résous en b.",
      formGl: "Écris une équation, p. ex. y = 2x + 1.", mStimmt: "La pente est juste – vérifie encore b.", bStimmt: "b est juste – vérifie encore la pente.", tippBr: "Les fractions comme 3/2 ou les décimaux sont acceptés." },
    ru: { st: ["Читаем прямые", "Прямые с дробным угловым коэффициентом", "Считаем без графика"], a: ["Угловой коэффициент", "Отрезок на оси y", "Значение функции", "Нуль", "Лежит ли точка?", "Уравнение"], klass: "Читаем параболы и многочлены", ja: "Да", nein: "Нет",
      g_steig: "Определи по графику угловой коэффициент m.", g_yab: "Определи по графику b – точку пересечения с осью y.", g_fw: "Определи по графику:", g_nst: "Определи нуль (где прямая пересекает ось x?).", g_punkt: "Лежит ли точка {p} на прямой?", g_gl: "Запиши уравнение прямой (например, y = 2x + 1).",
      r_steig: "Прямая проходит через {a} и {b}. Вычисли угловой коэффициент m.", r_yab: "Прямая имеет угловой коэффициент m = {m} и проходит через {p}. Вычисли b.", r_fw: "Вычисли значение функции:", r_nst: "Найди нуль функции", r_punkt: "Лежит ли точка {p} на графике функции", r_gl: "Прямая проходит через {a} и {b}. Найди её уравнение.",
      yAchse: "пересечение с осью y", xAchse: "пересечение с осью x", dreieck: "треугольник наклона", ablesen: "по графику", liegt: "{p} лежит на прямой.", liegtNicht: "{p} не лежит на прямой.", einsetzen: "подставляем",
      h_steig: "m = Δy : Δx – насколько прямая поднимается (или опускается), если идти вправо?", h_yab: "b – это значение y при x = 0.", h_fw: "Подставь x = {x}.", h_nst: "Приравняй f(x) = 0 и найди x.", h_nstG: "Ищем x, при котором прямая пересекает ось x.", h_punkt: "Подставь координату x и сравни с координатой y.", h_gl: "Сначала найди m, потом b: y = m·x + b.", h_yab3: "Подставь P в y = m·x + b и найди b.",
      formGl: "Введи уравнение, например y = 2x + 1.", mStimmt: "Коэффициент m верный – проверь ещё b.", bStimmt: "b верно – проверь ещё m.", tippBr: "Можно вводить дроби вроде 3/2 или десятичные числа." },
    ar: { st: ["قراءة المستقيمات", "مستقيمات بميل كسري", "الحساب بدون رسم"], a: ["الميل", "المقطع الصادي", "قيمة الدالة", "الصفر", "هل النقطة على المستقيم؟", "المعادلة"], klass: "قراءة القطوع المكافئة وكثيرات الحدود", ja: "نعم", nein: "لا",
      g_steig: "اقرأ ميل المستقيم m.", g_yab: "اقرأ المقطع الصادي b.", g_fw: "اقرأ من الرسم:", g_nst: "اقرأ الصفر (أين يقطع المستقيم محور x؟).", g_punkt: "هل النقطة {p} على المستقيم؟", g_gl: "اكتب معادلة المستقيم (مثلًا y = 2x + 1).",
      r_steig: "يمر مستقيم بالنقطتين {a} و{b}. احسب الميل m.", r_yab: "مستقيم ميله m = {m} ويمر بالنقطة {p}. احسب المقطع الصادي b.", r_fw: "احسب قيمة الدالة:", r_nst: "احسب صفر الدالة", r_punkt: "هل النقطة {p} على منحنى الدالة", r_gl: "يمر مستقيم بالنقطتين {a} و{b}. أوجد معادلته.",
      yAchse: "التقاطع مع محور y", xAchse: "التقاطع مع محور x", dreieck: "مثلث الميل", ablesen: "من الرسم", liegt: "{p} تقع على المستقيم.", liegtNicht: "{p} لا تقع على المستقيم.", einsetzen: "نعوّض",
      h_steig: "m = Δy : Δx – كم يصعد (أو ينزل) المستقيم عندما تتحرك إلى اليمين؟", h_yab: "b هي قيمة y عند x = 0.", h_fw: "عوّض x = {x}.", h_nst: "ضع f(x) = 0 وحلّ لإيجاد x.", h_nstG: "المطلوب قيمة x التي يقطع عندها المستقيم محور x.", h_punkt: "عوّض الإحداثي x وقارن بالإحداثي y.", h_gl: "أوجد m أولًا ثم b: y = m·x + b.", h_yab3: "عوّض P في y = m·x + b وحلّ لإيجاد b.",
      formGl: "اكتب معادلة، مثلًا y = 2x + 1.", mStimmt: "الميل صحيح – تحقّق من b.", bStimmt: "b صحيحة – تحقّق من الميل.", tippBr: "يمكنك كتابة كسور مثل 3/2 أو أعداد عشرية." },
    ja: { st: ["直線を読みとる", "分数の傾きの直線", "グラフなしで計算"], a: ["傾き", "切片", "関数の値", "x軸との交点", "点は直線上？", "式"], klass: "放物線と多項式を読みとる", ja: "はい", nein: "いいえ",
      g_steig: "直線の傾き m を読みとろう。", g_yab: "切片 b を読みとろう。", g_fw: "グラフから読みとろう：", g_nst: "直線が x 軸と交わる点の x を読みとろう。", g_punkt: "点 {p} は直線上にある？", g_gl: "直線の式を書こう（例：y = 2x + 1）。",
      r_steig: "直線が {a} と {b} を通る。傾き m を求めよう。", r_yab: "傾き m = {m} の直線が {p} を通る。切片 b を求めよう。", r_fw: "関数の値を求めよう：", r_nst: "次の関数で y = 0 となる x を求めよう：", r_punkt: "点 {p} は次の関数のグラフ上にある？", r_gl: "直線が {a} と {b} を通る。式を求めよう。",
      yAchse: "y軸との交点", xAchse: "x軸との交点", dreieck: "傾きの三角形", ablesen: "グラフから", liegt: "{p} は直線上にある。", liegtNicht: "{p} は直線上にない。", einsetzen: "代入",
      h_steig: "m = Δy ÷ Δx――右へ進むと、上（または下）にどれだけ進む？", h_yab: "b は x = 0 のときの y の値。", h_fw: "x = {x} を代入しよう。", h_nst: "f(x) = 0 として x を求めよう。", h_nstG: "直線が x 軸と交わるところの x の値をさがそう。", h_punkt: "x 座標を代入して、y 座標とくらべよう。", h_gl: "まず m、次に b：y = m·x + b。", h_yab3: "P を y = m·x + b に代入して b を求めよう。",
      formGl: "y = 2x + 1 のように式を入力してね。", mStimmt: "傾きは合っているよ。b をもう一度見よう。", bStimmt: "b は合っているよ。傾きをもう一度見よう。", tippBr: "3/2 のような分数や小数も使えるよ。" },
    pt: { st: ["Ler retas", "Retas com inclinação fracionária", "Calcular sem gráfico"], a: ["Inclinação", "Coeficiente linear", "Valor da função", "Raiz", "O ponto está na reta?", "Equação"], klass: "Ler parábolas e polinômios", ja: "Sim", nein: "Não",
      g_steig: "Leia a inclinação m da reta.", g_yab: "Leia o coeficiente linear b.", g_fw: "Leia no gráfico:", g_nst: "Leia a raiz (onde a reta corta o eixo x?).", g_punkt: "O ponto {p} está na reta?", g_gl: "Escreva a equação da reta (por exemplo, y = 2x + 1).",
      r_steig: "Uma reta passa por {a} e {b}. Calcule a inclinação m.", r_yab: "Uma reta tem inclinação m = {m} e passa por {p}. Calcule o coeficiente linear b.", r_fw: "Calcule o valor da função:", r_nst: "Calcule a raiz de", r_punkt: "O ponto {p} está no gráfico de", r_gl: "Uma reta passa por {a} e {b}. Encontre a equação dela.",
      yAchse: "interseção com o eixo y", xAchse: "interseção com o eixo x", dreieck: "triângulo de inclinação", ablesen: "no gráfico", liegt: "{p} está na reta.", liegtNicht: "{p} não está na reta.", einsetzen: "substituir",
      h_steig: "m = Δy : Δx – quanto sobe (ou desce) quando você vai para a direita?", h_yab: "b é o valor de y em x = 0.", h_fw: "Substitua x = {x}.", h_nst: "Faça f(x) = 0 e resolva para x.", h_nstG: "Você procura o valor de x onde a reta corta o eixo x.", h_punkt: "Substitua a coordenada x e compare com a coordenada y.", h_gl: "Encontre primeiro m, depois b: y = m·x + b.", h_yab3: "Substitua P em y = m·x + b e resolva para b.",
      formGl: "Digite uma equação, por exemplo y = 2x + 1.", mStimmt: "A inclinação está certa – confira ainda o b.", bStimmt: "O b está certo – confira ainda a inclinação.", tippBr: "Você pode usar frações como 3/2 ou decimais." },
    it: { st: ["Leggere rette", "Rette con pendenza frazionaria", "Calcolare senza grafico"], a: ["Pendenza", "Intercetta", "Valore della funzione", "Zero", "Il punto è sulla retta?", "Equazione"], klass: "Leggere parabole e polinomi", ja: "Sì", nein: "No",
      g_steig: "Leggi la pendenza m della retta.", g_yab: "Leggi l’intercetta b.", g_fw: "Leggi sul grafico:", g_nst: "Leggi lo zero (dove la retta taglia l’asse x?).", g_punkt: "Il punto {p} è sulla retta?", g_gl: "Scrivi l’equazione della retta (es. y = 2x + 1).",
      r_steig: "Una retta passa per {a} e {b}. Calcola la pendenza m.", r_yab: "Una retta ha pendenza m = {m} e passa per {p}. Calcola l’intercetta b.", r_fw: "Calcola il valore della funzione:", r_nst: "Calcola lo zero di", r_punkt: "Il punto {p} è sul grafico di", r_gl: "Una retta passa per {a} e {b}. Trova la sua equazione.",
      yAchse: "intersezione con l’asse y", xAchse: "intersezione con l’asse x", dreieck: "triangolo della pendenza", ablesen: "sul grafico", liegt: "{p} è sulla retta.", liegtNicht: "{p} non è sulla retta.", einsetzen: "sostituire",
      h_steig: "m = Δy : Δx – di quanto sale (o scende) andando verso destra?", h_yab: "b è il valore di y per x = 0.", h_fw: "Sostituisci x = {x}.", h_nst: "Poni f(x) = 0 e risolvi per x.", h_nstG: "Cerchi il valore di x in cui la retta taglia l’asse x.", h_punkt: "Sostituisci la coordinata x e confronta con la coordinata y.", h_gl: "Trova prima m, poi b: y = m·x + b.", h_yab3: "Sostituisci P in y = m·x + b e risolvi per b.",
      formGl: "Scrivi un’equazione, es. y = 2x + 1.", mStimmt: "La pendenza è giusta – controlla ancora b.", bStimmt: "b è giusto – controlla ancora la pendenza.", tippBr: "Puoi usare frazioni come 3/2 o numeri decimali." }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function alle(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  // Bruch {z, n} (gekürzt, n > 0)
  function Br(z, n){ if(n < 0){ z = -z; n = -n; } var g = ggt(z, n); return { z: z / g, n: n / g }; }
  function wert(b){ return b.z / b.n; }
  var MINUS = "−";
  function zTxt(x){ return x < 0 ? MINUS + (-x) : String(x); }
  function brHtml(b, ohneVz){ var vz = b.z < 0 && !ohneVz ? MINUS : "", z = Math.abs(b.z); return b.n === 1 ? vz + z : vz + '<span class="mk-b"><span class="mk-z">' + z + '</span><span class="mk-n">' + b.n + "</span></span>"; }
  function brTxt(b){ return b.n === 1 ? zTxt(b.z) : zTxt(b.z) + "/" + b.n; }
  // m·x + b als HTML
  function fHtml(m, b){
    var s = "";
    if(m.z === 0) s = ""; else if(m.n === 1 && Math.abs(m.z) === 1) s = (m.z < 0 ? MINUS : "") + "x"; else s = brHtml(m) + "x";
    var bw = wert(b);
    if(bw !== 0 || !s) s += s ? (bw < 0 ? " " + MINUS + " " : " + ") + brHtml(Br(Math.abs(b.z), b.n)) : brHtml(b);
    return s;
  }
  function fTxt(m, b){ var s = m.z === 0 ? "" : (m.n === 1 && Math.abs(m.z) === 1 ? (m.z < 0 ? "-" : "") + "x" : brTxt(m).replace(MINUS, "-") + "x"), bw = wert(b); if(bw !== 0 || !s) s += s ? (bw < 0 ? " - " : " + ") + brTxt(Br(Math.abs(b.z), b.n)) : brTxt(b).replace(MINUS, "-"); return "y = " + s; }
  function pkt(x, y, lang, name){ var t = lang === "de" ? "|" : lang === "fr" ? " ; " : ", "; return '<bdi dir="ltr">' + (name || "") + "(" + zTxt(x) + t + zTxt(y) + ")</bdi>"; }
  // ---------- Koordinatensystem als SVG ----------
  var U = 6, W = 300, S = (W - 24) / (2 * U), O = W / 2;
  function X(x){ return O + x * S; } function Y(y){ return O - y * S; }
  function svg(m, b, mk){
    var o = '<svg class="mk-svg grK-svg" direction="ltr" style="direction:ltr" viewBox="0 0 ' + W + " " + W + '" width="' + W + '" height="' + W + '" role="img" aria-label="y = ' + fTxt(m, b).slice(4) + '">';
    o += '<rect x="' + X(-U) + '" y="' + Y(U) + '" width="' + 2 * U * S + '" height="' + 2 * U * S + '" fill="#FFFFFF" stroke="#B0B0B8"/>';
    for(var i = -U; i <= U; i++){
      o += '<line x1="' + X(i) + '" y1="' + Y(-U) + '" x2="' + X(i) + '" y2="' + Y(U) + '" stroke="' + (i ? "#DBE4F0" : "#1A2233") + '" stroke-width="' + (i ? 1 : 1.6) + '"/>';
      o += '<line x1="' + X(-U) + '" y1="' + Y(i) + '" x2="' + X(U) + '" y2="' + Y(i) + '" stroke="' + (i ? "#DBE4F0" : "#1A2233") + '" stroke-width="' + (i ? 1 : 1.6) + '"/>';
      if(i && Math.abs(i) < U && i % 2 === 0){ o += '<text x="' + X(i) + '" y="' + (Y(0) + 13) + '" font-size="11" text-anchor="middle" fill="#33415C">' + zTxt(i) + "</text>"; o += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 4) + '" font-size="11" text-anchor="end" fill="#33415C">' + zTxt(i) + "</text>"; }
    }
    o += '<text x="' + (X(U) - 3) + '" y="' + (Y(0) - 5) + '" font-size="12" font-style="italic" text-anchor="end" fill="#1A2233">x</text><text x="' + (X(0) + 5) + '" y="' + (Y(U) + 12) + '" font-size="12" font-style="italic" fill="#1A2233">y</text>';
    var mw = wert(m), bw = wert(b), x1 = -U - 1, x2 = U + 1;
    o += '<clipPath id="grKc"><rect x="' + X(-U) + '" y="' + Y(U) + '" width="' + 2 * U * S + '" height="' + 2 * U * S + '"/></clipPath>';
    o += '<g clip-path="url(#grKc)"><line x1="' + X(x1) + '" y1="' + Y(mw * x1 + bw) + '" x2="' + X(x2) + '" y2="' + Y(mw * x2 + bw) + '" stroke="#2563EB" stroke-width="3"/>';
    (mk || []).forEach(function(k){
      if(k.d) o += '<path d="M' + X(k.x) + " " + Y(k.y) + " L" + X(k.x + k.dx) + " " + Y(k.y) + " L" + X(k.x + k.dx) + " " + Y(k.y + k.dy) + '" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="6 4"/>' +
        '<text x="' + X(k.x + k.dx / 2) + '" y="' + (Y(k.y) + (k.dy > 0 ? 15 : -6)) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#C2410C">Δx = ' + k.dx + "</text>" +
        '<text x="' + (X(k.x + k.dx) + 5) + '" y="' + Y(k.y + k.dy / 2) + '" font-size="12" font-weight="700" fill="#C2410C">Δy = ' + zTxt(k.dy) + "</text>";
      if(k.v) o += '<line x1="' + X(k.x) + '" y1="' + Y(0) + '" x2="' + X(k.x) + '" y2="' + Y(k.y) + '" stroke="#EA580C" stroke-width="2" stroke-dasharray="5 4"/><line x1="' + X(k.x) + '" y1="' + Y(k.y) + '" x2="' + X(0) + '" y2="' + Y(k.y) + '" stroke="#EA580C" stroke-width="2" stroke-dasharray="5 4"/>';
      if(k.p) o += '<circle cx="' + X(k.x) + '" cy="' + Y(k.y) + '" r="5" fill="' + (k.farbe || "#EA580C") + '" stroke="#FFFFFF" stroke-width="1.5"/>' + (k.t ? '<text x="' + (X(k.x) + 7) + '" y="' + (Y(k.y) - 7) + '" font-size="13" font-weight="700" fill="#9A3412">' + k.t + "</text>" : "");
    });
    return o + "</g></svg>";
  }
  // ---------- Generator ----------
  var ARTEN = ["steig", "yab", "fw", "nst", "punkt", "gl"];
  function steigung(st){
    if(st === 1) return Br(wahl([1, 2, 3, -1, -2, -3]), 1);
    if(st === 2) return wahl([Br(1, 2), Br(3, 2), Br(1, 3), Br(2, 3), Br(1, 4), Br(3, 4), Br(-1, 2), Br(-3, 2), Br(-1, 3), Br(-2, 3), Br(-1, 4), Br(-3, 4)]);
    return Math.random() < 0.55 ? Br(wahl([1, 2, 3, 4, 5, -1, -2, -3, -4, -5]), 1) : wahl([Br(1, 2), Br(3, 2), Br(5, 2), Br(2, 3), Br(4, 3), Br(3, 4), Br(-1, 2), Br(-3, 2), Br(-5, 2), Br(-2, 3), Br(-4, 3), Br(-3, 4)]);
  }
  // ganzzahliges x (Vielfaches des Nenners), so dass m·x + b ganz ist und im Bild liegt
  function xWahl(m, b, lim, ohneNull){ var L = []; for(var x = -lim; x <= lim; x++){ if(ohneNull && !x) continue; if(x % m.n) continue; var y = wert(m) * x + b; if(Math.abs(y) <= lim) L.push(x); } return L.length ? wahl(L) : null; }
  function gen(st, art){
    for(var n = 0; n < 200; n++){
      var m = steigung(st), A = { m: m }, b, x;
      if(st < 3){
        if(art === "nst"){ var x0s = []; for(x = -5; x <= 5; x++) if(x % m.n === 0 && Math.abs(wert(m) * x) <= 5 && x) x0s.push(x); if(!x0s.length) continue; var x0 = wahl(x0s); b = -wert(m) * x0; A.lsg = x0; }
        else b = rnd(-4, 4);
        if(st === 2 && Math.abs(b + m.z) > 5) continue;
        A.b = Br(b, 1);
        if(art === "fw"){ x = xWahl(m, b, 5, true); if(x == null) continue; A.x = x; A.lsg = wert(m) * x + b; }
        if(art === "punkt"){ x = xWahl(m, b, 5, true); if(x == null) continue; var y = wert(m) * x + b, auf = Math.random() < 0.5; if(!auf) y += wahl([-1, 1]); if(Math.abs(y) > 5){ y = wert(m) * x + b; auf = true; } A.x = x; A.y = y; A.lsg = auf ? "0" : "1"; }
        if(art === "steig") A.lsg = wert(m);
        if(art === "yab") A.lsg = b;
        if(art === "gl") A.lsg = fTxt(m, A.b);
        A.ein = art === "punkt" ? "wahl" : art === "gl" ? "text" : "zahl";
        return A;
      }
      // Stufe 3: rechnen
      b = rnd(-8, 8); A.b = Br(b, 1);
      if(art === "steig" || art === "gl"){ var xa = m.n * rnd(-3, 2), xb = xa + m.n * rnd(1, 3); if(Math.abs(xa) > 9 || Math.abs(xb) > 9) continue; A.A = [xa, wert(m) * xa + b]; A.B = [xb, wert(m) * xb + b]; if(Math.random() < 0.5){ var t = A.A; A.A = A.B; A.B = t; } A.lsg = art === "steig" ? wert(m) : fTxt(m, A.b); A.ein = art === "steig" ? "zahl" : "text"; return A; }
      if(art === "yab"){ x = m.n * rnd(-4, 4); if(!x) continue; A.P = [x, wert(m) * x + b]; A.lsg = b; A.ein = "zahl"; return A; }
      if(art === "fw"){ x = m.n * rnd(-5, 5); if(!x) x = m.n * 6; A.x = x; A.lsg = wert(m) * x + b; A.ein = "zahl"; return A; }
      if(art === "nst"){ if(!b || m.n !== 1) continue; var q = Br(-b, m.z); if([1, 2, 4, 5].indexOf(q.n) < 0) continue; A.nst = q; A.lsg = wert(q); A.ein = "zahl"; return A; }
      x = m.n * rnd(-4, 4); if(!x) continue; var y3 = wert(m) * x + b, auf3 = Math.random() < 0.5; if(!auf3) y3 += wahl([-2, -1, 1, 2]); A.x = x; A.y = y3; A.lsg = auf3 ? "0" : "1"; A.ein = "wahl"; return A;
    }
    return gen(1, art);
  }
  // ---------- Prüfen ----------
  function zahlLies(s){ s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/^[a-z]=/i, ""); var r = /^(-?\d+)\/(\d+)$/.exec(s); if(r) return +r[2] ? +r[1] / +r[2] : NaN; return MS_KARTE.lies(s); }
  function pruefe(A, ans){
    var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
    if(A.ein === "wahl") return { ok: s === A.lsg };
    if(A.ein === "zahl"){ var x = zahlLies(s); if(isNaN(x)) return { ok: false, ungueltig: "form" }; return { ok: Math.abs(x - A.lsg) < 1e-6 }; }
    var roh = s.replace(/^\s*([fg]\s*\(\s*x\s*\)|y)\s*=\s*/i, "").replace(/[−–]/g, "-").replace(/·/g, "*").replace(/½/g, "(1/2)").replace(/⅓/g, "(1/3)").replace(/⅔/g, "(2/3)").replace(/¼/g, "(1/4)").replace(/¾/g, "(3/4)").replace(/,(?=\d)/g, ".");
    var p; try { p = FK.trim(FK.parse(roh)); } catch(e){ return { ok: false, fast: alle("formGl") }; }
    if(!p || p.length > 2) return { ok: false };
    var bw = FK.wertN(p, 0), mw = FK.wertN(p, 1) - bw, mOk = Math.abs(mw - wert(A.m)) < 1e-9, bOk = Math.abs(bw - wert(A.b)) < 1e-9;
    if(mOk && bOk) return { ok: true };
    if(mOk) return { ok: false, fast: alle("mStimmt") }; if(bOk) return { ok: false, fast: alle("bStimmt") };
    return { ok: false };
  }
  // ---------- Anzeige ----------
  function fZeile(A, nach){ return '<span class="mk-ausdr" dir="ltr"><span>f(x) = ' + fHtml(A.m, A.b) + (nach || "") + "</span></span>"; }
  function frage(A, lang){
    var e = MS_KARTE.esc, t = function(k, v){ return tx(k, v, lang); }, st = A.st || 1;
    if(st < 3){
      var mk = A.art === "punkt" ? [{ p: 1, x: A.x, y: A.y, t: "P" }] : [];
      var q = A.art === "fw" ? e(t("g_fw")) + ' <bdi dir="ltr">f(' + zTxt(A.x) + ") = ?</bdi>" : A.art === "punkt" ? e(t("g_punkt", { p: "§" })).replace("§", pkt(A.x, A.y, lang, "P")) : e(t("g_" + A.art));
      return "<p>" + q + '</p><div class="mk-bild">' + svg(A.m, A.b, mk) + "</div>" + (A.art === "steig" && st === 2 ? '<p class="mk-tipp">' + e(t("tippBr")) + "</p>" : "");
    }
    var ph = function(s, v){ var r = e(s); for(var k in v) r = r.split("{" + k + "}").join(v[k]); return r; };
    switch(A.art){
      case "steig": case "gl": return "<p>" + ph(tx("r_" + A.art, null, lang), { a: pkt(A.A[0], A.A[1], lang, "A"), b: pkt(A.B[0], A.B[1], lang, "B") }) + "</p>" + (A.art === "steig" ? '<p class="mk-tipp">' + e(t("tippBr")) + "</p>" : "");
      case "yab": return "<p>" + ph(tx("r_yab", null, lang), { m: '<bdi dir="ltr">' + brHtml(A.m) + "</bdi>", p: pkt(A.P[0], A.P[1], lang, "P") }) + "</p>";
      case "fw": return "<p>" + e(t("r_fw")) + "</p><p>" + fZeile(A, ' &nbsp; &nbsp; f(' + zTxt(A.x) + ") = ?") + "</p>";
      case "nst": return "<p>" + e(t("r_nst")) + "</p><p>" + fZeile(A) + '</p><p class="mk-tipp">' + e(t("tippBr")) + "</p>";
      default: return "<p>" + ph(tx("r_punkt", null, lang), { p: pkt(A.x, A.y, lang, "P") }) + "</p><p>" + fZeile(A, "&thinsp;?") + "</p>";
    }
  }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr" dir="ltr">' + r + "</span></div>"; }
  function weg(A, lang){
    var t = function(k, v){ return tx(k, v, lang); }, mw = wert(A.m), bw = wert(A.b), o = "", st = A.st || 1;
    if(st < 3){
      var mk = [];
      if(A.art === "steig" || A.art === "gl"){ var dy = A.m.z, dx = A.m.n, x0 = 0; if(Math.abs(bw + dy) > 5) x0 = -dx; mk.push({ d: 1, x: x0, y: mw * x0 + bw, dx: dx, dy: dy }); }
      if(A.art === "yab" || A.art === "gl") mk.push({ p: 1, x: 0, y: bw });
      if(A.art === "nst") mk.push({ p: 1, x: A.lsg, y: 0 });
      if(A.art === "fw" || A.art === "punkt"){ mk.push({ v: 1, x: A.x, y: mw * A.x + bw }); mk.push({ p: 1, x: A.x, y: mw * A.x + bw }); }
      if(A.art === "punkt") mk.push({ p: 1, x: A.x, y: A.y, t: "P", farbe: A.lsg === "0" ? "#16A34A" : "#DC2626" });
      o += '<div class="mk-bild">' + svg(A.m, A.b, mk) + "</div>";
      if(A.art === "steig" || A.art === "gl") o += zeile(t("dreieck"), "m = Δy : Δx = " + zTxt(A.m.z) + " : " + A.m.n + " = <b>" + brHtml(A.m) + "</b>");
      if(A.art === "yab" || A.art === "gl") o += zeile(t("yAchse"), pkt(0, bw, lang) + " → b = <b>" + zTxt(bw) + "</b>");
      if(A.art === "gl") o += zeile("", "<b>y = " + fHtml(A.m, A.b) + "</b>");
      if(A.art === "nst") o += zeile(t("xAchse"), pkt(A.lsg, 0, lang) + " → x = <b>" + zTxt(A.lsg) + "</b>");
      if(A.art === "fw") o += zeile(t("ablesen"), "f(" + zTxt(A.x) + ") = <b>" + zTxt(A.lsg) + "</b>");
      if(A.art === "punkt") o += zeile(t("ablesen"), "f(" + zTxt(A.x) + ") = " + zTxt(mw * A.x + bw) + (A.lsg === "0" ? " = " : " ≠ ") + zTxt(A.y)) + zeile("", "<b>" + MS_KARTE.esc(t(A.lsg === "0" ? "liegt" : "liegtNicht", { p: "§" })).replace("§", pkt(A.x, A.y, lang, "P")) + "</b>");
      return o;
    }
    var k = function(v){ return v < 0 ? "(" + zTxt(v) + ")" : zTxt(v); }, mH = brHtml(A.m);
    switch(A.art){
      case "steig": case "gl": {
        var dY = A.B[1] - A.A[1], dX = A.B[0] - A.A[0];
        o += zeile("m", "(" + zTxt(A.B[1]) + " − " + k(A.A[1]) + ") : (" + zTxt(A.B[0]) + " − " + k(A.A[0]) + ") = " + zTxt(dY) + " : " + k(dX) + " = <b>" + mH + "</b>");
        if(A.art === "gl"){ o += zeile("b", zTxt(A.A[1]) + " = " + mH + " · " + k(A.A[0]) + " + b → b = <b>" + zTxt(bw) + "</b>"); o += zeile("", "<b>y = " + fHtml(A.m, A.b) + "</b>"); }
        return o;
      }
      case "yab": o += zeile(t("einsetzen"), zTxt(A.P[1]) + " = " + mH + " · " + k(A.P[0]) + " + b"); o += zeile("", zTxt(A.P[1]) + " = " + zTxt(mw * A.P[0]) + " + b → b = <b>" + zTxt(bw) + "</b>"); return o;
      case "fw": o += zeile(t("einsetzen"), "f(" + zTxt(A.x) + ") = " + mH + " · " + k(A.x) + (bw < 0 ? " − " + (-bw) : " + " + bw) + " = " + zTxt(mw * A.x) + (bw < 0 ? " − " + (-bw) : " + " + bw) + " = <b>" + zTxt(A.lsg) + "</b>"); return o;
      case "nst": o += zeile("f(x) = 0", "0 = " + fHtml(A.m, A.b)); o += zeile("", zTxt(-bw) + " = " + mH + "x → x = " + zTxt(-bw) + " : " + k(mw) + " = <b>" + brHtml(A.nst) + (A.nst.n > 1 ? " = " + MS_KARTE.zahl(A.lsg, lang) : "") + "</b>"); return o;
      default: o += zeile(t("einsetzen"), "f(" + zTxt(A.x) + ") = " + mH + " · " + k(A.x) + (bw < 0 ? " − " + (-bw) : " + " + bw) + " = " + zTxt(mw * A.x + bw) + (A.lsg === "0" ? " = " : " ≠ ") + zTxt(A.y));
        o += zeile("", "<b>" + MS_KARTE.esc(t(A.lsg === "0" ? "liegt" : "liegtNicht", { p: "§" })).replace("§", pkt(A.x, A.y, lang, "P")) + "</b>"); return o;
    }
  }
  function hinweise(A, lang){
    var t = function(k, v){ return tx(k, v, lang); }, st = A.st || 1;
    switch(A.art){
      case "steig": return [t("h_steig")];
      case "yab": return st < 3 ? [t("h_yab")] : [t("h_yab3")];
      case "fw": return st < 3 ? [t("h_fw", { x: zTxt(A.x) })] : [t("h_fw", { x: zTxt(A.x) })];
      case "nst": return st < 3 ? [t("h_nstG")] : [t("h_nst")];
      case "punkt": return [t("h_punkt")];
      default: return [t("h_gl"), t("h_steig")];
    }
  }
  function antwortText(A){ if(A.ein === "text") return fTxt(A.m, A.b); var lang = MS_KARTE.sprache(); if(A.art === "steig") return brTxt(A.m); if(A.art === "nst" && A.nst) return brTxt(A.nst); return MS_KARTE.zahl(A.lsg, lang); }
  function antwort(A){ if(A.ein === "wahl") return A.lsg; if(A.ein === "text") return fTxt(A.m, A.b); if(A.art === "steig") return brTxt(A.m).replace(MINUS, "-"); return String(A.lsg); }
  function start(){
    var tabs = document.getElementById("gTabs"); if(!window.MS_KARTE || !tabs || document.getElementById("grK")) return;
    var st0 = document.createElement("style");   // bisheriges Ablesen nur als „Klassische Übung“
    st0.textContent = "body:not(.gr-klassisch) #gTabs,body:not(.gr-klassisch) #s_ablesen,body:not(.gr-klassisch) #s_zeichnen{display:none!important}";
    document.head.appendChild(st0);
    var K = MS_KARTE.neu({ host: tabs.parentNode, vor: tabs, id: "grK", typ: "math.graphen.mix", topics: ["funktionsbegriff"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(k, i){ var o = {}; for(var l in P) o[l] = P[l].a[i]; return { k: k, n: o }; }),
      gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl") A.wahl = [alle("ja"), alle("nein")]; return A; },
      pruefe: pruefe, frage: frage, weg: weg, hinweise: hinweise, antwort: antwort, antwortText: antwortText,
      extra: { n: alle("klass"), an: function(){ document.body.classList.add("gr-klassisch"); }, aus: function(){ document.body.classList.remove("gr-klassisch"); } } });
    window.MS_GR_KARTE = K;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.graphen" && K) K.extra(true);
  }
  if(document.getElementById("gTabs")) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_GR_GEN = { gen: gen, pruefe: pruefe, weg: weg, fTxt: fTxt };
})();
