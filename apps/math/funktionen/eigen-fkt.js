// funktionen/eigen-fkt.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ für /linear/ und /quadratisch/ (/eigene-aufgabe.js)
//   linear:      eigene Gerade f(x) = m·x + b → Nullstelle und y-Achsenabschnitt
//   quadratisch: eigene Parabel f(x) = a·x² + b·x + c → Nullstellen (Menge) und Scheitelpunkt
// Einlesen exakt über FK (/funktionen/kern.js, auf beiden Seiten geladen). Nicht glatte Werte: 2 Nachkommastellen.
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.FK) return;
  var art = /\/quadratisch\//.test(location.pathname) ? 2 : 1;
  var t = MS_EIGEN.texte({
    de: { h1: "Gib eine Gerade ein, z. B. f(x) = 2x − 3 oder −x/2 + 4. Berechne die Nullstelle und den y-Achsenabschnitt.", h2: "Gib eine Parabel ein, z. B. f(x) = x^2 − 4x + 3 oder −2x^2 + 8. Berechne die Nullstellen (mit ; trennen) und den Scheitelpunkt. Nicht glatte Werte auf 2 Nachkommastellen.", f1: "Bitte eine Gerade eingeben (x kommt vor, kein x²), z. B. 2x − 3.", f2: "Bitte eine Parabel mit x² eingeben, z. B. x^2 − 4x + 3.", m0: "Die Gerade ist waagerecht und hat keine Nullstelle – wähle eine mit x.", ns: "Nullstelle x₀ =", ya: "y-Achsenabschnitt =", nss: "Nullstellen:", xs: "Scheitelpunkt x_S =", ys: "Scheitelpunkt y_S =", w0: "f(x) = 0 setzen:", wy: "y-Achsenabschnitt = f(0):", wsx: "Scheitelpunkt: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Nullstellen mit der Diskriminante D = b² − 4ac:", keine: "D < 0 → keine Nullstelle" },
    en: { h1: "Type a line, e.g. f(x) = 2x − 3 or −x/2 + 4. Work out the zero and the y-intercept.", h2: "Type a parabola, e.g. f(x) = x^2 − 4x + 3 or −2x^2 + 8. Work out the zeros (separate with ;) and the vertex. Non-exact values to 2 decimal places.", f1: "Please type a line (with x, no x²), e.g. 2x − 3.", f2: "Please type a parabola with x², e.g. x^2 − 4x + 3.", m0: "The line is horizontal and has no zero – choose one with x.", ns: "Zero x₀ =", ya: "y-intercept =", nss: "Zeros:", xs: "Vertex x_S =", ys: "Vertex y_S =", w0: "Set f(x) = 0:", wy: "y-intercept = f(0):", wsx: "Vertex: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Zeros with the discriminant D = b² − 4ac:", keine: "D < 0 → no zero" },
    es: { h1: "Escribe una recta, p. ej. f(x) = 2x − 3 o −x/2 + 4. Calcula el cero y la ordenada en el origen.", h2: "Escribe una parábola, p. ej. f(x) = x^2 − 4x + 3 o −2x^2 + 8. Calcula los ceros (separados con ;) y el vértice. Valores no exactos con 2 decimales.", f1: "Escribe una recta (con x, sin x²), p. ej. 2x − 3.", f2: "Escribe una parábola con x², p. ej. x^2 − 4x + 3.", m0: "La recta es horizontal y no tiene cero: elige una con x.", ns: "Cero x₀ =", ya: "Ordenada en el origen =", nss: "Ceros:", xs: "Vértice x_S =", ys: "Vértice y_S =", w0: "Igualar f(x) = 0:", wy: "Ordenada en el origen = f(0):", wsx: "Vértice: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Ceros con el discriminante D = b² − 4ac:", keine: "D < 0 → sin ceros" },
    zh: { h1: "输入一条直线，例如 f(x) = 2x − 3 或 −x/2 + 4。求零点和 y 轴截距。", h2: "输入一条抛物线，例如 f(x) = x^2 − 4x + 3 或 −2x^2 + 8。求零点（用 ; 隔开）和顶点。不整齐的值保留两位小数。", f1: "请输入一条直线（含 x，不含 x²），例如 2x − 3。", f2: "请输入含 x² 的抛物线，例如 x^2 − 4x + 3。", m0: "这条直线是水平的，没有零点——请换一条含 x 的。", ns: "零点 x₀ =", ya: "y 轴截距 =", nss: "零点：", xs: "顶点 x_S =", ys: "顶点 y_S =", w0: "令 f(x) = 0：", wy: "y 轴截距 = f(0)：", wsx: "顶点：x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "用判别式 D = b² − 4ac 求零点：", keine: "D < 0 → 没有零点" },
    fr: { h1: "Tape une droite, p. ex. f(x) = 2x − 3 ou −x/2 + 4. Calcule le zéro et l’ordonnée à l’origine.", h2: "Tape une parabole, p. ex. f(x) = x^2 − 4x + 3 ou −2x^2 + 8. Calcule les zéros (séparés par ;) et le sommet. Valeurs non exactes à 2 décimales.", f1: "Tape une droite (avec x, sans x²), p. ex. 2x − 3.", f2: "Tape une parabole avec x², p. ex. x^2 − 4x + 3.", m0: "La droite est horizontale et n’a pas de zéro – choisis-en une avec x.", ns: "Zéro x₀ =", ya: "Ordonnée à l’origine =", nss: "Zéros :", xs: "Sommet x_S =", ys: "Sommet y_S =", w0: "Poser f(x) = 0 :", wy: "Ordonnée à l’origine = f(0) :", wsx: "Sommet : x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Zéros avec le discriminant D = b² − 4ac :", keine: "D < 0 → pas de zéro" },
    ru: { h1: "Введи прямую, напр. f(x) = 2x − 3 или −x/2 + 4. Найди нуль функции и точку пересечения с осью y.", h2: "Введи параболу, напр. f(x) = x^2 − 4x + 3 или −2x^2 + 8. Найди нули (через ;) и вершину. Неточные значения — до 2 знаков.", f1: "Введи прямую (с x, без x²), напр. 2x − 3.", f2: "Введи параболу с x², напр. x^2 − 4x + 3.", m0: "Прямая горизонтальна и не имеет нуля — выбери прямую с x.", ns: "Нуль x₀ =", ya: "Пересечение с осью y =", nss: "Нули:", xs: "Вершина x_S =", ys: "Вершина y_S =", w0: "Приравнять f(x) = 0:", wy: "Пересечение с осью y = f(0):", wsx: "Вершина: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Нули через дискриминант D = b² − 4ac:", keine: "D < 0 → нулей нет" },
    ar: { h1: "اكتب مستقيمًا، مثل f(x) = 2x − 3 أو −x/2 + 4. احسب الصفر والمقطع الصادي.", h2: "اكتب قطعًا مكافئًا، مثل f(x) = x^2 − 4x + 3 أو −2x^2 + 8. احسب الأصفار (افصلها بـ ;) والرأس. القيم غير الدقيقة إلى منزلتين.", f1: "اكتب مستقيمًا (فيه x وبلا x²)، مثل 2x − 3.", f2: "اكتب قطعًا مكافئًا فيه x²، مثل x^2 − 4x + 3.", m0: "المستقيم أفقي وليس له صفر – اختر مستقيمًا فيه x.", ns: "الصفر x₀ =", ya: "المقطع الصادي =", nss: "الأصفار:", xs: "الرأس x_S =", ys: "الرأس y_S =", w0: "ضع f(x) = 0:", wy: "المقطع الصادي = f(0):", wsx: "الرأس: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "الأصفار بالمميز D = b² − 4ac:", keine: "D < 0 → لا أصفار" },
    ja: { h1: "直線を入力してください（例：f(x) = 2x − 3、−x/2 + 4）。x 軸との交点（零点）と y 切片を求めよう。", h2: "放物線を入力してください（例：f(x) = x^2 − 4x + 3、−2x^2 + 8）。零点（; で区切る）と頂点を求めよう。割り切れない値は小数第2位まで。", f1: "直線を入力してください（x あり、x² なし）。例：2x − 3", f2: "x² のある放物線を入力してください。例：x^2 − 4x + 3", m0: "この直線は水平で零点がありません。x のある直線にしてください。", ns: "零点 x₀ =", ya: "y 切片 =", nss: "零点：", xs: "頂点 x_S =", ys: "頂点 y_S =", w0: "f(x) = 0 とおく：", wy: "y 切片 = f(0)：", wsx: "頂点：x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "判別式 D = b² − 4ac で零点：", keine: "D < 0 → 零点なし" },
    pt: { h1: "Digite uma reta, ex. f(x) = 2x − 3 ou −x/2 + 4. Calcule o zero e a interseção com o eixo y.", h2: "Digite uma parábola, ex. f(x) = x^2 − 4x + 3 ou −2x^2 + 8. Calcule os zeros (separe com ;) e o vértice. Valores não exatos com 2 casas.", f1: "Digite uma reta (com x, sem x²), ex. 2x − 3.", f2: "Digite uma parábola com x², ex. x^2 − 4x + 3.", m0: "A reta é horizontal e não tem zero – escolha uma com x.", ns: "Zero x₀ =", ya: "Interseção com o eixo y =", nss: "Zeros:", xs: "Vértice x_S =", ys: "Vértice y_S =", w0: "Igualar f(x) = 0:", wy: "Interseção com o eixo y = f(0):", wsx: "Vértice: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Zeros com o discriminante D = b² − 4ac:", keine: "D < 0 → sem zeros" },
    it: { h1: "Scrivi una retta, es. f(x) = 2x − 3 o −x/2 + 4. Calcola lo zero e l’intercetta con l’asse y.", h2: "Scrivi una parabola, es. f(x) = x^2 − 4x + 3 o −2x^2 + 8. Calcola gli zeri (separati da ;) e il vertice. Valori non esatti con 2 decimali.", f1: "Scrivi una retta (con x, senza x²), es. 2x − 3.", f2: "Scrivi una parabola con x², es. x^2 − 4x + 3.", m0: "La retta è orizzontale e non ha zeri – scegline una con x.", ns: "Zero x₀ =", ya: "Intercetta asse y =", nss: "Zeri:", xs: "Vertice x_S =", ys: "Vertice y_S =", w0: "Porre f(x) = 0:", wy: "Intercetta asse y = f(0):", wsx: "Vertice: x_S = −b : (2a)", wsy: "y_S = f(x_S)", wd: "Zeri con il discriminante D = b² − 4ac:", keine: "D < 0 → nessuno zero" }
  });
  var K = FK, Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi;
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function k(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  function glatt(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; }
  function r2(v){ return glatt(v) ? v : Math.round(v * 100) / 100; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t(art === 2 ? "h2" : "h1"); },
    felder: [{ k: "f", label: "f(x) =", ph: art === 2 ? "x^2 − 4x + 3" : "2x − 3", breit: true }],
    erstelle: function(w){
      var p; try { p = K.parse(String(w.f).replace(/,/g, ".")); } catch(e){ throw { meldung: t(art === 2 ? "f2" : "f1") }; }
      try { K.setLang(window.MS_MATH_LANG || "de"); } catch(e){}
      var c = [0, 1, 2].map(function(i){ return p[i] ? p[i].n / p[i].d : 0; }), g = K.grad(p), ft = B("f(x) = " + esc(K.ptxt(p)));
      if(art === 1){
        if(g > 1 || g < 0) throw { meldung: t("f1") };
        if(g === 0) throw { meldung: t("m0") };
        var x0 = -c[0] / c[1];
        var weg = '<p class="z">' + t("w0") + "<br>" + B(esc(K.ptxt(p)) + " = 0") + "<br>" + B(Z(c[1]) + "x = " + Z(-c[0])) + "<br>" + B("x₀ = " + Z(-c[0]) + " : " + k(c[1]) + (glatt(x0) ? " = " : " ≈ ") + Z(r2(x0))) + "</p>"
          + '<p class="z">' + t("wy") + " " + B("f(0) = " + Z(c[0])) + "</p>";
        return { aufgabe: ft, fragen: [{ art: "zahl", label: function(){ return t("ns"); }, soll: r2(x0), toleranz: glatt(x0) ? 0 : 0.0051 }, { art: "zahl", label: function(){ return t("ya"); }, soll: c[0] }], weg: weg };
      }
      if(g !== 2) throw { meldung: t("f2") };
      var a = c[2], b = c[1], cc = c[0], D = b * b - 4 * a * cc, xs = -b / (2 * a), ys = K.wertN(p, xs), L = [];
      var weg2 = '<p class="z">' + t("wd") + "<br>" + B("a = " + Z(a) + ", b = " + Z(b) + ", c = " + Z(cc)) + "<br>" + B("D = " + k(b) + "² − 4 · " + k(a) + " · " + k(cc) + " = " + Z(D)) + "<br>";
      if(D < -1e-12) weg2 += "<b>" + t("keine") + "</b>";
      else if(Math.abs(D) <= 1e-12){ L = [xs]; weg2 += B("x = −b : (2a) = " + Z(r2(xs))); }
      else { var w0 = Math.sqrt(D); L = [(-b - w0) / (2 * a), (-b + w0) / (2 * a)].sort(function(u, v){ return u - v; });
        weg2 += B("x₁,₂ = (" + Z(-b) + " ± √" + Z(D) + ") : " + k(2 * a)) + "<br>" + B("x₁ ≈ " + Z(r2(L[0])) + ", x₂ ≈ " + Z(r2(L[1]))).replace(/≈/g, L.every(glatt) ? "=" : "≈"); }
      weg2 += '</p><p class="z">' + t("wsx") + " = " + B(Z(-b) + " : " + k(2 * a) + " = " + Z(r2(xs))) + "<br>" + t("wsy") + " = " + B(Z(r2(ys))) + "<br><b>" + B("S(" + Z(r2(xs)) + " | " + Z(r2(ys)) + ")") + "</b></p>";
      return { aufgabe: ft, weg: weg2, fragen: [
        { art: "menge", label: function(){ return t("nss"); }, soll: L.map(r2), toleranz: L.every(glatt) ? 0 : 0.0051 },
        { art: "zahl", label: function(){ return t("xs"); }, soll: r2(xs), toleranz: glatt(xs) ? 0 : 0.0051 },
        { art: "zahl", label: function(){ return t("ys"); }, soll: r2(ys), toleranz: glatt(ys) ? 0 : 0.0051 }] };
    }
  });
})();
