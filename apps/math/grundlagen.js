// ============================================================
// /grundlagen.js – Grundlagen zum Anschauen (miStudia Mathe, 9 Sprachen)
// Karten, die mehrere Kacheln nutzen (Terme vereinfachen, Negative Zahlen):
//   minus     – Minus = Gegenzahl dazu (Guthaben/Schulden-Münzen, Regler)
//   verteilen – k · (a + b) = k · a + k · b (Punktebild, Regler)
//   sorten    – Gleichartiges farbig markieren und für sich zusammenfassen
//   potenz    – x³ = x · x · x, Hochzahlen beim Malnehmen addieren
//   kuerzen   – Bruch aus Potenzen ausschreiben und paarweise wegstreichen
// Nutzung: MS_GRUND.karten(container, ["minus", …], lang) – bei jedem
//   Sprachwechsel erneut aufrufen (Reglerstände bleiben erhalten).
// ============================================================
var MS_GRUND = (function(){
  "use strict";
  var T = {
de: {
  z_t: "Was darf man zusammenfassen? Mit einer Zahl testen", z_txt: "Setze für x eine Zahl ein. Nur wenn beide Terme für jede Zahl dasselbe ergeben, darf man so zusammenfassen. Ein einziges Gegenbeispiel reicht, um eine falsche Umformung zu entlarven.", z_ja: "gleich – so darf man zusammenfassen", z_nein: "verschieden – so darf man NICHT zusammenfassen", z_w1: "x² und x sind verschiedene Sorten: x² heißt x · x. Deshalb bleibt −x² + 9x so stehen.", z_w2: "Eine reine Zahl und ein x-Term sind verschiedene Sorten – wie Äpfel und Birnen.", z_w3: "Die Zahl vor der Klammer wird mit jedem Glied in der Klammer malgenommen: 3(x + 2) = 3x + 6.", z_w4: "5x − x heißt: 5 x weniger 1 x – übrig bleiben 4x, nicht 5.", z_ok1: "Gleiche Sorte: x + x = 2x – das darf man zusammenfassen.", z_leg: "Als Bausteine: großes Quadrat = x², Stab = x, kleines Quadrat = 1, rot = minus. Zusammenfassen heißt: gleiche Bausteine zählen – aus Stäben werden nie Quadrate.", sp_txt2: "Klammern löst du auf, indem du an ihnen ziehst.", sp_klammer: "Klammer aufgelöst: {a} = {b} – jeder Baustein in der Klammer kommt {m}-mal vor.", sp_erst: "Erst die Klammer auflösen: Ziehe an der Klammer.", sp_t: "Bausteine zum Anfassen", sp_txt: "Ziehe Bausteine aufeinander zu. Gleiche Sorten rasten ein, verschiedene nicht. Ein roter und ein gleicher bunter Baustein heben sich auf.", sp_neu: "Neues Beispiel", sp_versch: "{a} und {b} sind verschiedene Sorten – die rasten nicht ein.", sp_weg: "Plus und Minus derselben Sorte heben sich auf.", sp_fertig: "Fertig! Zusammengefasst: {t}", sp_jetzt: "Jetzt: {t}", z_ok3: "Gleiche Sorte: 4x + 3x = 7x – 4 x und 3 x sind zusammen 7 x.", z_ok4: "Reine Zahlen sind auch eine Sorte: 4 + 3 = 7 – das darf man immer ausrechnen.", z_eins: "Vorsicht bei x = 1: {a} – zufällig gleich! Darum immer noch eine zweite Zahl testen.", z_ok2: "Gleiche Sorte: x² + x² = 2x² – die Hochzahl bleibt, nur die Anzahl ändert sich.", z_merk: "Merke: Zusammenfassen darf man nur gleiche Sorten (gleiche Variable mit gleicher Hochzahl). −x² + 9x, 4x + 3 und 2a + 3b bleiben so stehen.",
  f_t: "Vorsicht, Verwechslungsgefahr!", f_txt: "Setze eine Zahl ein – dann sieht man sofort, ob zwei Terme gleich sind oder nicht.", f_w1: "Mehrmals plus wird zu mal:", f_w2: "Mehrmals mal wird zur Hochzahl:", f_tuete: "Jede Tüte enthält a Punkte. 5a + 3 sind 5 Tüten und 3 einzelne Punkte.", f_m1: "3x = x + x + x (dreimal x addiert), aber x³ = x · x · x (dreimal x malgenommen). Das sind verschiedene Terme!", f_m2: "5a + 3 lässt sich nicht zusammenfassen: a und eine reine Zahl sind verschiedene Sorten. 5a + 3 ist weder 8 noch 8a. Nur gleiche Sorten darf man addieren: 5a + 3a = 8a.", f_zufall: "Hier zufällig gleich – probiere eine andere Zahl!",
  tab: "Grundlagen", intro: "Die wichtigsten Regeln zum Anschauen – mit Bildern statt nur mit Formeln.",
  m_t: "Minus heißt: das Gegenteil dazurechnen",
  m_txt: "Grün ist 1 € Guthaben (+1), rot ist 1 € Schulden (−1). Ein grüner und ein roter Euro heben sich auf – sie werden durchgestrichen.",
  m_plus: "plus", m_minus: "minus", m_rest: "Übrig bleibt: {r}",
  m_merk: "Minus eine Zahl ist dasselbe wie plus ihre Gegenzahl: a − b = a + (−b). 5 € Guthaben − 3 € Guthaben ist also dasselbe wie 5 € Guthaben + 3 € Schulden. Und 3 € Schulden wegnehmen ist dasselbe wie 3 € Guthaben dazugeben: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € Guthaben", geld_n: "{n} € Schulden", geld_0: "0 €",
  v_t: "Mal Klammer: Jedes Glied bekommt den Faktor",
  v_txt: "{k} Reihen mit je {a} blauen und {b} orangen Punkten. Ob man zuerst die Klammer ausrechnet oder jedes Glied einzeln malnimmt – es sind immer gleich viele Punkte.",
  v_w1: "Erst die Klammer:", v_w2: "Jedes Glied einzeln:",
  v_merk: "k · (a + b) = k · a + k · b. Das gilt genauso mit Minus und mit Variablen:",
  s_t: "Gleichartiges farbig markieren und zusammenfassen",
  s_txt: "Gleiche Farbe = gleiche Sorte. Zusammenzählen darf man nur gleiche Sorten – wie 3 Äpfel + 1 Apfel = 4 Äpfel. Äpfel und Birnen bleiben getrennt.",
  s_sort: "Nach Sorten ordnen (das Vorzeichen wandert mit):", s_zus: "Jede Sorte für sich zusammenfassen:",
  s_merk: "a, b und reine Zahlen sind verschiedene Sorten. Auch x und x² sind verschieden: x² + x lässt sich nicht weiter zusammenfassen.",
  neu: "Neues Beispiel",
  p_t: "Potenzen sind kurz geschriebene Produkte",
  p_merk: "Die Hochzahl sagt, wie oft die Variable mit sich selbst malgenommen wird. Bei gleicher Variable werden die Hochzahlen beim Malnehmen addiert: x² · x³ = x⁵.",
  k_t: "Kürzen sichtbar machen",
  k_txt: "Schreibe die Potenzen als Produkte aus. Was oben und unten gleich vorkommt, darf man paarweise wegstreichen (kürzen) – denn x : x = 1.",
  k_z: "Zähler", k_n: "Nenner", k_aus: "Ausgeschrieben und gekürzt:", k_zahl: "Zahlen kürzen: {a} und {b} durch {g} teilen.",
  k_err: "Bitte oben und unten nur eine Zahl mal Variablen eingeben, z. B. 6x³y² und 3x²y.", k_nochmal: "Nochmal zeigen"
},
en: {
  z_t: "What can you combine? Test it with a number", z_txt: "Put a number in for x. Only if both expressions give the same result for every number may you combine them like that. A single counterexample is enough to expose a wrong step.", z_ja: "equal – you may combine like this", z_nein: "different – you may NOT combine like this", z_w1: "x² and x are different kinds: x² means x · x. So −x² + 9x stays as it is.", z_w2: "A plain number and an x term are different kinds – like apples and pears.", z_w3: "The number in front of the bracket multiplies every term inside: 3(x + 2) = 3x + 6.", z_w4: "5x − x means 5 x minus 1 x – that leaves 4x, not 5.", z_ok1: "Same kind: x + x = 2x – you may combine this.", z_leg: "As building blocks: big square = x², stick = x, small square = 1, red = minus. Combining means counting equal blocks – sticks never turn into squares.", sp_txt2: "You open brackets by pulling on them.", sp_klammer: "Bracket opened: {a} = {b} – every block in the bracket appears {m} times.", sp_erst: "Open the bracket first: pull on it.", sp_t: "Building blocks to touch", sp_txt: "Drag blocks onto each other. Equal kinds snap together, different kinds don’t. A red block and an equal coloured one cancel out.", sp_neu: "New example", sp_versch: "{a} and {b} are different kinds – they don’t snap together.", sp_weg: "Plus and minus of the same kind cancel out.", sp_fertig: "Done! Combined: {t}", sp_jetzt: "Now: {t}", z_ok3: "Same kind: 4x + 3x = 7x – 4 x and 3 x make 7 x together.", z_ok4: "Plain numbers are a kind too: 4 + 3 = 7 – you may always work that out.", z_eins: "Careful with x = 1: {a} – equal by chance! So always test a second number.", z_ok2: "Same kind: x² + x² = 2x² – the exponent stays, only the number changes.", z_merk: "Remember: you may only combine like terms (same variable with the same exponent). −x² + 9x, 4x + 3 and 2a + 3b stay as they are.",
  f_t: "Careful – easy to mix up!", f_txt: "Put in a number – then you see straight away whether two expressions are equal or not.", f_w1: "Adding several times becomes multiplying:", f_w2: "Multiplying several times becomes a power:", f_tuete: "Each bag holds a dots. 5a + 3 is 5 bags and 3 single dots.", f_m1: "3x = x + x + x (x added three times), but x³ = x · x · x (x multiplied three times). These are different expressions!", f_m2: "5a + 3 cannot be combined: a and a plain number are different kinds. 5a + 3 is neither 8 nor 8a. Only like terms may be added: 5a + 3a = 8a.", f_zufall: "Equal here just by chance – try another number!",
  tab: "Basics", intro: "The most important rules to look at – with pictures, not just formulas.",
  m_t: "Minus means: add the opposite",
  m_txt: "Green is €1 credit (+1), red is €1 debt (−1). One green and one red euro cancel each other out – they get crossed out.",
  m_plus: "plus", m_minus: "minus", m_rest: "What is left: {r}",
  m_merk: "Subtracting a number is the same as adding its opposite: a − b = a + (−b). So €5 credit − €3 credit is the same as €5 credit + €3 debt. And taking away €3 of debt is the same as adding €3 credit: 5 − (−3) = 5 + 3.",
  geld_p: "€{n} credit", geld_n: "€{n} debt", geld_0: "€0",
  v_t: "Times a bracket: every term gets the factor",
  v_txt: "{k} rows with {a} blue and {b} orange dots each. Whether you work out the bracket first or multiply each term separately – it is always the same number of dots.",
  v_w1: "Bracket first:", v_w2: "Each term separately:",
  v_merk: "k · (a + b) = k · a + k · b. This works the same way with minus and with variables:",
  s_t: "Mark like terms in colour and combine them",
  s_txt: "Same colour = same kind. You may only add things of the same kind – like 3 apples + 1 apple = 4 apples. Apples and pears stay separate.",
  s_sort: "Sort by kind (the sign moves along):", s_zus: "Combine each kind on its own:",
  s_merk: "a, b and plain numbers are different kinds. x and x² are different too: x² + x cannot be simplified any further.",
  neu: "New example",
  p_t: "Powers are products written in short",
  p_merk: "The exponent tells you how often the variable is multiplied by itself. When multiplying the same variable, the exponents are added: x² · x³ = x⁵.",
  k_t: "Seeing how cancelling works",
  k_txt: "Write the powers out as products. Whatever appears both on top and at the bottom may be crossed out in pairs (cancelled) – because x ÷ x = 1.",
  k_z: "Numerator", k_n: "Denominator", k_aus: "Written out and cancelled:", k_zahl: "Cancel the numbers: divide {a} and {b} by {g}.",
  k_err: "Please enter only a number times variables on top and at the bottom, e.g. 6x³y² and 3x²y.", k_nochmal: "Show again"
},
es: {
  z_t: "¿Qué se puede reducir? Compruébalo con un número", z_txt: "Sustituye x por un número. Solo si las dos expresiones dan lo mismo para cualquier número se pueden reducir así. Basta un solo contraejemplo para descubrir un paso falso.", z_ja: "iguales – así sí se puede reducir", z_nein: "distintas – así NO se puede reducir", z_w1: "x² y x son clases distintas: x² significa x · x. Por eso −x² + 9x se queda así.", z_w2: "Un número solo y un término con x son clases distintas, como manzanas y peras.", z_w3: "El número delante del paréntesis multiplica a cada término de dentro: 3(x + 2) = 3x + 6.", z_w4: "5x − x significa 5 x menos 1 x: quedan 4x, no 5.", z_ok1: "Misma clase: x + x = 2x; esto sí se puede reducir.", z_leg: "Como piezas: cuadrado grande = x², barra = x, cuadradito = 1, rojo = menos. Agrupar es contar piezas iguales: las barras nunca se convierten en cuadrados.", sp_txt2: "Los paréntesis se quitan tirando de ellos.", sp_klammer: "Paréntesis quitado: {a} = {b}: cada pieza del paréntesis aparece {m} veces.", sp_erst: "Primero quita el paréntesis: tira de él.", sp_t: "Piezas para tocar", sp_txt: "Arrastra unas piezas hacia otras. Las de la misma clase encajan, las distintas no. Una pieza roja y una igual de color se anulan.", sp_neu: "Nuevo ejemplo", sp_versch: "{a} y {b} son de distinta clase: no encajan.", sp_weg: "Más y menos de la misma clase se anulan.", sp_fertig: "¡Listo! Agrupado: {t}", sp_jetzt: "Ahora: {t}", z_ok3: "Misma clase: 4x + 3x = 7x; 4 x y 3 x son 7 x en total.", z_ok4: "Los números solos también son una clase: 4 + 3 = 7; eso siempre se puede calcular.", z_eins: "Cuidado con x = 1: {a}, ¡iguales por casualidad! Por eso prueba siempre un segundo número.", z_ok2: "Misma clase: x² + x² = 2x²; el exponente se queda, solo cambia la cantidad.", z_merk: "Recuerda: solo se reducen términos semejantes (misma variable con el mismo exponente). −x² + 9x, 4x + 3 y 2a + 3b se quedan así.",
  f_t: "¡Cuidado, fácil de confundir!", f_txt: "Sustituye un número y verás enseguida si dos expresiones son iguales o no.", f_w1: "Sumar varias veces se convierte en multiplicar:", f_w2: "Multiplicar varias veces se convierte en potencia:", f_tuete: "Cada bolsa contiene a puntos. 5a + 3 son 5 bolsas y 3 puntos sueltos.", f_m1: "3x = x + x + x (x sumado tres veces), pero x³ = x · x · x (x multiplicado tres veces). ¡Son expresiones distintas!", f_m2: "5a + 3 no se puede reducir: a y un número solo son clases distintas. 5a + 3 no es 8 ni 8a. Solo se suman términos semejantes: 5a + 3a = 8a.", f_zufall: "Aquí son iguales por casualidad: ¡prueba otro número!",
  tab: "Lo básico", intro: "Las reglas más importantes para mirar – con imágenes y no solo con fórmulas.",
  m_t: "Restar significa: sumar lo contrario",
  m_txt: "Verde es 1 € a favor (+1), rojo es 1 € de deuda (−1). Un euro verde y uno rojo se anulan: se tachan.",
  m_plus: "más", m_minus: "menos", m_rest: "Queda: {r}",
  m_merk: "Restar un número es lo mismo que sumar su opuesto: a − b = a + (−b). Así, 5 € a favor − 3 € a favor es lo mismo que 5 € a favor + 3 € de deuda. Y quitar 3 € de deuda es lo mismo que añadir 3 € a favor: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € a favor", geld_n: "{n} € de deuda", geld_0: "0 €",
  v_t: "Por un paréntesis: cada término recibe el factor",
  v_txt: "{k} filas con {a} puntos azules y {b} naranjas cada una. Tanto si calculas primero el paréntesis como si multiplicas cada término por separado, siempre hay los mismos puntos.",
  v_w1: "Primero el paréntesis:", v_w2: "Cada término por separado:",
  v_merk: "k · (a + b) = k · a + k · b. Funciona igual con signo menos y con variables:",
  s_t: "Marcar términos semejantes con colores y agruparlos",
  s_txt: "Mismo color = misma clase. Solo se pueden sumar cosas de la misma clase, como 3 manzanas + 1 manzana = 4 manzanas. Manzanas y peras quedan separadas.",
  s_sort: "Ordenar por clases (el signo va con el término):", s_zus: "Reducir cada clase por separado:",
  s_merk: "a, b y los números solos son clases distintas. También x y x² son distintas: x² + x no se puede reducir más.",
  neu: "Nuevo ejemplo",
  p_t: "Las potencias son productos escritos en corto",
  p_merk: "El exponente dice cuántas veces se multiplica la variable por sí misma. Al multiplicar la misma variable, los exponentes se suman: x² · x³ = x⁵.",
  k_t: "Ver cómo se simplifica",
  k_txt: "Escribe las potencias como productos. Lo que aparece igual arriba y abajo se puede tachar por parejas (simplificar), porque x : x = 1.",
  k_z: "Numerador", k_n: "Denominador", k_aus: "Desarrollado y simplificado:", k_zahl: "Simplificar los números: dividir {a} y {b} entre {g}.",
  k_err: "Escribe arriba y abajo solo un número por variables, p. ej. 6x³y² y 3x²y.", k_nochmal: "Mostrar otra vez"
},
zh: {
  z_t: "哪些项能合并？代入一个数检验", z_txt: "给 x 代入一个数。只有当两个式子对任何数都相等时，才能这样合并。只要找到一个反例，就说明这一步是错的。", z_ja: "相等——可以这样合并", z_nein: "不相等——不能这样合并", z_w1: "x² 和 x 不是同类项：x² 表示 x · x。所以 −x² + 9x 保持不变。", z_w2: "单独的数和含 x 的项不是同类项——就像苹果和梨。", z_w3: "括号前的数要乘括号里的每一项：3(x + 2) = 3x + 6。", z_w4: "5x − x 表示 5 个 x 减去 1 个 x——剩下 4x，而不是 5。", z_ok1: "同类项：x + x = 2x——可以合并。", z_leg: "用积木表示：大正方形 = x²，长条 = x，小方块 = 1，红色 = 负。合并就是数相同的积木——长条永远不会变成方块。", sp_txt2: "拖动括号就能把括号去掉。", sp_klammer: "去掉括号：{a} = {b}——括号里的每块积木都出现 {m} 次。", sp_erst: "先去掉括号：拖动括号。", sp_t: "可以拖动的积木", sp_txt: "把积木拖到一起。同类积木会吸在一起，不同类的不会。一块红色积木和一块相同的彩色积木会互相抵消。", sp_neu: "换一个例子", sp_versch: "{a} 和 {b} 是不同类的——吸不到一起。", sp_weg: "同一类的正和负会互相抵消。", sp_fertig: "完成！合并后：{t}", sp_jetzt: "现在：{t}", z_ok3: "同类项：4x + 3x = 7x——4 个 x 加 3 个 x 一共 7 个 x。", z_ok4: "单独的数也是一类：4 + 3 = 7——这总是可以算出来。", z_eins: "小心 x = 1：{a}——碰巧相等！所以一定要再试一个数。", z_ok2: "同类项：x² + x² = 2x²——指数不变，只有个数变。", z_merk: "记住：只有同类项（字母相同、指数也相同）才能合并。−x² + 9x、4x + 3 和 2a + 3b 不能再合并。",
  f_t: "注意，容易混淆！", f_txt: "代入一个数，马上就能看出两个式子是否相等。", f_w1: "连加几次变成乘法：", f_w2: "连乘几次变成幂：", f_tuete: "每个袋子里有 a 个点。5a + 3 就是 5 个袋子加 3 个单独的点。", f_m1: "3x = x + x + x（x 加三次），而 x³ = x · x · x（x 乘三次）。这是不同的式子！", f_m2: "5a + 3 不能合并：a 和单独的数是不同的类。5a + 3 既不是 8，也不是 8a。只有同类项才能相加：5a + 3a = 8a。", f_zufall: "这里只是碰巧相等——换一个数试试！",
  tab: "基础", intro: "最重要的规则，用图来看，而不只是公式。",
  m_t: "减法就是：加上相反数",
  m_txt: "绿色表示 1 欧元存款（+1），红色表示 1 欧元欠款（−1）。一个绿色和一个红色互相抵消，被划掉。",
  m_plus: "加", m_minus: "减", m_rest: "剩下：{r}",
  m_merk: "减去一个数，等于加上它的相反数：a − b = a + (−b)。所以 5 欧元存款 − 3 欧元存款 等于 5 欧元存款 + 3 欧元欠款。去掉 3 欧元欠款，等于加上 3 欧元存款：5 − (−3) = 5 + 3。",
  geld_p: "{n} 欧元存款", geld_n: "{n} 欧元欠款", geld_0: "0 欧元",
  v_t: "乘括号：每一项都乘这个因数",
  v_txt: "{k} 行，每行 {a} 个蓝点和 {b} 个橙点。先算括号，还是每一项分别相乘——点的个数总是一样的。",
  v_w1: "先算括号：", v_w2: "每一项分别乘：",
  v_merk: "k · (a + b) = k · a + k · b。有减号和字母时也一样：",
  s_t: "用颜色标出同类项并合并",
  s_txt: "同一颜色 = 同一类。只有同类的才能相加，就像 3 个苹果 + 1 个苹果 = 4 个苹果。苹果和梨要分开。",
  s_sort: "按类排列（符号跟着项走）：", s_zus: "每一类分别合并：",
  s_merk: "a、b 和单独的数是不同的类。x 和 x² 也不同：x² + x 不能再合并。",
  neu: "新例子",
  p_t: "幂是简写的乘积",
  p_merk: "指数表示这个字母自己乘了几次。同一个字母相乘时，指数相加：x² · x³ = x⁵。",
  k_t: "看见约分",
  k_txt: "把幂写成乘积。上下都有的相同因数可以成对划掉（约分），因为 x ÷ x = 1。",
  k_z: "分子", k_n: "分母", k_aus: "展开并约分：", k_zahl: "约去数字：{a} 和 {b} 都除以 {g}。",
  k_err: "上下请只输入一个数乘字母，例如 6x³y² 和 3x²y。", k_nochmal: "再看一次"
},
fr: {
  z_t: "Que peut-on regrouper ? Teste avec un nombre", z_txt: "Remplace x par un nombre. On ne peut regrouper ainsi que si les deux expressions donnent le même résultat pour tous les nombres. Un seul contre-exemple suffit pour démasquer une étape fausse.", z_ja: "égales – on peut regrouper ainsi", z_nein: "différentes – on NE peut PAS regrouper ainsi", z_w1: "x² et x ne sont pas de la même sorte : x² veut dire x · x. Donc −x² + 9x reste tel quel.", z_w2: "Un nombre seul et un terme en x ne sont pas de la même sorte – comme des pommes et des poires.", z_w3: "Le nombre devant la parenthèse multiplie chaque terme à l’intérieur : 3(x + 2) = 3x + 6.", z_w4: "5x − x veut dire 5 x moins 1 x – il reste 4x, pas 5.", z_ok1: "Même sorte : x + x = 2x – on peut regrouper.", z_leg: "En briques : grand carré = x², barre = x, petit carré = 1, rouge = moins. Regrouper, c’est compter des briques identiques – les barres ne deviennent jamais des carrés.", sp_txt2: "Tu développes une parenthèse en tirant dessus.", sp_klammer: "Parenthèse développée : {a} = {b} – chaque brique de la parenthèse apparaît {m} fois.", sp_erst: "Développe d’abord la parenthèse : tire dessus.", sp_t: "Des briques à manipuler", sp_txt: "Fais glisser les briques les unes vers les autres. Les mêmes sortes s’emboîtent, les différentes non. Une brique rouge et une brique colorée identique s’annulent.", sp_neu: "Nouvel exemple", sp_versch: "{a} et {b} sont de sortes différentes – elles ne s’emboîtent pas.", sp_weg: "Plus et moins de la même sorte s’annulent.", sp_fertig: "Terminé ! Regroupé : {t}", sp_jetzt: "Maintenant : {t}", z_ok3: "Même sorte : 4x + 3x = 7x – 4 x et 3 x font 7 x en tout.", z_ok4: "Les nombres seuls sont aussi une sorte : 4 + 3 = 7 – on peut toujours le calculer.", z_eins: "Attention avec x = 1 : {a} – égal par hasard ! Teste donc toujours un deuxième nombre.", z_ok2: "Même sorte : x² + x² = 2x² – l’exposant reste, seul le nombre change.", z_merk: "Retiens : on ne regroupe que des termes semblables (même lettre, même exposant). −x² + 9x, 4x + 3 et 2a + 3b restent tels quels.",
  f_t: "Attention, facile à confondre !", f_txt: "Remplace par un nombre : on voit tout de suite si deux expressions sont égales ou non.", f_w1: "Additionner plusieurs fois devient multiplier :", f_w2: "Multiplier plusieurs fois devient une puissance :", f_tuete: "Chaque sac contient a points. 5a + 3, ce sont 5 sacs et 3 points seuls.", f_m1: "3x = x + x + x (x additionné trois fois), mais x³ = x · x · x (x multiplié trois fois). Ce sont des expressions différentes !", f_m2: "5a + 3 ne se réduit pas : a et un nombre seul sont des sortes différentes. 5a + 3 n’est ni 8 ni 8a. On n’additionne que des termes semblables : 5a + 3a = 8a.", f_zufall: "Égal ici par hasard – essaie un autre nombre !",
  tab: "Les bases", intro: "Les règles les plus importantes à regarder – avec des images, pas seulement des formules.",
  m_t: "Moins veut dire : ajouter l’opposé",
  m_txt: "Vert = 1 € d’avoir (+1), rouge = 1 € de dette (−1). Un euro vert et un euro rouge s’annulent : on les barre.",
  m_plus: "plus", m_minus: "moins", m_rest: "Il reste : {r}",
  m_merk: "Soustraire un nombre, c’est ajouter son opposé : a − b = a + (−b). Donc 5 € d’avoir − 3 € d’avoir, c’est pareil que 5 € d’avoir + 3 € de dette. Et enlever 3 € de dette, c’est pareil qu’ajouter 3 € d’avoir : 5 − (−3) = 5 + 3.",
  geld_p: "{n} € d’avoir", geld_n: "{n} € de dette", geld_0: "0 €",
  v_t: "Fois une parenthèse : chaque terme reçoit le facteur",
  v_txt: "{k} rangées de {a} points bleus et {b} points orange. Qu’on calcule d’abord la parenthèse ou qu’on multiplie chaque terme séparément, il y a toujours le même nombre de points.",
  v_w1: "D’abord la parenthèse :", v_w2: "Chaque terme séparément :",
  v_merk: "k · (a + b) = k · a + k · b. Cela marche aussi avec moins et avec des lettres :",
  s_t: "Colorier les termes semblables et les regrouper",
  s_txt: "Même couleur = même sorte. On ne peut additionner que des choses de la même sorte – comme 3 pommes + 1 pomme = 4 pommes. Les pommes et les poires restent séparées.",
  s_sort: "Ranger par sortes (le signe suit le terme) :", s_zus: "Réduire chaque sorte à part :",
  s_merk: "a, b et les nombres seuls sont des sortes différentes. x et x² aussi : x² + x ne se réduit pas davantage.",
  neu: "Nouvel exemple",
  p_t: "Les puissances sont des produits écrits en abrégé",
  p_merk: "L’exposant dit combien de fois la lettre est multipliée par elle-même. Quand on multiplie la même lettre, on additionne les exposants : x² · x³ = x⁵.",
  k_t: "Voir la simplification",
  k_txt: "Écris les puissances sous forme de produits. Ce qui apparaît en haut et en bas peut être barré par paires (simplifié), car x : x = 1.",
  k_z: "Numérateur", k_n: "Dénominateur", k_aus: "Écrit en entier et simplifié :", k_zahl: "Simplifier les nombres : diviser {a} et {b} par {g}.",
  k_err: "En haut et en bas, écris seulement un nombre fois des lettres, p. ex. 6x³y² et 3x²y.", k_nochmal: "Revoir"
},
ru: {
  z_t: "Что можно приводить? Проверь числом", z_txt: "Подставь вместо x число. Приводить так можно, только если оба выражения равны при любом числе. Одного контрпримера достаточно, чтобы найти ошибку.", z_ja: "равны – так приводить можно", z_nein: "не равны – так приводить НЕЛЬЗЯ", z_w1: "x² и x – не подобные слагаемые: x² – это x · x. Поэтому −x² + 9x остаётся как есть.", z_w2: "Число и слагаемое с x – не подобные, как яблоки и груши.", z_w3: "Число перед скобкой умножается на каждое слагаемое в скобке: 3(x + 2) = 3x + 6.", z_w4: "5x − x – это 5 x минус 1 x, остаётся 4x, а не 5.", z_ok1: "Подобные: x + x = 2x – так можно.", z_leg: "Как кубики: большой квадрат = x², палочка = x, маленький квадрат = 1, красный = минус. Приводить подобные – значит считать одинаковые кубики: палочки никогда не станут квадратами.", sp_txt2: "Скобки раскрываются, если потянуть за них.", sp_klammer: "Скобка раскрыта: {a} = {b} – каждый кубик в скобке встречается {m} раз(а).", sp_erst: "Сначала раскрой скобку: потяни за неё.", sp_t: "Кубики, которые можно двигать", sp_txt: "Перетаскивай кубики друг к другу. Одинаковые сорта соединяются, разные – нет. Красный и такой же цветной кубик взаимно уничтожаются.", sp_neu: "Новый пример", sp_versch: "{a} и {b} – разные сорта, они не соединяются.", sp_weg: "Плюс и минус одного сорта взаимно уничтожаются.", sp_fertig: "Готово! После приведения: {t}", sp_jetzt: "Сейчас: {t}", z_ok3: "Подобные: 4x + 3x = 7x – 4 x и 3 x вместе дают 7 x.", z_ok4: "Числа тоже один сорт: 4 + 3 = 7 – это всегда можно посчитать.", z_eins: "Осторожно с x = 1: {a} – равны случайно! Поэтому всегда проверяй ещё одно число.", z_ok2: "Подобные: x² + x² = 2x² – степень остаётся, меняется только количество.", z_merk: "Запомни: приводить можно только подобные слагаемые (одна буква с одной степенью). −x² + 9x, 4x + 3 и 2a + 3b остаются как есть.",
  f_t: "Осторожно, легко перепутать!", f_txt: "Подставь число – и сразу видно, равны два выражения или нет.", f_w1: "Несколько раз плюс – это умножение:", f_w2: "Несколько раз умножить – это степень:", f_tuete: "В каждом мешке a точек. 5a + 3 – это 5 мешков и 3 отдельные точки.", f_m1: "3x = x + x + x (x сложили три раза), а x³ = x · x · x (x умножили три раза). Это разные выражения!", f_m2: "5a + 3 нельзя упростить: a и просто число – разные сорта. 5a + 3 – это не 8 и не 8a. Складывать можно только подобные: 5a + 3a = 8a.", f_zufall: "Здесь равны случайно – попробуй другое число!",
  tab: "Основы", intro: "Самые важные правила наглядно – с картинками, а не только формулами.",
  m_t: "Минус значит: прибавить противоположное",
  m_txt: "Зелёный – 1 € на счёте (+1), красный – 1 € долга (−1). Один зелёный и один красный взаимно уничтожаются – их зачёркивают.",
  m_plus: "плюс", m_minus: "минус", m_rest: "Остаётся: {r}",
  m_merk: "Вычесть число – то же самое, что прибавить противоположное: a − b = a + (−b). Значит, 5 € на счёте − 3 € на счёте – то же, что 5 € на счёте + 3 € долга. А убрать 3 € долга – то же, что добавить 3 € на счёт: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € на счёте", geld_n: "{n} € долга", geld_0: "0 €",
  v_t: "Умножение на скобку: каждый член получает множитель",
  v_txt: "{k} рядов, в каждом {a} синих и {b} оранжевых точек. Считаешь сначала скобку или умножаешь каждый член отдельно – точек всегда столько же.",
  v_w1: "Сначала скобка:", v_w2: "Каждый член отдельно:",
  v_merk: "k · (a + b) = k · a + k · b. Так же и с минусом, и с переменными:",
  s_t: "Отметить подобные члены цветом и сложить",
  s_txt: "Один цвет = один сорт. Складывать можно только одинаковое – как 3 яблока + 1 яблоко = 4 яблока. Яблоки и груши остаются отдельно.",
  s_sort: "Расставить по сортам (знак идёт вместе с членом):", s_zus: "Сложить каждый сорт отдельно:",
  s_merk: "a, b и просто числа – разные сорта. x и x² тоже разные: x² + x больше не упростить.",
  neu: "Новый пример",
  p_t: "Степень – это коротко записанное произведение",
  p_merk: "Показатель говорит, сколько раз переменная умножается сама на себя. При умножении одинаковых переменных показатели складываются: x² · x³ = x⁵.",
  k_t: "Как выглядит сокращение",
  k_txt: "Распиши степени как произведения. То, что есть и сверху, и снизу, можно попарно зачеркнуть (сократить) – ведь x : x = 1.",
  k_z: "Числитель", k_n: "Знаменатель", k_aus: "Расписано и сокращено:", k_zahl: "Сократить числа: {a} и {b} разделить на {g}.",
  k_err: "Сверху и снизу введи только число, умноженное на переменные, например 6x³y² и 3x²y.", k_nochmal: "Показать ещё раз"
},
ar: {
  z_t: "ما الذي يمكن جمعه؟ اختبر بعدد", z_txt: "عوّض x بعدد. لا يجوز الجمع بهذه الطريقة إلا إذا أعطت العبارتان النتيجة نفسها لكل عدد. ويكفي مثال مضاد واحد لكشف خطوة خاطئة.", z_ja: "متساويتان – يجوز الجمع هكذا", z_nein: "مختلفتان – لا يجوز الجمع هكذا", z_w1: "x² و x ليسا من النوع نفسه: x² تعني x · x. لذلك تبقى −x² + 9x كما هي.", z_w2: "العدد وحده والحد الذي فيه x ليسا من النوع نفسه – مثل التفاح والكمثرى.", z_w3: "العدد أمام القوس يُضرب في كل حد داخله: 3(x + 2) = 3x + 6.", z_w4: "5x − x تعني 5 x ناقص 1 x – يبقى 4x وليس 5.", z_ok1: "النوع نفسه: x + x = 2x – يجوز الجمع.", z_leg: "كقطع بناء: المربع الكبير = x²، العصا = x، المربع الصغير = 1، الأحمر = سالب. التجميع يعني عدّ القطع المتشابهة – العصي لا تصبح مربعات أبدًا.", sp_txt2: "تفتح الأقواس بسحبها.", sp_klammer: "فُتح القوس: {a} = {b} – كل قطعة داخل القوس تظهر {m} مرات.", sp_erst: "افتح القوس أولًا: اسحبه.", sp_t: "قطع بناء يمكن تحريكها", sp_txt: "اسحب القطع نحو بعضها. الأنواع المتشابهة تلتصق، والمختلفة لا. القطعة الحمراء والقطعة الملونة المماثلة تلغيان بعضهما.", sp_neu: "مثال جديد", sp_versch: "{a} و{b} نوعان مختلفان – لا يلتصقان.", sp_weg: "الموجب والسالب من النوع نفسه يلغيان بعضهما.", sp_fertig: "تم! بعد التجميع: {t}", sp_jetzt: "الآن: {t}", z_ok3: "نوع واحد: 4x + 3x = 7x – ‏4 x و3 x معًا 7 x.", z_ok4: "الأعداد وحدها نوع أيضًا: 4 + 3 = 7 – يجوز حسابها دائمًا.", z_eins: "انتبه عند x = 1: ‏{a} – متساويان بالصدفة! لذلك جرّب دائمًا عددًا ثانيًا.", z_ok2: "النوع نفسه: x² + x² = 2x² – يبقى الأس، ويتغير العدد فقط.", z_merk: "تذكّر: لا تُجمع إلا الحدود المتشابهة (المتغير نفسه بالأس نفسه). −x² + 9x و 4x + 3 و 2a + 3b تبقى كما هي.",
  f_t: "انتبه، من السهل الخلط!", f_txt: "عوّض بعدد – فترى فورًا هل الحدّان متساويان أم لا.", f_w1: "الجمع عدة مرات يصبح ضربًا:", f_w2: "الضرب عدة مرات يصبح قوة:", f_tuete: "في كل كيس a نقاط. 5a + 3 تعني 5 أكياس و3 نقاط منفردة.", f_m1: "3x = x + x + x (جمع x ثلاث مرات)، أما x³ = x · x · x (ضرب x ثلاث مرات). هذان حدّان مختلفان!", f_m2: "لا يمكن تبسيط 5a + 3: فـ a والعدد وحده نوعان مختلفان. 5a + 3 ليس 8 وليس 8a. لا يُجمع إلا المتشابه: 5a + 3a = 8a.", f_zufall: "متساويان هنا بالصدفة – جرّب عددًا آخر!",
  tab: "الأساسيات", intro: "أهم القواعد للمشاهدة – بالصور وليس بالصيغ فقط.",
  m_t: "الطرح يعني: إضافة العكس",
  m_txt: "الأخضر 1 € رصيد (+1)، والأحمر 1 € دين (−1). يلغي يورو أخضر ويورو أحمر بعضهما – فيُشطبان.",
  m_plus: "زائد", m_minus: "ناقص", m_rest: "يبقى: {r}",
  m_merk: "طرح عدد هو نفسه إضافة معكوسه: a − b = a + (−b). إذن 5 € رصيد − 3 € رصيد هو نفسه 5 € رصيد + 3 € دين. وإزالة دين 3 € هي نفسها إضافة رصيد 3 €: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € رصيد", geld_n: "{n} € دين", geld_0: "0 €",
  v_t: "الضرب في قوس: كل حدّ يُضرب في العامل",
  v_txt: "{k} صفوف، في كل منها {a} نقاط زرقاء و{b} نقاط برتقالية. سواء حسبت القوس أولًا أو ضربت كل حد على حدة – يبقى عدد النقاط نفسه دائمًا.",
  v_w1: "القوس أولًا:", v_w2: "كل حد على حدة:",
  v_merk: "k · (a + b) = k · a + k · b. وهذا صحيح أيضًا مع الطرح ومع المتغيرات:",
  s_t: "تلوين الحدود المتشابهة وجمعها",
  s_txt: "اللون نفسه = النوع نفسه. لا يُجمع إلا ما هو من النوع نفسه – مثل 3 تفاحات + تفاحة = 4 تفاحات. التفاح والإجاص يبقيان منفصلين.",
  s_sort: "الترتيب حسب النوع (الإشارة تنتقل مع الحد):", s_zus: "جمع كل نوع وحده:",
  s_merk: "a وb والأعداد وحدها أنواع مختلفة. وكذلك x وx² مختلفان: لا يمكن تبسيط x² + x أكثر.",
  neu: "مثال جديد",
  p_t: "القوى حواصل ضرب مكتوبة باختصار",
  p_merk: "الأس يبين كم مرة يُضرب المتغير في نفسه. عند ضرب المتغير نفسه تُجمع الأسس: x² · x³ = x⁵.",
  k_t: "رؤية الاختصار",
  k_txt: "اكتب القوى كحواصل ضرب. ما يظهر في الأعلى والأسفل معًا يمكن شطبه أزواجًا (اختصاره)، لأن x ÷ x = 1.",
  k_z: "البسط", k_n: "المقام", k_aus: "مكتوب بالتفصيل ومختصر:", k_zahl: "اختصار الأعداد: قسمة {a} و{b} على {g}.",
  k_err: "أدخل في الأعلى والأسفل عددًا مضروبًا في متغيرات فقط، مثل 6x³y² و3x²y.", k_nochmal: "أعد العرض"
},
ja: {
  z_t: "どれをまとめてよい？ 数を入れて確かめよう", z_txt: "x に数を入れてみよう。どんな数でも2つの式が同じになるときだけ、そのようにまとめてよい。反例が1つあれば、そのまとめ方はまちがい。", z_ja: "等しい――このようにまとめてよい", z_nein: "ちがう――このようにまとめてはいけない", z_w1: "x² と x は同類項ではない：x² は x · x のこと。だから −x² + 9x はこのまま。", z_w2: "数だけの項と x の項は同類項ではない――りんごとなしのようなもの。", z_w3: "かっこの前の数は、かっこの中のすべての項にかける：3(x + 2) = 3x + 6。", z_w4: "5x − x は x 5個から x 1個をひくこと――残りは 4x で、5 ではない。", z_ok1: "同類項：x + x = 2x――まとめてよい。", z_leg: "ブロックで表すと：大きな正方形 = x²、棒 = x、小さな正方形 = 1、赤 = マイナス。まとめるとは同じブロックを数えること――棒が正方形になることはありません。", sp_txt2: "かっこは引っぱるとはずれます。", sp_klammer: "かっこをはずした：{a} = {b}――かっこの中のブロックがそれぞれ {m} 回ずつ出てくる。", sp_erst: "まずかっこをはずそう：かっこを引っぱってね。", sp_t: "さわって動かすブロック", sp_txt: "ブロックを近づけてみよう。同じ種類はくっつき、ちがう種類はくっつかない。赤いブロックと同じ色つきブロックは打ち消し合う。", sp_neu: "新しい例", sp_versch: "{a} と {b} は種類がちがうので、くっつかない。", sp_weg: "同じ種類のプラスとマイナスは打ち消し合う。", sp_fertig: "できた！まとめると：{t}", sp_jetzt: "いま：{t}", z_ok3: "同じ種類：4x + 3x = 7x――4 個の x と 3 個の x で 7 個の x。", z_ok4: "数だけの項も1つの種類：4 + 3 = 7――これはいつでも計算してよい。", z_eins: "x = 1 に注意：{a}――たまたま同じ！ だから必ずもう1つ別の数でも確かめよう。", z_ok2: "同類項：x² + x² = 2x²――指数はそのまま、個数だけが変わる。", z_merk: "ポイント：まとめてよいのは同類項（同じ文字で同じ指数）だけ。−x² + 9x、4x + 3、2a + 3b はこのまま。",
  f_t: "注意！まちがえやすいところ", f_txt: "数を代入してみると、2 つの式が等しいかどうかすぐにわかります。", f_w1: "同じ数を何回もたす → かけ算：", f_w2: "同じ数を何回もかける → 累乗：", f_tuete: "ふくろ 1 つに a 個の点。5a + 3 は、ふくろ 5 つと点 3 個。", f_m1: "3x = x + x + x（x を 3 回たす）、でも x³ = x · x · x（x を 3 回かける）。ちがう式です！", f_m2: "5a + 3 はまとめられません：a と数だけの項はちがう種類。5a + 3 は 8 でも 8a でもありません。たせるのは同類項だけ：5a + 3a = 8a。", f_zufall: "ここではたまたま同じ。別の数でためしてみよう！",
  tab: "きほん", intro: "いちばん大事なきまりを、式だけでなく図で見てみよう。",
  m_t: "ひき算は「反対の数をたす」こと",
  m_txt: "緑は 1 ユーロの残高（+1）、赤は 1 ユーロの借金（−1）。緑と赤が 1 つずつで打ち消し合い、線で消されます。",
  m_plus: "たす", m_minus: "ひく", m_rest: "残り：{r}",
  m_merk: "ある数をひくことは、その反対の数をたすことと同じです：a − b = a + (−b)。だから 5 ユーロの残高 − 3 ユーロの残高 は 5 ユーロの残高 + 3 ユーロの借金 と同じ。3 ユーロの借金をなくすことは 3 ユーロの残高をたすことと同じ：5 − (−3) = 5 + 3。",
  geld_p: "{n} ユーロの残高", geld_n: "{n} ユーロの借金", geld_0: "0 ユーロ",
  v_t: "かっこにかける：どの項にも同じ数をかける",
  v_txt: "{k} 列、各列に青い点 {a} 個とオレンジの点 {b} 個。先にかっこを計算しても、項ごとにかけても、点の数はいつも同じです。",
  v_w1: "先にかっこ：", v_w2: "項ごとにかける：",
  v_merk: "k · (a + b) = k · a + k · b。マイナスや文字があっても同じです：",
  s_t: "同類項に色をつけてまとめる",
  s_txt: "同じ色 = 同じ種類。たせるのは同じ種類どうしだけ。りんご 3 個 + りんご 1 個 = りんご 4 個。りんごとなしは別々のまま。",
  s_sort: "種類ごとに並べる（符号は項といっしょに動く）：", s_zus: "種類ごとにまとめる：",
  s_merk: "a、b、数だけの項はちがう種類。x と x² もちがいます：x² + x はこれ以上まとめられません。",
  neu: "別の例",
  p_t: "累乗はかけ算を短く書いたもの",
  p_merk: "指数は、その文字を何回かけるかを表します。同じ文字どうしをかけると指数はたし算：x² · x³ = x⁵。",
  k_t: "約分を目で見る",
  k_txt: "累乗をかけ算の形に書き出そう。上と下に同じものがあれば、ペアで消せます（約分）。x ÷ x = 1 だからです。",
  k_z: "分子", k_n: "分母", k_aus: "書き出して約分：", k_zahl: "数を約分：{a} と {b} を {g} でわる。",
  k_err: "上と下には「数 × 文字」だけを入れてください。例：6x³y² と 3x²y。", k_nochmal: "もう一度見る"
},
pt: {
  z_t: "O que se pode juntar? Testa com um número", z_txt: "Substitui x por um número. Só se pode juntar assim se as duas expressões derem o mesmo resultado para qualquer número. Basta um contraexemplo para descobrir um passo errado.", z_ja: "iguais – pode-se juntar assim", z_nein: "diferentes – NÃO se pode juntar assim", z_w1: "x² e x são de tipos diferentes: x² quer dizer x · x. Por isso −x² + 9x fica como está.", z_w2: "Um número sozinho e um termo com x são de tipos diferentes – como maçãs e peras.", z_w3: "O número antes do parêntese multiplica cada termo lá dentro: 3(x + 2) = 3x + 6.", z_w4: "5x − x quer dizer 5 x menos 1 x – ficam 4x, não 5.", z_ok1: "Mesmo tipo: x + x = 2x – isto pode-se juntar.", z_leg: "Como peças: quadrado grande = x², barra = x, quadradinho = 1, vermelho = menos. Juntar é contar peças iguais – barras nunca viram quadrados.", sp_txt2: "Os parênteses abrem-se puxando por eles.", sp_klammer: "Parêntese aberto: {a} = {b} – cada peça do parêntese aparece {m} vezes.", sp_erst: "Primeiro abre o parêntese: puxa por ele.", sp_t: "Peças para mexer", sp_txt: "Arrasta as peças umas para as outras. Peças do mesmo tipo encaixam, de tipos diferentes não. Uma peça vermelha e uma igual colorida anulam-se.", sp_neu: "Novo exemplo", sp_versch: "{a} e {b} são tipos diferentes – não encaixam.", sp_weg: "Mais e menos do mesmo tipo anulam-se.", sp_fertig: "Pronto! Juntando: {t}", sp_jetzt: "Agora: {t}", z_ok3: "Mesmo tipo: 4x + 3x = 7x – 4 x e 3 x são 7 x ao todo.", z_ok4: "Números sozinhos também são um tipo: 4 + 3 = 7 – isso pode-se sempre calcular.", z_eins: "Cuidado com x = 1: {a} – iguais por acaso! Por isso testa sempre um segundo número.", z_ok2: "Mesmo tipo: x² + x² = 2x² – o expoente fica, só muda a quantidade.", z_merk: "Lembra-te: só se juntam termos semelhantes (mesma letra com o mesmo expoente). −x² + 9x, 4x + 3 e 2a + 3b ficam como estão.",
  f_t: "Cuidado, fácil de confundir!", f_txt: "Substitua por um número – aí dá para ver na hora se duas expressões são iguais ou não.", f_w1: "Somar várias vezes vira multiplicar:", f_w2: "Multiplicar várias vezes vira potência:", f_tuete: "Cada saquinho tem a pontos. 5a + 3 são 5 saquinhos e 3 pontos soltos.", f_m1: "3x = x + x + x (x somado três vezes), mas x³ = x · x · x (x multiplicado três vezes). São expressões diferentes!", f_m2: "5a + 3 não se simplifica: a e um número sozinho são tipos diferentes. 5a + 3 não é 8 nem 8a. Só se somam termos semelhantes: 5a + 3a = 8a.", f_zufall: "Aqui são iguais por acaso – tente outro número!",
  tab: "O básico", intro: "As regras mais importantes para ver – com imagens, não só com fórmulas.",
  m_t: "Menos quer dizer: somar o oposto",
  m_txt: "Verde é 1 € de saldo (+1), vermelho é 1 € de dívida (−1). Um euro verde e um vermelho se anulam – são riscados.",
  m_plus: "mais", m_minus: "menos", m_rest: "Sobra: {r}",
  m_merk: "Subtrair um número é o mesmo que somar o seu oposto: a − b = a + (−b). Então 5 € de saldo − 3 € de saldo é o mesmo que 5 € de saldo + 3 € de dívida. E tirar 3 € de dívida é o mesmo que somar 3 € de saldo: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € de saldo", geld_n: "{n} € de dívida", geld_0: "0 €",
  v_t: "Vezes um parêntese: cada termo recebe o fator",
  v_txt: "{k} fileiras com {a} pontos azuis e {b} laranja cada. Calculando primeiro o parêntese ou multiplicando cada termo separadamente – são sempre os mesmos pontos.",
  v_w1: "Primeiro o parêntese:", v_w2: "Cada termo separadamente:",
  v_merk: "k · (a + b) = k · a + k · b. Vale do mesmo jeito com menos e com variáveis:",
  s_t: "Marcar termos semelhantes com cores e juntá-los",
  s_txt: "Mesma cor = mesmo tipo. Só se somam coisas do mesmo tipo – como 3 maçãs + 1 maçã = 4 maçãs. Maçãs e peras ficam separadas.",
  s_sort: "Ordenar por tipo (o sinal vai junto):", s_zus: "Juntar cada tipo separadamente:",
  s_merk: "a, b e números sozinhos são tipos diferentes. x e x² também: x² + x não se simplifica mais.",
  neu: "Novo exemplo",
  p_t: "Potências são produtos escritos de forma curta",
  p_merk: "O expoente diz quantas vezes a variável é multiplicada por ela mesma. Multiplicando a mesma variável, os expoentes se somam: x² · x³ = x⁵.",
  k_t: "Ver a simplificação",
  k_txt: "Escreva as potências como produtos. O que aparece igual em cima e embaixo pode ser riscado aos pares (simplificado), porque x : x = 1.",
  k_z: "Numerador", k_n: "Denominador", k_aus: "Escrito por extenso e simplificado:", k_zahl: "Simplificar os números: dividir {a} e {b} por {g}.",
  k_err: "Em cima e embaixo, digite só um número vezes variáveis, p. ex. 6x³y² e 3x²y.", k_nochmal: "Mostrar de novo"
},
it: {
  z_t: "Che cosa si può sommare? Prova con un numero", z_txt: "Sostituisci x con un numero. Si può sommare così solo se le due espressioni danno lo stesso risultato per ogni numero. Basta un solo controesempio per scoprire un passaggio sbagliato.", z_ja: "uguali – si può sommare così", z_nein: "diverse – così NON si può sommare", z_w1: "x² e x non sono termini simili: x² significa x · x. Quindi −x² + 9x resta così.", z_w2: "Un numero da solo e un termine con x non sono simili – come mele e pere.", z_w3: "Il numero davanti alla parentesi moltiplica ogni termine all’interno: 3(x + 2) = 3x + 6.", z_w4: "5x − x significa 5 x meno 1 x: restano 4x, non 5.", z_ok1: "Termini simili: x + x = 2x – si può sommare.", z_leg: "Come mattoncini: quadrato grande = x², bastoncino = x, quadratino = 1, rosso = meno. Raccogliere vuol dire contare mattoncini uguali – i bastoncini non diventano mai quadrati.", sp_txt2: "Le parentesi si sciolgono tirandole.", sp_klammer: "Parentesi sciolta: {a} = {b} – ogni mattoncino nella parentesi compare {m} volte.", sp_erst: "Prima sciogli la parentesi: tirala.", sp_t: "Mattoncini da spostare", sp_txt: "Trascina i mattoncini l’uno verso l’altro. Quelli dello stesso tipo si agganciano, quelli diversi no. Un mattoncino rosso e uno colorato uguale si annullano.", sp_neu: "Nuovo esempio", sp_versch: "{a} e {b} sono tipi diversi – non si agganciano.", sp_weg: "Più e meno dello stesso tipo si annullano.", sp_fertig: "Fatto! Raccolto: {t}", sp_jetzt: "Ora: {t}", z_ok3: "Stesso tipo: 4x + 3x = 7x – 4 x e 3 x fanno 7 x in tutto.", z_ok4: "Anche i numeri da soli sono un tipo: 4 + 3 = 7 – si può sempre calcolare.", z_eins: "Attenzione con x = 1: {a} – uguali per caso! Quindi prova sempre un secondo numero.", z_ok2: "Termini simili: x² + x² = 2x² – l’esponente resta, cambia solo il numero.", z_merk: "Ricorda: si sommano solo termini simili (stessa lettera con lo stesso esponente). −x² + 9x, 4x + 3 e 2a + 3b restano così.",
  f_t: "Attenzione, facile confondersi!", f_txt: "Inserisci un numero – così si vede subito se due espressioni sono uguali o no.", f_w1: "Più volte più diventa per:", f_w2: "Più volte per diventa esponente:", f_tuete: "Ogni sacchetto contiene a punti. 5a + 3 sono 5 sacchetti e 3 punti singoli.", f_m1: "3x = x + x + x (x sommato tre volte), ma x³ = x · x · x (x moltiplicato tre volte). Sono espressioni diverse!", f_m2: "5a + 3 non si può semplificare: a e un numero puro sono tipi diversi. 5a + 3 non è né 8 né 8a. Si possono sommare solo tipi uguali: 5a + 3a = 8a.", f_zufall: "Qui per caso uguali – prova un altro numero!",
  tab: "Basi", intro: "Le regole più importanti da guardare – con immagini invece che solo con formule.",
  m_t: "Meno significa: aggiungere l’opposto",
  m_txt: "Il verde è 1 € di credito (+1), il rosso 1 € di debito (−1). Un euro verde e uno rosso si annullano – vengono cancellati.",
  m_plus: "più", m_minus: "meno", m_rest: "Resta: {r}",
  m_merk: "Meno un numero è la stessa cosa che più il suo opposto: a − b = a + (−b). 5 € di credito − 3 € di credito è quindi lo stesso che 5 € di credito + 3 € di debito. E togliere 3 € di debito è lo stesso che aggiungere 3 € di credito: 5 − (−3) = 5 + 3.",
  geld_p: "{n} € di credito", geld_n: "{n} € di debito", geld_0: "0 €",
  v_t: "Per una parentesi: ogni termine riceve il fattore",
  v_txt: "{k} file con {a} punti blu e {b} punti arancioni ciascuna. Che si calcoli prima la parentesi o si moltiplichi ogni termine singolarmente – i punti sono sempre gli stessi.",
  v_w1: "Prima la parentesi:", v_w2: "Ogni termine singolarmente:",
  v_merk: "k · (a + b) = k · a + k · b. Vale allo stesso modo con il meno e con le variabili:",
  s_t: "Colorare i termini simili e raggrupparli",
  s_txt: "Stesso colore = stesso tipo. Si possono sommare solo tipi uguali – come 3 mele + 1 mela = 4 mele. Mele e pere restano separate.",
  s_sort: "Ordinare per tipo (il segno si sposta con il termine):", s_zus: "Raggruppare ogni tipo per sé:",
  s_merk: "a, b e i numeri puri sono tipi diversi. Anche x e x² sono diversi: x² + x non si semplifica oltre.",
  neu: "Nuovo esempio",
  p_t: "Le potenze sono prodotti scritti in breve",
  p_merk: "L’esponente dice quante volte la variabile viene moltiplicata per se stessa. Con la stessa variabile, nella moltiplicazione gli esponenti si sommano: x² · x³ = x⁵.",
  k_t: "Rendere visibile la semplificazione",
  k_txt: "Scrivi le potenze come prodotti. Ciò che compare uguale sopra e sotto si può cancellare a coppie (semplificare) – perché x : x = 1.",
  k_z: "Numeratore", k_n: "Denominatore", k_aus: "Scritto per esteso e semplificato:", k_zahl: "Semplificare i numeri: dividere {a} e {b} per {g}.",
  k_err: "Sopra e sotto inserisci solo un numero per variabili, es. 6x³y² e 3x²y.", k_nochmal: "Mostra di nuovo"
}
  };
  var lang = "de";
  function t(k, v){ var s = (T[lang] && T[lang][k]) || T.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  // Arabisch: Formeln im Fließtext links-nach-rechts halten
  function tx(k, v){ var s = esc(t(k, v)); return lang === "ar" ? s.replace(/[(−\-]*[0-9a-z][0-9a-z²³⁵ ()·:+−=÷\-]*[0-9a-z²³⁵)]/gi, function(m){ return /[=+−·:÷]/.test(m) ? '<bdi dir="ltr" style="white-space:nowrap">' + m + "</bdi>" : m; }) : s; }
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }
  function zz(n){ return n < 0 ? "−" + (-n) : String(n); }       // Zahl mit echtem Minus
  function kl(n){ return n < 0 ? "(−" + (-n) + ")" : String(n); } // negative Zahl in Klammern
  function geld(n){ return n > 0 ? t("geld_p", { n: n }) : n < 0 ? t("geld_n", { n: -n }) : t("geld_0"); }
  var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function hoch(k){ return String(k).split("").map(function(c){ return HOCH[+c]; }).join(""); }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var r = a % b; a = b; b = r; } return a || 1; }

  var css = document.createElement("style");
  css.textContent =
    ".gl-karte{border:2px solid #c9dcf2;border-radius:14px;padding:12px;margin-bottom:12px;background:#ffffff;color:#1a2233}" +
    ".gl-karte h2{color:#1565c0;font-size:19px;margin:2px 0 6px}.gl-p{font-size:16.5px;line-height:1.5;margin:6px 0}" +
    ".gl-f{font-size:20px;line-height:1.75;font-weight:700;margin:6px 0;font-variant-numeric:tabular-nums}" +
    ".gl-merk{border-inline-start:5px solid #1565c0;background:#f4f8ff;padding:8px 12px;border-radius:8px;font-size:16px;line-height:1.45;margin:8px 0}" +
    ".gl-regler{display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center;margin:6px 0;direction:ltr}.gl-regler label{display:inline-flex;align-items:center;gap:8px;font:700 18px system-ui,sans-serif}" +
    ".gl-regler input[type=range]{width:150px;max-width:42vw;accent-color:#1565c0}.gl-regler b{min-width:2.2em;color:#1565c0}" +
    ".gl-wahl{display:inline-flex;background:#e3eefc;border-radius:12px;padding:3px;gap:3px}.gl-wahl button{font:700 18px system-ui,sans-serif;padding:5px 14px;border:0;border-radius:9px;background:transparent;color:#1565c0;cursor:pointer}" +
    ".gl-wahl button[aria-pressed=true]{background:#1565c0;color:#ffffff}" +
    ".gl-muenzen{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:8px 0;direction:ltr;min-height:40px}" +
    ".gl-m{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:800 14px system-ui,sans-serif;color:#ffffff;position:relative;flex:none}" +
    ".gl-m.p{background:#16a34a;box-shadow:inset 0 0 0 3px #15803d}.gl-m.n{background:#dc2626;box-shadow:inset 0 0 0 3px #b91c1c}" +
    ".gl-m.weg{opacity:.45}.gl-m.weg::after{content:'';position:absolute;left:-3px;right:-3px;top:50%;border-top:3px solid #1a2233;transform:rotate(-35deg)}" +
    ".gl-trenn{font:800 22px system-ui,sans-serif;margin:0 6px;color:#1a2233}" +
    ".gl-geld{font-size:17px;line-height:1.6;margin:4px 0}.gl-geld .p{color:#15803d;font-weight:700}.gl-geld .n{color:#b91c1c;font-weight:700}" +
    ".gl-zwei{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center}@media (max-width:700px){.gl-zwei{grid-template-columns:1fr}}" +
    ".gl-punkte{display:grid;gap:5px;justify-content:start;direction:ltr;margin:6px 0}.gl-reihe{display:flex;gap:5px;align-items:center}" +
    ".gl-pk{width:18px;height:18px;border-radius:50%;flex:none}.gl-pk.a{background:#2563eb}.gl-pk.b{background:#f59e0b}.gl-lucke{width:10px}" +
    ".gl-k{color:#7c3aed}.gl-a{color:#2563eb}.gl-b{color:#d97706}" +
    ".gl-sph{margin:16px 0 4px;font-size:18px;color:#1565c0}.gl-spiel{position:relative;height:230px;border:2px dashed #b0b0b8;border-radius:12px;background:#f8fafc;touch-action:none;user-select:none;overflow:hidden}" +
    ".gl-kl{position:absolute;box-sizing:border-box;border:2px dashed #7c3aed;border-radius:9px;background:rgba(237,233,254,.55);cursor:grab}body.night .gl-kl{background:rgba(76,29,149,.35)}" +
    ".gl-st{position:absolute;box-sizing:border-box;border:2px solid;border-radius:3px;cursor:grab}.gl-st.zieh{cursor:grabbing;box-shadow:0 4px 10px rgba(0,0,0,.25);z-index:2}" +
    ".gl-st i{position:absolute;left:2px;right:2px;top:50%;border-top:2px solid #dc2626}.gl-st.rast{animation:glRast .35s}.gl-st.wackel{animation:glWackel .4s}" +
    "@keyframes glRast{0%{transform:scale(1.25)}100%{transform:scale(1)}}@keyframes glWackel{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}" +
    "@media (prefers-reduced-motion:reduce){.gl-st.rast,.gl-st.wackel{animation:none}}.gl-spmsg{min-height:1.4em;font-weight:700;color:#b45309}.gl-spmsg.gl-ja{color:#15803d}" +
    "body.night .gl-spiel{background:#0f172a;border-color:#64748b}body.night .gl-sph{color:#93c5fd}body.night .gl-spmsg{color:#fcd34d}body.night .gl-spmsg.gl-ja{color:#86efac}" +
    ".gl-kz{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin:4px 0 6px;direction:ltr}.gl-kach{display:block;max-width:100%;height:auto}.gl-leg{color:#4f5b6e}body.night .gl-leg{color:#cbd5e1}" +
    ".gl-chip{display:inline-block;padding:0 8px;border-radius:10px;margin:2px 1px;font-weight:700;border:2px solid transparent}" +
    ".gl-c0{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}.gl-c1{background:#dcfce7;border-color:#16a34a;color:#14532d}.gl-c2{background:#fef3c7;border-color:#d97706;color:#78350f}" +
    ".gl-c3{background:#fce7f3;border-color:#db2777;color:#831843}.gl-c4{background:#ede9fe;border-color:#7c3aed;color:#3b0764}.gl-ck{background:#f1f5f9;border-color:#64748b;color:#1a2233}" +
    ".gl-knopf{font:700 15px system-ui,sans-serif;padding:7px 14px;border-radius:10px;border:0;background:#e3eefc;color:#1565c0;cursor:pointer}" +
    ".gl-bruch{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:4px 6px;direction:ltr}" +
    ".gl-bruch>span{display:flex;gap:4px;align-items:center;justify-content:center;padding:3px 6px;flex-wrap:nowrap}.gl-bruch>span:first-child{border-bottom:3px solid #1a2233}" +
    ".gl-fk{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:32px;padding:0 6px;border-radius:9px;font:800 20px system-ui,sans-serif;position:relative;border:2px solid transparent}" +
    ".gl-fk.weg::after{content:'';position:absolute;left:-2px;right:-2px;top:50%;border-top:3px solid #dc2626;transform:rotate(-30deg) scaleX(0);transform-origin:left;animation:glStrich .35s ease-out forwards;animation-delay:var(--d,0s)}" +
    ".gl-fk.weg{animation:glBlass .35s ease-out forwards;animation-delay:var(--d,0s)}" +
    "@keyframes glStrich{to{transform:rotate(-30deg) scaleX(1)}}@keyframes glBlass{to{opacity:.4}}" +
    ".gl-kz{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:6px 0}.gl-kz label{font-weight:700;display:inline-flex;align-items:center;gap:6px}" +
    ".gl-kz input{width:150px;font:20px system-ui,sans-serif;padding:5px 8px;border:2px solid #b0b0b8;border-radius:10px;direction:ltr;text-align:center;color:#1a2233;background:#ffffff}" +
    ".gl-bsp{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;direction:ltr}.gl-bsp button{font:600 15px system-ui,sans-serif;padding:5px 10px;border-radius:999px;border:2px solid #b0b0b8;background:#ffffff;color:#1a2233;cursor:pointer}" +
    ".gl-fehler{color:#b91c1c;font-weight:700}" +
    ".gl-ergebnis{font:800 22px system-ui,sans-serif;color:#1565c0}" +
    ".gl-drei{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}@media (max-width:760px){.gl-drei{grid-template-columns:1fr}}" +
    ".gl-feld{border:2px solid #c9dcf2;border-radius:12px;padding:8px 10px;background:#fbfdff;min-width:0}.gl-feld .gl-f{font-size:18px;margin:2px 0}" +
    ".gl-bild{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end;margin:6px 0;direction:ltr;min-height:30px}" +
    ".gl-gr{display:inline-flex;flex-wrap:wrap;gap:3px;padding:4px;border:2px solid #2563eb;border-radius:8px;background:#eff6ff;max-width:100%}" +
    ".gl-sch{display:inline-grid;gap:2px;padding:3px;border:2px solid #7c3aed;border-radius:6px;background:#f5f3ff}.gl-q{width:9px;height:9px;background:#7c3aed;border-radius:2px}" +
    ".gl-tuete{display:inline-flex;flex-wrap:wrap;gap:2px;width:34px;padding:4px 3px 3px;border:2px solid #d97706;border-radius:4px 4px 10px 10px;background:#fef3c7;justify-content:center;position:relative}" +
    ".gl-tuete::before{content:'a';position:absolute;top:-11px;left:50%;transform:translateX(-50%);font:800 11px system-ui,sans-serif;color:#92400e;background:#ffffff;padding:0 2px;border-radius:4px}" +
    ".gl-pt{width:8px;height:8px;border-radius:50%;background:#2563eb;flex:none}.gl-pt.o{background:#16a34a;width:12px;height:12px}" +
    ".gl-ja{color:#15803d;font-weight:800}.gl-nein{color:#b91c1c;font-weight:800}.gl-hinweis{color:#b45309;font-weight:700;margin:4px 0}";
  document.head.appendChild(css);

  // Zustand der Regler (bleibt beim Sprachwechsel erhalten)
  var Z = { zx: 3, fx: 2, fa: 2, ma: 5, mb: 3, mop: "-", vk: 2, va: 3, vb: 4, sBsp: null, kz: "x³y²", kn: "x²y" };
  var FARBE = { x: "gl-c0", y: "gl-c1", a: "gl-c2", b: "gl-c3", z: "gl-c4", m: "gl-c2", n: "gl-c3" };
  function vfarbe(v){ return FARBE[v] || "gl-c4"; }

  // ---------- Karte 1: Minus = Gegenzahl dazu ----------
  function minusHtml(){
    return '<div class="gl-karte" id="glMinus"><h2>' + esc(t("m_t")) + '</h2><p class="gl-p">' + tx("m_txt") + "</p>" +
      '<div class="gl-regler"><label>a <input type="range" min="-8" max="8" step="1" id="glMa"> <b id="glMaW"></b></label>' +
      '<span class="gl-wahl" id="glMop"><button type="button" data-op="+">+</button><button type="button" data-op="-">−</button></span>' +
      '<label>b <input type="range" min="-8" max="8" step="1" id="glMb"> <b id="glMbW"></b></label></div>' +
      '<p class="gl-f" id="glMf"></p><p class="gl-geld" id="glMg"></p><div class="gl-muenzen" id="glMm"></div><p class="gl-p" id="glMr"></p>' +
      '<p class="gl-merk">' + tx("m_merk") + "</p></div>";
  }
  function minusRechnen(box){
    var a = Z.ma, b = Z.mb, minus = Z.mop === "-", d = minus ? -b : b, r = a + d;
    box.querySelector("#glMaW").textContent = zz(a); box.querySelector("#glMbW").textContent = zz(b);
    box.querySelectorAll("#glMop button").forEach(function(x){ x.setAttribute("aria-pressed", x.dataset.op === Z.mop ? "true" : "false"); });
    var f = zz(a) + (minus ? " − " : " + ") + kl(b);
    if(minus) f += " = " + zz(a) + " + " + kl(d);
    f += " = " + zz(r);
    box.querySelector("#glMf").innerHTML = bdi(f);
    function g(n){ return '<span class="' + (n > 0 ? "p" : n < 0 ? "n" : "") + '">' + esc(geld(n)) + "</span>"; }
    var gt = g(a) + " " + (minus ? "−" : "+") + " " + g(b);
    if(minus) gt += "<br>= " + g(a) + " + " + g(d);
    gt += "<br>= " + g(r);
    box.querySelector("#glMg").innerHTML = gt;
    // Münzen: Startbestand | was dazukommt (bei Minus die Gegenzahl); Paare + / − werden gestrichen
    var L = [], R = [], i;
    for(i = 0; i < Math.abs(a); i++) L.push(a > 0 ? 1 : -1);
    for(i = 0; i < Math.abs(d); i++) R.push(d > 0 ? 1 : -1);
    var alle = L.concat(R), pos = [], neg = [];
    alle.forEach(function(m, k){ (m > 0 ? pos : neg).push(k); });
    var weg = {}, paare = Math.min(pos.length, neg.length);
    for(i = 0; i < paare; i++){ weg[pos[i]] = 1; weg[neg[i]] = 1; }
    function m(v, k){ return '<span class="gl-m ' + (v > 0 ? "p" : "n") + (weg[k] ? " weg" : "") + '">' + (v > 0 ? "+1" : "−1") + "</span>"; }
    box.querySelector("#glMm").innerHTML = L.map(function(v, k){ return m(v, k); }).join("") + (R.length ? '<span class="gl-trenn">+</span>' + R.map(function(v, k){ return m(v, L.length + k); }).join("") : "");
    box.querySelector("#glMr").innerHTML = esc(t("m_rest", { r: geld(r) })) + " " + bdi("(" + zz(r) + ")");
  }
  function minusBinden(box){
    var A = box.querySelector("#glMa"), B = box.querySelector("#glMb");
    A.value = Z.ma; B.value = Z.mb;
    A.addEventListener("input", function(){ Z.ma = +A.value; minusRechnen(box); });
    B.addEventListener("input", function(){ Z.mb = +B.value; minusRechnen(box); });
    box.querySelectorAll("#glMop button").forEach(function(x){ x.addEventListener("click", function(){ Z.mop = x.dataset.op; minusRechnen(box); }); });
    minusRechnen(box);
  }

  // ---------- Karte 2: k · (a + b) = k · a + k · b ----------
  function verteilenHtml(){
    return '<div class="gl-karte" id="glVert"><h2>' + esc(t("v_t")) + "</h2>" +
      '<div class="gl-regler"><label><span class="gl-k">k</span> <input type="range" min="1" max="5" step="1" id="glVk"> <b id="glVkW"></b></label>' +
      '<label><span class="gl-a">a</span> <input type="range" min="1" max="6" step="1" id="glVa"> <b id="glVaW"></b></label>' +
      '<label><span class="gl-b">b</span> <input type="range" min="1" max="6" step="1" id="glVb"> <b id="glVbW"></b></label></div>' +
      '<div class="gl-zwei"><div class="gl-punkte" id="glVp"></div><div><p class="gl-p" id="glVt"></p><p class="gl-f" id="glVf"></p></div></div>' +
      '<p class="gl-merk">' + tx("v_merk") + "<br>" + bdi("2 · (3 − 4) = 2 · 3 + 2 · (−4) = 6 − 8 = −2") + "<br>" + bdi("3 · (a + 4) = 3 · a + 3 · 4 = 3a + 12") + "<br>" + bdi("−(x − 3) = (−1) · x + (−1) · (−3) = −x + 3") + "</p></div>";
  }
  function verteilenRechnen(box){
    var k = Z.vk, a = Z.va, b = Z.vb;
    box.querySelector("#glVkW").textContent = k; box.querySelector("#glVaW").textContent = a; box.querySelector("#glVbW").textContent = b;
    var h = "";
    for(var r = 0; r < k; r++){ h += '<div class="gl-reihe">'; for(var i = 0; i < a; i++) h += '<span class="gl-pk a"></span>'; h += '<span class="gl-lucke"></span>'; for(i = 0; i < b; i++) h += '<span class="gl-pk b"></span>'; h += "</div>"; }
    box.querySelector("#glVp").innerHTML = h;
    box.querySelector("#glVt").textContent = t("v_txt", { k: k, a: a, b: b });
    var K = '<span class="gl-k">' + k + "</span>", A = '<span class="gl-a">' + a + "</span>", B = '<span class="gl-b">' + b + "</span>";
    box.querySelector("#glVf").innerHTML = esc(t("v_w1")) + "<br>" + bdi(K + " · (" + A + " + " + B + ") = " + K + " · " + (a + b) + " = " + k * (a + b)) +
      "<br>" + esc(t("v_w2")) + "<br>" + bdi(K + " · (" + A + " + " + B + ") = " + K + " · " + A + " + " + K + " · " + B + " = " + k * a + " + " + k * b + " = " + k * (a + b));
  }
  function verteilenBinden(box){
    [["glVk", "vk"], ["glVa", "va"], ["glVb", "vb"]].forEach(function(p){ var e = box.querySelector("#" + p[0]); e.value = Z[p[1]]; e.addEventListener("input", function(){ Z[p[1]] = +e.value; verteilenRechnen(box); }); });
    verteilenRechnen(box);
  }

  // ---------- Karte 3: Sorten farbig markieren und zusammenfassen ----------
  // Glied: {c: Zahl, v: Sorte ("" = reine Zahl, "x", "y", "x²" …)}
  function sortenNeu(){
    var V = [["a", "b"], ["x", "y"], ["x", "x²"]][zuf(0, 2)], S = [V[0], V[1], ""], L = [];
    S.forEach(function(s){ var n = zuf(1, 2); for(var i = 0; i < n; i++){ var c; do { c = zuf(-7, 7); } while(!c); L.push({ c: c, v: s }); } });
    for(var i = L.length - 1; i > 0; i--){ var j = zuf(0, i), x = L[i]; L[i] = L[j]; L[j] = x; }
    Z.sBsp = L;
  }
  function gtxt(g, erst){ var a = Math.abs(g.c), kern = g.v ? (a === 1 ? "" : a) + g.v : String(a); return erst ? (g.c < 0 ? "−" : "") + kern : (g.c < 0 ? " − " : " + ") + kern; }
  function sortenHtml(){
    return '<div class="gl-karte" id="glSort"><h2>' + esc(t("s_t")) + '</h2><p class="gl-p">' + tx("s_txt") + "</p>" +
      '<p class="gl-f" id="glSa"></p><p class="gl-p">' + esc(t("s_sort")) + '</p><p class="gl-f" id="glSb"></p><p class="gl-p">' + esc(t("s_zus")) + '</p><p class="gl-f" id="glSc"></p>' +
      '<p><button type="button" class="gl-knopf" id="glSneu">' + esc(t("neu")) + '</button></p><p class="gl-merk">' + tx("s_merk") + "</p></div>";
  }
  function sortenRechnen(box){
    if(!Z.sBsp) sortenNeu();
    var L = Z.sBsp, sorten = [], farbe = {};
    L.forEach(function(g){ if(!(g.v in farbe)){ farbe[g.v] = g.v === "" ? "gl-ck" : "gl-c" + sorten.length; sorten.push(g.v); } });
    sorten.sort(function(p, q){ return (p === "") - (q === "") || (q.length - p.length) || (p < q ? -1 : 1); });
    function chip(g, erst){ return '<span class="gl-chip ' + farbe[g.v] + '">' + gtxt(g, erst).trim() + "</span>"; }
    box.querySelector("#glSa").innerHTML = bdi(L.map(function(g, i){ return chip(g, i === 0); }).join(" "));
    var gr = sorten.map(function(s){ return L.filter(function(g){ return g.v === s; }); });
    box.querySelector("#glSb").innerHTML = bdi(gr.map(function(G, i){ var inner = G.map(function(g, j){ return gtxt(g, j === 0); }).join(""); return (i ? " + " : "") + '<span class="gl-chip ' + farbe[G[0].v] + '">' + (G.length > 1 ? "(" + inner + ")" : inner) + "</span>"; }).join(""));
    var erg = gr.map(function(G){ return { v: G[0].v, c: G.reduce(function(s, g){ return s + g.c; }, 0) }; }).filter(function(g){ return g.c !== 0; });
    box.querySelector("#glSc").innerHTML = bdi(erg.length ? erg.map(function(g, i){ return '<span class="gl-chip ' + farbe[g.v] + '">' + gtxt(g, i === 0).trim() + "</span>"; }).join(" ") : "0");
  }
  function sortenBinden(box){ box.querySelector("#glSneu").addEventListener("click", function(){ sortenNeu(); sortenRechnen(box); }); sortenRechnen(box); }

  // ---------- Karte 4: Potenzen ausschreiben ----------
  function ch(v){ return '<span class="gl-chip ' + vfarbe(v) + '">' + v + "</span>"; }
  function aus(v, n){ var L = []; for(var i = 0; i < n; i++) L.push(ch(v)); return L.join(" · "); }
  function potenzHtml(){
    var Z1 = [
      "x³ = " + aus("x", 3),
      "y² = " + aus("y", 2),
      "x³ · y² = " + aus("x", 3) + " · " + aus("y", 2),
      "x² · x³ = (" + aus("x", 2) + ") · (" + aus("x", 3) + ") = x⁵",
      "(2a)² = 2a · 2a = 2 · 2 · " + aus("a", 2) + " = 4a²"
    ];
    return '<div class="gl-karte" id="glPot"><h2>' + esc(t("p_t")) + "</h2>" + Z1.map(function(z){ return '<p class="gl-f">' + bdi(z) + "</p>"; }).join("") +
      '<p class="gl-merk">' + tx("p_merk") + "</p></div>";
  }

  // ---------- Karte 5: Kürzen sichtbar ----------
  function monom(s){ // "6x³y²" → {c: 6, v: {x: 3, y: 2}}
    s = String(s).replace(/\s+/g, "").replace(/[·*⋅]/g, "").replace(/[−–]/g, "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function(m){ return "^" + m.split("").map(function(c){ return HOCH.indexOf(c); }).join(""); }).toLowerCase();
    var m = /^(-?\d*)((?:[a-z](?:\^?\d+)?)*)$/.exec(s); if(!m || !s) return null;
    var c = m[1] === "" ? 1 : m[1] === "-" ? -1 : parseInt(m[1], 10); if(!c) return null;
    var v = {}, re = /([a-z])(?:\^?(\d+))?/g, x;
    while((x = re.exec(m[2]))){ var e = x[2] == null ? 1 : +x[2]; if(e > 8) return null; v[x[1]] = (v[x[1]] || 0) + e; }
    return { c: c, v: v };
  }
  function mtxt(M){
    var V = Object.keys(M.v).filter(function(k){ return M.v[k]; }).sort(), a = Math.abs(M.c);
    var kern = (a === 1 && V.length ? "" : String(a)) + V.map(function(k){ return k + (M.v[k] > 1 ? hoch(M.v[k]) : ""); }).join("");
    return (M.c < 0 ? "−" : "") + kern;
  }
  function kuerzenHtml(){
    return '<div class="gl-karte" id="glKuerz"><h2>' + esc(t("k_t")) + '</h2><p class="gl-p">' + tx("k_txt") + "</p>" +
      '<div class="gl-kz"><label>' + esc(t("k_z")) + ' <input id="glKz" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label>' + esc(t("k_n")) + ' <input id="glKn" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
      '<button type="button" class="gl-knopf" id="glKnochmal">' + esc(t("k_nochmal")) + "</button></div>" +
      '<div class="gl-bsp" id="glKbsp"></div><p class="gl-fehler" id="glKf"></p><div id="glKa"></div></div>';
  }
  function kuerzenRechnen(box){
    var Zm = monom(Z.kz), Nm = monom(Z.kn), out = box.querySelector("#glKa"), fe = box.querySelector("#glKf");
    if(!Zm || !Nm){ fe.textContent = t("k_err"); out.innerHTML = ""; return; }
    fe.textContent = "";
    var V = Object.keys(Zm.v).concat(Object.keys(Nm.v)).filter(function(v, i, A){ return A.indexOf(v) === i; }).sort();
    var g = ggt(Zm.c, Nm.c), zr = Zm.c / g, nr = Nm.c / g; if(nr < 0){ zr = -zr; nr = -nr; }
    var d = 0, step = 0.45;
    function reihe(M, andere, neu){
      var teile = [], hatV = V.some(function(v){ return M.v[v]; });
      // Zahl: wird durch den ggT geteilt → alte Zahl durchgestrichen, gekürzte daneben
      if(g > 1){ var k = '<span class="gl-fk gl-ck weg" style="--d:0s">' + zz(M.c) + "</span>"; if(Math.abs(neu) !== 1 || !hatV) k += '<span class="gl-fk gl-ck">' + zz(neu) + "</span>"; teile.push(k); }
      else if(Math.abs(M.c) !== 1 || !hatV) teile.push('<span class="gl-fk gl-ck">' + zz(M.c) + "</span>");
      V.forEach(function(v){
        var n = M.v[v] || 0, w = Math.min(n, andere.v[v] || 0);
        for(var i = 0; i < n; i++) teile.push('<span class="gl-fk ' + vfarbe(v) + (i < w ? ' weg" style="--d:' + ((i + V.indexOf(v) * 3 + (g > 1 ? 1 : 0)) * step).toFixed(2) + 's"' : '"') + ">" + v + "</span>");
      });
      return teile.join("<span>·</span>");
    }
    var R = { c: zr, v: {} }, Rn = { c: nr, v: {} };
    V.forEach(function(v){ var e = (Zm.v[v] || 0) - (Nm.v[v] || 0); if(e > 0) R.v[v] = e; else if(e < 0) Rn.v[v] = -e; });
    var nennerEins = nr === 1 && !Object.keys(Rn.v).length;
    var erg = nennerEins ? mtxt(R) : '<span class="gl-bruch"><span>' + mtxt(R) + "</span><span>" + mtxt(Rn) + "</span></span>";
    var h = '<p class="gl-f">' + bdi('<span class="gl-bruch"><span>' + mtxt(Zm) + "</span><span>" + mtxt(Nm) + "</span></span>") + "</p>";
    h += '<p class="gl-p">' + esc(t("k_aus")) + "</p>";
    h += '<p class="gl-f">' + bdi("= " + '<span class="gl-bruch"><span>' + reihe(Zm, Nm, Zm.c / g) + "</span><span>" + reihe(Nm, Zm, Nm.c / g) + "</span></span> = " + '<span class="gl-ergebnis">' + erg + "</span>") + "</p>";
    if(g > 1) h += '<p class="gl-p">' + esc(t("k_zahl", { a: zz(Zm.c), b: zz(Nm.c), g: g })) + " " + bdi(zz(Zm.c) + " : " + g + " = " + zz(Zm.c / g) + ", " + zz(Nm.c) + " : " + g + " = " + zz(Nm.c / g)) + "</p>";
    out.innerHTML = h;
  }
  function kuerzenBinden(box){
    var A = box.querySelector("#glKz"), B = box.querySelector("#glKn");
    A.value = Z.kz; B.value = Z.kn;
    A.addEventListener("input", function(){ Z.kz = A.value; kuerzenRechnen(box); });
    B.addEventListener("input", function(){ Z.kn = B.value; kuerzenRechnen(box); });
    box.querySelector("#glKnochmal").addEventListener("click", function(){ kuerzenRechnen(box); });
    var bsp = box.querySelector("#glKbsp");
    [["x³y²", "x²y"], ["6a²b", "3ab"], ["12x⁴", "4x"], ["a²b³", "ab⁵"], ["15x²y", "10xy³"]].forEach(function(p){
      var k = document.createElement("button"); k.type = "button"; k.innerHTML = p[0] + " / " + p[1];
      k.addEventListener("click", function(){ Z.kz = A.value = p[0]; Z.kn = B.value = p[1]; kuerzenRechnen(box); });
      bsp.appendChild(k);
    });
    kuerzenRechnen(box);
  }

  // ---------- Karte: Verwechslungsgefahr (3x ≠ x³, 5a + 3 ≠ 8 ≠ 8a) mit eingesetzten Zahlen ----------
  function fallenHtml(){
    return '<div class="gl-karte" id="glFall"><h2>' + esc(t("f_t")) + '</h2><p class="gl-p">' + tx("f_txt") + "</p>" +
      '<div class="gl-regler"><label>x = <input type="range" min="1" max="5" step="1" id="glFx"> <b id="glFxW"></b></label></div>' +
      '<div class="gl-zwei"><div class="gl-feld"><p class="gl-p">' + esc(t("f_w1")) + '</p><p class="gl-f" id="glF1"></p><div class="gl-bild" id="glF1b"></div></div>' +
      '<div class="gl-feld"><p class="gl-p">' + esc(t("f_w2")) + '</p><p class="gl-f" id="glF2"></p><div class="gl-bild" id="glF2b"></div></div></div>' +
      '<p class="gl-f" id="glF12" style="text-align:center"></p><p class="gl-hinweis" id="glF12z"></p><p class="gl-merk">' + tx("f_m1") + "</p>" +
      '<div class="gl-regler" style="margin-top:14px"><label>a = <input type="range" min="1" max="5" step="1" id="glFa"> <b id="glFaW"></b></label></div><p class="gl-p">' + tx("f_tuete") + "</p>" +
      '<div class="gl-drei"><div class="gl-feld"><p class="gl-f" id="glF3"></p><div class="gl-bild" id="glF3b"></div></div><div class="gl-feld"><p class="gl-f" id="glF4"></p><div class="gl-bild" id="glF4b"></div></div><div class="gl-feld"><p class="gl-f" id="glF5"></p><div class="gl-bild" id="glF5b"></div></div></div>' +
      '<p class="gl-f" id="glF345" style="text-align:center"></p><p class="gl-hinweis" id="glF345z"></p><p class="gl-merk">' + tx("f_m2") + "</p></div>";
  }
  function wdh(n, f){ var s = ""; for(var i = 0; i < n; i++) s += f(i); return s; }
  function vgl(p, q){ return p === q ? '<span class="gl-ja">=</span>' : '<span class="gl-nein">≠</span>'; }
  function fallenRechnen(box){
    var x = Z.fx, a = Z.fa;
    box.querySelector("#glFxW").textContent = x; box.querySelector("#glFaW").textContent = a;
    var s1 = 3 * x, s2 = x * x * x;
    box.querySelector("#glF1").innerHTML = bdi("3x = x + x + x<br>= " + x + " + " + x + " + " + x + " = <b>" + s1 + "</b>");
    box.querySelector("#glF2").innerHTML = bdi("x³ = x · x · x<br>= " + x + " · " + x + " · " + x + " = <b>" + s2 + "</b>");
    // Bild: 3 Gruppen mit je x Punkten | x Schichten mit je x · x Kästchen
    box.querySelector("#glF1b").innerHTML = wdh(3, function(){ return '<span class="gl-gr">' + wdh(x, function(){ return '<span class="gl-pt"></span>'; }) + "</span>"; });
    box.querySelector("#glF2b").innerHTML = wdh(x, function(){ return '<span class="gl-sch" style="grid-template-columns:repeat(' + x + ',9px)">' + wdh(x * x, function(){ return '<span class="gl-q"></span>'; }) + "</span>"; });
    box.querySelector("#glF12").innerHTML = bdi("3x " + vgl(s1, s2) + " x³ &nbsp; (" + s1 + " " + vgl(s1, s2) + " " + s2 + ")");
    box.querySelector("#glF12z").textContent = s1 === s2 ? t("f_zufall") : "";
    var r3 = 5 * a + 3, r4 = 8, r5 = 8 * a;
    box.querySelector("#glF3").innerHTML = bdi("5a + 3<br>= 5 · " + a + " + 3 = <b>" + r3 + "</b>");
    box.querySelector("#glF4").innerHTML = bdi("5 + 3<br>= <b>8</b>");
    box.querySelector("#glF5").innerHTML = bdi("5a + 3a = 8a<br>= 8 · " + a + " = <b>" + r5 + "</b>");
    function tuete(){ return '<span class="gl-tuete">' + wdh(a, function(){ return '<span class="gl-pt"></span>'; }) + "</span>"; }
    function einz(){ return '<span class="gl-pt o"></span>'; }
    box.querySelector("#glF3b").innerHTML = wdh(5, tuete) + wdh(3, einz);
    box.querySelector("#glF4b").innerHTML = wdh(8, einz);
    box.querySelector("#glF5b").innerHTML = wdh(8, tuete);
    box.querySelector("#glF345").innerHTML = bdi("5a + 3 " + vgl(r3, r4) + " 8 &nbsp; (" + r3 + " " + vgl(r3, r4) + " 8)") + " &nbsp;&nbsp; " + bdi("5a + 3 " + vgl(r3, r5) + " 8a &nbsp; (" + r3 + " " + vgl(r3, r5) + " " + r5 + ")");
    box.querySelector("#glF345z").textContent = (r3 === r4 || r3 === r5) ? t("f_zufall") : "";
  }
  function fallenBinden(box){
    [["glFx", "fx"], ["glFa", "fa"]].forEach(function(p){ var e = box.querySelector("#" + p[0]); e.value = Z[p[1]]; e.addEventListener("input", function(){ Z[p[1]] = +e.value; fallenRechnen(box); }); });
    fallenRechnen(box);
  }

  // ---------- Karte: Was darf man zusammenfassen? (09.12.2026, Wunsch Markus) ----------
  // Je Beispiel: Term links, „zusammengefasster“ Term rechts, mit x eingesetzt – gleich (erlaubt) oder verschieden (falsch)
  function X(x){ return x < 0 ? "(−" + Math.abs(x) + ")" : String(x); }
  function zn(v){ return v < 0 ? "−" + Math.abs(v) : String(v); }
  var ZB = [
    { l: "−x² + 9x", ls: function(x){ return "−(" + zn(x) + ")² + 9 · " + X(x); }, lv: function(x){ return -x * x + 9 * x; }, r: "8x", rs: function(x){ return "8 · " + X(x); }, rv: function(x){ return 8 * x; }, w: "z_w1" , tl: [["q",-1],["x",9]], tr: [["x",8]] },
    { l: "−x² + 9x", ls: function(x){ return "−(" + zn(x) + ")² + 9 · " + X(x); }, lv: function(x){ return -x * x + 9 * x; }, r: "8x²", rs: function(x){ return "8 · " + X(x) + "²"; }, rv: function(x){ return 8 * x * x; }, w: "z_w1" , tl: [["q",-1],["x",9]], tr: [["q",8]] },
    { l: "4x + 3", ls: function(x){ return "4 · " + X(x) + " + 3"; }, lv: function(x){ return 4 * x + 3; }, r: "7x", rs: function(x){ return "7 · " + X(x); }, rv: function(x){ return 7 * x; }, w: "z_w2" , tl: [["x",4],["e",3]], tr: [["x",7]] },
    { l: "7x − 2", ls: function(x){ return "7 · " + X(x) + " − 2"; }, lv: function(x){ return 7 * x - 2; }, r: "5x", rs: function(x){ return "5 · " + X(x); }, rv: function(x){ return 5 * x; }, w: "z_w2" , tl: [["x",7],["e",-2]], tr: [["x",5]] },
    { l: "3(x + 2)", ls: function(x){ return "3 · (" + zn(x) + " + 2)"; }, lv: function(x){ return 3 * (x + 2); }, r: "3x + 2", rs: function(x){ return "3 · " + X(x) + " + 2"; }, rv: function(x){ return 3 * x + 2; }, w: "z_w3" , tl: [{"m":3,"t":[["x",1],["e",2]]}], tr: [["x",3],["e",2]] },
    { l: "5x − x", ls: function(x){ return "5 · " + X(x) + " − " + X(x); }, lv: function(x){ return 4 * x; }, r: "5", rs: function(){ return "5"; }, rv: function(){ return 5; }, w: "z_w4" , tl: [["x",5],["x",-1]], tr: [["e",5]] },
    { l: "x + x", ls: function(x){ return X(x) + " + " + X(x); }, lv: function(x){ return 2 * x; }, r: "2x", rs: function(x){ return "2 · " + X(x); }, rv: function(x){ return 2 * x; }, w: "z_ok1" , tl: [["x",1],["x",1]], tr: [["x",2]] },
    { l: "x² + x²", ls: function(x){ return X(x) + "² + " + X(x) + "²"; }, lv: function(x){ return 2 * x * x; }, r: "2x²", rs: function(x){ return "2 · " + X(x) + "²"; }, rv: function(x){ return 2 * x * x; }, w: "z_ok2" , tl: [["q",1],["q",1]], tr: [["q",2]] },
    // 17.12.2026 (Wunsch Markus): 4x + 3x = 7x und 4 + 3 = 7 als erlaubte Beispiele
    { l: "4x + 3x", ls: function(x){ return "4 · " + X(x) + " + 3 · " + X(x); }, lv: function(x){ return 7 * x; }, r: "7x", rs: function(x){ return "7 · " + X(x); }, rv: function(x){ return 7 * x; }, w: "z_ok3" , tl: [["x",4],["x",3]], tr: [["x",7]] },
    { l: "4 + 3", ls: function(){ return "4 + 3"; }, lv: function(){ return 7; }, r: "7", rs: function(){ return "7"; }, rv: function(){ return 7; }, w: "z_ok4", ohneX: true , tl: [["e",4],["e",3]], tr: [["e",7]] }
  ];
  // 17.12.2026 (Wunsch Markus): Bausteine (Algebra-Kacheln) – großes Quadrat x², Stab x, kleines Quadrat 1, rot = minus
  function kacheln(liste){
    var U = 9, X = 30, G = 3, w = 0, h = X, teile = [];
    function stein(k, neg){
      var bw = k === "q" ? X : U, bh = k === "e" ? U : X, f = neg ? "#fecaca" : (k === "q" ? "#bfdbfe" : k === "x" ? "#bbf7d0" : "#fde68a"), r = neg ? "#dc2626" : (k === "q" ? "#2563eb" : k === "x" ? "#16a34a" : "#d97706");
      teile.push({ x: w, w: bw, h: bh, f: f, r: r, neg: neg }); w += bw + G;
    }
    function gruppe(t){ t.forEach(function(g){ for(var i = 0; i < Math.abs(g[1]); i++) stein(g[0], g[1] < 0); w += 4; }); }
    var klammern = [];
    liste.forEach(function(g){
      if(g.m){ for(var j = 0; j < g.m; j++){ var x0 = w; w += 5; gruppe(g.t); w -= 4; klammern.push([x0, w + 1]); w += 9; } }
      else gruppe([g]);
    });
    w = Math.max(w - G - 4, 1);
    var o = '<svg class="gl-kach" viewBox="-3 -3 ' + (w + 6) + " " + (h + 6) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" aria-hidden="true">';
    klammern.forEach(function(k){ o += '<rect x="' + k[0] + '" y="-2" width="' + (k[1] - k[0]) + '" height="' + (h + 4) + '" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3 2"/>'; });
    teile.forEach(function(p){ var y = h - p.h; o += '<rect x="' + p.x + '" y="' + y + '" width="' + p.w + '" height="' + p.h + '" rx="2" fill="' + p.f + '" stroke="' + p.r + '" stroke-width="1.5"/>';
      if(p.neg) o += '<line x1="' + (p.x + 2) + '" y1="' + (y + p.h / 2) + '" x2="' + (p.x + p.w - 2) + '" y2="' + (y + p.h / 2) + '" stroke="#dc2626" stroke-width="1.5"/>'; });
    return o + "</svg>";
  }
  function kachelZeile(e, erlaubt){
    if(!e.tl) return "";
    return '<div class="gl-kz">' + kacheln(e.tl) + '<span class="' + (erlaubt ? "gl-ja" : "gl-nein") + '" style="font-size:22px;font-weight:800">' + (erlaubt ? "=" : "≠") + "</span>" + kacheln(e.tr) + "</div>";
  }
  function zusHtml(){
    return '<div class="gl-karte" id="glZus"><h2>' + esc(t("z_t")) + '</h2><p class="gl-p">' + tx("z_txt") + "</p>" +
      '<div class="gl-regler"><label>x = <input type="range" min="-3" max="6" step="1" id="glZx"> <b id="glZxW"></b></label></div>' +
      '<p class="gl-p gl-leg">' + esc(t("z_leg")) + "</p>" +
      '<div class="gl-zwei" id="glZliste"></div>' +
      '<h3 class="gl-sph" id="glSpT"></h3><p class="gl-p" id="glSpTxt"></p><div class="gl-spiel" id="glSpiel" dir="ltr"></div>' +
      '<p class="gl-f" id="glSpTerm" dir="ltr"></p><p class="gl-p gl-spmsg" id="glSpMsg" aria-live="polite"></p><p><button type="button" class="gl-knopf" id="glSpNeu"></button></p>' +
      '<p class="gl-merk">' + tx("z_merk") + "</p></div>";
  }
  function zusRechnen(box){
    var x = Z.zx; box.querySelector("#glZxW").textContent = zn(x);
    box.querySelector("#glZliste").innerHTML = ZB.map(function(e){
      var a = e.lv(x), b = e.rv(x), gleich = a === b, erlaubt = /^z_ok/.test(e.w);
      return '<div class="gl-feld"><p class="gl-f" style="font-size:20px">' + bdi(e.l + " " + (erlaubt ? '<span class="gl-ja">=</span>' : '<span class="gl-nein">≠</span>') + " " + e.r) + "</p>" +
        kachelZeile(e, erlaubt) +
        (e.ohneX ? "" : '<p class="gl-f">' + bdi(e.l + " = " + e.ls(x) + " = <b>" + zn(a) + "</b>") + "</p>" +
        '<p class="gl-f">' + bdi(e.rs(x) === e.r ? e.r + " = <b>" + zn(b) + "</b>" : e.r + " = " + e.rs(x) + " = <b>" + zn(b) + "</b>") + "</p>") +
        // zufällig gleich bei einer falschen Umformung: nicht „so darf man zusammenfassen“ sagen, nur den Hinweis zeigen
        '<p class="gl-p">' + (gleich && !erlaubt ? '<b>' + bdi(zn(a) + " = " + zn(b)) + '</b> – <span class="gl-hinweis">' + esc(t("f_zufall")) + "</span>"
          : '<b class="' + (gleich ? "gl-ja" : "gl-nein") + '">' + bdi(zn(a) + " " + vgl(a, b) + " " + zn(b)) + " – " + esc(t(gleich ? "z_ja" : "z_nein")) + "</b>") + "</p>" +
        '<p class="gl-p" style="color:#4f5b6e">' + tx(e.w) + "</p>" +
        // 17.12.2026 (Wunsch Markus): x = 1 als Falle zeigen – bei 4x + 3 und 7x kommt dort zufällig dasselbe heraus
        (!erlaubt && x !== 1 && e.lv(1) === e.rv(1) ? '<p class="gl-p gl-eins">' + esc(t("z_eins")).replace("{a}", bdi(e.ls(1) + " = " + zn(e.lv(1)) + "&nbsp; " + (lang === "ar" ? "و" : "|") + " &nbsp;" + (e.rs(1) === e.r ? e.r : e.rs(1)) + " = " + zn(e.rv(1)))) + "</p>" : "") + "</div>";
    }).join("");
  }
  function zusBinden(box){ var e = box.querySelector("#glZx"); e.value = Z.zx; e.addEventListener("input", function(){ Z.zx = +e.value; zusRechnen(box); }); zusRechnen(box); spielBinden(box); }

  // 17.12.2026 (Wunsch Markus): Bausteine zum Anfassen – ziehen, gleiche Sorten rasten ein, verschiedene nicht, + und − heben sich auf
  var SP = { G: [], id: 0, bsp: null };
  var SPGR = { q: [48, 48], x: [15, 48], e: [15, 15] }, SPF = { q: ["#bfdbfe", "#2563eb"], x: ["#bbf7d0", "#16a34a"], e: ["#fde68a", "#d97706"] };
  // Häufchen: { k: "q"|"x"|"e", t: [+1/−1 …] } – 17.12.2026 dazu Klammern: { k: "br", m: Faktor, inn: [["x", 1], ["e", 2]] } (m-mal umrandet)
  function spTerm(sum){ var o = "", L = [["q", "x²"], ["x", "x"], ["e", ""]];
    L.forEach(function(p){ var n = sum[p[0]] || 0; if(!n) return; var a = Math.abs(n), z = (a === 1 && p[1] ? "" : String(a)) + p[1];
      o += o ? (n < 0 ? " − " : " + ") + z : (n < 0 ? "−" : "") + z; });
    return o || "0"; }
  function spInnen(g){ var s0 = { q: 0, x: 0, e: 0 }; g.inn.forEach(function(p){ s0[p[0]] += p[1]; }); return s0; }
  function spKlTerm(g){ return g.m + "(" + spTerm(spInnen(g)) + ")"; }
  function spSumme(){ var s = { q: 0, x: 0, e: 0 }; SP.G.forEach(function(g){
    if(g.k === "br"){ var i0 = spInnen(g); for(var k in i0) s[k] += g.m * i0[k]; } else g.t.forEach(function(v){ s[g.k] += v; }); }); return s; }
  function spInnenBreite(g){ var w = 0; g.inn.forEach(function(p){ w += Math.abs(p[1]) * (SPGR[p[0]][0] + 3); }); return w + 7; }
  function spBreite(g){
    if(g.k === "br") return g.m * (spInnenBreite(g) + 8) - 8;
    var w = 0; g.t.forEach(function(){ w += SPGR[g.k][0] + 3; }); return Math.max(w - 3, 1); }
  function spNeu(box){
    var feld = box.querySelector("#glSpiel"), W = Math.max(260, feld.clientWidth || 500), H = 230, G = [];
    var R = function(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); };
    var plan = { q: R(-1, 2), x: R(-2, 4), e: R(-3, 3) };
    if(!plan.q && !plan.x) plan.x = 3;
    // ab und zu eine Klammer wie 3(x + 2) oder 2(x − 1)
    if(Math.random() < 0.65){ var e1 = [2, 1, -1, 3][R(0, 3)]; G.push({ k: "br", m: R(2, 3), inn: [["x", 1], ["e", e1]] }); plan.x = Math.min(plan.x, 2); }
    // jede Sorte in 1–3 Häufchen aufteilen, ab und zu ein Minus-Baustein, der sich mit einem Plus aufhebt
    ["q", "x", "e"].forEach(function(k){
      var n = plan[k], teile = [], extra = Math.random() < 0.5 && k !== "q" ? 1 : 0;
      var pos = Math.max(n, 0) + extra, neg = Math.max(-n, 0) + extra;
      for(var i = 0; i < pos; i++) teile.push(1); for(var j = 0; j < neg; j++) teile.push(-1);
      while(teile.length){ var m = Math.min(teile.length, R(1, 3)), v = teile.splice(0, m)[0]; var grp = [v]; for(var q = 1; q < m; q++) grp.push(v); G.push({ k: k, t: grp }); }
    });
    G.sort(function(){ return Math.random() - 0.5; });
    // Zeilen füllen: von links nach rechts, mit Abstand
    var x = 10, y = 14, zh = 66;
    G.forEach(function(g){ var bw = spBreite(g); if(x + bw > W - 10){ x = 10; y += zh; } g.x = x + R(0, 6); g.y = Math.min(y + R(0, 6), H - 54); x += bw + 26 + R(0, 18); g.id = ++SP.id; });
    SP.G = G; spMalen(box, ""); }
  function stein(k, v, x, y, gid, extra){ var gr = SPGR[k], f = v < 0 ? ["#fecaca", "#dc2626"] : SPF[k];
    return '<div class="gl-st" data-g="' + gid + '" data-k="' + k + '" style="left:' + x + "px;top:" + (y + 48 - gr[1]) + "px;width:" + gr[0] + "px;height:" + gr[1] + "px;background:" + f[0] + ";border-color:" + f[1] + '"' + (extra || "") + ">" + (v < 0 ? "<i></i>" : "") + "</div>"; }
  function spMalen(box, msg){
    var feld = box.querySelector("#glSpiel"), h = "";
    SP.G.forEach(function(g){ var x = 0;
      if(g.k === "br"){
        var iw = spInnenBreite(g);
        for(var c = 0; c < g.m; c++){
          var x0 = g.x + c * (iw + 8);
          h += '<div class="gl-kl" data-g="' + g.id + '" style="left:' + (x0 - 2) + "px;top:" + (g.y - 6) + "px;width:" + (iw - 1) + 'px;height:58px"></div>';
          var xx = x0 + 3; g.inn.forEach(function(p){ for(var q = 0; q < Math.abs(p[1]); q++){ h += stein(p[0], p[1] < 0 ? -1 : 1, xx, g.y, g.id); xx += SPGR[p[0]][0] + 3; } });
        }
        return;
      }
      g.t.forEach(function(v){ h += stein(g.k, v, g.x + x, g.y, g.id); x += SPGR[g.k][0] + 3; }); });
    feld.innerHTML = h;
    var sum = spSumme(), sorten = {}, klammer = false; SP.G.forEach(function(g){ if(g.k === "br") klammer = true; else sorten[g.k] = (sorten[g.k] || 0) + 1; });
    var fertig = !klammer && Object.keys(sorten).every(function(k){ return sorten[k] === 1; }) && SP.G.every(function(g){ return g.t.every(function(v){ return v === g.t[0]; }); });
    // aktueller Term in der Reihenfolge, wie die Häufchen liegen (links nach rechts, oben nach unten)
    var reihe = SP.G.slice().sort(function(a, b){ return (Math.round(a.y / 60) - Math.round(b.y / 60)) || (a.x - b.x); }), jetzt = "";
    reihe.forEach(function(g){ var p;
      if(g.k === "br") p = spKlTerm(g); else { var s0 = {}; s0[g.k] = g.t.reduce(function(a, b){ return a + b; }, 0); p = spTerm(s0); }
      if(p === "0") return; jetzt += jetzt ? (p[0] === "−" ? " − " + p.slice(1) : " + " + p) : p; });
    box.querySelector("#glSpTerm").textContent = t("sp_jetzt").replace("{t}", jetzt || "0");
    var m = box.querySelector("#glSpMsg"); m.textContent = fertig ? t("sp_fertig").replace("{t}", spTerm(sum)) : (msg || ""); m.classList.toggle("gl-ja", fertig);
  }
  // Klammer auflösen: aus m · (Inhalt) werden je Sorte ein Häufchen mit m-mal so vielen Bausteinen; Rückgabe: Häufchen der gegriffenen Sorte
  function spAufloesen(box, g, kGriff){
    var neu = [], x = g.x;
    g.inn.forEach(function(p){ var t1 = []; for(var c = 0; c < g.m; c++) for(var q = 0; q < Math.abs(p[1]); q++) t1.push(p[1] < 0 ? -1 : 1);
      var h0 = { k: p[0], t: t1, x: x, y: g.y, id: ++SP.id }; neu.push(h0); x += spBreite(h0) + 22; });
    var feld = box.querySelector("#glSpiel"), W = feld.clientWidth || 500;
    neu.forEach(function(h0){ h0.x = Math.min(h0.x, W - spBreite(h0) - 4); });
    var at = SP.G.indexOf(g); SP.G.splice.apply(SP.G, [at, 1].concat(neu));
    var vorher = spKlTerm(g), nachher = spTerm((function(){ var s0 = spInnen(g); for(var k in s0) s0[k] *= g.m; return s0; })());
    SP.letzte = t("sp_klammer").replace("{a}", vorher).replace("{b}", nachher).replace("{m}", g.m); spMalen(box, SP.letzte);
    return neu.filter(function(h0){ return h0.k === kGriff; })[0] || neu[0];
  }
  function spielBinden(box){
    box.querySelector("#glSpT").textContent = t("sp_t"); box.querySelector("#glSpTxt").textContent = t("sp_txt") + " " + t("sp_txt2"); box.querySelector("#glSpNeu").textContent = t("sp_neu");
    var feld = box.querySelector("#glSpiel");
    box.querySelector("#glSpNeu").addEventListener("click", function(){ spNeu(box); });
    if(!SP.G.length) setTimeout(function(){ spNeu(box); }, 0); else spMalen(box, "");
    var drag = null;
    function greifen(g, e){
      drag = { g: g, sx: e.clientX, sy: e.clientY, gx: g.x, gy: g.y, els: feld.querySelectorAll('[data-g="' + g.id + '"]'), lefts: [], tops: [] };
      drag.els.forEach(function(d){ drag.lefts.push(parseFloat(d.style.left) - g.x); drag.tops.push(parseFloat(d.style.top) - g.y); d.classList.add("zieh"); });
    }
    feld.addEventListener("pointerdown", function(e){
      var el = e.target.closest(".gl-st, .gl-kl"); if(!el) return;
      var g = SP.G.filter(function(x){ return x.id === +el.dataset.g; })[0]; if(!g) return;
      e.preventDefault(); try { feld.setPointerCapture(e.pointerId); } catch(_){}
      // Klammer: beim Ziehen auflösen und mit der gegriffenen Sorte weiterziehen
      if(g.k === "br"){ g = spAufloesen(box, g, el.dataset.k || "x"); feld.querySelectorAll('[data-g="' + g.id + '"]').forEach(function(d){ d.classList.add("rast"); }); }
      greifen(g, e);
    });
    feld.addEventListener("pointermove", function(e){
      if(!drag) return;
      var W = feld.clientWidth, H = feld.clientHeight, g = drag.g;
      g.x = Math.max(0, Math.min(W - spBreite(g), drag.gx + e.clientX - drag.sx)); g.y = Math.max(6, Math.min(H - 54, drag.gy + e.clientY - drag.sy));
      drag.els.forEach(function(d, i){ d.style.left = (g.x + drag.lefts[i]) + "px"; d.style.top = (g.y + drag.tops[i]) + "px"; });
    });
    function los(){
      if(!drag) return; var g = drag.g, d0 = drag; drag = null;
      // nächstes anderes Häufchen, das berührt wird (Abstand höchstens 14 px)
      var bw = spBreite(g), ziel = null, best = 1e9;
      SP.G.forEach(function(o){ if(o === g) return; var ow = spBreite(o);
        var dx = Math.max(0, Math.max(o.x - (g.x + bw), g.x - (o.x + ow))), dy = Math.abs(o.y - g.y);
        if(dx <= 14 && dy <= 40 && dx + dy < best){ best = dx + dy; ziel = o; } });
      if(!ziel){ spMalen(box, SP.letzte || ""); SP.letzte = ""; return; }
      SP.letzte = "";
      if(ziel.k !== g.k){
        var nm = { q: "x²", x: "x", e: "1" };
        g.x = d0.gx; g.y = d0.gy;
        spMalen(box, ziel.k === "br" ? t("sp_erst") : t("sp_versch").replace("{a}", nm[g.k]).replace("{b}", nm[ziel.k]));
        feld.querySelectorAll('[data-g="' + g.id + '"]').forEach(function(d){ d.classList.add("wackel"); });
        return;
      }
      // gleiche Sorte: einrasten (an das Ziel anhängen), dann + und − paarweise wegnehmen
      ziel.t = ziel.t.concat(g.t); SP.G.splice(SP.G.indexOf(g), 1);
      var p = ziel.t.filter(function(v){ return v > 0; }).length, n = ziel.t.length - p, weg = Math.min(p, n), msg = "";
      if(weg){ ziel.t = []; for(var i = 0; i < p - weg; i++) ziel.t.push(1); for(var j = 0; j < n - weg; j++) ziel.t.push(-1); msg = t("sp_weg"); }
      if(!ziel.t.length) SP.G.splice(SP.G.indexOf(ziel), 1);
      else ziel.x = Math.min(ziel.x, feld.clientWidth - spBreite(ziel) - 4);
      spMalen(box, msg);
      if(ziel.t.length) feld.querySelectorAll('[data-g="' + ziel.id + '"]').forEach(function(d){ d.classList.add("rast"); });
    }
    feld.addEventListener("pointerup", los); feld.addEventListener("pointercancel", los);
  }

  var KARTEN = {
    zus: [zusHtml, zusBinden],
    fallen: [fallenHtml, fallenBinden],
    minus: [minusHtml, minusBinden], verteilen: [verteilenHtml, verteilenBinden], sorten: [sortenHtml, sortenBinden],
    potenz: [potenzHtml, null], kuerzen: [kuerzenHtml, kuerzenBinden]
  };
  function karten(box, liste, l){
    if(l && T[l]) lang = l;
    if(!box) return;
    box.innerHTML = (liste.length > 2 ? '<p class="gl-p" style="color:#4f5b6e">' + esc(t("intro")) + "</p>" : "") + liste.map(function(k){ return KARTEN[k][0](); }).join("");
    liste.forEach(function(k){ if(KARTEN[k][1]) KARTEN[k][1](box); });
  }
  return { karten: karten, t: function(k, l){ var a = lang; if(l && T[l]) lang = l; var s = t(k); lang = a; return s; } };
})();
