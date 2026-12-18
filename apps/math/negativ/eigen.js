// negativ/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Zwei eigene (auch negative) Zahlen und eine Rechenart → selbst rechnen → prüfen → Lösungsweg mit der passenden Vorzeichenregel.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib zwei Zahlen ein (auch negativ, z. B. −7 oder −2,5) und wähle die Rechenart.", a: "1. Zahl:", b: "2. Zahl:", op: "Rechenart:", fehl: "Bitte zwei Zahlen eingeben, z. B. −7 und 3.", null: "Durch 0 kann man nicht teilen.", erg: "Ergebnis:", minus: "Minus einer Zahl heißt: das Gegenteil dazurechnen.", gleich: "Gleiche Vorzeichen: Beträge addieren, das Vorzeichen bleibt.", versch: "Verschiedene Vorzeichen: kleineren Betrag vom größeren abziehen; das Ergebnis bekommt das Vorzeichen der Zahl mit dem größeren Betrag.", malG: "Gleiche Vorzeichen → Ergebnis positiv.", malV: "Verschiedene Vorzeichen → Ergebnis negativ.", betr: "Beträge rechnen:", null0: "Eine der Zahlen ist 0." },
    en: { hilfe: "Type two numbers (negative too, e.g. −7 or −2.5) and choose the operation.", a: "1st number:", b: "2nd number:", op: "Operation:", fehl: "Please type two numbers, e.g. −7 and 3.", null: "You can’t divide by 0.", erg: "Result:", minus: "Subtracting a number means adding its opposite.", gleich: "Same signs: add the absolute values, the sign stays.", versch: "Different signs: subtract the smaller absolute value from the larger; the result takes the sign of the number with the larger absolute value.", malG: "Same signs → positive result.", malV: "Different signs → negative result.", betr: "Work with the absolute values:", null0: "One of the numbers is 0." },
    es: { hilfe: "Escribe dos números (también negativos, p. ej. −7 o −2,5) y elige la operación.", a: "1.er número:", b: "2.º número:", op: "Operación:", fehl: "Escribe dos números, p. ej. −7 y 3.", null: "No se puede dividir entre 0.", erg: "Resultado:", minus: "Restar un número es sumar su opuesto.", gleich: "Mismo signo: se suman los valores absolutos y se mantiene el signo.", versch: "Signos distintos: se resta el valor absoluto menor del mayor; el resultado lleva el signo del número de mayor valor absoluto.", malG: "Mismo signo → resultado positivo.", malV: "Signos distintos → resultado negativo.", betr: "Con los valores absolutos:", null0: "Uno de los números es 0." },
    zh: { hilfe: "输入两个数（也可以是负数，例如 −7 或 −2.5），并选择运算。", a: "第 1 个数：", b: "第 2 个数：", op: "运算：", fehl: "请输入两个数，例如 −7 和 3。", null: "不能除以 0。", erg: "结果：", minus: "减去一个数等于加上它的相反数。", gleich: "同号：绝对值相加，符号不变。", versch: "异号：用较大的绝对值减较小的；结果取绝对值较大的数的符号。", malG: "同号 → 结果为正。", malV: "异号 → 结果为负。", betr: "先算绝对值：", null0: "其中一个数是 0。" },
    fr: { hilfe: "Tape deux nombres (négatifs aussi, p. ex. −7 ou −2,5) et choisis l’opération.", a: "1er nombre :", b: "2e nombre :", op: "Opération :", fehl: "Tape deux nombres, p. ex. −7 et 3.", null: "On ne peut pas diviser par 0.", erg: "Résultat :", minus: "Soustraire un nombre, c’est ajouter son opposé.", gleich: "Même signe : on additionne les distances à zéro, le signe reste.", versch: "Signes différents : on soustrait la plus petite distance à zéro de la plus grande ; le résultat prend le signe du nombre le plus éloigné de zéro.", malG: "Même signe → résultat positif.", malV: "Signes différents → résultat négatif.", betr: "Calculer avec les distances à zéro :", null0: "L’un des nombres vaut 0." },
    ru: { hilfe: "Введи два числа (можно отрицательные, напр. −7 или −2,5) и выбери действие.", a: "1-е число:", b: "2-е число:", op: "Действие:", fehl: "Введи два числа, напр. −7 и 3.", null: "На 0 делить нельзя.", erg: "Ответ:", minus: "Вычесть число — значит прибавить противоположное.", gleich: "Одинаковые знаки: модули складываем, знак сохраняется.", versch: "Разные знаки: из большего модуля вычитаем меньший; у ответа знак числа с большим модулем.", malG: "Одинаковые знаки → ответ положительный.", malV: "Разные знаки → ответ отрицательный.", betr: "Считаем модули:", null0: "Одно из чисел равно 0." },
    ar: { hilfe: "اكتب عددين (يمكن أن يكونا سالبين، مثل −7 أو −2.5) واختر العملية.", a: "العدد الأول:", b: "العدد الثاني:", op: "العملية:", fehl: "اكتب عددين، مثل −7 و 3.", null: "لا يمكن القسمة على 0.", erg: "النتيجة:", minus: "طرح عدد يعني جمع معكوسه.", gleich: "إشارتان متماثلتان: اجمع القيمتين المطلقتين وتبقى الإشارة.", versch: "إشارتان مختلفتان: اطرح القيمة المطلقة الصغرى من الكبرى؛ وتأخذ النتيجة إشارة العدد ذي القيمة المطلقة الأكبر.", malG: "إشارتان متماثلتان → النتيجة موجبة.", malV: "إشارتان مختلفتان → النتيجة سالبة.", betr: "احسب بالقيم المطلقة:", null0: "أحد العددين يساوي 0." },
    ja: { hilfe: "数を2つ入力し（負の数も可。例：−7、−2.5）、計算の種類を選んでください。", a: "1つ目の数：", b: "2つ目の数：", op: "計算：", fehl: "数を2つ入力してください。例：−7 と 3", null: "0 で割ることはできません。", erg: "答え：", minus: "ひき算は、反対の符号の数をたすのと同じ。", gleich: "同じ符号：絶対値をたし、符号はそのまま。", versch: "ちがう符号：大きい絶対値から小さい絶対値をひき、絶対値の大きいほうの符号をつける。", malG: "同じ符号 → 答えは正。", malV: "ちがう符号 → 答えは負。", betr: "絶対値で計算：", null0: "どちらかの数が 0。" },
    pt: { hilfe: "Digite dois números (também negativos, ex. −7 ou −2,5) e escolha a operação.", a: "1.º número:", b: "2.º número:", op: "Operação:", fehl: "Digite dois números, ex. −7 e 3.", null: "Não se pode dividir por 0.", erg: "Resultado:", minus: "Subtrair um número é somar o seu oposto.", gleich: "Sinais iguais: somam-se os módulos e o sinal fica.", versch: "Sinais diferentes: subtrai-se o módulo menor do maior; o resultado tem o sinal do número de maior módulo.", malG: "Sinais iguais → resultado positivo.", malV: "Sinais diferentes → resultado negativo.", betr: "Calcular com os módulos:", null0: "Um dos números é 0." },
    it: { hilfe: "Scrivi due numeri (anche negativi, es. −7 o −2,5) e scegli l’operazione.", a: "1° numero:", b: "2° numero:", op: "Operazione:", fehl: "Scrivi due numeri, es. −7 e 3.", null: "Non si può dividere per 0.", erg: "Risultato:", minus: "Sottrarre un numero significa sommare il suo opposto.", gleich: "Stesso segno: si sommano i valori assoluti e il segno resta.", versch: "Segni diversi: si sottrae il valore assoluto minore dal maggiore; il risultato prende il segno del numero con valore assoluto maggiore.", malG: "Stesso segno → risultato positivo.", malV: "Segni diversi → risultato negativo.", betr: "Calcolare con i valori assoluti:", null0: "Uno dei numeri è 0." }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function k(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  var OPS = [["+", "+"], ["-", "−"], ["*", "·"], [":", ":"]];
  // Plus-Rechnung a + b mit Regel-Text
  function plusWeg(a, b, z){
    if(a === 0 || b === 0){ z.push(t("null0")); return a + b; }
    var A = Math.abs(a), Bb = Math.abs(b), r = a + b;
    if((a < 0) === (b < 0)){ z.push(t("gleich"), B(Z(A) + " + " + Z(Bb) + " = " + Z(A + Bb) + " → " + Z(r))); }
    else { z.push(t("versch"), B(Z(Math.max(A, Bb)) + " − " + Z(Math.min(A, Bb)) + " = " + Z(Math.abs(r)) + " → " + Z(r))); }
    return r;
  }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "a", label: function(){ return t("a"); }, ph: "−7", zahl: true }, { k: "op", label: function(){ return t("op"); }, optionen: OPS, wert: "-" }, { k: "b", label: function(){ return t("b"); }, ph: "−3", zahl: true }],
    erstelle: function(w){
      var a = L(w.a), b = L(w.b); if(!isFinite(a) || !isFinite(b)) throw { meldung: t("fehl") };
      var op = w.op, zeichen = { "+": "+", "-": "−", "*": "·", ":": ":" }[op], z = [], r;
      var auf = Z(a) + " " + zeichen + " " + k(b);
      if(op === "+"){ z.push(B(auf)); r = plusWeg(a, b, z); }
      else if(op === "-"){ z.push(t("minus"), B(auf + " = " + Z(a) + " + " + k(-b))); r = plusWeg(a, -b, z); }
      else {
        if(op === ":" && b === 0) throw { meldung: t("null") };
        var A = Math.abs(a), Bb = Math.abs(b); r = op === "*" ? a * b : a / b; r = Math.round(r * 1e10) / 1e10;
        z.push(t("betr") + " " + B(Z(A) + " " + zeichen + " " + Z(Bb) + " = " + Z(Math.abs(r))));
        if(r !== 0) z.push(t((a < 0) === (b < 0) ? "malG" : "malV"));
      }
      z.push("<b>" + B(auf + " = " + Z(r)) + "</b>");
      return { aufgabe: B(auf + " = ?"), fragen: [{ art: "zahl", label: function(){ return t("erg"); }, soll: r }], weg: z.map(function(s){ return '<p class="z">' + s + "</p>"; }).join("") };
    }
  });
})();
