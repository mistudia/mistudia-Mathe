// ============================================================
// vorschlag.js – 09.12.2026 (Wunsch Markus): „Vorschlag“ auch in der Mathe-App (wie in VocabBoss)
// Knopf (Sprechblase) in der Zoom-Leiste rechts, auf der Startseite zusätzlich unten als Text-Knopf.
// Art (Fehler / Idee / Gefällt mir) + Text; automatisch mitgeschickt: Kachel, Reiter, Sprache, Bildschirm, Gerät.
// Gespeichert in derselben Tabelle wie bei VocabBoss (app_feedback.sql, RPC submit_app_feedback) mit context.site = "mathe";
// Markus liest die Hinweise im VocabBoss-Profil unter „Vorschläge & Bewertungen“. Kein neues SQL nötig.
// ============================================================
(function(){
  if(window.MS_VORSCHLAG || window.MS_EMBED) return; window.MS_VORSCHLAG = true;
  var TX = {
    de: { btn: "Vorschlag", title: "Was fällt dir auf?", sub: "Jeder Hinweis hilft. Wo du gerade bist, wird automatisch mitgeschickt.", bug: "Fehler", idea: "Idee", like: "Gefällt mir", ph: "Was ist passiert? Was wünschst du dir?", send: "Senden", thanks: "Danke! Dein Hinweis ist angekommen.", err: "Senden ging gerade nicht – bitte später noch einmal.", empty: "Bitte schreib kurz etwas dazu.", close: "Schließen" },
    en: { btn: "Suggestion", title: "What do you notice?", sub: "Every hint helps. Where you are right now is sent along automatically.", bug: "Bug", idea: "Idea", like: "I like it", ph: "What happened? What would you like?", send: "Send", thanks: "Thank you! Your note has arrived.", err: "Sending didn't work – please try again later.", empty: "Please write a few words.", close: "Close" },
    es: { btn: "Sugerencia", title: "¿Qué has notado?", sub: "Cada comentario ayuda. Dónde estás ahora se envía automáticamente.", bug: "Error", idea: "Idea", like: "Me gusta", ph: "¿Qué ha pasado? ¿Qué te gustaría?", send: "Enviar", thanks: "¡Gracias! Tu comentario ha llegado.", err: "No se pudo enviar; inténtalo más tarde.", empty: "Escribe algo, por favor.", close: "Cerrar" },
    zh: { btn: "建议", title: "你发现了什么？", sub: "每条意见都有帮助。你当前所在的页面会自动一起发送。", bug: "错误", idea: "想法", like: "喜欢", ph: "发生了什么？你希望有什么？", send: "发送", thanks: "谢谢！你的意见已收到。", err: "暂时无法发送，请稍后再试。", empty: "请写几句话。", close: "关闭" },
    fr: { btn: "Suggestion", title: "Qu’est-ce que tu remarques ?", sub: "Chaque remarque aide. L’endroit où tu te trouves est envoyé automatiquement.", bug: "Bug", idea: "Idée", like: "J’aime", ph: "Que s’est-il passé ? Que souhaites-tu ?", send: "Envoyer", thanks: "Merci ! Ta remarque est bien arrivée.", err: "L’envoi n’a pas marché – réessaie plus tard.", empty: "Écris quelques mots, s’il te plaît.", close: "Fermer" },
    ru: { btn: "Предложение", title: "Что ты заметил?", sub: "Любая подсказка помогает. Где ты сейчас, отправится автоматически.", bug: "Ошибка", idea: "Идея", like: "Нравится", ph: "Что случилось? Чего бы ты хотел?", send: "Отправить", thanks: "Спасибо! Сообщение получено.", err: "Отправить не получилось – попробуй позже.", empty: "Напиши, пожалуйста, пару слов.", close: "Закрыть" },
    ar: { btn: "اقتراح", title: "ماذا لاحظت؟", sub: "كل ملاحظة تساعد. يُرسل مكانك الحالي تلقائيًا.", bug: "خطأ", idea: "فكرة", like: "أعجبني", ph: "ماذا حدث؟ ماذا تتمنى؟", send: "إرسال", thanks: "شكرًا! وصلت ملاحظتك.", err: "تعذّر الإرسال – حاول لاحقًا.", empty: "اكتب بضع كلمات من فضلك.", close: "إغلاق" },
    ja: { btn: "提案", title: "気づいたことは？", sub: "どんなことでも助かります。いま開いている場所は自動で一緒に送られます。", bug: "不具合", idea: "アイデア", like: "いいね", ph: "何が起きましたか？どうなってほしいですか？", send: "送信", thanks: "ありがとうございます！届きました。", err: "送信できませんでした。あとでもう一度お試しください。", empty: "少し書いてください。", close: "閉じる" },
    pt: { btn: "Sugestão", title: "O que você percebeu?", sub: "Toda dica ajuda. O lugar onde você está é enviado automaticamente.", bug: "Erro", idea: "Ideia", like: "Gostei", ph: "O que aconteceu? O que você gostaria?", send: "Enviar", thanks: "Obrigado! Sua mensagem chegou.", err: "Não foi possível enviar – tente mais tarde.", empty: "Escreva algumas palavras, por favor.", close: "Fechar" },
    it: { btn: "Suggerimento", title: "Che cosa noti?", sub: "Ogni segnalazione aiuta. Il punto in cui ti trovi viene inviato automaticamente.", bug: "Errore", idea: "Idea", like: "Mi piace", ph: "Che cosa è successo? Che cosa vorresti?", send: "Invia", thanks: "Grazie! La tua segnalazione è arrivata.", err: "L’invio non è riuscito – riprova più tardi.", empty: "Scrivi qualcosa in breve.", close: "Chiudi" }
  };
  function lang(){ var l = window.MS_MATH_LANG; try { l = localStorage.getItem("msMathLang") || l; } catch(e){} l = String(l || "de").slice(0, 2); return TX[l] ? l : "de"; }
  function T(k){ return (TX[lang()] || TX.de)[k] || TX.de[k]; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M4 5h16v11H9l-5 4z"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8 9h8M8 12.5h5"/></svg>';
  var css = document.createElement("style");
  css.textContent =
    ".ms-vs-btn{width:28px;height:28px;border-radius:50%;border:2px solid #1565c0;background:#fff;color:#1565c0;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center}.ms-vs-btn svg{width:17px;height:17px}.ms-vs-btn:hover{background:#e8f1ff}" +
    ".ms-vs-solo{position:fixed;right:6px;bottom:56px;z-index:2147482900;width:36px;height:36px;box-shadow:0 2px 8px rgba(0,0,0,.18)}" +
    ".ms-vs-txt{display:inline-flex;align-items:center;gap:6px;margin:10px auto 0;padding:8px 14px;border-radius:999px;border:2px solid #1565c0;background:#fff;color:#1565c0;font:700 15px system-ui,sans-serif;cursor:pointer}.ms-vs-txt svg{width:18px;height:18px}" +
    ".ms-vs-ov{position:fixed;inset:0;z-index:2147483300;background:rgba(10,20,40,.55);overflow-y:auto;display:flex;align-items:flex-start;justify-content:center;padding:16px;box-sizing:border-box}" +
    ".ms-vs-card{position:relative;width:min(460px,100%);margin:auto;background:#fff;color:#1a2233;border-radius:18px;padding:18px 18px 16px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:16px/1.45 system-ui,sans-serif;max-height:90vh;max-height:90dvh;overflow-y:auto;box-sizing:border-box}" +
    ".ms-vs-card h2{margin:0 0 4px;font-size:20px;color:#1565c0}.ms-vs-card p{margin:4px 0 10px;color:#4f5b6e;font-size:14px}" +
    ".ms-vs-x{position:absolute;top:8px;inset-inline-end:8px;width:34px;height:34px;border-radius:50%;border:2px solid #b0b0b8;background:#fff;color:#1a2233;font:700 18px/1 system-ui;cursor:pointer}" +
    ".ms-vs-k{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.ms-vs-k button{padding:7px 12px;border-radius:999px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;font:700 15px system-ui,sans-serif;cursor:pointer}" +
    ".ms-vs-k button[aria-pressed=true]{background:#1565c0;border-color:#1565c0;color:#fff}" +
    ".ms-vs-card textarea{width:100%;min-height:110px;box-sizing:border-box;font:16px system-ui,sans-serif;padding:9px 11px;border:2px solid #b0b0b8;border-radius:10px;color:#1a2233;background:#fff;resize:vertical}" +
    ".ms-vs-go{margin-top:10px;padding:10px 20px;border-radius:12px;border:0;background:#1565c0;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer}.ms-vs-go:disabled{opacity:.6}" +
    ".ms-vs-msg{font-weight:700;margin-top:8px;min-height:1em}.ms-vs-msg.gut{color:#15803d}.ms-vs-msg.schlecht{color:#b91c1c}" +
    "@media print{.ms-vs-btn,.ms-vs-txt,.ms-vs-ov{display:none!important}}";
  document.head.appendChild(css);

  function kontext(){
    var c = { site: "mathe" }, ua = navigator.userAgent || "";
    c.path = location.pathname + location.search.replace(/([?&])aufg=[^&]*/, "$1") + location.hash;
    try { var t = document.querySelector('[role="tab"][aria-selected="true"]'); if(t) c.tab = (t.getAttribute("data-tab") || t.textContent || "").trim().slice(0, 40); } catch(e){}
    c.ui = lang(); c.vw = window.innerWidth; c.vh = window.innerHeight; c.dpr = Math.round((window.devicePixelRatio || 1) * 100) / 100;
    try { c.zoom = Math.round((parseFloat(document.body.style.zoom) || 1) * 100); } catch(e){}
    c.os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "?";
    c.browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "?";
    try { c.app = !!(window.MS_KONTO && MS_KONTO.istApp); var v = window.MS_KONTO && MS_KONTO.verbindung(); c.login = !!(v && v.sitzung); } catch(e){}
    return c;
  }
  var art = "idea";
  function zu(){ var o = document.getElementById("msVsOv"); if(o) o.remove(); document.removeEventListener("keydown", esc_); }
  function esc_(e){ if(e.key === "Escape") zu(); }
  function oeffnen(){
    zu();
    var ov = document.createElement("div"); ov.className = "ms-vs-ov"; ov.id = "msVsOv";
    ov.innerHTML = '<div class="ms-vs-card" role="dialog" aria-modal="true" aria-labelledby="msVsH"><button type="button" class="ms-vs-x" aria-label="' + esc(T("close")) + '">×</button>' +
      '<h2 id="msVsH">' + esc(T("title")) + "</h2><p>" + esc(T("sub")) + '</p><div class="ms-vs-k">' +
      ["bug", "idea", "like"].map(function(k){ return '<button type="button" data-k="' + k + '" aria-pressed="' + (art === k) + '">' + esc(T(k)) + "</button>"; }).join("") +
      '</div><textarea id="msVsT" maxlength="2000" placeholder="' + esc(T("ph")) + '"></textarea><button type="button" class="ms-vs-go" id="msVsGo">' + esc(T("send")) + '</button><div class="ms-vs-msg" id="msVsMsg" role="status"></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function(e){ if(e.target === ov) zu(); });
    ov.querySelector(".ms-vs-x").addEventListener("click", zu);
    ov.querySelectorAll("[data-k]").forEach(function(b){ b.addEventListener("click", function(){ art = b.dataset.k; ov.querySelectorAll("[data-k]").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); }); });
    ov.querySelector("#msVsGo").addEventListener("click", senden);
    document.addEventListener("keydown", esc_);
    setTimeout(function(){ try { ov.querySelector("#msVsT").focus(); } catch(e){} }, 50);
  }
  function senden(){
    var t = document.getElementById("msVsT"), m = document.getElementById("msVsMsg"), go = document.getElementById("msVsGo");
    var txt = (t.value || "").trim();
    if(!txt){ m.className = "ms-vs-msg schlecht"; m.textContent = T("empty"); return; }
    go.disabled = true;
    var fehler = function(){ go.disabled = false; m.className = "ms-vs-msg schlecht"; m.textContent = T("err"); };
    if(!window.MS_KONTO || !MS_KONTO.client){ fehler(); return; }
    MS_KONTO.client().then(function(cl){ return cl.rpc("submit_app_feedback", { p_kind: art, p_text: txt.slice(0, 2000), p_context: kontext(), p_ui: lang() }); })
      .then(function(r){ if(r.error || r.data === false){ fehler(); return; }
        m.className = "ms-vs-msg gut"; m.textContent = T("thanks"); t.value = ""; setTimeout(zu, 1600); }, fehler);
  }
  window.msVorschlag = oeffnen;
  function knopf(){
    if(document.querySelector(".ms-vs-btn")) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "ms-vs-btn"; b.title = T("btn"); b.setAttribute("aria-label", T("btn")); b.innerHTML = SVG;
    b.addEventListener("click", oeffnen);
    var leiste = document.querySelector(".ms-zl");
    if(leiste) leiste.appendChild(b); else { b.classList.add("ms-vs-solo"); document.body.appendChild(b); }
    // Startseite: zusätzlich gut sichtbar als Text-Knopf unten
    var fuss = document.getElementById("msVsFuss");
    if(fuss && !fuss.firstChild){ var t = document.createElement("button"); t.type = "button"; t.className = "ms-vs-txt"; t.innerHTML = SVG + "<span></span>"; t.querySelector("span").textContent = T("btn"); t.addEventListener("click", oeffnen); fuss.appendChild(t); }
  }
  // Beschriftung bei Sprachwechsel (Startseite: Flaggen-Knöpfe ändern msMathLang)
  document.addEventListener("click", function(e){ if(e.target && e.target.closest && e.target.closest("[data-l], .langs button, .lang-btn")) setTimeout(function(){ var b = document.querySelector(".ms-vs-btn"); if(b){ b.title = T("btn"); b.setAttribute("aria-label", T("btn")); } var s = document.querySelector(".ms-vs-txt span"); if(s) s.textContent = T("btn"); }, 50); }, true);
  function warte(n){ if(document.querySelector(".ms-zl") || n <= 0) knopf(); else setTimeout(function(){ warte(n - 1); }, 100); }
  if(document.body) warte(20); else document.addEventListener("DOMContentLoaded", function(){ warte(20); });
})();
