// ============================================================
// /sprache-url.js – eigene Adresse pro Sprache: …/kachel/?lang=en
// Läuft als ERSTES Skript im <head> (vor allen anderen), damit alle Teile der
// Kachel schon die richtige Sprache aus localStorage lesen.
//   • ?lang=xx → Sprache merken (msMathLang), <html lang/dir> setzen
//   • canonical = genau diese Adresse (mit ?lang, ohne sonstige Parameter)
//   • Titel und Beschreibung aus MS_SEO[xx] (steht davor im <!-- SEO -->-Block)
//   • window.MS_URL_LANG = Sprache aus der Adresse oder null (für Links)
// ============================================================
(function(){
  var L = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"], p = null;
  try { p = new URLSearchParams(location.search).get("lang"); } catch(e){}
  if(L.indexOf(p) < 0) p = null;
  window.MS_URL_LANG = p;
  if(p){
    try { localStorage.setItem("msMathLang", p); } catch(e){}
    document.documentElement.lang = p; document.documentElement.dir = p === "ar" ? "rtl" : "ltr";
    var M = window.MS_SEO;
    if(M && M[p]){
      document.title = M[p][0];
      var d = document.querySelector('meta[name="description"]'); if(d) d.setAttribute("content", M[p][1]);
      var ot = document.querySelector('meta[property="og:title"]'); if(ot) ot.setAttribute("content", M[p][0]);
      var od = document.querySelector('meta[property="og:description"]'); if(od) od.setAttribute("content", M[p][1]);
    }
  }
  // 🆕 01.12.2026 (Wunsch Markus): Link mit Aufgabe (?aufg=…, bereichslink.js) – Seite verdecken, bis die Aufgabe
  // eingesetzt ist (window.msLinkLoadDone), damit man nicht erst die Zufallsaufgabe sieht. Sicherheitsnetz 8 s.
  (function(){
    try {
      if(!new URLSearchParams(location.search).get("aufg")) return;
      var T = { de: "Aufgabe wird geöffnet …", en: "Opening the exercise …", es: "Abriendo el ejercicio …", zh: "正在打开题目……", fr: "Ouverture de l’exercice …", ru: "Открываем задание …", ar: "جارٍ فتح التمرين …", ja: "問題を開いています…", pt: "Abrindo o exercício …", it: "Apro l’esercizio …" };
      var l = window.MS_CORE ? MS_CORE.sprache(T) : p; if(!l){ try { l = localStorage.getItem("msMathLang"); } catch(e){} }
      if(L.indexOf(l) < 0) l = String(navigator.language || "de").slice(0, 2); if(L.indexOf(l) < 0) l = "de";
      var d = document.documentElement;
      d.classList.add("ms-link-loading"); d.setAttribute("data-msload", T[l]);
      var st = document.createElement("style");
      st.textContent = "html.ms-link-loading body{visibility:hidden}" +
        "html.ms-link-loading::before{content:'';position:fixed;inset:0;z-index:2147483646;background:#fff url(/img/mistudia-logo-learnbygame.png) center calc(50% - 50px)/min(280px,64vw) auto no-repeat}" +
        "html.ms-link-loading::after{content:attr(data-msload);position:fixed;inset-inline:0;top:calc(50% + 40px);z-index:2147483647;text-align:center;color:#1565c0;font:700 19px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif;animation:msLinkPulse 1.2s ease-in-out infinite}" +
        "@keyframes msLinkPulse{50%{opacity:.45}}@media (prefers-reduced-motion:reduce){html.ms-link-loading::after{animation:none}}";
      document.head.appendChild(st);
      window.msLinkLoadDone = function(){ d.classList.remove("ms-link-loading"); };
      setTimeout(window.msLinkLoadDone, 8000);
    } catch(e){}
  })();
  var c = document.createElement("link"); c.rel = "canonical"; c.href = location.origin + location.pathname + (p ? "?lang=" + p : "");
  document.head.appendChild(c);
  var ou = document.querySelector('meta[property="og:url"]'); if(ou) ou.setAttribute("content", c.href);
})();
