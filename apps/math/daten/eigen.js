// daten/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Messwerte → Mittelwert, Median, Spannweite selbst berechnen → prüfen → Lösungsweg.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib 3 bis 30 Zahlen ein, getrennt durch ; oder Leerzeichen, z. B. Noten oder Weiten. Berechne Mittelwert (auf 2 Stellen), Median und Spannweite.", z: "Zahlen:", fehl: "Bitte 3 bis 30 Zahlen eingeben, getrennt durch ; oder Leerzeichen.", mw: "Mittelwert:", md: "Median:", sw: "Spannweite:", sort: "Der Größe nach geordnet:", summe: "Summe {s}, Anzahl {n}:", mitte: "In der Mitte steht:", mitte2: "Mittelwert der beiden mittleren Werte:" },
    en: { hilfe: "Type 3 to 30 numbers separated by ; or spaces, e.g. marks or distances. Work out the mean (2 decimal places), median and range.", z: "Numbers:", fehl: "Please type 3 to 30 numbers separated by ; or spaces.", mw: "Mean:", md: "Median:", sw: "Range:", sort: "In order of size:", summe: "Sum {s}, count {n}:", mitte: "In the middle:", mitte2: "Mean of the two middle values:" },
    es: { hilfe: "Escribe de 3 a 30 números separados por ; o espacios, p. ej. notas o distancias. Calcula la media (2 decimales), la mediana y el rango.", z: "Números:", fehl: "Escribe de 3 a 30 números separados por ; o espacios.", mw: "Media:", md: "Mediana:", sw: "Rango:", sort: "Ordenados de menor a mayor:", summe: "Suma {s}, cantidad {n}:", mitte: "En el centro está:", mitte2: "Media de los dos valores centrales:" },
    zh: { hilfe: "输入 3 到 30 个数，用 ; 或空格隔开，例如分数或距离。求平均数（两位小数）、中位数和极差。", z: "数据：", fehl: "请输入 3 到 30 个数，用 ; 或空格隔开。", mw: "平均数：", md: "中位数：", sw: "极差：", sort: "从小到大排列：", summe: "总和 {s}，个数 {n}：", mitte: "正中间的数：", mitte2: "中间两个数的平均数：" },
    fr: { hilfe: "Tape 3 à 30 nombres séparés par ; ou des espaces, p. ex. des notes ou des distances. Calcule la moyenne (2 décimales), la médiane et l’étendue.", z: "Nombres :", fehl: "Tape 3 à 30 nombres séparés par ; ou des espaces.", mw: "Moyenne :", md: "Médiane :", sw: "Étendue :", sort: "Rangés par ordre croissant :", summe: "Somme {s}, effectif {n} :", mitte: "Au milieu :", mitte2: "Moyenne des deux valeurs du milieu :" },
    ru: { hilfe: "Введи от 3 до 30 чисел через ; или пробел, напр. оценки или дальности. Найди среднее (2 знака), медиану и размах.", z: "Числа:", fehl: "Введи от 3 до 30 чисел через ; или пробел.", mw: "Среднее:", md: "Медиана:", sw: "Размах:", sort: "По возрастанию:", summe: "Сумма {s}, количество {n}:", mitte: "В середине:", mitte2: "Среднее двух средних значений:" },
    ar: { hilfe: "اكتب من 3 إلى 30 عددًا مفصولة بـ ; أو بمسافات، مثل درجات أو مسافات. احسب المتوسط (منزلتان) والوسيط والمدى.", z: "الأعداد:", fehl: "اكتب من 3 إلى 30 عددًا مفصولة بـ ; أو بمسافات.", mw: "المتوسط:", md: "الوسيط:", sw: "المدى:", sort: "مرتبة تصاعديًا:", summe: "المجموع {s}، العدد {n}:", mitte: "في المنتصف:", mitte2: "متوسط القيمتين الوسطيين:" },
    ja: { hilfe: "3〜30 個の数を ; か空白で区切って入力してください（例：点数や記録）。平均値（小数第2位まで）、中央値、範囲を求めよう。", z: "数：", fehl: "3〜30 個の数を ; か空白で区切って入力してください。", mw: "平均値：", md: "中央値：", sw: "範囲：", sort: "小さい順：", summe: "合計 {s}、個数 {n}：", mitte: "真ん中の値：", mitte2: "真ん中の2つの平均：" },
    pt: { hilfe: "Digite de 3 a 30 números separados por ; ou espaços, ex. notas ou distâncias. Calcule a média (2 casas), a mediana e a amplitude.", z: "Números:", fehl: "Digite de 3 a 30 números separados por ; ou espaços.", mw: "Média:", md: "Mediana:", sw: "Amplitude:", sort: "Em ordem crescente:", summe: "Soma {s}, quantidade {n}:", mitte: "No meio está:", mitte2: "Média dos dois valores do meio:" },
    it: { hilfe: "Scrivi da 3 a 30 numeri separati da ; o spazi, es. voti o distanze. Calcola la media (2 decimali), la mediana e il campo di variazione.", z: "Numeri:", fehl: "Scrivi da 3 a 30 numeri separati da ; o spazi.", mw: "Media:", md: "Mediana:", sw: "Campo di variazione:", sort: "In ordine crescente:", summe: "Somma {s}, numero {n}:", mitte: "Al centro c’è:", mitte2: "Media dei due valori centrali:" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "z", label: function(){ return t("z"); }, ph: "2; 3; 3; 1; 4; 2", breit: true }],
    erstelle: function(w){
      var teile = String(w.z).trim().split(/[;\s]+/).filter(Boolean), v = teile.map(L);
      if(v.length < 3 || v.length > 30 || v.some(function(x){ return !isFinite(x); })) throw { meldung: t("fehl") };
      var s = v.slice().sort(function(a, b){ return a - b; }), n = s.length, sum = s.reduce(function(a, b){ return a + b; }, 0);
      var mw = Math.round(sum / n * 100) / 100, glatt = Math.abs(sum / n * 100 - Math.round(sum / n * 100)) < 1e-9;
      var md = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, sw = s[n - 1] - s[0];
      var weg = '<p class="z">' + t("sort") + " " + B(s.map(Z).join("; ")) + "</p>";
      weg += '<p class="z">' + t("mw") + " " + t("summe", { s: Z(sum), n: n }) + " " + B(Z(sum) + " : " + n + (glatt ? " = " : " ≈ ") + Z(mw)) + "</p>";
      weg += '<p class="z">' + t("md") + " " + (n % 2 ? t("mitte") + " " + B(Z(md)) : t("mitte2") + " " + B("(" + Z(s[n / 2 - 1]) + " + " + Z(s[n / 2]) + ") : 2 = " + Z(md))) + "</p>";
      weg += '<p class="z">' + t("sw") + " " + B(Z(s[n - 1]) + " − " + (s[0] < 0 ? "(" + Z(s[0]) + ")" : Z(s[0])) + " = " + Z(sw)) + "</p>";
      return { aufgabe: B(v.map(Z).join("; ")),
        fragen: [{ art: "zahl", label: function(){ return t("mw"); }, soll: mw, toleranz: glatt ? 0 : 0.0051 }, { art: "zahl", label: function(){ return t("md"); }, soll: md }, { art: "zahl", label: function(){ return t("sw"); }, soll: sw }], weg: weg };
    }
  });
})();
