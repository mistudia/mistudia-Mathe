// gleichungssysteme/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigenes lineares Gleichungssystem mit zwei Unbekannten → x und y selbst bestimmen → prüfen → Lösungsweg (Additionsverfahren).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Trage die Zahlen deines Gleichungssystems ein: I: a₁·x + b₁·y = c₁ und II: a₂·x + b₂·y = c₂ (auch Kommazahlen und Brüche wie 1/2).", fehl: "Bitte überall eine Zahl eintragen.", keine: "Die beiden Gleichungen haben keine einzige gemeinsame Lösung (parallele Geraden) – wähle andere Zahlen.", alle: "Die beiden Gleichungen sind gleichwertig – unendlich viele Lösungen. Wähle andere Zahlen.", w1: "I mit {b2} und II mit {b1} malnehmen, dann II von I abziehen – y fällt weg:", w2: "x in I einsetzen und nach y auflösen:", r: "gerundet" },
    en: { hilfe: "Enter the numbers of your system: I: a₁·x + b₁·y = c₁ and II: a₂·x + b₂·y = c₂ (decimals and fractions like 1/2 work too).", fehl: "Please enter a number in every field.", keine: "The two equations have no common solution (parallel lines) – choose other numbers.", alle: "The two equations are equivalent – infinitely many solutions. Choose other numbers.", w1: "Multiply I by {b2} and II by {b1}, then subtract II from I – y disappears:", w2: "Substitute x into I and solve for y:", r: "rounded" },
    es: { hilfe: "Escribe los números de tu sistema: I: a₁·x + b₁·y = c₁ y II: a₂·x + b₂·y = c₂ (también decimales y fracciones como 1/2).", fehl: "Escribe un número en cada campo.", keine: "Las dos ecuaciones no tienen ninguna solución común (rectas paralelas): elige otros números.", alle: "Las dos ecuaciones son equivalentes: infinitas soluciones. Elige otros números.", w1: "Multiplica I por {b2} y II por {b1}; después resta II de I y desaparece y:", w2: "Sustituye x en I y despeja y:", r: "redondeado" },
    zh: { hilfe: "填入方程组的数：I：a₁·x + b₁·y = c₁，II：a₂·x + b₂·y = c₂（也可以用小数和 1/2 这样的分数）。", fehl: "请在每一栏填一个数。", keine: "两个方程没有公共解（两条直线平行）——请换别的数。", alle: "两个方程等价——有无数个解。请换别的数。", w1: "I 乘以 {b2}，II 乘以 {b1}，再用 I 减去 II —— y 被消去：", w2: "把 x 代入 I，求出 y：", r: "约等于" },
    fr: { hilfe: "Entre les nombres de ton système : I : a₁·x + b₁·y = c₁ et II : a₂·x + b₂·y = c₂ (décimaux et fractions comme 1/2 possibles).", fehl: "Entre un nombre dans chaque case.", keine: "Les deux équations n’ont aucune solution commune (droites parallèles) – choisis d’autres nombres.", alle: "Les deux équations sont équivalentes – une infinité de solutions. Choisis d’autres nombres.", w1: "Multiplier I par {b2} et II par {b1}, puis soustraire II de I – y disparaît :", w2: "Remplacer x dans I et résoudre en y :", r: "arrondi" },
    ru: { hilfe: "Введи числа своей системы: I: a₁·x + b₁·y = c₁ и II: a₂·x + b₂·y = c₂ (можно десятичные и дроби вроде 1/2).", fehl: "Введи число в каждое поле.", keine: "У уравнений нет общего решения (параллельные прямые) — выбери другие числа.", alle: "Уравнения равносильны — бесконечно много решений. Выбери другие числа.", w1: "Умножить I на {b2}, II на {b1} и вычесть II из I — y исчезает:", w2: "Подставить x в I и выразить y:", r: "округлено" },
    ar: { hilfe: "اكتب أعداد نظامك: I: a₁·x + b₁·y = c₁ و II: a₂·x + b₂·y = c₂ (يمكن أيضًا أعداد عشرية وكسور مثل 1/2).", fehl: "اكتب عددًا في كل حقل.", keine: "ليس للمعادلتين حل مشترك (مستقيمان متوازيان) – اختر أعدادًا أخرى.", alle: "المعادلتان متكافئتان – حلول لا نهائية. اختر أعدادًا أخرى.", w1: "اضرب I في {b2} و II في {b1}، ثم اطرح II من I – يختفي y:", w2: "عوّض x في I وحُلّ بالنسبة لـ y:", r: "مقرّب" },
    ja: { hilfe: "連立方程式の数を入力してください：I：a₁·x + b₁·y = c₁、II：a₂·x + b₂·y = c₂（小数や 1/2 のような分数も可）。", fehl: "すべての欄に数を入力してください。", keine: "2つの式には共通の解がありません（平行な直線）。別の数にしてください。", alle: "2つの式は同じ内容です（解は無数）。別の数にしてください。", w1: "I に {b2}、II に {b1} をかけて、I から II をひく（y が消える）：", w2: "x を I に代入して y を求める：", r: "四捨五入" },
    pt: { hilfe: "Digite os números do seu sistema: I: a₁·x + b₁·y = c₁ e II: a₂·x + b₂·y = c₂ (decimais e frações como 1/2 também).", fehl: "Digite um número em cada campo.", keine: "As duas equações não têm nenhuma solução comum (retas paralelas) – escolha outros números.", alle: "As duas equações são equivalentes – infinitas soluções. Escolha outros números.", w1: "Multiplique I por {b2} e II por {b1}, depois subtraia II de I – o y some:", w2: "Substitua x em I e resolva para y:", r: "arredondado" },
    it: { hilfe: "Scrivi i numeri del tuo sistema: I: a₁·x + b₁·y = c₁ e II: a₂·x + b₂·y = c₂ (anche decimali e frazioni come 1/2).", fehl: "Scrivi un numero in ogni campo.", keine: "Le due equazioni non hanno alcuna soluzione comune (rette parallele) – scegli altri numeri.", alle: "Le due equazioni sono equivalenti – infinite soluzioni. Scegli altri numeri.", w1: "Moltiplica I per {b2} e II per {b1}, poi sottrai II da I – la y sparisce:", w2: "Sostituisci x in I e ricava y:", r: "arrotondato" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function k(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  function glg(a, b, c){ var s = (a === 0 ? "" : (a === 1 ? "" : a === -1 ? "−" : Z(a)) + "x"); if(b !== 0) s += (s ? (b < 0 ? " − " : " + ") + (Math.abs(b) === 1 ? "" : Z(Math.abs(b))) : (b === 1 ? "" : b === -1 ? "−" : Z(b))) + "y"; return (s || "0") + " = " + Z(c); }
  var F = [["a1", "a₁", "2"], ["b1", "b₁", "3"], ["c1", "c₁", "12"], ["a2", "a₂", "1"], ["b2", "b₂", "−1"], ["c2", "c₂", "1"]];
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: F.map(function(f){ return { k: f[0], label: f[1], ph: f[2], zahl: true }; }),
    erstelle: function(w){
      var v = {}; F.forEach(function(f){ v[f[0]] = L(w[f[0]]); });
      if(F.some(function(f){ return !isFinite(v[f[0]]); })) throw { meldung: t("fehl") };
      var a1 = v.a1, b1 = v.b1, c1 = v.c1, a2 = v.a2, b2 = v.b2, c2 = v.c2, D = a1 * b2 - a2 * b1;
      if(Math.abs(D) < 1e-12){ var r1 = a1 * c2 - a2 * c1, r2 = b1 * c2 - b2 * c1; throw { meldung: Math.abs(r1) < 1e-12 && Math.abs(r2) < 1e-12 ? t("alle") : t("keine") }; }
      var x = (c1 * b2 - c2 * b1) / D, y = Math.abs(b1) > 1e-12 ? (c1 - a1 * x) / b1 : (c2 - a2 * x) / b2;
      var glatt = function(u){ return Math.abs(u * 100 - Math.round(u * 100)) < 1e-9; };
      var weg = '<p class="z">' + B("I: " + glg(a1, b1, c1)) + "<br>" + B("II: " + glg(a2, b2, c2)) + "</p>";
      weg += '<p class="z">' + t("w1", { b1: k(b1), b2: k(b2) }) + "<br>" + B(Z(a1 * b2) + "x − " + k(a2 * b1) + "x = " + Z(c1 * b2) + " − " + k(c2 * b1)) + "<br>" + B(Z(D) + "x = " + Z(c1 * b2 - c2 * b1)) + "<br>" + B("x = " + Z(c1 * b2 - c2 * b1) + " : " + k(D) + " = " + Z(x)) + "</p>";
      var bi = Math.abs(b1) > 1e-12;
      weg += '<p class="z">' + t("w2") + "<br>" + B((bi ? Z(a1) + " · " + k(x) + " + " + Z(b1) + "y = " + Z(c1) : Z(a2) + " · " + k(x) + " + " + Z(b2) + "y = " + Z(c2))) + "<br>" + B("y = " + Z(y)) + "</p>";
      weg += '<p class="z"><b>' + B("L = { (" + Z(x) + " | " + Z(y) + ") }") + "</b></p>";
      var rund = glatt(x) && glatt(y) ? "" : " (" + t("r") + ")";
      return { aufgabe: B("I: " + glg(a1, b1, c1)) + "<br>" + B("II: " + glg(a2, b2, c2)),
        fragen: [{ art: "zahl", label: "x =" + rund, soll: x, toleranz: rund ? 0.005 : 0 }, { art: "zahl", label: "y =" + rund, soll: y, toleranz: rund ? 0.005 : 0 }], weg: weg };
    }
  });
})();
