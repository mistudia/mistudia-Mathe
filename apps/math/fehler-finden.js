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

  // ---------- Karte ----------
  var weg = location.pathname.split("/").filter(Boolean)[0] || "";
  var GEN = { gleichungen: genGl, terme: genTe, brueche: genBr }[weg];
  if(!GEN) return;
  var css = document.createElement("style");
  css.textContent = ".ff-karte{max-width:900px;margin:22px auto;padding:16px;border:2px solid #b0b0b8;border-radius:16px;background:#fff;color:#1f2937;box-sizing:border-box;text-align:start}" +
    ".ff-karte h2{margin:0 0 6px;color:#b45309;font-size:21px}.ff-karte p{margin:6px 0;line-height:1.45}.ff-aufg{font-weight:700}" +
    ".ff-zeilen{display:flex;flex-direction:column;gap:6px;margin:10px 0}.ff-z{display:flex;align-items:center;gap:14px;justify-content:space-between;width:100%;text-align:start;font:600 20px system-ui,sans-serif;padding:8px 12px;border:2px solid #d7dde6;border-radius:10px;background:#f8fafc;color:#1e293b;cursor:pointer;box-shadow:none;min-height:0}" +
    ".ff-z:hover{border-color:#94a3b8}.ff-z:disabled{cursor:default}.ff-z .ff-op{font-size:15px;color:#ea580c;font-weight:700;white-space:nowrap}.ff-z.ff-nein{border-color:#94a3b8;background:#f1f5f9;opacity:.75}" +
    ".ff-z.ff-ja{border-color:#dc2626;background:#fef2f2}.ff-z.ff-ja::after{content:'✗';color:#dc2626;font-weight:900}" +
    ".ff-b{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .1em}.ff-b>span:first-child{border-bottom:2px solid currentColor;padding:0 .2em}.ff-b>span:last-child{padding:0 .2em}" +
    ".ff-msg{font-weight:700}.ff-msg.gut{color:#15803d}.ff-msg.schlecht{color:#b45309}.ff-korr{background:#ecfdf5;border:2px solid #86efac;border-radius:10px;padding:8px 12px}.ff-korr b{font-size:19px}" +
    ".ff-knoepfe{display:flex;flex-wrap:wrap;gap:8px}.ff-knoepfe button{width:auto;font:700 15px system-ui,sans-serif;padding:8px 14px;border-radius:999px;border:2px solid #b45309;background:#fff7ed;color:#9a3412;cursor:pointer;box-shadow:none;min-height:0}" +
    ".ff-stand{color:#64748b;font-size:14px}" +
    "body.night .ff-karte{background:#111827;color:#e5e7eb;border-color:#475569}body.night .ff-karte h2{color:#fbbf24}body.night .ff-z{background:#1e293b;color:#f1f5f9;border-color:#475569}" +
    "body.night .ff-z.ff-ja{background:#3f1d1d;border-color:#f87171}body.night .ff-z.ff-nein{background:#0f172a}body.night .ff-korr{background:#052e1c;border-color:#15803d}body.night .ff-knoepfe button{background:#1f2937;color:#fdba74;border-color:#b45309}" +
    "body.night .ff-msg.gut{color:#86efac}body.night .ff-msg.schlecht{color:#fdba74}";
  document.head.appendChild(css);
  var sec = document.createElement("section"); sec.className = "ff-karte"; sec.id = "fehlerFinden";
  var S = { A: null, versuche: 0, fertig: false, getippt: [], r: 0, n: 0, msg: "" };
  function neu(){ var A = null; for(var i = 0; i < 20 && !A; i++){ try { A = GEN(); } catch(e){ A = null; } } S.A = A; S.versuche = 0; S.fertig = false; S.getippt = []; S.msg = ""; malen(); }
  function malen(){
    var A = S.A; sec.dir = L() === "ar" ? "rtl" : "ltr";
    if(!A){ sec.innerHTML = ""; return; }
    var h = "<h2>" + tx("t") + "</h2><p>" + tx("intro") + '</p><p class="ff-aufg">' + tx(A.aufg) + "</p>" + '<div class="ff-zeilen" dir="ltr">';
    A.zeilen.forEach(function(z, i){
      var cls = S.fertig && i === A.falsch ? " ff-ja" : S.getippt.indexOf(i) >= 0 ? " ff-nein" : "";
      h += '<button type="button" class="ff-z' + cls + '" data-i="' + i + '"' + (S.fertig || i === 0 ? " disabled" : "") + "><span>" + z.h + "</span>" + (z.op ? '<span class="ff-op">' + z.op + "</span>" : "") + "</button>";
    });
    h += "</div>";
    if(S.msg) h += '<p class="ff-msg ' + (S.fertig ? "gut" : "schlecht") + '">' + tx(S.msg) + "</p>";
    if(S.fertig) h += '<div class="ff-korr"><p>' + tx("korr") + ' <b dir="ltr">' + A.richtig + "</b></p><p>" + tx(A.grund) + "</p></div>";
    h += '<div class="ff-knoepfe">' + (S.fertig ? "" : '<button type="button" data-a="zeigen">' + tx("zeigen") + "</button>") + '<button type="button" data-a="neu">' + tx("neu") + "</button></div>";
    if(S.n) h += '<p class="ff-stand">' + tx("stand", { r: S.r, n: S.n }) + "</p>";
    sec.innerHTML = h;
  }
  sec.addEventListener("click", function(e){
    var z = e.target.closest(".ff-z"), b = e.target.closest("[data-a]");
    if(b){ if(b.dataset.a === "neu") neu(); else { if(!S.versuche) S.n++; S.fertig = true; S.msg = ""; malen(); } return; }
    if(!z || S.fertig) return;
    var i = +z.dataset.i; S.versuche++;
    if(i === S.A.falsch){ if(S.versuche === 1){ S.n++; S.r++; } S.fertig = true; S.msg = "ok"; }
    else { if(S.versuche === 1) S.n++; if(S.getippt.indexOf(i) < 0) S.getippt.push(i); S.msg = "nein"; }
    malen();
  });
  function einbauen(){
    var host = weg === "brueche" ? document.querySelector("main") : document.getElementById("s_ueben");
    if(!host){ return; }
    host.appendChild(sec); neu();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
  // Sprachwechsel: neu zeichnen (Seiten mit sprache() bzw. MS_LANG)
  var altS = window.sprache; if(typeof altS === "function") window.sprache = function(l){ altS(l); malen(); };
  var A0 = window.MS_LANG; if(A0 && A0.apply){ var altA = A0.apply; A0.apply = function(l){ var r = altA.apply(A0, arguments); try { malen(); } catch(e){} return r; }; }
  window.MS_FF = { gen: { gleichungen: genGl, terme: genTe, brueche: genBr }, neu: neu };
})();
