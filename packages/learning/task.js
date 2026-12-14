// ============================================================
// packages/learning/task.js → /learning/task.js – Aufgaben-Engine (Phase 2, 14.12.2026)
// Eine gemeinsame Hülle um die vorhandenen Generatoren (Mathe jetzt, Physik später).
// Jeder Aufgabentyp liefert dieselben Dinge, alles Weitere (Statistik, XP, Wiederholung) hängt nur hieran:
//
//   MS_TASK.register({
//     id: "math.gleichung.linear",      // eindeutig, Fach als Präfix
//     subject: "math",                  // optional, sonst Präfix der id
//     topics: ["lineare-gleichungen"],  // Themen-IDs aus apps/math/curriculum/themen.json
//     levels: [1, 2, 3],                // Schwierigkeitsstufen
//     generate(seed, level, lang)       // → Aufgabe (reines Datenobjekt); gleicher seed + level = gleiche Aufgabe
//     check(task, answer)               // → { ok, partial?, feedback? }  (rein, ohne DOM)
//     answer(task)                      // → eine richtige Antwort im Eingabeformat (für Tests und „Lösung zeigen“)
//     hints(task)                       // optional → [Hinweis 1, Hinweis 2, …] (Idee, erster Schritt …)
//   })
//
//   MS_TASK.erzeuge(id, { seed?, level?, lang? }) → Aufgabe mit Meta-Feld __t { id, seed, level, t0, hints }
//   MS_TASK.pruefe(task, answer)                  → Ergebnis von check
//   MS_TASK.hinweis(task)                         → nächster Hinweis (zählt task.__t.hints hoch) oder null
//   MS_TASK.melde(task, ok, { shown, tries })     → Ereignis „task:result“ auf document mit
//        { subject, topic, type, level, seed, ok, hintsUsed, shown, tries, ms }
//        – zählt auch in /fortschritt.js (MS_FS.melde, höchstens einmal je Bedienung)
//        – falsche Aufgaben landen in localStorage „msTaskFehler“ (für „Wiederholen“, Phase 4)
//   MS_TASK.mitSeed(seed, fn)   führt fn mit Math.random = Startwert-Zufall aus (Adapter für alte Generatoren)
//   MS_TASK.rng(seed)           Zufallsfolge (mulberry32), Werte 0 … 1
// ============================================================
(function(){
  "use strict";
  if(window.MS_TASK) return;
  var TYPEN = {}, LOG_KEY = "msTaskLog", FEHLER_KEY = "msTaskFehler";

  function rng(seed){
    var a = (seed >>> 0) || 1;
    return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function neuerSeed(){
    try { var u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] || 1; } catch(e){ return (Math.floor(Math.random() * 4294967295) >>> 0) || 1; }
  }
  // Alte Generatoren rufen Math.random direkt auf: für die Dauer von fn durch den Startwert-Zufall ersetzen.
  var tiefe = 0;
  function mitSeed(seed, fn){
    var alt = Math.random; Math.random = rng(seed); tiefe++;
    try { return fn(); } finally { tiefe--; Math.random = alt; }
  }
  function lies(k, ersatz){ try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? ersatz : v; } catch(e){ return ersatz; } }
  function schreib(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function heute(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  function register(def){
    if(!def || !def.id || typeof def.generate !== "function" || typeof def.check !== "function") throw new Error("MS_TASK.register: id, generate und check sind nötig");
    def.subject = def.subject || def.id.split(".")[0];
    def.levels = def.levels && def.levels.length ? def.levels : [1];
    def.topics = def.topics || [];
    TYPEN[def.id] = def;
    try { document.dispatchEvent(new CustomEvent("task:type", { detail: { id: def.id } })); } catch(e){}
    return def;
  }
  function typ(id){ return TYPEN[id] || null; }
  function erzeuge(id, o){
    var d = TYPEN[id]; if(!d) throw new Error("MS_TASK: unbekannter Typ " + id);
    o = o || {};
    var seed = o.seed != null ? (o.seed >>> 0) || 1 : neuerSeed();
    var level = o.level != null && d.levels.indexOf(o.level) >= 0 ? o.level : d.levels[Math.floor(Math.random() * d.levels.length)];
    var lang = o.lang || window.MS_MATH_LANG || "de";
    var task = d.generate(seed, level, lang);
    if(!task || typeof task !== "object") throw new Error("MS_TASK: generate von " + id + " lieferte keine Aufgabe");
    Object.defineProperty(task, "__t", { value: { id: id, seed: seed, level: level, lang: lang, t0: Date.now(), hints: 0, gemeldet: false }, enumerable: false, writable: true });
    return task;
  }
  function pruefe(task, answer){ var d = TYPEN[task.__t.id], r = d.check(task, answer); return typeof r === "boolean" ? { ok: r } : (r || { ok: false }); }
  function hinweis(task){
    var d = TYPEN[task.__t.id], H = d.hints ? d.hints(task) || [] : [];
    if(task.__t.hints >= H.length) return null;
    return H[task.__t.hints++];
  }
  function melde(task, ok, extra){
    if(!task || !task.__t || task.__t.gemeldet) return null;
    task.__t.gemeldet = true; extra = extra || {};
    var d = TYPEN[task.__t.id] || {};
    var e = { subject: d.subject, topic: (d.topics || [])[0] || null, type: task.__t.id, level: task.__t.level, seed: task.__t.seed,
      ok: !!ok, hintsUsed: task.__t.hints, shown: !!extra.shown, tries: extra.tries || 1, ms: Date.now() - task.__t.t0, day: heute() };
    // kurzes Protokoll (letzte 200) und Liste der falschen Aufgaben (für „Wiederholen“ nach 1, 3, 7 Tagen – Phase 4)
    var log = lies(LOG_KEY, []); log.push(e); if(log.length > 200) log = log.slice(-200); schreib(LOG_KEY, log);
    var F = lies(FEHLER_KEY, []), k = e.type + "|" + e.level + "|" + e.seed;
    F = F.filter(function(f){ return f.k !== k; });
    if(!e.ok) F.push({ k: k, type: e.type, level: e.level, seed: e.seed, topic: e.topic, day: e.day, fixed: false });
    if(F.length > 100) F = F.slice(-100); schreib(FEHLER_KEY, F);
    try { if(window.MS_FS && MS_FS.melde) MS_FS.melde(!!ok); } catch(x){}
    try { document.dispatchEvent(new CustomEvent("task:result", { detail: e })); } catch(x){}
    return e;
  }
  window.MS_TASK = { register: register, registerTaskType: register, typ: typ, typen: function(){ return Object.keys(TYPEN); },
    erzeuge: erzeuge, pruefe: pruefe, hinweis: hinweis, melde: melde, mitSeed: mitSeed, rng: rng, neuerSeed: neuerSeed,
    protokoll: function(){ return lies(LOG_KEY, []); }, fehler: function(){ return lies(FEHLER_KEY, []); }, version: "20261214a" };
})();
