// ============================================================
// /core/ms-core.js – gemeinsamer Kern für Mathe (später auch Physik)
// Phase 1, Schritt 4 (14.12.2026). Quelle: packages/core/, tools/build.mjs
// legt die Datei nach dist/core/. Lädt auf jeder Seite VOR /sprache-url.js.
//
// window.MS_CORE
//   .SPRACHEN            ["de","en","es","zh","fr","ru","ar","ja","pt","it"]
//   .sprache(tabelle?)   aktuelle Sprache. Eine Regel für alle Skripte:
//                        ?lang=… in der Adresse → window.MS_MATH_LANG (Sprache,
//                        die die Seite gerade zeigt) → gespeicherte Wahl
//                        (localStorage "msMathLang") → Browsersprache → "de".
//                        Mit tabelle (Objekt mit Sprachschlüsseln) wird nur eine
//                        Sprache zurückgegeben, für die es dort Texte gibt, sonst "de".
//   .rtl(l?)             true für Arabisch
//   .lesen(k, ersatz)    localStorage lesen, ohne Fehler (privater Modus, gesperrt …)
//   .schreiben(k, wert)  localStorage schreiben, gibt true/false zurück
//   .lesenJSON(k, ersatz) / .schreibenJSON(k, wert)
//   .t(tabelle, schluessel, werte?)  Text in der aktuellen Sprache, Ersatz Deutsch,
//                        Platzhalter {n} usw. aus werte
//
// Regel: nur hinzufügen, nie Verhalten bestehender Seiten ändern. Skripte, die den
// Kern nutzen, behalten ihren alten Weg als Ersatz (falls diese Datei fehlt).
// ============================================================
(function(){
  if (window.MS_CORE) return;
  var SPRACHEN = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  var SPEICHER_SPRACHE = "msMathLang";

  function gueltig(l){ return typeof l === "string" && SPRACHEN.indexOf(l) >= 0; }

  function lesen(k, ersatz){
    try { var v = localStorage.getItem(k); return v === null ? (ersatz === undefined ? null : ersatz) : v; }
    catch (e) { return ersatz === undefined ? null : ersatz; }
  }
  function schreiben(k, wert){
    try { if (wert === null || wert === undefined) localStorage.removeItem(k); else localStorage.setItem(k, String(wert)); return true; }
    catch (e) { return false; }
  }
  function lesenJSON(k, ersatz){
    var v = lesen(k, null); if (v === null) return ersatz === undefined ? null : ersatz;
    try { return JSON.parse(v); } catch (e) { return ersatz === undefined ? null : ersatz; }
  }
  function schreibenJSON(k, wert){
    try { return schreiben(k, JSON.stringify(wert)); } catch (e) { return false; }
  }

  function ausAdresse(){
    try { var p = new URLSearchParams(location.search).get("lang"); return gueltig(p) ? p : null; } catch (e) { return null; }
  }
  function sprache(tabelle){
    var kandidaten = [ausAdresse(), window.MS_MATH_LANG, lesen(SPEICHER_SPRACHE),
      String(navigator.language || "").slice(0, 2).toLowerCase(), "de"];
    for (var i = 0; i < kandidaten.length; i++) {
      var l = kandidaten[i];
      if (!gueltig(l)) continue;
      if (tabelle && !tabelle[l]) continue;
      return l;
    }
    return "de";
  }
  function t(tabelle, schluessel, werte){
    var l = sprache(tabelle), s = (tabelle[l] && tabelle[l][schluessel]);
    if (s === undefined && tabelle.de) s = tabelle.de[schluessel];
    if (s === undefined) return schluessel;
    if (werte) s = String(s).replace(/\{(\w+)\}/g, function(m, n){ return werte[n] !== undefined ? werte[n] : m; });
    return s;
  }

  window.MS_CORE = {
    version: "20261214a",
    SPRACHEN: SPRACHEN.slice(),
    sprache: sprache,
    rtl: function(l){ return (l || sprache()) === "ar"; },
    lesen: lesen, schreiben: schreiben, lesenJSON: lesenJSON, schreibenJSON: schreibenJSON,
    t: t
  };
})();
