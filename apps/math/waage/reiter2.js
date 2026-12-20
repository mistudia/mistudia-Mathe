// waage/reiter2.js – 19.12.2026 (Wunsch Markus): auch die Mathewaage hat zwei Reiter „Erklärung | Üben“.
//   Erklärung: „So geht’s“, Zeichen-Legende, Beispiele in Bildern
//   Üben (Start, wie bisher): Waage mit Stufenwahl, Neue Aufgabe, Beispiel ansehen, Eigene Gleichung, Knöpfe
(function(){
  "use strict";
  var ERKL = { de: "Erklärung", en: "Explanation", es: "Explicación", zh: "讲解", fr: "Explication", ru: "Объяснение", ar: "شرح", ja: "説明", pt: "Explicação", it: "Spiegazione" };
  var UEB = { de: "Üben", en: "Practice", es: "Practicar", zh: "练习", fr: "S’entraîner", ru: "Тренировка", ar: "تمرّن", ja: "練習", pt: "Praticar", it: "Allena" };
  function sprache(){ var l = String(window.MS_MATH_LANG || document.documentElement.lang || "de").slice(0, 2); return ERKL[l] ? l : "de"; }
  var CSS = ".wl-reiter{display:flex;gap:4px;justify-content:center;margin:4px auto 12px;background:#e3eefc;border-radius:999px;padding:4px;width:fit-content;max-width:100%}" +
    ".wl-reiter button{font:700 15px system-ui,sans-serif;padding:8px 22px;border-radius:999px;border:0;background:transparent;color:#1565c0;cursor:pointer;min-height:40px}" +
    ".wl-reiter button[aria-selected=true]{background:#1565c0;color:#fff}" +
    "body.nacht .wl-reiter,body.night .wl-reiter{background:#24324f}body.nacht .wl-reiter button,body.night .wl-reiter button{color:#cfe0ff}body.nacht .wl-reiter button[aria-selected=true],body.night .wl-reiter button[aria-selected=true]{background:#1565c0;color:#fff}" +
    // Üben-Teile in der Erklärung ausblenden
    "body.wl-erkl #wlTools,body.wl-erkl .app>.top,body.wl-erkl #glText,body.wl-erkl #glSolved,body.wl-erkl .equationRow,body.wl-erkl #wlHist,body.wl-erkl .historyPanel,body.wl-erkl .bottomArea,body.wl-erkl .controls,body.wl-erkl #wqPanel,body.wl-erkl .app>.info{display:none!important}" +
    // Erklär-Teile im Üben ausblenden; in der Erklärung „So geht’s“ immer zeigen
    "body.wl-ueben #wlIntro,body.wl-ueben .app>.ms-zeichen,body.wl-ueben .app>section.msbb{display:none!important}" +
    "body.wl-erkl #wlIntro{display:block!important}body.wl-erkl #wlIntro button{display:none}";
  function start(){
    var app = document.querySelector(".app"), kopf = app && app.querySelector(".header"); if(!kopf || document.querySelector(".wl-reiter")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var bar = document.createElement("div"); bar.className = "wl-reiter"; bar.setAttribute("role", "tablist");
    bar.innerHTML = '<button type="button" role="tab" data-top="erkl" aria-selected="false"></button><button type="button" role="tab" data-top="ueben" aria-selected="true"></button>';
    kopf.parentNode.insertBefore(bar, kopf.nextSibling);
    function texte(){ var l = sprache(); bar.children[0].textContent = ERKL[l]; bar.children[1].textContent = UEB[l]; }
    function zeige(k){
      var e = k === "erkl";
      document.body.classList.toggle("wl-erkl", e); document.body.classList.toggle("wl-ueben", !e);
      [].forEach.call(bar.children, function(b){ b.setAttribute("aria-selected", (b.dataset.top === "erkl") === e ? "true" : "false"); });
    }
    [].forEach.call(bar.children, function(b){ b.addEventListener("click", function(){ zeige(b.dataset.top); }); });
    var alt = window.MS_LANG && window.MS_LANG.apply;
    if(window.MS_LANG) window.MS_LANG.apply = function(l){ if(alt) alt.apply(this, arguments); setTimeout(texte, 0); };
    texte(); zeige(location.hash === "#erklaerung" ? "erkl" : "ueben");
    window.MS_WL_REITER = { zeige: zeige };
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(start, 0); }); else setTimeout(start, 0);
})();
