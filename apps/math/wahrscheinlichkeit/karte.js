// wahrscheinlichkeit/karte.js – 20.12.2026: Wahrscheinlichkeit in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Laplace-Experimente · 2 Mehrstufig & Additionssatz · 3 Bedingt & Erwartungswert
// Arten:  Laplace · Gegenereignis · Pfadregel · Oder-Ereignis · Vierfeldertafel · Erwartungswert
(function(){
  "use strict";
  var P = {
    de: { st: ["Laplace-Experimente", "Mehrstufig & Additionssatz", "Bedingt & Erwartungswert"], a: ["Laplace", "Gegenereignis", "Pfadregel", "Oder-Ereignis", "Vierfeldertafel", "Erwartungswert"],
      tipp: "Als Bruch (z. B. 3/8) oder als Dezimalzahl auf drei Nachkommastellen.",
      w_gr: "Ein Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für eine Zahl größer als {k}?", w_ger: "Ein Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl?", urne: "In einer Urne liegen {r} rote, {b} blaue und {g} grüne Kugeln. Eine Kugel wird gezogen. P(rot) = ?",
      summe: "Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme {s}?", karten: "Aus einem Kartenspiel mit 52 Karten (4 Farben, je 13 Werte, 4 Asse) wird eine Karte gezogen. Wie groß ist P(Ass oder Herz)?",
      g_p: "Es gilt P(E) = {p}. Berechne P(nicht E).", g_sechs: "Ein Würfel wird {n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für mindestens eine Sechs?",
      p_mit: "Aus der Urne ({r} rot, {b} blau) wird zweimal mit Zurücklegen gezogen. P(rot, rot) = ?", p_ohne: "Aus der Urne ({r} rot, {b} blau) wird zweimal ohne Zurücklegen gezogen. P(rot, rot) = ?", p_eins: "Aus der Urne ({r} rot, {b} blau) wird zweimal ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit für genau eine rote Kugel?",
      o_w: "Ein Würfel wird geworfen. A: „gerade Zahl“, B: „die Zahl {k}“. P(A oder B) = ?", o_add: "Es gilt P(A) = {a}, P(B) = {b} und P(A und B) = {c}. Berechne P(A oder B).",
      v_und: "Die Tabelle zeigt {n} Personen. Wie groß ist die Wahrscheinlichkeit, dass eine zufällig gewählte Person {A} und {B} ist?", v_bed: "Die Tabelle zeigt {n} Personen. Eine Person ist {A}. Wie groß ist die Wahrscheinlichkeit, dass sie {B} ist?",
      v_bayes: "In einer Fabrik sind {p} % der Teile fehlerhaft. Ein Prüfgerät meldet {s} % der fehlerhaften Teile, aber auch {f} % der guten Teile. Ein Teil wird gemeldet. Wie groß ist die Wahrscheinlichkeit, dass es wirklich fehlerhaft ist?",
      e_rad: "Ein Glücksrad hat die Felder {f}. Jedes Feld ist gleich groß. Welche Zahl ergibt sich im Mittel (Erwartungswert)?", e_spiel: "Ein Spiel kostet {e} € Einsatz. Mit Wahrscheinlichkeit {p} gewinnt man {g} €, sonst nichts. Wie hoch ist der mittlere Gewinn pro Spiel (Auszahlung minus Einsatz)?", e_fair: "Mit Wahrscheinlichkeit {p1} gewinnt man {g1} €, mit Wahrscheinlichkeit {p2} gewinnt man {g2} €, sonst nichts. Welcher Einsatz macht das Spiel fair?",
      A1: "Sportler", A0: "kein Sportler", B1: "Brillenträger", B0: "ohne Brille", ges: "gesamt", treffer: "günstige", moeglich: "mögliche", fair: "fair: Einsatz = Erwartungswert der Auszahlung",
      h_lap: "P = günstige Ergebnisse : mögliche Ergebnisse", h_geg: "P(nicht E) = 1 − P(E); „mindestens eine“ über das Gegenereignis „keine“.", h_pfad: "Entlang eines Pfades multiplizieren, verschiedene Pfade addieren. Ohne Zurücklegen ändern sich die Zahlen beim 2. Zug.", h_oder: "P(A oder B) = P(A) + P(B) − P(A und B)", h_vier: "P(A und B) = Feld : gesamt; P(B | A) = Feld : Zeilensumme von A", h_erw: "E = Σ Wert · Wahrscheinlichkeit" },
    en: { st: ["Laplace experiments", "Multi-stage & addition rule", "Conditional & expected value"], a: ["Laplace", "Complement", "Path rule", "Or-event", "Two-way table", "Expected value"],
      tipp: "As a fraction (e.g. 3/8) or as a decimal to three places.",
      w_gr: "A die is rolled. What is the probability of a number greater than {k}?", w_ger: "A die is rolled. What is the probability of an even number?", urne: "An urn contains {r} red, {b} blue and {g} green balls. One ball is drawn. P(red) = ?",
      summe: "Two dice are rolled. What is the probability that the sum is {s}?", karten: "One card is drawn from a pack of 52 cards (4 suits of 13, 4 aces). What is P(ace or heart)?",
      g_p: "We know P(E) = {p}. Calculate P(not E).", g_sechs: "A die is rolled {n} times. What is the probability of at least one six?",
      p_mit: "Two balls are drawn with replacement from the urn ({r} red, {b} blue). P(red, red) = ?", p_ohne: "Two balls are drawn without replacement from the urn ({r} red, {b} blue). P(red, red) = ?", p_eins: "Two balls are drawn without replacement from the urn ({r} red, {b} blue). What is the probability of exactly one red ball?",
      o_w: "A die is rolled. A: “even number”, B: “the number {k}”. P(A or B) = ?", o_add: "We know P(A) = {a}, P(B) = {b} and P(A and B) = {c}. Calculate P(A or B).",
      v_und: "The table shows {n} people. What is the probability that a randomly chosen person is {A} and {B}?", v_bed: "The table shows {n} people. A person is {A}. What is the probability that they are {B}?",
      v_bayes: "In a factory {p} % of the parts are faulty. A tester flags {s} % of the faulty parts, but also {f} % of the good parts. A part is flagged. What is the probability that it really is faulty?",
      e_rad: "A spinner has the fields {f}, all of equal size. What number do you get on average (expected value)?", e_spiel: "A game costs €{e}. With probability {p} you win €{g}, otherwise nothing. What is the average profit per game (payout minus stake)?", e_fair: "With probability {p1} you win €{g1}, with probability {p2} you win €{g2}, otherwise nothing. Which stake makes the game fair?",
      A1: "an athlete", A0: "not an athlete", B1: "a glasses wearer", B0: "without glasses", ges: "total", treffer: "favourable", moeglich: "possible", fair: "fair: stake = expected payout",
      h_lap: "P = favourable outcomes : possible outcomes", h_geg: "P(not E) = 1 − P(E); “at least one” via the complement “none”.", h_pfad: "Multiply along a path, add different paths. Without replacement the numbers change on the 2nd draw.", h_oder: "P(A or B) = P(A) + P(B) − P(A and B)", h_vier: "P(A and B) = cell : total; P(B | A) = cell : row total of A", h_erw: "E = Σ value · probability" },
    es: { st: ["Experimentos de Laplace", "Varias etapas y suma", "Condicionada y esperanza"], a: ["Laplace", "Suceso contrario", "Regla del camino", "Suceso «o»", "Tabla de contingencia", "Esperanza"],
      tipp: "Como fracción (p. ej. 3/8) o decimal con tres cifras.",
      w_gr: "Se lanza un dado. ¿Cuál es la probabilidad de un número mayor que {k}?", w_ger: "Se lanza un dado. ¿Cuál es la probabilidad de un número par?", urne: "En una urna hay {r} bolas rojas, {b} azules y {g} verdes. Se saca una. P(roja) = ?",
      summe: "Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea {s}?", karten: "Se saca una carta de una baraja de 52 (4 palos de 13, 4 ases). ¿Cuánto vale P(as o corazón)?",
      g_p: "Se sabe que P(E) = {p}. Calcula P(no E).", g_sechs: "Se lanza un dado {n} veces. ¿Cuál es la probabilidad de al menos un seis?",
      p_mit: "Se sacan dos bolas con reposición de la urna ({r} rojas, {b} azules). P(roja, roja) = ?", p_ohne: "Se sacan dos bolas sin reposición de la urna ({r} rojas, {b} azules). P(roja, roja) = ?", p_eins: "Se sacan dos bolas sin reposición de la urna ({r} rojas, {b} azules). ¿Probabilidad de exactamente una roja?",
      o_w: "Se lanza un dado. A: «número par», B: «el número {k}». P(A o B) = ?", o_add: "Se sabe que P(A) = {a}, P(B) = {b} y P(A y B) = {c}. Calcula P(A o B).",
      v_und: "La tabla muestra {n} personas. ¿Probabilidad de que una persona al azar sea {A} y {B}?", v_bed: "La tabla muestra {n} personas. Una persona es {A}. ¿Probabilidad de que sea {B}?",
      v_bayes: "En una fábrica el {p} % de las piezas son defectuosas. Un detector marca el {s} % de las defectuosas, pero también el {f} % de las buenas. Una pieza es marcada. ¿Probabilidad de que sea realmente defectuosa?",
      e_rad: "Una ruleta tiene los campos {f}, todos iguales. ¿Qué número sale de media (esperanza)?", e_spiel: "Un juego cuesta {e} €. Con probabilidad {p} se ganan {g} €, si no, nada. ¿Cuál es la ganancia media por partida (premio menos apuesta)?", e_fair: "Con probabilidad {p1} se ganan {g1} €, con probabilidad {p2} se ganan {g2} €, si no, nada. ¿Qué apuesta hace el juego justo?",
      A1: "deportista", A0: "no deportista", B1: "con gafas", B0: "sin gafas", ges: "total", treffer: "favorables", moeglich: "posibles", fair: "justo: apuesta = premio esperado",
      h_lap: "P = casos favorables : casos posibles", h_geg: "P(no E) = 1 − P(E); «al menos uno» con el contrario «ninguno».", h_pfad: "Multiplica a lo largo de un camino y suma caminos distintos. Sin reposición cambian los números en la 2.ª extracción.", h_oder: "P(A o B) = P(A) + P(B) − P(A y B)", h_vier: "P(A y B) = casilla : total; P(B | A) = casilla : total de la fila A", h_erw: "E = Σ valor · probabilidad" },
    zh: { st: ["古典概型", "多步试验与加法公式", "条件概率与期望"], a: ["古典概型", "对立事件", "路径法则", "“或”事件", "四格表", "期望"],
      tipp: "用分数（如 3/8）或保留三位小数。",
      w_gr: "掷一个骰子。点数大于 {k} 的概率是多少？", w_ger: "掷一个骰子。掷出偶数的概率是多少？", urne: "袋中有 {r} 个红球、{b} 个蓝球、{g} 个绿球。摸出一个球。P(红) = ?",
      summe: "掷两个骰子。点数之和为 {s} 的概率是多少？", karten: "从 52 张扑克牌（4 种花色各 13 张，4 张 A）中抽一张。P(A 或红桃) = ?",
      g_p: "已知 P(E) = {p}。求 P(非 E)。", g_sechs: "掷骰子 {n} 次。至少掷出一次六点的概率是多少？",
      p_mit: "从袋中（{r} 红，{b} 蓝）有放回地摸两次。P(红, 红) = ?", p_ohne: "从袋中（{r} 红，{b} 蓝）不放回地摸两次。P(红, 红) = ?", p_eins: "从袋中（{r} 红，{b} 蓝）不放回地摸两次。恰好摸到一个红球的概率是多少？",
      o_w: "掷一个骰子。A：“偶数”，B：“点数 {k}”。P(A 或 B) = ?", o_add: "已知 P(A) = {a}，P(B) = {b}，P(A 且 B) = {c}。求 P(A 或 B)。",
      v_und: "表中共有 {n} 人。随机选一人，他是{A}且{B}的概率是多少？", v_bed: "表中共有 {n} 人。某人是{A}。他是{B}的概率是多少？",
      v_bayes: "某工厂 {p}% 的零件有缺陷。检测仪能报出 {s}% 的缺陷零件，但也会误报 {f}% 的合格零件。某零件被报警。它真的有缺陷的概率是多少？",
      e_rad: "转盘上有 {f} 这些格子，每格大小相同。平均能转到多少（期望）？", e_spiel: "玩一次要 {e} 欧元。以概率 {p} 赢得 {g} 欧元，否则什么也没有。每局平均收益（奖金减去投入）是多少？", e_fair: "以概率 {p1} 赢 {g1} 欧元，以概率 {p2} 赢 {g2} 欧元，否则什么也没有。投入多少才公平？",
      A1: "运动员", A0: "非运动员", B1: "戴眼镜的人", B0: "不戴眼镜的人", ges: "合计", treffer: "有利", moeglich: "可能", fair: "公平：投入 = 奖金的期望",
      h_lap: "P = 有利结果数 ÷ 所有可能结果数", h_geg: "P(非 E) = 1 − P(E)；“至少一次”用对立事件“一次也没有”。", h_pfad: "同一路径上相乘，不同路径相加。不放回时第二次的数会变。", h_oder: "P(A 或 B) = P(A) + P(B) − P(A 且 B)", h_vier: "P(A 且 B) = 格子数 ÷ 总数；P(B | A) = 格子数 ÷ A 行合计", h_erw: "E = Σ 数值 · 概率" },
    fr: { st: ["Équiprobabilité", "Plusieurs étapes et addition", "Conditionnelle et espérance"], a: ["Équiprobabilité", "Événement contraire", "Règle des chemins", "Événement « ou »", "Tableau croisé", "Espérance"],
      tipp: "En fraction (p. ex. 3/8) ou en décimal arrondi au millième.",
      w_gr: "On lance un dé. Quelle est la probabilité d’obtenir un nombre supérieur à {k} ?", w_ger: "On lance un dé. Quelle est la probabilité d’obtenir un nombre pair ?", urne: "Une urne contient {r} boules rouges, {b} bleues et {g} vertes. On tire une boule. P(rouge) = ?",
      summe: "On lance deux dés. Quelle est la probabilité que la somme soit {s} ?", karten: "On tire une carte d’un jeu de 52 (4 couleurs de 13, 4 as). Combien vaut P(as ou cœur) ?",
      g_p: "On sait que P(E) = {p}. Calcule P(non E).", g_sechs: "On lance un dé {n} fois. Quelle est la probabilité d’obtenir au moins un six ?",
      p_mit: "On tire deux boules avec remise dans l’urne ({r} rouges, {b} bleues). P(rouge, rouge) = ?", p_ohne: "On tire deux boules sans remise dans l’urne ({r} rouges, {b} bleues). P(rouge, rouge) = ?", p_eins: "On tire deux boules sans remise dans l’urne ({r} rouges, {b} bleues). Probabilité d’exactement une boule rouge ?",
      o_w: "On lance un dé. A : « nombre pair », B : « le nombre {k} ». P(A ou B) = ?", o_add: "On sait que P(A) = {a}, P(B) = {b} et P(A et B) = {c}. Calcule P(A ou B).",
      v_und: "Le tableau montre {n} personnes. Probabilité qu’une personne choisie au hasard soit {A} et {B} ?", v_bed: "Le tableau montre {n} personnes. Une personne est {A}. Probabilité qu’elle soit {B} ?",
      v_bayes: "Dans une usine, {p} % des pièces sont défectueuses. Un testeur signale {s} % des pièces défectueuses, mais aussi {f} % des bonnes. Une pièce est signalée. Probabilité qu’elle soit vraiment défectueuse ?",
      e_rad: "Une roue a les cases {f}, toutes de même taille. Quel nombre obtient-on en moyenne (espérance) ?", e_spiel: "Un jeu coûte {e} €. Avec la probabilité {p} on gagne {g} €, sinon rien. Quel est le gain moyen par partie (gain moins mise) ?", e_fair: "Avec la probabilité {p1} on gagne {g1} €, avec la probabilité {p2} on gagne {g2} €, sinon rien. Quelle mise rend le jeu équitable ?",
      A1: "sportif", A0: "non sportif", B1: "porteur de lunettes", B0: "sans lunettes", ges: "total", treffer: "favorables", moeglich: "possibles", fair: "équitable : mise = gain espéré",
      h_lap: "P = issues favorables : issues possibles", h_geg: "P(non E) = 1 − P(E) ; « au moins un » avec le contraire « aucun ».", h_pfad: "Multiplier le long d’un chemin, additionner les chemins. Sans remise, les nombres changent au 2ᵉ tirage.", h_oder: "P(A ou B) = P(A) + P(B) − P(A et B)", h_vier: "P(A et B) = case : total ; P(B | A) = case : total de la ligne A", h_erw: "E = Σ valeur · probabilité" },
    ru: { st: ["Классическая вероятность", "Многоэтапные и сложение", "Условная и ожидание"], a: ["Классическая", "Противоположное", "Правило путей", "Событие «или»", "Таблица 2×2", "Математическое ожидание"],
      tipp: "Дробью (например, 3/8) или десятичной с тремя знаками.",
      w_gr: "Бросают кубик. Какова вероятность выпадения числа больше {k}?", w_ger: "Бросают кубик. Какова вероятность чётного числа?", urne: "В урне {r} красных, {b} синих и {g} зелёных шаров. Вынимают один. P(красный) = ?",
      summe: "Бросают два кубика. Какова вероятность, что сумма равна {s}?", karten: "Из колоды в 52 карты (4 масти по 13, 4 туза) вынимают одну. P(туз или черви) = ?",
      g_p: "Известно P(E) = {p}. Найди P(не E).", g_sechs: "Кубик бросают {n} раз. Какова вероятность хотя бы одной шестёрки?",
      p_mit: "Из урны ({r} красных, {b} синих) дважды вынимают шар с возвращением. P(красный, красный) = ?", p_ohne: "Из урны ({r} красных, {b} синих) дважды вынимают шар без возвращения. P(красный, красный) = ?", p_eins: "Из урны ({r} красных, {b} синих) дважды вынимают шар без возвращения. Вероятность ровно одного красного?",
      o_w: "Бросают кубик. A: «чётное число», B: «число {k}». P(A или B) = ?", o_add: "Известно P(A) = {a}, P(B) = {b}, P(A и B) = {c}. Найди P(A или B).",
      v_und: "В таблице {n} человек. Какова вероятность, что случайный человек – {A} и {B}?", v_bed: "В таблице {n} человек. Человек – {A}. Какова вероятность, что он {B}?",
      v_bayes: "На заводе {p} % деталей бракованные. Прибор находит {s} % бракованных, но ошибочно отмечает и {f} % хороших. Деталь отмечена. Какова вероятность, что она действительно бракованная?",
      e_rad: "На колесе поля {f}, все одинаковые. Какое число выпадает в среднем (ожидание)?", e_spiel: "Игра стоит {e} €. С вероятностью {p} выигрываешь {g} €, иначе ничего. Каков средний выигрыш за игру (выплата минус ставка)?", e_fair: "С вероятностью {p1} выигрываешь {g1} €, с вероятностью {p2} – {g2} €, иначе ничего. Какая ставка делает игру честной?",
      A1: "спортсмен", A0: "не спортсмен", B1: "носит очки", B0: "без очков", ges: "всего", treffer: "благоприятные", moeglich: "возможные", fair: "честно: ставка = ожидаемая выплата",
      h_lap: "P = благоприятные исходы : все исходы", h_geg: "P(не E) = 1 − P(E); «хотя бы один» через противоположное «ни одного».", h_pfad: "Вдоль пути умножать, разные пути складывать. Без возвращения числа меняются при 2-м извлечении.", h_oder: "P(A или B) = P(A) + P(B) − P(A и B)", h_vier: "P(A и B) = ячейка : всего; P(B | A) = ячейка : сумма строки A", h_erw: "E = Σ значение · вероятность" },
    ar: { st: ["تجارب لابلاس", "متعددة المراحل وقاعدة الجمع", "الشرطي والقيمة المتوقعة"], a: ["لابلاس", "الحدث المتمم", "قاعدة المسار", "حدث «أو»", "جدول رباعي", "القيمة المتوقعة"],
      tipp: "على شكل كسر (مثلًا 3/8) أو عدد عشري بثلاث منازل.",
      w_gr: "يُرمى نرد. ما احتمال ظهور عدد أكبر من {k}؟", w_ger: "يُرمى نرد. ما احتمال ظهور عدد زوجي؟", urne: "في وعاء {r} كرات حمراء و{b} زرقاء و{g} خضراء. تُسحب كرة. P(حمراء) = ?",
      summe: "يُرمى نردان. ما احتمال أن يكون المجموع {s}؟", karten: "تُسحب ورقة من 52 ورقة (4 أنواع × 13، و4 آسات). ما P(آس أو قلب)؟",
      g_p: "نعلم أن P(E) = {p}. احسب P(ليس E).", g_sechs: "يُرمى نرد {n} مرات. ما احتمال ظهور ستة مرة واحدة على الأقل؟",
      p_mit: "تُسحب كرتان مع الإرجاع من الوعاء ({r} حمراء، {b} زرقاء). P(حمراء، حمراء) = ?", p_ohne: "تُسحب كرتان دون إرجاع من الوعاء ({r} حمراء، {b} زرقاء). P(حمراء، حمراء) = ?", p_eins: "تُسحب كرتان دون إرجاع من الوعاء ({r} حمراء، {b} زرقاء). ما احتمال كرة حمراء واحدة بالضبط؟",
      o_w: "يُرمى نرد. A: «عدد زوجي»، B: «العدد {k}». P(A أو B) = ?", o_add: "نعلم أن P(A) = {a} وP(B) = {b} وP(A و B) = {c}. احسب P(A أو B).",
      v_und: "يبيّن الجدول {n} شخصًا. ما احتمال أن يكون شخص مختار عشوائيًا {A} و{B}؟", v_bed: "يبيّن الجدول {n} شخصًا. شخص ما {A}. ما احتمال أن يكون {B}؟",
      v_bayes: "في مصنع {p} % من القطع معيبة. يكشف جهاز فحص {s} % من المعيبة، لكنه ينبّه أيضًا خطأً على {f} % من السليمة. نُبّه على قطعة. ما احتمال أنها معيبة فعلًا؟",
      e_rad: "عجلة حظ فيها الخانات {f} وكلها متساوية. ما العدد الذي يظهر في المتوسط (القيمة المتوقعة)؟", e_spiel: "تكلفة اللعبة {e} €. باحتمال {p} تربح {g} € وإلا لا شيء. ما متوسط الربح في اللعبة (الجائزة ناقص الرهان)؟", e_fair: "باحتمال {p1} تربح {g1} € وباحتمال {p2} تربح {g2} € وإلا لا شيء. ما الرهان الذي يجعل اللعبة عادلة؟",
      A1: "رياضيًا", A0: "غير رياضي", B1: "يرتدي نظارة", B0: "بدون نظارة", ges: "المجموع", treffer: "المواتية", moeglich: "الممكنة", fair: "عادلة: الرهان = الجائزة المتوقعة",
      h_lap: "P = النتائج المواتية : النتائج الممكنة", h_geg: "P(ليس E) = 1 − P(E)؛ «على الأقل واحد» عبر المتمم «ولا واحد».", h_pfad: "اضرب على طول المسار واجمع المسارات المختلفة. دون إرجاع تتغير الأعداد في السحب الثاني.", h_oder: "P(A أو B) = P(A) + P(B) − P(A و B)", h_vier: "P(A و B) = الخانة : المجموع؛ P(B | A) = الخانة : مجموع صف A", h_erw: "E = Σ القيمة · الاحتمال" },
    ja: { st: ["同様に確からしい", "多段階と加法定理", "条件付きと期待値"], a: ["ラプラス", "余事象", "樹形図の積", "「または」", "四分表", "期待値"],
      tipp: "分数（例：3/8）か小数第3位までの小数で。",
      w_gr: "サイコロを1回投げる。{k} より大きい目が出る確率は？", w_ger: "サイコロを1回投げる。偶数の目が出る確率は？", urne: "袋に赤玉 {r} 個、青玉 {b} 個、緑玉 {g} 個。1個取り出す。P(赤) = ?",
      summe: "サイコロを2個投げる。目の和が {s} になる確率は？", karten: "52枚のトランプ（4マーク×13枚、エース4枚）から1枚引く。P(エースまたはハート) = ?",
      g_p: "P(E) = {p}。P(E でない) を求めよう。", g_sechs: "サイコロを {n} 回投げる。少なくとも1回6が出る確率は？",
      p_mit: "袋（赤 {r}、青 {b}）から玉をもどしながら2回取り出す。P(赤, 赤) = ?", p_ohne: "袋（赤 {r}、青 {b}）から玉をもどさずに2回取り出す。P(赤, 赤) = ?", p_eins: "袋（赤 {r}、青 {b}）から玉をもどさずに2回取り出す。赤がちょうど1個の確率は？",
      o_w: "サイコロを投げる。A：「偶数」、B：「{k} の目」。P(A または B) = ?", o_add: "P(A) = {a}、P(B) = {b}、P(A かつ B) = {c}。P(A または B) を求めよう。",
      v_und: "表は {n} 人の結果。でたらめに選んだ人が{A}で、しかも{B}である確率は？", v_bed: "表は {n} 人の結果。ある人は{A}。その人が{B}である確率は？",
      v_bayes: "工場の部品の {p} % が不良品。検査機は不良品の {s} % を見つけるが、良品の {f} % にも反応する。ある部品に反応した。本当に不良品である確率は？",
      e_rad: "ルーレットのマスは {f}、どれも同じ大きさ。平均でいくつが出る（期待値）？", e_spiel: "1回 {e} € かかるゲーム。確率 {p} で {g} € もらえ、そうでなければ何もない。1回あたりの平均の利益（賞金 − 参加費）は？", e_fair: "確率 {p1} で {g1} €、確率 {p2} で {g2} € もらえ、そうでなければ何もない。公平になる参加費は？",
      A1: "運動部員", A0: "運動部員でない人", B1: "めがねをかけている人", B0: "めがねなしの人", ges: "合計", treffer: "あてはまる", moeglich: "すべての", fair: "公平：参加費 = 賞金の期待値",
      h_lap: "P = あてはまる場合の数 ÷ すべての場合の数", h_geg: "P(E でない) = 1 − P(E)。「少なくとも1回」は余事象「1回もない」から。", h_pfad: "1本の道はかけ算、ちがう道はたし算。もどさないときは2回目の数が変わる。", h_oder: "P(A または B) = P(A) + P(B) − P(A かつ B)", h_vier: "P(A かつ B) = ます目 ÷ 合計、P(B | A) = ます目 ÷ A の行の合計", h_erw: "E = Σ 値 · 確率" },
    pt: { st: ["Experimentos de Laplace", "Várias etapas e adição", "Condicional e valor esperado"], a: ["Laplace", "Evento complementar", "Regra do caminho", "Evento «ou»", "Tabela de dupla entrada", "Valor esperado"],
      tipp: "Como fração (ex.: 3/8) ou decimal com três casas.",
      w_gr: "Um dado é lançado. Qual é a probabilidade de sair um número maior que {k}?", w_ger: "Um dado é lançado. Qual é a probabilidade de sair um número par?", urne: "Numa urna há {r} bolas vermelhas, {b} azuis e {g} verdes. Uma bola é tirada. P(vermelha) = ?",
      summe: "Dois dados são lançados. Qual é a probabilidade de a soma ser {s}?", karten: "Tira-se uma carta de um baralho de 52 (4 naipes de 13, 4 ases). Quanto vale P(ás ou copas)?",
      g_p: "Sabemos que P(E) = {p}. Calcule P(não E).", g_sechs: "Um dado é lançado {n} vezes. Qual é a probabilidade de pelo menos um seis?",
      p_mit: "Tiram-se duas bolas com reposição da urna ({r} vermelhas, {b} azuis). P(vermelha, vermelha) = ?", p_ohne: "Tiram-se duas bolas sem reposição da urna ({r} vermelhas, {b} azuis). P(vermelha, vermelha) = ?", p_eins: "Tiram-se duas bolas sem reposição da urna ({r} vermelhas, {b} azuis). Probabilidade de exatamente uma vermelha?",
      o_w: "Um dado é lançado. A: «número par», B: «o número {k}». P(A ou B) = ?", o_add: "Sabemos que P(A) = {a}, P(B) = {b} e P(A e B) = {c}. Calcule P(A ou B).",
      v_und: "A tabela mostra {n} pessoas. Qual é a probabilidade de uma pessoa sorteada ser {A} e {B}?", v_bed: "A tabela mostra {n} pessoas. Uma pessoa é {A}. Qual é a probabilidade de ela ser {B}?",
      v_bayes: "Numa fábrica, {p} % das peças são defeituosas. Um testador aponta {s} % das defeituosas, mas também {f} % das boas. Uma peça foi apontada. Qual é a probabilidade de ela ser mesmo defeituosa?",
      e_rad: "Uma roleta tem os campos {f}, todos iguais. Que número sai em média (valor esperado)?", e_spiel: "Um jogo custa {e} €. Com probabilidade {p} você ganha {g} €, senão nada. Qual é o lucro médio por partida (prêmio menos aposta)?", e_fair: "Com probabilidade {p1} você ganha {g1} €, com probabilidade {p2} ganha {g2} €, senão nada. Qual aposta torna o jogo justo?",
      A1: "atleta", A0: "não atleta", B1: "usuário de óculos", B0: "sem óculos", ges: "total", treffer: "favoráveis", moeglich: "possíveis", fair: "justo: aposta = prêmio esperado",
      h_lap: "P = casos favoráveis : casos possíveis", h_geg: "P(não E) = 1 − P(E); «pelo menos um» pelo complementar «nenhum».", h_pfad: "Multiplique ao longo de um caminho e some caminhos diferentes. Sem reposição, os números mudam na 2ª retirada.", h_oder: "P(A ou B) = P(A) + P(B) − P(A e B)", h_vier: "P(A e B) = célula : total; P(B | A) = célula : total da linha A", h_erw: "E = Σ valor · probabilidade" },
    it: { st: ["Esperimenti di Laplace", "Più fasi e addizione", "Condizionata e valore atteso"], a: ["Laplace", "Evento contrario", "Regola dei cammini", "Evento «o»", "Tabella a doppia entrata", "Valore atteso"],
      tipp: "Come frazione (es. 3/8) o decimale con tre cifre.",
      w_gr: "Si lancia un dado. Qual è la probabilità di un numero maggiore di {k}?", w_ger: "Si lancia un dado. Qual è la probabilità di un numero pari?", urne: "In un’urna ci sono {r} palline rosse, {b} blu e {g} verdi. Se ne estrae una. P(rossa) = ?",
      summe: "Si lanciano due dadi. Qual è la probabilità che la somma sia {s}?", karten: "Si estrae una carta da un mazzo di 52 (4 semi da 13, 4 assi). Quanto vale P(asso o cuori)?",
      g_p: "Si sa che P(E) = {p}. Calcola P(non E).", g_sechs: "Si lancia un dado {n} volte. Qual è la probabilità di almeno un sei?",
      p_mit: "Si estraggono due palline con reinserimento dall’urna ({r} rosse, {b} blu). P(rossa, rossa) = ?", p_ohne: "Si estraggono due palline senza reinserimento dall’urna ({r} rosse, {b} blu). P(rossa, rossa) = ?", p_eins: "Si estraggono due palline senza reinserimento dall’urna ({r} rosse, {b} blu). Probabilità di esattamente una rossa?",
      o_w: "Si lancia un dado. A: «numero pari», B: «il numero {k}». P(A o B) = ?", o_add: "Si sa che P(A) = {a}, P(B) = {b} e P(A e B) = {c}. Calcola P(A o B).",
      v_und: "La tabella mostra {n} persone. Probabilità che una persona scelta a caso sia {A} e {B}?", v_bed: "La tabella mostra {n} persone. Una persona è {A}. Probabilità che sia {B}?",
      v_bayes: "In una fabbrica il {p} % dei pezzi è difettoso. Un controllo segnala il {s} % dei pezzi difettosi, ma anche il {f} % di quelli buoni. Un pezzo viene segnalato. Probabilità che sia davvero difettoso?",
      e_rad: "Una ruota ha i settori {f}, tutti uguali. Che numero esce in media (valore atteso)?", e_spiel: "Un gioco costa {e} €. Con probabilità {p} si vincono {g} €, altrimenti niente. Qual è il guadagno medio per partita (vincita meno posta)?", e_fair: "Con probabilità {p1} si vincono {g1} €, con probabilità {p2} si vincono {g2} €, altrimenti niente. Quale posta rende il gioco equo?",
      A1: "sportivo", A0: "non sportivo", B1: "con gli occhiali", B0: "senza occhiali", ges: "totale", treffer: "favorevoli", moeglich: "possibili", fair: "equo: posta = vincita attesa",
      h_lap: "P = casi favorevoli : casi possibili", h_geg: "P(non E) = 1 − P(E); «almeno uno» tramite il contrario «nessuno».", h_pfad: "Moltiplica lungo un cammino, somma cammini diversi. Senza reinserimento i numeri cambiano alla 2ª estrazione.", h_oder: "P(A o B) = P(A) + P(B) − P(A e B)", h_vier: "P(A e B) = cella : totale; P(B | A) = cella : totale della riga A", h_erw: "E = Σ valore · probabilità" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function ggt(a, b){ while(b){ var t = a % b; a = b; b = t; } return a; }
  function br(a, b){ var g = ggt(a, b); return (a / g) + "/" + (b / g); }
  function bruch(A, a, b){ A.lsg = r(a / b, 6); A.bz = a; A.bn = b; A.tol = Number.isInteger(a / b * 1000) ? 1e-6 : 0.0006; A.stellen = 3; }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function gen(st, art){
    var A = { ein: "zahl" };
    switch(art){
      case "lap":
        if(st === 1){ if(Math.random() < 0.5){ A.typ = Math.random() < 0.6 ? "w_gr" : "w_ger"; A.k = rnd(1, 4); if(A.typ === "w_gr") bruch(A, 6 - A.k, 6); else bruch(A, 3, 6); } else { A.typ = "urne"; A.r = rnd(1, 8); A.b = rnd(1, 8); A.g = rnd(0, 5); bruch(A, A.r, A.r + A.b + A.g); } return A; }
        if(st === 2){ A.typ = "summe"; A.s = rnd(2, 12); bruch(A, 6 - Math.abs(7 - A.s), 36); return A; }
        A.typ = "karten"; bruch(A, 16, 52); return A;
      case "geg":
        if(st === 1){ A.typ = "g_p"; A.p = rnd(5, 95) / 100; A.lsg = r(1 - A.p, 2); return A; }
        A.typ = "g_sechs"; A.n = st === 2 ? 2 : rnd(3, 5); A.wert = 1 - Math.pow(5 / 6, A.n); A.lsg = r(A.wert, 3); A.tol = 0.0006; A.stellen = 3; A.bz = Math.pow(6, A.n) - Math.pow(5, A.n); A.bn = Math.pow(6, A.n); return A;
      case "pfad": A.r = rnd(2, 6); A.b = rnd(2, 6); var n = A.r + A.b;
        if(st === 1){ A.typ = "p_mit"; bruch(A, A.r * A.r, n * n); return A; }
        if(st === 2){ A.typ = "p_ohne"; bruch(A, A.r * (A.r - 1), n * (n - 1)); return A; }
        A.typ = "p_eins"; bruch(A, 2 * A.r * A.b, n * (n - 1)); return A;
      case "oder":
        if(st === 1){ A.typ = "o_w"; A.k = wahl([1, 3, 5]); bruch(A, 4, 6); return A; }
        A.typ = "o_add"; var a = rnd(2, 6) / 10, b = rnd(2, 5) / 10, c = rnd(1, Math.min(a, b) * 10 - 1) / 10; if(st === 3){ a = rnd(15, 60) / 100; b = rnd(15, 40) / 100; c = rnd(5, Math.floor(Math.min(a, b) * 100) - 2) / 100; } A.a = r(a, 2); A.b = r(b, 2); A.c = r(c, 2); A.lsg = r(A.a + A.b - A.c, 2); return A;
      case "vier":
        if(st === 3){ A.typ = "v_bayes"; A.p = wahl([1, 2, 5, 10]); A.s = wahl([90, 95, 98]); A.f = wahl([2, 5, 10]); var tp = A.p / 100 * A.s / 100, fp = (1 - A.p / 100) * A.f / 100; A.tp = tp; A.fp = fp; A.wert = tp / (tp + fp); A.lsg = r(A.wert, 3); A.tol = 0.0006; A.stellen = 3; return A; }
        var x = rnd(5, 30), y = rnd(5, 30), u = rnd(5, 30), w = rnd(5, 30); A.t = [[x, y], [u, w]]; A.n = x + y + u + w; A.typ = st === 1 ? "v_und" : "v_bed"; A.i = rnd(0, 1); A.j = rnd(0, 1);
        if(st === 1) bruch(A, A.t[A.i][A.j], A.n); else bruch(A, A.t[A.i][A.j], A.t[A.i][0] + A.t[A.i][1]); return A;
      default:
        if(st === 1){ A.typ = "e_rad"; A.f = []; for(var i = 0; i < 4; i++) A.f.push(rnd(0, 10)); A.lsg = r(A.f.reduce(function(s, v){ return s + v; }, 0) / 4, 2); return A; }
        if(st === 2){ A.typ = "e_spiel"; A.e = rnd(1, 5); A.p = wahl([0.1, 0.2, 0.25, 0.05]); A.g = rnd(5, 40); A.lsg = r(A.p * A.g - A.e, 2); A.einheit = "€"; return A; }
        A.typ = "e_fair"; A.p1 = wahl([0.1, 0.05, 0.2]); A.g1 = rnd(10, 50); A.p2 = wahl([0.25, 0.3, 0.4]); A.g2 = rnd(1, 5); A.lsg = r(A.p1 * A.g1 + A.p2 * A.g2, 2); A.einheit = "€"; return A;
    }
  }
  function tabelle(A, l){ var t = A.t, c = function(s){ return "<td>" + s + "</td>"; }, h = function(s){ return "<th>" + E(s) + "</th>"; };
    return '<table class="wsK-t"><tr><th></th>' + h(T("B1", null, l)) + h(T("B0", null, l)) + h(T("ges", null, l)) + "</tr><tr>" + h(T("A1", null, l)) + c(t[0][0]) + c(t[0][1]) + c(t[0][0] + t[0][1]) + "</tr><tr>" + h(T("A0", null, l)) + c(t[1][0]) + c(t[1][1]) + c(t[1][0] + t[1][1]) + "</tr><tr>" + h(T("ges", null, l)) + c(t[0][0] + t[1][0]) + c(t[0][1] + t[1][1]) + c(A.n) + "</tr></table>"; }
  function frage(A, l){
    var tp = '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>", v = { k: A.k, r: A.r, b: A.b, g: A.g, s: A.s, n: A.n, p: z(A.p, l), a: z(A.a, l), c: z(A.c, l), e: z(A.e, l), p1: z(A.p1, l), g1: A.g1, p2: z(A.p2, l), f: A.f && A.f.join ? A.f.join(", ") : A.f };
    if(A.typ === "o_add"){ v.b = z(A.b, l); }
    if(A.typ === "e_spiel"){ v.g = A.g; }
    if(A.typ === "v_und" || A.typ === "v_bed"){ v.A = T(A.i ? "A0" : "A1", null, l); v.B = T(A.j ? "B0" : "B1", null, l); }
    if(A.typ === "v_bayes"){ v.p = A.p; v.s = A.s; v.f = A.f; }
    if(A.typ === "e_fair"){ v.g2 = A.g2; }
    var q = "<p>" + E(T(A.typ, v, l)) + "</p>";
    if(A.t) q += tabelle(A, l);
    return q + (A.bz != null || A.tol ? tp : "");
  }
  function weg(A, l){
    var Z = K.zeile, erg = function(){ return (A.bz != null ? br(A.bz, A.bn) + (Number.isInteger(A.lsg * 1000) && A.bn <= 1000 && A.bz / A.bn === A.lsg ? " = " : " ≈ ") : "") + "<b>" + z(A.tol && !Number.isInteger(A.lsg * 1000) ? r(A.lsg, 3) : A.lsg, l) + (A.einheit ? " " + A.einheit : "") + "</b>"; };
    switch(A.typ){
      case "w_gr": case "w_ger": case "urne": case "summe": case "karten":
        return Z(T("treffer", null, l) + " : " + T("moeglich", null, l), A.bz + " : " + A.bn + " = " + erg()) + (A.typ === "karten" ? Z("", "13 + 4 − 1 = 16") : "");
      case "g_p": return Z("1 − P(E)", "1 − " + z(A.p, l) + " = " + erg());
      case "g_sechs": return Z("1 − P(keine 6)".replace("keine 6", "0 × 6"), "1 − (5/6)" + SUP[A.n] + " = " + erg());
      case "p_mit": { var n = A.r + A.b; return Z("", A.r + "/" + n + " · " + A.r + "/" + n + " = " + erg()); }
      case "p_ohne": { var n2 = A.r + A.b; return Z("", A.r + "/" + n2 + " · " + (A.r - 1) + "/" + (n2 - 1) + " = " + erg()); }
      case "p_eins": { var n3 = A.r + A.b; return Z("", A.r + "/" + n3 + " · " + A.b + "/" + (n3 - 1) + " + " + A.b + "/" + n3 + " · " + A.r + "/" + (n3 - 1) + " = " + erg()); }
      case "o_w": return Z("{2, 4, 6} ∪ {" + A.k + "}", "4/6 = " + erg());
      case "o_add": return Z("P(A) + P(B) − P(A ∩ B)", z(A.a, l) + " + " + z(A.b, l) + " − " + z(A.c, l) + " = " + erg());
      case "v_und": return Z("", A.t[A.i][A.j] + " : " + A.n + " = " + erg());
      case "v_bed": return Z("", A.t[A.i][A.j] + " : " + (A.t[A.i][0] + A.t[A.i][1]) + " = " + erg());
      case "v_bayes": return Z("P(F ∩ M)", z(A.p / 100, l) + " · " + z(A.s / 100, l) + " = " + z(r(A.tp, 5), l)) + Z("P(G ∩ M)", z(1 - A.p / 100, l) + " · " + z(A.f / 100, l) + " = " + z(r(A.fp, 5), l)) + Z("P(F | M)", z(r(A.tp, 5), l) + " : (" + z(r(A.tp, 5), l) + " + " + z(r(A.fp, 5), l) + ") ≈ " + erg());
      case "e_rad": return Z("E", "(" + A.f.join(" + ") + ") : 4 = " + erg());
      case "e_spiel": return Z("E", z(A.p, l) + " · " + A.g + " − " + z(A.e, l) + " = " + erg());
      default: return Z("E", z(A.p1, l) + " · " + A.g1 + " + " + z(A.p2, l) + " · " + A.g2 + " = " + erg()) + Z("", E(T("fair", null, l)));
    }
  }
  function hinweise(A, l){ return [T({ lap: "h_lap", geg: "h_geg", pfad: "h_pfad", oder: "h_oder", vier: "h_vier", erw: "h_erw" }[A.art], null, l)]; }
  if(!document.getElementById("wsKcss")){ var st0 = document.createElement("style"); st0.id = "wsKcss"; st0.textContent = ".wsK-t{border-collapse:collapse;margin:4px 0;font-size:15px}.wsK-t th,.wsK-t td{border:1px solid #B0B0B8;padding:5px 10px;text-align:center}.wsK-t th{background:#EEF3FB;color:#0B1E3F;font-weight:600}body.night .wsK-t th{background:#1B2A44;color:#F1F5FB}body.night .wsK-t td{color:#F1F5FB;border-color:#5C6B85}body.night .wsK-t th{border-color:#5C6B85}"; document.head.appendChild(st0); }
  K.einfach({ id: "wsK", typ: "math.wahrscheinlichkeit.mix", alt: ["math.wahrscheinlichkeit"], topics: ["wahrscheinlichkeit"], P: P, arten: ["lap", "geg", "pfad", "oder", "vier", "erw"], gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    antwortText: function(A){ return (A.bz != null ? br(A.bz, A.bn) + " ≈ " : "") + z(A.tol ? r(A.lsg, 3) : A.lsg, K.sprache()) + (A.einheit ? " " + A.einheit : ""); } });
})();
