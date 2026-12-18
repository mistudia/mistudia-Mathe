// groessen/eigen-aufgabe.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Zahl mit Einheit → in eine andere Einheit derselben Größe selbst umrechnen → prüfen → Lösungsweg (Umrechnungszahl).
// (groessen/eigen.js ist der Rechner „Selbst umrechnen“ im Reiter Erklärung – rechnet sofort vor, ohne Prüfen.)
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var EINH = {
    laenge: { km: 1000, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 },
    flaeche: { "km²": 1e6, ha: 1e4, a: 100, "m²": 1, "dm²": 0.01, "cm²": 1e-4, "mm²": 1e-6 },
    volumen: { "m³": 1000, hl: 100, l: 1, "dm³": 1, dl: 0.1, cl: 0.01, ml: 0.001, "cm³": 0.001 },
    masse: { t: 1e6, kg: 1000, g: 1, mg: 0.001 },
    zeit: { d: 86400, h: 3600, min: 60, s: 1 }
  };
  var t = MS_EIGEN.texte({
    de: { hilfe: "Wähle die Größe, gib eine Zahl mit Einheit ein und wähle, in welche Einheit du umrechnen willst.", gr: "Größe:", z: "Zahl:", von: "Einheit:", nach: "umrechnen in:", fehl: "Bitte eine Zahl eingeben (z. B. 3,5).", gleich: "Bitte zwei verschiedene Einheiten wählen.", auf: "Rechne {x} in {n} um.", mal: "malnehmen", geteilt: "teilen", laenge: "📏 Länge", flaeche: "⬜ Fläche", volumen: "💧 Volumen", masse: "⚖️ Gewicht", zeit: "⏱️ Zeit" },
    en: { hilfe: "Choose the quantity, type a number with a unit and choose the unit to convert to.", gr: "Quantity:", z: "Number:", von: "Unit:", nach: "convert to:", fehl: "Please type a number (e.g. 3.5).", gleich: "Please choose two different units.", auf: "Convert {x} to {n}.", mal: "multiply", geteilt: "divide", laenge: "📏 Length", flaeche: "⬜ Area", volumen: "💧 Volume", masse: "⚖️ Weight", zeit: "⏱️ Time" },
    es: { hilfe: "Elige la magnitud, escribe un número con unidad y elige a qué unidad convertir.", gr: "Magnitud:", z: "Número:", von: "Unidad:", nach: "convertir a:", fehl: "Escribe un número (p. ej. 3,5).", gleich: "Elige dos unidades distintas.", auf: "Convierte {x} a {n}.", mal: "multiplicar", geteilt: "dividir", laenge: "📏 Longitud", flaeche: "⬜ Superficie", volumen: "💧 Volumen", masse: "⚖️ Peso", zeit: "⏱️ Tiempo" },
    zh: { hilfe: "选择量，输入带单位的数，再选择要换算成的单位。", gr: "量：", z: "数：", von: "单位：", nach: "换算成：", fehl: "请输入一个数（例如 3.5）。", gleich: "请选择两个不同的单位。", auf: "把 {x} 换算成 {n}。", mal: "乘", geteilt: "除", laenge: "📏 长度", flaeche: "⬜ 面积", volumen: "💧 体积", masse: "⚖️ 质量", zeit: "⏱️ 时间" },
    fr: { hilfe: "Choisis la grandeur, tape un nombre avec son unité et choisis l’unité de conversion.", gr: "Grandeur :", z: "Nombre :", von: "Unité :", nach: "convertir en :", fehl: "Tape un nombre (p. ex. 3,5).", gleich: "Choisis deux unités différentes.", auf: "Convertis {x} en {n}.", mal: "multiplier", geteilt: "diviser", laenge: "📏 Longueur", flaeche: "⬜ Aire", volumen: "💧 Volume", masse: "⚖️ Masse", zeit: "⏱️ Temps" },
    ru: { hilfe: "Выбери величину, введи число с единицей и выбери, в какую единицу перевести.", gr: "Величина:", z: "Число:", von: "Единица:", nach: "перевести в:", fehl: "Введи число (напр. 3,5).", gleich: "Выбери две разные единицы.", auf: "Переведи {x} в {n}.", mal: "умножить", geteilt: "разделить", laenge: "📏 Длина", flaeche: "⬜ Площадь", volumen: "💧 Объём", masse: "⚖️ Масса", zeit: "⏱️ Время" },
    ar: { hilfe: "اختر الكمية، واكتب عددًا بوحدته، ثم اختر الوحدة التي تريد التحويل إليها.", gr: "الكمية:", z: "العدد:", von: "الوحدة:", nach: "حوّل إلى:", fehl: "اكتب عددًا (مثل 3.5).", gleich: "اختر وحدتين مختلفتين.", auf: "حوّل {x} إلى {n}.", mal: "اضرب", geteilt: "اقسم", laenge: "📏 الطول", flaeche: "⬜ المساحة", volumen: "💧 الحجم", masse: "⚖️ الكتلة", zeit: "⏱️ الزمن" },
    ja: { hilfe: "量を選び、単位つきの数を入力して、変換先の単位を選んでください。", gr: "量：", z: "数：", von: "単位：", nach: "変換先：", fehl: "数を入力してください（例：3.5）。", gleich: "違う単位を2つ選んでください。", auf: "{x} を {n} に直そう。", mal: "かける", geteilt: "わる", laenge: "📏 長さ", flaeche: "⬜ 面積", volumen: "💧 体積", masse: "⚖️ 重さ", zeit: "⏱️ 時間" },
    pt: { hilfe: "Escolha a grandeza, digite um número com unidade e escolha a unidade de destino.", gr: "Grandeza:", z: "Número:", von: "Unidade:", nach: "converter em:", fehl: "Digite um número (ex. 3,5).", gleich: "Escolha duas unidades diferentes.", auf: "Converta {x} em {n}.", mal: "multiplicar", geteilt: "dividir", laenge: "📏 Comprimento", flaeche: "⬜ Área", volumen: "💧 Volume", masse: "⚖️ Massa", zeit: "⏱️ Tempo" },
    it: { hilfe: "Scegli la grandezza, scrivi un numero con l’unità e scegli in quale unità convertire.", gr: "Grandezza:", z: "Numero:", von: "Unità:", nach: "converti in:", fehl: "Scrivi un numero (es. 3,5).", gleich: "Scegli due unità diverse.", auf: "Converti {x} in {n}.", mal: "moltiplicare", geteilt: "dividere", laenge: "📏 Lunghezza", flaeche: "⬜ Superficie", volumen: "💧 Volume", masse: "⚖️ Massa", zeit: "⏱️ Tempo" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function r(v){ return Math.round(v * 1e10) / 1e10; }
  function einh(w){ return Object.keys(EINH[w.kat] || EINH.laenge).map(function(u){ return [u, u]; }); }
  var START = { laenge: ["km", "m"], flaeche: ["m²", "cm²"], volumen: ["l", "ml"], masse: ["kg", "g"], zeit: ["h", "min"] };
  function los(){
    var ort = document.getElementById("rechnerBox"); if(!ort) return;
    MS_EIGEN.nach(ort, "grEigen", {
      hilfe: function(){ return t("hilfe"); },
      felder: [
        { k: "kat", label: function(){ return t("gr"); }, optionen: function(){ return Object.keys(EINH).map(function(k){ return [k, t(k)]; }); }, wert: "laenge" },
        { k: "x", label: function(){ return t("z"); }, ph: "3,5", zahl: true },
        { k: "von", label: function(){ return t("von"); }, optionen: einh, wert: "km" },
        { k: "nach", label: function(){ return t("nach"); }, optionen: einh, wert: "m" }
      ],
      geaendert: function(k, w){ if(k === "kat"){ w.von = START[w.kat][0]; w.nach = START[w.kat][1]; } },
      erstelle: function(w){
        var F = EINH[w.kat], x = L(w.x);
        if(!isFinite(x)) throw { meldung: t("fehl") };
        if(!F[w.von] || !F[w.nach]){ throw { meldung: t("gleich") }; }
        if(w.von === w.nach) throw { meldung: t("gleich") };
        var erg = r(x * F[w.von] / F[w.nach]), q = F[w.von] / F[w.nach], weg;
        if(q >= 1) weg = "1 " + w.von + " = " + Z(r(q)) + " " + w.nach + " → " + t("mal") + "<br>" + B(Z(x) + " " + w.von + " = " + Z(x) + " · " + Z(r(q)) + " " + w.nach + " = " + Z(erg) + " " + w.nach);
        else weg = "1 " + w.nach + " = " + Z(r(1 / q)) + " " + w.von + " → " + t("geteilt") + "<br>" + B(Z(x) + " " + w.von + " = " + Z(x) + " : " + Z(r(1 / q)) + " " + w.nach + " = " + Z(erg) + " " + w.nach);
        return { aufgabe: t("auf", { x: B(Z(x) + " " + w.von), n: w.nach }), fragen: [{ art: "zahl", label: B(Z(x) + " " + w.von + " ="), soll: erg, einheit: w.nach }], weg: '<p class="z">' + weg + "</p>" };
      }
    });
    MS_EIGEN.globaleSprache("setLang");
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
