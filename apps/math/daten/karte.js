// daten/karte.js – 20.12.2026: Daten & Diagramme in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Kleine Datenreihen · 2 Mehr Werte & Kommazahlen · 3 Häufigkeitstabellen & Quartile
// Arten:  Mittelwert · Median · Modalwert · Spannweite · Kreisdiagramm · Anteil in Prozent
(function(){
  "use strict";
  var P = {
    de: { st: ["Kleine Datenreihen", "Mehr Werte & Kommazahlen", "Häufigkeitstabellen & Quartile"], a: ["Mittelwert", "Median", "Modalwert", "Spannweite", "Kreisdiagramm", "Anteil in Prozent"],
      reihe: "Datenreihe:", tab: "Häufigkeitstabelle (Wert · Anzahl):", q_mit: "Berechne den Mittelwert (arithmetisches Mittel).", q_med: "Bestimme den Median (Zentralwert).", q_mod: "Bestimme den Modalwert (häufigsten Wert).", q_sp: "Bestimme die Spannweite.", q_iqr: "Bestimme den Quartilsabstand Q₃ − Q₁.", q_q1: "Bestimme das untere Quartil Q₁.",
      q_kreis: "In einer Klasse mit {n} Kindern wählen {k} Kinder {s}. Wie groß ist der Winkel dieses Sektors im Kreisdiagramm (in Grad)?", q_kreis2: "Ein Sektor im Kreisdiagramm ist {w}° groß. Wie viel Prozent sind das?", q_proz: "Von {n} Befragten antworten {k} mit „ja“. Wie viel Prozent sind das?", q_proz2: "{p} % von {n} Befragten antworten mit „ja“. Wie viele sind das?",
      sport: "Fußball als Lieblingssport", sortiert: "sortiert", summe: "Summe", anzahl: "Anzahl", mitte: "Mitte", haeufig: "kommt am häufigsten vor",
      h_mit: "Summe aller Werte : Anzahl der Werte", h_med: "Werte sortieren; der mittlere Wert (bei gerader Anzahl: Mittel der beiden mittleren).", h_mod: "Der Wert, der am häufigsten vorkommt.", h_sp: "Größter Wert − kleinster Wert. Quartile: Median der unteren bzw. oberen Hälfte.", h_kreis: "Winkel = Anteil · 360°", h_proz: "Prozent = Teil : Ganzes · 100" },
    en: { st: ["Small data sets", "More values & decimals", "Frequency tables & quartiles"], a: ["Mean", "Median", "Mode", "Range", "Pie chart", "Share in percent"],
      reihe: "Data:", tab: "Frequency table (value · count):", q_mit: "Calculate the mean (arithmetic mean).", q_med: "Find the median.", q_mod: "Find the mode (most frequent value).", q_sp: "Find the range.", q_iqr: "Find the interquartile range Q₃ − Q₁.", q_q1: "Find the lower quartile Q₁.",
      q_kreis: "In a class of {n} children, {k} choose {s}. How big is the angle of this sector in the pie chart (in degrees)?", q_kreis2: "A sector in a pie chart measures {w}°. What percentage is that?", q_proz: "Of {n} people asked, {k} answer “yes”. What percentage is that?", q_proz2: "{p} % of {n} people asked answer “yes”. How many is that?",
      sport: "football as their favourite sport", sortiert: "sorted", summe: "sum", anzahl: "count", mitte: "middle", haeufig: "occurs most often",
      h_mit: "Sum of all values : number of values", h_med: "Sort the values; the middle one (for an even count: mean of the two middle ones).", h_mod: "The value that occurs most often.", h_sp: "Largest value − smallest value. Quartiles: median of the lower or upper half.", h_kreis: "Angle = share · 360°", h_proz: "Percent = part : whole · 100" },
    es: { st: ["Series pequeñas", "Más valores y decimales", "Tablas de frecuencias y cuartiles"], a: ["Media", "Mediana", "Moda", "Rango", "Diagrama de sectores", "Porcentaje"],
      reihe: "Datos:", tab: "Tabla de frecuencias (valor · frecuencia):", q_mit: "Calcula la media aritmética.", q_med: "Halla la mediana.", q_mod: "Halla la moda (el valor más frecuente).", q_sp: "Halla el rango.", q_iqr: "Halla el rango intercuartílico Q₃ − Q₁.", q_q1: "Halla el primer cuartil Q₁.",
      q_kreis: "En una clase de {n} niños, {k} eligen {s}. ¿Cuántos grados mide ese sector en el diagrama de sectores?", q_kreis2: "Un sector de un diagrama mide {w}°. ¿Qué porcentaje es?", q_proz: "De {n} encuestados, {k} responden «sí». ¿Qué porcentaje es?", q_proz2: "El {p} % de {n} encuestados responde «sí». ¿Cuántos son?",
      sport: "el fútbol como deporte favorito", sortiert: "ordenados", summe: "suma", anzahl: "número", mitte: "centro", haeufig: "aparece más veces",
      h_mit: "Suma de todos los valores : número de valores", h_med: "Ordena los valores; el del centro (si hay un número par: media de los dos centrales).", h_mod: "El valor que más se repite.", h_sp: "Mayor valor − menor valor. Cuartiles: mediana de la mitad inferior o superior.", h_kreis: "Ángulo = proporción · 360°", h_proz: "Porcentaje = parte : total · 100" },
    zh: { st: ["小数据组", "更多数值与小数", "频数表与四分位数"], a: ["平均数", "中位数", "众数", "极差", "扇形图", "百分比"],
      reihe: "数据：", tab: "频数表（数值 · 次数）：", q_mit: "求平均数。", q_med: "求中位数。", q_mod: "求众数（出现次数最多的数）。", q_sp: "求极差。", q_iqr: "求四分位距 Q₃ − Q₁。", q_q1: "求下四分位数 Q₁。",
      q_kreis: "一个班有 {n} 个孩子，其中 {k} 人选择{s}。这个扇形的圆心角是多少度？", q_kreis2: "扇形图中一个扇形是 {w}°。这是百分之几？", q_proz: "{n} 个受访者中有 {k} 人回答“是”。这是百分之几？", q_proz2: "{n} 个受访者中有 {p}% 回答“是”。这是多少人？",
      sport: "足球为最喜欢的运动", sortiert: "排序后", summe: "总和", anzahl: "个数", mitte: "中间", haeufig: "出现次数最多",
      h_mit: "所有数值之和 ÷ 数值个数", h_med: "先排序，取中间的数（个数为偶数时取中间两数的平均数）。", h_mod: "出现次数最多的数。", h_sp: "最大值 − 最小值。四分位数：下半部分或上半部分的中位数。", h_kreis: "圆心角 = 所占比例 · 360°", h_proz: "百分比 = 部分 ÷ 整体 · 100" },
    fr: { st: ["Petites séries", "Plus de valeurs et décimaux", "Tableaux d’effectifs et quartiles"], a: ["Moyenne", "Médiane", "Mode", "Étendue", "Diagramme circulaire", "Pourcentage"],
      reihe: "Série :", tab: "Tableau d’effectifs (valeur · effectif) :", q_mit: "Calcule la moyenne.", q_med: "Détermine la médiane.", q_mod: "Détermine le mode (valeur la plus fréquente).", q_sp: "Détermine l’étendue.", q_iqr: "Détermine l’écart interquartile Q₃ − Q₁.", q_q1: "Détermine le premier quartile Q₁.",
      q_kreis: "Dans une classe de {n} enfants, {k} choisissent {s}. Quelle est la mesure de ce secteur dans le diagramme circulaire (en degrés) ?", q_kreis2: "Un secteur d’un diagramme circulaire mesure {w}°. Quel pourcentage est-ce ?", q_proz: "Sur {n} personnes interrogées, {k} répondent « oui ». Quel pourcentage est-ce ?", q_proz2: "{p} % de {n} personnes interrogées répondent « oui ». Combien est-ce ?",
      sport: "le football comme sport préféré", sortiert: "rangées", summe: "somme", anzahl: "nombre", mitte: "milieu", haeufig: "apparaît le plus souvent",
      h_mit: "Somme de toutes les valeurs : nombre de valeurs", h_med: "Range les valeurs ; celle du milieu (nombre pair : moyenne des deux du milieu).", h_mod: "La valeur qui apparaît le plus souvent.", h_sp: "Plus grande valeur − plus petite valeur. Quartiles : médiane de la moitié inférieure ou supérieure.", h_kreis: "Angle = proportion · 360°", h_proz: "Pourcentage = partie : total · 100" },
    ru: { st: ["Небольшие ряды", "Больше значений и дроби", "Таблицы частот и квартили"], a: ["Среднее", "Медиана", "Мода", "Размах", "Круговая диаграмма", "Доля в процентах"],
      reihe: "Ряд данных:", tab: "Таблица частот (значение · количество):", q_mit: "Вычисли среднее арифметическое.", q_med: "Найди медиану.", q_mod: "Найди моду (самое частое значение).", q_sp: "Найди размах.", q_iqr: "Найди межквартильный размах Q₃ − Q₁.", q_q1: "Найди нижний квартиль Q₁.",
      q_kreis: "В классе {n} детей, {k} выбирают {s}. Какой угол у этого сектора на круговой диаграмме (в градусах)?", q_kreis2: "Сектор круговой диаграммы равен {w}°. Сколько это процентов?", q_proz: "Из {n} опрошенных {k} отвечают «да». Сколько это процентов?", q_proz2: "{p} % из {n} опрошенных отвечают «да». Сколько это человек?",
      sport: "футбол как любимый спорт", sortiert: "по порядку", summe: "сумма", anzahl: "количество", mitte: "середина", haeufig: "встречается чаще всего",
      h_mit: "Сумма всех значений : количество значений", h_med: "Упорядочи значения; среднее по положению (при чётном числе – среднее двух средних).", h_mod: "Значение, которое встречается чаще всего.", h_sp: "Наибольшее − наименьшее значение. Квартили: медиана нижней или верхней половины.", h_kreis: "Угол = доля · 360°", h_proz: "Проценты = часть : целое · 100" },
    ar: { st: ["سلاسل صغيرة", "قيم أكثر وأعداد عشرية", "جداول التكرار والربيعيات"], a: ["المتوسط", "الوسيط", "المنوال", "المدى", "مخطط دائري", "النسبة المئوية"],
      reihe: "البيانات:", tab: "جدول التكرار (القيمة · العدد):", q_mit: "احسب المتوسط الحسابي.", q_med: "أوجد الوسيط.", q_mod: "أوجد المنوال (القيمة الأكثر تكرارًا).", q_sp: "أوجد المدى.", q_iqr: "أوجد المدى الربيعي Q₃ − Q₁.", q_q1: "أوجد الربيع الأدنى Q₁.",
      q_kreis: "في صف فيه {n} طفلًا يختار {k} منهم {s}. كم قياس زاوية هذا القطاع في المخطط الدائري (بالدرجات)؟", q_kreis2: "قطاع في مخطط دائري قياسه {w}°. كم بالمئة هذا؟", q_proz: "من {n} شخصًا مستطلعًا أجاب {k} بـ «نعم». كم بالمئة هذا؟", q_proz2: "{p} % من {n} شخصًا مستطلعًا أجابوا بـ «نعم». كم عددهم؟",
      sport: "كرة القدم رياضة مفضلة", sortiert: "مرتبة", summe: "المجموع", anzahl: "العدد", mitte: "الوسط", haeufig: "الأكثر تكرارًا",
      h_mit: "مجموع القيم : عدد القيم", h_med: "رتّب القيم؛ القيمة الوسطى (عند العدد الزوجي: متوسط القيمتين الوسطيين).", h_mod: "القيمة الأكثر تكرارًا.", h_sp: "أكبر قيمة − أصغر قيمة. الربيعيات: وسيط النصف الأدنى أو الأعلى.", h_kreis: "الزاوية = النسبة · 360°", h_proz: "النسبة المئوية = الجزء : الكل · 100" },
    ja: { st: ["小さなデータ", "値が多い・小数", "度数分布表と四分位数"], a: ["平均値", "中央値", "最頻値", "範囲", "円グラフ", "割合（％）"],
      reihe: "データ：", tab: "度数分布表（値 · 度数）：", q_mit: "平均値を求めよう。", q_med: "中央値を求めよう。", q_mod: "最頻値（いちばん多い値）を求めよう。", q_sp: "範囲を求めよう。", q_iqr: "四分位範囲 Q₃ − Q₁ を求めよう。", q_q1: "第1四分位数 Q₁ を求めよう。",
      q_kreis: "{n} 人のクラスで {k} 人が{s}を選んだ。円グラフでこのおうぎ形の中心角は何度？", q_kreis2: "円グラフのおうぎ形が {w}°。何％？", q_proz: "{n} 人に聞いて {k} 人が「はい」と答えた。何％？", q_proz2: "{n} 人のうち {p} % が「はい」と答えた。何人？",
      sport: "サッカーを好きなスポーツ", sortiert: "小さい順", summe: "合計", anzahl: "個数", mitte: "まん中", haeufig: "いちばん多い",
      h_mit: "すべての値の合計 ÷ 個数", h_med: "小さい順に並べてまん中の値（偶数個なら中央2つの平均）。", h_mod: "いちばん多く出てくる値。", h_sp: "最大値 − 最小値。四分位数：下半分・上半分の中央値。", h_kreis: "中心角 = 割合 · 360°", h_proz: "％ = 部分 ÷ 全体 · 100" },
    pt: { st: ["Séries pequenas", "Mais valores e decimais", "Tabelas de frequência e quartis"], a: ["Média", "Mediana", "Moda", "Amplitude", "Gráfico de setores", "Porcentagem"],
      reihe: "Dados:", tab: "Tabela de frequência (valor · quantidade):", q_mit: "Calcule a média aritmética.", q_med: "Encontre a mediana.", q_mod: "Encontre a moda (o valor mais frequente).", q_sp: "Encontre a amplitude.", q_iqr: "Encontre a amplitude interquartil Q₃ − Q₁.", q_q1: "Encontre o primeiro quartil Q₁.",
      q_kreis: "Numa turma de {n} crianças, {k} escolhem {s}. Qual é o ângulo desse setor no gráfico de setores (em graus)?", q_kreis2: "Um setor do gráfico mede {w}°. Quantos por cento são?", q_proz: "De {n} entrevistados, {k} respondem «sim». Quantos por cento são?", q_proz2: "{p} % de {n} entrevistados respondem «sim». Quantos são?",
      sport: "o futebol como esporte favorito", sortiert: "em ordem", summe: "soma", anzahl: "quantidade", mitte: "meio", haeufig: "aparece mais vezes",
      h_mit: "Soma de todos os valores : quantidade de valores", h_med: "Ordene os valores; o do meio (com quantidade par: média dos dois do meio).", h_mod: "O valor que aparece mais vezes.", h_sp: "Maior valor − menor valor. Quartis: mediana da metade inferior ou superior.", h_kreis: "Ângulo = fração · 360°", h_proz: "Porcentagem = parte : todo · 100" },
    it: { st: ["Serie piccole", "Più valori e decimali", "Tabelle di frequenza e quartili"], a: ["Media", "Mediana", "Moda", "Campo di variazione", "Diagramma a torta", "Percentuale"],
      reihe: "Dati:", tab: "Tabella di frequenza (valore · numero):", q_mit: "Calcola la media aritmetica.", q_med: "Trova la mediana.", q_mod: "Trova la moda (il valore più frequente).", q_sp: "Trova il campo di variazione.", q_iqr: "Trova lo scarto interquartile Q₃ − Q₁.", q_q1: "Trova il primo quartile Q₁.",
      q_kreis: "In una classe di {n} bambini, {k} scelgono {s}. Quanto misura l’angolo di questo settore nel diagramma a torta (in gradi)?", q_kreis2: "Un settore del diagramma misura {w}°. Che percentuale è?", q_proz: "Su {n} intervistati, {k} rispondono «sì». Che percentuale è?", q_proz2: "Il {p} % di {n} intervistati risponde «sì». Quanti sono?",
      sport: "il calcio come sport preferito", sortiert: "in ordine", summe: "somma", anzahl: "numero", mitte: "centro", haeufig: "compare più spesso",
      h_mit: "Somma di tutti i valori : numero di valori", h_med: "Ordina i valori; quello centrale (se sono pari: media dei due centrali).", h_mod: "Il valore che compare più spesso.", h_sp: "Valore massimo − valore minimo. Quartili: mediana della metà inferiore o superiore.", h_kreis: "Angolo = parte · 360°", h_proz: "Percentuale = parte : totale · 100" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function sort(L){ return L.slice().sort(function(a, b){ return a - b; }); }
  function median(L){ var s = sort(L), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function reihe(st){ var n = st === 1 ? rnd(5, 7) : rnd(8, 12), L = []; for(var i = 0; i < n; i++) L.push(st === 2 && Math.random() < 0.5 ? rnd(10, 99) / 10 : rnd(1, st === 1 ? 20 : 60)); return L; }
  // Häufigkeitstabelle → ausgeschriebene Liste
  function tabelle(){ var W = [], H = [], w = rnd(1, 4); for(var i = 0; i < rnd(4, 5); i++){ W.push(w); H.push(rnd(1, 6)); w += rnd(1, 3); } var L = []; W.forEach(function(v, i){ for(var j = 0; j < H[i]; j++) L.push(v); }); return { W: W, H: H, L: L }; }
  function gen(st, art){
    var A = { ein: "zahl" }, L;
    if(st === 3 && ["mit", "med", "mod", "sp"].indexOf(art) >= 0){ var t = tabelle(); A.W = t.W; A.H = t.H; L = t.L; } else L = reihe(st);
    A.L = L;
    switch(art){
      case "mit": A.lsg = r(L.reduce(function(s, v){ return s + v; }, 0) / L.length, 2); if(!Number.isInteger(A.lsg)){ A.tol = 0.006; A.stellen = 2; A.rund = 2; } return A;
      case "med": A.lsg = r(median(L), 4); return A;
      case "mod": { var h = {}; L.forEach(function(v){ h[v] = (h[v] || 0) + 1; }); var m = Math.max.apply(null, Object.keys(h).map(function(k){ return h[k]; })), M = Object.keys(h).filter(function(k){ return h[k] === m; });
        if(M.length > 1 || m < 2){ var w = L[rnd(0, L.length - 1)]; L.push(w, w); if(A.W){ var i = A.W.indexOf(w); A.H[i] += 2; } return gen2(A, L); } A.lsg = +M[0]; return A; }
      case "sp": if(st === 3){ var s = sort(L), n = s.length, lo = s.slice(0, Math.floor(n / 2)), hi = s.slice(Math.ceil(n / 2)); A.q1 = median(lo); A.q3 = median(hi); A.iqr = true; A.typ = wahl(["iqr", "q1"]); A.lsg = r(A.typ === "iqr" ? A.q3 - A.q1 : A.q1, 4); return A; } A.lsg = r(Math.max.apply(null, L) - Math.min.apply(null, L), 4); return A;
      case "kreis": { if(st < 3){ var n2 = wahl(st === 1 ? [10, 12, 20, 24, 30, 36] : [15, 18, 25, 40, 45, 60]), k = rnd(1, n2 - 1); if(st === 1){ while((k * 360) % n2) k = rnd(1, n2 - 1); } A.n = n2; A.k = k; A.lsg = r(k / n2 * 360, 2); if(!Number.isInteger(A.lsg)){ A.tol = 0.06; A.stellen = 1; A.rund = 1; } A.einheit = "°"; return A; }
        A.w = wahl([18, 36, 45, 54, 72, 90, 108, 126, 144, 162, 180, 216, 252, 270]); A.lsg = A.w / 360 * 100; A.einheit = "%"; A.k2 = true; return A; }
      default: if(st === 3){ A.p = wahl([12, 15, 35, 45, 64, 72, 85]); A.n = wahl([200, 400, 500, 800, 1200, 2500]); A.lsg = A.p * A.n / 100; A.rueck = true; return A; }
        A.n = wahl(st === 1 ? [10, 20, 25, 50, 100] : [40, 80, 120, 150, 250, 300]); A.k = rnd(1, A.n - 1); A.lsg = r(A.k / A.n * 100, 2); if(!Number.isInteger(A.lsg)){ A.tol = 0.006; A.stellen = 2; A.rund = 2; } A.einheit = "%"; return A;
    }
  }
  function gen2(A, L){ A.L = L; var h = {}; L.forEach(function(v){ h[v] = (h[v] || 0) + 1; }); var m = Math.max.apply(null, Object.keys(h).map(function(k){ return h[k]; })), M = Object.keys(h).filter(function(k){ return h[k] === m; }); if(M.length > 1){ var w = +M[0]; L.push(w); if(A.W){ A.H[A.W.indexOf(w)] += 1; } } return gen2b(A, L); }
  function gen2b(A, L){ var h = {}; L.forEach(function(v){ h[v] = (h[v] || 0) + 1; }); var best = null; Object.keys(h).forEach(function(k){ if(best == null || h[k] > h[best]) best = k; }); if(!A.W) MS_KARTE.mische(L); A.L = L; A.lsg = +best; return A; }
  function daten(A, l){
    if(A.W) return "<p>" + E(T("tab", null, l)) + '</p><table class="wsK-t dtK-t"><tr>' + A.W.map(function(w){ return "<td><b>" + z(w, l) + "</b></td>"; }).join("") + "</tr><tr>" + A.H.map(function(h){ return "<td>" + h + "</td>"; }).join("") + "</tr></table>";
    return "<p>" + E(T("reihe", null, l)) + ' <bdi dir="ltr">' + A.L.map(function(v){ return z(v, l); }).join(l === "de" || l === "fr" || l === "es" || l === "it" || l === "pt" || l === "ru" ? "; " : ", ") + "</bdi></p>";
  }
  function frage(A, l){
    var rd = A.rund ? '<p class="mk-tipp">' + E(T("runden" + A.rund, null, l)) + "</p>" : "";
    switch(A.art){
      case "mit": return daten(A, l) + "<p>" + E(T("q_mit", null, l)) + "</p>" + rd;
      case "med": return daten(A, l) + "<p>" + E(T("q_med", null, l)) + "</p>";
      case "mod": return daten(A, l) + "<p>" + E(T("q_mod", null, l)) + "</p>";
      case "sp": return daten(A, l) + "<p>" + E(T(A.iqr ? "q_" + A.typ : "q_sp", null, l)) + "</p>";
      case "kreis": return "<p>" + E(A.k2 ? T("q_kreis2", { w: A.w }, l) : T("q_kreis", { n: A.n, k: A.k, s: T("sport", null, l) }, l)) + "</p>" + rd;
      default: return "<p>" + E(A.rueck ? T("q_proz2", { p: A.p, n: A.n }, l) : T("q_proz", { n: A.n, k: A.k }, l)) + "</p>" + rd;
    }
  }
  function weg(A, l){
    var Z = K.zeile, s = sort(A.L), sT = s.map(function(v){ return z(v, l); }).join("; ");
    switch(A.art){
      case "mit": { var sum = A.L.reduce(function(a, v){ return a + v; }, 0); return (A.W ? Z(T("summe", null, l), A.W.map(function(w, i){ return z(w, l) + " · " + A.H[i]; }).join(" + ") + " = " + z(sum, l)) : Z(T("summe", null, l), z(sum, l))) + Z(T("summe", null, l) + " : " + T("anzahl", null, l), z(sum, l) + " : " + A.L.length + (A.rund ? " ≈ " : " = ") + "<b>" + z(A.lsg, l) + "</b>"); }
      case "med": return Z(T("sortiert", null, l), sT) + Z(T("mitte", null, l) + " (n = " + A.L.length + ")", "<b>" + z(A.lsg, l) + "</b>");
      case "mod": return Z(T("sortiert", null, l), sT) + Z("", "<b>" + z(A.lsg, l) + "</b> " + E(T("haeufig", null, l)));
      case "sp": if(A.iqr) return Z(T("sortiert", null, l), sT) + Z("Q₁, Q₃", z(A.q1, l) + ", " + z(A.q3, l)) + Z("", "<b>" + z(A.lsg, l) + "</b>");
        return Z("max − min", z(s[s.length - 1], l) + " − " + z(s[0], l) + " = <b>" + z(A.lsg, l) + "</b>");
      case "kreis": return A.k2 ? Z(A.w + "° : 360° · 100", "<b>" + z(A.lsg, l) + " %</b>") : Z(A.k + " : " + A.n + " · 360°", (A.rund ? "≈ " : "= ") + "<b>" + z(A.lsg, l) + "°</b>");
      default: return A.rueck ? Z(A.p + " % · " + A.n, z(A.p / 100, l) + " · " + A.n + " = <b>" + z(A.lsg, l) + "</b>") : Z(A.k + " : " + A.n + " · 100", (A.rund ? "≈ " : "= ") + "<b>" + z(A.lsg, l) + " %</b>");
    }
  }
  function hinweise(A, l){ return [T({ mit: "h_mit", med: "h_med", mod: "h_mod", sp: "h_sp", kreis: "h_kreis", proz: "h_proz" }[A.art], null, l)]; }
  if(!document.getElementById("wsKcss")){ var st0 = document.createElement("style"); st0.id = "wsKcss"; st0.textContent = ".wsK-t{border-collapse:collapse;margin:4px 0;font-size:15px}.wsK-t th,.wsK-t td{border:1px solid #B0B0B8;padding:5px 10px;text-align:center}.wsK-t th{background:#EEF3FB;color:#0B1E3F;font-weight:600}body.night .wsK-t th{background:#1B2A44;color:#F1F5FB}body.night .wsK-t td{color:#F1F5FB;border-color:#5C6B85}body.night .wsK-t th{border-color:#5C6B85}"; document.head.appendChild(st0); }
  K.einfach({ id: "dtK", typ: "math.daten.mix", alt: ["math.daten"], topics: ["daten"], P: P, arten: ["mit", "med", "mod", "sp", "kreis", "proz"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
