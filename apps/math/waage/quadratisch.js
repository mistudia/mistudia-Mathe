// ============================================================
// waage/quadratisch.js – 🆕 09.12.2026 (Wunsch Markus): quadratische Gleichungen auf der Mathe-Waage
//   • Parser für x², x^2, Klammer mal Klammer, (…)² (WQ.parsePoly) – die Waage zeigt x² als orange Klötze
//   • Methoden-Wahl: Wurzelziehen · Ausklammern · Faktorisieren (Vieta) · Quadratische Ergänzung · p-q-Formel · Mitternachtsformel
//     Schritt 1 macht man immer selbst auf der Waage (Form herstellen), danach rechnet man die Teile der Methode
//     selbst aus (Eingabefelder, 2. Versuch, „Lösung zeigen“), am Ende Lösungsmenge + Probe + Konfetti-Elefant.
//   • Aufgaben-Generator für „🎲 Neue Aufgabe“ (Stufe 8) passend zu allen Methoden
// Alle Texte in 10 Sprachen (T), Neuaufbau bei Sprachwechsel (MS_LANG.apply).
// ============================================================
var WQ = (function(){
  "use strict";
  var T = {
    de: { stufe8: "8 · Quadratische Gleichungen", titel: "Quadratische Gleichung – wähle eine Methode", wahl: "Wähle eine Methode und löse die Gleichung Schritt für Schritt. Den ersten Schritt machst du immer auf der Waage.",
      m_wurzel: "Wurzelziehen", m_aus: "Ausklammern", m_vieta: "Faktorisieren (Vieta)", m_erg: "Quadratische Ergänzung", m_pq: "p-q-Formel", m_abc: "Mitternachtsformel (abc)",
      no_wurzel: "Wurzelziehen geht nur, wenn es kein x-Glied gibt (nur x² und Zahlen). Wähle eine andere Methode.",
      no_aus: "Ausklammern geht nur, wenn es keine reine Zahl gibt (nur x² und x). Wähle eine andere Methode.",
      no_vieta: "Hier gibt es keine ganzzahligen Lösungen – Faktorisieren durch Raten klappt nicht. Nimm besser eine Formel.",
      keinQ: "Das ist keine quadratische Gleichung: x² fällt weg. Löse sie wie eine lineare Gleichung.",
      z_wurzel: "Waage: Bringe die Gleichung in die Form x² = Zahl.", z_null: "Waage: Bringe alles auf die linke Seite, sodass rechts 0 steht (Knopf 🧹 hilft).",
      z_normal: "Waage: Bringe die Gleichung in die Normalform x² + px + q = 0 (rechts 0, vor x² steht 1 – also durch die Zahl vor x² teilen).",
      z_erg: "Waage: Bringe die Zahl auf die rechte Seite, sodass links nur x² + px steht.", ok_form: "✓ Geschafft – diese Form passt.", tausch: "Tipp: Tausche die Seiten (⇄), dann steht die 0 rechts.",
      s_wurzel: "Ziehe auf beiden Seiten die Wurzel. Vorsicht: Es gibt meist zwei Lösungen (±).",
      s_aus1: "Klammere x aus:", s_aus2: "Ein Produkt ist 0, wenn einer der Faktoren 0 ist. Gib beide Lösungen an:",
      s_vieta1: "Suche zwei Zahlen u und v mit u + v = −p und u · v = q:", s_vieta2: "Damit ist (x − u)(x − v) = 0. Gib die Lösungen an:",
      s_erg1: "Ergänze (p/2)² auf beiden Seiten. Welche Zahl ist das?", s_erg1b: "Die Waage legt die Zahl jetzt auf beide Seiten.",
      s_erg2: "Links steht jetzt ein Quadrat (binomische Formel). Fülle aus:", s_erg3: "Ziehe die Wurzel und rechne x aus:",
      s_pq1: "Lies p und q aus der Normalform ab (mit Vorzeichen):", s_pq2: "Rechne die Teile der Formel aus:",
      s_abc1: "Lies a, b und c ab (mit Vorzeichen!):", s_abc2: "Rechne die Diskriminante aus (die Zahl unter der Wurzel):",
      s_loes: "Rechne die Lösungen aus:", keine: "keine Lösung", keineW: "Unter der Wurzel steht eine negative Zahl – es gibt keine Lösung.",
      pruefen: "Prüfen", zeigen: "Lösung zeigen", richtig: "Richtig!", noch: "Noch nicht richtig – versuch es noch einmal.", falsch: "Leider nicht. Richtig ist:",
      fertig: "Geschafft! Lösungsmenge:", fertig0: "Geschafft! Es gibt keine Lösung:", probe: "🔍 Probe", andere: "Andere Methode", formel: "Formel:",
      ein: "Eingabe: Brüche wie 3/4, Wurzeln wie √2 (oder Dezimalzahlen wie 1,41).", probeT: "Probe – Lösungen in die Ausgangsgleichung einsetzen", links: "links", rechts: "rechts", stimmt: "stimmt",
      loesT: "💡 Lösung", loesMit: "mit der Mitternachtsformel",
      noX3: "Mal x geht hier nicht: Aus x² würde x³ – das kann die Waage nicht darstellen.",
      divXNo: "Geteilt durch x geht nur, wenn auf beiden Seiten keine reine Zahl liegt (sonst entsteht 1/x).",
      divXWarn: "Vorsicht: Durch x teilen darf man nur, wenn x ≠ 0 ist. Prüfe deshalb x = 0 extra – sonst kann eine Lösung verloren gehen." },
    en: { stufe8: "8 · Quadratic equations", titel: "Quadratic equation – choose a method", wahl: "Choose a method and solve the equation step by step. You always do the first step on the balance.",
      m_wurzel: "Square root", m_aus: "Factor out x", m_vieta: "Factorising (Vieta)", m_erg: "Completing the square", m_pq: "p-q formula", m_abc: "Quadratic formula (abc)",
      no_wurzel: "Taking the square root only works without an x term (only x² and numbers). Choose another method.",
      no_aus: "Factoring out x only works without a plain number (only x² and x). Choose another method.",
      no_vieta: "There are no whole-number solutions here – factorising by guessing will not work. Better use a formula.",
      keinQ: "This is not a quadratic equation: x² cancels out. Solve it like a linear equation.",
      z_wurzel: "Balance: bring the equation into the form x² = number.", z_null: "Balance: bring everything to the left side so that the right side is 0 (the 🧹 button helps).",
      z_normal: "Balance: bring the equation into normal form x² + px + q = 0 (right side 0, 1 in front of x² – so divide by the number in front of x²).",
      z_erg: "Balance: move the number to the right side so that only x² + px is on the left.", ok_form: "✓ Done – this form fits.", tausch: "Tip: swap the sides (⇄), then the 0 is on the right.",
      s_wurzel: "Take the square root of both sides. Careful: there are usually two solutions (±).",
      s_aus1: "Factor out x:", s_aus2: "A product is 0 if one of its factors is 0. Give both solutions:",
      s_vieta1: "Find two numbers u and v with u + v = −p and u · v = q:", s_vieta2: "So (x − u)(x − v) = 0. Give the solutions:",
      s_erg1: "Add (p/2)² to both sides. Which number is it?", s_erg1b: "The balance now puts this number on both sides.",
      s_erg2: "The left side is now a square (binomial formula). Fill in:", s_erg3: "Take the square root and work out x:",
      s_pq1: "Read p and q from the normal form (with their signs):", s_pq2: "Work out the parts of the formula:",
      s_abc1: "Read a, b and c (with their signs!):", s_abc2: "Work out the discriminant (the number under the root):",
      s_loes: "Work out the solutions:", keine: "no solution", keineW: "The number under the root is negative – there is no solution.",
      pruefen: "Check", zeigen: "Show solution", richtig: "Correct!", noch: "Not quite – try once more.", falsch: "Not correct. The answer is:",
      fertig: "Done! Solution set:", fertig0: "Done! There is no solution:", probe: "🔍 Check", andere: "Other method", formel: "Formula:",
      ein: "Input: fractions like 3/4, roots like √2 (or decimals like 1.41).", probeT: "Check – put the solutions into the original equation", links: "left", rechts: "right", stimmt: "correct",
      loesT: "💡 Solution", loesMit: "with the quadratic formula",
      noX3: "Multiplying by x does not work here: x² would become x³ – the balance cannot show that.",
      divXNo: "Dividing by x only works if there is no plain number on either side (otherwise you get 1/x).",
      divXWarn: "Careful: you may only divide by x if x ≠ 0. So check x = 0 separately – otherwise a solution can get lost." },
    es: { stufe8: "8 · Ecuaciones de segundo grado", titel: "Ecuación de segundo grado – elige un método", wahl: "Elige un método y resuelve la ecuación paso a paso. El primer paso lo haces siempre en la balanza.",
      m_wurzel: "Raíz cuadrada", m_aus: "Sacar factor común x", m_vieta: "Factorizar (Vieta)", m_erg: "Completar el cuadrado", m_pq: "Fórmula p-q", m_abc: "Fórmula general (abc)",
      no_wurzel: "La raíz cuadrada solo sirve si no hay término en x (solo x² y números). Elige otro método.",
      no_aus: "Sacar factor común x solo sirve si no hay un número suelto (solo x² y x). Elige otro método.",
      no_vieta: "Aquí no hay soluciones enteras: factorizar probando no funciona. Mejor usa una fórmula.",
      keinQ: "No es una ecuación de segundo grado: x² desaparece. Resuélvela como una ecuación lineal.",
      z_wurzel: "Balanza: lleva la ecuación a la forma x² = número.", z_null: "Balanza: pasa todo al lado izquierdo para que a la derecha quede 0 (el botón 🧹 ayuda).",
      z_normal: "Balanza: lleva la ecuación a la forma normal x² + px + q = 0 (a la derecha 0, delante de x² un 1: divide entre el número delante de x²).",
      z_erg: "Balanza: pasa el número al lado derecho para que a la izquierda quede solo x² + px.", ok_form: "✓ Hecho: esta forma sirve.", tausch: "Consejo: cambia los lados (⇄) y el 0 quedará a la derecha.",
      s_wurzel: "Saca la raíz en ambos lados. Cuidado: casi siempre hay dos soluciones (±).",
      s_aus1: "Saca x como factor común:", s_aus2: "Un producto es 0 si uno de los factores es 0. Da las dos soluciones:",
      s_vieta1: "Busca dos números u y v con u + v = −p y u · v = q:", s_vieta2: "Entonces (x − u)(x − v) = 0. Da las soluciones:",
      s_erg1: "Suma (p/2)² en ambos lados. ¿Qué número es?", s_erg1b: "La balanza pone ahora ese número en ambos lados.",
      s_erg2: "A la izquierda hay ahora un cuadrado (producto notable). Completa:", s_erg3: "Saca la raíz y calcula x:",
      s_pq1: "Lee p y q de la forma normal (con su signo):", s_pq2: "Calcula las partes de la fórmula:",
      s_abc1: "Lee a, b y c (¡con su signo!):", s_abc2: "Calcula el discriminante (el número bajo la raíz):",
      s_loes: "Calcula las soluciones:", keine: "sin solución", keineW: "Bajo la raíz hay un número negativo: no hay solución.",
      pruefen: "Comprobar", zeigen: "Ver solución", richtig: "¡Correcto!", noch: "Todavía no – inténtalo otra vez.", falsch: "No es correcto. Lo correcto es:",
      fertig: "¡Hecho! Conjunto solución:", fertig0: "¡Hecho! No hay solución:", probe: "🔍 Comprobación", andere: "Otro método", formel: "Fórmula:",
      ein: "Escribe fracciones como 3/4, raíces como √2 (o decimales como 1,41).", probeT: "Comprobación: sustituye las soluciones en la ecuación original", links: "izquierda", rechts: "derecha", stimmt: "correcto",
      loesT: "💡 Solución", loesMit: "con la fórmula general",
      noX3: "Multiplicar por x no es posible aquí: x² se convertiría en x³ y la balanza no puede mostrarlo.",
      divXNo: "Dividir entre x solo es posible si no hay un número suelto en ningún lado (si no, aparece 1/x).",
      divXWarn: "Cuidado: solo puedes dividir entre x si x ≠ 0. Comprueba x = 0 aparte: si no, se puede perder una solución." },
    zh: { stufe8: "8 · 一元二次方程", titel: "一元二次方程——选择一种方法", wahl: "选择一种方法，一步一步解方程。第一步总是在天平上完成。",
      m_wurzel: "开平方", m_aus: "提取公因式 x", m_vieta: "因式分解（韦达）", m_erg: "配方法", m_pq: "p-q 公式", m_abc: "求根公式（abc）",
      no_wurzel: "只有没有 x 项时（只有 x² 和数）才能开平方。请选择别的方法。",
      no_aus: "只有没有常数项时（只有 x² 和 x）才能提取 x。请选择别的方法。",
      no_vieta: "这里没有整数解——靠猜因式分解行不通。最好用公式。",
      keinQ: "这不是一元二次方程：x² 消掉了。请按一元一次方程来解。",
      z_wurzel: "天平：把方程变成 x² = 数 的形式。", z_null: "天平：把所有项移到左边，使右边为 0（🧹 按钮可以帮忙）。",
      z_normal: "天平：把方程化成标准形式 x² + px + q = 0（右边为 0，x² 前面是 1——除以 x² 前面的数）。",
      z_erg: "天平：把常数移到右边，使左边只剩 x² + px。", ok_form: "✓ 完成——形式正确。", tausch: "提示：交换两边（⇄），0 就在右边了。",
      s_wurzel: "两边开平方。注意：通常有两个解（±）。",
      s_aus1: "提取 x：", s_aus2: "乘积为 0，当且仅当其中一个因数为 0。写出两个解：",
      s_vieta1: "找两个数 u 和 v，使 u + v = −p 且 u · v = q：", s_vieta2: "于是 (x − u)(x − v) = 0。写出解：",
      s_erg1: "两边加上 (p/2)²。这个数是多少？", s_erg1b: "天平现在把这个数放到两边。",
      s_erg2: "左边现在是一个完全平方（乘法公式）。填空：", s_erg3: "开平方并求出 x：",
      s_pq1: "从标准形式读出 p 和 q（带符号）：", s_pq2: "算出公式的各个部分：",
      s_abc1: "读出 a、b 和 c（注意符号！）：", s_abc2: "算出判别式（根号下的数）：",
      s_loes: "算出解：", keine: "无解", keineW: "根号下是负数——方程无解。",
      pruefen: "检查", zeigen: "显示答案", richtig: "正确！", noch: "还不对——再试一次。", falsch: "不对。正确的是：",
      fertig: "完成！解集：", fertig0: "完成！方程无解：", probe: "🔍 检验", andere: "换一种方法", formel: "公式：",
      ein: "输入：分数如 3/4，根号如 √2（或小数如 1.41）。", probeT: "检验——把解代入原方程", links: "左边", rechts: "右边", stimmt: "成立",
      loesT: "💡 答案", loesMit: "用求根公式",
      noX3: "这里不能乘以 x：x² 会变成 x³——天平无法表示。",
      divXNo: "只有两边都没有常数时才能除以 x（否则会出现 1/x）。",
      divXWarn: "注意：只有 x ≠ 0 时才能除以 x。所以要单独检查 x = 0——否则可能丢失一个解。" },
    fr: { stufe8: "8 · Équations du second degré", titel: "Équation du second degré – choisis une méthode", wahl: "Choisis une méthode et résous l’équation étape par étape. La première étape se fait toujours sur la balance.",
      m_wurzel: "Racine carrée", m_aus: "Mettre x en facteur", m_vieta: "Factoriser (Viète)", m_erg: "Forme canonique", m_pq: "Formule p-q", m_abc: "Formule du discriminant (abc)",
      no_wurzel: "La racine carrée ne marche que sans terme en x (seulement x² et des nombres). Choisis une autre méthode.",
      no_aus: "Mettre x en facteur ne marche que sans nombre seul (seulement x² et x). Choisis une autre méthode.",
      no_vieta: "Il n’y a pas de solutions entières ici – factoriser en devinant ne marche pas. Utilise plutôt une formule.",
      keinQ: "Ce n’est pas une équation du second degré : x² disparaît. Résous-la comme une équation du premier degré.",
      z_wurzel: "Balance : mets l’équation sous la forme x² = nombre.", z_null: "Balance : mets tout à gauche pour avoir 0 à droite (le bouton 🧹 aide).",
      z_normal: "Balance : mets l’équation sous la forme normale x² + px + q = 0 (0 à droite, 1 devant x² – divise par le nombre devant x²).",
      z_erg: "Balance : passe le nombre à droite pour qu’il ne reste que x² + px à gauche.", ok_form: "✓ Réussi – cette forme convient.", tausch: "Astuce : échange les côtés (⇄), le 0 sera à droite.",
      s_wurzel: "Prends la racine des deux côtés. Attention : il y a souvent deux solutions (±).",
      s_aus1: "Mets x en facteur :", s_aus2: "Un produit est nul si l’un des facteurs est nul. Donne les deux solutions :",
      s_vieta1: "Cherche deux nombres u et v avec u + v = −p et u · v = q :", s_vieta2: "Donc (x − u)(x − v) = 0. Donne les solutions :",
      s_erg1: "Ajoute (p/2)² des deux côtés. Quel nombre est-ce ?", s_erg1b: "La balance pose maintenant ce nombre des deux côtés.",
      s_erg2: "À gauche, il y a maintenant un carré (identité remarquable). Complète :", s_erg3: "Prends la racine et calcule x :",
      s_pq1: "Lis p et q dans la forme normale (avec leur signe) :", s_pq2: "Calcule les parties de la formule :",
      s_abc1: "Lis a, b et c (avec leur signe !) :", s_abc2: "Calcule le discriminant (le nombre sous la racine) :",
      s_loes: "Calcule les solutions :", keine: "pas de solution", keineW: "Sous la racine, il y a un nombre négatif – il n’y a pas de solution.",
      pruefen: "Vérifier", zeigen: "Voir la solution", richtig: "Juste !", noch: "Pas encore – essaie encore une fois.", falsch: "Ce n’est pas juste. La bonne réponse :",
      fertig: "Réussi ! Ensemble des solutions :", fertig0: "Réussi ! Il n’y a pas de solution :", probe: "🔍 Vérification", andere: "Autre méthode", formel: "Formule :",
      ein: "Saisie : fractions comme 3/4, racines comme √2 (ou décimaux comme 1,41).", probeT: "Vérification – remplacer x dans l’équation de départ", links: "gauche", rechts: "droite", stimmt: "juste",
      loesT: "💡 Solution", loesMit: "avec la formule du discriminant",
      noX3: "Multiplier par x n’est pas possible ici : x² deviendrait x³ – la balance ne peut pas le montrer.",
      divXNo: "Diviser par x n’est possible que s’il n’y a aucun nombre seul des deux côtés (sinon on obtient 1/x).",
      divXWarn: "Attention : on ne peut diviser par x que si x ≠ 0. Vérifie donc x = 0 à part – sinon une solution peut se perdre." },
    ru: { stufe8: "8 · Квадратные уравнения", titel: "Квадратное уравнение – выбери способ", wahl: "Выбери способ и реши уравнение шаг за шагом. Первый шаг всегда делается на весах.",
      m_wurzel: "Извлечение корня", m_aus: "Вынесение x за скобки", m_vieta: "Разложение (Виет)", m_erg: "Выделение полного квадрата", m_pq: "Формула p-q", m_abc: "Формула корней (abc)",
      no_wurzel: "Извлечь корень можно только без слагаемого с x (только x² и числа). Выбери другой способ.",
      no_aus: "Вынести x можно только без свободного числа (только x² и x). Выбери другой способ.",
      no_vieta: "Здесь нет целых корней – подбором не получится. Лучше возьми формулу.",
      keinQ: "Это не квадратное уравнение: x² сокращается. Реши его как линейное.",
      z_wurzel: "Весы: приведи уравнение к виду x² = число.", z_null: "Весы: перенеси всё в левую часть, чтобы справа был 0 (кнопка 🧹 поможет).",
      z_normal: "Весы: приведи к виду x² + px + q = 0 (справа 0, перед x² стоит 1 – раздели на число перед x²).",
      z_erg: "Весы: перенеси число вправо, чтобы слева осталось только x² + px.", ok_form: "✓ Готово – этот вид подходит.", tausch: "Совет: поменяй части местами (⇄), тогда 0 будет справа.",
      s_wurzel: "Извлеки корень из обеих частей. Осторожно: обычно решений два (±).",
      s_aus1: "Вынеси x за скобки:", s_aus2: "Произведение равно 0, если один из множителей равен 0. Запиши оба решения:",
      s_vieta1: "Найди два числа u и v: u + v = −p и u · v = q:", s_vieta2: "Значит, (x − u)(x − v) = 0. Запиши решения:",
      s_erg1: "Прибавь (p/2)² к обеим частям. Какое это число?", s_erg1b: "Весы кладут это число на обе чаши.",
      s_erg2: "Слева теперь квадрат (формула сокращённого умножения). Заполни:", s_erg3: "Извлеки корень и найди x:",
      s_pq1: "Найди p и q в приведённом уравнении (со знаком):", s_pq2: "Вычисли части формулы:",
      s_abc1: "Найди a, b и c (со знаком!):", s_abc2: "Вычисли дискриминант (число под корнем):",
      s_loes: "Вычисли решения:", keine: "нет решений", keineW: "Под корнем отрицательное число – решений нет.",
      pruefen: "Проверить", zeigen: "Показать ответ", richtig: "Верно!", noch: "Пока неверно – попробуй ещё раз.", falsch: "Неверно. Правильно:",
      fertig: "Готово! Множество решений:", fertig0: "Готово! Решений нет:", probe: "🔍 Проверка", andere: "Другой способ", formel: "Формула:",
      ein: "Ввод: дроби как 3/4, корни как √2 (или десятичные как 1,41).", probeT: "Проверка – подставь решения в исходное уравнение", links: "слева", rechts: "справа", stimmt: "верно",
      loesT: "💡 Ответ", loesMit: "по формуле корней",
      noX3: "Умножить на x здесь нельзя: x² станет x³ – весы не могут это показать.",
      divXNo: "Делить на x можно, только если ни в одной части нет свободного числа (иначе получится 1/x).",
      divXWarn: "Осторожно: делить на x можно только при x ≠ 0. Проверь x = 0 отдельно – иначе можно потерять решение." },
    ar: { stufe8: "8 · المعادلات التربيعية", titel: "معادلة تربيعية – اختر طريقة", wahl: "اختر طريقة وحل المعادلة خطوة بخطوة. الخطوة الأولى تكون دائمًا على الميزان.",
      m_wurzel: "الجذر التربيعي", m_aus: "إخراج x عاملًا مشتركًا", m_vieta: "التحليل (فييت)", m_erg: "إكمال المربع", m_pq: "صيغة p-q", m_abc: "القانون العام (abc)",
      no_wurzel: "الجذر التربيعي ينفع فقط دون حد فيه x (فقط x² وأعداد). اختر طريقة أخرى.",
      no_aus: "إخراج x ينفع فقط دون عدد منفرد (فقط x² و x). اختر طريقة أخرى.",
      no_vieta: "لا توجد هنا حلول صحيحة – التحليل بالتخمين لن ينجح. استخدم صيغة.",
      keinQ: "هذه ليست معادلة تربيعية: x² يختفي. حلّها كمعادلة خطية.",
      z_wurzel: "الميزان: اكتب المعادلة على الصورة x² = عدد.", z_null: "الميزان: انقل كل شيء إلى الطرف الأيسر ليصبح الطرف الأيمن 0 (الزر 🧹 يساعد).",
      z_normal: "الميزان: اكتب المعادلة على الصورة x² + px + q = 0 (الطرف الأيمن 0 وأمام x² العدد 1 – اقسم على العدد أمام x²).",
      z_erg: "الميزان: انقل العدد إلى الطرف الأيمن ليبقى في الأيسر x² + px فقط.", ok_form: "✓ تم – هذه الصورة مناسبة.", tausch: "نصيحة: بدّل الطرفين (⇄) فيصبح الصفر في اليمين.",
      s_wurzel: "خذ الجذر للطرفين. انتبه: يوجد غالبًا حلّان (±).",
      s_aus1: "أخرج x عاملًا مشتركًا:", s_aus2: "يكون الضرب صفرًا إذا كان أحد العاملين صفرًا. اكتب الحلين:",
      s_vieta1: "ابحث عن عددين u و v بحيث u + v = −p و u · v = q:", s_vieta2: "إذن (x − u)(x − v) = 0. اكتب الحلول:",
      s_erg1: "أضف (p/2)² إلى الطرفين. ما هذا العدد؟", s_erg1b: "يضع الميزان الآن هذا العدد على الطرفين.",
      s_erg2: "في الطرف الأيسر الآن مربع كامل. أكمل:", s_erg3: "خذ الجذر واحسب x:",
      s_pq1: "اقرأ p و q من الصورة القياسية (مع الإشارة):", s_pq2: "احسب أجزاء الصيغة:",
      s_abc1: "اقرأ a و b و c (مع الإشارة!):", s_abc2: "احسب المميز (العدد تحت الجذر):",
      s_loes: "احسب الحلول:", keine: "لا حل", keineW: "تحت الجذر عدد سالب – لا يوجد حل.",
      pruefen: "تحقق", zeigen: "اعرض الحل", richtig: "صحيح!", noch: "ليست صحيحة بعد – حاول مرة أخرى.", falsch: "غير صحيح. الصحيح هو:",
      fertig: "تم! مجموعة الحل:", fertig0: "تم! لا يوجد حل:", probe: "🔍 التحقق", andere: "طريقة أخرى", formel: "الصيغة:",
      ein: "الإدخال: كسور مثل 3/4 وجذور مثل √2 (أو أعداد عشرية مثل 1.41).", probeT: "التحقق – عوّض الحلول في المعادلة الأصلية", links: "يسار", rechts: "يمين", stimmt: "صحيح",
      loesT: "💡 الحل", loesMit: "بالقانون العام",
      noX3: "لا يمكن الضرب في x هنا: سيصبح x² هو x³ – والميزان لا يعرض ذلك.",
      divXNo: "القسمة على x ممكنة فقط إذا لم يوجد عدد منفرد في أي طرف (وإلا ظهر 1/x).",
      divXWarn: "انتبه: القسمة على x مسموحة فقط إذا كان x ≠ 0. تحقق من x = 0 وحده – وإلا قد يضيع حل." },
    ja: { stufe8: "8 · 2次方程式", titel: "2次方程式 – 解き方を選ぼう", wahl: "解き方を選んで、一歩ずつ解こう。最初のステップはいつも天びんで行います。",
      m_wurzel: "平方根", m_aus: "x でくくる", m_vieta: "因数分解（解と係数）", m_erg: "平方完成", m_pq: "p-q 公式", m_abc: "解の公式（abc）",
      no_wurzel: "平方根を使えるのは x の項がないとき（x² と数だけ）。別の解き方を選ぼう。",
      no_aus: "x でくくれるのは定数項がないとき（x² と x だけ）。別の解き方を選ぼう。",
      no_vieta: "ここでは整数の解がないので、因数分解で見つけるのは難しい。公式を使おう。",
      keinQ: "これは2次方程式ではありません：x² が消えます。1次方程式として解こう。",
      z_wurzel: "天びん：x² = 数 の形にしよう。", z_null: "天びん：すべて左辺に集めて、右辺を 0 にしよう（🧹 ボタンが便利）。",
      z_normal: "天びん：x² + px + q = 0 の形にしよう（右辺 0、x² の係数 1 – x² の前の数でわる）。",
      z_erg: "天びん：数を右辺に移して、左辺を x² + px だけにしよう。", ok_form: "✓ できた – この形で OK。", tausch: "ヒント：左右を入れかえる（⇄）と、0 が右辺に来ます。",
      s_wurzel: "両辺の平方根をとろう。注意：ふつう解は 2 つ（±）。",
      s_aus1: "x でくくろう：", s_aus2: "積が 0 なら、どちらかの因数が 0。解を 2 つ書こう：",
      s_vieta1: "u + v = −p、u · v = q となる 2 つの数 u と v を見つけよう：", s_vieta2: "よって (x − u)(x − v) = 0。解を書こう：",
      s_erg1: "両辺に (p/2)² をたそう。その数はいくつ？", s_erg1b: "天びんがこの数を両辺にのせます。",
      s_erg2: "左辺は 2 乗の形（乗法公式）になりました。うめよう：", s_erg3: "平方根をとって x を求めよう：",
      s_pq1: "x² + px + q = 0 から p と q を読みとろう（符号も）：", s_pq2: "公式の部分を計算しよう：",
      s_abc1: "a、b、c を読みとろう（符号に注意！）：", s_abc2: "判別式（根号の中の数）を計算しよう：",
      s_loes: "解を計算しよう：", keine: "解なし", keineW: "根号の中が負の数 – 解はありません。",
      pruefen: "答え合わせ", zeigen: "答えを見る", richtig: "正解！", noch: "まだちがいます。もう一度やってみよう。", falsch: "ちがいます。正しくは：",
      fertig: "できた！解：", fertig0: "できた！解はありません：", probe: "🔍 たしかめ", andere: "別の解き方", formel: "公式：",
      ein: "入力：分数は 3/4、根号は √2（小数 1.41 でも可）。", probeT: "たしかめ – 解をもとの方程式に代入", links: "左辺", rechts: "右辺", stimmt: "成り立つ",
      loesT: "💡 答え", loesMit: "解の公式で",
      noX3: "ここでは x をかけられません：x² が x³ になり、天びんでは表せません。",
      divXNo: "x でわれるのは、両辺に定数がないときだけ（でないと 1/x が出ます）。",
      divXWarn: "注意：x でわれるのは x ≠ 0 のときだけ。x = 0 を別にたしかめよう – でないと解がなくなることがあります。" },
    pt: { stufe8: "8 · Equações do 2.º grau", titel: "Equação do 2.º grau – escolhe um método", wahl: "Escolhe um método e resolve a equação passo a passo. O primeiro passo fazes sempre na balança.",
      m_wurzel: "Raiz quadrada", m_aus: "Pôr x em evidência", m_vieta: "Fatorizar (Viète)", m_erg: "Completar o quadrado", m_pq: "Fórmula p-q", m_abc: "Fórmula resolvente (abc)",
      no_wurzel: "A raiz quadrada só funciona sem termo em x (só x² e números). Escolhe outro método.",
      no_aus: "Pôr x em evidência só funciona sem número isolado (só x² e x). Escolhe outro método.",
      no_vieta: "Aqui não há soluções inteiras – fatorizar por tentativas não resulta. Usa antes uma fórmula.",
      keinQ: "Isto não é uma equação do 2.º grau: x² desaparece. Resolve-a como uma equação do 1.º grau.",
      z_wurzel: "Balança: escreve a equação na forma x² = número.", z_null: "Balança: passa tudo para o lado esquerdo para que à direita fique 0 (o botão 🧹 ajuda).",
      z_normal: "Balança: escreve a equação na forma x² + px + q = 0 (à direita 0, antes de x² um 1 – divide pelo número antes de x²).",
      z_erg: "Balança: passa o número para o lado direito para que à esquerda fique só x² + px.", ok_form: "✓ Feito – esta forma serve.", tausch: "Dica: troca os lados (⇄) e o 0 fica à direita.",
      s_wurzel: "Tira a raiz dos dois lados. Cuidado: normalmente há duas soluções (±).",
      s_aus1: "Põe x em evidência:", s_aus2: "Um produto é 0 se um dos fatores for 0. Escreve as duas soluções:",
      s_vieta1: "Procura dois números u e v com u + v = −p e u · v = q:", s_vieta2: "Então (x − u)(x − v) = 0. Escreve as soluções:",
      s_erg1: "Soma (p/2)² aos dois lados. Que número é?", s_erg1b: "A balança põe agora esse número nos dois lados.",
      s_erg2: "À esquerda há agora um quadrado (caso notável). Completa:", s_erg3: "Tira a raiz e calcula x:",
      s_pq1: "Lê p e q na forma normal (com o sinal):", s_pq2: "Calcula as partes da fórmula:",
      s_abc1: "Lê a, b e c (com o sinal!):", s_abc2: "Calcula o binómio discriminante (o número debaixo da raiz):",
      s_loes: "Calcula as soluções:", keine: "sem solução", keineW: "Debaixo da raiz está um número negativo – não há solução.",
      pruefen: "Verificar", zeigen: "Ver solução", richtig: "Certo!", noch: "Ainda não – tenta outra vez.", falsch: "Não está certo. O certo é:",
      fertig: "Feito! Conjunto-solução:", fertig0: "Feito! Não há solução:", probe: "🔍 Verificação", andere: "Outro método", formel: "Fórmula:",
      ein: "Escreve frações como 3/4, raízes como √2 (ou decimais como 1,41).", probeT: "Verificação – substituir as soluções na equação inicial", links: "esquerda", rechts: "direita", stimmt: "certo",
      loesT: "💡 Solução", loesMit: "com a fórmula resolvente",
      noX3: "Aqui não dá para multiplicar por x: x² passaria a x³ – a balança não consegue mostrar isso.",
      divXNo: "Só dá para dividir por x se não houver nenhum número isolado em nenhum lado (senão aparece 1/x).",
      divXWarn: "Cuidado: só podes dividir por x se x ≠ 0. Verifica x = 0 à parte – senão pode perder-se uma solução." },
    it: { stufe8: "8 · Equazioni di secondo grado", titel: "Equazione di secondo grado – scegli un metodo", wahl: "Scegli un metodo e risolvi l’equazione passo dopo passo. Il primo passo lo fai sempre sulla bilancia.",
      m_wurzel: "Radice quadrata", m_aus: "Raccogliere x", m_vieta: "Scomporre (Viète)", m_erg: "Completamento del quadrato", m_pq: "Formula p-q", m_abc: "Formula risolutiva (abc)",
      no_wurzel: "La radice quadrata funziona solo senza termine in x (solo x² e numeri). Scegli un altro metodo.",
      no_aus: "Raccogliere x funziona solo senza termine noto (solo x² e x). Scegli un altro metodo.",
      no_vieta: "Qui non ci sono soluzioni intere: scomporre per tentativi non funziona. Usa piuttosto una formula.",
      keinQ: "Non è un’equazione di secondo grado: x² si annulla. Risolvila come un’equazione lineare.",
      z_wurzel: "Bilancia: porta l’equazione nella forma x² = numero.", z_null: "Bilancia: porta tutto a sinistra, così a destra resta 0 (il pulsante 🧹 aiuta).",
      z_normal: "Bilancia: porta l’equazione in forma normale x² + px + q = 0 (a destra 0, davanti a x² un 1 – dividi per il numero davanti a x²).",
      z_erg: "Bilancia: porta il numero a destra, così a sinistra resta solo x² + px.", ok_form: "✓ Fatto – questa forma va bene.", tausch: "Consiglio: scambia i lati (⇄), così lo 0 sta a destra.",
      s_wurzel: "Estrai la radice da entrambi i lati. Attenzione: di solito ci sono due soluzioni (±).",
      s_aus1: "Raccogli x:", s_aus2: "Un prodotto è 0 se uno dei fattori è 0. Scrivi le due soluzioni:",
      s_vieta1: "Cerca due numeri u e v con u + v = −p e u · v = q:", s_vieta2: "Quindi (x − u)(x − v) = 0. Scrivi le soluzioni:",
      s_erg1: "Aggiungi (p/2)² da entrambi i lati. Che numero è?", s_erg1b: "Ora la bilancia mette questo numero su entrambi i lati.",
      s_erg2: "A sinistra ora c’è un quadrato (prodotto notevole). Completa:", s_erg3: "Estrai la radice e calcola x:",
      s_pq1: "Leggi p e q dalla forma normale (con il segno):", s_pq2: "Calcola le parti della formula:",
      s_abc1: "Leggi a, b e c (con il segno!):", s_abc2: "Calcola il discriminante (il numero sotto la radice):",
      s_loes: "Calcola le soluzioni:", keine: "nessuna soluzione", keineW: "Sotto la radice c’è un numero negativo: non ci sono soluzioni.",
      pruefen: "Controlla", zeigen: "Mostra soluzione", richtig: "Giusto!", noch: "Non ancora giusto – riprova.", falsch: "Non è giusto. Quello giusto è:",
      fertig: "Fatto! Insieme delle soluzioni:", fertig0: "Fatto! Non ci sono soluzioni:", probe: "🔍 Verifica", andere: "Altro metodo", formel: "Formula:",
      ein: "Inserisci frazioni come 3/4, radici come √2 (o decimali come 1,41).", probeT: "Verifica – sostituisci le soluzioni nell’equazione di partenza", links: "sinistra", rechts: "destra", stimmt: "giusto",
      loesT: "💡 Soluzione", loesMit: "con la formula risolutiva",
      noX3: "Moltiplicare per x qui non si può: x² diventerebbe x³ – la bilancia non può mostrarlo.",
      divXNo: "Dividere per x si può solo se su nessun lato c’è un numero da solo (altrimenti viene 1/x).",
      divXWarn: "Attenzione: si può dividere per x solo se x ≠ 0. Controlla x = 0 a parte – altrimenti si può perdere una soluzione." }
  };
  function sprache(){ var l = window.MS_MATH_LANG; if(T[l]) return l; l = (document.documentElement.lang || "").slice(0, 2); return T[l] ? l : "de"; }
  function t(k){ return T[sprache()][k] || T.de[k] || k; }
  // Meldungen der Waage (msW) für ·x / ÷x in allen Sprachen
  if(window.MSW_T) Object.keys(T).forEach(function(l){ if(l !== "de" && MSW_T[l]) ["noX3", "divXNo", "divXWarn"].forEach(function(k){ MSW_T[l][k] = T[l][k]; }); });

  // ---------- Zahlen ----------
  var EPS = 1e-9;
  function rund(v){ var r = Math.round(v * 1e9) / 1e9; return Math.abs(r) < EPS ? 0 : r; }
  function komma(){ return ["en", "zh", "ja", "ar"].indexOf(sprache()) < 0; }
  function zt(v){ // Zahl als Text (Bruch wenn möglich), echtes Minus
    v = rund(v); var s = typeof toFraction === "function" ? toFraction(v) : String(v);
    if(komma()) s = s.replace(".", ",");
    return s.replace(/^-/, "−");
  }
  function zh(v){ // Zahl als HTML mit Bruchstrich
    v = rund(v); var s = typeof toFraction === "function" ? toFraction(Math.abs(v)) : String(Math.abs(v)), m = /^(\d+)\/(\d+)$/.exec(s);
    if(komma()) s = s.replace(".", ",");
    return (v < 0 ? "−" : "") + (m ? fr(m[1], m[2]) : s);
  }
  function zk(v){ return rund(v) < 0 ? "(" + zh(v) + ")" : zh(v); }   // mit Klammer, wenn negativ
  function fr(o, u){ return '<span class="wq-fr"><span>' + o + "</span><span>" + u + "</span></span>"; }
  // Wurzelzeichen als SVG, das sich über die ganze Höhe streckt – der Strich geht ohne Lücke in den Wurzelstrich über
  function wz(x){ return '<span class="wq-wz"><svg class="wq-rs" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12.5 L3 11 L6 19.3 L9.6 0.6" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span class="wq-wi">' + x + "</span></span>"; }
  function farb(txt, c){ return '<b style="color:' + c + '">' + txt + "</b>"; }
  var CA = "#2563eb", CB = "#d97706", CC = "#0d9488";
  function istQuadrat(v){ if(v < 0) return false; var r = Math.sqrt(v); return Math.abs(r - Math.round(r * 1e6) / 1e6) < 1e-9 && typeof toFraction === "function" && !/\./.test(toFraction(r)); }
  function wurzelTxt(d){ // √d exakt, wenn möglich als Zahl
    if(istQuadrat(d)) return zh(Math.sqrt(d));
    return wz(zh(d));
  }

  // ---------- Parser: Polynom bis Grad 2 ----------
  function istQuadratisch(s){ return /x\s*(\^\s*2|²)|\)\s*\(|\)\s*(\^\s*2|²)|x\s*\(|\)\s*x|x\s*\*\s*x|xx/.test(String(s)); }
  function parsePoly(str){
    var s = String(str).replace(/\s+/g, "").replace(/[−–—]/g, "-").replace(/[·×⋅∙]/g, "*").replace(/[:÷]/g, "/").replace(/,/g, ".").replace(/²/g, "^2");
    var i = 0, NAN = { q: NaN, x: NaN, c: NaN };
    function add(a, b){ var r = []; for(var k = 0; k < Math.max(a.length, b.length); k++) r[k] = (a[k] || 0) + (b[k] || 0); return r; }
    function mul(a, b){ var r = []; for(var k = 0; k < a.length; k++) for(var j = 0; j < b.length; j++) r[k + j] = (r[k + j] || 0) + a[k] * b[j]; for(var m = 0; m < r.length; m++) r[m] = r[m] || 0; return r; }
    function neg(a){ return a.map(function(v){ return -v; }); }
    function grad(a){ for(var k = a.length - 1; k >= 0; k--) if(Math.abs(a[k]) > EPS) return k; return 0; }
    function expr(){ var a = term(); while(s[i] === "+" || s[i] === "-"){ var o = s[i++], b = term(); a = o === "+" ? add(a, b) : add(a, neg(b)); } return a; }
    function term(){
      var a = unary();
      for(;;){
        if(s[i] === "*"){ i++; a = mul(a, unary()); }
        else if(s[i] === "/"){ i++; var b = unary(); if(grad(b) > 0 || Math.abs(b[0]) < EPS) throw 0; a = a.map(function(v){ return v / b[0]; }); }
        else if(s[i] === "x" || s[i] === "(" || /[\d.]/.test(s[i] || "")) a = mul(a, potenz());
        else return a;
      }
    }
    function unary(){ if(s[i] === "-"){ i++; return neg(unary()); } if(s[i] === "+"){ i++; return unary(); } return potenz(); }
    function potenz(){
      var a = prim();
      while(s[i] === "^"){ i++; var m = /^\d+/.exec(s.slice(i)); if(!m) throw 0; i += m[0].length; var n = +m[0], r = [1]; for(var k = 0; k < n; k++) r = mul(r, a); a = r; }
      return a;
    }
    function prim(){
      var m = /^\d+(\.\d+)?|^\.\d+/.exec(s.slice(i));
      if(m){ i += m[0].length; return [+m[0]]; }
      if(s[i] === "x"){ i++; return [0, 1]; }
      if(s[i] === "("){ i++; var a = expr(); if(s[i] !== ")") throw 0; i++; return a; }
      throw 0;
    }
    try {
      if(!s) return NAN;
      var p = expr(); if(i !== s.length || grad(p) > 2) return NAN;
      return { q: rund(p[2] || 0), x: rund(p[1] || 0), c: rund(p[0] || 0) };
    } catch(e){ return NAN; }
  }

  // ---------- Zugriff auf die Variablen der Waage (mit let deklariert → nicht über window erreichbar) ----------
  function EQ(){ try { return equation; } catch(e){ return null; } }
  function OEQ(){ try { return originalEquation; } catch(e){ return null; } }
  function OIN(){ try { return originalInputs; } catch(e){ return null; } }

  // ---------- Zustand ----------
  var meth = null, S = [], basis = null, schluessel = "", fertig = false, sollWaage = null;
  function q(sd){ return sd.q || 0; }
  function aktiv(){
    var o = OEQ(), e = EQ();
    return !!(e && (q(e.left) || q(e.right))) || !!(o && (q(o.left) || q(o.right)));
  }
  function ursprung(){ // Polynom der Ausgangsgleichung: A x² + B x + C = 0
    var o = OEQ() || EQ();
    return { A: rund(q(o.left) - q(o.right)), B: rund(o.left.x - o.right.x), C: rund(o.left.c - o.right.c) };
  }
  function loesungen(){ // reelle Lösungen der Ausgangsgleichung
    var u = ursprung(); if(Math.abs(u.A) < EPS) return null;
    var D = rund(u.B * u.B - 4 * u.A * u.C);
    if(D < 0) return { D: D, L: [] };
    var w = Math.sqrt(D), x1 = rund((-u.B - w) / (2 * u.A)), x2 = rund((-u.B + w) / (2 * u.A));
    return { D: D, L: Math.abs(x1 - x2) < 1e-9 ? [x1] : [Math.min(x1, x2), Math.max(x1, x2)] };
  }
  // aktuelle Form auf der Waage
  function istNull(sd){ return !q(sd) && !sd.x && !sd.c; }
  function form(){
    var e = EQ(), L = e.left, R = e.right;
    var nullF = istNull(R) && q(L) !== 0, nullFl = istNull(L) && q(R) !== 0;
    return {
      nullF: nullF, nullFl: nullFl,
      normal: nullF && Math.abs(q(L) - 1) < EPS,
      wurzel: (Math.abs(q(L) - 1) < EPS && !L.x && !L.c && !q(R) && !R.x) ? { d: R.c } : (Math.abs(q(R) - 1) < EPS && !R.x && !R.c && !q(L) && !L.x) ? { d: L.c } : null,
      erg: (Math.abs(q(L) - 1) < EPS && L.x !== 0 && !L.c && !q(R) && !R.x) ? { p: L.x, r: R.c } : null,
      L: L, R: R
    };
  }

  // ---------- Eingaben lesen ----------
  function wert(s){
    s = String(s == null ? "" : s).trim(); if(!s) return NaN;
    var z = s.replace(/[−–—]/g, "-").replace(/[·×⋅∙]/g, "*").replace(/[:÷]/g, "/").replace(/(\d),(\d)/g, "$1.$2").replace(/\s+/g, "").replace(/\^/g, "**").replace(/^x[₁₂12]?=/i, "");
    z = z.replace(/√\(/g, "Math.sqrt(").replace(/√(\d+(\.\d+)?)/g, "Math.sqrt($1)").replace(/(\d|\))(Math)/g, "$1*$2").replace(/(\d)\(/g, "$1*(");
    if(!/^[0-9+\-*/().]*$/.test(z.replace(/Math\.sqrt/g, ""))) return NaN;
    try { var v = Function("return (" + z + ")")(); return typeof v === "number" && isFinite(v) ? v : NaN; } catch(e){ return NaN; }
  }
  function gleich(eingabe, soll){
    var v = wert(eingabe); if(!isFinite(v)) return false;
    if(Math.abs(v - soll) < 1e-6) return true;
    var dez = /[.,](\d+)\s*$/.exec(String(eingabe)); // gerundete Dezimalzahl (z. B. 1,41) für Wurzeln
    return !!dez && dez[1].length >= 2 && Math.abs(v - soll) <= 0.6 * Math.pow(10, -dez[1].length) + 1e-9 && !istRational(soll);
  }
  function istRational(v){ return typeof toFraction === "function" && Math.abs(wert(toFraction(v)) - v) < 1e-9 && !/\.\d{3,}/.test(toFraction(v)); }
  function mengeGleich(eingaben, soll){
    var vs = eingaben.filter(function(e){ return String(e || "").trim(); });
    if(!vs.length) return false;
    var ok = vs.every(function(e){ return soll.some(function(s){ return gleich(e, s); }); });
    return ok && soll.every(function(s){ return vs.some(function(e){ return gleich(e, s); }); });
  }

  // ---------- Methoden ----------
  // Schritt: { art: "waage", ziel: textKey, pruef: function(form) → bool }  oder
  //          { art: "ein", text, felder: [[key, labelHTML]], soll: function() → { key: wert } | { menge: [...] }, keine?: bool }
  function waageSchritt(zielKey, fn, extra){ return { art: "waage", ziel: zielKey, pruef: fn, extra: extra }; }
  var M = {
    wurzel: function(){
      var u = ursprung(); if(Math.abs(u.B) > EPS) return { fehler: "no_wurzel" };
      return [
        waageSchritt("z_wurzel", function(f){ if(f.wurzel){ basis = { d: f.wurzel.d }; return true; } return false; }),
        { art: "ein", text: function(){ return t("s_wurzel") + '<div class="wq-zl">' + zeile("x²", zh(basis.d)) + zeile("x", "±" + wz(zh(basis.d))) + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, keine: true, soll: function(){ return basis.d < 0 ? [] : basis.d === 0 ? [0] : [-Math.sqrt(basis.d), Math.sqrt(basis.d)]; } }
      ];
    },
    aus: function(){
      var u = ursprung(); if(Math.abs(u.C) > EPS) return { fehler: "no_aus" };
      return [
        waageSchritt("z_null", function(f){ if(f.nullF && !f.L.c){ basis = { a: q(f.L), b: f.L.x }; return true; } return false; }),
        { art: "ein", text: function(){ return t("s_aus1") + '<div class="wq-zl">' + zeile(polyTxt(basis.a, basis.b, 0), "0") + "</div>"; },
          muster: function(F){ return '<span class="wq-f">x · (' + F.a + " x + " + F.b + ") = 0</span>"; },
          felder: [["a", ""], ["b", ""]], soll: function(){ return { a: basis.a, b: basis.b }; } },
        { art: "ein", text: function(){ return t("s_aus2") + '<div class="wq-zl">' + zeile("x · (" + polyTxt(0, basis.a, basis.b) + ")", "0") + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, soll: function(){ return basis.b === 0 ? [0] : [0, rund(-basis.b / basis.a)]; } }
      ];
    },
    vieta: function(){
      var lz = loesungen(); if(!lz || !lz.L.length || !lz.L.every(function(x){ return Math.abs(x - Math.round(x)) < 1e-9; })) return { fehler: "no_vieta" };
      return [
        waageSchritt("z_normal", function(f){ if(f.normal){ basis = { p: f.L.x, q: f.L.c }; return true; } return false; }),
        { art: "ein", text: function(){ return t("s_vieta1") + '<div class="wq-zl">' + zeile(polyTxt(1, basis.p, basis.q), "0") + zeile("u + v", zh(-basis.p)) + zeile("u · v", zh(basis.q)) + "</div>"; },
          felder: [["u", "u ="], ["v", "v ="]], menge: true, soll: function(){ return loesungen().L.length === 1 ? [loesungen().L[0]] : loesungen().L; } },
        { art: "ein", text: function(){ var L = loesungen().L, u = L[0], v = L.length > 1 ? L[1] : L[0];
            return t("s_vieta2") + '<div class="wq-zl">' + zeile("(x " + vz(-u) + ")(x " + vz(-v) + ")", "0") + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, soll: function(){ return loesungen().L; } }
      ];
    },
    erg: function(){
      return [
        waageSchritt("z_normal", function(f){ if(f.normal){ basis = { p: f.L.x, q: f.L.c }; return true; } return false; }),
        waageSchritt("z_erg", function(f){ return !!f.erg && Math.abs(f.erg.p - basis.p) < 1e-9; }),
        { art: "ein", text: function(){ return t("s_erg1") + '<div class="wq-zl">' + zeile("(" + fr("p", "2") + ")²", "(" + fr(zh(basis.p), "2") + ")²") + "</div>"; },
          felder: [["z", "(p/2)² ="]], soll: function(){ return { z: rund(basis.p * basis.p / 4) }; },
          danach: function(){ if(typeof applyOperation === "function") applyOperation("+", rund(basis.p * basis.p / 4)); } },
        { art: "ein", text: function(){ return t("s_erg2"); },
          muster: function(F){ return '<span class="wq-f">(x + ' + F.h + ")² = " + F.r + "</span>"; },
          felder: [["h", ""], ["r", ""]], soll: function(){ return { h: rund(basis.p / 2), r: rund(basis.p * basis.p / 4 - basis.q) }; } },
        { art: "ein", text: function(){ var h = rund(basis.p / 2), r = rund(basis.p * basis.p / 4 - basis.q);
            return t("s_erg3") + '<div class="wq-zl">' + zeile("x " + vz(h), "±" + wz(zh(r))) + zeile("x", zh(-h) + " ± " + wz(zh(r))) + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, keine: true, soll: function(){ return loesungen().L; } }
      ];
    },
    pq: function(){
      return [
        waageSchritt("z_normal", function(f){ if(f.normal){ basis = { p: f.L.x, q: f.L.c }; return true; } return false; }),
        { art: "ein", text: function(s){ return t("s_pq1") + '<div class="wq-zl">' + zeile(s && s.done ? polyFarb(1, basis.p, basis.q, null, CB, CC) : polyTxt(1, basis.p, basis.q), "0") + "</div>" + pqFormel(); },
          felder: [["p", farb("p", CB) + " ="], ["q", farb("q", CC) + " ="]], soll: function(){ return { p: basis.p, q: basis.q }; } },
        { art: "ein", text: function(){ return t("s_pq2") + '<div class="wq-zl">' + zeile("x₁,₂", "−" + fr(farb(zk(basis.p), CB), "2") + " ± " + wz("(" + fr(farb(zk(basis.p), CB), "2") + ")² − " + farb(zk(basis.q), CC))) + "</div>"; },
          felder: [["m", "−" + fr("p", "2") + " ="], ["d", "(" + fr("p", "2") + ")² − q ="]], soll: function(){ return { m: rund(-basis.p / 2), d: rund(basis.p * basis.p / 4 - basis.q) }; } },
        { art: "ein", text: function(){ var m = rund(-basis.p / 2), d = rund(basis.p * basis.p / 4 - basis.q);
            return t("s_loes") + '<div class="wq-zl">' + zeile("x₁,₂", zh(m) + " ± " + wz(zh(d))) + (d >= 0 && istQuadrat(d) ? zeile("", zh(m) + " ± " + zh(Math.sqrt(d))) : "") + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, keine: true, soll: function(){ return loesungen().L; } }
      ];
    },
    abc: function(){
      return [
        waageSchritt("z_null", function(f){ if(f.nullF){ basis = { a: q(f.L), b: f.L.x, c: f.L.c }; return true; } return false; }),
        { art: "ein", text: function(s){ return t("s_abc1") + '<div class="wq-zl">' + zeile(s && s.done ? polyFarb(basis.a, basis.b, basis.c, CA, CB, CC) : polyTxt(basis.a, basis.b, basis.c), "0") + "</div>" + abcFormel(); },
          felder: [["a", farb("a", CA) + " ="], ["b", farb("b", CB) + " ="], ["c", farb("c", CC) + " ="]], soll: function(){ return { a: basis.a, b: basis.b, c: basis.c }; } },
        { art: "ein", text: function(){ return t("s_abc2") + '<div class="wq-zl">' + zeile("D", farb("b", CB) + "² − 4" + farb("a", CA) + farb("c", CC)) + zeile("", farb(zk(basis.b), CB) + "² − 4 · " + farb(zk(basis.a), CA) + " · " + farb(zk(basis.c), CC)) + "</div>"; },
          felder: [["d", "D ="]], soll: function(){ return { d: rund(basis.b * basis.b - 4 * basis.a * basis.c) }; } },
        { art: "ein", text: function(){ var d = rund(basis.b * basis.b - 4 * basis.a * basis.c);
            return t("s_loes") + '<div class="wq-zl">' + zeile("x₁,₂", fr("−" + zk(basis.b) + " ± " + wz(zh(d)), "2 · " + zk(basis.a))) + (d >= 0 && istQuadrat(d) ? zeile("", fr(zh(-basis.b) + " ± " + zh(Math.sqrt(d)), zh(2 * basis.a))) : "") + "</div>"; },
          felder: [["x1", "x₁ ="], ["x2", "x₂ ="]], menge: true, keine: true, soll: function(){ return loesungen().L; } }
      ];
    }
  };
  function vz(v){ v = rund(v); return v < 0 ? "− " + zh(-v) : "+ " + zh(v); }
  function glT(k, v, erst){ k = rund(k); if(!k) return ""; var a = Math.abs(k); return (erst ? (k < 0 ? "−" : "") : (k < 0 ? " − " : " + ")) + (a === 1 && v ? "" : zh(a)) + v; }
  function polyTxt(a, b, c){ var s = glT(a, "x²", true); s += glT(b, "x", !s); s += glT(c, "", !s); return s || "0"; }
  // 17.12.2026 (Wunsch Markus): nach dem Prüfen farbig markieren – Zahl samt Vorzeichen in der Farbe von a/b/c bzw. p/q, x bleibt schwarz
  function glTF(k, v, erst, col){ k = rund(k); if(!k) return ""; if(!col) return glT(k, v, erst); var a = Math.abs(k);
    var z = (erst ? (k < 0 ? "−" : "") : (k < 0 ? " − " : " + ")) + (a === 1 && v ? (erst ? "" : "") : zh(a));
    if(a === 1 && v){ z = (erst ? (k < 0 ? "−" : "") : (k < 0 ? " − " : " + ")) + "1"; }
    return '<span class="wq-mark" style="color:' + col + ';border-bottom:3px solid ' + col + '">' + z + "</span>" + v; }
  function polyFarb(a, b, c, ca, cb, cc){ var s = glTF(a, "x²", true, ca); s += glTF(b, "x", !s, cb); s += glTF(c, "", !s, cc); return s || "0"; }
  function zeile(l, r){ return '<div class="wq-z"><span class="wq-l">' + l + '</span><span class="wq-g">' + (l || r ? "=" : "") + '</span><span class="wq-r">' + r + "</span></div>"; }
  function pqFormel(){ return '<div class="wq-formel"><span class="wq-fl">' + t("formel") + "</span> x₁,₂ = −" + fr(farb("p", CB), "2") + " ± " + wz("(" + fr(farb("p", CB), "2") + ")² − " + farb("q", CC)) + "</div>"; }
  function abcFormel(){ return '<div class="wq-formel"><span class="wq-fl">' + t("formel") + "</span> x₁,₂ = " + fr("−" + farb("b", CB) + " ± " + wz(farb("b", CB) + "² − 4" + farb("a", CA) + farb("c", CC)), "2" + farb("a", CA)) + "</div>"; }

  // ---------- Oberfläche ----------
  var box = null, qBtns = null;
  function css(){
    var st = document.createElement("style");
    st.textContent =
      "#wqPanel{margin:0 auto 20px;max-width:900px;border:2px solid #f59e0b;border-radius:16px;background:#fffbeb;padding:14px 18px;color:#1e293b;font-family:Arial,sans-serif}" +
      "#wqPanel[hidden]{display:none}#wqPanel h2{margin:0 0 6px;font-size:21px;color:#92400e}#wqPanel p{margin:4px 0;font-size:16px;line-height:1.45}" +
      ".wq-m{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.wq-m button{width:auto;font:700 15px Arial,sans-serif;padding:9px 14px;border-radius:999px;border:2px solid #d97706;background:#ffffff;color:#7c2d12;cursor:pointer;box-shadow:none}" +
      ".wq-m button[aria-pressed=true]{background:#d97706;color:#ffffff}" +
      ".wq-s{border:2px solid #b0b0b8;border-radius:12px;background:#ffffff;padding:10px 14px;margin:10px 0}.wq-s.ok{border-color:#16a34a;background:#f0fdf4}.wq-s.zu{opacity:.55}" +
      ".wq-s h3{margin:0 0 6px;font-size:16px;color:#334155}.wq-hin{color:#92400e;font-weight:700}.wq-ok{color:#15803d;font-weight:700}" +
      ".wq-zl{display:table;margin:6px auto;font-size:21px;font-family:'Times New Roman',serif}.wq-z{display:table-row}.wq-z>span{display:table-cell;padding:3px 5px;vertical-align:middle}.wq-l{text-align:right}.wq-g{text-align:center}" +
      ".wq-formel{margin:8px 0;font-size:20px;font-family:'Times New Roman',serif;text-align:center}.wq-fl{font:700 15px Arial,sans-serif;color:#475569;margin-right:6px}" +
      ".wq-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .12em}.wq-fr>span:first-child{border-bottom:2px solid currentColor;padding:0 .2em}.wq-fr>span:last-child{padding:0 .2em}" +
      ".wq-wz{display:inline-block;position:relative;vertical-align:middle;white-space:nowrap;padding-left:.6em;margin-left:.05em}.wq-rs{position:absolute;left:0;top:0;width:.64em;height:100%;overflow:visible}.wq-wi{display:inline-block;border-top:1.5px solid currentColor;padding:.08em .15em 0;line-height:1.2}" +
      ".wq-e{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;margin:8px 0;font-size:20px}.wq-e label{display:inline-flex;align-items:center;gap:6px;font-family:'Times New Roman',serif}" +
      "#wqPanel input.wq-in{width:110px!important;font-size:19px!important;padding:6px 8px!important;border:2px solid #b0b0b8!important;border-radius:9px!important;text-align:center}" +
      ".wq-k{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.wq-k button{width:auto;font:700 15px Arial,sans-serif;padding:8px 14px;border-radius:10px;border:0;cursor:pointer;box-shadow:none}" +
      ".wq-k .wq-p{background:#1565c0;color:#fff}.wq-k .wq-h{background:#e3eefc;color:#1565c0}.wq-k .wq-n{background:#fef3c7;color:#7c2d12;border:2px solid #f59e0b}" +
      ".wq-msg{text-align:center;font-weight:700;margin-top:6px}.wq-msg.gut{color:#15803d}.wq-msg.schlecht{color:#b91c1c}" +
      ".wq-fertig{font:800 21px Arial,sans-serif;color:#15803d;text-align:center;margin:10px 0}" +
      ".group-x button.btn-q-pos{background:#f59e0b;color:#1f1300;border:3px solid #92400e}.group-x button.btn-q-neg{background:#9f1239;color:#fff;border:3px solid #4c0519}" +
      "#probeCard{max-height:90vh;max-height:90dvh}";
    document.head.appendChild(st);
  }
  function bauen(){
    var row = document.querySelector(".equationRow"); if(!row) return;
    box = document.createElement("div"); box.id = "wqPanel"; box.hidden = true;
    row.parentNode.insertBefore(box, row.nextSibling);
    var gx = document.querySelector(".group-x .groupButtons");
    if(gx){
      qBtns = [];
      [["+", "btn-q-pos", "+x²"], ["-", "btn-q-neg", "−x²"]].forEach(function(d){
        var b = document.createElement("button"); b.type = "button"; b.className = d[1]; b.textContent = d[2]; b.hidden = true;
        b.addEventListener("click", function(){ if(typeof applyQOperation === "function") applyQOperation(d[0], 1); });
        gx.appendChild(b); qBtns.push(b);
      });
    }
    box.addEventListener("click", klick);
    box.addEventListener("keydown", function(e){ if(e.key === "Enter" && !e.defaultPrevented && e.target.classList.contains("wq-in") && e.target.dataset.k){ e.preventDefault(); var i = +e.target.closest(".wq-s").dataset.i; pruefen(i); } });
  }
  function neuStart(){ meth = null; S = []; basis = null; fertig = false; }
  function waehle(m){
    neuStart(); meth = m;
    var r = M[m]();
    if(r && r.fehler){ S = []; box.dataset.fehler = r.fehler; }
    else { delete box.dataset.fehler; S = r.map(function(st){ return { st: st, ok: false, done: false, vers: 0, w: {}, msg: "", zeig: false }; }); }
    render(); pruefeWaage();
  }
  function aktIndex(){ for(var i = 0; i < S.length; i++) if(!S[i].done) return i; return S.length; }
  function pruefeWaage(){
    var i = aktIndex(); if(i >= S.length) return;
    var s = S[i]; if(s.st.art !== "waage") return;
    if(s.st.pruef(form())){ s.done = s.ok = true; render(); pruefeWaage(); }
  }
  function klick(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.dataset.m){ waehle(b.dataset.m); return; }
    var sEl = b.closest(".wq-s"), i = sEl ? +sEl.dataset.i : -1;
    if(b.dataset.a === "pruefen") pruefen(i);
    else if(b.dataset.a === "zeigen") zeigen(i);
    else if(b.dataset.a === "keine") pruefen(i, true);
    else if(b.dataset.a === "probe") probeZeigen();
    else if(b.dataset.a === "andere"){ neuStart(); render(); }
  }
  function lies(i){ var s = S[i]; box.querySelectorAll('.wq-s[data-i="' + i + '"] .wq-in[data-k]').forEach(function(inp){ s.w[inp.dataset.k] = inp.value; }); }
  function pruefen(i, keineGewaehlt){
    var s = S[i]; if(!s || s.done || s.st.art !== "ein") return;
    lies(i);
    var soll = s.st.soll(), ok;
    if(s.st.menge){
      if(keineGewaehlt) ok = soll.length === 0;
      else { if(!s.st.felder.some(function(f){ return String(s.w[f[0]] || "").trim(); })) return; ok = soll.length > 0 && mengeGleich(s.st.felder.map(function(f){ return s.w[f[0]]; }), soll); }
    } else {
      if(s.st.felder.some(function(f){ return !String(s.w[f[0]] || "").trim(); })) return;
      ok = s.st.felder.every(function(f){ return gleich(s.w[f[0]], soll[f[0]]); });
    }
    s.vers++;
    if(ok){ s.ok = s.done = true; s.msg = "richtig"; }
    else if(s.vers < 2){ s.msg = "noch"; if(window.MS_FS) try { MS_FS.falsch(); } catch(x){} }
    else { s.done = true; s.ok = false; s.zeig = true; s.msg = "falsch"; }
    nachSchritt(s);
  }
  function zeigen(i){ var s = S[i]; if(!s || s.done) return; s.done = true; s.ok = false; s.zeig = true; s.msg = "falsch"; nachSchritt(s); }
  function nachSchritt(s){
    if(s.done && s.st.danach) s.st.danach();
    render();
    if(s.done) pruefeWaage();
    if(aktIndex() >= S.length && S.length && !fertig){ fertig = true; render(); if(window.vbJubel && S.every(function(x){ return x.ok; })) window.vbJubel(); }
    var n = box.querySelector(".wq-s.akt .wq-in[data-k]"); if(n) try { n.focus({ preventScroll: true }); } catch(x){}
  }
  function sollTxt(s){
    var soll = s.st.soll();
    if(s.st.menge) return soll.length ? soll.map(function(v, k){ return "x" + (k ? "₂" : "₁") + " = " + loesTxt(v); }).join(", ") : t("keine");
    return s.st.felder.map(function(f){ return (f[1] ? f[1] + " " : f[0] + " = ") + zh(soll[f[0]]); }).join(", ");
  }
  function loesTxt(v){ return istRational(v) ? zh(v) : zt(v).replace(/(\d+[.,]\d{2})\d*/, "$1") + " (≈)"; }
  function felderHTML(s, i, an){
    var dis = an ? "" : " disabled", F = {};
    var so = s.zeig ? s.st.soll() : null;
    s.st.felder.forEach(function(f, k){ var v = s.zeig ? (s.st.menge ? (so[k] != null ? zt(so[k]) : "") : zt(so[f[0]])) : (s.w[f[0]] || ""); F[f[0]] = '<input class="wq-in" data-bruch data-k="' + f[0] + '" value="' + String(v).replace(/"/g, "&quot;") + '"' + dis + ' autocomplete="off">'; });
    if(s.st.muster) return '<div class="wq-e" dir="ltr">' + s.st.muster(F) + "</div>";
    return '<div class="wq-e" dir="ltr">' + s.st.felder.map(function(f){ return "<label>" + f[1] + " " + F[f[0]] + "</label>"; }).join("") + "</div>";
  }
  function render(){
    if(!box) return;
    var on = aktiv();
    box.hidden = !on;
    if(qBtns) qBtns.forEach(function(b){ b.hidden = !on; });
    if(!on) return;
    var u = ursprung(), h = "<h2>" + t("titel") + "</h2>";
    if(Math.abs(u.A) < EPS){ box.innerHTML = h + '<p class="wq-hin">' + t("keinQ") + "</p>"; return; }
    h += "<p>" + t("wahl") + "</p>";
    h += '<div class="wq-m">' + ["wurzel", "aus", "vieta", "erg", "pq", "abc"].map(function(m){ return '<button type="button" data-m="' + m + '" aria-pressed="' + (meth === m) + '">' + t("m_" + m) + "</button>"; }).join("") + "</div>";
    if(meth && box.dataset.fehler) h += '<p class="wq-hin">' + t(box.dataset.fehler) + "</p>";
    var ak = aktIndex();
    S.forEach(function(s, i){
      var an = i === ak, cls = "wq-s" + (s.done && s.ok ? " ok" : "") + (an ? " akt" : "") + (i > ak ? " zu" : "");
      if(i > ak) return;
      h += '<div class="' + cls + '" data-i="' + i + '"><h3>' + (i + 1) + ". " + (s.st.art === "waage" ? "⚖ " : "") + "</h3>";
      if(s.st.art === "waage"){
        h += "<p>" + t(s.st.ziel) + "</p>";
        if(s.done) h += '<p class="wq-ok">' + t("ok_form") + "</p>";
        else if(form().nullFl && (s.st.ziel === "z_null" || s.st.ziel === "z_normal")) h += '<p class="wq-hin">' + t("tausch") + "</p>";
      } else {
        h += "<div>" + s.st.text(s) + "</div>" + felderHTML(s, i, an);
        if(an){
          h += '<div class="wq-k"><button type="button" class="wq-p" data-a="pruefen">' + t("pruefen") + "</button>" +
            (s.st.keine ? '<button type="button" class="wq-n" data-a="keine">' + t("keine") + "</button>" : "") +
            '<button type="button" class="wq-h" data-a="zeigen">' + t("zeigen") + "</button></div>";
          if(i === ak && s.st.felder.some(function(f){ return /^x/.test(f[0]); })) h += '<p style="text-align:center;font-size:14px;color:#475569">' + t("ein") + "</p>";
        }
        if(s.msg) h += '<div class="wq-msg ' + (s.msg === "richtig" ? "gut" : "schlecht") + '">' + t(s.msg) + (s.msg === "falsch" ? " " + sollTxt(s) : "") + (s.msg === "richtig" && s.st.danach ? " " + t("s_erg1b") : "") + "</div>";
      }
      h += "</div>";
    });
    if(fertig){
      var lz = loesungen();
      h += '<div class="wq-fertig">' + (lz.L.length ? t("fertig") + ' <bdi dir="ltr">L = { ' + lz.L.map(loesTxt).join("; ") + " }</bdi>" : t("fertig0") + ' <bdi dir="ltr">L = { }</bdi>') + "</div>" +
        '<div class="wq-k"><button type="button" class="wq-p" data-a="probe">' + t("probe") + '</button><button type="button" class="wq-h" data-a="andere">' + t("andere") + "</button></div>" +
        (/[?&]von=gl/.test(location.search) && typeof msW === "function" ? '<p style="text-align:center;margin-top:8px"><a href="/gleichungen/?stufe=8" style="color:#1565c0;font-weight:700">' + msW("glBack", "← Zurück zu „Gleichungen lösen“") + "</a></p>" : "");
    }
    box.innerHTML = h;
    if(box.dir !== "ltr" && sprache() === "ar") box.dir = "rtl"; else if(sprache() !== "ar") box.removeAttribute("dir");
  }
  // 🆕 09.12.2026: ?m=wurzel|aus|pq|… (Beispiele in „Gleichungen lösen“) → diese Methode gleich vorwählen (nur einmal)
  var urlM = null, urlK = ""; try { var UP = new URLSearchParams(location.search); urlM = UP.get("m"); urlK = (UP.get("l") || "") + "=" + (UP.get("r") || ""); } catch(e){}
  function ohneLeer(s){ return String(s).replace(/\s+/g, ""); }
  function update(){
    var o = OIN(), k = o ? o.left + "=" + o.right : "";
    if(k !== schluessel){ schluessel = k; neuStart(); if(k && urlM && M[urlM] && ohneLeer(k) === ohneLeer(urlK)){ var m0 = urlM; urlM = null; waehle(m0); return; } }
    render(); pruefeWaage();
  }

  // ---------- Lösung / Probe (Knöpfe der Waage) ----------
  function modal(html){ document.getElementById("probeContent").innerHTML = html; document.getElementById("probeModal").style.display = "flex"; }
  function loesungZeigen(){
    var lz = loesungen(), u = ursprung();
    if(!lz){ modal('<div class="probeTitle">' + t("loesT") + "</div><p>" + t("keinQ") + "</p>"); return; }
    var h = '<div class="probeTitle" style="color:#15803d;">' + t("loesT") + "</div><p style=\"text-align:center\">" + t("m_abc") + "</p>" +
      '<div class="wq-zl" style="font-size:22px">' + zeile(polyTxt(u.A, u.B, u.C), "0") + zeile("D", farb(zk(u.B), CB) + "² − 4 · " + farb(zk(u.A), CA) + " · " + farb(zk(u.C), CC)) + zeile("", zh(lz.D)) + "</div>";
    h += lz.L.length ? '<div class="wq-fertig" style="color:#1e293b"><bdi dir="ltr">L = { ' + lz.L.map(loesTxt).join("; ") + " }</bdi></div>" : '<p class="wq-hin" style="text-align:center">' + t("keineW") + "</p>";
    modal(h);
  }
  function probeZeigen(){
    var lz = loesungen(); if(!lz) return loesungZeigen();
    var o = OEQ() || EQ(), h = '<div class="probeTitle">' + t("probeT") + "</div>";
    if(!lz.L.length) h += "<p>" + t("keineW") + "</p>";
    lz.L.forEach(function(x, k){
      var l = rund(q(o.left) * x * x + o.left.x * x + o.left.c), r = rund(q(o.right) * x * x + o.right.x * x + o.right.c);
      h += '<div class="probeRow ok" style="display:block;margin:8px 0"><b>x' + (lz.L.length > 1 ? (k ? "₂" : "₁") : "") + " = " + loesTxt(x) + "</b><br>" + t("links") + ": " + zh(l) + " · " + t("rechts") + ": " + zh(r) + " → " + (Math.abs(l - r) < 1e-6 ? "✓ " + t("stimmt") : "✗") + "</div>";
    });
    modal(h);
  }

  // ---------- Generator (Stufe 8) ----------
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function ohne0(a, b){ var v; do { v = zuf(a, b); } while(!v); return v; }
  function wahl(a){ return a[Math.floor(Math.random() * a.length)]; }
  function glied(k, v, erst){ if(!k) return ""; var s = k < 0 ? "-" : erst ? "" : "+"; var a = Math.abs(k); return s + (a === 1 && v ? "" : a) + v; }
  function seite(qq, xx, cc){ var s = glied(qq, "x²", true); s += glied(xx, "x", !s); s += glied(cc, "", !s); return s || "0"; }
  function neu(){
    var typ = wahl(["wurzel", "wurzel", "aus", "aus", "vieta", "vieta", "vieta", "a", "beide", "binom", "keine"]);
    var r1 = ohne0(-6, 6), r2 = ohne0(-6, 6), p = -(r1 + r2), qq = r1 * r2;
    if(typ === "wurzel"){ var a = wahl([1, 1, 2, 3]), w = zuf(1, 8), c = ohne0(-10, 10); return { wl: seite(a, 0, c), wr: String(a * w * w + c) }; }
    if(typ === "aus"){ var a2 = wahl([1, 2, 3, -1]), b2 = ohne0(-9, 9); return Math.random() < 0.5 ? { wl: seite(a2, b2, 0), wr: "0" } : { wl: seite(a2, 0, 0), wr: seite(0, -b2, 0) }; }
    if(typ === "a"){ var f = wahl([2, 3, -2]); return { wl: seite(f, f * p, f * qq), wr: "0" }; }
    if(typ === "beide"){ var k = ohne0(-5, 5), m = ohne0(-6, 6); return { wl: seite(1, p + k, qq + m), wr: seite(0, k, m) }; }
    if(typ === "binom"){ var h = ohne0(-5, 5), d = wahl([1, 4, 9, 16, 25]); return { wl: "(x" + (h > 0 ? "+" + h : h) + ")²", wr: String(d) }; }
    if(typ === "keine"){ var pp = ohne0(-4, 4) * 2, qn = pp * pp / 4 + zuf(1, 6); return { wl: seite(1, pp, qn), wr: "0" }; }
    return { wl: seite(1, p, qq), wr: "0" };
  }

  // ---------- Einbau ----------
  css(); bauen();
  if(typeof redraw === "function"){ var alt = redraw; redraw = function(){ alt(); try { update(); } catch(e){ if(window.console) console.error(e); } }; }
  var basisL = window.MS_LANG && window.MS_LANG.apply;
  window.MS_LANG = window.MS_LANG || {};
  window.MS_LANG.apply = function(l){ if(basisL) basisL(l); render(); };
  try { update(); } catch(e){}
  return { t: t, istQuadratisch: istQuadratisch, parsePoly: parsePoly, aktiv: aktiv, loesungZeigen: loesungZeigen, probeZeigen: probeZeigen, neu: neu, _wert: wert, _loesungen: loesungen };
})();
