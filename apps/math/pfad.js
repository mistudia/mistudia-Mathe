// ============================================================
// pfad.js – 22.12.2026 (Wunsch Markus): einheitliche Pfad-Leiste „‹ · Mathe › Klasse 7 › Brüche › Üben“
// in Mathe und Physik (geladen von home-button.js). Der Knopf ‹ geht genau eine Ebene höher:
//   Üben → Erklärung derselben Kachel → Klassen-/Themenseite, von der man kam → Startseite.
// Die Klassen-/Themenseite merkt sich beim Klick auf eine Kachel (sessionStorage msPfadVon), woher man kommt.
// Steht im Fluss oben auf der Seite (neben Haus und Mond), nicht fest – verdeckt also nichts.
// ============================================================
(function(){
  if(window.MS_EMBED || window.MS_PFAD) return;
  window.MS_PFAD = true;
  var L = window.MS_MATH_LANG || "de";
  var path = location.pathname.replace(/index\.html$/, "");
  var physik = /^physics\./.test(location.hostname) || /^\/physik\//.test(path) || /Physi[kc]/.test((document.title.split("–")[0] || ""));
  if(/^\/((en|es|zh|fr|ru|ar|ja|pt|it)\/?)?$/.test(path)) return;   // Startseite (auch /en/ …)

  var ROOT = physik
    ? { de: "Physik", en: "Physics", es: "Física", zh: "物理", fr: "Physique", ru: "Физика", ar: "الفيزياء", ja: "物理", pt: "Física", it: "Fisica" }
    : { de: "Mathe", en: "Math", es: "Mates", zh: "数学", fr: "Maths", ru: "Математика", ar: "الرياضيات", ja: "算数・数学", pt: "Matemática", it: "Matematica" };
  var UEBEN = { de: "Üben", en: "Practice", es: "Practicar", zh: "练习", fr: "S'entraîner", ru: "Тренировка", ar: "تدريب", ja: "練習", pt: "Praticar", it: "Esercitati" };
  var ZURUECK = { de: "Eine Ebene zurück", en: "Up one level", es: "Subir un nivel", zh: "返回上一级", fr: "Remonter d'un niveau", ru: "На уровень выше", ar: "رجوع مستوى واحد", ja: "1つ上へ", pt: "Voltar um nível", it: "Su di un livello" };
  var PFAD = { de: "Pfad", en: "Breadcrumb", es: "Ruta", zh: "路径", fr: "Fil d'Ariane", ru: "Путь", ar: "المسار", ja: "現在地", pt: "Caminho", it: "Percorso" };
  function tx(o){ return o[L] || o.en; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function h1(){ var h = document.querySelector("main h1, h1"); return h ? h.textContent.replace(/\s+/g, " ").trim() : ""; }
  function titel(){
    var t = document.title || "", i = t.indexOf("–");
    var n = (i >= 0 ? t.slice(i + 1) : t).trim();
    return n || h1();
  }
  var homeHref = "/" + (window.MS_URL_LANG ? "?lang=" + window.MS_URL_LANG : "");
  var istListe = /\/(klasse|thema)\//.test(path);

  // Klassen-/Themenseite: beim Klick auf eine Kachel merken, woher man kommt
  if(istListe) document.addEventListener("click", function(e){
    var a = e.target && e.target.closest && e.target.closest("a[href]"); if(!a) return;
    try {
      var u = new URL(a.href, location.href); if(u.origin !== location.origin) return;
      sessionStorage.setItem("msPfadVon", JSON.stringify({ ziel: u.pathname.replace(/index\.html$/, ""), href: location.pathname + location.search, label: h1() }));
    } catch(err){}
  }, true);
  var mitte = null;
  try { var v = JSON.parse(sessionStorage.getItem("msPfadVon") || "null"); if(v && v.ziel === path && v.label) mitte = v; } catch(err){}

  function uebenAn(){ var b = document.querySelector('[data-zr="ueben"]'); return !!(b && (b.getAttribute("aria-selected") === "true" || b.classList.contains("an") || b.classList.contains("aktiv"))); }
  function zurErklaerung(){ var b = document.querySelector('[data-zr="erkl"]'); if(b) b.click(); }

  var nav = document.createElement("nav");
  nav.className = "ms-pfad"; nav.setAttribute("aria-label", tx(PFAD)); nav.dir = L === "ar" ? "rtl" : "ltr";
  var stand = "";
  function zeichne(){
    var sub = uebenAn(), name = istListe ? h1() : titel();
    var key = [sub, name, L].join("|"); if(key === stand) return; stand = key;
    var teile = ['<a class="ms-pfad-root" href="' + esc(homeHref) + '">' + esc(tx(ROOT)) + '</a>'];
    if(mitte) teile.push('<a href="' + esc(mitte.href) + '">' + esc(mitte.label) + '</a>');
    if(sub){ teile.push('<button type="button" class="ms-pfad-link" data-pfad="erkl">' + esc(name) + '</button>'); teile.push('<span aria-current="page">' + esc(tx(UEBEN)) + '</span>'); }
    else teile.push('<span aria-current="page">' + esc(name) + '</span>');
    nav.innerHTML = '<button type="button" class="ms-pfad-zurueck" title="' + esc(tx(ZURUECK)) + '" aria-label="' + esc(tx(ZURUECK)) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 5 8 12l7 7"/></svg></button>' +
      '<ol>' + teile.map(function(t){ return "<li>" + t + "</li>"; }).join("") + '</ol>';
  }
  nav.addEventListener("click", function(e){
    var z = e.target.closest && e.target.closest(".ms-pfad-zurueck");
    if(z){ if(uebenAn()) zurErklaerung(); else location.href = mitte ? mitte.href : homeHref; return; }
    if(e.target.closest && e.target.closest('[data-pfad="erkl"]')) zurErklaerung();
  });
  function setzen(){
    if(!document.body) return;
    zeichne();
    if(!nav.parentNode) document.body.insertBefore(nav, document.body.firstChild);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", setzen); else setzen();
  // Titel/Reiter ändern sich (Sprache, „Erklärung | Üben“) → Leiste nachziehen
  setInterval(zeichne, 700);
  window.MS_PFAD_ZEICHNE = function(){ stand = ""; zeichne(); };
})();
