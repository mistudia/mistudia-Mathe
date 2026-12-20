// symmetrie/karte.js – 20.12.2026: Symmetrie in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Grundfiguren & Achsen · 2 Vielecke & Koordinaten · 3 Funktionen & gemischt
// Arten:  Symmetrieachsen · Drehwinkel · Punktsymmetrie · Spiegelpunkt · Funktionsgraph · Funktionswert
// Das Ergänzen im Kästchenraster bleibt in der „Klassischen Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Grundfiguren & Achsen", "Vielecke & Koordinaten", "Funktionen & gemischt"], a: ["Symmetrieachsen", "Drehwinkel", "Punktsymmetrie", "Spiegelpunkt", "Funktionsgraph", "Funktionswert"],
      quadrat: "ein Quadrat", rechteck: "ein Rechteck (kein Quadrat)", gld: "ein gleichseitiges Dreieck", gls: "ein gleichschenkliges Dreieck (nicht gleichseitig)", raute: "eine Raute (kein Quadrat)", para: "ein Parallelogramm (keine Raute, kein Rechteck)", drachen: "ein Drachenviereck (keine Raute)", trapez: "ein gleichschenkliges Trapez", neck: "ein regelmäßiges {n}-Eck",
      q_achsen: "Wie viele Symmetrieachsen hat {f}?", q_dreh: "Um welchen kleinsten Winkel (größer als 0°) kann man {f} drehen, sodass es auf sich selbst fällt?", q_punkt: "Ist {f} punktsymmetrisch?", ja: "ja", nein: "nein",
      q_sp_x: "Spiegle {p} an der Geraden x = {c}. Welche x-Koordinate hat der Bildpunkt?", q_sp_y: "Spiegle {p} an der Geraden y = {c}. Welche y-Koordinate hat der Bildpunkt?", q_sp_z: "Spiegle {p} am Punkt Z{z}. Welche x-Koordinate hat der Bildpunkt?",
      q_fkt: "Welche Symmetrie hat der Graph von f?", achs: "achsensymmetrisch zur y-Achse", urs: "punktsymmetrisch zum Ursprung", keine: "keine dieser Symmetrien",
      q_fw_a: "Der Graph von f ist achsensymmetrisch zur y-Achse und f({a}) = {v}. Berechne f({b}).", q_fw_p: "Der Graph von f ist punktsymmetrisch zum Ursprung und f({a}) = {v}. Berechne f({b}).",
      regel: "Regel", abstand: "Abstand", bild: "Bildpunkt", exp: "Exponenten", h_achsen: "Falte die Figur in Gedanken: Jede Faltlinie, bei der beide Hälften genau aufeinander liegen, ist eine Achse.", h_dreh: "Regelmäßiges n-Eck: 360° : n. Viele Vierecke: 180°.", h_punkt: "Punktsymmetrisch heißt: nach einer Drehung um 180° sieht die Figur gleich aus.", h_sp: "Der Bildpunkt hat denselben Abstand zur Spiegelachse bzw. zum Zentrum, nur auf der anderen Seite.", h_fkt: "Nur gerade Exponenten → achsensymmetrisch; nur ungerade (ohne Konstante) → punktsymmetrisch.", h_fw: "Achsensymmetrisch: f(−x) = f(x). Punktsymmetrisch: f(−x) = −f(x)." },
    en: { st: ["Basic shapes & axes", "Polygons & coordinates", "Functions & mixed"], a: ["Lines of symmetry", "Angle of rotation", "Point symmetry", "Mirror point", "Function graph", "Function value"],
      quadrat: "a square", rechteck: "a rectangle (not a square)", gld: "an equilateral triangle", gls: "an isosceles triangle (not equilateral)", raute: "a rhombus (not a square)", para: "a parallelogram (not a rhombus or rectangle)", drachen: "a kite (not a rhombus)", trapez: "an isosceles trapezoid", neck: "a regular {n}-gon",
      q_achsen: "How many lines of symmetry does {f} have?", q_dreh: "What is the smallest angle (greater than 0°) you can rotate {f} by so that it maps onto itself?", q_punkt: "Is {f} point-symmetric?", ja: "yes", nein: "no",
      q_sp_x: "Reflect {p} in the line x = {c}. What is the x-coordinate of the image?", q_sp_y: "Reflect {p} in the line y = {c}. What is the y-coordinate of the image?", q_sp_z: "Reflect {p} in the point Z{z}. What is the x-coordinate of the image?",
      q_fkt: "What symmetry does the graph of f have?", achs: "symmetric about the y-axis", urs: "symmetric about the origin", keine: "neither of these",
      q_fw_a: "The graph of f is symmetric about the y-axis and f({a}) = {v}. Calculate f({b}).", q_fw_p: "The graph of f is symmetric about the origin and f({a}) = {v}. Calculate f({b}).",
      regel: "rule", abstand: "distance", bild: "image", exp: "exponents", h_achsen: "Fold the shape in your mind: every fold where both halves match exactly is a line of symmetry.", h_dreh: "Regular n-gon: 360° ÷ n. Many quadrilaterals: 180°.", h_punkt: "Point-symmetric means the shape looks the same after a 180° turn.", h_sp: "The image is the same distance from the mirror line or centre, just on the other side.", h_fkt: "Only even exponents → symmetric about the y-axis; only odd (no constant) → symmetric about the origin.", h_fw: "y-axis symmetry: f(−x) = f(x). Origin symmetry: f(−x) = −f(x)." },
    es: { st: ["Figuras básicas y ejes", "Polígonos y coordenadas", "Funciones y mixto"], a: ["Ejes de simetría", "Ángulo de giro", "Simetría central", "Punto simétrico", "Gráfica", "Valor de la función"],
      quadrat: "un cuadrado", rechteck: "un rectángulo (no cuadrado)", gld: "un triángulo equilátero", gls: "un triángulo isósceles (no equilátero)", raute: "un rombo (no cuadrado)", para: "un paralelogramo (ni rombo ni rectángulo)", drachen: "un deltoide (no rombo)", trapez: "un trapecio isósceles", neck: "un polígono regular de {n} lados",
      q_achsen: "¿Cuántos ejes de simetría tiene {f}?", q_dreh: "¿Cuál es el menor ángulo (mayor que 0°) que hay que girar {f} para que coincida consigo mismo?", q_punkt: "¿Tiene {f} simetría central?", ja: "sí", nein: "no",
      q_sp_x: "Refleja {p} respecto a la recta x = {c}. ¿Qué coordenada x tiene la imagen?", q_sp_y: "Refleja {p} respecto a la recta y = {c}. ¿Qué coordenada y tiene la imagen?", q_sp_z: "Refleja {p} respecto al punto Z{z}. ¿Qué coordenada x tiene la imagen?",
      q_fkt: "¿Qué simetría tiene la gráfica de f?", achs: "simétrica respecto al eje y", urs: "simétrica respecto al origen", keine: "ninguna de estas",
      q_fw_a: "La gráfica de f es simétrica respecto al eje y y f({a}) = {v}. Calcula f({b}).", q_fw_p: "La gráfica de f es simétrica respecto al origen y f({a}) = {v}. Calcula f({b}).",
      regel: "regla", abstand: "distancia", bild: "imagen", exp: "exponentes", h_achsen: "Dobla la figura mentalmente: cada pliegue en que las dos mitades coinciden es un eje.", h_dreh: "Polígono regular de n lados: 360° : n. Muchos cuadriláteros: 180°.", h_punkt: "Simetría central significa que la figura se ve igual tras un giro de 180°.", h_sp: "La imagen está a la misma distancia del eje o del centro, pero al otro lado.", h_fkt: "Solo exponentes pares → simétrica respecto al eje y; solo impares (sin constante) → respecto al origen.", h_fw: "Eje y: f(−x) = f(x). Origen: f(−x) = −f(x)." },
    zh: { st: ["基本图形与对称轴", "多边形与坐标", "函数与综合"], a: ["对称轴", "旋转角", "中心对称", "对称点", "函数图像", "函数值"],
      quadrat: "正方形", rechteck: "长方形（非正方形）", gld: "等边三角形", gls: "等腰三角形（非等边）", raute: "菱形（非正方形）", para: "平行四边形（非菱形、非长方形）", drachen: "筝形（非菱形）", trapez: "等腰梯形", neck: "正 {n} 边形",
      q_achsen: "{f}有几条对称轴？", q_dreh: "{f}至少旋转多少度（大于 0°）后能与自身重合？", q_punkt: "{f}是中心对称图形吗？", ja: "是", nein: "否",
      q_sp_x: "作 {p} 关于直线 x = {c} 的对称点。对称点的横坐标是多少？", q_sp_y: "作 {p} 关于直线 y = {c} 的对称点。对称点的纵坐标是多少？", q_sp_z: "作 {p} 关于点 Z{z} 的对称点。对称点的横坐标是多少？",
      q_fkt: "f 的图像具有哪种对称性？", achs: "关于 y 轴对称", urs: "关于原点对称", keine: "都不是",
      q_fw_a: "f 的图像关于 y 轴对称，且 f({a}) = {v}。求 f({b})。", q_fw_p: "f 的图像关于原点对称，且 f({a}) = {v}。求 f({b})。",
      regel: "规则", abstand: "距离", bild: "对称点", exp: "指数", h_achsen: "想象把图形对折：两半完全重合的折痕就是对称轴。", h_dreh: "正 n 边形：360° ÷ n。许多四边形：180°。", h_punkt: "中心对称：旋转 180° 后图形不变。", h_sp: "对称点到对称轴或对称中心的距离相同，只是在另一侧。", h_fkt: "只有偶数次幂 → 关于 y 轴对称；只有奇数次幂（无常数项）→ 关于原点对称。", h_fw: "关于 y 轴：f(−x) = f(x)。关于原点：f(−x) = −f(x)。" },
    fr: { st: ["Figures de base et axes", "Polygones et coordonnées", "Fonctions et mélange"], a: ["Axes de symétrie", "Angle de rotation", "Symétrie centrale", "Point symétrique", "Courbe", "Valeur de la fonction"],
      quadrat: "un carré", rechteck: "un rectangle (pas un carré)", gld: "un triangle équilatéral", gls: "un triangle isocèle (non équilatéral)", raute: "un losange (pas un carré)", para: "un parallélogramme (ni losange ni rectangle)", drachen: "un cerf-volant (pas un losange)", trapez: "un trapèze isocèle", neck: "un polygone régulier à {n} côtés",
      q_achsen: "Combien d’axes de symétrie possède {f} ?", q_dreh: "Quel est le plus petit angle (supérieur à 0°) dont on peut tourner {f} pour qu’il se superpose à lui-même ?", q_punkt: "{f} a-t-il un centre de symétrie ?", ja: "oui", nein: "non",
      q_sp_x: "Construis le symétrique de {p} par rapport à la droite x = {c}. Quelle est son abscisse ?", q_sp_y: "Construis le symétrique de {p} par rapport à la droite y = {c}. Quelle est son ordonnée ?", q_sp_z: "Construis le symétrique de {p} par rapport au point Z{z}. Quelle est son abscisse ?",
      q_fkt: "Quelle symétrie possède la courbe de f ?", achs: "symétrique par rapport à l’axe des y", urs: "symétrique par rapport à l’origine", keine: "aucune de ces symétries",
      q_fw_a: "La courbe de f est symétrique par rapport à l’axe des y et f({a}) = {v}. Calcule f({b}).", q_fw_p: "La courbe de f est symétrique par rapport à l’origine et f({a}) = {v}. Calcule f({b}).",
      regel: "règle", abstand: "distance", bild: "image", exp: "exposants", h_achsen: "Plie la figure en pensée : chaque pli où les deux moitiés coïncident est un axe.", h_dreh: "Polygone régulier à n côtés : 360° : n. Beaucoup de quadrilatères : 180°.", h_punkt: "Symétrie centrale : la figure est identique après un demi-tour (180°).", h_sp: "L’image est à la même distance de l’axe ou du centre, mais de l’autre côté.", h_fkt: "Seulement des exposants pairs → axe des y ; seulement impairs (sans constante) → origine.", h_fw: "Axe des y : f(−x) = f(x). Origine : f(−x) = −f(x)." },
    ru: { st: ["Основные фигуры и оси", "Многоугольники и координаты", "Функции и смешанные"], a: ["Оси симметрии", "Угол поворота", "Центральная симметрия", "Симметричная точка", "График функции", "Значение функции"],
      quadrat: "квадрат", rechteck: "прямоугольник (не квадрат)", gld: "равносторонний треугольник", gls: "равнобедренный треугольник (не равносторонний)", raute: "ромб (не квадрат)", para: "параллелограмм (не ромб и не прямоугольник)", drachen: "дельтоид (не ромб)", trapez: "равнобедренная трапеция", neck: "правильный {n}-угольник",
      q_achsen: "Сколько осей симметрии у фигуры: {f}?", q_dreh: "На какой наименьший угол (больше 0°) нужно повернуть фигуру ({f}), чтобы она совместилась сама с собой?", q_punkt: "Есть ли центр симметрии у фигуры: {f}?", ja: "да", nein: "нет",
      q_sp_x: "Отрази {p} относительно прямой x = {c}. Какая абсцисса у образа?", q_sp_y: "Отрази {p} относительно прямой y = {c}. Какая ордината у образа?", q_sp_z: "Отрази {p} относительно точки Z{z}. Какая абсцисса у образа?",
      q_fkt: "Какой симметрией обладает график f?", achs: "симметричен относительно оси y", urs: "симметричен относительно начала координат", keine: "ни одной из этих",
      q_fw_a: "График f симметричен относительно оси y и f({a}) = {v}. Найди f({b}).", q_fw_p: "График f симметричен относительно начала координат и f({a}) = {v}. Найди f({b}).",
      regel: "правило", abstand: "расстояние", bild: "образ", exp: "показатели", h_achsen: "Мысленно сложи фигуру: каждая линия сгиба, где половины совпадают, — ось симметрии.", h_dreh: "Правильный n-угольник: 360° : n. Многие четырёхугольники: 180°.", h_punkt: "Центральная симметрия: после поворота на 180° фигура не меняется.", h_sp: "Образ на том же расстоянии от оси или центра, только с другой стороны.", h_fkt: "Только чётные степени → ось y; только нечётные (без свободного члена) → начало координат.", h_fw: "Ось y: f(−x) = f(x). Начало координат: f(−x) = −f(x)." },
    ar: { st: ["أشكال أساسية ومحاور", "مضلعات وإحداثيات", "دوال ومختلط"], a: ["محاور التماثل", "زاوية الدوران", "التماثل المركزي", "النقطة المتماثلة", "منحنى الدالة", "قيمة الدالة"],
      quadrat: "مربع", rechteck: "مستطيل (ليس مربعًا)", gld: "مثلث متساوي الأضلاع", gls: "مثلث متساوي الساقين (ليس متساوي الأضلاع)", raute: "معين (ليس مربعًا)", para: "متوازي أضلاع (ليس معينًا ولا مستطيلًا)", drachen: "شكل طائرة ورقية (ليس معينًا)", trapez: "شبه منحرف متساوي الساقين", neck: "مضلع منتظم له {n} أضلاع",
      q_achsen: "كم محور تماثل للشكل: {f}؟", q_dreh: "ما أصغر زاوية (أكبر من 0°) يُدار بها الشكل ({f}) لينطبق على نفسه؟", q_punkt: "هل للشكل ({f}) مركز تماثل؟", ja: "نعم", nein: "لا",
      q_sp_x: "اعكس {p} حول المستقيم x = {c}. ما إحداثي x للصورة؟", q_sp_y: "اعكس {p} حول المستقيم y = {c}. ما إحداثي y للصورة؟", q_sp_z: "اعكس {p} حول النقطة Z{z}. ما إحداثي x للصورة؟",
      q_fkt: "ما نوع تماثل منحنى f؟", achs: "متماثل حول محور y", urs: "متماثل حول نقطة الأصل", keine: "لا شيء مما سبق",
      q_fw_a: "منحنى f متماثل حول محور y وf({a}) = {v}. احسب f({b}).", q_fw_p: "منحنى f متماثل حول نقطة الأصل وf({a}) = {v}. احسب f({b}).",
      regel: "القاعدة", abstand: "المسافة", bild: "الصورة", exp: "الأسس", h_achsen: "اطوِ الشكل في ذهنك: كل خط طي يتطابق عنده النصفان محور تماثل.", h_dreh: "مضلع منتظم له n أضلاع: 360° ÷ n. كثير من الرباعيات: 180°.", h_punkt: "التماثل المركزي: يبقى الشكل كما هو بعد دوران 180°.", h_sp: "الصورة على المسافة نفسها من المحور أو المركز لكن في الجهة الأخرى.", h_fkt: "أسس زوجية فقط → محور y؛ أسس فردية فقط (بدون ثابت) → نقطة الأصل.", h_fw: "محور y: f(−x) = f(x). نقطة الأصل: f(−x) = −f(x)." },
    ja: { st: ["基本図形と対称の軸", "多角形と座標", "関数と総合"], a: ["対称の軸", "回転角", "点対称", "対称な点", "関数のグラフ", "関数の値"],
      quadrat: "正方形", rechteck: "長方形（正方形でない）", gld: "正三角形", gls: "二等辺三角形（正三角形でない）", raute: "ひし形（正方形でない）", para: "平行四辺形（ひし形・長方形でない）", drachen: "たこ形（ひし形でない）", trapez: "等脚台形", neck: "正{n}角形",
      q_achsen: "{f}の対称の軸は何本？", q_dreh: "{f}を何度（0° より大きい最小の角）回転させると自分自身に重なる？", q_punkt: "{f}は点対称？", ja: "はい", nein: "いいえ",
      q_sp_x: "{p} を直線 x = {c} について対称移動しよう。移った点の x 座標は？", q_sp_y: "{p} を直線 y = {c} について対称移動しよう。移った点の y 座標は？", q_sp_z: "{p} を点 Z{z} について対称移動しよう。移った点の x 座標は？",
      q_fkt: "f のグラフはどんな対称性をもつ？", achs: "y 軸について対称", urs: "原点について対称", keine: "どちらでもない",
      q_fw_a: "f のグラフは y 軸について対称で、f({a}) = {v}。f({b}) を求めよう。", q_fw_p: "f のグラフは原点について対称で、f({a}) = {v}。f({b}) を求めよう。",
      regel: "きまり", abstand: "距離", bild: "移った点", exp: "指数", h_achsen: "頭の中で折ってみよう。両側がぴったり重なる折り目が対称の軸。", h_dreh: "正 n 角形：360° ÷ n。多くの四角形：180°。", h_punkt: "点対称：180° 回転しても同じ形。", h_sp: "移った点は軸（または中心）から同じ距離で反対側にある。", h_fkt: "偶数乗だけ → y 軸対称、奇数乗だけ（定数なし）→ 原点対称。", h_fw: "y 軸対称：f(−x) = f(x)。原点対称：f(−x) = −f(x)。" },
    pt: { st: ["Figuras básicas e eixos", "Polígonos e coordenadas", "Funções e misto"], a: ["Eixos de simetria", "Ângulo de rotação", "Simetria central", "Ponto simétrico", "Gráfico", "Valor da função"],
      quadrat: "um quadrado", rechteck: "um retângulo (não quadrado)", gld: "um triângulo equilátero", gls: "um triângulo isósceles (não equilátero)", raute: "um losango (não quadrado)", para: "um paralelogramo (nem losango nem retângulo)", drachen: "um deltoide (não losango)", trapez: "um trapézio isósceles", neck: "um polígono regular de {n} lados",
      q_achsen: "Quantos eixos de simetria tem {f}?", q_dreh: "Qual é o menor ângulo (maior que 0°) de rotação para que {f} coincida consigo mesmo?", q_punkt: "{f} tem simetria central?", ja: "sim", nein: "não",
      q_sp_x: "Reflita {p} em relação à reta x = {c}. Qual é a coordenada x da imagem?", q_sp_y: "Reflita {p} em relação à reta y = {c}. Qual é a coordenada y da imagem?", q_sp_z: "Reflita {p} em relação ao ponto Z{z}. Qual é a coordenada x da imagem?",
      q_fkt: "Que simetria tem o gráfico de f?", achs: "simétrico em relação ao eixo y", urs: "simétrico em relação à origem", keine: "nenhuma destas",
      q_fw_a: "O gráfico de f é simétrico em relação ao eixo y e f({a}) = {v}. Calcule f({b}).", q_fw_p: "O gráfico de f é simétrico em relação à origem e f({a}) = {v}. Calcule f({b}).",
      regel: "regra", abstand: "distância", bild: "imagem", exp: "expoentes", h_achsen: "Dobre a figura mentalmente: cada dobra em que as duas metades coincidem é um eixo.", h_dreh: "Polígono regular de n lados: 360° : n. Muitos quadriláteros: 180°.", h_punkt: "Simetria central: a figura fica igual após um giro de 180°.", h_sp: "A imagem fica à mesma distância do eixo ou do centro, só que do outro lado.", h_fkt: "Só expoentes pares → eixo y; só ímpares (sem constante) → origem.", h_fw: "Eixo y: f(−x) = f(x). Origem: f(−x) = −f(x)." },
    it: { st: ["Figure di base e assi", "Poligoni e coordinate", "Funzioni e misto"], a: ["Assi di simmetria", "Angolo di rotazione", "Simmetria centrale", "Punto simmetrico", "Grafico", "Valore della funzione"],
      quadrat: "un quadrato", rechteck: "un rettangolo (non quadrato)", gld: "un triangolo equilatero", gls: "un triangolo isoscele (non equilatero)", raute: "un rombo (non quadrato)", para: "un parallelogramma (né rombo né rettangolo)", drachen: "un deltoide (non rombo)", trapez: "un trapezio isoscele", neck: "un poligono regolare di {n} lati",
      q_achsen: "Quanti assi di simmetria ha {f}?", q_dreh: "Qual è il più piccolo angolo (maggiore di 0°) di cui ruotare {f} perché si sovrapponga a sé stesso?", q_punkt: "{f} ha un centro di simmetria?", ja: "sì", nein: "no",
      q_sp_x: "Rifletti {p} rispetto alla retta x = {c}. Qual è l’ascissa dell’immagine?", q_sp_y: "Rifletti {p} rispetto alla retta y = {c}. Qual è l’ordinata dell’immagine?", q_sp_z: "Rifletti {p} rispetto al punto Z{z}. Qual è l’ascissa dell’immagine?",
      q_fkt: "Che simmetria ha il grafico di f?", achs: "simmetrico rispetto all’asse y", urs: "simmetrico rispetto all’origine", keine: "nessuna di queste",
      q_fw_a: "Il grafico di f è simmetrico rispetto all’asse y e f({a}) = {v}. Calcola f({b}).", q_fw_p: "Il grafico di f è simmetrico rispetto all’origine e f({a}) = {v}. Calcola f({b}).",
      regel: "regola", abstand: "distanza", bild: "immagine", exp: "esponenti", h_achsen: "Piega la figura con la mente: ogni piega in cui le due metà coincidono è un asse.", h_dreh: "Poligono regolare di n lati: 360° : n. Molti quadrilateri: 180°.", h_punkt: "Simmetria centrale: la figura resta uguale dopo una rotazione di 180°.", h_sp: "L’immagine è alla stessa distanza dall’asse o dal centro, ma dall’altra parte.", h_fkt: "Solo esponenti pari → asse y; solo dispari (senza costante) → origine.", h_fw: "Asse y: f(−x) = f(x). Origine: f(−x) = −f(x)." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 1000) / 1000, l); }
  function kl(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  function pt(p, l){ return '<bdi dir="ltr">(' + z(p[0], l) + " | " + z(p[1], l) + ")</bdi>"; }
  // Figur: [Achsen, kleinster Drehwinkel (360 = keiner), punktsymmetrisch]
  var FIG = { quadrat: [4, 90, 1], rechteck: [2, 180, 1], gld: [3, 120, 0], gls: [1, 360, 0], raute: [2, 180, 1], para: [0, 180, 1], drachen: [1, 360, 0], trapez: [1, 360, 0] };
  function figur(st, nurDreh){
    var basis = nurDreh ? ["quadrat", "rechteck", "gld", "raute", "para"] : Object.keys(FIG);
    if(st === 1 || (st === 3 && Math.random() < 0.5)){ var k = wahl(basis); return { k: k, d: FIG[k] }; }
    var n = st === 2 ? wahl([5, 6, 8, 10, 12]) : wahl([5, 6, 7, 8, 9, 10, 12, 18, 20]); return { k: "neck", n: n, d: [n, 360 / n, n % 2 ? 0 : 1] };
  }
  var FKT = { achs: [[4, 2, 0], [2, 0], [4, 2], [6, 2], [4, 0], [2]], urs: [[3, 1], [5, 3], [3], [5, 1], [5, 3, 1], [1]], keine: [[3, 2], [2, 1], [4, 1], [3, 0], [4, 3, 1], [2, 1, 0], [1, 0]] };
  var H = "⁰¹²³⁴⁵⁶";
  function fTxt(t, l){ return t.map(function(o, i){ var a = Math.abs(o.c); return (i === 0 ? (o.c < 0 ? "−" : "") : o.c < 0 ? " − " : " + ") + (a === 1 && o.e ? "" : z(a, l)) + (o.e ? "x" + (o.e > 1 ? H[o.e] : "") : ""); }).join(""); }
  function gen(st, art){
    var A = { ein: "zahl" }, f;
    switch(art){
      case "achsen": f = figur(st); A.f = f; A.lsg = f.d[0]; return A;
      case "dreh": f = figur(st, true); A.f = f; A.lsg = f.d[1]; A.einheit = "°"; return A;
      case "punkt": f = figur(st); A.f = f; A.ein = "wahl"; A.optT = ["ja", "nein"]; A.lsg = f.d[2] ? "0" : "1"; return A;
      case "sp": { var p; do { p = [rnd(-6, 6), rnd(-6, 6)]; } while(!p[0] || !p[1]); A.p = p;
        var t = st === 1 ? wahl(["x", "y"]) : st === 2 ? wahl(["x", "y"]) : "z"; A.t = t;
        if(t === "z"){ do { A.Z = [rnd(-3, 3), rnd(-3, 3)]; } while(A.Z[0] === p[0]); A.lsg = 2 * A.Z[0] - p[0]; return A; }
        A.c = st === 1 ? 0 : (rnd(-4, 4) || 2); var i = t === "x" ? 0 : 1; while(A.c === p[i]) A.c++; A.lsg = 2 * A.c - p[i]; return A; }
      case "fkt": { var w = wahl(["achs", "urs", "keine"]), ex = st === 1 ? wahl(FKT[w]).slice(0, 1) : wahl(FKT[w]); if(st === 1 && w === "keine") ex = wahl([[1, 0], [2, 1], [3, 0]]);
        A.terme = ex.map(function(e){ return { c: (rnd(1, 5)) * (Math.random() < 0.4 ? -1 : 1) * (st === 3 && Math.random() < 0.3 ? 0.5 : 1), e: e }; }); A.w = w; A.ein = "wahl"; A.optT = ["achs", "urs", "keine"]; A.lsg = String(A.optT.indexOf(w)); return A; }
      default: { var ty = st === 1 ? "a" : st === 2 ? "p" : wahl(["a", "p"]), a = rnd(1, 6); A.ty = ty; A.a = Math.random() < 0.5 ? a : -a; A.b = -A.a; A.v = rnd(-12, 12) || 5; if(st === 3) A.v = A.v / 2; A.lsg = ty === "a" ? A.v : -A.v; return A; }
    }
  }
  function fName(f, l){ return T(f.k, { n: f.n }, l); }
  function frage(A, l){
    var g = function(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; };
    switch(A.art){
      case "achsen": return "<p>" + E(T("q_achsen", { f: fName(A.f, l) }, l)) + "</p>";
      case "dreh": return "<p>" + E(T("q_dreh", { f: fName(A.f, l) }, l)) + "</p>";
      case "punkt": return "<p>" + E(T("q_punkt", { f: fName(A.f, l) }, l)) + "</p>";
      case "sp": return "<p>" + T("q_sp_" + A.t, { p: "P" + pt(A.p, l), c: z(A.c, l), z: pt(A.Z || [0, 0], l) }, l).replace(/<(?!\/?bdi)/g, "&lt;") + "</p>";
      case "fkt": return "<p>" + E(T("q_fkt", null, l)) + "</p>" + g("f(x) = " + fTxt(A.terme, l));
      default: return "<p>" + E(T("q_fw_" + A.ty, { a: z(A.a, l), v: z(A.v, l), b: z(A.b, l) }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "achsen": case "dreh": case "punkt": return Z(T("regel", null, l), E(T(A.art === "achsen" ? "h_achsen" : A.art === "dreh" ? "h_dreh" : "h_punkt", null, l))) + Z("", "<b>" + (A.art === "punkt" ? E(T(A.lsg === "0" ? "ja" : "nein", null, l)) : z(A.lsg, l) + (A.art === "dreh" ? "°" : "")) + "</b>");
      case "sp": { if(A.t === "z") return Z(T("abstand", null, l), z(A.p[0], l) + " → " + z(A.Z[0], l) + ": " + z(A.Z[0] - A.p[0], l)) + Z(T("bild", null, l), "x′ = 2 · " + kl(A.Z[0], l) + " − " + (A.p[0] < 0 ? "(" + z(A.p[0], l) + ")" : z(A.p[0], l)) + " = <b>" + z(A.lsg, l) + "</b>");
        var v = A.p[A.t === "x" ? 0 : 1], n = A.t === "x" ? "x′" : "y′"; return Z(T("abstand", null, l), z(v, l) + " → " + z(A.c, l) + ": " + z(A.c - v, l)) + Z(T("bild", null, l), n + " = 2 · " + kl(A.c, l) + " − " + (v < 0 ? "(" + z(v, l) + ")" : z(v, l)) + " = <b>" + z(A.lsg, l) + "</b>"); }
      case "fkt": return Z(T("exp", null, l), A.terme.map(function(o){ return o.e; }).join(", ")) + Z("", "<b>" + E(T(A.w, null, l)) + "</b>");
      default: return Z(T("regel", null, l), A.ty === "a" ? "f(−x) = f(x)" : "f(−x) = −f(x)") + Z("", "f(" + z(A.b, l) + ") = <b>" + z(A.lsg, l) + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ achsen: "h_achsen", dreh: "h_dreh", punkt: "h_punkt", sp: "h_sp", fkt: "h_fkt", fw: "h_fw" }[A.art], null, l)]; }
  K.einfach({ id: "syK", typ: "math.symmetrie.mix", alt: ["math.symmetrie"], topics: ["symmetrie"], P: P, arten: ["achsen", "dreh", "punkt", "sp", "fkt", "fw"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
