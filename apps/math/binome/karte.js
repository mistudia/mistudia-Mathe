// binome/karte.js – 20.12.2026: Binomische Formeln in der Aufgaben-Karte (MS_KARTE.einfach, vor <main>).
// Stufen: 1 Zahlen & x · 2 Faktoren vor x · 3 zwei Variablen & Brüche
// Arten:  Mittelglied · Quadratglied · Faktorisieren · Kopfrechnen · 3. Formel · Quadratische Ergänzung
// Das Ausmultiplizieren mit Pfeilen bleibt als „Klassische Übung“ (das bisherige <main>).
(function(){
  "use strict";
  var P = {
    de: { st: ["Zahlen & x", "Faktoren vor x", "Zwei Variablen & Brüche"], a: ["Mittelglied", "Quadratglied", "Faktorisieren", "Kopfrechnen", "3. Formel", "Quadratische Ergänzung"],
      q_mitte: "Multipliziere aus. Welche Zahl steht vor {v} im Ergebnis?", q_quad: "Multipliziere aus. Welche Zahl steht ohne Variable im Ergebnis (mit Vorzeichen)?", q_fakt: "Ergänze die Lücke, damit die Gleichung stimmt:", q_kopf: "Rechne geschickt mit einer binomischen Formel:", q_dritte: "Rechne geschickt mit der 3. binomischen Formel:", q_erg: "Welche Zahl muss in die Lücke, damit ein vollständiges Quadrat entsteht?",
      formel: "Formel", einsetzen: "einsetzen", ergebnis: "Ergebnis", h_mitte: "Das Mittelglied ist 2 · a · b (bei der 2. Formel mit Minus).", h_quad: "Das letzte Glied ist b² – immer positiv.", h_fakt: "Vergleiche mit a² ± 2ab + b²: Erst a und b finden, dann 2ab prüfen.", h_kopf: "Zerlege die Zahl in eine runde Zahl ± Rest, z. B. 52 = 50 + 2.", h_dritte: "Schreibe beide Zahlen als Mitte ± Abstand: (m + d)(m − d) = m² − d².", h_erg: "Bei x² + px fehlt (p : 2)²." },
    en: { st: ["Numbers & x", "Coefficients of x", "Two variables & fractions"], a: ["Middle term", "Square term", "Factorising", "Mental maths", "3rd identity", "Completing the square"],
      q_mitte: "Expand. Which number is in front of {v} in the result?", q_quad: "Expand. What is the constant term of the result (with its sign)?", q_fakt: "Fill in the gap so that the equation is true:", q_kopf: "Calculate cleverly with a binomial identity:", q_dritte: "Calculate cleverly with the 3rd binomial identity:", q_erg: "Which number completes the square?",
      formel: "identity", einsetzen: "substitute", ergebnis: "result", h_mitte: "The middle term is 2 · a · b (with a minus in the 2nd identity).", h_quad: "The last term is b² – always positive.", h_fakt: "Compare with a² ± 2ab + b²: find a and b first, then check 2ab.", h_kopf: "Split the number into a round number ± rest, e.g. 52 = 50 + 2.", h_dritte: "Write both numbers as middle ± distance: (m + d)(m − d) = m² − d².", h_erg: "For x² + px you need (p ÷ 2)²." },
    es: { st: ["Números y x", "Coeficientes de x", "Dos variables y fracciones"], a: ["Término central", "Término al cuadrado", "Factorizar", "Cálculo mental", "3.ª fórmula", "Completar el cuadrado"],
      q_mitte: "Desarrolla. ¿Qué número va delante de {v} en el resultado?", q_quad: "Desarrolla. ¿Cuál es el término independiente del resultado (con signo)?", q_fakt: "Completa el hueco para que la igualdad sea cierta:", q_kopf: "Calcula de forma ingeniosa con un producto notable:", q_dritte: "Calcula de forma ingeniosa con la 3.ª fórmula:", q_erg: "¿Qué número completa el cuadrado?",
      formel: "fórmula", einsetzen: "sustituir", ergebnis: "resultado", h_mitte: "El término central es 2 · a · b (con menos en la 2.ª fórmula).", h_quad: "El último término es b², siempre positivo.", h_fakt: "Compara con a² ± 2ab + b²: halla a y b y comprueba 2ab.", h_kopf: "Descompón el número en uno redondo ± resto, p. ej. 52 = 50 + 2.", h_dritte: "Escribe ambos números como centro ± distancia: (m + d)(m − d) = m² − d².", h_erg: "En x² + px falta (p : 2)²." },
    zh: { st: ["数字与 x", "x 的系数", "两个字母与分数"], a: ["中间项", "平方项", "因式分解", "巧算", "平方差公式", "配方"],
      q_mitte: "展开。结果中 {v} 前面的数是多少？", q_quad: "展开。结果中的常数项是多少（带符号）？", q_fakt: "填空，使等式成立：", q_kopf: "用乘法公式巧算：", q_dritte: "用平方差公式巧算：", q_erg: "填什么数能配成完全平方？",
      formel: "公式", einsetzen: "代入", ergebnis: "结果", h_mitte: "中间项是 2 · a · b（完全平方差公式中为减号）。", h_quad: "最后一项是 b²，总是正的。", h_fakt: "与 a² ± 2ab + b² 比较：先找 a 和 b，再检验 2ab。", h_kopf: "把数拆成整数 ± 余数，例如 52 = 50 + 2。", h_dritte: "把两数写成 中间数 ± 距离：(m + d)(m − d) = m² − d²。", h_erg: "x² + px 需要补 (p ÷ 2)²。" },
    fr: { st: ["Nombres et x", "Coefficients devant x", "Deux variables et fractions"], a: ["Terme du milieu", "Terme au carré", "Factoriser", "Calcul mental", "3ᵉ identité", "Compléter le carré"],
      q_mitte: "Développe. Quel nombre se trouve devant {v} dans le résultat ?", q_quad: "Développe. Quel est le terme constant du résultat (avec son signe) ?", q_fakt: "Complète pour que l’égalité soit vraie :", q_kopf: "Calcule astucieusement avec une identité remarquable :", q_dritte: "Calcule astucieusement avec la 3ᵉ identité :", q_erg: "Quel nombre complète le carré ?",
      formel: "identité", einsetzen: "remplacer", ergebnis: "résultat", h_mitte: "Le terme du milieu vaut 2 · a · b (avec un moins dans la 2ᵉ identité).", h_quad: "Le dernier terme est b², toujours positif.", h_fakt: "Compare avec a² ± 2ab + b² : trouve a et b, puis vérifie 2ab.", h_kopf: "Décompose le nombre en un nombre rond ± reste, p. ex. 52 = 50 + 2.", h_dritte: "Écris les deux nombres comme milieu ± écart : (m + d)(m − d) = m² − d².", h_erg: "Pour x² + px, il manque (p : 2)²." },
    ru: { st: ["Числа и x", "Коэффициенты при x", "Две переменные и дроби"], a: ["Средний член", "Квадрат второго", "Разложение", "Устный счёт", "Разность квадратов", "Выделение квадрата"],
      q_mitte: "Раскрой скобки. Какое число стоит перед {v} в результате?", q_quad: "Раскрой скобки. Каков свободный член результата (со знаком)?", q_fakt: "Заполни пропуск, чтобы равенство было верным:", q_kopf: "Посчитай удобно с помощью формулы сокращённого умножения:", q_dritte: "Посчитай удобно по формуле разности квадратов:", q_erg: "Какое число дополнит до полного квадрата?",
      formel: "формула", einsetzen: "подставляем", ergebnis: "результат", h_mitte: "Средний член равен 2 · a · b (во 2-й формуле со знаком минус).", h_quad: "Последний член — b², он всегда положителен.", h_fakt: "Сравни с a² ± 2ab + b²: найди a и b, проверь 2ab.", h_kopf: "Разложи число: круглое ± остаток, например 52 = 50 + 2.", h_dritte: "Запиши оба числа как середина ± отклонение: (m + d)(m − d) = m² − d².", h_erg: "Для x² + px не хватает (p : 2)²." },
    ar: { st: ["أعداد وx", "معاملات x", "متغيران وكسور"], a: ["الحد الأوسط", "حد المربع", "التحليل", "الحساب الذهني", "الصيغة الثالثة", "إكمال المربع"],
      q_mitte: "انشر. ما العدد الذي يسبق {v} في الناتج؟", q_quad: "انشر. ما الحد الثابت في الناتج (مع إشارته)؟", q_fakt: "أكمل الفراغ لتصبح المساواة صحيحة:", q_kopf: "احسب بذكاء باستخدام متطابقة شهيرة:", q_dritte: "احسب بذكاء باستخدام الصيغة الثالثة:", q_erg: "ما العدد الذي يكمل المربع؟",
      formel: "الصيغة", einsetzen: "التعويض", ergebnis: "الناتج", h_mitte: "الحد الأوسط هو 2 · a · b (بإشارة ناقص في الصيغة الثانية).", h_quad: "الحد الأخير هو b² وهو موجب دائمًا.", h_fakt: "قارن مع a² ± 2ab + b²: أوجد a وb ثم تحقق من 2ab.", h_kopf: "جزّئ العدد إلى عدد مدوّر ± باقٍ، مثل 52 = 50 + 2.", h_dritte: "اكتب العددين على صورة الوسط ± المسافة: (m + d)(m − d) = m² − d².", h_erg: "في x² + px ينقص (p ÷ 2)²." },
    ja: { st: ["数と x", "x の係数", "2 つの文字と分数"], a: ["真ん中の項", "2 乗の項", "因数分解", "くふうした計算", "和と差の積", "平方完成"],
      q_mitte: "展開しよう。答えの {v} の係数は？", q_quad: "展開しよう。答えの定数項は？（符号もつけて）", q_fakt: "等式が成り立つように空らんをうめよう：", q_kopf: "乗法公式を使ってくふうして計算しよう：", q_dritte: "和と差の積の公式でくふうして計算しよう：", q_erg: "どんな数を入れると平方の形になる？",
      formel: "公式", einsetzen: "代入", ergebnis: "答え", h_mitte: "真ん中の項は 2 · a · b（差の平方ではマイナス）。", h_quad: "最後の項は b²、いつも正。", h_fakt: "a² ± 2ab + b² とくらべて、a と b を見つけてから 2ab を確かめよう。", h_kopf: "きりのいい数 ± のこりに分けよう。例：52 = 50 + 2。", h_dritte: "2 つの数を 真ん中 ± 差 で表す：(m + d)(m − d) = m² − d²。", h_erg: "x² + px には (p ÷ 2)² をたす。" },
    pt: { st: ["Números e x", "Coeficientes de x", "Duas variáveis e frações"], a: ["Termo do meio", "Termo ao quadrado", "Fatorar", "Cálculo mental", "3.º produto notável", "Completar quadrado"],
      q_mitte: "Desenvolva. Que número fica na frente de {v} no resultado?", q_quad: "Desenvolva. Qual é o termo independente do resultado (com sinal)?", q_fakt: "Complete a lacuna para a igualdade ficar certa:", q_kopf: "Calcule de jeito esperto com um produto notável:", q_dritte: "Calcule de jeito esperto com o 3.º produto notável:", q_erg: "Que número completa o quadrado?",
      formel: "fórmula", einsetzen: "substituir", ergebnis: "resultado", h_mitte: "O termo do meio é 2 · a · b (com menos no 2.º produto notável).", h_quad: "O último termo é b², sempre positivo.", h_fakt: "Compare com a² ± 2ab + b²: ache a e b e confira 2ab.", h_kopf: "Divida o número em um número redondo ± resto, por ex. 52 = 50 + 2.", h_dritte: "Escreva os dois números como meio ± distância: (m + d)(m − d) = m² − d².", h_erg: "Em x² + px falta (p : 2)²." },
    it: { st: ["Numeri e x", "Coefficienti di x", "Due variabili e frazioni"], a: ["Termine centrale", "Termine al quadrato", "Scomporre", "Calcolo mentale", "3ª formula", "Completamento del quadrato"],
      q_mitte: "Sviluppa. Quale numero c’è davanti a {v} nel risultato?", q_quad: "Sviluppa. Qual è il termine noto del risultato (con il segno)?", q_fakt: "Completa in modo che l’uguaglianza sia vera:", q_kopf: "Calcola in modo furbo con un prodotto notevole:", q_dritte: "Calcola in modo furbo con la 3ª formula:", q_erg: "Quale numero completa il quadrato?",
      formel: "formula", einsetzen: "sostituire", ergebnis: "risultato", h_mitte: "Il termine centrale è 2 · a · b (con il meno nella 2ª formula).", h_quad: "L’ultimo termine è b², sempre positivo.", h_fakt: "Confronta con a² ± 2ab + b²: trova a e b, poi controlla 2ab.", h_kopf: "Scomponi il numero in un numero tondo ± resto, ad es. 52 = 50 + 2.", h_dritte: "Scrivi i due numeri come centro ± distanza: (m + d)(m − d) = m² − d².", h_erg: "Per x² + px manca (p : 2)²." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 1e6) / 1e6, l); }
  function br(x){ for(var n = 1; n <= 16; n++){ var c = Math.round(x * n); if(Math.abs(c / n - x) < 1e-9) return n === 1 ? String(c) : c + "/" + n; } return String(x); }
  // Glied a·v (v = "", "x", "y"), Koeffizient k
  function gl(k, v, l){ if(!v) return Number.isInteger(k) ? z(k, l) : br(k); return (k === 1 ? "" : k === -1 ? "−" : (Number.isInteger(k) ? z(k, l) : br(k))) + v; }
  function g(s){ return '<p><span class="mk-ausdr" dir="ltr"><span>' + s + "</span></span></p>"; }
  // Binom (a·v1 ± b·v2): st 1: a = 1, v1 = x, v2 = "" · st 2: a ∈ 2..5 · st 3: zwei Variablen oder Bruch
  function binom(st){
    var B = { typ: wahl(["plus", "minus", "dritte"]) };
    if(st === 1){ B.a = 1; B.v1 = "x"; B.b = rnd(1, 9); B.v2 = ""; }
    else if(st === 2){ B.a = rnd(2, 5); B.v1 = "x"; B.b = rnd(1, 7); B.v2 = ""; }
    else if(Math.random() < 0.5){ B.a = rnd(1, 4); B.v1 = "x"; B.b = rnd(2, 5); B.v2 = "y"; }
    else { B.a = 1; B.v1 = "x"; B.b = wahl([0.5, 1.5, 2.5, 0.2, 0.25]); B.v2 = ""; }
    return B;
  }
  function bText(B, l){
    var a = gl(B.a, B.v1, l), b = B.v2 ? gl(B.b, B.v2, l) : (Number.isInteger(B.b) ? z(B.b, l) : br(B.b));
    return B.typ === "plus" ? "(" + a + " + " + b + ")²" : B.typ === "minus" ? "(" + a + " − " + b + ")²" : "(" + a + " + " + b + ") · (" + a + " − " + b + ")";
  }
  function gen(st, art){
    var A = { ein: "zahl" }, B;
    switch(art){
      case "mitte": B = binom(st); if(B.typ === "dritte") B.typ = wahl(["plus", "minus"]); A.B = B; A.lsg = (B.typ === "plus" ? 2 : -2) * B.a * B.b; A.v = B.v2 ? B.v1 + B.v2 : B.v1; return A;
      case "quad": B = binom(st); A.B = B; A.lsg = (B.typ === "dritte" ? -1 : 1) * B.b * B.b; A.v = B.v2 ? B.v2 + "²" : ""; return A;
      case "fakt": { B = binom(st); if(B.typ === "dritte") B.typ = "plus"; if(!Number.isInteger(B.b)) B.b = rnd(2, 9); A.B = B;
        var a2 = B.a * B.a, m = 2 * B.a * B.b, b2 = B.b * B.b, s = B.typ === "plus" ? " + " : " − ", v2 = B.v2 ? B.v2 : "";
        A.links = gl(a2, B.v1 + "²", l0()) + s + gl(m, B.v1 + v2, l0()) + " + " + (v2 ? gl(b2, v2 + "²", l0()) : String(b2));
        A.rechts = "(" + gl(B.a, B.v1, l0()) + s + "□" + v2 + ")²"; A.lsg = B.b; return A; }
      case "kopf": { var m0 = st === 1 ? wahl([20, 30, 40, 50]) : st === 2 ? wahl([60, 70, 80, 90, 100]) : wahl([100, 200, 300, 1000]), d = rnd(1, st === 3 ? 9 : 4), plus = Math.random() < 0.5;
        A.n = plus ? m0 + d : m0 - d; A.m = m0; A.d = d; A.plus = plus; A.lsg = A.n * A.n; return A; }
      case "dritte": { var m1 = st === 1 ? wahl([20, 30, 40, 50]) : st === 2 ? wahl([60, 70, 80, 90, 100]) : wahl([100, 200, 500]), d1 = rnd(1, st === 3 ? 9 : 5); A.m = m1; A.d = d1; A.lsg = m1 * m1 - d1 * d1; return A; }
      default: { var p = st === 1 ? 2 * rnd(1, 9) : st === 2 ? 2 * rnd(-12, 12) || 8 : rnd(1, 9) * (Math.random() < 0.5 ? 1 : -1); if(st === 3 && p % 2 === 0) p++; A.p = p; A.lsg = (p / 2) * (p / 2); return A; }
    }
  }
  function l0(){ return K.sprache(); }
  function frage(A, l){
    switch(A.art){
      case "mitte": return "<p>" + E(T("q_mitte", { v: A.v }, l)) + "</p>" + g(bText(A.B, l));
      case "quad": return "<p>" + E(A.v ? T("q_mitte", { v: A.v }, l) : T("q_quad", null, l)) + "</p>" + g(bText(A.B, l));
      case "fakt": return "<p>" + E(T("q_fakt", null, l)) + "</p>" + g(A.links + " = " + A.rechts);
      case "kopf": return "<p>" + E(T("q_kopf", null, l)) + "</p>" + g(A.n + "²");
      case "dritte": return "<p>" + E(T("q_dritte", null, l)) + "</p>" + g((A.m + A.d) + " · " + (A.m - A.d));
      default: return "<p>" + E(T("q_erg", null, l)) + "</p>" + g("x² " + (A.p < 0 ? "− " + z(-A.p, l) : "+ " + z(A.p, l)) + "x + □ = (x " + (A.p < 0 ? "− " : "+ ") + br(Math.abs(A.p) / 2) + ")²");
    }
  }
  function weg(A, l){
    var Z = K.zeile, B = A.B, F = { plus: "(a + b)² = a² + 2ab + b²", minus: "(a − b)² = a² − 2ab + b²", dritte: "(a + b)(a − b) = a² − b²" };
    switch(A.art){
      case "mitte": return Z(T("formel", null, l), F[B.typ]) + Z("2ab", (B.typ === "minus" ? "−" : "") + "2 · " + gl(B.a, B.v1, l) + " · " + (B.v2 ? gl(B.b, B.v2, l) : br(B.b)) + " = <b>" + br(A.lsg).replace("-", "−") + "</b>" + A.v);
      case "quad": return Z(T("formel", null, l), F[B.typ]) + Z(B.typ === "dritte" ? "−b²" : "b²", (B.typ === "dritte" ? "−" : "") + "(" + (B.v2 ? gl(B.b, B.v2, l) : br(B.b)) + ")² = <b>" + br(A.lsg).replace("-", "−") + "</b>" + A.v);
      case "fakt": return Z(T("formel", null, l), F[B.typ]) + Z("b²", z(B.b * B.b, l) + " ⇒ b = <b>" + z(B.b, l) + "</b>") + Z("2ab", "2 · " + gl(B.a, B.v1, l) + " · " + z(B.b, l) + " = " + gl(2 * B.a * B.b, B.v1 + (B.v2 || ""), l) + " ✓");
      case "kopf": return Z(T("formel", null, l), F[A.plus ? "plus" : "minus"]) + Z(T("einsetzen", null, l), "(" + A.m + (A.plus ? " + " : " − ") + A.d + ")² = " + A.m * A.m + (A.plus ? " + " : " − ") + 2 * A.m * A.d + " + " + A.d * A.d) + Z(T("ergebnis", null, l), "<b>" + z(A.lsg, l) + "</b>");
      case "dritte": return Z(T("formel", null, l), F.dritte) + Z(T("einsetzen", null, l), "(" + A.m + " + " + A.d + ")(" + A.m + " − " + A.d + ") = " + A.m * A.m + " − " + A.d * A.d) + Z(T("ergebnis", null, l), "<b>" + z(A.lsg, l) + "</b>");
      default: return Z("(p : 2)²", "(" + z(A.p, l) + " : 2)² = <b>" + br(A.lsg) + "</b>" + (Number.isInteger(A.lsg) ? "" : " = " + z(A.lsg, l)));
    }
  }
  function hinweise(A, l){ return [T({ mitte: "h_mitte", quad: "h_quad", fakt: "h_fakt", kopf: "h_kopf", dritte: "h_dritte", erg: "h_erg" }[A.art], null, l)]; }
  K.einfach({ id: "bnK", vor: "main", verstecke: "main, header > .toolbar", typ: "math.binome.mix", alt: ["math.binome"], topics: ["terme"], P: P, arten: ["mitte", "quad", "fakt", "kopf", "dritte", "erg"], gen: gen, frage: frage, weg: weg, hinweise: hinweise,
    antwortText: function(A, l){ return br(A.lsg).replace("-", "−") + (Number.isInteger(A.lsg) ? "" : " = " + z(A.lsg, l)); } });
})();
