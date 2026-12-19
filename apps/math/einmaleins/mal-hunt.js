// ============================================================
// 🆕 01.12.2026 – Matrix-Jagd fürs Einmaleins (Wunsch Markus)
// Spielmodus wie Multiple Choice in VocabBoss (Punkte, Herzen, Countdown, Serie) – Motor: /matrix-hunt.js
// (dieselbe Datei wie in VocabBoss). Matrix 1–10 × 1–10, jede Aufgabe einmal, solange die Herzen reichen.
// Keine eigenen Listen, keine Statistik, keine Fehler-Matrix (Wunsch Markus).
// Bestenliste: Global (nur mit VocabBoss-Konto angemeldet eintragbar, SQL vocabboss/matrix_hunt.sql) + „Ich“ (dieses Gerät).
// Rekord + „Ich“-Ergebnisse werden mit dem Konto abgeglichen (get/save_matrix_hunt_sync; seit 10.12. auch nur mit Kopplungs-Code: matrix_hunt_code.sql).
// Richtige Antworten zählen wie andere Aufgaben (window.msRichtig → Dogdex-Tag in VocabBoss).
// ============================================================
(function(){
  if(typeof MatrixHunt === "undefined") return;
  var MT = {
    de: { play: "Matrix-Jagd spielen", sub: "Einmaleins als Spiel: Punkte, Herzen, Countdown – wie schnell bist du?", title: "Einmaleins", lab: "Einmaleins 1–10", name: "1 × 1 bis 10 × 10" },
    en: { play: "Play Matrix Hunt", sub: "Times tables as a game: points, hearts, countdown – how fast are you?", title: "Times tables", lab: "Times tables 1–10", name: "1 × 1 to 10 × 10" },
    es: { play: "Jugar a la caza de la matriz", sub: "Las tablas como juego: puntos, corazones, cuenta atrás – ¿qué tan rápido eres?", title: "Tablas", lab: "Tablas 1–10", name: "1 × 1 a 10 × 10" },
    zh: { play: "玩矩阵追击", sub: "乘法表游戏：分数、红心、倒计时——你有多快？", title: "乘法表", lab: "乘法表 1–10", name: "1 × 1 到 10 × 10" },
    fr: { play: "Jouer à la chasse à la matrice", sub: "Les tables en jeu : points, cœurs, compte à rebours – tu vas vite ?", title: "Tables", lab: "Tables 1–10", name: "1 × 1 à 10 × 10" },
    ru: { play: "Играть в охоту по матрице", sub: "Таблица умножения как игра: очки, сердца, отсчёт – насколько ты быстр?", title: "Таблица умножения", lab: "Таблица умножения 1–10", name: "от 1 × 1 до 10 × 10" },
    ar: { play: "العب مطاردة المصفوفة", sub: "جدول الضرب كلعبة: نقاط وقلوب وعد تنازلي – ما مدى سرعتك؟", title: "جدول الضرب", lab: "جدول الضرب 1–10", name: "من 1 × 1 إلى 10 × 10" },
    ja: { play: "マトリックス・ハントで遊ぶ", sub: "九九をゲームで：ポイント・ハート・カウントダウン – どれだけ速い？", title: "九九", lab: "九九 1–10", name: "1 × 1 〜 10 × 10" },
    pt: { play: "Jogar caça à matriz", sub: "A tabuada como jogo: pontos, corações, contagem regressiva – você é rápido?", title: "Tabuada", lab: "Tabuada 1–10", name: "1 × 1 a 10 × 10" },
    it: { play: "Gioca alla caccia alla matrice", sub: "Le tabelline come gioco: punti, cuori, conto alla rovescia – quanto sei veloce?", title: "Tabelline", lab: "Tabelline 1–10", name: "da 1 × 1 a 10 × 10" }
  };
  // 09.12.2026 (Wunsch Markus): dieselbe Jagd fürs große Einmaleins (/grosses-einmaleins/, Seite setzt window.MS_GE_PAGE) –
  // Reihen 11–20 mal 1–10, Reihenwahl aus localStorage „msGERows“ (Startseite im Diplom-Reiter), eigene Bestenliste (Variante „g…“)
  var GR = !!window.MS_GE_PAGE;
  var MTG = {
    de: { title: "Großes Einmaleins", lab: "Großes Einmaleins 11–20", name: "11 × 1 bis 20 × 10" },
    en: { title: "Big times tables", lab: "Big times tables 11–20", name: "11 × 1 to 20 × 10" },
    es: { title: "Tablas grandes", lab: "Tablas grandes 11–20", name: "11 × 1 a 20 × 10" },
    zh: { title: "大乘法表", lab: "大乘法表 11–20", name: "11 × 1 到 20 × 10" },
    fr: { title: "Grandes tables", lab: "Grandes tables 11–20", name: "11 × 1 à 20 × 10" },
    ru: { title: "Большая таблица умножения", lab: "Большая таблица 11–20", name: "от 11 × 1 до 20 × 10" },
    ar: { title: "جدول الضرب الكبير", lab: "جدول الضرب الكبير 11–20", name: "من 11 × 1 إلى 20 × 10" },
    ja: { title: "大きなかけ算", lab: "大きなかけ算 11–20", name: "11 × 1 〜 20 × 10" },
    pt: { title: "Tabuada grande", lab: "Tabuada grande 11–20", name: "11 × 1 a 20 × 10" },
    it: { title: "Tabelline grandi", lab: "Tabelline grandi 11–20", name: "da 11 × 1 a 20 × 10" }
  };
  if(GR) Object.keys(MT).forEach(function(l){ Object.assign(MT[l], MTG[l] || MTG.en); });
  var LS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  function ui(){ var l = "de"; try { l = (typeof aktivSprache !== "undefined" && aktivSprache) || localStorage.getItem("msMathLang") || document.documentElement.lang || "de"; } catch(e){} l = String(l).slice(0, 2); return LS.indexOf(l) >= 0 ? l : "de"; }
  // 🆕 01.12.2026: Aufgabe vorlesen („7 mal 8“), nach der Antwort das Ergebnis („56“) – in der Menüsprache
  var SAY = { de: ["mal", "ist", "de-DE"], en: ["times", "is", "en-US"], es: ["por", "son", "es-ES"], zh: ["乘", "等于", "zh-CN"], fr: ["fois", "font", "fr-FR"],
    ru: ["умножить на", "будет", "ru-RU"], ar: ["ضرب", "يساوي", "ar-SA"], ja: ["かける", "は", "ja-JP"], pt: ["vezes", "são", "pt-BR"], it: ["per", "fa", "it-IT"] };
  function say(text){
    try {
      if(!window.speechSynthesis) return;
      var L = ui(), u = new SpeechSynthesisUtterance(String(text)); u.lang = SAY[L][2];
      var v = speechSynthesis.getVoices().filter(function(x){ return x.lang && x.lang.toLowerCase().indexOf(L) === 0; })[0]; if(v) u.voice = v;
      speechSynthesis.speak(u);
    } catch(e){}
  }
  function mt(k){ return (MT[ui()] || MT.de)[k]; }

  function source(){
    var given = false;
    return { total: selRows().length * 10, next: function(){   // 15.12.2026: Gesamtzahl für „Frage x von y“
      if(given) return null; given = true;
      var rows = [], cols = [], cells = [], sel = selRows();
      for(var i = 1; i <= 10; i++){ cols.push(String(i)); }
      sel.forEach(function(x){ rows.push(String(x)); });
      // 03.12.2026: nur die gewählten Reihen (Startseite einmaleins/start.js) – Zeile = Reihe
      sel.forEach(function(a, ri){ for(var b = 1; b <= 10; b++){
        var r = a * b, pool = [], add = function(x){ if(x > 0 && x !== r && pool.indexOf(x) < 0) pool.push(x); };
        add((a + 1) * b); add((a - 1) * b); add(a * (b + 1)); add(a * (b - 1)); add(r + 10); add(r - 10); add(r + 1); add(r - 1); add(r + 2);
        var w = SAY[ui()] || SAY.de;
        // 01.12.: erst die Aufgabe vorlesen („7 mal 8“), nach der Antwort nur das Ergebnis („56“)
        cells.push({ r: ri, c: b - 1, ask: a + " × " + b + " = ?", answer: String(r), pool: pool.map(String), sayQ: a + " " + w[0] + " " + b, say: String(r) });
      } });
      return { name: mt("name"), rows: rows, cols: cols, cells: cells };
    } };
  }
  // 03.12.2026: Reihen-Auswahl + doppelte Antwortzeit (gesetzt von einmaleins/start.js)
  function selRows(){
    if(GR){ var g = null; try { g = JSON.parse(localStorage.getItem("msGERows") || "null"); } catch(e){}
      g = Array.isArray(g) ? g.map(Number).filter(function(x){ return x >= 11 && x <= 20; }) : [];
      return g.length && g.length < 10 ? g.sort(function(a, b){ return a - b; }) : [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]; }
    var r = null; try { r = window.EE_ROWS ? window.EE_ROWS() : null; } catch(e){} return (r && r.length) ? r.slice().sort(function(a, b){ return a - b; }) : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; }
  function doppelt(){ try { return localStorage.getItem("msEEDoppelt") === "1"; } catch(e){ return false; } }
  function variant(){
    var sel = selRows(), all = sel.length === 10, key = (GR ? "g" : "") + (all ? (GR ? "11-20" : "1-10") : "r" + sel.join(".")), lab = all ? mt("lab") : mt("title") + " " + sel.join(", ");
    if(doppelt()){ key += "-x2"; lab += " · ⏱ ×2"; }
    return { key: key, label: lab };
  }
  var HKEY = "mhHist:mal";
  function hist(){ try { return JSON.parse(localStorage.getItem(HKEY) || "[]") || []; } catch(e){ return []; } }
  function sitzung(){ try { var v = window.MS_KONTO && MS_KONTO.verbindung(); return !!(v && v.sitzung); } catch(e){ return false; } }
  function koppelCode(){ try { var v = window.MS_KONTO && MS_KONTO.verbindung(); return (v && !v.sitzung && v.code) || ""; } catch(e){ return ""; } }
  var myName = null;
  function nameOf(cl){
    if(myName) return Promise.resolve(myName);
    return cl.auth.getUser().then(function(r){
      var u = r && r.data && r.data.user; if(!u) return "?";
      return cl.from("profiles").select("username").eq("id", u.id).maybeSingle().then(function(p){
        myName = (p && p.data && p.data.username) || (u.email ? u.email.split("@")[0] : "?"); return myName;
      }, function(){ myName = u.email ? u.email.split("@")[0] : "?"; return myName; });
    });
  }
  // 17.12.2026 (Wunsch Markus): besten Rekord dieses Geräts (z. B. von vor der Anmeldung/Kopplung) einmal in die Bestenliste.
  //  Der Verlauf kennt nur die Punkte – für die Plausibilitätsprüfung im SQL wird die kleinste passende Zahl richtiger Antworten mitgeschickt.
  function nachtragen(o){
    try {
      var kc = sitzung() ? "" : koppelCode(); if(!sitzung() && !kc) return Promise.resolve();
      var best = 0; hist().forEach(function(x){ if(x.v === o.variant && x.m === o.mode && x.s > best) best = x.s; });
      if(!(best > 0)) return Promise.resolve();
      var key = "mhSent:mal:" + o.variant + ":" + o.mode + ":" + (kc || "s"), alt = +(localStorage.getItem(key) || 0);
      if(alt >= best) return Promise.resolve();
      var n = 0; while(n * 9 + Math.floor(n * (n + 1) / 4) < best && n < 5000) n++;
      return MS_KONTO.client().then(function(cl){
        if(kc) return cl.rpc("submit_matrix_hunt_code", { p_code: kc, p_variant: o.variant, p_mode: o.mode, p_score: best, p_correct: n });
        return nameOf(cl).then(function(nm){ return cl.rpc("submit_matrix_hunt", { p_app: "mal", p_variant: o.variant, p_mode: o.mode, p_grp: "", p_name: nm, p_score: best, p_correct: n }); });
      }).then(function(r){ if(r && !r.error) try { localStorage.setItem(key, String(best)); } catch(e){} }, function(){});
    } catch(e){ return Promise.resolve(); }
  }
  var board = {
    scopes: ["global", "me"],
    // 19.12.2026: ohne Kopplung Hinweis „So kommst du in die Bestenliste“ unter der Liste (konto.js)
    note: function(el){ if(el && window.MS_KONTO && MS_KONTO.hinweis) MS_KONTO.hinweis(el); },
    submit: function(o){
      var h = hist(); h.push({ v: o.variant, m: o.mode, s: o.score, d: Date.now() });
      try { localStorage.setItem(HKEY, JSON.stringify(h.slice(-200))); } catch(e){}
      if(!window.MS_KONTO) return null;
      // 18.12.2026 (Meldung Markus: neuer Eintrag stand doppelt in der globalen Liste): nach erfolgreichem Senden auch für
      // nachtragen() vermerken – sonst schickte nachtragen() beim anschließenden Laden der Liste dieselbe Runde ein zweites Mal.
      var merke = function(kc){ return function(r){ if(r && !r.error) try { var key = "mhSent:mal:" + o.variant + ":" + o.mode + ":" + (kc || "s");
        if(o.score > +(localStorage.getItem(key) || 0)) localStorage.setItem(key, String(o.score)); } catch(e){} return r; }; };
      // 17.12.2026: auch nur gekoppelt (Code aus VocabBoss) – SQL vocabboss/math_bestenliste_code.sql
      if(!sitzung()){ var kc = koppelCode(); if(!kc) return null;
        return MS_KONTO.client().then(function(cl){ return cl.rpc("submit_matrix_hunt_code", { p_code: kc, p_variant: o.variant, p_mode: o.mode, p_score: o.score, p_correct: o.correct }); }).then(merke(kc)); }
      return MS_KONTO.client().then(function(cl){
        return nameOf(cl).then(function(n){ return cl.rpc("submit_matrix_hunt", { p_app: "mal", p_variant: o.variant, p_mode: o.mode, p_grp: "", p_name: n, p_score: o.score, p_correct: o.correct }); });
      }).then(merke(""));
    },
    top: function(scope, o){
      if(scope === "me"){
        return hist().filter(function(x){ return x.v === o.variant && x.m === o.mode; }).sort(function(a, b){ return b.s - a.s; }).slice(0, 10)
          .map(function(x){ return { name: new Date(x.d).toLocaleDateString(ui()), score: x.s, me: true }; });
      }
      if(!window.MS_KONTO) return "login";
      return nachtragen(o).then(function(){ return MS_KONTO.client(); }).then(function(cl){
        var kc = sitzung() ? "" : koppelCode(), normal = function(){ return cl.rpc("get_matrix_hunt_top", { p_app: "mal", p_variant: o.variant, p_mode: o.mode, p_grp: "" }); };
        if(!kc) return normal();
        return cl.rpc("get_matrix_hunt_top_code", { p_code: kc, p_variant: o.variant, p_mode: o.mode }).then(function(r){ return r.error ? normal() : r; });
      }).then(function(r){
        if(r.error) throw r.error;
        return (r.data || []).map(function(x){ return { name: x.name, score: x.score, me: !!x.is_me, rank: x.rank }; });
      });
    }
  };
  // 🆕 01.12.2026: Rekord und „Ich“-Ergebnisse mit dem VocabBoss-Konto abgleichen (nur mit E-Mail-Anmeldung; SQL matrix_hunt.sql)
  var sync = {
    // 10.12.2026: auch nur mit Kopplungs-Code (ohne E-Mail, z. B. Android-App) – SQL vocabboss/matrix_hunt_code.sql
    pull: function(){
      if(!window.MS_KONTO) return null;
      var c = koppelCode();
      if(!sitzung() && !c) return null;
      return MS_KONTO.client().then(function(cl){ return sitzung() ? cl.rpc("get_matrix_hunt_sync", { p_app: "mal" }) : cl.rpc("get_matrix_hunt_sync_code", { p_code: c }); }).then(function(r){ return r.error ? null : r.data; });
    },
    push: function(b){
      if(!window.MS_KONTO) return null;
      var c = koppelCode();
      if(!sitzung() && !c) return null;
      return MS_KONTO.client().then(function(cl){ return sitzung() ? cl.rpc("save_matrix_hunt_sync", { p_app: "mal", p_data: b }) : cl.rpc("save_matrix_hunt_sync_code", { p_code: c, p_data: b }); });
    }
  };
  var cfg = {
    app: "mal", ui: ui, title: "", compact: true, askBig: true, numeric: true,
    variant: variant, timeFactor: function(){ return doppelt() ? 2 : 1; },
    newRound: source,
    check: function(i, a){ return String(i).replace(/\s+/g, "") === String(a); },
    onCorrect: function(){ try { if(window.msRichtig) window.msRichtig(); } catch(e){} },
    board: board, sync: sync, say: say,
    night: function(){ return document.body.classList.contains("nacht") || document.documentElement.classList.contains("nacht"); }
  };
  function open(){ cfg.title = mt("title"); MatrixHunt.open(cfg); }
  window.malHuntOpen = open;
  // 03.12.2026: für die Startseite (einmaleins/start.js): Rekord + Bestenliste der aktuellen Variante
  window.malHuntInfo = function(){
    var v = variant(), m = "choice"; try { m = localStorage.getItem("mhMode:mal") === "type" ? "type" : "choice"; } catch(e){}
    var rec = 0; try { rec = parseInt(localStorage.getItem("mhRec:mal:" + v.key + ":" + m), 10) || 0; } catch(e){}
    return { variant: v, mode: m, rec: rec, top: function(){ return Promise.resolve(board.top("global", { variant: v.key, mode: m })); } };
  };
  function texts(){ var b = document.getElementById("mhMalEntry"); if(!b) return; b.querySelector("span").textContent = mt("play"); b.querySelector(".mh-entry-sub").textContent = mt("sub"); }
  function mount(){
    if(document.getElementById("mhMalEntry")) return;
    var tb = document.querySelector(".toolbar"); if(!tb) return;
    var box = document.createElement("div"); box.id = "mhMalEntry"; box.className = "mh-entry";
    box.innerHTML = '<button type="button" class="mh-entry-btn"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span></span></button><p class="mh-entry-sub"></p>';
    box.querySelector("button").addEventListener("click", open);
    tb.parentNode.insertBefore(box, tb.nextSibling);
    texts();
    // Sprache wechselt ohne Neuladen (sprache(s) in index.html)
    if(typeof window.sprache === "function" && !window.sprache.mhWrapped){
      var o = window.sprache; window.sprache = function(){ var r = o.apply(this, arguments); setTimeout(texts, 0); return r; }; window.sprache.mhWrapped = true;
    }
  }
  var st = document.createElement("style");
  st.textContent = ".mh-entry{max-width:460px;margin:14px auto 4px;padding:12px;border:2px solid #F5A623;border-radius:16px;background:#FFF8EA;text-align:center;box-sizing:border-box}" +
    ".mh-entry-btn{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:0 20px;border-radius:14px;border:2px solid #0B1E3F;background:#0B1E3F;color:#fff;font-size:18px;font-weight:700;cursor:pointer;margin:0}" +
    ".mh-entry-btn svg{color:#F5A623}.mh-entry-sub{margin:8px 0 0;font-size:14px;color:#4A5568}";
  document.head.appendChild(st);
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
