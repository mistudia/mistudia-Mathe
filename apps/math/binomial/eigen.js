// binomial/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Binomialverteilung (n, p, k) → P(X = k), P(X ≤ k) und Erwartungswert selbst berechnen (Wahrscheinlichkeiten auf
// 3 Nachkommastellen) → prüfen → Lösungsweg mit Bernoulli-Formel und Summe.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Trage die Anzahl der Versuche n (1 bis 100), die Trefferwahrscheinlichkeit p (z. B. 0,3 oder 1/6) und eine Trefferzahl k ein. Wahrscheinlichkeiten auf 3 Nachkommastellen.", n: "Versuche n =", p: "Treffer-Wahrscheinlichkeit p =", k: "Treffer k =", fehl: "Bitte n von 1 bis 100, p zwischen 0 und 1 und k von 0 bis n eingeben.", w1: "Bernoulli-Formel: P(X = k) = (n über k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Summe der Einzelwahrscheinlichkeiten von 0 bis k:", w3: "Erwartungswert:", ger: "(3 Stellen)" },
    en: { hilfe: "Enter the number of trials n (1 to 100), the success probability p (e.g. 0.3 or 1/6) and a number of successes k. Probabilities to 3 decimal places.", n: "Trials n =", p: "Success probability p =", k: "Successes k =", fehl: "Please enter n from 1 to 100, p between 0 and 1 and k from 0 to n.", w1: "Bernoulli formula: P(X = k) = (n choose k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Sum of the single probabilities from 0 to k:", w3: "Expected value:", ger: "(3 decimal places)" },
    es: { hilfe: "Escribe el número de ensayos n (1 a 100), la probabilidad de éxito p (p. ej. 0,3 o 1/6) y un número de éxitos k. Probabilidades con 3 decimales.", n: "Ensayos n =", p: "Probabilidad de éxito p =", k: "Éxitos k =", fehl: "Escribe n de 1 a 100, p entre 0 y 1 y k de 0 a n.", w1: "Fórmula de Bernoulli: P(X = k) = (n sobre k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Suma de las probabilidades de 0 a k:", w3: "Esperanza:", ger: "(3 decimales)" },
    zh: { hilfe: "填入试验次数 n（1 到 100）、成功概率 p（例如 0.3 或 1/6）和成功次数 k。概率保留三位小数。", n: "试验次数 n =", p: "成功概率 p =", k: "成功次数 k =", fehl: "请输入 1 到 100 的 n、0 到 1 之间的 p、0 到 n 的 k。", w1: "伯努利公式：P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "从 0 到 k 的概率之和：", w3: "期望值：", ger: "（三位小数）" },
    fr: { hilfe: "Entre le nombre d’épreuves n (1 à 100), la probabilité de succès p (p. ex. 0,3 ou 1/6) et un nombre de succès k. Probabilités à 3 décimales.", n: "Épreuves n =", p: "Probabilité de succès p =", k: "Succès k =", fehl: "Entre n de 1 à 100, p entre 0 et 1 et k de 0 à n.", w1: "Formule de Bernoulli : P(X = k) = (k parmi n) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Somme des probabilités de 0 à k :", w3: "Espérance :", ger: "(3 décimales)" },
    ru: { hilfe: "Введи число испытаний n (от 1 до 100), вероятность успеха p (напр. 0,3 или 1/6) и число успехов k. Вероятности — до 3 знаков.", n: "Испытаний n =", p: "Вероятность успеха p =", k: "Успехов k =", fehl: "Введи n от 1 до 100, p от 0 до 1 и k от 0 до n.", w1: "Формула Бернулли: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Сумма вероятностей от 0 до k:", w3: "Математическое ожидание:", ger: "(3 знака)" },
    ar: { hilfe: "اكتب عدد المحاولات n (من 1 إلى 100) واحتمال النجاح p (مثل 0.3 أو 1/6) وعدد النجاحات k. الاحتمالات إلى 3 منازل.", n: "المحاولات n =", p: "احتمال النجاح p =", k: "النجاحات k =", fehl: "اكتب n من 1 إلى 100، و p بين 0 و 1، و k من 0 إلى n.", w1: "صيغة برنولي: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "مجموع الاحتمالات من 0 إلى k:", w3: "القيمة المتوقعة:", ger: "(3 منازل)" },
    ja: { hilfe: "試行回数 n（1〜100）、成功の確率 p（例：0.3、1/6）、成功回数 k を入力してください。確率は小数第3位まで。", n: "試行回数 n =", p: "成功の確率 p =", k: "成功回数 k =", fehl: "n は 1〜100、p は 0〜1、k は 0〜n で入力してください。", w1: "ベルヌーイの公式：P(X = k) = ₙCₖ · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "0 から k までの確率の和：", w3: "期待値：", ger: "（小数第3位まで）" },
    pt: { hilfe: "Digite o número de tentativas n (1 a 100), a probabilidade de sucesso p (ex. 0,3 ou 1/6) e um número de sucessos k. Probabilidades com 3 casas.", n: "Tentativas n =", p: "Probabilidade de sucesso p =", k: "Sucessos k =", fehl: "Digite n de 1 a 100, p entre 0 e 1 e k de 0 a n.", w1: "Fórmula de Bernoulli: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Soma das probabilidades de 0 a k:", w3: "Valor esperado:", ger: "(3 casas)" },
    it: { hilfe: "Scrivi il numero di prove n (da 1 a 100), la probabilità di successo p (es. 0,3 o 1/6) e un numero di successi k. Probabilità con 3 decimali.", n: "Prove n =", p: "Probabilità di successo p =", k: "Successi k =", fehl: "Scrivi n da 1 a 100, p tra 0 e 1 e k da 0 a n.", w1: "Formula di Bernoulli: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", w2: "Somma delle probabilità da 0 a k:", w3: "Valore atteso:", ger: "(3 decimali)" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function nk(n, k){ var r = 1; for(var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function pk(n, p, k){ return nk(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); }
  function r3(v){ return Math.round(v * 1000) / 1000; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "n", label: function(){ return t("n"); }, ph: "10", zahl: true }, { k: "p", label: function(){ return t("p"); }, ph: "0,3", zahl: true }, { k: "k", label: function(){ return t("k"); }, ph: "2", zahl: true }],
    erstelle: function(w){
      var n = L(w.n), p = L(w.p), k = L(w.k);
      if(!Number.isInteger(n) || n < 1 || n > 100 || !(p > 0 && p < 1) || !Number.isInteger(k) || k < 0 || k > n) throw { meldung: t("fehl") };
      var e = pk(n, p, k), s = 0; for(var i = 0; i <= k; i++) s += pk(n, p, i);
      var ps = Z(Math.round(p * 1e6) / 1e6), qs = Z(Math.round((1 - p) * 1e6) / 1e6);
      var z = [B(t("w1")), B("P(X = " + k + ") = " + nk(n, k) + " · " + ps + "^" + k + " · " + qs + "^" + (n - k) + " ≈ " + Z(r3(e))),
        t("w2") + "<br>" + B("P(X ≤ " + k + ") = " + (k <= 4 ? Array.apply(null, Array(k + 1)).map(function(x, i){ return "P(X = " + i + ")"; }).join(" + ") : "P(X = 0) + … + P(X = " + k + ")") + " ≈ " + Z(r3(s))),
        t("w3") + " " + B("μ = n · p = " + n + " · " + ps + " = " + Z(Math.round(n * p * 1e6) / 1e6))];
      return { aufgabe: B("n = " + n + ", p = " + ps + ", k = " + k),
        fragen: [{ art: "zahl", label: "P(X = " + k + ") = " + t("ger"), soll: r3(e), toleranz: 0.0011 }, { art: "zahl", label: "P(X ≤ " + k + ") = " + t("ger"), soll: r3(s), toleranz: 0.0011 }, { art: "zahl", label: "μ =", soll: n * p, toleranz: 1e-6 }],
        weg: z.map(function(x){ return '<p class="z">' + x + "</p>"; }).join("") };
    }
  });
})();
