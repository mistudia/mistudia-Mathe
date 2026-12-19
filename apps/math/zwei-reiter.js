// ============================================================
// /zwei-reiter.js – 19.12.2026 (Wunsch Markus): jede Kachel hat genau zwei Reiter „Erklärung | Üben“.
// Gemeinsamer Baustein für Kacheln mit mehreren Themen-Reitern (.tabs mit data-tab):
//   • die alte Reiterleiste bleibt unsichtbar im DOM (die Seite schaltet weiter darüber), davor steht die neue Leiste
//   • „Erklärung“ zeigt alle Themen-Abschnitte untereinander, jeder mit seiner Überschrift (Modus „stapeln“) –
//     wenn alle Themen einen eigenen Abschnitt #s_<tab> haben; jedes Thema wird dabei einmal geöffnet, damit die
//     Seite es aufbaut (Zeichnungen, Regler …)
//   • teilen sich die Themen einen Anzeigebereich, stehen sie als Themen-Chips in der Erklärung (Modus „chips“)
//   • „Üben“ ist der alte Üben-Reiter
// Freischaltung gruppenweise über GRUPPEN (Ordnernamen). Geladen von /home-button.js.
// ============================================================
(function(){
  "use strict";
  if(window.MS_ZR) return;
  var GRUPPEN = {
    // Gruppe 1 (Klassen 5–7)
    // (einmaleins, grosses-einmaleins bewusst nicht: „Diplom & Jagd“ ist Üben, nicht Erklärung – eigener Umbau)
    klasse57: ["daten", "dreisatz", "flaechen", "koerper", "negativ", "rechengesetze", "stellenwert", "symmetrie", "teilbarkeit", "terme",
      "abbildungen", "raum", "sachaufgaben", "kombinatorik", "strahlensatz", "potenzen", "pythagoras", "zinsen"],
    // Gruppe 2 (Funktionen)
    funktionen: ["exponential", "logarithmus", "wurzelfunktion", "trigonometrie", "bruchterme", "sinus"],
    // Gruppe 3 (Oberstufe)
    oberstufe: ["differential", "integral", "binomial", "normalverteilung", "signifikanz", "vektoren", "matrizen", "wahrscheinlichkeit"]
  };
  var AN = {}; Object.keys(GRUPPEN).forEach(function(g){ GRUPPEN[g].forEach(function(k){ AN[k] = g; }); });
  var ordner = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  var ERKL = { de: "Erklärung", en: "Explanation", es: "Explicación", zh: "讲解", fr: "Explication", ru: "Объяснение", ar: "شرح", ja: "説明", pt: "Explicação", it: "Spiegazione" };
  function sprache(){ var l = window.MS_MATH_LANG || (window.MS_CORE && MS_CORE.sprache && MS_CORE.sprache()) || document.documentElement.lang || "de"; l = String(l).slice(0, 2); return ERKL[l] ? l : "de"; }
  function istUeben(b){ return b.dataset.tab === "ueben" || /^\s*(Üben|Practice|Practicar|练习|S’entraîner|Тренировка|Упражнения|تمرين|練習|Praticar|Esercizi|Allena)\s*$/.test(b.textContent); }
  function css(){
    if(document.getElementById("zrCss")) return;
    var s = document.createElement("style"); s.id = "zrCss";
    s.textContent = ".zr-alt{display:none!important}.zr-h.zr-doppelt{display:none}" +
      ".zr-h{margin:26px 0 10px;padding:0 0 6px;font-size:1.25em;line-height:1.3;border-bottom:2px solid #C9D8F2;color:#12408A}" +
      ".zr-h:first-of-type{margin-top:8px}" +
      ".zr-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:4px 0 12px}" +
      ".zr-chips button{font:600 14px Inter,system-ui,sans-serif;color:#33415C;background:#FFFFFF;border:2px solid #B0B0B8;border-radius:999px;padding:7px 14px;cursor:pointer;min-height:40px}" +
      ".zr-chips button[aria-pressed=\"true\"]{color:#0A6B62;background:#D5F5F1;border-color:#17C3B2;font-weight:700}" +
      "body.night .zr-h{color:#BFD6FF;border-color:#2C4A7A}" +
      "body.night .zr-chips button{color:#DCE6F5;background:#13233F;border-color:#8A97AD}" +
      "body.night .zr-chips button[aria-pressed=\"true\"]{color:#CFFAF4;background:#0D4D47;border-color:#3BEAD6}";
    document.head.appendChild(s);
  }
  function aktivOrig(btns){ for(var i = 0; i < btns.length; i++){ if(btns[i].getAttribute("aria-selected") === "true" || btns[i].classList.contains("aktiv") || btns[i].classList.contains("an") || btns[i].classList.contains("active")) return btns[i]; } return null; }

  function start(){
    if(!AN[ordner]) return;
    var bar = document.querySelector(".tabs[role=tablist], [role=tablist].ee-tabs, .ee-tabs, .tabs");
    if(!bar || bar.dataset.zr) return;
    var orig = [].slice.call(bar.querySelectorAll(":scope > button, :scope > [role=tab]"));
    var ueb = orig.filter(istUeben)[0], themen = orig.filter(function(b){ return b !== ueb; });
    if(!ueb || themen.length < 2) return;
    bar.dataset.zr = "1"; css();
    var secs = themen.map(function(b){ return (b.dataset.tab && document.getElementById("s_" + b.dataset.tab)) || (b.getAttribute("aria-controls") && document.getElementById(b.getAttribute("aria-controls"))) || null; });
    var stapeln = secs.every(function(s, i){ return s && secs.indexOf(s) === i; });
    // Vorlagen für das Aussehen (aktiv / inaktiv) aus der alten Leiste
    var akt0 = aktivOrig(orig) || orig[0], inakt0 = orig.filter(function(b){ return b !== akt0; })[0];
    var KL = { an: akt0.className, aus: inakt0.className };
    var neu = bar.cloneNode(false); neu.removeAttribute("id"); neu.dataset.zr = "neu"; neu.setAttribute("role", "tablist");
    function knopf(){ var b = document.createElement(orig[0].tagName.toLowerCase() === "a" ? "button" : orig[0].tagName.toLowerCase()); b.type = "button"; b.setAttribute("role", "tab"); return b; }
    var bE = knopf(), bU = knopf(); bE.dataset.zr = "erkl"; bU.dataset.zr = "ueben";
    neu.appendChild(bE); neu.appendChild(bU);
    bar.parentNode.insertBefore(neu, bar); bar.classList.add("zr-alt");
    // Überschriften bzw. Themen-Chips
    var H = [], chips = null;
    if(stapeln){
      secs.forEach(function(s, i){ var h = document.createElement("h2"); h.className = "zr-h"; h.dataset.zr = themen[i].dataset.tab || String(i); h.hidden = true; s.parentNode.insertBefore(h, s); H.push(h); });
    } else {
      chips = document.createElement("div"); chips.className = "zr-chips"; chips.setAttribute("role", "group"); chips.hidden = true;
      themen.forEach(function(t){ var c = document.createElement("button"); c.type = "button"; c.addEventListener("click", function(){ modus = "erkl"; t.click(); stand(); }); chips.appendChild(c); });
      neu.parentNode.insertBefore(chips, neu.nextSibling);
    }
    function texte(){
      bE.textContent = ERKL[sprache()]; bU.textContent = ueb.textContent.trim();
      themen.forEach(function(t, i){ var tx = t.textContent.replace(/\s+/g, " ").trim(); if(H[i]){ H[i].textContent = tx; H[i].classList.toggle("zr-doppelt", tx === bE.textContent); } if(chips) chips.children[i].textContent = tx; });   // Thema „Erklärung“ unter dem Reiter „Erklärung“: Überschrift weglassen
    }
    var modus = ueb === aktivOrig(orig) ? "ueben" : "erkl", leise = false, erzwungen = [];
    function stand(){
      var e = modus === "erkl";
      bE.className = e ? KL.an : KL.aus; bU.className = e ? KL.aus : KL.an;
      bE.setAttribute("aria-selected", e ? "true" : "false"); bU.setAttribute("aria-selected", e ? "false" : "true");
      H.forEach(function(h){ h.hidden = !e; });
      if(chips){ chips.hidden = !e; var a = aktivOrig(themen); [].forEach.call(chips.children, function(c, i){ c.setAttribute("aria-pressed", themen[i] === a ? "true" : "false"); }); }
    }
    function alleZeigen(){
      erzwungen.forEach(function(s){ s.style.removeProperty("display"); }); erzwungen = [];
      secs.forEach(function(s){ s.hidden = false; s.removeAttribute("aria-hidden"); if(getComputedStyle(s).display === "none"){ s.style.display = "block"; erzwungen.push(s); } });
    }
    function zeigeErkl(){
      var y = window.scrollY; leise = true; modus = "erkl";
      try {
        if(stapeln){ themen.forEach(function(t){ t.click(); }); alleZeigen(); }
        else { var a = aktivOrig(themen); (a || themen[0]).click(); }
      } finally { leise = false; }
      stand(); window.scrollTo(0, y);
    }
    function zeigeUeben(){
      var y = window.scrollY; leise = true; modus = "ueben";
      erzwungen.forEach(function(s){ s.style.removeProperty("display"); }); erzwungen = [];
      try { ueb.click(); } finally { leise = false; }
      stand(); window.scrollTo(0, y);
    }
    bE.addEventListener("click", zeigeErkl); bU.addEventListener("click", zeigeUeben);
    // Die Seite schaltet selbst um (Vorgabe ?tab=…, Runde, „Jetzt üben“-Links …) → neue Leiste nachziehen
    var mo = new MutationObserver(function(){
      if(leise) return;
      var a = aktivOrig(orig);
      if(a === ueb && modus !== "ueben"){ modus = "ueben"; erzwungen.forEach(function(s){ s.style.removeProperty("display"); }); erzwungen = []; stand(); }
      else if(a && a !== ueb){ if(modus !== "erkl" || (stapeln && secs.some(function(s){ return s.hidden || getComputedStyle(s).display === "none"; }))){ setTimeout(zeigeErkl, 0); } else stand(); }
      texte();
    });
    orig.forEach(function(b){ mo.observe(b, { attributes: true, attributeFilter: ["aria-selected", "class"], childList: true, characterData: true, subtree: true }); });
    texte();
    if(modus === "erkl") zeigeErkl(); else stand();
    window.MS_ZR = { modus: function(){ return modus; }, stapeln: stapeln, erkl: zeigeErkl, ueben: zeigeUeben, gruppe: AN[ordner] };
  }
  window.MS_ZR_GRUPPEN = GRUPPEN;
  if(document.readyState === "complete") setTimeout(start, 0); else window.addEventListener("load", function(){ setTimeout(start, 0); });
})();
