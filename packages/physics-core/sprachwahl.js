// packages/physics-core/sprachwahl.js → /physics-core/sprachwahl.js (15.12.2026)
// Flaggen-Leiste für die Physik-Kacheln: dieselben 10 Sprachen wie auf den Startseiten, etwas kleiner.
// Wird nach app.js geladen. Setzt sich unter die Zeile „.vorschau“ (sonst unter die Überschrift),
// merkt die Wahl unter „msMathLang“ (wie Mathe- und Physik-Startseite), schreibt ?lang=xx in die Adresse
// (andere Parameter wie tab/aufgabe bleiben) und ruft window.MS_LANG.apply(l) der Seite auf.
(function(){
  "use strict";
  if(document.querySelector(".langs")) return;   // Startseite hat ihre eigene Leiste
  var L = [["de", "Deutsch", "🇩🇪"], ["en", "English", "🇺🇸"], ["es", "Español", "🇪🇸"], ["zh", "中文", "🇨🇳"], ["fr", "Français", "🇫🇷"],
           ["ru", "Русский", "🇷🇺"], ["ar", "العربية", "🇸🇦"], ["ja", "日本語", "🇯🇵"], ["pt", "Português", "🇧🇷"], ["it", "Italiano", "🇮🇹"]];
  var st = document.createElement("style");
  st.textContent = ".langs.klein{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:2px 0 12px}" +
    ".langs.klein button{width:42px;height:34px;border-radius:9px;cursor:pointer;font-size:19px;line-height:1;color:#ffffff;background:#1E6FE8;border:0;box-shadow:0 2px 0 #0B1E3F;padding:0;" +
    "font-family:'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif}" +
    ".langs.klein button[aria-pressed=true]{outline:3px solid #F5A623;outline-offset:2px;background:#0B1E3F}" +
    ".langs.klein button:focus-visible{outline:3px solid #6d28d9;outline-offset:2px}" +
    // 17.12.2026: Übersichtsbild am Ende der Erklärung (figure.ph-ueb), Bildtext in der gewählten Sprache
    ".ph-ueb{margin:16px auto 4px;max-width:820px;border:2px solid #ddd6fe;border-radius:14px;overflow:hidden;background:#ffffff}.ph-ueb img{display:block;width:100%;height:auto}" +
    ".ph-ueb figcaption{padding:8px 12px;font-weight:700;font-size:15px;color:#4c1d95;background:#f7f4ff;border-top:1px solid #ddd6fe}" +
    "body.night .ph-ueb{border-color:#4c1d95}body.night .ph-ueb figcaption{background:#1e1536;color:#ddd6fe;border-top-color:#4c1d95}";
  document.head.appendChild(st);
  var box = document.createElement("div");
  box.className = "langs klein"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Sprache / Language");
  box.innerHTML = L.map(function(x){ return '<button type="button" data-l="' + x[0] + '" title="' + x[1] + '" lang="' + x[0] + '">' + x[2] + "</button>"; }).join("");
  var anker = document.querySelector(".vorschau") || document.querySelector("h1");
  if(!anker || !anker.parentNode) return;
  anker.parentNode.insertBefore(box, anker.nextSibling);
  function markieren(){ var l = document.documentElement.lang || "de"; box.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.l === l)); }); bildtext(l); }
  function bildtext(l){ document.querySelectorAll("figure.ph-ueb[data-t]").forEach(function(f){ var T; try { T = JSON.parse(f.dataset.t); } catch(e){ return; } var t = T[l] || T.de, c = f.querySelector("figcaption"), i = f.querySelector("img"); if(c) c.textContent = t; if(i) i.alt = t;
    // 17.12.2026: außer Deutsch die englische Fassung des Bildes (data-en)
    var en = f.dataset.en, a = f.querySelector("a"); if(!f.dataset.de && i) f.dataset.de = i.getAttribute("src"); var src = l !== "de" && en ? en : f.dataset.de;
    if(i && src && i.getAttribute("src") !== src){ i.setAttribute("src", src); if(a) a.setAttribute("href", src); } }); }
  box.addEventListener("click", function(e){
    var b = e.target.closest("button"); if(!b) return;
    var l = b.dataset.l;
    try { localStorage.setItem("msMathLang", l); } catch(x){}
    try { var q = new URLSearchParams(location.search); q.set("lang", l); history.replaceState(null, "", location.pathname + "?" + q.toString() + location.hash); } catch(x){}
    if(window.MS_LANG && MS_LANG.apply) MS_LANG.apply(l);
    markieren();
  });
  markieren();
  // Die Seite setzt <html lang> selbst (auch beim Wechsel über andere Wege) – Markierung folgt
  if(typeof MutationObserver !== "undefined") new MutationObserver(markieren).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
