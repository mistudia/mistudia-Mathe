// differential/karte.js – 20.12.2026: Differentialrechnung in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Potenzfunktionen · 2 Polynome · 3 Polynome 3. Grades & Anwendungen
// Arten:  Mittlere Änderungsrate · Ableitung an einer Stelle · Tangente · Extremstelle · Monotonie · Zweite Ableitung
(function(){
  "use strict";
  var P = {
    de: { st: ["Potenzfunktionen", "Polynome", "Polynome 3. Grades & Anwendungen"], a: ["Mittlere Änderungsrate", "Ableitung an einer Stelle", "Tangente", "Extremstelle", "Monotonie", "Zweite Ableitung"],
      q_rate: "Berechne die mittlere Änderungsrate von f im Intervall [{a}; {b}].", q_abl: "Berechne f′({x}).", q_tang: "Die Tangente an den Graphen von f im Punkt mit x = {x} hat die Form y = m · x + n. Berechne n.", q_ext: "Bei welchem x hat f einen Hochpunkt oder Tiefpunkt? Gib x an.", q_ext3: "Bestimme die x-Koordinate des Hochpunkts von f.", q_mono: "Steigt oder fällt der Graph von f an der Stelle x = {x}?", q_abl2: "Berechne f″({x}).",
      q_weg: "Ein Körper bewegt sich nach s(t) = {f} (in m, t in s). Wie groß ist seine Geschwindigkeit nach {x} s (in m/s)?", steigt: "steigt", faellt: "fällt", tipp: "Brüche wie 3/2 oder Dezimalzahlen sind erlaubt.",
      ableitung: "Ableitung", einsetzen: "einsetzen", nullsetzen: "f′(x) = 0", pruef: "Prüfen mit f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Potenzregel: (xⁿ)′ = n · xⁿ⁻¹, Faktoren bleiben, Konstanten fallen weg.", h_tang: "m = f′(x₀), dann n = f(x₀) − m · x₀.", h_ext: "f′(x) = 0 lösen; f″ < 0 → Hochpunkt, f″ > 0 → Tiefpunkt.", h_mono: "f′(x₀) > 0 → steigt, f′(x₀) < 0 → fällt.", h_abl2: "Zweimal ableiten, dann einsetzen." },
    en: { st: ["Power functions", "Polynomials", "Cubic polynomials & applications"], a: ["Average rate of change", "Derivative at a point", "Tangent", "Turning point", "Increasing/decreasing", "Second derivative"],
      q_rate: "Calculate the average rate of change of f on [{a}; {b}].", q_abl: "Calculate f′({x}).", q_tang: "The tangent to the graph of f at x = {x} has the form y = m · x + n. Calculate n.", q_ext: "At which x does f have a maximum or minimum? Give x.", q_ext3: "Find the x-coordinate of the maximum of f.", q_mono: "Is the graph of f increasing or decreasing at x = {x}?", q_abl2: "Calculate f″({x}).",
      q_weg: "A body moves according to s(t) = {f} (in m, t in s). What is its speed after {x} s (in m/s)?", steigt: "increasing", faellt: "decreasing", tipp: "Fractions like 3/2 or decimals are allowed.",
      ableitung: "derivative", einsetzen: "substitute", nullsetzen: "f′(x) = 0", pruef: "check with f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Power rule: (xⁿ)′ = n · xⁿ⁻¹, factors stay, constants vanish.", h_tang: "m = f′(x₀), then n = f(x₀) − m · x₀.", h_ext: "Solve f′(x) = 0; f″ < 0 → maximum, f″ > 0 → minimum.", h_mono: "f′(x₀) > 0 → increasing, f′(x₀) < 0 → decreasing.", h_abl2: "Differentiate twice, then substitute." },
    es: { st: ["Funciones potencia", "Polinomios", "Polinomios de grado 3 y aplicaciones"], a: ["Tasa de variación media", "Derivada en un punto", "Tangente", "Extremo", "Monotonía", "Segunda derivada"],
      q_rate: "Calcula la tasa de variación media de f en [{a}; {b}].", q_abl: "Calcula f′({x}).", q_tang: "La tangente a la gráfica de f en x = {x} tiene la forma y = m · x + n. Calcula n.", q_ext: "¿En qué x tiene f un máximo o un mínimo? Da x.", q_ext3: "Halla la coordenada x del máximo de f.", q_mono: "¿La gráfica de f crece o decrece en x = {x}?", q_abl2: "Calcula f″({x}).",
      q_weg: "Un cuerpo se mueve según s(t) = {f} (en m, t en s). ¿Cuál es su velocidad a los {x} s (en m/s)?", steigt: "crece", faellt: "decrece", tipp: "Se permiten fracciones como 3/2 o decimales.",
      ableitung: "derivada", einsetzen: "sustituir", nullsetzen: "f′(x) = 0", pruef: "comprobar con f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Regla de la potencia: (xⁿ)′ = n · xⁿ⁻¹; los factores se mantienen, las constantes desaparecen.", h_tang: "m = f′(x₀), luego n = f(x₀) − m · x₀.", h_ext: "Resuelve f′(x) = 0; f″ < 0 → máximo, f″ > 0 → mínimo.", h_mono: "f′(x₀) > 0 → crece, f′(x₀) < 0 → decrece.", h_abl2: "Deriva dos veces y sustituye." },
    zh: { st: ["幂函数", "多项式", "三次多项式与应用"], a: ["平均变化率", "某点的导数", "切线", "极值点", "单调性", "二阶导数"],
      q_rate: "求 f 在区间 [{a}; {b}] 上的平均变化率。", q_abl: "求 f′({x})。", q_tang: "f 的图像在 x = {x} 处的切线为 y = m · x + n。求 n。", q_ext: "f 在哪个 x 处取得极大值或极小值？写出 x。", q_ext3: "求 f 的极大值点的横坐标。", q_mono: "f 的图像在 x = {x} 处是递增还是递减？", q_abl2: "求 f″({x})。",
      q_weg: "一个物体按 s(t) = {f} 运动（米，t 单位为秒）。{x} 秒时的速度是多少（米/秒）？", steigt: "递增", faellt: "递减", tipp: "可以写 3/2 这样的分数或小数。",
      ableitung: "导数", einsetzen: "代入", nullsetzen: "f′(x) = 0", pruef: "用 f″ 检验",
      h_rate: "(f(b) − f(a)) ÷ (b − a)", h_abl: "幂法则：(xⁿ)′ = n · xⁿ⁻¹，系数不变，常数项求导为 0。", h_tang: "m = f′(x₀)，再 n = f(x₀) − m · x₀。", h_ext: "解 f′(x) = 0；f″ < 0 → 极大值，f″ > 0 → 极小值。", h_mono: "f′(x₀) > 0 → 递增，f′(x₀) < 0 → 递减。", h_abl2: "求两次导数，再代入。" },
    fr: { st: ["Fonctions puissance", "Polynômes", "Polynômes de degré 3 et applications"], a: ["Taux de variation moyen", "Nombre dérivé", "Tangente", "Extremum", "Variations", "Dérivée seconde"],
      q_rate: "Calcule le taux de variation moyen de f sur [{a} ; {b}].", q_abl: "Calcule f′({x}).", q_tang: "La tangente à la courbe de f en x = {x} a pour équation y = m · x + n. Calcule n.", q_ext: "En quel x f a-t-elle un maximum ou un minimum ? Donne x.", q_ext3: "Donne l’abscisse du maximum local de f.", q_mono: "La courbe de f est-elle croissante ou décroissante en x = {x} ?", q_abl2: "Calcule f″({x}).",
      q_weg: "Un corps se déplace selon s(t) = {f} (en m, t en s). Quelle est sa vitesse après {x} s (en m/s) ?", steigt: "croissante", faellt: "décroissante", tipp: "Les fractions comme 3/2 ou les décimaux sont acceptés.",
      ableitung: "dérivée", einsetzen: "remplacer", nullsetzen: "f′(x) = 0", pruef: "vérifier avec f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Règle : (xⁿ)′ = n · xⁿ⁻¹ ; les facteurs restent, les constantes disparaissent.", h_tang: "m = f′(x₀), puis n = f(x₀) − m · x₀.", h_ext: "Résoudre f′(x) = 0 ; f″ < 0 → maximum, f″ > 0 → minimum.", h_mono: "f′(x₀) > 0 → croissante, f′(x₀) < 0 → décroissante.", h_abl2: "Dériver deux fois, puis remplacer." },
    ru: { st: ["Степенные функции", "Многочлены", "Кубические многочлены и приложения"], a: ["Средняя скорость изменения", "Производная в точке", "Касательная", "Точка экстремума", "Монотонность", "Вторая производная"],
      q_rate: "Найди среднюю скорость изменения f на [{a}; {b}].", q_abl: "Вычисли f′({x}).", q_tang: "Касательная к графику f в точке x = {x} имеет вид y = m · x + n. Найди n.", q_ext: "При каком x у f максимум или минимум? Укажи x.", q_ext3: "Найди абсциссу точки максимума f.", q_mono: "График f возрастает или убывает в точке x = {x}?", q_abl2: "Вычисли f″({x}).",
      q_weg: "Тело движется по закону s(t) = {f} (м, t в с). Какова его скорость через {x} с (м/с)?", steigt: "возрастает", faellt: "убывает", tipp: "Можно вводить дроби вроде 3/2 или десятичные числа.",
      ableitung: "производная", einsetzen: "подставляем", nullsetzen: "f′(x) = 0", pruef: "проверка через f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Степенное правило: (xⁿ)′ = n · xⁿ⁻¹, множители остаются, константы исчезают.", h_tang: "m = f′(x₀), затем n = f(x₀) − m · x₀.", h_ext: "Реши f′(x) = 0; f″ < 0 → максимум, f″ > 0 → минимум.", h_mono: "f′(x₀) > 0 → возрастает, f′(x₀) < 0 → убывает.", h_abl2: "Продифференцируй дважды и подставь." },
    ar: { st: ["دوال القوى", "كثيرات الحدود", "كثيرات حدود من الدرجة الثالثة وتطبيقات"], a: ["معدل التغير المتوسط", "المشتقة عند نقطة", "المماس", "نقطة قصوى", "الرتابة", "المشتقة الثانية"],
      q_rate: "احسب معدل التغير المتوسط لـ f على [{a}; {b}].", q_abl: "احسب f′({x}).", q_tang: "المماس لمنحنى f عند x = {x} على الصورة y = m · x + n. احسب n.", q_ext: "عند أي x لـ f قيمة عظمى أو صغرى؟ أعطِ x.", q_ext3: "أوجد إحداثي x للقيمة العظمى المحلية لـ f.", q_mono: "هل منحنى f متزايد أم متناقص عند x = {x}؟", q_abl2: "احسب f″({x}).",
      q_weg: "يتحرك جسم وفق s(t) = {f} (بالمتر، t بالثانية). ما سرعته بعد {x} ث (م/ث)؟", steigt: "متزايد", faellt: "متناقص", tipp: "يمكن كتابة كسور مثل 3/2 أو أعداد عشرية.",
      ableitung: "المشتقة", einsetzen: "التعويض", nullsetzen: "f′(x) = 0", pruef: "التحقق بـ f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "قاعدة القوة: (xⁿ)′ = n · xⁿ⁻¹، المعاملات تبقى والثوابت تختفي.", h_tang: "m = f′(x₀) ثم n = f(x₀) − m · x₀.", h_ext: "حلّ f′(x) = 0؛ f″ < 0 → عظمى، f″ > 0 → صغرى.", h_mono: "f′(x₀) > 0 → متزايد، f′(x₀) < 0 → متناقص.", h_abl2: "اشتق مرتين ثم عوّض." },
    ja: { st: ["べき関数", "多項式", "3次の多項式と応用"], a: ["平均変化率", "微分係数", "接線", "極値をとる x", "増減", "第2次導関数"],
      q_rate: "区間 [{a}; {b}] における f の平均変化率を求めよう。", q_abl: "f′({x}) を求めよう。", q_tang: "x = {x} における f のグラフの接線は y = m · x + n。n を求めよう。", q_ext: "f が極大または極小になる x は？", q_ext3: "f の極大点の x 座標を求めよう。", q_mono: "x = {x} で f のグラフは増加？ 減少？", q_abl2: "f″({x}) を求めよう。",
      q_weg: "物体が s(t) = {f}（m、t は秒）で動く。{x} 秒後の速さは何 m/s？", steigt: "増加", faellt: "減少", tipp: "3/2 のような分数や小数も使えるよ。",
      ableitung: "導関数", einsetzen: "代入", nullsetzen: "f′(x) = 0", pruef: "f″ で確かめる",
      h_rate: "(f(b) − f(a)) ÷ (b − a)", h_abl: "(xⁿ)′ = n · xⁿ⁻¹、係数はそのまま、定数は 0。", h_tang: "m = f′(x₀)、そして n = f(x₀) − m · x₀。", h_ext: "f′(x) = 0 を解く。f″ < 0 → 極大、f″ > 0 → 極小。", h_mono: "f′(x₀) > 0 → 増加、f′(x₀) < 0 → 減少。", h_abl2: "2回微分してから代入。" },
    pt: { st: ["Funções potência", "Polinômios", "Polinômios de grau 3 e aplicações"], a: ["Taxa média de variação", "Derivada num ponto", "Reta tangente", "Ponto extremo", "Monotonia", "Segunda derivada"],
      q_rate: "Calcule a taxa média de variação de f em [{a}; {b}].", q_abl: "Calcule f′({x}).", q_tang: "A reta tangente ao gráfico de f em x = {x} tem a forma y = m · x + n. Calcule n.", q_ext: "Em que x f tem um máximo ou mínimo? Dê x.", q_ext3: "Encontre a coordenada x do máximo local de f.", q_mono: "O gráfico de f é crescente ou decrescente em x = {x}?", q_abl2: "Calcule f″({x}).",
      q_weg: "Um corpo se move segundo s(t) = {f} (em m, t em s). Qual é sua velocidade após {x} s (em m/s)?", steigt: "crescente", faellt: "decrescente", tipp: "Frações como 3/2 ou decimais são aceitos.",
      ableitung: "derivada", einsetzen: "substituir", nullsetzen: "f′(x) = 0", pruef: "conferir com f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Regra da potência: (xⁿ)′ = n · xⁿ⁻¹; fatores ficam, constantes somem.", h_tang: "m = f′(x₀), depois n = f(x₀) − m · x₀.", h_ext: "Resolva f′(x) = 0; f″ < 0 → máximo, f″ > 0 → mínimo.", h_mono: "f′(x₀) > 0 → crescente, f′(x₀) < 0 → decrescente.", h_abl2: "Derive duas vezes e substitua." },
    it: { st: ["Funzioni potenza", "Polinomi", "Polinomi di terzo grado e applicazioni"], a: ["Tasso di variazione medio", "Derivata in un punto", "Tangente", "Punto estremo", "Monotonia", "Derivata seconda"],
      q_rate: "Calcola il tasso di variazione medio di f in [{a}; {b}].", q_abl: "Calcola f′({x}).", q_tang: "La tangente al grafico di f in x = {x} ha la forma y = m · x + n. Calcola n.", q_ext: "In quale x f ha un massimo o un minimo? Indica x.", q_ext3: "Trova l’ascissa del massimo relativo di f.", q_mono: "Il grafico di f cresce o decresce in x = {x}?", q_abl2: "Calcola f″({x}).",
      q_weg: "Un corpo si muove secondo s(t) = {f} (in m, t in s). Qual è la sua velocità dopo {x} s (in m/s)?", steigt: "cresce", faellt: "decresce", tipp: "Sono ammesse frazioni come 3/2 o decimali.",
      ableitung: "derivata", einsetzen: "sostituire", nullsetzen: "f′(x) = 0", pruef: "verifica con f″",
      h_rate: "(f(b) − f(a)) : (b − a)", h_abl: "Regola della potenza: (xⁿ)′ = n · xⁿ⁻¹, i fattori restano, le costanti spariscono.", h_tang: "m = f′(x₀), poi n = f(x₀) − m · x₀.", h_ext: "Risolvi f′(x) = 0; f″ < 0 → massimo, f″ > 0 → minimo.", h_mono: "f′(x₀) > 0 → cresce, f′(x₀) < 0 → decresce.", h_abl2: "Deriva due volte, poi sostituisci." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x){ return Math.round(x * 1e6) / 1e6; }
  function z(x, l){ return K.zahl(r(x), l); }
  var H = ["", "", "²", "³", "⁴", "⁵"];
  function pT(c, l, v){ v = v || "x"; var s = "", erst = true; for(var i = c.length - 1; i >= 0; i--){ var k = c[i]; if(!k) continue; var a = Math.abs(k); s += (erst ? (k < 0 ? "−" : "") : (k < 0 ? " − " : " + ")) + (a === 1 && i ? "" : z(a, l)) + (i ? v + H[i] : ""); erst = false; } return s || "0"; }
  function ab(c){ return c.slice(1).map(function(k, i){ return k * (i + 1); }); }
  function wert(c, x){ return c.reduce(function(s, k, i){ return s + k * Math.pow(x, i); }, 0); }
  function poly(st){
    if(st === 1){ var c = [0, 0, 0, 0, 0], n = rnd(2, 4); c[n] = wahl([1, 2, 3, -1, 0.5]); if(Math.random() < 0.4) c[0] = rnd(-5, 5); return c.slice(0, n + 1); }
    if(st === 2){ return [rnd(-6, 6), rnd(-6, 6), wahl([1, 2, -1, 3, -2])]; }
    return [rnd(-5, 5), rnd(-6, 6), rnd(-3, 3), wahl([1, -1, 2])];
  }
  function gen(st, art){
    var A = { ein: "zahl" }, c = poly(st);
    A.c = c;
    switch(art){
      case "rate": A.a = rnd(-3, 1); A.b = A.a + rnd(1, 3); A.lsg = r((wert(c, A.b) - wert(c, A.a)) / (A.b - A.a)); return A;
      case "abl": if(st === 3 && Math.random() < 0.5){ A.weg = true; A.c = [0, rnd(0, 5), rnd(1, 5), 0]; A.c.length = 3; c = A.c; } A.x = rnd(-3, 3); A.lsg = r(wert(ab(c), A.x)); return A;
      case "tang": A.x = rnd(-2, 3); var m = wert(ab(c), A.x); A.m = r(m); A.y0 = r(wert(c, A.x)); A.lsg = r(A.y0 - m * A.x); return A;
      case "ext": if(st === 1){ var k = wahl([1, 2, 3, -1, -2]), x0 = rnd(-4, 4); A.c = [rnd(-5, 5) + k * x0 * x0, -2 * k * x0, k]; A.lsg = x0; A.x0 = x0; return A; }
        if(st === 2){ var k2 = wahl([1, 2, -1, -3]), x2 = rnd(-6, 6) / 2; A.c = [rnd(-5, 5), r(-2 * k2 * x2), k2]; A.lsg = x2; A.x0 = x2; return A; }
        // f′(x) = 3a(x − p)(x − q) mit ganzen p < q → f = a(x³ − 1,5(p+q)x² + 3pqx) + d
        var p = rnd(-3, 1), q = p + rnd(1, 4), a = wahl([1, 2, -1]); A.c = [rnd(-4, 4), r(3 * a * p * q), r(-1.5 * a * (p + q)), a]; A.p = p; A.q = q; A.lsg = a > 0 ? p : q; A.drei = true; return A;
      case "mono": do { A.x = rnd(-3, 3); } while(Math.abs(wert(ab(c), A.x)) < 1e-9); A.d = r(wert(ab(c), A.x)); A.ein = "wahl"; A.optT = ["steigt", "faellt"]; A.lsg = A.d > 0 ? "0" : "1"; return A;
      default: if(st === 1 && c.length < 3) A.c = c = [0, 0, 1, rnd(1, 2)]; A.x = rnd(-3, 3); A.lsg = r(wert(ab(ab(c)), A.x)); return A;
    }
  }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    var tp = '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>";
    if(A.weg) return "<p>" + E(T("q_weg", { f: pT(A.c, l, "t"), x: A.x < 0 ? -A.x : A.x }, l)) + "</p>";
    var q = { rate: T("q_rate", { a: z(A.a, l), b: z(A.b, l) }, l), abl: T("q_abl", { x: z(A.x, l) }, l), tang: T("q_tang", { x: z(A.x, l) }, l), ext: T(A.drei ? "q_ext3" : "q_ext", null, l), mono: T("q_mono", { x: z(A.x, l) }, l), ab2: T("q_abl2", { x: z(A.x, l) }, l) }[A.art];
    return "<p>" + E(q) + "</p>" + g("f(x) = " + pT(A.c, l)) + (A.art === "mono" ? "" : tp);
  }
  function weg(A, l){
    var Z = K.zeile, d = ab(A.c), k = function(x){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); };
    switch(A.art){
      case "rate": return Z("f(" + z(A.b, l) + "), f(" + z(A.a, l) + ")", z(wert(A.c, A.b), l) + ", " + z(wert(A.c, A.a), l)) + Z("(f(b) − f(a)) : (b − a)", "(" + z(wert(A.c, A.b), l) + " − " + k(wert(A.c, A.a)) + ") : " + (A.b - A.a) + " = <b>" + z(A.lsg, l) + "</b>");
      case "abl": if(A.weg){ var xx = Math.abs(A.x); return Z("v(t) = s′(t)", pT(d, l, "t")) + Z("v(" + xx + ")", "<b>" + z(r(wert(d, xx)), l) + "</b>"); } return Z("f′(x)", pT(d, l)) + Z("f′(" + z(A.x, l) + ")", "<b>" + z(A.lsg, l) + "</b>");
      case "tang": return Z("f′(x)", pT(d, l)) + Z("m = f′(" + z(A.x, l) + ")", z(A.m, l)) + Z("f(" + z(A.x, l) + ")", z(A.y0, l)) + Z("n = f(x₀) − m · x₀", z(A.y0, l) + " − " + k(A.m) + " · " + k(A.x) + " = <b>" + z(A.lsg, l) + "</b>");
      case "ext": if(A.drei) return Z("f′(x)", pT(d, l)) + Z(T("nullsetzen", null, l), "x = " + z(A.p, l) + " ∨ x = " + z(A.q, l)) + Z(T("pruef", null, l), "f″(" + z(A.p, l) + ") = " + z(wert(ab(d), A.p), l) + ", f″(" + z(A.q, l) + ") = " + z(wert(ab(d), A.q), l)) + Z("", "<b>x = " + z(A.lsg, l) + "</b>");
        return Z("f′(x)", pT(d, l)) + Z(T("nullsetzen", null, l), pT(d, l) + " = 0 ⇒ <b>x = " + z(A.lsg, l) + "</b>");
      case "mono": return Z("f′(x)", pT(d, l)) + Z("f′(" + z(A.x, l) + ")", z(A.d, l) + (A.d > 0 ? " > 0" : " < 0") + " ⇒ <b>" + E(T(A.lsg === "0" ? "steigt" : "faellt", null, l)) + "</b>");
      default: return Z("f′(x)", pT(d, l)) + Z("f″(x)", pT(ab(d), l)) + Z("f″(" + z(A.x, l) + ")", "<b>" + z(A.lsg, l) + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ rate: "h_rate", abl: "h_abl", tang: "h_tang", ext: "h_ext", mono: "h_mono", ab2: "h_abl2" }[A.art], null, l)]; }
  K.einfach({ id: "dfK", typ: "math.differential.mix", alt: ["math.differential"], topics: ["differentialrechnung"], P: P, arten: ["rate", "abl", "tang", "ext", "mono", "ab2"],
    gen: function(st, art){ var A = gen(st, art); if(A.weg){ A.x = Math.abs(A.x) || 2; A.lsg = r(wert(ab(A.c), A.x)); } return A; }, frage: frage, weg: weg, hinweise: hinweise });
})();
