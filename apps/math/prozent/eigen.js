// prozent/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ unter den Übungsaufgaben (/eigene-aufgabe.js)
// Eigene Zahl als Dezimalzahl (0,75), Prozent (75 %) oder Bruch (3/4) → die beiden anderen Darstellungen selbst finden,
// prüfen, Lösungsweg. Nicht abbrechende Dezimalzahlen: Dezimalzahl auf 3, Prozent auf 1 Nachkommastelle gerundet.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var T = {
    de: { hilfe: "Gib eine Zahl als Dezimalzahl (0,75), als Prozent (75 %) oder als Bruch (3/4) ein. Danach findest du die beiden anderen Schreibweisen selbst.", feld: "Zahl:", dez: "Dezimalzahl:", proz: "Prozent:", bruch: "Bruch:", ger: "(gerundet)", fehl: "Bitte eine Zahl wie 0,75, 75 % oder 3/4 eingeben (Nenner nicht 0).", kuerz: "gekürzt", erw: "erweitern auf Hundertstel" },
    en: { hilfe: "Type a number as a decimal (0.75), a percentage (75 %) or a fraction (3/4). Then find the other two forms yourself.", feld: "Number:", dez: "Decimal:", proz: "Percentage:", bruch: "Fraction:", ger: "(rounded)", fehl: "Please type a number like 0.75, 75 % or 3/4 (denominator not 0).", kuerz: "simplified", erw: "extend to hundredths" },
    es: { hilfe: "Escribe un número como decimal (0,75), porcentaje (75 %) o fracción (3/4). Después encuentra tú las otras dos formas.", feld: "Número:", dez: "Decimal:", proz: "Porcentaje:", bruch: "Fracción:", ger: "(redondeado)", fehl: "Escribe un número como 0,75, 75 % o 3/4 (denominador distinto de 0).", kuerz: "simplificada", erw: "ampliar a centésimos" },
    zh: { hilfe: "输入一个数：小数（0.75）、百分数（75 %）或分数（3/4）。然后自己找出另外两种写法。", feld: "数：", dez: "小数：", proz: "百分数：", bruch: "分数：", ger: "（约等于）", fehl: "请输入像 0.75、75 % 或 3/4 这样的数（分母不能为 0）。", kuerz: "约分", erw: "扩分为百分之几" },
    fr: { hilfe: "Tape un nombre en décimal (0,75), en pourcentage (75 %) ou en fraction (3/4). Ensuite, trouve toi-même les deux autres écritures.", feld: "Nombre :", dez: "Décimal :", proz: "Pourcentage :", bruch: "Fraction :", ger: "(arrondi)", fehl: "Tape un nombre comme 0,75, 75 % ou 3/4 (dénominateur non nul).", kuerz: "simplifiée", erw: "amplifier en centièmes" },
    ru: { hilfe: "Введи число десятичной дробью (0,75), в процентах (75 %) или обыкновенной дробью (3/4). Потом найди сам две другие записи.", feld: "Число:", dez: "Десятичная дробь:", proz: "Проценты:", bruch: "Дробь:", ger: "(округлено)", fehl: "Введи число вида 0,75, 75 % или 3/4 (знаменатель не 0).", kuerz: "сократить", erw: "расширить до сотых" },
    ar: { hilfe: "اكتب عددًا كعدد عشري (0.75) أو كنسبة مئوية (75 %) أو ككسر (3/4). ثم جد الكتابتين الأخريين بنفسك.", feld: "العدد:", dez: "عدد عشري:", proz: "نسبة مئوية:", bruch: "كسر:", ger: "(مقرّب)", fehl: "اكتب عددًا مثل 0.75 أو 75 % أو 3/4 (المقام ليس 0).", kuerz: "مختصر", erw: "توسيع إلى أجزاء من مئة" },
    ja: { hilfe: "数を小数（0.75）、百分率（75 %）、分数（3/4）のどれかで入力してください。そのあと、残り2つの書き方を自分で求めよう。", feld: "数：", dez: "小数：", proz: "百分率：", bruch: "分数：", ger: "（四捨五入）", fehl: "0.75、75 %、3/4 のような数を入力してください（分母は 0 以外）。", kuerz: "約分", erw: "分母を100にする" },
    pt: { hilfe: "Digite um número como decimal (0,75), porcentagem (75 %) ou fração (3/4). Depois encontre você mesmo as outras duas formas.", feld: "Número:", dez: "Decimal:", proz: "Porcentagem:", bruch: "Fração:", ger: "(arredondado)", fehl: "Digite um número como 0,75, 75 % ou 3/4 (denominador diferente de 0).", kuerz: "simplificada", erw: "ampliar para centésimos" },
    it: { hilfe: "Scrivi un numero come decimale (0,75), percentuale (75 %) o frazione (3/4). Poi trova da solo le altre due scritture.", feld: "Numero:", dez: "Decimale:", proz: "Percentuale:", bruch: "Frazione:", ger: "(arrotondato)", fehl: "Scrivi un numero come 0,75, 75 % o 3/4 (denominatore diverso da 0).", kuerz: "semplificata", erw: "amplificare ai centesimi" }
  };
  function t(k){ var l = window.MS_MATH_LANG; return (T[l] || T.de)[k] || T.de[k]; }
  function ggt(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var r = a % b; a = b; b = r; } return a || 1; }
  var Z = MS_EIGEN.zahlTxt;
  function bruchTxt(p, q){ return q === 1 ? Z(p) : (p < 0 ? "−" : "") + Math.abs(p) + "/" + q; }
  function abbrechend(q){ while(q % 2 === 0) q /= 2; while(q % 5 === 0) q /= 5; return q === 1; }
  function bdi(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }
  // Eingabe → { art: "dez"|"proz"|"bruch", p, q } (exakter Bruch)
  function lies(roh){
    var s = String(roh).replace(/\s+/g, "").replace(/[−–]/g, "-");
    var proz = /%$/.test(s); s = s.replace(/%$/, "");
    var m = /^(-?\d+)\/(\d+)$/.exec(s);
    if(m && !proz){ if(+m[2] === 0) return null; return { art: "bruch", p: +m[1], q: +m[2], pRoh: +m[1], qRoh: +m[2] }; }
    if(!/^-?\d+(?:[.,]\d{1,6})?$/.test(s)) return null;
    var st = s.replace(",", "."), nk = (st.split(".")[1] || "").length, q = Math.pow(10, nk), p = Math.round(Number(st) * q);
    if(proz) q *= 100;
    return { art: proz ? "proz" : "dez", p: p, q: q, nk: nk };
  }
  function app(){
    var ort = document.getElementById("ergebnis"); if(!ort) return;
    var box = document.createElement("div"); box.id = "prEigen"; ort.parentNode.insertBefore(box, ort.nextSibling);
    MS_EIGEN.einbauen(box, {
      hilfe: function(){ return t("hilfe"); },
      felder: [{ k: "z", label: function(){ return t("feld"); }, ph: "3/4 · 0,75 · 75 %" }],
      erstelle: function(w){
        var r = lies(w.z); if(!r) throw { meldung: t("fehl") };
        var g = ggt(r.p, r.q), p = r.p / g, q = r.q / g, v = p / q, glatt = abbrechend(q);
        var dez = glatt ? v : Math.round(v * 1000) / 1000, proz = glatt ? v * 100 : Math.round(v * 1000) / 10;
        var weg = [], fragen = [], aufg;
        var gerD = glatt ? "" : " " + t("ger"), gerP = glatt ? "" : " " + t("ger");
        var zahlRoh = String(w.z).trim().replace(/-/g, "−");
        if(r.art === "bruch"){
          aufg = bruchTxt(r.pRoh, r.qRoh);
          weg.push(t("dez") + " " + bdi(r.pRoh + " : " + r.qRoh + " = " + (glatt ? Z(v) : "≈ " + Z(dez))));
          if(100 % q === 0 && q !== 1) weg.push(t("proz") + " " + bdi(bruchTxt(p, q) + " = " + (p * 100 / q) + "/100 = " + Z(p * 100 / q) + " %") + " (" + t("erw") + ")");
          else weg.push(t("proz") + " " + bdi(Z(dez) + " · 100 = " + Z(proz) + " %"));
          fragen.push({ art: "zahl", label: t("dez") + gerD, soll: dez });
          fragen.push({ art: "zahl", label: t("proz") + gerP, soll: proz, einheit: "%" });
        } else if(r.art === "dez"){
          aufg = zahlRoh;
          weg.push(t("proz") + " " + bdi(Z(v) + " · 100 = " + Z(v * 100) + " %"));
          weg.push(t("bruch") + " " + bdi(Z(v) + " = " + bruchTxt(r.p, r.q) + (g > 1 ? " = " + bruchTxt(p, q) + " (" + t("kuerz") + ")" : "")));
          fragen.push({ art: "zahl", label: t("proz"), soll: v * 100, einheit: "%" });
          fragen.push({ art: "bruch", label: t("bruch"), soll: v, anzeige: bruchTxt(p, q) });
        } else {
          aufg = zahlRoh.replace(/%$/, " %").replace(/\s+%/, " %");
          var pz = r.p / Math.pow(10, r.nk);
          weg.push(t("dez") + " " + bdi(Z(pz) + " : 100 = " + Z(v)));
          weg.push(t("bruch") + " " + bdi(Z(pz) + " % = " + (r.nk ? bruchTxt(r.p, r.q) : Z(pz) + "/100") + (g > 1 ? " = " + bruchTxt(p, q) + " (" + t("kuerz") + ")" : "")));
          fragen.push({ art: "zahl", label: t("dez"), soll: v });
          fragen.push({ art: "bruch", label: t("bruch"), soll: v, anzeige: bruchTxt(p, q) });
        }
        return { aufgabe: bdi(aufg), fragen: fragen, weg: weg.map(function(z){ return '<p class="z">' + z + "</p>"; }).join("") };
      }
    });
    // ältere Seite: Sprachwahl über spracheWaehlen(…) → Karte mitübersetzen
    var alt = window.spracheWaehlen;
    if(typeof alt === "function") window.spracheWaehlen = function(l){ var r = alt.apply(this, arguments); window.MS_MATH_LANG = l; MS_EIGEN.neuBeschriften(); return r; };
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", app); else app();
})();
