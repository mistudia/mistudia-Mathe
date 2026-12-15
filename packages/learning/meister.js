// ============================================================
// packages/learning/meister.js → /learning/meister.js – Beherrschung je Thema als Sterne (15.12.2026)
// Auf Klassen- und Themenseiten (/klasse/…, /thema/…, auch /xx/…): hinter jedem Themen-Link 4 kleine Sterne,
// auf der Themenseite (body[data-thema]) oben „Dein Stand“.
// Stufen wie auf dem Server (learning_record): 0 neu · 1 begonnen · 2 geübt (≥ 5 richtig) ·
// 3 sicher (≥ 10 richtig auf min(2, Zahl der Stufen) Stufen) · 4 gemeistert (sicher und ≥ 7 Tage später wieder richtig).
// Quelle: Übersicht vom Server (localStorage „msLernStand“.topics, über /learning/sync.js) – ohne Konto eine
// Schätzung aus dem Aufgaben-Protokoll dieses Geräts („msTaskLog“, letzte 200 Aufgaben). Es zählt der höhere Wert.
// ============================================================
(function(){
  "use strict";
  if(window.MS_MEISTER) return;
  var TX = {
    de: ["noch nicht geübt", "begonnen", "geübt", "sicher", "gemeistert", "Dein Stand", "{c} richtig", "Üben, bis das Thema „sicher“ ist: 10 richtige Aufgaben auf zwei Stufen. Gemeistert ist es, wenn du es eine Woche später noch kannst."],
    en: ["not practised yet", "started", "practised", "confident", "mastered", "Your level", "{c} correct", "Practise until the topic is “confident”: 10 correct tasks on two levels. It is mastered when you still know it a week later."],
    es: ["aún sin practicar", "empezado", "practicado", "seguro", "dominado", "Tu nivel", "{c} correctas", "Practica hasta que el tema esté «seguro»: 10 ejercicios correctos en dos niveles. Lo dominas si una semana después aún lo sabes."],
    zh: ["尚未练习", "已开始", "已练习", "熟练", "精通", "你的水平", "答对 {c} 题", "练到“熟练”：在两个难度上答对 10 题。一周后仍然会，就算精通。"],
    fr: ["pas encore travaillé", "commencé", "travaillé", "sûr", "maîtrisé", "Ton niveau", "{c} justes", "Entraîne-toi jusqu’à « sûr » : 10 exercices justes sur deux niveaux. C’est maîtrisé si tu le sais encore une semaine plus tard."],
    ru: ["ещё не тренировал", "начато", "потренировано", "уверенно", "освоено", "Твой уровень", "верно: {c}", "Тренируйся до «уверенно»: 10 верных заданий на двух уровнях. Тема освоена, если через неделю ты всё ещё её знаешь."],
    ar: ["لم تتدرب بعد", "بدأت", "تدربت", "متمكن", "أتقنت", "مستواك", "{c} صحيحة", "تدرّب حتى تصبح «متمكنًا»: 10 تمارين صحيحة في مستويين. وتكون قد أتقنت الموضوع إذا بقيت تعرفه بعد أسبوع."],
    ja: ["まだ練習していない", "始めた", "練習した", "自信あり", "マスター", "あなたのレベル", "{c} 問正解", "「自信あり」まで練習：2 つのレベルで 10 問正解。1 週間後もできればマスターです。"],
    pt: ["ainda não praticado", "começado", "praticado", "seguro", "dominado", "Seu nível", "{c} certas", "Pratique até o tema ficar “seguro”: 10 tarefas certas em dois níveis. Está dominado se você ainda souber uma semana depois."],
    it: ["non ancora esercitato", "iniziato", "esercitato", "sicuro", "padroneggiato", "Il tuo livello", "{c} giuste", "Esercitati fino a «sicuro»: 10 esercizi giusti su due livelli. È padroneggiato se lo sai ancora una settimana dopo."]
  };
  function lang(){ var l = (document.documentElement.lang || "de").slice(0, 2); return TX[l] ? l : "de"; }
  function lies(k, e){ try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? e : v; } catch(x){ return e; } }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Schätzung aus dem Protokoll (gleiche Regeln wie der Server, ohne Abwertung bei falscher Wiederholung)
  function lokal(f){
    var T = {};
    lies("msTaskLog", []).forEach(function(e){
      if(!e.topic || (f && (e.subject || "math") !== f)) return;
      var t = T[e.topic] || (T[e.topic] = { c: 0, w: 0, lv: {}, nlv: e.nlv || 1, m: 0, sicher: null });
      t.nlv = Math.max(t.nlv, e.nlv || 1);
      if(e.ok && !e.shown){
        t.c++; t.lv[e.level] = 1;
        if(t.m === 3 && t.sicher && e.day >= plus(t.sicher, 7)) t.m = 4;
        else if(t.m < 3 && t.c >= 10 && Object.keys(t.lv).length >= Math.min(2, t.nlv)){ t.m = 3; t.sicher = e.day; }
        else if(t.m < 2 && t.c >= 5) t.m = 2;
        else if(t.m < 1) t.m = 1;
      } else { t.w++; if(t.m < 1) t.m = 1; }
    });
    return T;
  }
  function plus(d, n){ var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  // f = "math" oder "physics" (15.12.2026: Physik-Stand liegt in „msLernStand.physics“); ohne Angabe wie bisher (Mathe-Seiten)
  function stand(f){
    var S = (lies(f === "physics" ? "msLernStand.physics" : "msLernStand", null) || {}).topics || {}, L = lokal(f), o = {};
    Object.keys(L).forEach(function(id){ o[id] = { m: L[id].m, c: L[id].c }; });
    Object.keys(S).forEach(function(id){ var s = S[id], a = o[id]; if(!a || (s.m || 0) >= a.m) o[id] = { m: s.m || 0, c: Math.max(s.c || 0, a ? a.c : 0) }; });
    return o;
  }
  function sterne(m){
    var T = TX[lang()], h = "";
    for(var i = 1; i <= 4; i++) h += '<span class="' + (i <= m ? "msM an" : "msM") + '" aria-hidden="true">★</span>';
    return '<span class="msMeister" role="img" aria-label="' + esc(T[m]) + '" title="' + esc(T[m]) + '">' + h + "</span>";
  }
  function css(){
    if(document.getElementById("msMeisterCss")) return;
    var s = document.createElement("style"); s.id = "msMeisterCss";
    s.textContent = ".msMeister{display:inline-flex;gap:1px;margin-inline-start:4px;vertical-align:baseline;white-space:nowrap}.msM{color:#a3acb9;font-size:.85em}.msM.an{color:#b45309}"
      + "html.ms-nacht .msM{color:#5b6b85}html.ms-nacht .msM.an{color:#fbbf24}"
      + ".msMBox{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;margin:4px auto 12px;padding:8px 14px;border:1px solid #b0b0b8;border-radius:14px;background:#fffbeb;color:#1a2233;max-width:640px}"
      + ".msMBox .msMeister{font-size:22px}.msMBox b{color:#0b1e3f}.msMBox small{flex-basis:100%;text-align:center;color:#4f5b6e}"
      + "html.ms-nacht .msMBox{background:#2a2412;border-color:#6b5a2a;color:#f8e7b9}html.ms-nacht .msMBox b{color:#fde68a}html.ms-nacht .msMBox small{color:#e6d6a8}";
    document.head.appendChild(s);
  }
  function zeichnen(){
    css();
    var M = stand(), T = TX[lang()];
    document.querySelectorAll('a[href*="/thema/"]').forEach(function(a){
      var m = /\/thema\/([a-z0-9-]+)\/?$/.exec(a.getAttribute("href") || ""); if(!m) return;
      var alt = a.nextElementSibling; if(alt && alt.classList.contains("msMeister")) alt.remove();
      var st = M[m[1]]; if(!st || !st.m) return;            // ungeübte Themen ohne Sterne – die Liste bleibt ruhig
      a.insertAdjacentHTML("afterend", sterne(st.m));
    });
    var id = document.body.getAttribute("data-thema"), h1 = document.getElementById("titel");
    if(id && h1){
      var box = document.getElementById("msMBox"), st = M[id] || { m: 0, c: 0 };
      if(!box){ box = document.createElement("div"); box.id = "msMBox"; box.className = "msMBox"; var sub = h1.nextElementSibling; (sub && sub.classList.contains("sub") ? sub : h1).insertAdjacentElement("afterend", box); }
      box.innerHTML = "<b>" + esc(T[5]) + ":</b> " + sterne(st.m) + " <span>" + esc(T[st.m]) + (st.c ? " · " + esc(T[6].replace("{c}", st.c)) : "") + "</span>" + (st.m < 3 ? "<small>" + esc(T[7]) + "</small>" : "");
    }
  }
  window.MS_MEISTER = { stand: stand, zeichnen: zeichnen, sterne: function(m){ css(); return sterne(m); }, text: function(m){ return TX[lang()][m]; } };
  document.addEventListener("ms-lernstand", zeichnen);
  window.addEventListener("storage", function(e){ if(e.key === "msLernStand" || e.key === "msTaskLog") zeichnen(); });
  // Sprache wechselt (klasse-sprache.js setzt html lang) → neu zeichnen
  try { new MutationObserver(zeichnen).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch(e){}
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", zeichnen); else zeichnen();
  // Server-Stand holen (Punkte-Abgleich); sync.js lädt sonst nur mit der Aufgaben-Engine
  if(!document.querySelector('script[src^="/learning/sync.js"]')){ var s = document.createElement("script"); s.src = "/learning/sync.js?v=20261215a"; s.defer = true; document.head.appendChild(s); }
})();
