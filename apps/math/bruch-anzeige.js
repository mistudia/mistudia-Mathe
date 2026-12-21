// ============================================================
// /bruch-anzeige.js – 21.12.2026 (Wunsch Markus): „Brüche sollen bei Mathe und Physik nicht mit Schrägstrich dargestellt werden.“
// Wandelt in sichtbarem Text jedes „3/4“ (auch „−3/4“, „2/3x“, „1 1/2“) in einen Bruch mit Bruchstrich um (.ms-fr, CSS in
// home-button.css). Läuft beim Laden und bei jeder Änderung der Seite (MutationObserver).
// Nicht angefasst: Eingabefelder, Code, Links, SVG/Canvas (dort zeichnen die Seiten selbst), Elemente mit data-keepslash
// (z. B. Eingabe-Hinweise „Brüche wie 3/4 eintippen“), Datumsangaben, Zählstände wie „40/40“ oder „Klasse 1/2“.
// Abschalten je Element: data-keepslash. Wird von /home-button.js geladen.
// ============================================================
(function(){
  "use strict";
  if(window.MS_BRUCHANZ) return; window.MS_BRUCHANZ = true;
  var NICHT = "script, style, textarea, input, select, option, code, pre, a[href], svg, canvas, [data-keepslash], [contenteditable], .ms-fr, .ms-sfr, .frac, .gl-fr, .bru-b, .fr, title";
  var RE = /(^|[^\w\/.:\d])(\d{1,4})\/(\d{1,4})(?![\w\/.%°]|,\d)/g;
  // Eingabe-Hinweise („Brüche wie 3/4 …“, „z. B. 3/4“, „als Bruch (3/4) ein“) zeigen, was man tippt – dort bleibt der Schrägstrich
  var TIPP = /(wie|like|como|comme|come|как|如|例如|z\. ?b\.|e\. ?g\.|ej\.|p\. ?ex\.|p\. ?es\.|bruch|fraction|fracción|frazione|fração|дробь|分数|eingeben|eintippen|tippe|type|enter|escribe|écris|scrivi|digite|введи|输入)\W{0,3}\(?\s*$/i;
  var ZAEHL = /(klasse|class|grade|curso|classe|класс|الصف|年级|学年|punkte|points|runde|round|aufgabe|task|frage|question|seite|page)\s*$/i;
  function kandidat(t){ return t.indexOf("/") >= 0 && /\d\/\d/.test(t); }
  function umbauen(node){
    var t = node.nodeValue; if(!kandidat(t)) return;
    var p = node.parentElement; if(!p || p.closest(NICHT)) return;
    if(/\d{1,2}\/\d{1,2}\/\d{2,4}/.test(t)) return;   // Datum
    var teile = [], last = 0, m; RE.lastIndex = 0;
    while((m = RE.exec(t))){
      var start = m.index + m[1].length, vor = t.slice(Math.max(0, start - 14), start);
      if(m[2] === m[3] && +m[2] > 4) continue;                      // „40/40“ = Zählstand
      if(ZAEHL.test(vor) || TIPP.test(t.slice(Math.max(0, start - 30), start))) continue;                                  // „Klasse 1/2“, „Aufgabe 3/10“
      if(/^\s*(von|of|de)\s/i.test(t.slice(start + m[0].length - m[1].length))) continue;
      teile.push(t.slice(last, start), [m[2], m[3]]); last = start + m[2].length + 1 + m[3].length;
    }
    if(!teile.length) return;
    teile.push(t.slice(last));
    var frag = document.createDocumentFragment();
    teile.forEach(function(x){
      if(typeof x === "string"){ if(x) frag.appendChild(document.createTextNode(x)); return; }
      var s = document.createElement("span"); s.className = "ms-fr"; s.setAttribute("role", "math"); s.setAttribute("aria-label", x[0] + "/" + x[1]);
      var z = document.createElement("span"), n = document.createElement("span"); z.textContent = x[0]; n.textContent = x[1];
      s.appendChild(z); s.appendChild(n); frag.appendChild(s);
    });
    p.replaceChild(frag, node);
  }
  function lauf(root){
    if(!root) return;
    if(root.nodeType === 3){ umbauen(root); return; }
    if(root.nodeType !== 1 || (root.closest && root.closest(NICHT))) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function(n){ return kandidat(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
    var L = [], n; while((n = w.nextNode())) L.push(n);
    L.forEach(umbauen);
  }
  var warte = [], tm = null;
  function spaeter(){ if(tm) return; tm = setTimeout(function(){ tm = null; var W = warte; warte = []; W.forEach(lauf); }, 30); }
  function start(){
    lauf(document.body);
    new MutationObserver(function(ms){ ms.forEach(function(m){ if(m.type === "characterData") warte.push(m.target); else m.addedNodes.forEach(function(x){ warte.push(x); }); }); spaeter(); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
