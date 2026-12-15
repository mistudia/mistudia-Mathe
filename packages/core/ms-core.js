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
//   .nacht() / .setzeNacht(an) / .nachtKnopf(start?)  Nachtmodus, nur auf freigegebenen Seiten (NACHT_SEITEN)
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

  // ---------- Nachtmodus (14.12.2026) ----------
  // Nur auf freigegebenen Seiten (bestehen die Kontrastprüfung tests/nacht.spec.mjs). Gespeichert in "msNacht".
  // "msNachtTest" = "1" schaltet die Freigabe für alle Seiten frei – nur für die Prüfung, nicht für Nutzer.
  // Stand 14.12.2026: alle 49 Themen- und Startseiten + /waage/system.html + alle /klasse/-Seiten.
  var NACHT_SEITEN = ["/", "/abbildungen/", "/strahlensatz/", "/stellenwert/", "/bruchterme/", "/wurzelfunktion/", "/signifikanz/", "/raum/", "/sachaufgaben/", "/einmaleins/", "/waage/", "/waage/system.html/", "/daten/", "/groessen/", "/brueche/", "/binome/", "/grosses-einmaleins/", "/schriftlich/", "/teilbarkeit/", "/rechengesetze/", "/potenzen/", "/symmetrie/", "/winkel/", "/flaechen/", "/negativ/", "/dreisatz/", "/prozent/", "/zinsen/", "/gleichungen/", "/terme/", "/linear/", "/quadratisch/", "/polynom/", "/rational/", "/dreieck/", "/wahrscheinlichkeit/", "/pythagoras/", "/koerper/", "/graphen/", "/schnittpunkte/", "/gleichungssysteme/", "/beruehmt/", "/geschichte/", "/berufe/", "/griechisch/", "/trigonometrie/", "/sinus/", "/exponential/", "/logarithmus/", "/vektoren/", "/matrizen/", "/differential/", "/integral/", "/kombinatorik/", "/binomial/", "/normalverteilung/", "/wiederholen/"];
  function pfad(){ var p = location.pathname.replace(/index\.html$/, ""); return p.slice(-1) === "/" ? p : p + "/"; }
  function nachtErlaubt(){ return NACHT_SEITEN.indexOf(pfad()) >= 0 || /^\/([a-z]{2}\/)?(klasse|thema)\//.test(pfad()) || /^\/physik\//.test(pfad()) || lesen("msNachtTest") === "1"; }   // /klasse/… und /en/klasse/… usw.: erzeugte Klassenseiten (Design-Tokens, geprüft in tests/klassen.spec.mjs)
  function nacht(){ return nachtErlaubt() && lesen("msNacht") === "1"; }
  function nachtAnwenden(){
    var an = nacht(), h = document.documentElement;
    h.classList.toggle("ms-nacht", an);
    if (document.body) { document.body.classList.toggle("night", an); document.body.classList.toggle("nacht", an); }   // „nacht“: ältere Stile im Einmaleins
    if (an && !window.MS_NACHT_FAERBEN && !document.getElementById("msNachtFaerben")) {
      var sc = document.createElement("script"); sc.id = "msNachtFaerben"; sc.src = "/core/nacht-faerben.js?v=20261214d"; (document.head || document.documentElement).appendChild(sc);
    }
    try { document.dispatchEvent(new CustomEvent("ms-nacht", { detail: an })); } catch (e) {}
  }
  function setzeNacht(an){ schreiben("msNacht", an ? "1" : "0"); nachtAnwenden(); }
  var NACHT_TX = { de: ["Nachtmodus", "Tagmodus"], en: ["Dark mode", "Light mode"], es: ["Modo noche", "Modo día"], zh: ["夜间模式", "日间模式"],
    fr: ["Mode nuit", "Mode jour"], ru: ["Ночной режим", "Дневной режим"], ar: ["الوضع الليلي", "الوضع النهاري"], ja: ["ダークモード", "ライトモード"],
    pt: ["Modo noturno", "Modo diurno"], it: ["Modalità notte", "Modalità giorno"] };
  function nachtKnopf(start){
    if (!nachtErlaubt() || document.querySelector(".ms-nacht-btn")) return null;
    var k = document.createElement("button"); k.type = "button"; k.className = "ms-nacht-btn" + (start ? " ms-nacht-btn--start" : "");
    function beschriften(){ var an = nacht(), tx = NACHT_TX[sprache(NACHT_TX)]; k.textContent = an ? "\u2600" : "\u263E"; k.title = tx[an ? 1 : 0]; k.setAttribute("aria-label", tx[an ? 1 : 0]); k.setAttribute("aria-pressed", an ? "true" : "false"); }
    k.addEventListener("click", function(){ setzeNacht(!nacht()); beschriften(); });
    beschriften(); document.body.appendChild(k); return k;
  }
  // Einmalig: Nachtmodus der Mathe-Waage (msWaageNacht) in den gemeinsamen Speicher übernehmen
  if (lesen("msNacht") === null && lesen("msWaageNacht") === "1") schreiben("msNacht", "1");
  nachtAnwenden();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", nachtAnwenden);

  window.MS_CORE = {
    version: "20261214j",
    nacht: nacht, setzeNacht: setzeNacht, nachtErlaubt: nachtErlaubt, nachtKnopf: nachtKnopf, NACHT_SEITEN: NACHT_SEITEN,
    SPRACHEN: SPRACHEN.slice(),
    sprache: sprache,
    rtl: function(l){ return (l || sprache()) === "ar"; },
    lesen: lesen, schreiben: schreiben, lesenJSON: lesenJSON, schreibenJSON: schreibenJSON,
    t: t
  };
})();
