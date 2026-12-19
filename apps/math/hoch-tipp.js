// /hoch-tipp.js – 19.12.2026 (Wunsch Markus: junge Schüler wissen nicht, wie man x² eingibt)
// Leiste „Hochzahl eingeben“ mit Knöpfen x² · ² · ³ · ^ und einer kurzen Erklärung, wo das Zeichen ^ auf der Tastatur ist.
//   MS_HOCH.leiste(nachEl, bereichEl) – Leiste hinter nachEl einfügen; die Knöpfe schreiben in das zuletzt benutzte
//   Eingabefeld (input oder contenteditable) in bereichEl. Gibt die Leiste zurück.
//   MS_HOCH.texte() – alle Leisten in der aktuellen Sprache neu beschriften (beim Sprachwechsel aufrufen).
(function(){
  "use strict";
  if(window.MS_HOCH) return;
  var TX = {
    de: { t: "Hochzahl eingeben:", hilfe: "Wie geht das?", erkl: "Tippe ^ und dann die Zahl: aus x^2 wird x². Das Zeichen ^ (ein kleines Dach) ist auf der PC-Tastatur oben links, neben der 1 – danach die Zahl tippen. Am Handy steht es bei den Sonderzeichen (123 bzw. ?123). Oder tippe einfach auf die Knöpfe hier." },
    en: { t: "Type a power:", hilfe: "How?", erkl: "Type ^ and then the number: x^2 becomes x². On most English keyboards ^ is Shift + 6. On a phone it is among the symbols (123 or ?123). Or just tap the buttons here." },
    es: { t: "Escribir un exponente:", hilfe: "¿Cómo?", erkl: "Escribe ^ y luego el número: x^2 se convierte en x². El signo ^ (un pequeño tejadillo) está en el teclado; su posición depende del teclado. En el móvil está entre los símbolos (123 o ?123). O pulsa simplemente los botones de aquí." },
    zh: { t: "输入指数：", hilfe: "怎么输入？", erkl: "先输入 ^ 再输入数字：x^2 会变成 x²。在多数英文键盘上 ^ 是 Shift + 6；手机上在符号键盘里（123 或 ?123）。也可以直接点这里的按钮。" },
    fr: { t: "Écrire un exposant :", hilfe: "Comment ?", erkl: "Tape ^ puis le nombre : x^2 devient x². Le signe ^ (un petit chapeau) est sur le clavier, sa place dépend du clavier. Sur le téléphone, il est dans les symboles (123 ou ?123). Ou appuie simplement sur les boutons ici." },
    ru: { t: "Ввести степень:", hilfe: "Как?", erkl: "Набери ^ и потом число: x^2 станет x². В английской раскладке ^ – это Shift + 6. На телефоне знак есть среди символов (123 или ?123). Или просто нажми кнопки здесь." },
    ar: { t: "اكتب الأس:", hilfe: "كيف؟", erkl: "اكتب ^ ثم العدد: x^2 تصبح x². في لوحة المفاتيح الإنجليزية الرمز ^ هو Shift + 6، وفي الهاتف تجده بين الرموز (123 أو ?123). أو اضغط ببساطة على الأزرار هنا." },
    ja: { t: "指数を入力：", hilfe: "入力のしかた", erkl: "^ を打ってから数字を打とう：x^2 は x² になる。^ は日本語キーボードでは右上のほう（「へ」のキー）、英語キーボードでは Shift + 6。スマホでは記号（123 や ?123）の中にある。ここのボタンを押してもいいよ。" },
    pt: { t: "Digitar um expoente:", hilfe: "Como?", erkl: "Digite ^ e depois o número: x^2 vira x². O sinal ^ (um pequeno chapéu) está no teclado; o lugar depende do teclado. No celular fica entre os símbolos (123 ou ?123). Ou toque simplesmente nos botões daqui." },
    it: { t: "Scrivere un esponente:", hilfe: "Come?", erkl: "Scrivi ^ e poi il numero: x^2 diventa x². Il segno ^ (un piccolo cappuccio) è sulla tastiera; la posizione dipende dalla tastiera. Sul telefono è tra i simboli (123 o ?123). Oppure tocca semplicemente i pulsanti qui." }
  };
  function lang(){ var l = (window.MS_CORE && MS_CORE.sprache && MS_CORE.sprache(TX)) || (typeof aktivSprache !== "undefined" && aktivSprache) || document.documentElement.lang || "de"; l = String(l).slice(0, 2); return TX[l] ? l : "de"; }
  function t(k){ return TX[lang()][k]; }
  var css = document.createElement("style");
  css.textContent =
    ".ms-hoch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 2px;font:600 14px system-ui,sans-serif;color:#334155}" +
    ".ms-hoch .hk{min-width:40px;min-height:34px;padding:2px 10px;border-radius:9px;border:2px solid #94a3b8;background:#ffffff;color:#0f172a;font:700 17px 'Cambria Math',Cambria,'Times New Roman',serif;cursor:pointer;box-shadow:none;margin:0;width:auto}" +
    ".ms-hoch .hk:hover{border-color:#1565c0}.ms-hoch .hh{border:0;background:none;color:#1565c0;text-decoration:underline;font:600 14px system-ui,sans-serif;cursor:pointer;padding:2px 4px;width:auto;min-height:0;margin:0;box-shadow:none}" +
    ".ms-hoch .he{flex-basis:100%;margin:2px 0 0;font:500 14px/1.45 system-ui,sans-serif;color:#334155;background:#f1f5f9;border-radius:10px;padding:7px 10px}" +
    "body.night .ms-hoch,html.ms-night .ms-hoch,body.nacht .ms-hoch{color:#cbd5e1}body.night .ms-hoch .hk,html.ms-night .ms-hoch .hk,body.nacht .ms-hoch .hk{background:#141821;color:#e8ecf4;border-color:#64748b}" +
    "body.night .ms-hoch .hh,html.ms-night .ms-hoch .hh,body.nacht .ms-hoch .hh{color:#8fc1ff}body.night .ms-hoch .he,html.ms-night .ms-hoch .he,body.nacht .ms-hoch .he{background:#1e2433;color:#d5dbe6}";
  document.head.appendChild(css);

  var LEISTEN = [];
  function istFeld(e){ return e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable); }
  function einfuegen(f, s){
    if(!f) return;
    f.focus();
    if(f.isContentEditable){ document.execCommand("insertText", false, s); return; }
    var a = f.selectionStart == null ? f.value.length : f.selectionStart, b = f.selectionEnd == null ? a : f.selectionEnd;
    f.value = f.value.slice(0, a) + s + f.value.slice(b);
    try { f.setSelectionRange(a + s.length, a + s.length); } catch(e){}
    f.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function beschriften(L){
    L.querySelector("[data-t]").textContent = t("t");
    L.querySelector(".hh").textContent = t("hilfe");
    var e = L.querySelector(".he"); e.textContent = t("erkl");
  }
  function leiste(nach, bereich){
    if(!nach) return null;
    var L = document.createElement("div"); L.className = "ms-hoch no-print"; L.dir = "ltr";
    L.innerHTML = '<span data-t></span>' + [["x²", "x^2"], ["²", "^2"], ["³", "^3"], ["^", "^"]].map(function(k){ return '<button type="button" class="hk" data-s="' + k[1] + '">' + k[0] + "</button>"; }).join("") +
      '<button type="button" class="hh" aria-expanded="false"></button><p class="he" hidden></p>';
    nach.insertAdjacentElement("afterend", L);
    var letztes = null;
    (bereich || nach.parentNode).addEventListener("focusin", function(e){ if(istFeld(e.target)) letztes = e.target; });
    // Knopf nimmt den Fokus nicht weg (Cursor bleibt im Feld)
    L.addEventListener("mousedown", function(e){ if(e.target.closest(".hk")) e.preventDefault(); });
    L.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      if(b.classList.contains("hh")){ var p = L.querySelector(".he"); p.hidden = !p.hidden; b.setAttribute("aria-expanded", String(!p.hidden)); return; }
      var f = letztes && letztes.isConnected ? letztes : (bereich || document).querySelector("input:not([type=hidden]):not([disabled]),[contenteditable=true]");
      einfuegen(f, b.dataset.s);
    });
    beschriften(L); LEISTEN.push(L);
    return L;
  }
  window.MS_HOCH = { leiste: leiste, texte: function(){ LEISTEN = LEISTEN.filter(function(L){ return L.isConnected; }); LEISTEN.forEach(beschriften); } };
})();
