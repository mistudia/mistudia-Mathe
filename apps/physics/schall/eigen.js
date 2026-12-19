// physik/schall/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Gewitter (s = c · t), Echo (s = c · t : 2), Wellenlänge λ = c : f, Periodendauer T = 1 : f. Schall in Luft c = 343 m/s wie in der Kachel.
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var C = 343;
  var T = {
    de: { a_ge: "Gewitter: Entfernung aus der Zeit zwischen Blitz und Donner", a_ec: "Echo: Abstand zur Wand", a_la: "Wellenlänge eines Tons", a_pe: "Periodendauer eines Tons", f_t: "Zeit t (s) =", f_f: "Frequenz f (Hz) =", s: "Entfernung s =", sw: "Abstand s =", l: "Wellenlänge λ =", T: "Periodendauer T =", c: "Schallgeschwindigkeit in Luft: c = 343 m/s", ec: "Der Schall läuft hin und zurück – der Abstand ist die halbe Strecke." },
    en: { a_ge: "thunderstorm: distance from the time between lightning and thunder", a_ec: "echo: distance to the wall", a_la: "wavelength of a tone", a_pe: "period of a tone", f_t: "Time t (s) =", f_f: "Frequency f (Hz) =", s: "Distance s =", sw: "Distance s =", l: "Wavelength λ =", T: "Period T =", c: "Speed of sound in air: c = 343 m/s", ec: "The sound travels there and back – the distance is half the path." },
    es: { a_ge: "tormenta: distancia según el tiempo entre rayo y trueno", a_ec: "eco: distancia a la pared", a_la: "longitud de onda de un tono", a_pe: "periodo de un tono", f_t: "Tiempo t (s) =", f_f: "Frecuencia f (Hz) =", s: "Distancia s =", sw: "Distancia s =", l: "Longitud de onda λ =", T: "Periodo T =", c: "Velocidad del sonido en el aire: c = 343 m/s", ec: "El sonido va y vuelve: la distancia es la mitad del recorrido." },
    zh: { a_ge: "雷雨：由闪电和雷声的时间差求距离", a_ec: "回声：到墙的距离", a_la: "声音的波长", a_pe: "声音的周期", f_t: "时间 t（s）=", f_f: "频率 f（Hz）=", s: "距离 s =", sw: "距离 s =", l: "波长 λ =", T: "周期 T =", c: "空气中的声速：c = 343 m/s", ec: "声音一去一回——距离是路程的一半。" },
    fr: { a_ge: "orage : distance d’après le temps entre éclair et tonnerre", a_ec: "écho : distance au mur", a_la: "longueur d’onde d’un son", a_pe: "période d’un son", f_t: "Durée t (s) =", f_f: "Fréquence f (Hz) =", s: "Distance s =", sw: "Distance s =", l: "Longueur d’onde λ =", T: "Période T =", c: "Vitesse du son dans l’air : c = 343 m/s", ec: "Le son fait l’aller-retour – la distance est la moitié du trajet." },
    ru: { a_ge: "гроза: расстояние по времени между молнией и громом", a_ec: "эхо: расстояние до стены", a_la: "длина волны звука", a_pe: "период звука", f_t: "Время t (s) =", f_f: "Частота f (Hz) =", s: "Расстояние s =", sw: "Расстояние s =", l: "Длина волны λ =", T: "Период T =", c: "Скорость звука в воздухе: c = 343 m/s", ec: "Звук идёт туда и обратно – расстояние равно половине пути." },
    ar: { a_ge: "العاصفة: المسافة من الزمن بين البرق والرعد", a_ec: "الصدى: المسافة إلى الجدار", a_la: "الطول الموجي لنغمة", a_pe: "الزمن الدوري لنغمة", f_t: "الزمن t (s) =", f_f: "التردد f (Hz) =", s: "المسافة s =", sw: "المسافة s =", l: "الطول الموجي λ =", T: "الزمن الدوري T =", c: "سرعة الصوت في الهواء: c = 343 m/s", ec: "يذهب الصوت ويعود – فالمسافة نصف المسار." },
    ja: { a_ge: "雷：光ってから音が聞こえるまでの時間から距離", a_ec: "反響：壁までの距離", a_la: "音の波長", a_pe: "音の周期", f_t: "時間 t（s）=", f_f: "振動数 f（Hz）=", s: "距離 s =", sw: "距離 s =", l: "波長 λ =", T: "周期 T =", c: "空気中の音の速さ：c = 343 m/s", ec: "音は行って帰ってくる――距離は道のりの半分。" },
    pt: { a_ge: "trovoada: distância pelo tempo entre relâmpago e trovão", a_ec: "eco: distância até a parede", a_la: "comprimento de onda de um som", a_pe: "período de um som", f_t: "Tempo t (s) =", f_f: "Frequência f (Hz) =", s: "Distância s =", sw: "Distância s =", l: "Comprimento de onda λ =", T: "Período T =", c: "Velocidade do som no ar: c = 343 m/s", ec: "O som vai e volta – a distância é metade do percurso." },
    it: { a_ge: "temporale: distanza dal tempo tra lampo e tuono", a_ec: "eco: distanza dalla parete", a_la: "lunghezza d’onda di un suono", a_pe: "periodo di un suono", f_t: "Tempo t (s) =", f_f: "Frequenza f (Hz) =", s: "Distanza s =", sw: "Distanza s =", l: "Lunghezza d’onda λ =", T: "Periodo T =", c: "Velocità del suono nell’aria: c = 343 m/s", ec: "Il suono va e torna – la distanza è metà del percorso." }
  };
  MS_PH_EIGEN.kachel({ tx: T, bsp: "3 s, 440 Hz",
    felder: { t: { e: "s", ph: "3 s" }, f: { e: "Hz", ph: "440 Hz" } },
    arten: [
      { k: "ge", braucht: ["t"], ziel: "s", rechne: function(g, H){ var s = C * g.t;
        return { fragen: [H.frage("s", s, "m")], weg: [H.t("c"), "s = c · t", "s = 343 m/s · " + H.Z(g.t, "s") + " = " + H.Z(s, "m") + " = " + H.Z(s, "km")] }; } },
      { k: "ec", braucht: ["t"], ziel: "s", rechne: function(g, H){ var s = C * g.t / 2;
        return { fragen: [H.frage("sw", s, "m")], weg: [H.t("c"), H.t("ec"), "s = c · t : 2", "s = 343 m/s · " + H.Z(g.t, "s") + " : 2 = " + H.Z(s, "m")] }; } },
      { k: "la", braucht: ["f"], ziel: "λ", rechne: function(g, H){ var l = C / g.f;
        return { fragen: [H.frage("l", l, "m")], weg: [H.t("c"), "c = λ · f → λ = c : f", "λ = 343 m/s : " + H.Z(g.f, "Hz") + " = " + H.Z(l, "m")] }; } },
      { k: "pe", braucht: ["f"], ziel: "T", rechne: function(g, H){ var p = 1 / g.f;
        return { fragen: [H.frage("T", p, "ms")], weg: ["T = 1 : f", "T = 1 : " + H.Z(g.f, "Hz") + " = " + H.Z(p, "s") + " = " + H.Z(p, "ms")] }; } }
    ] });
})();
