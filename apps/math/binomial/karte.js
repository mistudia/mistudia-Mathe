// binomial/karte.js – 20.12.2026: Binomialverteilung in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Kleine n · 2 Formel von Bernoulli · 3 Kumuliert & Kenngrößen
// Arten:  Binomialkoeffizient · Genau k Treffer · Höchstens/mindestens · Erwartungswert · Streuung · Wie oft ziehen?
(function(){
  "use strict";
  var P = {
    de: { st: ["Kleine n", "Formel von Bernoulli", "Kumuliert & Kenngrößen"], a: ["Binomialkoeffizient", "Genau k Treffer", "Höchstens / mindestens", "Erwartungswert", "Streuung", "Wie oft ziehen?"], runden3: "Runde auf drei Nachkommastellen.",
      vor: "X ist binomialverteilt mit n = {n} und p = {p}.", q_koeff: "Berechne den Binomialkoeffizienten.", q_genau: "Berechne P(X = {k}).", q_wuerfel: "Ein Würfel wird {n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit, genau {k}-mal eine Sechs zu werfen?", q_mind: "Berechne P(X ≥ 1).", q_hoechst: "Berechne P(X ≤ {k}).",
      q_erw: "Berechne den Erwartungswert μ.", q_n: "Wie groß muss n bei p = {p} sein, damit μ = {m} ist?", q_var: "Berechne die Varianz σ².", q_sig: "Berechne die Standardabweichung σ.", q_unten: "Berechne die untere Grenze des Intervalls [μ − σ; μ + σ].", q_oft: "Ein Treffer hat die Wahrscheinlichkeit p = {p}. Wie oft muss man mindestens ziehen, damit P(mindestens ein Treffer) ≥ {q} ist?",
      gegen: "Gegenereignis", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – aufrunden!" },
    en: { st: ["Small n", "Bernoulli formula", "Cumulative & key figures"], a: ["Binomial coefficient", "Exactly k successes", "At most / at least", "Expected value", "Spread", "How many trials?"], runden3: "Round to three decimal places.",
      vor: "X is binomially distributed with n = {n} and p = {p}.", q_koeff: "Calculate the binomial coefficient.", q_genau: "Calculate P(X = {k}).", q_wuerfel: "A die is rolled {n} times. What is the probability of rolling a six exactly {k} times?", q_mind: "Calculate P(X ≥ 1).", q_hoechst: "Calculate P(X ≤ {k}).",
      q_erw: "Calculate the expected value μ.", q_n: "How large must n be for p = {p} so that μ = {m}?", q_var: "Calculate the variance σ².", q_sig: "Calculate the standard deviation σ.", q_unten: "Calculate the lower bound of the interval [μ − σ; μ + σ].", q_oft: "A success has probability p = {p}. How many trials are needed at least so that P(at least one success) ≥ {q}?",
      gegen: "complementary event", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – round up!" },
    es: { st: ["n pequeños", "Fórmula de Bernoulli", "Acumulada y parámetros"], a: ["Coeficiente binomial", "Exactamente k éxitos", "Como máximo / al menos", "Esperanza", "Dispersión", "¿Cuántos intentos?"], runden3: "Redondea a tres cifras decimales.",
      vor: "X sigue una binomial con n = {n} y p = {p}.", q_koeff: "Calcula el coeficiente binomial.", q_genau: "Calcula P(X = {k}).", q_wuerfel: "Se lanza un dado {n} veces. ¿Cuál es la probabilidad de sacar un seis exactamente {k} veces?", q_mind: "Calcula P(X ≥ 1).", q_hoechst: "Calcula P(X ≤ {k}).",
      q_erw: "Calcula la esperanza μ.", q_n: "¿Qué valor debe tener n con p = {p} para que μ = {m}?", q_var: "Calcula la varianza σ².", q_sig: "Calcula la desviación típica σ.", q_unten: "Calcula el extremo inferior del intervalo [μ − σ; μ + σ].", q_oft: "Un éxito tiene probabilidad p = {p}. ¿Cuántos intentos hacen falta como mínimo para que P(al menos un éxito) ≥ {q}?",
      gegen: "suceso contrario", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – ¡redondea hacia arriba!" },
    zh: { st: ["较小的 n", "伯努利公式", "累积概率与特征数"], a: ["二项式系数", "恰好 k 次成功", "至多 / 至少", "期望", "离散程度", "要试几次？"], runden3: "保留三位小数。",
      vor: "X 服从二项分布，n = {n}，p = {p}。", q_koeff: "计算二项式系数。", q_genau: "求 P(X = {k})。", q_wuerfel: "掷一个骰子 {n} 次。恰好掷出 {k} 次六点的概率是多少？", q_mind: "求 P(X ≥ 1)。", q_hoechst: "求 P(X ≤ {k})。",
      q_erw: "求期望 μ。", q_n: "p = {p} 时，n 为多少才能使 μ = {m}？", q_var: "求方差 σ²。", q_sig: "求标准差 σ。", q_unten: "求区间 [μ − σ; μ + σ] 的下限。", q_oft: "一次成功的概率为 p = {p}。至少要试多少次，才能使 P(至少成功一次) ≥ {q}？",
      gegen: "对立事件", h_koeff: "C(n, k) = n! ÷ (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0)；P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p)，σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) ÷ ln(1 − p)——向上取整！" },
    fr: { st: ["Petits n", "Formule de Bernoulli", "Cumulée et paramètres"], a: ["Coefficient binomial", "Exactement k succès", "Au plus / au moins", "Espérance", "Dispersion", "Combien d’essais ?"], runden3: "Arrondis au millième.",
      vor: "X suit une loi binomiale de paramètres n = {n} et p = {p}.", q_koeff: "Calcule le coefficient binomial.", q_genau: "Calcule P(X = {k}).", q_wuerfel: "On lance un dé {n} fois. Quelle est la probabilité d’obtenir exactement {k} fois un six ?", q_mind: "Calcule P(X ≥ 1).", q_hoechst: "Calcule P(X ≤ {k}).",
      q_erw: "Calcule l’espérance μ.", q_n: "Quelle valeur de n faut-il avec p = {p} pour que μ = {m} ?", q_var: "Calcule la variance σ².", q_sig: "Calcule l’écart type σ.", q_unten: "Calcule la borne inférieure de l’intervalle [μ − σ ; μ + σ].", q_oft: "Un succès a la probabilité p = {p}. Combien d’essais faut-il au minimum pour que P(au moins un succès) ≥ {q} ?",
      gegen: "événement contraire", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0) ; P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – arrondir au-dessus !" },
    ru: { st: ["Малые n", "Формула Бернулли", "Накопленные вероятности и характеристики"], a: ["Биномиальный коэффициент", "Ровно k успехов", "Не более / не менее", "Математическое ожидание", "Разброс", "Сколько испытаний?"], runden3: "Округли до тысячных.",
      vor: "X имеет биномиальное распределение с n = {n} и p = {p}.", q_koeff: "Вычисли биномиальный коэффициент.", q_genau: "Вычисли P(X = {k}).", q_wuerfel: "Кубик бросают {n} раз. Какова вероятность выбросить шестёрку ровно {k} раз?", q_mind: "Вычисли P(X ≥ 1).", q_hoechst: "Вычисли P(X ≤ {k}).",
      q_erw: "Вычисли математическое ожидание μ.", q_n: "Каким должно быть n при p = {p}, чтобы μ = {m}?", q_var: "Вычисли дисперсию σ².", q_sig: "Вычисли стандартное отклонение σ.", q_unten: "Вычисли нижнюю границу интервала [μ − σ; μ + σ].", q_oft: "Вероятность успеха p = {p}. Сколько испытаний нужно как минимум, чтобы P(хотя бы один успех) ≥ {q}?",
      gegen: "противоположное событие", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – округлить вверх!" },
    ar: { st: ["قيم n صغيرة", "صيغة برنولي", "التراكمي والمقاييس"], a: ["معامل ثنائي الحد", "k نجاحات بالضبط", "على الأكثر / على الأقل", "القيمة المتوقعة", "التشتت", "كم محاولة؟"], runden3: "قرّب لثلاث منازل عشرية.",
      vor: "X يتبع توزيعًا ثنائي الحد بـ n = {n} وp = {p}.", q_koeff: "احسب معامل ثنائي الحد.", q_genau: "احسب P(X = {k}).", q_wuerfel: "يُرمى نرد {n} مرات. ما احتمال الحصول على ستة {k} مرات بالضبط؟", q_mind: "احسب P(X ≥ 1).", q_hoechst: "احسب P(X ≤ {k}).",
      q_erw: "احسب القيمة المتوقعة μ.", q_n: "كم يجب أن يكون n عند p = {p} لتكون μ = {m}؟", q_var: "احسب التباين σ².", q_sig: "احسب الانحراف المعياري σ.", q_unten: "احسب الحد الأدنى للمجال [μ − σ; μ + σ].", q_oft: "احتمال النجاح p = {p}. كم محاولة تلزم على الأقل لتكون P(نجاح واحد على الأقل) ≥ {q}؟",
      gegen: "الحدث المتمم", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0)؛ P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p)، σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – قرّب للأعلى!" },
    ja: { st: ["小さい n", "反復試行の公式", "累積確率と特性値"], a: ["二項係数", "ちょうど k 回成功", "以下 / 以上", "期待値", "散らばり", "何回試す？"], runden3: "小数第3位まで求めよう。",
      vor: "X は n = {n}、p = {p} の二項分布にしたがう。", q_koeff: "二項係数を計算しよう。", q_genau: "P(X = {k}) を求めよう。", q_wuerfel: "サイコロを {n} 回投げる。6 がちょうど {k} 回出る確率は？", q_mind: "P(X ≥ 1) を求めよう。", q_hoechst: "P(X ≤ {k}) を求めよう。",
      q_erw: "期待値 μ を求めよう。", q_n: "p = {p} のとき μ = {m} になる n は？", q_var: "分散 σ² を求めよう。", q_sig: "標準偏差 σ を求めよう。", q_unten: "区間 [μ − σ; μ + σ] の下端を求めよう。", q_oft: "成功の確率は p = {p}。P(少なくとも1回成功) ≥ {q} にするには最低何回試す？",
      gegen: "余事象", h_koeff: "C(n, k) = n! ÷ (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0)、P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p)、σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) ÷ ln(1 − p)――切り上げ！" },
    pt: { st: ["n pequenos", "Fórmula de Bernoulli", "Acumulada e parâmetros"], a: ["Coeficiente binomial", "Exatamente k sucessos", "No máximo / pelo menos", "Valor esperado", "Dispersão", "Quantas tentativas?"], runden3: "Arredonde para três casas decimais.",
      vor: "X tem distribuição binomial com n = {n} e p = {p}.", q_koeff: "Calcule o coeficiente binomial.", q_genau: "Calcule P(X = {k}).", q_wuerfel: "Um dado é lançado {n} vezes. Qual é a probabilidade de sair seis exatamente {k} vezes?", q_mind: "Calcule P(X ≥ 1).", q_hoechst: "Calcule P(X ≤ {k}).",
      q_erw: "Calcule o valor esperado μ.", q_n: "Qual deve ser n com p = {p} para que μ = {m}?", q_var: "Calcule a variância σ².", q_sig: "Calcule o desvio padrão σ.", q_unten: "Calcule o limite inferior do intervalo [μ − σ; μ + σ].", q_oft: "Um sucesso tem probabilidade p = {p}. Quantas tentativas são necessárias no mínimo para que P(pelo menos um sucesso) ≥ {q}?",
      gegen: "evento complementar", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – arredonde para cima!" },
    it: { st: ["n piccoli", "Formula di Bernoulli", "Cumulata e parametri"], a: ["Coefficiente binomiale", "Esattamente k successi", "Al massimo / almeno", "Valore atteso", "Dispersione", "Quante prove?"], runden3: "Arrotonda a tre decimali.",
      vor: "X ha distribuzione binomiale con n = {n} e p = {p}.", q_koeff: "Calcola il coefficiente binomiale.", q_genau: "Calcola P(X = {k}).", q_wuerfel: "Si lancia un dado {n} volte. Qual è la probabilità di ottenere un sei esattamente {k} volte?", q_mind: "Calcola P(X ≥ 1).", q_hoechst: "Calcola P(X ≤ {k}).",
      q_erw: "Calcola il valore atteso μ.", q_n: "Quanto deve valere n con p = {p} perché μ = {m}?", q_var: "Calcola la varianza σ².", q_sig: "Calcola la deviazione standard σ.", q_unten: "Calcola l’estremo inferiore dell’intervallo [μ − σ; μ + σ].", q_oft: "Un successo ha probabilità p = {p}. Quante prove servono almeno perché P(almeno un successo) ≥ {q}?",
      gegen: "evento complementare", h_koeff: "C(n, k) = n! : (k! · (n − k)!)", h_genau: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", h_mind: "P(X ≥ 1) = 1 − P(X = 0); P(X ≤ k) = P(X = 0) + … + P(X = k)", h_erw: "μ = n · p", h_sig: "σ² = n · p · (1 − p), σ = √σ²", h_oft: "1 − (1 − p)ⁿ ≥ q ⇔ n ≥ ln(1 − q) : ln(1 − p) – arrotonda per eccesso!" }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function C(n, k){ var c = 1; for(var i = 1; i <= k; i++) c = c * (n - k + i) / i; return Math.round(c); }
  function B(n, p, k){ return C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function h(n){ return String(n).split("").map(function(c){ return SUP[c] || c; }).join(""); }
  function rund(A){ A.tol = 0.0006; A.stellen = 3; A.rund = 3; }
  function gen(st, art){
    var A = { ein: "zahl" }, n, p, k;
    switch(art){
      case "koeff": n = st === 1 ? rnd(3, 6) : st === 2 ? rnd(6, 12) : rnd(12, 20); k = rnd(st === 1 ? 1 : 2, Math.min(n - 1, st === 3 ? 5 : 4)); A.n = n; A.k = k; A.lsg = C(n, k); return A;
      case "genau":
        if(st === 3){ A.w = true; n = rnd(3, 10); k = rnd(1, 3); p = 1 / 6; } else { n = st === 1 ? rnd(2, 4) : rnd(5, 12); p = st === 1 ? wahl([0.5, 0.2, 0.1]) : wahl([0.1, 0.2, 0.3, 0.4, 0.25, 0.6, 0.7]); k = rnd(0, Math.min(n, st === 1 ? n : 5)); }
        A.n = n; A.p = p; A.k = k; A.wert = B(n, p, k); A.lsg = r(A.wert, 3); rund(A); return A;
      case "mind":
        n = st === 1 ? rnd(2, 6) : rnd(5, 15); p = wahl([0.1, 0.2, 0.3, 0.05, 0.4]); A.n = n; A.p = p; A.typ = st === 1 ? "mind" : "hoechst"; A.k = st === 1 ? 0 : st === 2 ? 1 : rnd(2, 3);
        A.wert = st === 1 ? 1 - Math.pow(1 - p, n) : (function(){ var s = 0; for(var i = 0; i <= A.k; i++) s += B(n, p, i); return s; })(); A.lsg = r(A.wert, 3); rund(A); return A;
      case "erw":
        if(st === 3){ var pd = wahl([[0.2, 5], [0.25, 4], [0.4, 5], [0.5, 2], [0.1, 10]]); p = pd[0]; n = pd[1] * rnd(2, 12); A.p = p; A.m = r(n * p, 4); A.lsg = n; A.rueck = true; return A; }
        n = st === 1 ? rnd(2, 10) * 10 : rnd(12, 80); p = st === 1 ? wahl([0.1, 0.2, 0.5, 0.25]) : wahl([0.15, 0.35, 0.45, 0.12, 0.08]); A.n = n; A.p = p; A.lsg = r(n * p, 4); return A;
      case "sig":
        n = st === 1 ? wahl([16, 36, 64, 100]) : rnd(20, 200); p = st === 1 ? 0.5 : wahl([0.1, 0.2, 0.3, 0.6, 0.75]); A.n = n; A.p = p; A.var = n * p * (1 - p);
        if(st === 1){ A.typ = "sig"; A.lsg = r(Math.sqrt(A.var), 4); return A; }
        if(st === 2){ A.typ = wahl(["var", "sig"]); A.wert = A.typ === "var" ? A.var : Math.sqrt(A.var); A.lsg = r(A.wert, 2); if(!Number.isInteger(A.lsg)){ A.tol = 0.006; A.stellen = 2; A.rund = 2; } return A; }
        A.typ = "unten"; A.wert = n * p - Math.sqrt(A.var); A.lsg = r(A.wert, 2); A.tol = 0.006; A.stellen = 2; A.rund = 2; return A;
      default:
        p = st === 1 ? 0.5 : wahl([0.1, 0.2, 0.3, 0.05, 0.4]); var q = st === 3 ? wahl([0.99, 0.95]) : wahl([0.9, 0.95]); if(st === 1) q = wahl([0.9, 0.95, 0.99]);
        A.p = p; A.q = q; A.wert = Math.log(1 - q) / Math.log(1 - p); A.lsg = Math.ceil(A.wert - 1e-9); return A;
    }
  }
  function frage(A, l){
    var rd = A.rund ? '<p class="mk-tipp">' + E(T("runden" + A.rund, null, l)) + "</p>" : "", vor = "<p>" + E(T("vor", { n: A.n, p: z(A.p, l) }, l)) + "</p>";
    switch(A.art){
      case "koeff": return "<p>" + E(T("q_koeff", null, l)) + '</p><p><span class="mk-ausdr" dir="ltr"><span>C(' + A.n + ", " + A.k + ") = ?</span></span></p>";
      case "genau": return A.w ? "<p>" + E(T("q_wuerfel", { n: A.n, k: A.k }, l)) + "</p>" + rd : vor + "<p>" + E(T("q_genau", { k: A.k }, l)) + "</p>" + rd;
      case "mind": return vor + "<p>" + E(T(A.typ === "mind" ? "q_mind" : "q_hoechst", { k: A.k }, l)) + "</p>" + rd;
      case "erw": return A.rueck ? "<p>" + E(T("q_n", { p: z(A.p, l), m: z(A.m, l) }, l)) + "</p>" : vor + "<p>" + E(T("q_erw", null, l)) + "</p>";
      case "sig": return vor + "<p>" + E(T("q_" + A.typ, null, l)) + "</p>" + rd;
      default: return "<p>" + E(T("q_oft", { p: z(A.p, l), q: z(A.q, l) }, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile, pp = z(A.p, l), qq = z(r(1 - A.p, 6), l);
    switch(A.art){
      case "koeff": return Z("n! : (k! · (n − k)!)", A.n + "! : (" + A.k + "! · " + (A.n - A.k) + "!) = <b>" + A.lsg + "</b>");
      case "genau": { var p6 = A.w ? "1/6" : pp, q6 = A.w ? "5/6" : qq; return Z("C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ", C(A.n, A.k) + " · (" + p6 + ")" + h(A.k) + " · (" + q6 + ")" + h(A.n - A.k)) + Z("", "≈ <b>" + z(A.lsg, l) + "</b>"); }
      case "mind": if(A.typ === "mind") return Z(T("gegen", null, l), "1 − P(X = 0) = 1 − " + qq + h(A.n) + " ≈ <b>" + z(A.lsg, l) + "</b>");
        var o = ""; for(var i = 0; i <= A.k; i++) o += Z(i ? "" : "P(X ≤ " + A.k + ")", "P(X = " + i + ") = " + C(A.n, i) + " · " + pp + h(i) + " · " + qq + h(A.n - i) + " ≈ " + z(r(B(A.n, A.p, i), 4), l)); return o + Z("", "≈ <b>" + z(A.lsg, l) + "</b>");
      case "erw": return A.rueck ? Z("n = μ : p", z(A.m, l) + " : " + pp + " = <b>" + A.lsg + "</b>") : Z("μ = n · p", A.n + " · " + pp + " = <b>" + z(A.lsg, l) + "</b>");
      case "sig": { var v = Z("σ² = n · p · (1 − p)", A.n + " · " + pp + " · " + qq + " = " + z(A.var, l)); if(A.typ === "var") return v + Z("", "<b>σ² = " + z(A.lsg, l) + "</b>"); v += Z("σ = √σ²", "√" + z(A.var, l) + (A.rund ? " ≈ " : " = ") + (A.typ === "sig" ? "<b>" + z(A.lsg, l) + "</b>" : z(r(Math.sqrt(A.var), 3), l))); if(A.typ === "unten") v += Z("μ − σ", z(A.n * A.p, l) + " − " + z(r(Math.sqrt(A.var), 3), l) + " ≈ <b>" + z(A.lsg, l) + "</b>"); return v; }
      default: return Z("1 − (1 − p)ⁿ ≥ " + z(A.q, l), "(" + qq + ")ⁿ ≤ " + z(r(1 - A.q, 6), l)) + Z("n ≥ ln(" + z(r(1 - A.q, 6), l) + ") : ln(" + qq + ")", "≈ " + z(r(A.wert, 2), l) + " ⇒ <b>n = " + A.lsg + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ koeff: "h_koeff", genau: "h_genau", mind: "h_mind", erw: "h_erw", sig: "h_sig", oft: "h_oft" }[A.art], null, l)]; }
  K.einfach({ id: "biK", typ: "math.binomial.mix", alt: ["math.binomial"], topics: ["binomialverteilung"], P: P, arten: ["koeff", "genau", "mind", "erw", "sig", "oft"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
