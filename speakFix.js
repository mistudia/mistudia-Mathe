// ============================================================
// speakFix.js – 07.12.2026 (Markus: „Audio-Knöpfe gehen oft nicht“)
// Macht das Vorlesen (speechSynthesis) auf allen Seiten robuster, ohne die
// einzelnen Seiten zu ändern:
//  1. Chrome am Computer verschluckt ein speak(), das direkt nach cancel() kommt
//     → dort kurz (≤ 120 ms) warten.
//  2. Chrome entsorgt Äußerungen manchmal zu früh (Garbage Collection) → Verweis halten.
//  3. Hängt die Sprachausgabe im Pause-Zustand → resume() vor dem Sprechen.
//  4. Startet eine Äußerung nicht (z. B. Online-Stimme ohne Netz, Stimme nicht
//     installiert) → nach 1,5 s einmal mit der Standardstimme der Sprache wiederholen.
// iPhone/iPad/Android: kein Warten (dort muss speak() direkt im Tipp passieren).
// 08.12.2026 (Markus: Lautsprecher-Symbol im Tab, aber kein Ton):
//  5. Stimmenliste schon beim Laden anfordern – Chrome liefert getVoices() beim ersten Aufruf leer,
//     dann hatte die Äußerung keine Stimme und Chrome nahm die Online-Stimme (Google …), die oft stumm bleibt.
//  6. Ohne feste Stimme → Gerätestimme der Sprache (keine Spaß-Stimmen wie Eddy/Grandma).
//  7. Selbst gewählte Stimme pro Sprache (localStorage „vbTtsVoice:<sprache>“) hat Vorrang.
//  8. Test-Fenster mit allen Stimmen: Seite mit ?tts=1 öffnen.
// 08.12.2026 (Protokoll von Markus: „Tingting“ meldet start und nach ~100 ms end – stumm, Stimme fehlt am Mac wohl):
//  9. Endet eine Äußerung viel zu schnell für ihre Länge, gilt die Stimme als stumm: sie wird gemerkt
//     (localStorage „vbTtsBad“) und der Satz sofort mit der nächsten Gerätestimme wiederholt.
// ============================================================
(function(){
  var ss = window.speechSynthesis;
  if(!ss || ss.__vbFix || typeof SpeechSynthesisUtterance === "undefined") return;
  ss.__vbFix = true;
  var ua = navigator.userAgent || "";
  var desktopChrome = /Chrome\//.test(ua) && !/Android|Mobile|CriOS/.test(ua) && !(navigator.maxTouchPoints > 1);
  var oSpeak = ss.speak.bind(ss), oCancel = ss.cancel.bind(ss);
  var keep = [], lastCancel = 0, lastAudio = 0, actx = null;
  var desktop = !/Android|Mobile|iPhone|iPad|CriOS|FxiOS/.test(ua) && !(navigator.maxTouchPoints > 1);
  // 11.12.2026: Tonausgabe aufwecken – unhörbar leiser Ton (Web Audio), damit das erste Wort nicht abgeschnitten wird
  function warm(ms){
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      actx = actx || new AC(); if(actx.state === "suspended") actx.resume();
      var o = actx.createOscillator(), g = actx.createGain(); g.gain.value = 0.0005; o.frequency.value = 30;
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + ms / 1000);
    } catch(e){}
  }
  function voices(){ try { return ss.getVoices() || []; } catch(e){ return []; } }
  voices(); try { ss.addEventListener("voiceschanged", voices); } catch(e){}
  var FUN = /^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Kathy|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i;
  function base(l){ return String(l || "").toLowerCase().split(/[-_]/)[0]; }
  function norm(l){ return String(l || "").toLowerCase().replace("_", "-"); }
  window.vbTtsPrefKey = function(l){ return "vbTtsVoice:" + base(l); };
  function bad(){ try { var a = JSON.parse(localStorage.getItem("vbTtsBad") || "[]"); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
  function markBad(n){ try { var a = bad(); if(a.indexOf(n) < 0){ a.push(n); localStorage.setItem("vbTtsBad", JSON.stringify(a.slice(-20))); } } catch(e){} }
  window.vbTtsBadReset = function(){ try { localStorage.removeItem("vbTtsBad"); } catch(e){} };
  function choose(u){
    var vs = voices(); if(!vs.length) return;
    var want = u.voice ? u.voice.lang : u.lang, b = base(want), pref = null;
    try { pref = localStorage.getItem(window.vbTtsPrefKey(want)); } catch(e){}
    if(pref){ for(var i = 0; i < vs.length; i++) if(vs[i].name === pref){ u.voice = vs[i]; u.lang = vs[i].lang; return; } }
    var B = bad();
    if(u.voice && B.indexOf(u.voice.name) < 0) return;   // Seite hat bewusst eine Stimme gewählt (z. B. Frau/Mann im Wechsel)
    if(u.voice){ want = u.voice.lang; u.voice = null; }
    var loc = vs.filter(function(v){ return v.localService && B.indexOf(v.name) < 0; });
    var c = loc.filter(function(v){ return norm(v.lang) === norm(want); });
    // ohne Kantonesisch und (Wunsch Markus 08.12.2026) ohne Taiwan-Stimmen (Meijia …) – für Chinesisch nur Festland
    var same = loc.filter(function(v){ return base(v.lang) === b && !/(HK|MO|TW|yue|Hant)/i.test(v.lang); });
    if(!c.length) c = same;
    if(!c.length) return;
    // 08.12.2026: lieber eine normale Stimme der Sprache (z. B. Meijia, Taiwan-Mandarin) als eine Spaß-Stimme (Eddy …)
    var nice = c.filter(function(v){ return !FUN.test(v.name); });
    if(!nice.length) nice = same.filter(function(v){ return !FUN.test(v.name); });
    u.voice = nice[0] || c[0]; u.lang = u.voice.lang;
  }
  // 08.12.2026: Protokoll für das Test-Fenster (?tts=1) – zeigt, was beim Klick auf einen Vorlese-Knopf der Seite passiert
  var LOG = /[?&]tts=1\b/.test(location.search);
  function log(x){ if(!LOG) return; (window.__vbTtsLog = window.__vbTtsLog || []).push((new Date()).toTimeString().slice(0, 8) + " " + x); if(window.__vbTtsLogCb) try { window.__vbTtsLogCb(); } catch(e){} }
  function watch(u, tag){
    if(!LOG) return; var t0 = Date.now(), nm = (u.voice ? u.voice.name : "– (Standard)") + " · " + u.lang;
    log(tag + " " + nm + " · rate " + u.rate + " · „" + String(u.text).slice(0, 24) + "“");
    try { u.addEventListener("start", function(){ log("  start (" + (Date.now() - t0) + " ms)"); }); u.addEventListener("end", function(){ log("  end (" + (Date.now() - t0) + " ms)"); }); u.addEventListener("error", function(e){ log("  error " + (e && e.error) + " (" + (Date.now() - t0) + " ms)"); }); } catch(e){}
  }
  ss.cancel = function(){ lastCancel = Date.now(); log("cancel()"); return oCancel(); };
  function retry(u){
    if(u.__vbRetried) return; u.__vbRetried = true; u.__vbReplaced = true;
    try {
      var v = new SpeechSynthesisUtterance(u.text);
      v.lang = u.lang; v.rate = u.rate; v.pitch = u.pitch; v.volume = u.volume; v.__vbSlow = u.__vbSlow;
      v.onstart = u.onstart; v.onend = u.onend; v.onerror = u.onerror; v.onboundary = u.onboundary;
      v.__vbRetried = true; keep.push(v);
      try { choose(v); } catch(e){}
      watch(v, "retry"); oSpeak(v);
    } catch(e){}
  }
  ss.speak = function(u){
    if(!u) return oSpeak(u);
    try { if(!u.__vbRetried) choose(u); } catch(e){}
    // 08.12.2026: „Langsam vorlesen“ (Schildkröte in der Zoom-Leiste, localStorage vbTtsSlow) – gilt für alle Seiten
    // 08.12.2026: drei Stufen – 0 normal, 1 langsam (× 0,75), 2 sehr langsam (× 0,5)
    try { var sl = localStorage.getItem("vbTtsSlow"); if(!u.__vbSlow && !u.__vbPanel && (sl === "1" || sl === "2")){ u.__vbSlow = true; u.rate = Math.max(0.3, (u.rate || 1) * (sl === "2" ? 0.5 : 0.75)); } } catch(e){}
    if(!u.__vbPanel) watch(u, "speak");
    keep.push(u); if(keep.length > 40) keep.shift();
    var t0 = Date.now(), started = false, tStart = 0;
    try {
      u.addEventListener("start", function(){ started = true; tStart = Date.now(); lastAudio = Date.now(); });
      u.addEventListener("end", function(){ lastAudio = Date.now(); });
      u.addEventListener("end", function(){
        if(!tStart || u.__vbPanel || lastCancel > tStart) return;
        var txt = String(u.text || "").replace(/[\s\p{P}\p{S}]/gu, ""), n = txt.length; if(n < 2) return;
        var cjk = /[\u3040-\u30ff\u3400-\u9fff]/.test(txt), dur = Date.now() - tStart, min = Math.max(180, n * (cjk ? 70 : 22) / (u.rate || 1));
        if(dur < min && u.voice){ log("  zu kurz (" + dur + " ms < " + Math.round(min) + ") – Stimme „" + u.voice.name + "“ gilt als stumm"); markBad(u.voice.name); if(!u.__vbRetried) retry(u); }
      });
      u.addEventListener("error", function(e){
        var er = e && e.error;
        if(!started && er !== "interrupted" && er !== "canceled" && lastCancel < t0 && u.voice) retry(u);
      });
    } catch(e){}
    // 08.12.2026 (Protokoll Markus, Spanisch/Chinesisch: „start“, danach nie „end“ → Hörtext hängt bei „Läuft …“):
    // 10. Wächter: kommt nach dem Start in einer großzügigen Zeit (je nach Textlänge und Tempo) kein end/error,
    //     wird die Ausgabe abgebrochen und „end“ selbst ausgelöst – die Seite macht dann mit dem nächsten Satz weiter.
    //     Ebenso, wenn eine Äußerung bei leerer Warteschlange nach 5 s noch nicht einmal gestartet ist.
    var done = false, wd = 0, idleAtSpeak = !ss.speaking && !ss.pending;
    function finish(){ done = true; u.__vbGotEvt = true; clearTimeout(wd); }
    function unstick(why){
      if(done || u.__vbReplaced) return; done = true;
      if(lastCancel >= t0) return;   // die Seite hat selbst abgebrochen (z. B. Stopp) → nicht weitermachen
      log("  hängt (" + why + ") – abgebrochen, weiter mit dem nächsten Satz");
      u.__vbGotEvt = false;
      try { oCancel(); } catch(e){}
      // nur selbst auslösen, wenn Chrome nach dem Abbruch kein eigenes end/error schickt (sonst käme der nächste Satz doppelt)
      setTimeout(function(){ if(u.__vbGotEvt) return; try { u.dispatchEvent(new Event("end")); } catch(e){ try { if(u.onend) u.onend({ type: "end" }); } catch(e2){} } }, 60);
    }
    try {
      u.addEventListener("end", finish); u.addEventListener("error", finish);
      u.addEventListener("start", function(){
        clearTimeout(wd);
        var n = String(u.text || "").replace(/\s/g, "").length, cjk = /[\u3040-\u30ff\u3400-\u9fff]/.test(u.text || "");
        var max = 2500 + n * (cjk ? 450 : 180) / Math.max(0.3, u.rate || 1);
        wd = setTimeout(function(){ unstick("kein end nach " + Math.round(max / 1000) + " s"); }, max);
      });
      if(idleAtSpeak) wd = setTimeout(function(){ if(!started) unstick("kein start nach 5 s"); }, 5000);
    } catch(e){}
    function go(){
      if(lastCancel > t0) return;   // inzwischen abgebrochen
      if(!u.__vbRetried) setTimeout(function(){
        // nichts läuft, nicht gestartet, nicht absichtlich abgebrochen → noch einmal ohne feste Stimme
        if(!started && !ss.speaking && !ss.pending && lastCancel < t0) retry(u);
      }, 1500);
      try { if(ss.paused) ss.resume(); } catch(e){}
      lastAudio = Date.now();
      oSpeak(u);
    }
    // 11.12.2026 (Markus: „erstes Wort verschluckt“ / „beim ersten Klick kein Satz, erst beim zweiten“):
    // 11. Nach einer Pause schläft die Tonausgabe (v. a. Bluetooth-Kopfhörer, Mac) – die ersten Silben gehen verloren.
    //     Vorher kurz unhörbar „Strom geben“ (Web Audio) und am Computer 300 ms warten.
    // 12. Chrome liefert die Stimmenliste beim allerersten Vorlesen oft noch leer → dann wurde eine (oft stumme) Online-Stimme
    //     genommen. Am Computer jetzt bis zu 1 s auf die Stimmen warten und erst dann die passende Gerätestimme wählen.
    var idle = !ss.speaking && !ss.pending && Date.now() - lastAudio > 2500;
    if(idle) warm(1200);
    var since = Date.now() - lastCancel, wait = 0;
    if(desktop){ if(idle) wait = 300; if(desktopChrome && since < 120) wait = Math.max(wait, 120 - since); }
    if(desktop && !voices().length){
      var fired = false, fire = function(){ if(fired) return; fired = true; try { if(!u.__vbRetried) choose(u); } catch(e){} log("  → Stimmen geladen, speak"); setTimeout(go, Math.max(0, wait - 100)); };
      try { ss.addEventListener("voiceschanged", fire, { once: true }); } catch(e){}
      setTimeout(fire, 1000);
      return;
    }
    if(wait > 0){ log("  → speak nach " + wait + " ms (Tonausgabe aufwecken)"); setTimeout(go, wait); return; }
    return go();
  };
})();

