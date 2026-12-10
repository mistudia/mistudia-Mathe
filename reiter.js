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
    brueche: { nach: "#titel", ueben: "header > .toolbar, #eigenePanel, main", vor: "main", dazu: ".br-karte" },
    prozent: { nach: ".sprache-box", ueben: ".app > .info, .level-box, .kopf, #aufgaben, .buttons, #ergebnis", vor: ".level-box", dazu: ".pr-karte" },
    binome: { nach: "header .sprachleiste", ueben: "header > .toolbar, main", vor: "main", dazu: "#fmKarte" },
    schriftlich: { nach: ".lang-box", ueben: "#info, .stufe-box, .art-box, #eigenBox, .aufgaben-box, .merkhilfe", vor: ".stufe-box" }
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
  var css = ".msr-tabs{display:flex;gap:4px;justify-content:center;margin:10px auto 14px;background:#e3eefc;border-radius:999px;padding:4px;width:fit-content;max-width:100%;flex-wrap:wrap}" +
    ".msr-tabs button{font:700 16px system-ui,sans-serif;padding:8px 22px;border-radius:999px;border:0;background:transparent;color:#1565c0;cursor:pointer}.msr-tabs button[aria-selected=\"true\"]{background:#1565c0;color:#fff}" +
    ".msr-erkl{max-width:820px;margin:0 auto 18px;padding:0 10px;text-align:start;box-sizing:border-box}" +
    ".msr-karte{background:#fff;border:2px solid #b0b0b8;border-radius:16px;padding:12px 16px;margin:0 0 12px;color:#1f2937}.msr-karte h2{margin:0 0 6px;font-size:19px;color:#1565c0}.msr-karte p{margin:4px 0 8px;line-height:1.5;font-size:16px}" +
    ".msr-bsp{display:inline-block;background:#fffbeb;border-inline-start:4px solid #f59e0b;border-radius:8px;padding:6px 14px;font:600 18px/1.9 system-ui,sans-serif;white-space:pre;direction:ltr;unicode-bidi:isolate}.msr-bsp.mono{font-family:ui-monospace,Consolas,monospace;line-height:1.35;padding:8px 16px}" +
    ".msr-br{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;margin:0 2px}.msr-br span:first-child{border-bottom:2px solid currentColor;padding:0 3px}" +
    ".msr-stellen{width:210px;max-width:100%;display:block;margin:4px 0}.msr-los{display:block;margin:6px auto 0;font:700 16px system-ui,sans-serif;padding:10px 22px;border-radius:999px;border:0;background:#f59e0b;color:#1f2937;cursor:pointer}" +
    ".msr-erkl .msw-box{margin:0 0 12px}.msr-erkl .msa-knopf{display:block;margin:0 auto 12px}" +
    "html.msr-e " + K.ueben.split(",").join(",html.msr-e ") + "{display:none !important}html:not(.msr-e) .msr-erkl{display:none}" +
    "body.night .msr-karte{background:#1b2333;color:#e5e7eb;border-color:#6b7280}body.night .msr-karte h2{color:#93c5fd}body.night .msr-bsp{background:#2a2316;color:#f3f4f6}body.night .msr-tabs{background:#1e293b}body.night .msr-tabs button{color:#93c5fd}body.night .msr-tabs button[aria-selected=\"true\"]{background:#1565c0;color:#fff}";
  var tabs, box, tab = "ueben";
  try { tab = localStorage.getItem("msReiter_" + ordner) || "ueben"; } catch(e){}
  if(/[#&]erkl/.test(location.hash)) tab = "erkl";
  function render(){
    var i = LI(), T = E[ordner];
    tabs.querySelector('[data-t="erkl"]').textContent = UI.erkl[i]; tabs.querySelector('[data-t="ueben"]').textContent = UI.ueben[i];
    box.dir = lang === "ar" ? "rtl" : "ltr";
    var h = T.map(function(a){
      var b = a[2];
      return '<section class="msr-karte"><h2>' + esc(a[0][i]) + "</h2><p>" + esc(a[1][i]) + "</p>" +
        (b ? '<div class="msr-bsp' + (ordner === "schriftlich" ? " mono" : "") + '">' + b.map(zeile).join("\n") + "</div>" : stellenBild()) + "</section>";
    }).join("");
    var inh = box.querySelector(".msr-inhalt"); inh.innerHTML = h;
    box.querySelector(".msr-los").textContent = UI.los[i];
  }
  function zeige(k){
    tab = k; try { localStorage.setItem("msReiter_" + ordner, k); } catch(e){}
    document.documentElement.classList.toggle("msr-e", k === "erkl");
    tabs.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.t === k ? "true" : "false"); });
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
    var anschau = function(){ if(!K.dazu) return; var e = document.querySelector(K.dazu), los = box.querySelector(".msr-los"); if(e && !box.contains(e)) box.insertBefore(e, los); };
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
