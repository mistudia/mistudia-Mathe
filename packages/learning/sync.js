// ============================================================
// packages/learning/sync.js → /learning/sync.js – Punkte, Level und Abgleich mit dem Konto (Phase 4, 14.12.2026)
// Hört auf „task:result“ (/learning/task.js), zeigt kurz „+30 XP“ und sammelt die Ergebnisse in
// localStorage „msLernQueue“. Ist die App mit VocabBoss verbunden (Anmeldung oder Kopplungs-Code, MS_KONTO aus
// /konto.js), gehen sie gebündelt an learning_record bzw. learning_record_code (sql/learning_phase4.sql). Der Server
// rechnet die XP selbst aus; seine Übersicht (XP, Level, Serie, Themen, fällige Wiederholungen, Erfolge) liegt danach
// in localStorage „msLernStand“ (Ereignis „ms-lernstand“). Ohne Verbindung bleiben die Ergebnisse auf dem Gerät
// (höchstens 1.000) und werden beim ersten Verbinden nachgereicht – Gäste verlieren nichts.
//   MS_LERN.stand()  → { xp, level, naechstes, heuteXp, serie, verbunden, offen, achievements, topics }
//   MS_LERN.laden()  → Übersicht vom Server holen (Promise)   MS_LERN.senden() → jetzt abgleichen
// ============================================================
(function(){
  "use strict";
  if(window.MS_LERN) return;
  var Q = "msLernQueue", ST = "msLernStand", MAX = 1000;
  // Fach der Seite (15.12.2026: Physik): window.MS_FACH = "physics" vor dem Laden setzen; Standard Mathe.
  // Jedes Ergebnis trägt sein Fach; gesendet wird je Fach, die Übersicht liegt je Fach (Mathe unter „msLernStand“).
  var FACH = window.MS_FACH === "physics" ? "physics" : "math";
  function stKey(f){ return f === "math" ? ST : ST + "." + f; }
  function fachVon(e){ return e.subject === "physics" ? "physics" : "math"; }
  function lies(k, e){ try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? e : v; } catch(x){ return e; } }
  function schreib(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(x){} }
  function heute(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function level(xp){ return 1 + Math.floor(Math.pow(Math.max(xp, 0) / 100, 2 / 3)); }
  function xpFuer(l){ return l <= 1 ? 0 : Math.ceil(100 * Math.pow(l - 1, 1.5)); }        // ab dieser XP-Summe gilt Level l
  function verbindung(){ try { return window.MS_KONTO && MS_KONTO.verbindung ? MS_KONTO.verbindung() : null; } catch(e){ return null; } }

  // ---------- „+30 XP“ ----------
  function toast(n){
    if(!(n > 0)) return;
    var el = document.createElement("div"); el.className = "ms-xp-toast"; el.textContent = "+" + n + " XP"; el.setAttribute("aria-hidden", "true");
    if(!document.getElementById("msXpCss")){
      var s = document.createElement("style"); s.id = "msXpCss";
      s.textContent = ".ms-xp-toast{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483100;background:#15803d;color:#fff;font:800 18px/1 system-ui,sans-serif;padding:8px 16px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:msXp 1.8s ease-out forwards;pointer-events:none}@keyframes msXp{0%{opacity:0;transform:translate(-50%,-10px)}15%{opacity:1;transform:translate(-50%,0)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-14px)}}@media (prefers-reduced-motion:reduce){.ms-xp-toast{animation:none;opacity:1}}";
      document.head.appendChild(s);
    }
    document.body.appendChild(el); setTimeout(function(){ el.remove(); }, 1900);
  }

  // ---------- Warteschlange ----------
  document.addEventListener("task:result", function(ev){
    var e = ev.detail; if(!e || !e.id) return;
    var L = lies(Q, []); L.push({ id: e.id, subject: e.subject || FACH, type: e.type, topic: e.topic, level: e.level, seed: e.seed, ok: e.ok, hintsUsed: e.hintsUsed, shown: e.shown, day: e.day, nlv: e.nlv, xp: e.xp });
    if(L.length > MAX) L = L.slice(-MAX);
    schreib(Q, L); toast(e.xp);
    try { document.dispatchEvent(new CustomEvent("ms-lernstand", { detail: { lokal: true } })); } catch(x){}
    plane(3000);
  });
  var timer = null, laeuft = false, sqlFehlt = false;
  function plane(ms){ clearTimeout(timer); timer = setTimeout(senden, ms == null ? 3000 : ms); }
  function rpc(name, args){ return MS_KONTO.client().then(function(c){ return c.rpc(name, args); }); }
  function uebernehmen(d, f){
    if(!d) return;
    d.zeit = Date.now(); schreib(stKey(f || d.subject || FACH), d);
    try { if(window.MS_TASK && MS_TASK.fehlerVomServer) MS_TASK.fehlerVomServer(d.reviews_due); } catch(x){}
    try { document.dispatchEvent(new CustomEvent("ms-lernstand", { detail: d })); } catch(x){}
  }
  function senden(){
    var v = verbindung(); if(!v || laeuft || sqlFehlt) return Promise.resolve(false);
    var L = lies(Q, []);
    if(!L.length) return laden();
    var f = fachVon(L[0]), teil = L.filter(function(e){ return fachVon(e) === f; }).slice(0, 200), daten = teil.map(function(e){ return { id: e.id, type: e.type, topic: e.topic, level: e.level, seed: e.seed, ok: e.ok, hintsUsed: e.hintsUsed, shown: e.shown, day: e.day, nlv: e.nlv }; });
    laeuft = true;
    return rpc(v.code ? "learning_record_code" : "learning_record", v.code ? { p_code: v.code, p_subject: f, p_events: daten } : { p_subject: f, p_events: daten })
      .then(function(r){
        laeuft = false;
        if(r && r.error){ if(/function|does not exist|schema cache/i.test(r.error.message || "")) sqlFehlt = true; return false; }
        var ids = {}; teil.forEach(function(e){ ids[e.id] = 1; });
        schreib(Q, lies(Q, []).filter(function(e){ return !ids[e.id]; }));
        uebernehmen(r && r.data, f);
        if(lies(Q, []).length) plane(500);
        return true;
      })
      .catch(function(){ laeuft = false; return false; });
  }
  function laden(f){
    f = f === "physics" || f === "math" ? f : FACH;
    var v = verbindung(); if(!v || sqlFehlt) return Promise.resolve(false);
    return rpc(v.code ? "learning_overview_code" : "learning_overview", v.code ? { p_code: v.code, p_subject: f } : { p_subject: f })
      .then(function(r){ if(r && r.error){ if(/function|does not exist|schema cache/i.test(r.error.message || "")) sqlFehlt = true; return false; } uebernehmen(r && r.data, f); return true; })
      .catch(function(){ return false; });
  }
  // Stand für die Anzeige: Server-Übersicht + noch nicht gesendete Ergebnisse (geschätzt nach denselben Regeln)
  function stand(f){
    f = f === "physics" || f === "math" ? f : FACH;
    var S = lies(stKey(f), null), L = lies(Q, []).filter(function(e){ return fachVon(e) === f; }), h = heute(), offenXp = 0, offenHeute = 0;
    L.forEach(function(e){ offenXp += e.xp || 0; if(e.day === h) offenHeute += e.xp || 0; });
    var basis = S ? +S.xp || 0 : 0, xp = basis + offenXp, lv = level(xp);
    var heuteServer = S && S.today && S.zeit && heute() === (function(d){ d = new Date(d); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); })(S.zeit) ? +S.today.xp || 0 : 0;
    return { xp: xp, level: lv, abLevel: xpFuer(lv), naechstes: xpFuer(lv + 1), heuteXp: heuteServer + offenHeute, serie: S ? S.streak || 0 : 0,
      verbunden: !!verbindung(), sqlFehlt: sqlFehlt, offen: L.length, achievements: S ? S.achievements || [] : [], topics: S ? S.topics || {} : {}, server: !!S };
  }
  window.MS_LERN = { stand: stand, laden: laden, senden: senden, level: level, xpFuer: xpFuer, fach: FACH };
  try { document.dispatchEvent(new CustomEvent("ms-lernstand", { detail: { start: true } })); } catch(x){}
  // beim Öffnen: Offenes nachreichen bzw. Stand auffrischen (konto.js lädt später – kurz warten)
  setTimeout(function(){ var S = lies(stKey(FACH), null); if(lies(Q, []).length) senden(); else if(!S || Date.now() - (S.zeit || 0) > 10 * 60 * 1000) laden(); }, 2500);
  document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "hidden" && lies(Q, []).length) senden(); });
})();
