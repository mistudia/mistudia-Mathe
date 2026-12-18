// ============================================================
// bruchfeld.js – 🆕 09.12.2026 (Wunsch Markus): Brüche mit Zähler über Nenner eingeben statt „3/4“ zu tippen
// Nutzung in einer Kachel: Eingabefeld bekommt das Attribut data-bruch  →  <input data-bruch …>
//   • Neben dem Feld erscheint der Knopf a/b (oder EIN Knopf in einem Element mit data-bruch-knopf, z. B. in der Werkzeugleiste).
//   • Knopf an: statt des Feldes stehen zwei Felder übereinander (Zähler, Bruchstrich, Nenner). Das Original-Feld bleibt
//     versteckt im DOM und enthält immer „Zähler/Nenner“ – die Prüf-Logik der Kachel bleibt also unverändert.
//   • Setzt die Kachel feld.value (neue Aufgabe, Lösung zeigen), werden Zähler/Nenner mitgesetzt; Klassen (richtig/falsch),
//     disabled und readonly werden übernommen. Enter im Nenner = Enter im Original-Feld.
//   • Die Wahl (an/aus) gilt für alle Kacheln und wird gemerkt (localStorage msBruchModus).
// Geladen von home-button.js (alle Kacheln).
// ============================================================
(function(){
  "use strict";
  if(window.msBruch) return;
  var T = {
    de: ["Als Bruch eingeben (Zähler über Nenner)", "Zähler", "Nenner"],
    en: ["Enter as a fraction (numerator over denominator)", "numerator", "denominator"],
    es: ["Escribir como fracción (numerador sobre denominador)", "numerador", "denominador"],
    zh: ["按分数输入（分子在上，分母在下）", "分子", "分母"],
    fr: ["Écrire une fraction (numérateur sur dénominateur)", "numérateur", "dénominateur"],
    ru: ["Ввести дробью (числитель над знаменателем)", "числитель", "знаменатель"],
    ar: ["الإدخال ككسر (البسط فوق المقام)", "البسط", "المقام"],
    ja: ["分数で入力（分子が上、分母が下）", "分子", "分母"],
    pt: ["Escrever como fração (numerador sobre denominador)", "numerador", "denominador"],
    it: ["Inserisci come frazione (numeratore sopra denominatore)", "numeratore", "denominatore"]
  };
  function tx(i){ if(window.MS_CORE) return (T[MS_CORE.sprache(T)] || T.de)[i]; var l = (document.documentElement.lang || "").slice(0, 2); if(!T[l]) l = window.MS_MATH_LANG; if(!T[l]){ try { l = localStorage.getItem("msMathLang"); } catch(e){} } return (T[l] || T.de)[i]; }
  var an = false; try { an = localStorage.getItem("msBruchModus") === "1"; } catch(e){}
  var D = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  var FELDER = [], KNOEPFE = [];

  var st = document.createElement("style");
  st.textContent =
    ".msb-w{display:none;flex-direction:column;align-items:center;gap:3px;vertical-align:middle;margin:0 2px}" +
    "html.msb-an .msb-w{display:inline-flex}html.msb-an .msb-w[hidden]{display:none}" +
    "html.msb-an input.msb-orig{display:none!important}" +
    ".msb-w input{width:4.4em!important;min-width:0!important;text-align:center;padding-top:2px!important;padding-bottom:2px!important}" +
    ".msb-s{display:block;align-self:stretch;height:3px;min-width:3.6em;border-radius:2px;background:currentColor}" +
    ".msb-k{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin:0 4px;padding:4px 10px;min-height:38px;" +
      "border:2px solid #b0b0b8;border-radius:10px;background:#e3eefc;color:#1565c0;font:700 15px system-ui,sans-serif;cursor:pointer}" +
    ".msb-k[aria-pressed=true]{background:#1565c0;border-color:#1565c0;color:#ffffff}" +
    ".msb-k .msb-sym{display:inline-flex;flex-direction:column;line-height:1}.msb-k .msb-sym>span:first-child{border-bottom:2px solid currentColor;padding:0 3px 1px}.msb-k .msb-sym>span:last-child{padding:1px 3px 0}" +
    "body.night .msb-k,html.ms-night .msb-k{background:#1f2433;color:#9cc3ff;border-color:#6b7080}" +
    "body.night .msb-k[aria-pressed=true],html.ms-night .msb-k[aria-pressed=true]{background:#9cc3ff;color:#10141f;border-color:#9cc3ff}";
  document.head.appendChild(st);
  if(an) document.documentElement.classList.add("msb-an");

  function teile(v){
    var m = /^\s*([−–-]?\s*[\d.,]+)\s*[\/:÷]\s*([\d.,]+)\s*$/.exec(String(v == null ? "" : v));
    return m ? [m[1].replace(/\s/g, ""), m[2]] : [String(v == null ? "" : v), ""];
  }
  function feld(inp){
    if(!inp || inp._msb) return;
    inp._msb = true;
    inp.classList.add("msb-orig");
    var w = document.createElement("span"); w.className = "msb-w"; w.setAttribute("dir", "ltr");
    var z = document.createElement("input"), n = document.createElement("input"), s = document.createElement("span");
    s.className = "msb-s"; s.setAttribute("aria-hidden", "true");
    [z, n].forEach(function(x){ x.type = "text"; x.setAttribute("autocomplete", "off"); x.setAttribute("spellcheck", "false"); });
    z.setAttribute("inputmode", "text"); n.setAttribute("inputmode", "numeric");
    w.appendChild(z); w.appendChild(s); w.appendChild(n);
    inp.parentNode.insertBefore(w, inp.nextSibling);
    var eigenK = null;
    function spiegeln(){
      var k = inp.className.replace(/\bmsb-orig\b/g, "").trim();
      z.className = k; n.className = k;
      z.disabled = n.disabled = inp.disabled; z.readOnly = n.readOnly = inp.readOnly;
      w.hidden = inp.hidden || inp.style.display === "none";
      if(eigenK) eigenK.hidden = inp.hidden || inp.style.display === "none";   // 18.12.2026: Knopf eines versteckten Feldes (z. B. x₂) mit ausblenden
      ["background", "color", "borderColor", "fontWeight"].forEach(function(k){ z.style[k] = inp.style[k]; n.style[k] = inp.style[k]; });   // Rückmeldefarben der Kachel
      z.placeholder = tx(1); n.placeholder = tx(2);
      z.setAttribute("aria-label", tx(1)); n.setAttribute("aria-label", tx(2));
    }
    function runter(v){ var p = teile(v); D.set.call(z, p[0]); D.set.call(n, p[1]); }
    function hoch(){
      var zz = D.get.call(z).trim(), nn = D.get.call(n).trim();
      // Zahlen bleiben „3/4“ bzw. „−3/4“; Terme bekommen Klammern: „(x+1)/(2)“
      var einfach = function(v){ return /^[−–-]?\s*[\d.,]+$/.test(v); };
      D.set.call(inp, zz ? (nn ? (einfach(zz) ? zz : "(" + zz + ")") + "/" + (einfach(nn) ? nn : "(" + nn + ")") : zz) : "");
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    }
    Object.defineProperty(inp, "value", { configurable: true,
      get: function(){ return D.get.call(inp); },
      set: function(v){ D.set.call(inp, v); runter(v); } });
    var fokus = HTMLElement.prototype.focus;
    inp.focus = function(){ if(an && !w.hidden) return fokus.apply(D.get.call(n) || !D.get.call(z) ? z : n, arguments); return fokus.apply(inp, arguments); };
    var sel = HTMLInputElement.prototype.select;
    inp.select = function(){ if(an) { try { sel.call(z); } catch(e){} return; } return sel.call(inp); };
    z.addEventListener("input", hoch); n.addEventListener("input", hoch);
    // Verlässt der Cursor beide Felder: „blur“ am Original melden (manche Kacheln prüfen beim Verlassen)
    [z, n].forEach(function(x){ x.addEventListener("focusout", function(e){ if(!e.relatedTarget || !w.contains(e.relatedTarget)) inp.dispatchEvent(new Event("blur")); }); });
    z.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === "ArrowDown"){ e.preventDefault(); fokus.call(n); } });
    n.addEventListener("keydown", function(e){
      if(e.key === "ArrowUp"){ e.preventDefault(); fokus.call(z); return; }
      if(e.key === "Enter"){ e.preventDefault(); inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true })); }
    });
    if(window.MutationObserver) new MutationObserver(spiegeln).observe(inp, { attributes: true, attributeFilter: ["class", "style", "disabled", "readonly", "hidden"] });
    spiegeln(); runter(D.get.call(inp));
    if(an && document.activeElement === inp) try { fokus.call(z, { preventScroll: true }); } catch(e){}
    FELDER.push({ inp: inp, w: w, spiegeln: spiegeln });
    // Knopf: einer im Element mit data-bruch-knopf (falls vorhanden), sonst einer direkt hinter dem Feld
    var ziel = document.querySelector("[data-bruch-knopf]");
    if(ziel){ if(!ziel._msbK){ ziel._msbK = true; ziel.appendChild(knopf()); } }
    else { eigenK = knopf(); w.parentNode.insertBefore(eigenK, w.nextSibling); spiegeln(); }
  }
  function knopf(){
    var b = document.createElement("button"); b.type = "button"; b.className = "msb-k";
    b.innerHTML = '<span class="msb-sym" aria-hidden="true"><span>a</span><span>b</span></span>';
    b.setAttribute("aria-pressed", an ? "true" : "false");
    b.title = tx(0); b.setAttribute("aria-label", tx(0));
    b.addEventListener("click", function(){ umschalten(!an, b); });
    KNOEPFE.push(b);
    return b;
  }
  function umschalten(neu, quelle){
    an = neu;
    try { localStorage.setItem("msBruchModus", an ? "1" : "0"); } catch(e){}
    document.documentElement.classList.toggle("msb-an", an);
    KNOEPFE.forEach(function(b){ b.setAttribute("aria-pressed", an ? "true" : "false"); b.title = tx(0); b.setAttribute("aria-label", tx(0)); });
    FELDER.forEach(function(f){ f.spiegeln(); });
    // Cursor in das Feld neben dem gedrückten Knopf (oder das erste sichtbare)
    var f = null;
    if(quelle){ var p = quelle.previousElementSibling; while(p && !(p.classList.contains("msb-w") || p.classList.contains("msb-orig"))) p = p.previousElementSibling; if(p) f = FELDER.filter(function(x){ return x.w === p || x.inp === p; })[0]; }
    if(!f) f = FELDER.filter(function(x){ return document.body.contains(x.inp) && !x.inp.disabled && !x.w.hidden; })[0];
    if(f) try { f.inp.focus({ preventScroll: true }); } catch(e){}
  }
  // Menüsprache gewechselt (Kacheln setzen <html lang>): Platzhalter und Knopf-Titel neu
  if(window.MutationObserver) new MutationObserver(function(){
    FELDER.forEach(function(f){ f.spiegeln(); });
    KNOEPFE.forEach(function(b){ b.title = tx(0); b.setAttribute("aria-label", tx(0)); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  function suchen(root){ (root || document).querySelectorAll("input[data-bruch]").forEach(feld); }
  window.msBruch = { feld: feld, suchen: suchen, an: function(){ return an; } };
  if(document.readyState !== "loading") suchen(); else document.addEventListener("DOMContentLoaded", function(){ suchen(); });
  if(window.MutationObserver) new MutationObserver(function(ms){
    for(var i = 0; i < ms.length; i++) for(var j = 0; j < ms[i].addedNodes.length; j++){
      var x = ms[i].addedNodes[j]; if(x.nodeType !== 1) continue;
      if(x.matches && x.matches("input[data-bruch]")) feld(x); else if(x.querySelector && x.querySelector("input[data-bruch]")) suchen(x);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
