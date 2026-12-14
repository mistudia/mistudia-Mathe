// ============================================================
// /klasse-fortschritt.js – Fortschritt auf den Klassenseiten /klasse/<schulart>-<stufe>/ (14.12.2026)
// Liest die Übungs-Statistik aus /fortschritt.js (MS_FS.summe(), localStorage „msFS“, mit dem
// VocabBoss-Konto abgeglichen) und zeigt:
//   • oben eine Übersicht: Jahrgangsfortschritt in %, begonnene Übungen, richtige Antworten,
//   • je Lernbereich ein Prozent-Abzeichen,
//   • unter jeder Kachel: richtige Antworten, Trefferquote und 0–3 Sterne.
// Ziel je Übung: 25 richtige Antworten (100 %). Sterne: ab 1 richtig ★, ab 10 ★★, ab 25 mit ≥ 80 % ★★★.
// Seiten sind deutsch (Klassenseiten nur auf Deutsch, Entscheidung 14.12.2026).
// ============================================================
(function(){
  "use strict";
  var ZIEL = 25;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sterne(k){ if(!k || !k.r) return 0; var q = k.r / (k.r + k.f); return k.r >= ZIEL && q >= 0.8 ? 3 : k.r >= 10 ? 2 : 1; }
  function anteil(k){ return k ? Math.min(k.r, ZIEL) / ZIEL : 0; }
  function sternHtml(n){ var s = ""; for(var i = 0; i < 3; i++) s += '<span class="' + (i < n ? "kfS an" : "kfS") + '">★</span>'; return '<span class="kfSterne" aria-label="' + n + ' von 3 Sternen">' + s + "</span>"; }
  function zeichnen(){
    if(!window.MS_FS) return;
    var K = MS_FS.summe().kacheln || {}, alle = {}, r = 0, begonnen = 0, summe = 0;
    document.querySelectorAll("a.tile[data-slug]").forEach(function(a){
      var s = a.getAttribute("data-slug"), k = K[s], z = a.querySelector(".kfZeile");
      if(!z){ z = document.createElement("span"); z.className = "kfZeile"; (a.querySelector("span > span.desc") || a).parentNode.appendChild(z); }
      if(k && (k.r || k.f)){ var q = Math.round(100 * k.r / (k.r + k.f));
        z.innerHTML = sternHtml(sterne(k)) + " " + esc(k.r) + " richtig · " + q + " %"; z.classList.add("geuebt"); }
      else { z.innerHTML = sternHtml(0) + " noch nicht geübt"; z.classList.remove("geuebt"); }
      alle[s] = k || null;
    });
    Object.keys(alle).forEach(function(s){ var k = alle[s]; if(k && k.r){ begonnen++; r += k.r; } summe += anteil(k); });
    var n = Object.keys(alle).length; if(!n) return;
    var proz = Math.round(100 * summe / n);
    document.querySelectorAll("section.lb").forEach(function(sec){
      var sl = [], h = sec.querySelector("h2"); sec.querySelectorAll("a.tile[data-slug]").forEach(function(a){ var s = a.getAttribute("data-slug"); if(sl.indexOf(s) < 0) sl.push(s); });
      var b = h.querySelector(".kfLb"); if(!sl.length){ if(b) b.remove(); return; }
      var p = Math.round(100 * sl.reduce(function(x, s){ return x + anteil(alle[s]); }, 0) / sl.length);
      if(!b){ b = document.createElement("span"); b.className = "kfLb"; h.appendChild(b); }
      b.textContent = p + " %"; b.className = "kfLb" + (p >= 100 ? " voll" : p > 0 ? " teil" : "");
      b.title = "Fortschritt in diesem Lernbereich";
    });
    var box = document.getElementById("kfStand"); if(!box) return;
    box.hidden = false;
    box.innerHTML = '<h2>Dein Fortschritt in dieser Klasse</h2>' +
      '<div class="kfBalken" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + proz + '" aria-label="Jahrgangsfortschritt"><span style="width:' + proz + '%"></span></div>' +
      '<p class="kfText"><b>' + proz + " %</b> · " + begonnen + " von " + n + " Übungen begonnen · " + r + " richtige Antworten</p>" +
      (r ? "" : '<p class="kfText">Noch nichts geübt – such dir unten eine Übung aus und leg los!</p>') +
      '<p class="kfKlein">Ziel je Übung: ' + ZIEL + ' richtige Antworten. Gezählt wird auf diesem Gerät (mit VocabBoss-Konto auf allen Geräten). <a href="/fortschritt/">Mein Fortschritt</a></p>';
  }
  function start(){
    var n = 0;
    (function warte(){ if(window.MS_FS) zeichnen(); else if(n++ < 50) setTimeout(warte, 100); })();
  }
  document.addEventListener("ms-fortschritt", zeichnen);
  // Zurück-Knopf aus einer Übung: Seite kommt aus dem Cache mit altem Stand → neu laden
  window.addEventListener("pageshow", function(e){ if(e.persisted) location.reload(); });
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
