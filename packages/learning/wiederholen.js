// ============================================================
// packages/learning/wiederholen.js → /learning/wiederholen.js – Seite „Wiederholen“ (14.12.2026; seit 15.12.2026 für Mathe und Physik)
// Fach aus window.MS_FACH („physics“ → nur physics.*, Kachel-Namen aus ../kacheln.json der Physik-App; sonst Mathe wie bisher).
// Punkte und Level (MS_LERN aus /learning/sync.js: Server-Stand + noch nicht gesendete Ergebnisse),
// fällige falsche Aufgaben (MS_TASK.faellig(): nach 1, 3 und 7 Tagen, gleicher Startwert = gleiche Zahlen),
// Mischrunde über alle angeschlossenen Kacheln, Erfolge (/curriculum/erfolge.json), Ergebnis einer Runde (?fertig=1).
// Kachel-Namen aus /learning/apps.json (beim Build aus APPS der Startseite erzeugt).
// ============================================================
(function(){
  "use strict";
  var T = window.WH_T, lang = "de", APPS = {}, ERF = null, FACH = window.MS_FACH === "physics" ? "physics" : "math", PHYS = FACH === "physics";
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function t(k, v){ var s = (T[lang] && T[lang][k]) || T.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function zahl(n){ try { return Number(n).toLocaleString(lang === "ar" ? "ar-u-nu-latn" : lang); } catch(e){ return String(n); } }
  function datum(d){ try { return new Date(d + "T12:00:00").toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : lang, { day: "numeric", month: "long" }); } catch(e){ return d; } }
  function mathe(typ){ return typ.indexOf(FACH + ".") === 0; }   // nur Aufgaben des eigenen Fachs
  function slug(typ){ var s = MS_TASK.seite(typ); return s ? s[0].split("/").filter(Boolean).pop() || "" : ""; }
  function kachel(typ){ var a = APPS[slug(typ)]; return a ? { n: a.n[lang] || a.n.de, c: a.c || "#1565c0", b: a.b || "" } : { n: slug(typ), c: "#1565c0", b: "" }; }
  function params(){ try { return new URLSearchParams(location.search); } catch(e){ return { get: function(){ return null; } }; } }

  // 19.12.2026 (Wunsch Markus): ohne Verbindung gleich hier zeigen, wie man mit VocabBoss koppelt (/konto.js, auch Physik)
  function koppelHinweis(){
    var el = $("whKoppel"); if(!el) return;
    if(!window.MS_KONTO || !MS_KONTO.hinweis){ if((koppelHinweis.n = (koppelHinweis.n || 0) + 1) <= 12) setTimeout(koppelHinweis, 500); return; }
    MS_KONTO.hinweis(el, "fortschritt");
  }
  window.addEventListener("ms-konto-verbunden", function(){ try { if(window.MS_LERN && MS_LERN.senden) MS_LERN.senden(); } catch(e){} setTimeout(function(){ try { standBox(); } catch(e){} }, 1500); });
  function standBox(){
    var S = window.MS_LERN ? MS_LERN.stand(FACH) : { xp: 0, level: 1, abLevel: 0, naechstes: 100, heuteXp: 0, serie: 0 };
    var span = Math.max(S.naechstes - S.abLevel, 1), p = Math.max(0, Math.min(100, Math.round((S.xp - S.abLevel) / span * 100)));
    var h = '<div class="whLevel"><span class="whPill">' + esc(t("level", { l: zahl(S.level) })) + '</span><b class="whXp">' + zahl(S.xp) + ' XP</b></div>'
      + '<div class="whBalken" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span style="width:' + p + '%"></span></div>'
      + '<p class="whKlein">' + esc(t("bis", { n: zahl(S.naechstes - S.xp), l: zahl(S.level + 1) })) + "</p>"
      + '<p class="whKlein">' + esc(t("lvBel")) + "</p>"
      + '<p class="whZeile">' + esc(t("heute", { x: zahl(S.heuteXp) })) + (S.serie ? " · " + esc(S.serie === 1 ? t("serie1") : t("serie", { n: zahl(S.serie) })) : "") + "</p>";
    if(S.verbunden && !S.sqlFehlt) h += '<p class="whKlein whOk">' + esc(t("verb")) + (S.offen ? " " + esc(t("offen", { n: zahl(S.offen) })) : "") + "</p>";
    else h += '<p class="whKlein">' + esc(t("lokal")) + "</p>" + '<div id="whKoppel"></div>';
    $("standBox").innerHTML = h;
    koppelHinweis();
  }
  function whBox(){
    var F = MS_TASK.faellig().filter(function(f){ return MS_TASK.seite(f.type) && mathe(f.type); }), alle = MS_TASK.fehler().filter(function(f){ return mathe(f.type); }), heute = MS_TASK.tag();
    var gruppen = {}, reihenfolge = [];
    F.forEach(function(f){ if(!gruppen[f.type]){ gruppen[f.type] = []; reihenfolge.push(f.type); } gruppen[f.type].push(f); });
    var h = "";
    if(!F.length) h += '<p class="whZeile">' + esc(t("keine")) + "</p>";
    else {
      h += '<ul class="whListe">' + reihenfolge.map(function(typ){
        var k = kachel(typ), st = {}; gruppen[typ].forEach(function(f){ st[f.level] = 1; });
        var stufen = MS_TASK.seite(typ)[1].length > 1 ? " · " + Object.keys(st).map(function(s){ return t("stufe", { s: s }); }).join(", ") : "";
        return '<li><span class="whBadge" style="background:' + esc(k.c) + '">' + esc(k.b) + '</span><span class="whName">' + esc(k.n) + '<small>' + esc(stufen) + '</small></span><b class="whAnz">' + esc(t("mal", { n: zahl(gruppen[typ].length) })) + "</b></li>";
      }).join("") + "</ul>";
      h += '<button type="button" class="knopf" id="whStart">' + esc(t("start", { n: zahl(Math.min(F.length, 10)) })) + "</button>";
    }
    var bald = alle.filter(function(f){ return !f.fixed && f.due > heute; }).sort(function(a, b){ return a.due < b.due ? -1 : 1; }), fest = alle.filter(function(f){ return f.fixed; }).length;
    if(bald.length) h += '<p class="whKlein">' + esc(t("bald", { n: zahl(bald.length), d: datum(bald[0].due) })) + "</p>";
    if(fest) h += '<p class="whKlein">' + esc(t("fixed", { n: zahl(fest) })) + "</p>";
    $("whBox").innerHTML = h;
    var b = $("whStart"); if(b) b.addEventListener("click", function(){ MS_TASK.runde(F.slice(0, 10), "wiederholen"); });
  }
  function mischen(){
    var typen = Object.keys(MS_TASK.SEITEN).filter(mathe), L = [], zuletzt = null;
    for(var i = 0; i < 10; i++){
      var typ; do { typ = typen[Math.floor(Math.random() * typen.length)]; } while(typ === zuletzt && typen.length > 1);
      zuletzt = typ; var lv = MS_TASK.SEITEN[typ][1];
      L.push({ type: typ, level: lv[Math.floor(Math.random() * lv.length)], seed: MS_TASK.neuerSeed() });
    }
    MS_TASK.runde(L, "misch");
  }
  function erfBox(){
    $("erfBox").parentNode.hidden = !ERF;
    if(!ERF){ $("erfBox").innerHTML = ""; return; }
    var S = window.MS_LERN ? MS_LERN.stand(FACH) : { achievements: [] }, hat = {};
    (S.achievements || []).forEach(function(a){ hat[String(a.id || a).replace(FACH + ".", "")] = 1; });
    $("erfBox").innerHTML = '<ul class="whErf">' + ERF.erfolge.map(function(e){
      var an = !!hat[e.id];
      return '<li class="' + (an ? "an" : "") + '"><span class="whStern" aria-hidden="true">' + (an ? "★" : "☆") + '</span><span>' + esc(e.name[lang] || e.name.de) + '</span><small>' + esc(t("erf_x", { x: ERF.xp })) + "</small></li>";
    }).join("") + "</ul>";
  }
  function fertigBox(){
    var box = $("fertigBox");
    if(params().get("fertig") !== "1"){ box.hidden = true; return; }
    var R = MS_TASK.rundeStand();
    if(!R || !R.res){ box.hidden = true; return; }
    var r = R.res.filter(function(x){ return x.ok; }).length, xp = R.res.reduce(function(s, x){ return s + (x.xp || 0); }, 0);
    box.hidden = false;
    box.innerHTML = '<h2>🎉 ' + esc(t("fertig_h")) + '</h2><p class="whZeile">' + esc(t("fertig_t", { r: zahl(r), n: zahl(R.res.length), x: zahl(xp) })) + '</p>'
      + '<div class="whKnoepfe"><button type="button" class="knopf" id="whNochmal">' + esc(t("nochmal")) + '</button><button type="button" class="knopf hell" id="whZu">' + esc(t("zurueck")) + "</button></div>";
    $("whNochmal").addEventListener("click", mischen);
    $("whZu").addEventListener("click", function(){ try { sessionStorage.removeItem("msRunde"); } catch(e){} history.replaceState(null, "", location.pathname); box.hidden = true; });
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = (PHYS ? "miStudia Physik – " : "miStudia – ") + t("titel");
    $("titel").textContent = t("titel"); $("intro").textContent = t("intro");
    $("standH").textContent = t("stand_h"); $("whH").textContent = t("wh_h"); $("mixH").textContent = t("mix_h"); $("mixT").textContent = t("mix_t");
    $("mixB").textContent = t("mix_b"); $("erfH").textContent = t("erf_h"); $("dsLink").textContent = t("datenschutz");
    standBox(); whBox(); erfBox(); fertigBox();
  }
  $("mixB").addEventListener("click", mischen);
  document.addEventListener("ms-lernstand", function(){ standBox(); whBox(); erfBox(); });
  window.MS_LANG = { apply: function(l){ if(T[l]){ lang = l; alles(); } } };
  lang = window.MS_MATH_LANG && T[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de";
  alles();
  Promise.all([
    fetch(PHYS ? "../kacheln.json" : "/learning/apps.json").then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; }),
    fetch(PHYS ? "../curriculum/erfolge.json" : "/curriculum/erfolge.json").then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
  ]).then(function(x){ APPS = x[0] || {}; ERF = x[1]; alles(); });
  // Stand frisch vom Server (wenn verbunden)
  setTimeout(function(){ if(window.MS_LERN) MS_LERN.laden(FACH); }, 1500);
})();
