// stufen-aufstieg.js – 19.12.2026 (Wunsch Markus): nach 5 richtigen Antworten in Folge „Stufe N probieren?“ anbieten.
// Gebrauch im Üben-Reiter einer Kachel:
//   var AUF = MS_AUFSTIEG.neu({ nach: el,                  // Element, unter dem der Kasten erscheint (z. B. #meldung)
//     reihe: [1, 2, 3],                                    // Stufen in Reihenfolge
//     stufe: function(){ return stufe; },                  // aktuelle Stufe (0 = gemischt → nie fragen)
//     name: function(s){ return "Stufe " + s; },           // Anzeigename einer Stufe (optional)
//     setze: function(s){ stufe = s; … neueAufgabe(); } });
//   AUF.melde(ok)  nach jeder gewerteten Antwort;  AUF.weg()  beim Wechsel zur nächsten Aufgabe (Kasten ausblenden).
// Nur ein Angebot: „Bleiben“ fragt erst nach weiteren 5 richtigen in Folge wieder. Texte in 10 Sprachen.
// Ohne eigenen Einbau (19.12.2026): Tabelle K unten nach Ordnername – nur die Script-Zeile in die Kachel setzen, der Rest läuft über „task:result“.
(function(){
  "use strict";
  if(window.MS_AUFSTIEG) return;   // 20.12.2026: doppelt geladen (Seite + Aufgaben-Karte) → nur einmal
  var TX = {
    de: { frage: "5 richtig in Folge – stark! Willst du {s} probieren?", ja: "Ja, {s}", nein: "Noch hierbleiben" },
    en: { frage: "5 correct in a row – great! Want to try {s}?", ja: "Yes, {s}", nein: "Stay here for now" },
    es: { frage: "¡5 aciertos seguidos, genial! ¿Quieres probar {s}?", ja: "Sí, {s}", nein: "Quedarme aquí" },
    zh: { frage: "连续答对 5 题——真棒！要试试{s}吗？", ja: "好，{s}", nein: "先留在这里" },
    fr: { frage: "5 bonnes réponses d’affilée – bravo ! Tu veux essayer {s} ?", ja: "Oui, {s}", nein: "Rester ici pour l’instant" },
    ru: { frage: "5 правильных подряд – отлично! Попробуешь {s}?", ja: "Да, {s}", nein: "Пока остаться" },
    ar: { frage: "5 إجابات صحيحة متتالية – رائع! هل تريد تجربة {s}؟", ja: "نعم، {s}", nein: "البقاء هنا الآن" },
    ja: { frage: "5問連続正解、すごい！{s}に挑戦してみる？", ja: "はい、{s}", nein: "今はこのまま" },
    pt: { frage: "5 acertos seguidos – muito bem! Quer tentar {s}?", ja: "Sim, {s}", nein: "Ficar aqui por enquanto" },
    it: { frage: "5 risposte giuste di fila – ottimo! Vuoi provare {s}?", ja: "Sì, {s}", nein: "Restare qui per ora" }
  };
  function sprache(){ var l = window.MS_MATH_LANG; if(!l) try { l = localStorage.getItem("msMathLang"); } catch(e){} return TX[l] ? l : "de"; }
  function t(k, s){ return (TX[sprache()][k] || TX.de[k]).split("{s}").join(s); }
  if(!document.getElementById("msAufCss")){
    var st = document.createElement("style"); st.id = "msAufCss";
    st.textContent = ".ms-auf{margin:10px 0;padding:12px 14px;border:2px solid #16a34a;border-radius:12px;background:#f0fdf4;color:#14532d;font-weight:700}" +
      ".ms-auf p{margin:0 0 8px}.ms-auf .ms-auf-r{display:flex;flex-wrap:wrap;gap:8px}" +
      ".ms-auf button{font:700 15px system-ui,sans-serif;padding:8px 14px;border-radius:10px;cursor:pointer;border:2px solid #15803d}" +
      ".ms-auf .ms-auf-ja{background:#15803d;color:#ffffff}.ms-auf .ms-auf-nein{background:#ffffff;color:#14532d}" +
      "body.night .ms-auf,html.ms-night .ms-auf{background:#052e16;color:#bbf7d0;border-color:#22c55e}" +
      "body.night .ms-auf .ms-auf-nein,html.ms-night .ms-auf .ms-auf-nein{background:#0f172a;color:#bbf7d0;border-color:#22c55e}" +
      "body.night .ms-auf .ms-auf-ja,html.ms-night .ms-auf .ms-auf-ja{background:#15803d;color:#ffffff;border-color:#22c55e}";
    (document.head || document.documentElement).appendChild(st);
  }
  function neu(o){
    var serie = 0, box = null;
    function weg(){ if(box && box.parentNode) box.parentNode.removeChild(box); box = null; }
    function naechste(){ var s = o.stufe(), i = o.reihe.indexOf(s); return s && i >= 0 && i < o.reihe.length - 1 ? o.reihe[i + 1] : null; }
    function zeige(nx){
      weg(); var el = typeof o.nach === "function" ? o.nach() : typeof o.nach === "string" ? (document.getElementById(o.nach) || finde(o.nach)) : o.nach; if(!el || !el.parentNode) return;
      var nm = o.name ? o.name(nx) : String(nx);
      box = document.createElement("div"); box.className = "ms-auf"; box.setAttribute("role", "status"); box.setAttribute("data-nofz", ""); box.setAttribute("data-nobr", "");   // „Klasse 3/4“ bleibt Text (formel.js)
      box.innerHTML = "<p></p><div class=\"ms-auf-r\"><button type=\"button\" class=\"ms-auf-ja\"></button><button type=\"button\" class=\"ms-auf-nein\"></button></div>";
      box.querySelector("p").textContent = t("frage", nm);
      box.querySelector(".ms-auf-ja").textContent = t("ja", nm); box.querySelector(".ms-auf-nein").textContent = t("nein", nm);
      box.querySelector(".ms-auf-ja").addEventListener("click", function(){ serie = 0; weg(); o.setze(nx); });
      box.querySelector(".ms-auf-nein").addEventListener("click", function(){ weg(); });
      el.parentNode.insertBefore(box, el.nextSibling);
    }
    return {
      melde: function(ok){ if(!ok){ serie = 0; return; } serie++; var nx = naechste(); if(nx != null && serie >= 5 && serie % 5 === 0) zeige(nx); },
      weg: weg, zuruecksetzen: function(){ serie = 0; weg(); }, serie: function(){ return serie; }
    };
  }
  function finde(sel){ try { return document.querySelector(sel); } catch(e){ return null; } }

  // ---------- auto (19.12.2026): Kacheln ohne eigenen Einbau ----------
  // Hört auf „task:result“ der Aufgaben-Engine (nur beim freien Üben, nicht in Runden mit ?aufgabe=) und blendet das
  // Angebot bei jeder neuen Aufgabe wieder aus. Die Stufe wird über das vorhandene Bedienelement der Seite gesetzt.
  // K: typ, reihe, knopf(n) = Auswahl für Stufe n (Knopf oder <select>), nach = Stelle für den Kasten, gemischt = Auswahl, die „gemischt“ anzeigt,
  //    danach = Knopf, der nach dem Wechsel eine neue Aufgabe holt
  var K = {
    prozent: { typ: "math.prozent", reihe: [1, 2, 3], knopf: function(n){ return 'button.level[data-level="' + ["", "leicht", "mittel", "schwer"][n] + '"]'; }, nach: "ergebnis" },
    groessen: { typ: "math.groessen", reihe: [1, 2, 3], knopf: function(n){ return 'button[data-s="' + n + '"][aria-pressed]'; }, nach: "ergebnis" },
    matrizen: { typ: "math.matrizen", reihe: [1, 2, 3], knopf: function(n){ return 'button.chip[data-st="' + n + '"]'; }, nach: "meldung" },
    potenzen: { typ: "math.potenzen", reihe: [1, 2, 3], knopf: function(n){ return 'button.chip[data-st="' + n + '"]'; }, nach: "meldung" },
    sachaufgaben: { typ: "math.sachaufgaben", reihe: [1, 2], knopf: function(){ return "select#stufe"; }, nach: "meldung" },
    binome: { typ: "math.binome", reihe: [1, 2, 3], knopf: function(n){ return ["", "#btnLeicht", "#btnMittel", "#btnSchwer"][n]; }, nach: "ergebnis" },
    schriftlich: { typ: "math.schriftlich", reihe: [1, 2, 3], knopf: function(n){ return 'button.stufe[data-stufe="' + ["", "leicht", "mittel", "schwer"][n] + '"]'; }, nach: "ergebnis" },
    waage: { typ: "math.waage", reihe: [1, 2, 3, 4, 5, 6, 7, 8], knopf: function(){ return "select#glStufe"; }, danach: "#glNeu", nach: function(){ var s = document.getElementById("glStufe"); return s && s.parentNode; } },
    linear: { typ: "math.funktion.linear", reihe: [1, 2, 3, 4], knopf: function(n){ return 'button[data-stufe="' + n + '"]'; }, nach: ".u-stufen" },
    quadratisch: { typ: "math.funktion.quadratisch", reihe: [1, 2, 3], knopf: function(n){ return 'button[data-stufe="' + n + '"]'; }, nach: ".u-stufen" },
    brueche: { typ: "math.brueche", reihe: [1, 2, 3, 4], knopf: function(n){ return '#bruStufen button[data-s="' + n + '"]'; }, nach: "bruMeldung", gemischt: '#bruStufen button[data-s="0"][aria-pressed="true"]' },
    zinsen: { typ: "math.zinsen", reihe: [1, 2], knopf: function(n){ return '#uStufe button[data-k="' + n + '"]'; }, nach: "meldung", gemischt: '#uStufe button[data-k="0"][aria-pressed="true"]' }
  };
  function auto(c){
    var stufe = null;
    function el(n){ return finde(c.knopf(n)); }
    function name(n){ var e = el(n); if(!e) return String(n); if(e.tagName === "SELECT"){ var o = e.querySelector('option[value="' + n + '"]'); e = o || e; }
      return (e.textContent || "").replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}]+/u, "") || String(n); }
    var A = neu({ nach: c.nach, reihe: c.reihe, stufe: function(){ return stufe; }, name: name,
      setze: function(n){ var e = el(n); if(!e) return; if(e.tagName === "SELECT"){ e.value = String(n); e.dispatchEvent(new Event("change", { bubbles: true })); } else e.click();
        var d = c.danach && finde(c.danach); if(d) d.click(); } });   // danach: Knopf „Neue Aufgabe“, wo die Auswahl allein keine holt
    document.addEventListener("task:result", function(ev){
      var e = ev.detail || {}; if(e.type !== c.typ) return;
      if(/[?&]aufgabe=/.test(location.search) || (c.gemischt && finde(c.gemischt))){ A.zuruecksetzen(); stufe = null; return; }
      if(e.level !== stufe){ A.zuruecksetzen(); stufe = e.level; }
      A.melde(e.ok && !e.shown && (e.tries || 1) === 1);
    });
    function haken(){   // neue Aufgabe → Angebot weg
      if(!window.MS_TASK || MS_TASK.__aufstiegHaken) return !!window.MS_TASK;
      var er = MS_TASK.erzeuge; MS_TASK.erzeuge = function(id){ var r = er.apply(this, arguments); try { document.dispatchEvent(new CustomEvent("task:neu", { detail: { type: id } })); } catch(x){} return r; };
      MS_TASK.__aufstiegHaken = true; return true;
    }
    if(!haken()) window.addEventListener("load", haken);
    document.addEventListener("task:neu", function(ev){ if(ev.detail && ev.detail.type === c.typ) A.weg(); });
    return A;
  }
  var ordner = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  window.MS_AUFSTIEG = { neu: neu, auto: auto, K: K };
  if(K[ordner]) window.MS_AUFSTIEG.aktiv = auto(K[ordner]);
})();
