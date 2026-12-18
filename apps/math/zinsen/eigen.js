// zinsen/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigenes Kapital, Zinssatz, Jahre → Zinsen im 1. Jahr und Endkapital mit Zinseszins selbst berechnen → prüfen → Lösungsweg.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Trage Startkapital, Zinssatz und Anzahl der Jahre ein. Berechne die Zinsen im ersten Jahr und das Kapital am Ende (mit Zinseszins), auf Cent gerundet.", k: "Kapital K₀ (€) =", p: "Zinssatz p (%) =", n: "Jahre n =", fehl: "Bitte positive Zahlen eintragen; Jahre als ganze Zahl von 1 bis 50.", z1: "Zinsen im 1. Jahr (€):", kn: "Kapital nach {n} Jahren (€):", auf: "{k} € werden zu {p} % angelegt, {n} Jahre lang mit Zinseszins.", q: "Zinsfaktor" },
    en: { hilfe: "Enter the starting capital, interest rate and number of years. Work out the interest in the first year and the final capital (compound interest), rounded to the cent.", k: "Capital K₀ (€) =", p: "Interest rate p (%) =", n: "Years n =", fehl: "Please enter positive numbers; years as a whole number from 1 to 50.", z1: "Interest in year 1 (€):", kn: "Capital after {n} years (€):", auf: "€{k} is invested at {p} %, for {n} years with compound interest.", q: "growth factor" },
    es: { hilfe: "Escribe el capital inicial, el tipo de interés y el número de años. Calcula los intereses del primer año y el capital final (interés compuesto), redondeado al céntimo.", k: "Capital K₀ (€) =", p: "Interés p (%) =", n: "Años n =", fehl: "Escribe números positivos; los años como número entero de 1 a 50.", z1: "Intereses del 1.er año (€):", kn: "Capital tras {n} años (€):", auf: "Se invierten {k} € al {p} % durante {n} años con interés compuesto.", q: "factor de interés" },
    zh: { hilfe: "填入本金、利率和年数。算出第一年的利息和复利后的最终金额（精确到分）。", k: "本金 K₀（€）=", p: "利率 p（%）=", n: "年数 n =", fehl: "请填正数；年数为 1 到 50 的整数。", z1: "第 1 年利息（€）：", kn: "{n} 年后的金额（€）：", auf: "{k} € 以 {p} % 的年利率按复利存 {n} 年。", q: "利息因子" },
    fr: { hilfe: "Entre le capital de départ, le taux d’intérêt et le nombre d’années. Calcule les intérêts de la 1re année et le capital final (intérêts composés), arrondi au centime.", k: "Capital K₀ (€) =", p: "Taux p (%) =", n: "Années n =", fehl: "Entre des nombres positifs ; les années en nombre entier de 1 à 50.", z1: "Intérêts de la 1re année (€) :", kn: "Capital après {n} ans (€) :", auf: "{k} € sont placés à {p} % pendant {n} ans à intérêts composés.", q: "coefficient multiplicateur" },
    ru: { hilfe: "Введи начальный капитал, процентную ставку и число лет. Посчитай проценты за первый год и итоговый капитал (сложные проценты), до цента.", k: "Капитал K₀ (€) =", p: "Ставка p (%) =", n: "Лет n =", fehl: "Введи положительные числа; число лет — целое от 1 до 50.", z1: "Проценты за 1-й год (€):", kn: "Капитал через {n} лет (€):", auf: "{k} € положены под {p} % на {n} лет со сложными процентами.", q: "множитель" },
    ar: { hilfe: "اكتب رأس المال الابتدائي ونسبة الفائدة وعدد السنوات. احسب فائدة السنة الأولى ورأس المال في النهاية (فائدة مركبة)، مقرّبًا إلى السنت.", k: "رأس المال K₀ (€) =", p: "نسبة الفائدة p (%) =", n: "السنوات n =", fehl: "اكتب أعدادًا موجبة؛ والسنوات عددًا صحيحًا من 1 إلى 50.", z1: "فائدة السنة الأولى (€):", kn: "رأس المال بعد {n} سنوات (€):", auf: "تُستثمر {k} € بنسبة {p} % لمدة {n} سنوات بفائدة مركبة.", q: "معامل النمو" },
    ja: { hilfe: "元金、年利率、年数を入力してください。1年目の利息と、複利で増えた最後の金額（セント単位で四捨五入）を求めよう。", k: "元金 K₀（€）=", p: "年利率 p（%）=", n: "年数 n =", fehl: "正の数を入力してください。年数は 1〜50 の整数。", z1: "1年目の利息（€）：", kn: "{n} 年後の金額（€）：", auf: "{k} € を年利 {p} % の複利で {n} 年預けます。", q: "利率の倍率" },
    pt: { hilfe: "Digite o capital inicial, a taxa de juros e o número de anos. Calcule os juros do 1.º ano e o capital final (juros compostos), arredondado ao centavo.", k: "Capital K₀ (€) =", p: "Taxa p (%) =", n: "Anos n =", fehl: "Digite números positivos; anos como número inteiro de 1 a 50.", z1: "Juros do 1.º ano (€):", kn: "Capital após {n} anos (€):", auf: "{k} € são aplicados a {p} % durante {n} anos com juros compostos.", q: "fator de juros" },
    it: { hilfe: "Scrivi capitale iniziale, tasso d’interesse e numero di anni. Calcola gli interessi del 1° anno e il capitale finale (interesse composto), arrotondato al centesimo.", k: "Capitale K₀ (€) =", p: "Tasso p (%) =", n: "Anni n =", fehl: "Scrivi numeri positivi; gli anni come intero da 1 a 50.", z1: "Interessi del 1° anno (€):", kn: "Capitale dopo {n} anni (€):", auf: "{k} € vengono investiti al {p} % per {n} anni a interesse composto.", q: "fattore di capitalizzazione" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function cent(v){ return Math.round(v * 100) / 100; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "k", label: function(){ return t("k"); }, ph: "1500", zahl: true }, { k: "p", label: function(){ return t("p"); }, ph: "2,5", zahl: true }, { k: "n", label: function(){ return t("n"); }, ph: "5", zahl: true }],
    erstelle: function(w){
      var K0 = L(w.k), p = L(w.p), n = L(w.n);
      if(!(K0 > 0) || !(p > 0) || !(Number.isInteger(n) && n >= 1 && n <= 50)) throw { meldung: t("fehl") };
      var z1 = cent(K0 * p / 100), q = 1 + p / 100, Kn = cent(K0 * Math.pow(q, n));
      var weg = ["Z = K₀ · p/100 = " + Z(K0) + " · " + Z(p) + "/100 = " + Z(z1) + " €", t("q") + ": q = 1 + " + Z(p) + "/100 = " + Z(q), "Kₙ = K₀ · qⁿ = " + Z(K0) + " · " + Z(q) + "^" + n + " ≈ " + Z(Kn) + " €"];
      return { aufgabe: t("auf", { k: Z(K0), p: Z(p), n: n }),
        fragen: [{ art: "zahl", label: function(){ return t("z1"); }, soll: z1, toleranz: 0.0051 }, { art: "zahl", label: function(){ return t("kn", { n: n }); }, soll: Kn, toleranz: 0.0051 }],
        weg: weg.map(function(z){ return '<p class="z">' + B(z) + "</p>"; }).join("") };
    }
  });
})();
