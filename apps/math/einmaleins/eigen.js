// einmaleins/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben des kleinen Einmaleins (/eigene-aufgabe.js)
// Eigene Mal- oder Geteilt-Aufgabe (Zahlen bis 20) → selbst rechnen → prüfen → Rechenweg mit einem passenden Trick
// (Zerlegen über 5 oder 10, mal 9 als mal 10 minus einmal, Umkehraufgabe beim Teilen).
// Der Reiter „Üben“ (#eeS_ueben) wird von tabs.js erst nach DOMContentLoaded gebaut → hier kurz darauf warten.
(function(){
  "use strict";
  if(!window.MS_EIGEN || /[?&]gross=1\b/.test(location.search) || window.MS_EMBED) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Denk dir eine Mal- oder Geteilt-Aufgabe aus (Zahlen von 0 bis 20). Beim Teilen muss es glatt aufgehen.", a: "Zahl 1 =", op: "Rechenart", b: "Zahl 2 =", mal: "· mal", durch: ": geteilt", fehl: "Bitte ganze Zahlen von 0 bis 20 eingeben.", f0: "Durch 0 kann man nicht teilen.", frest: "{a} : {b} geht nicht glatt auf – wähle andere Zahlen.", z5: "Zerlegen über 5:", z10: "Zerlegen über 10:", n9: "Mal 9 = mal 10 und einmal weniger:", kern: "Kernaufgabe:", umk: "Umkehraufgabe: Welche Zahl mal {b} ergibt {a}?", tausch: "Tauschaufgabe:" },
    en: { hilfe: "Make up a times or division fact (numbers from 0 to 20). A division must work out exactly.", a: "Number 1 =", op: "Operation", b: "Number 2 =", mal: "· times", durch: ": divided by", fehl: "Please type whole numbers from 0 to 20.", f0: "You can’t divide by 0.", frest: "{a} : {b} doesn’t work out exactly – choose other numbers.", z5: "Split over 5:", z10: "Split over 10:", n9: "Times 9 = times 10 minus once:", kern: "Core fact:", umk: "Inverse: which number times {b} makes {a}?", tausch: "Swap the factors:" },
    es: { hilfe: "Inventa una multiplicación o una división (números del 0 al 20). La división tiene que ser exacta.", a: "Número 1 =", op: "Operación", b: "Número 2 =", mal: "· por", durch: ": entre", fehl: "Escribe números enteros del 0 al 20.", f0: "No se puede dividir entre 0.", frest: "{a} : {b} no es exacta – elige otros números.", z5: "Descomponer con el 5:", z10: "Descomponer con el 10:", n9: "Por 9 = por 10 y una vez menos:", kern: "Tabla básica:", umk: "Operación inversa: ¿qué número por {b} da {a}?", tausch: "Cambiar el orden:" },
    zh: { hilfe: "自己出一道乘法或除法题（0 到 20 的数）。除法必须能整除。", a: "数 1 =", op: "运算", b: "数 2 =", mal: "· 乘", durch: ": 除以", fehl: "请输入 0 到 20 的整数。", f0: "不能除以 0。", frest: "{a} : {b} 不能整除——换别的数吧。", z5: "借助 5 拆分：", z10: "借助 10 拆分：", n9: "乘 9 = 乘 10 再减一份：", kern: "基本口诀：", umk: "逆运算：几乘 {b} 得 {a}？", tausch: "交换因数：" },
    fr: { hilfe: "Invente une multiplication ou une division (nombres de 0 à 20). La division doit tomber juste.", a: "Nombre 1 =", op: "Opération", b: "Nombre 2 =", mal: "· fois", durch: ": divisé par", fehl: "Tape des nombres entiers de 0 à 20.", f0: "On ne peut pas diviser par 0.", frest: "{a} : {b} ne tombe pas juste – choisis d’autres nombres.", z5: "Décomposer avec 5 :", z10: "Décomposer avec 10 :", n9: "Fois 9 = fois 10 moins une fois :", kern: "Table de base :", umk: "Opération inverse : quel nombre fois {b} donne {a} ?", tausch: "Échanger les facteurs :" },
    ru: { hilfe: "Придумай пример на умножение или деление (числа от 0 до 20). Деление должно быть без остатка.", a: "Число 1 =", op: "Действие", b: "Число 2 =", mal: "· умножить", durch: ": разделить", fehl: "Введи целые числа от 0 до 20.", f0: "На 0 делить нельзя.", frest: "{a} : {b} не делится нацело — выбери другие числа.", z5: "Разложить через 5:", z10: "Разложить через 10:", n9: "Умножить на 9 = на 10 и один раз меньше:", kern: "Базовый пример:", umk: "Обратное действие: какое число на {b} даёт {a}?", tausch: "Переставить множители:" },
    ar: { hilfe: "ابتكر مسألة ضرب أو قسمة (أعداد من 0 إلى 20). يجب أن تكون القسمة بلا باقٍ.", a: "العدد 1 =", op: "العملية", b: "العدد 2 =", mal: "· ضرب", durch: ": قسمة", fehl: "اكتب أعدادًا صحيحة من 0 إلى 20.", f0: "لا يمكن القسمة على 0.", frest: "{a} : {b} لا تنقسم بلا باقٍ – اختر أعدادًا أخرى.", z5: "التفكيك عبر 5:", z10: "التفكيك عبر 10:", n9: "الضرب في 9 = الضرب في 10 ناقص مرة:", kern: "مسألة أساسية:", umk: "العملية العكسية: أي عدد ضرب {b} يعطي {a}؟", tausch: "تبديل العاملين:" },
    ja: { hilfe: "かけ算かわり算の問題を自分で作ろう（0〜20 の数）。わり算はわり切れるものにしてね。", a: "数 1 =", op: "計算", b: "数 2 =", mal: "· かける", durch: ": わる", fehl: "0〜20 の整数を入力してください。", f0: "0 ではわれません。", frest: "{a} : {b} はわり切れません。別の数にしてね。", z5: "5 で分ける：", z10: "10 で分ける：", n9: "9 のだん = 10 のだんから 1 つ分ひく：", kern: "九九：", umk: "逆にして考える：□ × {b} = {a} の □ は？", tausch: "かける順番を入れかえる：" },
    pt: { hilfe: "Invente uma multiplicação ou uma divisão (números de 0 a 20). A divisão tem que ser exata.", a: "Número 1 =", op: "Operação", b: "Número 2 =", mal: "· vezes", durch: ": dividido por", fehl: "Digite números inteiros de 0 a 20.", f0: "Não se pode dividir por 0.", frest: "{a} : {b} não é exata – escolha outros números.", z5: "Decompor com o 5:", z10: "Decompor com o 10:", n9: "Vezes 9 = vezes 10 menos uma vez:", kern: "Tabuada básica:", umk: "Operação inversa: que número vezes {b} dá {a}?", tausch: "Trocar a ordem:" },
    it: { hilfe: "Inventa una moltiplicazione o una divisione (numeri da 0 a 20). La divisione deve essere esatta.", a: "Numero 1 =", op: "Operazione", b: "Numero 2 =", mal: "· per", durch: ": diviso", fehl: "Scrivi numeri interi da 0 a 20.", f0: "Non si può dividere per 0.", frest: "{a} : {b} non è esatta – scegli altri numeri.", z5: "Scomporre con il 5:", z10: "Scomporre con il 10:", n9: "Per 9 = per 10 meno una volta:", kern: "Tabellina di base:", umk: "Operazione inversa: quale numero per {b} dà {a}?", tausch: "Scambiare i fattori:" }
  });
  var B = MS_EIGEN.bdi;
  function weg(a, b){   // Rechenweg für a · b
    var z = [];
    if(a > 10 && b <= 10){ z.push(t("tausch") + " " + B(a + " · " + b + " = " + b + " · " + a)); var x = a; a = b; b = x; }
    else if(a <= 10 && b <= 10 && [6, 7, 8, 9].indexOf(b) >= 0 && [0, 1, 2, 5, 10].indexOf(a) >= 0){ z.push(t("tausch") + " " + B(a + " · " + b + " = " + b + " · " + a)); var y = a; a = b; b = y; }
    if(b > 10) z.push(t("z10") + " " + B(a + " · " + b + " = " + a + " · 10 + " + a + " · " + (b - 10) + " = " + (a * 10) + " + " + (a * (b - 10)) + " = " + a * b));
    else if(b === 9) z.push(t("n9") + " " + B(a + " · 9 = " + a + " · 10 − " + a + " = " + (a * 10) + " − " + a + " = " + a * 9));
    else if(b >= 6) z.push(t("z5") + " " + B(a + " · " + b + " = " + a + " · 5 + " + a + " · " + (b - 5) + " = " + (a * 5) + " + " + (a * (b - 5)) + " = " + a * b));
    else z.push(t("kern") + " " + B(a + " · " + b + " = " + a * b));
    return z;
  }
  var cfg = {
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "a", label: function(){ return t("a"); }, ph: "7", zahl: true },
      { k: "op", label: function(){ return t("op"); }, optionen: function(){ return [["mal", t("mal")], ["durch", t("durch")]]; }, wert: "mal" },
      { k: "b", label: function(){ return t("b"); }, ph: "8", zahl: true }],
    erstelle: function(w){
      var a = Number(String(w.a).trim()), b = Number(String(w.b).trim());
      if(!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0 || a > 20 || b > 20) throw { meldung: t("fehl") };
      if(w.op === "durch"){
        if(b === 0) throw { meldung: t("f0") };
        if(a % b) throw { meldung: t("frest", { a: a, b: b }) };
        var q = a / b, z = [t("umk", { a: a, b: b })].concat(weg(q, b));
        return { aufgabe: B(a + " : " + b + " = ?"), fragen: [{ art: "zahl", label: B(a + " : " + b + " ="), soll: q }], weg: z.map(function(s){ return '<p class="z">' + s + "</p>"; }).join("") + '<p class="z"><b>' + B(a + " : " + b + " = " + q) + "</b></p>" };
      }
      return { aufgabe: B(a + " · " + b + " = ?"), fragen: [{ art: "zahl", label: B(a + " · " + b + " ="), soll: a * b }], weg: weg(a, b).map(function(s){ return '<p class="z">' + s + "</p>"; }).join("") };
    }
  };
  var n = 0;
  (function warte(){
    var s = document.getElementById("eeS_ueben");
    if(!s){ if(++n < 100) setTimeout(warte, 50); return; }
    var o = document.createElement("section"); o.className = "ee-tab ms-eig-ort"; o.id = "eeEigen"; s.appendChild(o);
    MS_EIGEN.globaleSprache("sprache");
    MS_EIGEN.einbauen(o, cfg);
  })();
})();
