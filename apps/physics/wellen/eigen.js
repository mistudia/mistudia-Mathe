// physik/wellen/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Licht: Frequenz aus Wellenlänge und umgekehrt (c = 3 · 10⁸ m/s wie in der Kachel), Wellengleichung c = λ · f allgemein,
// Gitter: Winkel des k-ten Maximums aus d · sin α = k · λ (d = 1 mm : Linienzahl).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var C = 3e8;
  var T = {
    de: { a_f: "Licht: Frequenz f (aus der Wellenlänge)", a_l: "Licht: Wellenlänge λ (aus der Frequenz)", a_c: "beliebige Welle: Ausbreitungsgeschwindigkeit c", a_gi: "Gitter: Winkel des k-ten Maximums", f_la: "Wellenlänge λ (nm) =", f_fr: "Frequenz f (Hz) =", f_lw: "Wellenlänge λ (m) =", f_N: "Linien pro mm =", f_k: "Ordnung k =", fq: "Frequenz f =", lq: "Wellenlänge λ =", cq: "Geschwindigkeit c =", aq: "Winkel α =", kein: "Für diese Werte gibt es kein Maximum der Ordnung k (sin α wäre größer als 1)." },
    en: { a_f: "light: frequency f (from the wavelength)", a_l: "light: wavelength λ (from the frequency)", a_c: "any wave: wave speed c", a_gi: "grating: angle of the k-th maximum", f_la: "Wavelength λ (nm) =", f_fr: "Frequency f (Hz) =", f_lw: "Wavelength λ (m) =", f_N: "Lines per mm =", f_k: "Order k =", fq: "Frequency f =", lq: "Wavelength λ =", cq: "Speed c =", aq: "Angle α =", kein: "For these values there is no maximum of order k (sin α would be larger than 1)." },
    es: { a_f: "luz: frecuencia f (con la longitud de onda)", a_l: "luz: longitud de onda λ (con la frecuencia)", a_c: "cualquier onda: velocidad de propagación c", a_gi: "red de difracción: ángulo del máximo k", f_la: "Longitud de onda λ (nm) =", f_fr: "Frecuencia f (Hz) =", f_lw: "Longitud de onda λ (m) =", f_N: "Líneas por mm =", f_k: "Orden k =", fq: "Frecuencia f =", lq: "Longitud de onda λ =", cq: "Velocidad c =", aq: "Ángulo α =", kein: "Con estos valores no hay máximo de orden k (sin α sería mayor que 1)." },
    zh: { a_f: "光：由波长求频率 f", a_l: "光：由频率求波长 λ", a_c: "任意波：波速 c", a_gi: "光栅：第 k 级亮纹的角度", f_la: "波长 λ（nm）=", f_fr: "频率 f（Hz）=", f_lw: "波长 λ（m）=", f_N: "每毫米刻线数 =", f_k: "级次 k =", fq: "频率 f =", lq: "波长 λ =", cq: "波速 c =", aq: "角度 α =", kein: "这些数值下没有第 k 级亮纹（sin α 将大于 1）。" },
    fr: { a_f: "lumière : fréquence f (avec la longueur d’onde)", a_l: "lumière : longueur d’onde λ (avec la fréquence)", a_c: "toute onde : célérité c", a_gi: "réseau : angle du maximum d’ordre k", f_la: "Longueur d’onde λ (nm) =", f_fr: "Fréquence f (Hz) =", f_lw: "Longueur d’onde λ (m) =", f_N: "Traits par mm =", f_k: "Ordre k =", fq: "Fréquence f =", lq: "Longueur d’onde λ =", cq: "Célérité c =", aq: "Angle α =", kein: "Avec ces valeurs, il n’y a pas de maximum d’ordre k (sin α serait plus grand que 1)." },
    ru: { a_f: "свет: частота f (по длине волны)", a_l: "свет: длина волны λ (по частоте)", a_c: "любая волна: скорость c", a_gi: "решётка: угол k-го максимума", f_la: "Длина волны λ (nm) =", f_fr: "Частота f (Hz) =", f_lw: "Длина волны λ (m) =", f_N: "Штрихов на мм =", f_k: "Порядок k =", fq: "Частота f =", lq: "Длина волны λ =", cq: "Скорость c =", aq: "Угол α =", kein: "При этих значениях максимума порядка k нет (sin α был бы больше 1)." },
    ar: { a_f: "الضوء: التردد f (من الطول الموجي)", a_l: "الضوء: الطول الموجي λ (من التردد)", a_c: "أي موجة: سرعة الانتشار c", a_gi: "المحزوز: زاوية القمة رقم k", f_la: "الطول الموجي λ (nm) =", f_fr: "التردد f (Hz) =", f_lw: "الطول الموجي λ (m) =", f_N: "خطوط لكل mm =", f_k: "الرتبة k =", fq: "التردد f =", lq: "الطول الموجي λ =", cq: "السرعة c =", aq: "الزاوية α =", kein: "لا توجد قمة من الرتبة k بهذه القيم (sin α سيكون أكبر من 1)." },
    ja: { a_f: "光：波長から振動数 f", a_l: "光：振動数から波長 λ", a_c: "いろいろな波：波の速さ c", a_gi: "回折格子：k 次の明線の角度", f_la: "波長 λ（nm）=", f_fr: "振動数 f（Hz）=", f_lw: "波長 λ（m）=", f_N: "1 mm あたりの本数 =", f_k: "次数 k =", fq: "振動数 f =", lq: "波長 λ =", cq: "速さ c =", aq: "角度 α =", kein: "この値では k 次の明線はできません（sin α が 1 より大きくなる）。" },
    pt: { a_f: "luz: frequência f (do comprimento de onda)", a_l: "luz: comprimento de onda λ (da frequência)", a_c: "qualquer onda: velocidade de propagação c", a_gi: "rede de difração: ângulo do máximo de ordem k", f_la: "Comprimento de onda λ (nm) =", f_fr: "Frequência f (Hz) =", f_lw: "Comprimento de onda λ (m) =", f_N: "Linhas por mm =", f_k: "Ordem k =", fq: "Frequência f =", lq: "Comprimento de onda λ =", cq: "Velocidade c =", aq: "Ângulo α =", kein: "Com estes valores não há máximo de ordem k (sen α seria maior que 1)." },
    it: { a_f: "luce: frequenza f (dalla lunghezza d’onda)", a_l: "luce: lunghezza d’onda λ (dalla frequenza)", a_c: "un’onda qualsiasi: velocità di propagazione c", a_gi: "reticolo: angolo del massimo di ordine k", f_la: "Lunghezza d’onda λ (nm) =", f_fr: "Frequenza f (Hz) =", f_lw: "Lunghezza d’onda λ (m) =", f_N: "Linee per mm =", f_k: "Ordine k =", fq: "Frequenza f =", lq: "Lunghezza d’onda λ =", cq: "Velocità c =", aq: "Angolo α =", kein: "Con questi valori non c’è un massimo di ordine k (sin α sarebbe maggiore di 1)." }
  };
  MS_PH_EIGEN.kachel({ tx: T, bsp: "600 nm, 5 GHz, 2 m",
    felder: { la: { e: "nm", ph: "600 nm", sym: "λ" }, fr: { e: "Hz", ph: "5 GHz", sym: "f" }, lw: { e: "m", ph: "2 m", sym: "λ" }, N: { ganz: [1, 2000], sym: "N" }, k: { ganz: [1, 5], sym: "k" } },
    arten: [
      { k: "f", braucht: ["la"], ziel: "f", rechne: function(g, H){ var f = C / g.la;
        return { fragen: [H.frage("fq", f, "THz")], weg: ["c = λ · f → f = c : λ", "f = 3 · 10⁸ m/s : " + H.Z(g.la, "nm") + " = " + H.Z(f, "Hz", 0) + " = " + H.Z(f, "THz")] }; } },
      { k: "l", braucht: ["fr"], ziel: "λ", rechne: function(g, H){ var l = C / g.fr;
        return { fragen: [H.frage("lq", l, "m")], weg: ["c = λ · f → λ = c : f", "λ = 3 · 10⁸ m/s : " + H.Z(g.fr, "Hz", 0) + " = " + H.Z(l, "m")] }; } },
      { k: "c", braucht: ["lw", "fr"], ziel: "c", rechne: function(g, H){ var c = g.lw * g.fr;
        return { fragen: [H.frage("cq", c, "m/s")], weg: ["c = λ · f", "c = " + H.Z(g.lw, "m") + " · " + H.Z(g.fr, "Hz") + " = " + H.Z(c, "m/s")] }; } },
      { k: "gi", braucht: ["la", "N", "k"], ziel: "α", rechne: function(g, H){ var d = 1e-3 / g.N, s = g.k * g.la / d;
        if(s >= 1) throw { meldung: H.t("kein") };
        var a = Math.asin(s);
        return { fragen: [H.frage("aq", a, "°")],
          weg: ["d = 1 mm : " + g.N + " = " + H.Z(d, "µm"), "d · sin α = k · λ → sin α = k · λ : d", "sin α = " + g.k + " · " + H.Z(g.la, "nm") + " : " + H.Z(d, "nm") + " = " + H.n(s, 4) + " → α = " + H.Z(a, "°", 1)] }; } }
    ] });
})();
