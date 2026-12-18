// vektoren/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Zwei eigene Vektoren (2D oder 3D) → a + b, Skalarprodukt a · b und Länge |a| selbst berechnen → prüfen → Lösungsweg komponentenweise.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib zwei Vektoren mit 2 oder 3 Komponenten ein, z. B. (1|2|3) oder 1, 2, 3. Vektor-Antworten genauso schreiben. Die Länge auf 2 Nachkommastellen.", a: "Vektor a =", b: "Vektor b =", fehl: "Bitte zwei Vektoren mit gleich vielen Komponenten (2 oder 3) eingeben, z. B. (1|2|3).", fv: "Bitte einen Vektor wie (4|1|2) eingeben – so viele Komponenten wie a und b.", sum: "a + b =", sk: "Skalarprodukt a · b =", la: "Länge |a| =", ger: "(gerundet)", w1: "Summe: Komponente für Komponente addieren:", w2: "Skalarprodukt: Komponenten malnehmen und addieren:", w3: "Länge: Wurzel aus der Summe der Quadrate:", ortho: "Das Skalarprodukt ist 0 – a und b stehen senkrecht aufeinander." },
    en: { hilfe: "Type two vectors with 2 or 3 components, e.g. (1|2|3) or 1, 2, 3. Write vector answers the same way. Length to 2 decimal places.", a: "Vector a =", b: "Vector b =", fehl: "Please type two vectors with the same number of components (2 or 3), e.g. (1|2|3).", fv: "Please type a vector like (4|1|2) – as many components as a and b.", sum: "a + b =", sk: "Dot product a · b =", la: "Length |a| =", ger: "(rounded)", w1: "Sum: add component by component:", w2: "Dot product: multiply the components and add:", w3: "Length: square root of the sum of squares:", ortho: "The dot product is 0 – a and b are perpendicular." },
    es: { hilfe: "Escribe dos vectores de 2 o 3 componentes, p. ej. (1|2|3) o 1, 2, 3. Las respuestas vectoriales igual. La longitud con 2 decimales.", a: "Vector a =", b: "Vector b =", fehl: "Escribe dos vectores con el mismo número de componentes (2 o 3), p. ej. (1|2|3).", fv: "Escribe un vector como (4|1|2), con tantas componentes como a y b.", sum: "a + b =", sk: "Producto escalar a · b =", la: "Módulo |a| =", ger: "(redondeado)", w1: "Suma: componente a componente:", w2: "Producto escalar: multiplicar las componentes y sumar:", w3: "Módulo: raíz de la suma de los cuadrados:", ortho: "El producto escalar es 0: a y b son perpendiculares." },
    zh: { hilfe: "输入两个有 2 或 3 个分量的向量，例如 (1|2|3) 或 1, 2, 3。向量答案也这样写。长度保留两位小数。", a: "向量 a =", b: "向量 b =", fehl: "请输入两个分量个数相同（2 或 3）的向量，例如 (1|2|3)。", fv: "请输入像 (4|1|2) 这样的向量，分量个数与 a、b 相同。", sum: "a + b =", sk: "数量积 a · b =", la: "长度 |a| =", ger: "（约等于）", w1: "和：对应分量相加：", w2: "数量积：对应分量相乘再相加：", w3: "长度：各分量平方和的平方根：", ortho: "数量积为 0——a 与 b 互相垂直。" },
    fr: { hilfe: "Tape deux vecteurs à 2 ou 3 coordonnées, p. ex. (1|2|3) ou 1, 2, 3. Écris les réponses vectorielles de la même façon. La norme à 2 décimales.", a: "Vecteur a =", b: "Vecteur b =", fehl: "Tape deux vecteurs avec le même nombre de coordonnées (2 ou 3), p. ex. (1|2|3).", fv: "Tape un vecteur comme (4|1|2) – autant de coordonnées que a et b.", sum: "a + b =", sk: "Produit scalaire a · b =", la: "Norme |a| =", ger: "(arrondi)", w1: "Somme : coordonnée par coordonnée :", w2: "Produit scalaire : multiplier les coordonnées et additionner :", w3: "Norme : racine de la somme des carrés :", ortho: "Le produit scalaire vaut 0 – a et b sont orthogonaux." },
    ru: { hilfe: "Введи два вектора с 2 или 3 координатами, напр. (1|2|3) или 1, 2, 3. Векторные ответы — так же. Длину — до 2 знаков.", a: "Вектор a =", b: "Вектор b =", fehl: "Введи два вектора с одинаковым числом координат (2 или 3), напр. (1|2|3).", fv: "Введи вектор вида (4|1|2) — столько же координат, как у a и b.", sum: "a + b =", sk: "Скалярное произведение a · b =", la: "Длина |a| =", ger: "(округлено)", w1: "Сумма: складываем по координатам:", w2: "Скалярное произведение: перемножаем координаты и складываем:", w3: "Длина: корень из суммы квадратов:", ortho: "Скалярное произведение равно 0 — векторы a и b перпендикулярны." },
    ar: { hilfe: "اكتب متجهين لكل منهما 2 أو 3 مركبات، مثل (1|2|3) أو 1, 2, 3. واكتب إجابات المتجهات بالطريقة نفسها. الطول إلى منزلتين.", a: "المتجه a =", b: "المتجه b =", fehl: "اكتب متجهين بعدد المركبات نفسه (2 أو 3)، مثل (1|2|3).", fv: "اكتب متجهًا مثل (4|1|2) – بعدد مركبات a و b.", sum: "a + b =", sk: "الجداء القياسي a · b =", la: "الطول |a| =", ger: "(مقرّب)", w1: "المجموع: نجمع مركبة بمركبة:", w2: "الجداء القياسي: نضرب المركبات ثم نجمع:", w3: "الطول: جذر مجموع المربعات:", ortho: "الجداء القياسي يساوي 0 – a و b متعامدان." },
    ja: { hilfe: "成分が2つか3つのベクトルを2つ入力してください（例：(1|2|3)、1, 2, 3）。ベクトルの答えも同じ書き方で。大きさは小数第2位まで。", a: "ベクトル a =", b: "ベクトル b =", fehl: "成分の数が同じ（2か3）ベクトルを2つ入力してください。例：(1|2|3)", fv: "(4|1|2) のようにベクトルを入力してください（a、b と同じ成分数）。", sum: "a + b =", sk: "内積 a · b =", la: "大きさ |a| =", ger: "（四捨五入）", w1: "和：成分ごとにたす：", w2: "内積：成分どうしをかけてたす：", w3: "大きさ：成分の2乗の和の平方根：", ortho: "内積が 0 なので、a と b は垂直です。" },
    pt: { hilfe: "Digite dois vetores com 2 ou 3 componentes, ex. (1|2|3) ou 1, 2, 3. Escreva as respostas vetoriais do mesmo jeito. O módulo com 2 casas.", a: "Vetor a =", b: "Vetor b =", fehl: "Digite dois vetores com o mesmo número de componentes (2 ou 3), ex. (1|2|3).", fv: "Digite um vetor como (4|1|2) – tantas componentes quanto a e b.", sum: "a + b =", sk: "Produto escalar a · b =", la: "Módulo |a| =", ger: "(arredondado)", w1: "Soma: componente a componente:", w2: "Produto escalar: multiplicar as componentes e somar:", w3: "Módulo: raiz da soma dos quadrados:", ortho: "O produto escalar é 0 – a e b são perpendiculares." },
    it: { hilfe: "Scrivi due vettori con 2 o 3 componenti, es. (1|2|3) o 1, 2, 3. Scrivi allo stesso modo le risposte vettoriali. Il modulo con 2 decimali.", a: "Vettore a =", b: "Vettore b =", fehl: "Scrivi due vettori con lo stesso numero di componenti (2 o 3), es. (1|2|3).", fv: "Scrivi un vettore come (4|1|2) – con tante componenti quante a e b.", sum: "a + b =", sk: "Prodotto scalare a · b =", la: "Modulo |a| =", ger: "(arrotondato)", w1: "Somma: componente per componente:", w2: "Prodotto scalare: moltiplicare le componenti e sommare:", w3: "Modulo: radice della somma dei quadrati:", ortho: "Il prodotto scalare è 0 – a e b sono perpendicolari." }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  // „(1|2|3)“, „1, 2, 3“, „1;2;3“, „(1 2 3)“ → Zahlen; Dezimalkomma nur ohne Leerzeichen danach (1,5)
  function liesV(s){
    var x = String(s).trim().replace(/^[a-zA-Z→⃗ ]*=\s*/, "").replace(/^[\(\[]\s*|\s*[\)\]]$/g, "");
    var teile = x.split(/\s*[|;]\s*|,\s+|\s+/).filter(Boolean);
    if(teile.length === 1 && /,/.test(teile[0]) && !/\d,\d+$/.test(teile[0])) teile = teile[0].split(",");
    if(teile.length === 1 && /^-?\d+,\d+(,-?\d+)+$/.test(teile[0])) teile = teile[0].split(",");
    var v = teile.map(L); return v.length >= 2 && v.length <= 3 && v.every(isFinite) ? v : null;
  }
  function vt(v){ return "(" + v.map(Z).join(" | ") + ")"; }
  function k(x){ return x < 0 ? "(" + Z(x) + ")" : Z(x); }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "a", label: function(){ return t("a"); }, ph: "(1|2|3)" }, { k: "b", label: function(){ return t("b"); }, ph: "(3|−1|0)" }],
    erstelle: function(w){
      var a = liesV(w.a), b = liesV(w.b); if(!a || !b || a.length !== b.length) throw { meldung: t("fehl") };
      var s = a.map(function(x, i){ return x + b[i]; }), sk = a.reduce(function(p, x, i){ return p + x * b[i]; }, 0), q = a.reduce(function(p, x){ return p + x * x; }, 0), la = Math.sqrt(q);
      var gl = Math.abs(la * 100 - Math.round(la * 100)) < 1e-9;
      var z = [t("w1") + "<br>" + B("a + b = (" + a.map(function(x, i){ return Z(x) + " + " + k(b[i]); }).join(" | ") + ") = " + vt(s)),
        t("w2") + "<br>" + B("a · b = " + a.map(function(x, i){ return k(x) + " · " + k(b[i]); }).join(" + ") + " = " + Z(sk)) + (Math.abs(sk) < 1e-12 ? "<br>" + t("ortho") : ""),
        t("w3") + "<br>" + B("|a| = √(" + a.map(function(x){ return k(x) + "²"; }).join(" + ") + ") = √" + Z(q) + (gl ? " = " : " ≈ ") + Z(Math.round(la * 100) / 100))];
      return { aufgabe: B("a = " + vt(a)) + "&nbsp;&nbsp;" + B("b = " + vt(b)), weg: z.map(function(x){ return '<p class="z">' + x + "</p>"; }).join(""),
        fragen: [{ label: function(){ return t("sum"); }, art: "text", anzeige: vt(s), fehler: function(){ return t("fv"); }, pruefe: function(roh){ var v = liesV(roh); if(!v || v.length !== s.length) return null; return v.every(function(x, i){ return Math.abs(x - s[i]) < 1e-9; }); } },
          { art: "zahl", label: function(){ return t("sk"); }, soll: sk },
          { art: "zahl", label: function(){ return t("la") + (gl ? "" : " " + t("ger")); }, soll: gl ? la : Math.round(la * 100) / 100, toleranz: gl ? 0 : 0.0051 }] };
    }
  });
})();
