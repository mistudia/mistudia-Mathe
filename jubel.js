// ============================================================
// jubel.js – 05.12.2026 (Wunsch Markus): Konfetti-Elefant für „alles richtig“
// Wie jubelChoreo() im Konjugationstrainer, aber als eigene Datei für alle Seiten:
// Deklinationstrainer (ganze Tabelle richtig), Matrix-Jagd (ganze Matrix geschafft),
// Mathe-App. Aufruf: window.vbJubel({ ms: 3500, img: "/assets/jubelelefant-s.webp" }).
// Respektiert prefers-reduced-motion (dann nur der Elefant, kein Konfetti).
// Dieselbe Datei liegt auch im Mathe-Repo (/jubel.js) – bei Änderungen beide pflegen.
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
  function burst(img){
    var r = img.getBoundingClientRect(), rtl = !!img.closest("[dir=rtl]") || document.documentElement.dir === "rtl";
    var x0 = rtl ? r.right - 20 : r.left + 20, y0 = r.top + r.height * 0.3;
    for(var i = 0; i < 34; i++){
      var k = document.createElement("div"); k.className = "vb-konf";
      k.style.left = x0 + "px"; k.style.top = y0 + "px";
      k.style.background = "hsl(" + Math.floor(Math.random() * 360) + ",95%,55%)";
      if(Math.random() < 0.4){ k.style.borderRadius = "2px"; k.style.width = "6px"; k.style.height = "12px"; }
      document.body.appendChild(k);
      var dx = (rtl ? 1 : -1) * (110 + Math.random() * 260), dy = Math.random() * 200 - 120;
      try { k.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: "translate(" + dx + "px," + (dy + 120) + "px) rotate(" + (Math.random() * 540) + "deg)", opacity: 0 }], { duration: 1200 + Math.random() * 600, easing: "cubic-bezier(.2,.6,.4,1)" }); } catch(e){}
      (function(n){ setTimeout(function(){ if(n.parentNode) n.parentNode.removeChild(n); }, 1900); })(k);
    }
  }
  window.vbJubel = function(o){
    o = o || {};
    if(busy) return; busy = true;
    css();
    var img = document.createElement("img");
    img.className = "vb-jubel"; img.alt = ""; img.setAttribute("aria-hidden", "true");
    img.src = o.img || "/assets/jubelelefant-s.webp";
    document.body.appendChild(img);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var iv = reduce ? 0 : setInterval(function(){ burst(img); }, 320);
    if(!reduce) setTimeout(function(){ burst(img); }, 250);
    setTimeout(function(){
      clearInterval(iv); img.classList.add("out");
      setTimeout(function(){ if(img.parentNode) img.parentNode.removeChild(img); busy = false; }, 420);
    }, o.ms || 3500);
  };
})();