// ---------- 08.12.2026: Test-Fenster für die Stimmen (?tts=1) ----------
(function(){
  if(!/[?&]tts=1\b/.test(location.search) || !window.speechSynthesis) return;
  var TX = {
    de: ["Vorlese-Test", "Sprache", "Testen", "Diese nehmen", "Gerät", "online", "gewählt", "Zurücksetzen", "Schließen", "Tipp: Hörst du bei einer Stimme etwas, nimm diese. Die Wahl gilt auf allen Seiten in diesem Browser.", "Protokoll der Seite – klicke jetzt einen ♪-Knopf der Seite an:", "Als stumm erkannt (wird übersprungen):"],
    en: ["Read-aloud test", "Language", "Test", "Use this", "device", "online", "chosen", "Reset", "Close", "Tip: if you can hear a voice, choose it. The choice applies on all pages in this browser.", "Page log – now click a ♪ button on the page:", "Detected as silent (skipped):"],
    es: ["Prueba de lectura", "Idioma", "Probar", "Usar esta", "dispositivo", "en línea", "elegida", "Restablecer", "Cerrar", "Consejo: si oyes una voz, elígela. La elección vale en todas las páginas de este navegador.", "Registro de la página: pulsa ahora un botón ♪ de la página:", "Detectada como muda (se omite):"],
    zh: ["朗读测试", "语言", "试听", "用这个", "本机", "在线", "已选", "重置", "关闭", "提示：能听到哪个声音就选哪个。在这个浏览器的所有页面都有效。", "页面记录——现在点击页面上的 ♪ 按钮：", "检测为无声（已跳过）："],
    fr: ["Test de lecture", "Langue", "Tester", "Choisir", "appareil", "en ligne", "choisie", "Réinitialiser", "Fermer", "Astuce : si tu entends une voix, choisis-la. Le choix vaut pour toutes les pages de ce navigateur.", "Journal de la page – clique maintenant sur un bouton ♪ de la page :", "Détectée comme muette (ignorée) :"],
    ru: ["Проверка озвучки", "Язык", "Проверить", "Выбрать", "устройство", "онлайн", "выбрано", "Сбросить", "Закрыть", "Совет: если слышишь голос, выбери его. Выбор действует на всех страницах в этом браузере.", "Журнал страницы – нажми сейчас кнопку ♪ на странице:", "Определён как беззвучный (пропускается):"],
    ar: ["اختبار القراءة", "اللغة", "تجربة", "اختر هذا", "الجهاز", "عبر الإنترنت", "مختار", "إعادة ضبط", "إغلاق", "نصيحة: إذا سمعت صوتًا فاختره. يسري الاختيار على كل الصفحات في هذا المتصفح.", "سجل الصفحة – انقر الآن على زر ♪ في الصفحة:", "اكتُشف أنه صامت (يتم تخطيه):"],
    ja: ["読み上げテスト", "言語", "試す", "これを使う", "端末", "オンライン", "選択中", "リセット", "閉じる", "ヒント：聞こえる声を選んでください。このブラウザーのすべてのページで有効です。", "ページの記録 – ページの ♪ ボタンを押してください：", "無音と判定（スキップ）："],
    pt: ["Teste de leitura", "Idioma", "Testar", "Usar esta", "aparelho", "online", "escolhida", "Repor", "Fechar", "Dica: se ouvir uma voz, escolha-a. A escolha vale em todas as páginas deste navegador.", "Registo da página – clique agora num botão ♪ da página:", "Detetada como muda (ignorada):"],
    it: ["Prova di lettura", "Lingua", "Prova", "Usa questa", "dispositivo", "online", "scelta", "Ripristina", "Chiudi", "Consiglio: se senti una voce, sceglila. La scelta vale su tutte le pagine di questo browser.", "Registro della pagina – ora clicca un pulsante ♪ della pagina:", "Rilevata come muta (saltata):"]
  };
  var SAMPLE = { zh: "你好！我是 Trompito。", ja: "こんにちは！トロンピートです。", de: "Hallo! Ich bin Trompito.", en: "Hello! I am Trompito.", es: "¡Hola! Soy Trompito.", fr: "Bonjour ! Je suis Trompito.", it: "Ciao! Sono Trompito.", pt: "Olá! Eu sou o Trompito.", ru: "Привет! Я Тромпито.", ar: "مرحبًا! أنا ترومبيتو." };
  function ui(){ var l = (new URLSearchParams(location.search).get("lang") || (typeof uiLang !== "undefined" && uiLang) || document.documentElement.lang || "en").slice(0, 2); return TX[l] ? l : "en"; }
  function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function open(){
    var T = TX[ui()], ss = window.speechSynthesis, vs = ss.getVoices() || [];
    if(!vs.length){ setTimeout(open, 300); return; }
    var langs = []; vs.forEach(function(v){ var b = v.lang.toLowerCase().split(/[-_]/)[0]; if(langs.indexOf(b) < 0) langs.push(b); }); langs.sort();
    var path = location.pathname, qL = (new URLSearchParams(location.search).get("l") || "").slice(0, 2).toLowerCase(), guess = langs.indexOf(qL) >= 0 ? qL : /chinese|zh|hsk/.test(path) ? "zh" : /japanese|ja/.test(path) ? "ja" : /spanish|es-/.test(path) ? "es" : /french|fr-/.test(path) ? "fr" : /german|de-/.test(path) ? "de" : "en";
    var box = document.createElement("div"); box.id = "vbTtsTest"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", T[0]);
    box.style.cssText = "position:fixed;inset:auto 12px 12px auto;width:min(94vw,440px);max-height:80vh;max-height:80dvh;overflow-y:auto;z-index:2147483100;background:#FFFFFF;color:#0B1E3F;border:2px solid #1E6FE8;border-radius:16px;box-shadow:0 12px 36px rgba(11,30,63,.25);padding:14px;font:14px/1.4 Inter,system-ui,sans-serif";
    document.documentElement.appendChild(box);
    var cur = guess;
    function render(){
      var key = window.vbTtsPrefKey ? window.vbTtsPrefKey(cur) : "vbTtsVoice:" + cur, pref = null; try { pref = localStorage.getItem(key); } catch(e){}
      var list = vs.filter(function(v){ return v.lang.toLowerCase().split(/[-_]/)[0] === cur; });
      box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:16px">' + esc(T[0]) + '</b><button type="button" data-a="x" style="border:1.5px solid #B0B0B8;background:#FFF;color:#0B1E3F;border-radius:8px;padding:4px 10px;cursor:pointer">' + esc(T[8]) + '</button></div>' +
        '<label style="display:block;margin:8px 0">' + esc(T[1]) + ' <select data-a="l" style="border:1.5px solid #B0B0B8;border-radius:8px;padding:3px 6px">' + langs.map(function(b){ return '<option' + (b === cur ? " selected" : "") + '>' + b + '</option>'; }).join("") + '</select></label>' +
        '<input data-a="t" value="' + esc(SAMPLE[cur] || SAMPLE.en) + '" style="width:100%;box-sizing:border-box;border:1.5px solid #B0B0B8;border-radius:8px;padding:6px 8px;margin-bottom:8px">' +
        '<p style="margin:0 0 8px;color:#4A5568;font-size:12.5px">' + esc(T[9]) + '</p>' +
        '<pre data-a="log" style="margin:0 0 8px;padding:6px 8px;background:#F1F5FB;border-radius:8px;font-size:12px;white-space:pre-wrap;min-height:1.4em"></pre>' +
        '<p style="margin:0 0 4px;font-weight:600;font-size:12.5px">' + esc(T[10]) + '</p><pre data-a="plog" style="margin:0 0 8px;padding:6px 8px;background:#FFF8E6;border:1px solid #E8C870;border-radius:8px;font-size:12px;white-space:pre-wrap;min-height:1.4em;max-height:180px;overflow:auto"></pre>' +
        list.map(function(v, i){ var on = v.name === pref; return '<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-top:1px solid #E3EAF5"><button type="button" data-a="p" data-i="' + i + '" style="border:0;background:#1E6FE8;color:#FFF;border-radius:8px;padding:4px 10px;cursor:pointer">▶ ' + esc(T[2]) + '</button><span style="flex:1">' + esc(v.name) + ' <small style="color:#4A5568">' + esc(v.lang) + ' · ' + esc(v.localService ? T[4] : T[5]) + '</small></span>' + (on ? '<b style="color:#22A35A">✓ ' + esc(T[6]) + '</b>' : '<button type="button" data-a="u" data-i="' + i + '" style="border:1.5px solid #1E6FE8;background:#FFF;color:#1E6FE8;border-radius:8px;padding:3px 8px;cursor:pointer">' + esc(T[3]) + '</button>') + '</div>'; }).join("") +
        (function(){ var bl = []; try { bl = JSON.parse(localStorage.getItem("vbTtsBad") || "[]"); } catch(e){} return bl.length ? '<p style="margin:8px 0 0;font-size:12.5px;color:#B42318">' + esc(T[11]) + ' ' + esc(bl.join(", ")) + ' <button type="button" data-a="rb" style="border:1.5px solid #B0B0B8;background:#FFF;color:#0B1E3F;border-radius:8px;padding:2px 8px;cursor:pointer">' + esc(T[7]) + '</button></p>' : ""; })() +
        (pref ? '<button type="button" data-a="r" style="margin-top:8px;border:1.5px solid #B0B0B8;background:#FFF;color:#0B1E3F;border-radius:8px;padding:4px 10px;cursor:pointer">' + esc(T[7]) + '</button>' : "");
      box.onclick = function(ev){
        var b = ev.target.closest("[data-a]"); if(!b) return; var a = b.dataset.a, log = box.querySelector('[data-a="log"]');
        if(a === "x"){ ss.cancel(); box.remove(); return; }
        if(a === "r"){ try { localStorage.removeItem(key); } catch(e){} render(); return; }
        if(a === "rb"){ try { localStorage.removeItem("vbTtsBad"); } catch(e){} render(); return; }
        var v = list[+b.dataset.i]; if(!v) return;
        if(a === "u"){ try { localStorage.setItem(key, v.name); } catch(e){} render(); return; }
        if(a === "p"){
          ss.cancel();
          var u = new SpeechSynthesisUtterance(box.querySelector('[data-a="t"]').value); u.voice = v; u.lang = v.lang; u.__vbRetried = true; u.__vbPanel = true;
          var t0 = Date.now(), add = function(x){ log.textContent += (log.textContent ? "\n" : "") + v.name + ": " + x + " (" + (Date.now() - t0) + " ms)"; };
          log.textContent = "";
          u.onstart = function(){ add("start"); }; u.onend = function(){ add("end"); }; u.onerror = function(e){ add("error " + (e && e.error)); };
          setTimeout(function(){ ss.speak(u); }, 130);
        }
      };
      var pl = box.querySelector('[data-a="plog"]');
      window.__vbTtsLogCb = function(){ if(pl && pl.isConnected){ pl.textContent = (window.__vbTtsLog || []).slice(-30).join("\n"); pl.scrollTop = pl.scrollHeight; } };
      window.__vbTtsLogCb();
      box.onchange = function(ev){ if(ev.target.dataset.a === "l"){ cur = ev.target.value; render(); } };
    }
    render();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(open, 400); }); else setTimeout(open, 400);
})();

