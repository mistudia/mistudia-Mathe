// ============================================================
// /reiter.js – 10.12.2026 (Wunsch Markus): ältere Kacheln bekommen die Reiter „Erklärung | Üben“ wie die neueren.
// Erklärung = kurze Erklärtexte (10 Sprachen) + „Woher kommt das Wort?“ + „Aus dem Alltag“. Üben = die bisherige Seite.
// Einbinden: <script src="/reiter.js?v=…"></script> NACH allen anderen Skripten der Kachel (auch nach alltag-daten.js).
// KON: Kachel (Ordnername) → { nach: Stelle für die Reiterleiste, ueben: was im Reiter „Erklärung“ ausgeblendet wird, vor: wo die Erklärung steht }
// Beispiele: Zeilen mit „a/b“ werden als Bruch gesetzt, „{,}“ wird zum Dezimalzeichen der Sprache. Ein „=“ pro Zeile.
// ============================================================
(function(){
  "use strict";
  var LANGS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  var ordner = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  var KON = {
    brueche: { nach: "#titel", ueben: "header > .toolbar, #eigenePanel, #brUeben, main", vor: "#brUeben", dazu: ".br-karte" },   // 19.12.2026: neuer Übungsteil #brUeben
    prozent: { nach: ".sprache-box", ueben: ".app > .info, #prK, .level-box, .kopf, #aufgaben, .buttons, #ergebnis, #prEigen", vor: "#prK", dazu: ".pr-karte" },   // 20.12.2026: Aufgaben-Karte #prK
    binome: { nach: "header .sprachleiste", ueben: "header > .toolbar, main, #bnKHost", vor: "#bnKHost", dazu: "#fmKarte" },
    graphen: { nach: "#titel", ueben: "#intro, #grK, #gTabs, #s_ablesen, #s_zeichnen", vor: "#grK", dazu: ".karte.so" },
    winkel: { nach: "#titel", ueben: "#wiKHost, .app > .tabs, #s_sch, #s_mess, #s_art, #s_par", vor: "#wiKHost" },
    dreieck: { nach: "#titel", ueben: "#drKHost, .app > .tabs, #aufgabe, .werkzeuge, .zeile2, .blattbox, .aktionen, #hinweis", vor: "#drKHost" },
    schriftlich: { nach: ".lang-box", ueben: "#info, #srKHost, .stufe-box, .art-box, #eigenBox, .aufgaben-box, .merkhilfe", vor: "#srKHost" }
  };
  var K = KON[ordner]; if(!K) return;
  var UI = {
    erkl: ["Erklärung", "Explanation", "Explicación", "讲解", "Explication", "Объяснение", "شرح", "説明", "Explicação", "Spiegazione"],
    ueben: ["Üben", "Practice", "Practicar", "练习", "S’entraîner", "Тренировка", "تمرين", "練習", "Praticar", "Esercizi"],
    los: ["Jetzt üben ›", "Start practising ›", "A practicar ›", "开始练习 ›", "À toi de jouer ›", "К упражнениям ›", "إلى التمرين ›", "練習する ›", "Praticar agora ›", "Ora esercitati ›"],
    bsp: ["Beispiel", "Example", "Ejemplo", "例子", "Exemple", "Пример", "مثال", "例", "Exemplo", "Esempio"]
  };
  // Abschnitte je Kachel: [Titel(10), Text(10), Beispielzeilen]
  var E = {
    brueche: [
      [["Was ist ein Bruch?", "What is a fraction?", "¿Qué es una fracción?", "什么是分数？", "Qu’est-ce qu’une fraction ?", "Что такое дробь?", "ما هو الكسر؟", "分数ってなに？", "O que é uma fração?", "Che cos’è una frazione?"],
       ["Der Nenner (unten) sagt, in wie viele gleiche Teile das Ganze geteilt ist. Der Zähler (oben) sagt, wie viele Teile man hat.",
        "The denominator (bottom) says how many equal parts the whole is cut into. The numerator (top) says how many parts you have.",
        "El denominador (abajo) dice en cuántas partes iguales se divide el todo. El numerador (arriba) dice cuántas partes tienes.",
        "分母（下面）表示把整体平均分成几份，分子（上面）表示取了几份。",
        "Le dénominateur (en bas) dit en combien de parts égales on partage le tout. Le numérateur (en haut) dit combien de parts on a.",
        "Знаменатель (внизу) показывает, на сколько равных частей разделили целое. Числитель (вверху) – сколько частей взяли.",
        "المقام (في الأسفل) يبيّن إلى كم جزءًا متساويًا قُسِّم الكلّ، والبسط (في الأعلى) يبيّن كم جزءًا لدينا.",
        "分母（下）は全体をいくつに等しく分けたか、分子（上）はそのうちいくつあるかを表します。",
        "O denominador (embaixo) diz em quantas partes iguais o todo foi dividido. O numerador (em cima) diz quantas partes você tem.",
        "Il denominatore (sotto) dice in quante parti uguali è diviso l’intero. Il numeratore (sopra) dice quante parti hai."],
       ["3/4 → 4 Teile, 3 davon"]],
      [["Kürzen und Erweitern", "Simplifying and expanding", "Simplificar y amplificar", "约分和扩分", "Simplifier et amplifier", "Сокращение и расширение", "الاختزال والتوسيع", "約分と拡大", "Simplificar e amplificar", "Semplificare e amplificare"],
       ["Teilt oder multipliziert man Zähler und Nenner mit derselben Zahl, bleibt der Wert gleich.",
        "If you divide or multiply the numerator and the denominator by the same number, the value stays the same.",
        "Si divides o multiplicas el numerador y el denominador por el mismo número, el valor no cambia.",
        "分子和分母同时除以或乘以同一个数，分数的大小不变。",
        "Si on divise ou multiplie le numérateur et le dénominateur par le même nombre, la valeur ne change pas.",
        "Если числитель и знаменатель разделить или умножить на одно и то же число, значение не изменится.",
        "إذا قسمنا البسط والمقام على العدد نفسه أو ضربناهما فيه، تبقى القيمة كما هي.",
        "分子と分母を同じ数でわったりかけたりしても、大きさは変わりません。",
        "Se você dividir ou multiplicar o numerador e o denominador pelo mesmo número, o valor continua igual.",
        "Se dividi o moltiplichi numeratore e denominatore per lo stesso numero, il valore resta uguale."],
       ["6/8 = 3/4   (: 2)", "1/3 = 4/12   (· 4)"]],
      [["Malnehmen", "Multiplying", "Multiplicar", "乘法", "Multiplier", "Умножение", "الضرب", "かけ算", "Multiplicar", "Moltiplicare"],
       ["Zähler mal Zähler, Nenner mal Nenner.", "Numerator times numerator, denominator times denominator.", "Numerador por numerador, denominador por denominador.", "分子乘分子，分母乘分母。", "Numérateur fois numérateur, dénominateur fois dénominateur.", "Числитель на числитель, знаменатель на знаменатель.", "البسط في البسط، والمقام في المقام.", "分子どうし、分母どうしをかけます。", "Numerador vezes numerador, denominador vezes denominador.", "Numeratore per numeratore, denominatore per denominatore."],
       ["2/3 · 4/5", "= 8/15"]],
      [["Teilen", "Dividing", "Dividir", "除法", "Diviser", "Деление", "القسمة", "わり算", "Dividir", "Dividere"],
       ["Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt (Zähler und Nenner tauschen).",
        "To divide by a fraction, multiply by its reciprocal (swap numerator and denominator).",
        "Para dividir entre una fracción, se multiplica por su inversa (se intercambian numerador y denominador).",
        "除以一个分数，等于乘它的倒数（分子分母交换位置）。",
        "Pour diviser par une fraction, on multiplie par son inverse (on échange numérateur et dénominateur).",
        "Чтобы разделить на дробь, умножают на обратную дробь (числитель и знаменатель меняют местами).",
        "للقسمة على كسر نضرب في مقلوبه (نبدّل البسط والمقام).",
        "分数でわるときは、逆数（分子と分母を入れかえた数）をかけます。",
        "Para dividir por uma fração, multiplique pelo seu inverso (troque numerador e denominador).",
        "Per dividere per una frazione si moltiplica per la sua reciproca (si scambiano numeratore e denominatore)."],
       ["2/3 : 4/5", "= 2/3 · 5/4", "= 10/12", "= 5/6"]],
      [["Plus und Minus", "Adding and subtracting", "Sumar y restar", "加法和减法", "Additionner et soustraire", "Сложение и вычитание", "الجمع والطرح", "たし算とひき算", "Somar e subtrair", "Addizione e sottrazione"],
       ["Zuerst auf den gleichen Nenner bringen (erweitern). Dann nur die Zähler rechnen – der Nenner bleibt.",
        "First make the denominators the same (expand). Then work only with the numerators – the denominator stays.",
        "Primero se busca el mismo denominador (amplificar). Luego solo se calculan los numeradores; el denominador se queda.",
        "先通分（化成相同的分母），然后只算分子，分母不变。",
        "D’abord mettre au même dénominateur (amplifier). Ensuite on calcule seulement les numérateurs – le dénominateur reste.",
        "Сначала приводят к общему знаменателю. Потом считают только числители – знаменатель остаётся.",
        "أولًا نوحّد المقامات (بالتوسيع)، ثم نحسب البسوط فقط ويبقى المقام كما هو.",
        "まず分母をそろえます（通分）。それから分子だけを計算し、分母はそのままです。",
        "Primeiro coloque no mesmo denominador (amplificar). Depois calcule só os numeradores – o denominador fica.",
        "Prima si porta allo stesso denominatore (amplificare). Poi si calcolano solo i numeratori – il denominatore resta."],
       ["1/2 + 1/3", "= 3/6 + 2/6", "= 5/6"]]
    ],
    prozent: [
      [["Prozent heißt „von hundert“", "Percent means “out of a hundred”", "Por ciento significa «de cada cien»", "百分数就是“每一百里有多少”", "Pour cent veut dire « sur cent »", "Процент – это «из ста»", "بالمئة تعني «من مئة»", "パーセントは「100 のうちいくつ」", "Por cento quer dizer «em cada cem»", "Per cento vuol dire «su cento»"],
       ["Ein Prozentwert ist ein Bruch mit dem Nenner 100. Dieselbe Zahl kann man als Dezimalzahl, Prozent oder Bruch schreiben.",
        "A percentage is a fraction with denominator 100. The same number can be written as a decimal, a percentage or a fraction.",
        "Un porcentaje es una fracción con denominador 100. El mismo número se puede escribir como decimal, porcentaje o fracción.",
        "百分数就是分母为 100 的分数。同一个数可以写成小数、百分数或分数。",
        "Un pourcentage est une fraction de dénominateur 100. Le même nombre peut s’écrire en nombre décimal, en pourcentage ou en fraction.",
        "Процент – это дробь со знаменателем 100. Одно и то же число можно записать десятичной дробью, в процентах или обыкновенной дробью.",
        "النسبة المئوية كسر مقامه 100. ويمكن كتابة العدد نفسه عددًا عشريًا أو نسبة مئوية أو كسرًا.",
        "百分率は分母が 100 の分数です。同じ数を小数・百分率・分数で書けます。",
        "Uma porcentagem é uma fração com denominador 100. O mesmo número pode ser escrito como decimal, porcentagem ou fração.",
        "Una percentuale è una frazione con denominatore 100. Lo stesso numero si può scrivere come decimale, percentuale o frazione."],
       ["0{,}25 = 25 %", "25 % = 25/100", "25/100 = 1/4"]],
      [["Dezimalzahl → Prozent", "Decimal → percent", "Decimal → porcentaje", "小数 → 百分数", "Décimal → pourcentage", "Десятичная дробь → проценты", "عدد عشري ← نسبة مئوية", "小数 → 百分率", "Decimal → porcentagem", "Decimale → percentuale"],
       ["Mal 100: Das Komma rückt zwei Stellen nach rechts.", "Times 100: the decimal point moves two places to the right.", "Por 100: la coma se mueve dos lugares a la derecha.", "乘 100：小数点向右移两位。", "Fois 100 : la virgule avance de deux rangs vers la droite.", "Умножить на 100: запятая сдвигается на два знака вправо.", "نضرب في 100: تتحرك الفاصلة منزلتين إلى اليمين.", "100 をかける：小数点が 2 けた右へ動きます。", "Vezes 100: a vírgula anda duas casas para a direita.", "Per 100: la virgola si sposta di due posti a destra."],
       ["0{,}35 = 35 %", "1{,}2 = 120 %"]],
      [["Prozent → Dezimalzahl", "Percent → decimal", "Porcentaje → decimal", "百分数 → 小数", "Pourcentage → décimal", "Проценты → десятичная дробь", "نسبة مئوية ← عدد عشري", "百分率 → 小数", "Porcentagem → decimal", "Percentuale → decimale"],
       ["Durch 100: Das Komma rückt zwei Stellen nach links.", "Divided by 100: the decimal point moves two places to the left.", "Entre 100: la coma se mueve dos lugares a la izquierda.", "除以 100：小数点向左移两位。", "Divisé par 100 : la virgule recule de deux rangs vers la gauche.", "Разделить на 100: запятая сдвигается на два знака влево.", "نقسم على 100: تتحرك الفاصلة منزلتين إلى اليسار.", "100 でわる：小数点が 2 けた左へ動きます。", "Dividido por 100: a vírgula anda duas casas para a esquerda.", "Diviso 100: la virgola si sposta di due posti a sinistra."],
       ["7 % = 0{,}07", "60 % = 0{,}6"]],
      [["Bruch → Prozent", "Fraction → percent", "Fracción → porcentaje", "分数 → 百分数", "Fraction → pourcentage", "Дробь → проценты", "كسر ← نسبة مئوية", "分数 → 百分率", "Fração → porcentagem", "Frazione → percentuale"],
       ["Den Bruch auf den Nenner 100 erweitern – oder Zähler durch Nenner teilen und mal 100 rechnen.",
        "Expand the fraction to denominator 100 – or divide numerator by denominator and multiply by 100.",
        "Amplifica la fracción hasta el denominador 100, o divide el numerador entre el denominador y multiplica por 100.",
        "把分数扩分成分母为 100 的分数，或者用分子除以分母再乘 100。",
        "Amplifier la fraction jusqu’au dénominateur 100 – ou diviser le numérateur par le dénominateur et multiplier par 100.",
        "Расширить дробь до знаменателя 100 – или разделить числитель на знаменатель и умножить на 100.",
        "نوسّع الكسر حتى يصبح مقامه 100، أو نقسم البسط على المقام ونضرب في 100.",
        "分母が 100 になるように拡大する。または分子を分母でわって 100 をかけます。",
        "Amplifique a fração até o denominador 100 – ou divida o numerador pelo denominador e multiplique por 100.",
        "Amplifica la frazione fino al denominatore 100 – oppure dividi il numeratore per il denominatore e moltiplica per 100."],
       ["3/4 = 75/100", "75/100 = 75 %", "1/8 = 0{,}125", "0{,}125 = 12{,}5 %"]],
      [["Werte zum Merken", "Values worth remembering", "Valores para recordar", "值得记住的数", "Valeurs à retenir", "Полезно запомнить", "قيم تستحق الحفظ", "覚えておくと便利", "Valores para lembrar", "Valori da ricordare"],
       ["Diese Paare kommen sehr oft vor:", "These pairs come up very often:", "Estos pares aparecen muy a menudo:", "这些数经常出现：", "Ces paires reviennent très souvent :", "Эти пары встречаются очень часто:", "هذه الأزواج تتكرر كثيرًا:", "よく出てくる組み合わせ：", "Estes pares aparecem muitas vezes:", "Queste coppie capitano molto spesso:"],
       ["1/2 = 50 %", "1/4 = 25 %", "3/4 = 75 %", "1/5 = 20 %", "1/10 = 10 %", "1/3 ≈ 33{,}3 %"]]
    ],
    binome: [
      [["Die drei binomischen Formeln", "The three binomial formulas", "Las tres fórmulas binómicas", "三个二项式公式", "Les trois identités remarquables", "Три формулы сокращённого умножения", "الصيغ الثلاث لذات الحدين", "3 つの乗法公式", "As três fórmulas binomiais", "I tre prodotti notevoli"],
       ["Mit ihnen kann man Klammern schnell ausmultiplizieren – und umgekehrt Terme in Klammern zurückverwandeln.",
        "They let you multiply out brackets quickly – and turn expressions back into brackets.",
        "Sirven para quitar paréntesis rápido y, al revés, volver a escribir expresiones con paréntesis.",
        "用它们可以很快地去括号，也可以反过来把式子写回括号形式。",
        "Elles permettent de développer vite des parenthèses – et, à l’inverse, de factoriser.",
        "С ними можно быстро раскрывать скобки – и, наоборот, сворачивать выражения в скобки.",
        "تساعدنا على فكّ الأقواس بسرعة – وعلى العكس، إعادة التعابير إلى أقواس.",
        "かっこを速くはずしたり、反対に式をかっこの形にもどしたりできます。",
        "Com elas você tira parênteses rapidamente – e, ao contrário, volta a escrever expressões com parênteses.",
        "Servono a togliere le parentesi in fretta – e, al contrario, a rimettere le espressioni tra parentesi."],
       ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a + b)(a − b) = a² − b²"]],
      [["Warum stimmt das?", "Why is that true?", "¿Por qué es así?", "为什么是这样？", "Pourquoi est-ce vrai ?", "Почему это так?", "لماذا هذا صحيح؟", "どうしてそうなるの？", "Por que isso é verdade?", "Perché è vero?"],
       ["Ein Quadrat mit der Seite a + b besteht aus einem Quadrat a², einem Quadrat b² und zwei Rechtecken a · b. Deshalb steht in der Mitte 2ab.",
        "A square with side a + b is made of a square a², a square b² and two rectangles a · b. That is why 2ab is in the middle.",
        "Un cuadrado de lado a + b está formado por un cuadrado a², un cuadrado b² y dos rectángulos a · b. Por eso en medio aparece 2ab.",
        "边长为 a + b 的正方形由一个 a² 正方形、一个 b² 正方形和两个 a · b 的长方形组成，所以中间是 2ab。",
        "Un carré de côté a + b se compose d’un carré a², d’un carré b² et de deux rectangles a · b. C’est pour ça qu’il y a 2ab au milieu.",
        "Квадрат со стороной a + b состоит из квадрата a², квадрата b² и двух прямоугольников a · b. Поэтому в середине стоит 2ab.",
        "المربع الذي طول ضلعه a + b يتكوّن من مربع a² ومربع b² ومستطيلين a · b، ولهذا يظهر 2ab في الوسط.",
        "1 辺 a + b の正方形は、正方形 a²、正方形 b²、長方形 a · b 2 つでできています。だから真ん中に 2ab が来ます。",
        "Um quadrado de lado a + b é formado por um quadrado a², um quadrado b² e dois retângulos a · b. Por isso aparece 2ab no meio.",
        "Un quadrato di lato a + b è formato da un quadrato a², un quadrato b² e due rettangoli a · b. Per questo in mezzo c’è 2ab."],
       ["(a + b)² = (a + b)(a + b)", "= a² + ab + ab + b²", "= a² + 2ab + b²"]],
      [["So rechnest du", "How to calculate", "Cómo se calcula", "怎么算", "Comment calculer", "Как считать", "كيف تحسب", "計算のしかた", "Como calcular", "Come si calcola"],
       ["Finde heraus, was a und was b ist. Dann setze in die passende Formel ein.",
        "Find out what a and b are. Then put them into the matching formula.",
        "Averigua qué es a y qué es b. Después sustitúyelos en la fórmula adecuada.",
        "先找出 a 和 b 分别是什么，再代入相应的公式。",
        "Trouve ce que valent a et b. Puis remplace-les dans la bonne formule.",
        "Определи, что здесь a и что b. Потом подставь в нужную формулу.",
        "حدّد ما هو a وما هو b، ثم عوّض في الصيغة المناسبة.",
        "a と b がそれぞれ何かを見つけて、合う公式に入れます。",
        "Descubra o que é a e o que é b. Depois substitua na fórmula certa.",
        "Scopri che cosa sono a e b. Poi sostituiscili nella formula giusta."],
       ["(x + 5)²    a = x, b = 5", "= x² + 2 · x · 5 + 5²", "= x² + 10x + 25"]],
      [["Typischer Fehler", "Typical mistake", "Error típico", "常见错误", "Erreur typique", "Типичная ошибка", "خطأ شائع", "よくあるまちがい", "Erro típico", "Errore tipico"],
       ["Der mittlere Teil 2ab wird oft vergessen. (x + 3)² ist nicht x² + 9!",
        "The middle part 2ab is often forgotten. (x + 3)² is not x² + 9!",
        "A menudo se olvida la parte del medio 2ab. ¡(x + 3)² no es x² + 9!",
        "中间的 2ab 常常被忘掉。(x + 3)² 不等于 x² + 9！",
        "On oublie souvent le terme du milieu 2ab. (x + 3)² n’est pas x² + 9 !",
        "Часто забывают среднее слагаемое 2ab. (x + 3)² – это не x² + 9!",
        "كثيرًا ما يُنسى الحدّ الأوسط 2ab. (x + 3)² ليس x² + 9!",
        "真ん中の 2ab をよく忘れます。(x + 3)² は x² + 9 ではありません！",
        "A parte do meio 2ab é muitas vezes esquecida. (x + 3)² não é x² + 9!",
        "Il termine centrale 2ab viene spesso dimenticato. (x + 3)² non è x² + 9!"],
       ["(x + 3)²", "= x² + 6x + 9"]]
    ],
    graphen: [
      [["Punkte ablesen", "Reading points", "Leer puntos", "读出点的坐标", "Lire des points", "Читаем точки", "قراءة النقاط", "点を読み取る", "Ler pontos", "Leggere i punti"],
       ["Ein Punkt P(x | y): Gehe zuerst nach rechts oder links (x), dann nach oben oder unten (y).",
        "A point P(x | y): first go right or left (x), then up or down (y).",
        "Un punto P(x | y): primero ve a la derecha o a la izquierda (x), luego arriba o abajo (y).",
        "点 P(x | y)：先向右或向左走（x），再向上或向下走（y）。",
        "Un point P(x | y) : d’abord à droite ou à gauche (x), puis en haut ou en bas (y).",
        "Точка P(x | y): сначала вправо или влево (x), потом вверх или вниз (y).",
        "النقطة P(x | y): تحرّك أولًا يمينًا أو يسارًا (x)، ثم أعلى أو أسفل (y).",
        "点 P(x | y)：まず右か左へ（x）、次に上か下へ（y）進みます。",
        "Um ponto P(x | y): primeiro vá para a direita ou a esquerda (x), depois para cima ou para baixo (y).",
        "Un punto P(x | y): prima vai a destra o a sinistra (x), poi in su o in giù (y)."],
       "bild:koord"],
      [["Funktionswert ablesen", "Reading a function value", "Leer un valor de la función", "读出函数值", "Lire une image", "Читаем значение функции", "قراءة قيمة الدالة", "関数の値を読み取る", "Ler um valor da função", "Leggere un valore della funzione"],
       ["f(2) ablesen: Bei x = 2 senkrecht bis zum Graphen gehen, dann waagrecht zur y-Achse.",
        "To read f(2): go straight up or down at x = 2 to the graph, then across to the y-axis.",
        "Para leer f(2): en x = 2 sube o baja hasta la gráfica y luego ve en horizontal al eje y.",
        "读 f(2)：在 x = 2 处竖直走到图像上，再水平走到 y 轴。",
        "Pour lire f(2) : en x = 2, monter ou descendre jusqu’à la courbe, puis aller à l’horizontale jusqu’à l’axe des y.",
        "Чтобы найти f(2): при x = 2 идём вертикально до графика, затем горизонтально к оси y.",
        "لقراءة f(2): عند x = 2 اصعد أو انزل حتى المنحنى، ثم اتجه أفقيًا إلى محور y.",
        "f(2) を読むには：x = 2 で縦に進んでグラフに当たったら、横に y 軸まで進みます。",
        "Para ler f(2): em x = 2 suba ou desça até o gráfico e depois vá na horizontal até o eixo y.",
        "Per leggere f(2): in x = 2 sali o scendi fino al grafico, poi vai in orizzontale fino all’asse y."],
       ["f(x) = 0{,}5 · x + 1", "f(2) = 2"]],
      [["Graph zeichnen mit Wertetabelle", "Drawing a graph with a table of values", "Dibujar la gráfica con una tabla de valores", "用数值表画图像", "Tracer la courbe avec un tableau de valeurs", "Строим график по таблице значений", "رسم المنحنى بجدول القيم", "表を使ってグラフをかく", "Desenhar o gráfico com uma tabela de valores", "Disegnare il grafico con una tabella di valori"],
       ["Wähle einige x-Werte, rechne jeweils y = f(x) aus, trage die Punkte ein und verbinde sie.",
        "Choose some x-values, work out y = f(x) for each, plot the points and join them.",
        "Elige algunos valores de x, calcula y = f(x) para cada uno, marca los puntos y únelos.",
        "选几个 x 值，分别算出 y = f(x)，描出这些点，再把它们连起来。",
        "Choisis quelques valeurs de x, calcule y = f(x) pour chacune, place les points et relie-les.",
        "Выбери несколько значений x, вычисли y = f(x), отметь точки и соедини их.",
        "اختر بعض قيم x، واحسب y = f(x) لكل منها، ثم عيّن النقاط وصِل بينها.",
        "x の値をいくつか選び、それぞれ y = f(x) を計算して点をとり、つなぎます。",
        "Escolha alguns valores de x, calcule y = f(x) para cada um, marque os pontos e ligue-os.",
        "Scegli alcuni valori di x, calcola y = f(x) per ciascuno, segna i punti e uniscili."],
       ["f(x) = x² − 1", "x:   −2   −1    0    1    2", "y:    3    0   −1    0    3"]]
    ],
    winkel: [
      [["Was ist ein Winkel?", "What is an angle?", "¿Qué es un ángulo?", "什么是角？", "Qu’est-ce qu’un angle ?", "Что такое угол?", "ما هي الزاوية؟", "角ってなに？", "O que é um ângulo?", "Che cos’è un angolo?"],
       ["Zwei Strahlen (Schenkel) beginnen im selben Punkt (Scheitel). Der Winkel sagt, wie weit sie sich öffnen – gemessen in Grad (°). Eine ganze Drehung sind 360°.",
        "Two rays (arms) start at the same point (vertex). The angle tells how far they open – measured in degrees (°). A full turn is 360°.",
        "Dos semirrectas (lados) empiezan en el mismo punto (vértice). El ángulo dice cuánto se abren, en grados (°). Una vuelta completa son 360°.",
        "两条射线（边）从同一点（顶点）出发。角表示它们张开的大小，单位是度（°）。转一整圈是 360°。",
        "Deux demi-droites (côtés) partent du même point (sommet). L’angle dit de combien elles s’ouvrent – en degrés (°). Un tour complet fait 360°.",
        "Два луча (стороны) выходят из одной точки (вершины). Угол показывает, насколько они раскрыты, – в градусах (°). Полный оборот – 360°.",
        "شعاعان (ضلعان) يبدآن من النقطة نفسها (الرأس). الزاوية تبيّن مقدار انفتاحهما بالدرجات (°). الدورة الكاملة 360°.",
        "2 本の半直線（辺）が同じ点（頂点）から出ています。角はその開き具合で、度（°）ではかります。1 回転は 360° です。",
        "Duas semirretas (lados) começam no mesmo ponto (vértice). O ângulo diz quanto elas se abrem – em graus (°). Uma volta inteira tem 360°.",
        "Due semirette (lati) partono dallo stesso punto (vertice). L’angolo dice quanto si aprono – in gradi (°). Un giro completo è 360°."],
       null],
      [["Winkelarten", "Kinds of angles", "Tipos de ángulos", "角的种类", "Types d’angles", "Виды углов", "أنواع الزوايا", "角の種類", "Tipos de ângulos", "Tipi di angoli"],
       ["spitz: kleiner als 90° · recht: genau 90° · stumpf: zwischen 90° und 180° · gestreckt: 180° · überstumpf: zwischen 180° und 360° · Vollwinkel: 360°",
        "acute: less than 90° · right: exactly 90° · obtuse: between 90° and 180° · straight: 180° · reflex: between 180° and 360° · full angle: 360°",
        "agudo: menos de 90° · recto: exactamente 90° · obtuso: entre 90° y 180° · llano: 180° · cóncavo: entre 180° y 360° · completo: 360°",
        "锐角：小于 90° · 直角：正好 90° · 钝角：90° 到 180° 之间 · 平角：180° · 优角：180° 到 360° 之间 · 周角：360°",
        "aigu : moins de 90° · droit : exactement 90° · obtus : entre 90° et 180° · plat : 180° · rentrant : entre 180° et 360° · plein : 360°",
        "острый: меньше 90° · прямой: ровно 90° · тупой: между 90° и 180° · развёрнутый: 180° · больше развёрнутого: между 180° и 360° · полный: 360°",
        "حادة: أقل من 90° · قائمة: 90° تمامًا · منفرجة: بين 90° و180° · مستقيمة: 180° · منعكسة: بين 180° و360° · كاملة: 360°",
        "鋭角：90° より小さい・直角：ちょうど 90°・鈍角：90° と 180° の間・平角：180°・優角：180° と 360° の間・周角：360°",
        "agudo: menos de 90° · reto: exatamente 90° · obtuso: entre 90° e 180° · raso: 180° · côncavo: entre 180° e 360° · completo: 360°",
        "acuto: meno di 90° · retto: esattamente 90° · ottuso: tra 90° e 180° · piatto: 180° · concavo: tra 180° e 360° · giro: 360°"],
       "bild:winkelarten"],
      [["Messen mit dem Geodreieck", "Measuring with a protractor", "Medir con el transportador", "用量角器测量", "Mesurer avec le rapporteur", "Измеряем транспортиром", "القياس بالمنقلة", "分度器ではかる", "Medir com o transferidor", "Misurare con il goniometro"],
       ["Den Mittelpunkt (0) genau auf den Scheitel legen, einen Schenkel auf die 0°-Linie. Dann auf der Skala ablesen, die bei diesem Schenkel mit 0 beginnt.",
        "Put the centre (0) exactly on the vertex and one arm on the 0° line. Then read on the scale that starts at 0 on that arm.",
        "Coloca el centro (0) justo sobre el vértice y un lado sobre la línea de 0°. Luego lee en la escala que empieza en 0 en ese lado.",
        "把中心点（0）对准顶点，一条边对准 0° 线。然后看从这条边的 0 开始的那一圈刻度。",
        "Pose le centre (0) exactement sur le sommet et un côté sur la ligne 0°. Puis lis sur la graduation qui commence à 0 sur ce côté.",
        "Совмести центр (0) с вершиной, одну сторону – с линией 0°. Читай по шкале, которая на этой стороне начинается с 0.",
        "ضع المركز (0) على الرأس تمامًا وأحد الضلعين على خط 0°، ثم اقرأ على التدريج الذي يبدأ بـ 0 عند هذا الضلع.",
        "中心（0）を頂点にぴったり合わせ、一方の辺を 0° の線に合わせます。その辺で 0 から始まる目もりを読みます。",
        "Coloque o centro (0) exatamente sobre o vértice e um lado sobre a linha de 0°. Depois leia na escala que começa em 0 nesse lado.",
        "Metti il centro (0) esattamente sul vertice e un lato sulla linea di 0°. Poi leggi sulla scala che parte da 0 su quel lato."],
       null],
      [["Winkel an Parallelen", "Angles at parallel lines", "Ángulos entre paralelas", "平行线上的角", "Angles et droites parallèles", "Углы при параллельных прямых", "الزوايا عند المستقيمات المتوازية", "平行線と角", "Ângulos em retas paralelas", "Angoli tra rette parallele"],
       ["Schneidet eine Gerade zwei Parallelen, sind Stufenwinkel und Wechselwinkel gleich groß. Nebenwinkel ergeben zusammen 180°.",
        "When a line crosses two parallels, corresponding angles and alternate angles are equal. Adjacent angles add up to 180°.",
        "Si una recta corta dos paralelas, los ángulos correspondientes y los alternos son iguales. Los ángulos adyacentes suman 180°.",
        "一条直线截两条平行线时，同位角相等，内错角相等；邻补角之和为 180°。",
        "Quand une droite coupe deux parallèles, les angles correspondants et les angles alternes-internes sont égaux. Deux angles adjacents supplémentaires font 180°.",
        "Если прямая пересекает две параллельные, соответственные и накрест лежащие углы равны. Смежные углы вместе дают 180°.",
        "إذا قطع مستقيمٌ مستقيمين متوازيين، تتساوى الزوايا المتناظرة والزوايا المتبادلة، ومجموع الزاويتين المتجاورتين 180°.",
        "1 本の直線が 2 本の平行線と交わるとき、同位角と錯角は等しくなります。となり合う角をたすと 180° です。",
        "Quando uma reta corta duas paralelas, os ângulos correspondentes e os alternos são iguais. Ângulos adjacentes somam 180°.",
        "Quando una retta taglia due parallele, gli angoli corrispondenti e quelli alterni sono uguali. Gli angoli adiacenti sommano 180°."],
       ["α = 65°", "β = 180° − 65°", "β = 115°"]]
    ],
    dreieck: [
      [["Bezeichnungen im Dreieck", "Naming the parts of a triangle", "Nombres en el triángulo", "三角形各部分的名称", "Les noms dans le triangle", "Обозначения в треугольнике", "تسميات المثلث", "三角形の名前のつけ方", "Nomes no triângulo", "I nomi nel triangolo"],
       ["Die Ecken A, B, C werden gegen den Uhrzeigersinn benannt. Die Seite a liegt der Ecke A gegenüber, b gegenüber B, c gegenüber C. Der Winkel α liegt bei A, β bei B, γ bei C.",
        "The corners A, B, C are named anticlockwise. Side a is opposite corner A, b opposite B, c opposite C. Angle α is at A, β at B, γ at C.",
        "Los vértices A, B, C se nombran en sentido contrario a las agujas del reloj. El lado a está frente a A, b frente a B, c frente a C. El ángulo α está en A, β en B, γ en C.",
        "顶点 A、B、C 按逆时针方向命名。边 a 对着顶点 A，b 对着 B，c 对着 C。角 α 在 A 处，β 在 B 处，γ 在 C 处。",
        "Les sommets A, B, C sont nommés dans le sens inverse des aiguilles d’une montre. Le côté a est en face de A, b en face de B, c en face de C. L’angle α est en A, β en B, γ en C.",
        "Вершины A, B, C обозначают против часовой стрелки. Сторона a лежит напротив A, b – напротив B, c – напротив C. Угол α – при A, β – при B, γ – при C.",
        "تُسمّى الرؤوس A وB وC عكس اتجاه عقارب الساعة. الضلع a يقابل الرأس A، وb يقابل B، وc يقابل C. والزاوية α عند A، وβ عند B، وγ عند C.",
        "頂点 A, B, C は時計の針と反対回りに名前をつけます。辺 a は A の向かい、b は B の向かい、c は C の向かいです。角 α は A、β は B、γ は C にあります。",
        "Os vértices A, B, C são nomeados no sentido anti-horário. O lado a fica em frente ao vértice A, b em frente a B, c em frente a C. O ângulo α fica em A, β em B, γ em C.",
        "I vertici A, B, C si nominano in senso antiorario. Il lato a è opposto ad A, b a B, c a C. L’angolo α è in A, β in B, γ in C."],
       "bild:dreieck"],
      [["Winkelsumme", "Angle sum", "Suma de los ángulos", "内角和", "Somme des angles", "Сумма углов", "مجموع الزوايا", "角の和", "Soma dos ângulos", "Somma degli angoli"],
       ["In jedem Dreieck ergeben die drei Winkel zusammen 180°.", "In every triangle the three angles add up to 180°.", "En todo triángulo los tres ángulos suman 180°.", "任何三角形的三个内角之和都是 180°。", "Dans tout triangle, les trois angles font ensemble 180°.", "В любом треугольнике сумма трёх углов равна 180°.", "في كل مثلث مجموع الزوايا الثلاث 180°.", "どんな三角形でも、3 つの角をたすと 180° です。", "Em todo triângulo os três ângulos somam 180°.", "In ogni triangolo i tre angoli sommano 180°."],
       ["α + β + γ = 180°", "50° + 60° + γ = 180°", "γ = 70°"]],
      // 21.12.2026 (Wunsch Markus): Dreiecksarten nach Seiten und Winkeln, Basiswinkelsatz
      [["Dreiecksarten nach Seiten", "Types of triangles by sides", "Tipos de triángulos según sus lados", "按边分类的三角形", "Types de triangles selon les côtés", "Виды треугольников по сторонам", "أنواع المثلثات حسب الأضلاع", "辺による三角形の種類", "Tipos de triângulos pelos lados", "Tipi di triangoli secondo i lati"], ["Unregelmäßig (allgemein): alle drei Seiten sind verschieden lang.\nGleichschenklig: zwei Seiten sind gleich lang – das sind die Schenkel, die dritte Seite heißt Basis.\nGleichseitig: alle drei Seiten sind gleich lang, und jeder Winkel ist 60°. Jedes gleichseitige Dreieck ist auch gleichschenklig.", "Scalene: all three sides have different lengths.\nIsosceles: two sides are equal – these are the legs, the third side is the base.\nEquilateral: all three sides are equal and every angle is 60°. Every equilateral triangle is also isosceles.", "Escaleno: los tres lados miden distinto.\nIsósceles: dos lados miden lo mismo; el tercer lado se llama base.\nEquilátero: los tres lados miden lo mismo y cada ángulo mide 60°. Todo triángulo equilátero es también isósceles.", "不等边三角形：三条边的长度都不相同。\n等腰三角形：有两条边相等，这两条边叫腰，第三条边叫底边。\n等边三角形：三条边都相等，每个角都是 60°。等边三角形也是等腰三角形。", "Quelconque : les trois côtés ont des longueurs différentes.\nIsocèle : deux côtés ont la même longueur ; le troisième côté s’appelle la base.\nÉquilatéral : les trois côtés sont égaux et chaque angle mesure 60°. Tout triangle équilatéral est aussi isocèle.", "Разносторонний: все три стороны разной длины.\nРавнобедренный: две стороны равны – это боковые стороны, третья сторона называется основанием.\nРавносторонний: все три стороны равны, каждый угол равен 60°. Любой равносторонний треугольник является и равнобедренным.", "مختلف الأضلاع: أطوال الأضلاع الثلاثة مختلفة.\nمتساوي الساقين: ضلعان متساويان هما الساقان، والضلع الثالث يُسمّى القاعدة.\nمتساوي الأضلاع: الأضلاع الثلاثة متساوية وكل زاوية 60°. كل مثلث متساوي الأضلاع هو أيضًا متساوي الساقين.", "不等辺三角形：3 つの辺の長さがすべてちがいます。\n二等辺三角形：2 つの辺の長さが等しく、残りの辺を底辺といいます。\n正三角形：3 つの辺がすべて等しく、どの角も 60° です。正三角形は二等辺三角形でもあります。", "Escaleno: os três lados têm medidas diferentes.\nIsósceles: dois lados são iguais; o terceiro lado se chama base.\nEquilátero: os três lados são iguais e cada ângulo mede 60°. Todo triângulo equilátero também é isósceles.", "Scaleno: i tre lati hanno lunghezze diverse.\nIsoscele: due lati sono uguali (i lati obliqui); il terzo lato si chiama base.\nEquilatero: i tre lati sono uguali e ogni angolo misura 60°. Ogni triangolo equilatero è anche isoscele."], "bild:artenSeiten"],
      [["Dreiecksarten nach Winkeln", "Types of triangles by angles", "Tipos de triángulos según sus ángulos", "按角分类的三角形", "Types de triangles selon les angles", "Виды треугольников по углам", "أنواع المثلثات حسب الزوايا", "角による三角形の種類", "Tipos de triângulos pelos ângulos", "Tipi di triangoli secondo gli angoli"], ["Spitzwinklig: alle drei Winkel sind kleiner als 90°.\nRechtwinklig: ein Winkel ist genau 90°. Die Seite gegenüber heißt Hypotenuse, die beiden anderen heißen Katheten.\nStumpfwinklig: ein Winkel ist größer als 90°.\nEntscheidend ist der größte Winkel – mehr als einen rechten oder stumpfen Winkel kann ein Dreieck nicht haben.", "Acute: all three angles are less than 90°.\nRight-angled: one angle is exactly 90°. The side opposite it is the hypotenuse, the other two are the legs.\nObtuse: one angle is greater than 90°.\nThe largest angle decides – a triangle can never have more than one right or obtuse angle.", "Acutángulo: los tres ángulos miden menos de 90°.\nRectángulo: un ángulo mide exactamente 90°. El lado opuesto es la hipotenusa y los otros dos son los catetos.\nObtusángulo: un ángulo mide más de 90°.\nDecide el ángulo mayor: un triángulo nunca tiene más de un ángulo recto u obtuso.", "锐角三角形：三个角都小于 90°。\n直角三角形：有一个角正好是 90°。它对面的边叫斜边，另外两条边叫直角边。\n钝角三角形：有一个角大于 90°。\n起决定作用的是最大的角——一个三角形最多只有一个直角或钝角。", "Acutangle : les trois angles mesurent moins de 90°.\nRectangle : un angle mesure exactement 90°. Le côté opposé s’appelle l’hypoténuse.\nObtusangle : un angle mesure plus de 90°.\nC’est le plus grand angle qui décide – un triangle n’a jamais plus d’un angle droit ou obtus.", "Остроугольный: все три угла меньше 90°.\nПрямоугольный: один угол равен 90°. Сторона напротив него – гипотенуза, две другие – катеты.\nТупоугольный: один угол больше 90°.\nРешает самый большой угол – прямой или тупой угол в треугольнике может быть только один.", "حاد الزوايا: الزوايا الثلاث أصغر من 90°.\nقائم الزاوية: إحدى الزوايا تساوي 90° تمامًا، والضلع المقابل لها هو الوتر، والضلعان الآخران هما ضلعا القائمة.\nمنفرج الزاوية: إحدى الزوايا أكبر من 90°.\nالزاوية الكبرى هي التي تحدّد النوع، ولا يمكن أن يحتوي المثلث على أكثر من زاوية قائمة أو منفرجة واحدة.", "鋭角三角形：3 つの角がすべて 90° より小さい。\n直角三角形：1 つの角がちょうど 90°。その向かいの辺を斜辺といいます。\n鈍角三角形：1 つの角が 90° より大きい。\n決め手はいちばん大きい角です。直角や鈍角は 1 つの三角形に 1 つしかありません。", "Acutângulo: os três ângulos são menores que 90°.\nRetângulo: um ângulo mede exatamente 90°. O lado oposto é a hipotenusa e os outros dois são os catetos.\nObtusângulo: um ângulo é maior que 90°.\nQuem decide é o maior ângulo – um triângulo nunca tem mais de um ângulo reto ou obtuso.", "Acutangolo: tutti e tre gli angoli sono minori di 90°.\nRettangolo: un angolo misura esattamente 90°. Il lato opposto è l’ipotenusa, gli altri due sono i cateti.\nOttusangolo: un angolo è maggiore di 90°.\nDecide l’angolo più grande: un triangolo non ha mai più di un angolo retto o ottuso."], "bild:artenWinkel"],
      [["Basiswinkelsatz", "Base angles theorem", "Teorema de los ángulos de la base", "等腰三角形的底角", "Angles à la base d’un triangle isocèle", "Углы при основании равнобедренного треугольника", "زاويتا القاعدة في المثلث متساوي الساقين", "二等辺三角形の底角", "Teorema dos ângulos da base", "Teorema degli angoli alla base"], ["In jedem gleichschenkligen Dreieck sind die beiden Basiswinkel (die Winkel an der Basis) gleich groß. Umgekehrt: Hat ein Dreieck zwei gleich große Winkel, dann ist es gleichschenklig.", "In every isosceles triangle the two base angles (the angles at the base) are equal. Conversely, if a triangle has two equal angles, it is isosceles.", "En todo triángulo isósceles, los dos ángulos de la base son iguales. Y al revés: si un triángulo tiene dos ángulos iguales, es isósceles.", "在等腰三角形中，两个底角（底边上的两个角）相等。反过来，如果一个三角形有两个角相等，它就是等腰三角形。", "Dans tout triangle isocèle, les deux angles à la base sont égaux. Réciproquement, si un triangle a deux angles égaux, il est isocèle.", "В равнобедренном треугольнике углы при основании равны. И наоборот: если в треугольнике два угла равны, он равнобедренный.", "في كل مثلث متساوي الساقين تتساوى زاويتا القاعدة. وبالعكس: إذا تساوت زاويتان في مثلث فهو متساوي الساقين.", "二等辺三角形では、底辺の両はしの 2 つの角（底角）は等しくなります。逆に、2 つの角が等しい三角形は二等辺三角形です。", "Em todo triângulo isósceles, os dois ângulos da base são iguais. E vice-versa: se um triângulo tem dois ângulos iguais, ele é isósceles.", "In ogni triangolo isoscele i due angoli alla base sono uguali. Viceversa: se un triangolo ha due angoli uguali, è isoscele."], ["bild:basis", "γ = 40°", "α = β = (180° − 40°) : 2", "α = β = 70°"]],
      [["Geht das Dreieck überhaupt?", "Is the triangle possible?", "¿Existe el triángulo?", "这个三角形能画出来吗？", "Le triangle est-il possible ?", "Существует ли такой треугольник?", "هل يمكن رسم المثلث؟", "その三角形はかける？", "O triângulo é possível?", "Il triangolo è possibile?"],
       ["Zwei Seiten zusammen müssen immer länger sein als die dritte (Dreiecksungleichung).",
        "Any two sides together must be longer than the third (triangle inequality).",
        "Dos lados juntos siempre deben medir más que el tercero (desigualdad triangular).",
        "任意两边之和必须大于第三边（三角形不等式）。",
        "Deux côtés ensemble doivent toujours être plus longs que le troisième (inégalité triangulaire).",
        "Любые две стороны вместе должны быть длиннее третьей (неравенство треугольника).",
        "مجموع أي ضلعين يجب أن يكون أطول من الضلع الثالث (متباينة المثلث).",
        "2 つの辺をたした長さは、いつも残りの辺より長くなければなりません（三角不等式）。",
        "Dois lados juntos têm sempre de ser maiores que o terceiro (desigualdade triangular).",
        "Due lati insieme devono sempre essere più lunghi del terzo (disuguaglianza triangolare)."],
       ["3 cm + 4 cm > 5 cm  ✓", "2 cm + 3 cm < 6 cm  ✗"]],
      [["Wann ist ein Dreieck eindeutig? Kongruenzsätze", "When is a triangle fixed? Congruence criteria", "¿Cuándo queda determinado un triángulo?", "什么时候三角形是唯一确定的？", "Quand un triangle est-il unique ?", "Когда треугольник определён однозначно?", "متى يكون المثلث محدّدًا تمامًا؟", "三角形が 1 つに決まるのはいつ？", "Quando um triângulo fica determinado?", "Quando un triangolo è determinato?"],
       ["Mit drei passenden Angaben – das sind die Kongruenzsätze: drei Seiten (SSS) · zwei Seiten und der Winkel dazwischen (SWS) · eine Seite und die zwei anliegenden Winkel (WSW) · zwei Seiten und der Winkel gegenüber der längeren (SsW).",
        "With three suitable pieces of information – the congruence criteria: three sides (SSS) · two sides and the angle between them (SAS) · one side and the two angles next to it (ASA) · two sides and the angle opposite the longer one (SsA).",
        "Con tres datos adecuados (criterios de congruencia): tres lados (LLL) · dos lados y el ángulo entre ellos (LAL) · un lado y los dos ángulos contiguos (ALA) · dos lados y el ángulo opuesto al mayor (LLA).",
        "给出三个合适的条件（全等判定）：三边（SSS）· 两边及其夹角（SAS）· 一边及两个邻角（ASA）· 两边及较长边所对的角（SsA）。",
        "Avec trois données qui conviennent (cas d’égalité / de congruence) : trois côtés (CCC) · deux côtés et l’angle entre eux (CAC) · un côté et les deux angles adjacents (ACA) · deux côtés et l’angle opposé au plus long.",
        "По трём подходящим данным (признаки равенства треугольников): три стороны · две стороны и угол между ними · сторона и два прилежащих угла · две стороны и угол против большей из них.",
        "بثلاث معطيات مناسبة (حالات تطابق المثلثات): ثلاثة أضلاع · ضلعان والزاوية المحصورة بينهما · ضلع والزاويتان المجاورتان له · ضلعان والزاوية المقابلة للأطول.",
        "ふさわしい 3 つの条件で決まります（合同条件）：3 辺 · 2 辺とその間の角 · 1 辺とその両はしの角 · 2 辺と長いほうの辺に向かい合う角。",
        "Com três dados adequados (casos de congruência): três lados (LLL) · dois lados e o ângulo entre eles (LAL) · um lado e os dois ângulos adjacentes (ALA) · dois lados e o ângulo oposto ao maior.",
        "Con tre dati adatti (criteri di congruenza): tre lati (LLL) · due lati e l’angolo compreso (LAL) · un lato e i due angoli adiacenti (ALA) · due lati e l’angolo opposto al maggiore."],
       null]
    ],
    schriftlich: [
      [["Stellen untereinander", "Digits lined up", "Cifras alineadas", "数位对齐", "Les chiffres bien alignés", "Разряд под разрядом", "المنازل فوق بعضها", "位をそろえる", "Algarismos alinhados", "Cifre in colonna"],
       ["Schreibe Einer unter Einer, Zehner unter Zehner, Hunderter unter Hunderter. Gerechnet wird von rechts nach links.",
        "Write ones under ones, tens under tens, hundreds under hundreds. You calculate from right to left.",
        "Escribe unidades bajo unidades, decenas bajo decenas, centenas bajo centenas. Se calcula de derecha a izquierda.",
        "个位对个位，十位对十位，百位对百位。从右往左算。",
        "Écris les unités sous les unités, les dizaines sous les dizaines, les centaines sous les centaines. On calcule de droite à gauche.",
        "Пиши единицы под единицами, десятки под десятками, сотни под сотнями. Считают справа налево.",
        "اكتب الآحاد تحت الآحاد والعشرات تحت العشرات والمئات تحت المئات. ونحسب من اليمين إلى اليسار.",
        "一の位は一の位、十の位は十の位の下に書きます。計算は右から左へ。",
        "Escreva unidades embaixo de unidades, dezenas embaixo de dezenas, centenas embaixo de centenas. Calcula-se da direita para a esquerda.",
        "Scrivi unità sotto unità, decine sotto decine, centinaia sotto centinaia. Si calcola da destra a sinistra."],
       null],
      [["Addieren mit Übertrag", "Adding with carrying", "Sumar llevando", "进位加法", "Additionner avec retenue", "Сложение с переходом", "الجمع مع الحمل", "くり上がりのあるたし算", "Somar com transporte", "Addizione con riporto"],
       ["Ist eine Spalte 10 oder mehr, schreibst du die Einer hin und merkst dir die 1 für die nächste Spalte.",
        "If a column makes 10 or more, write down the ones and carry the 1 to the next column.",
        "Si una columna da 10 o más, escribes las unidades y te llevas 1 a la siguiente columna.",
        "某一列的和是 10 或更多时，写下个位，把 1 进到下一列。",
        "Si une colonne fait 10 ou plus, tu écris les unités et tu retiens 1 pour la colonne suivante.",
        "Если в столбце 10 или больше, пишешь единицы, а 1 переносишь в следующий столбец.",
        "إذا كان مجموع العمود 10 أو أكثر، تكتب الآحاد وتحمل 1 إلى العمود التالي.",
        "1 つの列が 10 以上になったら、一の位を書いて 1 を次の列にくり上げます。",
        "Se uma coluna der 10 ou mais, escreva as unidades e leve 1 para a próxima coluna.",
        "Se una colonna fa 10 o più, scrivi le unità e riporti 1 nella colonna successiva."],
       ["  347", "+ 285", "  ¹¹", "─────", "  632"]],
      [["Subtrahieren", "Subtracting", "Restar", "减法", "Soustraire", "Вычитание", "الطرح", "ひき算", "Subtrair", "Sottrazione"],
       ["Ist oben die kleinere Ziffer, borgst du dir 10 von der nächsten Stelle (dort wird es 1 weniger).",
        "If the top digit is smaller, borrow 10 from the next place (which becomes 1 less).",
        "Si la cifra de arriba es menor, pides prestadas 10 a la siguiente posición (que queda con 1 menos).",
        "上面的数字比较小时，从前一位借 1 当 10（前一位就少 1）。",
        "Si le chiffre du haut est plus petit, tu empruntes 10 au rang suivant (qui diminue de 1).",
        "Если верхняя цифра меньше, занимаешь 10 у следующего разряда (там становится на 1 меньше).",
        "إذا كان الرقم العلوي أصغر، تستلف 10 من المنزلة التالية (فتنقص هناك 1).",
        "上の数字が小さいときは、となりの位から 10 を借ります（そこは 1 へります）。",
        "Se o algarismo de cima for menor, pegue 10 emprestado da próxima casa (que fica com 1 a menos).",
        "Se la cifra in alto è più piccola, prendi in prestito 10 dalla posizione successiva (che diminuisce di 1)."],
       ["  523", "− 178", "─────", "  345"]],
      [["Multiplizieren", "Multiplying", "Multiplicar", "乘法", "Multiplier", "Умножение", "الضرب", "かけ算", "Multiplicar", "Moltiplicare"],
       ["Nimm die erste Zahl mit jeder Ziffer der zweiten mal. Jede neue Zeile rückt eine Stelle nach links. Am Ende alles addieren.",
        "Multiply the first number by each digit of the second. Each new row moves one place to the left. Add everything at the end.",
        "Multiplica el primer número por cada cifra del segundo. Cada fila nueva se corre un lugar a la izquierda. Al final se suma todo.",
        "用第一个数分别乘第二个数的每一位，每一行向左错开一位，最后全部加起来。",
        "Multiplie le premier nombre par chaque chiffre du second. Chaque nouvelle ligne se décale d’un rang vers la gauche. À la fin, on additionne tout.",
        "Умножь первое число на каждую цифру второго. Каждая новая строка сдвигается на разряд влево. В конце всё складывают.",
        "اضرب العدد الأول في كل رقم من العدد الثاني، وكل سطر جديد يُزاح منزلة إلى اليسار، ثم اجمع الكل في النهاية.",
        "最初の数に、2 つ目の数の各けたをかけます。新しい行は 1 けたずつ左へずらし、最後に全部たします。",
        "Multiplique o primeiro número por cada algarismo do segundo. Cada nova linha anda uma casa para a esquerda. No fim, some tudo.",
        "Moltiplica il primo numero per ogni cifra del secondo. Ogni nuova riga si sposta di un posto a sinistra. Alla fine si somma tutto."],
       ["124 · 23", "    248", "     372", "    ────", "    2852"]],
      [["Dividieren", "Dividing", "Dividir", "除法", "Diviser", "Деление", "القسمة", "わり算", "Dividir", "Dividere"],
       ["Stelle für Stelle: Wie oft passt die Zahl hinein? Malnehmen, abziehen, die nächste Ziffer herunterholen – bis nichts mehr übrig ist.",
        "Place by place: how many times does the number fit? Multiply, subtract, bring down the next digit – until nothing is left.",
        "Cifra a cifra: ¿cuántas veces cabe el número? Multiplica, resta, baja la cifra siguiente… hasta que no quede nada.",
        "一位一位地算：能装下几个？相乘、相减、把下一位移下来——直到没有余数。",
        "Rang par rang : combien de fois le nombre y va ? Multiplier, soustraire, abaisser le chiffre suivant – jusqu’à ce qu’il ne reste rien.",
        "По разрядам: сколько раз число помещается? Умножить, вычесть, снести следующую цифру – пока ничего не останется.",
        "منزلة بعد منزلة: كم مرة يدخل العدد؟ اضرب، اطرح، أنزل الرقم التالي – حتى لا يبقى شيء.",
        "1 けたずつ：何回入る？ かける、ひく、次の数字をおろす――あまりがなくなるまで。",
        "Casa por casa: quantas vezes o número cabe? Multiplique, subtraia, abaixe o próximo algarismo – até não sobrar nada.",
        "Cifra per cifra: quante volte ci sta il numero? Moltiplica, sottrai, abbassa la cifra successiva – finché non resta niente."],
       ["  936 : 4", "= 234"]]
    ]
  };
  var lang = "de"; try { lang = localStorage.getItem("msMathLang") || window.MS_MATH_LANG || "de"; } catch(e){}
  function LI(){ return Math.max(0, LANGS.indexOf(lang)); }
  function dez(){ return ["en", "zh", "ja"].indexOf(lang) >= 0 ? "." : ","; }
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  // „3/4“ → gestapelter Bruch; „{,}“ → Dezimalzeichen
  function zeile(z){
    return esc(z.split("{,}").join(dez())).replace(/(\d+)\/(\d+)/g, '<span class="msr-br"><span>$1</span><span>$2</span></span>');
  }
  function stellenBild(){
    // Stellenwerttafel H | Z | E mit 347 + 285 (Spalten bunt, ohne Rot/Blau/Grün/Rosa)
    var KS = { de: "HZE", en: "HTO", es: "CDU", fr: "CDU", it: "CDU", pt: "CDU", ru: "СДЕ", zh: "百十个", ja: "百十一", ar: "معآ" };
    var k = (KS[lang] || KS.de).split(""), f = ["#fde68a", "#fed7aa", "#e9d5ff"], s = '<svg viewBox="0 0 210 130" class="msr-stellen" aria-hidden="true" dir="ltr">';
    for(var i = 0; i < 3; i++){
      s += '<rect x="' + (40 + i * 52) + '" y="6" width="48" height="118" rx="8" fill="' + f[i] + '"/><text x="' + (64 + i * 52) + '" y="26" text-anchor="middle" font-weight="bold" font-size="15" fill="#7c2d12">' + k[i] + "</text>";
      s += '<text x="' + (64 + i * 52) + '" y="56" text-anchor="middle" font-size="22" fill="#1f2937">' + "347"[i] + '</text><text x="' + (64 + i * 52) + '" y="84" text-anchor="middle" font-size="22" fill="#1f2937">' + "285"[i] + "</text>";
    }
    return s + '<text x="22" y="84" text-anchor="middle" font-size="22" fill="#1f2937">+</text><line x1="14" y1="94" x2="194" y2="94" stroke="#1f2937" stroke-width="2.5"/><text x="64" y="116" text-anchor="middle" font-size="22" font-weight="bold" fill="#7c2d12">6</text><text x="116" y="116" text-anchor="middle" font-size="22" font-weight="bold" fill="#7c2d12">3</text><text x="168" y="116" text-anchor="middle" font-size="22" font-weight="bold" fill="#7c2d12">2</text></svg>';
  }
  // weitere Bilder: Koordinatensystem, Winkelarten (rechter Winkel als Viertelkreis mit Punkt), Dreieck ABC
  // Namen unter den Dreiecksarten-Bildern
  var ART_N = { de: ["unregelmäßig", "gleichschenklig", "gleichseitig"], en: ["scalene", "isosceles", "equilateral"], es: ["escaleno", "isósceles", "equilátero"], zh: ["不等边三角形", "等腰三角形", "等边三角形"], fr: ["quelconque", "isocèle", "équilatéral"], ru: ["разносторонний", "равнобедренный", "равносторонний"], ar: ["مختلف الأضلاع", "متساوي الساقين", "متساوي الأضلاع"], ja: ["不等辺三角形", "二等辺三角形", "正三角形"], pt: ["escaleno", "isósceles", "equilátero"], it: ["scaleno", "isoscele", "equilatero"] };
  var ART_W = { de: ["spitzwinklig", "rechtwinklig", "stumpfwinklig"], en: ["acute", "right-angled", "obtuse"], es: ["acutángulo", "rectángulo", "obtusángulo"], zh: ["锐角三角形", "直角三角形", "钝角三角形"], fr: ["acutangle", "rectangle", "obtusangle"], ru: ["остроугольный", "прямоугольный", "тупоугольный"], ar: ["حاد الزوايا", "قائم الزاوية", "منفرج الزاوية"], ja: ["鋭角三角形", "直角三角形", "鈍角三角形"], pt: ["acutângulo", "retângulo", "obtusângulo"], it: ["acutangolo", "rettangolo", "ottusangolo"] };
  var ART_B = { de: "Basis", en: "base", es: "base", zh: "底边", fr: "base", ru: "основание", ar: "القاعدة", ja: "底辺", pt: "base", it: "base" };
  // kleiner Querstrich in der Mitte einer Seite (Kennzeichen für gleich lange Seiten)
  function strich(p, q){ var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * 7, ny = dx / l * 7;
    return '<path d="M' + (mx - nx).toFixed(1) + " " + (my - ny).toFixed(1) + "L" + (mx + nx).toFixed(1) + " " + (my + ny).toFixed(1) + '" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>'; }
  var BILD = {
    koord: function(){
      var s = '<svg viewBox="0 0 220 170" class="msr-bild" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif"><rect width="220" height="170" rx="12" fill="#fffdf7"/>';
      for(var i = 0; i <= 8; i++) s += '<line x1="' + (30 + i * 20) + '" y1="10" x2="' + (30 + i * 20) + '" y2="150" stroke="#ece6d8"/>';
      for(var j = 0; j <= 7; j++) s += '<line x1="30" y1="' + (10 + j * 20) + '" x2="190" y2="' + (10 + j * 20) + '" stroke="#ece6d8"/>';
      s += '<path d="M30 150H200M30 150V4" stroke="#1f2937" stroke-width="2"/><path d="M204 150l-8-4v8zM30 0l-4 8h8z" fill="#1f2937"/><text x="206" y="164" font-size="13" text-anchor="end">x</text><text x="16" y="12" font-size="13">y</text>';
      s += '<path d="M30 150H90" stroke="#d97706" stroke-width="3" stroke-dasharray="5 4"/><path d="M90 150V90" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 4"/><circle cx="90" cy="90" r="6" fill="#fde047" stroke="#1f2937" stroke-width="2"/>';
      return s + '<text x="60" y="144" font-size="13" text-anchor="middle" fill="#b45309" font-weight="bold">3</text><text x="100" y="124" font-size="13" fill="#6d28d9" font-weight="bold">3</text><text x="98" y="84" font-size="14" font-weight="bold" fill="#1f2937">P(3 | 3)</text></svg>';
    },
    winkelarten: function(){
      var W = [[50, "#fde68a", 16], [90, "#fed7aa", 120], [135, "#e9d5ff", 268], [180, "#fef3c7", 430]], s = '<svg viewBox="0 0 520 110" class="msr-bild breit" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif">';
      W.forEach(function(w, i){
        var x = w[2], y = 86, L = 70, a = w[0] * Math.PI / 180, ex = x + L * Math.cos(a), ey = y - L * Math.sin(a), r = 24;
        if(w[0] === 90) s += '<path d="M' + x + " " + y + "h" + r + "a" + r + " " + r + " 0 0 0 -" + r + " -" + r + 'z" fill="' + w[1] + '" stroke="#7c2d12" stroke-width="1.5"/><circle cx="' + (x + 8) + '" cy="' + (y - 8) + '" r="2.6" fill="#7c2d12"/>';
        else s += '<path d="M' + x + " " + y + "h" + r + "A" + r + " " + r + " 0 0 0 " + (x + r * Math.cos(a)).toFixed(1) + " " + (y - r * Math.sin(a)).toFixed(1) + 'z" fill="' + w[1] + '" stroke="#7c2d12" stroke-width="1.5"/>';
        s += '<path d="M' + x + " " + y + "H" + (x + L) + "M" + x + " " + y + "L" + ex.toFixed(1) + " " + ey.toFixed(1) + '" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="#1f2937"/>';
        s += '<text x="' + (x + 34) + '" y="104" font-size="13" text-anchor="middle" fill="#1f2937">' + w[0] + "°</text>";
      });
      return s + "</svg>";
    },
    dreieck: function(){
      return '<svg viewBox="0 0 240 160" class="msr-bild" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif"><rect width="240" height="160" rx="12" fill="#fffdf7"/>' +
        '<path d="M40 130H200L140 30Z" fill="#fef3c7" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M40 130h20a20 20 0 0 0 -3.4 -11z" fill="#fde68a"/><path d="M200 130h-20a20 20 0 0 1 9.7 -17z" fill="#fed7aa"/><path d="M140 30l-10 17a20 20 0 0 0 20 0z" fill="#e9d5ff"/>' +
        '<text x="28" y="146" font-size="15" font-weight="bold">A</text><text x="204" y="146" font-size="15" font-weight="bold">B</text><text x="136" y="22" font-size="15" font-weight="bold">C</text>' +
        '<text x="118" y="148" font-size="15" font-style="italic" fill="#7c2d12">c</text><text x="176" y="80" font-size="15" font-style="italic" fill="#7c2d12">a</text><text x="78" y="76" font-size="15" font-style="italic" fill="#7c2d12">b</text>' +
        '<text x="64" y="124" font-size="13">α</text><text x="168" y="124" font-size="13">β</text><text x="135" y="58" font-size="13">γ</text></svg>';
    },
    // 21.12.2026: Dreiecksarten (Striche = gleich lange Seiten, rechter Winkel als Viertelkreis mit Punkt) und Basiswinkelsatz
    artenSeiten: function(){
      var N = ART_N[lang] || ART_N.de, s = '<svg viewBox="0 0 540 150" class="msr-bild breit" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif"><rect width="540" height="150" rx="12" fill="#fffdf7"/>';
      var D = [[[25, 112], [160, 112], [118, 30], [0, 0, 0]], [[205, 112], [335, 112], [270, 22], [0, 1, 1]], [[392, 112], [508, 112], [450, 0], [1, 1, 1]]];
      D[2][2][1] = +(112 - 116 * Math.sqrt(3) / 2).toFixed(1);
      D.forEach(function(d, k){
        var P = [d[0], d[1], d[2]];
        s += '<path d="M' + P.map(function(q){ return q.join(" "); }).join("L") + 'Z" fill="' + ["#fef3c7", "#e0f2fe", "#ede9fe"][k] + '" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>';
        [[0, 1], [1, 2], [2, 0]].forEach(function(e, j){ if(d[3][j]) s += strich(P[e[0]], P[e[1]]); });
        if(k === 1) s += '<path d="M205 112H335" stroke="#c2410c" stroke-width="4"/>';
        s += '<text x="' + [92, 270, 450][k] + '" y="138" font-size="14" font-weight="bold" text-anchor="middle" fill="#7c2d12">' + esc(N[k]) + "</text>";
      });
      return s + "</svg>";
    },
    artenWinkel: function(){
      var N = ART_W[lang] || ART_W.de, s = '<svg viewBox="0 0 540 150" class="msr-bild breit" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif"><rect width="540" height="150" rx="12" fill="#fffdf7"/>';
      s += '<path d="M25 112H160L100 30Z" fill="#fef3c7" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>';
      s += '<path d="M220 112H340L220 32Z" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/><path d="M220 112h20a20 20 0 0 0 -20 -20z" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.5"/><circle cx="227" cy="105" r="2.6" fill="#7c2d12"/>';
      s += '<path d="M420 112H520L380 58Z" fill="#ede9fe" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>';
      var a = Math.atan2(54, -40), r = 20; s += '<path d="M420 112h' + r + 'A' + r + " " + r + " 0 0 0 " + (420 + r * Math.cos(a)).toFixed(1) + " " + (112 - r * Math.sin(a)).toFixed(1) + 'z" fill="#e9d5ff" stroke="#7c2d12" stroke-width="1.5"/>';
      [92, 280, 450].forEach(function(x, k){ s += '<text x="' + x + '" y="138" font-size="14" font-weight="bold" text-anchor="middle" fill="#7c2d12">' + esc(N[k]) + "</text>"; });
      return s + "</svg>";
    },
    basis: function(){
      var B = ART_B[lang] || ART_B.de;
      var s = '<svg viewBox="0 0 240 170" class="msr-bild" aria-hidden="true" dir="ltr" font-family="Arial,sans-serif"><rect width="240" height="170" rx="12" fill="#fffdf7"/>' +
        '<path d="M40 130H200L120 24Z" fill="#e0f2fe" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 130H200" stroke="#c2410c" stroke-width="4"/>';
      var a = Math.atan2(106, 80), r = 24;
      s += '<path d="M40 130h' + r + 'A' + r + " " + r + " 0 0 0 " + (40 + r * Math.cos(a)).toFixed(1) + " " + (130 - r * Math.sin(a)).toFixed(1) + 'z" fill="#fde68a" stroke="#7c2d12" stroke-width="1.5"/>';
      s += '<path d="M200 130h-' + r + 'A' + r + " " + r + " 0 0 1 " + (200 - r * Math.cos(a)).toFixed(1) + " " + (130 - r * Math.sin(a)).toFixed(1) + 'z" fill="#fde68a" stroke="#7c2d12" stroke-width="1.5"/>';
      s += strich([40, 130], [120, 24]) + strich([200, 130], [120, 24]);
      return s + '<text x="68" y="124" font-size="14">α</text><text x="164" y="124" font-size="14">β</text><text x="114" y="56" font-size="14">γ</text>' +
        '<text x="120" y="154" font-size="14" font-weight="bold" text-anchor="middle" fill="#c2410c">' + esc(B) + "</text></svg>";
    }
  };
  var css = ".msr-tabs{display:flex;gap:4px;justify-content:center;margin:10px auto 14px;background:#e3eefc;border-radius:999px;padding:4px;width:fit-content;max-width:100%;flex-wrap:wrap}" +
    ".msr-tabs button{font:700 16px system-ui,sans-serif;padding:8px 22px;border-radius:999px;border:0;background:transparent;color:#1565c0;cursor:pointer}.msr-tabs button[aria-selected=\"true\"]{background:#1565c0;color:#fff}" +
    ".msr-erkl{max-width:820px;margin:0 auto 18px;padding:0 10px;text-align:start;box-sizing:border-box}" +
    ".msr-karte{background:#fff;border:2px solid #b0b0b8;border-radius:16px;padding:12px 16px;margin:0 0 12px;color:#1f2937}.msr-karte h2{margin:0 0 6px;font-size:19px;color:#1565c0}.msr-karte p{margin:4px 0 8px;line-height:1.5;font-size:16px}" +
    ".msr-bsp{display:inline-block;background:#fffbeb;border-inline-start:4px solid #f59e0b;border-radius:8px;padding:6px 14px;font:600 18px/1.9 system-ui,sans-serif;white-space:pre;direction:ltr;unicode-bidi:isolate}.msr-bsp.mono{font-family:ui-monospace,Consolas,monospace;line-height:1.35;padding:8px 16px}" +
    ".msr-br{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;margin:0 2px}.msr-br span:first-child{border-bottom:2px solid currentColor;padding:0 3px}" +
    ".msr-bild{width:240px;max-width:100%;display:block;margin:4px 0}.msr-bild.breit{width:480px}.msr-stellen{width:210px;max-width:100%;display:block;margin:4px 0}.msr-los{display:block;margin:6px auto 0;font:700 16px system-ui,sans-serif;padding:10px 22px;border-radius:999px;border:0;background:#f59e0b;color:#1f2937;cursor:pointer}" +
    ".msr-erkl .msw-box{margin:0 0 12px}.msr-erkl .msa-knopf{display:block;margin:0 auto 12px}" +
    "html.msr-e " + K.ueben.split(",").join(",html.msr-e ") + "{display:none !important}html:not(.msr-e) .msr-erkl{display:none}" +
    "body.night .msr-karte{background:#1b2333;color:#e5e7eb;border-color:#6b7280}body.night .msr-karte h2{color:#93c5fd}body.night .msr-bsp{background:#2a2316;color:#f3f4f6}body.night .msr-tabs{background:#1e293b}body.night .msr-tabs button{color:#93c5fd}body.night .msr-tabs button[aria-selected=\"true\"]{background:#1565c0;color:#fff}";
  var tabs, box, tab = "ueben";
  try { tab = localStorage.getItem("msReiter_" + ordner) || "ueben"; } catch(e){}
  if(/[#&]erkl/.test(location.hash)) tab = "erkl";
  if(/[?&](tab=ueben|aufgabe=)/.test(location.search)) tab = "ueben";   // Runde/Wiederholen (/learning/task.js) öffnet direkt die Übung
  function render(){
    var i = LI(), T = E[ordner];
    tabs.querySelector('[data-t="erkl"]').textContent = UI.erkl[i]; tabs.querySelector('[data-t="ueben"]').textContent = UI.ueben[i];
    box.dir = lang === "ar" ? "rtl" : "ltr";
    var h = T.map(function(a){
      var b = a[2];
      return '<section class="msr-karte"><h2>' + esc(a[0][i]) + "</h2><p>" + esc(a[1][i]).replace(/\n/g, "<br>") + "</p>" +
        (Array.isArray(b) && /^bild:/.test(b[0]) ? (BILD[b[0].slice(5)] ? BILD[b[0].slice(5)]() : "") + '<div class="msr-bsp">' + b.slice(1).map(zeile).join("\n") + "</div>" : typeof b === "string" ? (BILD[b.slice(5)] ? BILD[b.slice(5)]() : "") : b ? '<div class="msr-bsp' + (ordner === "schriftlich" || ordner === "graphen" ? " mono" : "") + '">' + b.map(zeile).join("\n") + "</div>" : ordner === "schriftlich" ? stellenBild() : "") + "</section>";
    }).join("");
    var inh = box.querySelector(".msr-inhalt"); inh.innerHTML = h;
    box.querySelector(".msr-los").textContent = UI.los[i];
  }
  function zeige(k){
    tab = k; try { localStorage.setItem("msReiter_" + ordner, k); } catch(e){}
    document.documentElement.classList.toggle("msr-e", k === "erkl");
    tabs.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.t === k ? "true" : "false"); });
    // Zeichenflächen (z. B. Dreiecke konstruieren) messen sich beim Einblenden neu
    if(k === "ueben") setTimeout(function(){ try { window.dispatchEvent(new Event("resize")); } catch(e){} }, 30);
  }
  function start(){
    var nach = document.querySelector(K.nach), vor = document.querySelector(K.vor); if(!nach || !vor) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    tabs = document.createElement("div"); tabs.className = "msr-tabs"; tabs.setAttribute("role", "tablist");
    tabs.innerHTML = '<button type="button" role="tab" data-t="erkl"></button><button type="button" role="tab" data-t="ueben"></button>';
    nach.parentNode.insertBefore(tabs, nach.nextSibling);
    tabs.addEventListener("click", function(e){ var b = e.target.closest("button"); if(b) zeige(b.dataset.t); });
    box = document.createElement("div"); box.className = "msr-erkl"; box.innerHTML = '<div class="msr-oben"></div><div class="msr-inhalt"></div><button type="button" class="msr-los"></button>';
    vor.parentNode.insertBefore(box, vor);
    box.querySelector(".msr-los").addEventListener("click", function(){ zeige("ueben"); window.scrollTo({ top: tabs.getBoundingClientRect().top + window.scrollY - 10, behavior: "smooth" }); });
    // „Woher kommt das Wort?“ gehört in die Erklärung („Aus dem Alltag“ bleibt in beiden Reitern sichtbar)
    // Anschauliche Karten der Kachel (Regler-Bild, Flächenmodell) gehören ebenfalls in die Erklärung – nach den Texten
    // 17.12.2026: alle passenden Karten (z. B. Brüche: „Brüche sehen“ und „Warum rechnet man so?“), in Seitenreihenfolge
    var anschau = function(){ if(!K.dazu) return; var los = box.querySelector(".msr-los"); document.querySelectorAll(K.dazu).forEach(function(e){ if(!box.contains(e)) box.insertBefore(e, los); }); };
    anschau(); setTimeout(anschau, 400); setTimeout(anschau, 1500);
    var umziehen = function(){ var o = box.querySelector(".msr-oben"); [".msw-box"].forEach(function(s){ var e = document.querySelector(s); if(e && !box.contains(e)){ o.appendChild(e); if(s === ".msw-box") e.open = true; } }); };
    umziehen(); setTimeout(umziehen, 400); setTimeout(umziehen, 1500);
    render(); zeige(tab);
    // Sprachwechsel der Kachel mitnehmen
    var A = window.MS_LANG;
    if(A && A.apply && !A._msr){ var alt = A.apply; A.apply = function(l){ var r = alt.apply(A, arguments); if(LANGS.indexOf(l) >= 0){ lang = l; render(); if(window.MS_WOHER && MS_WOHER.sprache) MS_WOHER.sprache(l); } return r; }; A._msr = true; }
  }
  if(document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
