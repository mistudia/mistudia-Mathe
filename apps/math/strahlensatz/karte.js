// strahlensatz/karte.js – 20.12.2026: Ähnlichkeit & Strahlensatz in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Zahlen · 2 Kommazahlen · 3 Rückwärts & zusammengesetzt
// Arten:  Streckfaktor · 1. Strahlensatz · 2. Strahlensatz · Maßstab · Höhe messen · Flächen & Volumen
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Zahlen", "Kommazahlen", "Rückwärts & zusammengesetzt"], a: ["Streckfaktor", "1. Strahlensatz", "2. Strahlensatz", "Maßstab", "Höhe messen", "Flächen & Volumen"],
      q_k: "Ein Dreieck hat die Seiten {a}. Ein ähnliches Dreieck hat die Seiten {b}. Wie groß ist der Streckfaktor k?", q_kx: "Zwei Dreiecke sind ähnlich mit k = {k}. Die Seite im kleinen Dreieck ist {a} lang. Wie lang ist die entsprechende Seite im großen?",
      fig: "Zwei Strahlen von S werden von zwei parallelen Geraden geschnitten.", q_s1: "Es gilt SA = {sa}, SB = {sb} und SA′ = {sa2}. Berechne SB′.", q_s1r: "Es gilt SA = {sa}, AA′ = {aa} und SB = {sb}. Berechne BB′.", q_s2: "Es gilt SA = {sa}, SA′ = {sa2} und AB = {ab}. Berechne A′B′.", q_s2r: "Es gilt A′B′ = {ab2}, AB = {ab} und SA′ = {sa2}. Berechne SA.",
      q_m: "Auf einer Karte im Maßstab 1 : {m} sind zwei Orte {d} cm voneinander entfernt. Wie weit ist das in Wirklichkeit (in km)?", q_mr: "Zwei Orte sind in Wirklichkeit {w} km voneinander entfernt. Wie viele cm sind das auf einer Karte im Maßstab 1 : {m}?", q_mm: "Eine Strecke von {w} m ist auf einem Plan {d} cm lang. Wie lautet der Maßstab 1 : ?",
      q_h: "Ein {s} m langer Stab wirft einen {sch} m langen Schatten. Ein Baum wirft zur selben Zeit einen {bs} m langen Schatten. Wie hoch ist der Baum?", q_hd: "Du hältst ein {l} cm langes Lineal {a} cm vor dein Auge, sodass es einen {e} m entfernten Turm genau verdeckt. Wie hoch ist der Turm (in m)?",
      q_A: "Eine Figur wird mit k = {k} vergrößert. Ihre Fläche war {f} cm². Wie groß ist die neue Fläche?", q_V: "Ein Würfel wird mit k = {k} vergrößert. Sein Volumen war {f} cm³. Wie groß ist das neue Volumen?", q_Ak: "Die Fläche einer Figur wird durch Vergrößern {q}-mal so groß. Wie groß ist der Streckfaktor k?",
      h_k: "k = Bildstrecke : Originalstrecke", h_s1: "1. Strahlensatz: SA : SA′ = SB : SB′", h_s2: "2. Strahlensatz: SA : SA′ = AB : A′B′ (Abschnitte immer von S aus messen).", h_m: "1 cm auf der Karte = m cm in Wirklichkeit; 100 000 cm = 1 km.", h_h: "Stab und Baum mit Schatten bilden ähnliche Dreiecke.", h_A: "Längen · k, Flächen · k², Volumen · k³" },
    en: { st: ["Whole numbers", "Decimals", "Backwards & combined"], a: ["Scale factor", "Intercept theorem 1", "Intercept theorem 2", "Scale", "Measuring heights", "Areas & volumes"],
      q_k: "A triangle has sides {a}. A similar triangle has sides {b}. What is the scale factor k?", q_kx: "Two triangles are similar with k = {k}. A side of the small triangle is {a} long. How long is the matching side of the large one?",
      fig: "Two rays from S are cut by two parallel lines.", q_s1: "We know SA = {sa}, SB = {sb} and SA′ = {sa2}. Calculate SB′.", q_s1r: "We know SA = {sa}, AA′ = {aa} and SB = {sb}. Calculate BB′.", q_s2: "We know SA = {sa}, SA′ = {sa2} and AB = {ab}. Calculate A′B′.", q_s2r: "We know A′B′ = {ab2}, AB = {ab} and SA′ = {sa2}. Calculate SA.",
      q_m: "On a map with scale 1 : {m}, two places are {d} cm apart. How far is that in reality (in km)?", q_mr: "Two places are {w} km apart in reality. How many cm is that on a map with scale 1 : {m}?", q_mm: "A distance of {w} m is {d} cm long on a plan. What is the scale 1 : ?",
      q_h: "A stick {s} m long casts a shadow {sch} m long. At the same time a tree casts a shadow {bs} m long. How tall is the tree?", q_hd: "You hold a ruler {l} cm long {a} cm in front of your eye so that it exactly covers a tower {e} m away. How tall is the tower (in m)?",
      q_A: "A shape is enlarged with k = {k}. Its area was {f} cm². What is the new area?", q_V: "A cube is enlarged with k = {k}. Its volume was {f} cm³. What is the new volume?", q_Ak: "Enlarging a shape makes its area {q} times as large. What is the scale factor k?",
      h_k: "k = image length : original length", h_s1: "Intercept theorem 1: SA : SA′ = SB : SB′", h_s2: "Intercept theorem 2: SA : SA′ = AB : A′B′ (always measure from S).", h_m: "1 cm on the map = m cm in reality; 100 000 cm = 1 km.", h_h: "Stick and tree with their shadows form similar triangles.", h_A: "Lengths · k, areas · k², volumes · k³" },
    es: { st: ["Números enteros", "Decimales", "Al revés y compuesto"], a: ["Razón de semejanza", "Teorema de Tales 1", "Teorema de Tales 2", "Escala", "Medir alturas", "Áreas y volúmenes"],
      q_k: "Un triángulo tiene lados {a}. Uno semejante tiene lados {b}. ¿Cuál es la razón de semejanza k?", q_kx: "Dos triángulos son semejantes con k = {k}. Un lado del pequeño mide {a}. ¿Cuánto mide el lado correspondiente del grande?",
      fig: "Dos semirrectas desde S cortadas por dos rectas paralelas.", q_s1: "Se sabe SA = {sa}, SB = {sb} y SA′ = {sa2}. Calcula SB′.", q_s1r: "Se sabe SA = {sa}, AA′ = {aa} y SB = {sb}. Calcula BB′.", q_s2: "Se sabe SA = {sa}, SA′ = {sa2} y AB = {ab}. Calcula A′B′.", q_s2r: "Se sabe A′B′ = {ab2}, AB = {ab} y SA′ = {sa2}. Calcula SA.",
      q_m: "En un mapa a escala 1 : {m}, dos lugares están a {d} cm. ¿Cuál es la distancia real (en km)?", q_mr: "Dos lugares están a {w} km en realidad. ¿Cuántos cm son en un mapa a escala 1 : {m}?", q_mm: "Una distancia de {w} m mide {d} cm en un plano. ¿Cuál es la escala 1 : ?",
      q_h: "Un palo de {s} m da una sombra de {sch} m. A la misma hora un árbol da una sombra de {bs} m. ¿Qué altura tiene el árbol?", q_hd: "Sostienes una regla de {l} cm a {a} cm del ojo y tapa justo una torre a {e} m. ¿Qué altura tiene la torre (en m)?",
      q_A: "Una figura se amplía con k = {k}. Su área era {f} cm². ¿Cuál es la nueva área?", q_V: "Un cubo se amplía con k = {k}. Su volumen era {f} cm³. ¿Cuál es el nuevo volumen?", q_Ak: "Al ampliar una figura su área se hace {q} veces mayor. ¿Cuál es la razón k?",
      h_k: "k = longitud imagen : longitud original", h_s1: "Tales 1: SA : SA′ = SB : SB′", h_s2: "Tales 2: SA : SA′ = AB : A′B′ (mide siempre desde S).", h_m: "1 cm en el mapa = m cm en la realidad; 100 000 cm = 1 km.", h_h: "Palo y árbol con sus sombras forman triángulos semejantes.", h_A: "Longitudes · k, áreas · k², volúmenes · k³" },
    zh: { st: ["整数", "小数", "反推与综合"], a: ["相似比", "平行线分线段 1", "平行线分线段 2", "比例尺", "测高度", "面积与体积"],
      q_k: "一个三角形的边长为 {a}，与它相似的三角形边长为 {b}。相似比 k 是多少？", q_kx: "两个三角形相似，k = {k}。小三角形的一条边长 {a}。大三角形对应边长多少？",
      fig: "从 S 出发的两条射线被两条平行线所截。", q_s1: "已知 SA = {sa}，SB = {sb}，SA′ = {sa2}。求 SB′。", q_s1r: "已知 SA = {sa}，AA′ = {aa}，SB = {sb}。求 BB′。", q_s2: "已知 SA = {sa}，SA′ = {sa2}，AB = {ab}。求 A′B′。", q_s2r: "已知 A′B′ = {ab2}，AB = {ab}，SA′ = {sa2}。求 SA。",
      q_m: "在比例尺为 1 : {m} 的地图上，两地相距 {d} 厘米。实际距离是多少千米？", q_mr: "两地实际相距 {w} 千米。在比例尺 1 : {m} 的地图上是多少厘米？", q_mm: "实际 {w} 米的距离在图上长 {d} 厘米。比例尺是 1 : 多少？",
      q_h: "一根 {s} 米长的杆子影长 {sch} 米。同一时刻一棵树影长 {bs} 米。树有多高？", q_hd: "你把一把 {l} 厘米长的尺子放在眼前 {a} 厘米处，正好挡住 {e} 米外的一座塔。塔有多高（米）？",
      q_A: "一个图形按 k = {k} 放大，原面积 {f} 平方厘米。新面积是多少？", q_V: "一个正方体按 k = {k} 放大，原体积 {f} 立方厘米。新体积是多少？", q_Ak: "放大后图形的面积变为原来的 {q} 倍。相似比 k 是多少？",
      h_k: "k = 像的长度 ÷ 原来的长度", h_s1: "定理 1：SA : SA′ = SB : SB′", h_s2: "定理 2：SA : SA′ = AB : A′B′（线段都从 S 量起）。", h_m: "图上 1 厘米 = 实际 m 厘米；100 000 厘米 = 1 千米。", h_h: "杆子和树与影子构成相似三角形。", h_A: "长度 · k，面积 · k²，体积 · k³" },
    fr: { st: ["Nombres entiers", "Décimaux", "À l’envers et combiné"], a: ["Rapport", "Thalès 1", "Thalès 2", "Échelle", "Mesurer une hauteur", "Aires et volumes"],
      q_k: "Un triangle a pour côtés {a}. Un triangle semblable a pour côtés {b}. Quel est le rapport k ?", q_kx: "Deux triangles sont semblables avec k = {k}. Un côté du petit mesure {a}. Combien mesure le côté correspondant du grand ?",
      fig: "Deux demi-droites issues de S sont coupées par deux droites parallèles.", q_s1: "On sait SA = {sa}, SB = {sb} et SA′ = {sa2}. Calcule SB′.", q_s1r: "On sait SA = {sa}, AA′ = {aa} et SB = {sb}. Calcule BB′.", q_s2: "On sait SA = {sa}, SA′ = {sa2} et AB = {ab}. Calcule A′B′.", q_s2r: "On sait A′B′ = {ab2}, AB = {ab} et SA′ = {sa2}. Calcule SA.",
      q_m: "Sur une carte à l’échelle 1 : {m}, deux lieux sont à {d} cm. Quelle est la distance réelle (en km) ?", q_mr: "Deux lieux sont à {w} km en réalité. Combien de cm sur une carte à l’échelle 1 : {m} ?", q_mm: "Une distance de {w} m mesure {d} cm sur un plan. Quelle est l’échelle 1 : ?",
      q_h: "Un bâton de {s} m a une ombre de {sch} m. Au même moment un arbre a une ombre de {bs} m. Quelle est la hauteur de l’arbre ?", q_hd: "Tu tiens une règle de {l} cm à {a} cm de ton œil ; elle cache exactement une tour à {e} m. Quelle est la hauteur de la tour (en m) ?",
      q_A: "Une figure est agrandie avec k = {k}. Son aire était {f} cm². Quelle est la nouvelle aire ?", q_V: "Un cube est agrandi avec k = {k}. Son volume était {f} cm³. Quel est le nouveau volume ?", q_Ak: "En agrandissant une figure, son aire est multipliée par {q}. Quel est le rapport k ?",
      h_k: "k = longueur image : longueur d’origine", h_s1: "Thalès : SA : SA′ = SB : SB′", h_s2: "Thalès : SA : SA′ = AB : A′B′ (toujours mesurer depuis S).", h_m: "1 cm sur la carte = m cm en réalité ; 100 000 cm = 1 km.", h_h: "Bâton et arbre avec leurs ombres forment des triangles semblables.", h_A: "Longueurs · k, aires · k², volumes · k³" },
    ru: { st: ["Целые числа", "Десятичные дроби", "Обратные и составные"], a: ["Коэффициент подобия", "Теорема Фалеса 1", "Теорема о пропорциональных отрезках", "Масштаб", "Измерение высоты", "Площади и объёмы"],
      q_k: "Стороны треугольника {a}. Стороны подобного треугольника {b}. Чему равен коэффициент k?", q_kx: "Треугольники подобны с k = {k}. Сторона малого {a}. Какова соответствующая сторона большого?",
      fig: "Два луча из S пересечены двумя параллельными прямыми.", q_s1: "Известно SA = {sa}, SB = {sb}, SA′ = {sa2}. Найди SB′.", q_s1r: "Известно SA = {sa}, AA′ = {aa}, SB = {sb}. Найди BB′.", q_s2: "Известно SA = {sa}, SA′ = {sa2}, AB = {ab}. Найди A′B′.", q_s2r: "Известно A′B′ = {ab2}, AB = {ab}, SA′ = {sa2}. Найди SA.",
      q_m: "На карте масштаба 1 : {m} расстояние между пунктами {d} см. Каково оно в действительности (в км)?", q_mr: "Расстояние между пунктами {w} км. Сколько это см на карте масштаба 1 : {m}?", q_mm: "Отрезок в {w} м на плане имеет длину {d} см. Каков масштаб 1 : ?",
      q_h: "Палка длиной {s} м отбрасывает тень {sch} м. В то же время дерево отбрасывает тень {bs} м. Какова высота дерева?", q_hd: "Ты держишь линейку длиной {l} см в {a} см от глаза, и она точно закрывает башню в {e} м. Какова высота башни (в м)?",
      q_A: "Фигуру увеличили с k = {k}. Её площадь была {f} см². Какова новая площадь?", q_V: "Куб увеличили с k = {k}. Его объём был {f} см³. Каков новый объём?", q_Ak: "При увеличении площадь фигуры стала в {q} раз больше. Чему равен k?",
      h_k: "k = длина образа : длина оригинала", h_s1: "SA : SA′ = SB : SB′", h_s2: "SA : SA′ = AB : A′B′ (отрезки всегда от S).", h_m: "1 см на карте = m см на местности; 100 000 см = 1 км.", h_h: "Палка и дерево с тенями образуют подобные треугольники.", h_A: "Длины · k, площади · k², объёмы · k³" },
    ar: { st: ["أعداد صحيحة", "أعداد عشرية", "عكسيًا ومركّبة"], a: ["معامل التشابه", "مبرهنة طاليس 1", "مبرهنة طاليس 2", "مقياس الرسم", "قياس الارتفاع", "المساحات والحجوم"],
      q_k: "أضلاع مثلث {a}. وأضلاع مثلث مشابه له {b}. ما معامل التشابه k؟", q_kx: "مثلثان متشابهان بـ k = {k}. ضلع في الصغير طوله {a}. ما طول الضلع المقابل في الكبير؟",
      fig: "شعاعان من S يقطعهما مستقيمان متوازيان.", q_s1: "نعلم SA = {sa} وSB = {sb} وSA′ = {sa2}. احسب SB′.", q_s1r: "نعلم SA = {sa} وAA′ = {aa} وSB = {sb}. احسب BB′.", q_s2: "نعلم SA = {sa} وSA′ = {sa2} وAB = {ab}. احسب A′B′.", q_s2r: "نعلم A′B′ = {ab2} وAB = {ab} وSA′ = {sa2}. احسب SA.",
      q_m: "على خريطة بمقياس 1 : {m} المسافة بين مكانين {d} سم. كم هي في الواقع (بالكيلومتر)؟", q_mr: "المسافة بين مكانين {w} كم. كم سنتيمترًا على خريطة بمقياس 1 : {m}؟", q_mm: "مسافة {w} م طولها على مخطط {d} سم. ما المقياس 1 : ؟",
      q_h: "عصا طولها {s} م ظلها {sch} م. في الوقت نفسه ظل شجرة {bs} م. ما ارتفاع الشجرة؟", q_hd: "تمسك مسطرة طولها {l} سم على بعد {a} سم من عينك فتغطي برجًا على بعد {e} م تمامًا. ما ارتفاع البرج (بالمتر)؟",
      q_A: "كُبّر شكل بـ k = {k}. كانت مساحته {f} سم². ما المساحة الجديدة؟", q_V: "كُبّر مكعب بـ k = {k}. كان حجمه {f} سم³. ما الحجم الجديد؟", q_Ak: "بعد التكبير صارت مساحة الشكل {q} أضعاف. ما معامل التشابه k؟",
      h_k: "k = طول الصورة : الطول الأصلي", h_s1: "SA : SA′ = SB : SB′", h_s2: "SA : SA′ = AB : A′B′ (القياس دائمًا من S).", h_m: "1 سم على الخريطة = m سم في الواقع؛ 100 000 سم = 1 كم.", h_h: "العصا والشجرة مع ظليهما تكوّنان مثلثين متشابهين.", h_A: "الأطوال · k، المساحات · k²، الحجوم · k³" },
    ja: { st: ["整数", "小数", "逆算と組み合わせ"], a: ["相似比", "平行線と線分の比 1", "平行線と線分の比 2", "縮尺", "高さを測る", "面積と体積"],
      q_k: "三角形の辺が {a}。相似な三角形の辺が {b}。相似比 k は？", q_kx: "2つの三角形は k = {k} で相似。小さい三角形の辺は {a}。大きい三角形の対応する辺は？",
      fig: "S から出る2本の半直線が、平行な2本の直線と交わっている。", q_s1: "SA = {sa}、SB = {sb}、SA′ = {sa2}。SB′ を求めよう。", q_s1r: "SA = {sa}、AA′ = {aa}、SB = {sb}。BB′ を求めよう。", q_s2: "SA = {sa}、SA′ = {sa2}、AB = {ab}。A′B′ を求めよう。", q_s2r: "A′B′ = {ab2}、AB = {ab}、SA′ = {sa2}。SA を求めよう。",
      q_m: "縮尺 1 : {m} の地図で2地点の間は {d} cm。実際は何 km？", q_mr: "2地点は実際に {w} km はなれている。縮尺 1 : {m} の地図では何 cm？", q_mm: "{w} m の長さが図面では {d} cm。縮尺は 1 : いくつ？",
      q_h: "長さ {s} m の棒のかげは {sch} m。同じときに木のかげは {bs} m。木の高さは？", q_hd: "長さ {l} cm の定規を目の前 {a} cm に持つと、{e} m 先の塔がちょうどかくれる。塔の高さは何 m？",
      q_A: "図形を k = {k} で拡大する。もとの面積は {f} cm²。新しい面積は？", q_V: "立方体を k = {k} で拡大する。もとの体積は {f} cm³。新しい体積は？", q_Ak: "拡大すると面積が {q} 倍になった。相似比 k は？",
      h_k: "k = 像の長さ ÷ もとの長さ", h_s1: "SA : SA′ = SB : SB′", h_s2: "SA : SA′ = AB : A′B′（長さは S から測る）。", h_m: "地図の 1 cm = 実際の m cm、100 000 cm = 1 km。", h_h: "棒と木とかげで相似な三角形ができる。", h_A: "長さ · k、面積 · k²、体積 · k³" },
    pt: { st: ["Números inteiros", "Decimais", "Ao contrário e combinado"], a: ["Razão de semelhança", "Teorema de Tales 1", "Teorema de Tales 2", "Escala", "Medir alturas", "Áreas e volumes"],
      q_k: "Um triângulo tem lados {a}. Um semelhante tem lados {b}. Qual é a razão de semelhança k?", q_kx: "Dois triângulos são semelhantes com k = {k}. Um lado do menor mede {a}. Quanto mede o lado correspondente do maior?",
      fig: "Duas semirretas a partir de S são cortadas por duas retas paralelas.", q_s1: "Sabemos SA = {sa}, SB = {sb} e SA′ = {sa2}. Calcule SB′.", q_s1r: "Sabemos SA = {sa}, AA′ = {aa} e SB = {sb}. Calcule BB′.", q_s2: "Sabemos SA = {sa}, SA′ = {sa2} e AB = {ab}. Calcule A′B′.", q_s2r: "Sabemos A′B′ = {ab2}, AB = {ab} e SA′ = {sa2}. Calcule SA.",
      q_m: "Num mapa na escala 1 : {m}, dois lugares estão a {d} cm. Qual é a distância real (em km)?", q_mr: "Dois lugares estão a {w} km na realidade. Quantos cm são num mapa na escala 1 : {m}?", q_mm: "Uma distância de {w} m tem {d} cm numa planta. Qual é a escala 1 : ?",
      q_h: "Uma vara de {s} m faz uma sombra de {sch} m. Ao mesmo tempo, uma árvore faz uma sombra de {bs} m. Qual é a altura da árvore?", q_hd: "Você segura uma régua de {l} cm a {a} cm do olho e ela cobre exatamente uma torre a {e} m. Qual é a altura da torre (em m)?",
      q_A: "Uma figura é ampliada com k = {k}. Sua área era {f} cm². Qual é a nova área?", q_V: "Um cubo é ampliado com k = {k}. Seu volume era {f} cm³. Qual é o novo volume?", q_Ak: "Ao ampliar uma figura, sua área fica {q} vezes maior. Qual é a razão k?",
      h_k: "k = comprimento da imagem : comprimento original", h_s1: "Tales: SA : SA′ = SB : SB′", h_s2: "Tales: SA : SA′ = AB : A′B′ (meça sempre a partir de S).", h_m: "1 cm no mapa = m cm na realidade; 100 000 cm = 1 km.", h_h: "Vara e árvore com as sombras formam triângulos semelhantes.", h_A: "Comprimentos · k, áreas · k², volumes · k³" },
    it: { st: ["Numeri interi", "Decimali", "Al contrario e combinato"], a: ["Rapporto di similitudine", "Teorema di Talete 1", "Teorema di Talete 2", "Scala", "Misurare altezze", "Aree e volumi"],
      q_k: "Un triangolo ha lati {a}. Uno simile ha lati {b}. Qual è il rapporto di similitudine k?", q_kx: "Due triangoli sono simili con k = {k}. Un lato del piccolo misura {a}. Quanto misura il lato corrispondente del grande?",
      fig: "Due semirette uscenti da S sono tagliate da due rette parallele.", q_s1: "Si sa SA = {sa}, SB = {sb} e SA′ = {sa2}. Calcola SB′.", q_s1r: "Si sa SA = {sa}, AA′ = {aa} e SB = {sb}. Calcola BB′.", q_s2: "Si sa SA = {sa}, SA′ = {sa2} e AB = {ab}. Calcola A′B′.", q_s2r: "Si sa A′B′ = {ab2}, AB = {ab} e SA′ = {sa2}. Calcola SA.",
      q_m: "Su una carta in scala 1 : {m} due località distano {d} cm. Quanto distano in realtà (in km)?", q_mr: "Due località distano {w} km in realtà. Quanti cm sono su una carta in scala 1 : {m}?", q_mm: "Una distanza di {w} m è lunga {d} cm su una pianta. Qual è la scala 1 : ?",
      q_h: "Un bastone di {s} m fa un’ombra di {sch} m. Nello stesso momento un albero fa un’ombra di {bs} m. Quanto è alto l’albero?", q_hd: "Tieni un righello di {l} cm a {a} cm dall’occhio e copre esattamente una torre a {e} m. Quanto è alta la torre (in m)?",
      q_A: "Una figura viene ingrandita con k = {k}. La sua area era {f} cm². Qual è la nuova area?", q_V: "Un cubo viene ingrandito con k = {k}. Il suo volume era {f} cm³. Qual è il nuovo volume?", q_Ak: "Ingrandendo una figura, la sua area diventa {q} volte più grande. Qual è k?",
      h_k: "k = lunghezza immagine : lunghezza originale", h_s1: "Talete: SA : SA′ = SB : SB′", h_s2: "Talete: SA : SA′ = AB : A′B′ (misura sempre da S).", h_m: "1 cm sulla carta = m cm nella realtà; 100 000 cm = 1 km.", h_h: "Bastone e albero con le ombre formano triangoli simili.", h_A: "Lunghezze · k, aree · k², volumi · k³" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function cm(x, l){ return '<bdi dir="ltr">' + z(x, l) + " cm</bdi>"; }
  function kf(st){ return st === 1 ? wahl([2, 3, 4]) : st === 2 ? wahl([1.5, 2.5, 0.5, 1.2, 3.5]) : wahl([1.5, 2.5, 0.8, 1.25, 4]); }
  function rund(A){ if(!Number.isInteger(A.lsg * 10)){ A.tol = 0.006; A.stellen = 2; A.rund = 2; } }
  // Strahlensatz-Figur
  function bild(){ var W = 280, H = 150; return '<svg class="mk-svg" direction="ltr" style="direction:ltr" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" rx="10" fill="#FFFFFF"/>' +
    '<line x1="20" y1="120" x2="265" y2="20" stroke="#1E3A8A" stroke-width="2"/><line x1="20" y1="120" x2="265" y2="135" stroke="#1E3A8A" stroke-width="2"/>' +
    '<line x1="110" y1="83" x2="110" y2="126" stroke="#EA580C" stroke-width="2.5"/><line x1="215" y1="40" x2="215" y2="132" stroke="#EA580C" stroke-width="2.5"/>' +
    '<g font-size="13" font-weight="700" fill="#0B1E3F"><text x="8" y="116">S</text><text x="104" y="76">A</text><text x="104" y="144">B</text><text x="209" y="33">A′</text><text x="209" y="148">B′</text></g></svg>'; }
  function gen(st, art){
    var A = { ein: "zahl" }, k;
    switch(art){
      case "k": { var a = [rnd(2, 6), rnd(3, 7), rnd(4, 8)]; k = kf(st); if(st === 3 && Math.random() < 0.5){ A.typ = "kx"; A.k = k; A.a = a[0]; A.lsg = r(k * a[0], 4); return A; } A.typ = "k"; A.a = a; A.b = a.map(function(x){ return r(x * k, 4); }); A.lsg = k; return A; }
      case "s1": { var sa = rnd(2, 8), sb = rnd(2, 8); k = kf(st); if(st === 3){ A.typ = "s1r"; A.sa = sa; A.aa = r(sa * (k - 1), 4); A.sb = sb; A.lsg = r(sb * (k - 1), 4); if(k <= 1){ A.aa = r(sa * k, 4); A.lsg = r(sb * k, 4); } rund(A); return A; } A.typ = "s1"; A.sa = sa; A.sb = sb; A.sa2 = r(sa * k, 4); A.lsg = r(sb * k, 4); rund(A); return A; }
      case "s2": { var sa3 = rnd(2, 8), ab = rnd(2, 7); k = kf(st); if(st === 3){ A.typ = "s2r"; A.sa2 = r(sa3 * k, 4); A.ab = ab; A.ab2 = r(ab * k, 4); A.lsg = sa3; return A; } A.typ = "s2"; A.sa = sa3; A.sa2 = r(sa3 * k, 4); A.ab = ab; A.lsg = r(ab * k, 4); rund(A); return A; }
      case "m": { var m = wahl(st === 1 ? [25000, 50000, 100000] : [20000, 75000, 200000, 250000]); if(st === 3){ A.typ = "mm"; A.d = rnd(2, 12); m = wahl([50, 100, 200, 500, 1000]); A.w = A.d * m / 100; A.lsg = m; return A; }
        if(Math.random() < 0.5 || st === 1){ A.typ = "m"; A.m = m; A.d = st === 1 ? rnd(2, 12) : rnd(15, 95) / 10; A.lsg = r(A.d * m / 100000, 4); A.einheit = "km"; return A; } A.typ = "mr"; A.m = m; A.w = rnd(2, 40) / 2; A.lsg = r(A.w * 100000 / m, 4); rund(A); A.einheit = "cm"; return A; }
      case "h": if(st < 3){ A.typ = "h"; A.s = st === 1 ? wahl([1, 2]) : wahl([1.5, 1.2, 0.8]); k = kf(st) * wahl([2, 3, 4]); A.sch = st === 1 ? A.s * wahl([1, 2]) : r(A.s * wahl([0.5, 1.5, 2]), 2); A.bs = r(A.sch * k, 2); A.lsg = r(A.s * k, 4); rund(A); A.einheit = "m"; return A; }
        A.typ = "hd"; A.l = wahl([10, 15, 20, 30]); A.a = wahl([50, 60, 75]); A.e = wahl([100, 150, 200, 300]); A.lsg = r(A.l / A.a * A.e, 4); rund(A); A.einheit = "m"; return A;
      default: k = st === 1 ? wahl([2, 3]) : wahl([1.5, 2.5, 3, 4]); A.f = rnd(2, 20) * (st === 1 ? 1 : 2);
        if(st === 3){ if(Math.random() < 0.5){ A.typ = "V"; A.k = wahl([2, 3]); A.lsg = A.f * Math.pow(A.k, 3); A.einheit = "cm³"; return A; } A.typ = "Ak"; A.q = wahl([4, 9, 16, 25, 2.25, 6.25]); A.lsg = r(Math.sqrt(A.q), 4); return A; }
        A.typ = "A"; A.k = k; A.lsg = r(A.f * k * k, 4); A.einheit = "cm²"; return A;
    }
  }
  function frage(A, l){
    var q = function(key, v){ var s = E(T(key, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return "<p>" + s + "</p>"; }, rd = A.rund ? '<p class="mk-tipp">' + E(T("runden2", null, l)) + "</p>" : "", fig = "<p>" + E(T("fig", null, l)) + '</p><div class="mk-bild">' + bild() + "</div>";
    switch(A.typ){
      case "k": return q("q_k", { a: '<bdi dir="ltr">' + A.a.map(function(x){ return z(x, l); }).join(" · ") + " cm</bdi>", b: '<bdi dir="ltr">' + A.b.map(function(x){ return z(x, l); }).join(" · ") + " cm</bdi>" });
      case "kx": return q("q_kx", { k: z(A.k, l), a: cm(A.a, l) });
      case "s1": return fig + q("q_s1", { sa: cm(A.sa, l), sb: cm(A.sb, l), sa2: cm(A.sa2, l) }) + rd;
      case "s1r": return fig + q("q_s1r", { sa: cm(A.sa, l), aa: cm(A.aa, l), sb: cm(A.sb, l) }) + rd;
      case "s2": return fig + q("q_s2", { sa: cm(A.sa, l), sa2: cm(A.sa2, l), ab: cm(A.ab, l) }) + rd;
      case "s2r": return fig + q("q_s2r", { ab2: cm(A.ab2, l), ab: cm(A.ab, l), sa2: cm(A.sa2, l) });
      case "m": return q("q_m", { m: A.m.toLocaleString(l === "ar" ? "en" : l), d: z(A.d, l) });
      case "mr": return q("q_mr", { m: A.m.toLocaleString(l === "ar" ? "en" : l), w: z(A.w, l) }) + rd;
      case "mm": return q("q_mm", { w: z(A.w, l), d: z(A.d, l) });
      case "h": return q("q_h", { s: z(A.s, l), sch: z(A.sch, l), bs: z(A.bs, l) }) + rd;
      case "hd": return q("q_hd", { l: A.l, a: A.a, e: A.e }) + rd;
      default: return q("q_" + A.typ, { k: z(A.k, l), f: z(A.f, l), q: z(A.q, l) });
    }
  }
  function weg(A, l){
    var Z = K.zeile, b = function(x){ return "<b>" + z(x, l) + "</b>"; };
    switch(A.typ){
      case "k": return Z("k", z(A.b[0], l) + " : " + z(A.a[0], l) + " = " + b(A.lsg));
      case "kx": return Z("", z(A.a, l) + " · " + z(A.k, l) + " = " + b(A.lsg) + " cm");
      case "s1": return Z("SB′ = SB · SA′ : SA", z(A.sb, l) + " · " + z(A.sa2, l) + " : " + z(A.sa, l) + " = " + b(A.lsg) + " cm");
      case "s1r": return Z("AA′ : SA = BB′ : SB", "BB′ = " + z(A.sb, l) + " · " + z(A.aa, l) + " : " + z(A.sa, l) + " = " + b(A.lsg) + " cm");
      case "s2": return Z("A′B′ = AB · SA′ : SA", z(A.ab, l) + " · " + z(A.sa2, l) + " : " + z(A.sa, l) + " = " + b(A.lsg) + " cm");
      case "s2r": return Z("SA = SA′ · AB : A′B′", z(A.sa2, l) + " · " + z(A.ab, l) + " : " + z(A.ab2, l) + " = " + b(A.lsg) + " cm");
      case "m": return Z("", z(A.d, l) + " cm · " + A.m + " = " + z(A.d * A.m, l) + " cm = " + b(A.lsg) + " km");
      case "mr": return Z("", z(A.w, l) + " km = " + z(A.w * 100000, l) + " cm; : " + A.m + " = " + b(A.lsg) + " cm");
      case "mm": return Z("", z(A.w, l) + " m = " + z(A.w * 100, l) + " cm; " + z(A.w * 100, l) + " : " + A.d + " = " + b(A.lsg) + " ⇒ 1 : " + A.lsg);
      case "h": return Z("h : " + z(A.bs, l) + " = " + z(A.s, l) + " : " + z(A.sch, l), "h = " + z(A.bs, l) + " · " + z(A.s, l) + " : " + z(A.sch, l) + " = " + b(A.lsg) + " m");
      case "hd": return Z("h : " + A.e + " m = " + A.l + " cm : " + A.a + " cm", "h = " + A.e + " · " + A.l + " : " + A.a + " = " + b(A.lsg) + " m");
      case "A": return Z("A · k²", z(A.f, l) + " · " + z(A.k, l) + "² = " + b(A.lsg) + " cm²");
      case "V": return Z("V · k³", z(A.f, l) + " · " + A.k + "³ = " + b(A.lsg) + " cm³");
      default: return Z("k² = " + z(A.q, l), "k = √" + z(A.q, l) + " = " + b(A.lsg));
    }
  }
  function hinweise(A, l){ return [T({ k: "h_k", s1: "h_s1", s2: "h_s2", m: "h_m", h: "h_h", fl: "h_A" }[A.art], null, l)]; }
  K.einfach({ id: "ssK", typ: "math.strahlensatz.mix", alt: ["math.strahlensatz"], topics: ["aehnlichkeit"], P: P, arten: ["k", "s1", "s2", "m", "h", "fl"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
