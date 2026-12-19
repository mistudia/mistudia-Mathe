// physik/relativ/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Lorentzfaktor γ = 1 : √(1 − β²) mit β = v : c, Zeitdilatation Δt = γ · Δt₀, Längenkontraktion L = L₀ : γ,
// Myonen (mittlere Lebensdauer τ = 2,2 µs wie in der Kachel): Strecke ohne und mit Zeitdilatation.
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var C = 299792458, TAU = 2.2e-6;
  var T = {
    de: { a_zd: "Zeitdilatation", a_lk: "Längenkontraktion", a_my: "Myonen: Flugstrecke ohne und mit Zeitdilatation", f_b: "β = v : c (0 bis 0,99999)", f_t0: "Eigenzeit Δt₀ (s) =", f_L0: "Eigenlänge L₀ (m) =", g: "Lorentzfaktor γ =", dt: "Zeit für den Beobachter Δt =", L: "gemessene Länge L =", s0: "Strecke ohne Relativität s =", s1: "Strecke mit Zeitdilatation s =", gl: "γ = 1 : √(1 − β²)", ta: "Myon: τ = 2,2 µs (Eigenzeit)" },
    en: { a_zd: "time dilation", a_lk: "length contraction", a_my: "muons: distance without and with time dilation", f_b: "β = v : c (0 to 0.99999)", f_t0: "Proper time Δt₀ (s) =", f_L0: "Proper length L₀ (m) =", g: "Lorentz factor γ =", dt: "Time for the observer Δt =", L: "Measured length L =", s0: "Distance without relativity s =", s1: "Distance with time dilation s =", gl: "γ = 1 : √(1 − β²)", ta: "Muon: τ = 2.2 µs (proper time)" },
    es: { a_zd: "dilatación del tiempo", a_lk: "contracción de longitudes", a_my: "muones: recorrido sin y con dilatación del tiempo", f_b: "β = v : c (0 a 0,99999)", f_t0: "Tiempo propio Δt₀ (s) =", f_L0: "Longitud propia L₀ (m) =", g: "Factor de Lorentz γ =", dt: "Tiempo para el observador Δt =", L: "Longitud medida L =", s0: "Recorrido sin relatividad s =", s1: "Recorrido con dilatación s =", gl: "γ = 1 : √(1 − β²)", ta: "Muón: τ = 2,2 µs (tiempo propio)" },
    zh: { a_zd: "时间延缓", a_lk: "长度收缩", a_my: "μ 子：不考虑与考虑时间延缓的飞行距离", f_b: "β = v : c（0 到 0.99999）", f_t0: "固有时间 Δt₀（s）=", f_L0: "固有长度 L₀（m）=", g: "洛伦兹因子 γ =", dt: "观察者测得的时间 Δt =", L: "测得的长度 L =", s0: "不考虑相对论的距离 s =", s1: "考虑时间延缓的距离 s =", gl: "γ = 1 : √(1 − β²)", ta: "μ 子：τ = 2.2 µs（固有时间）" },
    fr: { a_zd: "dilatation du temps", a_lk: "contraction des longueurs", a_my: "muons : distance sans et avec dilatation du temps", f_b: "β = v : c (0 à 0,99999)", f_t0: "Temps propre Δt₀ (s) =", f_L0: "Longueur propre L₀ (m) =", g: "Facteur de Lorentz γ =", dt: "Durée pour l’observateur Δt =", L: "Longueur mesurée L =", s0: "Distance sans relativité s =", s1: "Distance avec dilatation s =", gl: "γ = 1 : √(1 − β²)", ta: "Muon : τ = 2,2 µs (temps propre)" },
    ru: { a_zd: "замедление времени", a_lk: "сокращение длины", a_my: "мюоны: путь без и с замедлением времени", f_b: "β = v : c (от 0 до 0,99999)", f_t0: "Собственное время Δt₀ (s) =", f_L0: "Собственная длина L₀ (m) =", g: "Лоренц-фактор γ =", dt: "Время для наблюдателя Δt =", L: "Измеренная длина L =", s0: "Путь без теории относительности s =", s1: "Путь с замедлением времени s =", gl: "γ = 1 : √(1 − β²)", ta: "Мюон: τ = 2,2 µs (собственное время)" },
    ar: { a_zd: "تمدد الزمن", a_lk: "انكماش الطول", a_my: "الميونات: المسافة دون تمدد الزمن ومعه", f_b: "β = v : c (من 0 إلى 0.99999)", f_t0: "الزمن الذاتي Δt₀ (s) =", f_L0: "الطول الذاتي L₀ (m) =", g: "معامل لورنتز γ =", dt: "الزمن عند الراصد Δt =", L: "الطول المقيس L =", s0: "المسافة دون النسبية s =", s1: "المسافة مع تمدد الزمن s =", gl: "γ = 1 : √(1 − β²)", ta: "الميون: τ = 2.2 µs (الزمن الذاتي)" },
    ja: { a_zd: "時間の遅れ", a_lk: "長さの収縮", a_my: "ミューオン：時間の遅れなし・ありの飛行距離", f_b: "β = v : c（0〜0.99999）", f_t0: "固有時間 Δt₀（s）=", f_L0: "固有の長さ L₀（m）=", g: "ローレンツ因子 γ =", dt: "観測者の時間 Δt =", L: "測った長さ L =", s0: "相対論なしの距離 s =", s1: "時間の遅れを入れた距離 s =", gl: "γ = 1 : √(1 − β²)", ta: "ミューオン：τ = 2.2 µs（固有時間）" },
    pt: { a_zd: "dilatação do tempo", a_lk: "contração do comprimento", a_my: "múons: percurso sem e com dilatação do tempo", f_b: "β = v : c (0 a 0,99999)", f_t0: "Tempo próprio Δt₀ (s) =", f_L0: "Comprimento próprio L₀ (m) =", g: "Fator de Lorentz γ =", dt: "Tempo para o observador Δt =", L: "Comprimento medido L =", s0: "Percurso sem relatividade s =", s1: "Percurso com dilatação s =", gl: "γ = 1 : √(1 − β²)", ta: "Múon: τ = 2,2 µs (tempo próprio)" },
    it: { a_zd: "dilatazione del tempo", a_lk: "contrazione delle lunghezze", a_my: "muoni: percorso senza e con dilatazione del tempo", f_b: "β = v : c (da 0 a 0,99999)", f_t0: "Tempo proprio Δt₀ (s) =", f_L0: "Lunghezza propria L₀ (m) =", g: "Fattore di Lorentz γ =", dt: "Tempo per l’osservatore Δt =", L: "Lunghezza misurata L =", s0: "Percorso senza relatività s =", s1: "Percorso con dilatazione s =", gl: "γ = 1 : √(1 − β²)", ta: "Muone: τ = 2,2 µs (tempo proprio)" }
  };
  function gam(b){ return 1 / Math.sqrt(1 - b * b); }
  function gw(H, b, y){ return ["γ = 1 : √(1 − β²)", "γ = 1 : √(1 − " + H.n(b, 5) + "²) = " + H.n(y, 4)]; }
  MS_PH_EIGEN.kachel({ tx: T, bsp: "0,8; 10 s; 100 m",
    felder: { b: { dez: [0, 0.99999], sym: "β" }, t0: { e: "s", ph: "10 s", sym: "Δt₀" }, L0: { e: "m", ph: "100 m", sym: "L₀" } },
    arten: [
      { k: "zd", braucht: ["b", "t0"], ziel: "γ, Δt", rechne: function(g, H){ var y = gam(g.b), dt = y * g.t0;
        return { fragen: [H.zahl("g", Math.round(y * 1000) / 1000, Math.max(0.0051, y * 0.005)), H.frage("dt", dt, "s")], weg: gw(H, g.b, y).concat(["Δt = γ · Δt₀ = " + H.n(y, 4) + " · " + H.Z(g.t0, "s") + " = " + H.Z(dt, "s")]) }; } },
      { k: "lk", braucht: ["b", "L0"], ziel: "L", rechne: function(g, H){ var y = gam(g.b), L = g.L0 / y;
        return { fragen: [H.frage("L", L, "m")], weg: gw(H, g.b, y).concat(["L = L₀ : γ = " + H.Z(g.L0, "m") + " : " + H.n(y, 4) + " = " + H.Z(L, "m")]) }; } },
      { k: "my", braucht: ["b"], ziel: "s", rechne: function(g, H){ var y = gam(g.b), v = g.b * C, s0 = v * TAU, s1 = y * s0;
        return { fragen: [H.frage("s0", s0, "m"), H.frage("s1", s1, "km")], weg: [H.t("ta"), "v = β · c = " + H.Z(v, "km/s", 0), "s = v · τ = " + H.Z(s0, "m")].concat(gw(H, g.b, y), ["s = v · γ · τ = " + H.Z(s1, "km")]) }; } }
    ] });
})();
