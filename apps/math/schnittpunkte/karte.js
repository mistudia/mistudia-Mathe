// schnittpunkte/karte.js – 20.12.2026: Schnittpunkte von Geraden in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Zahlen · 2 Brüche & negative Steigungen · 3 Allgemeine Form & Sachaufgaben
// Arten:  Nullstelle · y-Achsenabschnitt · Schnittpunkt x · Schnittpunkt y · Lage · Tarifvergleich
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Zahlen", "Brüche & negative Steigungen", "Allgemeine Form & Sachaufgaben"], a: ["Nullstelle", "y-Achsenabschnitt", "Schnittpunkt x", "Schnittpunkt y", "Lage", "Tarifvergleich"],
      q_nst: "Wo schneidet die Gerade die x-Achse? Gib x an.", q_yab: "Wo schneidet die Gerade die y-Achse? Gib y an.", q_sx: "Berechne die x-Koordinate des Schnittpunkts von f und g.", q_sy: "Berechne die y-Koordinate des Schnittpunkts von f und g.", q_lage: "Wie liegen die beiden Geraden zueinander?",
      schnitt: "schneiden sich", par: "parallel", ident: "identisch", tipp: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt.",
      q_tarif: "Tarif A kostet {a} € Grundgebühr und {b} € pro {e}. Tarif B kostet {c} € Grundgebühr und {d} € pro {e}. Ab wie vielen {e2} sind beide gleich teuer?", km: "km", kmP: "Kilometern", min: "Minute", minP: "Minuten", gb: "GB", gbP: "GB",
      gleich: "gleichsetzen", aufl: "nach x auflösen", einsetzen: "einsetzen", steig: "Steigungen", abschn: "Achsenabschnitte",
      h_nst: "f(x) = 0 setzen und nach x auflösen.", h_yab: "x = 0 einsetzen.", h_sx: "f(x) = g(x) gleichsetzen und nach x auflösen.", h_sy: "Erst x berechnen, dann in f oder g einsetzen.", h_lage: "Gleiche Steigung und verschiedene Achsenabschnitte → parallel; alles gleich → identisch; sonst Schnittpunkt.", h_tarif: "Kosten als Geraden aufschreiben: y = Grundgebühr + Preis · x, dann gleichsetzen." },
    en: { st: ["Whole numbers", "Fractions & negative slopes", "General form & word problems"], a: ["Zero", "y-intercept", "Intersection x", "Intersection y", "Position", "Comparing tariffs"],
      q_nst: "Where does the line cross the x-axis? Give x.", q_yab: "Where does the line cross the y-axis? Give y.", q_sx: "Calculate the x-coordinate of the intersection of f and g.", q_sy: "Calculate the y-coordinate of the intersection of f and g.", q_lage: "How are the two lines positioned?",
      schnitt: "intersect", par: "parallel", ident: "identical", tipp: "Fractions like 3/2 or decimals are allowed.",
      q_tarif: "Tariff A costs €{a} base fee plus €{b} per {e}. Tariff B costs €{c} base fee plus €{d} per {e}. At how many {e2} do both cost the same?", km: "km", kmP: "km", min: "minute", minP: "minutes", gb: "GB", gbP: "GB",
      gleich: "set equal", aufl: "solve for x", einsetzen: "substitute", steig: "slopes", abschn: "intercepts",
      h_nst: "Set f(x) = 0 and solve for x.", h_yab: "Substitute x = 0.", h_sx: "Set f(x) = g(x) and solve for x.", h_sy: "First find x, then substitute into f or g.", h_lage: "Same slope, different intercepts → parallel; everything equal → identical; otherwise they intersect.", h_tarif: "Write the costs as lines: y = base fee + price · x, then set them equal." },
    es: { st: ["Números enteros", "Fracciones y pendientes negativas", "Forma general y problemas"], a: ["Raíz", "Ordenada en el origen", "Punto de corte x", "Punto de corte y", "Posición", "Comparar tarifas"],
      q_nst: "¿Dónde corta la recta al eje x? Da x.", q_yab: "¿Dónde corta la recta al eje y? Da y.", q_sx: "Calcula la coordenada x del punto de corte de f y g.", q_sy: "Calcula la coordenada y del punto de corte de f y g.", q_lage: "¿Qué posición tienen las dos rectas?",
      schnitt: "se cortan", par: "paralelas", ident: "coincidentes", tipp: "Se permiten fracciones como 3/2 o decimales.",
      q_tarif: "La tarifa A cuesta {a} € fijos y {b} € por {e}. La tarifa B cuesta {c} € fijos y {d} € por {e}. ¿A partir de cuántos {e2} cuestan lo mismo?", km: "km", kmP: "km", min: "minuto", minP: "minutos", gb: "GB", gbP: "GB",
      gleich: "igualar", aufl: "despejar x", einsetzen: "sustituir", steig: "pendientes", abschn: "ordenadas en el origen",
      h_nst: "Pon f(x) = 0 y despeja x.", h_yab: "Sustituye x = 0.", h_sx: "Iguala f(x) = g(x) y despeja x.", h_sy: "Primero calcula x y luego sustituye en f o g.", h_lage: "Misma pendiente y distinta ordenada → paralelas; todo igual → coincidentes; si no, se cortan.", h_tarif: "Escribe los costes como rectas: y = cuota fija + precio · x, luego iguala." },
    zh: { st: ["整数", "分数与负斜率", "一般式与应用题"], a: ["零点", "y 轴截距", "交点横坐标", "交点纵坐标", "位置关系", "比较套餐"],
      q_nst: "直线与 x 轴交于何处？写出 x。", q_yab: "直线与 y 轴交于何处？写出 y。", q_sx: "求 f 与 g 交点的横坐标。", q_sy: "求 f 与 g 交点的纵坐标。", q_lage: "两条直线的位置关系是什么？",
      schnitt: "相交", par: "平行", ident: "重合", tipp: "可以写 3/2 这样的分数或小数。",
      q_tarif: "套餐 A 月租 {a} 欧元，每{e} {b} 欧元。套餐 B 月租 {c} 欧元，每{e} {d} 欧元。用多少{e2}时两种一样贵？", km: "千米", kmP: "千米", min: "分钟", minP: "分钟", gb: "GB", gbP: "GB",
      gleich: "联立相等", aufl: "解出 x", einsetzen: "代入", steig: "斜率", abschn: "截距",
      h_nst: "令 f(x) = 0，解出 x。", h_yab: "代入 x = 0。", h_sx: "令 f(x) = g(x)，解出 x。", h_sy: "先求 x，再代入 f 或 g。", h_lage: "斜率相同、截距不同 → 平行；完全相同 → 重合；否则相交。", h_tarif: "把费用写成直线：y = 月租 + 单价 · x，再令两者相等。" },
    fr: { st: ["Nombres entiers", "Fractions et pentes négatives", "Forme générale et problèmes"], a: ["Zéro", "Ordonnée à l’origine", "Intersection x", "Intersection y", "Position", "Comparer des tarifs"],
      q_nst: "Où la droite coupe-t-elle l’axe des x ? Donne x.", q_yab: "Où la droite coupe-t-elle l’axe des y ? Donne y.", q_sx: "Calcule l’abscisse du point d’intersection de f et g.", q_sy: "Calcule l’ordonnée du point d’intersection de f et g.", q_lage: "Quelle est la position relative des deux droites ?",
      schnitt: "sécantes", par: "parallèles", ident: "confondues", tipp: "Les fractions comme 3/2 ou les décimaux sont acceptés.",
      q_tarif: "Le tarif A coûte {a} € d’abonnement plus {b} € par {e}. Le tarif B coûte {c} € plus {d} € par {e}. À partir de combien de {e2} coûtent-ils la même chose ?", km: "km", kmP: "km", min: "minute", minP: "minutes", gb: "Go", gbP: "Go",
      gleich: "égaler", aufl: "résoudre en x", einsetzen: "remplacer", steig: "pentes", abschn: "ordonnées à l’origine",
      h_nst: "Pose f(x) = 0 et résous en x.", h_yab: "Remplace x par 0.", h_sx: "Pose f(x) = g(x) et résous en x.", h_sy: "D’abord x, puis remplace dans f ou g.", h_lage: "Même pente, ordonnées différentes → parallèles ; tout égal → confondues ; sinon sécantes.", h_tarif: "Écris les coûts comme droites : y = abonnement + prix · x, puis égale-les." },
    ru: { st: ["Целые числа", "Дроби и отрицательные коэффициенты", "Общий вид и текстовые задачи"], a: ["Нуль", "Пересечение с осью y", "Точка пересечения x", "Точка пересечения y", "Взаимное положение", "Сравнение тарифов"],
      q_nst: "Где прямая пересекает ось x? Укажи x.", q_yab: "Где прямая пересекает ось y? Укажи y.", q_sx: "Найди абсциссу точки пересечения f и g.", q_sy: "Найди ординату точки пересечения f и g.", q_lage: "Как расположены две прямые?",
      schnitt: "пересекаются", par: "параллельны", ident: "совпадают", tipp: "Можно вводить дроби вроде 3/2 или десятичные числа.",
      q_tarif: "Тариф A: {a} € абонентская плата и {b} € за {e}. Тариф B: {c} € и {d} € за {e}. При скольких {e2} оба стоят одинаково?", km: "км", kmP: "км", min: "минуту", minP: "минутах", gb: "ГБ", gbP: "ГБ",
      gleich: "приравниваем", aufl: "выражаем x", einsetzen: "подставляем", steig: "угловые коэффициенты", abschn: "отрезки на оси y",
      h_nst: "Приравняй f(x) = 0 и найди x.", h_yab: "Подставь x = 0.", h_sx: "Приравняй f(x) = g(x) и найди x.", h_sy: "Сначала найди x, затем подставь в f или g.", h_lage: "Одинаковый наклон, разные отрезки → параллельны; всё одинаково → совпадают; иначе пересекаются.", h_tarif: "Запиши стоимость прямыми: y = плата + цена · x, затем приравняй." },
    ar: { st: ["أعداد صحيحة", "كسور وميول سالبة", "الصيغة العامة ومسائل"], a: ["الصفر", "المقطع الصادي", "إحداثي x للتقاطع", "إحداثي y للتقاطع", "الوضع النسبي", "مقارنة العروض"],
      q_nst: "أين يقطع المستقيم محور x؟ أعطِ x.", q_yab: "أين يقطع المستقيم محور y؟ أعطِ y.", q_sx: "احسب إحداثي x لنقطة تقاطع f وg.", q_sy: "احسب إحداثي y لنقطة تقاطع f وg.", q_lage: "ما الوضع النسبي للمستقيمين؟",
      schnitt: "متقاطعان", par: "متوازيان", ident: "منطبقان", tipp: "يمكن كتابة كسور مثل 3/2 أو أعداد عشرية.",
      q_tarif: "العرض A رسومه الأساسية {a} € و{b} € لكل {e}. العرض B رسومه {c} € و{d} € لكل {e}. عند كم {e2} يتساوى السعران؟", km: "كم", kmP: "كم", min: "دقيقة", minP: "دقيقة", gb: "GB", gbP: "GB",
      gleich: "المساواة", aufl: "الحل لإيجاد x", einsetzen: "التعويض", steig: "الميول", abschn: "المقاطع",
      h_nst: "ضع f(x) = 0 وحلّ لإيجاد x.", h_yab: "عوّض x = 0.", h_sx: "ساوِ f(x) = g(x) وحلّ لإيجاد x.", h_sy: "أوجد x أولًا ثم عوّض في f أو g.", h_lage: "نفس الميل ومقاطع مختلفة → متوازيان؛ كل شيء متساوٍ → منطبقان؛ وإلا متقاطعان.", h_tarif: "اكتب التكاليف كمستقيمات: y = الرسوم + السعر · x ثم ساوِ بينها." },
    ja: { st: ["整数", "分数と負の傾き", "一般形と文章題"], a: ["x 軸との交点", "切片", "交点の x 座標", "交点の y 座標", "位置関係", "料金くらべ"],
      q_nst: "直線は x 軸とどこで交わる？ x を答えよう。", q_yab: "直線は y 軸とどこで交わる？ y を答えよう。", q_sx: "f と g の交点の x 座標を求めよう。", q_sy: "f と g の交点の y 座標を求めよう。", q_lage: "2本の直線の位置関係は？",
      schnitt: "交わる", par: "平行", ident: "一致", tipp: "3/2 のような分数や小数も使えるよ。",
      q_tarif: "プラン A は基本料金 {a} € と {e} ごとに {b} €。プラン B は基本料金 {c} € と {e} ごとに {d} €。何{e2}で両方同じ料金になる？", km: "km", kmP: "km", min: "分", minP: "分", gb: "GB", gbP: "GB",
      gleich: "等しくおく", aufl: "x について解く", einsetzen: "代入", steig: "傾き", abschn: "切片",
      h_nst: "f(x) = 0 として x を求めよう。", h_yab: "x = 0 を代入。", h_sx: "f(x) = g(x) として x を求めよう。", h_sy: "まず x を求め、f か g に代入。", h_lage: "傾きが同じで切片がちがう → 平行、全部同じ → 一致、それ以外 → 交わる。", h_tarif: "料金を直線で表す：y = 基本料金 + 単価 · x、そして等しくおく。" },
    pt: { st: ["Números inteiros", "Frações e inclinações negativas", "Forma geral e problemas"], a: ["Raiz", "Coeficiente linear", "Interseção x", "Interseção y", "Posição", "Comparar planos"],
      q_nst: "Onde a reta corta o eixo x? Dê x.", q_yab: "Onde a reta corta o eixo y? Dê y.", q_sx: "Calcule a coordenada x do ponto de interseção de f e g.", q_sy: "Calcule a coordenada y do ponto de interseção de f e g.", q_lage: "Qual é a posição das duas retas?",
      schnitt: "concorrentes", par: "paralelas", ident: "coincidentes", tipp: "Frações como 3/2 ou decimais são aceitos.",
      q_tarif: "O plano A custa {a} € de taxa fixa mais {b} € por {e}. O plano B custa {c} € mais {d} € por {e}. A partir de quantos {e2} os dois custam o mesmo?", km: "km", kmP: "km", min: "minuto", minP: "minutos", gb: "GB", gbP: "GB",
      gleich: "igualar", aufl: "isolar x", einsetzen: "substituir", steig: "inclinações", abschn: "coeficientes lineares",
      h_nst: "Faça f(x) = 0 e isole x.", h_yab: "Substitua x = 0.", h_sx: "Iguale f(x) = g(x) e isole x.", h_sy: "Primeiro calcule x, depois substitua em f ou g.", h_lage: "Mesma inclinação e coeficientes lineares diferentes → paralelas; tudo igual → coincidentes; senão, concorrentes.", h_tarif: "Escreva os custos como retas: y = taxa + preço · x, depois iguale." },
    it: { st: ["Numeri interi", "Frazioni e pendenze negative", "Forma generale e problemi"], a: ["Zero", "Intercetta", "Intersezione x", "Intersezione y", "Posizione", "Confronto tariffe"],
      q_nst: "Dove la retta taglia l’asse x? Indica x.", q_yab: "Dove la retta taglia l’asse y? Indica y.", q_sx: "Calcola l’ascissa del punto d’intersezione di f e g.", q_sy: "Calcola l’ordinata del punto d’intersezione di f e g.", q_lage: "Qual è la posizione reciproca delle due rette?",
      schnitt: "incidenti", par: "parallele", ident: "coincidenti", tipp: "Sono ammesse frazioni come 3/2 o decimali.",
      q_tarif: "La tariffa A costa {a} € fissi più {b} € al {e}. La tariffa B costa {c} € fissi più {d} € al {e}. A partire da quanti {e2} costano uguale?", km: "km", kmP: "km", min: "minuto", minP: "minuti", gb: "GB", gbP: "GB",
      gleich: "uguagliare", aufl: "ricavare x", einsetzen: "sostituire", steig: "pendenze", abschn: "intercette",
      h_nst: "Poni f(x) = 0 e ricava x.", h_yab: "Sostituisci x = 0.", h_sx: "Poni f(x) = g(x) e ricava x.", h_sy: "Prima trova x, poi sostituisci in f o g.", h_lage: "Stessa pendenza e intercette diverse → parallele; tutto uguale → coincidenti; altrimenti incidenti.", h_tarif: "Scrivi i costi come rette: y = quota fissa + prezzo · x, poi uguagliale." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1e6) / 1e6; }
  function z(x, l){ return K.zahl(r(x), l); }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function brT(x){ for(var n = 1; n <= 12; n++){ var zz = Math.round(x * n); if(Math.abs(zz / n - x) < 1e-9){ var g = ggt(zz, n); return n / g === 1 ? String(zz / g) : (zz / g) + "/" + (n / g); } } return String(r(x)); }
  function steig(st){ return st === 1 ? wahl([1, 2, 3, 4, -1, -2, -3]) : wahl([0.5, 1.5, -0.5, 2, -2, 0.25, -1.5, 3]); }
  function gT(m, b, l){ var s = (m === 1 ? "" : m === -1 ? "−" : z(m, l)) + "x"; if(b) s += b > 0 ? " + " + z(b, l) : " − " + z(-b, l); return s; }
  function allg(m, b, l, fak){ // y = mx + b → a·x + c·y = d mit ganzen Zahlen (fak: gleiche Gerade, andere Darstellung)
    var n = 1; while(!Number.isInteger(r(m * n)) || !Number.isInteger(r(b * n))) n++; n *= fak || 1; var a = -r(m * n), c = n, d = r(b * n); if(a < 0){ a = -a; c = -c; d = -d; }
    return (a === 1 ? "" : z(a, l)) + "x " + (c < 0 ? "− " + (c === -1 ? "" : z(-c, l)) : "+ " + (c === 1 ? "" : z(c, l))) + "y = " + z(d, l); }
  function gen(st, art){
    var A = { ein: "zahl" }, m1, m2, b1, b2, x0;
    switch(art){
      case "nst": m1 = steig(st); x0 = st === 1 ? rnd(-6, 6) : rnd(-12, 12) / 2; b1 = r(-m1 * x0); A.m = m1; A.b = b1; A.lsg = r(x0); A.allg = st === 3; return A;
      case "yab": m1 = steig(st); b1 = st === 1 ? rnd(-9, 9) : rnd(-18, 18) / 2; A.m = m1; A.b = b1; A.lsg = b1; A.allg = st >= 2; return A;
      case "sx": case "sy": m1 = steig(st); do { m2 = steig(st); } while(m2 === m1); x0 = st === 1 ? rnd(-5, 5) : rnd(-10, 10) / 2; var y0 = st === 1 ? rnd(-6, 6) : rnd(-12, 12) / 2;
        A.m1 = m1; A.b1 = r(y0 - m1 * x0); A.m2 = m2; A.b2 = r(y0 - m2 * x0); A.x0 = x0; A.y0 = y0; A.lsg = art === "sx" ? r(x0) : r(y0); A.allg = st === 3; return A;
      case "lage": { m1 = steig(st); b1 = rnd(-6, 6); var w = wahl(["schnitt", "par", "ident"]); m2 = w === "schnitt" ? (function(){ var q; do { q = steig(st); } while(q === m1); return q; })() : m1; b2 = w === "par" ? b1 + wahl([-3, -2, 2, 4]) : w === "ident" ? b1 : rnd(-6, 6);
        A.m1 = m1; A.b1 = b1; A.m2 = m2; A.b2 = b2; A.w = w; A.ein = "wahl"; A.optT = ["schnitt", "par", "ident"]; A.lsg = String(A.optT.indexOf(w)); A.allg = st >= 2; return A; }
      default: { var e = wahl(["km", "min", "gb"]), xs = rnd(st === 1 ? 2 : 5, st === 3 ? 60 : 20), pb = st === 1 ? rnd(1, 3) : rnd(5, 40) / 10, pd = st === 1 ? pb + rnd(1, 3) : r(pb + rnd(2, 15) / 10), ga = r(pd * xs - pb * xs); var gb = 0; if(st > 1){ gb = rnd(0, 5); ga = r(ga + gb); }
        A.e = e; A.a = ga; A.b = pb; A.c = gb; A.d = pd; A.lsg = xs; return A; }
    }
  }
  function frage(A, l){
    var g = function(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }, tp = '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>";
    switch(A.art){
      case "nst": case "yab": return "<p>" + E(T("q_" + A.art, null, l)) + "</p>" + g(A.allg ? allg(A.m, A.b, l) : "f(x) = " + gT(A.m, A.b, l)) + tp;
      case "sx": case "sy": return "<p>" + E(T("q_" + A.art, null, l)) + "</p>" + g("f: " + (A.allg ? allg(A.m1, A.b1, l) : "y = " + gT(A.m1, A.b1, l))) + g("g: " + (A.allg ? allg(A.m2, A.b2, l) : "y = " + gT(A.m2, A.b2, l))) + tp;
      case "lage": return "<p>" + E(T("q_lage", null, l)) + "</p>" + g("f: " + (A.allg ? allg(A.m1, A.b1, l) : "y = " + gT(A.m1, A.b1, l))) + g("g: " + (A.allg ? allg(A.m2, A.b2, l, A.w === "ident" ? 2 : 1) : "y = " + gT(A.m2, A.b2, l)));
      default: return "<p>" + E(T("q_tarif", { a: z(A.a, l), b: z(A.b, l), c: z(A.c, l), d: z(A.d, l), e: T(A.e, null, l), e2: T(A.e + "P", null, l) }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "nst": return (A.allg ? Z("y = …", "y = " + gT(A.m, A.b, l)) : "") + Z("f(x) = 0", "0 = " + gT(A.m, A.b, l)) + Z(T("aufl", null, l), "x = " + z(-A.b, l) + " : " + (A.m < 0 ? "(" + z(A.m, l) + ")" : z(A.m, l)) + " = <b>" + brT(A.lsg).replace("-", "−") + "</b>");
      case "yab": return (A.allg ? Z("y = …", "y = " + gT(A.m, A.b, l)) : "") + Z("x = 0", "y = <b>" + z(A.b, l) + "</b>");
      case "sx": case "sy": return Z(T("gleich", null, l), gT(A.m1, A.b1, l) + " = " + gT(A.m2, A.b2, l)) + Z(T("aufl", null, l), z(r(A.m1 - A.m2), l) + "x = " + z(r(A.b2 - A.b1), l) + " ⇒ x = " + (A.art === "sx" ? "<b>" + brT(A.x0).replace("-", "−") + "</b>" : brT(A.x0).replace("-", "−"))) + (A.art === "sy" ? Z(T("einsetzen", null, l), "y = <b>" + brT(A.y0).replace("-", "−") + "</b>") : "");
      case "lage": return Z(T("steig", null, l), "m = " + z(A.m1, l) + ", " + z(A.m2, l)) + Z(T("abschn", null, l), "b = " + z(A.b1, l) + ", " + z(A.b2, l)) + Z("", "<b>" + E(T(A.w, null, l)) + "</b>");
      default: return Z("A", "y = " + z(A.a, l) + " + " + z(A.b, l) + "x") + Z("B", "y = " + z(A.c, l) + " + " + z(A.d, l) + "x") + Z(T("gleich", null, l), z(r(A.a - A.c), l) + " = " + z(r(A.d - A.b), l) + "x ⇒ x = <b>" + A.lsg + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ nst: "h_nst", yab: "h_yab", sx: "h_sx", sy: "h_sy", lage: "h_lage", tarif: "h_tarif" }[A.art], null, l)]; }
  K.einfach({ id: "spK", typ: "math.schnittpunkte.mix", alt: ["math.schnittpunkte"], topics: ["lineare-funktionen"], P: P, arten: ["nst", "yab", "sx", "sy", "lage", "tarif"], gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    antwortText: function(A){ return A.ein === "zahl" ? brT(A.lsg).replace("-", "−") + (Number.isInteger(A.lsg) ? "" : " = " + z(A.lsg, K.sprache())) : ""; } });
})();
