// ============================================================
// waage/verfahren.js – 10.12.2026: Übung „Welches Verfahren passt?“ (Additions-, Einsetzungs-, Gleichsetzungsverfahren)
// Gemeinsam für /waage/system.html (Kasten „Welches Verfahren passt?“) und /gleichungssysteme/ (Üben → Verfahren).
//   MS_VQ.neu() → { art: "add"|"ein"|"gl", G: [I, II], info: { r: Textschlüssel, … } }
//   MS_VQ.T[lang]: Texte (h, ok, nein, auch, rAdd, rAddS, rEin, rGl, next, pkt, los) + Namen add/ein/gl
//   MS_VQ.grund(lang, info) → Begründung; MS_VQ.zaehlt(art, gewaehlt) → Punkt?
// ============================================================
(function(){
  var NR = ["I", "II", "III"], vqLetzt = "";
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function ohne0(a, b){ var v; do { v = zuf(a, b); } while(!v); return v; }
  function zh(v){ return (v < 0 ? "−" : "") + Math.abs(v); }
  function term(a, b, c){ var s = ""; [[a, "x"], [b, "y"], [c || 0, "z"]].forEach(function(p){ var v = p[0]; if(!v) return; s += (s && v > 0 ? "+" : "") + (v === 1 ? "" : v === -1 ? "-" : v) + p[1]; }); return s || "0"; }
  function schoen(s){ return s.replace(/\+/g, " + ").replace(/(\w)-/g, "$1 − ").replace(/=/, " = ").replace(/^-/, "−").replace(/= -/, "= −"); }
  var VQ_T = {
    de: { h: "Übung: Welches Verfahren passt hier am besten?", ok: "Richtig!", nein: "Nicht ganz.", auch: "Geht auch – aber noch schneller:", rAdd: "Vor {v} stehen {a} und {b} – beim Addieren der Gleichungen fällt {v} weg.", rAddS: "Vor {v} steht in beiden Gleichungen {a} – beim Subtrahieren fällt {v} weg.", rEin: "Gleichung {n} ist schon nach y aufgelöst – setze sie in die andere Gleichung ein.", rGl: "Beide Gleichungen sind nach y aufgelöst – setze die rechten Seiten gleich.", next: "Nächste", pkt: "{p} von {n} richtig", los: "⚖ Auf den Waagen lösen" },
    en: { h: "Practice: which method fits best here?", ok: "Correct!", nein: "Not quite.", auch: "That works too – but faster:", rAdd: "{v} has {a} and {b} in front – adding the equations makes {v} drop out.", rAddS: "{v} has {a} in front in both equations – subtracting makes {v} drop out.", rEin: "Equation {n} is already solved for y – substitute it into the other equation.", rGl: "Both equations are solved for y – set the right-hand sides equal.", next: "Next", pkt: "{p} of {n} correct", los: "⚖ Solve on the balances" },
    es: { h: "Práctica: ¿qué método conviene más aquí?", ok: "¡Correcto!", nein: "No del todo.", auch: "También vale, pero es más rápido:", rAdd: "Delante de {v} hay {a} y {b}: al sumar las ecuaciones, {v} desaparece.", rAddS: "Delante de {v} hay {a} en las dos ecuaciones: al restar, {v} desaparece.", rEin: "La ecuación {n} ya está despejada en y: sustitúyela en la otra.", rGl: "Las dos ecuaciones están despejadas en y: iguala los segundos miembros.", next: "Siguiente", pkt: "{p} de {n} correctas", los: "⚖ Resolver en las balanzas" },
    zh: { h: "练习：这里哪种方法最合适？", ok: "对了！", nein: "不太对。", auch: "也可以——但这个更快：", rAdd: "{v} 前面是 {a} 和 {b}——两个方程相加，{v} 就消掉了。", rAddS: "两个方程中 {v} 前面都是 {a}——相减，{v} 就消掉了。", rEin: "方程 {n} 已经解成 y = …——把它代入另一个方程。", rGl: "两个方程都解成了 y = …——让右边相等。", next: "下一题", pkt: "{n} 题中对了 {p} 题", los: "⚖ 在天平上解" },
    fr: { h: "Exercice : quelle méthode convient le mieux ici ?", ok: "Juste !", nein: "Pas tout à fait.", auch: "Ça marche aussi – mais plus rapide :", rAdd: "Devant {v}, il y a {a} et {b} – en additionnant les équations, {v} disparaît.", rAddS: "Devant {v}, il y a {a} dans les deux équations – en soustrayant, {v} disparaît.", rEin: "L’équation {n} est déjà résolue en y – remplace-la dans l’autre équation.", rGl: "Les deux équations sont résolues en y – égale les membres de droite.", next: "Suivant", pkt: "{p} sur {n} justes", los: "⚖ Résoudre sur les balances" },
    ru: { h: "Упражнение: какой способ здесь подходит лучше всего?", ok: "Верно!", nein: "Не совсем.", auch: "Так тоже можно – но быстрее:", rAdd: "Перед {v} стоят {a} и {b} – при сложении уравнений {v} пропадает.", rAddS: "Перед {v} в обоих уравнениях стоит {a} – при вычитании {v} пропадает.", rEin: "Уравнение {n} уже решено относительно y – подставь его в другое уравнение.", rGl: "Оба уравнения решены относительно y – приравняй правые части.", next: "Дальше", pkt: "Верно: {p} из {n}", los: "⚖ Решить на весах" },
    ar: { h: "تمرين: أي طريقة تناسب هنا أكثر؟", ok: "صحيح!", nein: "ليس تمامًا.", auch: "يصلح أيضًا – لكن الأسرع:", rAdd: "أمام {v} العددان {a} و{b} – عند جمع المعادلتين يختفي {v}.", rAddS: "أمام {v} العدد {a} في المعادلتين – عند الطرح يختفي {v}.", rEin: "المعادلة {n} محلولة بالفعل بالنسبة لـ y – عوّضها في المعادلة الأخرى.", rGl: "المعادلتان محلولتان بالنسبة لـ y – ساوِ الطرفين الأيمنين.", next: "التالي", pkt: "{p} من {n} صحيحة", los: "⚖ حلّها على الموازين" },
    ja: { h: "練習：ここではどの方法がいちばん合う？", ok: "正解！", nein: "おしい。", auch: "それでもできるけど、もっと速いのは：", rAdd: "{v} の前の数は {a} と {b}――式をたすと {v} が消えます。", rAddS: "どちらの式も {v} の前の数は {a}――ひくと {v} が消えます。", rEin: "式 {n} はもう y = … の形――もう一方の式に代入しよう。", rGl: "どちらの式も y = … の形――右辺どうしを等しくおこう。", next: "次へ", pkt: "{n} 問中 {p} 問正解", los: "⚖ 天びんで解く" },
    pt: { h: "Exercício: que método serve melhor aqui?", ok: "Certo!", nein: "Não exatamente.", auch: "Também dá – mas mais rápido:", rAdd: "À frente de {v} estão {a} e {b} – ao somar as equações, {v} desaparece.", rAddS: "À frente de {v} está {a} nas duas equações – ao subtrair, {v} desaparece.", rEin: "A equação {n} já está resolvida em ordem a y – substitui-a na outra equação.", rGl: "As duas equações estão resolvidas em ordem a y – iguala os segundos membros.", next: "Seguinte", pkt: "{p} de {n} certas", los: "⚖ Resolver nas balanças" },
    it: { h: "Esercizio: quale metodo conviene di più qui?", ok: "Giusto!", nein: "Non proprio.", auch: "Va bene anche così – ma più veloce:", rAdd: "Davanti a {v} ci sono {a} e {b} – sommando le equazioni {v} sparisce.", rAddS: "Davanti a {v} c’è {a} in entrambe le equazioni – sottraendo {v} sparisce.", rEin: "L’equazione {n} è già risolta rispetto a y – sostituiscila nell’altra equazione.", rGl: "Entrambe le equazioni sono risolte rispetto a y – uguaglia i secondi membri.", next: "Avanti", pkt: "{p} su {n} giuste", los: "⚖ Risolvi sulle bilance" }
  };
  var NAMEN = {"de": {"add": "Additionsverfahren", "ein": "Einsetzungsverfahren", "gl": "Gleichsetzungsverfahren"}, "en": {"add": "Elimination", "ein": "Substitution", "gl": "Equating"}, "es": {"add": "Reducción", "ein": "Sustitución", "gl": "Igualación"}, "zh": {"add": "加减消元法", "ein": "代入消元法", "gl": "等值法"}, "fr": {"add": "Combinaison", "ein": "Substitution", "gl": "Comparaison"}, "ru": {"add": "Способ сложения", "ein": "Способ подстановки", "gl": "Способ сравнения"}, "ar": {"add": "طريقة الحذف", "ein": "طريقة التعويض", "gl": "طريقة المساواة"}, "ja": {"add": "加減法", "ein": "代入法", "gl": "等置法"}, "pt": {"add": "Adição ordenada", "ein": "Substituição", "gl": "Comparação"}, "it": {"add": "Riduzione", "ein": "Sostituzione", "gl": "Confronto"}};
  Object.keys(NAMEN).forEach(function(l){ if(VQ_T[l]) for(var k in NAMEN[l]) VQ_T[l][k] = NAMEN[l][k]; });
  function neu(frei){   // frei (Aufgaben-Engine, 15.12.2026): ohne „nicht zweimal dieselbe Art“ → gleicher Startwert = gleiche Aufgabe
    var x = ohne0(-3, 4), y = ohne0(-3, 5), arten = ["add", "ein", "gl"].filter(function(a){ return frei || a !== vqLetzt; }), art = arten[zuf(0, arten.length - 1)], G, info = {}, n = 0;
    if(!frei) vqLetzt = art;
    var gly = function(m, tt){ return "y = " + schoen(term(m, 0) + (tt > 0 ? "+" + tt : tt < 0 ? String(tt) : "")); };
    do {
      if(art === "add"){
        var v = Math.random() < 0.5 ? "y" : "x", b = zuf(1, 3), a1 = ohne0(-3, 3), a2 = ohne0(-3, 3), sub = Math.random() < 0.35;
        if(a1 + (sub ? -a2 : a2) === 0) continue;
        var k1 = sub ? b : b, k2 = sub ? b : -b;   // Koeffizienten der wegfallenden Variable
        var r1 = v === "y" ? [a1, k1] : [k1, a1], r2 = v === "y" ? [a2, k2] : [k2, a2];
        if(r1[0] * r2[1] - r1[1] * r2[0] === 0) continue;
        var c1 = r1[0] * x + r1[1] * y, c2 = r2[0] * x + r2[1] * y; if(Math.abs(c1) > 14 || Math.abs(c2) > 14) continue;
        G = [schoen(term(r1[0], r1[1]) + "=" + c1), schoen(term(r2[0], r2[1]) + "=" + c2)];
        info = sub ? { r: "rAddS", v: v, a: zh(k1) } : { r: "rAdd", v: v, a: zh(k1), b: zh(k2) };
      } else if(art === "ein"){
        var m = ohne0(-3, 3), tt = y - m * x, a = ohne0(-3, 3), bb = ohne0(-3, 3);
        if(Math.abs(tt) > 9 || a + bb * m === 0 || Math.abs(bb) === 1 && a === -m) continue;
        var c = a * x + bb * y; if(Math.abs(c) > 14) continue;
        var nr = Math.random() < 0.5 ? 0 : 1, E1 = gly(m, tt), E2 = schoen(term(a, bb) + "=" + c);
        G = nr === 0 ? [E1, E2] : [E2, E1]; info = { r: "rEin", n: NR[nr] };
      } else {
        var m1 = ohne0(-3, 3), m2 = ohne0(-3, 3); if(m1 === m2) continue;
        var t1 = y - m1 * x, t2 = y - m2 * x; if(Math.abs(t1) > 9 || Math.abs(t2) > 9) continue;
        G = [gly(m1, t1), gly(m2, t2)]; info = { r: "rGl" };
      }
      break;
    } while(++n < 300);
    return { art: art, G: G, info: info };
  }
  function fuell(s, p){ for(var k in p) s = s.split("{" + k + "}").join(p[k]); return s; }
  window.MS_VQ = { T: VQ_T, neu: neu, grund: function(l, info){ return fuell((VQ_T[l] || VQ_T.de)[info.r], info); }, fuell: fuell,
    zaehlt: function(art, w){ return w === art || (art === "gl" && w === "ein"); } };
})();
