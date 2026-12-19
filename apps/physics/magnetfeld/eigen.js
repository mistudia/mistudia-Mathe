// physik/magnetfeld/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Gerader Leiter B = μ₀ · I : (2π · r), lange Spule B = μ₀ · N · I : l, Kraft auf einen Leiter F = I · l · B (Feld senkrecht zum Leiter).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var MU = 4 * Math.PI * 1e-7;
  var T = {
    de: { a_le: "Magnetfeld um einen geraden Leiter", a_sp: "Magnetfeld in einer langen Spule", a_kr: "Kraft auf einen Leiter im Magnetfeld", f_I: "Stromstärke I (A) =", f_r: "Abstand r (cm) =", f_N: "Windungen N", f_l: "Länge l (cm) =", f_B: "Flussdichte B (mT) =", B: "Flussdichte B =", F: "Kraft F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Leiter senkrecht zum Feld." },
    en: { a_le: "magnetic field around a straight wire", a_sp: "magnetic field in a long coil", a_kr: "force on a wire in a magnetic field", f_I: "Current I (A) =", f_r: "Distance r (cm) =", f_N: "Turns N", f_l: "Length l (cm) =", f_B: "Flux density B (mT) =", B: "Flux density B =", F: "Force F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Wire perpendicular to the field." },
    es: { a_le: "campo magnético alrededor de un conductor recto", a_sp: "campo magnético en una bobina larga", a_kr: "fuerza sobre un conductor en un campo magnético", f_I: "Intensidad I (A) =", f_r: "Distancia r (cm) =", f_N: "Espiras N", f_l: "Longitud l (cm) =", f_B: "Densidad de flujo B (mT) =", B: "Densidad de flujo B =", F: "Fuerza F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Conductor perpendicular al campo." },
    zh: { a_le: "直导线周围的磁场", a_sp: "长螺线管内的磁场", a_kr: "磁场中导线受的力", f_I: "电流 I（A）=", f_r: "距离 r（cm）=", f_N: "匝数 N", f_l: "长度 l（cm）=", f_B: "磁感应强度 B（mT）=", B: "磁感应强度 B =", F: "力 F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "导线与磁场垂直。" },
    fr: { a_le: "champ magnétique autour d’un fil droit", a_sp: "champ magnétique dans une longue bobine", a_kr: "force sur un conducteur dans un champ magnétique", f_I: "Intensité I (A) =", f_r: "Distance r (cm) =", f_N: "Spires N", f_l: "Longueur l (cm) =", f_B: "Champ B (mT) =", B: "Champ magnétique B =", F: "Force F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Conducteur perpendiculaire au champ." },
    ru: { a_le: "магнитное поле прямого проводника", a_sp: "магнитное поле в длинной катушке", a_kr: "сила на проводник в магнитном поле", f_I: "Сила тока I (A) =", f_r: "Расстояние r (cm) =", f_N: "Витков N", f_l: "Длина l (cm) =", f_B: "Индукция B (mT) =", B: "Индукция B =", F: "Сила F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Проводник перпендикулярен полю." },
    ar: { a_le: "المجال المغناطيسي حول سلك مستقيم", a_sp: "المجال المغناطيسي داخل ملف طويل", a_kr: "القوة على سلك في مجال مغناطيسي", f_I: "شدة التيار I (A) =", f_r: "المسافة r (cm) =", f_N: "عدد اللفات N", f_l: "الطول l (cm) =", f_B: "كثافة الفيض B (mT) =", B: "كثافة الفيض B =", F: "القوة F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "السلك عمودي على المجال." },
    ja: { a_le: "まっすぐな導線のまわりの磁界", a_sp: "長いコイルの中の磁界", a_kr: "磁界の中の導線にはたらく力", f_I: "電流 I（A）=", f_r: "距離 r（cm）=", f_N: "巻き数 N", f_l: "長さ l（cm）=", f_B: "磁束密度 B（mT）=", B: "磁束密度 B =", F: "力 F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "導線は磁界に垂直。" },
    pt: { a_le: "campo magnético em torno de um fio reto", a_sp: "campo magnético numa bobina longa", a_kr: "força sobre um fio num campo magnético", f_I: "Corrente I (A) =", f_r: "Distância r (cm) =", f_N: "Espiras N", f_l: "Comprimento l (cm) =", f_B: "Densidade de fluxo B (mT) =", B: "Densidade de fluxo B =", F: "Força F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Fio perpendicular ao campo." },
    it: { a_le: "campo magnetico intorno a un filo rettilineo", a_sp: "campo magnetico in una bobina lunga", a_kr: "forza su un conduttore in un campo magnetico", f_I: "Corrente I (A) =", f_r: "Distanza r (cm) =", f_N: "Spire N", f_l: "Lunghezza l (cm) =", f_B: "Induzione B (mT) =", B: "Induzione magnetica B =", F: "Forza F =", mu: "μ₀ = 4π · 10⁻⁷ T·m/A", se: "Conduttore perpendicolare al campo." }
  };
  MS_PH_EIGEN.kachel({ tx: T, bsp: "5 A, 2 cm, 50 mT",
    felder: { I: { e: "A", ph: "5 A" }, r: { e: "cm", ph: "2 cm" }, N: { ganz: [1, 100000] }, l: { e: "cm", ph: "20 cm" }, B: { e: "mT", ph: "50 mT" } },
    arten: [
      { k: "le", braucht: ["I", "r"], ziel: "B", rechne: function(g, H){ var B = MU * g.I / (2 * Math.PI * g.r);
        return { fragen: [H.frage("B", B, "µT")], weg: [H.t("mu"), "B = μ₀ · I : (2π · r)", "B = 4π · 10⁻⁷ T·m/A · " + H.Z(g.I, "A") + " : (2π · " + H.Z(g.r, "m") + ") = " + H.Z(B, "µT")] }; } },
      { k: "sp", braucht: ["N", "I", "l"], ziel: "B", rechne: function(g, H){ var B = MU * g.N * g.I / g.l;
        return { fragen: [H.frage("B", B, "mT")], weg: [H.t("mu"), "B = μ₀ · N · I : l", "B = 4π · 10⁻⁷ T·m/A · " + g.N + " · " + H.Z(g.I, "A") + " : " + H.Z(g.l, "m") + " = " + H.Z(B, "mT")] }; } },
      { k: "kr", braucht: ["B", "I", "l"], ziel: "F", rechne: function(g, H){ var F = g.I * g.l * g.B;
        return { fragen: [H.frage("F", F, "mN")], weg: [H.t("se"), "F = I · l · B", "F = " + H.Z(g.I, "A") + " · " + H.Z(g.l, "m") + " · " + H.Z(g.B, "T") + " = " + H.Z(F, "mN")] }; } }
    ] });
})();
