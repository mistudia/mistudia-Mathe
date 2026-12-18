// integral/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene ganzrationale Funktion f und Grenzen a, b → Stammfunktion F (jede mit beliebigem +C zählt) und ∫ₐᵇ f(x) dx
// selbst bestimmen → prüfen → Lösungsweg gliedweise (Potenzregel rückwärts) und F(b) − F(a).
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.FK) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib eine ganzrationale Funktion ein (z. B. 3x^2 − 4x + 1) und die Grenzen a und b. Gesucht: eine Stammfunktion F (ohne +C reicht) und das Integral von a bis b. Nicht glatte Werte auf 2 Nachkommastellen.", f: "f(x) =", fehl: "Bitte eine ganzrationale Funktion eingeben, z. B. 3x^2 − 4x + 1.", gr: "Bitte für a und b Zahlen eingeben.", F: "Stammfunktion F(x) =", I: "Integral =", fF: "Bitte eine Funktion mit x eingeben, z. B. x^3 − 2x^2 + x.", w1: "Gliedweise aufleiten – Potenzregel rückwärts: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Hauptsatz: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(gerundet)" },
    en: { hilfe: "Type a polynomial function (e.g. 3x^2 − 4x + 1) and the limits a and b. Find an antiderivative F (+C not needed) and the integral from a to b. Non-exact values to 2 decimal places.", f: "f(x) =", fehl: "Please type a polynomial, e.g. 3x^2 − 4x + 1.", gr: "Please enter numbers for a and b.", F: "Antiderivative F(x) =", I: "Integral =", fF: "Please type a function with x, e.g. x^3 − 2x^2 + x.", w1: "Integrate term by term – power rule backwards: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Fundamental theorem: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(rounded)" },
    es: { hilfe: "Escribe una función polinómica (p. ej. 3x^2 − 4x + 1) y los límites a y b. Busca una primitiva F (sin +C basta) y la integral de a a b. Valores no exactos con 2 decimales.", f: "f(x) =", fehl: "Escribe un polinomio, p. ej. 3x^2 − 4x + 1.", gr: "Escribe números para a y b.", F: "Primitiva F(x) =", I: "Integral =", fF: "Escribe una función con x, p. ej. x^3 − 2x^2 + x.", w1: "Integrar término a término – regla de la potencia al revés: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Teorema fundamental: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(redondeado)" },
    zh: { hilfe: "输入一个多项式函数（例如 3x^2 − 4x + 1）以及上下限 a 和 b。求一个原函数 F（不写 +C 也可以）以及从 a 到 b 的积分。不整齐的值保留两位小数。", f: "f(x) =", fehl: "请输入多项式，例如 3x^2 − 4x + 1。", gr: "请为 a 和 b 填数。", F: "原函数 F(x) =", I: "积分 =", fF: "请输入含 x 的函数，例如 x^3 − 2x^2 + x。", w1: "逐项积分——幂法则反过来：xⁿ → xⁿ⁺¹ : (n + 1)：", w2: "微积分基本定理：∫ₐᵇ f(x) dx = F(b) − F(a)：", ger: "（约等于）" },
    fr: { hilfe: "Tape une fonction polynôme (p. ex. 3x^2 − 4x + 1) et les bornes a et b. Cherche une primitive F (+C pas nécessaire) et l’intégrale de a à b. Valeurs non exactes à 2 décimales.", f: "f(x) =", fehl: "Tape un polynôme, p. ex. 3x^2 − 4x + 1.", gr: "Entre des nombres pour a et b.", F: "Primitive F(x) =", I: "Intégrale =", fF: "Tape une fonction en x, p. ex. x^3 − 2x^2 + x.", w1: "Intégrer terme par terme – règle de la puissance à l’envers : xⁿ → xⁿ⁺¹ : (n + 1) :", w2: "Théorème fondamental : ∫ₐᵇ f(x) dx = F(b) − F(a) :", ger: "(arrondi)" },
    ru: { hilfe: "Введи многочлен (напр. 3x^2 − 4x + 1) и пределы a и b. Найди первообразную F (+C не нужно) и интеграл от a до b. Неточные значения — до 2 знаков.", f: "f(x) =", fehl: "Введи многочлен, напр. 3x^2 − 4x + 1.", gr: "Введи числа для a и b.", F: "Первообразная F(x) =", I: "Интеграл =", fF: "Введи функцию с x, напр. x^3 − 2x^2 + x.", w1: "Интегрируем почленно — степенное правило наоборот: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Формула Ньютона — Лейбница: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(округлено)" },
    ar: { hilfe: "اكتب دالة كثيرة حدود (مثل 3x^2 − 4x + 1) والحدين a و b. المطلوب دالة أصلية F (يكفي بدون +C) والتكامل من a إلى b. القيم غير الدقيقة إلى منزلتين.", f: "f(x) =", fehl: "اكتب كثيرة حدود، مثل 3x^2 − 4x + 1.", gr: "اكتب أعدادًا لـ a و b.", F: "الدالة الأصلية F(x) =", I: "التكامل =", fF: "اكتب دالة فيها x، مثل x^3 − 2x^2 + x.", w1: "التكامل حدًّا حدًّا – قاعدة القوة بالعكس: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "المبرهنة الأساسية: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(مقرّب)" },
    ja: { hilfe: "整式の関数（例：3x^2 − 4x + 1）と区間 a、b を入力してください。原始関数 F（+C はなくてよい）と a から b までの定積分を求めよう。割り切れない値は小数第2位まで。", f: "f(x) =", fehl: "整式を入力してください。例：3x^2 − 4x + 1", gr: "a と b に数を入力してください。", F: "原始関数 F(x) =", I: "定積分 =", fF: "x を使った関数を入力してください。例：x^3 − 2x^2 + x", w1: "項ごとに積分 – べき乗の公式を逆に：xⁿ → xⁿ⁺¹ : (n + 1)：", w2: "微積分の基本定理：∫ₐᵇ f(x) dx = F(b) − F(a)：", ger: "（四捨五入）" },
    pt: { hilfe: "Digite uma função polinomial (ex. 3x^2 − 4x + 1) e os limites a e b. Procura-se uma primitiva F (sem +C basta) e o integral de a até b. Valores não exatos com 2 casas.", f: "f(x) =", fehl: "Digite um polinômio, ex. 3x^2 − 4x + 1.", gr: "Digite números para a e b.", F: "Primitiva F(x) =", I: "Integral =", fF: "Digite uma função com x, ex. x^3 − 2x^2 + x.", w1: "Integrar termo a termo – regra da potência ao contrário: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Teorema fundamental: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(arredondado)" },
    it: { hilfe: "Scrivi una funzione polinomiale (es. 3x^2 − 4x + 1) e gli estremi a e b. Cerca una primitiva F (+C non serve) e l’integrale da a a b. Valori non esatti con 2 decimali.", f: "f(x) =", fehl: "Scrivi un polinomio, es. 3x^2 − 4x + 1.", gr: "Scrivi numeri per a e b.", F: "Primitiva F(x) =", I: "Integrale =", fF: "Scrivi una funzione con x, es. x^3 − 2x^2 + x.", w1: "Integrare termine per termine – regola della potenza al contrario: xⁿ → xⁿ⁺¹ : (n + 1):", w2: "Teorema fondamentale: ∫ₐᵇ f(x) dx = F(b) − F(a):", ger: "(arrotondato)" }
  });
  var K = FK, Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function auf(p){ var r = [K.B(0)]; for(var i = 0; i < p.length; i++) r.push(K.Bz.div(p[i], K.B(i + 1))); return K.trim(r); }
  function k(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "f", label: "f(x) =", ph: "3x^2 − 4x + 1", breit: true }, { k: "a", label: "a =", ph: "0", zahl: true }, { k: "b", label: "b =", ph: "2", zahl: true }],
    erstelle: function(w){
      var p; try { p = K.parse(String(w.f).replace(/,/g, ".")); } catch(e){ throw { meldung: t("fehl") }; }
      var a = L(w.a), b = L(w.b); if(!isFinite(a) || !isFinite(b)) throw { meldung: t("gr") };
      try { K.setLang(window.MS_MATH_LANG || "de"); } catch(e){}
      var F = auf(p), Fa = K.wertN(F, a), Fb = K.wertN(F, b), I = Fb - Fa, gl = Math.abs(I * 100 - Math.round(I * 100)) < 1e-9;
      var z = '<p class="z">' + esc(t("w1")) + "</p>";
      for(var i = p.length - 1; i >= 0; i--){ if(!p[i] || p[i].n === 0) continue; var g = []; for(var j = 0; j < i; j++) g.push(K.B(0)); g.push(p[i]);
        z += '<p class="z">' + B(esc(K.ptxt(g)) + " → " + esc(K.ptxt(auf(g)))) + "</p>"; }
      z += '<p class="z"><b>' + B("F(x) = " + esc(K.ptxt(F)) + " (+ C)") + "</b></p>";
      z += '<p class="z">' + esc(t("w2")) + "<br>" + B("F(" + Z(b) + ") − F(" + Z(a) + ") = " + Z(Math.round(Fb * 1e6) / 1e6) + " − " + k(Math.round(Fa * 1e6) / 1e6) + (gl ? " = " : " ≈ ") + Z(Math.round(I * 100) / 100)) + "</p>";
      return { aufgabe: B("f(x) = " + esc(K.ptxt(p))) + "&nbsp;&nbsp;" + B("a = " + Z(a) + ", b = " + Z(b)),
        fragen: [{ label: function(){ return t("F"); }, art: "text", anzeige: K.ptxt(F) + " + C", fehler: function(){ return t("fF"); },
                   pruefe: function(roh){ var q; try { q = K.parse(String(roh).replace(/,/g, ".").replace(/\+\s*[cC]\s*$/, "").replace(/^\s*F\s*\(\s*x\s*\)\s*=/, "")); } catch(e){ return null; } var d = K.padd(K.ableitung(q), K.pneg(p)); return K.grad(d) < 0; } },
          { art: "zahl", label: function(){ return t("I") + (gl ? "" : " " + t("ger")); }, soll: gl ? I : Math.round(I * 100) / 100, toleranz: gl ? 0 : 0.0051 }], weg: z };
    }
  });
})();
