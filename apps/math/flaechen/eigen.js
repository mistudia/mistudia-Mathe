// flaechen/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Figur mit eigenen Maßen → Flächeninhalt (und Umfang, wo die Maße reichen) selbst berechnen → prüfen → Lösungsweg.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Wähle eine Figur und trage ihre Maße ein (alle in derselben Einheit, z. B. cm). Kreis-Ergebnisse auf 2 Nachkommastellen (π ≈ 3,14159…).", fig: "Figur:", rechteck: "Rechteck", quadrat: "Quadrat", dreieck: "Dreieck", parallelogramm: "Parallelogramm", trapez: "Trapez", raute: "Raute (Diagonalen)", kreis: "Kreis", A: "Flächeninhalt A =", u: "Umfang u =", fehl: "Bitte für alle Maße positive Zahlen eintragen.", g: "Grundseite g =", h: "Höhe h =", e: "Diagonale e =", f: "Diagonale f =", ger: "(gerundet)" },
    en: { hilfe: "Choose a shape and enter its measurements (all in the same unit, e.g. cm). Circle results to 2 decimal places (π ≈ 3.14159…).", fig: "Shape:", rechteck: "Rectangle", quadrat: "Square", dreieck: "Triangle", parallelogramm: "Parallelogram", trapez: "Trapezium", raute: "Rhombus (diagonals)", kreis: "Circle", A: "Area A =", u: "Perimeter u =", fehl: "Please enter positive numbers for all measurements.", g: "Base g =", h: "Height h =", e: "Diagonal e =", f: "Diagonal f =", ger: "(rounded)" },
    es: { hilfe: "Elige una figura y escribe sus medidas (todas en la misma unidad, p. ej. cm). Resultados del círculo con 2 decimales (π ≈ 3,14159…).", fig: "Figura:", rechteck: "Rectángulo", quadrat: "Cuadrado", dreieck: "Triángulo", parallelogramm: "Paralelogramo", trapez: "Trapecio", raute: "Rombo (diagonales)", kreis: "Círculo", A: "Área A =", u: "Perímetro u =", fehl: "Escribe números positivos en todas las medidas.", g: "Base g =", h: "Altura h =", e: "Diagonal e =", f: "Diagonal f =", ger: "(redondeado)" },
    zh: { hilfe: "选择一个图形并填入尺寸（单位相同，例如 cm）。圆的结果保留两位小数（π ≈ 3.14159…）。", fig: "图形：", rechteck: "长方形", quadrat: "正方形", dreieck: "三角形", parallelogramm: "平行四边形", trapez: "梯形", raute: "菱形（对角线）", kreis: "圆", A: "面积 A =", u: "周长 u =", fehl: "请为所有尺寸填正数。", g: "底 g =", h: "高 h =", e: "对角线 e =", f: "对角线 f =", ger: "（约等于）" },
    fr: { hilfe: "Choisis une figure et entre ses mesures (toutes dans la même unité, p. ex. cm). Résultats du cercle à 2 décimales (π ≈ 3,14159…).", fig: "Figure :", rechteck: "Rectangle", quadrat: "Carré", dreieck: "Triangle", parallelogramm: "Parallélogramme", trapez: "Trapèze", raute: "Losange (diagonales)", kreis: "Cercle", A: "Aire A =", u: "Périmètre u =", fehl: "Entre des nombres positifs pour toutes les mesures.", g: "Base g =", h: "Hauteur h =", e: "Diagonale e =", f: "Diagonale f =", ger: "(arrondi)" },
    ru: { hilfe: "Выбери фигуру и введи её размеры (в одних единицах, напр. см). Для круга — до 2 знаков (π ≈ 3,14159…).", fig: "Фигура:", rechteck: "Прямоугольник", quadrat: "Квадрат", dreieck: "Треугольник", parallelogramm: "Параллелограмм", trapez: "Трапеция", raute: "Ромб (диагонали)", kreis: "Круг", A: "Площадь A =", u: "Периметр u =", fehl: "Введи положительные числа для всех размеров.", g: "Основание g =", h: "Высота h =", e: "Диагональ e =", f: "Диагональ f =", ger: "(округлено)" },
    ar: { hilfe: "اختر شكلًا واكتب أبعاده (كلها بالوحدة نفسها، مثل cm). نتائج الدائرة إلى منزلتين (π ≈ 3.14159…).", fig: "الشكل:", rechteck: "مستطيل", quadrat: "مربع", dreieck: "مثلث", parallelogramm: "متوازي أضلاع", trapez: "شبه منحرف", raute: "معيّن (القطران)", kreis: "دائرة", A: "المساحة A =", u: "المحيط u =", fehl: "اكتب أعدادًا موجبة لكل الأبعاد.", g: "القاعدة g =", h: "الارتفاع h =", e: "القطر e =", f: "القطر f =", ger: "(مقرّب)" },
    ja: { hilfe: "図形を選び、長さを入力してください（同じ単位で、例：cm）。円の答えは小数第2位まで（π ≈ 3.14159…）。", fig: "図形：", rechteck: "長方形", quadrat: "正方形", dreieck: "三角形", parallelogramm: "平行四辺形", trapez: "台形", raute: "ひし形（対角線）", kreis: "円", A: "面積 A =", u: "周の長さ u =", fehl: "すべての長さに正の数を入力してください。", g: "底辺 g =", h: "高さ h =", e: "対角線 e =", f: "対角線 f =", ger: "（四捨五入）" },
    pt: { hilfe: "Escolha uma figura e digite as medidas (todas na mesma unidade, ex. cm). Resultados do círculo com 2 casas (π ≈ 3,14159…).", fig: "Figura:", rechteck: "Retângulo", quadrat: "Quadrado", dreieck: "Triângulo", parallelogramm: "Paralelogramo", trapez: "Trapézio", raute: "Losango (diagonais)", kreis: "Círculo", A: "Área A =", u: "Perímetro u =", fehl: "Digite números positivos em todas as medidas.", g: "Base g =", h: "Altura h =", e: "Diagonal e =", f: "Diagonal f =", ger: "(arredondado)" },
    it: { hilfe: "Scegli una figura e scrivi le sue misure (tutte nella stessa unità, es. cm). Risultati del cerchio con 2 decimali (π ≈ 3,14159…).", fig: "Figura:", rechteck: "Rettangolo", quadrat: "Quadrato", dreieck: "Triangolo", parallelogramm: "Parallelogramma", trapez: "Trapezio", raute: "Rombo (diagonali)", kreis: "Cerchio", A: "Area A =", u: "Perimetro u =", fehl: "Scrivi numeri positivi per tutte le misure.", g: "Base g =", h: "Altezza h =", e: "Diagonale e =", f: "Diagonale f =", ger: "(arrotondato)" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  // Figur → Maße (Schlüssel, Beschriftung)
  var M = { rechteck: [["a", "a ="], ["b", "b ="]], quadrat: [["a", "a ="]], dreieck: [["g", "g"], ["h", "h"]], parallelogramm: [["g", "g"], ["h", "h"]],
    trapez: [["a", "a ="], ["c", "c ="], ["h", "h"]], raute: [["e", "e"], ["f", "f"]], kreis: [["r", "r ="]] };
  var KEYS = ["a", "b", "c", "g", "h", "e", "f", "r"];
  function lab(fig, k){ var m = (M[fig] || []).filter(function(x){ return x[0] === k; })[0]; return !m ? k : /=$/.test(m[1]) ? m[1] : t(m[1]); }
  function r2(v){ return Math.round(v * 100) / 100; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "fig", label: function(){ return t("fig"); }, optionen: function(){ return Object.keys(M).map(function(k){ return [k, t(k)]; }); }, wert: "rechteck" }]
      .concat(KEYS.map(function(k){ return { k: k, label: function(w){ return lab(w.fig || "rechteck", k); }, zahl: true, sichtbar: function(w){ return (M[w.fig || "rechteck"] || []).some(function(x){ return x[0] === k; }); } }; })),
    erstelle: function(w){
      var fig = w.fig, v = {};
      M[fig].forEach(function(x){ v[x[0]] = L(w[x[0]]); });
      if(M[fig].some(function(x){ return !(v[x[0]] > 0); })) throw { meldung: t("fehl") };
      var A, u = null, z = [], pi = fig === "kreis";
      if(fig === "rechteck"){ A = v.a * v.b; u = 2 * (v.a + v.b); z.push("A = a · b = " + Z(v.a) + " · " + Z(v.b) + " = " + Z(A), "u = 2 · (a + b) = 2 · (" + Z(v.a) + " + " + Z(v.b) + ") = " + Z(u)); }
      else if(fig === "quadrat"){ A = v.a * v.a; u = 4 * v.a; z.push("A = a · a = " + Z(v.a) + " · " + Z(v.a) + " = " + Z(A), "u = 4 · a = 4 · " + Z(v.a) + " = " + Z(u)); }
      else if(fig === "dreieck"){ A = v.g * v.h / 2; z.push("A = g · h : 2 = " + Z(v.g) + " · " + Z(v.h) + " : 2 = " + Z(A)); }
      else if(fig === "parallelogramm"){ A = v.g * v.h; z.push("A = g · h = " + Z(v.g) + " · " + Z(v.h) + " = " + Z(A)); }
      else if(fig === "trapez"){ A = (v.a + v.c) / 2 * v.h; z.push("A = (a + c) : 2 · h = (" + Z(v.a) + " + " + Z(v.c) + ") : 2 · " + Z(v.h) + " = " + Z(A)); }
      else if(fig === "raute"){ A = v.e * v.f / 2; z.push("A = e · f : 2 = " + Z(v.e) + " · " + Z(v.f) + " : 2 = " + Z(A)); }
      else { A = Math.PI * v.r * v.r; u = 2 * Math.PI * v.r; z.push("A = π · r² = π · " + Z(v.r) + "² ≈ " + Z(r2(A)), "u = 2 · π · r = 2 · π · " + Z(v.r) + " ≈ " + Z(r2(u))); }
      var fr = [{ art: "zahl", label: function(){ return t("A") + (pi ? " " + t("ger") : ""); }, soll: pi ? r2(A) : A, toleranz: pi ? Math.max(0.0051, A * 0.001) : 0 }];
      if(u !== null) fr.push({ art: "zahl", label: function(){ return t("u") + (pi ? " " + t("ger") : ""); }, soll: pi ? r2(u) : u, toleranz: pi ? Math.max(0.0051, u * 0.001) : 0 });
      return { aufgabe: t(fig) + ": " + M[fig].map(function(x){ return B(x[0] + " = " + Z(v[x[0]])); }).join(", "), fragen: fr,
        weg: z.map(function(s){ return '<p class="z">' + B(s) + "</p>"; }).join("") };
    }
  });
})();
