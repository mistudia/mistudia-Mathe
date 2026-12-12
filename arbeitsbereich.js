/* arbeitsbereich.js – 12.12.2026 (Wunsch Markus): Zeichenfläche und alle Knöpfe ohne Scrollen sichtbar
   (wie bei „Dreiecke konstruieren“). Für Seiten mit einer großen Zeichenfläche (Winkel, Waage, Graphen):
   - Beim Wechsel auf „Üben“ (reiter.js) und beim Laden im Üben-Reiter springt die Seite zum Arbeitsbereich.
   - Ist der Arbeitsbereich höher als der Bildschirm, wird die Zeichenfläche (SVG/Canvas) so weit verkleinert, dass er passt
     (Seitenverhältnis bleibt gleich).
   Einbinden: <script src="/arbeitsbereich.js" data-draw="#id" data-start="#id" data-end="sel1, sel2"></script>
   data-start: oberstes Element des Arbeitsbereichs (sonst die Zeichenfläche), data-end: unterste Elemente (sonst die Zeile mit der Zeichenfläche). */
(function(){
  var me = document.currentScript; if(!me) return;
  var cfg = { draw: me.getAttribute("data-draw"), start: me.getAttribute("data-start"), end: me.getAttribute("data-end") };
  var vis = function(e){ return !!e && e.getClientRects().length > 0; };
  function drawEl(){ var L = document.querySelectorAll(cfg.draw); for(var i = 0; i < L.length; i++) if(vis(L[i])) return L[i]; return null; }
  function rowOf(d){ var e = d; for(var i = 0; i < 6 && e.parentElement; i++){ e = e.parentElement; if(e.getBoundingClientRect().width > d.getBoundingClientRect().width * 1.6) return e; } return d.parentElement || d; }
  function teile(){
    var d = drawEl(); if(!d) return null;
    var karte = d.closest(".karte") || d.parentElement;
    var s = cfg.start === "@karte" ? karte : cfg.start ? document.querySelector(cfg.start) : null; if(!vis(s)) s = d;
    var ends = []; if(cfg.end === "@karte") ends.push(karte); else if(cfg.end) document.querySelectorAll(cfg.end).forEach(function(e){ if(vis(e)) ends.push(e); });
    if(!ends.length) ends.push(rowOf(d));
    return { d: d, s: s, ends: ends };
  }
  function obenFrei(){ return window.innerWidth <= 600 ? 50 : 0; }
  function vh(){ return window.visualViewport ? window.visualViewport.height : window.innerHeight; }
  function passe(){
    var t = teile(); if(!t) return;
    var d = t.d;
    d.style.maxHeight = "";
    var top = t.s.getBoundingClientRect().top, bot = 0;
    t.ends.forEach(function(e){ bot = Math.max(bot, e.getBoundingClientRect().bottom); });
    var dh = d.getBoundingClientRect().height, zuviel = (bot - top) - (vh() - 16 - obenFrei());
    if(zuviel > 4){
      var h = Math.max(180, Math.floor(dh - zuviel));
      d.style.maxHeight = h + "px";
      if(d.tagName === "CANVAS"){ d.style.width = "auto"; d.style.maxWidth = "100%"; d.style.marginInline = "auto"; d.style.display = "block"; }
      else { d.style.height = h + "px"; }
    } else if(d.tagName !== "CANVAS"){ d.style.height = ""; }
  }
  function hin(){ var t = teile(); if(!t) return; passe(); var y = t.s.getBoundingClientRect().top + window.scrollY - 8 - obenFrei(); window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); }
  var tm = 0;
  window.addEventListener("resize", function(){ clearTimeout(tm); tm = setTimeout(passe, 150); });
  new MutationObserver(function(){ if(!document.documentElement.classList.contains("msr-e")) setTimeout(hin, 80); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  function start(){ setTimeout(passe, 400); setTimeout(passe, 1500); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
