// ============================================================
// browser-zoom-tipp.js – 17.12.2026 (Wunsch Markus): Ist der BROWSER gezoomt (Strg/⌘ + − bzw. +), wirkt alles zu klein oder zu groß –
// auch die Zoom-Leiste rechts, die nur die SEITE zoomt. Dann erscheint unten ein Hinweis, wie man mit Strg/⌘ + 0 zurückkommt,
// und dass Browser- und Seitenzoom zwei verschiedene Dinge sind. Gleiche Datei in miStudia Mathe, Physik und vocabBoss.
// Erkennung (nur Computer mit Maus): outerWidth : innerWidth. Kleiner als 0,85 geht nur mit Browser-Zoom unter 100 %;
// größer als 1,18 nur zusammen mit einem ungewöhnlichen devicePixelRatio (sonst könnte es eine Seitenleiste sein).
// „Verstanden“ blendet den Hinweis für diese Zoomstufe in dieser Sitzung aus.
// ============================================================
(function(){
  if(window.MS_BZT) return; window.MS_BZT = true;
  var TX = {
    de: ["Dein Browser ist auf etwa {z} % gezoomt – deshalb wirkt alles {g}, auch die Zoom-Leiste rechts.", "Normalgröße: {k} drücken.", "Gut zu wissen: Der Browser-Zoom (Tastatur, Browsermenü) und die Zoom-Leiste der Seite sind zwei verschiedene Dinge. „100 %“ in der Leiste heißt nur: Die Seite selbst ist nicht vergrößert.", "Verstanden", "klein", "groß"],
    en: ["Your browser is zoomed to about {z} % – that's why everything looks {g}, including the zoom bar on the right.", "Normal size: press {k}.", "Good to know: browser zoom (keyboard, browser menu) and the page's zoom bar are two different things. “100 %” in the bar only means the page itself is not enlarged.", "Got it", "small", "big"],
    es: ["Tu navegador tiene un zoom de aprox. {z} %; por eso todo se ve {g}, también la barra de zoom de la derecha.", "Tamaño normal: pulsa {k}.", "Bueno saberlo: el zoom del navegador (teclado, menú) y la barra de zoom de la página son cosas distintas. «100 %» en la barra solo significa que la página no está ampliada.", "Entendido", "pequeño", "grande"],
    zh: ["你的浏览器缩放约为 {z} %——所以所有内容（包括右侧的缩放条）看起来都{g}。", "恢复正常大小：按 {k}。", "小提示：浏览器缩放（键盘、浏览器菜单）和页面的缩放条是两回事。缩放条上的“100 %”只表示页面本身没有放大。", "知道了", "很小", "很大"],
    fr: ["Ton navigateur est zoomé à environ {z} % – c’est pourquoi tout paraît {g}, y compris la barre de zoom à droite.", "Taille normale : appuie sur {k}.", "Bon à savoir : le zoom du navigateur (clavier, menu) et la barre de zoom de la page sont deux choses différentes. « 100 % » dans la barre veut seulement dire que la page elle-même n’est pas agrandie.", "Compris", "petit", "grand"],
    ru: ["Масштаб браузера – около {z} %, поэтому всё выглядит {g}, и панель масштаба справа тоже.", "Обычный размер: нажми {k}.", "Полезно знать: масштаб браузера (клавиатура, меню) и панель масштаба страницы – разные вещи. «100 %» на панели значит лишь, что сама страница не увеличена.", "Понятно", "мелким", "крупным"],
    ar: ["المتصفح مكبَّر/مصغَّر إلى نحو {z} % – لذلك يبدو كل شيء {g}، بما في ذلك شريط التكبير على اليمين.", "الحجم العادي: اضغط {k}.", "معلومة مفيدة: تكبير المتصفح (لوحة المفاتيح، القائمة) وشريط تكبير الصفحة شيئان مختلفان. «100 %» في الشريط تعني فقط أن الصفحة نفسها غير مكبَّرة.", "فهمت", "صغيرًا", "كبيرًا"],
    ja: ["ブラウザの表示倍率が約 {z} % になっています。そのため、右のズームバーも含めて全体が{g}見えます。", "元の大きさ：{k} を押します。", "知っておくと便利：ブラウザのズーム（キーボード・メニュー）と、ページのズームバーは別のものです。バーの「100 %」は、ページ自体を拡大していないという意味だけです。", "わかった", "小さく", "大きく"],
    pt: ["O seu navegador está com zoom de cerca de {z} % – por isso tudo parece {g}, inclusive a barra de zoom à direita.", "Tamanho normal: pressione {k}.", "Bom saber: o zoom do navegador (teclado, menu) e a barra de zoom da página são coisas diferentes. “100 %” na barra só quer dizer que a própria página não está ampliada.", "Entendi", "pequeno", "grande"],
    it: ["Il browser è zoomato a circa {z} % – per questo tutto sembra {g}, anche la barra dello zoom a destra.", "Dimensione normale: premi {k}.", "Buono a sapersi: lo zoom del browser (tastiera, menu) e la barra dello zoom della pagina sono due cose diverse. «100 %» nella barra significa solo che la pagina stessa non è ingrandita.", "Capito", "piccolo", "grande"]
  };
  function sprache(){
    var l = (typeof uiLang !== "undefined" && uiLang) || "";
    try { if(!l && window.MS_CORE) l = MS_CORE.sprache(TX); } catch(e){}
    if(!l){ try { l = new URLSearchParams(location.search).get("lang") || localStorage.getItem("msMathLang") || localStorage.getItem("uiLanguage") || document.documentElement.lang || "de"; } catch(e){ l = "de"; } }
    l = String(l).slice(0, 2); return TX[l] ? l : "en";
  }
  var STD = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 4];
  function stufe(){
    try {
      if(!window.matchMedia || !matchMedia("(pointer:fine)").matches || matchMedia("(pointer:coarse)").matches) return 0;
      if(window.visualViewport && Math.abs(visualViewport.scale - 1) > 0.02) return 0;   // Pinch-Zoom ist etwas anderes
      var r = window.innerWidth / window.outerWidth; if(!isFinite(r) || r <= 0 || window.outerWidth < 300) return 0;
      var zr = 100 / r, Z = [25, 33, 50, 67, 75, 80, 90, 110, 125, 150, 175, 200, 250, 300, 400, 500], z = Z.reduce(function(a, b){ return Math.abs(b - zr) < Math.abs(a - zr) ? b : a; }), dpr = window.devicePixelRatio || 1;
      if(r > 1.17) return z;                                                       // innen breiter als das Fenster → Browser zoomt heraus
      if(r < 0.85 && !STD.some(function(s){ return Math.abs(dpr - s) < 0.02; })) return z;   // hineingezoomt (nicht nur eine Seitenleiste)
    } catch(e){}
    return 0;
  }
  var box = null;
  function zeige(){
    var z = stufe(), weg = false;
    try { weg = sessionStorage.getItem("msBztWeg") === String(z); } catch(e){}
    if(!z || weg){ if(box){ box.remove(); box = null; } return; }
    var l = sprache(), T = TX[l], mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), k = mac ? "⌘ + 0" : "Strg + 0";
    if(l !== "de") k = mac ? "⌘ + 0" : "Ctrl + 0";
    if(!box){
      var css = document.createElement("style");
      css.textContent = ".ms-bzt{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;max-width:min(560px,calc(100vw - 24px));background:#fff8e1;color:#3b2a06;border:2px solid #f59e0b;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25);padding:12px 14px;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}" +
        ".ms-bzt p{margin:0 0 6px}.ms-bzt b{font-weight:800}.ms-bzt kbd{display:inline-block;border:1px solid #b0b0b8;border-bottom-width:2px;border-radius:5px;padding:0 6px;background:#fff;color:#1a2233;font:700 14px system-ui,sans-serif}" +
        ".ms-bzt small{display:block;color:#5c4a1a;font-size:13px}.ms-bzt button{margin-top:8px;font:700 15px system-ui,sans-serif;padding:7px 16px;border-radius:999px;border:0;background:#b45309;color:#fff;cursor:pointer}" +
        "html.ms-nacht .ms-bzt,html.wl-night .ms-bzt,html.night .ms-bzt,body.night .ms-bzt{background:#2a2412;color:#fde68a;border-color:#f59e0b}html.ms-nacht .ms-bzt small,html.wl-night .ms-bzt small,body.night .ms-bzt small{color:#f8e7b9}" +
        "@media print{.ms-bzt{display:none!important}}";
      document.head.appendChild(css);
      box = document.createElement("div"); box.className = "ms-bzt"; box.setAttribute("role", "status"); document.documentElement.appendChild(box);   // außerhalb von body → Seitenzoom (zoom am body) wirkt nicht mit
    }
    box.dir = l === "ar" ? "rtl" : "ltr";
    var gross = z > 100;
    box.style.zoom = String(100 / z);   // Hinweis selbst in normaler Größe zeigen
    box.innerHTML = "<p><b>" + T[0].replace("{z}", z).replace("{g}", T[gross ? 5 : 4]) + "</b></p><p>" + T[1].replace("{k}", "<kbd>" + k.split(" + ").join("</kbd> + <kbd>") + "</kbd>") + "</p><small>" + T[2] + "</small><button type=\"button\">" + T[3] + "</button>";
    box.querySelector("button").onclick = function(){ try { sessionStorage.setItem("msBztWeg", String(z)); } catch(e){} box.remove(); box = null; };
  }
  var tm = 0;
  function spaeter(){ clearTimeout(tm); tm = setTimeout(zeige, 400); }
  window.addEventListener("resize", spaeter);
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", spaeter); else spaeter();
  window.MS_BZT_PRUEFEN = zeige;
})();
