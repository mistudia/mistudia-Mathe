// ============================================================
// waage/textaufgaben.js – 10.12.2026: Textaufgaben für Gleichungssysteme (2 und 3 Unbekannte), 10 Sprachen.
// Gemeinsam genutzt von /waage/system.html (Gleichungen selbst aufstellen, dann auf die Waagen) und
// /gleichungssysteme/ (Üben → Textaufgaben). Bisher stand alles in system.js.
//   MS_TA.GEN[id]()  → { p: Platzhalter, x, y, (z), I, II | G: [...] }   (2 Unbekannte)
//   MS_TA.GEN3[id]() → { p, x, y, z, G: [I, II, III] }                   (3 Unbekannte)
//   MS_TA.T[lang][id] = [Aufgabentext, Bedeutung von x/y/z, Antwortsatz]; MS_TA.fuell(text, p)
// ============================================================
(function(){
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  // ---------- 🆕 09.12.2026 (Wunsch Markus): Textaufgaben („Zwei Hefte und ein Stift kosten …“) ----------
  // Jede Vorlage erzeugt kleine ganze Zahlen (höchstens 18 Kugeln je Seite) und die passenden zwei Gleichungen.
  var TA_GEN = {
    hefte: function(){ var a, e, x, y; do { a = zuf(2, 3); e = zuf(2, 3); x = zuf(1, 4); y = zuf(1, 4); } while(a * x + y > 16 || x + e * y > 16 || x === y);
      return { p: { a: a, e: e, c: a * x + y, f: x + e * y }, x: x, y: y, I: a + "x + y = " + (a * x + y), II: "x + " + e + "y = " + (x + e * y) }; },
    zahlen: function(){ var x, y; do { x = zuf(3, 9); y = zuf(1, x - 1); } while(x + y > 16);
      return { p: { s: x + y, d: x - y }, x: x, y: y, I: "x + y = " + (x + y), II: "x − y = " + (x - y) }; },
    alter: function(){ var y, d; do { y = zuf(2, 7); d = zuf(2, 4); } while(2 * y + d > 16);
      return { p: { s: 2 * y + d, d: d }, x: y + d, y: y, I: "x + y = " + (2 * y + d), II: "x = y + " + d }; },
    tiere: function(){ var x, y; do { x = zuf(2, 5); y = zuf(2, 3); } while(2 * x + 4 * y > 18);
      return { p: { k: x + y, b: 2 * x + 4 * y }, x: x, y: y, I: "x + y = " + (x + y), II: "2x + 4y = " + (2 * x + 4 * y) }; },
    kino: function(){ var x, y; do { y = zuf(2, 5); x = zuf(y + 1, 7); } while(2 * x + y > 16);
      return { p: { d: x - y, c: 2 * x + y }, x: x, y: y, I: "2x + y = " + (2 * x + y), II: "x = y + " + (x - y) }; }
  };
  var TA_T = {
    de: { hefte: ["{a} Hefte und ein Stift kosten zusammen {c} €. Ein Heft und {e} Stifte kosten zusammen {f} €. Wie viel kostet ein Heft, wie viel ein Stift?", "x = Preis eines Heftes in €, y = Preis eines Stifts in €", "Ein Heft kostet {x} €, ein Stift kostet {y} €."],
      zahlen: ["Die Summe zweier Zahlen ist {s}, ihre Differenz ist {d}. Wie heißen die beiden Zahlen?", "x = größere Zahl, y = kleinere Zahl", "Die Zahlen heißen {x} und {y}."],
      alter: ["Mia ist {d} Jahre älter als ihr Bruder Ben. Zusammen sind sie {s} Jahre alt. Wie alt ist jedes der beiden Kinder?", "x = Alter von Mia, y = Alter von Ben", "Mia ist {x} Jahre alt, Ben ist {y} Jahre alt."],
      tiere: ["Auf einem Bauernhof leben Hühner und Kaninchen, zusammen {k} Tiere mit {b} Beinen. Wie viele Hühner und wie viele Kaninchen sind es?", "x = Anzahl der Hühner (2 Beine), y = Anzahl der Kaninchen (4 Beine)", "Es sind {x} Hühner und {y} Kaninchen."],
      kino: ["Eine Kinokarte für Erwachsene kostet {d} € mehr als eine für Kinder. Zwei Erwachsene und ein Kind zahlen zusammen {c} €. Was kostet jede Karte?", "x = Preis für Erwachsene in €, y = Preis für Kinder in €", "Erwachsene zahlen {x} €, Kinder {y} €."],
      btn: "✎ Textaufgabe", hin: "Die passenden Gleichungen stehen schon auf den Waagen – löse sie!", ant: "Antwort:" },
    en: { hefte: ["{a} notebooks and one pen cost €{c} together. One notebook and {e} pens cost €{f} together. How much does a notebook cost, and how much a pen?", "x = price of a notebook in €, y = price of a pen in €", "A notebook costs €{x}, a pen costs €{y}."],
      zahlen: ["The sum of two numbers is {s} and their difference is {d}. What are the two numbers?", "x = larger number, y = smaller number", "The numbers are {x} and {y}."],
      alter: ["Mia is {d} years older than her brother Ben. Together they are {s} years old. How old is each of them?", "x = Mia’s age, y = Ben’s age", "Mia is {x} years old, Ben is {y} years old."],
      tiere: ["A farm has chickens and rabbits: {k} animals with {b} legs altogether. How many chickens and how many rabbits are there?", "x = number of chickens (2 legs), y = number of rabbits (4 legs)", "There are {x} chickens and {y} rabbits."],
      kino: ["A cinema ticket for adults costs €{d} more than one for children. Two adults and one child pay €{c} together. How much is each ticket?", "x = adult price in €, y = child price in €", "Adults pay €{x}, children pay €{y}."],
      btn: "✎ Word problem", hin: "The matching equations are already on the balances – solve them!", ant: "Answer:" },
    es: { hefte: ["{a} cuadernos y un bolígrafo cuestan {c} € en total. Un cuaderno y {e} bolígrafos cuestan {f} € en total. ¿Cuánto cuesta un cuaderno y cuánto un bolígrafo?", "x = precio de un cuaderno en €, y = precio de un bolígrafo en €", "Un cuaderno cuesta {x} € y un bolígrafo, {y} €."],
      zahlen: ["La suma de dos números es {s} y su diferencia es {d}. ¿Cuáles son los dos números?", "x = número mayor, y = número menor", "Los números son {x} y {y}."],
      alter: ["Mia tiene {d} años más que su hermano Ben. Juntos tienen {s} años. ¿Cuántos años tiene cada uno?", "x = edad de Mia, y = edad de Ben", "Mia tiene {x} años y Ben, {y} años."],
      tiere: ["En una granja hay gallinas y conejos: {k} animales con {b} patas en total. ¿Cuántas gallinas y cuántos conejos hay?", "x = número de gallinas (2 patas), y = número de conejos (4 patas)", "Hay {x} gallinas y {y} conejos."],
      kino: ["Una entrada de cine para adultos cuesta {d} € más que una para niños. Dos adultos y un niño pagan {c} € en total. ¿Cuánto cuesta cada entrada?", "x = precio para adultos en €, y = precio para niños en €", "Los adultos pagan {x} € y los niños, {y} €."],
      btn: "✎ Problema de texto", hin: "Las ecuaciones ya están en las balanzas: ¡resuélvelas!", ant: "Respuesta:" },
    zh: { hefte: ["{a} 本练习本和 1 支笔一共 {c} 欧元。1 本练习本和 {e} 支笔一共 {f} 欧元。一本练习本和一支笔各多少钱？", "x = 一本练习本的价格（欧元），y = 一支笔的价格（欧元）", "一本练习本 {x} 欧元，一支笔 {y} 欧元。"],
      zahlen: ["两个数的和是 {s}，差是 {d}。这两个数是多少？", "x = 较大的数，y = 较小的数", "这两个数是 {x} 和 {y}。"],
      alter: ["米娅比她的弟弟本大 {d} 岁。两人的年龄加起来是 {s} 岁。他们各几岁？", "x = 米娅的年龄，y = 本的年龄", "米娅 {x} 岁，本 {y} 岁。"],
      tiere: ["农场里有鸡和兔子，一共 {k} 只动物、{b} 条腿。鸡和兔子各有多少只？", "x = 鸡的只数（2 条腿），y = 兔子的只数（4 条腿）", "有 {x} 只鸡和 {y} 只兔子。"],
      kino: ["一张成人电影票比儿童票贵 {d} 欧元。两个大人和一个孩子一共付 {c} 欧元。每种票各多少钱？", "x = 成人票价（欧元），y = 儿童票价（欧元）", "成人票 {x} 欧元，儿童票 {y} 欧元。"],
      btn: "✎ 应用题", hin: "对应的方程已经放在天平上了——来解吧！", ant: "答：" },
    fr: { hefte: ["{a} cahiers et un stylo coûtent {c} € en tout. Un cahier et {e} stylos coûtent {f} € en tout. Combien coûte un cahier, et combien un stylo ?", "x = prix d’un cahier en €, y = prix d’un stylo en €", "Un cahier coûte {x} €, un stylo coûte {y} €."],
      zahlen: ["La somme de deux nombres est {s} et leur différence est {d}. Quels sont ces deux nombres ?", "x = le plus grand nombre, y = le plus petit nombre", "Les nombres sont {x} et {y}."],
      alter: ["Mia a {d} ans de plus que son frère Ben. Ensemble, ils ont {s} ans. Quel âge a chacun ?", "x = âge de Mia, y = âge de Ben", "Mia a {x} ans, Ben a {y} ans."],
      tiere: ["Dans une ferme, il y a des poules et des lapins : {k} animaux et {b} pattes en tout. Combien y a-t-il de poules et de lapins ?", "x = nombre de poules (2 pattes), y = nombre de lapins (4 pattes)", "Il y a {x} poules et {y} lapins."],
      kino: ["Une place de cinéma pour adulte coûte {d} € de plus qu’une place pour enfant. Deux adultes et un enfant paient {c} € en tout. Combien coûte chaque place ?", "x = prix adulte en €, y = prix enfant en €", "Les adultes paient {x} €, les enfants {y} €."],
      btn: "✎ Problème", hin: "Les équations correspondantes sont déjà sur les balances : résous-les !", ant: "Réponse :" },
    ru: { hefte: ["{a} тетради и одна ручка вместе стоят {c} евро. Одна тетрадь и {e} ручки вместе стоят {f} евро. Сколько стоит тетрадь и сколько стоит ручка?", "x = цена тетради в евро, y = цена ручки в евро", "Тетрадь стоит {x} евро, ручка — {y} евро."],
      zahlen: ["Сумма двух чисел равна {s}, а их разность равна {d}. Что это за числа?", "x = большее число, y = меньшее число", "Это числа {x} и {y}."],
      alter: ["Мия старше своего брата Бена на {d} года. Вместе им {s} лет. Сколько лет каждому?", "x = возраст Мии, y = возраст Бена", "Возраст Мии — {x}, возраст Бена — {y}."],
      tiere: ["На ферме живут куры и кролики: всего {k} животных и {b} ног. Сколько кур и сколько кроликов?", "x = число кур (2 ноги), y = число кроликов (4 ноги)", "Кур: {x}, кроликов: {y}."],
      kino: ["Билет в кино для взрослого стоит на {d} евро дороже, чем для ребёнка. Двое взрослых и один ребёнок платят вместе {c} евро. Сколько стоит каждый билет?", "x = цена взрослого билета в евро, y = цена детского билета в евро", "Взрослый билет стоит {x} евро, детский — {y} евро."],
      btn: "✎ Текстовая задача", hin: "Подходящие уравнения уже на весах — реши их!", ant: "Ответ:" },
    ar: { hefte: ["ثمن {a} من الدفاتر وقلم واحد معًا {c} يورو، وثمن دفتر واحد و{e} من الأقلام معًا {f} يورو. كم ثمن الدفتر وكم ثمن القلم؟", "x = ثمن الدفتر باليورو، y = ثمن القلم باليورو", "ثمن الدفتر {x} يورو، وثمن القلم {y} يورو."],
      zahlen: ["مجموع عددين {s} والفرق بينهما {d}. ما هذان العددان؟", "x = العدد الأكبر، y = العدد الأصغر", "العددان هما {x} و{y}."],
      alter: ["عمر ميا يزيد على عمر أخيها بن بمقدار {d}، ومجموع عمريهما {s} (بالسنوات). كم عمر كل منهما؟", "x = عمر ميا، y = عمر بن", "عمر ميا: {x}، وعمر بن: {y}."],
      tiere: ["في مزرعة دجاج وأرانب، عدد الرؤوس {k} وعدد الأرجل {b}. كم دجاجة وكم أرنبًا؟", "x = عدد الدجاج (رجلان)، y = عدد الأرانب (4 أرجل)", "عدد الدجاج {x}، وعدد الأرانب {y}."],
      kino: ["تذكرة السينما للكبار أغلى من تذكرة الأطفال بمقدار {d} يورو. يدفع بالغان وطفل واحد معًا {c} يورو. كم ثمن كل تذكرة؟", "x = ثمن تذكرة الكبار باليورو، y = ثمن تذكرة الأطفال باليورو", "تذكرة الكبار {x} يورو، وتذكرة الأطفال {y} يورو."],
      btn: "✎ مسألة كلامية", hin: "المعادلتان موجودتان بالفعل على الميزانين – حلّهما!", ant: "الجواب:" },
    ja: { hefte: ["ノート {a} 冊とペン 1 本で合わせて {c} ユーロです。ノート 1 冊とペン {e} 本で合わせて {f} ユーロです。ノート 1 冊とペン 1 本はそれぞれいくらですか。", "x = ノート 1 冊の値段（ユーロ）、y = ペン 1 本の値段（ユーロ）", "ノートは {x} ユーロ、ペンは {y} ユーロです。"],
      zahlen: ["2 つの数の和は {s}、差は {d} です。2 つの数を求めましょう。", "x = 大きいほうの数、y = 小さいほうの数", "2 つの数は {x} と {y} です。"],
      alter: ["ミアは弟のベンより {d} 歳年上です。2 人の年齢の和は {s} 歳です。それぞれ何歳ですか。", "x = ミアの年齢、y = ベンの年齢", "ミアは {x} 歳、ベンは {y} 歳です。"],
      tiere: ["農場にニワトリとウサギがいます。頭の数は合わせて {k}、足の数は合わせて {b} 本です。ニワトリとウサギはそれぞれ何羽・何匹ですか。", "x = ニワトリの数（足 2 本）、y = ウサギの数（足 4 本）", "ニワトリは {x} 羽、ウサギは {y} 匹です。"],
      kino: ["映画のチケットは、大人のほうが子どもより {d} ユーロ高いです。大人 2 人と子ども 1 人で合わせて {c} ユーロです。それぞれのチケットはいくらですか。", "x = 大人のチケット代（ユーロ）、y = 子どものチケット代（ユーロ）", "大人は {x} ユーロ、子どもは {y} ユーロです。"],
      btn: "✎ 文章題", hin: "式はもう天びんにのっています。解いてみよう！", ant: "答え：" },
    pt: { hefte: ["{a} cadernos e uma caneta custam {c} € no total. Um caderno e {e} canetas custam {f} € no total. Quanto custa um caderno e quanto custa uma caneta?", "x = preço de um caderno em €, y = preço de uma caneta em €", "Um caderno custa {x} € e uma caneta custa {y} €."],
      zahlen: ["A soma de dois números é {s} e a sua diferença é {d}. Quais são os dois números?", "x = número maior, y = número menor", "Os números são {x} e {y}."],
      alter: ["A Mia é {d} anos mais velha do que o irmão, o Ben. Juntos têm {s} anos. Que idade tem cada um?", "x = idade da Mia, y = idade do Ben", "A Mia tem {x} anos e o Ben tem {y} anos."],
      tiere: ["Numa quinta há galinhas e coelhos: {k} animais com {b} patas no total. Quantas galinhas e quantos coelhos há?", "x = número de galinhas (2 patas), y = número de coelhos (4 patas)", "Há {x} galinhas e {y} coelhos."],
      kino: ["Um bilhete de cinema para adultos custa mais {d} € do que um para crianças. Dois adultos e uma criança pagam {c} € no total. Quanto custa cada bilhete?", "x = preço para adultos em €, y = preço para crianças em €", "Os adultos pagam {x} € e as crianças {y} €."],
      btn: "✎ Problema", hin: "As equações já estão nas balanças – resolve-as!", ant: "Resposta:" },
    it: { hefte: ["{a} quaderni e una penna costano in tutto {c} €. Un quaderno e {e} penne costano in tutto {f} €. Quanto costa un quaderno e quanto una penna?", "x = prezzo di un quaderno in €, y = prezzo di una penna in €", "Un quaderno costa {x} €, una penna costa {y} €."],
      zahlen: ["La somma di due numeri è {s} e la loro differenza è {d}. Quali sono i due numeri?", "x = numero maggiore, y = numero minore", "I numeri sono {x} e {y}."],
      alter: ["Mia ha {d} anni più di suo fratello Ben. Insieme hanno {s} anni. Quanti anni ha ciascuno?", "x = età di Mia, y = età di Ben", "Mia ha {x} anni, Ben ha {y} anni."],
      tiere: ["In una fattoria ci sono galline e conigli: in tutto {k} animali e {b} zampe. Quante galline e quanti conigli ci sono?", "x = numero di galline (2 zampe), y = numero di conigli (4 zampe)", "Ci sono {x} galline e {y} conigli."],
      kino: ["Un biglietto del cinema per adulti costa {d} € più di uno per bambini. Due adulti e un bambino pagano in tutto {c} €. Quanto costa ogni biglietto?", "x = prezzo per adulti in €, y = prezzo per bambini in €", "Gli adulti pagano {x} €, i bambini {y} €."],
      btn: "✎ Problema", hin: "Le equazioni sono già sulle bilance: risolvile!", ant: "Risposta:" }
  };
  // Textaufgaben: Gleichungen selbst aufstellen
  var TA_X = {
    de: { aufst: "Stelle zuerst die zwei Gleichungen auf (mit x und y) – dann kommen sie auf die Waagen:", ph: "z. B. 2x + y = 14", pruef: "Prüfen", zeigen: "Gleichungen zeigen", leer: "Bitte zwei Gleichungen mit „=“ eingeben.", richtig: "Richtig aufgestellt!", dasselbe: "Beide Gleichungen sagen dasselbe – du brauchst zwei verschiedene Angaben aus dem Text.", beide: "Beide Gleichungen passen noch nicht zum Text. Lies die Angaben noch einmal.", eine: "Gleichung {n} passt noch nicht zum Text.", gezeigt: "So lauten die Gleichungen." },
    en: { aufst: "First set up the two equations (with x and y) – then they go onto the balances:", ph: "e.g. 2x + y = 14", pruef: "Check", zeigen: "Show equations", leer: "Please enter two equations with “=”.", richtig: "Set up correctly!", dasselbe: "Both equations say the same – you need two different facts from the text.", beide: "Neither equation fits the text yet. Read the facts again.", eine: "Equation {n} doesn’t fit the text yet.", gezeigt: "These are the equations." },
    es: { aufst: "Primero plantea las dos ecuaciones (con x e y); después van a las balanzas:", ph: "p. ej. 2x + y = 14", pruef: "Comprobar", zeigen: "Mostrar ecuaciones", leer: "Escribe dos ecuaciones con «=».", richtig: "¡Bien planteado!", dasselbe: "Las dos ecuaciones dicen lo mismo: necesitas dos datos distintos del texto.", beide: "Ninguna ecuación encaja todavía con el texto. Vuelve a leer los datos.", eine: "La ecuación {n} todavía no encaja con el texto.", gezeigt: "Estas son las ecuaciones." },
    zh: { aufst: "先列出两个方程（用 x 和 y）——然后再放到天平上：", ph: "例如 2x + y = 14", pruef: "检查", zeigen: "显示方程", leer: "请输入两个带“=”的方程。", richtig: "列得对！", dasselbe: "两个方程说的是同一件事——你需要题目中两个不同的条件。", beide: "两个方程都还不符合题意。再读一遍条件。", eine: "方程 {n} 还不符合题意。", gezeigt: "方程是这样的。" },
    fr: { aufst: "Pose d’abord les deux équations (avec x et y) – ensuite elles vont sur les balances :", ph: "p. ex. 2x + y = 14", pruef: "Vérifier", zeigen: "Montrer les équations", leer: "Écris deux équations avec « = ».", richtig: "Bien posé !", dasselbe: "Les deux équations disent la même chose – il te faut deux informations différentes du texte.", beide: "Aucune des deux équations ne correspond encore au texte. Relis les informations.", eine: "L’équation {n} ne correspond pas encore au texte.", gezeigt: "Voici les équations." },
    ru: { aufst: "Сначала составь два уравнения (с x и y) – потом они попадут на весы:", ph: "напр. 2x + y = 14", pruef: "Проверить", zeigen: "Показать уравнения", leer: "Введи два уравнения со знаком «=».", richtig: "Составлено верно!", dasselbe: "Оба уравнения говорят одно и то же – нужны два разных условия из текста.", beide: "Оба уравнения пока не подходят к тексту. Прочитай условия ещё раз.", eine: "Уравнение {n} пока не подходит к тексту.", gezeigt: "Вот уравнения." },
    ar: { aufst: "كوّن أولًا المعادلتين (بـ x و y) – ثم توضعان على الميزانين:", ph: "مثلًا 2x + y = 14", pruef: "تحقق", zeigen: "أظهر المعادلتين", leer: "اكتب معادلتين فيهما «=».", richtig: "تكوين صحيح!", dasselbe: "المعادلتان تقولان الشيء نفسه – تحتاج معلومتين مختلفتين من النص.", beide: "المعادلتان لا تناسبان النص بعد. اقرأ المعطيات مرة أخرى.", eine: "المعادلة {n} لا تناسب النص بعد.", gezeigt: "هذه هي المعادلتان." },
    ja: { aufst: "まず式を 2 つ立てよう（x と y を使う）――それから天びんにのせます：", ph: "例 2x + y = 14", pruef: "チェック", zeigen: "式を見る", leer: "「=」のある式を 2 つ入力しよう。", richtig: "正しく立てられた！", dasselbe: "2 つの式が同じことを表しています――文章の中のちがう条件を 2 つ使おう。", beide: "どちらの式もまだ文章に合っていません。条件をもう一度読もう。", eine: "式 {n} がまだ文章に合っていません。", gezeigt: "式はこうなります。" },
    pt: { aufst: "Primeiro escreve as duas equações (com x e y) – depois vão para as balanças:", ph: "p. ex. 2x + y = 14", pruef: "Verificar", zeigen: "Mostrar equações", leer: "Escreve duas equações com «=».", richtig: "Bem escritas!", dasselbe: "As duas equações dizem o mesmo – precisas de dois dados diferentes do texto.", beide: "Nenhuma das equações corresponde ainda ao texto. Lê outra vez os dados.", eine: "A equação {n} ainda não corresponde ao texto.", gezeigt: "Estas são as equações." },
    it: { aufst: "Prima imposta le due equazioni (con x e y) – poi vanno sulle bilance:", ph: "es. 2x + y = 14", pruef: "Controlla", zeigen: "Mostra le equazioni", leer: "Scrivi due equazioni con «=».", richtig: "Impostate bene!", dasselbe: "Le due equazioni dicono la stessa cosa – ti servono due dati diversi dal testo.", beide: "Nessuna delle due equazioni corrisponde ancora al testo. Rileggi i dati.", eine: "L’equazione {n} non corrisponde ancora al testo.", gezeigt: "Ecco le equazioni." }
  };
  Object.keys(TA_X).forEach(function(l){ if(TA_T[l]) for(var k in TA_X[l]) TA_T[l][k] = TA_X[l][k]; });
  // 10.12.2026 (Wunsch Markus): Textaufgaben mit drei Unbekannten (x, y, z)
  var TA_GEN3 = {
    eintritt: function(){ var x, y, z; do { x = zuf(5, 7); y = zuf(2, 4); z = zuf(3, 5); } while(2 * x + y > 18 || x + 2 * y + z > 20 || y + 2 * z > 14 || z === y);
      return { p: { a: 2 * x + y, b: x + 2 * y + z, c: y + 2 * z }, x: x, y: y, z: z, G: ["2x + y = " + (2 * x + y), "x + 2y + z = " + (x + 2 * y + z), "y + 2z = " + (y + 2 * z)] }; },
    zahlen3: function(){ var y, d; do { y = zuf(1, 4); d = zuf(1, 5); } while(4 * y + d > 20);
      return { p: { s: 4 * y + d, d: d }, x: y + d, y: y, z: 2 * y, G: ["x + y + z = " + (4 * y + d), "x = y + " + d, "z = 2y"] }; },
    alter3: function(){ var y, d, e; do { y = zuf(4, 7); d = zuf(2, 4); e = zuf(2, 3); } while(3 * y + d - e > 20);
      return { p: { s: 3 * y + d - e, d: d, e: e }, x: y + d, y: y, z: y - e, G: ["x + y + z = " + (3 * y + d - e), "x = y + " + d, "z = y − " + e] }; }
  };
  var TA_T3 = {
    de: { eintritt: ["Im Zoo kosten die Eintrittskarten für Erwachsene, Kinder und Senioren unterschiedlich viel. Zwei Erwachsene und ein Kind zahlen zusammen {a} €. Ein Erwachsener, zwei Kinder und eine Seniorin zahlen zusammen {b} €. Ein Kind und zwei Senioren zahlen zusammen {c} €. Was kostet jede Karte?", "x = Preis für Erwachsene, y = Preis für Kinder, z = Preis für Senioren (in €)", "Erwachsene zahlen {x} €, Kinder {y} € und Senioren {z} €."],
      zahlen3: ["Drei Zahlen ergeben zusammen {s}. Die erste Zahl ist um {d} größer als die zweite. Die dritte Zahl ist doppelt so groß wie die zweite. Wie heißen die drei Zahlen?", "x = erste Zahl, y = zweite Zahl, z = dritte Zahl", "Die Zahlen heißen {x}, {y} und {z}."],
      alter3: ["Anna, Ben und Carla sind zusammen {s} Jahre alt. Anna ist {d} Jahre älter als Ben. Carla ist {e} Jahre jünger als Ben. Wie alt sind die drei?", "x = Alter von Anna, y = Alter von Ben, z = Alter von Carla", "Anna ist {x}, Ben {y} und Carla {z} Jahre alt."],
      aufst3: "Stelle zuerst die drei Gleichungen auf (mit x, y und z) – dann kommen sie auf die Waagen:", leer3: "Bitte drei Gleichungen mit „=“ eingeben.", dasselbe3: "Zwei Gleichungen sagen dasselbe – du brauchst drei verschiedene Angaben aus dem Text.", mehr: "Gleichungen {n} passen noch nicht zum Text." },
    en: { eintritt: ["At the zoo, tickets for adults, children and seniors cost different amounts. Two adults and one child pay €{a} together. One adult, two children and one senior pay €{b} together. One child and two seniors pay €{c} together. How much is each ticket?", "x = adult price, y = child price, z = senior price (in €)", "Adults pay €{x}, children €{y} and seniors €{z}."],
      zahlen3: ["Three numbers add up to {s}. The first number is {d} more than the second. The third number is twice the second. What are the three numbers?", "x = first number, y = second number, z = third number", "The numbers are {x}, {y} and {z}."],
      alter3: ["Anna, Ben and Carla are {s} years old altogether. Anna is {d} years older than Ben. Carla is {e} years younger than Ben. How old are the three of them?", "x = Anna’s age, y = Ben’s age, z = Carla’s age", "Anna is {x}, Ben {y} and Carla {z} years old."],
      aufst3: "First set up the three equations (with x, y and z) – then they go onto the balances:", leer3: "Please enter three equations with “=”.", dasselbe3: "Two equations say the same – you need three different facts from the text.", mehr: "Equations {n} don’t fit the text yet." },
    es: { eintritt: ["En el zoo, las entradas de adultos, niños y jubilados cuestan distinto. Dos adultos y un niño pagan {a} € en total. Un adulto, dos niños y una jubilada pagan {b} € en total. Un niño y dos jubilados pagan {c} € en total. ¿Cuánto cuesta cada entrada?", "x = precio adulto, y = precio niño, z = precio jubilado (en €)", "Los adultos pagan {x} €, los niños {y} € y los jubilados {z} €."],
      zahlen3: ["Tres números suman {s}. El primero es {d} más que el segundo. El tercero es el doble del segundo. ¿Cuáles son los tres números?", "x = primer número, y = segundo número, z = tercer número", "Los números son {x}, {y} y {z}."],
      alter3: ["Anna, Ben y Carla tienen {s} años entre los tres. Anna tiene {d} años más que Ben. Carla tiene {e} años menos que Ben. ¿Cuántos años tiene cada uno?", "x = edad de Anna, y = edad de Ben, z = edad de Carla", "Anna tiene {x} años, Ben {y} y Carla {z}."],
      aufst3: "Primero plantea las tres ecuaciones (con x, y y z); después van a las balanzas:", leer3: "Escribe tres ecuaciones con «=».", dasselbe3: "Dos ecuaciones dicen lo mismo: necesitas tres datos distintos del texto.", mehr: "Las ecuaciones {n} todavía no encajan con el texto." },
    zh: { eintritt: ["动物园里成人票、儿童票和老人票的价格不同。两个大人和一个孩子一共付 {a} 欧元。一个大人、两个孩子和一位老人一共付 {b} 欧元。一个孩子和两位老人一共付 {c} 欧元。每种票各多少钱？", "x = 成人票价，y = 儿童票价，z = 老人票价（欧元）", "成人票 {x} 欧元，儿童票 {y} 欧元，老人票 {z} 欧元。"],
      zahlen3: ["三个数的和是 {s}。第一个数比第二个数大 {d}。第三个数是第二个数的两倍。这三个数各是多少？", "x = 第一个数，y = 第二个数，z = 第三个数", "这三个数是 {x}、{y} 和 {z}。"],
      alter3: ["安娜、本和卡拉三人的年龄加起来是 {s} 岁。安娜比本大 {d} 岁。卡拉比本小 {e} 岁。他们各几岁？", "x = 安娜的年龄，y = 本的年龄，z = 卡拉的年龄", "安娜 {x} 岁，本 {y} 岁，卡拉 {z} 岁。"],
      aufst3: "先列出三个方程（用 x、y 和 z）——然后再放到天平上：", leer3: "请输入三个带“=”的方程。", dasselbe3: "有两个方程说的是同一件事——你需要题目中三个不同的条件。", mehr: "方程 {n} 还不符合题意。" },
    fr: { eintritt: ["Au zoo, les billets adulte, enfant et senior n’ont pas le même prix. Deux adultes et un enfant paient {a} € en tout. Un adulte, deux enfants et une senior paient {b} € en tout. Un enfant et deux seniors paient {c} € en tout. Combien coûte chaque billet ?", "x = prix adulte, y = prix enfant, z = prix senior (en €)", "Les adultes paient {x} €, les enfants {y} € et les seniors {z} €."],
      zahlen3: ["Trois nombres ont pour somme {s}. Le premier dépasse le deuxième de {d}. Le troisième est le double du deuxième. Quels sont ces trois nombres ?", "x = premier nombre, y = deuxième nombre, z = troisième nombre", "Les nombres sont {x}, {y} et {z}."],
      alter3: ["Anna, Ben et Carla ont {s} ans à eux trois. Anna a {d} ans de plus que Ben. Carla a {e} ans de moins que Ben. Quel âge a chacun ?", "x = âge d’Anna, y = âge de Ben, z = âge de Carla", "Anna a {x} ans, Ben {y} ans et Carla {z} ans."],
      aufst3: "Pose d’abord les trois équations (avec x, y et z) – ensuite elles vont sur les balances :", leer3: "Écris trois équations avec « = ».", dasselbe3: "Deux équations disent la même chose – il te faut trois informations différentes du texte.", mehr: "Les équations {n} ne correspondent pas encore au texte." },
    ru: { eintritt: ["В зоопарке билеты для взрослых, детей и пенсионеров стоят по-разному. Двое взрослых и один ребёнок платят вместе {a} евро. Один взрослый, двое детей и одна пенсионерка платят вместе {b} евро. Один ребёнок и двое пенсионеров платят вместе {c} евро. Сколько стоит каждый билет?", "x = цена взрослого билета, y = цена детского билета, z = цена билета для пенсионера (в евро)", "Взрослый билет стоит {x} евро, детский — {y} евро, для пенсионера — {z} евро."],
      zahlen3: ["Сумма трёх чисел равна {s}. Первое число на {d} больше второго. Третье число в два раза больше второго. Что это за числа?", "x = первое число, y = второе число, z = третье число", "Это числа {x}, {y} и {z}."],
      alter3: ["Анне, Бену и Карле вместе {s} лет. Анна старше Бена на {d} года. Карла младше Бена на {e} года. Сколько лет каждому?", "x = возраст Анны, y = возраст Бена, z = возраст Карлы", "Возраст Анны — {x}, Бена — {y}, Карлы — {z}."],
      aufst3: "Сначала составь три уравнения (с x, y и z) – потом они попадут на весы:", leer3: "Введи три уравнения со знаком «=».", dasselbe3: "Два уравнения говорят одно и то же – нужны три разных условия из текста.", mehr: "Уравнения {n} пока не подходят к тексту." },
    ar: { eintritt: ["في حديقة الحيوان تختلف أسعار تذاكر الكبار والأطفال وكبار السن. يدفع بالغان وطفل واحد معًا {a} يورو. ويدفع بالغ واحد وطفلان ومسنّة واحدة معًا {b} يورو. ويدفع طفل واحد ومسنّان معًا {c} يورو. كم ثمن كل تذكرة؟", "x = ثمن تذكرة الكبار، y = ثمن تذكرة الأطفال، z = ثمن تذكرة كبار السن (باليورو)", "تذكرة الكبار {x} يورو، والأطفال {y} يورو، وكبار السن {z} يورو."],
      zahlen3: ["مجموع ثلاثة أعداد {s}. العدد الأول يزيد على الثاني بمقدار {d}، والعدد الثالث ضعف العدد الثاني. ما هذه الأعداد؟", "x = العدد الأول، y = العدد الثاني، z = العدد الثالث", "الأعداد هي {x} و{y} و{z}."],
      alter3: ["مجموع أعمار آنا وبن وكارلا {s} (بالسنوات). عمر آنا يزيد على عمر بن بمقدار {d}، وعمر كارلا ينقص عن عمر بن بمقدار {e}. كم عمر كل منهم؟", "x = عمر آنا، y = عمر بن، z = عمر كارلا", "عمر آنا: {x}، وعمر بن: {y}، وعمر كارلا: {z}."],
      aufst3: "كوّن أولًا المعادلات الثلاث (بـ x و y و z) – ثم توضع على الموازين:", leer3: "اكتب ثلاث معادلات فيها «=».", dasselbe3: "معادلتان تقولان الشيء نفسه – تحتاج ثلاث معلومات مختلفة من النص.", mehr: "المعادلات {n} لا تناسب النص بعد." },
    ja: { eintritt: ["動物園の入場券は、大人・子ども・シニアで値段がちがいます。大人 2 人と子ども 1 人で合わせて {a} ユーロです。大人 1 人、子ども 2 人、シニア 1 人で合わせて {b} ユーロです。子ども 1 人とシニア 2 人で合わせて {c} ユーロです。それぞれの入場券はいくらですか。", "x = 大人の料金、y = 子どもの料金、z = シニアの料金（ユーロ）", "大人は {x} ユーロ、子どもは {y} ユーロ、シニアは {z} ユーロです。"],
      zahlen3: ["3 つの数の和は {s} です。1 番目の数は 2 番目の数より {d} 大きく、3 番目の数は 2 番目の数の 2 倍です。3 つの数を求めましょう。", "x = 1 番目の数、y = 2 番目の数、z = 3 番目の数", "3 つの数は {x}、{y}、{z} です。"],
      alter3: ["アンナ・ベン・カーラの年齢の和は {s} 歳です。アンナはベンより {d} 歳年上で、カーラはベンより {e} 歳年下です。それぞれ何歳ですか。", "x = アンナの年齢、y = ベンの年齢、z = カーラの年齢", "アンナは {x} 歳、ベンは {y} 歳、カーラは {z} 歳です。"],
      aufst3: "まず式を 3 つ立てよう（x・y・z を使う）――それから天びんにのせます：", leer3: "「=」のある式を 3 つ入力しよう。", dasselbe3: "2 つの式が同じことを表しています――文章の中のちがう条件を 3 つ使おう。", mehr: "式 {n} がまだ文章に合っていません。" },
    pt: { eintritt: ["No jardim zoológico, os bilhetes de adulto, criança e sénior têm preços diferentes. Dois adultos e uma criança pagam {a} € no total. Um adulto, duas crianças e uma sénior pagam {b} € no total. Uma criança e dois seniores pagam {c} € no total. Quanto custa cada bilhete?", "x = preço de adulto, y = preço de criança, z = preço de sénior (em €)", "Os adultos pagam {x} €, as crianças {y} € e os seniores {z} €."],
      zahlen3: ["Três números somam {s}. O primeiro é {d} unidades maior do que o segundo. O terceiro é o dobro do segundo. Quais são os três números?", "x = primeiro número, y = segundo número, z = terceiro número", "Os números são {x}, {y} e {z}."],
      alter3: ["A Anna, o Ben e a Carla têm juntos {s} anos. A Anna é {d} anos mais velha do que o Ben. A Carla é {e} anos mais nova do que o Ben. Que idade tem cada um?", "x = idade da Anna, y = idade do Ben, z = idade da Carla", "A Anna tem {x} anos, o Ben {y} e a Carla {z}."],
      aufst3: "Primeiro escreve as três equações (com x, y e z) – depois vão para as balanças:", leer3: "Escreve três equações com «=».", dasselbe3: "Duas equações dizem o mesmo – precisas de três dados diferentes do texto.", mehr: "As equações {n} ainda não correspondem ao texto." },
    it: { eintritt: ["Allo zoo i biglietti per adulti, bambini e anziani hanno prezzi diversi. Due adulti e un bambino pagano in tutto {a} €. Un adulto, due bambini e un’anziana pagano in tutto {b} €. Un bambino e due anziani pagano in tutto {c} €. Quanto costa ogni biglietto?", "x = prezzo adulti, y = prezzo bambini, z = prezzo anziani (in €)", "Gli adulti pagano {x} €, i bambini {y} € e gli anziani {z} €."],
      zahlen3: ["Tre numeri hanno somma {s}. Il primo supera il secondo di {d}. Il terzo è il doppio del secondo. Quali sono i tre numeri?", "x = primo numero, y = secondo numero, z = terzo numero", "I numeri sono {x}, {y} e {z}."],
      alter3: ["Anna, Ben e Carla hanno in tutto {s} anni. Anna ha {d} anni più di Ben. Carla ha {e} anni meno di Ben. Quanti anni ha ciascuno?", "x = età di Anna, y = età di Ben, z = età di Carla", "Anna ha {x} anni, Ben {y} e Carla {z}."],
      aufst3: "Prima imposta le tre equazioni (con x, y e z) – poi vanno sulle bilance:", leer3: "Scrivi tre equazioni con «=».", dasselbe3: "Due equazioni dicono la stessa cosa – ti servono tre dati diversi dal testo.", mehr: "Le equazioni {n} non corrispondono ancora al testo." }
  };
  Object.keys(TA_T3).forEach(function(l){ if(TA_T[l]){ for(var k in TA_T3[l]) TA_T[l][k] = TA_T3[l][k]; TA_T[l].ph3 = TA_T[l].ph.replace("2x + y = 14", "x + 2y + z = 12"); } });
  function fuell(s, p){ for(var k in p) s = s.split("{" + k + "}").join(p[k]); return s; }
  window.MS_TA = { GEN: TA_GEN, GEN3: TA_GEN3, T: TA_T, fuell: fuell };
})();
