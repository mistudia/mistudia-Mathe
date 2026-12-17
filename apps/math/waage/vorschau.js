// ============================================================
// waage/vorschau.js – 17.12.2026 (Wunsch Markus): blasse Vorschau beim Drüberfahren.
// Fährt man mit der Maus über einen Rechenknopf (+1, −1, +x, −x, ·2, ÷2, ·(−1), Seiten tauschen) oder springt per Tab
// darauf, erscheint direkt über den Knöpfen blass, wie sie danach aussähe – „Danach: x + 3 = 5“. Nichts wird verändert:
// der Knopf rechnet auf einer Kopie (saveUndoState/redraw/clearRawDisplay kurz stillgelegt), danach wird alles zurückgesetzt.
// ============================================================
(function(){
  "use strict";
  var TX = { de: "Danach:", en: "Afterwards:", es: "Después:", zh: "之后：", fr: "Ensuite :", ru: "После:", ar: "بعد ذلك:", ja: "そのあと：", pt: "Depois:", it: "Dopo:" };
  function L(){ var l = "de"; try { l = window.MS_CORE ? MS_CORE.sprache(TX) : (localStorage.getItem("msMathLang") || "de"); } catch(e){} return TX[l] ? l : "de"; }
  var OK = /^\s*(applyOperation|applySingleX|applyMultiply|applyDivide|multiplyByNegativeOne|swapSides|applyXOperation|applyQOperation)\s*\(/;
  var css = document.createElement("style");
  css.textContent = "#wlVorschau{min-height:1.5em;text-align:center;font:600 22px/1.4 system-ui,sans-serif;color:#64748b;opacity:0;transition:opacity .15s;margin:4px 0 2px;pointer-events:none}" +
    "#wlVorschau.an{opacity:.85}#wlVorschau small{font-size:14px;font-weight:700;margin-inline-end:8px;color:#94a3b8}" +
    "body.night #wlVorschau,html.ms-nacht #wlVorschau{color:#a5b4cf}body.night #wlVorschau small,html.ms-nacht #wlVorschau small{color:#8796b3}" +
    "@media (max-width:600px){#wlVorschau{font-size:18px}}";
  document.head.appendChild(css);
  function box(){
    var b = document.getElementById("wlVorschau"); if(b) return b;
    // direkt über den Rechenknöpfen (unter der Waage), damit man sie beim Drüberfahren sieht
    var ziel = document.querySelector(".controls") || document.getElementById("equationView"); if(!ziel) return null;
    b = document.createElement("div"); b.id = "wlVorschau"; b.setAttribute("aria-live", "polite"); ziel.parentNode.insertBefore(b, ziel); return b;
  }
  function rechne(code){
    if(typeof equation === "undefined" || typeof sideToString !== "function") return "";
    var L0 = equation.left, R0 = equation.right, l = Object.assign({}, L0), r = Object.assign({}, R0);
    var keep = { s: window.saveUndoState, r: window.redraw, c: window.clearRawDisplay, a: window.alert }, rc = window.resetCleared, out = "";
    var nix = function(){};
    window.saveUndoState = nix; window.redraw = nix; window.clearRawDisplay = nix; window.alert = nix;
    try { (new Function(code))(); out = sideToString(equation.left) + " = " + sideToString(equation.right); } catch(e){ out = ""; }
    finally {
      window.saveUndoState = keep.s; window.redraw = keep.r; window.clearRawDisplay = keep.c; window.alert = keep.a; window.resetCleared = rc;
      try { (new Function("a", "b", "equation.left = a; equation.right = b;"))(L0, R0); } catch(e){}
      Object.keys(L0).forEach(function(k){ if(!(k in l)) delete L0[k]; }); Object.assign(L0, l);
      Object.keys(R0).forEach(function(k){ if(!(k in r)) delete R0[k]; }); Object.assign(R0, r);
    }
    return out;
  }
  function zeige(btn){
    var code = btn.getAttribute("onclick") || ""; if(!OK.test(code)) return;
    var b = box(); if(!b) return;
    var t = rechne(code); if(!t){ weg(); return; }
    b.innerHTML = "<small></small><span></span>"; b.firstChild.textContent = TX[L()]; b.lastChild.innerHTML = t; b.classList.add("an");   // sideToString liefert Brüche als HTML
  }
  function weg(){ var b = document.getElementById("wlVorschau"); if(b) b.classList.remove("an"); }
  function ziel(e){ var t = e.target; return t && t.closest ? t.closest(".controls button[onclick]") : null; }
  document.addEventListener("pointerover", function(e){ if(e.pointerType && e.pointerType !== "mouse") return; var b = ziel(e); if(b) zeige(b); });
  document.addEventListener("pointerout", function(e){ var b = ziel(e); if(b && !(e.relatedTarget && b.contains(e.relatedTarget))) weg(); });
  document.addEventListener("focusin", function(e){ var b = ziel(e); if(b && b.matches(":focus-visible")) zeige(b); });
  document.addEventListener("focusout", function(e){ if(ziel(e)) weg(); });
  // nach dem Klick zeigt die Gleichung selbst das Ergebnis – Vorschau für den nächsten Klick neu rechnen
  document.addEventListener("click", function(e){ var b = ziel(e); if(b) setTimeout(function(){ if(b.matches(":hover")) zeige(b); else weg(); }, 30); });
})();
