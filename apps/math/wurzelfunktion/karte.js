// wurzelfunktion/karte.js – 20.12.2026: Wurzelfunktionen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 √x verschoben · 2 Verschoben und gestreckt · 3 Gestreckt, gespiegelt & Gleichungen
// Arten:  Funktionswert · Definitionsbereich · Nullstelle · Wurzelgleichung · Umkehrfunktion · Graph verschieben
(function(){
  "use strict";
  var P = {
    de: { st: ["√x verschoben", "Verschoben und gestreckt", "Gestreckt, gespiegelt & Gleichungen"], a: ["Funktionswert", "Definitionsbereich", "Nullstelle", "Wurzelgleichung", "Umkehrfunktion", "Graph verschieben"],
      q_wert: "Berechne den Funktionswert:", q_def: "Ab welchem x ist f definiert? (x ≥ ?)", q_nst: "Bestimme die Nullstelle von f.", q_gl: "Löse die Gleichung.", q_umk: "Für welches x gilt f(x) = {y}? (Das ist der Wert der Umkehrfunktion an der Stelle {y}.)", q_par: "Wie entsteht der Graph von f aus dem Graphen von y = √x?",
      re: "{n} nach rechts", li: "{n} nach links", ob: "{n} nach oben", un: "{n} nach unten", str: "mit Faktor {n} gestreckt", sp: "an der x-Achse gespiegelt", und: ", ",
      wurzel: "Unter der Wurzel darf nichts Negatives stehen", quadr: "Quadrieren", probe: "Probe",
      h_wert: "Erst den Wert unter der Wurzel, dann die Wurzel ziehen, dann mal a und + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "f(x) = 0 setzen, Wurzel allein stellen, quadrieren.", h_gl: "Wurzel allein stellen, beide Seiten quadrieren, Probe machen.", h_umk: "f(x) = y setzen und nach x auflösen.", h_par: "f(x) = a · √(x − d) + e: d → rechts/links, e → oben/unten, a → strecken (a < 0: spiegeln)." },
    en: { st: ["√x shifted", "Shifted and stretched", "Stretched, reflected & equations"], a: ["Function value", "Domain", "Zero", "Radical equation", "Inverse function", "Shifting the graph"],
      q_wert: "Calculate the function value:", q_def: "From which x is f defined? (x ≥ ?)", q_nst: "Find the zero of f.", q_gl: "Solve the equation.", q_umk: "For which x is f(x) = {y}? (This is the value of the inverse function at {y}.)", q_par: "How is the graph of f obtained from the graph of y = √x?",
      re: "{n} to the right", li: "{n} to the left", ob: "{n} up", un: "{n} down", str: "stretched by factor {n}", sp: "reflected in the x-axis", und: ", ",
      wurzel: "Nothing negative may be under the root", quadr: "Squaring", probe: "Check",
      h_wert: "First the value under the root, then the root, then times a and + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "Set f(x) = 0, isolate the root, square.", h_gl: "Isolate the root, square both sides, check.", h_umk: "Set f(x) = y and solve for x.", h_par: "f(x) = a · √(x − d) + e: d → right/left, e → up/down, a → stretch (a < 0: reflect)." },
    es: { st: ["√x desplazada", "Desplazada y estirada", "Estirada, reflejada y ecuaciones"], a: ["Valor de la función", "Dominio", "Cero", "Ecuación con raíz", "Función inversa", "Desplazar la gráfica"],
      q_wert: "Calcula el valor de la función:", q_def: "¿A partir de qué x está definida f? (x ≥ ?)", q_nst: "Halla el cero de f.", q_gl: "Resuelve la ecuación.", q_umk: "¿Para qué x se cumple f(x) = {y}? (Es el valor de la función inversa en {y}.)", q_par: "¿Cómo se obtiene la gráfica de f a partir de la de y = √x?",
      re: "{n} a la derecha", li: "{n} a la izquierda", ob: "{n} hacia arriba", un: "{n} hacia abajo", str: "estirada con factor {n}", sp: "reflejada en el eje x", und: ", ",
      wurzel: "Bajo la raíz no puede haber nada negativo", quadr: "Elevar al cuadrado", probe: "Comprobación",
      h_wert: "Primero el valor bajo la raíz, luego la raíz, luego por a y + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "Pon f(x) = 0, aísla la raíz y eleva al cuadrado.", h_gl: "Aísla la raíz, eleva ambos lados al cuadrado y comprueba.", h_umk: "Pon f(x) = y y despeja x.", h_par: "f(x) = a · √(x − d) + e: d → derecha/izquierda, e → arriba/abajo, a → estirar (a < 0: reflejar)." },
    zh: { st: ["平移的 √x", "平移并伸缩", "伸缩、翻折与方程"], a: ["函数值", "定义域", "零点", "根式方程", "反函数", "平移图像"],
      q_wert: "计算函数值：", q_def: "x 从多少开始 f 有定义？（x ≥ ?）", q_nst: "求 f 的零点。", q_gl: "解方程。", q_umk: "x 为多少时 f(x) = {y}？（这就是反函数在 {y} 处的值。）", q_par: "f 的图像是怎样由 y = √x 的图像得到的？",
      re: "向右 {n}", li: "向左 {n}", ob: "向上 {n}", un: "向下 {n}", str: "伸长为 {n} 倍", sp: "关于 x 轴翻折", und: "，",
      wurzel: "根号下不能是负数", quadr: "两边平方", probe: "检验",
      h_wert: "先算根号下的值，再开方，再乘 a 加 e。", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "令 f(x) = 0，把根式单独放一边，再平方。", h_gl: "把根式单独放一边，两边平方，再检验。", h_umk: "令 f(x) = y，解出 x。", h_par: "f(x) = a · √(x − d) + e：d → 左右，e → 上下，a → 伸缩（a < 0：翻折）。" },
    fr: { st: ["√x translatée", "Translatée et dilatée", "Dilatée, symétrique et équations"], a: ["Image", "Ensemble de définition", "Zéro", "Équation avec racine", "Fonction réciproque", "Déplacer la courbe"],
      q_wert: "Calcule l’image :", q_def: "À partir de quel x f est-elle définie ? (x ≥ ?)", q_nst: "Trouve le zéro de f.", q_gl: "Résous l’équation.", q_umk: "Pour quel x a-t-on f(x) = {y} ? (C’est la valeur de la réciproque en {y}.)", q_par: "Comment obtient-on la courbe de f à partir de celle de y = √x ?",
      re: "{n} vers la droite", li: "{n} vers la gauche", ob: "{n} vers le haut", un: "{n} vers le bas", str: "dilatée de facteur {n}", sp: "symétrique par rapport à l’axe des x", und: ", ",
      wurzel: "Sous la racine, rien de négatif", quadr: "Élever au carré", probe: "Vérification",
      h_wert: "D’abord la valeur sous la racine, puis la racine, puis fois a et + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "Pose f(x) = 0, isole la racine, élève au carré.", h_gl: "Isole la racine, élève au carré, vérifie.", h_umk: "Pose f(x) = y et résous en x.", h_par: "f(x) = a · √(x − d) + e : d → droite/gauche, e → haut/bas, a → dilater (a < 0 : symétrie)." },
    ru: { st: ["Сдвинутый √x", "Сдвиг и растяжение", "Растяжение, отражение и уравнения"], a: ["Значение функции", "Область определения", "Нуль", "Иррациональное уравнение", "Обратная функция", "Сдвиг графика"],
      q_wert: "Вычисли значение функции:", q_def: "С какого x функция f определена? (x ≥ ?)", q_nst: "Найди нуль функции f.", q_gl: "Реши уравнение.", q_umk: "При каком x f(x) = {y}? (Это значение обратной функции в точке {y}.)", q_par: "Как получить график f из графика y = √x?",
      re: "на {n} вправо", li: "на {n} влево", ob: "на {n} вверх", un: "на {n} вниз", str: "растянут в {n} раз", sp: "отражён относительно оси x", und: ", ",
      wurzel: "Под корнем не может быть отрицательного числа", quadr: "Возводим в квадрат", probe: "Проверка",
      h_wert: "Сначала значение под корнем, затем корень, затем умножить на a и прибавить e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "f(x) = 0, уединить корень, возвести в квадрат.", h_gl: "Уединить корень, возвести обе части в квадрат, сделать проверку.", h_umk: "Приравнять f(x) = y и найти x.", h_par: "f(x) = a · √(x − d) + e: d → вправо/влево, e → вверх/вниз, a → растяжение (a < 0: отражение)." },
    ar: { st: ["√x مُزاحة", "مُزاحة ومُمدّدة", "مُمدّدة ومنعكسة ومعادلات"], a: ["قيمة الدالة", "مجال التعريف", "الصفر", "معادلة جذرية", "الدالة العكسية", "إزاحة المنحنى"],
      q_wert: "احسب قيمة الدالة:", q_def: "ابتداءً من أي x تكون f معرّفة؟ (x ≥ ?)", q_nst: "أوجد صفر الدالة f.", q_gl: "حلّ المعادلة.", q_umk: "لأي x يكون f(x) = {y}؟ (هذه قيمة الدالة العكسية عند {y}.)", q_par: "كيف ينتج منحنى f من منحنى y = √x؟",
      re: "{n} إلى اليمين", li: "{n} إلى اليسار", ob: "{n} إلى الأعلى", un: "{n} إلى الأسفل", str: "مُمدّد بمعامل {n}", sp: "منعكس حول محور x", und: "، ",
      wurzel: "لا يجوز أن يكون تحت الجذر عدد سالب", quadr: "التربيع", probe: "التحقق",
      h_wert: "أولًا ما تحت الجذر ثم الجذر ثم الضرب في a وإضافة e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "ضع f(x) = 0 واعزل الجذر ثم ربّع.", h_gl: "اعزل الجذر وربّع الطرفين ثم تحقّق.", h_umk: "ضع f(x) = y وحلّ لإيجاد x.", h_par: "f(x) = a · √(x − d) + e: d → يمين/يسار، e → أعلى/أسفل، a → تمديد (a < 0: انعكاس)." },
    ja: { st: ["平行移動した √x", "平行移動と拡大", "拡大・対称移動・方程式"], a: ["関数の値", "定義域", "零点", "無理方程式", "逆関数", "グラフの移動"],
      q_wert: "関数の値を求めよう：", q_def: "x がいくつ以上で f は定義される？（x ≥ ?）", q_nst: "f の零点を求めよう。", q_gl: "方程式を解こう。", q_umk: "f(x) = {y} となる x は？（{y} における逆関数の値）", q_par: "f のグラフは y = √x のグラフをどう動かしたもの？",
      re: "右へ {n}", li: "左へ {n}", ob: "上へ {n}", un: "下へ {n}", str: "{n} 倍に拡大", sp: "x 軸について対称移動", und: "、",
      wurzel: "根号の中は負にならない", quadr: "2乗する", probe: "確かめ",
      h_wert: "根号の中→根号→a 倍→ + e の順。", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "f(x) = 0 にして根号を1つにし、2乗する。", h_gl: "根号を1つにして両辺を2乗し、確かめる。", h_umk: "f(x) = y として x について解く。", h_par: "f(x) = a · √(x − d) + e：d → 右・左、e → 上・下、a → 拡大（a < 0：対称移動）。" },
    pt: { st: ["√x deslocada", "Deslocada e esticada", "Esticada, refletida e equações"], a: ["Valor da função", "Domínio", "Zero", "Equação com raiz", "Função inversa", "Deslocar o gráfico"],
      q_wert: "Calcule o valor da função:", q_def: "A partir de qual x f está definida? (x ≥ ?)", q_nst: "Encontre o zero de f.", q_gl: "Resolva a equação.", q_umk: "Para qual x vale f(x) = {y}? (É o valor da função inversa em {y}.)", q_par: "Como o gráfico de f surge do gráfico de y = √x?",
      re: "{n} para a direita", li: "{n} para a esquerda", ob: "{n} para cima", un: "{n} para baixo", str: "esticado pelo fator {n}", sp: "refletido no eixo x", und: ", ",
      wurzel: "Debaixo da raiz não pode haver número negativo", quadr: "Elevar ao quadrado", probe: "Verificação",
      h_wert: "Primeiro o valor dentro da raiz, depois a raiz, depois vezes a e + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "Faça f(x) = 0, isole a raiz e eleve ao quadrado.", h_gl: "Isole a raiz, eleve os dois lados ao quadrado e verifique.", h_umk: "Faça f(x) = y e resolva para x.", h_par: "f(x) = a · √(x − d) + e: d → direita/esquerda, e → cima/baixo, a → esticar (a < 0: refletir)." },
    it: { st: ["√x traslata", "Traslata e dilatata", "Dilatata, simmetrica ed equazioni"], a: ["Valore della funzione", "Dominio", "Zero", "Equazione irrazionale", "Funzione inversa", "Spostare il grafico"],
      q_wert: "Calcola il valore della funzione:", q_def: "Da quale x è definita f? (x ≥ ?)", q_nst: "Trova lo zero di f.", q_gl: "Risolvi l’equazione.", q_umk: "Per quale x vale f(x) = {y}? (È il valore della funzione inversa in {y}.)", q_par: "Come si ottiene il grafico di f da quello di y = √x?",
      re: "{n} a destra", li: "{n} a sinistra", ob: "{n} in alto", un: "{n} in basso", str: "dilatato di fattore {n}", sp: "simmetrico rispetto all’asse x", und: ", ",
      wurzel: "Sotto la radice non può esserci un numero negativo", quadr: "Elevare al quadrato", probe: "Verifica",
      h_wert: "Prima il valore sotto la radice, poi la radice, poi per a e + e.", h_def: "x − d ≥ 0 → x ≥ d", h_nst: "Poni f(x) = 0, isola la radice, eleva al quadrato.", h_gl: "Isola la radice, eleva al quadrato entrambi i membri, verifica.", h_umk: "Poni f(x) = y e risolvi in x.", h_par: "f(x) = a · √(x − d) + e: d → destra/sinistra, e → alto/basso, a → dilatare (a < 0: simmetria)." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 1e6) / 1e6, l); }
  // Parameter a, d, e je Stufe so, dass Werte unter der Wurzel Quadratzahlen ergeben
  function par(st){ var a = st === 1 ? 1 : st === 2 ? wahl([1, 2, 3]) : wahl([2, 3, -1, -2, 0.5]), d = rnd(-5, 5), e = st === 1 && Math.random() < 0.5 ? 0 : rnd(-5, 5); return { a: a, d: d, e: e }; }
  function fH(p){ var s = (p.a === 1 ? "" : p.a === -1 ? "−" : z(p.a, "de").replace(".", ",") + " · ") + "√(" + (p.d === 0 ? "x" : "x " + (p.d > 0 ? "− " + p.d : "+ " + -p.d)) + ")"; if(p.e) s += p.e > 0 ? " + " + p.e : " − " + -p.e; return s.replace("√(x)", "√x"); }
  function besch(p){ var o = {}; for(var l in P){ var t = [], x = function(k, n){ return K.txt(P, k, { n: n }, l); }; if(p.a < 0) t.push(x("sp")); if(Math.abs(p.a) !== 1) t.push(x("str", K.zahl(Math.abs(p.a), l))); if(p.d) t.push(x(p.d > 0 ? "re" : "li", Math.abs(p.d))); if(p.e) t.push(x(p.e > 0 ? "ob" : "un", Math.abs(p.e))); o[l] = t.join(K.txt(P, "und", null, l)); } return o; }
  function gen(st, art){
    var p = par(st), A = { ein: "zahl", p: p };
    switch(art){
      case "wert": { var q = rnd(0, st === 1 ? 6 : 8); A.x = p.d + q * q; A.lsg = p.a * q + p.e; return A; }
      case "def": if(st === 3){ var k = wahl([2, 3, 4]), c = rnd(1, 12); A.k = k; A.c = c; A.lsg = Math.round(c / k * 1e6) / 1e6; if(!Number.isInteger(c / k)){ A.tol = 0.006; A.stellen = 2; } } else A.lsg = p.d; return A;
      case "nst": { var q2 = rnd(1, 4); p.a = st === 1 ? 1 : p.a > 0 ? p.a : -p.a; if(st === 3 && Math.random() < 0.5) p.a = -p.a; p.e = -p.a * q2; A.lsg = p.d + q2 * q2; return A; }
      case "gl": {
        if(st === 1){ var c1 = rnd(-5, 9), k1 = rnd(1, 6); A.g = "√(x " + (c1 < 0 ? "− " + -c1 : "+ " + c1) + ") = " + k1; A.lsg = k1 * k1 - c1; A.w = ["x " + (c1 < 0 ? "− " + -c1 : "+ " + c1) + " = " + k1 * k1]; return A; }
        if(st === 2){ var m = wahl([2, 3]), k2 = rnd(2, 7), c2 = rnd(1, 9); A.g = m + " · √x + " + c2 + " = " + (m * k2 + c2); A.lsg = k2 * k2; A.w = [m + " · √x = " + m * k2, "√x = " + k2]; return A; }
        var r0 = rnd(2, 6), b0 = rnd(1, 5); A.g = "√(x + " + (r0 * r0 - r0 - b0) + ") = x − " + b0; // √(x + c) = x − b mit Lösung x = r0 + b0
        var x0 = r0 + b0, c3 = (x0 - b0) * (x0 - b0) - x0; A.g = "√(x " + (c3 < 0 ? "− " + -c3 : "+ " + c3) + ") = x − " + b0; A.lsg = x0; A.w = ["x " + (c3 < 0 ? "− " + -c3 : "+ " + c3) + " = (x − " + b0 + ")²", "x² − " + (2 * b0 + 1) + "x + " + (b0 * b0 - c3) + " = 0"]; A.zwei = true; A.c3 = c3; A.b0 = b0; return A;
      }
      case "umk": { var q3 = rnd(0, 6); p.a = Math.abs(p.a) || 1; A.y = p.a * q3 + p.e; A.lsg = p.d + q3 * q3; return A; }
      default: A.ein = "wahl"; var F = [p, { a: p.a, d: -p.d, e: p.e }, { a: p.a, d: p.e, e: p.d }, { a: -p.a, d: p.d, e: -p.e }];
        if(!p.d && !p.e){ p.d = rnd(1, 4); F = [p, { a: p.a, d: -p.d, e: 0 }, { a: p.a, d: 0, e: p.d }, { a: p.a, d: 0, e: -p.d }]; }
        var S = [], W = []; F.forEach(function(f){ var b = besch(f); if(S.indexOf(b.de) < 0 && b.de){ S.push(b.de); W.push(b); } });
        var ok = W[0]; W.sort(function(){ return Math.random() - 0.5; }); A.wahl = W; A.lsg = String(W.indexOf(ok)); return A;
    }
  }
  function gross(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  function frage(A, l){
    var p = A.p;
    switch(A.art){
      case "wert": return "<p>" + E(T("q_wert", null, l)) + "</p>" + gross("f(x) = " + fH(p) + " &nbsp; f(" + z(A.x, l) + ") = ?");
      case "def": return "<p>" + E(T("q_def", null, l)) + "</p>" + gross("f(x) = " + (A.k ? "√(" + A.k + "x − " + A.c + ")" : fH(p))) + (A.tol ? '<p class="mk-tipp">' + E(T("runden2", null, l)) + "</p>" : "");
      case "nst": return "<p>" + E(T("q_nst", null, l)) + "</p>" + gross("f(x) = " + fH(p));
      case "gl": return "<p>" + E(T("q_gl", null, l)) + "</p>" + gross(A.g);
      case "umk": return "<p>" + E(T("q_umk", { y: z(A.y, l) }, l)) + "</p>" + gross("f(x) = " + fH(p));
      default: return "<p>" + E(T("q_par", null, l)) + "</p>" + gross("f(x) = " + fH(p));
    }
  }
  function weg(A, l){
    var Z = K.zeile, p = A.p, aT = p.a === 1 ? "" : z(p.a, l) + " · ", eT = p.e ? (p.e > 0 ? " + " + p.e : " − " + -p.e) : "";
    switch(A.art){
      case "wert": { var q = Math.sqrt(A.x - p.d); return Z("f(" + z(A.x, l) + ")", aT + "√(" + z(A.x, l) + (p.d ? (p.d > 0 ? " − " + p.d : " + " + -p.d) : "") + ")" + eT + " = " + aT + "√" + z(A.x - p.d, l) + eT + " = " + aT + q + eT + " = <b>" + z(A.lsg, l) + "</b>"); }
      case "def": return Z(T("wurzel", null, l), (A.k ? A.k + "x − " + A.c + " ≥ 0 ⇒ x ≥ " + A.c + "/" + A.k : "x " + (p.d > 0 ? "− " + p.d : "+ " + -p.d) + " ≥ 0 ⇒ x ≥ " + p.d) + " ⇒ <b>" + z(A.lsg, l) + "</b>");
      case "nst": { var r2 = -p.e / p.a; return Z("f(x) = 0", aT + "√(x" + (p.d ? (p.d > 0 ? " − " + p.d : " + " + -p.d) : "") + ") = " + z(-p.e, l)) + Z("", "√(…) = " + z(r2, l) + " ⇒ x " + (p.d ? (p.d > 0 ? "− " + p.d : "+ " + -p.d) : "") + " = " + z(r2 * r2, l)) + (r2 < 0 ? Z(T("probe", null, l), "√ ≥ 0") : "") + Z("", "<b>x = " + z(A.lsg, l) + "</b>"); }
      case "gl": return A.w.map(function(w, i){ return Z(i === A.w.length - 1 || !A.zwei ? (i ? "" : T("quadr", null, l)) : T("quadr", null, l), w); }).join("") + (A.zwei ? Z(T("probe", null, l), "√(" + (A.lsg + A.c3) + ") = " + Math.sqrt(A.lsg + A.c3) + " = " + A.lsg + " − " + A.b0 + " ✓") : "") + Z("", "<b>x = " + z(A.lsg, l) + "</b>");
      case "umk": { var q3 = (A.y - p.e) / p.a; return Z("f(x) = " + z(A.y, l), aT + "√(…)" + eT + " = " + z(A.y, l) + " ⇒ √(…) = " + z(q3, l)) + Z("", "x = " + z(q3 * q3, l) + (p.d ? (p.d > 0 ? " + " + p.d : " − " + -p.d) : "") + " = <b>" + z(A.lsg, l) + "</b>"); }
      default: return Z("a = " + z(p.a, l) + ", d = " + p.d + ", e = " + p.e, "<b>" + E(K.L(A.wahl[+A.lsg], l)) + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ wert: "h_wert", def: "h_def", nst: "h_nst", gl: "h_gl", umk: "h_umk", par: "h_par" }[A.art], null, l)]; }
  K.einfach({ id: "wuK", typ: "math.wurzelfunktion.mix", alt: ["math.wurzelfunktion"], topics: ["wurzelfunktion"], P: P, arten: ["wert", "def", "nst", "gl", "umk", "par"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
