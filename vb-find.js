// ============================================================
// vb-find.js – 10.12.2026 (Wunsch Markus): Lupe in der Zoomleiste = „Auf der Seite suchen“
// Kleine Suchleiste oben: Text eintippen, Treffer werden markiert, ▲ ▼ springt (Enter / Umschalt+Enter),
// Esc oder ✕ schließt. Durchsucht nur sichtbaren Text (auch in offenen Fenstern).
// Markiert über die CSS Custom Highlight API (ändert das DOM der Seite nicht); ältere Browser: window.find().
// Benutzt von jumpLinks.js (vocabBoss), vb-zoom.js (eigene Seiten) und der Mathe-App (gleiche Datei).
// window.vbFind.open(lang)  /  window.vbFind.close()
// ============================================================
(function(){
  if(window.vbFind) return;
  var T = {
    de: ["Auf der Seite suchen", "Suchen …", "Nichts gefunden", "{i} von {n}", "Vorheriger Treffer", "Nächster Treffer", "Schließen"],
    en: ["Find on page", "Search …", "No matches", "{i} of {n}", "Previous match", "Next match", "Close"],
    es: ["Buscar en la página", "Buscar …", "Sin resultados", "{i} de {n}", "Resultado anterior", "Resultado siguiente", "Cerrar"],
    zh: ["在页面中查找", "查找 …", "没有找到", "第 {i} 个，共 {n} 个", "上一个", "下一个", "关闭"],
    fr: ["Rechercher dans la page", "Rechercher …", "Aucun résultat", "{i} sur {n}", "Résultat précédent", "Résultat suivant", "Fermer"],
    ru: ["Найти на странице", "Поиск …", "Ничего не найдено", "{i} из {n}", "Предыдущее совпадение", "Следующее совпадение", "Закрыть"],
    ar: ["البحث في الصفحة", "ابحث …", "لا توجد نتائج", "{i} من {n}", "النتيجة السابقة", "النتيجة التالية", "إغلاق"],
    ja: ["ページ内を検索", "検索 …", "見つかりません", "{n} 件中 {i} 件目", "前の一致", "次の一致", "閉じる"],
    pt: ["Procurar na página", "Procurar …", "Nada encontrado", "{i} de {n}", "Resultado anterior", "Próximo resultado", "Fechar"],
    it: ["Cerca nella pagina", "Cerca …", "Nessun risultato", "{i} di {n}", "Risultato precedente", "Risultato successivo", "Chiudi"]
  };
  var L = "de", hits = [], cur = -1, box = null, inp = null, info = null, timer = null;
  var HL = !!(window.CSS && CSS.highlights && window.Highlight);
  function t(i){ return (T[L] || T.en)[i]; }
  function css(){
    if(document.getElementById("vbFindCss")) return;
    var s = document.createElement("style"); s.id = "vbFindCss";
    s.textContent = "#vbFind{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:2147483200;display:flex;align-items:center;gap:6px;padding:6px 8px;background:#fff;color:#14213d;border:2px solid #1565c0;border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.25);font:600 15px system-ui,sans-serif;max-width:calc(100vw - 16px);box-sizing:border-box}" +
      "#vbFind input{width:min(240px,46vw);padding:7px 10px;border:2px solid #b0b0b8;border-radius:10px;font:inherit;color:#14213d;background:#fff;outline:none}#vbFind input:focus{border-color:#1565c0}" +
      "#vbFind span{min-width:70px;font-size:13px;color:#4a5368;white-space:nowrap;text-align:center}#vbFind span.no{color:#b3261e}" +
      "#vbFind button{width:32px;height:32px;border-radius:50%;border:2px solid #1565c0;background:#fff;color:#1565c0;font:800 15px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;flex:none}" +
      "#vbFind button:hover{background:#e8f1ff}#vbFind button.x{border-color:#b0b0b8;color:#475569}" +
      "::highlight(vb-find){background:#ffe066;color:#111}::highlight(vb-find-cur){background:#ff9f1a;color:#111}" +
      "body.night #vbFind,html.mx-night #vbFind{background:#1f2a3d;color:#e8eefc;border-color:#8fc4ff}" +
      "body.night #vbFind input,html.mx-night #vbFind input{background:#14213d;color:#eef2fa;border-color:#6f7a90}" +
      "body.night #vbFind span,html.mx-night #vbFind span{color:#c8d4ee}body.night #vbFind span.no,html.mx-night #vbFind span.no{color:#ffb3b5}" +
      "body.night #vbFind button,html.mx-night #vbFind button{background:#1f2a3d;border-color:#8fc4ff;color:#8fc4ff}" +
      "body.night #vbFind button.x,html.mx-night #vbFind button.x{border-color:#6f7a90;color:#c8d4ee}" +
      "@media print{#vbFind{display:none!important}}";
    document.head.appendChild(s);
  }
  function visible(el){
    if(!el) return false;
    if(el.checkVisibility) return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }
  function search(q){
    hits = []; cur = -1;
    if(HL){ CSS.highlights.delete("vb-find"); CSS.highlights.delete("vb-find-cur"); }
    q = (q || "").trim().toLowerCase();
    if(q.length < 1) return show();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function(n){
      var p = n.parentElement; if(!p || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if(p.closest("script,style,noscript,template,#vbFind,#vbZoomBar,.vb-zl,textarea,select")) return NodeFilter.FILTER_REJECT;
      return visible(p) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
    var n;
    while((n = w.nextNode()) && hits.length < 1000){
      var s = n.nodeValue.toLowerCase(), i = s.indexOf(q);
      while(i >= 0 && hits.length < 1000){ var r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + q.length); hits.push(r); i = s.indexOf(q, i + q.length); }
    }
    if(HL && hits.length) CSS.highlights.set("vb-find", new Highlight(...hits));
    if(hits.length) go(0); else show();
  }
  function go(i){
    if(!hits.length) return show();
    cur = (i + hits.length) % hits.length;
    var r = hits[cur];
    if(HL){ CSS.highlights.set("vb-find-cur", new Highlight(r)); }
    else { try { var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } catch(e){} }
    var el = r.startContainer.parentElement;
    if(el && el.scrollIntoView){
      try { el.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" }); } catch(e){ el.scrollIntoView(); }
    }
    show();
  }
  function show(){
    if(!info) return;
    var q = inp.value.trim();
    info.classList.toggle("no", !!q && !hits.length);
    info.textContent = !q ? "" : hits.length ? t(3).replace("{i}", cur + 1).replace("{n}", hits.length) : t(2);
  }
  function open(lang){
    L = String(lang || document.documentElement.lang || "de").slice(0, 2).toLowerCase(); if(!T[L]) L = "en";
    css();
    if(box){ inp.focus(); inp.select(); return; }
    box = document.createElement("div"); box.id = "vbFind"; box.setAttribute("role", "search");
    if(L === "ar") box.dir = "rtl";
    box.innerHTML = '<input type="search" enterkeyhint="search" autocomplete="off" spellcheck="false"><span aria-live="polite"></span>' +
      '<button type="button" data-p="1">▲</button><button type="button" data-n="1">▼</button><button type="button" class="x">✕</button>';
    document.body.appendChild(box);
    inp = box.querySelector("input"); info = box.querySelector("span");
    inp.placeholder = t(1); inp.setAttribute("aria-label", t(0)); box.setAttribute("aria-label", t(0));
    var b = box.querySelectorAll("button"); b[0].title = t(4); b[1].title = t(5); b[2].title = t(6);
    b.forEach(function(x){ x.setAttribute("aria-label", x.title); });
    // Zoom der Seite (body.zoom) nicht auf die Suchleiste anwenden
    try { var z = parseFloat(document.body.style.zoom || "1") || 1; if(z !== 1) box.style.zoom = String(1 / z); } catch(e){}
    inp.addEventListener("input", function(){ clearTimeout(timer); timer = setTimeout(function(){ timer = null; search(inp.value); }, 160); });
    inp.addEventListener("keydown", function(e){
      if(e.key === "Enter"){ e.preventDefault(); if(!hits.length || timer){ clearTimeout(timer); timer = null; search(inp.value); } else go(cur + (e.shiftKey ? -1 : 1)); }
      else if(e.key === "Escape"){ e.preventDefault(); close(); }
      e.stopPropagation();
    });
    b[0].onclick = function(){ go(cur - 1); }; b[1].onclick = function(){ go(cur + 1); }; b[2].onclick = close;
    inp.focus();
  }
  function close(){
    if(HL){ CSS.highlights.delete("vb-find"); CSS.highlights.delete("vb-find-cur"); }
    hits = []; cur = -1;
    if(box){ box.remove(); box = inp = info = null; }
  }
  window.vbFind = { open: open, close: close, toggle: function(l){ if(box) close(); else open(l); } };
})();
