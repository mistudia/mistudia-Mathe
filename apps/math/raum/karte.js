// raum/karte.js – 20.12.2026: Raum & Muster in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Einfach · 2 Mittel · 3 Knifflig
// Arten:  Zahlenfolge · Muster weiterdenken · Würfelbauten · Spielwürfel · Wege im Gitter · Richtungen
(function(){
  "use strict";
  var P = {
    de: { st: ["Einfach", "Mittel", "Knifflig"], a: ["Zahlenfolge", "Muster weiterdenken", "Würfelbauten", "Spielwürfel", "Wege im Gitter", "Richtungen"],
      q_folge: "Wie heißt die nächste Zahl?", q_muster: "Figur 1 besteht aus {a} Hölzchen, Figur 2 aus {b}, Figur 3 aus {c}. Es kommen immer gleich viele dazu. Wie viele Hölzchen hat Figur {n}?",
      q_bau: "Der Bauplan zeigt, wie viele Würfel auf jedem Feld übereinander stehen. Wie viele Würfel sind es insgesamt?", q_bauQ: "Der Bauplan zeigt, wie viele Würfel auf jedem Feld stehen. Wie viele Würfel fehlen, damit ein Quader mit der Höhe {h} entsteht?",
      q_gegen: "Bei einem Spielwürfel ergeben gegenüberliegende Seiten zusammen 7. Oben liegt die {t}. Welche Zahl liegt unten?", q_turm: "{n} Spielwürfel sind zu einem Turm gestapelt. Oben sieht man eine {t}. Wie viele Augen sind auf allen verdeckten Flächen oben und unten (die aufeinanderliegen bzw. auf dem Tisch liegen) zusammen?",
      q_wege: "Du gehst im Gitter nur nach rechts oder nach oben. Wie viele kürzeste Wege gibt es von A nach B, wenn B {r} Felder rechts und {o} Felder oben liegt?",
      q_ri: "Du schaust nach {s}. Du drehst dich: {b}. Wohin schaust du jetzt?", N: "Norden", O: "Osten", S: "Süden", W: "Westen", re: "rechts", li: "links", um: "umdrehen", grad_re: "{g}° nach rechts", grad_li: "{g}° nach links",
      differenz: "Unterschied", jedes: "pro Figur", formel: "Figur n", summe: "Summe", fehlt: "fehlen", gegen7: "gegenüber = 7 − oben",
      h_folge: "Schau, was von Zahl zu Zahl passiert: plus, mal, oder beides im Wechsel?", h_muster: "Anzahl = Figur 1 + (n − 1) · Zuwachs", h_bau: "Alle Zahlen im Bauplan addieren.", h_wuerfel: "Oben + unten = 7 bei jedem Würfel.", h_wege: "Schreib in jeden Gitterpunkt die Summe von links und unten – oder rechne (r + o)! : (r! · o!).", h_ri: "Rechts = im Uhrzeigersinn: Norden → Osten → Süden → Westen." },
    en: { st: ["Easy", "Medium", "Tricky"], a: ["Number sequence", "Continuing patterns", "Cube buildings", "Dice", "Grid paths", "Directions"],
      q_folge: "What is the next number?", q_muster: "Figure 1 has {a} matchsticks, figure 2 has {b}, figure 3 has {c}. The same number is added each time. How many matchsticks does figure {n} have?",
      q_bau: "The plan shows how many cubes are stacked on each square. How many cubes are there in total?", q_bauQ: "The plan shows how many cubes are stacked on each square. How many cubes are missing to make a cuboid of height {h}?",
      q_gegen: "On a die, opposite faces add up to 7. The top shows {t}. Which number is at the bottom?", q_turm: "{n} dice are stacked into a tower. The top shows {t}. How many pips are on all hidden top and bottom faces (touching each other or the table) together?",
      q_wege: "You may only move right or up in the grid. How many shortest paths are there from A to B if B is {r} squares right and {o} squares up?",
      q_ri: "You are facing {s}. You turn: {b}. Which way are you facing now?", N: "north", O: "east", S: "south", W: "west", re: "right", li: "left", um: "turn around", grad_re: "{g}° to the right", grad_li: "{g}° to the left",
      differenz: "difference", jedes: "per figure", formel: "figure n", summe: "sum", fehlt: "missing", gegen7: "opposite = 7 − top",
      h_folge: "See what happens from number to number: plus, times, or both alternately?", h_muster: "count = figure 1 + (n − 1) · increase", h_bau: "Add all numbers in the plan.", h_wuerfel: "Top + bottom = 7 on every die.", h_wege: "Write the sum of the left and lower values at each grid point – or calculate (r + u)! : (r! · u!).", h_ri: "Right = clockwise: north → east → south → west." },
    es: { st: ["Fácil", "Medio", "Difícil"], a: ["Sucesión", "Continuar patrones", "Construcciones con cubos", "Dados", "Caminos en cuadrícula", "Direcciones"],
      q_folge: "¿Cuál es el número siguiente?", q_muster: "La figura 1 tiene {a} palillos, la 2 tiene {b} y la 3 tiene {c}. Siempre se añaden los mismos. ¿Cuántos palillos tiene la figura {n}?",
      q_bau: "El plano indica cuántos cubos hay apilados en cada casilla. ¿Cuántos cubos hay en total?", q_bauQ: "El plano indica cuántos cubos hay en cada casilla. ¿Cuántos faltan para formar un ortoedro de altura {h}?",
      q_gegen: "En un dado, las caras opuestas suman 7. Arriba sale {t}. ¿Qué número queda abajo?", q_turm: "{n} dados forman una torre. Arriba se ve un {t}. ¿Cuántos puntos hay en todas las caras ocultas de arriba y abajo (que se tocan o tocan la mesa)?",
      q_wege: "En la cuadrícula solo puedes ir a la derecha o hacia arriba. ¿Cuántos caminos más cortos hay de A a B si B está {r} casillas a la derecha y {o} arriba?",
      q_ri: "Miras hacia el {s}. Giras: {b}. ¿Hacia dónde miras ahora?", N: "norte", O: "este", S: "sur", W: "oeste", re: "derecha", li: "izquierda", um: "media vuelta", grad_re: "{g}° a la derecha", grad_li: "{g}° a la izquierda",
      differenz: "diferencia", jedes: "por figura", formel: "figura n", summe: "suma", fehlt: "faltan", gegen7: "opuesta = 7 − arriba",
      h_folge: "Mira qué pasa de un número al siguiente: ¿más, por, o ambos alternando?", h_muster: "cantidad = figura 1 + (n − 1) · aumento", h_bau: "Suma todos los números del plano.", h_wuerfel: "Arriba + abajo = 7 en cada dado.", h_wege: "Escribe en cada punto la suma del de la izquierda y el de abajo – o calcula (d + a)! : (d! · a!).", h_ri: "Derecha = sentido horario: norte → este → sur → oeste." },
    zh: { st: ["简单", "中等", "有难度"], a: ["数列", "图形规律", "小正方体搭建", "骰子", "方格路线", "方向"],
      q_folge: "下一个数是多少？", q_muster: "图 1 用 {a} 根小棒，图 2 用 {b} 根，图 3 用 {c} 根。每次增加的根数相同。图 {n} 用多少根？",
      q_bau: "平面图标出每格上叠放的小正方体个数。一共有多少个？", q_bauQ: "平面图标出每格上的小正方体个数。还缺多少个才能拼成高为 {h} 的长方体？",
      q_gegen: "骰子相对两面的点数之和是 7。上面是 {t}。下面是几？", q_turm: "{n} 个骰子叠成一座塔。最上面是 {t}。所有被遮住的上下面（互相贴着或贴着桌面）一共有多少点？",
      q_wege: "在方格中只能向右或向上走。若 B 在 A 右边 {r} 格、上面 {o} 格，从 A 到 B 的最短路线有几条？",
      q_ri: "你面向{s}。你转身：{b}。现在面向哪里？", N: "北", O: "东", S: "南", W: "西", re: "向右", li: "向左", um: "向后转", grad_re: "向右 {g}°", grad_li: "向左 {g}°",
      differenz: "差", jedes: "每个图形", formel: "图 n", summe: "总和", fehlt: "缺少", gegen7: "对面 = 7 − 上面",
      h_folge: "看看相邻两数之间发生了什么：加、乘，还是交替？", h_muster: "根数 = 图 1 + (n − 1) · 增加量", h_bau: "把平面图上的数都加起来。", h_wuerfel: "每个骰子上面 + 下面 = 7。", h_wege: "在每个格点写上左边和下面两数之和——或算 (r + u)! ÷ (r! · u!)。", h_ri: "向右 = 顺时针：北 → 东 → 南 → 西。" },
    fr: { st: ["Facile", "Moyen", "Difficile"], a: ["Suite de nombres", "Prolonger un motif", "Constructions de cubes", "Dés", "Chemins dans un quadrillage", "Directions"],
      q_folge: "Quel est le nombre suivant ?", q_muster: "La figure 1 a {a} allumettes, la 2 en a {b}, la 3 en a {c}. On en ajoute toujours autant. Combien d’allumettes a la figure {n} ?",
      q_bau: "Le plan indique combien de cubes sont empilés sur chaque case. Combien y a-t-il de cubes en tout ?", q_bauQ: "Le plan indique combien de cubes sont sur chaque case. Combien en manque-t-il pour un pavé de hauteur {h} ?",
      q_gegen: "Sur un dé, les faces opposées font 7. En haut il y a {t}. Quel nombre est en bas ?", q_turm: "{n} dés sont empilés en tour. En haut on voit {t}. Combien de points y a-t-il sur toutes les faces cachées du haut et du bas (qui se touchent ou touchent la table) ?",
      q_wege: "Dans le quadrillage, tu ne vas qu’à droite ou vers le haut. Combien de plus courts chemins mènent de A à B si B est {r} cases à droite et {o} cases plus haut ?",
      q_ri: "Tu regardes vers le {s}. Tu tournes : {b}. Vers où regardes-tu maintenant ?", N: "nord", O: "est", S: "sud", W: "ouest", re: "à droite", li: "à gauche", um: "demi-tour", grad_re: "{g}° à droite", grad_li: "{g}° à gauche",
      differenz: "différence", jedes: "par figure", formel: "figure n", summe: "somme", fehlt: "manquent", gegen7: "opposé = 7 − haut",
      h_folge: "Regarde ce qui se passe d’un nombre au suivant : plus, fois, ou les deux en alternance ?", h_muster: "nombre = figure 1 + (n − 1) · augmentation", h_bau: "Additionne tous les nombres du plan.", h_wuerfel: "Haut + bas = 7 pour chaque dé.", h_wege: "Écris à chaque nœud la somme de celui de gauche et de celui du dessous – ou calcule (d + h)! : (d! · h!).", h_ri: "À droite = sens des aiguilles d’une montre : nord → est → sud → ouest." },
    ru: { st: ["Легко", "Средне", "Сложно"], a: ["Числовой ряд", "Продолжи узор", "Постройки из кубиков", "Игральные кубики", "Пути по клеткам", "Направления"],
      q_folge: "Какое число следующее?", q_muster: "Фигура 1 состоит из {a} спичек, фигура 2 – из {b}, фигура 3 – из {c}. Каждый раз добавляется одинаково. Сколько спичек в фигуре {n}?",
      q_bau: "План показывает, сколько кубиков стоит на каждой клетке. Сколько кубиков всего?", q_bauQ: "План показывает, сколько кубиков на каждой клетке. Сколько не хватает до параллелепипеда высотой {h}?",
      q_gegen: "На игральном кубике сумма противоположных граней равна 7. Сверху {t}. Какое число снизу?", q_turm: "{n} кубиков сложены башней. Сверху видно {t}. Сколько очков на всех скрытых верхних и нижних гранях (соприкасающихся или лежащих на столе)?",
      q_wege: "По клеткам можно идти только вправо или вверх. Сколько кратчайших путей от A до B, если B на {r} клеток правее и на {o} выше?",
      q_ri: "Ты смотришь на {s}. Ты поворачиваешься: {b}. Куда ты смотришь теперь?", N: "север", O: "восток", S: "юг", W: "запад", re: "направо", li: "налево", um: "кругом", grad_re: "на {g}° направо", grad_li: "на {g}° налево",
      differenz: "разность", jedes: "за фигуру", formel: "фигура n", summe: "сумма", fehlt: "не хватает", gegen7: "напротив = 7 − верх",
      h_folge: "Посмотри, что происходит от числа к числу: плюс, умножение или по очереди?", h_muster: "количество = фигура 1 + (n − 1) · прибавка", h_bau: "Сложи все числа плана.", h_wuerfel: "Верх + низ = 7 у каждого кубика.", h_wege: "Пиши в каждый узел сумму значений слева и снизу – или считай (r + u)! : (r! · u!).", h_ri: "Направо = по часовой стрелке: север → восток → юг → запад." },
    ar: { st: ["سهل", "متوسط", "صعب"], a: ["متتالية أعداد", "إكمال النمط", "بناء المكعبات", "حجر النرد", "مسارات الشبكة", "الاتجاهات"],
      q_folge: "ما العدد التالي؟", q_muster: "الشكل 1 مكوّن من {a} عيدان، والشكل 2 من {b}، والشكل 3 من {c}. يُضاف العدد نفسه كل مرة. كم عودًا في الشكل {n}؟",
      q_bau: "يبيّن المخطط عدد المكعبات فوق كل مربع. كم مكعبًا في المجموع؟", q_bauQ: "يبيّن المخطط عدد المكعبات فوق كل مربع. كم مكعبًا ينقص لتكوين متوازي مستطيلات ارتفاعه {h}؟",
      q_gegen: "في حجر النرد مجموع الوجهين المتقابلين 7. في الأعلى {t}. ما العدد في الأسفل؟", q_turm: "رُصّت {n} أحجار نرد برجًا. في الأعلى يظهر {t}. كم مجموع النقاط على كل الوجوه العلوية والسفلية المخفية (المتلامسة أو على الطاولة)؟",
      q_wege: "في الشبكة تتحرك يمينًا أو أعلى فقط. كم مسارًا أقصر من A إلى B إذا كانت B على بعد {r} مربعات يمينًا و{o} أعلى؟",
      q_ri: "تنظر نحو {s}. تدور: {b}. إلى أين تنظر الآن؟", N: "الشمال", O: "الشرق", S: "الجنوب", W: "الغرب", re: "يمينًا", li: "يسارًا", um: "استدر للخلف", grad_re: "{g}° يمينًا", grad_li: "{g}° يسارًا",
      differenz: "الفرق", jedes: "لكل شكل", formel: "الشكل n", summe: "المجموع", fehlt: "ناقص", gegen7: "المقابل = 7 − الأعلى",
      h_folge: "انظر ماذا يحدث من عدد إلى التالي: جمع، ضرب، أم الاثنان بالتناوب؟", h_muster: "العدد = الشكل 1 + (n − 1) · الزيادة", h_bau: "اجمع كل أعداد المخطط.", h_wuerfel: "الأعلى + الأسفل = 7 في كل حجر.", h_wege: "اكتب في كل نقطة مجموع النقطة يسارها والنقطة أسفلها – أو احسب (r + u)! : (r! · u!).", h_ri: "يمينًا = مع عقارب الساعة: شمال → شرق → جنوب → غرب." },
    ja: { st: ["かんたん", "ふつう", "むずかしい"], a: ["数の並び", "きまりを見つける", "積み木", "サイコロ", "道順", "向き"],
      q_folge: "次の数は？", q_muster: "図1はマッチ棒 {a} 本、図2は {b} 本、図3は {c} 本。毎回同じ数ずつふえる。図 {n} は何本？",
      q_bau: "図は各マスに積んだ積み木の数を表している。積み木は全部で何個？", q_bauQ: "図は各マスの積み木の数を表している。高さ {h} の直方体にするには、あと何個必要？",
      q_gegen: "サイコロの向かい合う面の和は 7。上の面は {t}。下の面は？", q_turm: "サイコロ {n} 個を積んで塔にした。いちばん上は {t}。かくれている上下の面（重なっている面と机についている面）の目の合計は？",
      q_wege: "マス目を右か上にだけ進む。B が A から右へ {r}、上へ {o} マスのとき、A から B への最短の道順は何通り？",
      q_ri: "あなたは{s}を向いている。{b}と向きを変える。今どちらを向いている？", N: "北", O: "東", S: "南", W: "西", re: "右", li: "左", um: "うしろを向く", grad_re: "右へ {g}°", grad_li: "左へ {g}°",
      differenz: "差", jedes: "1図ごと", formel: "図 n", summe: "合計", fehlt: "足りない", gegen7: "向かいの面 = 7 − 上",
      h_folge: "となりの数へどう変わる？ たし算、かけ算、それとも交互？", h_muster: "本数 = 図1 + (n − 1) · ふえる数", h_bau: "図の数を全部たそう。", h_wuerfel: "どのサイコロも上 + 下 = 7。", h_wege: "各交点に左と下の数の和を書く――または (r + u)! ÷ (r! · u!)。", h_ri: "右 = 時計回り：北 → 東 → 南 → 西。" },
    pt: { st: ["Fácil", "Médio", "Difícil"], a: ["Sequência", "Continuar padrões", "Construções com cubos", "Dados", "Caminhos na malha", "Direções"],
      q_folge: "Qual é o próximo número?", q_muster: "A figura 1 tem {a} palitos, a figura 2 tem {b} e a figura 3 tem {c}. Sempre se acrescenta o mesmo número. Quantos palitos tem a figura {n}?",
      q_bau: "A planta mostra quantos cubos estão empilhados em cada quadrado. Quantos cubos há no total?", q_bauQ: "A planta mostra quantos cubos há em cada quadrado. Quantos faltam para formar um bloco de altura {h}?",
      q_gegen: "Num dado, faces opostas somam 7. Em cima está {t}. Que número fica embaixo?", q_turm: "{n} dados formam uma torre. Em cima se vê {t}. Quantos pontos há em todas as faces escondidas de cima e de baixo (que se tocam ou tocam a mesa)?",
      q_wege: "Na malha você só anda para a direita ou para cima. Quantos caminhos mais curtos há de A até B se B está {r} quadrados à direita e {o} acima?",
      q_ri: "Você está olhando para o {s}. Você vira: {b}. Para onde está olhando agora?", N: "norte", O: "leste", S: "sul", W: "oeste", re: "direita", li: "esquerda", um: "meia-volta", grad_re: "{g}° para a direita", grad_li: "{g}° para a esquerda",
      differenz: "diferença", jedes: "por figura", formel: "figura n", summe: "soma", fehlt: "faltam", gegen7: "oposta = 7 − cima",
      h_folge: "Veja o que acontece de um número para o próximo: mais, vezes ou os dois alternando?", h_muster: "quantidade = figura 1 + (n − 1) · aumento", h_bau: "Some todos os números da planta.", h_wuerfel: "Cima + baixo = 7 em cada dado.", h_wege: "Escreva em cada ponto a soma do ponto à esquerda e do de baixo – ou calcule (d + c)! : (d! · c!).", h_ri: "Direita = sentido horário: norte → leste → sul → oeste." },
    it: { st: ["Facile", "Medio", "Difficile"], a: ["Successione", "Continuare lo schema", "Costruzioni di cubi", "Dadi", "Percorsi nella griglia", "Direzioni"],
      q_folge: "Qual è il numero successivo?", q_muster: "La figura 1 ha {a} fiammiferi, la 2 ne ha {b}, la 3 ne ha {c}. Se ne aggiungono sempre altrettanti. Quanti fiammiferi ha la figura {n}?",
      q_bau: "La pianta indica quanti cubi sono impilati su ogni casella. Quanti cubi ci sono in tutto?", q_bauQ: "La pianta indica quanti cubi ci sono su ogni casella. Quanti ne mancano per formare un parallelepipedo alto {h}?",
      q_gegen: "In un dado le facce opposte fanno 7. Sopra c’è {t}. Che numero c’è sotto?", q_turm: "{n} dadi sono impilati a torre. In cima si vede {t}. Quanti punti ci sono su tutte le facce nascoste sopra e sotto (che si toccano o toccano il tavolo)?",
      q_wege: "Nella griglia vai solo a destra o in alto. Quanti percorsi più brevi ci sono da A a B se B è {r} caselle a destra e {o} in alto?",
      q_ri: "Guardi verso {s}. Ti giri: {b}. Dove guardi adesso?", N: "nord", O: "est", S: "sud", W: "ovest", re: "a destra", li: "a sinistra", um: "dietrofront", grad_re: "{g}° a destra", grad_li: "{g}° a sinistra",
      differenz: "differenza", jedes: "per figura", formel: "figura n", summe: "somma", fehlt: "mancano", gegen7: "opposta = 7 − sopra",
      h_folge: "Guarda cosa succede da un numero al successivo: più, per, o entrambi alternati?", h_muster: "numero = figura 1 + (n − 1) · aumento", h_bau: "Somma tutti i numeri della pianta.", h_wuerfel: "Sopra + sotto = 7 in ogni dado.", h_wege: "Scrivi in ogni nodo la somma di quello a sinistra e di quello sotto – oppure calcola (d + a)! : (d! · a!).", h_ri: "A destra = senso orario: nord → est → sud → ovest." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function C(n, k){ var c = 1; for(var i = 1; i <= k; i++) c = c * (n - k + i) / i; return Math.round(c); }
  var RI = ["N", "O", "S", "W"];
  function gen(st, art){
    var A = { ein: "zahl" };
    switch(art){
      case "folge": {
        var typ = st === 1 ? wahl(["plus", "minus", "mal"]) : st === 2 ? wahl(["wechsel", "mal", "quadrat", "plusplus"]) : wahl(["fib", "wechselmal", "plusplus", "kubik"]), L = [], a0 = rnd(1, 9), d = rnd(2, 9), i;
        if(typ === "plus") for(i = 0; i < 5; i++) L.push(a0 + i * d);
        else if(typ === "minus"){ a0 = rnd(50, 99); for(i = 0; i < 5; i++) L.push(a0 - i * d); }
        else if(typ === "mal"){ var m = wahl([2, 3]); a0 = rnd(1, 4); for(i = 0; i < 5; i++) L.push(a0 * Math.pow(m, i)); }
        else if(typ === "wechsel"){ var p = rnd(3, 9), q = rnd(1, 4); L.push(a0); for(i = 1; i < 6; i++) L.push(L[i - 1] + (i % 2 ? p : -q)); }
        else if(typ === "quadrat"){ var s0 = rnd(1, 4); for(i = 0; i < 5; i++) L.push((s0 + i) * (s0 + i)); }
        else if(typ === "kubik"){ var c0 = rnd(1, 3); for(i = 0; i < 5; i++) L.push((c0 + i) * (c0 + i) * (c0 + i)); }
        else if(typ === "plusplus"){ L.push(a0); var dd = rnd(1, 3); for(i = 1; i < 5; i++) L.push(L[i - 1] + dd + i); }
        else if(typ === "fib"){ L = [rnd(1, 3), rnd(1, 4)]; for(i = 2; i < 6; i++) L.push(L[i - 1] + L[i - 2]); }
        else { L.push(rnd(1, 4)); for(i = 1; i < 6; i++) L.push(i % 2 ? L[i - 1] * 2 : L[i - 1] + 3); }
        A.L = L.slice(0, L.length - 1); A.lsg = L[L.length - 1]; A.typ = typ; return A;
      }
      case "muster": { var a1 = rnd(3, 6), z = st === 1 ? rnd(2, 4) : rnd(3, 7), n = st === 1 ? rnd(4, 7) : st === 2 ? rnd(8, 20) : rnd(25, 100); A.a = a1; A.z = z; A.n = n; A.lsg = a1 + (n - 1) * z; return A; }
      case "bau": { var r = st === 1 ? 2 : 3, s = st === 1 ? rnd(2, 3) : 3, G = []; for(var y = 0; y < r; y++){ var zl = []; for(var x = 0; x < s; x++) zl.push(rnd(st === 1 ? 1 : 0, st === 1 ? 3 : 4)); G.push(zl); } A.G = G; var sum = G.reduce(function(a, zl){ return a + zl.reduce(function(b, v){ return b + v; }, 0); }, 0);
        if(st === 3){ A.h = Math.max.apply(null, G.map(function(zl){ return Math.max.apply(null, zl); })) + rnd(0, 1); A.lsg = A.h * r * s - sum; A.sum = sum; A.q = true; return A; } A.lsg = sum; return A; }
      case "wuerfel": A.t = rnd(1, 6); if(st === 1){ A.lsg = 7 - A.t; return A; } A.n = st === 2 ? 2 : rnd(3, 4); A.lsg = 7 * A.n - A.t; A.turm = true; return A;
      case "wege": { var r2 = st === 1 ? rnd(1, 2) : st === 2 ? rnd(2, 3) : rnd(3, 5), o = st === 1 ? 2 : st === 2 ? rnd(2, 3) : rnd(3, 4); A.r = r2; A.o = o; A.lsg = C(r2 + o, r2); return A; }
      default: {
        var start = rnd(0, 3), B = [], dir = start, n2 = st === 1 ? rnd(2, 3) : rnd(3, 4);
        for(var j = 0; j < n2; j++){ var b; if(st === 1) b = wahl(["re", "li"]); else if(st === 2) b = wahl(["re", "li", "um"]); else b = wahl(["grad_re", "grad_li"]); var g = st === 3 ? wahl([90, 180, 270]) : 90;
          if(b === "re" || b === "grad_re") dir = (dir + g / 90) % 4; else if(b === "li" || b === "grad_li") dir = (dir + 4 - g / 90) % 4; else dir = (dir + 2) % 4; B.push([b, g]); }
        A.start = start; A.B = B; A.ein = "wahl"; A.optT = RI.slice(); A.lsg = String(dir); return A;
      }
    }
  }
  function frage(A, l){
    switch(A.art){
      case "folge": return "<p>" + E(T("q_folge", null, l)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>' + A.L.join(", ") + ", ?</span></span></p>";
      case "muster": return "<p>" + E(T("q_muster", { a: A.a, b: A.a + A.z, c: A.a + 2 * A.z, n: A.n }, l)) + "</p>";
      case "bau": return "<p>" + E(T(A.q ? "q_bauQ" : "q_bau", { h: A.h }, l)) + '</p><table class="wsK-t">' + A.G.map(function(zl){ return "<tr>" + zl.map(function(v){ return "<td><b>" + v + "</b></td>"; }).join("") + "</tr>"; }).join("") + "</table>";
      case "wuerfel": return "<p>" + E(T(A.turm ? "q_turm" : "q_gegen", { t: A.t, n: A.n }, l)) + "</p>";
      case "wege": return "<p>" + E(T("q_wege", { r: A.r, o: A.o }, l)) + "</p>";
      default: return "<p>" + E(T("q_ri", { s: T(RI[A.start], null, l), b: A.B.map(function(x){ return T(x[0], { g: x[1] }, l); }).join(", ") }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "folge": { var L = A.L.concat([A.lsg]), d = []; for(var i = 1; i < L.length; i++) d.push(L[i] - L[i - 1]); var q = A.typ === "mal" ? "· " + (L[1] / L[0]) : A.typ === "fib" ? "a + b" : A.typ === "quadrat" ? "n²" : A.typ === "kubik" ? "n³" : A.typ === "wechselmal" ? "· 2, + 3" : d.map(function(x){ return (x >= 0 ? "+" : "") + x; }).join(" "); return Z(T("differenz", null, l), q) + Z("", "<b>" + A.lsg + "</b>"); }
      case "muster": return Z("+" + A.z + " " + T("jedes", null, l), T("formel", null, l) + " = " + A.a + " + (n − 1) · " + A.z) + Z("n = " + A.n, A.a + " + " + (A.n - 1) + " · " + A.z + " = <b>" + A.lsg + "</b>");
      case "bau": { var all = []; A.G.forEach(function(zl){ all = all.concat(zl); }); var s = Z(T("summe", null, l), all.join(" + ") + " = " + (A.sum != null ? A.sum : "<b>" + A.lsg + "</b>")); if(A.q) s += Z(T("fehlt", null, l), A.h + " · " + A.G.length + " · " + A.G[0].length + " − " + A.sum + " = <b>" + A.lsg + "</b>"); return s; }
      case "wuerfel": return A.turm ? Z(A.n + " · 7 − " + A.t, "<b>" + A.lsg + "</b>") : Z(T("gegen7", null, l), "7 − " + A.t + " = <b>" + A.lsg + "</b>");
      case "wege": return Z("(r + o)! : (r! · o!)", "(" + A.r + " + " + A.o + ")! : (" + A.r + "! · " + A.o + "!) = <b>" + A.lsg + "</b>");
      default: { var dir = A.start, s2 = [T(RI[dir], null, l)]; A.B.forEach(function(x){ var g = x[1] / 90; if(x[0] === "re" || x[0] === "grad_re") dir = (dir + g) % 4; else if(x[0] === "li" || x[0] === "grad_li") dir = (dir + 4 - g) % 4; else dir = (dir + 2) % 4; s2.push(T(RI[dir], null, l)); }); return Z("", E(s2.join(" → "))) + Z("", "<b>" + E(T(RI[+A.lsg], null, l)) + "</b>"); }
    }
  }
  function hinweise(A, l){ return [T({ folge: "h_folge", muster: "h_muster", bau: "h_bau", wuerfel: "h_wuerfel", wege: "h_wege", ri: "h_ri" }[A.art], null, l)]; }
  if(!document.getElementById("wsKcss")){ var st0 = document.createElement("style"); st0.id = "wsKcss"; st0.textContent = ".wsK-t{border-collapse:collapse;margin:4px 0;font-size:15px}.wsK-t th,.wsK-t td{border:1px solid #B0B0B8;padding:5px 10px;text-align:center;min-width:28px}.wsK-t th{background:#EEF3FB;color:#0B1E3F;font-weight:600}body.night .wsK-t td{color:#F1F5FB;border-color:#5C6B85}"; document.head.appendChild(st0); }
  K.einfach({ id: "raK", typ: "math.raum-muster.mix", alt: ["math.raum-muster"], topics: ["raum-orientierung"], P: P, arten: ["folge", "muster", "bau", "wuerfel", "wege", "ri"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
