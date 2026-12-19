// stufen-aufstieg.js – 19.12.2026 (Wunsch Markus): nach 5 richtigen Antworten in Folge „Stufe N probieren?“ anbieten.
// Gebrauch im Üben-Reiter einer Kachel:
//   var AUF = MS_AUFSTIEG.neu({ nach: el,                  // Element, unter dem der Kasten erscheint (z. B. #meldung)
//     reihe: [1, 2, 3],                                    // Stufen in Reihenfolge
//     stufe: function(){ return stufe; },                  // aktuelle Stufe (0 = gemischt → nie fragen)
//     name: function(s){ return "Stufe " + s; },           // Anzeigename einer Stufe (optional)
//     setze: function(s){ stufe = s; … neueAufgabe(); } });
//   AUF.melde(ok)  nach jeder gewerteten Antwort;  AUF.weg()  beim Wechsel zur nächsten Aufgabe (Kasten ausblenden).
// Nur ein Angebot: „Bleiben“ fragt erst nach weiteren 5 richtigen in Folge wieder. Texte in 10 Sprachen.
(function(){
  "use strict";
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
      weg(); var el = typeof o.nach === "string" ? document.getElementById(o.nach) : o.nach; if(!el || !el.parentNode) return;
      var nm = o.name ? o.name(nx) : String(nx);
      box = document.createElement("div"); box.className = "ms-auf"; box.setAttribute("role", "status"); box.setAttribute("data-nofz", "");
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
  window.MS_AUFSTIEG = { neu: neu };
})();
