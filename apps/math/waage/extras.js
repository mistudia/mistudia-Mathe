// ============================================================
// waage/extras.js – 🆕 09.12.2026 (Wunsch Markus)
//   • Klötze ziehen: ein Stück (x², x, 1, Ballon) von einem Teller wegziehen → es wird auf BEIDEN Seiten weggenommen
//     (wie „−x“ / „−1“ … auf beiden Seiten; Ballon wegnehmen = +1). Schritt zurück geht wie immer.
//   • Nachtmodus (Knopf ☾ oben rechts, gemerkt in localStorage msWaageNacht)
// ============================================================
(function(){
  "use strict";
  var cv = document.getElementById("canvas"); if(!cv) return;
  cv.style.touchAction = "none";

  // ---------- Ziehen ----------
  var drag = null, toastT = null;
  function pt(e){ var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; }
  function treffer(p){
    var best = null, bd = 1e9;
    (window.HIT || HIT).forEach(function(h){ var d = Math.hypot(h.x - p.x, h.y - p.y); if(d < Math.max(h.r, 20) && d < bd){ bd = d; best = h; } });
    return best;
  }
  cv.addEventListener("pointerdown", function(e){
    var p = pt(e), h = treffer(p); if(!h) return;
    drag = { h: h, x: p.x, y: p.y, x0: h.x, y0: h.y };
    try { cv.setPointerCapture(e.pointerId); } catch(x){}
    e.preventDefault(); redraw();
  });
  cv.addEventListener("pointermove", function(e){
    var p = pt(e);
    if(!drag){ cv.style.cursor = treffer(p) ? "grab" : ""; return; }
    drag.x = p.x; drag.y = p.y; cv.style.cursor = "grabbing"; redraw();
  });
  function ende(e, abbrechen){
    if(!drag) return;
    var d = Math.hypot(drag.x - drag.x0, drag.y - drag.y0), it = drag.h.item; drag = null;
    if(!abbrechen && d > 70) wegnehmen(it); else redraw();
  }
  cv.addEventListener("pointerup", function(e){ ende(e, false); });
  cv.addEventListener("pointercancel", function(e){ ende(e, true); });

  function wegnehmen(it){
    var k = it.type === "q" ? "q" : it.type === "x" ? "x" : "c";
    saveUndoState(); clearRawDisplay(); resetCleared = false;
    equation.left[k] = (equation.left[k] || 0) - it.amt;
    equation.right[k] = (equation.right[k] || 0) - it.amt;
    redraw();
    var info = document.querySelector(".info"); if(!info) return;
    var alt = info.dataset.alt || info.textContent; info.dataset.alt = alt;
    var was = (it.amt < 0 ? "+ " : "− ") + it.label.replace(/^-/, "");
    info.textContent = msW("dragDone", "Auf beiden Seiten gerechnet: {t}").replace("{t}", was);
    info.classList.add("infoHell");
    clearTimeout(toastT); toastT = setTimeout(function(){ info.textContent = info.dataset.alt; info.classList.remove("infoHell"); }, 3500);
  }
  // wird am Ende von redraw() aufgerufen (Transformation zurückgesetzt, Koordinaten = Leinwand-Pixel)
  window.zieheGeist = function(){
    if(!drag) return;
    var it = drag.h.item, x = drag.x, y = drag.y, s = 46;
    // 17.12.2026 (Wunsch Markus): Bereich zeigen – innerhalb des gestrichelten Kreises passiert beim Loslassen nichts, außerhalb wird weggenommen
    var weit0 = Math.hypot(drag.x - drag.x0, drag.y - drag.y0) > 70;
    ctx.save();
    ctx.beginPath(); ctx.arc(drag.x0, drag.y0, 70, 0, Math.PI * 2);
    ctx.fillStyle = weit0 ? "rgba(22,163,74,0.08)" : "rgba(100,116,139,0.12)"; ctx.fill();
    ctx.setLineDash([8, 6]); ctx.lineWidth = 2.5; ctx.strokeStyle = weit0 ? (istNacht() ? "#86efac" : "#16a34a") : (istNacht() ? "#94a3b8" : "#64748b"); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(drag.x0, drag.y0); ctx.lineTo(x, y); ctx.lineWidth = 2; ctx.strokeStyle = ctx.strokeStyle; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9;
    if(it.negative) drawBalloon(x, y, it.label, it.type, s * 1.2);
    else if(it.type === "q") drawSquareX(x, y, it.label, false, s * 1.12);
    else if(it.type === "x") drawBox(x, y, it.label, false, s);
    else drawBall(x, y, it.label, false, s * 0.46);
    ctx.globalAlpha = 1;
    var weit = Math.hypot(drag.x - drag.x0, drag.y - drag.y0) > 70;
    ctx.font = "bold 18px Arial"; ctx.textAlign = "center";
    ctx.fillStyle = weit ? (istNacht() ? "#86efac" : "#15803d") : (istNacht() ? "#e2e8f0" : "#334155");
    ctx.fillText(weit ? msW("dragLos", "Loslassen: auf beiden Seiten wegnehmen") : msW("dragHint", "Weiter wegziehen …"), Math.min(Math.max(x, 170), cv.width - 170), Math.max(24, y - 50));
    ctx.restore();
  };

  // ---------- Nachtmodus ----------
  var css = document.createElement("style");
  css.textContent =
    ".nachtKnopf{font:700 20px Arial,sans-serif;width:46px;height:46px;border-radius:50%;border:2px solid #b0b0b8;background:#ffffff;color:#1e293b;cursor:pointer;padding:0;line-height:1}" +
    ".rightHeader{display:flex;justify-content:flex-end;align-items:center}" +
    ".info.infoHell{color:#15803d;font-weight:700}" +
    "@media (max-width:700px){body{display:block!important}.app{margin:0 auto;max-width:100%}.rightHeader{justify-content:center}}" +
    "body.night{background:linear-gradient(#0b1220,#111a2e);color:#e2e8f0}" +
    "body.night .app{background:#0f172a;box-shadow:0 8px 20px rgba(0,0,0,.5)}" +
    "body.night h1,body.night .centerHeader h1{color:#9cc3ff}body.night .subtitle,body.night .info,body.night .commandBarHint{color:#cbd5e1}" +
    "body.night .info.infoHell{color:#86efac}" +
    "body.night input{background:#1e293b;color:#f1f5f9;border-color:#6b7080}" +
    "body.night .equationContainer,body.night .commandBar{background:#16213a;border-color:#6b7080}" +
    "body.night #equationView,body.night .equationLine,body.night .eqLeft,body.night .eqRight,body.night .eqEqual{color:#f1f5f9}" +
    "body.night canvas{background:linear-gradient(to bottom,#16213a,#0f1a30)}" +
    "body.night .historyPanel{background:#16213a;border-color:#6b7080;color:#e2e8f0}body.night .historyTitle{color:#9cc3ff}" +
    "body.night .historyStep{background:#1e293b;color:#f1f5f9;border-color:#475569}body.night .historyEq{color:#f1f5f9}" +
    "body.night .controlGroup{background:#16213a;border-color:#475569}" +
    "body.night #probeCard{background:#0f172a;color:#e2e8f0}body.night .probeRow{background:#16213a;color:#e2e8f0}body.night .probeRow.ok{background:#12301f}" +
    "body.night .probeLabel{color:#cbd5e1}body.night .xVal{background:#1e3a5f;color:#e0f2fe;border-color:#60a5fa}" +
    "body.night .wegTitel{color:#5eead4}body.night .wegTab td.o{color:#fdba74}body.night .wegTab tr.ende td{border-top-color:#6b7080}" +
    "body.night .glBar select{background:#1e293b;color:#f1f5f9;border-color:#6b7080}body.night .glBar a{color:#9cc3ff}" +
    "body.night #glSolved{background:#12301f;color:#86efac;border-color:#15803d}body.night #glText{background:#16213a;color:#e2e8f0;border-color:#6b7080}" +
    "body.night #wqPanel{background:#1f1a0e;border-color:#b45309;color:#f1f5f9}body.night #wqPanel h2{color:#fcd34d}" +
    "body.night .wq-s{background:#0f172a;border-color:#6b7080;color:#f1f5f9}body.night .wq-s.ok{background:#12301f;border-color:#15803d}" +
    "body.night .wq-s h3{color:#cbd5e1}body.night .wq-hin{color:#fcd34d}body.night .wq-ok{color:#86efac}" +
    "body.night .wq-m button{background:#0f172a;color:#fdba74;border-color:#d97706}body.night .wq-m button[aria-pressed=true]{background:#d97706;color:#1f1300}" +
    "body.night #wqPanel input.wq-in{background:#1e293b!important;color:#f1f5f9!important;border-color:#6b7080!important}" +
    "body.night .wq-msg.gut{color:#86efac}body.night .wq-msg.schlecht{color:#fca5a5}body.night .wq-fertig{color:#86efac}" +
    "body.night .wq-k .wq-h{background:#1e3a5f;color:#e0f2fe}body.night .wq-formel .wq-fl{color:#cbd5e1}" +
    "body.night .ms-zeichen{background:#1f2636;color:#e8ecf4;border-color:#5b6478}" +
    "body.night .nachtKnopf{background:#1e293b;color:#fcd34d;border-color:#6b7080}";
  document.head.appendChild(css);
  // 14.12.2026: Nachtmodus über den gemeinsamen Schalter (/core/ms-core.js, ☾ oben links). Der eigene Knopf nur noch ohne Kern.
  var rh = window.MS_CORE ? null : document.querySelector(".rightHeader");
  if(rh){
    rh.style.setProperty("display", "flex", "important");   // war in der Kachel ausgeblendet
    var b = document.createElement("button"); b.type = "button"; b.className = "nachtKnopf"; b.textContent = "☾";
    function titel(){ var t = msW("nacht", "Nachtmodus an/aus"); b.title = t; b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", document.body.classList.contains("night") ? "true" : "false"); }
    b.addEventListener("click", function(){
      var an = !document.body.classList.contains("night");
      document.body.classList.toggle("night", an);
      try { localStorage.setItem("msWaageNacht", an ? "1" : "0"); } catch(x){}
      titel(); redraw();
    });
    rh.appendChild(b); titel();
    var basis = window.MS_LANG && window.MS_LANG.apply;
    window.MS_LANG = window.MS_LANG || {};
    window.MS_LANG.apply = function(l){ if(basis) basis(l); titel(); };
  }
  if(window.MS_CORE){ document.addEventListener("ms-nacht", function(){ redraw(); }); if(document.body.classList.contains("night")) redraw(); }
  else try { if(localStorage.getItem("msWaageNacht") === "1"){ document.body.classList.add("night"); redraw(); } } catch(x){}
  // Breite geändert (Handy drehen, Fenster) → neu zeichnen (schmales/breites Layout)
  var rt = null, plan = function(){ clearTimeout(rt); rt = setTimeout(redraw, 120); };
  window.addEventListener("resize", plan);
  if(window.ResizeObserver && cv.parentElement){ var lw = 0; new ResizeObserver(function(e){ var w = Math.round(e[0].contentRect.width); if(w !== lw){ lw = w; plan(); } }).observe(cv.parentElement); }
  redraw();
})();
