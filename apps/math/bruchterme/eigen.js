// bruchterme/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Bruchgleichung aus den vier Arten der Seite (a, b, c, d frei wählbar) → lösen, prüfen, Lösungsweg mit D und Probe.
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.MS_BT) return;
  var T = {
    de: { hilfe: "Wähle die Art der Bruchgleichung und trage ganze Zahlen ein (−20 bis 20). Zahlen, die in der Art nicht vorkommen, werden nicht gebraucht.", art: "Art:", frage: "Lösungsmenge L =", fehlZahl: "Bitte ganze Zahlen von −20 bis 20 eintragen.", alle: "Diese Gleichung gilt für alle x aus D – wähle andere Zahlen.", c0: "c darf hier nicht 0 sein." },
    en: { hilfe: "Choose the type of rational equation and enter whole numbers (−20 to 20). Numbers that don’t appear in the type aren’t needed.", art: "Type:", frage: "Solution set L =", fehlZahl: "Please enter whole numbers from −20 to 20.", alle: "This equation holds for every x in D – choose other numbers.", c0: "c must not be 0 here." },
    es: { hilfe: "Elige el tipo de ecuación fraccionaria y escribe números enteros (−20 a 20). Los números que no aparecen en el tipo no se usan.", art: "Tipo:", frage: "Conjunto solución L =", fehlZahl: "Escribe números enteros de −20 a 20.", alle: "Esta ecuación se cumple para todo x de D: elige otros números.", c0: "Aquí c no puede ser 0." },
    zh: { hilfe: "选择分式方程的类型，并填入整数（−20 到 20）。该类型中没有出现的数不会用到。", art: "类型：", frage: "解集 L =", fehlZahl: "请填入 −20 到 20 之间的整数。", alle: "这个方程对 D 中所有 x 都成立——请换别的数。", c0: "这里 c 不能为 0。" },
    fr: { hilfe: "Choisis le type d’équation rationnelle et entre des nombres entiers (−20 à 20). Les nombres absents du type ne servent pas.", art: "Type :", frage: "Ensemble solution L =", fehlZahl: "Entre des nombres entiers de −20 à 20.", alle: "Cette équation est vraie pour tout x de D – choisis d’autres nombres.", c0: "Ici, c ne doit pas valoir 0." },
    ru: { hilfe: "Выбери вид дробного уравнения и введи целые числа (от −20 до 20). Числа, которых нет в этом виде, не нужны.", art: "Вид:", frage: "Множество решений L =", fehlZahl: "Введи целые числа от −20 до 20.", alle: "Это уравнение верно для всех x из D — выбери другие числа.", c0: "Здесь c не может быть 0." },
    ar: { hilfe: "اختر نوع المعادلة الكسرية واكتب أعدادًا صحيحة (من −20 إلى 20). الأعداد التي لا تظهر في النوع لا تُستخدم.", art: "النوع:", frage: "مجموعة الحل L =", fehlZahl: "اكتب أعدادًا صحيحة من −20 إلى 20.", alle: "هذه المعادلة صحيحة لكل x في D – اختر أعدادًا أخرى.", c0: "لا يجوز أن تكون c هنا 0." },
    ja: { hilfe: "分数方程式の形を選び、整数（−20〜20）を入力してください。その形に出てこない数は使いません。", art: "形：", frage: "解の集合 L =", fehlZahl: "−20〜20 の整数を入力してください。", alle: "この方程式は D のすべての x で成り立ちます。別の数にしてください。", c0: "ここでは c を 0 にできません。" },
    pt: { hilfe: "Escolha o tipo de equação fracionária e digite números inteiros (−20 a 20). Números que não aparecem no tipo não são usados.", art: "Tipo:", frage: "Conjunto solução L =", fehlZahl: "Digite números inteiros de −20 a 20.", alle: "Esta equação vale para todo x de D – escolha outros números.", c0: "Aqui c não pode ser 0." },
    it: { hilfe: "Scegli il tipo di equazione fratta e scrivi numeri interi (da −20 a 20). I numeri che non compaiono nel tipo non servono.", art: "Tipo:", frage: "Insieme delle soluzioni L =", fehlZahl: "Scrivi numeri interi da −20 a 20.", alle: "Questa equazione vale per ogni x di D – scegli altri numeri.", c0: "Qui c non può essere 0." }
  };
  function t(k){ var l = window.MS_MATH_LANG; return (T[l] || T.de)[k] || T.de[k]; }
  var ARTEN = [["t1", "a/(x − b) = c/(x − d)"], ["t2", "a/(x − b) = c"], ["t3", "x²/(x − b) = b²/(x − b)"], ["t4", "a·x/(x − b) = a·b/(x − b) + c"]];
  function ganz(s){ var v = String(s).trim().replace(/[−–]/g, "-"); if(!/^-?\d+$/.test(v)) return NaN; v = +v; return Math.abs(v) <= 20 ? v : NaN; }
  var ort = document.getElementById("s_ueben"); if(!ort) return;
  MS_EIGEN.einbauen(ort.querySelector(".karte") || ort, {
    hilfe: function(){ return t("hilfe"); },
    felder: [
      { k: "typ", label: function(){ return t("art"); }, optionen: function(){ return ARTEN; }, wert: "t1" },
      { k: "a", label: "a", zahl: true, wert: "2" }, { k: "b", label: "b", zahl: true, wert: "1" },
      { k: "c", label: "c", zahl: true, wert: "3" }, { k: "d", label: "d", zahl: true, wert: "−2" }
    ],
    erstelle: function(w){
      var g = { typ: w.typ, a: ganz(w.a), b: ganz(w.b), c: ganz(w.c), d: ganz(w.d) };
      if([g.a, g.b, g.c, g.d].some(function(v){ return !isFinite(v); })) throw { meldung: t("fehlZahl") };
      if(g.typ === "t2" && g.c === 0) throw { meldung: t("c0") };
      if(g.typ === "t3"){ g.a = 1; g.c = 0; g.d = 0; } else if(g.typ !== "t1") g.d = 0;
      var r = MS_BT.loese(g);
      if(r.L === "alle") throw { meldung: t("alle") };
      return { aufgabe: '<span dir="ltr">' + MS_BT.formel(g) + "</span>", weg: MS_BT.wegHtml(r),
        fragen: [{ art: "menge", label: function(){ return t("frage"); }, soll: r.L.map(function(q){ return q.p / q.q; }), anzeige: r.Ltxt }] };
    }
  });
})();
