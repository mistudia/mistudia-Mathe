// logarithmus/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigener Logarithmus log_b(x) oder eigene Exponentialgleichung bˣ = c → Wert selbst bestimmen → prüfen → Lösungsweg
// (glatt: „b hoch wie viel ist x?“; sonst lg x : lg b, auf 2 Nachkommastellen).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Wähle Logarithmus oder Gleichung und trage Basis und Zahl ein (Basis > 0 und ≠ 1, Zahl > 0; auch Brüche wie 1/8). Nicht glatte Ergebnisse auf 2 Nachkommastellen.", art: "Art:", log: "Logarithmus log_b(x)", gl: "Gleichung bˣ = c", b: "Basis b =", x: "Zahl x =", c: "Zahl c =", fehl: "Basis: positive Zahl ≠ 1; Zahl: positive Zahl.", erg: "Wert:", ger: "(auf 2 Stellen)", frage: "Frage: {b} hoch wie viel ergibt {x}?", weil: "denn", nicht: "Kein glatter Wert – mit dem Taschenrechner (Basiswechsel):", gl1: "Beide Seiten logarithmieren: x = log_b(c)" },
    en: { hilfe: "Choose logarithm or equation and enter base and number (base > 0 and ≠ 1, number > 0; fractions like 1/8 work too). Non-exact results to 2 decimal places.", art: "Type:", log: "Logarithm log_b(x)", gl: "Equation bˣ = c", b: "Base b =", x: "Number x =", c: "Number c =", fehl: "Base: positive number ≠ 1; number: positive number.", erg: "Value:", ger: "(2 decimal places)", frage: "Question: {b} to the power of what gives {x}?", weil: "because", nicht: "Not exact – with a calculator (change of base):", gl1: "Take logarithms: x = log_b(c)" },
    es: { hilfe: "Elige logaritmo o ecuación y escribe base y número (base > 0 y ≠ 1, número > 0; también fracciones como 1/8). Resultados no exactos con 2 decimales.", art: "Tipo:", log: "Logaritmo log_b(x)", gl: "Ecuación bˣ = c", b: "Base b =", x: "Número x =", c: "Número c =", fehl: "Base: número positivo ≠ 1; número: positivo.", erg: "Valor:", ger: "(2 decimales)", frage: "Pregunta: ¿{b} elevado a cuánto da {x}?", weil: "porque", nicht: "No es exacto – con calculadora (cambio de base):", gl1: "Tomar logaritmos: x = log_b(c)" },
    zh: { hilfe: "选择对数或方程，并填入底数和数（底数 > 0 且 ≠ 1，数 > 0；也可以是 1/8 这样的分数）。不整齐的结果保留两位小数。", art: "类型：", log: "对数 log_b(x)", gl: "方程 bˣ = c", b: "底数 b =", x: "数 x =", c: "数 c =", fehl: "底数：不等于 1 的正数；数：正数。", erg: "值：", ger: "（两位小数）", frage: "问题：{b} 的几次方等于 {x}？", weil: "因为", nicht: "不是整齐的数——用计算器（换底公式）：", gl1: "两边取对数：x = log_b(c)" },
    fr: { hilfe: "Choisis logarithme ou équation et entre la base et le nombre (base > 0 et ≠ 1, nombre > 0 ; fractions comme 1/8 possibles). Résultats non exacts à 2 décimales.", art: "Type :", log: "Logarithme log_b(x)", gl: "Équation bˣ = c", b: "Base b =", x: "Nombre x =", c: "Nombre c =", fehl: "Base : nombre positif ≠ 1 ; nombre : positif.", erg: "Valeur :", ger: "(2 décimales)", frage: "Question : {b} à quelle puissance donne {x} ?", weil: "car", nicht: "Pas exact – à la calculatrice (changement de base) :", gl1: "Prendre le logarithme : x = log_b(c)" },
    ru: { hilfe: "Выбери логарифм или уравнение и введи основание и число (основание > 0 и ≠ 1, число > 0; можно дроби вроде 1/8). Неточные ответы — до 2 знаков.", art: "Вид:", log: "Логарифм log_b(x)", gl: "Уравнение bˣ = c", b: "Основание b =", x: "Число x =", c: "Число c =", fehl: "Основание: положительное число ≠ 1; число: положительное.", erg: "Значение:", ger: "(2 знака)", frage: "Вопрос: в какую степень нужно возвести {b}, чтобы получить {x}?", weil: "так как", nicht: "Неточное значение — на калькуляторе (переход к другому основанию):", gl1: "Логарифмируем: x = log_b(c)" },
    ar: { hilfe: "اختر لوغاريتمًا أو معادلة واكتب الأساس والعدد (الأساس > 0 و ≠ 1، والعدد > 0؛ يمكن كسور مثل 1/8). النتائج غير الدقيقة إلى منزلتين.", art: "النوع:", log: "لوغاريتم log_b(x)", gl: "معادلة bˣ = c", b: "الأساس b =", x: "العدد x =", c: "العدد c =", fehl: "الأساس: عدد موجب ≠ 1؛ العدد: موجب.", erg: "القيمة:", ger: "(منزلتان عشريتان)", frage: "السؤال: {b} أس كم يعطي {x}؟", weil: "لأن", nicht: "ليست قيمة دقيقة – بالآلة الحاسبة (تغيير الأساس):", gl1: "نأخذ اللوغاريتم: x = log_b(c)" },
    ja: { hilfe: "対数か方程式を選び、底と数を入力してください（底 > 0 かつ ≠ 1、数 > 0。1/8 のような分数も可）。割り切れない答えは小数第2位まで。", art: "種類：", log: "対数 log_b(x)", gl: "方程式 bˣ = c", b: "底 b =", x: "数 x =", c: "数 c =", fehl: "底：1 以外の正の数、数：正の数。", erg: "値：", ger: "（小数第2位まで）", frage: "問い：{b} を何乗すると {x} になる？", weil: "なぜなら", nicht: "割り切れない値 – 電卓で（底の変換）：", gl1: "両辺の対数をとる：x = log_b(c)" },
    pt: { hilfe: "Escolha logaritmo ou equação e digite base e número (base > 0 e ≠ 1, número > 0; frações como 1/8 também). Resultados não exatos com 2 casas.", art: "Tipo:", log: "Logaritmo log_b(x)", gl: "Equação bˣ = c", b: "Base b =", x: "Número x =", c: "Número c =", fehl: "Base: número positivo ≠ 1; número: positivo.", erg: "Valor:", ger: "(2 casas decimais)", frage: "Pergunta: {b} elevado a quanto dá {x}?", weil: "porque", nicht: "Não é exato – na calculadora (mudança de base):", gl1: "Aplicar logaritmo: x = log_b(c)" },
    it: { hilfe: "Scegli logaritmo o equazione e scrivi base e numero (base > 0 e ≠ 1, numero > 0; anche frazioni come 1/8). Risultati non esatti con 2 decimali.", art: "Tipo:", log: "Logaritmo log_b(x)", gl: "Equazione bˣ = c", b: "Base b =", x: "Numero x =", c: "Numero c =", fehl: "Base: numero positivo ≠ 1; numero: positivo.", erg: "Valore:", ger: "(2 decimali)", frage: "Domanda: {b} elevato a quanto dà {x}?", weil: "perché", nicht: "Non esatto – con la calcolatrice (cambio di base):", gl1: "Si applica il logaritmo: x = log_b(c)" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function hoch(e){ return String(e).replace("-", "⁻").split("").map(function(c){ return c === "⁻" ? c : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; }).join(""); }
  // glatter Exponent p/q (q ≤ 4, |p| ≤ 40) mit b^(p/q) = x?
  function glatt(b, x){ for(var q = 1; q <= 4; q++) for(var p = -40; p <= 40; p++){ if(Math.abs(Math.pow(b, p / q) - x) <= 1e-9 * Math.max(1, x)) return { p: p, q: q }; } return null; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "art", label: function(){ return t("art"); }, optionen: function(){ return [["log", t("log")], ["gl", t("gl")]]; }, wert: "log" },
      { k: "b", label: function(){ return t("b"); }, ph: "2", zahl: true }, { k: "x", label: function(w){ return t(w.art === "gl" ? "c" : "x"); }, ph: "32", zahl: true }],
    erstelle: function(w){
      var b = L(w.b), x = L(w.x); if(!(b > 0) || b === 1 || !(x > 0)) throw { meldung: t("fehl") };
      var g = glatt(b, x), v = Math.log(x) / Math.log(b), bs = Z(b), xs = Z(x), z = [];
      var auf = w.art === "gl" ? bs + "ˣ = " + xs : "log" + "<sub>" + bs + "</sub>(" + xs + ")";
      if(w.art === "gl") z.push(B(t("gl1").replace("log_b(c)", "log<sub>" + bs + "</sub>(" + xs + ")")));
      if(g){ var ex = g.q === 1 ? String(g.p) : g.p + "/" + g.q; v = g.p / g.q;
        z.push(t("frage", { b: bs, x: xs }), B((w.art === "gl" ? "x" : "log<sub>" + bs + "</sub>(" + xs + ")") + " = " + (g.q === 1 ? Z(v) : (g.p < 0 ? "−" : "") + Math.abs(g.p) + "/" + g.q)) + ", " + t("weil") + " " + B((g.q === 1 ? bs + hoch(ex) : bs + "^(" + ex.replace("-", "−") + ")") + " = " + xs)); }
      else { z.push(t("nicht"), B((w.art === "gl" ? "x" : "log<sub>" + bs + "</sub>(" + xs + ")") + " = lg " + xs + " : lg " + bs + " ≈ " + Z(Math.round(v * 100) / 100))); }
      return { aufgabe: B(auf) + (w.art === "gl" ? "" : " = ?"), fragen: [{ art: "zahl", label: (w.art === "gl" ? "x = " : t("erg") + " ") + (g ? "" : t("ger")), soll: g ? v : Math.round(v * 100) / 100, toleranz: g ? 0 : 0.0051 }],
        weg: z.map(function(s){ return '<p class="z">' + s + "</p>"; }).join("") };
    }
  });
})();
