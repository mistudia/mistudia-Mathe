// ============================================================
// packages/learning/task.js → /learning/task.js – Aufgaben-Engine (Phase 2, 14.12.2026)
// Eine gemeinsame Hülle um die vorhandenen Generatoren (Mathe jetzt, Physik später).
//
//   MS_TASK.register({
//     id: "math.gleichung.linear",      // eindeutig, Fach als Präfix
//     topics: ["lineare-gleichungen"],  // Themen-IDs aus apps/math/curriculum/themen.json
//     levels: [1, 2, 3],                // Schwierigkeitsstufen
//     generate(seed, level, lang)       // → Aufgabe (Datenobjekt); gleicher seed + level = gleiche Aufgabe
//     check(task, answer)               // → { ok, ungueltig? }  (rein, ohne DOM)
//     answer(task)                      // → eine richtige Antwort im Eingabeformat (Tests, Lösung)
//     hints(task)                       // optional → [Hinweis 1 (Idee), Hinweis 2 (erster Schritt) …], Text in der Seitensprache
//     hinweisAnker                      // optional: CSS-Auswahl, vor der der Knopf „Hinweis“ steht (Standard #loesBtn)
//   })
//   MS_TASK.erzeuge(id, { seed?, level? })   → Aufgabe mit Meta-Feld __t { id, seed, level, t0, hints }
//        – Adresse ?aufgabe=<typ>:<stufe>:<startwert> (Runde/Wiederholen) gibt Startwert und Stufe vor
//   MS_TASK.pruefe(task, answer), MS_TASK.hinweis(task)
//   (eine Aufgabe kann mit task.thema eines der topics des Typs wählen, sonst zählt das erste – 15.12.2026)
//   MS_TASK.melde(task, ok, { shown, tries }) → Ereignis „task:result“ { id, subject, topic, type, level, seed, ok,
//        hintsUsed, shown, tries, ms, day, nlv, review, xp } – zählt in /fortschritt.js, führt die Wiederholungsliste
//        (falsch → nach 1 Tag, richtig wiederholt → nach 3, dann 7 Tagen, danach erledigt) und die laufende Runde weiter.
//   MS_TASK.faellig(), MS_TASK.fehler(), MS_TASK.runde(items), MS_TASK.adresse(typ, stufe, startwert), MS_TASK.SEITEN
//   MS_TASK.mitSeed(seed, fn) – Math.random für die Dauer von fn = Startwert-Zufall (Adapter für alte Generatoren)
// Lädt /learning/sync.js (Punkte, Level, Abgleich mit dem Konto).
// ============================================================
(function(){
  "use strict";
  if(window.MS_TASK) return;
  var TYPEN = {}, LOG_KEY = "msTaskLog", FEHLER_KEY = "msTaskFehler", RUNDE_KEY = "msRunde", AKT = null;
  // Welche Seite übt welchen Typ (für Runden und „Wiederholen“) und mit welchen Stufen
  var SEITEN = {
    "math.gleichung.linear": ["/gleichungen/", [1, 2, 3, 4, 5, 7]], "math.gleichung.quadratisch": ["/gleichungen/", [8]], "math.gleichung.ungleichung": ["/gleichungen/", [9]],
    "math.stellenwert": ["/stellenwert/", [1]], "math.bruchterme": ["/bruchterme/", [1, 2, 3]], "math.wurzelfunktion": ["/wurzelfunktion/", [1]],
    "math.signifikanztest": ["/signifikanz/", [1]], "math.raum-muster": ["/raum/", [1]], "math.sachaufgaben": ["/sachaufgaben/", [1, 2]],
    "math.abbildungen": ["/abbildungen/", [1]], "math.strahlensatz": ["/strahlensatz/", [1]], "math.daten": ["/daten/", [1]],
    "math.terme": ["/terme/", [1, 2, 3]], "math.funktion.linear": ["/linear/", [1, 2, 3, 4]], "math.funktion.quadratisch": ["/quadratisch/", [1, 2, 3]],
    "math.funktion.polynom": ["/polynom/", [1]], "math.funktion.rational": ["/rational/", [1]],
    "math.prozent": ["/prozent/", [1, 2, 3]], "math.prozent.mix": ["/prozent/", [1, 2, 3]], "math.teilbarkeit.mix": ["/teilbarkeit/", [1, 2, 3]], "math.graphen.mix": ["/graphen/", [1, 2, 3]], "math.rechengesetze.mix": ["/rechengesetze/", [1, 2, 3]], "math.pythagoras.mix": ["/pythagoras/", [1, 2, 3]], "math.vektoren.mix": ["/vektoren/", [1, 2, 3]], "math.trigonometrie.mix": ["/trigonometrie/", [1, 2, 3]], "math.sinus.mix": ["/sinus/", [1, 2, 3]], "math.funktion.linear.mix": ["/linear/", [1, 2, 3]], "math.funktion.quadratisch.mix": ["/quadratisch/", [1, 2, 3]], "math.funktion.polynom.mix": ["/polynom/", [1, 2, 3]], "math.funktion.rational.mix": ["/rational/", [1, 2, 3]], "math.griechisch.mix": ["/griechisch/", [1, 2, 3]], "math.gleichungssysteme.mix": ["/gleichungssysteme/", [1, 2, 3]], "math.gleichung.mix": ["/gleichungen/", [1, 2, 3]], "math.dreieck.mix": ["/dreieck/", [1, 2, 3]], "math.winkel.mix": ["/winkel/", [1, 2, 3]], "math.schriftlich.mix": ["/schriftlich/", [1, 2, 3]], "math.binome.mix": ["/binome/", [1, 2, 3]], "math.symmetrie.mix": ["/symmetrie/", [1, 2, 3]], "math.differential.mix": ["/differential/", [1, 2, 3]], "math.schnittpunkte.mix": ["/schnittpunkte/", [1, 2, 3]], "math.koerper.mix": ["/koerper/", [1, 2, 3]], "math.flaechen.mix": ["/flaechen/", [1, 2, 3]], "math.negativ.mix": ["/negativ/", [1, 2, 3]], "math.raum-muster.mix": ["/raum/", [1, 2, 3]], "math.abbildungen.mix": ["/abbildungen/", [1, 2, 3]], "math.strahlensatz.mix": ["/strahlensatz/", [1, 2, 3]], "math.stellenwert.mix": ["/stellenwert/", [1, 2, 3]], "math.daten.mix": ["/daten/", [1, 2, 3]], "math.signifikanztest.mix": ["/signifikanz/", [1, 2, 3]], "math.wahrscheinlichkeit.mix": ["/wahrscheinlichkeit/", [1, 2, 3]], "math.normalverteilung.mix": ["/normalverteilung/", [1, 2, 3]], "math.binomial.mix": ["/binomial/", [1, 2, 3]], "math.wurzelfunktion.mix": ["/wurzelfunktion/", [1, 2, 3]], "math.logarithmus.mix": ["/logarithmus/", [1, 2, 3]], "math.exponential.mix": ["/exponential/", [1, 2, 3]], "math.integral.mix": ["/integral/", [1, 2, 3]], "math.brueche": ["/brueche/", [1, 2, 3, 4]],
    "math.dreisatz": ["/dreisatz/", [1, 2]], "math.integral": ["/integral/", [1]], "math.pythagoras": ["/pythagoras/", [1]], "math.vektoren": ["/vektoren/", [1]],
    "math.zinsen": ["/zinsen/", [1, 2]], "math.exponential": ["/exponential/", [1]], "math.logarithmus": ["/logarithmus/", [1]], "math.binomial": ["/binomial/", [1]], "math.normalverteilung": ["/normalverteilung/", [1]],
    "math.potenzen": ["/potenzen/", [1, 2, 3]], "math.wahrscheinlichkeit": ["/wahrscheinlichkeit/", [1]], "math.trigonometrie": ["/trigonometrie/", [1]],
    "math.kombinatorik": ["/kombinatorik/", [1, 2]], "math.matrizen": ["/matrizen/", [1, 2, 3]],
    "math.grosses-einmaleins": ["/grosses-einmaleins/", [1, 2, 3, 4]], "math.teilbarkeit": ["/teilbarkeit/", [1, 2, 3, 4]], "math.negativ": ["/negativ/", [1, 2, 3]],
    "math.flaechen": ["/flaechen/", [1, 2, 3, 4, 5]], "math.koerper": ["/koerper/", [1, 2, 3, 4]],
    "math.symmetrie": ["/symmetrie/", [1, 2, 3, 4]], "math.winkel": ["/winkel/", [1, 2, 3, 4]], "math.gleichungssysteme": ["/gleichungssysteme/", [1, 2, 3, 4, 5]],
    "math.schnittpunkte": ["/schnittpunkte/", [1, 2, 3]], "math.graphen": ["/graphen/", [1, 2, 3]],
    "math.dreieck": ["/dreieck/", [1, 2, 3, 4]], "math.binome": ["/binome/", [1, 2, 3]], "math.differential": ["/differential/", [1, 2, 3, 4]],
    "math.sinus": ["/sinus/", [1, 2]], "math.groessen": ["/groessen/", [1, 2, 3]],
    "math.einmaleins": ["/einmaleins/", [1, 2, 3, 4]], "math.schriftlich": ["/schriftlich/", [1, 2, 3, 4]], "math.rechengesetze": ["/rechengesetze/", [1, 2, 3, 4, 5, 6, 7, 8]],
    "math.waage": ["/waage/", [1, 2, 3, 4, 5, 6, 7, 8]], "math.berufe": ["/berufe/", [1, 2, 3, 4, 5, 6, 7]], "math.griechisch": ["/griechisch/", [1, 2, 3, 4]],
    "math.geschichte.begriffe": ["/geschichte/", [1], "#begriffe"], "math.geschichte.zahlen": ["/geschichte/", [1], "#zahlen"], "math.geschichte.zahnrad": ["/geschichte/", [1], "#zahnrad"],
    "physics.bewegung": ["/physik/bewegung/", [1, 2]], "physics.beschleunigung": ["/physik/bewegung/", [3]],
    "physics.strom": ["/physik/strom/", [1, 2, 3]], "physics.leistung": ["/physik/strom/", [4]],
    "physics.dichte": ["/physik/dichte/", [1, 2]], "physics.kraft": ["/physik/dichte/", [3, 4]],
    "physics.druck": ["/physik/druck/", [1, 2, 3, 4]], "physics.fliegen": ["/physik/fliegen/", [1, 2, 3, 4]], "physics.optik": ["/physik/optik/", [1, 2, 3, 4]], "physics.energie": ["/physik/energie/", [1, 2, 3, 4]], "physics.waerme": ["/physik/waerme/", [1, 2, 3, 4]], "physics.magnet": ["/physik/magnet/", [1, 2, 3, 4]], "physics.schall": ["/physik/schall/", [1, 2, 3, 4]], "physics.wellen": ["/physik/wellen/", [1, 2, 3, 4, 5]], "physics.impuls": ["/physik/impuls/", [1, 2, 3, 4]], "physics.felder": ["/physik/felder/", [1, 2, 3, 4]], "physics.stromkreis": ["/physik/stromkreis/", [1, 2, 3, 4]], "physics.induktion": ["/physik/induktion/", [1, 2, 3, 4]], "physics.magnetfeld": ["/physik/magnetfeld/", [1, 2, 3, 4]], "physics.hebel": ["/physik/hebel/", [1, 2, 3, 4]], "physics.haushalt": ["/physik/haushalt/", [1, 2, 3, 4]], "physics.atom": ["/physik/atom/", [1, 2, 3, 4, 5]], "physics.kernenergie": ["/physik/kernenergie/", [1, 2, 3, 4]], "physics.teilchen": ["/physik/teilchen/", [1, 2, 3, 4]], "physics.schwingung": ["/physik/schwingung/", [1, 2, 3, 4]], "physics.astronomie": ["/physik/astronomie/", [1, 2, 3, 4]], "physics.quanten": ["/physik/quanten/", [1, 2, 3, 4]], "physics.relativ": ["/physik/relativ/", [1, 2, 3, 4]]
  };
  var TX = {
    de: { hinweis: "Hinweis", hinweisN: "Hinweis {i} von {n}", runde: "Aufgabe {i} von {n}", weiter: "Nächste Aufgabe der Runde", fertig: "Runde fertig – Ergebnis ansehen" },
    en: { hinweis: "Hint", hinweisN: "Hint {i} of {n}", runde: "Task {i} of {n}", weiter: "Next task in the round", fertig: "Round finished – see result" },
    es: { hinweis: "Pista", hinweisN: "Pista {i} de {n}", runde: "Ejercicio {i} de {n}", weiter: "Siguiente ejercicio de la ronda", fertig: "Ronda terminada – ver resultado" },
    zh: { hinweis: "提示", hinweisN: "提示 {i}/{n}", runde: "第 {i} 题，共 {n} 题", weiter: "本轮下一题", fertig: "本轮完成——查看结果" },
    fr: { hinweis: "Indice", hinweisN: "Indice {i} sur {n}", runde: "Exercice {i} sur {n}", weiter: "Exercice suivant de la série", fertig: "Série terminée – voir le résultat" },
    ru: { hinweis: "Подсказка", hinweisN: "Подсказка {i} из {n}", runde: "Задание {i} из {n}", weiter: "Следующее задание раунда", fertig: "Раунд завершён – посмотреть результат" },
    ar: { hinweis: "تلميح", hinweisN: "تلميح {i} من {n}", runde: "التمرين {i} من {n}", weiter: "التمرين التالي في الجولة", fertig: "انتهت الجولة – اعرض النتيجة" },
    ja: { hinweis: "ヒント", hinweisN: "ヒント {i}/{n}", runde: "{n} 問中 {i} 問目", weiter: "ラウンドの次の問題", fertig: "ラウンド終了――結果を見る" },
    pt: { hinweis: "Dica", hinweisN: "Dica {i} de {n}", runde: "Tarefa {i} de {n}", weiter: "Próxima tarefa da rodada", fertig: "Rodada concluída – ver resultado" },
    it: { hinweis: "Suggerimento", hinweisN: "Suggerimento {i} di {n}", runde: "Esercizio {i} di {n}", weiter: "Esercizio successivo del giro", fertig: "Giro finito – vedi il risultato" }
  };
  function sprache(){ var l = window.MS_MATH_LANG || (window.MS_CORE && MS_CORE.sprache(TX)) || "de"; return TX[l] ? l : "de"; }
  function tx(k, v){ var s = TX[sprache()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }

  function rng(seed){
    var a = (seed >>> 0) || 1;
    return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function neuerSeed(){ try { var u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] || 1; } catch(e){ return (Math.floor(Math.random() * 4294967295) >>> 0) || 1; } }
  function mitSeed(seed, fn){ var alt = Math.random; Math.random = rng(seed); try { return fn(); } finally { Math.random = alt; } }
  function lies(k, ersatz, ses){ try { var v = JSON.parse((ses ? sessionStorage : localStorage).getItem(k) || "null"); return v == null ? ersatz : v; } catch(e){ return ersatz; } }
  function schreib(k, v, ses){ try { (ses ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch(e){} }
  function tag(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function plusTage(t, n){ var d = new Date(t + "T12:00:00"); d.setDate(d.getDate() + n); return tag(d); }
  function geraet(){ var g = lies("msTaskGeraet", null); if(!g){ g = neuerSeed().toString(36); schreib("msTaskGeraet", g); } return g; }

  // ---------- Vorgabe aus der Adresse: ?aufgabe=<typ>:<stufe>:<startwert> ----------
  var VORGABE = null;
  try { var q = new URLSearchParams(location.search).get("aufgabe"), m = q && /^([a-z0-9.-]+):(\d+):(\d+)$/.exec(q); if(m) VORGABE = { type: m[1], level: +m[2], seed: +m[3], benutzt: false }; } catch(e){}

  function register(def){
    if(!def || !def.id || typeof def.generate !== "function" || typeof def.check !== "function") throw new Error("MS_TASK.register: id, generate und check sind nötig");
    def.subject = def.subject || def.id.split(".")[0];
    def.levels = def.levels && def.levels.length ? def.levels : [1];
    def.topics = def.topics || [];
    TYPEN[def.id] = def;
    return def;
  }
  function erzeuge(id, o){
    var d = TYPEN[id]; if(!d) throw new Error("MS_TASK: unbekannter Typ " + id);
    o = o || {};
    var seed = o.seed, level = o.level;
    if(seed == null && VORGABE && !VORGABE.benutzt && VORGABE.type === id){ seed = VORGABE.seed; level = VORGABE.level; VORGABE.benutzt = true; }
    seed = seed != null ? (seed >>> 0) || 1 : neuerSeed();
    if(level == null || d.levels.indexOf(level) < 0) level = d.levels[Math.floor(Math.random() * d.levels.length)];
    var lang = o.lang || window.MS_MATH_LANG || "de";
    var task = d.generate(seed, level, lang);
    if(!task || typeof task !== "object") throw new Error("MS_TASK: generate von " + id + " lieferte keine Aufgabe");
    Object.defineProperty(task, "__t", { value: { id: id, seed: seed, level: level, lang: lang, t0: Date.now(), hints: 0, gemeldet: false, gezeigt: [] }, enumerable: false, writable: true });
    if(o.anzeige !== false){
      // 21.12.2026: eine Aufgabe in einem versteckten Bereich (z. B. die alte Übung hinter der Aufgaben-Karte auf /gleichungen/)
      // nimmt der sichtbaren Aufgabe den Hinweis-Knopf nicht weg – sonst war er zeitweise unsichtbar (Handy-Test, Deploy-Fehler)
      var vorher = AKT; AKT = task;
      setTimeout(function(){ if(vorher && vorher !== task && AKT === task && !ankerSichtbar(task) && ankerSichtbar(vorher)) AKT = vorher; hinweisUI(); }, 0);
    }
    return task;
  }
  function pruefe(task, answer){ var d = TYPEN[task.__t.id], r; try { r = d.check(task, answer); } catch(e){ r = { ok: false, ungueltig: "leer" }; } return typeof r === "boolean" ? { ok: r } : (r || { ok: false }); }
  function hinweise(task){ var d = TYPEN[task.__t.id]; try { return d.hints ? (d.hints(task) || []).filter(Boolean) : []; } catch(e){ return []; } }
  function hinweis(task){ var H = hinweise(task); if(task.__t.hints >= H.length) return null; return H[task.__t.hints++]; }

  function ankerSichtbar(task){ try { var d = TYPEN[task.__t.id], a = document.querySelector(String(d.hinweisAnker || "#loesBtn").replace(/^\+/, "")); return !!(a && a.getClientRects().length); } catch(e){ return false; } }
  // ---------- Knopf „Hinweis“ (Stufen: Idee → erster Schritt; danach bleibt „Lösung zeigen“) ----------
  function hinweisUI(){
    var alt = document.getElementById("msHinweis"); if(alt) alt.remove();
    if(!AKT) return;
    var d = TYPEN[AKT.__t.id], H = hinweise(AKT); if(!H.length || d.hinweisKnopf === false) return;   // hinweisKnopf:false → Seite hat eigene Tipps je Schritt
    // hinweisAnker: Knopf kommt vor dieses Element; mit „+“ davor dahinter (15.12.2026, Handy-Rundgang)
    var sel = d.hinweisAnker || "#loesBtn", nach = sel.charAt(0) === "+"; if(nach) sel = sel.slice(1);
    var anker = document.querySelector(sel); if(!anker || !anker.parentNode) return;
    var w = document.createElement("div"); w.id = "msHinweis"; w.className = "ms-hinweis";
    var b = document.createElement("button"); b.type = "button"; b.className = "knopf hell ms-hinweis-knopf";
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2zm-2 18h4a2 2 0 0 1-4 0z"/></svg><span></span>';
    var box = document.createElement("div"); box.className = "ms-hinweis-box"; box.setAttribute("aria-live", "polite");
    var task = AKT;
    function stand(){
      var n = H.length, i = task.__t.hints;
      b.querySelector("span").textContent = i ? tx("hinweisN", { i: Math.min(i + 1, n), n: n }) : tx("hinweis");
      b.disabled = i >= n || task.__t.gemeldet;
      box.innerHTML = task.__t.gezeigt.map(function(h, k){ return '<p><b>' + (k + 1) + ".</b> " + h + "</p>"; }).join("");
      box.hidden = !task.__t.gezeigt.length;
    }
    b.addEventListener("click", function(){ var h = hinweis(task); if(h != null){ task.__t.gezeigt.push(h); } stand(); });
    w.appendChild(b); w.appendChild(box); anker.parentNode.insertBefore(w, nach ? anker.nextSibling : anker);
    beobachten();
    task.__t.ui = stand; stand();
    if(!document.getElementById("msHinweisCss")){
      var st = document.createElement("style"); st.id = "msHinweisCss";
      st.textContent = ".ms-hinweis{display:contents}.ms-hinweis>button.ms-hinweis-knopf{display:inline-flex;align-items:center;gap:6px;font:700 16px system-ui,sans-serif;padding:10px 16px;border-radius:12px;border:0;background:#fef3c7;color:#92400e;cursor:pointer}.ms-hinweis>button.ms-hinweis-knopf:disabled{opacity:.6;cursor:default}html.ms-nacht .ms-hinweis>button.ms-hinweis-knopf{background:#3b2f12;color:#fde68a}.ms-hinweis-box{flex-basis:100%;width:100%;background:#fef3c7;border:1px solid #d97706;border-radius:10px;padding:6px 10px;color:#1a2233;margin:4px 0}.ms-hinweis-box p{margin:4px 0}"
        + "html.ms-nacht .ms-hinweis-box{background:#3b2f12;color:#f8e7b9;border-color:#b45309}"
        + ".ms-runde{position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483000;background:#0b1e3f;color:#fff;border-radius:999px;padding:8px 10px 8px 16px;display:flex;gap:10px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.3);font-weight:700;max-width:calc(100vw - 24px)}"
        + ".ms-runde a{background:#1e6fe8;color:#fff;border-radius:999px;padding:6px 14px;text-decoration:none;white-space:nowrap}.ms-runde .ok{color:#86efac}.ms-runde .nein{color:#fca5a5}";
      document.head.appendChild(st);
    }
  }

  // Zeichnet eine Seite ihren Aufgabenbereich neu (innerHTML), geht der Knopf mit verloren: dann für die aktive Aufgabe wieder einsetzen.
  var BEOB = null, BEOB_WARTET = false;
  function beobachten(){
    if(BEOB || typeof MutationObserver === "undefined") return;
    BEOB = new MutationObserver(function(){
      if(BEOB_WARTET) return; BEOB_WARTET = true;
      setTimeout(function(){ BEOB_WARTET = false; var w = document.getElementById("msHinweis"); if(AKT && !(w && w.isConnected)) hinweisUI(); }, 0);
    });
    BEOB.observe(document.body, { childList: true, subtree: true });
  }
  // Seiten mit mehreren Aufgaben-Arten (z. B. Reiter) sagen, welche gerade sichtbar ist: der Hinweis-Knopf wandert mit.
  function hinweisAn(task){ if(task && task.__t){ AKT = task; hinweisUI(); } }

  // ---------- Wiederholungsliste (gleiche Regeln wie learning_record auf dem Server) ----------
  function fehler(){ return lies(FEHLER_KEY, []); }
  function faellig(){ var h = tag(); return fehler().filter(function(f){ return !f.fixed && (f.due || plusTage(f.day, 1)) <= h; }); }
  function fehlerMerken(e){
    var F = fehler(), k = e.type + "|" + e.level + "|" + e.seed, f = null, h = e.day, review = false;
    for(var i = 0; i < F.length; i++) if(F[i].k === k){ f = F[i]; break; }
    if(!e.ok){
      if(!f){ f = { k: k, type: e.type, level: e.level, seed: e.seed, topic: e.topic }; F.push(f); }
      f.day = h; f.due = plusTage(h, 1); f.step = 0; f.fixed = false;
    } else if(f && !f.fixed && (f.due || plusTage(f.day, 1)) <= h){
      review = true; f.step = (f.step || 0) + 1; f.fixed = f.step >= 3; f.due = plusTage(h, f.step === 1 ? 3 : 7);
    }
    F = F.filter(function(x){ return !(x.fixed && x.due < plusTage(h, -30)); });
    if(F.length > 150) F = F.slice(-150);
    schreib(FEHLER_KEY, F);
    return review;
  }
  // vom Server gemeldete fällige Aufgaben (anderes Gerät) dazunehmen
  function fehlerVomServer(L){
    if(!L || !L.length) return;
    var F = fehler(), h = tag(), neu = false;
    L.forEach(function(r){ var k = r.type + "|" + r.level + "|" + r.seed; if(!F.some(function(x){ return x.k === k; })){ F.push({ k: k, type: r.type, level: r.level, seed: r.seed, topic: r.topic, day: h, due: h, step: 0, fixed: false }); neu = true; } });
    if(neu) schreib(FEHLER_KEY, F);
  }
  function xpVon(ok, level, hints, shown, review){ if(!ok || shown) return 0; return (10 * Math.min(Math.max(level || 1, 1), 5) / (hints > 0 ? 2 : 1)) * (review ? 2 : 1); }

  function melde(task, ok, extra){
    if(!task || !task.__t || task.__t.gemeldet) return null;
    task.__t.gemeldet = true; extra = extra || {};
    var d = TYPEN[task.__t.id] || {};
    var e = { id: geraet() + "-" + task.__t.t0.toString(36) + "-" + task.__t.seed.toString(36), subject: d.subject, topic: (task.thema && (d.topics || []).indexOf(task.thema) >= 0 ? task.thema : (d.topics || [])[0]) || null,
      type: task.__t.id, level: task.__t.level, seed: task.__t.seed, ok: !!ok, hintsUsed: task.__t.hints, shown: !!extra.shown, tries: extra.tries || 1,
      ms: Date.now() - task.__t.t0, day: tag(), nlv: (d.levels || [1]).length };
    e.review = fehlerMerken(e);
    e.xp = xpVon(e.ok, e.level, e.hintsUsed, e.shown, e.review);
    var log = lies(LOG_KEY, []); log.push(e); if(log.length > 200) log = log.slice(-200); schreib(LOG_KEY, log);
    try { if(e.subject === "math" && window.MS_FS && MS_FS.melde) MS_FS.melde(!!ok); } catch(x){}   // Kachel-Fortschritt nur Mathe
    try { document.dispatchEvent(new CustomEvent("task:result", { detail: e })); } catch(x){}
    if(task.__t.ui) task.__t.ui();
    rundeWeiter(e);
    return e;
  }

  // ---------- Runden (Wiederholen, Mischrunde): Aufgaben über mehrere Seiten ----------
  // Seite eines Typs: feste Liste oder Muster (berühmte Aufgaben: eine Seite, Abschnitt per #schlüssel)
  // Auf physics.mistudia.com liegen die Physik-Kacheln im Hauptordner (/strom/ statt /physik/strom/), 15.12.2026
  var PHYSIK_DOMAIN = /^physics\./.test(location.hostname || "");
  function pfad(p){ return PHYSIK_DOMAIN && /^\/physik\//.test(p) ? p.slice(7) : p; }
  function seite(typ){ var s = SEITEN[typ]; if(s) return /^\/physik\//.test(s[0]) && PHYSIK_DOMAIN ? [pfad(s[0]), s[1], s[2]] : s; var m = /^math\.beruehmt\.([a-z0-9-]+)$/.exec(typ || ""); return m ? ["/beruehmt/", [1], "#" + m[1]] : null; }
  function adresse(typ, level, seed){ var s = seite(typ); return s ? s[0] + "?tab=ueben&aufgabe=" + encodeURIComponent(typ + ":" + level + ":" + seed) + (s[2] || "") : null; }
  function runde(items, name){
    items = (items || []).filter(function(x){ return seite(x.type); }).map(function(x){ return { type: x.type, level: x.level, seed: x.seed, url: adresse(x.type, x.level, x.seed) }; });
    if(!items.length) return false;
    schreib(RUNDE_KEY, { name: name || "", items: items, res: [], t0: Date.now() }, true);
    location.href = items[0].url;
    return true;
  }
  function rundeWeiter(e){
    var R = lies(RUNDE_KEY, null, true); if(!R || !R.items) return;
    var i = R.res.length, it = R.items[i]; if(!it || it.type !== e.type || +it.seed !== +e.seed) return;
    R.res.push({ ok: e.ok, xp: e.xp }); schreib(RUNDE_KEY, R, true);
    var nxt = R.items[i + 1], bar = document.createElement("div"); bar.className = "ms-runde"; bar.setAttribute("role", "status");
    bar.innerHTML = '<span class="' + (e.ok ? "ok" : "nein") + '">' + (e.ok ? "✓" : "✗") + "</span><span>" + tx("runde", { i: i + 1, n: R.items.length }) + "</span>";
    var a = document.createElement("a"); a.href = nxt ? nxt.url : pfad((/^physics\./.test(e.type) ? "/physik" : "") + "/wiederholen/?fertig=1"); a.textContent = nxt ? tx("weiter") + " ›" : tx("fertig");
    bar.appendChild(a);
    var alt = document.querySelector(".ms-runde"); if(alt) alt.remove();
    document.body.appendChild(bar);
  }
  function rundeStand(){ return lies(RUNDE_KEY, null, true); }

  window.MS_TASK = { register: register, registerTaskType: register, typ: function(id){ return TYPEN[id] || null; }, typen: function(){ return Object.keys(TYPEN); },
    erzeuge: erzeuge, pruefe: pruefe, hinweis: hinweis, hinweise: hinweise, hinweisAn: hinweisAn, melde: melde, mitSeed: mitSeed, rng: rng, neuerSeed: neuerSeed,
    protokoll: function(){ return lies(LOG_KEY, []); }, fehler: fehler, faellig: faellig, fehlerVomServer: fehlerVomServer, xpVon: xpVon,
    vorgabe: function(){ return VORGABE; }, adresse: adresse, pfad: pfad, seite: seite, runde: runde, rundeStand: rundeStand, SEITEN: SEITEN, tag: tag,
    ohneErgebnis: function(s){ return String(s).replace(/(=|≈)\s*[^=≈]*$/, "$1 ?"); }, version: "20261215b" };

  // Punkte, Level, Abgleich mit dem Konto
  if(!document.querySelector('script[src^="/learning/sync.js"]')){ var s = document.createElement("script"); s.src = "/learning/sync.js?v=20261215a"; s.defer = true; document.head.appendChild(s); }
})();
