// pythagoras/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Zwei Seiten eines rechtwinkligen Dreiecks (c = Hypotenuse) → die dritte selbst berechnen → prüfen → Lösungsweg.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Rechtwinkliges Dreieck, c ist die längste Seite (Hypotenuse). Trage genau zwei Seiten ein und lass die gesuchte frei. Ergebnis auf 2 Nachkommastellen.", zwei: "Bitte genau zwei Seiten eintragen (positive Zahlen).", lang: "Die Hypotenuse c muss länger sein als die andere Seite.", auf: "Berechne {s}.", ger: "(auf 2 Stellen)" },
    en: { hilfe: "Right-angled triangle, c is the longest side (hypotenuse). Enter exactly two sides and leave the one you’re looking for empty. Result to 2 decimal places.", zwei: "Please enter exactly two sides (positive numbers).", lang: "The hypotenuse c must be longer than the other side.", auf: "Work out {s}.", ger: "(2 decimal places)" },
    es: { hilfe: "Triángulo rectángulo, c es el lado más largo (hipotenusa). Escribe exactamente dos lados y deja vacío el que buscas. Resultado con 2 decimales.", zwei: "Escribe exactamente dos lados (números positivos).", lang: "La hipotenusa c debe ser más larga que el otro lado.", auf: "Calcula {s}.", ger: "(2 decimales)" },
    zh: { hilfe: "直角三角形，c 是最长边（斜边）。只填两条边，要求的边空着。结果保留两位小数。", zwei: "请正好填两条边（正数）。", lang: "斜边 c 必须比另一条边长。", auf: "求 {s}。", ger: "（两位小数）" },
    fr: { hilfe: "Triangle rectangle, c est le plus grand côté (hypoténuse). Entre exactement deux côtés et laisse vide celui que tu cherches. Résultat à 2 décimales.", zwei: "Entre exactement deux côtés (nombres positifs).", lang: "L’hypoténuse c doit être plus longue que l’autre côté.", auf: "Calcule {s}.", ger: "(2 décimales)" },
    ru: { hilfe: "Прямоугольный треугольник, c — самая длинная сторона (гипотенуза). Введи ровно две стороны, искомую оставь пустой. Ответ до 2 знаков после запятой.", zwei: "Введи ровно две стороны (положительные числа).", lang: "Гипотенуза c должна быть длиннее другой стороны.", auf: "Найди {s}.", ger: "(2 знака)" },
    ar: { hilfe: "مثلث قائم، c هو أطول ضلع (الوتر). اكتب ضلعين فقط واترك المطلوب فارغًا. النتيجة إلى منزلتين عشريتين.", zwei: "اكتب ضلعين فقط (أعدادًا موجبة).", lang: "يجب أن يكون الوتر c أطول من الضلع الآخر.", auf: "احسب {s}.", ger: "(منزلتان عشريتان)" },
    ja: { hilfe: "直角三角形で、c がいちばん長い辺（斜辺）です。2辺だけ入力し、求める辺は空けておこう。答えは小数第2位まで。", zwei: "ちょうど2辺を入力してください（正の数）。", lang: "斜辺 c はもう一方の辺より長くなければなりません。", auf: "{s} を求めよう。", ger: "（小数第2位まで）" },
    pt: { hilfe: "Triângulo retângulo, c é o lado maior (hipotenusa). Digite exatamente dois lados e deixe vazio o que procura. Resultado com 2 casas decimais.", zwei: "Digite exatamente dois lados (números positivos).", lang: "A hipotenusa c tem de ser maior que o outro lado.", auf: "Calcule {s}.", ger: "(2 casas decimais)" },
    it: { hilfe: "Triangolo rettangolo, c è il lato più lungo (ipotenusa). Scrivi esattamente due lati e lascia vuoto quello cercato. Risultato con 2 decimali.", zwei: "Scrivi esattamente due lati (numeri positivi).", lang: "L’ipotenusa c deve essere più lunga dell’altro lato.", auf: "Calcola {s}.", ger: "(2 decimali)" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: ["a", "b", "c"].map(function(k){ return { k: k, label: k + " =", ph: { a: "3", b: "4", c: "" }[k], zahl: true, optional: true }; }),
    erstelle: function(w){
      var v = {}, frei = [];
      ["a", "b", "c"].forEach(function(k){ var s = String(w[k] || "").trim(); if(!s){ frei.push(k); return; } v[k] = L(s); });
      if(frei.length !== 1 || Object.keys(v).some(function(k){ return !(v[k] > 0); })) throw { meldung: t("zwei") };
      var s = frei[0], wert, weg;
      if(s === "c"){ wert = Math.sqrt(v.a * v.a + v.b * v.b);
        weg = ["c² = a² + b²", "c² = " + Z(v.a) + "² + " + Z(v.b) + "² = " + Z(v.a * v.a) + " + " + Z(v.b * v.b) + " = " + Z(v.a * v.a + v.b * v.b), "c = √" + Z(v.a * v.a + v.b * v.b) + " ≈ " + Z(Math.round(wert * 100) / 100)]; }
      else { var o = s === "a" ? "b" : "a"; if(!(v.c > v[o])) throw { meldung: t("lang") };
        wert = Math.sqrt(v.c * v.c - v[o] * v[o]);
        weg = [s + "² = c² − " + o + "²", s + "² = " + Z(v.c) + "² − " + Z(v[o]) + "² = " + Z(v.c * v.c) + " − " + Z(v[o] * v[o]) + " = " + Z(v.c * v.c - v[o] * v[o]), s + " = √" + Z(v.c * v.c - v[o] * v[o]) + " ≈ " + Z(Math.round(wert * 100) / 100)]; }
      var glatt = Math.abs(wert * 100 - Math.round(wert * 100)) < 1e-9;
      if(glatt) weg[2] = weg[2].replace("≈", "=");
      return { aufgabe: ["a", "b", "c"].filter(function(k){ return k !== s; }).map(function(k){ return B(k + " = " + Z(v[k])); }).join("&nbsp;&nbsp;") + "&nbsp;&nbsp;→ " + t("auf", { s: s }),
        fragen: [{ art: "zahl", label: s + " = " + (glatt ? "" : t("ger")), soll: glatt ? wert : Math.round(wert * 100) / 100, toleranz: glatt ? 0 : 0.0051 }],
        weg: weg.map(function(z){ return '<p class="z">' + B(z) + "</p>"; }).join("") };
    }
  });
})();
