// winkel/karte.js – 20.12.2026: Winkel in der Aufgaben-Karte (MS_KARTE.einfach, vor den Reitern).
// Stufen: 1 Grundlagen · 2 Parallelen & Vielecke · 3 Zwei Schritte
// Arten:  Winkelart · Neben- & Scheitelwinkel · Parallelen · Winkelsumme · Rund um einen Punkt · Uhrzeiger
// Schätzen, Messen mit dem Winkelmesser und die bisherigen Reiter bleiben als „Messen & Zeichnen“ (Klassische Übung).
(function(){
  "use strict";
  var P = {
    de: { klass: "Messen & Zeichnen", st: ["Grundlagen", "Parallelen & Vielecke", "Zwei Schritte"], a: ["Winkelart", "Neben- & Scheitelwinkel", "Parallelen", "Winkelsumme", "Rund um einen Punkt", "Uhrzeiger"],
      q_art: "Welche Winkelart ist ein Winkel von {w}?", spitz: "spitz", recht: "recht", stumpf: "stumpf", gestreckt: "gestreckt", ueber: "überstumpf", voll: "Vollwinkel",
      q_neben: "α und β sind Nebenwinkel. α = {a}. Wie groß ist β?", q_scheitel: "Zwei Geraden schneiden sich. α = {a}. Wie groß ist der Scheitelwinkel γ von α?", q_neben3: "Zwei Nebenwinkel unterscheiden sich um {d}. Wie groß ist der kleinere?",
      q_stufe: "Zwei parallele Geraden werden von einer dritten geschnitten. α = {a}. Wie groß ist der Stufenwinkel zu α?", q_wechsel: "Zwei parallele Geraden werden von einer dritten geschnitten. α = {a}. Wie groß ist der Wechselwinkel zu α?", q_nachbar: "Zwei parallele Geraden werden von einer dritten geschnitten. α = {a}. Wie groß ist der Nachbarwinkel (an derselben Seite, zwischen den Parallelen)?", q_par3: "An einer Parallelen-Kreuzung ist α = {a}. Wie groß ist der Nebenwinkel des Wechselwinkels von α?",
      q_drei: "In einem Dreieck sind zwei Winkel {a} und {b}. Wie groß ist der dritte?", q_vier: "In einem Viereck sind drei Winkel {a}, {b} und {c}. Wie groß ist der vierte?", q_gls: "Ein gleichschenkliges Dreieck hat an der Spitze den Winkel {a}. Wie groß ist ein Basiswinkel?",
      q_voll: "Um einen Punkt liegen die Winkel {l} und x. Wie groß ist x?", q_voll3: "Um einen Punkt liegen die Winkel x, 2x und 3x. Wie groß ist x?", q_uhr: "Welchen Winkel schließen Stunden- und Minutenzeiger um {t} Uhr ein (den kleineren)?",
      summe: "Summe", rechnung: "Rechnung", stunde: "Stundenzeiger", minute: "Minutenzeiger", regel: "Regel",
      h_art: "spitz < 90° · recht = 90° · stumpf < 180° · gestreckt = 180° · überstumpf < 360° · voll = 360°", h_neben: "Nebenwinkel ergeben zusammen 180°, Scheitelwinkel sind gleich groß.", h_par: "Stufen- und Wechselwinkel sind gleich groß, Nachbarwinkel ergeben 180°.", h_summe: "Dreieck: 180°. Viereck: 360°. Gleichschenklig: beide Basiswinkel gleich.", h_voll: "Alle Winkel um einen Punkt ergeben 360°.", h_uhr: "Minutenzeiger: 6° pro Minute. Stundenzeiger: 30° pro Stunde plus 0,5° pro Minute." },
    en: { klass: "Measure & draw", st: ["Basics", "Parallels & polygons", "Two steps"], a: ["Type of angle", "Adjacent & vertical angles", "Parallel lines", "Angle sum", "Around a point", "Clock hands"],
      q_art: "What type of angle is {w}?", spitz: "acute", recht: "right", stumpf: "obtuse", gestreckt: "straight", ueber: "reflex", voll: "full angle",
      q_neben: "α and β are supplementary adjacent angles. α = {a}. How big is β?", q_scheitel: "Two lines intersect. α = {a}. How big is the vertically opposite angle γ?", q_neben3: "Two adjacent angles on a straight line differ by {d}. How big is the smaller one?",
      q_stufe: "Two parallel lines are cut by a transversal. α = {a}. How big is the corresponding angle?", q_wechsel: "Two parallel lines are cut by a transversal. α = {a}. How big is the alternate angle?", q_nachbar: "Two parallel lines are cut by a transversal. α = {a}. How big is the co-interior angle?", q_par3: "Where a transversal crosses two parallels, α = {a}. How big is the angle on a straight line with the alternate angle of α?",
      q_drei: "Two angles of a triangle are {a} and {b}. How big is the third?", q_vier: "Three angles of a quadrilateral are {a}, {b} and {c}. How big is the fourth?", q_gls: "An isosceles triangle has an apex angle of {a}. How big is each base angle?",
      q_voll: "The angles {l} and x lie around a point. How big is x?", q_voll3: "The angles x, 2x and 3x lie around a point. How big is x?", q_uhr: "What (smaller) angle do the hour and minute hands make at {t}?",
      summe: "sum", rechnung: "calculation", stunde: "hour hand", minute: "minute hand", regel: "rule",
      h_art: "acute < 90° · right = 90° · obtuse < 180° · straight = 180° · reflex < 360° · full = 360°", h_neben: "Angles on a straight line add up to 180°, vertically opposite angles are equal.", h_par: "Corresponding and alternate angles are equal, co-interior angles add up to 180°.", h_summe: "Triangle: 180°. Quadrilateral: 360°. Isosceles: both base angles are equal.", h_voll: "Angles around a point add up to 360°.", h_uhr: "Minute hand: 6° per minute. Hour hand: 30° per hour plus 0.5° per minute." },
    es: { klass: "Medir y dibujar", st: ["Básico", "Paralelas y polígonos", "Dos pasos"], a: ["Tipo de ángulo", "Adyacentes y opuestos", "Paralelas", "Suma de ángulos", "Alrededor de un punto", "Agujas del reloj"],
      q_art: "¿Qué tipo de ángulo es uno de {w}?", spitz: "agudo", recht: "recto", stumpf: "obtuso", gestreckt: "llano", ueber: "cóncavo", voll: "completo",
      q_neben: "α y β son ángulos adyacentes suplementarios. α = {a}. ¿Cuánto mide β?", q_scheitel: "Dos rectas se cortan. α = {a}. ¿Cuánto mide el ángulo opuesto por el vértice γ?", q_neben3: "Dos ángulos adyacentes suplementarios se diferencian en {d}. ¿Cuánto mide el menor?",
      q_stufe: "Dos rectas paralelas son cortadas por una secante. α = {a}. ¿Cuánto mide el ángulo correspondiente?", q_wechsel: "Dos rectas paralelas son cortadas por una secante. α = {a}. ¿Cuánto mide el ángulo alterno?", q_nachbar: "Dos rectas paralelas son cortadas por una secante. α = {a}. ¿Cuánto mide el ángulo conjugado interno?", q_par3: "Una secante corta dos paralelas, α = {a}. ¿Cuánto mide el adyacente del ángulo alterno de α?",
      q_drei: "Dos ángulos de un triángulo miden {a} y {b}. ¿Cuánto mide el tercero?", q_vier: "Tres ángulos de un cuadrilátero miden {a}, {b} y {c}. ¿Cuánto mide el cuarto?", q_gls: "Un triángulo isósceles tiene un ángulo desigual de {a}. ¿Cuánto mide cada ángulo de la base?",
      q_voll: "Alrededor de un punto están los ángulos {l} y x. ¿Cuánto mide x?", q_voll3: "Alrededor de un punto están los ángulos x, 2x y 3x. ¿Cuánto mide x?", q_uhr: "¿Qué ángulo (el menor) forman las agujas a las {t}?",
      summe: "suma", rechnung: "cálculo", stunde: "aguja horaria", minute: "minutero", regel: "regla",
      h_art: "agudo < 90° · recto = 90° · obtuso < 180° · llano = 180° · cóncavo < 360° · completo = 360°", h_neben: "Los adyacentes suman 180°, los opuestos por el vértice son iguales.", h_par: "Correspondientes y alternos son iguales; conjugados internos suman 180°.", h_summe: "Triángulo: 180°. Cuadrilátero: 360°. Isósceles: los ángulos de la base son iguales.", h_voll: "Los ángulos alrededor de un punto suman 360°.", h_uhr: "Minutero: 6° por minuto. Aguja horaria: 30° por hora más 0,5° por minuto." },
    zh: { klass: "测量与画图", st: ["基础", "平行线与多边形", "两步"], a: ["角的分类", "邻补角与对顶角", "平行线", "内角和", "周角", "钟表指针"],
      q_art: "{w} 的角是什么角？", spitz: "锐角", recht: "直角", stumpf: "钝角", gestreckt: "平角", ueber: "优角", voll: "周角",
      q_neben: "α 和 β 是邻补角，α = {a}。β 是多少度？", q_scheitel: "两条直线相交，α = {a}。α 的对顶角 γ 是多少度？", q_neben3: "两个邻补角相差 {d}。较小的角是多少度？",
      q_stufe: "两条平行线被第三条直线所截，α = {a}。α 的同位角是多少度？", q_wechsel: "两条平行线被第三条直线所截，α = {a}。α 的内错角是多少度？", q_nachbar: "两条平行线被第三条直线所截，α = {a}。α 的同旁内角是多少度？", q_par3: "两条平行线被截，α = {a}。α 的内错角的邻补角是多少度？",
      q_drei: "三角形的两个角是 {a} 和 {b}。第三个角是多少度？", q_vier: "四边形的三个角是 {a}、{b} 和 {c}。第四个角是多少度？", q_gls: "等腰三角形的顶角是 {a}。每个底角是多少度？",
      q_voll: "一点周围有角 {l} 和 x。x 是多少度？", q_voll3: "一点周围有角 x、2x 和 3x。x 是多少度？", q_uhr: "{t} 时，时针和分针所成的（较小的）角是多少度？",
      summe: "和", rechnung: "计算", stunde: "时针", minute: "分针", regel: "规律",
      h_art: "锐角 < 90° · 直角 = 90° · 钝角 < 180° · 平角 = 180° · 优角 < 360° · 周角 = 360°", h_neben: "邻补角之和为 180°，对顶角相等。", h_par: "同位角、内错角相等，同旁内角之和为 180°。", h_summe: "三角形 180°，四边形 360°；等腰三角形两底角相等。", h_voll: "一点周围的角之和为 360°。", h_uhr: "分针每分钟 6°；时针每小时 30°，每分钟再走 0.5°。" },
    fr: { klass: "Mesurer et tracer", st: ["Bases", "Parallèles et polygones", "Deux étapes"], a: ["Nature de l’angle", "Supplémentaires et opposés", "Parallèles", "Somme des angles", "Autour d’un point", "Aiguilles"],
      q_art: "Quelle est la nature d’un angle de {w} ?", spitz: "aigu", recht: "droit", stumpf: "obtus", gestreckt: "plat", ueber: "rentrant", voll: "plein",
      q_neben: "α et β sont adjacents supplémentaires. α = {a}. Combien mesure β ?", q_scheitel: "Deux droites se coupent. α = {a}. Combien mesure l’angle opposé par le sommet γ ?", q_neben3: "Deux angles adjacents supplémentaires diffèrent de {d}. Combien mesure le plus petit ?",
      q_stufe: "Deux droites parallèles sont coupées par une sécante. α = {a}. Combien mesure l’angle correspondant ?", q_wechsel: "Deux droites parallèles sont coupées par une sécante. α = {a}. Combien mesure l’angle alterne-interne ?", q_nachbar: "Deux droites parallèles sont coupées par une sécante. α = {a}. Combien mesure l’angle co-intérieur ?", q_par3: "Une sécante coupe deux parallèles, α = {a}. Combien mesure le supplémentaire de l’alterne-interne de α ?",
      q_drei: "Deux angles d’un triangle mesurent {a} et {b}. Combien mesure le troisième ?", q_vier: "Trois angles d’un quadrilatère mesurent {a}, {b} et {c}. Combien mesure le quatrième ?", q_gls: "Un triangle isocèle a un angle au sommet de {a}. Combien mesure chaque angle à la base ?",
      q_voll: "Autour d’un point se trouvent les angles {l} et x. Combien mesure x ?", q_voll3: "Autour d’un point se trouvent les angles x, 2x et 3x. Combien mesure x ?", q_uhr: "Quel angle (le plus petit) forment les aiguilles à {t} ?",
      summe: "somme", rechnung: "calcul", stunde: "petite aiguille", minute: "grande aiguille", regel: "règle",
      h_art: "aigu < 90° · droit = 90° · obtus < 180° · plat = 180° · rentrant < 360° · plein = 360°", h_neben: "Deux angles supplémentaires font 180°, deux angles opposés par le sommet sont égaux.", h_par: "Correspondants et alternes-internes sont égaux, co-intérieurs font 180°.", h_summe: "Triangle : 180°. Quadrilatère : 360°. Isocèle : angles à la base égaux.", h_voll: "Les angles autour d’un point font 360°.", h_uhr: "Grande aiguille : 6° par minute. Petite aiguille : 30° par heure plus 0,5° par minute." },
    ru: { klass: "Измерять и чертить", st: ["Основы", "Параллельные и многоугольники", "Два шага"], a: ["Вид угла", "Смежные и вертикальные", "Параллельные прямые", "Сумма углов", "Вокруг точки", "Стрелки часов"],
      q_art: "Каким является угол {w}?", spitz: "острый", recht: "прямой", stumpf: "тупой", gestreckt: "развёрнутый", ueber: "больше развёрнутого", voll: "полный",
      q_neben: "α и β — смежные углы. α = {a}. Чему равен β?", q_scheitel: "Две прямые пересекаются. α = {a}. Чему равен вертикальный угол γ?", q_neben3: "Два смежных угла отличаются на {d}. Чему равен меньший?",
      q_stufe: "Две параллельные прямые пересечены секущей. α = {a}. Чему равен соответственный угол?", q_wechsel: "Две параллельные прямые пересечены секущей. α = {a}. Чему равен накрест лежащий угол?", q_nachbar: "Две параллельные прямые пересечены секущей. α = {a}. Чему равен односторонний угол?", q_par3: "Секущая пересекает две параллельные, α = {a}. Чему равен угол, смежный с накрест лежащим к α?",
      q_drei: "Два угла треугольника равны {a} и {b}. Чему равен третий?", q_vier: "Три угла четырёхугольника равны {a}, {b} и {c}. Чему равен четвёртый?", q_gls: "Угол при вершине равнобедренного треугольника равен {a}. Чему равен угол при основании?",
      q_voll: "Вокруг точки лежат углы {l} и x. Чему равен x?", q_voll3: "Вокруг точки лежат углы x, 2x и 3x. Чему равен x?", q_uhr: "Какой (меньший) угол образуют стрелки в {t}?",
      summe: "сумма", rechnung: "вычисление", stunde: "часовая стрелка", minute: "минутная стрелка", regel: "правило",
      h_art: "острый < 90° · прямой = 90° · тупой < 180° · развёрнутый = 180° · больше развёрнутого < 360° · полный = 360°", h_neben: "Смежные углы в сумме 180°, вертикальные равны.", h_par: "Соответственные и накрест лежащие равны, односторонние в сумме 180°.", h_summe: "Треугольник: 180°. Четырёхугольник: 360°. Равнобедренный: углы при основании равны.", h_voll: "Углы вокруг точки в сумме 360°.", h_uhr: "Минутная: 6° в минуту. Часовая: 30° в час плюс 0,5° в минуту." },
    ar: { klass: "القياس والرسم", st: ["أساسيات", "متوازيات ومضلعات", "خطوتان"], a: ["نوع الزاوية", "المتجاورة والمتقابلة", "المتوازيات", "مجموع الزوايا", "حول نقطة", "عقارب الساعة"],
      q_art: "ما نوع زاوية قياسها {w}؟", spitz: "حادة", recht: "قائمة", stumpf: "منفرجة", gestreckt: "مستقيمة", ueber: "منعكسة", voll: "كاملة",
      q_neben: "α وβ زاويتان متجاورتان متكاملتان. α = {a}. كم β؟", q_scheitel: "يتقاطع مستقيمان. α = {a}. كم الزاوية المتقابلة بالرأس γ؟", q_neben3: "زاويتان متجاورتان متكاملتان تختلفان بـ {d}. كم الصغرى؟",
      q_stufe: "يقطع مستقيمٌ مستقيمين متوازيين. α = {a}. كم الزاوية المتناظرة؟", q_wechsel: "يقطع مستقيمٌ مستقيمين متوازيين. α = {a}. كم الزاوية المتبادلة؟", q_nachbar: "يقطع مستقيمٌ مستقيمين متوازيين. α = {a}. كم الزاوية الداخلية في الجهة نفسها؟", q_par3: "قاطع لمتوازيين، α = {a}. كم الزاوية المجاورة لمتبادلة α؟",
      q_drei: "زاويتان في مثلث قياسهما {a} و{b}. كم الثالثة؟", q_vier: "ثلاث زوايا في رباعي قياساتها {a} و{b} و{c}. كم الرابعة؟", q_gls: "مثلث متساوي الساقين زاوية رأسه {a}. كم زاوية القاعدة؟",
      q_voll: "حول نقطة الزوايا {l} وx. كم x؟", q_voll3: "حول نقطة الزوايا x و2x و3x. كم x؟", q_uhr: "ما الزاوية (الصغرى) بين عقربي الساعة عند {t}؟",
      summe: "المجموع", rechnung: "الحساب", stunde: "عقرب الساعات", minute: "عقرب الدقائق", regel: "القاعدة",
      h_art: "حادة < 90° · قائمة = 90° · منفرجة < 180° · مستقيمة = 180° · منعكسة < 360° · كاملة = 360°", h_neben: "المتجاورتان المتكاملتان مجموعهما 180°، والمتقابلتان بالرأس متساويتان.", h_par: "المتناظرة والمتبادلة متساوية، والداخلية في الجهة نفسها مجموعها 180°.", h_summe: "المثلث 180°، الرباعي 360°، متساوي الساقين: زاويتا القاعدة متساويتان.", h_voll: "الزوايا حول نقطة مجموعها 360°.", h_uhr: "عقرب الدقائق 6° لكل دقيقة، وعقرب الساعات 30° لكل ساعة و0.5° لكل دقيقة." },
    ja: { klass: "はかる・かく", st: ["きほん", "平行線と多角形", "2 ステップ"], a: ["角の種類", "となり合う角・対頂角", "平行線", "角の和", "1 点のまわり", "時計の針"],
      q_art: "{w} の角は何という角？", spitz: "鋭角", recht: "直角", stumpf: "鈍角", gestreckt: "平角", ueber: "180° より大きい角", voll: "1 回転の角",
      q_neben: "α と β は一直線上でとなり合う角。α = {a}。β は何度？", q_scheitel: "2 直線が交わっている。α = {a}。α の対頂角 γ は何度？", q_neben3: "一直線上でとなり合う 2 つの角の差は {d}。小さいほうは何度？",
      q_stufe: "2 本の平行線に 1 本の直線が交わっている。α = {a}。α の同位角は何度？", q_wechsel: "2 本の平行線に 1 本の直線が交わっている。α = {a}。α の錯角は何度？", q_nachbar: "2 本の平行線に 1 本の直線が交わっている。α = {a}。α の同側内角は何度？", q_par3: "平行線と直線が交わり α = {a}。α の錯角ととなり合う角は何度？",
      q_drei: "三角形の 2 つの角が {a} と {b}。残りの角は何度？", q_vier: "四角形の 3 つの角が {a}、{b}、{c}。残りの角は何度？", q_gls: "二等辺三角形の頂角が {a}。底角は何度？",
      q_voll: "1 点のまわりに角 {l} と x がある。x は何度？", q_voll3: "1 点のまわりに角 x、2x、3x がある。x は何度？", q_uhr: "{t} のとき、長針と短針がつくる（小さいほうの）角は何度？",
      summe: "和", rechnung: "計算", stunde: "短針", minute: "長針", regel: "きまり",
      h_art: "鋭角 < 90° · 直角 = 90° · 鈍角 < 180° · 平角 = 180° · 180° より大きい角 < 360° · 1 回転 = 360°", h_neben: "一直線上でとなり合う角の和は 180°、対頂角は等しい。", h_par: "同位角・錯角は等しく、同側内角の和は 180°。", h_summe: "三角形 180°、四角形 360°。二等辺三角形の底角は等しい。", h_voll: "1 点のまわりの角の和は 360°。", h_uhr: "長針：1 分で 6°。短針：1 時間で 30°、1 分で 0.5°。" },
    pt: { klass: "Medir e desenhar", st: ["Básico", "Paralelas e polígonos", "Duas etapas"], a: ["Tipo de ângulo", "Adjacentes e opostos", "Paralelas", "Soma dos ângulos", "Em volta de um ponto", "Ponteiros do relógio"],
      q_art: "Que tipo de ângulo é um de {w}?", spitz: "agudo", recht: "reto", stumpf: "obtuso", gestreckt: "raso", ueber: "côncavo", voll: "completo",
      q_neben: "α e β são ângulos adjacentes suplementares. α = {a}. Quanto mede β?", q_scheitel: "Duas retas se cortam. α = {a}. Quanto mede o ângulo oposto pelo vértice γ?", q_neben3: "Dois ângulos adjacentes suplementares diferem em {d}. Quanto mede o menor?",
      q_stufe: "Duas retas paralelas são cortadas por uma transversal. α = {a}. Quanto mede o ângulo correspondente?", q_wechsel: "Duas retas paralelas são cortadas por uma transversal. α = {a}. Quanto mede o ângulo alterno interno?", q_nachbar: "Duas retas paralelas são cortadas por uma transversal. α = {a}. Quanto mede o ângulo colateral interno?", q_par3: "Uma transversal corta duas paralelas, α = {a}. Quanto mede o suplemento do alterno interno de α?",
      q_drei: "Dois ângulos de um triângulo medem {a} e {b}. Quanto mede o terceiro?", q_vier: "Três ângulos de um quadrilátero medem {a}, {b} e {c}. Quanto mede o quarto?", q_gls: "Um triângulo isósceles tem ângulo do vértice de {a}. Quanto mede cada ângulo da base?",
      q_voll: "Em volta de um ponto estão os ângulos {l} e x. Quanto mede x?", q_voll3: "Em volta de um ponto estão os ângulos x, 2x e 3x. Quanto mede x?", q_uhr: "Que ângulo (o menor) os ponteiros formam às {t}?",
      summe: "soma", rechnung: "cálculo", stunde: "ponteiro das horas", minute: "ponteiro dos minutos", regel: "regra",
      h_art: "agudo < 90° · reto = 90° · obtuso < 180° · raso = 180° · côncavo < 360° · completo = 360°", h_neben: "Adjacentes suplementares somam 180°, opostos pelo vértice são iguais.", h_par: "Correspondentes e alternos internos são iguais, colaterais internos somam 180°.", h_summe: "Triângulo: 180°. Quadrilátero: 360°. Isósceles: ângulos da base iguais.", h_voll: "Os ângulos em volta de um ponto somam 360°.", h_uhr: "Ponteiro dos minutos: 6° por minuto. Das horas: 30° por hora mais 0,5° por minuto." },
    it: { klass: "Misurare e disegnare", st: ["Basi", "Parallele e poligoni", "Due passaggi"], a: ["Tipo di angolo", "Adiacenti e opposti", "Parallele", "Somma degli angoli", "Intorno a un punto", "Lancette"],
      q_art: "Che tipo di angolo è uno di {w}?", spitz: "acuto", recht: "retto", stumpf: "ottuso", gestreckt: "piatto", ueber: "concavo", voll: "giro",
      q_neben: "α e β sono angoli adiacenti supplementari. α = {a}. Quanto misura β?", q_scheitel: "Due rette si incontrano. α = {a}. Quanto misura l’angolo opposto al vertice γ?", q_neben3: "Due angoli adiacenti supplementari differiscono di {d}. Quanto misura il minore?",
      q_stufe: "Due rette parallele sono tagliate da una trasversale. α = {a}. Quanto misura l’angolo corrispondente?", q_wechsel: "Due rette parallele sono tagliate da una trasversale. α = {a}. Quanto misura l’angolo alterno interno?", q_nachbar: "Due rette parallele sono tagliate da una trasversale. α = {a}. Quanto misura l’angolo coniugato interno?", q_par3: "Una trasversale taglia due parallele, α = {a}. Quanto misura il supplementare dell’alterno interno di α?",
      q_drei: "Due angoli di un triangolo misurano {a} e {b}. Quanto misura il terzo?", q_vier: "Tre angoli di un quadrilatero misurano {a}, {b} e {c}. Quanto misura il quarto?", q_gls: "Un triangolo isoscele ha l’angolo al vertice di {a}. Quanto misura ciascun angolo alla base?",
      q_voll: "Intorno a un punto ci sono gli angoli {l} e x. Quanto misura x?", q_voll3: "Intorno a un punto ci sono gli angoli x, 2x e 3x. Quanto misura x?", q_uhr: "Che angolo (il minore) formano le lancette alle {t}?",
      summe: "somma", rechnung: "calcolo", stunde: "lancetta delle ore", minute: "lancetta dei minuti", regel: "regola",
      h_art: "acuto < 90° · retto = 90° · ottuso < 180° · piatto = 180° · concavo < 360° · giro = 360°", h_neben: "Gli adiacenti supplementari sommano 180°, gli opposti al vertice sono uguali.", h_par: "Corrispondenti e alterni interni sono uguali, coniugati interni sommano 180°.", h_summe: "Triangolo: 180°. Quadrilatero: 360°. Isoscele: angoli alla base uguali.", h_voll: "Gli angoli intorno a un punto sommano 360°.", h_uhr: "Lancetta dei minuti: 6° al minuto. Delle ore: 30° all’ora più 0,5° al minuto." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function gr(x, l){ return K.zahl(Math.round(x * 100) / 100, l) + "°"; }
  var ARTEN6 = ["spitz", "recht", "stumpf", "gestreckt", "ueber", "voll"];
  function gen(st, art){
    var A = { ein: "zahl", einheit: "°" };
    switch(art){
      case "art": { var k = st === 1 ? wahl(["spitz", "recht", "stumpf"]) : st === 2 ? wahl(["spitz", "recht", "stumpf", "gestreckt"]) : wahl(ARTEN6), w;
        w = { spitz: st === 1 ? 10 * rnd(1, 8) : rnd(1, 89), recht: 90, stumpf: st === 1 ? 10 * rnd(10, 17) : rnd(91, 179), gestreckt: 180, ueber: rnd(181, 359), voll: 360 }[k];
        A.w = w; A.ein = "wahl"; A.einheit = ""; A.optT = st === 1 ? ["spitz", "recht", "stumpf"] : st === 2 ? ARTEN6.slice(0, 4) : ARTEN6; A.lsg = String(A.optT.indexOf(k)); A.k = k; return A; }
      case "neben": { if(st === 1){ A.t = "neben"; A.a = 5 * rnd(3, 33); A.lsg = 180 - A.a; return A; }
        if(st === 2){ A.t = wahl(["neben", "scheitel"]); A.a = rnd(15, 165); A.lsg = A.t === "neben" ? 180 - A.a : A.a; return A; }
        A.t = "neben3"; A.d = 2 * rnd(5, 60); A.lsg = (180 - A.d) / 2; return A; }
      case "par": { A.a = st === 1 ? 5 * rnd(4, 32) : rnd(20, 160);
        A.t = st === 1 ? "stufe" : st === 2 ? wahl(["stufe", "wechsel", "nachbar"]) : wahl(["nachbar", "par3"]); A.lsg = A.t === "stufe" || A.t === "wechsel" ? A.a : 180 - A.a; return A; }
      case "summe": { if(st === 1){ A.t = "drei"; A.a = 5 * rnd(4, 20); A.b = 5 * rnd(4, 32 - A.a / 5 - 2); A.lsg = 180 - A.a - A.b; return A; }
        if(st === 2){ A.t = wahl(["drei", "vier"]); if(A.t === "drei"){ A.a = rnd(20, 100); A.b = rnd(15, 160 - A.a); A.lsg = 180 - A.a - A.b; return A; } A.a = rnd(50, 130); A.b = rnd(50, 130); A.c = rnd(40, Math.min(130, 340 - A.a - A.b)); A.lsg = 360 - A.a - A.b - A.c; return A; }
        A.t = "gls"; A.a = 2 * rnd(10, 80) + (Math.random() < 0.3 ? 1 : 0); A.lsg = (180 - A.a) / 2; return A; }
      case "voll": { if(st === 3){ A.t = "voll3"; A.ks = wahl([[2, 3], [2, 5], [3, 5], [4, 5], [2, 6], [3, 8], [5, 6], [3, 4]]); A.lsg = 360 / (1 + A.ks[0] + A.ks[1]); return A; } var n = st === 1 ? 2 : 3, L = [], rest = 360 - rnd(30, 120);
        for(var i = 0; i < n; i++){ var w2 = i === n - 1 ? rest : (st === 1 ? 10 : 1) * rnd(st === 1 ? 4 : 40, Math.floor((rest - 30) / (st === 1 ? 10 : 1) / (n - i))); L.push(w2); rest -= w2; }
        if(L.some(function(x){ return x <= 0; })) return gen(st, art); A.t = "voll"; A.L = L; A.lsg = 360 - L.reduce(function(s, x){ return s + x; }, 0); return A; }
      default: { var h = rnd(1, 12), m = st === 1 ? 0 : st === 2 ? wahl([0, 30]) : 5 * rnd(1, 11); if(st === 2 && m === 0) m = 30;
        var wh = (h % 12) * 30 + m * 0.5, wm = m * 6, d = Math.abs(wh - wm); if(d > 180) d = 360 - d; A.h = h; A.m = m; A.wh = wh; A.wm = wm; A.lsg = d; return A; }
    }
  }
  function frage(A, l){
    switch(A.art){
      case "art": return "<p>" + E(T("q_art", { w: gr(A.w, l) }, l)) + "</p>";
      case "neben": return "<p>" + E(T("q_" + A.t, { a: gr(A.a, l), d: gr(A.d || 0, l) }, l)) + "</p>";
      case "par": return "<p>" + E(T("q_" + A.t, { a: gr(A.a, l) }, l)) + "</p>";
      case "summe": return "<p>" + E(T("q_" + A.t, { a: gr(A.a, l), b: gr(A.b || 0, l), c: gr(A.c || 0, l) }, l)) + "</p>";
      case "voll": return "<p>" + E(A.t === "voll3" ? T("q_voll", { l: A.ks[0] + "x, " + A.ks[1] + "x" }, l) : T("q_voll", { l: A.L.map(function(x){ return gr(x, l); }).join(", ") }, l)) + "</p>";
      default: return "<p>" + E(T("q_uhr", { t: A.h + ":" + (A.m < 10 ? "0" : "") + A.m }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile, R = T("rechnung", null, l), b = function(x){ return "<b>" + gr(x, l) + "</b>"; };
    switch(A.art){
      case "art": return Z(T("regel", null, l), E(T("h_art", null, l))) + Z("", gr(A.w, l) + " → <b>" + E(T(A.k, null, l)) + "</b>");
      case "neben": return A.t === "neben" ? Z(R, "180° − " + gr(A.a, l) + " = " + b(A.lsg)) : A.t === "scheitel" ? Z(T("regel", null, l), "γ = α = " + b(A.lsg)) : Z(R, "(180° − " + gr(A.d, l) + ") : 2 = " + b(A.lsg));
      case "par": return A.t === "stufe" || A.t === "wechsel" ? Z(T("regel", null, l), "= α = " + b(A.lsg)) : A.t === "nachbar" ? Z(R, "180° − " + gr(A.a, l) + " = " + b(A.lsg)) : Z("1.", "α′ = " + gr(A.a, l)) + Z("2.", "180° − " + gr(A.a, l) + " = " + b(A.lsg));
      case "summe": return A.t === "drei" ? Z(R, "180° − " + gr(A.a, l) + " − " + gr(A.b, l) + " = " + b(A.lsg)) : A.t === "vier" ? Z(R, "360° − " + gr(A.a, l) + " − " + gr(A.b, l) + " − " + gr(A.c, l) + " = " + b(A.lsg)) : Z(R, "(180° − " + gr(A.a, l) + ") : 2 = " + b(A.lsg));
      case "voll": return A.t === "voll3" ? Z(T("summe", null, l), A.ks[0] + "x + " + A.ks[1] + "x + x = " + (1 + A.ks[0] + A.ks[1]) + "x = 360°") + Z(R, "x = 360° : " + (1 + A.ks[0] + A.ks[1]) + " = " + b(A.lsg)) : Z(R, "360° − " + A.L.map(function(x){ return gr(x, l); }).join(" − ") + " = " + b(A.lsg));
      default: return Z(T("stunde", null, l), (A.h % 12) + " · 30°" + (A.m ? " + " + A.m + " · 0,5°".replace(",", K.zahl(0.5, l).replace(/\d/g, "")) : "") + " = " + gr(A.wh, l)) + Z(T("minute", null, l), A.m + " · 6° = " + gr(A.wm, l)) + Z(R, "|" + gr(A.wh, l) + " − " + gr(A.wm, l) + "|" + (Math.abs(A.wh - A.wm) > 180 ? " → 360° − …" : "") + " = " + b(A.lsg));
    }
  }
  function hinweise(A, l){ return [T({ art: "h_art", neben: "h_neben", par: "h_par", summe: "h_summe", voll: "h_voll", uhr: "h_uhr" }[A.art], null, l)]; }
  // 20.12.2026 (Wunsch Markus): kleine Skizze zu einigen Aufgaben (aufgaben-karte.js MS_KARTE.skizze)
  var frage0 = frage;
  frage = function(A, l){
    var S = K.skizze, h = frage0(A, l); if(!S) return h;
    try {
      if(A.art === "neben" && A.t === "neben") h += S.kreuz(A.a, [{ von: 0, bis: A.a, txt: "α" }, { von: A.a, bis: 180, txt: "β", frage: true }]);
      else if(A.art === "neben" && A.t === "scheitel") h += S.kreuz(A.a, [{ von: 0, bis: A.a, txt: "α" }, { von: 180, bis: 180 + A.a, txt: "γ", frage: true }]);
      else if(A.art === "par"){ var q = { stufe: [1, 1], wechsel: [3, 1], nachbar: [3, 2], par3: [3, 4] }[A.t]; h += S.parallelen(A.a, [{ p: 0, q: q[0], txt: "α" }, { p: 1, q: q[1], txt: "?", frage: true }]); }
      else if(A.art === "summe" && A.t === "drei") h += S.dreieck(A.a, A.b, { A: gr(A.a, l), B: gr(A.b, l), C: "?" });
      else if(A.art === "summe" && A.t === "gls") h += S.dreieck((180 - A.a) / 2, (180 - A.a) / 2, { A: "?", B: null, C: gr(A.a, l) });
      else if(A.art === "voll") h += S.voll(A.t === "voll3" ? [{ w: A.ks[0] * A.lsg, txt: A.ks[0] + "x" }, { w: A.ks[1] * A.lsg, txt: A.ks[1] + "x" }, { w: A.lsg, txt: "x", frage: true }] : A.L.map(function(w){ return { w: w, txt: gr(w, l) }; }).concat([{ w: A.lsg, txt: "x", frage: true }]));
      else if(A.art === "uhr") h += S.uhr(A.wh, A.wm);
    } catch(e){}
    return h;
  };
  K.einfach({ id: "wiK", vor: ".app > .tabs", verstecke: ".app > .tabs, #s_sch, #s_mess, #s_art, #s_par", typ: "math.winkel.mix", alt: ["math.winkel"], topics: ["winkel"], P: P, arten: ["art", "neben", "par", "summe", "voll", "uhr"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
