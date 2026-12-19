// /fehler-finden.js – 17.12.2026 (Wunsch Markus): „Fehler finden“-Aufgaben für Gleichungen, Bruchrechnen und Terme.
// Ein Rechenweg mit genau einer falschen Zeile; die Zeilen danach rechnen folgerichtig mit dem Fehler weiter.
// Man tippt die falsche Zeile an → Rückmeldung, die richtige Zeile und eine kurze Erklärung (10 Sprachen).
// Einbinden: <script src="/fehler-finden.js?v=…"></script> nach den Skripten der Seite. Die Seite wird am Pfad erkannt:
//   /gleichungen/ (braucht MS_GL aus gen.js) → Karte am Ende von #s_ueben
//   /terme/ → Karte am Ende von #s_ueben,  /brueche/ → Karte am Ende von <main>
(function(){
  "use strict";
  var TX = {
    de: { t: "🔍 Fehler finden", intro: "In genau einer Zeile steckt ein Fehler. Tippe die falsche Zeile an.", ok: "Richtig erkannt – hier steckt der Fehler!", nein: "Diese Zeile stimmt. Der Fehler steckt woanders – versuch es noch einmal.", korr: "So wäre die Zeile richtig:", neu: "Neue Aufgabe", zeigen: "Fehler zeigen", stand: "{r} von {n} beim ersten Tipp gefunden",
      a_gl: "Löse die Gleichung:", a_br: "Berechne:", a_te: "Vereinfache:",
      g_vz: "Vorzeichenfehler: Bringt man eine Zahl auf die andere Seite, macht man die Gegenrechnung – aus + wird −, aus − wird +.", g_rech: "Rechenfehler in dieser Zeile.", g_kl: "Klammer: Der Faktor vor der Klammer wird mit jedem Glied in der Klammer malgenommen.",
      g_zn: "Brüche addiert man nicht, indem man Zähler und Nenner addiert – erst auf den gleichen Nenner bringen.", g_erw: "Beim Erweitern wird auch der Zähler mit derselben Zahl malgenommen.", g_nenn: "Bei gleichem Nenner bleibt der Nenner – nur die Zähler werden zusammengerechnet.",
      g_kuerz: "Kürzen heißt: Zähler UND Nenner durch dieselbe Zahl teilen.", g_kehr: "Durch einen Bruch teilt man, indem man mit dem Kehrwert des zweiten Bruchs malnimmt.", g_mal: "Beim Malnehmen: Zähler mal Zähler und Nenner mal Nenner – nicht über Kreuz.",
      g_sorte: "Nur gleiche Sorten darf man zusammenfassen.", g_pot: "x · x = x² – die Hochzahlen werden addiert, die Zahlen davor malgenommen.", g_minus: "Ein Minus vor der Klammer dreht jedes Vorzeichen in der Klammer um.", g_binom: "(a + b)² = a² + 2ab + b² – das Mittelglied 2ab darf nicht fehlen." },
    en: { t: "🔍 Find the mistake", intro: "Exactly one line contains a mistake. Tap the wrong line.", ok: "Well spotted – that’s where the mistake is!", nein: "This line is correct. The mistake is somewhere else – try again.", korr: "This is how the line should be:", neu: "New task", zeigen: "Show the mistake", stand: "{r} of {n} found on the first tap",
      a_gl: "Solve the equation:", a_br: "Calculate:", a_te: "Simplify:",
      g_vz: "Sign mistake: when a number moves to the other side, you do the opposite operation – + becomes −, − becomes +.", g_rech: "Calculation mistake in this line.", g_kl: "Brackets: the factor in front is multiplied by every term inside the bracket.",
      g_zn: "You don’t add fractions by adding numerators and denominators – first bring them to a common denominator.", g_erw: "When expanding a fraction, the numerator is multiplied by the same number too.", g_nenn: "With the same denominator, the denominator stays – only the numerators are added or subtracted.",
      g_kuerz: "Simplifying means dividing numerator AND denominator by the same number.", g_kehr: "To divide by a fraction, multiply by the reciprocal of the second fraction.", g_mal: "When multiplying: numerator times numerator and denominator times denominator – not crosswise.",
      g_sorte: "Only like terms can be combined.", g_pot: "x · x = x² – exponents are added, the numbers in front are multiplied.", g_minus: "A minus in front of a bracket flips every sign inside the bracket.", g_binom: "(a + b)² = a² + 2ab + b² – the middle term 2ab must not be missing." },
    es: { t: "🔍 Encuentra el error", intro: "Exactamente una línea tiene un error. Toca la línea incorrecta.", ok: "¡Bien visto: ahí está el error!", nein: "Esta línea está bien. El error está en otra parte: inténtalo de nuevo.", korr: "Así sería la línea correcta:", neu: "Nuevo ejercicio", zeigen: "Mostrar el error", stand: "{r} de {n} encontrados al primer intento",
      a_gl: "Resuelve la ecuación:", a_br: "Calcula:", a_te: "Simplifica:",
      g_vz: "Error de signo: al pasar un número al otro lado se hace la operación contraria: + pasa a −, − pasa a +.", g_rech: "Error de cálculo en esta línea.", g_kl: "Paréntesis: el factor de delante multiplica a cada término del paréntesis.",
      g_zn: "Las fracciones no se suman sumando numeradores y denominadores: primero hay que llevarlas a común denominador.", g_erw: "Al amplificar, el numerador también se multiplica por el mismo número.", g_nenn: "Con el mismo denominador, el denominador se queda: solo se suman o restan los numeradores.",
      g_kuerz: "Simplificar es dividir numerador Y denominador entre el mismo número.", g_kehr: "Para dividir entre una fracción se multiplica por la inversa de la segunda fracción.", g_mal: "Al multiplicar: numerador por numerador y denominador por denominador, no en cruz.",
      g_sorte: "Solo se pueden agrupar términos semejantes.", g_pot: "x · x = x²: los exponentes se suman y los números de delante se multiplican.", g_minus: "Un menos delante del paréntesis cambia cada signo de dentro.", g_binom: "(a + b)² = a² + 2ab + b²: no puede faltar el término central 2ab." },
    zh: { t: "🔍 找错误", intro: "恰好有一行有错误。点一下错的那一行。", ok: "找对了——错误就在这里！", nein: "这一行是对的。错误在别处——再试一次。", korr: "这一行正确的写法是：", neu: "换一题", zeigen: "显示错误", stand: "第一次就找到：{r} / {n}",
      a_gl: "解方程：", a_br: "计算：", a_te: "化简：",
      g_vz: "符号错误：把数移到另一边时要做相反的运算——加变减，减变加。", g_rech: "这一行算错了。", g_kl: "括号：括号前的因数要乘括号里的每一项。",
      g_zn: "分数相加不能分子加分子、分母加分母——要先通分。", g_erw: "扩分时，分子也要乘同一个数。", g_nenn: "分母相同时分母不变——只把分子相加或相减。",
      g_kuerz: "约分就是分子和分母同时除以同一个数。", g_kehr: "除以一个分数，等于乘以第二个分数的倒数。", g_mal: "分数相乘：分子乘分子，分母乘分母——不要交叉相乘。",
      g_sorte: "只有同类项才能合并。", g_pot: "x · x = x²——指数相加，前面的系数相乘。", g_minus: "括号前的负号会把括号里的每个符号都变号。", g_binom: "(a + b)² = a² + 2ab + b²——中间项 2ab 不能漏。" },
    fr: { t: "🔍 Trouve l’erreur", intro: "Une seule ligne contient une erreur. Touche la ligne fausse.", ok: "Bien vu – l’erreur est ici !", nein: "Cette ligne est juste. L’erreur est ailleurs – réessaie.", korr: "Voici la ligne correcte :", neu: "Nouvel exercice", zeigen: "Montrer l’erreur", stand: "{r} sur {n} trouvées du premier coup",
      a_gl: "Résous l’équation :", a_br: "Calcule :", a_te: "Simplifie :",
      g_vz: "Erreur de signe : quand un nombre passe de l’autre côté, on fait l’opération inverse – + devient −, − devient +.", g_rech: "Erreur de calcul dans cette ligne.", g_kl: "Parenthèses : le facteur devant multiplie chaque terme de la parenthèse.",
      g_zn: "On n’additionne pas des fractions en additionnant numérateurs et dénominateurs – il faut d’abord un dénominateur commun.", g_erw: "Quand on multiplie le dénominateur, on multiplie aussi le numérateur par le même nombre.", g_nenn: "Avec le même dénominateur, le dénominateur reste – on ne calcule que les numérateurs.",
      g_kuerz: "Simplifier, c’est diviser le numérateur ET le dénominateur par le même nombre.", g_kehr: "Diviser par une fraction, c’est multiplier par l’inverse de la deuxième fraction.", g_mal: "Pour multiplier : numérateur fois numérateur et dénominateur fois dénominateur – pas en croix.",
      g_sorte: "On ne regroupe que des termes de même sorte.", g_pot: "x · x = x² – on additionne les exposants et on multiplie les nombres devant.", g_minus: "Un moins devant une parenthèse change chaque signe à l’intérieur.", g_binom: "(a + b)² = a² + 2ab + b² – le terme du milieu 2ab ne doit pas manquer." },
    ru: { t: "🔍 Найди ошибку", intro: "Ровно в одной строке есть ошибка. Нажми на неверную строку.", ok: "Верно – ошибка именно здесь!", nein: "Эта строка верна. Ошибка в другом месте – попробуй ещё раз.", korr: "Правильно эта строка выглядит так:", neu: "Новое задание", zeigen: "Показать ошибку", stand: "С первой попытки найдено: {r} из {n}",
      a_gl: "Реши уравнение:", a_br: "Вычисли:", a_te: "Упрости:",
      g_vz: "Ошибка в знаке: переносишь число в другую часть – делай обратное действие: + становится −, − становится +.", g_rech: "Ошибка в вычислении в этой строке.", g_kl: "Скобки: множитель перед скобкой умножается на каждое слагаемое в скобке.",
      g_zn: "Дроби не складывают, складывая числители и знаменатели – сначала приведи к общему знаменателю.", g_erw: "При расширении дроби числитель тоже умножают на то же число.", g_nenn: "При одинаковом знаменателе он остаётся – складывают или вычитают только числители.",
      g_kuerz: "Сократить – значит разделить И числитель, И знаменатель на одно число.", g_kehr: "Чтобы разделить на дробь, умножают на обратную ко второй дроби.", g_mal: "При умножении: числитель на числитель, знаменатель на знаменатель – не крест-накрест.",
      g_sorte: "Складывать можно только подобные слагаемые.", g_pot: "x · x = x² – показатели складываются, числа перед ними умножаются.", g_minus: "Минус перед скобкой меняет каждый знак в скобке.", g_binom: "(a + b)² = a² + 2ab + b² – средний член 2ab нельзя пропускать." },
    ar: { t: "🔍 جد الخطأ", intro: "في سطر واحد بالضبط خطأ. اضغط على السطر الخاطئ.", ok: "أحسنت – الخطأ هنا!", nein: "هذا السطر صحيح. الخطأ في مكان آخر – حاول مرة أخرى.", korr: "هكذا يكون السطر صحيحًا:", neu: "تمرين جديد", zeigen: "اعرض الخطأ", stand: "وُجد من أول محاولة: {r} من {n}",
      a_gl: "حلّ المعادلة:", a_br: "احسب:", a_te: "بسّط:",
      g_vz: "خطأ في الإشارة: عند نقل عدد إلى الطرف الآخر نجري العملية المعاكسة – + تصبح − و− تصبح +.", g_rech: "خطأ حسابي في هذا السطر.", g_kl: "الأقواس: العامل أمام القوس يُضرب في كل حد داخل القوس.",
      g_zn: "لا نجمع الكسور بجمع البسوط والمقامات – نوحّد المقامات أولًا.", g_erw: "عند توسيع الكسر يُضرب البسط أيضًا في العدد نفسه.", g_nenn: "عند تساوي المقامات يبقى المقام – نجمع أو نطرح البسوط فقط.",
      g_kuerz: "الاختصار يعني قسمة البسط والمقام معًا على العدد نفسه.", g_kehr: "القسمة على كسر تعني الضرب في مقلوب الكسر الثاني.", g_mal: "في الضرب: بسط × بسط ومقام × مقام – وليس بالتقاطع.",
      g_sorte: "لا يُجمع إلا الحدود المتشابهة.", g_pot: "x · x = x² – تُجمع الأسس وتُضرب الأعداد التي أمامها.", g_minus: "السالب أمام القوس يغيّر كل إشارة داخله.", g_binom: "(a + b)² = a² + 2ab + b² – لا يجوز أن ينقص الحد الأوسط 2ab." },
    ja: { t: "🔍 まちがいさがし", intro: "まちがいがある行はちょうど1つ。まちがっている行をタップしよう。", ok: "正解――ここがまちがい！", nein: "この行は正しいよ。まちがいは別の行――もう一度。", korr: "正しくはこうなる：", neu: "次の問題", zeigen: "まちがいを見る", stand: "1回目で見つけた：{r} / {n}",
      a_gl: "方程式を解こう：", a_br: "計算しよう：", a_te: "簡単にしよう：",
      g_vz: "符号のまちがい：数を反対側へ移すときは逆の計算――＋は−に、−は＋に。", g_rech: "この行で計算をまちがえている。", g_kl: "かっこ：かっこの前の数は、かっこの中のすべての項にかける。",
      g_zn: "分数のたし算は分子どうし・分母どうしをたすのではない――まず通分。", g_erw: "分母に数をかけたら、分子にも同じ数をかける。", g_nenn: "分母が同じなら分母はそのまま――分子だけ計算する。",
      g_kuerz: "約分とは、分子と分母を同じ数でわること。", g_kehr: "分数でわるときは、2つ目の分数の逆数をかける。", g_mal: "かけ算：分子×分子、分母×分母――たすきがけではない。",
      g_sorte: "まとめられるのは同類項だけ。", g_pot: "x · x = x²――指数はたし、前の数はかける。", g_minus: "かっこの前のマイナスは、かっこの中の符号をすべて変える。", g_binom: "(a + b)² = a² + 2ab + b²――まん中の 2ab をわすれずに。" },
    pt: { t: "🔍 Encontra o erro", intro: "Exatamente uma linha tem um erro. Toca na linha errada.", ok: "Bem visto – o erro está aqui!", nein: "Esta linha está certa. O erro está noutro sítio – tenta outra vez.", korr: "A linha certa seria:", neu: "Novo exercício", zeigen: "Mostrar o erro", stand: "{r} de {n} encontrados à primeira",
      a_gl: "Resolve a equação:", a_br: "Calcula:", a_te: "Simplifica:",
      g_vz: "Erro de sinal: ao passar um número para o outro lado faz-se a operação contrária – + passa a −, − passa a +.", g_rech: "Erro de cálculo nesta linha.", g_kl: "Parênteses: o fator da frente multiplica cada termo dentro do parêntese.",
      g_zn: "Não se somam frações somando numeradores e denominadores – primeiro é preciso o mesmo denominador.", g_erw: "Ao ampliar, o numerador também se multiplica pelo mesmo número.", g_nenn: "Com o mesmo denominador, o denominador fica – só se somam ou subtraem os numeradores.",
      g_kuerz: "Simplificar é dividir numerador E denominador pelo mesmo número.", g_kehr: "Dividir por uma fração é multiplicar pelo inverso da segunda fração.", g_mal: "Na multiplicação: numerador vezes numerador e denominador vezes denominador – não em cruz.",
      g_sorte: "Só se juntam termos semelhantes.", g_pot: "x · x = x² – os expoentes somam-se, os números da frente multiplicam-se.", g_minus: "Um menos antes do parêntese troca todos os sinais lá dentro.", g_binom: "(a + b)² = a² + 2ab + b² – não pode faltar o termo do meio 2ab." },
    it: { t: "🔍 Trova l’errore", intro: "C’è un errore in una sola riga. Tocca la riga sbagliata.", ok: "Esatto – l’errore è qui!", nein: "Questa riga è giusta. L’errore è altrove – riprova.", korr: "Ecco la riga corretta:", neu: "Nuovo esercizio", zeigen: "Mostra l’errore", stand: "{r} su {n} trovati al primo colpo",
      a_gl: "Risolvi l’equazione:", a_br: "Calcola:", a_te: "Semplifica:",
      g_vz: "Errore di segno: portando un numero dall’altra parte si fa l’operazione opposta – + diventa −, − diventa +.", g_rech: "Errore di calcolo in questa riga.", g_kl: "Parentesi: il fattore davanti moltiplica ogni termine nella parentesi.",
      g_zn: "Le frazioni non si sommano sommando numeratori e denominatori – prima serve lo stesso denominatore.", g_erw: "Quando si amplifica, anche il numeratore va moltiplicato per lo stesso numero.", g_nenn: "Con lo stesso denominatore il denominatore resta – si calcolano solo i numeratori.",
      g_kuerz: "Semplificare vuol dire dividere numeratore E denominatore per lo stesso numero.", g_kehr: "Dividere per una frazione vuol dire moltiplicare per il reciproco della seconda frazione.", g_mal: "Nella moltiplicazione: numeratore per numeratore e denominatore per denominatore – non in croce.",
      g_sorte: "Si possono raccogliere solo termini simili.", g_pot: "x · x = x² – gli esponenti si sommano, i numeri davanti si moltiplicano.", g_minus: "Un meno davanti alla parentesi cambia ogni segno all’interno.", g_binom: "(a + b)² = a² + 2ab + b² – il termine centrale 2ab non può mancare." }
  };
  // 17.12.2026 (Wunsch Markus): richtige Zeile selbst eintippen
  (function(){ var X = {"de": {"schreib": "Schreib die Zeile richtig:", "pruefen": "Prüfen", "loesung": "Lösung zeigen", "kOk": "Richtig korrigiert!", "kNein": "Das stimmt noch nicht. Rechne die Zeile noch einmal von der Zeile davor aus.", "kGl": "Schreib die ganze Gleichung mit „=“, z. B. 3x = 12.", "kUng": "Das kann ich nicht lesen. Schreib z. B. 3x^2 + 5 oder 3/4.", "platz": "z. B. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× selbst korrigiert"}, "en": {"schreib": "Write the line correctly:", "pruefen": "Check", "loesung": "Show answer", "kOk": "Correctly fixed!", "kNein": "Not right yet. Work the line out again from the line before.", "kGl": "Write the whole equation with “=”, e.g. 3x = 12.", "kUng": "I can’t read that. Write e.g. 3x^2 + 5 or 3/4.", "platz": "e.g. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× fixed by yourself"}, "es": {"schreib": "Escribe la línea correcta:", "pruefen": "Comprobar", "loesung": "Ver solución", "kOk": "¡Bien corregido!", "kNein": "Todavía no. Vuelve a calcular la línea desde la anterior.", "kGl": "Escribe la ecuación completa con «=», p. ej. 3x = 12.", "kUng": "No lo puedo leer. Escribe p. ej. 3x^2 + 5 o 3/4.", "platz": "p. ej. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× corregido por ti"}, "zh": {"schreib": "把这一行写对：", "pruefen": "检查", "loesung": "显示答案", "kOk": "改对了！", "kNein": "还不对。从上一行重新算这一行。", "kGl": "请写出带“=”的完整方程，例如 3x = 12。", "kUng": "看不懂。请写成例如 3x^2 + 5 或 3/4。", "platz": "例如 3x^2 + 5、3/4、x = 2", "stand2": "自己改对 {k} 次"}, "fr": {"schreib": "Écris la ligne correcte :", "pruefen": "Vérifier", "loesung": "Voir la solution", "kOk": "Bien corrigé !", "kNein": "Pas encore. Refais la ligne à partir de la ligne précédente.", "kGl": "Écris l’équation entière avec « = », p. ex. 3x = 12.", "kUng": "Je ne peux pas lire ça. Écris p. ex. 3x^2 + 5 ou 3/4.", "platz": "p. ex. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× corrigé toi-même"}, "ru": {"schreib": "Запиши строку правильно:", "pruefen": "Проверить", "loesung": "Показать ответ", "kOk": "Исправлено верно!", "kNein": "Пока неверно. Пересчитай строку от предыдущей.", "kGl": "Запиши всё уравнение со знаком «=», напр. 3x = 12.", "kUng": "Не могу прочитать. Пиши, напр., 3x^2 + 5 или 3/4.", "platz": "напр. 3x^2 + 5, 3/4, x = 2", "stand2": "исправлено самостоятельно: {k}"}, "ar": {"schreib": "اكتب السطر بشكل صحيح:", "pruefen": "تحقّق", "loesung": "اعرض الحل", "kOk": "تصحيح صحيح!", "kNein": "ليس صحيحًا بعد. احسب السطر من جديد انطلاقًا من السطر السابق.", "kGl": "اكتب المعادلة كاملة مع «=»، مثل 3x = 12.", "kUng": "لا أستطيع قراءة ذلك. اكتب مثلًا 3x^2 + 5 أو 3/4.", "platz": "مثل 3x^2 + 5 أو 3/4 أو x = 2", "stand2": "صحّحت بنفسك {k} مرة"}, "ja": {"schreib": "この行を正しく書こう：", "pruefen": "チェック", "loesung": "答えを見る", "kOk": "正しく直せた！", "kNein": "まだちがうよ。前の行からもう一度計算しよう。", "kGl": "「=」をつけて式全体を書こう（例 3x = 12）。", "kUng": "読み取れません。例：3x^2 + 5、3/4", "platz": "例 3x^2 + 5、3/4、x = 2", "stand2": "自分で直した：{k} 回"}, "pt": {"schreib": "Escreve a linha correta:", "pruefen": "Verificar", "loesung": "Ver solução", "kOk": "Bem corrigido!", "kNein": "Ainda não. Volta a calcular a linha a partir da anterior.", "kGl": "Escreve a equação toda com «=», p. ex. 3x = 12.", "kUng": "Não consigo ler isso. Escreve p. ex. 3x^2 + 5 ou 3/4.", "platz": "p. ex. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× corrigido por ti"}, "it": {"schreib": "Scrivi la riga corretta:", "pruefen": "Controlla", "loesung": "Mostra la soluzione", "kOk": "Corretto bene!", "kNein": "Non ancora. Rifai la riga partendo da quella prima.", "kGl": "Scrivi l’equazione intera con «=», es. 3x = 12.", "kUng": "Non riesco a leggerlo. Scrivi es. 3x^2 + 5 o 3/4.", "platz": "es. 3x^2 + 5, 3/4, x = 2", "stand2": "{k}× corretto da te"}}; Object.keys(X).forEach(function(l){ if(TX[l]) for(var k in X[l]) TX[l][k] = X[l][k]; }); })();
  // 17.12.2026 (Wunsch Markus): Potenzen, Binome, Ableitungen + Stufe „Schwer: 2 Fehler“
  (function(){ var X = {"de": {"schwer": "Schwer: 2 Fehler", "noch": "Einen Fehler gefunden – einer fehlt noch.", "a_pot": "Vereinfache:", "a_bin": "Multipliziere aus:", "a_abl": "Leite zweimal ab:", "g_pp": "Potenz einer Potenz: Die Hochzahlen werden malgenommen, nicht addiert.", "g_pm": "Gleiche Basis malnehmen: Die Hochzahlen werden addiert, nicht malgenommen.", "g_pd": "Gleiche Basis teilen: Die Hochzahlen werden abgezogen.", "g_pf": "Potenz eines Produkts: Auch die Zahl vor x wird potenziert.", "g_pneg": "Eine negative Hochzahl bedeutet Kehrwert: x⁻² = 1/x², nicht −x².", "g_klq": "Beim Quadrieren wird auch die Zahl vor x quadriert: (3x)² = 9x².", "g_2ab": "Das Mittelglied heißt 2ab – die 2 nicht vergessen.", "g_bin2": "Zweites Binom: (a − b)² = a² − 2ab + b² – Mittelglied minus, b² plus.", "g_bin3": "Drittes Binom: (a + b)(a − b) = a² − b² – ohne Mittelglied, das Minus bleibt.", "g_abl1": "Potenzregel: Die Hochzahl kommt nach vorne und wird um 1 kleiner.", "g_abl0": "Eine Zahl allein (ohne x) fällt beim Ableiten weg.", "g_ablx": "x abgeleitet ist 1: aus 5x wird 5."}, "en": {"schwer": "Hard: 2 mistakes", "noch": "One mistake found – one more to go.", "a_pot": "Simplify:", "a_bin": "Expand:", "a_abl": "Differentiate twice:", "g_pp": "Power of a power: the exponents are multiplied, not added.", "g_pm": "Multiplying with the same base: the exponents are added, not multiplied.", "g_pd": "Dividing with the same base: the exponents are subtracted.", "g_pf": "Power of a product: the number in front of x is raised to the power too.", "g_pneg": "A negative exponent means reciprocal: x⁻² = 1/x², not −x².", "g_klq": "When squaring, the number in front of x is squared too: (3x)² = 9x².", "g_2ab": "The middle term is 2ab – don’t forget the 2.", "g_bin2": "Second binomial: (a − b)² = a² − 2ab + b² – middle term minus, b² plus.", "g_bin3": "Third binomial: (a + b)(a − b) = a² − b² – no middle term, the minus stays.", "g_abl1": "Power rule: the exponent moves to the front and goes down by 1.", "g_abl0": "A number on its own (without x) disappears when differentiating.", "g_ablx": "The derivative of x is 1: 5x becomes 5."}, "es": {"schwer": "Difícil: 2 errores", "noch": "Un error encontrado: falta otro.", "a_pot": "Simplifica:", "a_bin": "Desarrolla:", "a_abl": "Deriva dos veces:", "g_pp": "Potencia de una potencia: los exponentes se multiplican, no se suman.", "g_pm": "Producto de igual base: los exponentes se suman, no se multiplican.", "g_pd": "Cociente de igual base: los exponentes se restan.", "g_pf": "Potencia de un producto: también se eleva el número delante de x.", "g_pneg": "Un exponente negativo significa inverso: x⁻² = 1/x², no −x².", "g_klq": "Al elevar al cuadrado también se eleva el número delante de x: (3x)² = 9x².", "g_2ab": "El término central es 2ab: no olvides el 2.", "g_bin2": "Segundo binomio: (a − b)² = a² − 2ab + b²: el término central con menos, b² con más.", "g_bin3": "Tercer binomio: (a + b)(a − b) = a² − b²: sin término central, el menos se queda.", "g_abl1": "Regla de la potencia: el exponente pasa delante y disminuye en 1.", "g_abl0": "Un número solo (sin x) desaparece al derivar.", "g_ablx": "La derivada de x es 1: 5x pasa a ser 5."}, "zh": {"schwer": "困难：2 个错误", "noch": "找到一个错误——还差一个。", "a_pot": "化简：", "a_bin": "展开：", "a_abl": "求两次导数：", "g_pp": "幂的乘方：指数相乘，不是相加。", "g_pm": "同底数幂相乘：指数相加，不是相乘。", "g_pd": "同底数幂相除：指数相减。", "g_pf": "积的乘方：x 前面的数也要乘方。", "g_pneg": "负指数表示倒数：x⁻² = 1/x²，不是 −x²。", "g_klq": "平方时 x 前面的数也要平方：(3x)² = 9x²。", "g_2ab": "中间项是 2ab——别忘了 2。", "g_bin2": "第二个二项式公式：(a − b)² = a² − 2ab + b²——中间项是减，b² 是加。", "g_bin3": "第三个二项式公式：(a + b)(a − b) = a² − b²——没有中间项，减号保留。", "g_abl1": "幂法则：指数移到前面，再减 1。", "g_abl0": "单独的常数（不含 x）求导后为 0。", "g_ablx": "x 的导数是 1：5x 变成 5。"}, "fr": {"schwer": "Difficile : 2 erreurs", "noch": "Une erreur trouvée – il en reste une.", "a_pot": "Simplifie :", "a_bin": "Développe :", "a_abl": "Dérive deux fois :", "g_pp": "Puissance d’une puissance : on multiplie les exposants, on ne les additionne pas.", "g_pm": "Même base multipliée : on additionne les exposants, on ne les multiplie pas.", "g_pd": "Même base divisée : on soustrait les exposants.", "g_pf": "Puissance d’un produit : le nombre devant x est aussi élevé à la puissance.", "g_pneg": "Un exposant négatif signifie l’inverse : x⁻² = 1/x², pas −x².", "g_klq": "En élevant au carré, le nombre devant x est aussi élevé au carré : (3x)² = 9x².", "g_2ab": "Le terme du milieu est 2ab – n’oublie pas le 2.", "g_bin2": "Deuxième identité : (a − b)² = a² − 2ab + b² – terme du milieu en moins, b² en plus.", "g_bin3": "Troisième identité : (a + b)(a − b) = a² − b² – pas de terme du milieu, le moins reste.", "g_abl1": "Règle de la puissance : l’exposant passe devant et diminue de 1.", "g_abl0": "Un nombre seul (sans x) disparaît quand on dérive.", "g_ablx": "La dérivée de x est 1 : 5x devient 5."}, "ru": {"schwer": "Сложно: 2 ошибки", "noch": "Одна ошибка найдена – осталась ещё одна.", "a_pot": "Упрости:", "a_bin": "Раскрой скобки:", "a_abl": "Найди вторую производную:", "g_pp": "Степень степени: показатели умножаются, а не складываются.", "g_pm": "Умножение при одинаковом основании: показатели складываются, а не умножаются.", "g_pd": "Деление при одинаковом основании: показатели вычитаются.", "g_pf": "Степень произведения: число перед x тоже возводится в степень.", "g_pneg": "Отрицательный показатель – это обратная величина: x⁻² = 1/x², а не −x².", "g_klq": "При возведении в квадрат число перед x тоже возводится: (3x)² = 9x².", "g_2ab": "Средний член – 2ab: не забудь двойку.", "g_bin2": "Квадрат разности: (a − b)² = a² − 2ab + b² – средний член с минусом, b² с плюсом.", "g_bin3": "Разность квадратов: (a + b)(a − b) = a² − b² – без среднего члена, минус остаётся.", "g_abl1": "Степенное правило: показатель выносится вперёд и уменьшается на 1.", "g_abl0": "Число без x при дифференцировании исчезает.", "g_ablx": "Производная x равна 1: 5x становится 5."}, "ar": {"schwer": "صعب: خطآن", "noch": "وجدت خطأً – بقي واحد.", "a_pot": "بسّط:", "a_bin": "انشر:", "a_abl": "اشتق مرتين:", "g_pp": "قوة قوة: تُضرب الأسس ولا تُجمع.", "g_pm": "ضرب أساسات متساوية: تُجمع الأسس ولا تُضرب.", "g_pd": "قسمة أساسات متساوية: تُطرح الأسس.", "g_pf": "قوة حاصل ضرب: العدد أمام x يُرفع للقوة أيضًا.", "g_pneg": "الأس السالب يعني المقلوب: x⁻² = 1/x² وليس −x².", "g_klq": "عند التربيع يُربّع العدد أمام x أيضًا: (3x)² = 9x².", "g_2ab": "الحد الأوسط هو 2ab – لا تنسَ العدد 2.", "g_bin2": "المتطابقة الثانية: (a − b)² = a² − 2ab + b² – الحد الأوسط سالب و b² موجب.", "g_bin3": "المتطابقة الثالثة: (a + b)(a − b) = a² − b² – بلا حد أوسط ويبقى السالب.", "g_abl1": "قاعدة القوة: ينتقل الأس إلى الأمام وينقص بمقدار 1.", "g_abl0": "العدد وحده (بدون x) يختفي عند الاشتقاق.", "g_ablx": "مشتقة x هي 1: 5x تصبح 5."}, "ja": {"schwer": "むずかしい：まちがい2つ", "noch": "まちがいを1つ見つけた――あと1つ。", "a_pot": "簡単にしよう：", "a_bin": "展開しよう：", "a_abl": "2回微分しよう：", "g_pp": "累乗の累乗：指数はかける（たさない）。", "g_pm": "同じ底のかけ算：指数はたす（かけない）。", "g_pd": "同じ底のわり算：指数はひく。", "g_pf": "積の累乗：x の前の数も累乗する。", "g_pneg": "負の指数は逆数：x⁻² = 1/x²（−x² ではない）。", "g_klq": "2乗するときは x の前の数も2乗：(3x)² = 9x²。", "g_2ab": "まん中の項は 2ab――2 をわすれずに。", "g_bin2": "第2公式：(a − b)² = a² − 2ab + b²――まん中はマイナス、b² はプラス。", "g_bin3": "第3公式：(a + b)(a − b) = a² − b²――まん中の項はなく、マイナスが残る。", "g_abl1": "べき乗の微分：指数を前に出して、1 小さくする。", "g_abl0": "x のない数だけの項は、微分すると消える。", "g_ablx": "x の微分は 1：5x は 5 になる。"}, "pt": {"schwer": "Difícil: 2 erros", "noch": "Encontraste um erro – falta outro.", "a_pot": "Simplifica:", "a_bin": "Desenvolve:", "a_abl": "Deriva duas vezes:", "g_pp": "Potência de potência: os expoentes multiplicam-se, não se somam.", "g_pm": "Produto de igual base: os expoentes somam-se, não se multiplicam.", "g_pd": "Quociente de igual base: os expoentes subtraem-se.", "g_pf": "Potência de um produto: o número antes de x também é elevado.", "g_pneg": "Um expoente negativo significa inverso: x⁻² = 1/x², não −x².", "g_klq": "Ao elevar ao quadrado, o número antes de x também é elevado: (3x)² = 9x².", "g_2ab": "O termo do meio é 2ab – não esqueças o 2.", "g_bin2": "Segundo caso notável: (a − b)² = a² − 2ab + b² – termo do meio com menos, b² com mais.", "g_bin3": "Terceiro caso notável: (a + b)(a − b) = a² − b² – sem termo do meio, o menos fica.", "g_abl1": "Regra da potência: o expoente passa para a frente e diminui 1.", "g_abl0": "Um número sozinho (sem x) desaparece ao derivar.", "g_ablx": "A derivada de x é 1: 5x passa a 5."}, "it": {"schwer": "Difficile: 2 errori", "noch": "Un errore trovato – ne manca un altro.", "a_pot": "Semplifica:", "a_bin": "Sviluppa:", "a_abl": "Deriva due volte:", "g_pp": "Potenza di una potenza: gli esponenti si moltiplicano, non si sommano.", "g_pm": "Prodotto con la stessa base: gli esponenti si sommano, non si moltiplicano.", "g_pd": "Quoziente con la stessa base: gli esponenti si sottraggono.", "g_pf": "Potenza di un prodotto: anche il numero davanti a x va elevato.", "g_pneg": "Un esponente negativo significa reciproco: x⁻² = 1/x², non −x².", "g_klq": "Elevando al quadrato si eleva anche il numero davanti a x: (3x)² = 9x².", "g_2ab": "Il termine centrale è 2ab – non dimenticare il 2.", "g_bin2": "Secondo prodotto notevole: (a − b)² = a² − 2ab + b² – termine centrale con meno, b² con più.", "g_bin3": "Terzo prodotto notevole: (a + b)(a − b) = a² − b² – niente termine centrale, il meno resta.", "g_abl1": "Regola della potenza: l’esponente va davanti e diminuisce di 1.", "g_abl0": "Un numero da solo (senza x) sparisce derivando.", "g_ablx": "La derivata di x è 1: 5x diventa 5."}}; for(var l in X) if(TX[l]) for(var k in X[l]) TX[l][k] = X[l][k]; })();
  (function(){ var I = {"de": "In zwei Zeilen steckt je ein Fehler. Tippe beide falschen Zeilen an.", "en": "Two lines each contain a mistake. Tap both wrong lines.", "es": "Dos líneas tienen un error cada una. Toca las dos líneas incorrectas.", "zh": "有两行各有一个错误。把两行错的都点出来。", "fr": "Deux lignes contiennent chacune une erreur. Touche les deux lignes fausses.", "ru": "В двух строках есть по ошибке. Нажми на обе неверные строки.", "ar": "في سطرين خطأ في كل منهما. اضغط على السطرين الخاطئين.", "ja": "2つの行にそれぞれまちがいがある。まちがっている2行をタップしよう。", "pt": "Duas linhas têm um erro cada. Toca nas duas linhas erradas.", "it": "Due righe contengono un errore ciascuna. Tocca entrambe le righe sbagliate."}; for(var l in I) if(TX[l]) TX[l].intro2 = I[l]; })();
  function L(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || document.documentElement.lang || "de"; l = String(l).slice(0, 2); return TX[l] ? l : "de"; }
  function tx(k, v){ var s = TX[L()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function R(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(a){ return a[Math.floor(Math.random() * a.length)]; }
  function ggT(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }
  function n(v){ return v < 0 ? "−" + Math.abs(v) : String(v); }
  function kl(v){ return v < 0 ? "(" + n(v) + ")" : String(v); }
  function br(z, nn){ return '<span class="ff-b"><span>' + z + "</span><span>" + nn + "</span></span>"; }
  function brK(z, nn){ var g = ggT(z, nn); z /= g; nn /= g; if(nn < 0){ z = -z; nn = -nn; } return nn === 1 ? n(z) : (z < 0 ? "−" + br(-z, nn) : br(z, nn)); }

  // ---------- Gleichungen (MS_GL aus /gleichungen/gen.js) ----------
  function wert(h, x){
    var s = String(h).replace(/<span class="gl-fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "(($1)/($2))").replace(/<[^>]+>/g, "")
      .replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/").replace(/(\d)\s*x/g, "$1*x").replace(/(\d)\s*\(/g, "$1*(").replace(/\)\s*\(/g, ")*(").replace(/\)\s*x/g, ")*x");
    try { return Function("x", "return " + s)(x); } catch(e){ return NaN; }
  }
  function lin(h){ var b = wert(h, 0), a = wert(h, 1) - b; if(!isFinite(a) || !isFinite(b) || Math.abs(wert(h, 2) - (2 * a + b)) > 1e-9) return null; return { a: Math.round(a * 1e9) / 1e9, b: Math.round(b * 1e9) / 1e9 }; }
  function axTxt(a){ return a === 1 ? "x" : a === -1 ? "−x" : n(a) + "x"; }
  function genGl(){
    for(var vers = 0; vers < 60; vers++){
      var A = MS_GL.neu(W([1, 2, 2, 3, 4])), Z = A.zeilen, kand = [];
      for(var k = 1; k < Z.length; k++){
        var zl = lin(Z[k].L), zr = lin(Z[k].R); if(!zl || !zr || zr.a !== 0) continue;
        var vor = Z[k - 1].op || "", m;
        if((m = /^\| ([+−]) (\d+)$/.exec(vor)) && Z[k].R.slice(-(m[2].length + 3)) === " " + m[1] + " " + m[2]) kand.push({ k: k, art: "vz", m: m });
        if(/^−?\d+$/.test(Z[k].R) && k > 1) kand.push({ k: k, art: "rech" });
        if(vor === "#kl" && /^(−?\d*)x ([+−]) (\d+)$/.test(Z[k].L)) kand.push({ k: k, art: "kl" });
      }
      if(!kand.length) continue;
      var c = W(kand), z = Z[c.k], neu = { L: z.L, R: z.R }, grund = "g_" + c.art;
      if(c.art === "vz") neu.R = z.R.slice(0, -(c.m[2].length + 3)) + " " + (c.m[1] === "+" ? "−" : "+") + " " + c.m[2];
      else if(c.art === "rech"){ var v = +z.R.replace("−", "-"), f = W([v + W([-2, -1, 1, 2]), -v, v + 10 * W([-1, 1])]); if(f === v) continue; neu.R = n(f); }
      else { var mm = /^(−?\d*)x ([+−]) (\d+)$/.exec(z.L), ki = /\(x ([+−]) (\d+)\)/.exec(Z[c.k - 1].L); if(!ki || ki[2] === mm[3]) continue; neu.L = mm[1] + "x " + mm[2] + " " + ki[2]; }
      var ln = lin(neu.L), rn = lin(neu.R); if(!ln || !rn || !ln.a) continue;
      var xs = (rn.b - ln.b) / ln.a; if(Math.abs(xs - A.x) < 1e-9) continue;
      // Zeilen bis zum Fehler, dann folgerichtig mit dem Fehler weiterrechnen
      var zeilen = Z.slice(0, c.k).map(function(q){ return { L: q.L, R: q.R, op: q.op }; }), fz = { L: neu.L, R: neu.R, op: "" };
      zeilen.push(fz);
      var val = rn.b, cur = fz;
      if(ln.b !== 0){ cur.op = "| " + (ln.b > 0 ? "− " : "+ ") + Math.abs(ln.b); val = rn.b - ln.b; cur = { L: axTxt(ln.a), R: n(val), op: "" }; zeilen.push(cur); }
      else if(!/^−?\d+$/.test(neu.R)){ cur = { L: neu.L, R: n(val), op: "" }; zeilen.push(cur); }
      if(ln.a !== 1){ cur.op = ln.a === -1 ? "| · (−1)" : "| : " + kl(ln.a); zeilen.push({ L: "x", R: Number.isInteger(val / ln.a) ? n(val / ln.a) : brK(val, ln.a), op: "" }); }
      return { aufg: "a_gl", zeilen: zeilen.map(function(q){ return { h: q.L + " = " + q.R, op: q.op && window.MS_GL && MS_GL.op ? MS_GL.op(q.op) : (q.op || "") }; }),
        falsch: c.k, richtig: z.L + " = " + z.R, grund: grund };
    }
    return null;
  }

  // ---------- Bruchrechnen ----------
  function genBr(){
    var art = W(["add", "add", "sub", "mul", "div"]);
    if(art === "add" || art === "sub"){
      var b = W([2, 3, 4, 5, 6]), d = W([3, 4, 5, 6, 8].filter(function(v){ return v !== b && v % b && b % v; })), N = b * d / ggT(b, d), a = R(1, b - 1), c = R(1, d - 1);
      while(ggT(a, b) > 1) a = R(1, b - 1); while(ggT(c, d) > 1) c = R(1, d - 1);
      if(art === "sub" && a / b <= c / d){ var tb = b; b = d; d = tb; var ta = a; a = c; c = ta; }
      var k1 = N / b, k2 = N / d, s = art === "add" ? 1 : -1, op = art === "add" ? " + " : " − ";
      var fehler = W(art === "add" ? ["zn", "erw", "nenn", "kuerz"] : ["erw", "nenn", "kuerz"]), A = a * k1, C = c * k2, Z = [br(a, b) + op + br(c, d)];
      if(fehler === "zn"){ var zz = a + c, nn = b + d; Z.push(br(a + " + " + c, b + " + " + d)); Z.push(br(zz, nn)); if(ggT(zz, nn) > 1) Z.push(brK(zz, nn)); return { aufg: "a_br", zeilen: Z.map(h1), falsch: 1, richtig: br(A, N) + op + br(C, N), grund: "g_zn" }; }
      var A1 = fehler === "erw" ? a : A;
      Z.push(br(A1, N) + op + br(C, N));
      var zs = A1 + s * C, Nn = fehler === "nenn" ? 2 * N : N;
      if(zs <= 0) return genBr();
      Z.push(fehler === "nenn" ? br(A1 + (s > 0 ? " + " : " − ") + C, N + " + " + N) : br(A1 + (s > 0 ? " + " : " − ") + C, N));
      Z.push(br(zs, Nn));
      var g = ggT(zs, Nn);
      if(fehler === "kuerz"){
        // nur den Zähler gekürzt, den Nenner nicht – geht nur, wenn sich das Ergebnis kürzen lässt
        if(g === 1) return genBr();
        Z.push(br(zs / g, Nn)); return { aufg: "a_br", zeilen: Z.map(h1), falsch: Z.length - 1, richtig: brK(zs, Nn), grund: "g_kuerz" };
      }
      if(g > 1) Z.push(brK(zs, Nn));
      return { aufg: "a_br", zeilen: Z.map(h1), falsch: fehler === "erw" ? 1 : 2, richtig: fehler === "erw" ? br(A, N) + op + br(C, N) : br(A + (s > 0 ? " + " : " − ") + C, N), grund: "g_" + fehler };
    }
    var a2 = R(1, 5), b2 = R(2, 7), c2 = R(1, 5), d2 = R(2, 7);
    while(ggT(a2, b2) > 1) b2 = R(2, 7); while(ggT(c2, d2) > 1) d2 = R(2, 7);
    if(art === "mul"){
      // Fehler: über Kreuz malgenommen
      var Z2 = [br(a2, b2) + " · " + br(c2, d2), br(a2 + " · " + d2, b2 + " · " + c2), br(a2 * d2, b2 * c2)];
      if(ggT(a2 * d2, b2 * c2) > 1) Z2.push(brK(a2 * d2, b2 * c2));
      if(a2 * d2 * b2 * d2 === a2 * c2 * b2 * c2) return genBr();
      return { aufg: "a_br", zeilen: Z2.map(h1), falsch: 1, richtig: br(a2 + " · " + c2, b2 + " · " + d2), grund: "g_mal" };
    }
    // geteilt: Fehler – nicht mit dem Kehrwert, sondern direkt malgenommen
    if(c2 * c2 === d2 * d2) d2++;
    var Z3 = [br(a2, b2) + " : " + br(c2, d2), br(a2, b2) + " · " + br(c2, d2), br(a2 * c2, b2 * d2)];
    if(ggT(a2 * c2, b2 * d2) > 1) Z3.push(brK(a2 * c2, b2 * d2));
    return { aufg: "a_br", zeilen: Z3.map(h1), falsch: 1, richtig: br(a2, b2) + " · " + br(d2, c2), grund: "g_kehr" };
  }
  function h1(h, i){ return { h: (i ? "= " : "") + h, op: "" }; }

  // ---------- Terme ----------
  function sum(T){ // [[Zahl, "x"|"x²"|"y"|""], …] → Text
    var o = ""; T.forEach(function(p){ var c = p[0], v = p[1]; if(!c) return; var a = Math.abs(c), s = (a === 1 && v ? "" : String(a)) + v;
      o += o ? (c < 0 ? " − " : " + ") + s : (c < 0 ? "−" : "") + s; }); return o || "0"; }
  function genTe(){
    var art = R(1, 5), a, b, c, d, Z, f, ok;
    if(art === 1){ // 3(x + 2) + 2x − 4
      a = R(2, 5); b = R(1, 6); c = R(1, 4); d = R(1, 7);
      Z = [a + "(x + " + b + ") + " + (c === 1 ? "" : c) + "x − " + d];
      ok = sum([[a, "x"], [a * b, ""], [c, "x"], [-d, ""]]); f = sum([[a, "x"], [b, ""], [c, "x"], [-d, ""]]);
      Z.push(f); Z.push(sum([[a + c, "x"], [b - d, ""]]));
      return { aufg: "a_te", zeilen: Z.map(h1), falsch: 1, richtig: ok, grund: "g_kl" };
    }
    if(art === 2){ // 2x · 3x + x² + 4x – Fehler: x · x = x
      a = R(2, 5); b = R(2, 4); c = R(1, 4); d = R(1, 6);
      Z = [a + "x · " + b + "x + " + (c === 1 ? "" : c) + "x² + " + d + "x", sum([[a * b, "x"], [c, "x²"], [d, "x"]]), sum([[c, "x²"], [a * b + d, "x"]])];
      return { aufg: "a_te", zeilen: Z.map(h1), falsch: 1, richtig: sum([[a * b, "x²"], [c, "x²"], [d, "x"]]), grund: "g_pot" };
    }
    if(art === 3){ // −(2a − 3b) + 4a  (mit x und y)
      a = R(2, 6); b = R(2, 6); c = R(1, 7);
      Z = ["−(" + a + "x − " + b + "y) + " + c + "x", sum([[-a, "x"], [-b, "y"], [c, "x"]]), sum([[c - a, "x"], [-b, "y"]])];
      return { aufg: "a_te", zeilen: Z.map(h1), falsch: 1, richtig: sum([[-a, "x"], [b, "y"], [c, "x"]]), grund: "g_minus" };
    }
    if(art === 4){ // 5x − x + 2y + 3x → Sorten
      a = R(3, 7); b = R(2, 6); c = R(1, 4);
      Z = [a + "x − x + " + b + "y + " + c + "x", sum([[a - 1 + c, "x"], [b, "y"]]), (a - 1 + c + b) + "xy"];
      return { aufg: "a_te", zeilen: Z.map(h1), falsch: 2, richtig: sum([[a - 1 + c, "x"], [b, "y"]]), grund: "g_sorte" };
    }
    a = R(1, 6); // (x + a)²
    Z = ["(x + " + a + ")²", "(x + " + a + ")(x + " + a + ")", "x² + " + (a * a)];
    return { aufg: "a_te", zeilen: Z.map(h1), falsch: 2, richtig: "x² + " + (2 * a) + "x + " + (a * a), grund: "g_binom" };
  }


  // ---------- Potenzen ----------
  function hx(e, k){ return (k == null ? "" : k) + "x<sup>" + e + "</sup>"; }
  function genPot(){
    var art = R(1, 4), Z, f;
    if(art === 1){ // (x^a)^b · x^c
      var a = R(2, 4), b = R(2, 3), c = R(2, 5), pos = W([1, 3]);
      if(a === 2 && b === 2) a = R(3, 4); // (x²)²: 2 + 2 = 2 · 2 wäre gar kein Fehler
      var e1 = pos === 1 ? a + b : a * b;
      Z = ["(x<sup>" + a + "</sup>)<sup>" + b + "</sup> · " + hx(c), hx(pos === 1 ? a + " + " + b : a + " · " + b) + " · " + hx(c), hx(e1) + " · " + hx(c)];
      var e2 = pos === 3 ? e1 * c : e1 + c;
      Z.push(hx(pos === 3 ? e1 + " · " + c : e1 + " + " + c)); Z.push(hx(e2));
      return { aufg: "a_pot", zeilen: Z.map(h1), falsch: pos, richtig: pos === 1 ? hx(a + " · " + b) + " · " + hx(c) : hx(e1 + " + " + c), grund: pos === 1 ? "g_pp" : "g_pm" };
    }
    if(art === 2){ // x^a · x^b : x^c
      var a2 = R(2, 5), b2 = R(2, 5), c2 = R(2, 4), pos2 = W([1, 3]);
      var s2 = pos2 === 1 ? a2 * b2 : a2 + b2;
      if(pos2 === 1 && s2 === a2 + b2) return genPot();
      Z = [hx(a2) + " · " + hx(b2) + " : " + hx(c2), hx(pos2 === 1 ? a2 + " · " + b2 : a2 + " + " + b2) + " : " + hx(c2), hx(s2) + " : " + hx(c2)];
      var r2 = pos2 === 3 ? s2 + c2 : s2 - c2;
      Z.push(hx(pos2 === 3 ? s2 + " + " + c2 : s2 + " − " + c2)); Z.push(r2 === 1 ? "x" : r2 === 0 ? "1" : hx(r2));
      return { aufg: "a_pot", zeilen: Z.map(h1), falsch: pos2, richtig: pos2 === 1 ? hx(a2 + " + " + b2) + " : " + hx(c2) : hx(s2 + " − " + c2), grund: pos2 === 1 ? "g_pm" : "g_pd" };
    }
    if(art === 3){ // (k x^a)^n
      var k = R(2, 3), a3 = R(2, 4), n3 = R(2, 3), pos3 = W([1, 2]), K = Math.pow(k, n3);
      var faktor = pos3 === 1 ? k : (k * n3 === K ? K + 1 : k * n3);
      Z = ["(" + k + "x<sup>" + a3 + "</sup>)<sup>" + n3 + "</sup>", (pos3 === 1 ? String(k) : k + "<sup>" + n3 + "</sup>") + " · x<sup>" + a3 + " · " + n3 + "</sup>", faktor + " · " + hx(a3 * n3), hx(a3 * n3, faktor)];
      return { aufg: "a_pot", zeilen: Z.map(h1), falsch: pos3, richtig: pos3 === 1 ? k + "<sup>" + n3 + "</sup> · x<sup>" + a3 + " · " + n3 + "</sup>" : K + " · " + hx(a3 * n3), grund: pos3 === 1 ? "g_pf" : "g_rech" };
    }
    // x^a : x^(a+k) = x^(−k) = 1/x^k
    var a4 = R(2, 5), k4 = R(2, 4);
    Z = [hx(a4) + " : " + hx(a4 + k4), hx(a4 + " − " + (a4 + k4)), hx("−" + k4), "−" + hx(k4)];
    return { aufg: "a_pot", zeilen: Z.map(h1), falsch: 3, richtig: br("1", hx(k4)), grund: "g_pneg" };
  }

  // ---------- Binome ----------
  function px(p){ return (p === 1 ? "" : p) + "x"; }
  // 19.12.2026 (Rückmeldung Markus): (x)² ohne Klammer schreiben – nur (2x)² braucht sie
  function qx(p){ return p === 1 ? "x²" : "(" + p + "x)²"; }
  function genBin(){
    var art = R(1, 3), p = R(1, 4), q = R(1, 6), Z;
    var A = qx(p), P2 = p * p;
    if(art === 1){ // (px + q)²
      var pos = W(["mitte", "klq", "zwei"]);
      if(pos === "mitte"){ Z = ["(" + px(p) + " + " + q + ")²", A + " + " + q + "²", sum([[P2, "x²"], [q * q, ""]])];
        return { aufg: "a_bin", zeilen: Z.map(h1), falsch: 1, richtig: A + " + 2 · " + px(p) + " · " + q + " + " + q + "²", grund: "g_binom" }; }
      if(pos === "klq" && p === 1) p = R(2, 4);
      A = qx(p); P2 = p * p;
      var a2 = pos === "klq" ? p : P2, m2 = pos === "zwei" ? p * q : 2 * p * q;
      Z = ["(" + px(p) + " + " + q + ")²", A + " + 2 · " + px(p) + " · " + q + " + " + q + "²", sum([[a2, "x²"], [m2, "x"], [q * q, ""]])];
      return { aufg: "a_bin", zeilen: Z.map(h1), falsch: 2, richtig: sum([[P2, "x²"], [2 * p * q, "x"], [q * q, ""]]), grund: pos === "klq" ? "g_klq" : "g_2ab" };
    }
    if(art === 2){ // (px − q)²
      var pos2 = W(["vz", "vz2"]), m = pos2 === "vz" ? " + " : " − ", e = pos2 === "vz2" ? " − " : " + ";
      Z = ["(" + px(p) + " − " + q + ")²", A + m + "2 · " + px(p) + " · " + q + e + q + "²", sum([[P2, "x²"], [(pos2 === "vz" ? 2 : -2) * p * q, "x"], [(pos2 === "vz2" ? -1 : 1) * q * q, ""]])];
      return { aufg: "a_bin", zeilen: Z.map(h1), falsch: 1, richtig: A + " − 2 · " + px(p) + " · " + q + " + " + q + "²", grund: "g_bin2" };
    }
    // (px + q)(px − q)
    var pos3 = W(["plus", "mitte"]);
    Z = ["(" + px(p) + " + " + q + ")(" + px(p) + " − " + q + ")"];
    if(pos3 === "plus"){ Z.push(A + " + " + q + "²"); Z.push(sum([[P2, "x²"], [q * q, ""]])); }
    else { Z.push(A + " + 2 · " + px(p) + " · " + q + " − " + q + "²"); Z.push(sum([[P2, "x²"], [2 * p * q, "x"], [-q * q, ""]])); }
    // richtig: b · (−b) ausgeschrieben (die gemischten Glieder heben sich weg) – „− 3²“ war für viele verwirrend
    return { aufg: "a_bin", zeilen: Z.map(h1), falsch: 1, richtig: A + " + " + q + " · (−" + q + ")", grund: "g_bin3" };
  }

  // ---------- Ableitungen ----------
  function ptx(T){ // [[Koeffizient, Hochzahl], …] absteigend → 3x⁴ − 2x³ + 5x − 7
    var o = ""; T.forEach(function(t){ var c = t[0], e = t[1]; if(!c) return; var a = Math.abs(c), v = e === 0 ? "" : e === 1 ? "x" : "x<sup>" + e + "</sup>", z = (a === 1 && e ? "" : String(a)) + v;
      o += o ? (c < 0 ? " − " : " + ") + z : (c < 0 ? "−" : "") + z; }); return o || "0"; }
  function ableiten(T){ return T.filter(function(t){ return t[1] > 0; }).map(function(t){ return [t[0] * t[1], t[1] - 1]; }); }
  function genAbl(){
    var n = W([3, 4]), T = [[W([-3, -2, 2, 3, 4]), n], [W([-5, -2, 2, 3]), 2], [W([-4, -1, 2, 5, 6]), 1], [W([-7, -3, 2, 5, 8]), 0]];
    var pos = W(["abl1", "abl0", "ablx", "rech", "f2"]), Z = ["f(x) = " + ptx(T)];
    // Zeile 1: f′ als „Hochzahl · Koeffizient“, ggf. mit Fehler
    var D = [], teile = [];
    T.forEach(function(t, i){
      var c = t[0], e = t[1];
      if(e === 0){ if(pos === "abl0"){ D.push([c, 0]); teile.push({ s: c < 0 ? "−" : "+", txt: String(Math.abs(c)) }); } return; }
      if(e === 1){ if(pos === "ablx"){ D.push([c, 1]); teile.push({ s: c < 0 ? "−" : "+", txt: (Math.abs(c) === 1 ? "" : Math.abs(c)) + "x" }); } else { D.push([c, 0]); teile.push({ s: c < 0 ? "−" : "+", txt: String(Math.abs(c)) }); } return; }
      var ne = pos === "abl1" && i === 0 ? e : e - 1;
      D.push([c * e, ne]); teile.push({ s: c < 0 ? "−" : "+", txt: e + " · " + Math.abs(c) + (ne === 1 ? "x" : "x<sup>" + ne + "</sup>") });
    });
    var z1 = teile.map(function(t, i){ return i ? " " + t.s + " " + t.txt : (t.s === "−" ? "−" : "") + t.txt; }).join("");
    Z.push("f′(x) = " + z1);
    // gleiche Hochzahlen zusammenfassen (z. B. „+ 5 − 7“ → „− 2“), wie man es beim Vereinfachen tut
    var D2 = []; D.forEach(function(d){ var f = D2.filter(function(x){ return x[1] === d[1]; })[0]; if(f) f[0] += d[0]; else D2.push(d.slice()); });
    if(pos === "rech"){ D2[0] = [D2[0][0] + W([-2, 2, 1]) * (D2[0][0] > 0 ? 1 : -1), D2[0][1]]; }
    Z.push("f′(x) = " + ptx(D2));
    var F2 = ableiten(D2);
    if(pos === "f2"){ var last = D2[D2.length - 1]; if(last[1] === 0 && last[0]) F2.push([last[0], 0]); else return genAbl(); }
    Z.push("f″(x) = " + ptx(F2));
    var richtigD = ableiten(T);
    var falsch = { abl1: 1, abl0: 1, ablx: 1, rech: 2, f2: 3 }[pos];
    var richtig = falsch === 1 ? "f′(x) = " + T.filter(function(t){ return t[1] > 0; }).map(function(t, i){ var c = t[0], e = t[1], txt = e === 1 ? String(Math.abs(c)) : e + " · " + Math.abs(c) + (e - 1 === 1 ? "x" : "x<sup>" + (e - 1) + "</sup>"); return i ? (c < 0 ? " − " : " + ") + txt : (c < 0 ? "−" : "") + txt; }).join("")
      : falsch === 2 ? "f′(x) = " + ptx(D) : "f″(x) = " + ptx(ableiten(D2));
    if(Z[falsch] === richtig) return genAbl();
    return { aufg: "a_abl", zeilen: Z.map(function(h, i){ return { h: h, op: "" }; }), falsch: falsch, richtig: richtig, grund: "g_" + pos.replace("f2", "abl0") };
  }


  // ---------- Eingabe prüfen: kleiner Parser (+ − · : ^, Klammern, x und y, Malpunkt darf fehlen) ----------
  function ausHtml(h){
    return String(h).replace(/<sup>(.*?)<\/sup>/g, "^($1)")
      .replace(/<span class="(?:ff-b|gl-fr)"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "(($1)/($2))").replace(/<[^>]+>/g, "").replace(/&nbsp;|&thinsp;/g, " ");
  }
  function normal(s){
    return String(s).replace(/[−–]/g, "-").replace(/[·×*]/g, "*").replace(/[:÷]/g, "/").replace(/,/g, ".").replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/[⁰¹⁴⁵⁶⁷⁸⁹]+/g, function(m){ return "^" + m.split("").map(function(c){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c); }).join(""); }).replace(/X/g, "x").replace(/Y/g, "y");
  }
  function parse(src){ // → Funktion (x, y) oder null
    var s = normal(src).replace(/\s+/g, ""), i = 0;
    if(!s || /[^0-9.xy+\-*/^()]/.test(s)) return null;
    function sieh(){ return s.charAt(i); }
    function zahlOderVar(){ var c = sieh();
      if(c === "("){ i++; var e = summe(); if(sieh() !== ")") throw 0; i++; return e; }
      if(c === "x" || c === "y"){ i++; return function(v){ return v[c]; }; }
      var m = /^\d+(\.\d+)?|^\.\d+/.exec(s.slice(i)); if(!m) throw 0; i += m[0].length; var z = +m[0]; return function(){ return z; }; }
    function potenz(){ var b = zahlOderVar(); if(sieh() === "^"){ i++; var e = vorz(); return function(v){ return Math.pow(b(v), e(v)); }; } return b; }
    function vorz(){ if(sieh() === "-"){ i++; var a = vorz(); return function(v){ return -a(v); }; } if(sieh() === "+"){ i++; return vorz(); } return potenz(); }
    function produkt(){ var a = vorz();
      for(;;){ var c = sieh();
        if(c === "*" || c === "/"){ i++; var b = vorz(); a = (function(a, b, c){ return c === "*" ? function(v){ return a(v) * b(v); } : function(v){ return a(v) / b(v); }; })(a, b, c); }
        else if(/[0-9.xy(]/.test(c) && c){ var d = potenz(); a = (function(a, d){ return function(v){ return a(v) * d(v); }; })(a, d); }
        else return a; } }
    function summe(){ var a = produkt();
      while(sieh() === "+" || sieh() === "-"){ var c = s.charAt(i++), b = produkt(); a = (function(a, b, c){ return c === "+" ? function(v){ return a(v) + b(v); } : function(v){ return a(v) - b(v); }; })(a, b, c); }
      return a; }
    try { var f = summe(); return i === s.length ? f : null; } catch(e){ return null; }
  }
  var PUNKTE = [{ x: 0.7, y: 1.9 }, { x: 1.3, y: -0.6 }, { x: -2.1, y: 0.4 }, { x: 2.9, y: 2.3 }, { x: -0.45, y: -1.7 }];
  function gleichWert(f, g){ return PUNKTE.every(function(p){ var a = f(p), b = g(p); return isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a)); }); }
  // Ergebnis: "ok" | "nein" | "gl" (Gleichung ohne „=“) | "ung" (nicht lesbar)
  function pruefeEingabe(aufg, richtigHtml, ein){
    var r = ausHtml(richtigHtml), e = String(ein || "").trim().replace(/^=\s*/, "");
    if(!e) return "ung";
    if(aufg === "a_abl"){ r = r.slice(r.lastIndexOf("=") + 1); e = e.slice(e.lastIndexOf("=") + 1); }
    if(aufg === "a_gl"){
      var rt = r.split("="), et = e.split("="); if(et.length !== 2) return parse(e) ? "gl" : "ung";
      var rl = parse(rt[0]), rr = parse(rt[1]), el = parse(et[0]), er = parse(et[1]); if(!el || !er) return "ung"; if(!rl || !rr) return "nein";
      return (gleichWert(rl, el) && gleichWert(rr, er)) || (gleichWert(rl, er) && gleichWert(rr, el)) ? "ok" : "nein";
    }
    var fr = parse(r), fe = parse(e); if(!fe) return "ung"; if(!fr) return "nein";
    return gleichWert(fr, fe) ? "ok" : "nein";
  }

  // ---------- Stufe „Schwer“: zweiter Fehler in der letzten Zeile (ein Rechenfehler, die Zeile davor stimmt) ----------
  function zweiterFehler(A){
    if(!A || A.falsch >= A.zeilen.length - 1) return null;
    var letzte = A.zeilen.length - 1, h = A.zeilen[letzte].h, teile = h.split(/(<[^>]+>)/), kand = [];
    teile.forEach(function(tk, i){ if(tk.charAt(0) === "<") return; var re = /\d+/g, m; while((m = re.exec(tk))) kand.push({ i: i, at: m.index, len: m[0].length, v: +m[0] }); });
    if(!kand.length) return null;
    var c = W(kand), neu = c.v + W([1, 2, -1]) ; if(neu < 0 || neu === c.v) neu = c.v + 1;
    teile[c.i] = teile[c.i].slice(0, c.at) + neu + teile[c.i].slice(c.at + c.len);
    var B = { aufg: A.aufg, zeilen: A.zeilen.map(function(z){ return { h: z.h, op: z.op }; }), falsch: [A.falsch, letzte], richtig: [A.richtig, h.replace(/^= /, "")], grund: [A.grund, "g_rech"] };
    B.zeilen[letzte].h = teile.join("");
    return B;
  }

  // ---------- Karte ----------
  var weg = location.pathname.split("/").filter(Boolean)[0] || "";
  var GEN = { gleichungen: genGl, terme: genTe, brueche: genBr, potenzen: genPot, binome: genBin, differential: genAbl }[weg];
  if(!GEN) return;
  var css = document.createElement("style");
  css.textContent = ".ff-karte{max-width:900px;margin:22px auto;padding:16px;border:2px solid #b0b0b8;border-radius:16px;background:#fff;color:#1f2937;box-sizing:border-box;text-align:start}" +
    ".ff-karte h2{margin:0 0 6px;color:#b45309;font-size:21px}.ff-karte p{margin:6px 0;line-height:1.45}.ff-aufg{font-weight:700}" +
    ".ff-zeilen{display:flex;flex-direction:column;gap:6px;margin:10px 0}.ff-z{display:flex;align-items:center;gap:14px;justify-content:space-between;width:100%;text-align:start;font:600 20px system-ui,sans-serif;padding:8px 12px;border:2px solid #d7dde6;border-radius:10px;background:#f8fafc;color:#1e293b;cursor:pointer;box-shadow:none;min-height:0}" +
    ".ff-z:hover{border-color:#94a3b8}.ff-z:disabled{cursor:default}.ff-z .ff-op{font-size:15px;color:#c2410c;font-weight:700;white-space:nowrap}.ff-z.ff-nein{border-color:#94a3b8;background:#f1f5f9;opacity:.75}" +
    ".ff-z.ff-ja{border-color:#dc2626;background:#fef2f2}.ff-z.ff-ja::after{content:'✗';color:#dc2626;font-weight:900}" +
    ".ff-b{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .1em}.ff-b>span:first-child{border-bottom:2px solid currentColor;padding:0 .2em}.ff-b>span:last-child{padding:0 .2em}" +
    ".ff-msg{font-weight:700}.ff-msg.gut{color:#15803d}.ff-msg.schlecht{color:#b45309}.ff-korr{background:#ecfdf5;border:2px solid #86efac;border-radius:10px;padding:8px 12px}.ff-korr b{font-size:19px}" +
    ".ff-knoepfe{display:flex;flex-wrap:wrap;gap:8px}.ff-knoepfe button{width:auto;font:700 15px system-ui,sans-serif;padding:8px 14px;border-radius:999px;border:2px solid #b45309;background:#fff7ed;color:#9a3412;cursor:pointer;box-shadow:none;min-height:0}" +
    ".ff-ein{background:#fffbeb;border:2px solid #fcd34d;border-radius:10px;padding:8px 12px;margin:6px 0}.ff-ein label{font-weight:700;display:block;margin-bottom:6px}.ff-ein-z{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
    ".ff-ein input{flex:1 1 220px;min-width:0;font:600 19px system-ui,sans-serif;padding:7px 10px;border:2px solid #b0b0b8;border-radius:8px;background:#fff;color:#111827;box-sizing:border-box}.ff-ein input:focus{outline:none;border-color:#b45309}" +
    ".ff-ein button{width:auto;font:700 15px system-ui,sans-serif;padding:8px 14px;border-radius:999px;border:2px solid #b45309;background:#b45309;color:#fff;cursor:pointer;box-shadow:none;min-height:0}.ff-ein button.ff-leise{background:#fff7ed;color:#9a3412}" +
    "body.night .ff-ein{background:#2a2110;border-color:#a16207;color:#fde68a}body.night .ff-ein input{background:#0f172a;color:#f1f5f9;border-color:#64748b}body.night .ff-ein button.ff-leise{background:#1f2937;color:#fdba74}" +
    ".ff-stand{color:#64748b;font-size:14px}.ff-schwer{display:inline-flex;gap:6px;align-items:center;font-weight:700;cursor:pointer}" +
    "body.night .ff-karte{background:#111827;color:#e5e7eb;border-color:#475569}body.night .ff-karte h2{color:#fbbf24}body.night .ff-z{background:#1e293b;color:#f1f5f9;border-color:#475569}" +
    "body.night .ff-z.ff-ja{background:#3f1d1d;border-color:#f87171}body.night .ff-z.ff-nein{background:#0f172a}body.night .ff-korr{background:#052e1c;border-color:#15803d}body.night .ff-knoepfe button{background:#1f2937;color:#fdba74;border-color:#b45309}" +
    "body.night .ff-msg.gut{color:#86efac}body.night .ff-msg.schlecht{color:#fdba74}";
  document.head.appendChild(css);
  var sec = document.createElement("section"); sec.className = "ff-karte"; sec.id = "fehlerFinden";
  var S = { A: null, versuche: 0, fertig: false, getippt: [], gefunden: [], r: 0, n: 0, k: 0, msg: "", schwer: false, korr: {}, ein: {}, kmsg: {} };
  try { S.schwer = localStorage.getItem("msFFSchwer") === "1"; } catch(e){}
  function liste(x){ return Array.isArray(x) ? x : [x]; }
  function neu(){
    var A = null;
    for(var i = 0; i < 40 && !A; i++){ try { A = GEN(); if(A && S.schwer) A = zweiterFehler(A); } catch(e){ A = null; } }
    S.A = A; S.versuche = 0; S.fertig = false; S.getippt = []; S.gefunden = []; S.msg = ""; S.korr = {}; S.ein = {}; S.kmsg = {}; S.aufgedeckt = false; malen(); }
  function malen(){
    var A = S.A; sec.dir = L() === "ar" ? "rtl" : "ltr";
    if(!A){ sec.innerHTML = ""; return; }
    var F = liste(A.falsch), RI = liste(A.richtig), G = liste(A.grund);
    var h = "<h2>" + tx("t") + '</h2><p><label class="ff-schwer"><input type="checkbox" data-a="schwer"' + (S.schwer ? " checked" : "") + "> " + tx("schwer") + "</label></p><p>" + tx(S.schwer ? "intro2" : "intro") + '</p><p class="ff-aufg">' + tx(A.aufg) + "</p>" + '<div class="ff-zeilen" dir="ltr">';
    A.zeilen.forEach(function(z, i){
      var gef = S.gefunden.indexOf(i) >= 0 || (S.fertig && F.indexOf(i) >= 0);
      var cls = gef ? " ff-ja" : S.getippt.indexOf(i) >= 0 ? " ff-nein" : "";
      h += '<button type="button" class="ff-z' + cls + '" data-i="' + i + '"' + (S.fertig || gef || i === 0 ? " disabled" : "") + "><span>" + z.h + '</span><span class="ff-op">' + (z.op || "") + "</span></button>";
    });
    h += "</div>";
    if(S.msg) h += '<p class="ff-msg ' + (S.msg === "nein" ? "schlecht" : "gut") + '">' + tx(S.msg) + "</p>";
    // gefundene Fehler: erst selbst korrigieren (Eingabe), „Lösung zeigen“ oder „Fehler zeigen“ deckt auf
    F.forEach(function(fi, k){
      if(!(S.fertig || S.gefunden.indexOf(fi) >= 0)) return;
      var st = S.korr[k];
      if(st === "ok" || st === "gezeigt" || S.aufgedeckt) h += '<div class="ff-korr">' + (st === "ok" ? '<p class="ff-msg gut">✓ ' + tx("kOk") + "</p>" : "") + "<p>" + tx("korr") + ' <b dir="ltr">' + RI[k] + "</b></p><p>" + tx(G[k]) + "</p></div>";
      else h += '<div class="ff-ein"><label for="ffE' + k + '">' + tx("schreib") + '</label><div class="ff-ein-z" dir="ltr"><input id="ffE' + k + '" data-k="' + k + '" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + tx("platz") + '" value="' + String(S.ein[k] || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">' +
        '<button type="button" data-a="pruefen" data-k="' + k + '">' + tx("pruefen") + '</button><button type="button" class="ff-leise" data-a="loesung" data-k="' + k + '">' + tx("loesung") + "</button></div>" +
        (S.kmsg[k] ? '<p class="ff-msg schlecht">' + tx(S.kmsg[k]) + "</p>" : "") + "</div>";
    });
    h += '<div class="ff-knoepfe">' + (S.fertig ? "" : '<button type="button" data-a="zeigen">' + tx("zeigen") + "</button>") + '<button type="button" data-a="neu">' + tx("neu") + "</button></div>";
    if(S.n || S.k) h += '<p class="ff-stand">' + tx("stand", { r: S.r, n: S.n }) + (S.k ? " · " + tx("stand2", { k: S.k }) : "") + "</p>";
    sec.innerHTML = h;
  }
  sec.addEventListener("change", function(e){ if(e.target.dataset && e.target.dataset.a === "schwer"){ S.schwer = e.target.checked; try { localStorage.setItem("msFFSchwer", S.schwer ? "1" : "0"); } catch(_){} neu(); } });
  sec.addEventListener("click", function(e){
    var z = e.target.closest(".ff-z"), b = e.target.closest("button[data-a]");
    if(b && b.dataset.a === "pruefen"){ pruefen(+b.dataset.k); return; }
    if(b && b.dataset.a === "loesung"){ S.korr[+b.dataset.k] = "gezeigt"; S.kmsg[+b.dataset.k] = ""; malen(); return; }
    if(b){ if(b.dataset.a === "neu") neu(); else { if(!S.fertig){ S.n++; S.fertig = true; } S.aufgedeckt = true; S.msg = ""; malen(); } return; }
    if(!z || S.fertig) return;
    var i = +z.dataset.i, F = liste(S.A.falsch); S.versuche++;
    if(F.indexOf(i) >= 0){
      if(S.gefunden.indexOf(i) < 0) S.gefunden.push(i);
      if(S.gefunden.length === F.length){ if(S.versuche === F.length){ S.r++; } S.n++; S.fertig = true; S.msg = "ok"; }
      else S.msg = "noch";
      malen(); var fe = sec.querySelector('input[data-k="' + F.indexOf(i) + '"]'); if(fe) try { fe.focus({ preventScroll: true }); } catch(_){ fe.focus(); }
      return;
    } else { if(S.getippt.indexOf(i) < 0) S.getippt.push(i); S.msg = "nein"; }
    malen();
  });
  function pruefen(k){
    var inp = sec.querySelector('input[data-k="' + k + '"]'); if(inp) S.ein[k] = inp.value;
    var res = pruefeEingabe(S.A.aufg, liste(S.A.richtig)[k], S.ein[k]);
    if(res === "ok"){ S.korr[k] = "ok"; S.kmsg[k] = ""; S.k++; } else S.kmsg[k] = res === "gl" ? "kGl" : res === "ung" ? "kUng" : "kNein";
    malen();
    if(res !== "ok"){ var n2 = sec.querySelector('input[data-k="' + k + '"]'); if(n2){ n2.focus(); try { n2.setSelectionRange(n2.value.length, n2.value.length); } catch(e){} } }
    else { var weiter = sec.querySelector(".ff-ein input"); if(weiter) weiter.focus(); }
  }
  sec.addEventListener("input", function(e){ if(e.target.matches && e.target.matches("input[data-k]")) S.ein[+e.target.dataset.k] = e.target.value; });
  sec.addEventListener("keydown", function(e){ if(e.key === "Enter" && e.target.matches && e.target.matches("input[data-k]")){ e.preventDefault(); pruefen(+e.target.dataset.k); } });
  function einbauen(){
    var host = weg === "brueche" ? (document.getElementById("bruKarte") || document.querySelector("main")) : weg === "binome" ? document.querySelector("main") : document.getElementById("s_ueben");   // 19.12.2026: Brüche – neuer Übungsteil
    if(!host){ return; }
    host.appendChild(sec); neu();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
  // Sprachwechsel: neu zeichnen (Seiten mit sprache() bzw. MS_LANG)
  var altS = window.sprache; if(typeof altS === "function") window.sprache = function(l){ altS(l); malen(); };
  var A0 = window.MS_LANG; if(A0 && A0.apply){ var altA = A0.apply; A0.apply = function(l){ var r = altA.apply(A0, arguments); try { malen(); } catch(e){} return r; }; }
  window.MS_FF = { gen: { gleichungen: genGl, terme: genTe, brueche: genBr, potenzen: genPot, binome: genBin, differential: genAbl }, zwei: zweiterFehler, neu: neu, pruefe: pruefeEingabe };
})();
