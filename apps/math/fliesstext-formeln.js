// ============================================================
// /fliesstext-formeln.js – Gleichungen im Fließtext: höchstens ein „=“/„≈“ pro Zeile (alle Kacheln).
// Ein Absatz (p, li, dd, .merke, .hinweis …) aus reinem Text mit zwei oder mehr Formeln-Relationen
// bekommt jede Formel als eigenen Block; Ketten (a = b = c) stehen untereinander, am Zeichen ausgerichtet.
// Rechenwege (ol.weg, .rechnung …) macht schon /formel.js. Abschalten je Element: data-nofz.
// Geladen über home-button.js.
// ============================================================
(function(){
  "use strict";
  if(window.MS_FZ) return;
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var RE = (function(){
    var opd = "[\\(\\[]*[−-]?(?:√\\(?)?(?:[a-zA-Z]{1,2}[₀-₉]?′*\\([^()\\s]{1,8}\\)|[0-9][0-9,./]*[a-zA-Z]?|[a-zA-Zπφθαβ](?:[₀-₉ₙₖₚ]+|′)?)[²³⁰-⁹ⁿˣʸᵗ⁻⁺]*…?[\\)\\]]*[²³]?";
    var num = "[0-9][0-9,./]*";
    return new RegExp("(?<![A-Za-zÀ-ÿА-яЁё0-9])" + opd + "(?:\\s+[=≈<>+−·:/×]\\s+" + opd + "|\\s+" + num + "(?![A-Za-zÀ-ÿА-яЁё]))*(?![A-Za-zÀ-ÿА-яЁё0-9])", "g");
  })();
  // 18.12.2026 (Wunsch Markus): in der Physik Brüche nicht mit „:“ – „U : R“ wird (U) / (R) und /formel.js setzt daraus
  // einen Bruch mit Bruchstrich. Nur wenn eindeutig: genau ein „ : “ auf oberster Ebene, keine Wurzel, kein + / − außerhalb
  // von Klammern, im Nenner kein „·“ außerhalb von Klammern (a · b : c · d bleibt, weil das (a · b : c) · d heißt).
  var PHYS = /^\/physik\//.test(location.pathname) || /^physics\./.test(location.hostname);
  function oben(t, re){ var d = 0, L = []; for(var i = 0; i < t.length; i++){ var c = t.charAt(i); if(c === "(" || c === "[") d++; else if((c === ")" || c === "]") && d) d--; else if(!d && re.test(t.slice(i, i + 3))) L.push(i); } return L; }
  function doppelpunktBruch(t){
    if(!PHYS || t.indexOf(" : ") < 0 || t.indexOf("√") >= 0) return t;
    var k = oben(t, /^ : $/); if(k.length !== 1) return t;
    var z = t.slice(0, k[0]).trim(), nn = t.slice(k[0] + 3).trim();
    if(!z || !nn) return t;
    if(oben(z, /^ [+−-] $/).length || oben(nn, /^ [+−-] $/).length || oben(nn, /^ · $/).length) return t;
    var ein = function(x){ return /^\(.*\)$/.test(x) && oben(x.slice(1, -1), /^[()]/).length === 0 ? x : "(" + x + ")"; };
    return ein(z) + " / " + ein(nn);
  }
  function seiteBruch(z){ var m = z.match(/^([=≈<>]\s)?([\s\S]*)$/); return (m[1] || "") + doppelpunktBruch(m[2]); }
  function html(s){
    var teile = [], pos = 0, n = 0, m;
    RE.lastIndex = 0;
    while((m = RE.exec(s))){
      var f = m[0].replace(/[.,]$/, ""), r = (f.match(/\s[=≈]\s/g) || []).length;
      if(!r){ if(!m[0].length) RE.lastIndex++; continue; }
      teile.push({ t: s.slice(pos, m.index) }); teile.push({ f: f }); pos = m.index + f.length; n += r;
    }
    if(n < 2){
      // eine einzige Gleichung: in der Physik trotzdem „:“ als Bruch zeigen (im Text, ohne eigene Zeile)
      if(!PHYS || !teile.length) return null;
      var geaendert = false;
      var h1 = teile.concat([{ t: s.slice(pos) }]).map(function(x){
        if(x.t != null) return esc(x.t);
        var Z = x.f.split(/\s(?=[=≈]\s)/), neu = [doppelpunktBruch(Z[0])].concat(Z.slice(1).map(seiteBruch)).join(" ");
        if(neu !== x.f) geaendert = true;
        return '<span class="fzI" dir="ltr">' + esc(neu) + "</span>";
      }).join("");
      return geaendert ? h1 : null;
    }
    teile.push({ t: s.slice(pos) });
    return teile.map(function(x){
      if(x.t != null){ var t2 = x.t.replace(/^[\s.,;:：。、，،]+/, "").trim(); return t2 ? '<span class="fzT">' + esc(t2) + "</span>" : ""; }
      var Z = x.f.split(/\s(?=[=≈]\s)/);
      return '<span class="fzB" dir="ltr">' + Z.slice(1).map(function(z, i){ return '<span class="fzL">' + (i ? " " : esc(doppelpunktBruch(Z[0])) + " ") + '</span><span class="fzR">' + esc(seiteBruch(z)) + "</span>"; }).join("") + "</span>";
    }).join(" ");
  }
  var ZIEL = "p, li, dd, bdi, .merke, .hinweis, .story, .erkl, .fzZ, #frage";   // bdi: Physik-Ergebnisse <p><bdi>…</bdi></p>
  var NICHT = "ol.lauf, ol.weg, ol.schritte, ol.ne-schritte, ol.be-schritte, .rechnung, .loesung, .loesungsweg, .rw, .lw-f, #eWeg, svg, select, button, label, .ms-zeichen, [data-nofz], [contenteditable]";
  // Physik-Ergebnisse <bdi>Name: a = b : c = 3 N : 2 m² = 1,5 Pa</bdi>: nur an „ = “/„ ≈ “ trennen (Einheiten bleiben heil)
  function physZeile(t){
    var lab = "", r = t, m = t.match(/^([^=≈:]{2,60}?):\s+([\s\S]+)$/);
    if(m && /[A-Za-zÀ-ÿА-яЁё\u0600-\u06FF\u3040-\u30FF\u4E00-\u9FFF]{3}/.test(m[1])){ lab = m[1]; r = m[2]; }
    if(/[.!?]\s|\s(?:und|and|also|oder|or|y|et|и|و)\s/.test(r)) return null;      // Fließtext → lieber nichts ändern
    var k = oben(r, /^ [=≈] $/); if(!k.length) return null;
    var Z = [], von = 0; k.forEach(function(i){ Z.push(r.slice(von, i)); von = i + 1; }); Z.push(r.slice(von));
    Z = Z.map(function(z){ return z.trim(); });
    var L = lab ? '<span class="fzT">' + esc(lab + ":") + "</span> " : "";
    if(Z.length === 2){
      var neu = doppelpunktBruch(Z[0]) + " " + seiteBruch(Z[1]);
      if(neu === Z[0] + " " + Z[1]) return null;
      return L + ' <span class="fzI" dir="ltr">' + esc(neu) + "</span>";
    }
    return L + '<span class="fzB" dir="ltr">' + Z.slice(1).map(function(z, i){ return '<span class="fzL">' + (i ? " " : esc(doppelpunktBruch(Z[0])) + " ") + '</span><span class="fzR">' + esc(seiteBruch(z)) + "</span>"; }).join("") + "</span>";
  }
  // Bruchstücke wie „1 m/“ oder ein Textstück, das mit einer Einheit anfängt („Hz = …“) heißen: die Erkennung hat
  // Einheiten zerschnitten → in der Physik dann lieber nichts ändern
  function heil(h){ return !/(?:[\/·]\s*<\/span>)|class="fzT">(?:[a-zA-Zµμ°€Ω]{1,4}[²³]?)(?:\s|$|[·=])/.test(h); }
  // <p><b>Stromstärke:</b> I = U : R = 4,5 V : 10 Ω = 0,45 A</p> – fette Überschrift vorne, danach nur Text
  function mitTitel(e){
    var b = e.firstElementChild;
    if(e.children.length !== 1 || !/^(B|STRONG)$/.test(b.tagName) || b.children.length || e.firstChild !== b) return false;
    var rest = b.nextSibling; if(!rest || rest.nodeType !== 3 || rest.nextSibling) return false;
    if(e.classList.contains("fzP") || e.dataset.fz === e.textContent || e.closest(NICHT)) return true;
    var t = rest.nodeValue, h = PHYS ? physZeile(t.trim()) : html(t);
    if(h && PHYS && !heil(h) && h.indexOf("fzI") < 0) h = null;
    e.dataset.fz = e.textContent;
    if(h){ var sp = document.createElement("span"); sp.innerHTML = (t.match(/^\s*/)[0] ? " " : "") + h; e.replaceChild(sp, rest); e.dataset.fz = e.textContent; e.classList.add("fzP"); }
    return true;
  }
  function element(e){
    if(e.children.length === 1 && mitTitel(e)) return;
    if(e.children.length || e.classList.contains("fzP") || e.dataset.fz === e.textContent) return;
    if(e.closest(NICHT)) return;
    if(PHYS && e.tagName === "BDI"){ var hp = physZeile(e.textContent); e.dataset.fz = e.textContent; if(hp){ e.innerHTML = hp; e.classList.add("fzP"); } return; }
    var h = html(e.textContent);
    if(h && PHYS && !heil(h)) h = null;
    e.dataset.fz = e.textContent;
    if(h){ e.innerHTML = h; e.classList.add("fzP"); }
    }
  var css = document.createElement("style");
  css.textContent = ".fzB{display:grid;grid-template-columns:auto auto;justify-content:start;align-items:center;row-gap:.25em;column-gap:.35em;margin:6px 0;margin-inline-start:1.2em}.fzL{text-align:right;white-space:nowrap}.fzR{text-align:left}[dir=rtl] .fzB{justify-content:end}.fzP .fzT{display:inline}";
  (document.head || document.documentElement).appendChild(css);
  var geplant = false;
  function lauf(){ geplant = false; try { document.querySelectorAll(ZIEL).forEach(element); } catch(x){} }
  function planen(){ if(!geplant){ geplant = true; (window.requestAnimationFrame || setTimeout)(lauf); } }
  function start(){ new MutationObserver(planen).observe(document.body, { childList: true, subtree: true, characterData: true }); planen(); }
  if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_FZ = { html: html, lauf: lauf };
})();
