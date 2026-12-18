// differential/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene ganzrationale Funktion f(x) (und optional eine Stelle x₀) → f′(x) bzw. f′(x₀) selbst bilden, prüfen,
// Lösungsweg gliedweise mit Potenz-, Faktor- und Summenregel. Rechnen exakt über /funktionen/kern.js (FK).
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.FK) return;
  var T = {
    de: { hilfe: "Gib eine ganzrationale Funktion ein, z. B. x^3 − 2x^2 + 5 oder 1/2x^4 − 3x. Optional eine Stelle x₀: dann berechnest du auch f′(x₀).", f: "f(x) =", x0: "x₀ (optional) =", fehl: "Bitte eine ganzrationale Funktion eingeben, z. B. x^3 − 2x^2 + 5.", x0f: "x₀ bitte als Zahl, z. B. 2 oder −1,5.", regel: "Gliedweise ableiten – Potenzregel (xⁿ)′ = n · xⁿ⁻¹, Faktor- und Summenregel:", konst: "Eine Zahl allein fällt beim Ableiten weg:", einsetzen: "x₀ einsetzen:" },
    en: { hilfe: "Type a polynomial function, e.g. x^3 − 2x^2 + 5 or 1/2x^4 − 3x. Optionally a point x₀: then you also work out f′(x₀).", f: "f(x) =", x0: "x₀ (optional) =", fehl: "Please type a polynomial, e.g. x^3 − 2x^2 + 5.", x0f: "Please type x₀ as a number, e.g. 2 or −1.5.", regel: "Differentiate term by term – power rule (xⁿ)′ = n · xⁿ⁻¹, constant multiple and sum rule:", konst: "A constant on its own disappears:", einsetzen: "Substitute x₀:" },
    es: { hilfe: "Escribe una función polinómica, p. ej. x^3 − 2x^2 + 5 o 1/2x^4 − 3x. Opcional un punto x₀: entonces calculas también f′(x₀).", f: "f(x) =", x0: "x₀ (opcional) =", fehl: "Escribe un polinomio, p. ej. x^3 − 2x^2 + 5.", x0f: "Escribe x₀ como número, p. ej. 2 o −1,5.", regel: "Derivar término a término – regla de la potencia (xⁿ)′ = n · xⁿ⁻¹, regla del factor y de la suma:", konst: "Un número solo desaparece al derivar:", einsetzen: "Sustituir x₀:" },
    zh: { hilfe: "输入一个多项式函数，例如 x^3 − 2x^2 + 5 或 1/2x^4 − 3x。可选填一个点 x₀：这样还要算出 f′(x₀)。", f: "f(x) =", x0: "x₀（可选）=", fehl: "请输入多项式，例如 x^3 − 2x^2 + 5。", x0f: "x₀ 请填一个数，例如 2 或 −1.5。", regel: "逐项求导——幂法则 (xⁿ)′ = n · xⁿ⁻¹，常数倍法则和加法法则：", konst: "单独的常数求导后为 0：", einsetzen: "代入 x₀：" },
    fr: { hilfe: "Tape une fonction polynôme, p. ex. x^3 − 2x^2 + 5 ou 1/2x^4 − 3x. Facultatif : une valeur x₀, tu calcules alors aussi f′(x₀).", f: "f(x) =", x0: "x₀ (facultatif) =", fehl: "Tape un polynôme, p. ex. x^3 − 2x^2 + 5.", x0f: "Tape x₀ comme nombre, p. ex. 2 ou −1,5.", regel: "Dériver terme par terme – règle de la puissance (xⁿ)′ = n · xⁿ⁻¹, règles du facteur et de la somme :", konst: "Une constante seule disparaît en dérivant :", einsetzen: "Remplacer x par x₀ :" },
    ru: { hilfe: "Введи многочлен, напр. x^3 − 2x^2 + 5 или 1/2x^4 − 3x. Можно указать точку x₀ — тогда посчитаешь и f′(x₀).", f: "f(x) =", x0: "x₀ (необязательно) =", fehl: "Введи многочлен, напр. x^3 − 2x^2 + 5.", x0f: "Введи x₀ числом, напр. 2 или −1,5.", regel: "Дифференцируем почленно — степенное правило (xⁿ)′ = n · xⁿ⁻¹, правило множителя и суммы:", konst: "Отдельное число при дифференцировании исчезает:", einsetzen: "Подставляем x₀:" },
    ar: { hilfe: "اكتب دالة كثيرة حدود، مثل x^3 − 2x^2 + 5 أو 1/2x^4 − 3x. واختياريًا نقطة x₀: عندها تحسب أيضًا f′(x₀).", f: "f(x) =", x0: "x₀ (اختياري) =", fehl: "اكتب كثيرة حدود، مثل x^3 − 2x^2 + 5.", x0f: "اكتب x₀ عددًا، مثل 2 أو −1.5.", regel: "الاشتقاق حدًّا حدًّا – قاعدة القوة (xⁿ)′ = n · xⁿ⁻¹ وقاعدتا المعامل والمجموع:", konst: "العدد الثابت وحده يختفي عند الاشتقاق:", einsetzen: "عوّض x₀:" },
    ja: { hilfe: "整式の関数を入力してください（例：x^3 − 2x^2 + 5、1/2x^4 − 3x）。x₀ も入れると f′(x₀) も求めます（任意）。", f: "f(x) =", x0: "x₀（任意）=", fehl: "整式を入力してください。例：x^3 − 2x^2 + 5", x0f: "x₀ は数で入力してください。例：2、−1.5", regel: "項ごとに微分 – べき乗の公式 (xⁿ)′ = n · xⁿ⁻¹、定数倍・和の公式：", konst: "定数だけの項は微分すると 0：", einsetzen: "x₀ を代入：" },
    pt: { hilfe: "Digite uma função polinomial, ex. x^3 − 2x^2 + 5 ou 1/2x^4 − 3x. Opcional: um ponto x₀, então você calcula também f′(x₀).", f: "f(x) =", x0: "x₀ (opcional) =", fehl: "Digite um polinômio, ex. x^3 − 2x^2 + 5.", x0f: "Digite x₀ como número, ex. 2 ou −1,5.", regel: "Derivar termo a termo – regra da potência (xⁿ)′ = n · xⁿ⁻¹, regras do fator e da soma:", konst: "Uma constante sozinha desaparece ao derivar:", einsetzen: "Substituir x₀:" },
    it: { hilfe: "Scrivi una funzione polinomiale, es. x^3 − 2x^2 + 5 o 1/2x^4 − 3x. Facoltativo: un punto x₀, così calcoli anche f′(x₀).", f: "f(x) =", x0: "x₀ (facoltativo) =", fehl: "Scrivi un polinomio, es. x^3 − 2x^2 + 5.", x0f: "Scrivi x₀ come numero, es. 2 o −1,5.", regel: "Derivare termine per termine – regola della potenza (xⁿ)′ = n · xⁿ⁻¹, regole del fattore e della somma:", konst: "Una costante da sola sparisce derivando:", einsetzen: "Sostituire x₀:" }
  };
  function t(k){ var l = window.MS_MATH_LANG; return (T[l] || T.de)[k] || T.de[k]; }
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }
  var K = FK;
  function glied(p, i){ var q = []; for(var k = 0; k <= i; k++) q.push(k === i ? p[i] : K.B(0)); return q; }
  var ort = document.getElementById("s_ueben"); if(!ort) return;
  MS_EIGEN.einbauen(ort.querySelector(".karte") || ort, {
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "f", label: function(){ return t("f"); }, ph: "x^3 − 2x^2 + 5", breit: true }, { k: "x0", label: function(){ return t("x0"); }, ph: "2", zahl: true, optional: true }],
    erstelle: function(w){
      var p; try { p = K.parse(String(w.f).replace(/,/g, ".")); } catch(e){ throw { meldung: t("fehl") }; }
      if(K.grad(p) > 8) throw { meldung: t("fehl") };
      var d = K.ableitung(p), roh0 = String(w.x0 || "").trim(), x0 = null;
      if(roh0){ x0 = MS_EIGEN.liesZahl(roh0); if(!isFinite(x0)) throw { meldung: t("x0f") }; }
      try { K.setLang(window.MS_MATH_LANG || "de"); } catch(e){}
      var weg = '<p class="z">' + bdi("f(x) = " + esc(K.ptxt(p))) + "</p><p class=\"z\">" + esc(t("regel")) + "</p>";
      for(var i = p.length - 1; i >= 0; i--){
        if(!p[i] || p[i].n === 0) continue;
        var g = glied(p, i), dg = K.ableitung(g);
        var mitte = "";
        if(i >= 2){ var r = []; for(var k = 0; k < i - 1; k++) r.push(K.B(0)); r.push(p[i]); var rt = esc(K.ptxt(r)); mitte = i + " · " + (p[i].n < 0 ? "(" + rt + ")" : rt) + " = "; }
        weg += '<p class="z">' + (i === 0 ? esc(t("konst")) + " " : "") + bdi("(" + esc(K.ptxt(g)) + ")′ = " + mitte + esc(K.ptxt(dg))) + "</p>";
      }
      weg += '<p class="z"><b>' + bdi("f′(x) = " + esc(K.ptxt(d))) + "</b></p>";
      var fragen = [{ art: "term", label: "f′(x) =", soll: d }];
      if(x0 !== null){
        var v = K.wertN(d, x0), xs = MS_EIGEN.zahlTxt(x0);
        weg += '<p class="z">' + esc(t("einsetzen")) + " " + bdi("f′(" + xs + ") = " + esc(K.ptxt(d)).replace(/x/g, x0 < 0 ? "(" + xs + ")" : xs) + " = " + MS_EIGEN.zahlTxt(v)) + "</p>";
        fragen.push({ art: "zahl", label: "f′(" + xs + ") =", soll: v });
      }
      return { aufgabe: bdi("f(x) = " + esc(K.ptxt(p))) + (x0 !== null ? "&nbsp;&nbsp;" + bdi("x₀ = " + MS_EIGEN.zahlTxt(x0)) : ""), fragen: fragen, weg: weg };
    }
  });
})();
