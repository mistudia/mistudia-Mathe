// pythagoras/karte.js – 20.12.2026: Satz des Pythagoras in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Ganze Zahlen · 2 Runden auf eine Nachkommastelle · 3 Kommazahlen & zwei Schritte
// Arten:  Hypotenuse · Kathete · Rechtwinklig? · Abstand zweier Punkte · Sachaufgabe · In Figuren
// Die bisherige Übung (math.pythagoras) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Zahlen", "Runden auf eine Nachkommastelle", "Kommazahlen & zwei Schritte"], a: ["Hypotenuse", "Kathete", "Rechtwinklig?", "Abstand zweier Punkte", "Sachaufgabe", "In Figuren"], klass: "Klassische Übung", ja: "Ja", nein: "Nein",
      q_hyp: "Berechne die Hypotenuse c.", q_kat: "Berechne die Kathete a.", q_umk: "Ist ein Dreieck mit den Seiten {s} rechtwinklig?", q_abst: "Berechne den Abstand der Punkte {p} und {q}.",
      q_leiter: "Eine {c} lange Leiter steht {b} von der Wand entfernt. Wie hoch reicht sie?", q_bild: "Ein Bildschirm ist {a} breit und {b} hoch. Wie lang ist die Diagonale?", q_weg: "Jana geht {a} nach Osten und dann {b} nach Norden. Wie weit ist sie (Luftlinie) vom Start entfernt?",
      q_rechteck: "Ein Rechteck ist {a} lang und {b} breit. Wie lang ist die Diagonale?", q_gleichsch: "Ein gleichschenkliges Dreieck hat die Basis {g} und die Schenkel {s}. Wie hoch ist es?", q_quader: "Ein Quader ist {a} lang, {b} breit und {h} hoch. Wie lang ist die Raumdiagonale?", q_quadrat: "Ein Quadrat hat die Seitenlänge {a}. Wie lang ist die Diagonale?",
      runden: "Runde auf eine Nachkommastelle.", gr: "längste Seite", rw: "Das Dreieck ist rechtwinklig.", nrw: "Das Dreieck ist nicht rechtwinklig.", hoehe: "halbe Basis", zuerst: "zuerst die Diagonale der Grundfläche",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Prüfe, ob a² + b² = c² gilt (c ist die längste Seite).", h_abst: "Zeichne ein Steigungsdreieck: Δx und Δy sind die Katheten.", h_sach: "Wo ist der rechte Winkel? Welche Seite liegt ihm gegenüber?", h_figur: "Suche ein rechtwinkliges Dreieck in der Figur." },
    en: { st: ["Whole numbers", "Rounding to one decimal place", "Decimals & two steps"], a: ["Hypotenuse", "Leg", "Right-angled?", "Distance between points", "Word problem", "In shapes"], klass: "Classic practice", ja: "Yes", nein: "No",
      q_hyp: "Calculate the hypotenuse c.", q_kat: "Calculate the leg a.", q_umk: "Is a triangle with sides {s} right-angled?", q_abst: "Calculate the distance between the points {p} and {q}.",
      q_leiter: "A {c} ladder stands {b} away from the wall. How high does it reach?", q_bild: "A screen is {a} wide and {b} high. How long is the diagonal?", q_weg: "Jana walks {a} east and then {b} north. How far is she from the start in a straight line?",
      q_rechteck: "A rectangle is {a} long and {b} wide. How long is the diagonal?", q_gleichsch: "An isosceles triangle has base {g} and equal sides {s}. How tall is it?", q_quader: "A cuboid is {a} long, {b} wide and {h} high. How long is the space diagonal?", q_quadrat: "A square has side length {a}. How long is the diagonal?",
      runden: "Round to one decimal place.", gr: "longest side", rw: "The triangle is right-angled.", nrw: "The triangle is not right-angled.", hoehe: "half the base", zuerst: "first the diagonal of the base",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Check whether a² + b² = c² (c is the longest side).", h_abst: "Draw a slope triangle: Δx and Δy are the legs.", h_sach: "Where is the right angle? Which side is opposite it?", h_figur: "Look for a right-angled triangle in the shape." },
    es: { st: ["Números enteros", "Redondear a una cifra decimal", "Decimales y dos pasos"], a: ["Hipotenusa", "Cateto", "¿Rectángulo?", "Distancia entre puntos", "Problema", "En figuras"], klass: "Práctica clásica", ja: "Sí", nein: "No",
      q_hyp: "Calcula la hipotenusa c.", q_kat: "Calcula el cateto a.", q_umk: "¿Es rectángulo un triángulo de lados {s}?", q_abst: "Calcula la distancia entre los puntos {p} y {q}.",
      q_leiter: "Una escalera de {c} está a {b} de la pared. ¿Hasta qué altura llega?", q_bild: "Una pantalla mide {a} de ancho y {b} de alto. ¿Cuánto mide la diagonal?", q_weg: "Jana camina {a} hacia el este y luego {b} hacia el norte. ¿A qué distancia en línea recta está del punto de partida?",
      q_rechteck: "Un rectángulo mide {a} de largo y {b} de ancho. ¿Cuánto mide la diagonal?", q_gleichsch: "Un triángulo isósceles tiene base {g} y lados iguales {s}. ¿Cuál es su altura?", q_quader: "Un ortoedro mide {a} de largo, {b} de ancho y {h} de alto. ¿Cuánto mide la diagonal del espacio?", q_quadrat: "Un cuadrado tiene lado {a}. ¿Cuánto mide la diagonal?",
      runden: "Redondea a una cifra decimal.", gr: "lado más largo", rw: "El triángulo es rectángulo.", nrw: "El triángulo no es rectángulo.", hoehe: "mitad de la base", zuerst: "primero la diagonal de la base",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Comprueba si a² + b² = c² (c es el lado más largo).", h_abst: "Dibuja un triángulo: Δx y Δy son los catetos.", h_sach: "¿Dónde está el ángulo recto? ¿Qué lado está enfrente?", h_figur: "Busca un triángulo rectángulo en la figura." },
    zh: { st: ["整数", "保留一位小数", "小数和两步计算"], a: ["斜边", "直角边", "是直角三角形吗？", "两点间距离", "应用题", "图形中"], klass: "经典练习", ja: "是", nein: "不是",
      q_hyp: "求斜边 c。", q_kat: "求直角边 a。", q_umk: "边长为 {s} 的三角形是直角三角形吗？", q_abst: "求点 {p} 和 {q} 之间的距离。",
      q_leiter: "一架 {c} 长的梯子，底端离墙 {b}。梯子能够到多高？", q_bild: "一块屏幕宽 {a}，高 {b}。对角线有多长？", q_weg: "佳娜先向东走 {a}，再向北走 {b}。她离起点的直线距离是多少？",
      q_rechteck: "一个长方形长 {a}，宽 {b}。对角线有多长？", q_gleichsch: "一个等腰三角形底边为 {g}，腰长为 {s}。它的高是多少？", q_quader: "一个长方体长 {a}、宽 {b}、高 {h}。体对角线有多长？", q_quadrat: "一个正方形边长为 {a}。对角线有多长？",
      runden: "保留一位小数。", gr: "最长边", rw: "这个三角形是直角三角形。", nrw: "这个三角形不是直角三角形。", hoehe: "底边的一半", zuerst: "先求底面的对角线",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "检查 a² + b² = c² 是否成立（c 是最长边）。", h_abst: "画一个直角三角形：Δx 和 Δy 是直角边。", h_sach: "直角在哪里？哪条边对着直角？", h_figur: "在图形中找一个直角三角形。" },
    fr: { st: ["Nombres entiers", "Arrondir au dixième", "Décimaux et deux étapes"], a: ["Hypoténuse", "Côté de l’angle droit", "Rectangle ?", "Distance entre deux points", "Problème", "Dans des figures"], klass: "Exercice classique", ja: "Oui", nein: "Non",
      q_hyp: "Calcule l’hypoténuse c.", q_kat: "Calcule le côté a.", q_umk: "Un triangle de côtés {s} est-il rectangle ?", q_abst: "Calcule la distance entre les points {p} et {q}.",
      q_leiter: "Une échelle de {c} est posée à {b} du mur. Jusqu’à quelle hauteur monte-t-elle ?", q_bild: "Un écran mesure {a} de large et {b} de haut. Quelle est la longueur de la diagonale ?", q_weg: "Jana marche {a} vers l’est puis {b} vers le nord. À quelle distance à vol d’oiseau est-elle du départ ?",
      q_rechteck: "Un rectangle mesure {a} de long et {b} de large. Quelle est la longueur de la diagonale ?", q_gleichsch: "Un triangle isocèle a pour base {g} et pour côtés égaux {s}. Quelle est sa hauteur ?", q_quader: "Un pavé droit mesure {a} de long, {b} de large et {h} de haut. Quelle est la longueur de sa grande diagonale ?", q_quadrat: "Un carré a pour côté {a}. Quelle est la longueur de la diagonale ?",
      runden: "Arrondis au dixième.", gr: "plus grand côté", rw: "Le triangle est rectangle.", nrw: "Le triangle n’est pas rectangle.", hoehe: "moitié de la base", zuerst: "d’abord la diagonale de la base",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Vérifie si a² + b² = c² (c est le plus grand côté).", h_abst: "Dessine un triangle : Δx et Δy sont les côtés de l’angle droit.", h_sach: "Où est l’angle droit ? Quel côté lui est opposé ?", h_figur: "Cherche un triangle rectangle dans la figure." },
    ru: { st: ["Целые числа", "Округление до десятых", "Десятичные дроби и два шага"], a: ["Гипотенуза", "Катет", "Прямоугольный?", "Расстояние между точками", "Текстовая задача", "В фигурах"], klass: "Классическое упражнение", ja: "Да", nein: "Нет",
      q_hyp: "Найди гипотенузу c.", q_kat: "Найди катет a.", q_umk: "Является ли треугольник со сторонами {s} прямоугольным?", q_abst: "Найди расстояние между точками {p} и {q}.",
      q_leiter: "Лестница длиной {c} стоит в {b} от стены. На какую высоту она достаёт?", q_bild: "Экран шириной {a} и высотой {b}. Какова длина диагонали?", q_weg: "Яна прошла {a} на восток, а затем {b} на север. На каком расстоянии по прямой она от начала пути?",
      q_rechteck: "Прямоугольник длиной {a} и шириной {b}. Какова длина диагонали?", q_gleichsch: "У равнобедренного треугольника основание {g}, боковые стороны {s}. Какова его высота?", q_quader: "Параллелепипед длиной {a}, шириной {b} и высотой {h}. Какова длина пространственной диагонали?", q_quadrat: "Сторона квадрата {a}. Какова длина диагонали?",
      runden: "Округли до десятых.", gr: "самая длинная сторона", rw: "Треугольник прямоугольный.", nrw: "Треугольник не прямоугольный.", hoehe: "половина основания", zuerst: "сначала диагональ основания",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Проверь, выполняется ли a² + b² = c² (c – самая длинная сторона).", h_abst: "Нарисуй прямоугольный треугольник: Δx и Δy – его катеты.", h_sach: "Где прямой угол? Какая сторона лежит напротив него?", h_figur: "Найди в фигуре прямоугольный треугольник." },
    ar: { st: ["أعداد صحيحة", "التقريب لمنزلة عشرية واحدة", "أعداد عشرية وخطوتان"], a: ["الوتر", "الضلع القائم", "قائم الزاوية؟", "المسافة بين نقطتين", "مسألة", "في الأشكال"], klass: "التمرين التقليدي", ja: "نعم", nein: "لا",
      q_hyp: "احسب الوتر c.", q_kat: "احسب الضلع القائم a.", q_umk: "هل المثلث الذي أضلاعه {s} قائم الزاوية؟", q_abst: "احسب المسافة بين النقطتين {p} و{q}.",
      q_leiter: "سُلّم طوله {c} يبعد أسفله {b} عن الجدار. إلى أي ارتفاع يصل؟", q_bild: "شاشة عرضها {a} وارتفاعها {b}. ما طول القطر؟", q_weg: "تمشي جنى {a} نحو الشرق ثم {b} نحو الشمال. ما بُعدها عن نقطة البداية في خط مستقيم؟",
      q_rechteck: "مستطيل طوله {a} وعرضه {b}. ما طول القطر؟", q_gleichsch: "مثلث متساوي الساقين قاعدته {g} وساقاه {s}. ما ارتفاعه؟", q_quader: "متوازي مستطيلات طوله {a} وعرضه {b} وارتفاعه {h}. ما طول القطر الفراغي؟", q_quadrat: "مربع طول ضلعه {a}. ما طول القطر؟",
      runden: "قرّب لمنزلة عشرية واحدة.", gr: "أطول ضلع", rw: "المثلث قائم الزاوية.", nrw: "المثلث ليس قائم الزاوية.", hoehe: "نصف القاعدة", zuerst: "أولًا قطر القاعدة",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "تحقّق هل a² + b² = c² (c أطول ضلع).", h_abst: "ارسم مثلثًا قائمًا: Δx وΔy هما الضلعان القائمان.", h_sach: "أين الزاوية القائمة؟ وأي ضلع يقابلها؟", h_figur: "ابحث عن مثلث قائم الزاوية في الشكل." },
    ja: { st: ["整数", "小数第1位まで", "小数と2段階"], a: ["斜辺", "直角をはさむ辺", "直角三角形？", "2点間の距離", "文章題", "図形の中で"], klass: "いつもの練習", ja: "はい", nein: "いいえ",
      q_hyp: "斜辺 c を求めよう。", q_kat: "辺 a を求めよう。", q_umk: "3辺が {s} の三角形は直角三角形？", q_abst: "点 {p} と {q} の距離を求めよう。",
      q_leiter: "長さ {c} のはしごが、壁から {b} はなれて立てかけてある。どの高さまで届く？", q_bild: "画面の横が {a}、たてが {b}。対角線の長さは？", q_weg: "ジャナは東へ {a}、そのあと北へ {b} 歩いた。出発点から一直線で何 はなれている？",
      q_rechteck: "長方形の横が {a}、たてが {b}。対角線の長さは？", q_gleichsch: "二等辺三角形の底辺が {g}、等しい辺が {s}。高さは？", q_quader: "直方体のたて {a}、横 {b}、高さ {h}。対角線の長さは？", q_quadrat: "正方形の1辺が {a}。対角線の長さは？",
      runden: "小数第1位まで求めよう（四捨五入）。", gr: "いちばん長い辺", rw: "この三角形は直角三角形。", nrw: "この三角形は直角三角形ではない。", hoehe: "底辺の半分", zuerst: "まず底面の対角線",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "a² + b² = c² になるか調べよう（c はいちばん長い辺）。", h_abst: "直角三角形をかこう：Δx と Δy が直角をはさむ辺。", h_sach: "直角はどこ？ その向かいの辺はどれ？", h_figur: "図形の中に直角三角形をさがそう。" },
    pt: { st: ["Números inteiros", "Arredondar para uma casa decimal", "Decimais e dois passos"], a: ["Hipotenusa", "Cateto", "Retângulo?", "Distância entre pontos", "Problema", "Em figuras"], klass: "Exercício clássico", ja: "Sim", nein: "Não",
      q_hyp: "Calcule a hipotenusa c.", q_kat: "Calcule o cateto a.", q_umk: "Um triângulo com lados {s} é retângulo?", q_abst: "Calcule a distância entre os pontos {p} e {q}.",
      q_leiter: "Uma escada de {c} está a {b} da parede. Até que altura ela alcança?", q_bild: "Uma tela tem {a} de largura e {b} de altura. Qual é o comprimento da diagonal?", q_weg: "Jana anda {a} para o leste e depois {b} para o norte. A que distância em linha reta ela está do início?",
      q_rechteck: "Um retângulo tem {a} de comprimento e {b} de largura. Qual é o comprimento da diagonal?", q_gleichsch: "Um triângulo isósceles tem base {g} e lados iguais {s}. Qual é a altura?", q_quader: "Um paralelepípedo tem {a} de comprimento, {b} de largura e {h} de altura. Qual é a diagonal espacial?", q_quadrat: "Um quadrado tem lado {a}. Qual é o comprimento da diagonal?",
      runden: "Arredonde para uma casa decimal.", gr: "maior lado", rw: "O triângulo é retângulo.", nrw: "O triângulo não é retângulo.", hoehe: "metade da base", zuerst: "primeiro a diagonal da base",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Confira se a² + b² = c² (c é o maior lado).", h_abst: "Desenhe um triângulo: Δx e Δy são os catetos.", h_sach: "Onde está o ângulo reto? Qual lado fica oposto a ele?", h_figur: "Procure um triângulo retângulo na figura." },
    it: { st: ["Numeri interi", "Arrotondare a un decimale", "Decimali e due passaggi"], a: ["Ipotenusa", "Cateto", "Rettangolo?", "Distanza tra punti", "Problema", "Nelle figure"], klass: "Esercizio classico", ja: "Sì", nein: "No",
      q_hyp: "Calcola l’ipotenusa c.", q_kat: "Calcola il cateto a.", q_umk: "Un triangolo con lati {s} è rettangolo?", q_abst: "Calcola la distanza tra i punti {p} e {q}.",
      q_leiter: "Una scala lunga {c} è appoggiata a {b} dal muro. Fino a che altezza arriva?", q_bild: "Uno schermo è largo {a} e alto {b}. Quanto è lunga la diagonale?", q_weg: "Jana cammina {a} verso est e poi {b} verso nord. Quanto dista in linea d’aria dalla partenza?",
      q_rechteck: "Un rettangolo è lungo {a} e largo {b}. Quanto è lunga la diagonale?", q_gleichsch: "Un triangolo isoscele ha base {g} e lati obliqui {s}. Quanto è alto?", q_quader: "Un parallelepipedo è lungo {a}, largo {b} e alto {h}. Quanto è lunga la diagonale?", q_quadrat: "Un quadrato ha lato {a}. Quanto è lunga la diagonale?",
      runden: "Arrotonda a un decimale.", gr: "lato più lungo", rw: "Il triangolo è rettangolo.", nrw: "Il triangolo non è rettangolo.", hoehe: "metà della base", zuerst: "prima la diagonale della base",
      h_hyp: "c² = a² + b²", h_kat: "a² = c² − b²", h_umk: "Controlla se a² + b² = c² (c è il lato più lungo).", h_abst: "Disegna un triangolo: Δx e Δy sono i cateti.", h_sach: "Dov’è l’angolo retto? Quale lato gli sta di fronte?", h_figur: "Cerca un triangolo rettangolo nella figura." }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function alle(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r1(x){ return Math.round(x * 10) / 10; }
  var TRIPEL = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41], [15, 20, 25], [10, 24, 26], [12, 35, 37]];
  var ARTEN = ["hyp", "kat", "umk", "abst", "sach", "figur"];
  // Zahl mit Einheit (Komma je Sprache)
  function z(x, lang){ return MS_KARTE.zahl(x, lang); }
  function zE(x, e, lang){ return '<bdi dir="ltr">' + z(x, lang) + (e ? "\u00a0" + e : "") + "</bdi>"; }
  function gen(st, art){
    var A = { ein: "zahl" }, T, k;
    function ergebnis(v){ A.wert = v; if(st === 1){ A.lsg = Math.round(v * 1e6) / 1e6; } else { A.lsg = r1(v); A.tol = 0.051; A.stellen = 1; A.rund = true; } }
    function seiten(){ if(st === 1){ T = wahl(TRIPEL); k = wahl([1, 1, 2]); return [T[0] * k, T[1] * k, T[2] * k]; } if(st === 2){ var a = rnd(2, 15), b = rnd(2, 15); return [a, b, Math.hypot(a, b)]; } var a3 = rnd(15, 120) / 10, b3 = rnd(15, 120) / 10; return [a3, b3, Math.hypot(a3, b3)]; }
    switch(art){
      case "hyp": { var S = seiten(); A.a = S[0]; A.b = S[1]; ergebnis(Math.hypot(A.a, A.b)); A.e = "cm"; return A; }
      case "kat": { var S2 = seiten(); if(st > 1){ A.c = st === 2 ? S2[0] + rnd(1, 8) + Math.max(0, S2[1] - S2[0]) : r1(S2[0] + rnd(5, 60) / 10); A.b = S2[0]; if(A.c <= A.b) A.c = A.b + 1; } else { A.c = S2[2]; A.b = S2[1]; } ergebnis(Math.sqrt(A.c * A.c - A.b * A.b)); A.e = "cm"; return A; }
      case "umk": {
        var s; if(st === 1){ T = wahl(TRIPEL); s = T.slice(); } else if(st === 2){ T = wahl(TRIPEL); k = wahl([2, 3, 4, 5]); s = [T[0] * k, T[1] * k, T[2] * k]; } else { T = wahl(TRIPEL); var f = wahl([0.5, 1.5, 2.5, 0.2, 1.2]); s = [r1(T[0] * f), r1(T[1] * f), r1(T[2] * f)]; }
        var rw = Math.random() < 0.5; if(!rw) s[2] = r1(s[2] + wahl([-1, 1]) * (st === 3 ? 0.5 : 1));
        if(Math.random() < 0.5){ var t0 = s[0]; s[0] = s[2]; s[2] = t0; }   // längste Seite nicht immer zuletzt
        A.s = s; A.ein = "wahl"; A.lsg = rw ? "0" : "1"; return A;
      }
      case "abst": {
        var P1, P2;
        if(st === 1){ T = wahl(TRIPEL.slice(0, 3)); P1 = [rnd(-3, 3), rnd(-3, 3)]; var sx = wahl([-1, 1]), sy = wahl([-1, 1]); var sw = Math.random() < 0.5; P2 = [P1[0] + sx * (sw ? T[1] : T[0]), P1[1] + sy * (sw ? T[0] : T[1])]; }
        else if(st === 2){ P1 = [rnd(-5, 5), rnd(-5, 5)]; do { P2 = [rnd(-6, 8), rnd(-6, 8)]; } while(P2[0] === P1[0] || P2[1] === P1[1]); }
        else { P1 = [rnd(-40, 40) / 10, rnd(-40, 40) / 10]; do { P2 = [rnd(-50, 60) / 10, rnd(-50, 60) / 10]; } while(Math.abs(P2[0] - P1[0]) < 1 || Math.abs(P2[1] - P1[1]) < 1); }
        A.P = P1; A.Q = P2; ergebnis(Math.hypot(P2[0] - P1[0], P2[1] - P1[1])); A.e = ""; return A;
      }
      case "sach": {
        var w = wahl(["leiter", "bild", "weg"]); A.w = w;
        if(w === "leiter"){ if(st === 1){ T = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); A.c = T[2]; A.b = T[0]; if(A.c > 10){ A.c = T[2] / 2; A.b = T[0] / 2; } } else { A.c = wahl([3, 4, 5, 6, 8]) + (st === 3 ? wahl([0.5, 0.2, 0.8]) : 0); A.b = wahl([0.8, 1, 1.2, 1.5, 2]) + (st === 3 ? 0.05 * rnd(1, 4) : 0); A.b = Math.round(A.b * 100) / 100; } ergebnis(Math.sqrt(A.c * A.c - A.b * A.b)); A.e = "m"; }
        else if(w === "bild"){ if(st === 1){ T = wahl([[3, 4, 5], [6, 8, 10], [9, 12, 15]]); k = wahl([4, 5, 6, 8, 10]); A.a = T[1] * k; A.b = T[0] * k; } else { var F = wahl([[16, 9], [16, 10], [4, 3]]), f2 = st === 2 ? rnd(3, 8) : rnd(25, 75) / 10; A.a = r1(F[0] * f2); A.b = r1(F[1] * f2); } ergebnis(Math.hypot(A.a, A.b)); A.e = "cm"; }
        else { if(st === 1){ T = wahl(TRIPEL.slice(0, 4)); k = wahl([10, 100, 1]); A.a = T[0] * k; A.b = T[1] * k; A.e = k === 1 ? "km" : "m"; } else { A.a = st === 2 ? rnd(2, 12) * 100 : rnd(12, 95) * 10; A.b = st === 2 ? rnd(2, 12) * 100 : rnd(12, 95) * 10; A.e = "m"; } ergebnis(Math.hypot(A.a, A.b)); }
        return A;
      }
      default: {
        var fz = st === 1 ? wahl(["rechteck", "gleichsch"]) : st === 2 ? wahl(["rechteck", "gleichsch", "quadrat"]) : wahl(["quader", "quader", "gleichsch"]); A.f = fz; A.e = "cm";
        if(fz === "rechteck"){ var S3 = seiten(); A.a = Math.max(S3[0], S3[1]); A.b = Math.min(S3[0], S3[1]); ergebnis(Math.hypot(A.a, A.b)); }
        else if(fz === "quadrat"){ A.a = rnd(2, 15); ergebnis(A.a * Math.SQRT2); }
        else if(fz === "gleichsch"){ if(st === 1){ T = wahl(TRIPEL.slice(0, 6)); A.g = 2 * T[0]; A.s = T[2]; } else { A.g = st === 2 ? rnd(4, 16) : rnd(40, 160) / 10; A.s = st === 2 ? Math.ceil(A.g / 2) + rnd(1, 8) : r1(A.g / 2 + rnd(5, 80) / 10); } ergebnis(Math.sqrt(A.s * A.s - A.g * A.g / 4)); }
        else { A.a = rnd(3, 12); A.b = rnd(2, 10); A.h = rnd(2, 10); if(Math.random() < 0.5){ A.a += 0.5; } ergebnis(Math.sqrt(A.a * A.a + A.b * A.b + A.h * A.h)); }
        return A;
      }
    }
  }
  // kleines rechtwinkliges Dreieck: Kathete a senkrecht, b waagerecht, c schräg
  function dreieck(A, lang, ges){
    var a = ges === "a" ? Math.sqrt(A.c * A.c - A.b * A.b) : A.a, b = A.b, W = 300, H = 160, x0 = 96, y0 = H - 24;
    // nicht maßstäblich: Seitenverhältnis begrenzt, damit das Dreieck lesbar bleibt
    var vh = Math.max(0.45, Math.min(1.6, a / b)), bw = Math.min(W - x0 - 20, (H - 40) / vh), x1 = x0 + bw, y1 = y0 - bw * vh;
    var lab = function(v, n){ return ges === n ? n + " = ?" : n + " = " + z(v, lang) + " cm"; };
    return '<svg class="mk-svg" direction="ltr" style="direction:ltr" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" rx="10" fill="#FFFFFF"/><polygon points="' + x0 + "," + y0 + " " + x1 + "," + y0 + " " + x0 + "," + y1 + '" fill="#EAF2FF" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<path d="M' + (x0 + 12) + " " + y0 + " V" + (y0 - 12) + " H" + x0 + '" fill="none" stroke="#1E3A8A" stroke-width="1.5"/>' +
      '<text x="' + (x0 - 6) + '" y="' + (y0 + y1) / 2 + '" font-size="13" text-anchor="end" fill="#0B1E3F">' + lab(a, "a") + "</text>" +
      '<text x="' + (x0 + x1) / 2 + '" y="' + (y0 + 17) + '" font-size="13" text-anchor="middle" fill="#0B1E3F">' + lab(b, "b") + "</text>" +
      '<text x="' + ((x0 + x1) / 2 + 8) + '" y="' + ((y0 + y1) / 2 - 6) + '" font-size="13" font-weight="700" fill="#B45309">' + lab(ges === "c" ? 0 : A.c, "c") + "</text></svg>";
  }
  function pkt(p, lang, n){ var t = lang === "de" ? " | " : lang === "fr" ? " ; " : ", "; return '<bdi dir="ltr">' + n + "(" + z(p[0], lang) + t + z(p[1], lang) + ")</bdi>"; }
  function frage(A, lang){
    var e = MS_KARTE.esc, ph = function(k, v){ var s = e(tx(k, null, lang)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }, rund = A.rund ? '<p class="mk-tipp">' + e(tx("runden", null, lang)) + "</p>" : "";
    switch(A.art){
      case "hyp": return "<p>" + e(tx("q_hyp", null, lang)) + '</p><div class="mk-bild">' + dreieck(A, lang, "c") + "</div>" + rund;
      case "kat": return "<p>" + e(tx("q_kat", null, lang)) + '</p><div class="mk-bild">' + dreieck(A, lang, "a") + "</div>" + rund;
      case "umk": return "<p>" + ph("q_umk", { s: A.s.map(function(x){ return zE(x, "cm", lang); }).join(", ") }) + "</p>";
      case "abst": return "<p>" + ph("q_abst", { p: pkt(A.P, lang, "P"), q: pkt(A.Q, lang, "Q") }) + "</p>" + rund;
      case "sach": return "<p>" + ph("q_" + A.w, { a: zE(A.a, A.e, lang), b: zE(A.b, A.e, lang), c: zE(A.c, A.e, lang) }) + "</p>" + rund;
      default: return "<p>" + ph("q_" + A.f, { a: zE(A.a, "cm", lang), b: zE(A.b, "cm", lang), h: zE(A.h, "cm", lang), g: zE(A.g, "cm", lang), s: zE(A.s, "cm", lang) }) + "</p>" + rund;
    }
  }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr" dir="ltr">' + r + "</span></div>"; }
  function ende(A, lang, n){ var g = A.rund && Math.abs(A.wert - A.lsg) > 1e-9; return n + " = " + (A.rund && g ? z(Math.round(A.wert * 1000) / 1000, lang) + "… ≈ " : "") + "<b>" + z(A.lsg, lang) + (A.e ? " " + A.e : "") + "</b>"; }
  function weg(A, lang){
    var q = function(x){ return z(x, lang) + "²"; }, w = function(x){ return z(Math.round(x * 1e4) / 1e4, lang); };
    switch(A.art){
      case "hyp": case "figur": case "sach": {
        if(A.art === "figur" && A.f === "quader"){ var d2 = A.a * A.a + A.b * A.b; return zeile(tx("zuerst", null, lang), "d² = " + q(A.a) + " + " + q(A.b) + " = " + w(d2)) + zeile("", "e = √(" + w(d2) + " + " + q(A.h) + ") = √" + w(d2 + A.h * A.h)) + zeile("", ende(A, lang, "e")); }
        if(A.art === "figur" && A.f === "gleichsch") return zeile(tx("hoehe", null, lang), z(A.g, lang) + " : 2 = " + z(A.g / 2, lang)) + zeile("", "h = √(" + q(A.s) + " − " + q(A.g / 2) + ") = √" + w(A.s * A.s - A.g * A.g / 4)) + zeile("", ende(A, lang, "h"));
        if(A.art === "figur" && A.f === "quadrat") return zeile("", "d = √(" + q(A.a) + " + " + q(A.a) + ") = √" + w(2 * A.a * A.a)) + zeile("", ende(A, lang, "d"));
        if(A.art === "sach" && A.w === "leiter") return zeile("", "h = √(" + q(A.c) + " − " + q(A.b) + ") = √" + w(A.c * A.c - A.b * A.b)) + zeile("", ende(A, lang, "h"));
        var n = A.art === "hyp" ? "c" : "d";
        return zeile("", n + " = √(" + q(A.a) + " + " + q(A.b) + ") = √(" + w(A.a * A.a) + " + " + w(A.b * A.b) + ") = √" + w(A.a * A.a + A.b * A.b)) + zeile("", ende(A, lang, n));
      }
      case "kat": return zeile("", "a = √(" + q(A.c) + " − " + q(A.b) + ") = √(" + w(A.c * A.c) + " − " + w(A.b * A.b) + ") = √" + w(A.c * A.c - A.b * A.b)) + zeile("", ende(A, lang, "a"));
      case "abst": { var dx = Math.abs(A.Q[0] - A.P[0]), dy = Math.abs(A.Q[1] - A.P[1]); return zeile("Δx, Δy", "Δx = " + w(dx) + ", Δy = " + w(dy)) + zeile("", "d = √(" + q(r1(dx * 10) / 10) + " + " + q(r1(dy * 10) / 10) + ") = √" + w(dx * dx + dy * dy)) + zeile("", ende(A, lang, "d")); }
      default: {
        var s = A.s.slice().sort(function(x, y){ return x - y; }), l = s[0] * s[0] + s[1] * s[1], r = s[2] * s[2], ok = Math.abs(l - r) < 1e-6;
        return zeile(tx("gr", null, lang), "c = " + z(s[2], lang)) + zeile("", q(s[0]) + " + " + q(s[1]) + " = " + w(s[0] * s[0]) + " + " + w(s[1] * s[1]) + " = " + w(l)) + zeile("", q(s[2]) + " = " + w(r) + (ok ? "  ✓" : "  ≠ " + w(l))) + zeile("", "<b>" + MS_KARTE.esc(tx(ok ? "rw" : "nrw", null, lang)) + "</b>");
      }
    }
  }
  function hinweise(A, lang){ var t = function(k){ return tx(k, null, lang); }; return { hyp: [t("h_hyp")], kat: [t("h_kat")], umk: [t("h_umk")], abst: [t("h_abst"), "d = √(Δx² + Δy²)"], sach: [t("h_sach"), "c² = a² + b²"], figur: [t("h_figur")] }[A.art]; }
  function start(){
    var host = document.getElementById("s_ueben"); if(!host || !window.MS_KARTE || document.getElementById("pyK")) return;
    var alt = document.createElement("div"); alt.id = "pyAlt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
    var K = MS_KARTE.neu({ host: host, id: "pyK", typ: "math.pythagoras.mix", topics: ["pythagoras"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(k, i){ var o = {}; for(var l in P) o[l] = P[l].a[i]; return { k: k, n: o }; }),
      gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl") A.wahl = [alle("ja"), alle("nein")]; else A.einheit = A.e || ""; return A; },
      frage: frage, weg: weg, hinweise: hinweise,
      extra: { n: alle("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
    alt.hidden = true;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.pythagoras" && K) K.extra(true);
    window.MS_PY_KARTE = K;
  }
  if(document.getElementById("s_ueben")) start(); else document.addEventListener("DOMContentLoaded", start);
})();
