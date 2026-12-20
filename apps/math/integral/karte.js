// integral/karte.js – 20.12.2026: Integralrechnung in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Potenzfunktionen · 2 Polynome · 3 Flächen mit Vorzeichenwechsel & Anwendungen
// Arten:  Stammfunktion · Bestimmtes Integral · Fläche · Rechenregeln · Obere Grenze · Anwendung
(function(){
  "use strict";
  var P = {
    de: { st: ["Potenzfunktionen", "Polynome", "Flächen & Anwendungen"], a: ["Stammfunktion", "Bestimmtes Integral", "Fläche", "Rechenregeln", "Obere Grenze", "Anwendung"],
      q_stamm: "Welche Funktion ist eine Stammfunktion von f?", q_best: "Berechne das Integral.", q_fl: "Berechne die Fläche zwischen dem Graphen von f und der x-Achse im Intervall [{a}; {b}].",
      q_regel: "Es gilt {g}. Berechne {s}.", q_grenze: "Bestimme b > 0 so, dass gilt:", q_weg: "Ein Auto fährt mit v(t) = {f} (in m/s). Welche Strecke legt es von t = {a} s bis t = {b} s zurück?", q_wasser: "In einen Tank fließen z(t) = {f} Liter pro Minute. Wie viel Wasser fließt von Minute {a} bis {b} hinein?",
      bruch: "Brüche wie 8/3 sind erlaubt, sonst auf zwei Nachkommastellen runden.", nst: "Nullstellen im Intervall", teil: "Teilflächen getrennt berechnen und Beträge addieren",
      h_stamm: "Leite die Kandidaten ab: F′ muss f ergeben. Potenzregel: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Stammfunktion F bilden, dann F(b) − F(a).", h_fl: "Liegt der Graph teils unter der x-Achse? Dann an den Nullstellen aufteilen und Beträge addieren.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Stammfunktion bilden, F(b) − F(0) gleich dem Wert setzen und nach b auflösen.", h_anw: "Strecke = Integral der Geschwindigkeit, Menge = Integral der Zuflussrate." },
    en: { st: ["Power functions", "Polynomials", "Areas & applications"], a: ["Antiderivative", "Definite integral", "Area", "Rules", "Upper limit", "Application"],
      q_stamm: "Which function is an antiderivative of f?", q_best: "Evaluate the integral.", q_fl: "Find the area between the graph of f and the x-axis on [{a}; {b}].",
      q_regel: "We know {g}. Calculate {s}.", q_grenze: "Find b > 0 such that:", q_weg: "A car moves with v(t) = {f} (in m/s). How far does it travel from t = {a} s to t = {b} s?", q_wasser: "Water flows into a tank at z(t) = {f} litres per minute. How much flows in from minute {a} to {b}?",
      bruch: "Fractions like 8/3 are allowed, otherwise round to two decimal places.", nst: "zeros in the interval", teil: "calculate the parts separately and add the absolute values",
      h_stamm: "Differentiate the candidates: F′ must give f. Power rule: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Find an antiderivative F, then F(b) − F(a).", h_fl: "Is part of the graph below the x-axis? Then split at the zeros and add the absolute values.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Find the antiderivative, set F(b) − F(0) equal to the value and solve for b.", h_anw: "Distance = integral of speed, amount = integral of the flow rate." },
    es: { st: ["Funciones potencia", "Polinomios", "Áreas y aplicaciones"], a: ["Primitiva", "Integral definida", "Área", "Reglas", "Límite superior", "Aplicación"],
      q_stamm: "¿Qué función es una primitiva de f?", q_best: "Calcula la integral.", q_fl: "Calcula el área entre la gráfica de f y el eje x en [{a}; {b}].",
      q_regel: "Se sabe que {g}. Calcula {s}.", q_grenze: "Halla b > 0 tal que:", q_weg: "Un coche va con v(t) = {f} (en m/s). ¿Qué distancia recorre de t = {a} s a t = {b} s?", q_wasser: "A un depósito entran z(t) = {f} litros por minuto. ¿Cuánta agua entra del minuto {a} al {b}?",
      bruch: "Se permiten fracciones como 8/3; si no, redondea a dos decimales.", nst: "ceros en el intervalo", teil: "calcula las partes por separado y suma los valores absolutos",
      h_stamm: "Deriva las opciones: F′ debe dar f. Regla de la potencia: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Halla una primitiva F y luego F(b) − F(a).", h_fl: "¿Parte de la gráfica está bajo el eje x? Divide en los ceros y suma los valores absolutos.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Halla la primitiva, iguala F(b) − F(0) al valor y despeja b.", h_anw: "Distancia = integral de la velocidad, cantidad = integral del caudal." },
    zh: { st: ["幂函数", "多项式", "面积与应用"], a: ["原函数", "定积分", "面积", "运算法则", "积分上限", "应用"],
      q_stamm: "哪个函数是 f 的一个原函数？", q_best: "计算这个积分。", q_fl: "求 f 的图像与 x 轴在区间 [{a}; {b}] 上围成的面积。",
      q_regel: "已知 {g}。求 {s}。", q_grenze: "求 b > 0，使得：", q_weg: "一辆汽车的速度为 v(t) = {f}（米/秒）。从 t = {a} 秒到 t = {b} 秒它行驶了多远？", q_wasser: "每分钟有 z(t) = {f} 升水流入水箱。从第 {a} 分钟到第 {b} 分钟流入多少水？",
      bruch: "可以写 8/3 这样的分数，否则保留两位小数。", nst: "区间内的零点", teil: "分段计算，再把绝对值相加",
      h_stamm: "把选项求导：F′ 必须等于 f。幂法则：xⁿ → xⁿ⁺¹ ÷ (n + 1)。", h_best: "先求原函数 F，再算 F(b) − F(a)。", h_fl: "图像有一部分在 x 轴下方吗？在零点处分开，把绝对值相加。",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "求原函数，令 F(b) − F(0) 等于给定值，解出 b。", h_anw: "路程 = 速度的积分，总量 = 流量的积分。" },
    fr: { st: ["Fonctions puissance", "Polynômes", "Aires et applications"], a: ["Primitive", "Intégrale", "Aire", "Règles", "Borne supérieure", "Application"],
      q_stamm: "Quelle fonction est une primitive de f ?", q_best: "Calcule l’intégrale.", q_fl: "Calcule l’aire entre la courbe de f et l’axe des x sur [{a} ; {b}].",
      q_regel: "On sait que {g}. Calcule {s}.", q_grenze: "Trouve b > 0 tel que :", q_weg: "Une voiture roule avec v(t) = {f} (en m/s). Quelle distance parcourt-elle de t = {a} s à t = {b} s ?", q_wasser: "Un réservoir reçoit z(t) = {f} litres par minute. Combien d’eau entre de la minute {a} à {b} ?",
      bruch: "Les fractions comme 8/3 sont acceptées, sinon arrondis au centième.", nst: "zéros dans l’intervalle", teil: "calcule les parties séparément et additionne les valeurs absolues",
      h_stamm: "Dérive les propositions : F′ doit donner f. Règle : xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Trouve une primitive F, puis F(b) − F(a).", h_fl: "Une partie de la courbe est-elle sous l’axe des x ? Découpe aux zéros et additionne les valeurs absolues.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Trouve la primitive, pose F(b) − F(0) égal à la valeur et résous en b.", h_anw: "Distance = intégrale de la vitesse, quantité = intégrale du débit." },
    ru: { st: ["Степенные функции", "Многочлены", "Площади и приложения"], a: ["Первообразная", "Определённый интеграл", "Площадь", "Правила", "Верхний предел", "Применение"],
      q_stamm: "Какая функция является первообразной f?", q_best: "Вычисли интеграл.", q_fl: "Найди площадь между графиком f и осью x на [{a}; {b}].",
      q_regel: "Известно: {g}. Вычисли {s}.", q_grenze: "Найди b > 0, такое что:", q_weg: "Машина едет со скоростью v(t) = {f} (м/с). Какой путь она проходит от t = {a} с до t = {b} с?", q_wasser: "В бак втекает z(t) = {f} литров в минуту. Сколько воды втечёт с {a}-й по {b}-ю минуту?",
      bruch: "Можно вводить дроби вроде 8/3, иначе округли до сотых.", nst: "нули на отрезке", teil: "считаем части отдельно и складываем модули",
      h_stamm: "Продифференцируй варианты: F′ должна дать f. Правило: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Найди первообразную F, затем F(b) − F(a).", h_fl: "Часть графика ниже оси x? Тогда раздели в нулях и сложи модули.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Найди первообразную, приравняй F(b) − F(0) к значению и найди b.", h_anw: "Путь = интеграл скорости, количество = интеграл притока." },
    ar: { st: ["دوال القوى", "كثيرات الحدود", "المساحات والتطبيقات"], a: ["الدالة الأصلية", "التكامل المحدد", "المساحة", "القواعد", "الحد الأعلى", "تطبيق"],
      q_stamm: "أي دالة هي دالة أصلية لـ f؟", q_best: "احسب التكامل.", q_fl: "احسب المساحة بين منحنى f ومحور x على [{a}; {b}].",
      q_regel: "نعلم أن {g}. احسب {s}.", q_grenze: "أوجد b > 0 بحيث:", q_weg: "تسير سيارة بسرعة v(t) = {f} (م/ث). ما المسافة من t = {a} ث إلى t = {b} ث؟", q_wasser: "يدخل خزانًا z(t) = {f} لترًا في الدقيقة. كم ماءً يدخل من الدقيقة {a} إلى {b}؟",
      bruch: "يمكن كتابة كسور مثل 8/3، وإلا قرّب لمنزلتين عشريتين.", nst: "الأصفار في المجال", teil: "احسب الأجزاء منفصلة واجمع القيم المطلقة",
      h_stamm: "اشتق الخيارات: يجب أن تعطي F′ الدالة f. قاعدة القوة: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "أوجد دالة أصلية F ثم F(b) − F(a).", h_fl: "هل جزء من المنحنى تحت محور x؟ قسّم عند الأصفار واجمع القيم المطلقة.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "أوجد الدالة الأصلية واجعل F(b) − F(0) مساويًا للقيمة ثم حلّ لإيجاد b.", h_anw: "المسافة = تكامل السرعة، الكمية = تكامل معدل التدفق." },
    ja: { st: ["べき関数", "多項式", "面積と応用"], a: ["原始関数", "定積分", "面積", "計算のきまり", "上端", "応用"],
      q_stamm: "f の原始関数はどれ？", q_best: "積分を計算しよう。", q_fl: "区間 [{a}; {b}] で f のグラフと x 軸ではさまれた面積を求めよう。",
      q_regel: "{g} がわかっている。{s} を求めよう。", q_grenze: "次の式が成り立つ b > 0 を求めよう：", q_weg: "車が v(t) = {f}（m/s）で走る。t = {a} 秒から t = {b} 秒までに進む距離は？", q_wasser: "タンクに毎分 z(t) = {f} リットルの水が入る。{a} 分から {b} 分までに入る水の量は？",
      bruch: "8/3 のような分数でもよい。小数なら第2位まで。", nst: "区間内の零点", teil: "部分ごとに計算して絶対値をたす",
      h_stamm: "候補を微分しよう：F′ が f になればよい。xⁿ → xⁿ⁺¹ ÷ (n + 1)。", h_best: "原始関数 F を求めて F(b) − F(a)。", h_fl: "グラフの一部が x 軸より下？ 零点で分けて絶対値をたそう。",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "原始関数を求め、F(b) − F(0) をその値と等しくして b を求めよう。", h_anw: "道のり = 速さの積分、量 = 流入量の積分。" },
    pt: { st: ["Funções potência", "Polinômios", "Áreas e aplicações"], a: ["Primitiva", "Integral definida", "Área", "Regras", "Limite superior", "Aplicação"],
      q_stamm: "Qual função é uma primitiva de f?", q_best: "Calcule a integral.", q_fl: "Calcule a área entre o gráfico de f e o eixo x em [{a}; {b}].",
      q_regel: "Sabemos que {g}. Calcule {s}.", q_grenze: "Encontre b > 0 tal que:", q_weg: "Um carro anda com v(t) = {f} (em m/s). Que distância ele percorre de t = {a} s a t = {b} s?", q_wasser: "Entram z(t) = {f} litros por minuto num tanque. Quanta água entra do minuto {a} ao {b}?",
      bruch: "Frações como 8/3 são aceitas; senão arredonde para duas casas decimais.", nst: "raízes no intervalo", teil: "calcule as partes separadamente e some os valores absolutos",
      h_stamm: "Derive as opções: F′ deve dar f. Regra da potência: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Encontre uma primitiva F e depois F(b) − F(a).", h_fl: "Parte do gráfico está abaixo do eixo x? Divida nas raízes e some os valores absolutos.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Encontre a primitiva, iguale F(b) − F(0) ao valor e resolva para b.", h_anw: "Distância = integral da velocidade, quantidade = integral da vazão." },
    it: { st: ["Funzioni potenza", "Polinomi", "Aree e applicazioni"], a: ["Primitiva", "Integrale definito", "Area", "Regole", "Estremo superiore", "Applicazione"],
      q_stamm: "Quale funzione è una primitiva di f?", q_best: "Calcola l’integrale.", q_fl: "Calcola l’area tra il grafico di f e l’asse x in [{a}; {b}].",
      q_regel: "Si sa che {g}. Calcola {s}.", q_grenze: "Trova b > 0 tale che:", q_weg: "Un’auto viaggia con v(t) = {f} (in m/s). Quanta strada fa da t = {a} s a t = {b} s?", q_wasser: "In un serbatoio entrano z(t) = {f} litri al minuto. Quanta acqua entra dal minuto {a} al {b}?",
      bruch: "Sono ammesse frazioni come 8/3, altrimenti arrotonda a due decimali.", nst: "zeri nell’intervallo", teil: "calcola le parti separatamente e somma i valori assoluti",
      h_stamm: "Deriva le proposte: F′ deve dare f. Regola: xⁿ → xⁿ⁺¹ : (n + 1).", h_best: "Trova una primitiva F, poi F(b) − F(a).", h_fl: "Parte del grafico è sotto l’asse x? Dividi negli zeri e somma i valori assoluti.",
      h_regel: "∫(f + g) = ∫f + ∫g · ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · ∫ᵇₐ = −∫ₐᵇ · ∫k·f = k·∫f", h_grenze: "Trova la primitiva, poni F(b) − F(0) uguale al valore e risolvi in b.", h_anw: "Distanza = integrale della velocità, quantità = integrale della portata." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = function(s){ return K.esc(s); };
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function Br(z, n){ if(n < 0){ z = -z; n = -n; } var g = ggt(z, n); return { z: z / g, n: n / g }; }
  // Polynom als Liste ganzer Koeffizienten c[i] (x^i); Stammfunktion mit Brüchen
  function stamm(c){ var F = [Br(0, 1)]; c.forEach(function(k, i){ F.push(Br(k, i + 1)); }); return F; }
  function wertF(F, x){ return F.reduce(function(s, b, i){ return s + b.z / b.n * Math.pow(x, i); }, 0); }
  function wertP(c, x){ return c.reduce(function(s, k, i){ return s + k * Math.pow(x, i); }, 0); }
  var HOCH = ["", "", "²", "³", "⁴", "⁵"];
  function brH(b){ return b.n === 1 ? String(Math.abs(b.z)) : '<span class="mk-b"><span class="mk-z">' + Math.abs(b.z) + '</span><span class="mk-n">' + b.n + "</span></span>"; }
  // Polynom als HTML (Koeffizienten als Brüche {z,n} oder Zahlen)
  function pH(c){
    var s = "", erst = true;
    for(var i = c.length - 1; i >= 0; i--){
      var b = typeof c[i] === "number" ? { z: c[i], n: 1 } : c[i]; if(!b.z) continue;
      var vz = b.z < 0 ? "−" : "+", k = Math.abs(b.z) === 1 && b.n === 1 && i > 0 ? "" : brH(b);
      s += (erst ? (b.z < 0 ? "−" : "") : " " + vz + " ") + k + (i > 0 ? "x" + HOCH[i] : ""); erst = false;
    }
    return s || "0";
  }
  function pT(c){ return pH(c).replace(/<span class="mk-b"><span class="mk-z">(\d+)<\/span><span class="mk-n">(\d+)<\/span><\/span>/g, "$1/$2"); }
  function zahl(x, l){ return K.zahl(Math.round(x * 1e4) / 1e4, l); }
  function genau(x){ var n = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12]; for(var i = 0; i < n.length; i++){ var z = Math.round(x * n[i]); if(Math.abs(z / n[i] - x) < 1e-5) return Br(z, n[i]); } return null; }
  function wertH(x, l){ var b = genau(x); return b && b.n > 1 ? (b.z < 0 ? "−" : "") + brH(b) + " ≈ " + zahl(x, l) : zahl(x, l); }
  function zielZahl(A, v){ A.lsg = Math.round(v * 1e6) / 1e6; A.ein = "zahl"; if(Math.abs(v - Math.round(v)) > 1e-9){ A.tol = 0.006; A.bruch = true; } }
  function poly(st){
    if(st === 1){ var c = [0, 0, 0, 0]; c[rnd(0, 3)] = rnd(1, 5) * (Math.random() < 0.2 ? -1 : 1); return c; }
    var g = st === 2 ? rnd(1, 2) : rnd(2, 3), d = []; for(var i = 0; i <= g; i++) d.push(rnd(-4, 4)); if(!d[g]) d[g] = wahl([1, 2, -1, 3]); return d;
  }
  function integ(c, a, b){ var F = stamm(c); return wertF(F, b) - wertF(F, a); }
  function intH(c, a, b, l){ return '<span class="mk-ausdr" dir="ltr"><span>∫<sub>' + zahl(a, l) + "</sub><sup>" + zahl(b, l) + "</sup> (" + pH(c) + ") dx</span></span>"; }
  // Fläche mit Nullstellen (numerisch, Polynome mit ganzzahligen Nullstellen in Stufe 3)
  function flaeche(c, a, b){ var N = []; for(var x = a + 1; x < b; x++) if(Math.abs(wertP(c, x)) < 1e-9) N.push(x); var P2 = [a].concat(N, [b]), s = 0, teile = []; for(var i = 0; i < P2.length - 1; i++){ var w = integ(c, P2[i], P2[i + 1]); teile.push([P2[i], P2[i + 1], w]); s += Math.abs(w); } return { s: s, N: N, teile: teile }; }
  function gen(st, art){
    var A = {};
    switch(art){
      case "stamm": {
        var c = poly(st); if(c.every(function(k){ return !k; })) c[1] = 2;
        var F = stamm(c), f1 = stamm(c.map(function(k, i){ return k * (i + 1); })).slice(1), f2 = [Br(0, 1)].concat(c.map(function(k){ return Br(k, 1); })), f3 = c.slice(1).map(function(k, i){ return Br(k * (i + 1), 1); });
        // falsche: ohne Teilen, abgeleitet statt integriert, Exponent nicht erhöht
        var R = [F, f2, f3.length ? f3 : [Br(c[0] || 1, 1)], f1], txts = [], ok = pT(F.slice(1).length ? F : F);
        R.forEach(function(x){ var t = pT(x); if(txts.indexOf(t) < 0) txts.push(t); });
        while(txts.length < 4){ var q = F.map(function(b, i){ return i ? Br(b.z * (txts.length + 1), b.n) : b; }); var t2 = pT(q); if(txts.indexOf(t2) < 0) txts.push(t2); else break; }
        var opt = txts.slice(0, 4).sort(function(){ return Math.random() - 0.5; }); A.c = c; A.F = F; A.ein = "wahl"; A.opt = opt.map(function(t){ return "F(x) = " + t; }); A.lsg = String(opt.indexOf(pT(F))); return A;
      }
      case "best": { var c2 = poly(st), a = st === 1 ? 0 : rnd(-2, 1), b = a + rnd(1, 3); A.c = c2; A.a = a; A.b = b; zielZahl(A, integ(c2, a, b)); return A; }
      case "fl": {
        var c3, a3, b3;
        if(st < 3){ do { c3 = poly(st); a3 = st === 1 ? 0 : rnd(-1, 1); b3 = a3 + rnd(1, 3); } while([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].some(function(i){ return wertP(c3, a3 + (b3 - a3) * i / 10) < 0; }) || !wertP(c3, (a3 + b3) / 2)); }
        else { var r1 = rnd(-2, 1), r2 = r1 + rnd(1, 3), k = wahl([1, -1, 2]); c3 = [k * r1 * r2, -k * (r1 + r2), k]; a3 = r1 - rnd(0, 1); b3 = r2 + rnd(0, 1); if(a3 === r1 && b3 === r2){ b3 += 1; } }
        A.c = c3; A.a = a3; A.b = b3; A.fl = flaeche(c3, a3, b3); zielZahl(A, A.fl.s); return A;
      }
      case "regel": {
        var x = rnd(2, 9), y = rnd(2, 9), typ = st === 1 ? wahl(["summe", "faktor"]) : st === 2 ? wahl(["teil", "tausch", "summe"]) : wahl(["teil", "kombi"]);
        A.typ = typ; A.x = x; A.y = y;
        if(typ === "summe"){ A.g = "∫₀³ f(x) dx = " + x + " · ∫₀³ g(x) dx = " + y; A.s = "∫₀³ (f(x) + g(x)) dx"; A.lsg = x + y; A.w = x + " + " + y; }
        else if(typ === "faktor"){ var k2 = rnd(2, 5); A.g = "∫₁⁴ f(x) dx = " + x; A.s = "∫₁⁴ " + k2 + " · f(x) dx"; A.lsg = k2 * x; A.w = k2 + " · " + x; }
        else if(typ === "teil"){ A.g = "∫₀⁵ f(x) dx = " + (x + y) + " · ∫₀² f(x) dx = " + x; A.s = "∫₂⁵ f(x) dx"; A.lsg = y; A.w = (x + y) + " − " + x; }
        else if(typ === "tausch"){ A.g = "∫₁³ f(x) dx = " + x; A.s = "∫₃¹ f(x) dx"; A.lsg = -x; A.w = "−" + x; }
        else { var k3 = rnd(2, 4); A.g = "∫₀² f(x) dx = " + x + " · ∫₂⁶ f(x) dx = " + y; A.s = "∫₀⁶ " + k3 + " · f(x) dx"; A.lsg = k3 * (x + y); A.w = k3 + " · (" + x + " + " + y + ")"; }
        A.ein = "zahl"; return A;
      }
      case "grenze": {
        var b4 = rnd(2, st === 1 ? 6 : 4), k4 = rnd(1, 4), n = st === 1 ? 0 : st === 2 ? 1 : 2, c4 = [0, 0, 0]; c4[n] = k4 * (n + 1);
        A.c = c4.slice(0, n + 1); A.b = b4; A.v = k4 * Math.pow(b4, n + 1); A.n = n; A.k = k4; A.lsg = b4; A.ein = "zahl"; return A;
      }
      default: {
        var w = wahl(["weg", "wasser"]), c5 = st === 1 ? [rnd(2, 9)] : st === 2 ? [rnd(0, 5), rnd(1, 4)] : [rnd(1, 5), rnd(1, 4), wahl([-1, 1])], a5 = rnd(0, 2), b5 = a5 + rnd(2, 6);
        if(st === 3 && c5[2] < 0){ while(wertP(c5, b5) < 0) b5--; if(b5 <= a5){ c5[2] = 1; b5 = a5 + 3; } }
        A.w = w; A.c = c5; A.a = a5; A.b = b5; zielZahl(A, integ(c5, a5, b5)); A.e = w === "weg" ? "m" : "l"; A.einheit = A.e; return A;
      }
    }
  }
  function frage(A, l){
    var b = function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }, br = A.bruch ? '<p class="mk-tipp">' + E(T("bruch", null, l)) + "</p>" : "", ph = function(k, v){ var s = E(T(k, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; };
    switch(A.art){
      case "stamm": return "<p>" + E(T("q_stamm", null, l)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>f(x) = ' + pH(A.c) + "</span></span></p>";
      case "best": return "<p>" + E(T("q_best", null, l)) + "</p><p>" + intH(A.c, A.a, A.b, l) + "</p>" + br;
      case "fl": return "<p>" + ph("q_fl", { a: zahl(A.a, l), b: zahl(A.b, l) }) + '</p><p><span class="mk-ausdr" dir="ltr"><span>f(x) = ' + pH(A.c) + "</span></span></p>" + br;
      case "regel": return "<p>" + ph("q_regel", { g: b(A.g), s: b(A.s) }) + "</p>";
      case "grenze": return "<p>" + E(T("q_grenze", null, l)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>∫<sub>0</sub><sup>b</sup> (' + pH(A.c) + ") dx = " + A.v + "</span></span></p>";
      default: return "<p>" + ph("q_" + A.w, { f: b(pH(A.c).replace(/x/g, "t")), a: A.a, b: A.b }) + "</p>" + br;
    }
  }
  function weg(A, l){
    var Z = K.zeile, F;
    switch(A.art){
      case "stamm": return Z("F′(x) = f(x)", "F(x) = <b>" + pH(A.F) + "</b> (+ C)");
      case "best": case "default": F = stamm(A.c); return Z("F(x)", pH(F)) + Z("F(b) − F(a)", "F(" + zahl(A.b, l) + ") − F(" + zahl(A.a, l) + ") = " + zahl(wertF(F, A.b), l) + " − (" + zahl(wertF(F, A.a), l) + ") = <b>" + wertH(A.lsg, l) + "</b>");
      case "fl": { F = stamm(A.c); var o = Z("F(x)", pH(F)); if(A.fl.N.length) o += Z(T("nst", null, l), "x = " + A.fl.N.map(function(x){ return zahl(x, l); }).join(", ")); if(A.fl.teile.length > 1) o += Z(T("teil", null, l), "");
        A.fl.teile.forEach(function(t){ o += Z("", "∫<sub>" + zahl(t[0], l) + "</sub><sup>" + zahl(t[1], l) + "</sup> f(x) dx = " + wertH(t[2], l)); });
        return o + Z("A", (A.fl.teile.length > 1 ? A.fl.teile.map(function(t){ return "|" + zahl(t[2], l) + "|"; }).join(" + ") + " = " : "") + "<b>" + wertH(A.lsg, l) + "</b>"); }
      case "regel": return Z(A.s, A.w + " = <b>" + A.lsg + "</b>");
      case "grenze": F = stamm(A.c); return Z("F(x)", pH(F)) + Z("F(b) − F(0) = " + A.v, pH(F).replace(/x/g, "b") + " = " + A.v) + Z("", "b = <b>" + A.lsg + "</b>");
      default: F = stamm(A.c); return Z("F(t)", pH(F).replace(/x/g, "t")) + Z("", "F(" + A.b + ") − F(" + A.a + ") = <b>" + wertH(A.lsg, l) + " " + A.e + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ stamm: "h_stamm", best: "h_best", fl: "h_fl", regel: "h_regel", grenze: "h_grenze", anw: "h_anw" }[A.art], null, l)]; }
  K.einfach({ id: "inK", typ: "math.integral.mix", alt: ["math.integral"], topics: ["integralrechnung"], P: P, arten: ["stamm", "best", "fl", "regel", "grenze", "anw"],
    gen: gen, frage: frage, weg: function(A, l){ return weg(A.art === "anw" ? Object.assign({}, A, { art: "anw" }) : A, l); }, hinweise: hinweise,
    antwortText: function(A){ var l = K.sprache(), b = genau(A.lsg); return (b && b.n > 1 ? (b.z < 0 ? "−" : "") + Math.abs(b.z) + "/" + b.n + " ≈ " : "") + zahl(A.lsg, l) + (A.e ? " " + A.e : ""); } });
})();
