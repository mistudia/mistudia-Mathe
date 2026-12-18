// koerper/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigener Körper mit eigenen Maßen → Volumen und Oberfläche selbst berechnen → prüfen → Lösungsweg (Formel zuerst).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Wähle einen Körper und trage seine Maße ein (alle in derselben Einheit). Ergebnisse mit π oder Wurzel auf 2 Nachkommastellen.", k: "Körper:", wuerfel: "Würfel", quader: "Quader", zylinder: "Zylinder", pyramide: "Pyramide (quadratische Grundfläche)", kegel: "Kegel", kugel: "Kugel", V: "Volumen V =", O: "Oberfläche O =", fehl: "Bitte für alle Maße positive Zahlen eintragen.", hs: "Höhe der Seitenfläche (Pythagoras):", s: "Mantellinie (Pythagoras):", ger: "(gerundet)", h: "Höhe h =" },
    en: { hilfe: "Choose a solid and enter its measurements (all in the same unit). Results with π or a root to 2 decimal places.", k: "Solid:", wuerfel: "Cube", quader: "Cuboid", zylinder: "Cylinder", pyramide: "Pyramid (square base)", kegel: "Cone", kugel: "Sphere", V: "Volume V =", O: "Surface area O =", fehl: "Please enter positive numbers for all measurements.", hs: "Height of a side face (Pythagoras):", s: "Slant height (Pythagoras):", ger: "(rounded)", h: "Height h =" },
    es: { hilfe: "Elige un cuerpo y escribe sus medidas (todas en la misma unidad). Resultados con π o raíz con 2 decimales.", k: "Cuerpo:", wuerfel: "Cubo", quader: "Prisma rectangular", zylinder: "Cilindro", pyramide: "Pirámide (base cuadrada)", kegel: "Cono", kugel: "Esfera", V: "Volumen V =", O: "Superficie O =", fehl: "Escribe números positivos en todas las medidas.", hs: "Altura de una cara lateral (Pitágoras):", s: "Generatriz (Pitágoras):", ger: "(redondeado)", h: "Altura h =" },
    zh: { hilfe: "选择一个立体并填入尺寸（单位相同）。含 π 或根号的结果保留两位小数。", k: "立体：", wuerfel: "正方体", quader: "长方体", zylinder: "圆柱", pyramide: "正四棱锥", kegel: "圆锥", kugel: "球", V: "体积 V =", O: "表面积 O =", fehl: "请为所有尺寸填正数。", hs: "侧面的高（勾股定理）：", s: "母线（勾股定理）：", ger: "（约等于）", h: "高 h =" },
    fr: { hilfe: "Choisis un solide et entre ses mesures (toutes dans la même unité). Résultats avec π ou une racine à 2 décimales.", k: "Solide :", wuerfel: "Cube", quader: "Pavé droit", zylinder: "Cylindre", pyramide: "Pyramide (base carrée)", kegel: "Cône", kugel: "Boule", V: "Volume V =", O: "Aire totale O =", fehl: "Entre des nombres positifs pour toutes les mesures.", hs: "Hauteur d’une face latérale (Pythagore) :", s: "Génératrice (Pythagore) :", ger: "(arrondi)", h: "Hauteur h =" },
    ru: { hilfe: "Выбери тело и введи размеры (в одних единицах). Ответы с π или корнем — до 2 знаков.", k: "Тело:", wuerfel: "Куб", quader: "Прямоугольный параллелепипед", zylinder: "Цилиндр", pyramide: "Пирамида (квадратное основание)", kegel: "Конус", kugel: "Шар", V: "Объём V =", O: "Площадь поверхности O =", fehl: "Введи положительные числа для всех размеров.", hs: "Высота боковой грани (Пифагор):", s: "Образующая (Пифагор):", ger: "(округлено)", h: "Высота h =" },
    ar: { hilfe: "اختر مجسمًا واكتب أبعاده (كلها بالوحدة نفسها). النتائج مع π أو جذر إلى منزلتين.", k: "المجسم:", wuerfel: "مكعب", quader: "متوازي مستطيلات", zylinder: "أسطوانة", pyramide: "هرم (قاعدة مربعة)", kegel: "مخروط", kugel: "كرة", V: "الحجم V =", O: "المساحة الكلية O =", fehl: "اكتب أعدادًا موجبة لكل الأبعاد.", hs: "ارتفاع الوجه الجانبي (فيثاغورس):", s: "الراسم (فيثاغورس):", ger: "(مقرّب)", h: "الارتفاع h =" },
    ja: { hilfe: "立体を選び、長さを入力してください（同じ単位で）。π や根号を含む答えは小数第2位まで。", k: "立体：", wuerfel: "立方体", quader: "直方体", zylinder: "円柱", pyramide: "正四角錐", kegel: "円錐", kugel: "球", V: "体積 V =", O: "表面積 O =", fehl: "すべての長さに正の数を入力してください。", hs: "側面の高さ（三平方の定理）：", s: "母線（三平方の定理）：", ger: "（四捨五入）", h: "高さ h =" },
    pt: { hilfe: "Escolha um sólido e digite as medidas (todas na mesma unidade). Resultados com π ou raiz com 2 casas.", k: "Sólido:", wuerfel: "Cubo", quader: "Paralelepípedo", zylinder: "Cilindro", pyramide: "Pirâmide (base quadrada)", kegel: "Cone", kugel: "Esfera", V: "Volume V =", O: "Área total O =", fehl: "Digite números positivos em todas as medidas.", hs: "Altura de uma face lateral (Pitágoras):", s: "Geratriz (Pitágoras):", ger: "(arredondado)", h: "Altura h =" },
    it: { hilfe: "Scegli un solido e scrivi le sue misure (tutte nella stessa unità). Risultati con π o radice con 2 decimali.", k: "Solido:", wuerfel: "Cubo", quader: "Parallelepipedo", zylinder: "Cilindro", pyramide: "Piramide (base quadrata)", kegel: "Cono", kugel: "Sfera", V: "Volume V =", O: "Superficie totale O =", fehl: "Scrivi numeri positivi per tutte le misure.", hs: "Altezza di una faccia laterale (Pitagora):", s: "Apotema (Pitagora):", ger: "(arrotondato)", h: "Altezza h =" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  var M = { wuerfel: ["a"], quader: ["a", "b", "c"], zylinder: ["r", "h"], pyramide: ["a", "h"], kegel: ["r", "h"], kugel: ["r"] };
  function r2(v){ return Math.round(v * 100) / 100; }
  function glatt(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "k", label: function(){ return t("k"); }, optionen: function(){ return Object.keys(M).map(function(k){ return [k, t(k)]; }); }, wert: "quader" }]
      .concat(["a", "b", "c", "r", "h"].map(function(k){ return { k: k, label: function(){ return k === "h" ? t("h") : k + " ="; }, zahl: true, sichtbar: function(w){ return M[w.k || "quader"].indexOf(k) >= 0; } }; })),
    erstelle: function(w){
      var k = w.k, v = {}; M[k].forEach(function(x){ v[x] = L(w[x]); });
      if(M[k].some(function(x){ return !(v[x] > 0); })) throw { meldung: t("fehl") };
      var V, O, z = [], a = v.a, b = v.b, c = v.c, r = v.r, h = v.h;
      if(k === "wuerfel"){ V = a * a * a; O = 6 * a * a; z = ["V = a³ = " + Z(a) + "³ = " + Z(V), "O = 6 · a² = 6 · " + Z(a) + "² = " + Z(O)]; }
      else if(k === "quader"){ V = a * b * c; O = 2 * (a * b + a * c + b * c); z = ["V = a · b · c = " + Z(a) + " · " + Z(b) + " · " + Z(c) + " = " + Z(V), "O = 2 · (a·b + a·c + b·c) = 2 · (" + Z(a * b) + " + " + Z(a * c) + " + " + Z(b * c) + ") = " + Z(O)]; }
      else if(k === "zylinder"){ V = Math.PI * r * r * h; O = 2 * Math.PI * r * r + 2 * Math.PI * r * h; z = ["V = π · r² · h = π · " + Z(r) + "² · " + Z(h) + " ≈ " + Z(r2(V)), "O = 2 · π · r² + 2 · π · r · h ≈ " + Z(r2(2 * Math.PI * r * r)) + " + " + Z(r2(2 * Math.PI * r * h)) + " ≈ " + Z(r2(O))]; }
      else if(k === "pyramide"){ var hs = Math.sqrt(h * h + a * a / 4); V = a * a * h / 3; O = a * a + 2 * a * hs;
        z = ["V = ⅓ · a² · h = ⅓ · " + Z(a) + "² · " + Z(h) + (glatt(V) ? " = " : " ≈ ") + Z(r2(V)), t("hs") + " h_s = √(h² + (a/2)²) = √(" + Z(h) + "² + " + Z(a / 2) + "²) ≈ " + Z(r2(hs)), "O = a² + 4 · ½ · a · h_s = " + Z(a * a) + " + 2 · " + Z(a) + " · " + Z(r2(hs)) + " ≈ " + Z(r2(O))]; }
      else if(k === "kegel"){ var s = Math.sqrt(r * r + h * h); V = Math.PI * r * r * h / 3; O = Math.PI * r * r + Math.PI * r * s;
        z = ["V = ⅓ · π · r² · h = ⅓ · π · " + Z(r) + "² · " + Z(h) + " ≈ " + Z(r2(V)), t("s") + " s = √(r² + h²) = √(" + Z(r) + "² + " + Z(h) + "²) ≈ " + Z(r2(s)), "O = π · r² + π · r · s ≈ " + Z(r2(O))]; }
      else { V = 4 / 3 * Math.PI * r * r * r; O = 4 * Math.PI * r * r; z = ["V = ⁴⁄₃ · π · r³ = ⁴⁄₃ · π · " + Z(r) + "³ ≈ " + Z(r2(V)), "O = 4 · π · r² = 4 · π · " + Z(r) + "² ≈ " + Z(r2(O))]; }
      var fr = [["V", V], ["O", O]].map(function(p){ var g = glatt(p[1]); return { art: "zahl", label: function(){ return t(p[0]) + (g ? "" : " " + t("ger")); }, soll: g ? p[1] : r2(p[1]), toleranz: g ? 0 : Math.max(0.0051, Math.abs(p[1]) * 0.001) }; });
      return { aufgabe: t(k) + ": " + M[k].map(function(x){ return B(x + " = " + Z(v[x])); }).join(", "), fragen: fr, weg: z.map(function(s){ return '<p class="z">' + B(s) + "</p>"; }).join("") };
    }
  });
})();
