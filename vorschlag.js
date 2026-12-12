// ============================================================
// vorschlag.js – 12.12.2026 (Wunsch Markus): Knopf „💬 Vorschlag“ unten links wie in vocabBoss.
// Art (Fehler / Idee / Gefällt mir) + Text; mitgeschickt wird automatisch, wo man gerade ist
// (App „mathe“, Seite, offener Reiter, Sprache, Bildschirm, Gerät). Gleiche Tabelle wie vocabBoss
// (app_feedback, RPC submit_app_feedback) – erscheint dort im Profil unter „Vorschläge & Bewertungen“.
// Geladen von home-button.js (alle Seiten außer eingebettet).
// ============================================================
(function(){
  if(window.MS_EMBED || window.__msFb) return; window.__msFb = true;
  var URL_ = "https://bquxcyjcybpfwujtovng.supabase.co", KEY = "sb_publishable_OyNRNaYaf3EqrY9fHoKHrA_mmR1Lby_", TOKEN = "sb-bquxcyjcybpfwujtovng-auth-token";
  var TX = {
  "de": {
  "btn": "Vorschlag",
  "title": "Was fällt dir auf?",
  "sub": "Wir testen miStudia Mathe gerade – jeder Hinweis hilft. Wo du gerade bist, wird automatisch mitgeschickt.",
  "bug": "🐞 Fehler",
  "idea": "💡 Idee",
  "like": "👍 Gefällt mir",
  "ph": "Was ist passiert? Was wünschst du dir?",
  "send": "Senden",
  "close": "Schließen",
  "thanks": "Danke! Dein Hinweis ist angekommen.",
  "err": "Senden ging gerade nicht – bitte später noch einmal.",
  "empty": "Bitte schreib kurz etwas dazu."
  },
  "en": {
  "btn": "Suggestion",
  "title": "What do you notice?",
  "sub": "We are testing miStudia Mathe right now – every hint helps. Where you are right now is sent along automatically.",
  "bug": "🐞 Bug",
  "idea": "💡 Idea",
  "like": "👍 I like it",
  "ph": "What happened? What would you like?",
  "send": "Send",
  "close": "Close",
  "thanks": "Thank you! Your note has arrived.",
  "err": "Sending didn't work – please try again later.",
  "empty": "Please write a few words."
  },
  "es": {
  "btn": "Sugerencia",
  "title": "¿Qué has notado?",
  "sub": "Estamos probando miStudia Mathe: cada comentario ayuda. Dónde estás ahora se envía automáticamente.",
  "bug": "🐞 Error",
  "idea": "💡 Idea",
  "like": "👍 Me gusta",
  "ph": "¿Qué ha pasado? ¿Qué te gustaría?",
  "send": "Enviar",
  "close": "Cerrar",
  "thanks": "¡Gracias! Tu comentario ha llegado.",
  "err": "No se pudo enviar; inténtalo más tarde.",
  "empty": "Escribe algo, por favor."
  },
  "zh": {
  "btn": "建议",
  "title": "你发现了什么？",
  "sub": "我们正在测试 miStudia Mathe——每条意见都有帮助。你当前所在的页面会自动一起发送。",
  "bug": "🐞 错误",
  "idea": "💡 想法",
  "like": "👍 喜欢",
  "ph": "发生了什么？你希望有什么？",
  "send": "发送",
  "close": "关闭",
  "thanks": "谢谢！你的意见已收到。",
  "err": "暂时无法发送，请稍后再试。",
  "empty": "请写几句话。"
  },
  "fr": {
  "btn": "Suggestion",
  "title": "Qu’est-ce que tu remarques ?",
  "sub": "Nous testons miStudia Mathe en ce moment – chaque remarque aide. L’endroit où tu te trouves est envoyé automatiquement.",
  "bug": "🐞 Bug",
  "idea": "💡 Idée",
  "like": "👍 J’aime",
  "ph": "Que s’est-il passé ? Que souhaites-tu ?",
  "send": "Envoyer",
  "close": "Fermer",
  "thanks": "Merci ! Ta remarque est bien arrivée.",
  "err": "L’envoi n’a pas marché – réessaie plus tard.",
  "empty": "Écris quelques mots, s’il te plaît."
  },
  "ru": {
  "btn": "Предложение",
  "title": "Что ты заметил?",
  "sub": "Мы сейчас тестируем miStudia Mathe – любая подсказка помогает. Где ты сейчас, отправится автоматически.",
  "bug": "🐞 Ошибка",
  "idea": "💡 Идея",
  "like": "👍 Нравится",
  "ph": "Что случилось? Чего бы ты хотел?",
  "send": "Отправить",
  "close": "Закрыть",
  "thanks": "Спасибо! Сообщение получено.",
  "err": "Отправить не получилось – попробуй позже.",
  "empty": "Напиши, пожалуйста, пару слов."
  },
  "ar": {
  "btn": "اقتراح",
  "title": "ماذا لاحظت؟",
  "sub": "نختبر miStudia Mathe الآن – كل ملاحظة تساعد. يُرسل مكانك الحالي في التطبيق تلقائيًا.",
  "bug": "🐞 خطأ",
  "idea": "💡 فكرة",
  "like": "👍 أعجبني",
  "ph": "ماذا حدث؟ ماذا تتمنى؟",
  "send": "إرسال",
  "close": "إغلاق",
  "thanks": "شكرًا! وصلت ملاحظتك.",
  "err": "تعذّر الإرسال – حاول لاحقًا.",
  "empty": "اكتب بضع كلمات من فضلك."
  },
  "ja": {
  "btn": "提案",
  "title": "気づいたことは？",
  "sub": "いま miStudia Mathe をテスト中です。どんなことでも助かります。いま開いている場所は自動で一緒に送られます。",
  "bug": "🐞 不具合",
  "idea": "💡 アイデア",
  "like": "👍 いいね",
  "ph": "何が起きましたか？どうなってほしいですか？",
  "send": "送信",
  "close": "閉じる",
  "thanks": "ありがとうございます！届きました。",
  "err": "送信できませんでした。あとでもう一度お試しください。",
  "empty": "少し書いてください。"
  },
  "pt": {
  "btn": "Sugestão",
  "title": "O que você percebeu?",
  "sub": "Estamos testando o miStudia Mathe – toda dica ajuda. O lugar onde você está é enviado automaticamente.",
  "bug": "🐞 Erro",
  "idea": "💡 Ideia",
  "like": "👍 Gostei",
  "ph": "O que aconteceu? O que você gostaria?",
  "send": "Enviar",
  "close": "Fechar",
  "thanks": "Obrigado! Sua mensagem chegou.",
  "err": "Não foi possível enviar – tente mais tarde.",
  "empty": "Escreva algumas palavras, por favor."
  },
  "it": {
  "btn": "Suggerimento",
  "title": "Che cosa noti?",
  "sub": "Stiamo testando miStudia Mathe – ogni segnalazione aiuta. Il punto in cui ti trovi viene inviato automaticamente.",
  "bug": "🐞 Errore",
  "idea": "💡 Idea",
  "like": "👍 Mi piace",
  "ph": "Che cosa è successo? Che cosa vorresti?",
  "send": "Invia",
  "close": "Chiudi",
  "thanks": "Grazie! La tua segnalazione è arrivata.",
  "err": "L’invio non è riuscito – riprova più tardi.",
  "empty": "Scrivi qualcosa in breve."
  }
  };
  var L = window.MS_MATH_LANG || "de"; if(!TX[L]) L = "en";
  function t(k){ return (TX[L] || TX.en)[k] || TX.en[k] || k; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var css = ".msfb-fab{position:fixed;left:14px;bottom:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:9000;border:0;border-radius:999px;padding:10px 16px;min-height:44px;background:#0B1E3F;color:#fff;font:700 14.5px/1 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 6px 18px rgba(11,30,63,.35);cursor:pointer}" +
    ".msfb-fab:hover{background:#1E6FE8}.msfb-fab:focus-visible{outline:3px solid #3BEAD6;outline-offset:3px}" +
    "@media (max-width:700px){.msfb-fab{padding:8px 12px;min-height:38px;font-size:13px;left:10px;bottom:10px}}@media print{.msfb-fab{display:none!important}}" +
    "body.night .msfb-fab,html.ms-night .msfb-fab,html.night .msfb-fab{background:#1E6FE8}" +
    ".msfb-ov{position:fixed;inset:0;z-index:2147483600;background:rgba(11,30,63,.55);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:4vh 10px;box-sizing:border-box}" +
    ".msfb-card{position:relative;width:100%;max-width:560px;background:#fff;color:#1b2340;border-radius:18px;padding:18px 18px 20px;box-shadow:0 14px 40px rgba(0,0,0,.3);font-family:system-ui,-apple-system,Segoe UI,sans-serif;text-align:start;max-height:90vh;max-height:90dvh;overflow-y:auto;box-sizing:border-box}" +
    ".msfb-card h2{margin:0 44px 8px 0;font:700 21px/1.25 system-ui,sans-serif;color:#0B1E3F}.msfb-ov[dir=rtl] .msfb-card h2{margin:0 0 8px 44px}" +
    ".msfb-x{position:absolute;top:12px;inset-inline-end:12px;width:36px;height:36px;border-radius:50%;border:2px solid #b0b0b8;background:#fff;color:#1b2340;font:700 16px/1 system-ui,sans-serif;cursor:pointer;padding:0}" +
    ".msfb-sub{color:#4f5b6e;font-size:14px;margin:0 0 10px}.msfb-kinds{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}" +
    ".msfb-kinds button{border:1.5px solid #b0b0b8;background:#fff;color:#1b2340;border-radius:999px;padding:6px 14px;font:700 14px/1.2 system-ui,sans-serif;cursor:pointer}" +
    ".msfb-kinds button.on{background:#1E6FE8;border-color:#1E6FE8;color:#fff}" +
    ".msfb-text{width:100%;box-sizing:border-box;border:1.5px solid #b0b0b8;border-radius:12px;padding:10px 12px;font:15px/1.4 system-ui,sans-serif;color:#1b2340;background:#fff;margin:0 0 8px;resize:vertical;min-height:96px}" +
    ".msfb-msg{min-height:1.2em;margin:4px 0 8px;font-weight:700;color:#0d7d70}" +
    ".msfb-send{border:0;border-radius:12px;padding:10px 18px;min-height:44px;background:linear-gradient(135deg,#3BEAD6,#17C3B2);color:#0B1E3F;font:800 15px/1 system-ui,sans-serif;cursor:pointer}.msfb-send:disabled{opacity:.6}" +
    "body.night .msfb-card,html.ms-night .msfb-card,html.night .msfb-card{background:#141C2F;color:#E8EEFA}body.night .msfb-card h2,html.ms-night .msfb-card h2,html.night .msfb-card h2{color:#FFFFFF}" +
    "body.night .msfb-sub,html.ms-night .msfb-sub,html.night .msfb-sub{color:#C8D4EE}body.night .msfb-msg,html.ms-night .msfb-msg,html.night .msfb-msg{color:#6FE3D0}" +
    "body.night .msfb-text,body.night .msfb-kinds button,body.night .msfb-x,html.ms-night .msfb-text,html.ms-night .msfb-kinds button,html.ms-night .msfb-x,html.night .msfb-text,html.night .msfb-kinds button,html.night .msfb-x{background:#0F1B33;color:#FFFFFF;border-color:#6F7A90}" +
    "body.night .msfb-kinds button.on,html.ms-night .msfb-kinds button.on,html.night .msfb-kinds button.on{background:#1E6FE8;border-color:#9CC3FF}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function token(){ try { var v = JSON.parse(localStorage.getItem(TOKEN) || "null"); return v && v.access_token && v.expires_at * 1000 > Date.now() ? v.access_token : null; } catch(e){ return null; } }
  function ctx(){
    var c = { app: "mathe", path: location.pathname + location.search + location.hash, title: (document.title || "").slice(0, 120), ui: L };
    try { var tab = document.querySelector("[role=tab][aria-selected=true], .tab.active, .tabs .on, button.active"); if(tab) c.tab = (tab.textContent || "").trim().slice(0, 60); } catch(e){}
    c.vw = window.innerWidth; c.vh = window.innerHeight; c.dpr = Math.round((window.devicePixelRatio || 1) * 100) / 100;
    c.night = document.body.classList.contains("night") || document.documentElement.classList.contains("ms-night");
    try { c.twa = sessionStorage.getItem("msMathApp") === "1"; } catch(e){}
    var ua = navigator.userAgent || "";
    c.os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "?";
    c.browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "?";
    c.login = !!token();
    return c;
  }
  var kind = "idea";
  function close(){ var o = document.getElementById("msfbOv"); if(o) o.remove(); var f = document.getElementById("msfbFab"); if(f) f.focus(); }
  function open(){
    var c0 = ctx();   // Zustand VOR dem Fenster
    close();
    var ov = document.createElement("div"); ov.id = "msfbOv"; ov.className = "msfb-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.dir = L === "ar" ? "rtl" : "ltr";
    ov.innerHTML = '<div class="msfb-card"><button type="button" class="msfb-x" aria-label="' + esc(t("close")) + '" title="' + esc(t("close")) + '">✕</button>' +
      "<h2>" + esc(t("title")) + '</h2><p class="msfb-sub">' + esc(t("sub")) + "</p>" +
      '<div class="msfb-kinds" role="group">' + ["bug", "idea", "like"].map(function(k){ return '<button type="button" data-k="' + k + '" class="' + (k === kind ? "on" : "") + '" aria-pressed="' + (k === kind) + '">' + esc(t(k)) + "</button>"; }).join("") + "</div>" +
      '<textarea class="msfb-text" maxlength="2000" rows="5" placeholder="' + esc(t("ph")) + '"></textarea><p class="msfb-msg" aria-live="polite"></p>' +
      '<button type="button" class="msfb-send">' + esc(t("send")) + "</button></div>";
    document.body.appendChild(ov);
    ov.addEventListener("click", function(e){ if(e.target === ov || e.target.closest(".msfb-x")) close(); });
    ov.querySelectorAll("[data-k]").forEach(function(b){ b.onclick = function(){ kind = b.dataset.k; ov.querySelectorAll("[data-k]").forEach(function(x){ var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); }; });
    var send = ov.querySelector(".msfb-send"), msg = ov.querySelector(".msfb-msg"), ta = ov.querySelector(".msfb-text");
    send.onclick = function(){
      var txt = ta.value.trim(); if(!txt){ msg.textContent = t("empty"); return; }
      send.disabled = true;
      var h = { apikey: KEY, "Content-Type": "application/json" }, tk = token(); if(tk) h.Authorization = "Bearer " + tk;
      fetch(URL_ + "/rest/v1/rpc/submit_app_feedback", { method: "POST", headers: h, body: JSON.stringify({ p_kind: kind, p_text: txt, p_context: c0, p_ui: L }) })
        .then(function(r){ return r.ok ? r.json() : false; }).catch(function(){ return false; })
        .then(function(ok){ send.disabled = false; if(ok === true){ msg.textContent = t("thanks"); ta.value = ""; setTimeout(close, 1600); } else msg.textContent = t("err"); });
    };
    setTimeout(function(){ ta.focus(); }, 30);
  }
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && document.getElementById("msfbOv")) close(); });
  var fab = document.createElement("button"); fab.type = "button"; fab.id = "msfbFab"; fab.className = "msfb-fab";
  fab.textContent = "💬 " + t("btn"); fab.setAttribute("aria-haspopup", "dialog"); fab.onclick = open;
  document.body.appendChild(fab);
  // Feste Leisten unten (z. B. Befehlsleiste der Waage auf dem Handy): Knopf darüber setzen, damit er nichts verdeckt
  function lift(){
    try {
      var vh = window.innerHeight, top = vh, all = document.body.getElementsByTagName("*");
      for(var i = 0; i < all.length; i++){
        var el = all[i]; if(el === fab || fab.contains(el) || el.id === "msfbOv" || el.closest("#msfbOv")) continue;
        var cs = getComputedStyle(el); if(cs.position !== "fixed" && cs.position !== "sticky") continue;
        if(cs.display === "none" || cs.visibility === "hidden") continue;
        var r = el.getBoundingClientRect(); if(!r.width || !r.height || r.height > vh * 0.5) continue;
        if(r.bottom >= vh - 4 && r.left < 190 && r.right > 0) top = Math.min(top, r.top);
      }
      fab.style.bottom = top < vh ? (vh - top + 10) + "px" : "";
    } catch(e){}
  }
  var lt = 0; function soon(){ clearTimeout(lt); lt = setTimeout(lift, 400); }
  setTimeout(lift, 1200); window.addEventListener("resize", soon); document.addEventListener("click", soon, true);
})();
