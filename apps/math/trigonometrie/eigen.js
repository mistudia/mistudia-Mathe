// trigonometrie/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Rechtwinkliges Dreieck (γ = 90°, c Hypotenuse, a Gegenkathete und b Ankathete von α): zwei Werte eingeben →
// fehlende Seiten und Winkel selbst berechnen (2 Nachkommastellen) → prüfen → Lösungsweg mit sin, cos, tan, Pythagoras.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Rechtwinkliges Dreieck mit γ = 90°: c ist die Hypotenuse, a liegt α gegenüber (Gegenkathete), b liegt an α (Ankathete). Trage genau zwei Werte ein, mindestens eine Seite; α in Grad. Ergebnisse auf 2 Nachkommastellen.", zwei: "Bitte genau zwei Werte eintragen (mindestens eine Seite, positive Zahlen).", wink: "α muss zwischen 0° und 90° liegen.", lang: "Die Hypotenuse c muss die längste Seite sein.", ger: "(gerundet)", beta: "β = 90° − α" },
    en: { hilfe: "Right-angled triangle with γ = 90°: c is the hypotenuse, a is opposite α, b is adjacent to α. Enter exactly two values, at least one side; α in degrees. Results to 2 decimal places.", zwei: "Please enter exactly two values (at least one side, positive numbers).", wink: "α must be between 0° and 90°.", lang: "The hypotenuse c must be the longest side.", ger: "(rounded)", beta: "β = 90° − α" },
    es: { hilfe: "Triángulo rectángulo con γ = 90°: c es la hipotenusa, a es el cateto opuesto a α y b el contiguo. Escribe exactamente dos valores, al menos un lado; α en grados. Resultados con 2 decimales.", zwei: "Escribe exactamente dos valores (al menos un lado, números positivos).", wink: "α debe estar entre 0° y 90°.", lang: "La hipotenusa c debe ser el lado más largo.", ger: "(redondeado)", beta: "β = 90° − α" },
    zh: { hilfe: "直角三角形 γ = 90°：c 是斜边，a 是 α 的对边，b 是 α 的邻边。只填两个值，至少一条边；α 用度数。结果保留两位小数。", zwei: "请正好填两个值（至少一条边，正数）。", wink: "α 必须在 0° 和 90° 之间。", lang: "斜边 c 必须是最长的边。", ger: "（约等于）", beta: "β = 90° − α" },
    fr: { hilfe: "Triangle rectangle avec γ = 90° : c est l’hypoténuse, a le côté opposé à α, b le côté adjacent. Entre exactement deux valeurs, au moins un côté ; α en degrés. Résultats à 2 décimales.", zwei: "Entre exactement deux valeurs (au moins un côté, nombres positifs).", wink: "α doit être entre 0° et 90°.", lang: "L’hypoténuse c doit être le plus grand côté.", ger: "(arrondi)", beta: "β = 90° − α" },
    ru: { hilfe: "Прямоугольный треугольник, γ = 90°: c — гипотенуза, a — катет против α, b — прилежащий к α. Введи ровно два значения, хотя бы одну сторону; α в градусах. Ответы до 2 знаков.", zwei: "Введи ровно два значения (хотя бы одну сторону, положительные числа).", wink: "α должен быть между 0° и 90°.", lang: "Гипотенуза c должна быть самой длинной стороной.", ger: "(округлено)", beta: "β = 90° − α" },
    ar: { hilfe: "مثلث قائم فيه γ = 90°: c هو الوتر، و a الضلع المقابل لـ α، و b الضلع المجاور لها. اكتب قيمتين فقط، ضلعًا واحدًا على الأقل؛ و α بالدرجات. النتائج إلى منزلتين.", zwei: "اكتب قيمتين فقط (ضلعًا واحدًا على الأقل، أعدادًا موجبة).", wink: "يجب أن تكون α بين 0° و 90°.", lang: "يجب أن يكون الوتر c أطول ضلع.", ger: "(مقرّب)", beta: "β = 90° − α" },
    ja: { hilfe: "γ = 90° の直角三角形：c は斜辺、a は α の対辺、b は α の隣辺です。値をちょうど2つ（少なくとも1辺）入力。α は度。答えは小数第2位まで。", zwei: "値をちょうど2つ入力してください（少なくとも1辺、正の数）。", wink: "α は 0° と 90° の間にしてください。", lang: "斜辺 c はいちばん長い辺でなければなりません。", ger: "（四捨五入）", beta: "β = 90° − α" },
    pt: { hilfe: "Triângulo retângulo com γ = 90°: c é a hipotenusa, a é oposto a α e b é adjacente a α. Digite exatamente dois valores, pelo menos um lado; α em graus. Resultados com 2 casas.", zwei: "Digite exatamente dois valores (pelo menos um lado, números positivos).", wink: "α deve estar entre 0° e 90°.", lang: "A hipotenusa c tem de ser o lado maior.", ger: "(arredondado)", beta: "β = 90° − α" },
    it: { hilfe: "Triangolo rettangolo con γ = 90°: c è l’ipotenusa, a il cateto opposto ad α, b quello adiacente. Scrivi esattamente due valori, almeno un lato; α in gradi. Risultati con 2 decimali.", zwei: "Scrivi esattamente due valori (almeno un lato, numeri positivi).", wink: "α deve essere tra 0° e 90°.", lang: "L’ipotenusa c deve essere il lato più lungo.", ger: "(arrotondato)", beta: "β = 90° − α" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl, G = Math.PI / 180;
  function r2(v){ return Math.round(v * 100) / 100; }
  function gl(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; }
  function zr(v){ return (gl(v) ? "= " : "≈ ") + Z(r2(v)); }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [["a", "a ="], ["b", "b ="], ["c", "c ="], ["al", "α (°) ="]].map(function(f){ return { k: f[0], label: f[1], zahl: true, optional: true, ph: { a: "3", b: "", c: "5", al: "" }[f[0]] }; }),
    erstelle: function(w){
      var v = {}, da = [];
      ["a", "b", "c", "al"].forEach(function(k){ var s = String(w[k] || "").trim(); if(s){ v[k] = L(s); da.push(k); } });
      if(da.length !== 2 || da.every(function(k){ return k === "al"; }) || da.some(function(k){ return !(v[k] > 0); })) throw { meldung: t("zwei") };
      if(v.al != null && !(v.al < 90)) throw { meldung: t("wink") };
      if(v.c != null && ((v.a != null && v.c <= v.a) || (v.b != null && v.c <= v.b))) throw { meldung: t("lang") };
      var a = v.a, b = v.b, c = v.c, al = v.al, z = [];
      if(a != null && b != null){ c = Math.sqrt(a * a + b * b); al = Math.atan(a / b) / G; z.push("c = √(a² + b²) = √(" + Z(a) + "² + " + Z(b) + "²) " + zr(c), "tan α = a/b = " + Z(a) + "/" + Z(b) + " → α " + zr(al) + "°"); }
      else if(a != null && c != null){ b = Math.sqrt(c * c - a * a); al = Math.asin(a / c) / G; z.push("b = √(c² − a²) = √(" + Z(c) + "² − " + Z(a) + "²) " + zr(b), "sin α = a/c = " + Z(a) + "/" + Z(c) + " → α " + zr(al) + "°"); }
      else if(b != null && c != null){ a = Math.sqrt(c * c - b * b); al = Math.acos(b / c) / G; z.push("a = √(c² − b²) = √(" + Z(c) + "² − " + Z(b) + "²) " + zr(a), "cos α = b/c = " + Z(b) + "/" + Z(c) + " → α " + zr(al) + "°"); }
      else if(a != null){ c = a / Math.sin(al * G); b = a / Math.tan(al * G); z.push("sin α = a/c → c = a : sin α = " + Z(a) + " : sin " + Z(al) + "° " + zr(c), "tan α = a/b → b = a : tan α = " + Z(a) + " : tan " + Z(al) + "° " + zr(b)); }
      else if(b != null){ a = b * Math.tan(al * G); c = b / Math.cos(al * G); z.push("tan α = a/b → a = b · tan α = " + Z(b) + " · tan " + Z(al) + "° " + zr(a), "cos α = b/c → c = b : cos α = " + Z(b) + " : cos " + Z(al) + "° " + zr(c)); }
      else { a = c * Math.sin(al * G); b = c * Math.cos(al * G); z.push("sin α = a/c → a = c · sin α = " + Z(c) + " · sin " + Z(al) + "° " + zr(a), "cos α = b/c → b = c · cos α = " + Z(c) + " · cos " + Z(al) + "° " + zr(b)); }
      var be = 90 - al; z.push(t("beta") + " " + zr(be) + "°");
      var W = { a: a, b: b, c: c, al: al }, NAME = { a: "a =", b: "b =", c: "c =", al: "α (°) =" };
      var fr = ["a", "b", "c", "al"].filter(function(k){ return da.indexOf(k) < 0; }).concat(["be"]).map(function(k){ var x = k === "be" ? be : W[k], g = gl(x);
        return { art: "zahl", label: (k === "be" ? "β (°) =" : NAME[k]) + (g ? "" : " " + t("ger")), soll: g ? x : r2(x), toleranz: g ? 0 : 0.0101 }; });
      return { aufgabe: "γ = 90°, " + da.map(function(k){ return B((k === "al" ? "α" : k) + " = " + Z(v[k]) + (k === "al" ? "°" : "")); }).join(", "), fragen: fr,
        weg: z.map(function(s){ return '<p class="z">' + B(s) + "</p>"; }).join("") };
    }
  });
})();
