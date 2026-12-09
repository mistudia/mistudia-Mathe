// ============================================================
// waage/layout.js – 10.12.2026 (Wunsch Markus): neues Layout der Mathe-Waage
//   1. Waage weiter oben: Kopf kompakt (Logo klein, Titel und Nachtmodus in einer Zeile), Stufe/Neue Aufgabe/
//      Aus dem Alltag/Gleichungssysteme in einer Werkzeugzeile
//   2. Gleichung nur einmal: Eingabefelder erst über „✎ Eigene Gleichung“, große Gleichung direkt über der Waage
//   3. Knöpfe nach Bedeutung: Umformen (+1 … ⇄ + Befehlszeile) direkt unter der Waage, Hilfen ruhiger in einer zweiten Reihe
//   4. Handy: Umformen-Knöpfe als feste Leiste unten
//   5. Zwischenschritte: Leiste unter der Gleichung mit dem letzten Schritt, aufklappbar
//   6. Einstieg: drei kurze Schritte beim ersten Besuch (danach nie wieder, localStorage msWaageIntro)
//   7. „Beispiele in Bildern“ eingeklappt
// Nur Umsortieren vorhandener Teile (IDs und Funktionen bleiben), damit alle anderen Skripte weiter funktionieren.
// ============================================================
(function(){
  "use strict";
  var TX = {
    de: { edit: "✎ Eigene Gleichung", editZu: "✓ Fertig", hist: "📜 Zwischenschritte", last: "Zuletzt:", ih: "So geht’s", ok: "Verstanden",
      i1: "Ziel: x steht allein auf einer Seite – dann siehst du die Lösung.", i2: "Auf beiden Seiten immer das Gleiche wegnehmen oder dazulegen: mit den Knöpfen unter der Waage oder indem du Klötze vom Teller ziehst.", i3: "Ballons ziehen nach oben – sie sind negativ. Ein Ballon und eine gleiche Kugel heben sich auf.",
      umf: "Umformen", hilfe: "Hilfen" },
    en: { edit: "✎ Own equation", editZu: "✓ Done", hist: "📜 Steps", last: "Last:", ih: "How it works", ok: "Got it",
      i1: "Goal: x stands alone on one side – then you can see the solution.", i2: "Always take away or add the same on both sides: with the buttons below the balance or by dragging pieces off the pan.", i3: "Balloons pull upwards – they are negative. A balloon and a matching ball cancel each other out.",
      umf: "Transform", hilfe: "Help" },
    es: { edit: "✎ Ecuación propia", editZu: "✓ Listo", hist: "📜 Pasos", last: "Último:", ih: "Cómo funciona", ok: "Entendido",
      i1: "Objetivo: x queda sola en un lado; entonces ves la solución.", i2: "Quita o añade siempre lo mismo en los dos lados: con los botones bajo la balanza o arrastrando piezas fuera del platillo.", i3: "Los globos tiran hacia arriba: son negativos. Un globo y una bola igual se anulan.",
      umf: "Transformar", hilfe: "Ayuda" },
    zh: { edit: "✎ 自己的方程", editZu: "✓ 完成", hist: "📜 中间步骤", last: "上一步：", ih: "怎么玩", ok: "明白了",
      i1: "目标：x 单独在一边——这样就能看到答案。", i2: "两边总是拿走或放上同样的东西：用天平下面的按钮，或者把方块从托盘上拖走。", i3: "气球向上拉——它们是负的。一个气球和一个相同的球互相抵消。",
      umf: "变形", hilfe: "帮助" },
    fr: { edit: "✎ Mon équation", editZu: "✓ Terminé", hist: "📜 Étapes", last: "Dernière :", ih: "Comment ça marche", ok: "Compris",
      i1: "But : x est seul d’un côté – tu vois alors la solution.", i2: "Enlève ou ajoute toujours la même chose des deux côtés : avec les boutons sous la balance ou en tirant des pièces hors du plateau.", i3: "Les ballons tirent vers le haut – ils sont négatifs. Un ballon et une boule pareille s’annulent.",
      umf: "Transformer", hilfe: "Aides" },
    ru: { edit: "✎ Своё уравнение", editZu: "✓ Готово", hist: "📜 Промежуточные шаги", last: "Последний:", ih: "Как это работает", ok: "Понятно",
      i1: "Цель: x стоит один с одной стороны – тогда видно решение.", i2: "Убирай или добавляй с обеих сторон всегда одно и то же: кнопками под весами или перетаскивая фигурки с чаши.", i3: "Шарики тянут вверх – они отрицательные. Шарик и такой же кружок взаимно уничтожаются.",
      umf: "Преобразовать", hilfe: "Помощь" },
    ar: { edit: "✎ معادلتي", editZu: "✓ تم", hist: "📜 الخطوات", last: "الأخيرة:", ih: "كيف تعمل", ok: "فهمت",
      i1: "الهدف: يبقى x وحده في طرف – عندها ترى الحل.", i2: "أزل أو أضف دائمًا الشيء نفسه في الطرفين: بالأزرار تحت الميزان أو بسحب القطع من الكفة.", i3: "البالونات تسحب إلى الأعلى – إنها سالبة. بالون وكرة مماثلة يلغي أحدهما الآخر.",
      umf: "تحويل", hilfe: "مساعدة" },
    ja: { edit: "✎ 自分の方程式", editZu: "✓ 完了", hist: "📜 途中の式", last: "さいご：", ih: "つかい方", ok: "わかった",
      i1: "目標：x が片側だけに残ると、答えがわかります。", i2: "両側でいつも同じものを取ったり、のせたりしよう：天びんの下のボタンか、皿からブロックを引っぱって。", i3: "風船は上に引っぱる――マイナスです。風船と同じ玉 1 つで打ち消し合います。",
      umf: "変形", hilfe: "ヘルプ" },
    pt: { edit: "✎ Equação própria", editZu: "✓ Pronto", hist: "📜 Passos", last: "Último:", ih: "Como funciona", ok: "Percebi",
      i1: "Objetivo: x fica sozinho de um lado – então vês a solução.", i2: "Tira ou junta sempre o mesmo dos dois lados: com os botões por baixo da balança ou arrastando peças para fora do prato.", i3: "Os balões puxam para cima – são negativos. Um balão e uma bola igual anulam-se.",
      umf: "Transformar", hilfe: "Ajudas" },
    it: { edit: "✎ Equazione mia", editZu: "✓ Fatto", hist: "📜 Passaggi", last: "Ultimo:", ih: "Come funziona", ok: "Capito",
      i1: "Obiettivo: x resta da sola su un lato – allora vedi la soluzione.", i2: "Togli o aggiungi sempre la stessa cosa su entrambi i lati: con i pulsanti sotto la bilancia o trascinando i pezzi fuori dal piatto.", i3: "I palloncini tirano verso l’alto – sono negativi. Un palloncino e una pallina uguale si annullano.",
      umf: "Trasformare", hilfe: "Aiuti" }
  };
  var aktuell = null;
  function lang(){ var l = aktuell; if(!l){ try { l = localStorage.getItem("msMathLang") || "de"; } catch(e){} } return TX[l] ? l : "de"; }
  function t(k){ return (TX[lang()] || TX.de)[k] || TX.de[k]; }
  function $(s){ return document.querySelector(s); }
  function el(tag, attrs, html){ var e = document.createElement(tag); for(var k in attrs) e.setAttribute(k, attrs[k]); if(html != null) e.innerHTML = html; return e; }
  var app, gebaut = false;

  function bauen(){
    app = $(".app"); if(!app || gebaut) return; gebaut = true;
    document.body.classList.add("wl");
    var top = $(".top"), eqRow = $(".equationRow"), bottom = $(".bottomArea"), controls = $(".controls"), hist = $(".historyPanel"), info = $(".info");
    // Werkzeugzeile: Stufe/Neue Aufgabe/Gleichungssysteme (glBar) + Aus dem Alltag + Eigene Gleichung
    var tools = el("div", { id: "wlTools" });
    var bar = $(".glBar"); if(bar) tools.appendChild(bar);
    var edit = el("button", { type: "button", id: "wlEdit", "aria-expanded": "false" });
    edit.addEventListener("click", function(){ var an = !document.body.classList.contains("wl-edit"); document.body.classList.toggle("wl-edit", an); edit.setAttribute("aria-expanded", an ? "true" : "false"); texte(); if(an){ var f = $("#leftEquationInput"); if(f) f.focus(); } });
    tools.appendChild(edit);
    app.insertBefore(tools, top);
    // Alltag-Knopf kommt später (alltag.js) – in die Werkzeugzeile holen
    holeAlltag();
    // Einstieg (nur beim ersten Besuch)
    var seen = false; try { seen = localStorage.getItem("msWaageIntro") === "1"; } catch(e){}
    if(!seen){
      var intro = el("div", { id: "wlIntro", role: "note" });
      intro.addEventListener("click", function(e){ if(e.target.closest("#wlIntroOk")){ try { localStorage.setItem("msWaageIntro", "1"); } catch(x){} intro.remove(); } });
      app.insertBefore(intro, eqRow);
    }
    // Zwischenschritte-Leiste direkt unter der Gleichung, ganze Liste aufklappbar
    var strip = el("button", { type: "button", id: "wlHist", "aria-expanded": "false" });
    strip.addEventListener("click", function(){ var an = !document.body.classList.contains("wl-hist"); document.body.classList.toggle("wl-hist", an); strip.setAttribute("aria-expanded", an ? "true" : "false"); var l = $("#historyList"); if(l) l.scrollTop = l.scrollHeight; });
    eqRow.parentNode.insertBefore(strip, eqRow.nextSibling);
    if(hist) strip.parentNode.insertBefore(hist, strip.nextSibling);
    // Waage gleich danach, dann Umformen (mit Befehlszeile) und Hilfen
    hist.parentNode.insertBefore(bottom, hist.nextSibling);
    bottom.parentNode.insertBefore(controls, bottom.nextSibling);
    var umf = el("div", { id: "wlUmf" }), hilfe = el("div", { id: "wlHilfe" });
    controls.querySelectorAll(".group-number, .group-x, .group-multdiv").forEach(function(g){ umf.appendChild(g); });
    controls.querySelectorAll(".group-special").forEach(function(g){ hilfe.appendChild(g); });
    var cbw = $(".commandBarWrap"); if(cbw) hilfe.insertBefore(cbw, hilfe.firstChild);
    controls.appendChild(umf); controls.appendChild(hilfe);
    // quadratisches Methoden-Panel unter die Knöpfe
    var wq = $("#wqPanel"); if(wq) controls.parentNode.insertBefore(wq, controls.nextSibling);
    if(info) info.hidden = true;
    // Verlauf beobachten → Leiste mit letztem Schritt
    var list = $("#historyList"); if(list && window.MutationObserver) new MutationObserver(histLeiste).observe(list, { childList: true, subtree: true, characterData: true });
    texte(); histLeiste(); beispiele();
  }
  function holeAlltag(){
    var a = $(".alltag-knopf"), tools = $("#wlTools");
    if(a && tools && a.parentNode !== tools) tools.insertBefore(a, $("#wlEdit"));
  }
  // „Beispiele in Bildern“ eingeklappt; Überschrift klappt auf
  function beispiele(){
    var s = $("section.msbb"); if(!s || s.dataset.wl) return; s.dataset.wl = "1"; s.classList.add("wl-zu");
    var h = s.querySelector("h2"); if(!h) return;
    h.setAttribute("role", "button"); h.setAttribute("tabindex", "0"); h.setAttribute("aria-expanded", "false");
    var tg = function(){ var zu = s.classList.toggle("wl-zu"); h.setAttribute("aria-expanded", zu ? "false" : "true"); };
    h.addEventListener("click", tg); h.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); tg(); } });
  }
  function histLeiste(){
    var strip = $("#wlHist"), list = $("#historyList"); if(!strip || !list) return;
    var steps = list.querySelectorAll(".historyEq"), n = steps.length, last = n ? steps[n - 1].textContent.trim() : "";
    strip.innerHTML = '<b>' + t("hist") + (n > 1 ? " (" + n + ")" : "") + "</b>" + (n > 1 ? ' <span class="wlL">' + t("last") + ' <bdi dir="ltr">' + last.replace(/[&<>]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }) + "</bdi></span>" : "") + '<span class="wlPf" aria-hidden="true">▾</span>';
  }
  function texte(){
    var e = $("#wlEdit"); if(e) e.textContent = document.body.classList.contains("wl-edit") ? t("editZu") : t("edit");
    var i = $("#wlIntro"); if(i) i.innerHTML = "<b>" + t("ih") + "</b><ol><li>" + t("i1") + "</li><li>" + t("i2") + "</li><li>" + t("i3") + '</li></ol><button type="button" id="wlIntroOk">' + t("ok") + "</button>";
    var u = $("#wlUmf"), h = $("#wlHilfe"); if(u) u.setAttribute("aria-label", t("umf")); if(h) h.setAttribute("aria-label", t("hilfe"));
    histLeiste();
  }
  function start(){
    bauen();
    // spät eingefügte Teile (Alltag-Knopf, Beispielbilder) nachholen
    [300, 900, 2000, 4000].forEach(function(ms){ setTimeout(function(){ holeAlltag(); beispiele(); }, ms); });
    var basis = window.MS_LANG && window.MS_LANG.apply;
    window.MS_LANG = window.MS_LANG || {};
    window.MS_LANG.apply = function(l){ aktuell = l; if(basis) basis(l); setTimeout(texte, 0); };
    // Canvas-Größe neu berechnen (Waage steht jetzt an anderer Stelle/breiter)
    try { window.dispatchEvent(new Event("resize")); if(typeof redraw === "function") redraw(); } catch(e){}
  }
  if(document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
