// ============================================================
// einmaleins/start.js – 🆕 03.12.2026 (Wunsch Markus): Startseite statt Sofort-Countdown
//  • Beim Öffnen (Kachel) läuft noch KEIN Countdown – erst eine Auswahl:
//      Diplom-Test  ·  Matrix-Jagd (mal-hunt.js)
//  • Reihen wählen (kleines Einmaleins, Malnehmen/Geteilt): mit einzelnen Reihen = Übung ohne Diplom
//  • „Doppelte Zeit“ (zeit2.js) gilt für Test UND Jagd (Jagd: eigene Bestenliste „×2“)
//  • Bestwerte gleich sichtbar: eigene Bestzeit (Diplom), eigener Jagd-Rekord, Top 5 der Jagd
// Muss NACH zeit2.js und mal-hunt.js geladen werden (umhüllt neueAufgaben/modus/zeigeDiplom).
// ============================================================
(function(){
  var TX = {
    de: { dTop: "Bestenliste Diplom – schnellste fehlerfreie Zeit", h: "Wie möchtest du üben?", dip: "Diplom-Test", prac: "Üben (ohne Diplom)", dipGo: "Test starten", hunt: "Matrix-Jagd", huntSub: "Punkte, Herzen, Countdown – wie weit kommst du?", huntGo: "Jagd starten", rows: "Reihen", all: "Alle", rowsHint: "Mit einzelnen Reihen übst du ohne Diplom.", best: "Deine Bestzeit (Diplom): {t}", noBest: "Noch keine Bestzeit – hol dir das erste Diplom!", rec: "Dein Jagd-Rekord: {n} Punkte", top: "Bestenliste Matrix-Jagd", topLogin: "Mit einem VocabBoss-Konto (E-Mail) kommst du in die Bestenliste.", topEmpty: "Noch keine Einträge – sei die/der Erste!", back: "Übersicht", pracInfo: "Übung: Reihen {r} – {n} Aufgaben in {m} Minuten. Ein Diplom gibt es nur mit allen Reihen.", pracDone: "Alles richtig – super! Für das Diplom übe alle Reihen auf einmal.", you: "du" },
    en: { dTop: "Diploma leaderboard – fastest time without mistakes", h: "How do you want to practise?", dip: "Diploma test", prac: "Practice (no diploma)", dipGo: "Start test", hunt: "Matrix Hunt", huntSub: "Points, hearts, countdown – how far can you get?", huntGo: "Start hunt", rows: "Tables", all: "All", rowsHint: "With single tables you practise without a diploma.", best: "Your best time (diploma): {t}", noBest: "No best time yet – earn your first diploma!", rec: "Your hunt record: {n} points", top: "Matrix Hunt leaderboard", topLogin: "With a VocabBoss account (email) you get onto the leaderboard.", topEmpty: "No entries yet – be the first!", back: "Overview", pracInfo: "Practice: tables {r} – {n} tasks in {m} minutes. A diploma needs all tables.", pracDone: "All correct – great! For the diploma, practise all tables at once.", you: "you" },
    es: { dTop: "Clasificación del diploma – tiempo más rápido sin errores", h: "¿Cómo quieres practicar?", dip: "Prueba de diploma", prac: "Practicar (sin diploma)", dipGo: "Empezar prueba", hunt: "Caza de la matriz", huntSub: "Puntos, corazones, cuenta atrás – ¿hasta dónde llegas?", huntGo: "Empezar la caza", rows: "Tablas", all: "Todas", rowsHint: "Con tablas sueltas practicas sin diploma.", best: "Tu mejor tiempo (diploma): {t}", noBest: "Aún no hay mejor tiempo: ¡consigue tu primer diploma!", rec: "Tu récord en la caza: {n} puntos", top: "Clasificación de la caza", topLogin: "Con una cuenta de VocabBoss (correo) entras en la clasificación.", topEmpty: "Aún no hay entradas: ¡sé el primero!", back: "Resumen", pracInfo: "Práctica: tablas {r} – {n} tareas en {m} minutos. El diploma solo con todas las tablas.", pracDone: "¡Todo correcto, genial! Para el diploma practica todas las tablas a la vez.", you: "tú" },
    zh: { dTop: "证书排行榜——全对的最快用时", h: "你想怎么练习？", dip: "证书测试", prac: "练习（不发证书）", dipGo: "开始测试", hunt: "矩阵追击", huntSub: "分数、红心、倒计时——你能走多远？", huntGo: "开始追击", rows: "乘法表", all: "全部", rowsHint: "只练某几行时不发证书。", best: "你的最佳用时（证书）：{t}", noBest: "还没有最佳用时——去拿第一张证书吧！", rec: "你的追击纪录：{n} 分", top: "矩阵追击排行榜", topLogin: "用 VocabBoss 账号（邮箱）登录即可进入排行榜。", topEmpty: "还没有记录——来当第一名吧！", back: "概览", pracInfo: "练习：{r} 的乘法表——{n} 道题，{m} 分钟。只有练全部乘法表才发证书。", pracDone: "全部正确，太棒了！想拿证书就一起练全部乘法表。", you: "你" },
    fr: { dTop: "Classement du diplôme – temps le plus rapide sans faute", h: "Comment veux-tu t’entraîner ?", dip: "Test du diplôme", prac: "S’entraîner (sans diplôme)", dipGo: "Lancer le test", hunt: "Chasse à la matrice", huntSub: "Points, cœurs, compte à rebours – jusqu’où iras-tu ?", huntGo: "Lancer la chasse", rows: "Tables", all: "Toutes", rowsHint: "Avec quelques tables seulement, tu t’entraînes sans diplôme.", best: "Ton meilleur temps (diplôme) : {t}", noBest: "Pas encore de meilleur temps – décroche ton premier diplôme !", rec: "Ton record à la chasse : {n} points", top: "Classement de la chasse", topLogin: "Avec un compte VocabBoss (e-mail), tu entres dans le classement.", topEmpty: "Pas encore d’entrée – sois le premier !", back: "Vue d’ensemble", pracInfo: "Entraînement : tables {r} – {n} calculs en {m} minutes. Le diplôme seulement avec toutes les tables.", pracDone: "Tout est juste – bravo ! Pour le diplôme, entraîne-toi sur toutes les tables à la fois.", you: "toi" },
    ru: { dTop: "Таблица лидеров диплома – лучшее время без ошибок", h: "Как будешь тренироваться?", dip: "Тест на диплом", prac: "Тренировка (без диплома)", dipGo: "Начать тест", hunt: "Охота по матрице", huntSub: "Очки, сердца, отсчёт – как далеко пройдёшь?", huntGo: "Начать охоту", rows: "Ряды", all: "Все", rowsHint: "С отдельными рядами тренировка идёт без диплома.", best: "Твоё лучшее время (диплом): {t}", noBest: "Лучшего времени пока нет – получи первый диплом!", rec: "Твой рекорд охоты: {n} очков", top: "Таблица лидеров охоты", topLogin: "С аккаунтом VocabBoss (e-mail) ты попадёшь в таблицу лидеров.", topEmpty: "Пока нет записей – будь первым!", back: "Обзор", pracInfo: "Тренировка: ряды {r} – {n} примеров за {m} мин. Диплом только со всеми рядами.", pracDone: "Всё верно – супер! Для диплома тренируй все ряды сразу.", you: "ты" },
    ar: { dTop: "قائمة متصدري الشهادة – أسرع وقت بدون أخطاء", h: "كيف تريد أن تتدرّب؟", dip: "اختبار الشهادة", prac: "تدريب (بدون شهادة)", dipGo: "ابدأ الاختبار", hunt: "مطاردة المصفوفة", huntSub: "نقاط وقلوب وعد تنازلي – إلى أي مدى ستصل؟", huntGo: "ابدأ المطاردة", rows: "الجداول", all: "الكل", rowsHint: "مع جداول مفردة تتدرّب بدون شهادة.", best: "أفضل وقت لك (الشهادة): {t}", noBest: "لا يوجد أفضل وقت بعد – احصل على شهادتك الأولى!", rec: "رقمك القياسي في المطاردة: {n} نقطة", top: "قائمة المتصدرين في المطاردة", topLogin: "بحساب VocabBoss (بريد إلكتروني) تدخل قائمة المتصدرين.", topEmpty: "لا توجد نتائج بعد – كن الأول!", back: "نظرة عامة", pracInfo: "تدريب: الجداول {r} – {n} مسألة في {m} دقائق. الشهادة فقط مع كل الجداول.", pracDone: "كل الإجابات صحيحة – رائع! للشهادة تدرّب على كل الجداول معًا.", you: "أنت" },
    ja: { dTop: "賞状ランキング――ノーミスの最速タイム", h: "どうやって練習する？", dip: "賞状テスト", prac: "練習（賞状なし）", dipGo: "テストを始める", hunt: "マトリックス・ハント", huntSub: "ポイント・ハート・カウントダウン――どこまで行ける？", huntGo: "ハントを始める", rows: "段", all: "すべて", rowsHint: "一部の段だけのときは賞状なしの練習になります。", best: "あなたのベストタイム（賞状）：{t}", noBest: "まだベストタイムはありません――最初の賞状をもらおう！", rec: "あなたのハント記録：{n} 点", top: "ハントのランキング", topLogin: "VocabBoss アカウント（メール）でランキングに入れます。", topEmpty: "まだ記録がありません――最初の一人になろう！", back: "一覧", pracInfo: "練習：{r} の段――{n} 問を {m} 分で。賞状はすべての段のときだけです。", pracDone: "全問正解、すごい！賞状がほしいときは全部の段をいっしょに練習しよう。", you: "あなた" },
    pt: { dTop: "Classificação do diploma – tempo mais rápido sem erros", h: "Como queres praticar?", dip: "Teste do diploma", prac: "Praticar (sem diploma)", dipGo: "Começar teste", hunt: "Caça à matriz", huntSub: "Pontos, corações, contagem decrescente – até onde chegas?", huntGo: "Começar caça", rows: "Tabuadas", all: "Todas", rowsHint: "Com tabuadas soltas praticas sem diploma.", best: "O teu melhor tempo (diploma): {t}", noBest: "Ainda sem melhor tempo – ganha o teu primeiro diploma!", rec: "O teu recorde na caça: {n} pontos", top: "Classificação da caça", topLogin: "Com uma conta VocabBoss (e-mail) entras na classificação.", topEmpty: "Ainda sem resultados – sê o primeiro!", back: "Resumo", pracInfo: "Prática: tabuadas {r} – {n} contas em {m} minutos. O diploma só com todas as tabuadas.", pracDone: "Tudo certo – fantástico! Para o diploma pratica todas as tabuadas de uma vez.", you: "tu" },
    it: { dTop: "Classifica del diploma – tempo più veloce senza errori", h: "Come vuoi esercitarti?", dip: "Test del diploma", prac: "Esercizio (senza diploma)", dipGo: "Inizia il test", hunt: "Caccia alla matrice", huntSub: "Punti, cuori, conto alla rovescia – fin dove arrivi?", huntGo: "Inizia la caccia", rows: "Tabelline", all: "Tutte", rowsHint: "Con singole tabelline ti eserciti senza diploma.", best: "Il tuo tempo migliore (diploma): {t}", noBest: "Ancora nessun tempo migliore – prendi il tuo primo diploma!", rec: "Il tuo record nella caccia: {n} punti", top: "Classifica della caccia", topLogin: "Con un account VocabBoss (e-mail) entri in classifica.", topEmpty: "Ancora nessun risultato – sii il primo!", back: "Panoramica", pracInfo: "Esercizio: tabelline {r} – {n} esercizi in {m} minuti. Il diploma solo con tutte le tabelline.", pracDone: "Tutto giusto – super! Per il diploma esercitati con tutte le tabelline insieme.", you: "tu" }
  };
  // 17.12.2026: Hinweis fürs Diplom – Bestenliste jetzt auch mit Kopplungs-Code (SQL vocabboss/math_bestenliste_code.sql)
  (function(){ var D = {"de": "Melde dich in der Mathe-App mit deinem VocabBoss-Konto an oder kopple sie mit dem Code aus VocabBoss – dann kommst du in die Bestenliste.", "en": "Log in to the math app with your VocabBoss account or link it with the code from VocabBoss – then you get onto the leaderboard.", "es": "Inicia sesión en la app de mates con tu cuenta de VocabBoss o vincúlala con el código de VocabBoss: así entras en la clasificación.", "zh": "在数学应用里用 VocabBoss 账号登录，或用 VocabBoss 的代码关联——这样就能进入排行榜。", "fr": "Connecte-toi à l’appli de maths avec ton compte VocabBoss ou associe-la avec le code de VocabBoss – tu entres alors dans le classement.", "ru": "Войди в приложение по математике с аккаунтом VocabBoss или свяжи его кодом из VocabBoss – тогда попадёшь в таблицу лидеров.", "ar": "سجّل الدخول إلى تطبيق الرياضيات بحساب VocabBoss أو اربطه بالرمز من VocabBoss – عندها تدخل قائمة المتصدرين.", "ja": "算数アプリに VocabBoss アカウントでログインするか、VocabBoss のコードで連携すると、ランキングに入れます。", "pt": "Entra na app de matemática com a tua conta VocabBoss ou vincula-a com o código do VocabBoss – assim entras na classificação.", "it": "Accedi all’app di matematica con il tuo account VocabBoss o collegala con il codice di VocabBoss – così entri in classifica."}; for(var l in D) if(TX[l]) TX[l].dipLogin = D[l]; })();
  function L(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || "de"; return TX[l] ? l : "de"; }
  function T(k, v){ var s = TX[L()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var GROSS = !!window.MS_GROSS;
  // 09.12.2026 (Wunsch Markus): großes und kleines Einmaleins gleich – Reihenwahl auch beim großen (11–20), Jagd auch dort
  var R0 = GROSS ? 11 : 1, RKEY = GROSS ? "msGERows" : "msEERows";
  // Jagd: beim großen Einmaleins läuft die Diplom-Ansicht eingebettet – die Jagd öffnet dann auf der großen Seite (parent)
  function HW(){ if(!GROSS) return window; try { if(window.parent !== window && typeof window.parent.malHuntOpen === "function") return window.parent; } catch(e){} return {}; }
  var sel = null;   // null = alle Reihen (Diplom), sonst z. B. [3, 7]
  try { var r = JSON.parse(localStorage.getItem(RKEY) || "null"); if(Array.isArray(r) && r.length && r.length < 10) sel = r.map(Number).filter(function(x){ return x >= R0 && x <= R0 + 9; }); } catch(e){}
  if(sel && !sel.length) sel = null;
  window.EE_ROWS = function(){ return GROSS ? null : sel; };
  function rowsOk(){ return aktivModus === "mal" || aktivModus === "geteilt"; }
  function practice(){ return rowsOk() && !!sel; }

  var offen = true;   // Startseite sichtbar → keine Uhr
  function halt(){
    try { clearInterval(timerInterval); } catch(e){}
    try { stoppeFragenTimer(); } catch(e){}
    try { stoppeZuhoeren(); } catch(e){}
    try { testAktiv = false; } catch(e){}
  }

  // Aufgaben für gewählte Reihen (nach dem Original + zeit2.js)
  var origNeu = neueAufgaben;
  neueAufgaben = function(){
    origNeu.apply(this, arguments);
    if(practice()){
      var A = [];
      sel.forEach(function(a){ for(var b = GROSS ? 2 : 1; b <= 10; b++){
        if(aktivModus === "geteilt") A.push({ typ: "geteilt", x: a * b, y: a, ergebnis: b });
        else if(Math.random() < 0.5) A.push({ typ: "mal", x: a, y: b, ergebnis: a * b });
        else A.push({ typ: "mal", x: b, y: a, ergebnis: a * b });
      } });
      aufgaben = mische(A);
      GESAMTZEIT = Math.max(60, Math.round(GESAMTZEIT * A.length / 45 / 10) * 10);
      timerSekunden = GESAMTZEIT;
      aktuellerIndex = 0; richtigCount = 0; falscheAufgaben = [];
      try { aktualisiereTimerAnzeige(); renderAufgabe(); } catch(e){}
      var an = document.getElementById("anleitung");
      if(an) an.textContent = T("pracInfo", { r: sel.join(", "), n: A.length, m: Math.round(GESAMTZEIT / 60) });
    }
    if(offen) halt();
  };
  // 09.12.2026 (Wunsch Markus): gemeinsame Bestenliste fürs Diplom (SQL math_diploma_top.sql) – schnellste fehlerfreie Zeit
  var DAPP = GROSS ? "ge" : "ee", dName = null;
  function K(){ var k = window.MS_KONTO; try { if(!k && window.parent !== window) k = window.parent.MS_KONTO; } catch(e){} return k || null; }
  function angemeldet(){ try { var v = K() && K().verbindung(); return !!(v && v.sitzung); } catch(e){ return false; } }
  function dipName(cl){
    if(dName) return Promise.resolve(dName);
    return cl.auth.getUser().then(function(r){ var u = r && r.data && r.data.user; if(!u) return "?";
      return cl.from("profiles").select("username").eq("id", u.id).maybeSingle().then(function(pp){ dName = (pp && pp.data && pp.data.username) || (u.email ? u.email.split("@")[0] : "?"); return dName; }, function(){ dName = u.email ? u.email.split("@")[0] : "?"; return dName; }); });
  }
  function koppelCode(){ try { var v = K() && K().verbindung(); return (v && !v.sitzung && v.code) || ""; } catch(e){ return ""; } }
  // 17.12.2026 (Frage Markus): auch nur gekoppelt (Code aus VocabBoss, ohne E-Mail-Anmeldung in der Mathe-App) in die Bestenliste
  function dipSenden(secs, modus){
    var doppelt = false; try { doppelt = localStorage.getItem("msEEDoppelt") === "1"; } catch(e){}
    var modus_ = modus || aktivModus, code = koppelCode();
    if(doppelt || !(secs >= 30) || (!angemeldet() && !code)) return Promise.resolve(false);
    return K().client().then(function(cl){
      if(angemeldet()) return dipName(cl).then(function(n){ return cl.rpc("submit_math_diploma", { p_app: DAPP, p_mode: modus_, p_name: n, p_secs: Math.round(secs) }); });
      return cl.rpc("submit_math_diploma_code", { p_code: code, p_app: DAPP, p_mode: modus_, p_secs: Math.round(secs) });
    }).then(function(r){
      var ok = !!(r && !r.error);
      // 18.12.2026: gesendete Zeit vermerken, damit dipNachtragen() sie beim Laden der Liste nicht noch einmal schickt
      // (in der Datenbank entstand dadurch kein Doppel – eine Zeile je Person und Modus –, aber ein unnötiger Aufruf)
      if(ok) try { var key = "msEEDipSent:" + DAPP + "-" + modus_ + ":" + (angemeldet() ? "s" : code), alt = +localStorage.getItem(key) || 0;
        if(!alt || Math.round(secs) < alt) localStorage.setItem(key, String(Math.round(secs))); } catch(e){}
      return ok;
    }, function(){ return false; });
  }
  // Bestzeit von diesem Gerät einmal nachtragen (z. B. Diplom von vor der Anmeldung/Kopplung)
  function dipNachtragen(){
    var bz = bestzeit(); if(!(bz >= 30) || (!angemeldet() && !koppelCode())) return Promise.resolve(false);
    var key = "msEEDipSent:" + DAPP + "-" + aktivModus + ":" + (angemeldet() ? "s" : koppelCode()), alt = 0;
    try { alt = +localStorage.getItem(key) || 0; } catch(e){}
    if(alt && alt <= bz) return Promise.resolve(false);
    return dipSenden(bz).then(function(ok){ if(ok) try { localStorage.setItem(key, String(bz)); } catch(e){} return ok; });
  }
  window.msEEDipTest = { senden: dipSenden, nachtragen: dipNachtragen };   // 18.12.2026: nur für tests/bestenliste.spec.mjs
  function ladeDipTop(){
    var ol = document.getElementById("eeDipTop"); if(!ol) return;
    var put = function(h){ if(document.getElementById("eeDipTop") === ol) ol.innerHTML = h; };
    var k = K();
    if(!k){ if((ladeDipTop.n = (ladeDipTop.n || 0) + 1) <= 12) setTimeout(ladeDipTop, 500); else put('<li class="ee-top-x">' + esc(T("topEmpty")) + "</li>"); return; }
    var code = koppelCode();
    dipNachtragen().then(function(){ return k.client(); }).then(function(cl){
      if(!code || angemeldet()) return cl.rpc("get_math_diploma_top", { p_app: DAPP, p_mode: aktivModus });
      // gekoppelt: „ich“ über den Code markieren (falls das SQL noch fehlt: normale Liste)
      return cl.rpc("get_math_diploma_top_code", { p_code: code, p_app: DAPP, p_mode: aktivModus }).then(function(r){ return r.error ? cl.rpc("get_math_diploma_top", { p_app: DAPP, p_mode: aktivModus }) : r; });
    }).then(function(r){
      if(r.error) throw r.error;
      var list = r.data || [];
      var h = list.length ? list.slice(0, 6).map(function(x){ return '<li class="' + (x.is_me ? "me" : "") + '"><span>' + x.rank + '.</span><span class="n">' + esc(x.name) + (x.is_me ? " (" + esc(T("you")) + ")" : "") + "</span><b>" + fmt(x.secs) + "</b></li>"; }).join("") : '<li class="ee-top-x">' + esc(T("topEmpty")) + "</li>";
      put(h);
    }).catch(function(){ put('<li class="ee-top-x">' + esc(T("dipLogin")) + "</li>"); });
  }
  var origDiplom = zeigeDiplom;
  zeigeDiplom = function(){
    if(!practice()){ var sek = 0; try { sek = GESAMTZEIT - timerSekunden; } catch(e){} var r_ = origDiplom.apply(this, arguments); dipSenden(sek); try { if(K() && K().nichtInListe) K().nichtInListe(); } catch(e){} return r_; }
    var msg = document.getElementById("ergebnisMsg");
    if(msg){ msg.textContent = T("pracDone"); msg.className = "gut"; }
  };
  var origModus = modus;
  modus = function(){ origModus.apply(this, arguments); zeige(); };

  // ---------- Startseite ----------
  var box = null;
  function fmt(s){ s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function bestzeit(){
    try { var o = JSON.parse(localStorage.getItem("msFS") || "null"); var z = o && o.zt && o.zt[(GROSS ? "ge-" : "ee-") + aktivModus]; return z > 0 ? z : 0; } catch(e){ return 0; }
  }
  function bauen(){
    if(box) return;
    box = document.createElement("section"); box.id = "eeStart"; box.className = "ee-start";
    var main = document.querySelector("main"); if(!main) return;
    main.insertBefore(box, main.firstChild);
    var back = document.createElement("button"); back.type = "button"; back.id = "eeBackBtn"; back.className = "ee-back";
    back.addEventListener("click", zeige);
    var tb = document.querySelector(".toolbar-aktionen"); if(tb) tb.appendChild(back);
  }
  // 21.12.2026: Antwortart der Matrix-Jagd (gleiche Wörter wie im Spiel, matrix-hunt.js)
  var HMT = { de: ["4 Vorschläge", "Selbst tippen", "Antwortart"], en: ["4 choices", "Type it", "Answer type"], es: ["4 opciones", "Escribir", "Tipo de respuesta"],
    zh: ["四选一", "自己输入", "作答方式"], fr: ["4 propositions", "Écrire soi-même", "Type de réponse"], ru: ["4 варианта", "Ввести самому", "Способ ответа"],
    ar: ["4 خيارات", "اكتب بنفسك", "طريقة الإجابة"], ja: ["4択", "自分で入力", "答え方"], pt: ["4 opções", "Escrever", "Tipo de resposta"], it: ["4 proposte", "Scrivi tu", "Tipo di risposta"] };
  function hmL(){ var l = "de"; try { l = String((typeof aktivSprache !== "undefined" && aktivSprache) || localStorage.getItem("msMathLang") || document.documentElement.lang || "de").slice(0, 2); } catch(e){} return HMT[l] || HMT.en; }
  function HM(m){ return hmL()[m === "type" ? 1 : 0]; }
  function HM_LBL(){ return hmL()[2]; }
  function render(){
    if(!box) return;
    var H = HW(), hunt = typeof H.malHuntOpen === "function";
    if(!hunt && GROSS && !render.warte){ render.warte = 1; [400, 1200, 2500].forEach(function(ms){ setTimeout(function(){ if(offen && typeof HW().malHuntOpen === "function" && !document.querySelector(".ee-hunt")) render(); }, ms); }); }
    var rowsHtml = "";
    if(rowsOk()){
      rowsHtml = '<div class="ee-rows"><div class="ee-rows-h">' + esc(T("rows")) + '</div><div class="ee-chips" role="group">' +
        '<button type="button" class="ee-chip' + (!sel ? " on" : "") + '" data-r="all" aria-pressed="' + !sel + '">' + esc(T("all")) + "</button>";
      for(var i = R0; i <= R0 + 9; i++){ var on = !sel || sel.indexOf(i) >= 0; rowsHtml += '<button type="button" class="ee-chip ee-n' + (on && sel ? " on" : "") + (!sel && i >= 2 ? " soft" : "") + '" data-r="' + i + '" aria-pressed="' + !!(sel && on) + '">' + i + "</button>"; }
      rowsHtml += "</div>" + (sel ? '<p class="ee-hint">' + esc(T("rowsHint")) + "</p>" : "") + "</div>";
    }
    var bz = bestzeit();
    var info = hunt ? H.malHuntInfo() : null;
    // 17.12.2026 (Rückmeldung Markus): der Schalter „Doppelte Zeit“ liegt in dieser Box – vor dem Neuaufbau
    // herausnehmen, sonst löscht innerHTML ihn mit (Kästchen weg, ließ sich nicht mehr umschalten)
    var z2alt = box.querySelector(".ee2"); if(z2alt) document.body.appendChild(z2alt);
    box.innerHTML = '<h2 class="ee-h">' + esc(T("h")) + "</h2>" + rowsHtml + '<div class="ee-opt" id="eeOptHost"></div>' +
      '<div class="ee-cards">' +
        '<div class="ee-card"><h3>' + esc(practice() ? T("prac") : T("dip")) + '</h3><p id="eeDipSub"></p>' +
          '<p class="ee-best">' + esc(practice() ? "" : (bz ? T("best", { t: fmt(bz) }) : T("noBest"))) + "</p>" +
          (practice() ? "" : '<div class="ee-top"><b>' + esc(T("dTop")) + '</b><ol id="eeDipTop"><li class="ee-top-x">…</li></ol></div>') +
          '<button type="button" class="ee-go" data-a="test"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg> ' + esc(T("dipGo")) + "</button></div>" +
        (hunt ? '<div class="ee-card ee-hunt"><h3>' + esc(T("hunt")) + "</h3><p>" + esc(T("huntSub")) + "</p>" +
          // 21.12.2026 (Wunsch Markus): Antwortart wählen – Rekord und Bestenliste gelten je Antwortart, das muss sichtbar sein
          '<div class="ee-hm" role="radiogroup" aria-label="' + esc(HM_LBL()) + '">' + ["choice", "type"].map(function(m){ return '<button type="button" class="ee-hm-b' + (info.mode === m ? " on" : "") + '" data-hm="' + m + '" role="radio" aria-checked="' + (info.mode === m) + '">' + esc(HM(m)) + "</button>"; }).join("") + "</div>" +
          '<p class="ee-best">' + esc(info.rec ? T("rec", { n: info.rec }) : "") + "</p>" +
          '<button type="button" class="ee-go ee-go-h" data-a="hunt"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg> ' + esc(T("huntGo")) + "</button>" +
          '<div class="ee-top"><b>' + esc(T("top")) + ' · <span class="ee-top-v">' + esc(info.variant.label) + " · " + esc(HM(info.mode)) + '</span></b><ol id="eeTop"><li class="ee-top-x">…</li></ol></div></div>' : "") +
      "</div>" + (practice() && !hunt ? "" : '<div id="eeKoppel" class="ee-koppel" hidden></div>');
    // Text der Diplom-Karte = aktuelle Anleitung
    var an = document.getElementById("anleitung"), ds = box.querySelector("#eeDipSub"); if(an && ds) ds.textContent = an.textContent;
    // „Doppelte Zeit“ (zeit2.js) hier anzeigen
    var z2 = document.querySelector(".ee2"), host = box.querySelector("#eeOptHost"); if(z2 && host) host.appendChild(z2);
    box.querySelectorAll("[data-r]").forEach(function(b){ b.addEventListener("click", function(){ wahl(b.dataset.r); }); });
    box.querySelector('[data-a="test"]').addEventListener("click", starteTest);
    box.querySelectorAll("[data-hm]").forEach(function(b){ b.addEventListener("click", function(){ try { localStorage.setItem("mhMode:mal", b.dataset.hm); } catch(e){} render(); }); });
    var hb = box.querySelector('[data-a="hunt"]'); if(hb) hb.addEventListener("click", function(){ if(doppeltOk()) HW().malHuntOpen(); });
    if(hunt) ladeTop(info);
    if(!practice()) ladeDipTop();
    koppelHinweis();
    var bb = document.getElementById("eeBackBtn"); if(bb) bb.textContent = "← " + T("back");
  }
  // 19.12.2026 (Wunsch Markus): klar sagen, dass man für die Bestenliste mit VocabBoss koppeln muss – mit Knopf „Code in VocabBoss holen“
  // (konto.js: MS_KONTO.hinweis; verschwindet, sobald gekoppelt oder angemeldet)
  function koppelHinweis(){
    var el = document.getElementById("eeKoppel"); if(!el) return;
    var k = K();
    if(!k || !k.hinweis){ if((koppelHinweis.n = (koppelHinweis.n || 0) + 1) <= 12) setTimeout(koppelHinweis, 500); return; }
    k.hinweis(el);
  }
  try { (HW().addEventListener ? HW() : window).addEventListener("ms-konto-verbunden", function(){ if(offen) render(); }); } catch(e){}
  if(HW() !== window) window.addEventListener("ms-konto-verbunden", function(){ if(offen) render(); });
  function ladeTop(info){
    var ol = document.getElementById("eeTop"); if(!ol) return;
    var put = function(h){ if(document.getElementById("eeTop") === ol) ol.innerHTML = h; };
    var r; try { r = info.top(); } catch(e){ put('<li class="ee-top-x">' + esc(T("dipLogin")) + "</li>"); return; }
    Promise.resolve(r).then(function(list){
      // 09.12.2026 (Rückmeldung Markus: Bestenliste anfangs nicht zu sehen): konto.js lädt erst nach der Startseite –
      // dann kam sofort „bitte anmelden“. Jetzt bis zu 6 s auf das Konto-Modul warten und die Liste dann laden.
      if(list === "login" && !HW().MS_KONTO && (ladeTop.n = (ladeTop.n || 0) + 1) <= 12){ setTimeout(function(){ if(document.getElementById("eeTop") === ol) ladeTop(info); }, 500); return; }
      if(list === "login" || !list){ put('<li class="ee-top-x">' + esc(T("dipLogin")) + "</li>"); return; }
      if(!list.length){ put('<li class="ee-top-x">' + esc(T("topEmpty")) + "</li>"); return; }
      put(list.slice(0, 5).map(function(x, i){ return '<li class="' + (x.me ? "me" : "") + '"><span>' + (x.rank || i + 1) + ".</span><span class=\"n\">" + esc(x.name) + (x.me ? " (" + esc(T("you")) + ")" : "") + "</span><b>" + esc(x.score) + "</b></li>"; }).join(""));
    }, function(){ put('<li class="ee-top-x">' + esc(T("dipLogin")) + "</li>"); });
  }
  function wahl(v){
    if(v === "all") sel = null;
    else {
      var n = Number(v), cur = sel ? sel.slice() : [];
      var i = cur.indexOf(n); if(i >= 0) cur.splice(i, 1); else cur.push(n);
      cur.sort(function(a, b){ return a - b; });
      sel = (cur.length === 0 || cur.length === 10) ? null : cur;
    }
    try { localStorage.setItem(RKEY, JSON.stringify(sel || [])); } catch(e){}
    neueAufgaben();   // Anleitung/Zeit passend neu (Uhr bleibt aus, solange die Startseite offen ist)
    render();
  }
  function zeige(){
    offen = true; halt();
    document.body.classList.add("ee-start-on");
    render();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch(e){}
  }
  function doppeltOk(){ return typeof window.MS_EE_DOPPELT_OK !== "function" || window.MS_EE_DOPPELT_OK(); }
  function starteTest(){
    if(!doppeltOk()){ render(); return; }
    offen = false;
    document.body.classList.remove("ee-start-on");
    neueAufgaben();
    try { document.getElementById("aktuelleEingabe").focus(); } catch(e){}
  }
  // Sprache wechselt ohne Neuladen
  var origSprache = sprache;
  sprache = function(){ var r = origSprache.apply(this, arguments); if(offen) setTimeout(render, 0); var bb = document.getElementById("eeBackBtn"); if(bb) bb.textContent = "← " + T("back"); return r; };
  // Jagd geschlossen → Rekord/Bestenliste neu
  document.addEventListener("click", function(e){ if(offen && e.target && e.target.closest && e.target.closest(".mh-x, [data-a=\"close\"]")) setTimeout(render, 300); }, true);
  try { if(GROSS && window.parent !== window) window.parent.document.addEventListener("click", function(e){ if(offen && e.target && e.target.closest && e.target.closest(".mh-x, [data-a=\"close\"]")) setTimeout(render, 300); }, true); } catch(e){}

  var css = document.createElement("style");
  css.textContent =
    "body.ee-start-on .statusZeile,body.ee-start-on .progressBar,body.ee-start-on .fragenZeitZeile,body.ee-start-on #aufgabeBereich,body.ee-start-on .toolbar-aktionen," +
    "body.ee-start-on #pauseHinweis,body.ee-start-on #anleitung,body.ee-start-on #mhMalEntry,body.ee-start-on #ergebnisMsg,body.ee-start-on #wiederholungBereich,body.ee-start-on #diplomAussenBereich{display:none!important}" +
    "#mhMalEntry{display:none!important}.ee-start{display:none}body.ee-start-on .ee-start{display:block}.ee-koppel{margin-top:14px}.ee-koppel .msk-box{max-width:none}" +
    ".ee-start{max-width:820px;margin:10px auto 18px;padding:0 10px;box-sizing:border-box;font-family:system-ui,sans-serif;color:#1a2233}" +
    ".ee-h{text-align:center;margin:4px 0 12px;font-size:24px}" +
    ".ee-rows{text-align:center;margin:0 0 10px}.ee-rows-h{font-weight:800;margin-bottom:6px}" +
    ".ee-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}" +
    ".ee-chip{min-width:44px;min-height:44px;padding:0 12px;border-radius:12px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;font:800 17px system-ui,sans-serif;cursor:pointer}" +
    ".ee-chip.on{background:#1565c0;border-color:#1565c0;color:#fff}.ee-chip.soft{background:#e8f0fd;border-color:#8fb5f0}" +
    ".ee-hint{margin:6px 0 0;font-size:14px;font-weight:600;color:#7c2d12}" +
    ".ee-opt .ee2{margin:4px auto 12px}" +
    ".ee-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}" +
    ".ee-card{border:2px solid #b0b0b8;border-radius:18px;background:#fff;padding:16px;text-align:center;display:flex;flex-direction:column;gap:8px}" +
    ".ee-card h3{margin:0;font-size:21px}.ee-card p{margin:0;font-size:15px;line-height:1.4;color:#334155}.ee-card .ee-best{font-weight:800;color:#14532d}.ee-card .ee-best:empty{display:none}" +
    ".ee-hunt{border-color:#F5A623;background:#FFF8EA}" +
    ".ee-go{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;margin-top:auto;padding:0 20px;border-radius:14px;border:0;background:#15803d;color:#fff;font:800 19px system-ui,sans-serif;cursor:pointer}" +
    ".ee-go-h{background:#0B1E3F}.ee-go-h svg{color:#F5A623}" +
    ".ee-hm{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0 2px}.ee-hm-b{min-height:36px;padding:4px 12px;border-radius:999px;border:2px solid #F5A623;background:#fff;color:#7c5a12;font-weight:700;font-size:14px;cursor:pointer}.ee-hm-b.on{background:#F5A623;color:#0B1E3F}" +
    "body.nacht .ee-hm-b{background:#1e2430;color:#f5c56b;border-color:#f5c56b}body.nacht .ee-hm-b.on{background:#f5c56b;color:#0B1E3F}" +
    ".ee-top{text-align:start;margin-top:6px;font-size:14px}.ee-top b{display:block;margin-bottom:4px}.ee-top-v{font-weight:600;color:#7c5a12}" +
    ".ee-top ol{list-style:none;margin:0;padding:0;display:grid;gap:3px}.ee-top li{display:flex;gap:8px;padding:4px 8px;border-radius:8px;background:#fff}" +
    ".ee-top li .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ee-top li.me{background:#dbeafe;font-weight:800}.ee-top li.ee-top-x{background:none;color:#475569}" +
    ".ee-back{min-height:44px;padding:0 16px;border-radius:12px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;font:700 16px system-ui,sans-serif;cursor:pointer}" +
    "body.nacht .ee-start,html.nacht .ee-start{color:#e6e9f0}body.nacht .ee-card{background:#1e2430;border-color:#4a5262}body.nacht .ee-card p{color:#c8d0de}" +
    "body.nacht .ee-hunt{background:#2b2416;border-color:#a87a20}body.nacht .ee-chip{background:#1e2430;color:#fff;border-color:#4a5262}body.nacht .ee-chip.soft{background:#24324f;border-color:#4a6ea8}" +
    "body.nacht .ee-chip.on{background:#1565c0;border-color:#5b9bf0}body.nacht .ee-top li{background:#141821}body.nacht .ee-top li.me{background:#1c2a48}body.nacht .ee-top li.ee-top-x{background:none;color:#b8bfcc}" +
    "body.nacht .ee-card .ee-best{color:#86efac}body.nacht .ee-hint{color:#fdba74}body.nacht .ee-back{background:#1e2430;color:#fff;border-color:#4a5262}body.nacht .ee-top-v{color:#f5c56b}" +
    "@media print{.ee-start,.ee-back{display:none!important}}";
  document.head.appendChild(css);

  function init(){ bauen(); zeige();
    document.addEventListener("change", function(e){ if(e.target && e.target.id === "ee2Box") setTimeout(function(){ if(offen) render(); }, 30); }, true); }
  // nach zeit2.js (baut seinen Schalter per setTimeout 0 ein)
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(init, 10); }); else setTimeout(init, 10);
})();