// ---------- 08.12.2026: Knopf „Vorlese-Tempo“ (Schildkröte) in der Zoom-Leiste (#vbZoomBar, App und Unterseiten) ----------
// Klick schaltet: normal → langsam → sehr langsam → normal (localStorage vbTtsSlow "0" / "1" / "2").
(function(){
  if(!window.speechSynthesis || window.top !== window) return;
  var TT = {
    de: ["Vorlese-Tempo", "normal", "langsam", "sehr langsam"], en: ["Read-aloud speed", "normal", "slow", "very slow"],
    es: ["Velocidad de lectura", "normal", "lenta", "muy lenta"], zh: ["朗读速度", "正常", "慢", "很慢"],
    fr: ["Vitesse de lecture", "normale", "lente", "très lente"], ru: ["Скорость озвучки", "обычная", "медленно", "очень медленно"],
    ar: ["سرعة القراءة", "عادية", "بطيئة", "بطيئة جدًا"], ja: ["読み上げの速さ", "ふつう", "ゆっくり", "とてもゆっくり"],
    pt: ["Velocidade de leitura", "normal", "lenta", "muito lenta"], it: ["Velocità di lettura", "normale", "lenta", "molto lenta"] };
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15c0-4 3.6-7 8-7s8 3 8 7z"/><path d="M19 13.5h1.5a1.5 1.5 0 0 0 0-3H19"/><path d="M6 15v2.5M15.5 15v2.5"/><path d="M8 10.5l2 4.5M14 10.5l-2 4.5"/></svg>';
  function lvl(){ try { var v = localStorage.getItem("vbTtsSlow"); return v === "1" ? 1 : v === "2" ? 2 : 0; } catch(e){ return 0; } }
  function lg(){ var l = (document.documentElement.lang || "de").slice(0, 2).toLowerCase(); return TT[l] ? l : "en"; }
  function label(){ var t = TT[lg()]; return t[0] + ": " + t[1 + lvl()]; }
  function paint(b){
    var v = lvl(), s = label(); b.title = s; b.setAttribute("aria-label", s); b.setAttribute("aria-pressed", v ? "true" : "false");
    b.style.background = v === 2 ? "#1565c0" : v === 1 ? "#DCEAFF" : ""; b.style.color = v === 2 ? "#fff" : "";
    var m = b.querySelector(".vbslow-n"); if(m) m.textContent = v ? String(v) : ""; if(m) m.style.display = v ? "" : "none";
  }
  function toast(s){ var d = document.createElement("div"); d.textContent = s; d.setAttribute("role", "status");
    d.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483300;background:#0B1E3F;color:#fff;font:600 15px/1.3 Inter,system-ui,sans-serif;padding:8px 16px;border-radius:10px;box-shadow:0 6px 20px rgba(11,30,63,.3);pointer-events:none";
    document.documentElement.appendChild(d); setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 1600); }
  function add(){
    var bar = document.getElementById("vbZoomBar"); if(!bar || bar.querySelector("[data-vbslow]")) return !!bar;
    var b = document.createElement("button"); b.type = "button"; b.dataset.vbslow = "1"; b.style.position = "relative";
    b.innerHTML = ICON + '<span class="vbslow-n" aria-hidden="true" style="position:absolute;right:-5px;top:-5px;min-width:14px;height:14px;border-radius:7px;background:#F5A623;color:#0B1E3F;font:700 10px/14px Inter,system-ui,sans-serif;text-align:center;display:none"></span>';
    b.addEventListener("click", function(e){ e.stopPropagation(); var n = (lvl() + 1) % 3; try { localStorage.setItem("vbTtsSlow", String(n)); } catch(x){} paint(b); toast(label()); });
    var link = bar.querySelector("[data-l]"); bar.insertBefore(b, link || null); paint(b);
    try { new MutationObserver(function(){ paint(b); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch(x){}
    return true;
  }
  var tries = 0; (function wait(){ if(add() || ++tries > 40) return; setTimeout(wait, 500); })();
})();
