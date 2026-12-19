// physik/kernenergie/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Massendefekt → Energie (1 u ≙ 931,49 MeV wie in der Kachel), Bindungsenergie je Nukleon, E = m · c² für eine Masse (c = 299 792 458 m/s).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var UMEV = 931.49, C = 299792458, MEV = 1.602176634e-13;
  var T = {
    de: { a_md: "Massendefekt → frei werdende Energie", a_bj: "Bindungsenergie je Nukleon", a_em: "Energie einer Masse: E = m · c²", f_dm: "Massendefekt Δm (u) =", f_EB: "Bindungsenergie E_B (MeV) =", f_A: "Massenzahl A (Nukleonen)", f_m: "Masse m (g) =", E: "Energie E =", Ej: "Bindungsenergie je Nukleon =", u: "1 u entspricht 931,49 MeV (aus E = m · c²).", kw: "Zum Vergleich in kWh:" },
    en: { a_md: "mass defect → energy released", a_bj: "binding energy per nucleon", a_em: "energy of a mass: E = m · c²", f_dm: "Mass defect Δm (u) =", f_EB: "Binding energy E_B (MeV) =", f_A: "Mass number A (nucleons)", f_m: "Mass m (g) =", E: "Energy E =", Ej: "Binding energy per nucleon =", u: "1 u corresponds to 931.49 MeV (from E = m · c²).", kw: "For comparison in kWh:" },
    es: { a_md: "defecto de masa → energía liberada", a_bj: "energía de enlace por nucleón", a_em: "energía de una masa: E = m · c²", f_dm: "Defecto de masa Δm (u) =", f_EB: "Energía de enlace E_B (MeV) =", f_A: "Número másico A (nucleones)", f_m: "Masa m (g) =", E: "Energía E =", Ej: "Energía de enlace por nucleón =", u: "1 u equivale a 931,49 MeV (de E = m · c²).", kw: "Para comparar en kWh:" },
    zh: { a_md: "质量亏损 → 释放的能量", a_bj: "每个核子的结合能", a_em: "质量的能量：E = m · c²", f_dm: "质量亏损 Δm（u）=", f_EB: "结合能 E_B（MeV）=", f_A: "质量数 A（核子数）", f_m: "质量 m（g）=", E: "能量 E =", Ej: "每个核子的结合能 =", u: "1 u 相当于 931.49 MeV（由 E = m · c² 得出）。", kw: "换算成 kWh 作比较：" },
    fr: { a_md: "défaut de masse → énergie libérée", a_bj: "énergie de liaison par nucléon", a_em: "énergie d’une masse : E = m · c²", f_dm: "Défaut de masse Δm (u) =", f_EB: "Énergie de liaison E_L (MeV) =", f_A: "Nombre de masse A (nucléons)", f_m: "Masse m (g) =", E: "Énergie E =", Ej: "Énergie de liaison par nucléon =", u: "1 u correspond à 931,49 MeV (d’après E = m · c²).", kw: "Pour comparer, en kWh :" },
    ru: { a_md: "дефект массы → выделяющаяся энергия", a_bj: "энергия связи на нуклон", a_em: "энергия массы: E = m · c²", f_dm: "Дефект массы Δm (u) =", f_EB: "Энергия связи E_B (MeV) =", f_A: "Массовое число A (нуклоны)", f_m: "Масса m (g) =", E: "Энергия E =", Ej: "Энергия связи на нуклон =", u: "1 u соответствует 931,49 MeV (из E = m · c²).", kw: "Для сравнения в kWh:" },
    ar: { a_md: "نقص الكتلة → الطاقة المتحررة", a_bj: "طاقة الربط لكل نيوكليون", a_em: "طاقة كتلة: E = m · c²", f_dm: "نقص الكتلة Δm (u) =", f_EB: "طاقة الربط E_B (MeV) =", f_A: "العدد الكتلي A (النيوكليونات)", f_m: "الكتلة m (g) =", E: "الطاقة E =", Ej: "طاقة الربط لكل نيوكليون =", u: "1 u تكافئ 931.49 MeV (من E = m · c²).", kw: "للمقارنة بالـ kWh:" },
    ja: { a_md: "質量欠損 → 出てくるエネルギー", a_bj: "核子1個あたりの結合エネルギー", a_em: "質量のエネルギー：E = m · c²", f_dm: "質量欠損 Δm（u）=", f_EB: "結合エネルギー E_B（MeV）=", f_A: "質量数 A（核子の数）", f_m: "質量 m（g）=", E: "エネルギー E =", Ej: "核子1個あたりの結合エネルギー =", u: "1 u は 931.49 MeV に相当（E = m · c² から）。", kw: "kWh でくらべると：" },
    pt: { a_md: "defeito de massa → energia liberada", a_bj: "energia de ligação por núcleon", a_em: "energia de uma massa: E = m · c²", f_dm: "Defeito de massa Δm (u) =", f_EB: "Energia de ligação E_B (MeV) =", f_A: "Número de massa A (núcleons)", f_m: "Massa m (g) =", E: "Energia E =", Ej: "Energia de ligação por núcleon =", u: "1 u corresponde a 931,49 MeV (de E = m · c²).", kw: "Para comparar em kWh:" },
    it: { a_md: "difetto di massa → energia liberata", a_bj: "energia di legame per nucleone", a_em: "energia di una massa: E = m · c²", f_dm: "Difetto di massa Δm (u) =", f_EB: "Energia di legame E_B (MeV) =", f_A: "Numero di massa A (nucleoni)", f_m: "Massa m (g) =", E: "Energia E =", Ej: "Energia di legame per nucleone =", u: "1 u corrisponde a 931,49 MeV (da E = m · c²).", kw: "Per confronto in kWh:" }
  };
  MS_PH_EIGEN.kachel({ tx: T, bsp: "0,0304 u, 28,3 MeV, 4, 1 g",
    felder: { dm: { e: "u", ph: "0,0304 u", sym: "Δm", st: 6 }, EB: { e: "MeV", ph: "28,3 MeV", sym: "E_B" }, A: { ganz: [1, 300] }, m: { e: "g", ph: "1 g" } },
    arten: [
      { k: "md", braucht: ["dm"], ziel: "E", rechne: function(g, H){ var du = g.dm / 1.66053906660e-27, E = du * UMEV * MEV;
        return { fragen: [H.frage("E", E, "MeV")], weg: [H.t("u"), "E = Δm · 931,49 MeV/u", "E = " + H.n(du, 6) + " u · 931,49 MeV/u = " + H.Z(E, "MeV")] }; } },
      { k: "bj", braucht: ["EB", "A"], ziel: "E_B : A", rechne: function(g, H){ var e = g.EB / g.A;
        return { fragen: [H.frage("Ej", e, "MeV")], weg: ["E_B : A = " + H.Z(g.EB, "MeV") + " : " + g.A + " = " + H.Z(e, "MeV")] }; } },
      { k: "em", braucht: ["m"], ziel: "E", rechne: function(g, H){ var E = g.m * C * C;
        return { fragen: [H.frage("E", E, "TJ")], weg: ["E = m · c²", "E = " + H.Z(g.m, "kg") + " · (299 792 458 m/s)² = " + H.Z(E, "J") + " = " + H.Z(E, "TJ"), H.t("kw") + " " + H.Z(E, "kWh", 0)] }; } }
    ] });
})();
