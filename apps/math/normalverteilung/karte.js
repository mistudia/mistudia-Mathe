// normalverteilung/karte.js – 20.12.2026: Normalverteilung in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 σ-Regeln & Standardisieren · 2 Mit Φ · 3 Rückwärts & Sachaufgaben
// Arten:  z-Wert · σ-Intervalle · P(X ≤ x) · P(a ≤ X ≤ b) · P(X ≥ x) · Quantil
(function(){
  "use strict";
  var P = {
    de: { st: ["σ-Regeln & Standardisieren", "Mit Φ", "Rückwärts & Sachaufgaben"], a: ["z-Wert", "σ-Intervalle", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Quantil"], runden3: "Runde auf drei Nachkommastellen.",
      vor: "X ist normalverteilt mit μ = {m} und σ = {s}.", groesse: "Die Körpergröße X (in cm) ist normalverteilt mit μ = {m} und σ = {s}.", abf: "Die Füllmenge X (in ml) einer Flasche ist normalverteilt mit μ = {m} und σ = {s}.",
      q_z: "Berechne den z-Wert von x = {x}.", q_regel: "Wie viel Prozent der Werte liegen ungefähr im Intervall [{a}; {b}]? (σ-Regel)", q_reg95: "Gib die obere Grenze des symmetrischen Intervalls um μ an, in dem 95 % der Werte liegen.",
      q_kl: "Berechne P(X ≤ {x}).", q_zw: "Berechne P({a} ≤ X ≤ {b}).", q_gr: "Berechne P(X ≥ {x}).", q_qu: "Für welches x gilt P(X ≤ x) = {p}?", q_qu1: "Für welches x gilt P(X ≤ x) ≈ {p}? (σ-Regel)",
      regel: "σ-Regeln: μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "in Prozent",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Standardisieren, dann Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Φ(z) = p rückwärts lesen (z. B. Φ(1,28) ≈ 0,9), dann x = μ + z · σ." },
    en: { st: ["σ rules & standardising", "With Φ", "Backwards & word problems"], a: ["z-score", "σ intervals", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Quantile"], runden3: "Round to three decimal places.",
      vor: "X is normally distributed with μ = {m} and σ = {s}.", groesse: "Body height X (in cm) is normally distributed with μ = {m} and σ = {s}.", abf: "The fill volume X (in ml) of a bottle is normally distributed with μ = {m} and σ = {s}.",
      q_z: "Calculate the z-score of x = {x}.", q_regel: "About what percentage of the values lie in the interval [{a}; {b}]? (σ rule)", q_reg95: "Give the upper bound of the symmetric interval around μ that contains 95 % of the values.",
      q_kl: "Calculate P(X ≤ {x}).", q_zw: "Calculate P({a} ≤ X ≤ {b}).", q_gr: "Calculate P(X ≥ {x}).", q_qu: "For which x is P(X ≤ x) = {p}?", q_qu1: "For which x is P(X ≤ x) ≈ {p}? (σ rule)",
      regel: "σ rules: μ ± 1σ ≈ 68.3 %, μ ± 2σ ≈ 95.4 %, μ ± 3σ ≈ 99.7 %", prozent: "in percent",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68.3 % · μ ± 2σ ≈ 95.4 % · μ ± 3σ ≈ 99.7 % · 95 % ↔ μ ± 1.96σ", h_kl: "Standardise, then Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Read Φ(z) = p backwards (e.g. Φ(1.28) ≈ 0.9), then x = μ + z · σ." },
    es: { st: ["Reglas σ y tipificar", "Con Φ", "Al revés y problemas"], a: ["Valor z", "Intervalos σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Cuantil"], runden3: "Redondea a tres cifras decimales.",
      vor: "X sigue una normal con μ = {m} y σ = {s}.", groesse: "La estatura X (en cm) sigue una normal con μ = {m} y σ = {s}.", abf: "El volumen X (en ml) de una botella sigue una normal con μ = {m} y σ = {s}.",
      q_z: "Calcula el valor z de x = {x}.", q_regel: "¿Qué porcentaje de los valores está aproximadamente en [{a}; {b}]? (regla σ)", q_reg95: "Da el extremo superior del intervalo simétrico alrededor de μ que contiene el 95 % de los valores.",
      q_kl: "Calcula P(X ≤ {x}).", q_zw: "Calcula P({a} ≤ X ≤ {b}).", q_gr: "Calcula P(X ≥ {x}).", q_qu: "¿Para qué x se cumple P(X ≤ x) = {p}?", q_qu1: "¿Para qué x se cumple P(X ≤ x) ≈ {p}? (regla σ)",
      regel: "Reglas σ: μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "en porcentaje",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Tipifica y luego Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Lee Φ(z) = p al revés (p. ej. Φ(1,28) ≈ 0,9), luego x = μ + z · σ." },
    zh: { st: ["σ 法则与标准化", "用 Φ", "反求与应用题"], a: ["z 值", "σ 区间", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "分位数"], runden3: "保留三位小数。",
      vor: "X 服从正态分布，μ = {m}，σ = {s}。", groesse: "身高 X（厘米）服从正态分布，μ = {m}，σ = {s}。", abf: "一瓶的灌装量 X（毫升）服从正态分布，μ = {m}，σ = {s}。",
      q_z: "求 x = {x} 的 z 值。", q_regel: "约有百分之几的数值落在区间 [{a}; {b}] 内？（σ 法则）", q_reg95: "写出以 μ 为中心、包含 95% 数值的对称区间的上限。",
      q_kl: "求 P(X ≤ {x})。", q_zw: "求 P({a} ≤ X ≤ {b})。", q_gr: "求 P(X ≥ {x})。", q_qu: "x 为多少时 P(X ≤ x) = {p}？", q_qu1: "x 为多少时 P(X ≤ x) ≈ {p}？（σ 法则）",
      regel: "σ 法则：μ ± 1σ ≈ 68.3%，μ ± 2σ ≈ 95.4%，μ ± 3σ ≈ 99.7%", prozent: "百分比",
      h_z: "z = (x − μ) ÷ σ", h_regel: "μ ± 1σ ≈ 68.3% · μ ± 2σ ≈ 95.4% · μ ± 3σ ≈ 99.7% · 95% ↔ μ ± 1.96σ", h_kl: "先标准化，再求 Φ(z)。", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "由 Φ(z) = p 反查 z（例如 Φ(1.28) ≈ 0.9），再 x = μ + z · σ。" },
    fr: { st: ["Règles σ et centrer-réduire", "Avec Φ", "À l’envers et problèmes"], a: ["Valeur z", "Intervalles σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Quantile"], runden3: "Arrondis au millième.",
      vor: "X suit une loi normale de moyenne μ = {m} et d’écart type σ = {s}.", groesse: "La taille X (en cm) suit une loi normale avec μ = {m} et σ = {s}.", abf: "Le volume X (en ml) d’une bouteille suit une loi normale avec μ = {m} et σ = {s}.",
      q_z: "Calcule la valeur z de x = {x}.", q_regel: "Quel pourcentage des valeurs se trouve environ dans [{a} ; {b}] ? (règle σ)", q_reg95: "Donne la borne supérieure de l’intervalle symétrique autour de μ qui contient 95 % des valeurs.",
      q_kl: "Calcule P(X ≤ {x}).", q_zw: "Calcule P({a} ≤ X ≤ {b}).", q_gr: "Calcule P(X ≥ {x}).", q_qu: "Pour quel x a-t-on P(X ≤ x) = {p} ?", q_qu1: "Pour quel x a-t-on P(X ≤ x) ≈ {p} ? (règle σ)",
      regel: "Règles σ : μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "en pourcentage",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Centrer-réduire, puis Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Lis Φ(z) = p à l’envers (p. ex. Φ(1,28) ≈ 0,9), puis x = μ + z · σ." },
    ru: { st: ["Правила σ и нормирование", "С функцией Φ", "Обратные и текстовые задачи"], a: ["z-значение", "Интервалы σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Квантиль"], runden3: "Округли до тысячных.",
      vor: "X распределена нормально с μ = {m} и σ = {s}.", groesse: "Рост X (в см) распределён нормально с μ = {m} и σ = {s}.", abf: "Объём X (в мл) бутылки распределён нормально с μ = {m} и σ = {s}.",
      q_z: "Вычисли z-значение для x = {x}.", q_regel: "Какой процент значений примерно лежит в [{a}; {b}]? (правило σ)", q_reg95: "Укажи верхнюю границу симметричного интервала вокруг μ, содержащего 95 % значений.",
      q_kl: "Вычисли P(X ≤ {x}).", q_zw: "Вычисли P({a} ≤ X ≤ {b}).", q_gr: "Вычисли P(X ≥ {x}).", q_qu: "При каком x P(X ≤ x) = {p}?", q_qu1: "При каком x P(X ≤ x) ≈ {p}? (правило σ)",
      regel: "Правила σ: μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "в процентах",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Нормируй, затем Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Найди z по Φ(z) = p (например, Φ(1,28) ≈ 0,9), затем x = μ + z · σ." },
    ar: { st: ["قواعد σ والتوحيد", "باستخدام Φ", "عكسيًا ومسائل"], a: ["قيمة z", "مجالات σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "المئين"], runden3: "قرّب لثلاث منازل عشرية.",
      vor: "X يتبع توزيعًا طبيعيًا بـ μ = {m} وσ = {s}.", groesse: "الطول X (بالسنتيمتر) يتبع توزيعًا طبيعيًا بـ μ = {m} وσ = {s}.", abf: "كمية التعبئة X (بالمل) لزجاجة تتبع توزيعًا طبيعيًا بـ μ = {m} وσ = {s}.",
      q_z: "احسب قيمة z للقيمة x = {x}.", q_regel: "ما النسبة المئوية التقريبية للقيم في المجال [{a}; {b}]؟ (قاعدة σ)", q_reg95: "أعطِ الحد الأعلى للمجال المتماثل حول μ الذي يحتوي 95 % من القيم.",
      q_kl: "احسب P(X ≤ {x}).", q_zw: "احسب P({a} ≤ X ≤ {b}).", q_gr: "احسب P(X ≥ {x}).", q_qu: "لأي x يكون P(X ≤ x) = {p}؟", q_qu1: "لأي x يكون P(X ≤ x) ≈ {p}؟ (قاعدة σ)",
      regel: "قواعد σ: μ ± 1σ ≈ 68.3 %، μ ± 2σ ≈ 95.4 %، μ ± 3σ ≈ 99.7 %", prozent: "بالنسبة المئوية",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68.3 % · μ ± 2σ ≈ 95.4 % · μ ± 3σ ≈ 99.7 % · 95 % ↔ μ ± 1.96σ", h_kl: "وحّد ثم احسب Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "اقرأ Φ(z) = p عكسيًا (مثلًا Φ(1.28) ≈ 0.9) ثم x = μ + z · σ." },
    ja: { st: ["σの法則と標準化", "Φ を使う", "逆算と文章題"], a: ["z の値", "σ の区間", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "分位点"], runden3: "小数第3位まで求めよう。",
      vor: "X は μ = {m}、σ = {s} の正規分布にしたがう。", groesse: "身長 X（cm）は μ = {m}、σ = {s} の正規分布にしたがう。", abf: "ボトルの内容量 X（ml）は μ = {m}、σ = {s} の正規分布にしたがう。",
      q_z: "x = {x} の z の値を求めよう。", q_regel: "区間 [{a}; {b}] に入る値はおよそ何％？（σの法則）", q_reg95: "μ を中心として値の 95 % を含む区間の上端を答えよう。",
      q_kl: "P(X ≤ {x}) を求めよう。", q_zw: "P({a} ≤ X ≤ {b}) を求めよう。", q_gr: "P(X ≥ {x}) を求めよう。", q_qu: "P(X ≤ x) = {p} となる x は？", q_qu1: "P(X ≤ x) ≈ {p} となる x は？（σの法則）",
      regel: "σの法則：μ ± 1σ ≈ 68.3 %、μ ± 2σ ≈ 95.4 %、μ ± 3σ ≈ 99.7 %", prozent: "％で",
      h_z: "z = (x − μ) ÷ σ", h_regel: "μ ± 1σ ≈ 68.3 % · μ ± 2σ ≈ 95.4 % · μ ± 3σ ≈ 99.7 % · 95 % ↔ μ ± 1.96σ", h_kl: "標準化してから Φ(z)。", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Φ(z) = p から z を読みとり（例：Φ(1.28) ≈ 0.9）、x = μ + z · σ。" },
    pt: { st: ["Regras σ e padronizar", "Com Φ", "Ao contrário e problemas"], a: ["Valor z", "Intervalos σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Quantil"], runden3: "Arredonde para três casas decimais.",
      vor: "X tem distribuição normal com μ = {m} e σ = {s}.", groesse: "A altura X (em cm) tem distribuição normal com μ = {m} e σ = {s}.", abf: "O volume X (em ml) de uma garrafa tem distribuição normal com μ = {m} e σ = {s}.",
      q_z: "Calcule o valor z de x = {x}.", q_regel: "Aproximadamente quantos por cento dos valores estão em [{a}; {b}]? (regra σ)", q_reg95: "Dê o limite superior do intervalo simétrico em torno de μ que contém 95 % dos valores.",
      q_kl: "Calcule P(X ≤ {x}).", q_zw: "Calcule P({a} ≤ X ≤ {b}).", q_gr: "Calcule P(X ≥ {x}).", q_qu: "Para qual x vale P(X ≤ x) = {p}?", q_qu1: "Para qual x vale P(X ≤ x) ≈ {p}? (regra σ)",
      regel: "Regras σ: μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "em porcentagem",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Padronize e depois Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Leia Φ(z) = p ao contrário (ex.: Φ(1,28) ≈ 0,9), depois x = μ + z · σ." },
    it: { st: ["Regole σ e standardizzare", "Con Φ", "Al contrario e problemi"], a: ["Valore z", "Intervalli σ", "P(X ≤ x)", "P(a ≤ X ≤ b)", "P(X ≥ x)", "Quantile"], runden3: "Arrotonda a tre decimali.",
      vor: "X ha distribuzione normale con μ = {m} e σ = {s}.", groesse: "L’altezza X (in cm) ha distribuzione normale con μ = {m} e σ = {s}.", abf: "Il volume X (in ml) di una bottiglia ha distribuzione normale con μ = {m} e σ = {s}.",
      q_z: "Calcola il valore z di x = {x}.", q_regel: "Circa quale percentuale dei valori sta in [{a}; {b}]? (regola σ)", q_reg95: "Indica l’estremo superiore dell’intervallo simmetrico intorno a μ che contiene il 95 % dei valori.",
      q_kl: "Calcola P(X ≤ {x}).", q_zw: "Calcola P({a} ≤ X ≤ {b}).", q_gr: "Calcola P(X ≥ {x}).", q_qu: "Per quale x vale P(X ≤ x) = {p}?", q_qu1: "Per quale x vale P(X ≤ x) ≈ {p}? (regola σ)",
      regel: "Regole σ: μ ± 1σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %", prozent: "in percentuale",
      h_z: "z = (x − μ) : σ", h_regel: "μ ± 1σ ≈ 68,3 % · μ ± 2σ ≈ 95,4 % · μ ± 3σ ≈ 99,7 % · 95 % ↔ μ ± 1,96σ", h_kl: "Standardizza, poi Φ(z).", h_zw: "P(a ≤ X ≤ b) = Φ(z_b) − Φ(z_a)", h_gr: "P(X ≥ x) = 1 − Φ(z)", h_qu: "Leggi Φ(z) = p al contrario (es. Φ(1,28) ≈ 0,9), poi x = μ + z · σ." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  // Φ über erf (Abramowitz–Stegun 7.1.26, Fehler < 1,5e-7) und Umkehrung per Intervallhalbierung
  function erf(x){ var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
  function Phi(x){ return 0.5 * (1 + erf(x / Math.SQRT2)); }
  function inv(p){ var a = -6, b = 6; for(var i = 0; i < 60; i++){ var m = (a + b) / 2; if(Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }
  function verteilung(st){ if(st === 3 && Math.random() < 0.5) return wahl([{ m: rnd(165, 180), s: rnd(5, 9), ctx: "groesse" }, { m: wahl([500, 750, 1000]), s: rnd(3, 12), ctx: "abf" }]); return { m: rnd(st === 1 ? 2 : 4, st === 1 ? 10 : 30) * 10, s: st === 1 ? wahl([5, 10, 20]) : rnd(3, 15) }; }
  function rund(A){ A.tol = 0.002; A.stellen = 3; A.rund = 3; }
  function gen(st, art){
    var D = verteilung(st), A = { ein: "zahl", m: D.m, s: D.s, ctx: D.ctx }, k;
    switch(art){
      case "z": k = st === 1 ? rnd(-3, 3) : r(rnd(-25, 25) / 10, 1); A.x = r(D.m + k * D.s, 4); A.lsg = r((A.x - D.m) / D.s, 4); if(!Number.isInteger(A.lsg * 100)){ A.tol = 0.006; A.stellen = 2; } return A;
      case "regel": if(st === 3){ A.r95 = true; A.wert = D.m + 1.96 * D.s; A.lsg = r(A.wert, 2); A.tol = 0.06; A.stellen = 2; return A; } k = rnd(1, 3); A.a = D.m - k * D.s; A.b = D.m + k * D.s; A.lsg = [68.3, 95.4, 99.7][k - 1]; A.tol = 0.6; A.einheit = "%"; A.k = k; return A;
      case "kl": if(st === 1){ k = wahl([0, 1, -1, 2, -2]); A.x = D.m + k * D.s; A.lsg = [0.023, 0.159, 0.5, 0.841, 0.977][k + 2]; A.tol = 0.003; A.k = k; return A; }
        A.x = r(D.m + rnd(-20, 20) / 10 * D.s, 1); A.wert = Phi((A.x - D.m) / D.s); A.lsg = r(A.wert, 3); rund(A); return A;
      case "zw": if(st === 1){ k = rnd(1, 2); A.a = D.m - k * D.s; A.b = D.m + k * D.s; A.lsg = [0.683, 0.954][k - 1]; A.tol = 0.003; A.k = k; return A; }
        var u = rnd(-20, 10) / 10, o = u + rnd(5, 20) / 10; A.a = r(D.m + u * D.s, 1); A.b = r(D.m + o * D.s, 1); A.wert = Phi((A.b - D.m) / D.s) - Phi((A.a - D.m) / D.s); A.lsg = r(A.wert, 3); rund(A); return A;
      case "gr": if(st === 1){ k = wahl([1, 2, 0, -1]); A.x = D.m + k * D.s; A.lsg = [0.841, 0.5, 0.159, 0.023][k + 1]; A.tol = 0.003; A.k = k; return A; }
        A.x = r(D.m + rnd(-15, 25) / 10 * D.s, 1); A.wert = 1 - Phi((A.x - D.m) / D.s); A.lsg = r(A.wert, 3); rund(A); return A;
      default: if(st === 1){ k = wahl([1, -1, 2, 0]); A.p = { "1": 0.841, "-1": 0.159, "2": 0.977, "0": 0.5 }[k]; A.lsg = D.m + k * D.s; A.k = k; A.qu1 = true; return A; }
        A.p = wahl([0.9, 0.95, 0.8, 0.1, 0.25, 0.75, 0.99]); A.zq = inv(A.p); A.wert = D.m + A.zq * D.s; A.lsg = r(A.wert, 1); A.tol = Math.max(0.15, D.s * 0.02); A.stellen = 1; A.rund = 1; return A;
    }
  }
  function frage(A, l){
    var vor = "<p>" + E(T(A.ctx || "vor", { m: z(A.m, l), s: z(A.s, l) }, l)) + "</p>", rd = A.rund ? '<p class="mk-tipp">' + E(T("runden" + A.rund, null, l)) + "</p>" : "", q = function(k, v){ return "<p>" + E(T(k, v, l)) + "</p>"; };
    switch(A.art){
      case "z": return vor + q("q_z", { x: z(A.x, l) }) + (A.tol ? '<p class="mk-tipp">' + E(T("runden2", null, l)) + "</p>" : "");
      case "regel": return vor + (A.r95 ? q("q_reg95") + '<p class="mk-tipp">' + E(T("runden2", null, l)) + "</p>" : q("q_regel", { a: z(A.a, l), b: z(A.b, l) }));
      case "kl": return vor + q("q_kl", { x: z(A.x, l) }) + rd;
      case "zw": return vor + q("q_zw", { a: z(A.a, l), b: z(A.b, l) }) + rd;
      case "gr": return vor + q("q_gr", { x: z(A.x, l) }) + rd;
      default: return vor + q(A.qu1 ? "q_qu1" : "q_qu", { p: z(A.p, l) }) + rd;
    }
  }
  function weg(A, l){
    var Z = K.zeile, zt = function(x){ return "(" + z(x, l) + " − " + z(A.m, l) + ") : " + z(A.s, l) + " = " + z(r((x - A.m) / A.s, 2), l); };
    switch(A.art){
      case "z": return Z("z = (x − μ) : σ", zt(A.x).replace(/= [^=]+$/, "") + "= <b>" + z(A.lsg, l) + "</b>");
      case "regel": return A.r95 ? Z("μ + 1,96 · σ".replace(",", z(1.5, l).charAt(1)), z(A.m, l) + " + " + z(1.96, l) + " · " + z(A.s, l) + " ≈ <b>" + z(A.lsg, l) + "</b>") : Z("μ ± " + A.k + "σ", "<b>≈ " + z(A.lsg, l) + " %</b>") + Z("", E(T("regel", null, l)));
      case "kl": return A.k != null ? Z("x = μ " + (A.k < 0 ? "− " + -A.k : "+ " + A.k) + "σ", "Φ(" + A.k + ") ≈ <b>" + z(A.lsg, l) + "</b>") : Z("z", zt(A.x)) + Z("Φ(z)", "≈ <b>" + z(A.lsg, l) + "</b>");
      case "zw": return A.k != null ? Z("μ ± " + A.k + "σ", "≈ <b>" + z(A.lsg, l) + "</b>") : Z("z_a, z_b", zt(A.a) + " · " + zt(A.b)) + Z("Φ(z_b) − Φ(z_a)", z(r(Phi((A.b - A.m) / A.s), 4), l) + " − " + z(r(Phi((A.a - A.m) / A.s), 4), l) + " ≈ <b>" + z(A.lsg, l) + "</b>");
      case "gr": return A.k != null ? Z("1 − Φ(" + A.k + ")", "≈ <b>" + z(A.lsg, l) + "</b>") : Z("z", zt(A.x)) + Z("1 − Φ(z)", "1 − " + z(r(1 - A.wert, 4), l) + " ≈ <b>" + z(A.lsg, l) + "</b>");
      default: return A.qu1 ? Z("Φ(" + A.k + ") ≈ " + z(A.p, l), "x = μ " + (A.k < 0 ? "− " : "+ ") + Math.abs(A.k) + "σ = <b>" + z(A.lsg, l) + "</b>") : Z("Φ(z) = " + z(A.p, l), "z ≈ " + z(r(A.zq, 3), l)) + Z("x = μ + z · σ", z(A.m, l) + " + " + z(r(A.zq, 3), l) + " · " + z(A.s, l) + " ≈ <b>" + z(A.lsg, l) + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ z: "h_z", regel: "h_regel", kl: "h_kl", zw: "h_zw", gr: "h_gr", qu: "h_qu" }[A.art], null, l)]; }
  K.einfach({ id: "nvK", typ: "math.normalverteilung.mix", alt: ["math.normalverteilung"], topics: ["normalverteilung"], P: P, arten: ["z", "regel", "kl", "zw", "gr", "qu"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
