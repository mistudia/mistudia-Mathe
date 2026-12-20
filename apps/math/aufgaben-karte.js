// ============================================================
// /aufgaben-karte.js – 20.12.2026: gemeinsame Aufgaben-Karte für den Reiter „Üben“ (einheitlicher Aufbau,
// Entwurf https://claude.ai/artifact/QTJqf9HDbb42VT7j2woYex; Vorbild brueche/ueben.js):
//   Schwierigkeit: Stufe 1 · 2 · 3 (· 4) · Gemischt   (höher = schwerer)
//   Aufgabenart:   Alle · <Arten der Kachel>          (jede Stufe hat alle Arten)
//   Knopfleiste:   Prüfen · Hinweis (Engine) · Lösungsweg zeigen · Nächste Aufgabe · [Klassische Übung]
// Die Kachel liefert nur Generator, Fragetext, Lösungsweg und Hinweise:
//   MS_KARTE.neu({ host, id, typ, topics, stufen: [{de:…,en:…}…], arten: [{k, n:{de:…}}…],
//     gen(stufe, art) → Aufgabe { ein: "zahl"|"wahl"|"text", lsg, tol?, wahl?: [html…], einheit?, … } (läuft unter MS_TASK.mitSeed),
//     frage(A, lang) → html, weg(A, lang) → html, hinweise(A, lang) → [text], antwort?(A) → text, pruefe?(A, ans) → {ok, fast?, ungueltig?},
//     extra?: { n: {de:…}, an(), aus() }  (z. B. die bisherige Übungsform der Kachel) })
// Aufgabenart = Startwert % Anzahl Arten (gleicher Startwert + Stufe = gleiche Aufgabe).
// ============================================================
(function(){
  "use strict";
  if(window.MS_KARTE) return;
  var TX = {
    de: { klass: "Klassische Übung", ja: "Ja", nein: "Nein", runden1: "Runde auf eine Nachkommastelle.", runden2: "Runde auf zwei Nachkommastellen.", stufe: "Schwierigkeit", art: "Aufgabenart", st: "Stufe", alle: "Alle", gem: "Gemischt", pruefen: "Prüfen", loesung: "Lösungsweg zeigen", weiter: "Nächste Aufgabe ›", zurueck: "‹ Zurück zu den Aufgaben",
      richtig: "Richtig!", falsch: "Leider falsch. Richtig ist:", nochmal: "Noch nicht – versuch es noch einmal.", leer: "Bitte gib zuerst eine Antwort ein.", ungueltig: "Bitte gib eine Zahl ein.", stand: "{r} von {n} richtig", eingabe: "Deine Antwort", wegT: "Lösungsweg" },
    en: { klass: "Classic practice", ja: "Yes", nein: "No", runden1: "Round to one decimal place.", runden2: "Round to two decimal places.", stufe: "Difficulty", art: "Task type", st: "Level", alle: "All", gem: "Mixed", pruefen: "Check", loesung: "Show solution", weiter: "Next task ›", zurueck: "‹ Back to the tasks",
      richtig: "Correct!", falsch: "Not quite. The answer is:", nochmal: "Not yet – try again.", leer: "Please enter an answer first.", ungueltig: "Please enter a number.", stand: "{r} of {n} correct", eingabe: "Your answer", wegT: "Solution" },
    es: { klass: "Práctica clásica", ja: "Sí", nein: "No", runden1: "Redondea a una cifra decimal.", runden2: "Redondea a dos cifras decimales.", stufe: "Dificultad", art: "Tipo de ejercicio", st: "Nivel", alle: "Todos", gem: "Mezclado", pruefen: "Comprobar", loesung: "Ver solución", weiter: "Siguiente ejercicio ›", zurueck: "‹ Volver a los ejercicios",
      richtig: "¡Correcto!", falsch: "No es correcto. La respuesta es:", nochmal: "Todavía no – inténtalo otra vez.", leer: "Primero escribe una respuesta.", ungueltig: "Escribe un número.", stand: "{r} de {n} correctas", eingabe: "Tu respuesta", wegT: "Solución" },
    zh: { klass: "经典练习", ja: "是", nein: "不是", runden1: "保留一位小数。", runden2: "保留两位小数。", stufe: "难度", art: "题型", st: "第", alle: "全部", gem: "混合", pruefen: "检查", loesung: "显示解题过程", weiter: "下一题 ›", zurueck: "‹ 回到练习",
      richtig: "正确！", falsch: "不对。正确答案是：", nochmal: "还不对——再试一次。", leer: "请先输入答案。", ungueltig: "请输入一个数。", stand: "{n} 题中答对 {r} 题", eingabe: "你的答案", wegT: "解题过程" },
    fr: { klass: "Exercice classique", ja: "Oui", nein: "Non", runden1: "Arrondis au dixième.", runden2: "Arrondis au centième.", stufe: "Difficulté", art: "Type d’exercice", st: "Niveau", alle: "Tous", gem: "Mélangé", pruefen: "Vérifier", loesung: "Voir la solution", weiter: "Exercice suivant ›", zurueck: "‹ Retour aux exercices",
      richtig: "Juste !", falsch: "Pas tout à fait. La réponse est :", nochmal: "Pas encore – réessaie.", leer: "Écris d’abord une réponse.", ungueltig: "Écris un nombre.", stand: "{r} sur {n} justes", eingabe: "Ta réponse", wegT: "Solution" },
    ru: { klass: "Классическое упражнение", ja: "Да", nein: "Нет", runden1: "Округли до десятых.", runden2: "Округли до сотых.", stufe: "Сложность", art: "Тип задания", st: "Уровень", alle: "Все", gem: "Вперемешку", pruefen: "Проверить", loesung: "Показать решение", weiter: "Следующее задание ›", zurueck: "‹ Назад к заданиям",
      richtig: "Верно!", falsch: "Неверно. Правильный ответ:", nochmal: "Пока нет – попробуй ещё раз.", leer: "Сначала введи ответ.", ungueltig: "Введи число.", stand: "Верно {r} из {n}", eingabe: "Твой ответ", wegT: "Решение" },
    ar: { klass: "التمرين التقليدي", ja: "نعم", nein: "لا", runden1: "قرّب لمنزلة عشرية واحدة.", runden2: "قرّب لمنزلتين عشريتين.", stufe: "مستوى الصعوبة", art: "نوع التمرين", st: "المستوى", alle: "الكل", gem: "مختلط", pruefen: "تحقق", loesung: "اعرض الحل", weiter: "التمرين التالي ›", zurueck: "‹ عودة إلى التمارين",
      richtig: "صحيح!", falsch: "ليس صحيحًا. الجواب هو:", nochmal: "ليس بعد – حاول مرة أخرى.", leer: "اكتب جوابًا أولًا.", ungueltig: "اكتب عددًا.", stand: "{r} من {n} صحيحة", eingabe: "جوابك", wegT: "الحل" },
    ja: { klass: "いつもの練習", ja: "はい", nein: "いいえ", runden1: "小数第1位まで求めよう。", runden2: "小数第2位まで求めよう。", stufe: "難しさ", art: "問題の種類", st: "レベル", alle: "すべて", gem: "ミックス", pruefen: "答え合わせ", loesung: "解き方を見る", weiter: "次の問題 ›", zurueck: "‹ 問題にもどる",
      richtig: "正解！", falsch: "ざんねん。正しい答えは：", nochmal: "まだちがうよ。もう一度やってみよう。", leer: "先に答えを入力してね。", ungueltig: "数を入力してね。", stand: "{n}問中{r}問正解", eingabe: "あなたの答え", wegT: "解き方" },
    pt: { klass: "Exercício clássico", ja: "Sim", nein: "Não", runden1: "Arredonde para uma casa decimal.", runden2: "Arredonde para duas casas decimais.", stufe: "Dificuldade", art: "Tipo de exercício", st: "Nível", alle: "Todos", gem: "Misturado", pruefen: "Conferir", loesung: "Ver a solução", weiter: "Próximo exercício ›", zurueck: "‹ Voltar aos exercícios",
      richtig: "Certo!", falsch: "Não está certo. A resposta é:", nochmal: "Ainda não – tente de novo.", leer: "Primeiro digite uma resposta.", ungueltig: "Digite um número.", stand: "{r} de {n} certas", eingabe: "Sua resposta", wegT: "Solução" },
    it: { klass: "Esercizio classico", ja: "Sì", nein: "No", runden1: "Arrotonda a un decimale.", runden2: "Arrotonda a due decimali.", stufe: "Difficoltà", art: "Tipo di esercizio", st: "Livello", alle: "Tutti", gem: "Misto", pruefen: "Controlla", loesung: "Mostra la soluzione", weiter: "Esercizio successivo ›", zurueck: "‹ Torna agli esercizi",
      richtig: "Giusto!", falsch: "Non è giusto. La risposta è:", nochmal: "Non ancora – riprova.", leer: "Prima scrivi una risposta.", ungueltig: "Scrivi un numero.", stand: "{r} su {n} giuste", eingabe: "La tua risposta", wegT: "Soluzione" }
  };
  function sprache(){ var l = String(window.MS_MATH_LANG || (window.MS_CORE && MS_CORE.sprache && MS_CORE.sprache()) || document.documentElement.lang || "de").slice(0, 2); return TX[l] ? l : "de"; }
  function T(k, v, lang){ var s = (TX[lang || sprache()] || TX.de)[k]; if(s == null) s = TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function L(o, lang){ if(o == null) return ""; if(typeof o === "string") return o; lang = lang || sprache(); return o[lang] != null ? o[lang] : (o.de != null ? o.de : ""); }
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var KOMMA = { de: 1, es: 1, fr: 1, ru: 1, pt: 1, it: 1 };
  // Zahl ausgeben (gerundet auf höchstens 4 Nachkommastellen, Komma je Sprache)
  function zahl(x, lang, stellen){ if(typeof x !== "number" || !isFinite(x)) return String(x); var f = Math.pow(10, stellen == null ? 4 : stellen), r = Math.round(x * f) / f, s = String(r); if(/e/.test(s)) s = r.toFixed(stellen == null ? 4 : stellen); s = s.replace("-", "−"); return KOMMA[lang || sprache()] ? s.replace(".", ",") : s; }
  function lies(s){ s = String(s == null ? "" : s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/[€%°$]|cm|m²|m/g, ""); var br = /^(-?\d+)\/(\d+)$/.exec(s); if(br) return +br[2] ? +br[1] / +br[2] : NaN; if(KOMMA[sprache()] && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "");   // 1.500 bzw. 1.500,5 (Tausenderpunkt) nur in Komma-Sprachen
    else if(!KOMMA[sprache()] && /^-?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");   // 1,500 bzw. 1,500.5 in Punkt-Sprachen
    if(/^-?\d+,\d+$/.test(s)) s = s.replace(",", "."); return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN; }

  function css(){
    if(document.getElementById("mkCss")) return;
    var l = document.createElement("link"); l.id = "mkCss"; l.rel = "stylesheet"; l.href = "/aufgaben-karte.css?v=20261220a"; document.head.appendChild(l);
  }

  function neu(K){
    css();
    var host = typeof K.host === "string" ? document.querySelector(K.host) : K.host; if(!host || !window.MS_TASK) return null;
    var id = K.id || "mk", ARTEN = K.arten.map(function(a){ return a.k; }), STUFEN = K.stufen.map(function(_, i){ return i + 1; });
    function pruefeStd(A, ans){
      var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
      if(A.ein === "wahl") return { ok: s === String(A.lsg) };
      if(A.ein === "text") return { ok: s.replace(/\s+/g, "").toLowerCase() === String(A.lsg).replace(/\s+/g, "").toLowerCase() };
      var x = lies(s); if(isNaN(x)) return { ok: false, ungueltig: "form" };
      var tol = A.tol != null ? A.tol : 1e-6 * Math.max(1, Math.abs(A.lsg));
      return { ok: Math.abs(x - A.lsg) <= tol + 1e-9 };
    }
    function antwortStd(A){ if(A.ein === "wahl") return String(A.lsg); if(A.ein === "text") return String(A.lsg); var t = zahl(A.lsg, "de", A.stellen); return /,\d{3}$/.test(t) ? t + "0" : t; }   // „1,1250“: nie mit einer Tausendergruppe verwechselbar
    var TASK = MS_TASK.register({ id: K.typ, topics: K.topics || [], levels: STUFEN, hinweisAnker: "#" + id + "Loes",
      generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ var art = ARTEN[seed % ARTEN.length], st = STUFEN.indexOf(level) >= 0 ? level : 1, A = K.gen(st, art); A.art = art; A.st = st; return A; }); },
      check: function(A, ans){ return (K.pruefe || pruefeStd)(A, ans); },
      answer: function(A){ return (K.antwort || antwortStd)(A); },
      hints: function(A){ return K.hinweise ? K.hinweise(A, sprache()) : []; }
    });
    // ---------- Markup ----------
    var wrap = document.createElement("section"); wrap.className = "mk"; wrap.id = id; wrap.setAttribute("data-nobr", ""); wrap.setAttribute("data-nofz", "");
    wrap.innerHTML = '<div class="mk-karte" id="' + id + 'Karte">' +
      '<div class="mk-reihe"><span class="mk-l" id="' + id + 'StL"></span><div class="mk-seg" id="' + id + 'St" role="group"></div></div>' +
      '<div class="mk-reihe"><span class="mk-l" id="' + id + 'ArL"></span><div class="mk-chips" id="' + id + 'Ar" role="group"></div></div>' +
      '<div class="mk-trenn"></div>' +
      '<div class="mk-kopf"><div class="mk-frage" id="' + id + 'Frage"></div><span class="mk-stand" id="' + id + 'Stand"></span></div>' +
      '<div class="mk-ein" id="' + id + 'EinZ"><input id="' + id + 'Ein" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="mk-einheit" id="' + id + 'Einh"></span></div>' +
      '<div class="mk-wahl" id="' + id + 'Wahl" role="group"></div>' +
      '<div class="mk-knoepfe"><button type="button" class="mk-k primaer" id="' + id + 'Pr"></button><button type="button" class="mk-k" id="' + id + 'Loes"></button><button type="button" class="mk-k" id="' + id + 'We"></button>' +
      (K.extra ? '<button type="button" class="mk-k extra" id="' + id + 'Ex"></button>' : "") + "</div>" +
      '<p class="mk-meldung" id="' + id + 'Msg" role="status" aria-live="polite"></p><div class="mk-weg" id="' + id + 'Weg" hidden></div></div>' +
      (K.extra ? '<p class="mk-zurueck-z"><button type="button" class="mk-k" id="' + id + 'Zu"></button></p>' : "");
    if(K.vor) host.insertBefore(wrap, typeof K.vor === "string" ? host.querySelector(K.vor) : K.vor); else host.insertBefore(wrap, host.firstChild);
    var $ = function(s){ return document.getElementById(id + s); };
    var S = { stufe: 1, art: "alle", A: null, versuche: 0, fertig: false, r: 0, n: 0, extra: false };
    try { var gs = JSON.parse(localStorage.getItem("msKarte:" + K.typ) || "{}"); if(gs.stufe === 0 || STUFEN.indexOf(gs.stufe) >= 0) S.stufe = gs.stufe; if(gs.art === "alle" || ARTEN.indexOf(gs.art) >= 0) S.art = gs.art; } catch(e){}
    function merke(){ try { localStorage.setItem("msKarte:" + K.typ, JSON.stringify({ stufe: S.stufe, art: S.art })); } catch(e){} }
    function seed(){ var n = ARTEN.length, s = Math.floor(MS_TASK.neuerSeed() / (2 * n)) * n + n; return s + (S.art === "alle" ? Math.floor(Math.random() * n) : ARTEN.indexOf(S.art)); }
    function leisten(){
      var lang = sprache();
      $("St").innerHTML = STUFEN.concat([0]).map(function(s){ var nm = s ? T("st", null, lang) + " " + s + (K.stufen[s - 1] ? " · " + L(K.stufen[s - 1], lang) : "") : T("gem", null, lang); if(lang === "zh" && s) nm = "第" + s + "级" + (K.stufen[s - 1] ? " · " + L(K.stufen[s - 1], lang) : ""); return '<button type="button" data-s="' + s + '" aria-pressed="' + (s === S.stufe) + '">' + esc(nm) + "</button>"; }).join("");
      $("Ar").innerHTML = ['<button type="button" data-a="alle" aria-pressed="' + (S.art === "alle") + '">' + esc(T("alle", null, lang)) + "</button>"].concat(K.arten.map(function(a){ return '<button type="button" data-a="' + a.k + '" aria-pressed="' + (S.art === a.k) + '">' + esc(L(a.n, lang)) + "</button>"; })).join("");
      $("StL").textContent = T("stufe", null, lang); $("ArL").textContent = T("art", null, lang);
      $("St").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ S.stufe = +b.dataset.s; merke(); leisten(); neueAufgabe(); }); });
      $("Ar").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ S.art = b.dataset.a; merke(); leisten(); neueAufgabe(); }); });
    }
    function knoepfe(){
      var lang = sprache();
      $("Pr").textContent = T("pruefen", null, lang); $("Loes").textContent = T("loesung", null, lang); $("We").textContent = T("weiter", null, lang);
      if(K.extra){ $("Ex").textContent = L(K.extra.n, lang); $("Zu").textContent = T("zurueck", null, lang); }
      $("Ein").setAttribute("aria-label", T("eingabe", null, lang)); $("Stand").textContent = T("stand", { r: S.r, n: S.n }, lang);
    }
    function zeige(){
      var A = S.A, lang = sprache();
      $("Frage").innerHTML = K.frage(A, lang);
      var w = A.ein === "wahl";
      $("EinZ").hidden = w; $("Wahl").hidden = !w; $("Pr").hidden = w;
      $("Einh").textContent = A.einheit ? L(A.einheit, lang) : "";
      $("Ein").value = ""; $("Ein").className = ""; $("Ein").disabled = false;
      $("Ein").setAttribute("inputmode", A.ein === "text" ? "text" : "decimal");
      if(w){ $("Wahl").innerHTML = (A.wahl || []).map(function(o, i){ return '<button type="button" data-v="' + i + '">' + (typeof o === "object" ? L(o, lang) : o) + "</button>"; }).join("");
        $("Wahl").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ wahl(b); }); }); }
      $("Pr").disabled = false; $("Loes").disabled = false;
      $("Msg").textContent = ""; $("Msg").className = "mk-meldung"; $("Weg").innerHTML = ""; $("Weg").hidden = true;
      knoepfe();
    }
    function neueAufgabe(){ var lv = S.stufe || STUFEN[Math.floor(Math.random() * STUFEN.length)]; S.A = MS_TASK.erzeuge(K.typ, { level: lv, seed: seed() }); S.versuche = 0; S.fertig = false; zeige(); }
    function melde(t, k){ $("Msg").textContent = t; $("Msg").className = "mk-meldung " + (k || ""); }
    function wegZeigen(){ $("Weg").innerHTML = '<div class="mk-wt">' + esc(T("wegT")) + "</div>" + K.weg(S.A, sprache()); $("Weg").hidden = false; }
    function abschluss(ok, gezeigt){
      S.fertig = true; S.n++; if(ok) S.r++;
      MS_TASK.melde(S.A, ok, { shown: !!gezeigt, tries: Math.max(1, S.versuche) });
      $("Ein").disabled = true; $("Pr").disabled = true; $("Loes").disabled = true; $("Wahl").querySelectorAll("button").forEach(function(b){ b.disabled = true; });
      knoepfe();
      if(ok){ try { if(window.vbJubel) window.vbJubel(); if(window.msRichtig) window.msRichtig(); } catch(e){} }
    }
    function richtigText(){ var A = S.A; if(A.ein === "wahl"){ var o = (A.wahl || [])[+A.lsg]; return String(typeof o === "object" ? L(o) : o).replace(/<[^>]+>/g, ""); } return (K.antwortText ? K.antwortText(A, sprache()) : (A.ein === "zahl" ? zahl(A.lsg, sprache(), A.stellen) : String(A.lsg))) + (A.einheit ? " " + L(A.einheit) : ""); }
    function pruefen(ans){
      if(S.fertig) return;
      var r = MS_TASK.pruefe(S.A, ans);
      if(r.ungueltig){ melde(T(r.ungueltig === "form" ? "ungueltig" : "leer"), "info"); return; }
      if(r.fast){ melde(L(r.fast), "info"); $("Ein").className = "fast"; return; }
      S.versuche++;
      if(r.ok){ $("Ein").className = "gut"; melde(T("richtig"), "gut"); abschluss(true); return; }
      if(S.versuche < 2){ $("Ein").className = "nein"; melde(T("nochmal"), "nein"); return; }
      $("Ein").className = "nein"; melde(T("falsch") + " " + richtigText(), "nein"); wegZeigen(); abschluss(false);
    }
    function wahl(b){
      if(S.fertig) return; var r = MS_TASK.pruefe(S.A, b.dataset.v); S.versuche++; b.className = r.ok ? "gut" : "nein";
      if(r.ok){ melde(T("richtig"), "gut"); abschluss(true); }
      else if(S.versuche < 2){ melde(T("nochmal"), "nein"); b.disabled = true; }
      else { var g = $("Wahl").querySelector('[data-v="' + S.A.lsg + '"]'); if(g) g.className = "gut"; melde(T("falsch") + " " + richtigText(), "nein"); wegZeigen(); abschluss(false); }
    }
    function extra(an){ S.extra = an; wrap.classList.toggle("mk-extra-an", an); if(an) K.extra.an(); else { K.extra.aus(); if(!S.A) neueAufgabe(); } }
    $("Ein").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(S.fertig) neueAufgabe(); else pruefen($("Ein").value); } });
    $("Pr").addEventListener("click", function(){ pruefen($("Ein").value); });
    $("Loes").addEventListener("click", function(){ if(S.fertig) return; wegZeigen(); melde("", ""); abschluss(false, true); });
    $("We").addEventListener("click", neueAufgabe);
    if(K.extra){ $("Ex").addEventListener("click", function(){ extra(true); }); $("Zu").addEventListener("click", function(){ extra(false); }); }
    // Runde / Wiederholen
    var v = MS_TASK.vorgabe && MS_TASK.vorgabe();
    leisten(); knoepfe();
    if(v && !v.benutzt && v.type === K.typ){ S.A = MS_TASK.erzeuge(K.typ); S.stufe = S.A.__t.level; leisten(); S.versuche = 0; S.fertig = false; zeige(); }
    // Vorgabe einer anderen Übung der Seite (z. B. der Klassischen): erst nach dem Laden entscheiden, damit der Hinweis-Knopf dort bleibt
    else if(v && v.type !== K.typ) setTimeout(function(){ if(!S.extra && !S.A) neueAufgabe(); }, 0);
    else neueAufgabe();
    // Sprache
    var altL = window.MS_LANG && window.MS_LANG.apply;
    function sprachWechsel(){ leisten(); knoepfe(); if(S.A){ var w = !$("Weg").hidden, m = $("Msg").textContent, mk = $("Msg").className, f = S.fertig; zeige(); if(f){ $("Ein").disabled = true; $("Pr").disabled = true; $("Loes").disabled = true; } if(w) wegZeigen(); if(f && m) { $("Msg").textContent = m; $("Msg").className = mk; } } }
    if(window.MS_LANG) window.MS_LANG.apply = function(l){ if(altL) altL.apply(this, arguments); setTimeout(sprachWechsel, 0); };
    // Stufen-Aufstieg („5 richtig in Folge – nächste Stufe?“)
    function aufstieg(){ if(window.MS_AUFSTIEG && MS_AUFSTIEG.auto) MS_AUFSTIEG.auto({ typ: K.typ, reihe: STUFEN, knopf: function(n){ return "#" + id + 'St button[data-s="' + n + '"]'; }, nach: id + "Msg", gemischt: "#" + id + 'St button[data-s="0"][aria-pressed="true"]' }); }
    if(window.MS_AUFSTIEG) aufstieg(); else { var sc = document.createElement("script"); sc.src = "/stufen-aufstieg.js?v=20261220a"; sc.onload = aufstieg; document.head.appendChild(sc); }
    return { typ: TASK, aktuell: function(){ return S.A; }, neu: neueAufgabe, zeige: zeige, extra: extra, element: wrap };
  }
  // 20.12.2026: Kurzform für eine Kachel – Texte P[lang] = { st: [3 Stufen], a: [6 Arten], … }, Karte im Reiter #s_ueben,
  // die bisherige Übung der Seite wandert in <id>Alt und bleibt als „Klassische Übung“; c.alt = alte Engine-Typen (deren Vorgabe öffnet sie).
  function txt(P, k, v, lang){ lang = lang || sprache(); var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k] != null ? P.de[k] : (TX[lang] || TX.de)[k] != null ? (TX[lang] || TX.de)[k] : TX.de[k]; if(s == null) return k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function alleT(P, k){ var o = {}; for(var l in TX) o[l] = txt(P, k, null, l); return o; }
  function einfach(c){
    function start(){
      var host, alt, kl = "mk-kl-" + c.id;
      if(c.vor){   // 20.12.2026: Karte VOR ein bestehendes Element setzen; die alte Übung bleibt, wo sie ist, und wird nur per Body-Klasse ein-/ausgeblendet
        var ziel = document.querySelector(c.vor); if(!ziel || !window.MS_TASK || document.getElementById(c.id + "Karte")) return null;
        host = document.createElement("div"); host.id = c.id + "Host"; host.className = "mk-host"; ziel.parentNode.insertBefore(host, ziel);
        var st0 = document.createElement("style"); st0.textContent = c.verstecke.split(",").map(function(x){ return "body:not(." + kl + ") " + x.trim(); }).join(",") + "{display:none!important}"; document.head.appendChild(st0);
        alt = { set hidden(v){ document.body.classList.toggle(kl, !v); } };
        // 20.12.2026: folge = Element, dessen hidden-Attribut auch die Karte ein-/ausblendet (Funktions-Kacheln: Modus Erklären/Üben)
        if(c.folge){ var fe = document.querySelector(c.folge); if(fe){ var sync = function(){ host.hidden = fe.hidden; }; new MutationObserver(sync).observe(fe, { attributes: true, attributeFilter: ["hidden"] }); sync(); } }
      } else {
        host = document.querySelector(c.host || "#s_ueben"); if(!host || !window.MS_TASK || document.getElementById(c.id + "Karte")) return null;
        alt = document.createElement("div"); alt.id = c.id + "Alt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
      }
      function obj(k, i){ var o = {}; for(var l in TX){ var X = c.P[l] || c.P.de; o[l] = i == null ? txt(c.P, k, null, l) : (X[k] || c.P.de[k])[i]; } return o; }
      var K = neu({ host: host, id: c.id, typ: c.typ, topics: c.topics || [],
        stufen: [0, 1, 2].map(function(i){ return obj("st", i); }),
        arten: c.arten.map(function(k, i){ return { k: k, n: obj("a", i) }; }),
        gen: function(st, art){ var A = c.gen(st, art); A.art = art;
          if(A.ein === "wahl" && !A.wahl) A.wahl = A.optT ? A.optT.map(function(k){ return obj(k); }) : A.opt.map(function(o){ return '<bdi dir="ltr">' + esc(o) + "</bdi>"; });
          return A; },
        pruefe: c.pruefe, frage: c.frage, weg: c.weg, hinweise: c.hinweise, antwort: c.antwort, antwortText: c.antwortText,
        extra: { n: obj("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
      alt.hidden = true;
      // „Eigene Aufgabe“ (eigene-aufgabe.js) gehört zur Karte, nicht zur Klassischen Übung: aus dem versteckten Teil herausholen (auch wenn es erst später eingebaut wird)
      var hol = function(){ var B = c.vor ? [].slice.call(document.querySelectorAll(c.verstecke)) : [alt];
        B.forEach(function(b){ [].forEach.call(b.querySelectorAll(".ms-eig"), function(e){ host.appendChild(e); }); }); };
      hol(); document.addEventListener("DOMContentLoaded", hol); window.addEventListener("load", hol);
      var v = MS_TASK.vorgabe && MS_TASK.vorgabe(); if(v && K && (c.alt || []).indexOf(v.type) >= 0) K.extra(true);
      if(c.fertig) c.fertig(K);
      return K;
    }
    if(document.querySelector(c.vor || c.host || "#s_ueben")) return start();
    document.addEventListener("DOMContentLoaded", start); return null;
  }
  // Zeile im Lösungsweg
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + esc(l || "") + '</span><span class="mk-wr" dir="ltr">' + r + "</span></div>"; }
  // Fisher-Yates (ein sort mit Zufallsvergleich ist nicht in allen Browsern reproduzierbar)
  function mische(L){ for(var i = L.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  // ---- 20.12.2026: kleine Skizzen für Aufgaben (Winkel, Parallelen, Dreiecke, Uhr) – SVG mit currentColor (Tag/Nacht) ----
  var SK = (function(){
    var BL = "#1E6FE8", OR = "#E08A00";
    function f(x){ return Math.round(x * 10) / 10; }
    function pt(c, r, a){ var t = a * Math.PI / 180; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }   // Winkel mathematisch (gegen den Uhrzeiger, y nach oben)
    function ang(v, p){ return (Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI + 360) % 360; }
    function bogen(c, a1, a2, r, txt, frage){ // von a1 gegen den Uhrzeiger bis a2
      var d = ((a2 - a1) % 360 + 360) % 360, p1 = pt(c, r, a1), p2 = pt(c, r, a2), m = pt(c, r + (d < 40 ? 16 : 12), a1 + d / 2), col = frage ? OR : BL;
      var s = '<path d="M' + f(c[0]) + " " + f(c[1]) + " L" + f(p1[0]) + " " + f(p1[1]) + " A" + r + " " + r + " 0 " + (d > 180 ? 1 : 0) + " 0 " + f(p2[0]) + " " + f(p2[1]) + ' Z" fill="' + col + '" fill-opacity=".22" stroke="' + col + '" stroke-width="1.6"/>';
      if(d > 89.5 && d < 90.5 && !frage) s = '<path d="M' + f(c[0]) + " " + f(c[1]) + " L" + f(p1[0]) + " " + f(p1[1]) + " A" + r + " " + r + " 0 0 0 " + f(p2[0]) + " " + f(p2[1]) + ' Z" fill="' + col + '" fill-opacity=".22" stroke="' + col + '" stroke-width="1.6"/><circle cx="' + f(pt(c, r * 0.45, a1 + 45)[0]) + '" cy="' + f(pt(c, r * 0.45, a1 + 45)[1]) + '" r="2" fill="currentColor"/>';   // rechter Winkel: Viertelkreis mit Punkt
      return s + (txt ? '<text x="' + f(m[0]) + '" y="' + f(m[1] + 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + (frage ? OR : "currentColor") + '">' + txt + "</text>" : "");
    }
    function linie(p, q, w){ return '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }
    function text(p, t, gr){ return '<text x="' + f(p[0]) + '" y="' + f(p[1]) + '" text-anchor="middle" font-size="' + (gr || 13) + '" font-weight="700" fill="currentColor">' + t + "</text>"; }
    function svg(w, h, inner){ return '<svg class="mk-skizze" viewBox="0 0 ' + w + " " + h + '" width="' + Math.round(w * 1.3) + '" height="' + Math.round(h * 1.3) + '" dir="ltr" role="img" aria-hidden="true" style="display:block;max-width:100%;height:auto;margin:6px 0;color:inherit">' + inner + "</svg>"; }
    return {
      // zwei Geraden durch O: Marken = [{von, bis, txt, frage}]
      kreuz: function(a, marken){ var c = [130, 75], s = linie(pt(c, 110, 0), pt(c, 110, 180)) + linie(pt(c, 80, a), pt(c, 80, a + 180)); marken.forEach(function(m){ s += bogen(c, m.von, m.bis, 24, m.txt, m.frage); }); return svg(260, 150, s); },
      // Parallelen y=45 und y=115, Schnittgerade mit Winkel a; marken = [{p: 0|1, q: 1..4, txt, frage}]
      parallelen: function(a, marken){ var P = [[150, 45], [150 - 70 / Math.tan(a * Math.PI / 180), 115]], s = linie([10, 45], [290, 45]) + linie([10, 115], [290, 115]) + linie(pt(P[0], 45, a), pt(P[1], 45, a + 180));
        s += '<path d="M268 39 l8 6 -8 6 M268 109 l8 6 -8 6" fill="none" stroke="currentColor" stroke-width="1.6"/>';   // Pfeile = parallel
        marken.forEach(function(m){ var b = [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]][m.q - 1]; s += bogen(P[m.p], b[0], b[1], 20, m.txt, m.frage); }); return svg(300, 160, s); },
      // Dreieck aus α, β; lab = {A, B, C}: Text oder null, frage = "A"|"B"|"C"; aus = Außenwinkel bei C {txt, frage}
      dreieck: function(al, be, lab, aus){ var t = Math.PI / 180, d = Math.sin(be * t) / Math.sin((al + be) * t), C0 = [d * Math.cos(al * t), d * Math.sin(al * t)];
        var xs = [0, 1, C0[0]], ys = [0, 0, C0[1]], x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys), k = Math.min(210 / (x1 - x0), 150 / (y1 || 1));
        var M = function(p){ return [40 + (p[0] - x0) * k + (210 - (x1 - x0) * k) / 2, 180 - p[1] * k]; }, A = M([0, 0]), B = M([1, 0]), C = M(C0), s = "";
        if(aus){ var e = [C[0] + (C[0] - A[0]) * 0.45, C[1] + (C[1] - A[1]) * 0.45]; s += '<line x1="' + f(C[0]) + '" y1="' + f(C[1]) + '" x2="' + f(e[0]) + '" y2="' + f(e[1]) + '" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/>'; s += bogen(C, ang(C, B), ang(C, e), 20, aus.txt, aus.frage); }
        s += '<polygon points="' + [A, B, C].map(function(p){ return f(p[0]) + "," + f(p[1]); }).join(" ") + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
        var w = function(V, P1, P2, L){ if(L == null) return ""; var a1 = ang(V, P1), a2 = ang(V, P2); if(((a2 - a1) + 360) % 360 > 180){ var x = a1; a1 = a2; a2 = x; } return bogen(V, a1, a2, 20, L, L === "?"); };
        s += w(A, B, C, lab.A) + w(B, C, A, lab.B) + (aus ? "" : w(C, A, B, lab.C));
        s += text([A[0] - 10, A[1] + 14], "A") + text([B[0] + 10, B[1] + 14], "B") + text([C[0], C[1] - 9], "C");
        return svg(290, 200, s); },
      // Uhr mit Stunden- und Minutenzeiger (Winkel vom 12-Uhr-Strich im Uhrzeigersinn)
      uhr: function(wh, wm){ var c = [80, 80], s = '<circle cx="80" cy="80" r="66" fill="none" stroke="currentColor" stroke-width="2.4"/>';
        for(var i = 0; i < 12; i++){ var p1 = pt(c, 66, 90 - i * 30), p2 = pt(c, i % 3 ? 58 : 52, 90 - i * 30); s += linie(p1, p2, i % 3 ? 1.5 : 3); }
        s += linie(c, pt(c, 36, 90 - wh), 5) + linie(c, pt(c, 54, 90 - wm), 3) + '<circle cx="80" cy="80" r="4" fill="currentColor"/>';
        var d = ((wh - wm) % 360 + 360) % 360, a1 = d <= 180 ? 90 - wh : 90 - wm, dd = d <= 180 ? d : 360 - d; if(dd > 0.5) s += bogen(c, a1, a1 + dd, 22, "?", true);
        return svg(160, 160, s); },
      // Winkel rund um einen Punkt: Liste von {w, txt, frage}
      voll: function(L){ var c = [90, 80], a = 90, s = '<circle cx="90" cy="80" r="3" fill="currentColor"/>';
        L.forEach(function(x){ s += bogen(c, a, a + x.w, 30 + (x.w < 45 ? 10 : 0), x.txt, x.frage); a += x.w; });
        a = 90; L.forEach(function(x){ s += linie(c, pt(c, 68, a)); a += x.w; }); return svg(180, 160, s); }
    };
  })();
  window.MS_KARTE = { mische: mische, skizze: SK, neu: neu, zahl: zahl, lies: lies, sprache: sprache, L: L, esc: esc, einfach: einfach, txt: txt, alle: alleT, zeile: zeile };
})();
