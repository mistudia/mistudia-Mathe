// ============================================================
// /klasse-sprache.js – Sprache und „Meine Klasse“ auf den Klassenseiten (14.12.2026)
// Die Klassenseiten gibt es fertig übersetzt unter eigenen Adressen: /klasse/… (Deutsch),
// /en/klasse/…, /fr/klasse/… usw. (tools/klassenseiten.mjs, mit hreflang-Verweisen).
// Dieses Skript (im <head>, vor ms-core.js und home-button.js):
//   • Seite in einer Sprache ≠ Deutsch geöffnet → diese Sprache merken (localStorage „msMathLang“).
//   • Deutsche Seite, aber eine andere Sprache gemerkt → sofort zur Seite in dieser Sprache wechseln
//     (nur wenn die Sprache wirklich gemerkt ist – Suchmaschinen ohne Speicher bleiben auf Deutsch).
//   • Sprachauswahl oben und MS_LANG.apply → zur Adresse der gewählten Sprache (aus den hreflang-Verweisen).
//   • Knopf „Als meine Klasse merken“ → localStorage „msMeineKlasse“ { p: deutsche Adresse, sa, st, k: Kacheln, pz }.
//   • window.MS_KL.t(k, v) – Texte der Seitensprache (aus /klasse/i18n.js = MS_KL_T) für /klasse-fortschritt.js.
// ============================================================
(function(){
  "use strict";
  var LANGS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  var NAMEN = { de: "Deutsch", en: "English", es: "Español", zh: "中文", fr: "Français", ru: "Русский", ar: "العربية", ja: "日本語", pt: "Português", it: "Italiano" };
  var T = window.MS_KL_T || {};
  var seite = document.documentElement.lang || "de";
  if(LANGS.indexOf(seite) < 0) seite = "de";
  function lies(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function schreib(k, v){ try { if(v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch(e){} }
  function adresse(l){ var a = document.querySelector('link[rel="alternate"][hreflang="' + l + '"]'); if(!a) return null; var u = new URL(a.href); return u.pathname + location.hash; }
  function geh(l){ var z = adresse(l); if(z && z !== location.pathname) location.href = z; }

  var gemerkt = lies("msMathLang");
  if(seite !== "de") schreib("msMathLang", seite);
  else if(gemerkt && gemerkt !== "de" && LANGS.indexOf(gemerkt) >= 0){ var z = adresse(gemerkt); if(z){ location.replace(z); return; } }

  function t(k, v){ var s = (T[seite] || T.de || {})[k]; if(s == null) s = (T.de || {})[k]; if(s == null) return k; if(v && typeof s === "string") for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  window.MS_KL = { t: t, lang: function(){ return seite; } };
  // home-button.js ruft apply beim Laden mit der Browsersprache auf – das darf NICHT umleiten (sonst landen
  // Suchmaschinen mit englischem Browser auf /en/…). Gewechselt wird nur, wenn diese Sprache ausdrücklich gemerkt ist.
  window.MS_LANG = { apply: function(l){ if(l !== seite && LANGS.indexOf(l) >= 0 && lies("msMathLang") === l) geh(l); } };

  function kopfleiste(){
    var bar = document.createElement("div"); bar.className = "klLeiste";
    var sel = document.createElement("select"); sel.id = "klSprache"; sel.setAttribute("aria-label", t("sprache"));
    LANGS.forEach(function(l){ var o = document.createElement("option"); o.value = l; o.textContent = NAMEN[l]; o.lang = l; if(l === seite) o.selected = true; sel.appendChild(o); });
    sel.addEventListener("change", function(){ schreib("msMathLang", sel.value); geh(sel.value); });
    bar.appendChild(sel);
    var B = document.body, sa = B.getAttribute("data-sa");
    if(sa){
      var mk = document.createElement("button"); mk.type = "button"; mk.id = "klMeine"; mk.className = "klMeine";
      var p = B.getAttribute("data-basis");
      var m = function(){ try { return JSON.parse(lies("msMeineKlasse") || "null"); } catch(e){ return null; } };
      var zeig = function(){ var x = m(), ist = !!(x && x.p === p); mk.textContent = t(ist ? "mk_ist" : "mk_merken"); mk.setAttribute("aria-pressed", ist ? "true" : "false"); };
      mk.addEventListener("click", function(){
        var x = m();
        if(x && x.p === p) schreib("msMeineKlasse", null);
        else {
          var k = []; document.querySelectorAll("a.tile[data-slug]").forEach(function(a){ var s = a.getAttribute("data-slug"); if(k.indexOf(s) < 0) k.push(s); });
          schreib("msMeineKlasse", JSON.stringify({ p: p, sa: sa, st: B.getAttribute("data-st"), k: k, pz: window.MS_KL_PZ != null ? window.MS_KL_PZ : null }));
        }
        zeig();
      });
      zeig(); bar.appendChild(mk);
    }
    var h1 = document.getElementById("titel"); h1.parentNode.insertBefore(bar, h1);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", kopfleiste); else kopfleiste();
})();
