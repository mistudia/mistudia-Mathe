// normalverteilung/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Normalverteilung (μ, σ) und Grenze b (optional a) → z-Wert, P(X ≤ b) und ggf. P(a ≤ X ≤ b) selbst bestimmen
// (Tabelle oder Rechner; Wahrscheinlichkeiten auf 2 Nachkommastellen) → prüfen → Lösungsweg über Standardisieren.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Trage Erwartungswert μ, Standardabweichung σ und eine obere Grenze b ein, optional auch eine untere Grenze a. z-Wert und Wahrscheinlichkeiten auf 2 Nachkommastellen.", mu: "μ =", s: "σ =", a: "a (optional) =", b: "b =", fehl: "Bitte Zahlen eingeben, σ > 0, und a kleiner als b.", z: "z-Wert für b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Standardisieren: z = (x − μ) : σ", w2: "Wert der Standardnormalverteilung ablesen:", w3: "Fläche zwischen a und b:" },
    en: { hilfe: "Enter the mean μ, standard deviation σ and an upper limit b, optionally also a lower limit a. z-value and probabilities to 2 decimal places.", mu: "μ =", s: "σ =", a: "a (optional) =", b: "b =", fehl: "Please enter numbers, σ > 0, and a smaller than b.", z: "z-value for b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Standardise: z = (x − μ) : σ", w2: "Read the standard normal value:", w3: "Area between a and b:" },
    es: { hilfe: "Escribe la media μ, la desviación típica σ y un límite superior b; opcional un límite inferior a. Valor z y probabilidades con 2 decimales.", mu: "μ =", s: "σ =", a: "a (opcional) =", b: "b =", fehl: "Escribe números, σ > 0, y a menor que b.", z: "Valor z para b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Tipificar: z = (x − μ) : σ", w2: "Leer el valor de la normal estándar:", w3: "Área entre a y b:" },
    zh: { hilfe: "填入期望 μ、标准差 σ 和上限 b，也可以填下限 a。z 值和概率保留两位小数。", mu: "μ =", s: "σ =", a: "a（可选）=", b: "b =", fehl: "请输入数，σ > 0，且 a 小于 b。", z: "b 的 z 值：", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "标准化：z = (x − μ) : σ", w2: "查标准正态分布的值：", w3: "a 与 b 之间的面积：" },
    fr: { hilfe: "Entre l’espérance μ, l’écart-type σ et une borne supérieure b, éventuellement une borne inférieure a. Valeur z et probabilités à 2 décimales.", mu: "μ =", s: "σ =", a: "a (facultatif) =", b: "b =", fehl: "Entre des nombres, σ > 0, et a plus petit que b.", z: "Valeur z pour b :", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Centrer-réduire : z = (x − μ) : σ", w2: "Lire la valeur de la loi normale centrée réduite :", w3: "Aire entre a et b :" },
    ru: { hilfe: "Введи математическое ожидание μ, стандартное отклонение σ и верхнюю границу b, можно и нижнюю a. z и вероятности — до 2 знаков.", mu: "μ =", s: "σ =", a: "a (необязательно) =", b: "b =", fehl: "Введи числа, σ > 0, и a меньше b.", z: "z для b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Стандартизация: z = (x − μ) : σ", w2: "Значение стандартного нормального распределения:", w3: "Площадь между a и b:" },
    ar: { hilfe: "اكتب المتوسط μ والانحراف المعياري σ وحدًّا أعلى b، واختياريًا حدًّا أدنى a. قيمة z والاحتمالات إلى منزلتين.", mu: "μ =", s: "σ =", a: "a (اختياري) =", b: "b =", fehl: "اكتب أعدادًا، σ > 0، و a أصغر من b.", z: "قيمة z لـ b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "التوحيد المعياري: z = (x − μ) : σ", w2: "اقرأ قيمة التوزيع الطبيعي المعياري:", w3: "المساحة بين a و b:" },
    ja: { hilfe: "平均 μ、標準偏差 σ、上限 b を入力してください（下限 a は任意）。z と確率は小数第2位まで。", mu: "μ =", s: "σ =", a: "a（任意）=", b: "b =", fehl: "数を入力してください。σ > 0、a は b より小さく。", z: "b の z の値：", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "標準化：z = (x − μ) : σ", w2: "標準正規分布の値を読む：", w3: "a と b の間の面積：" },
    pt: { hilfe: "Digite a média μ, o desvio-padrão σ e um limite superior b; opcional um limite inferior a. Valor z e probabilidades com 2 casas.", mu: "μ =", s: "σ =", a: "a (opcional) =", b: "b =", fehl: "Digite números, σ > 0, e a menor que b.", z: "Valor z para b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Padronizar: z = (x − μ) : σ", w2: "Ler o valor da normal padrão:", w3: "Área entre a e b:" },
    it: { hilfe: "Scrivi la media μ, la deviazione standard σ e un limite superiore b, facoltativo un limite inferiore a. Valore z e probabilità con 2 decimali.", mu: "μ =", s: "σ =", a: "a (facoltativo) =", b: "b =", fehl: "Scrivi numeri, σ > 0, e a minore di b.", z: "Valore z per b:", p1: "P(X ≤ b) =", p2: "P(a ≤ X ≤ b) =", w1: "Standardizzare: z = (x − μ) : σ", w2: "Leggere il valore della normale standard:", w3: "Area tra a e b:" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  // Φ(z) über die Fehlerfunktion (Abramowitz & Stegun 7.1.26, Fehler < 1,5·10⁻⁷)
  function phi(z){ var x = Math.abs(z) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-x * x); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }
  function r2(v){ return Math.round(v * 100) / 100; }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "mu", label: "μ =", ph: "170", zahl: true }, { k: "s", label: "σ =", ph: "8", zahl: true }, { k: "a", label: function(){ return t("a"); }, ph: "160", zahl: true, optional: true }, { k: "b", label: "b =", ph: "180", zahl: true }],
    erstelle: function(w){
      var mu = L(w.mu), s = L(w.s), b = L(w.b), aRoh = String(w.a || "").trim(), a = aRoh ? L(aRoh) : null;
      if(!isFinite(mu) || !(s > 0) || !isFinite(b) || (a !== null && !(isFinite(a) && a < b))) throw { meldung: t("fehl") };
      var zb = (b - mu) / s, pb = phi(zb), z = [t("w1") + " " + B("z = (" + Z(b) + " − " + Z(mu) + ") : " + Z(s) + " ≈ " + Z(r2(zb))), t("w2") + " " + B("Φ(" + Z(r2(zb)) + ") ≈ " + Z(r2(pb)))];
      var fr = [{ art: "zahl", label: function(){ return t("z"); }, soll: r2(zb), toleranz: 0.0101 }, { art: "zahl", label: function(){ return t("p1"); }, soll: r2(pb), toleranz: 0.0101 }];
      if(a !== null){ var za = (a - mu) / s, pa = phi(za), pab = pb - pa;
        z.push(t("w3") + " " + B("z_a = (" + Z(a) + " − " + Z(mu) + ") : " + Z(s) + " ≈ " + Z(r2(za))) + ", " + B("P(a ≤ X ≤ b) = Φ(" + Z(r2(zb)) + ") − Φ(" + Z(r2(za)) + ") ≈ " + Z(r2(pb)) + " − " + Z(r2(pa)) + " ≈ " + Z(r2(pab))));
        fr.push({ art: "zahl", label: function(){ return t("p2"); }, soll: r2(pab), toleranz: 0.0101 }); }
      return { aufgabe: B("μ = " + Z(mu) + ", σ = " + Z(s) + (a !== null ? ", a = " + Z(a) : "") + ", b = " + Z(b)), fragen: fr, weg: z.map(function(x){ return '<p class="z">' + x + "</p>"; }).join("") };
    }
  });
})();
