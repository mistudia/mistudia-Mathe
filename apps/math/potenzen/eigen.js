// potenzen/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Potenz aⁿ (ganze Hochzahl, auch 0 und negativ; Basis auch Bruch/Dezimalzahl) oder eigene n-te Wurzel → Wert selbst berechnen.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Wähle Potenz oder Wurzel und trage die Zahlen ein. Basis auch als Bruch (1/2) oder Kommazahl; Hochzahl ganzzahlig von −10 bis 12. Nicht glatte Wurzeln auf 2 Nachkommastellen.", art: "Art:", pot: "Potenz aⁿ", wz: "Wurzel ⁿ√a", a: "Basis a =", n: "Hochzahl n =", ra: "Zahl a =", rn: "Wurzelexponent n =", fehl: "Bitte eine Zahl für a und eine ganze Zahl für n eingeben (−10 bis 12).", fw: "Wurzel: n ganzzahlig von 2 bis 10; bei geradem n darf a nicht negativ sein.", null0: "0 hoch 0 bzw. 0 hoch negativ ist nicht festgelegt – wähle andere Zahlen.", wert: "Wert:", ger: "(auf 2 Stellen)", n0: "Jede Zahl (außer 0) hoch 0 ist 1.", neg: "Negative Hochzahl: Kehrwert nehmen.", wzw: "Gesucht ist die Zahl, die {n}-mal mit sich selbst malgenommen {a} ergibt." },
    en: { hilfe: "Choose power or root and enter the numbers. Base also as a fraction (1/2) or decimal; exponent a whole number from −10 to 12. Non-exact roots to 2 decimal places.", art: "Type:", pot: "Power aⁿ", wz: "Root ⁿ√a", a: "Base a =", n: "Exponent n =", ra: "Number a =", rn: "Root index n =", fehl: "Please enter a number for a and a whole number for n (−10 to 12).", fw: "Root: n a whole number from 2 to 10; for even n, a must not be negative.", null0: "0 to the power 0 or a negative power is not defined – choose other numbers.", wert: "Value:", ger: "(2 decimal places)", n0: "Every number (except 0) to the power 0 is 1.", neg: "Negative exponent: take the reciprocal.", wzw: "We want the number that, multiplied by itself {n} times, gives {a}." },
    es: { hilfe: "Elige potencia o raíz y escribe los números. Base también como fracción (1/2) o decimal; exponente entero de −10 a 12. Raíces no exactas con 2 decimales.", art: "Tipo:", pot: "Potencia aⁿ", wz: "Raíz ⁿ√a", a: "Base a =", n: "Exponente n =", ra: "Número a =", rn: "Índice n =", fehl: "Escribe un número para a y un entero para n (−10 a 12).", fw: "Raíz: n entero de 2 a 10; si n es par, a no puede ser negativo.", null0: "0 elevado a 0 o a un negativo no está definido: elige otros números.", wert: "Valor:", ger: "(2 decimales)", n0: "Todo número (salvo 0) elevado a 0 es 1.", neg: "Exponente negativo: tomar el inverso.", wzw: "Buscamos el número que, multiplicado {n} veces por sí mismo, da {a}." },
    zh: { hilfe: "选择乘方或开方并填入数。底数也可以是分数（1/2）或小数；指数为 −10 到 12 的整数。开不尽的方根保留两位小数。", art: "类型：", pot: "乘方 aⁿ", wz: "开方 ⁿ√a", a: "底数 a =", n: "指数 n =", ra: "数 a =", rn: "根指数 n =", fehl: "请为 a 填一个数，为 n 填 −10 到 12 的整数。", fw: "开方：n 为 2 到 10 的整数；n 为偶数时 a 不能为负。", null0: "0 的 0 次方或负数次方没有定义——请换别的数。", wert: "值：", ger: "（两位小数）", n0: "任何数（0 除外）的 0 次方都是 1。", neg: "负指数：取倒数。", wzw: "求自乘 {n} 次等于 {a} 的数。" },
    fr: { hilfe: "Choisis puissance ou racine et entre les nombres. Base aussi en fraction (1/2) ou décimal ; exposant entier de −10 à 12. Racines non exactes à 2 décimales.", art: "Type :", pot: "Puissance aⁿ", wz: "Racine ⁿ√a", a: "Base a =", n: "Exposant n =", ra: "Nombre a =", rn: "Indice n =", fehl: "Entre un nombre pour a et un entier pour n (−10 à 12).", fw: "Racine : n entier de 2 à 10 ; si n est pair, a ne doit pas être négatif.", null0: "0 puissance 0 ou négative n’est pas défini – choisis d’autres nombres.", wert: "Valeur :", ger: "(2 décimales)", n0: "Tout nombre (sauf 0) puissance 0 vaut 1.", neg: "Exposant négatif : prendre l’inverse.", wzw: "On cherche le nombre qui, multiplié {n} fois par lui-même, donne {a}." },
    ru: { hilfe: "Выбери степень или корень и введи числа. Основание можно дробью (1/2) или десятичным; показатель — целое от −10 до 12. Неточные корни — до 2 знаков.", art: "Вид:", pot: "Степень aⁿ", wz: "Корень ⁿ√a", a: "Основание a =", n: "Показатель n =", ra: "Число a =", rn: "Степень корня n =", fehl: "Введи число a и целое n (от −10 до 12).", fw: "Корень: n целое от 2 до 10; при чётном n число a не может быть отрицательным.", null0: "0 в степени 0 или в отрицательной степени не определено — выбери другие числа.", wert: "Значение:", ger: "(2 знака)", n0: "Любое число (кроме 0) в степени 0 равно 1.", neg: "Отрицательный показатель: берём обратное число.", wzw: "Ищем число, которое, умноженное само на себя {n} раз, даёт {a}." },
    ar: { hilfe: "اختر قوة أو جذرًا واكتب الأعداد. الأساس يمكن أن يكون كسرًا (1/2) أو عشريًا؛ والأس عدد صحيح من −10 إلى 12. الجذور غير الدقيقة إلى منزلتين.", art: "النوع:", pot: "قوة aⁿ", wz: "جذر ⁿ√a", a: "الأساس a =", n: "الأس n =", ra: "العدد a =", rn: "دليل الجذر n =", fehl: "اكتب عددًا لـ a وعددًا صحيحًا لـ n (من −10 إلى 12).", fw: "الجذر: n عدد صحيح من 2 إلى 10؛ وإذا كان n زوجيًا فلا يكون a سالبًا.", null0: "0 أس 0 أو أس سالب غير معرّف – اختر أعدادًا أخرى.", wert: "القيمة:", ger: "(منزلتان عشريتان)", n0: "كل عدد (ما عدا 0) أس 0 يساوي 1.", neg: "الأس السالب: نأخذ المقلوب.", wzw: "نبحث عن العدد الذي إذا ضُرب في نفسه {n} مرات أعطى {a}." },
    ja: { hilfe: "累乗か累乗根を選び、数を入力してください。底は分数（1/2）や小数も可。指数は −10〜12 の整数。割り切れない根は小数第2位まで。", art: "種類：", pot: "累乗 aⁿ", wz: "累乗根 ⁿ√a", a: "底 a =", n: "指数 n =", ra: "数 a =", rn: "根の指数 n =", fehl: "a には数、n には −10〜12 の整数を入力してください。", fw: "累乗根：n は 2〜10 の整数。n が偶数のとき a は負にできません。", null0: "0 の 0 乗や負の指数は定義されていません。別の数にしてください。", wert: "値：", ger: "（小数第2位まで）", n0: "0 以外の数の 0 乗は 1。", neg: "指数が負：逆数をとる。", wzw: "{n} 回かけると {a} になる数を求める。" },
    pt: { hilfe: "Escolha potência ou raiz e digite os números. Base também como fração (1/2) ou decimal; expoente inteiro de −10 a 12. Raízes não exatas com 2 casas.", art: "Tipo:", pot: "Potência aⁿ", wz: "Raiz ⁿ√a", a: "Base a =", n: "Expoente n =", ra: "Número a =", rn: "Índice n =", fehl: "Digite um número para a e um inteiro para n (−10 a 12).", fw: "Raiz: n inteiro de 2 a 10; com n par, a não pode ser negativo.", null0: "0 elevado a 0 ou a um negativo não está definido – escolha outros números.", wert: "Valor:", ger: "(2 casas decimais)", n0: "Todo número (exceto 0) elevado a 0 é 1.", neg: "Expoente negativo: tomar o inverso.", wzw: "Procura-se o número que, multiplicado {n} vezes por si mesmo, dá {a}." },
    it: { hilfe: "Scegli potenza o radice e scrivi i numeri. Base anche come frazione (1/2) o decimale; esponente intero da −10 a 12. Radici non esatte con 2 decimali.", art: "Tipo:", pot: "Potenza aⁿ", wz: "Radice ⁿ√a", a: "Base a =", n: "Esponente n =", ra: "Numero a =", rn: "Indice n =", fehl: "Scrivi un numero per a e un intero per n (da −10 a 12).", fw: "Radice: n intero da 2 a 10; con n pari, a non può essere negativo.", null0: "0 elevato a 0 o a un negativo non è definito – scegli altri numeri.", wert: "Valore:", ger: "(2 decimali)", n0: "Ogni numero (tranne 0) elevato a 0 fa 1.", neg: "Esponente negativo: si prende il reciproco.", wzw: "Si cerca il numero che, moltiplicato {n} volte per sé stesso, dà {a}." }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function hoch(n){ return String(n).replace("-", "⁻").split("").map(function(c){ return c === "⁻" ? c : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; }).join(""); }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var r = a % b; a = b; b = r; } return a || 1; }
  // Zahl als exakter Bruch (für die Anzeige von a, Kehrwert und Ergebnis)
  function br(v){ for(var q = 1; q <= 1e6; q *= 10){ var p = Math.round(v * q); if(Math.abs(p - v * q) < 1e-9){ var g = ggt(p, q); return { p: p / g, q: q / g }; } } return null; }
  function bt(v){ var b = br(v); if(!b || b.q === 1 || b.q > 10000) return Z(v); return (b.p < 0 ? "−" : "") + Math.abs(b.p) + "/" + b.q; }
  function kl(s, v){ return v < 0 || /\//.test(s) ? "(" + s + ")" : s; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "art", label: function(){ return t("art"); }, optionen: function(){ return [["pot", t("pot")], ["wz", t("wz")]]; }, wert: "pot" },
      { k: "a", label: function(w){ return t(w.art === "wz" ? "ra" : "a"); }, ph: "2", zahl: true },
      { k: "n", label: function(w){ return t(w.art === "wz" ? "rn" : "n"); }, ph: "5", zahl: true }],
    erstelle: function(w){
      var a = L(w.a), n = L(w.n);
      if(!isFinite(a) || !Number.isInteger(n)) throw { meldung: t("fehl") };
      var as = kl(bt(a), a);
      if(w.art === "wz"){
        if(n < 2 || n > 10 || (a < 0 && n % 2 === 0)) throw { meldung: t("fw") };
        var r = Math.sign(a) * Math.pow(Math.abs(a), 1 / n), rr = Math.round(r), glatt = Math.abs(Math.pow(rr, n) - a) < 1e-9;
        if(glatt) r = rr; var r2 = glatt ? r : Math.round(r * 100) / 100;
        var weg = '<p class="z">' + t("wzw", { n: n, a: Z(a) }) + '</p><p class="z">' + B((n === 2 ? "√" : hoch(n) + "√") + Z(a) + (glatt ? " = " + Z(r) : " ≈ " + Z(r2))) + "</p>" + (glatt ? '<p class="z">' + B("(" + Z(r) + ")" + hoch(n) + " = " + Z(a)) + "</p>" : "");
        return { aufgabe: B((n === 2 ? "√" : hoch(n) + "√") + Z(a) + " = ?"), fragen: [{ art: "zahl", label: t("wert") + (glatt ? "" : " " + t("ger")), soll: r2, toleranz: glatt ? 0 : 0.0051 }], weg: weg };
      }
      if(n < -10 || n > 12) throw { meldung: t("fehl") };
      if(a === 0 && n <= 0) throw { meldung: t("null0") };
      var v = Math.pow(a, n), z = [];
      if(n === 0) z.push(t("n0"), B(as + "⁰ = 1"));
      else {
        var m = Math.abs(n), basis = n < 0 ? kl(bt(1 / a), 1 / a) : as;
        if(n < 0){ z.push(t("neg"), B(as + hoch(n) + " = (1/" + as.replace(/^\((.*)\)$/, "$1") + ")" + hoch(m) + " = " + basis + hoch(m))); }
        if(m <= 8 && m > 1) z.push(B(basis + hoch(m) + " = " + Array(m + 1).join(basis + " · ").slice(0, -3)));
        z.push("<b>" + B(as + hoch(n) + " = " + bt(v)) + "</b>");
      }
      return { aufgabe: B(as + hoch(n) + " = ?"), fragen: [{ art: "zahl", label: t("wert"), soll: v, anzeige: bt(v) }], weg: z.map(function(s){ return '<p class="z">' + s + "</p>"; }).join("") };
    }
  });
})();
