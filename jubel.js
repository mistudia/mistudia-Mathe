// ============================================================
// jubel.js – 05.12.2026 (Wunsch Markus): Konfetti-Elefant für „alles richtig“
// Wie jubelChoreo() im Konjugationstrainer, aber als eigene Datei für alle Seiten:
// Deklinationstrainer (ganze Tabelle richtig), Matrix-Jagd (ganze Matrix geschafft),
// Mathe-App. Aufruf: window.vbJubel({ ms: 3500, img: "/assets/jubelelefant-s.webp" }).
// Respektiert prefers-reduced-motion (dann nur der Elefant, kein Konfetti).
// Stand 07.12.2026 (Zoom-Korrektur). Dieselbe Datei liegt auch im Mathe-Repo (/jubel.js) – bei Änderungen beide pflegen.
// ============================================================
(function(){
  if(window.vbJubel) return;
  var busy = false;
  function css(){
    if(document.getElementById("vbJubelCss")) return;
    var s = document.createElement("style"); s.id = "vbJubelCss";
    s.textContent = ".vb-jubel{position:fixed;right:22px;bottom:18px;width:170px;height:auto;z-index:2147483200;pointer-events:none;animation:vbJubelIn .6s cubic-bezier(.2,.8,.3,1.3)}" +
      "[dir=rtl] .vb-jubel{right:auto;left:22px;transform:scaleX(-1)}" +
      ".vb-jubel.out{animation:vbJubelOut .4s ease-in forwards}" +
      ".vb-konf{position:fixed;width:9px;height:9px;border-radius:50%;z-index:2147483201;pointer-events:none}" +
      "@keyframes vbJubelIn{0%{transform:translateY(60px) scale(.4);opacity:0}60%{transform:translateY(-12px) scale(1.06);opacity:1}100%{transform:none}}" +
      "@keyframes vbJubelOut{to{transform:translateY(40px) scale(.7);opacity:0}}" +
      "@media (max-width:520px){.vb-jubel{width:120px;right:10px;bottom:10px}}";
    (document.head || document.documentElement).appendChild(s);
  }
  // 06.12.2026: Konfetti kommt aus der Rüsselspitze (Bild 240×240: Spitze bei ca. 29 % / 31 %) und fliegt nach oben/außen.
  // Position erst nach der Einflug-Animation messen (vorher ist das Bild verschoben und verkleinert).
  // 07.12.2026: Elefant + Konfetti hängen an <html> statt <body> – vb-zoom.js setzt body.style.zoom (z. B. 120 %),
  // dann landeten die Konfetti-Koordinaten um den Zoomfaktor verschoben rechts unten außerhalb des Bildes.
  // Zusätzlich wird ein evtl. vorhandener Zoom am Elternelement herausgerechnet (currentCSSZoom).
  function host(){ return document.documentElement; }
  function burst(img){
    var r = img.getBoundingClientRect(); if(!r.width) return;
    var rtl = !!img.closest("[dir=rtl]") || document.documentElement.dir === "rtl";
    var x0 = rtl ? r.right - r.width * 0.29 : r.left + r.width * 0.29, y0 = r.top + r.height * 0.31;
    for(var i = 0; i < 30; i++){
      var k = document.createElement("div"); k.className = "vb-konf";
      k.style.left = (x0 - 4) + "px"; k.style.top = (y0 - 4) + "px";
      k.style.background = "hsl(" + Math.floor(Math.random() * 360) + ",95%,55%)";
      if(Math.random() < 0.4){ k.style.borderRadius = "2px"; k.style.width = "6px"; k.style.height = "12px"; }
      host().appendChild(k);
      var z = k.currentCSSZoom || 1; if(z !== 1){ k.style.left = ((x0 - 4) / z) + "px"; k.style.top = ((y0 - 4) / z) + "px"; }
      var dx = (rtl ? 1 : -1) * (50 + Math.random() * 190), up = 40 + Math.random() * 110, rot = Math.random() * 540;
      try { k.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: "translate(" + (dx * 0.35) + "px," + (-up) + "px) rotate(" + (rot / 3) + "deg)", opacity: 1, offset: 0.3, easing: "ease-in" },
        { transform: "translate(" + dx + "px," + (-up + 170 + Math.random() * 110) + "px) rotate(" + rot + "deg)", opacity: 0 }],
        { duration: 1200 + Math.random() * 400, easing: "linear", fill: "forwards" }); } catch(e){}
      (function(n){ setTimeout(function(){ if(n.parentNode) n.parentNode.removeChild(n); }, 2000); })(k);
    }
  }
  window.vbJubel = function(o){
    o = o || {};
    if(busy) return; busy = true;
    css();
    var img = document.createElement("img");
    img.className = "vb-jubel"; img.alt = ""; img.setAttribute("aria-hidden", "true");
    img.src = o.img || "/assets/jubelelefant-s.webp";
    host().appendChild(img);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var iv = 0;
    if(!reduce) setTimeout(function(){ burst(img); iv = setInterval(function(){ burst(img); }, 340); }, 650);
    setTimeout(function(){
      clearInterval(iv); img.classList.add("out");
      setTimeout(function(){ if(img.parentNode) img.parentNode.removeChild(img); busy = false; }, 420);
    }, o.ms || 3500);
  };
})();
