// ============================================================
// /core/nacht-faerben.js – Nachtmodus für Seiten mit fest eingetragenen Farben (14.12.2026)
// Wird von /core/ms-core.js nur geladen, wenn der Nachtmodus an ist.
//  1. Helle, blasse Flächen (weiß, hellgrau, Pastell) werden dunkel – der Farbton bleibt erhalten.
//     Kräftige Flächen (Knöpfe, Symbole, Markierungen) bleiben, wie sie sind.
//  2. Danach wird jede Schrift so weit aufgehellt, bis sie auf ihrem Hintergrund
//     mindestens 4,5 : 1 Kontrast hat (Farbton bleibt erhalten).
//  3. Zeichenflächen (canvas), Bilder und SVG-Inhalte bleiben unverändert („Papier“).
//     data-ms-nacht-aus: Bereich zeichnet sich nachts selbst (z. B. Mathe-Waage) – kein Papier, keine Umfärbung.
// Alles wird mit data-ms-n gemerkt und beim Ausschalten zurückgesetzt. Neue Inhalte
// (z. B. nächste Aufgabe) färbt ein MutationObserver nach.
// ============================================================
(function(){
  if (window.MS_NACHT_FAERBEN) return;
  var FLAECHE = [22, 36, 63];      // --ms-surface #16243F
  var SEITE = [14, 26, 48];        // --ms-bg #0E1A30

  function rgb(s){ var m = /rgba?\(([^)]+)\)/.exec(s || ""); if (!m) return null; var p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  function lum(c){ function f(v){ v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function kontrast(a, b){ var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function hsl(c){ var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0;
    if (mx !== mn) { var d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h, s, l]; }
  function ausHsl(h, s, l){ function k(p, q, t){ if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1/6) return p + (q - p) * 6 * t; if (t < 1/2) return q; if (t < 2/3) return p + (q - p) * (2/3 - t) * 6; return p; }
    if (!s) { var v = Math.round(l * 255); return [v, v, v]; }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return [Math.round(k(p, q, h + 1/3) * 255), Math.round(k(p, q, h) * 255), Math.round(k(p, q, h - 1/3) * 255)]; }
  function css(c){ return "rgb(" + c[0] + ", " + c[1] + ", " + c[2] + ")"; }
  function mische(o, u){ var a = o[3]; return [o[0] * a + u[0] * (1 - a), o[1] * a + u[1] * (1 - a), o[2] * a + u[2] * (1 - a)]; }

  var AUS = "svg, canvas, img, video, .ms-nacht-btn, .ms-home-btn, [data-ms-nacht-aus], [data-ms-papier]";
  function merke(el, eig){ var alt = el.getAttribute("data-ms-n") || "";
    if ((";" + alt).indexOf(";" + eig + "=") < 0) el.setAttribute("data-ms-n", alt + eig + "=" + (el.style.getPropertyValue(eig) || "") + "|" + (el.style.getPropertyPriority(eig) || "") + ";"); }

  // Fläche abdunkeln: hell + blass → dunkle Fläche mit leichtem Farbton der Vorlage
  function flaeche(el, cs){
    if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
    var b = rgb(cs.backgroundColor); if (!b || b[3] < 0.05) return null;
    var h = hsl(b), L = lum(b);
    if (L < 0.55) return null;                         // schon dunkel oder kräftig
    if (h[1] > 0.75 && h[2] < 0.75) return null;       // kräftige Farbe (Knopf, Symbol)
    var neu = h[1] < 0.12 || h[2] > 0.95 ? FLAECHE.slice() : ausHsl(h[0], Math.min(h[1], 0.45), 0.17);
    merke(el, "background-color"); el.style.setProperty("background-color", css(neu.concat()), "important");
    return neu;
  }
  function hintergrund(el){
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var c = rgb(getComputedStyle(e).backgroundColor); if (c && c[3] >= 0.5) return c[3] < 1 ? mische(c, SEITE) : c;
    }
    return SEITE;
  }
  function schrift(el, cs){
    var f = rgb(cs.color); if (!f) return;
    var b = hintergrund(el); if (kontrast(f, b) >= 4.5) return;
    if (lum(b) > 0.5) return;                          // heller Hintergrund (kräftige Fläche) – Schrift nicht anfassen
    var h = hsl(f); if (h[2] >= 0.95) return;          // schon (fast) weiß – heller geht nicht, nie abdunkeln
    var l = Math.max(h[2], 0.55), neu = ausHsl(h[0], h[1], l);
    for (var i = 0; i < 12 && kontrast(neu, b) < 4.5; i++) { l = Math.min(Math.max(0.96, h[2]), l + 0.04); neu = ausHsl(h[0], Math.min(h[1], 0.9), l); }
    merke(el, "color"); el.style.setProperty("color", css(neu), "important");
  }
  // Zeichenflächen (canvas, große SVG-Grafiken wie Funktionsgraphen oder das Konstruktionsblatt) sind für
  // weißes Papier gezeichnet. Im Nachtmodus bleiben sie deshalb hell: Die Fläche – bzw. ihr Rahmen, wenn er
  // kaum größer ist – bekommt weißen Grund und data-ms-papier; alles darin behält seine Tagfarben.
  function papier(wurzel){
    if (wurzel.nodeType !== 1) return;
    var cs = /^(CANVAS|svg)$/i.test(wurzel.tagName) ? [wurzel] : [].slice.call(wurzel.querySelectorAll("canvas, svg"));
    cs.forEach(function(c){
      if (c.closest("[data-ms-papier], [data-ms-nacht-aus], .ms-nacht-btn, .ms-home-btn") || (c.parentElement && c.parentElement.closest("svg"))) return;
      var r = c.getBoundingClientRect(); if (r.width < 150 || r.height < 120) return;
      var ziel = c, p = c.parentElement;
      if (p && p !== document.body && !p.classList.contains("app")) { var q = p.getBoundingClientRect(); if (q.width * q.height <= r.width * r.height * 1.3) ziel = p; }
      var b = rgb(getComputedStyle(ziel).backgroundColor);
      if (ziel === c && b && b[3] > 0.05 && lum(b) < 0.5) return;   // bewusst dunkel gestaltete Fläche
      merke(ziel, "background-color"); ziel.style.setProperty("background-color", "#ffffff", "important");
      ziel.setAttribute("data-ms-papier", "");
    });
  }
  // Übergänge (transition) während des Färbens aus: sonst misst getComputedStyle Zwischenwerte
  // (z. B. noch durchsichtiger Knopf, der gerade hell einblendet).
  var stopp = document.createElement("style");
  stopp.textContent = "html.ms-nacht-faerbt *, html.ms-nacht-faerbt *::before, html.ms-nacht-faerbt *::after { transition: none !important; }";
  (document.head || document.documentElement).appendChild(stopp);
  var stoppTimer = null;
  function ohneUebergang(){ var h = document.documentElement; h.classList.add("ms-nacht-faerbt"); void h.offsetWidth;
    clearTimeout(stoppTimer); stoppTimer = setTimeout(function(){ h.classList.remove("ms-nacht-faerbt"); }, 50); }
  function faerben(wurzel){
    if (!document.documentElement.classList.contains("ms-nacht")) return;
    ohneUebergang();
    papier(wurzel);
    var liste = wurzel.nodeType === 1 ? [wurzel].concat([].slice.call(wurzel.querySelectorAll("*"))) : [];
    var mitText = [];
    for (var i = 0; i < liste.length; i++) {
      var el = liste[i]; if (el.closest && el.closest(AUS)) continue;
      if (el === document.body || el === document.documentElement) continue;
      flaeche(el, getComputedStyle(el));
      for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) { mitText.push(el); break; }
      if (/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)) mitText.push(el);
    }
    for (var j = 0; j < mitText.length; j++) schrift(mitText[j], getComputedStyle(mitText[j]));
  }
  function zuruecksetzen(){
    [].forEach.call(document.querySelectorAll("[data-ms-n]"), function(el){
      el.getAttribute("data-ms-n").split(";").forEach(function(t){ if (!t) return; var i = t.indexOf("="), eig = t.slice(0, i), w = t.slice(i + 1).split("|");
        if (w[0]) el.style.setProperty(eig, w[0], w[1] || ""); else el.style.removeProperty(eig); });
      el.removeAttribute("data-ms-n"); el.removeAttribute("data-ms-papier");
      if (el.getAttribute("style") === "") el.removeAttribute("style");
    });
  }
  var offen = [], geplant = false, neuTimer = null;
  // Kommt später ein Stylesheet dazu (viele Seiten fügen Knopf- oder Leistenstile erst nach dem Laden ein),
  // stimmen die gemessenen Farben nicht mehr: dann die ganze Seite kurz darauf neu einfärben.
  function allesNeu(){ clearTimeout(neuTimer); neuTimer = setTimeout(function(){ if (!document.documentElement.classList.contains("ms-nacht")) return; mo.disconnect(); zuruecksetzen(); faerben(document.body); beobachten(); }, 60); }
  function istStil(n){ return n.nodeType === 1 && n !== stopp && (n.tagName === "STYLE" || (n.tagName === "LINK" && /stylesheet/i.test(n.rel))); }
  var moKopf = new MutationObserver(function(liste){ if (liste.some(function(m){ return [].some.call(m.addedNodes, istStil); })) allesNeu(); });
  var mo = new MutationObserver(function(liste){
    liste.forEach(function(m){ if (m.type === "childList") m.addedNodes.forEach(function(n){ if (istStil(n)) allesNeu(); else if (n.nodeType === 1) offen.push(n); }); else if (m.target.nodeType === 1) offen.push(m.target); });
    if (!geplant && offen.length) { geplant = true; requestAnimationFrame(function(){ geplant = false; var o = offen; offen = []; mo.disconnect(); o.forEach(function(n){ if (n.isConnected) faerben(n); }); beobachten(); }); }
  });
  function beobachten(){ if (document.body) mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open"] }); }
  function start(){ zuruecksetzen(); if (document.documentElement.classList.contains("ms-nacht")) { faerben(document.body); beobachten(); moKopf.observe(document.head, { childList: true }); } else { mo.disconnect(); moKopf.disconnect(); } }
  window.MS_NACHT_FAERBEN = { faerben: faerben, zuruecksetzen: zuruecksetzen, start: start };
  document.addEventListener("ms-nacht", start);
  // Nachgeladene Stylesheets (<link>) ändern Farben ohne DOM-Änderung: nach jedem fertigen Laden neu einfärben.
  document.addEventListener("load", function(e){ if (istStil(e.target)) allesNeu(); }, true);
  window.addEventListener("load", allesNeu);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
