// physik/astronomie/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// 3. Keplergesetz für Planeten der Sonne T² = a³ (T in Jahren, a in AE): Umlaufzeit aus der Halbachse und umgekehrt;
// Lichtlaufzeit t = s : c (c = 299 792 458 m/s).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var C = 299792458, AE = 1.495978707e11, JAHR = 365.25 * 86400;
  var T = {
    de: { a_kp: "Umlaufzeit eines Planeten (aus der großen Halbachse)", a_ka: "Große Halbachse (aus der Umlaufzeit)", a_li: "Lichtlaufzeit über eine Entfernung", f_a: "Große Halbachse a (AE) =", f_T: "Umlaufzeit T (Jahre) =", f_s: "Entfernung s (km) =", T: "Umlaufzeit T =", a: "Große Halbachse a =", t: "Lichtlaufzeit t =", k3: "3. Keplergesetz für die Planeten der Sonne: T² = a³ (T in Jahren, a in AE)", c: "Lichtgeschwindigkeit c = 299 792 458 m/s" },
    en: { a_kp: "orbital period of a planet (from the semi-major axis)", a_ka: "semi-major axis (from the orbital period)", a_li: "light travel time over a distance", f_a: "Semi-major axis a (AU) =", f_T: "Orbital period T (years) =", f_s: "Distance s (km) =", T: "Orbital period T =", a: "Semi-major axis a =", t: "Light travel time t =", k3: "Kepler’s third law for the Sun’s planets: T² = a³ (T in years, a in AU)", c: "Speed of light c = 299 792 458 m/s" },
    es: { a_kp: "periodo orbital de un planeta (con el semieje mayor)", a_ka: "semieje mayor (con el periodo orbital)", a_li: "tiempo que tarda la luz en una distancia", f_a: "Semieje mayor a (UA) =", f_T: "Periodo orbital T (años) =", f_s: "Distancia s (km) =", T: "Periodo orbital T =", a: "Semieje mayor a =", t: "Tiempo de la luz t =", k3: "3.ª ley de Kepler para los planetas del Sol: T² = a³ (T en años, a en UA)", c: "Velocidad de la luz c = 299 792 458 m/s" },
    zh: { a_kp: "行星的公转周期（由半长轴）", a_ka: "半长轴（由公转周期）", a_li: "光走过一段距离的时间", f_a: "半长轴 a（AU）=", f_T: "公转周期 T（年）=", f_s: "距离 s（km）=", T: "公转周期 T =", a: "半长轴 a =", t: "光行时间 t =", k3: "太阳系行星的开普勒第三定律：T² = a³（T 以年、a 以 AU 计）", c: "光速 c = 299 792 458 m/s" },
    fr: { a_kp: "période de révolution d’une planète (avec le demi-grand axe)", a_ka: "demi-grand axe (avec la période)", a_li: "temps de parcours de la lumière", f_a: "Demi-grand axe a (UA) =", f_T: "Période T (années) =", f_s: "Distance s (km) =", T: "Période T =", a: "Demi-grand axe a =", t: "Temps de la lumière t =", k3: "3ᵉ loi de Kepler pour les planètes du Soleil : T² = a³ (T en années, a en UA)", c: "Vitesse de la lumière c = 299 792 458 m/s" },
    ru: { a_kp: "период обращения планеты (по большой полуоси)", a_ka: "большая полуось (по периоду обращения)", a_li: "время пути света", f_a: "Большая полуось a (а. е.) =", f_T: "Период T (лет) =", f_s: "Расстояние s (km) =", T: "Период обращения T =", a: "Большая полуось a =", t: "Время пути света t =", k3: "Третий закон Кеплера для планет Солнца: T² = a³ (T в годах, a в а. е.)", c: "Скорость света c = 299 792 458 m/s" },
    ar: { a_kp: "زمن دوران كوكب (من نصف المحور الأكبر)", a_ka: "نصف المحور الأكبر (من زمن الدوران)", a_li: "زمن انتقال الضوء عبر مسافة", f_a: "نصف المحور الأكبر a (AE) =", f_T: "زمن الدوران T (سنوات) =", f_s: "المسافة s (km) =", T: "زمن الدوران T =", a: "نصف المحور الأكبر a =", t: "زمن الضوء t =", k3: "قانون كبلر الثالث لكواكب الشمس: T² = a³ (T بالسنوات و a بالوحدة الفلكية)", c: "سرعة الضوء c = 299 792 458 m/s" },
    ja: { a_kp: "惑星の公転周期（軌道長半径から）", a_ka: "軌道長半径（公転周期から）", a_li: "光が距離を進む時間", f_a: "軌道長半径 a（AU）=", f_T: "公転周期 T（年）=", f_s: "距離 s（km）=", T: "公転周期 T =", a: "軌道長半径 a =", t: "光の到達時間 t =", k3: "太陽の惑星のケプラー第3法則：T² = a³（T は年、a は AU）", c: "光の速さ c = 299 792 458 m/s" },
    pt: { a_kp: "período orbital de um planeta (do semieixo maior)", a_ka: "semieixo maior (do período orbital)", a_li: "tempo da luz numa distância", f_a: "Semieixo maior a (UA) =", f_T: "Período orbital T (anos) =", f_s: "Distância s (km) =", T: "Período orbital T =", a: "Semieixo maior a =", t: "Tempo da luz t =", k3: "3ª lei de Kepler para os planetas do Sol: T² = a³ (T em anos, a em UA)", c: "Velocidade da luz c = 299 792 458 m/s" },
    it: { a_kp: "periodo di rivoluzione di un pianeta (dal semiasse maggiore)", a_ka: "semiasse maggiore (dal periodo)", a_li: "tempo di percorrenza della luce", f_a: "Semiasse maggiore a (UA) =", f_T: "Periodo T (anni) =", f_s: "Distanza s (km) =", T: "Periodo T =", a: "Semiasse maggiore a =", t: "Tempo della luce t =", k3: "Terza legge di Keplero per i pianeti del Sole: T² = a³ (T in anni, a in UA)", c: "Velocità della luce c = 299 792 458 m/s" }
  };
  function zeitE(t){ return t < 120 ? "s" : t < 7200 ? "min" : t < 3 * 86400 ? "h" : t < 2 * JAHR ? "d" : "a"; }
  MS_PH_EIGEN.kachel({ tx: T, bsp: "5,2 AE, 12 a, 384400 km",
    felder: { a: { e: "AE", ph: "5,2 AE" }, T: { e: "a", ph: "12 a" }, s: { e: "km", ph: "1 AE" } },
    arten: [
      { k: "kp", braucht: ["a"], ziel: "T", rechne: function(g, H){ var a = g.a / AE, Tj = Math.pow(a, 1.5);
        return { fragen: [H.frage("T", Tj * JAHR, "a")], weg: [H.t("k3") + " → T = √(a³)", "T = √(" + H.n(a, 4) + "³) = " + H.Z(Tj * JAHR, "a")] }; } },
      { k: "ka", braucht: ["T"], ziel: "a", rechne: function(g, H){ var Tj = g.T / JAHR, a = Math.pow(Tj, 2 / 3);
        return { fragen: [H.frage("a", a * AE, "AE")], weg: [H.t("k3") + " → a = ∛(T²)", "a = ∛(" + H.n(Tj, 4) + "²) = " + H.Z(a * AE, "AE")] }; } },
      { k: "li", braucht: ["s"], ziel: "t", rechne: function(g, H){ var t = g.s / C, e = zeitE(t);
        return { fragen: [H.frage("t", t, e)], weg: [H.t("c"), "t = s : c", "t = " + H.Z(g.s, "m", 0) + " : 299 792 458 m/s = " + H.Z(t, "s") + (e !== "s" ? " = " + H.Z(t, e) : "")] }; } }
    ] });
})();
