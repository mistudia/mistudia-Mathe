// trigonometrie/karte.js – 20.12.2026: Trigonometrie im rechtwinkligen Dreieck in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Begriffe & besondere Winkel · 2 Seiten und Winkel berechnen · 3 Rückwärts & zwei Schritte
// Arten:  Seiten benennen · sin, cos, tan aufstellen · Seite berechnen · Winkel berechnen · Werte · Sachaufgabe
// Die bisherige Übung (math.trigonometrie) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Begriffe & besondere Winkel", "Seiten und Winkel berechnen", "Rückwärts & zwei Schritte"], a: ["Seiten benennen", "sin, cos, tan aufstellen", "Seite berechnen", "Winkel berechnen", "Werte", "Sachaufgabe"], klass: "Klassische Übung",
      gk: "Gegenkathete", ak: "Ankathete", hy: "Hypotenuse", q_begriff: "Welche Seite ist die {r} von {w}?", q_verh: "Welcher Bruch ist {f} {w}?", q_cos: "Es gilt sin α = {s} (α spitz). Berechne cos α.", q_seite: "Berechne die Seite {x}.", q_winkel: "Berechne den Winkel {w}.", q_wert: "Berechne:",
      q_rampe: "Eine Rampe ist {c} lang und steigt mit {w} an. Wie hoch ist sie?", q_leiter: "Eine {c} lange Leiter lehnt im Winkel {w} zum Boden an einer Wand. Wie hoch reicht sie?", q_schatten: "Die Sonne steht {w} hoch. Ein Baum wirft einen {b} langen Schatten. Wie hoch ist der Baum?", q_turm: "Du stehst {d} vor einem Turm und siehst die Spitze unter {w}. Deine Augen sind {e} über dem Boden. Wie hoch ist der Turm?",
      runden: "Runde auf eine Nachkommastelle.", runden2: "Runde auf zwei Nachkommastellen.", gegen: "gegenüber von {w}", liegt: "liegt an {w}, ist aber nicht die Hypotenuse", rechter: "gegenüber vom rechten Winkel", pyth: "sin² α + cos² α = 1", augen: "plus Augenhöhe",
      h_begriff: "Die Hypotenuse liegt gegenüber vom rechten Winkel. Die Gegenkathete liegt gegenüber vom Winkel.", h_verh: "sin = GK : H · cos = AK : H · tan = GK : AK", h_seite: "Welche Seiten sind gegeben und gesucht? Dann passt sin, cos oder tan.", h_winkel: "Verhältnis ausrechnen, dann sin⁻¹, cos⁻¹ oder tan⁻¹.", h_wert: "Merke: sin 30° = 0,5 · cos 60° = 0,5 · tan 45° = 1", h_wert3: "Am Einheitskreis: sin = y-Wert, cos = x-Wert.", h_sach: "Zeichne ein rechtwinkliges Dreieck und markiere den Winkel." },
    en: { st: ["Terms & special angles", "Calculating sides and angles", "Backwards & two steps"], a: ["Naming sides", "Setting up sin, cos, tan", "Find a side", "Find an angle", "Values", "Word problem"], klass: "Classic practice",
      gk: "opposite side", ak: "adjacent side", hy: "hypotenuse", q_begriff: "Which side is the {r} of {w}?", q_verh: "Which fraction is {f} {w}?", q_cos: "We know sin α = {s} (α acute). Calculate cos α.", q_seite: "Find the side {x}.", q_winkel: "Find the angle {w}.", q_wert: "Calculate:",
      q_rampe: "A ramp is {c} long and rises at {w}. How high is it?", q_leiter: "A {c} ladder leans against a wall at an angle of {w} to the ground. How high does it reach?", q_schatten: "The sun is {w} above the horizon. A tree casts a {b} shadow. How tall is the tree?", q_turm: "You stand {d} from a tower and see the top at an angle of {w}. Your eyes are {e} above the ground. How tall is the tower?",
      runden: "Round to one decimal place.", runden2: "Round to two decimal places.", gegen: "opposite {w}", liegt: "next to {w}, but not the hypotenuse", rechter: "opposite the right angle", pyth: "sin² α + cos² α = 1", augen: "plus eye height",
      h_begriff: "The hypotenuse is opposite the right angle. The opposite side is opposite the angle.", h_verh: "sin = opp : hyp · cos = adj : hyp · tan = opp : adj", h_seite: "Which sides are given and which one is wanted? Then choose sin, cos or tan.", h_winkel: "Work out the ratio, then use sin⁻¹, cos⁻¹ or tan⁻¹.", h_wert: "Remember: sin 30° = 0.5 · cos 60° = 0.5 · tan 45° = 1", h_wert3: "On the unit circle: sin = y-value, cos = x-value.", h_sach: "Draw a right-angled triangle and mark the angle." },
    es: { st: ["Términos y ángulos especiales", "Calcular lados y ángulos", "Al revés y dos pasos"], a: ["Nombrar lados", "Plantear sen, cos, tan", "Calcular un lado", "Calcular un ángulo", "Valores", "Problema"], klass: "Práctica clásica",
      gk: "cateto opuesto", ak: "cateto contiguo", hy: "hipotenusa", q_begriff: "¿Qué lado es el {r} de {w}?", q_verh: "¿Qué fracción es {f} {w}?", q_cos: "Se sabe que sen α = {s} (α agudo). Calcula cos α.", q_seite: "Calcula el lado {x}.", q_winkel: "Calcula el ángulo {w}.", q_wert: "Calcula:",
      q_rampe: "Una rampa mide {c} y sube con {w}. ¿Qué altura tiene?", q_leiter: "Una escalera de {c} se apoya en una pared formando {w} con el suelo. ¿Hasta qué altura llega?", q_schatten: "El sol está a {w} de altura. Un árbol da una sombra de {b}. ¿Cuánto mide el árbol?", q_turm: "Estás a {d} de una torre y ves la punta con un ángulo de {w}. Tus ojos están a {e} del suelo. ¿Qué altura tiene la torre?",
      runden: "Redondea a una cifra decimal.", runden2: "Redondea a dos cifras decimales.", gegen: "enfrente de {w}", liegt: "junto a {w}, pero no es la hipotenusa", rechter: "enfrente del ángulo recto", pyth: "sen² α + cos² α = 1", augen: "más la altura de los ojos",
      h_begriff: "La hipotenusa está enfrente del ángulo recto. El cateto opuesto está enfrente del ángulo.", h_verh: "sen = op : hip · cos = cont : hip · tan = op : cont", h_seite: "¿Qué lados se dan y cuál se busca? Elige sen, cos o tan.", h_winkel: "Calcula la razón y luego sen⁻¹, cos⁻¹ o tan⁻¹.", h_wert: "Recuerda: sen 30° = 0,5 · cos 60° = 0,5 · tan 45° = 1", h_wert3: "En la circunferencia unidad: sen = valor y, cos = valor x.", h_sach: "Dibuja un triángulo rectángulo y marca el ángulo." },
    zh: { st: ["名称和特殊角", "求边和角", "反推和两步计算"], a: ["说出边的名称", "写出 sin、cos、tan", "求边", "求角", "三角函数值", "应用题"], klass: "经典练习",
      gk: "对边", ak: "邻边", hy: "斜边", q_begriff: "哪条边是{w}的{r}？", q_verh: "{f} {w} 等于哪个分数？", q_cos: "已知 sin α = {s}（α 为锐角）。求 cos α。", q_seite: "求边 {x}。", q_winkel: "求角 {w}。", q_wert: "计算：",
      q_rampe: "一个斜坡长 {c}，倾斜角为 {w}。它有多高？", q_leiter: "一架 {c} 长的梯子靠在墙上，与地面成 {w}。梯子能够到多高？", q_schatten: "太阳高度角为 {w}。一棵树的影子长 {b}。树有多高？", q_turm: "你站在离塔 {d} 的地方，看塔顶的仰角是 {w}。你的眼睛离地 {e}。塔有多高？",
      runden: "保留一位小数。", runden2: "保留两位小数。", gegen: "在{w}对面", liegt: "挨着{w}，但不是斜边", rechter: "在直角对面", pyth: "sin² α + cos² α = 1", augen: "加上眼睛的高度",
      h_begriff: "斜边对着直角，对边对着这个角。", h_verh: "sin = 对边 : 斜边 · cos = 邻边 : 斜边 · tan = 对边 : 邻边", h_seite: "已知哪些边，求哪条边？再选 sin、cos 或 tan。", h_winkel: "先算比值，再用 sin⁻¹、cos⁻¹ 或 tan⁻¹。", h_wert: "记住：sin 30° = 0.5 · cos 60° = 0.5 · tan 45° = 1", h_wert3: "在单位圆上：sin = y 值，cos = x 值。", h_sach: "画一个直角三角形，标出这个角。" },
    fr: { st: ["Vocabulaire et angles remarquables", "Calculer côtés et angles", "À l’envers et en deux étapes"], a: ["Nommer les côtés", "Écrire sin, cos, tan", "Calculer un côté", "Calculer un angle", "Valeurs", "Problème"], klass: "Exercice classique",
      gk: "côté opposé", ak: "côté adjacent", hy: "hypoténuse", q_begriff: "Quel côté est le {r} à {w} ?", q_verh: "Quelle fraction est égale à {f} {w} ?", q_cos: "On sait que sin α = {s} (α aigu). Calcule cos α.", q_seite: "Calcule le côté {x}.", q_winkel: "Calcule l’angle {w}.", q_wert: "Calcule :",
      q_rampe: "Une rampe mesure {c} et monte avec un angle de {w}. Quelle est sa hauteur ?", q_leiter: "Une échelle de {c} est appuyée contre un mur avec un angle de {w} par rapport au sol. Jusqu’à quelle hauteur monte-t-elle ?", q_schatten: "Le soleil est à {w} au-dessus de l’horizon. Un arbre a une ombre de {b}. Quelle est la hauteur de l’arbre ?", q_turm: "Tu es à {d} d’une tour et tu vois le sommet sous un angle de {w}. Tes yeux sont à {e} du sol. Quelle est la hauteur de la tour ?",
      runden: "Arrondis au dixième.", runden2: "Arrondis au centième.", gegen: "en face de {w}", liegt: "à côté de {w}, mais pas l’hypoténuse", rechter: "en face de l’angle droit", pyth: "sin² α + cos² α = 1", augen: "plus la hauteur des yeux",
      h_begriff: "L’hypoténuse est en face de l’angle droit. Le côté opposé est en face de l’angle.", h_verh: "sin = opp : hyp · cos = adj : hyp · tan = opp : adj", h_seite: "Quels côtés sont donnés, lequel est cherché ? Choisis alors sin, cos ou tan.", h_winkel: "Calcule le rapport, puis sin⁻¹, cos⁻¹ ou tan⁻¹.", h_wert: "À retenir : sin 30° = 0,5 · cos 60° = 0,5 · tan 45° = 1", h_wert3: "Sur le cercle trigonométrique : sin = ordonnée, cos = abscisse.", h_sach: "Dessine un triangle rectangle et marque l’angle." },
    ru: { st: ["Названия и особые углы", "Вычисляем стороны и углы", "Обратные задачи и два шага"], a: ["Назови стороны", "Составь sin, cos, tg", "Найди сторону", "Найди угол", "Значения", "Текстовая задача"], klass: "Классическое упражнение",
      gk: "противолежащий катет", ak: "прилежащий катет", hy: "гипотенуза", q_begriff: "Какая сторона – {r} для угла {w}?", q_verh: "Какая дробь равна {f} {w}?", q_cos: "Известно: sin α = {s} (α острый). Найди cos α.", q_seite: "Найди сторону {x}.", q_winkel: "Найди угол {w}.", q_wert: "Вычисли:",
      q_rampe: "Пандус длиной {c} поднимается под углом {w}. Какова его высота?", q_leiter: "Лестница длиной {c} приставлена к стене под углом {w} к земле. На какую высоту она достаёт?", q_schatten: "Солнце стоит на высоте {w}. Дерево отбрасывает тень длиной {b}. Какова высота дерева?", q_turm: "Ты стоишь в {d} от башни и видишь её верх под углом {w}. Твои глаза на высоте {e}. Какова высота башни?",
      runden: "Округли до десятых.", runden2: "Округли до сотых.", gegen: "напротив угла {w}", liegt: "прилегает к углу {w}, но не гипотенуза", rechter: "напротив прямого угла", pyth: "sin² α + cos² α = 1", augen: "плюс высота глаз",
      h_begriff: "Гипотенуза лежит напротив прямого угла. Противолежащий катет – напротив угла.", h_verh: "sin = прот. : гип. · cos = прил. : гип. · tg = прот. : прил.", h_seite: "Какие стороны даны и какую ищем? Тогда выбирай sin, cos или tg.", h_winkel: "Вычисли отношение, затем arcsin, arccos или arctg.", h_wert: "Запомни: sin 30° = 0,5 · cos 60° = 0,5 · tg 45° = 1", h_wert3: "На единичной окружности: sin = y, cos = x.", h_sach: "Нарисуй прямоугольный треугольник и отметь угол." },
    ar: { st: ["المصطلحات والزوايا الخاصة", "حساب الأضلاع والزوايا", "عكسيًا وبخطوتين"], a: ["تسمية الأضلاع", "كتابة sin وcos وtan", "حساب ضلع", "حساب زاوية", "القيم", "مسألة"], klass: "التمرين التقليدي",
      gk: "الضلع المقابل", ak: "الضلع المجاور", hy: "الوتر", q_begriff: "أي ضلع هو {r} للزاوية {w}؟", q_verh: "أي كسر يساوي {f} {w}؟", q_cos: "نعلم أن sin α = {s} (α حادة). احسب cos α.", q_seite: "احسب الضلع {x}.", q_winkel: "احسب الزاوية {w}.", q_wert: "احسب:",
      q_rampe: "منحدر طوله {c} ويرتفع بزاوية {w}. ما ارتفاعه؟", q_leiter: "سُلّم طوله {c} مستند إلى جدار بزاوية {w} مع الأرض. إلى أي ارتفاع يصل؟", q_schatten: "ارتفاع الشمس {w}. ظل شجرة طوله {b}. ما ارتفاع الشجرة؟", q_turm: "تقف على بعد {d} من برج وترى قمته بزاوية {w}. عيناك على ارتفاع {e}. ما ارتفاع البرج؟",
      runden: "قرّب لمنزلة عشرية واحدة.", runden2: "قرّب لمنزلتين عشريتين.", gegen: "مقابل الزاوية {w}", liegt: "بجانب الزاوية {w} وليس الوتر", rechter: "مقابل الزاوية القائمة", pyth: "sin² α + cos² α = 1", augen: "زائد ارتفاع العينين",
      h_begriff: "الوتر يقابل الزاوية القائمة، والضلع المقابل يقابل الزاوية.", h_verh: "sin = المقابل : الوتر · cos = المجاور : الوتر · tan = المقابل : المجاور", h_seite: "ما الأضلاع المعطاة وما المطلوب؟ ثم اختر sin أو cos أو tan.", h_winkel: "احسب النسبة ثم استخدم sin⁻¹ أو cos⁻¹ أو tan⁻¹.", h_wert: "تذكّر: sin 30° = 0.5 · cos 60° = 0.5 · tan 45° = 1", h_wert3: "على دائرة الوحدة: sin = قيمة y، cos = قيمة x.", h_sach: "ارسم مثلثًا قائمًا وحدّد الزاوية." },
    ja: { st: ["用語と特別な角", "辺と角を求める", "逆算と2段階"], a: ["辺の名前", "sin・cos・tan の式", "辺を求める", "角を求める", "値", "文章題"], klass: "いつもの練習",
      gk: "対辺", ak: "隣辺", hy: "斜辺", q_begriff: "{w} の{r}はどの辺？", q_verh: "{f} {w} はどの分数？", q_cos: "sin α = {s}（α は鋭角）。cos α を求めよう。", q_seite: "辺 {x} を求めよう。", q_winkel: "角 {w} を求めよう。", q_wert: "計算しよう：",
      q_rampe: "長さ {c} のスロープが {w} の角度でのぼっている。高さは？", q_leiter: "長さ {c} のはしごが地面と {w} の角度で壁に立てかけてある。どの高さまで届く？", q_schatten: "太陽の高度は {w}。木のかげの長さは {b}。木の高さは？", q_turm: "塔から {d} はなれたところで、てっぺんを {w} の角度で見上げる。目の高さは {e}。塔の高さは？",
      runden: "小数第1位まで求めよう。", runden2: "小数第2位まで求めよう。", gegen: "{w} の向かい", liegt: "{w} のとなりで、斜辺ではない", rechter: "直角の向かい", pyth: "sin² α + cos² α = 1", augen: "目の高さをたす",
      h_begriff: "斜辺は直角の向かい、対辺はその角の向かいにある。", h_verh: "sin = 対辺 ÷ 斜辺 · cos = 隣辺 ÷ 斜辺 · tan = 対辺 ÷ 隣辺", h_seite: "わかっている辺と求める辺は？ それで sin・cos・tan を選ぼう。", h_winkel: "比を計算してから sin⁻¹・cos⁻¹・tan⁻¹。", h_wert: "覚えよう：sin 30° = 0.5 · cos 60° = 0.5 · tan 45° = 1", h_wert3: "単位円で：sin = y の値、cos = x の値。", h_sach: "直角三角形をかいて、角に印をつけよう。" },
    pt: { st: ["Termos e ângulos notáveis", "Calcular lados e ângulos", "Ao contrário e dois passos"], a: ["Nomear lados", "Montar sen, cos, tg", "Calcular um lado", "Calcular um ângulo", "Valores", "Problema"], klass: "Exercício clássico",
      gk: "cateto oposto", ak: "cateto adjacente", hy: "hipotenusa", q_begriff: "Qual lado é o {r} de {w}?", q_verh: "Qual fração é igual a {f} {w}?", q_cos: "Sabemos que sen α = {s} (α agudo). Calcule cos α.", q_seite: "Calcule o lado {x}.", q_winkel: "Calcule o ângulo {w}.", q_wert: "Calcule:",
      q_rampe: "Uma rampa tem {c} e sobe com {w}. Qual é a altura?", q_leiter: "Uma escada de {c} está apoiada numa parede formando {w} com o chão. Até que altura ela alcança?", q_schatten: "O sol está a {w} acima do horizonte. Uma árvore faz uma sombra de {b}. Qual é a altura da árvore?", q_turm: "Você está a {d} de uma torre e vê o topo sob um ângulo de {w}. Seus olhos estão a {e} do chão. Qual é a altura da torre?",
      runden: "Arredonde para uma casa decimal.", runden2: "Arredonde para duas casas decimais.", gegen: "oposto a {w}", liegt: "junto a {w}, mas não é a hipotenusa", rechter: "oposto ao ângulo reto", pyth: "sen² α + cos² α = 1", augen: "mais a altura dos olhos",
      h_begriff: "A hipotenusa fica oposta ao ângulo reto. O cateto oposto fica em frente ao ângulo.", h_verh: "sen = op : hip · cos = adj : hip · tg = op : adj", h_seite: "Quais lados são dados e qual é procurado? Então escolha sen, cos ou tg.", h_winkel: "Calcule a razão e depois sen⁻¹, cos⁻¹ ou tg⁻¹.", h_wert: "Lembre: sen 30° = 0,5 · cos 60° = 0,5 · tg 45° = 1", h_wert3: "No círculo trigonométrico: sen = valor de y, cos = valor de x.", h_sach: "Desenhe um triângulo retângulo e marque o ângulo." },
    it: { st: ["Termini e angoli notevoli", "Calcolare lati e angoli", "Al contrario e due passaggi"], a: ["Nominare i lati", "Scrivere sin, cos, tan", "Calcolare un lato", "Calcolare un angolo", "Valori", "Problema"], klass: "Esercizio classico",
      gk: "cateto opposto", ak: "cateto adiacente", hy: "ipotenusa", q_begriff: "Quale lato è il {r} di {w}?", q_verh: "Quale frazione è uguale a {f} {w}?", q_cos: "Si sa che sin α = {s} (α acuto). Calcola cos α.", q_seite: "Calcola il lato {x}.", q_winkel: "Calcola l’angolo {w}.", q_wert: "Calcola:",
      q_rampe: "Una rampa è lunga {c} e sale con un angolo di {w}. Quanto è alta?", q_leiter: "Una scala lunga {c} è appoggiata a un muro con un angolo di {w} rispetto al suolo. Fino a che altezza arriva?", q_schatten: "Il sole è alto {w}. Un albero fa un’ombra di {b}. Quanto è alto l’albero?", q_turm: "Sei a {d} da una torre e vedi la cima sotto un angolo di {w}. I tuoi occhi sono a {e} da terra. Quanto è alta la torre?",
      runden: "Arrotonda a un decimale.", runden2: "Arrotonda a due decimali.", gegen: "di fronte a {w}", liegt: "accanto a {w}, ma non è l’ipotenusa", rechter: "di fronte all’angolo retto", pyth: "sin² α + cos² α = 1", augen: "più l’altezza degli occhi",
      h_begriff: "L’ipotenusa sta di fronte all’angolo retto. Il cateto opposto sta di fronte all’angolo.", h_verh: "sin = opp : ip · cos = adiac : ip · tan = opp : adiac", h_seite: "Quali lati sono dati e quale si cerca? Poi scegli sin, cos o tan.", h_winkel: "Calcola il rapporto, poi sin⁻¹, cos⁻¹ o tan⁻¹.", h_wert: "Ricorda: sin 30° = 0,5 · cos 60° = 0,5 · tan 45° = 1", h_wert3: "Sulla circonferenza goniometrica: sin = valore y, cos = valore x.", h_sach: "Disegna un triangolo rettangolo e segna l’angolo." }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function alle(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  var RAD = Math.PI / 180;
  var TG = { de: "tan", en: "tan", es: "tan", zh: "tan", fr: "tan", ru: "tg", ar: "tan", ja: "tan", pt: "tg", it: "tan" }, SN = { es: "sen", pt: "sen" };
  function fn(f, lang){ return f === "tan" ? TG[lang] || "tan" : f === "sin" ? SN[lang] || "sin" : "cos"; }
  var ARTEN = ["begriff", "verh", "seite", "winkel", "wert", "sach"];
  // Dreieck: rechter Winkel bei C (unten rechts), A unten links, B oben rechts; a = BC (senkrecht), b = AC (unten), c = AB
  function gen(st, art){
    var A = { ein: "zahl" };
    switch(art){
      case "begriff": {
        var N = st === 3 ? wahl([["P", "Q", "R"], ["K", "L", "M"], ["D", "E", "F"]]) : ["A", "B", "C"], bei = st === 1 ? 0 : wahl([0, 1]), rolle = wahl(["gk", "ak", "hy"]);
        A.N = N; A.bei = bei; A.rolle = rolle; A.ein = "wahl";
        // Seiten: [gegenüber N0, gegenüber N1, gegenüber N2]; gegenüber Winkel bei N[bei] = Seite bei; Ankathete = die andere Kathete; Hypotenuse = gegenüber N2
        var richtig = rolle === "hy" ? 2 : rolle === "gk" ? bei : 1 - bei; A.lsg = String(richtig); A.opt = [N[0].toLowerCase(), N[1].toLowerCase(), N[2].toLowerCase()]; return A;
      }
      case "verh": {
        if(st < 3){ var bei2 = st === 1 ? 0 : wahl([0, 1]), f = wahl(["sin", "cos", "tan"]); A.bei = bei2; A.f = f; A.ein = "wahl";
          var gk = bei2 ? "b" : "a", ak = bei2 ? "a" : "b", soll = f === "sin" ? gk + "/c" : f === "cos" ? ak + "/c" : gk + "/" + ak, opt = ["a/c", "b/c", "a/b", "b/a"]; A.opt = opt; A.lsg = String(opt.indexOf(soll)); return A; }
        A.s = wahl([0.6, 0.8, 0.28, 0.96, 0.5, 0.3, 0.7, 0.2, 0.4, 0.9]); A.wert = Math.sqrt(1 - A.s * A.s); A.lsg = r(A.wert, 2); A.tol = 0.006; A.stellen = 2; A.cosAus = true; return A;
      }
      case "seite": {
        if(st === 1){ var w = wahl([30, 60]), c = rnd(2, 12) * 2; A.al = w; A.c = c; A.ges = w === 30 ? "a" : "b"; A.lsg = c / 2; A.weg = [(w === 30 ? "sin" : "cos") + " " + w + "° = " + A.ges + " : c", A.ges + " = c · " + (w === 30 ? "sin" : "cos") + " " + w + "° = " + c + " · 0,5"]; A.f = w === 30 ? "sin" : "cos"; return A; }
        var al = rnd(20, 70); A.al = al; A.rund = true; A.tol = 0.06; A.stellen = 1;
        if(st === 2){ var g2 = wahl([["c", "a"], ["c", "b"], ["b", "a"]]); A.geg = g2[0]; A.ges = g2[1]; A.gv = rnd(30, 150) / 10; var v2 = g2[0] === "c" ? (g2[1] === "a" ? A.gv * Math.sin(al * RAD) : A.gv * Math.cos(al * RAD)) : A.gv * Math.tan(al * RAD); A.f = g2[0] === "c" ? (g2[1] === "a" ? "sin" : "cos") : "tan"; A.wert = v2; A.lsg = r(v2, 1); return A; }
        var g3 = wahl([["a", "c"], ["b", "c"], ["a", "b"]]); A.geg = g3[0]; A.ges = g3[1]; A.gv = rnd(30, 150) / 10; var v3 = g3[1] === "c" ? (g3[0] === "a" ? A.gv / Math.sin(al * RAD) : A.gv / Math.cos(al * RAD)) : A.gv / Math.tan(al * RAD); A.f = g3[1] === "c" ? (g3[0] === "a" ? "sin" : "cos") : "tan"; A.wert = v3; A.lsg = r(v3, 1); return A;
      }
      case "winkel": {
        if(st === 1){ var k = rnd(2, 9); if(Math.random() < 0.5){ A.a = k; A.c = 2 * k; A.f = "sin"; A.lsg = 30; } else { A.a = k; A.b = k; A.f = "tan"; A.lsg = 45; } A.ges = "α"; return A; }
        A.rund = true; A.tol = 0.11; A.stellen = 1;
        var x = rnd(20, 90) / 10, y = rnd(20, 90) / 10, f2 = wahl(["sin", "cos", "tan"]);
        if(st === 2){ A.ges = "α"; A.f = f2; if(f2 === "tan"){ A.a = x; A.b = y; A.wert = Math.atan(x / y) / RAD; } else { A.c = r(Math.max(x, y) + rnd(5, 30) / 10, 1); if(f2 === "sin"){ A.a = Math.min(x, y); A.wert = Math.asin(A.a / A.c) / RAD; } else { A.b = Math.min(x, y); A.wert = Math.acos(A.b / A.c) / RAD; } } A.lsg = r(A.wert, 1); return A; }
        // Stufe 3: β aus zwei Seiten
        A.ges = "β"; A.f = f2; if(f2 === "tan"){ A.a = x; A.b = y; A.wert = Math.atan(y / x) / RAD; } else { A.c = r(Math.max(x, y) + rnd(5, 30) / 10, 1); if(f2 === "sin"){ A.b = Math.min(x, y); A.wert = Math.asin(A.b / A.c) / RAD; } else { A.a = Math.min(x, y); A.wert = Math.acos(A.a / A.c) / RAD; } } A.lsg = r(A.wert, 1); return A;
      }
      case "wert": {
        if(st === 1){ var W = wahl([["sin", 30, 0.5], ["cos", 60, 0.5], ["tan", 45, 1], ["sin", 90, 1], ["cos", 0, 1], ["sin", 0, 0], ["cos", 90, 0], ["tan", 0, 0]]); A.f = W[0]; A.w = W[1]; A.lsg = W[2]; return A; }
        if(st === 2){ A.f = wahl(["sin", "cos", "tan"]); A.w = rnd(5, 80); A.wert = A.f === "sin" ? Math.sin(A.w * RAD) : A.f === "cos" ? Math.cos(A.w * RAD) : Math.tan(A.w * RAD); A.lsg = r(A.wert, 2); A.tol = 0.006; A.stellen = 2; A.rund2 = true; return A; }
        var W3 = wahl([["sin", 150, 0.5], ["cos", 120, -0.5], ["sin", 210, -0.5], ["cos", 180, -1], ["sin", 270, -1], ["tan", 135, -1], ["cos", 300, 0.5], ["sin", 330, -0.5], ["cos", 240, -0.5], ["tan", 225, 1]]); A.f = W3[0]; A.w = W3[1]; A.lsg = W3[2]; A.kreis = true; return A;
      }
      default: {
        if(st === 1){ A.s = "rampe"; A.c = rnd(2, 15) * 2; A.al = 30; A.lsg = A.c / 2; A.e = "m"; return A; }
        A.rund = true; A.tol = 0.06; A.stellen = 1; A.e = "m";
        if(st === 2){ if(Math.random() < 0.5){ A.s = "leiter"; A.c = wahl([3, 4, 5, 6, 8]); A.al = rnd(55, 80); A.wert = A.c * Math.sin(A.al * RAD); } else { A.s = "schatten"; A.b = rnd(20, 150) / 10; A.al = rnd(20, 65); A.wert = A.b * Math.tan(A.al * RAD); } A.lsg = r(A.wert, 1); return A; }
        A.s = "turm"; A.d = rnd(20, 80); A.al = rnd(20, 55); A.eh = wahl([1.5, 1.6, 1.7]); A.wert = A.d * Math.tan(A.al * RAD) + A.eh; A.lsg = r(A.wert, 1); return A;
      }
    }
  }
  function z(x, lang){ return MS_KARTE.zahl(x, lang); }
  function dreieck(A, lang){
    var W = 300, H = 170, xA = 40, yA = H - 30, xC = 250, yC = H - 30, xB = 250, yB = 26, N = A.N || ["A", "B", "C"], n = function(i){ return N[i]; }, s = function(i){ return N[i].toLowerCase(); };
    var lab = function(seite, v){ return v != null ? s(seite) + " = " + z(v, lang) + " cm" : s(seite); };
    var ges = A.ges, la = A.art === "begriff" || A.art === "verh" ? s(0) : (ges === "a" ? "a = ?" : lab(0, A.a != null ? A.a : A.art === "seite" && A.geg === "a" ? A.gv : null)),
      lb = A.art === "begriff" || A.art === "verh" ? s(1) : (ges === "b" ? "b = ?" : lab(1, A.b != null ? A.b : A.art === "seite" && A.geg === "b" ? A.gv : null)),
      lc = A.art === "begriff" || A.art === "verh" ? s(2) : (ges === "c" ? "c = ?" : lab(2, A.c != null ? A.c : A.art === "seite" && A.geg === "c" ? A.gv : null));
    var wA = A.art === "begriff" ? (A.bei === 0 ? (N[0] === "A" ? "α" : "∢" + N[0]) : "") : A.art === "verh" ? (A.bei === 0 ? "α" : "") : A.ges === "α" ? "α = ?" : A.ges === "β" ? "" : A.al != null ? "α = " + A.al + "°" : "α";
    var wB = A.art === "begriff" || A.art === "verh" ? (A.bei === 1 ? (N[0] === "A" ? "β" : "∢" + N[1]) : "") : A.ges === "β" ? "β = ?" : "";
    return '<svg class="mk-svg" direction="ltr" style="direction:ltr" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '">' +
      '<rect width="' + W + '" height="' + H + '" rx="10" fill="#FFFFFF"/><polygon points="' + xA + "," + yA + " " + xC + "," + yC + " " + xB + "," + yB + '" fill="#EAF2FF" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<path d="M' + (xC - 14) + " " + yC + " V" + (yC - 14) + " H" + xC + '" fill="none" stroke="#1E3A8A" stroke-width="1.5"/>' +
      (wA ? '<path d="M' + (xA + 34) + " " + yA + " A34 34 0 0 0 " + (xA + 34 * Math.cos(Math.atan2(yA - yB, xB - xA))) + " " + (yA - 34 * Math.sin(Math.atan2(yA - yB, xB - xA))) + '" fill="none" stroke="#B45309" stroke-width="2"/><text x="' + (xA + 40) + '" y="' + (yA - 8) + '" font-size="13" font-weight="700" fill="#B45309">' + wA + "</text>" : "") +
      (wB ? '<path d="M' + xB + " " + (yB + 30) + " A30 30 0 0 1 " + (xB - 30 * Math.cos(Math.atan2(yA - yB, xB - xA))) + " " + (yB + 30 * Math.sin(Math.atan2(yA - yB, xB - xA))) + '" fill="none" stroke="#B45309" stroke-width="2"/><text x="' + (xB - 52) + '" y="' + (yB + 40) + '" font-size="13" font-weight="700" fill="#B45309">' + wB + "</text>" : "") +
      '<text x="' + (xA - 8) + '" y="' + (yA + 16) + '" font-size="13" font-weight="700" fill="#0B1E3F">' + n(0) + '</text><text x="' + (xC + 6) + '" y="' + (yC + 16) + '" font-size="13" font-weight="700" fill="#0B1E3F">' + n(2) + '</text><text x="' + (xB + 6) + '" y="' + (yB + 4) + '" font-size="13" font-weight="700" fill="#0B1E3F">' + n(1) + "</text>" +
      '<text x="' + (xC + 6) + '" y="' + (yB + yC) / 2 + '" font-size="13" fill="#0B1E3F">' + la + '</text><text x="' + (xA + xC) / 2 + '" y="' + (yA + 18) + '" font-size="13" text-anchor="middle" fill="#0B1E3F">' + lb + '</text><text x="' + ((xA + xB) / 2 - 10) + '" y="' + ((yA + yB) / 2 - 8) + '" font-size="13" text-anchor="end" fill="#0B1E3F">' + lc + "</text></svg>";
  }
  function bild(A, lang){ return '<div class="mk-bild">' + dreieck(A, lang) + "</div>"; }
  function frage(A, lang){
    var e = MS_KARTE.esc, ph = function(k, v){ var s = e(tx(k, null, lang)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }, b = function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; },
      rund = A.rund ? '<p class="mk-tipp">' + e(tx("runden", null, lang)) + "</p>" : A.rund2 || A.cosAus ? '<p class="mk-tipp">' + e(tx("runden2", null, lang)) + "</p>" : "";
    var wName = function(){ return A.N && A.N[0] !== "A" ? "∢" + A.N[A.bei] : A.bei ? "β" : "α"; };
    switch(A.art){
      case "begriff": return "<p>" + ph("q_begriff", { r: e(tx(A.rolle, null, lang)), w: b(wName()) }) + "</p>" + bild(A, lang);
      case "verh": return A.cosAus ? "<p>" + ph("q_cos", { s: b(z(A.s, lang)) }) + "</p>" + rund : "<p>" + ph("q_verh", { f: b(fn(A.f, lang)), w: b(A.bei ? "β" : "α") }) + "</p>" + bild(A, lang);
      case "seite": return "<p>" + ph("q_seite", { x: b(A.ges) }) + "</p>" + bild(A, lang) + rund;
      case "winkel": return "<p>" + ph("q_winkel", { w: b(A.ges) }) + "</p>" + bild(A, lang) + rund;
      case "wert": return "<p>" + e(tx("q_wert", null, lang)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>' + fn(A.f, lang) + " " + A.w + "° = ?</span></span></p>" + rund;
      default: return "<p>" + ph("q_" + A.s, { c: b(z(A.c, lang) + " m"), b: b(z(A.b, lang) + " m"), d: b(z(A.d, lang) + " m"), e: b(z(A.eh, lang) + " m"), w: b(A.al + "°") }) + "</p>" + rund;
    }
  }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr" dir="ltr">' + r + "</span></div>"; }
  function weg(A, lang){
    var e = MS_KARTE.esc, t = function(k, v){ return tx(k, v, lang); }, F = function(f){ return fn(f, lang); }, en = function(v, n){ return (A.rund || A.rund2 || A.cosAus ? " ≈ " : " = ") + "<b>" + z(v, lang) + (n || "") + "</b>"; };
    switch(A.art){
      case "begriff": { var N = A.N, s = function(i){ return N[i].toLowerCase(); }, w = A.N[A.bei] === "A" || A.N[A.bei] === "B" ? (A.bei ? "β" : "α") : "∢" + N[A.bei];
        return zeile(t("hy"), s(2) + " – " + e(t("rechter"))) + zeile(t("gk"), s(A.bei) + " – " + e(t("gegen", { w: w }))) + zeile(t("ak"), s(1 - A.bei) + " – " + e(t("liegt", { w: w }))) + zeile("", "<b>" + e(t(A.rolle)) + ": " + A.opt[+A.lsg] + "</b>"); }
      case "verh": if(A.cosAus) return zeile(t("pyth"), "cos α = √(1 − " + z(A.s, lang) + "²) = √" + z(r(1 - A.s * A.s, 4), lang) + (Math.abs(A.wert - A.lsg) > 1e-9 ? " = " + z(r(A.wert, 4), lang) + "…" : "") + en(A.lsg));
        return zeile("", F("sin") + " = GK : H · cos = AK : H · " + F("tan") + " = GK : AK") + zeile("", "<b>" + F(A.f) + " " + (A.bei ? "β" : "α") + " = " + A.opt[+A.lsg].replace("/", " : ") + "</b>");
      case "seite": {
        if(A.weg) return zeile("", F(A.f) + " " + A.al + "° = " + (A.f === "sin" ? "a" : "b") + " : c") + zeile("", A.ges + " = " + z(A.c, lang) + " · " + F(A.f) + " " + A.al + "° = " + z(A.c, lang) + " · " + z(0.5, lang) + en(A.lsg, " cm"));
        var gk = A.ges === "c" ? A.geg : A.geg === "c" ? A.ges : null;
        var formel = A.f === "sin" ? F("sin") + " α = a : c" : A.f === "cos" ? "cos α = b : c" : F("tan") + " α = a : b";
        var rech = A.geg === "c" ? A.ges + " = " + z(A.gv, lang) + " · " + F(A.f) + " " + A.al + "°" : A.ges === "c" ? "c = " + z(A.gv, lang) + " : " + F(A.f) + " " + A.al + "°" : (A.ges === "a" ? "a = " + z(A.gv, lang) + " · " + F("tan") + " " + A.al + "°" : "b = " + z(A.gv, lang) + " : " + F("tan") + " " + A.al + "°");
        return zeile("", formel) + zeile("", rech + " = " + z(r(A.wert, 3), lang) + "…" + en(A.lsg, " cm"));
      }
      case "winkel": {
        var q = A.ges === "α" ? (A.f === "sin" ? ["a", "c", A.a, A.c] : A.f === "cos" ? ["b", "c", A.b, A.c] : ["a", "b", A.a, A.b]) : (A.f === "sin" ? ["b", "c", A.b, A.c] : A.f === "cos" ? ["a", "c", A.a, A.c] : ["b", "a", A.b, A.a]);
        return zeile("", F(A.f) + " " + A.ges + " = " + q[0] + " : " + q[1] + " = " + z(q[2], lang) + " : " + z(q[3], lang) + " ≈ " + z(r(q[2] / q[3], 4), lang)) + zeile("", A.ges + " = " + F(A.f) + "⁻¹(" + z(r(q[2] / q[3], 4), lang) + ")" + en(A.lsg, "°"));
      }
      case "wert": return A.kreis ? zeile(t("h_wert3"), F(A.f) + " " + A.w + "°" + en(A.lsg)) : zeile("", F(A.f) + " " + A.w + "°" + en(A.lsg));
      default: {
        if(A.s === "rampe") return zeile("", "h = " + z(A.c, lang) + " · " + F("sin") + " 30°" + en(A.lsg, " m"));
        if(A.s === "leiter") return zeile("", "h = " + z(A.c, lang) + " · " + F("sin") + " " + A.al + "°" + en(A.lsg, " m"));
        if(A.s === "schatten") return zeile("", "h = " + z(A.b, lang) + " · " + F("tan") + " " + A.al + "°" + en(A.lsg, " m"));
        return zeile("", "x = " + z(A.d, lang) + " · " + F("tan") + " " + A.al + "° ≈ " + z(r(A.d * Math.tan(A.al * RAD), 2), lang)) + zeile(t("augen"), "h = " + z(r(A.d * Math.tan(A.al * RAD), 2), lang) + " + " + z(A.eh, lang) + en(A.lsg, " m"));
      }
    }
  }
  function hinweise(A, lang){
    var t = function(k){ return tx(k, null, lang); };
    return { begriff: [t("h_begriff")], verh: A.cosAus ? ["sin² α + cos² α = 1"] : [t("h_verh")], seite: [t("h_seite"), t("h_verh")], winkel: [t("h_winkel")], wert: [A.kreis ? t("h_wert3") : t("h_wert")], sach: [t("h_sach")] }[A.art];
  }
  function start(){
    var host = document.getElementById("s_ueben"); if(!host || !window.MS_KARTE || document.getElementById("trK")) return;
    var alt = document.createElement("div"); alt.id = "trAlt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
    var K = MS_KARTE.neu({ host: host, id: "trK", typ: "math.trigonometrie.mix", topics: ["trigonometrie"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(k, i){ var o = {}; for(var l in P) o[l] = P[l].a[i]; return { k: k, n: o }; }),
      gen: function(st, art){ var A = gen(st, art); A.art = art;
        if(A.ein === "wahl") A.wahl = A.opt.map(function(o){ return '<bdi dir="ltr">' + o.replace("/", " : ") + "</bdi>"; });
        else A.einheit = art === "winkel" ? "°" : art === "seite" ? "cm" : art === "sach" ? "m" : ""; return A; },
      frage: frage, weg: weg, hinweise: hinweise,
      extra: { n: alle("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
    alt.hidden = true;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.trigonometrie" && K) K.extra(true);
    window.MS_TR_KARTE = K;
  }
  if(document.getElementById("s_ueben")) start(); else document.addEventListener("DOMContentLoaded", start);
})();
