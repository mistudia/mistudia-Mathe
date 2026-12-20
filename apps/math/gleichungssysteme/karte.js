// gleichungssysteme/karte.js – 20.12.2026: Lineare Gleichungssysteme in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Kleine ganze Zahlen · 2 Negative Zahlen · 3 Brüche & Sachaufgaben
// Arten:  Einsetzen · Gleichsetzen · Addieren · y bestimmen · Anzahl der Lösungen · Sachaufgabe
(function(){
  "use strict";
  var P = {
    de: { st: ["Kleine ganze Zahlen", "Negative Zahlen", "Brüche & Sachaufgaben"], a: ["Einsetzungsverfahren", "Gleichsetzungsverfahren", "Additionsverfahren", "y bestimmen", "Anzahl der Lösungen", "Sachaufgabe"],
      q_x: "Löse das Gleichungssystem. Gib x an.", q_y: "Löse das Gleichungssystem. Gib y an.", q_n: "Wie viele Lösungen hat das Gleichungssystem?", eine: "genau eine", keine: "keine", unendl: "unendlich viele", tipp: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt.",
      t_tiere: "Auf einem Hof leben Hühner und Kaninchen, zusammen {k} Tiere mit {b} Beinen. Wie viele Kaninchen sind es?", t_karten: "Für ein Konzert wurden {n} Karten verkauft: Erwachsene zahlen {e} €, Kinder {c} €. Einnahmen: {s} €. Wie viele Kinderkarten wurden verkauft?", t_muenzen: "In einer Kasse liegen {n} Münzen, nur 1-€- und 2-€-Münzen, zusammen {s} €. Wie viele 2-€-Münzen sind es?",
      einsetzen: "einsetzen", gleich: "gleichsetzen", addieren: "addieren", ergibt: "ergibt", steig: "Steigungen", h_ein: "Die nach y aufgelöste Gleichung in die andere einsetzen.", h_gl: "Beide Gleichungen sind nach y aufgelöst – gleichsetzen.", h_add: "Gleichungen so addieren, dass eine Variable wegfällt.", h_y: "Erst x bestimmen, dann einsetzen und y ausrechnen.", h_n: "Als Geraden y = mx + b schreiben: verschiedene Steigungen → genau eine; gleiche Steigung → keine oder unendlich viele.", h_text: "Zwei Unbekannte, zwei Angaben → zwei Gleichungen." },
    en: { st: ["Small whole numbers", "Negative numbers", "Fractions & word problems"], a: ["Substitution", "Equating", "Elimination", "Find y", "Number of solutions", "Word problem"],
      q_x: "Solve the system. Give x.", q_y: "Solve the system. Give y.", q_n: "How many solutions does the system have?", eine: "exactly one", keine: "none", unendl: "infinitely many", tipp: "Fractions like 3/2 or decimals are allowed.",
      t_tiere: "A farm has chickens and rabbits, {k} animals with {b} legs in total. How many rabbits are there?", t_karten: "{n} concert tickets were sold: adults pay €{e}, children €{c}. Takings: €{s}. How many child tickets were sold?", t_muenzen: "A till holds {n} coins, only €1 and €2 coins, worth €{s} in total. How many €2 coins are there?",
      einsetzen: "substitute", gleich: "set equal", addieren: "add", ergibt: "gives", steig: "slopes", h_ein: "Substitute the equation solved for y into the other one.", h_gl: "Both equations are solved for y – set them equal.", h_add: "Add the equations so that one variable disappears.", h_y: "First find x, then substitute and work out y.", h_n: "Write them as lines y = mx + b: different slopes → exactly one; same slope → none or infinitely many.", h_text: "Two unknowns, two facts → two equations." },
    es: { st: ["Enteros pequeños", "Números negativos", "Fracciones y problemas"], a: ["Sustitución", "Igualación", "Reducción", "Hallar y", "Número de soluciones", "Problema"],
      q_x: "Resuelve el sistema. Da x.", q_y: "Resuelve el sistema. Da y.", q_n: "¿Cuántas soluciones tiene el sistema?", eine: "exactamente una", keine: "ninguna", unendl: "infinitas", tipp: "Se permiten fracciones como 3/2 o decimales.",
      t_tiere: "En una granja hay gallinas y conejos: {k} animales con {b} patas en total. ¿Cuántos conejos hay?", t_karten: "Se vendieron {n} entradas: adultos pagan {e} €, niños {c} €. Recaudación: {s} €. ¿Cuántas entradas infantiles se vendieron?", t_muenzen: "En una caja hay {n} monedas, solo de 1 € y 2 €, con {s} € en total. ¿Cuántas monedas de 2 € hay?",
      einsetzen: "sustituir", gleich: "igualar", addieren: "sumar", ergibt: "da", steig: "pendientes", h_ein: "Sustituye la ecuación despejada en y en la otra.", h_gl: "Ambas están despejadas en y: iguálalas.", h_add: "Suma las ecuaciones para que desaparezca una incógnita.", h_y: "Primero halla x, luego sustituye y calcula y.", h_n: "Escríbelas como rectas y = mx + b: pendientes distintas → una; misma pendiente → ninguna o infinitas.", h_text: "Dos incógnitas, dos datos → dos ecuaciones." },
    zh: { st: ["小整数", "负数", "分数与应用题"], a: ["代入法", "等值法", "加减消元法", "求 y", "解的个数", "应用题"],
      q_x: "解方程组，写出 x。", q_y: "解方程组，写出 y。", q_n: "方程组有几个解？", eine: "恰好一个", keine: "没有", unendl: "无数个", tipp: "可以写 3/2 这样的分数或小数。",
      t_tiere: "农场里有鸡和兔，共 {k} 只，共 {b} 条腿。兔有几只？", t_karten: "音乐会卖出 {n} 张票：成人 {e} 欧元，儿童 {c} 欧元，共收入 {s} 欧元。卖出几张儿童票？", t_muenzen: "钱箱里有 {n} 枚硬币，只有 1 欧元和 2 欧元，共 {s} 欧元。2 欧元硬币有几枚？",
      einsetzen: "代入", gleich: "令两式相等", addieren: "相加", ergibt: "得", steig: "斜率", h_ein: "把解出 y 的式子代入另一个方程。", h_gl: "两个方程都已解出 y，令它们相等。", h_add: "把方程相加，使一个未知数消去。", h_y: "先求 x，再代入求 y。", h_n: "写成直线 y = mx + b：斜率不同 → 一个解；斜率相同 → 无解或无数解。", h_text: "两个未知数、两个条件 → 两个方程。" },
    fr: { st: ["Petits entiers", "Nombres négatifs", "Fractions et problèmes"], a: ["Substitution", "Égalisation", "Combinaison", "Trouver y", "Nombre de solutions", "Problème"],
      q_x: "Résous le système. Donne x.", q_y: "Résous le système. Donne y.", q_n: "Combien de solutions le système a-t-il ?", eine: "exactement une", keine: "aucune", unendl: "une infinité", tipp: "Les fractions comme 3/2 ou les décimaux sont acceptés.",
      t_tiere: "Une ferme a des poules et des lapins : {k} animaux et {b} pattes en tout. Combien y a-t-il de lapins ?", t_karten: "{n} billets de concert ont été vendus : adultes {e} €, enfants {c} €. Recette : {s} €. Combien de billets enfant ?", t_muenzen: "Une caisse contient {n} pièces de 1 € et de 2 €, soit {s} € en tout. Combien de pièces de 2 € ?",
      einsetzen: "remplacer", gleich: "égaliser", addieren: "additionner", ergibt: "donne", steig: "pentes", h_ein: "Remplace y dans l’autre équation par l’expression trouvée.", h_gl: "Les deux équations donnent y : égalise-les.", h_add: "Additionne les équations pour éliminer une inconnue.", h_y: "Trouve d’abord x, puis remplace pour calculer y.", h_n: "Écris-les comme droites y = mx + b : pentes différentes → une ; même pente → aucune ou une infinité.", h_text: "Deux inconnues, deux informations → deux équations." },
    ru: { st: ["Небольшие целые", "Отрицательные числа", "Дроби и задачи"], a: ["Подстановка", "Приравнивание", "Сложение", "Найти y", "Число решений", "Текстовая задача"],
      q_x: "Реши систему. Укажи x.", q_y: "Реши систему. Укажи y.", q_n: "Сколько решений имеет система?", eine: "ровно одно", keine: "нет решений", unendl: "бесконечно много", tipp: "Можно вводить дроби вроде 3/2 или десятичные числа.",
      t_tiere: "На ферме куры и кролики: всего {k} животных и {b} ног. Сколько кроликов?", t_karten: "Продано {n} билетов: взрослый {e} €, детский {c} €. Выручка {s} €. Сколько детских билетов продано?", t_muenzen: "В кассе {n} монет по 1 € и 2 €, всего {s} €. Сколько монет по 2 €?",
      einsetzen: "подставляем", gleich: "приравниваем", addieren: "складываем", ergibt: "получаем", steig: "угловые коэффициенты", h_ein: "Подставь выраженный y в другое уравнение.", h_gl: "Оба уравнения решены относительно y – приравняй.", h_add: "Сложи уравнения так, чтобы одна переменная исчезла.", h_y: "Сначала найди x, потом подставь и вычисли y.", h_n: "Запиши как прямые y = mx + b: разные наклоны → одно; одинаковый → нет или бесконечно много.", h_text: "Два неизвестных, два условия → два уравнения." },
    ar: { st: ["أعداد صحيحة صغيرة", "أعداد سالبة", "كسور ومسائل"], a: ["التعويض", "المساواة", "الحذف بالجمع", "إيجاد y", "عدد الحلول", "مسألة كلامية"],
      q_x: "حلّ النظام. أعطِ x.", q_y: "حلّ النظام. أعطِ y.", q_n: "كم حلًا للنظام؟", eine: "حل واحد فقط", keine: "لا حل", unendl: "عدد لا نهائي", tipp: "يمكن كتابة كسور مثل 3/2 أو أعداد عشرية.",
      t_tiere: "في مزرعة دجاج وأرانب: {k} حيوانًا و{b} رجلًا. كم أرنبًا؟", t_karten: "بيعت {n} تذكرة لحفل: الكبار {e} €، الأطفال {c} €. الإيراد {s} €. كم تذكرة أطفال؟", t_muenzen: "في صندوق {n} قطعة نقدية من فئة 1 € و2 € فقط، مجموعها {s} €. كم قطعة من فئة 2 €؟",
      einsetzen: "التعويض", gleich: "المساواة", addieren: "الجمع", ergibt: "يعطي", steig: "الميول", h_ein: "عوّض y المحسوب في المعادلة الأخرى.", h_gl: "المعادلتان محلولتان بالنسبة لـ y: ساوِ بينهما.", h_add: "اجمع المعادلتين بحيث يختفي متغير.", h_y: "أوجد x أولًا ثم عوّض لحساب y.", h_n: "اكتبهما كمستقيمين y = mx + b: ميل مختلف → حل واحد؛ نفس الميل → لا حل أو لا نهاية.", h_text: "مجهولان ومعلومتان → معادلتان." },
    ja: { st: ["小さい整数", "負の数", "分数と文章題"], a: ["代入法", "等置法", "加減法", "y を求める", "解の個数", "文章題"],
      q_x: "連立方程式を解いて x を答えよう。", q_y: "連立方程式を解いて y を答えよう。", q_n: "この連立方程式の解はいくつ？", eine: "ただ 1 つ", keine: "ない", unendl: "無数にある", tipp: "3/2 のような分数や小数も使えるよ。",
      t_tiere: "農場にニワトリとウサギが合わせて {k} 匹、足は合わせて {b} 本。ウサギは何匹？", t_karten: "コンサートのチケットが {n} 枚売れた。大人 {e} €、子ども {c} €で、売上は {s} €。子どものチケットは何枚？", t_muenzen: "1 € と 2 € の硬貨が合わせて {n} 枚、合計 {s} €。2 € 硬貨は何枚？",
      einsetzen: "代入", gleich: "等しいとおく", addieren: "たす", ergibt: "より", steig: "傾き", h_ein: "y について解いた式をもう一方に代入する。", h_gl: "どちらも y について解いてあるので、等しいとおく。", h_add: "式をたして 1 つの文字を消す。", h_y: "まず x を求め、代入して y を計算。", h_n: "直線 y = mx + b にすると：傾きが違う → 1 つ、同じ → 解なしか無数。", h_text: "わからない数が 2 つ、条件が 2 つ → 式が 2 つ。" },
    pt: { st: ["Inteiros pequenos", "Números negativos", "Frações e problemas"], a: ["Substituição", "Igualação", "Adição", "Achar y", "Número de soluções", "Problema"],
      q_x: "Resolva o sistema. Dê x.", q_y: "Resolva o sistema. Dê y.", q_n: "Quantas soluções o sistema tem?", eine: "exatamente uma", keine: "nenhuma", unendl: "infinitas", tipp: "Frações como 3/2 ou decimais são aceitos.",
      t_tiere: "Num sítio há galinhas e coelhos: {k} animais com {b} patas no total. Quantos coelhos há?", t_karten: "Foram vendidos {n} ingressos: adultos pagam {e} €, crianças {c} €. Arrecadação: {s} €. Quantos ingressos infantis foram vendidos?", t_muenzen: "Num caixa há {n} moedas, só de 1 € e 2 €, somando {s} €. Quantas moedas de 2 € há?",
      einsetzen: "substituir", gleich: "igualar", addieren: "somar", ergibt: "dá", steig: "inclinações", h_ein: "Substitua a equação resolvida para y na outra.", h_gl: "As duas estão resolvidas para y: iguale-as.", h_add: "Some as equações para que uma variável desapareça.", h_y: "Primeiro ache x, depois substitua e calcule y.", h_n: "Escreva como retas y = mx + b: inclinações diferentes → uma; mesma inclinação → nenhuma ou infinitas.", h_text: "Duas incógnitas, duas informações → duas equações." },
    it: { st: ["Piccoli interi", "Numeri negativi", "Frazioni e problemi"], a: ["Sostituzione", "Confronto", "Riduzione", "Trovare y", "Numero di soluzioni", "Problema"],
      q_x: "Risolvi il sistema. Indica x.", q_y: "Risolvi il sistema. Indica y.", q_n: "Quante soluzioni ha il sistema?", eine: "esattamente una", keine: "nessuna", unendl: "infinite", tipp: "Sono ammesse frazioni come 3/2 o decimali.",
      t_tiere: "In una fattoria ci sono galline e conigli: {k} animali con {b} zampe in tutto. Quanti conigli ci sono?", t_karten: "Sono stati venduti {n} biglietti: adulti {e} €, bambini {c} €. Incasso: {s} €. Quanti biglietti per bambini?", t_muenzen: "In una cassa ci sono {n} monete da 1 € e 2 €, per un totale di {s} €. Quante monete da 2 €?",
      einsetzen: "sostituire", gleich: "uguagliare", addieren: "sommare", ergibt: "dà", steig: "pendenze", h_ein: "Sostituisci y ricavata nell’altra equazione.", h_gl: "Entrambe danno y: uguagliale.", h_add: "Somma le equazioni in modo che una incognita sparisca.", h_y: "Prima trova x, poi sostituisci e calcola y.", h_n: "Scrivile come rette y = mx + b: pendenze diverse → una; stessa pendenza → nessuna o infinite.", h_text: "Due incognite, due dati → due equazioni." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b){ var x; do { x = rnd(a, b); } while(!x); return x; }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1e6) / 1e6; }
  function z(x, l){ return K.zahl(r(x), l); }
  function k(x, l){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); }
  // Term a·x + b·y (+ c) als Text, Variablen frei
  function term(L, l){ var s = ""; L.forEach(function(t){ var a = t[0], v = t[1]; if(!a) return; var w = (a === 1 && v ? "" : a === -1 && v ? "−" : z(Math.abs(a), l)) + v; if(a === -1 && v) w = v; s += s ? (a < 0 ? " − " : " + ") + w : (a < 0 ? "−" : "") + w; }); return s || "0"; }
  function lsg(st){ return st === 1 ? [rnd(1, 8), rnd(1, 8)] : st === 2 ? [nz(-8, 8), nz(-8, 8)] : [nz(-9, 9) / 2, nz(-8, 8)]; }
  function gen(st, art){
    var A = { ein: "zahl" }, L = lsg(st), x = L[0], y = L[1], m, b, n, c;
    A.x = x; A.y = y; A.frageY = art === "y";
    switch(art){
      case "ein": { m = st === 1 ? rnd(1, 4) : nz(-4, 4); b = r(y - m * x); var a2 = st === 1 ? rnd(1, 4) : nz(-5, 5), b2 = st === 1 ? rnd(1, 4) : nz(-5, 5); if(a2 + b2 * m === 0) b2++; A.g = [["y", m, b], [a2, b2, r(a2 * x + b2 * y)]]; A.lsg = x; return A; }
      case "gl": { m = st === 1 ? rnd(1, 5) : nz(-5, 5); do { n = st === 1 ? rnd(1, 5) : nz(-5, 5); } while(n === m); A.g = [["y", m, r(y - m * x)], ["y", n, r(y - n * x)]]; A.lsg = x; return A; }
      case "add": case "y": { var a1 = st === 1 ? rnd(1, 5) : nz(-6, 6), b1 = rnd(1, 5), a3 = st === 1 ? rnd(1, 5) : nz(-6, 6); if(a1 + a3 === 0) a3++; A.g = [[a1, b1, r(a1 * x + b1 * y)], [a3, -b1, r(a3 * x - b1 * y)]]; A.lsg = art === "y" ? y : x; return A; }
      case "anz": { m = nz(-4, 4); b = nz(-6, 6); var w = wahl(["eine", "keine", "unendl"]), f = rnd(2, 3);
        A.g = [["y", m, b], w === "eine" ? ["y", m + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 3), nz(-6, 6)] : w === "keine" ? [-m * f, f, b * f + f * rnd(1, 4)] : [-m * f, f, b * f]];
        A.w = w; A.ein = "wahl"; A.optT = ["eine", "keine", "unendl"]; A.lsg = String(A.optT.indexOf(w)); return A; }
      default: { var ty = wahl(["tiere", "karten", "muenzen"]); A.ty = ty;
        if(ty === "tiere"){ var h = rnd(3, st === 1 ? 15 : 40), kn = rnd(2, st === 1 ? 12 : 30); A.v = { k: h + kn, b: 2 * h + 4 * kn }; A.lsg = kn; A.gl = [[[1, "x"], [1, "y"]], h + kn, [[2, "x"], [4, "y"]], 2 * h + 4 * kn]; }
        else if(ty === "karten"){ var e = wahl([8, 10, 12, 15]), cc = wahl([4, 5, 6]), er = rnd(20, 120), ki = rnd(10, 80); A.v = { n: er + ki, e: e, c: cc, s: e * er + cc * ki }; A.lsg = ki; A.gl = [[[1, "x"], [1, "y"]], er + ki, [[e, "x"], [cc, "y"]], e * er + cc * ki]; }
        else { var e1 = rnd(5, 40), z2 = rnd(5, 40); A.v = { n: e1 + z2, s: e1 + 2 * z2 }; A.lsg = z2; A.gl = [[[1, "x"], [1, "y"]], e1 + z2, [[1, "x"], [2, "y"]], e1 + 2 * z2]; }
        return A; }
    }
  }
  function zeileG(G, l){ return G[0] === "y" ? "y = " + term([[G[1], "x"], [G[2], ""]], l) : term([[G[0], "x"], [G[1], "y"]], l) + " = " + z(G[2], l); }
  function sys(A, l){ return '<p><span class="mk-ausdr" dir="ltr"><span>I: ' + zeileG(A.g[0], l) + "</span></span></p>" + '<p><span class="mk-ausdr" dir="ltr"><span>II: ' + zeileG(A.g[1], l) + "</span></span></p>"; }
  function frage(A, l){
    if(A.art === "text") return "<p>" + E(T("t_" + A.ty, A.v, l)) + "</p>";
    if(A.art === "anz") return "<p>" + E(T("q_n", null, l)) + "</p>" + sys(A, l);
    return "<p>" + E(T(A.frageY ? "q_y" : "q_x", null, l)) + "</p>" + sys(A, l) + (A.st === 3 ? '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>" : "");
  }
  function br(x){ return Number.isInteger(x) ? String(x).replace("-", "−") : (Math.round(x * 2) + "/2").replace("-", "−"); }
  function weg(A, l){
    var Z = K.zeile, G = A.g, x = A.x, y = A.y;
    switch(A.art){
      case "ein": { var m = G[0][1], b = G[0][2], a = G[1][0], c = G[1][1]; return Z(T("einsetzen", null, l), term([[a, "x"]], l) + " + " + k(c, l) + " · (" + term([[m, "x"], [b, ""]], l) + ") = " + z(G[1][2], l)) + Z("", term([[r(a + c * m), "x"]], l) + " = " + z(r(G[1][2] - c * b), l)) + Z("", "<b>x = " + br(x) + "</b>" + (Number.isInteger(x) ? "" : " = " + z(x, l))) + Z("y", z(y, l)); }
      case "gl": return Z(T("gleich", null, l), term([[G[0][1], "x"], [G[0][2], ""]], l) + " = " + term([[G[1][1], "x"], [G[1][2], ""]], l)) + Z("", term([[r(G[0][1] - G[1][1]), "x"]], l) + " = " + z(r(G[1][2] - G[0][2]), l)) + Z("", "<b>x = " + br(x) + "</b>") + Z("y", z(y, l));
      case "add": case "y": { var s = r(G[0][0] + G[1][0]), rs = r(G[0][2] + G[1][2]); return Z("I + II", term([[s, "x"]], l) + " = " + z(rs, l)) + Z("", (A.frageY ? "x = " + br(x) : "<b>x = " + br(x) + "</b>")) + (A.frageY ? Z(T("einsetzen", null, l) + " (I)", term([[G[0][0], ""]], l) + " · " + k(x, l) + " + " + term([[G[0][1], "y"]], l) + " = " + z(G[0][2], l)) + Z("", "<b>y = " + z(y, l) + "</b>") : Z("y", z(y, l))); }
      case "anz": { var m2 = G[1][0] === "y" ? G[1][1] : r(-G[1][0] / G[1][1]), b2 = G[1][0] === "y" ? G[1][2] : r(G[1][2] / G[1][1]); return Z("II", "y = " + term([[m2, "x"], [b2, ""]], l)) + Z(T("steig", null, l), "m = " + z(G[0][1], l) + ", " + z(m2, l)) + Z("", "<b>" + E(T(A.w, null, l)) + "</b>"); }
      default: { var g = A.gl; return Z("I", term(g[0], l) + " = " + z(g[1], l)) + Z("II", term(g[2], l) + " = " + z(g[3], l)) + Z("", "y = <b>" + z(A.lsg, l) + "</b>"); }
    }
  }
  function hinweise(A, l){ return [T({ ein: "h_ein", gl: "h_gl", add: "h_add", y: "h_y", anz: "h_n", text: "h_text" }[A.art], null, l)]; }
  K.einfach({ id: "gsK", typ: "math.gleichungssysteme.mix", alt: ["math.gleichungssysteme"], topics: ["gleichungssysteme"], P: P, arten: ["ein", "gl", "add", "y", "anz", "text"], gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    antwortText: function(A, l){ return A.ein === "zahl" ? (Number.isInteger(A.lsg) ? z(A.lsg, l) : br(A.lsg) + " = " + z(A.lsg, l)) : ""; } });
})();
