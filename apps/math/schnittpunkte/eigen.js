// schnittpunkte/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Funktionen f und g (Grad ≤ 2) → x-Werte der Schnittpunkte selbst bestimmen → prüfen → Lösungsweg (gleichsetzen, p-q-Formel).
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.FK) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib zwei Funktionen ein (Geraden oder Parabeln), z. B. f(x) = x^2 − 3 und g(x) = 2x. Gesucht sind die x-Werte der Schnittpunkte; mehrere mit ; trennen. Nicht glatte Werte auf 2 Nachkommastellen.", fehl: "Bitte f und g als Gerade oder Parabel eingeben, z. B. x^2 − 3.", gleich: "f und g sind gleich – sie haben unendlich viele gemeinsame Punkte.", frage: "x-Werte der Schnittpunkte:", w1: "Gleichsetzen: f(x) = g(x)", w2: "Alles auf eine Seite:", w3: "Lösen:", keineL: "keine Lösung – kein Schnittpunkt", pkt: "Schnittpunkte:", pq: "p-q-Formel" },
    en: { hilfe: "Type two functions (lines or parabolas), e.g. f(x) = x^2 − 3 and g(x) = 2x. Find the x-values of the intersection points; separate several with ;. Non-exact values to 2 decimal places.", fehl: "Please type f and g as a line or parabola, e.g. x^2 − 3.", gleich: "f and g are the same – infinitely many common points.", frage: "x-values of the intersections:", w1: "Set equal: f(x) = g(x)", w2: "Everything on one side:", w3: "Solve:", keineL: "no solution – no intersection", pkt: "Intersection points:", pq: "p-q formula" },
    es: { hilfe: "Escribe dos funciones (rectas o parábolas), p. ej. f(x) = x^2 − 3 y g(x) = 2x. Se buscan los valores x de los puntos de corte; varios separados con ;. Valores no exactos con 2 decimales.", fehl: "Escribe f y g como recta o parábola, p. ej. x^2 − 3.", gleich: "f y g son iguales: infinitos puntos comunes.", frage: "Valores x de los puntos de corte:", w1: "Igualar: f(x) = g(x)", w2: "Todo a un lado:", w3: "Resolver:", keineL: "sin solución – no se cortan", pkt: "Puntos de corte:", pq: "fórmula p-q" },
    zh: { hilfe: "输入两个函数（直线或抛物线），例如 f(x) = x^2 − 3 和 g(x) = 2x。求交点的 x 值；多个用 ; 分开。不是整齐的数保留两位小数。", fehl: "请把 f 和 g 输入为直线或抛物线，例如 x^2 − 3。", gleich: "f 和 g 相同——有无数个公共点。", frage: "交点的 x 值：", w1: "令 f(x) = g(x)", w2: "移到一边：", w3: "求解：", keineL: "无解——没有交点", pkt: "交点：", pq: "p-q 公式" },
    fr: { hilfe: "Tape deux fonctions (droites ou paraboles), p. ex. f(x) = x^2 − 3 et g(x) = 2x. On cherche les abscisses des points d’intersection ; sépare-les avec ;. Valeurs non exactes à 2 décimales.", fehl: "Tape f et g comme droite ou parabole, p. ex. x^2 − 3.", gleich: "f et g sont identiques – une infinité de points communs.", frage: "Abscisses des points d’intersection :", w1: "Égaler : f(x) = g(x)", w2: "Tout d’un côté :", w3: "Résoudre :", keineL: "pas de solution – pas d’intersection", pkt: "Points d’intersection :", pq: "formule p-q" },
    ru: { hilfe: "Введи две функции (прямые или параболы), напр. f(x) = x^2 − 3 и g(x) = 2x. Найди x точек пересечения; несколько разделяй ;. Неточные значения — до 2 знаков после запятой.", fehl: "Введи f и g как прямую или параболу, напр. x^2 − 3.", gleich: "f и g совпадают — бесконечно много общих точек.", frage: "x точек пересечения:", w1: "Приравнять: f(x) = g(x)", w2: "Всё в одну сторону:", w3: "Решить:", keineL: "нет решений — нет пересечения", pkt: "Точки пересечения:", pq: "формула p-q" },
    ar: { hilfe: "اكتب دالتين (مستقيمين أو قطعين مكافئين)، مثل f(x) = x^2 − 3 و g(x) = 2x. المطلوب قيم x لنقاط التقاطع؛ افصل بينها بـ ;. القيم غير الدقيقة إلى منزلتين عشريتين.", fehl: "اكتب f و g كمستقيم أو قطع مكافئ، مثل x^2 − 3.", gleich: "f و g متساويتان – نقاط مشتركة لا نهائية.", frage: "قيم x لنقاط التقاطع:", w1: "المساواة: f(x) = g(x)", w2: "كل شيء في طرف واحد:", w3: "الحل:", keineL: "لا حل – لا تقاطع", pkt: "نقاط التقاطع:", pq: "صيغة p-q" },
    ja: { hilfe: "関数を2つ入力してください（直線か放物線）。例：f(x) = x^2 − 3、g(x) = 2x。交点の x 座標を求めます。複数あるときは ; で区切る。割り切れない値は小数第2位まで。", fehl: "f と g を直線か放物線で入力してください。例：x^2 − 3", gleich: "f と g は同じです（共通点は無数）。", frage: "交点の x 座標：", w1: "等しいとおく：f(x) = g(x)", w2: "すべて片側へ：", w3: "解く：", keineL: "解なし – 交点なし", pkt: "交点：", pq: "p-q 公式" },
    pt: { hilfe: "Digite duas funções (retas ou parábolas), ex. f(x) = x^2 − 3 e g(x) = 2x. Procuram-se os valores x dos pontos de interseção; separe vários com ;. Valores não exatos com 2 casas decimais.", fehl: "Digite f e g como reta ou parábola, ex. x^2 − 3.", gleich: "f e g são iguais – infinitos pontos comuns.", frage: "Valores x das interseções:", w1: "Igualar: f(x) = g(x)", w2: "Tudo para um lado:", w3: "Resolver:", keineL: "sem solução – não se cruzam", pkt: "Pontos de interseção:", pq: "fórmula p-q" },
    it: { hilfe: "Scrivi due funzioni (rette o parabole), es. f(x) = x^2 − 3 e g(x) = 2x. Si cercano le x dei punti di intersezione; separane più di una con ;. Valori non esatti con 2 decimali.", fehl: "Scrivi f e g come retta o parabola, es. x^2 − 3.", gleich: "f e g sono uguali – infiniti punti in comune.", frage: "x dei punti di intersezione:", w1: "Uguagliare: f(x) = g(x)", w2: "Tutto da una parte:", w3: "Risolvere:", keineL: "nessuna soluzione – nessuna intersezione", pkt: "Punti di intersezione:", pq: "formula p-q" }
  });
  var K = FK, Zt = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi;
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function lies(s){ var p; try { p = K.parse(String(s).replace(/,/g, ".")); } catch(e){ return null; } return K.grad(p) <= 2 ? p : null; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "f", label: "f(x) =", ph: "x^2 − 3", breit: true }, { k: "g", label: "g(x) =", ph: "2x", breit: true }],
    erstelle: function(w){
      var f = lies(w.f), g = lies(w.g); if(!f || !g) throw { meldung: t("fehl") };
      var d = K.padd(f, K.pneg(g)), gr = K.grad(d); if(gr < 0) throw { meldung: t("gleich") };
      try { K.setLang(window.MS_MATH_LANG || "de"); } catch(e){}
      var dn = d.map(function(c){ return c.n / c.d; }), L = [], weg = '<p class="z">' + esc(t("w1")) + "<br>" + B(esc(K.ptxt(f)) + " = " + esc(K.ptxt(g))) + "</p>";
      weg += '<p class="z">' + esc(t("w2")) + "<br>" + B(esc(K.ptxt(d)) + " = 0") + "</p>";
      if(gr === 0){ weg += '<p class="z"><b>' + esc(t("keineL")) + "</b></p>"; }
      else if(gr === 1){ var x = -dn[0] / dn[1]; L = [x]; weg += '<p class="z">' + esc(t("w3")) + "<br>" + B("x = " + Zt(-dn[0]) + " : " + (dn[1] < 0 ? "(" + Zt(dn[1]) + ")" : Zt(dn[1])) + " = " + Zt(x)) + "</p>"; }
      else {
        var p = dn[1] / dn[2], q = dn[0] / dn[2], D = p * p / 4 - q;
        weg += '<p class="z">' + esc(t("w3")) + " " + esc(t("pq")) + (Math.abs(dn[2] - 1) > 1e-12 ? " (: " + Zt(dn[2]) + ")" : "") + "<br>" + B("x² " + (p < 0 ? "− " + Zt(-p) : "+ " + Zt(p)) + "x " + (q < 0 ? "− " + Zt(-q) : "+ " + Zt(q)) + " = 0") + "<br>" + B("x₁,₂ = " + Zt(-p / 2) + " ± √(" + Zt(p * p / 4) + (q < 0 ? " + " + Zt(-q) : " − " + Zt(q)) + ") = " + Zt(-p / 2) + " ± √" + Zt(D)) + "</p>";
        if(D < -1e-12) weg += '<p class="z"><b>' + esc(t("keineL")) + "</b></p>";
        else if(Math.abs(D) <= 1e-12) L = [-p / 2];
        else L = [-p / 2 - Math.sqrt(D), -p / 2 + Math.sqrt(D)];
      }
      var glatt = L.every(function(x){ return Math.abs(x * 100 - Math.round(x * 100)) < 1e-9; });
      if(L.length) weg += '<p class="z"><b>' + esc(t("pkt")) + "</b> " + L.map(function(x){ return B("(" + Zt(x) + " | " + Zt(K.wertN(f, x)) + ")"); }).join("; ") + "</p>";
      return { aufgabe: B("f(x) = " + esc(K.ptxt(f))) + "&nbsp;&nbsp;&nbsp;" + B("g(x) = " + esc(K.ptxt(g))),
        fragen: [{ art: "menge", label: function(){ return t("frage"); }, soll: L, toleranz: glatt ? 0 : 0.005 }], weg: weg };
    }
  });
})();
