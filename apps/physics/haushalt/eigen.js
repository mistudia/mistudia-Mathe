// physik/haushalt/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Energie E = P · t und Kosten (Strompreis in ct/kWh), Stromstärke eines Geräts an 230 V (I = P : U), Standby über ein Jahr (24 h · 365 Tage).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var T = {
    de: { a_E: "Energie und Kosten eines Geräts", a_I: "Stromstärke eines Geräts an 230 V", a_sb: "Standby: Verbrauch und Kosten im Jahr", f_P: "Leistung P (W) =", f_h: "Betriebszeit pro Tag (h) =", f_d: "Anzahl Tage =", f_pr: "Strompreis (ct/kWh) =", E: "Energie E =", K: "Kosten =", I: "Stromstärke I =", ez: "Ein Jahr hat 365 Tage · 24 h = 8760 h." },
    en: { a_E: "energy and cost of an appliance", a_I: "current of an appliance at 230 V", a_sb: "standby: use and cost per year", f_P: "Power P (W) =", f_h: "Hours per day (h) =", f_d: "Number of days =", f_pr: "Electricity price (ct/kWh) =", E: "Energy E =", K: "Cost =", I: "Current I =", ez: "A year has 365 days · 24 h = 8760 h." },
    es: { a_E: "energía y coste de un aparato", a_I: "intensidad de un aparato a 230 V", a_sb: "standby: consumo y coste al año", f_P: "Potencia P (W) =", f_h: "Horas al día (h) =", f_d: "Número de días =", f_pr: "Precio de la luz (ct/kWh) =", E: "Energía E =", K: "Coste =", I: "Intensidad I =", ez: "Un año tiene 365 días · 24 h = 8760 h." },
    zh: { a_E: "电器的电能和电费", a_I: "接在 230 V 上的电器的电流", a_sb: "待机：一年的耗电和电费", f_P: "功率 P（W）=", f_h: "每天使用时间（h）=", f_d: "天数 =", f_pr: "电价（ct/kWh）=", E: "电能 E =", K: "电费 =", I: "电流 I =", ez: "一年 365 天 · 24 h = 8760 h。" },
    fr: { a_E: "énergie et coût d’un appareil", a_I: "intensité d’un appareil sous 230 V", a_sb: "veille : consommation et coût par an", f_P: "Puissance P (W) =", f_h: "Heures par jour (h) =", f_d: "Nombre de jours =", f_pr: "Prix de l’électricité (ct/kWh) =", E: "Énergie E =", K: "Coût =", I: "Intensité I =", ez: "Une année compte 365 jours · 24 h = 8760 h." },
    ru: { a_E: "энергия и стоимость для прибора", a_I: "сила тока прибора при 230 V", a_sb: "режим ожидания: расход и стоимость за год", f_P: "Мощность P (W) =", f_h: "Часов в день (h) =", f_d: "Число дней =", f_pr: "Цена электроэнергии (ct/kWh) =", E: "Энергия E =", K: "Стоимость =", I: "Сила тока I =", ez: "В году 365 дней · 24 h = 8760 h." },
    ar: { a_E: "طاقة جهاز وتكلفتها", a_I: "تيار جهاز على 230 V", a_sb: "وضع الاستعداد: الاستهلاك والتكلفة في السنة", f_P: "القدرة P (W) =", f_h: "ساعات التشغيل يوميًا (h) =", f_d: "عدد الأيام =", f_pr: "سعر الكهرباء (ct/kWh) =", E: "الطاقة E =", K: "التكلفة =", I: "شدة التيار I =", ez: "السنة 365 يومًا · 24 h = 8760 h." },
    ja: { a_E: "電気製品の電力量と電気代", a_I: "230 V での電気製品の電流", a_sb: "待機電力：1年の電力量と電気代", f_P: "電力 P（W）=", f_h: "1日の使用時間（h）=", f_d: "日数 =", f_pr: "電気料金（ct/kWh）=", E: "電力量 E =", K: "電気代 =", I: "電流 I =", ez: "1年は 365 日 · 24 h = 8760 h。" },
    pt: { a_E: "energia e custo de um aparelho", a_I: "corrente de um aparelho em 230 V", a_sb: "standby: consumo e custo por ano", f_P: "Potência P (W) =", f_h: "Horas por dia (h) =", f_d: "Número de dias =", f_pr: "Preço da eletricidade (ct/kWh) =", E: "Energia E =", K: "Custo =", I: "Corrente I =", ez: "Um ano tem 365 dias · 24 h = 8760 h." },
    it: { a_E: "energia e costo di un apparecchio", a_I: "corrente di un apparecchio a 230 V", a_sb: "standby: consumo e costo all’anno", f_P: "Potenza P (W) =", f_h: "Ore al giorno (h) =", f_d: "Numero di giorni =", f_pr: "Prezzo dell’elettricità (ct/kWh) =", E: "Energia E =", K: "Costo =", I: "Intensità I =", ez: "Un anno ha 365 giorni · 24 h = 8760 h." }
  };
  function kosten(H, E, pr){ var K = E * pr; return { K: K, z: H.t("K") + " " + H.Z(E, "kWh") + " · " + H.Z(pr, "ct/kWh", 2) + " = " + H.Z(K, "€", 2) }; }
  MS_PH_EIGEN.kachel({ tx: T, bsp: "2000 W, 3 h, 35 ct/kWh",
    felder: { P: { e: "W", ph: "2000 W" }, h: { e: "h", ph: "3 h", sym: "t" }, d: { ganz: [1, 3660], sym: "n" }, pr: { e: "ct/kWh", ph: "35 ct/kWh", sym: "p", st: 2 } },
    arten: [
      { k: "E", braucht: ["P", "h", "d", "pr"], ziel: "E, Kosten", rechne: function(g, H){ var t = g.h * g.d, E = g.P * t, k = kosten(H, E, g.pr);
        return { fragen: [H.frage("E", E, "kWh"), H.frage("K", k.K, "€", { tol: 0.02 })], weg: ["t = " + H.Z(g.h, "h") + " · " + g.d + " = " + H.Z(t, "h"), "E = P · t = " + H.Z(g.P, "kW") + " · " + H.Z(t, "h") + " = " + H.Z(E, "kWh"), k.z] }; } },
      { k: "I", braucht: ["P"], ziel: "I", rechne: function(g, H){ var I = g.P / 230;
        return { fragen: [H.frage("I", I, "A")], weg: ["P = U · I → I = P : U", "I = " + H.Z(g.P, "W") + " : 230 V = " + H.Z(I, "A")] }; } },
      { k: "sb", braucht: ["P", "pr"], ziel: "E, Kosten", rechne: function(g, H){ var t = 8760 * 3600, E = g.P * t, k = kosten(H, E, g.pr);
        return { fragen: [H.frage("E", E, "kWh"), H.frage("K", k.K, "€", { tol: 0.02 })], weg: [H.t("ez"), "E = P · t = " + H.Z(g.P, "kW") + " · 8760 h = " + H.Z(E, "kWh"), k.z] }; } }
    ] });
})();
