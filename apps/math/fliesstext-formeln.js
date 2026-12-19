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
  // 19.12.2026: „¹“ (U+00B9 liegt außerhalb von ⁰-⁹) und tiefgestellte ᵢ ₑ ergänzt – vorher brach „10⁻¹⁹“ bzw. „Rᵢ“ ab.
  var RE = (function(){
    var opd = "[\\(\\[]*[−-]?(?:√\\(?)?(?:[a-zA-Z]{1,2}[₀-₉]?′*\\([^()\\s]{1,8}\\)|[0-9][0-9,./]*[a-zA-Z]?|[a-zA-Zπφθαβ](?:[₀-₉ₙₖₚᵢₑ]+|′)?)[¹²³⁰-⁹ⁿˣʸᵗ⁻⁺]*…?[\\)\\]]*[²³]?";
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
  // ---------- 18.12.2026 (Wunsch Markus): Merke-/Hinweis-Kästen übersichtlich – jeder Satz (jede Regel) eine eigene Zeile,
  // „Einsetzen:“-Anfang fett, „→ Ergebnis“ farbig. Nur reine Text-Kästen mit mindestens zwei Sätzen; abschalten: data-nomz.
  var MZ = ".merke, .hinweis, .info, .tipp, .kasten, [data-zl]";   // data-zl: Erklär-Absatz ausdrücklich Satz für Satz (18.12.2026)
  var ABK = /(?:\bz\. ?B|\bu\. ?a|\bd\. ?h|\bbzw|\busw|\bvgl|\bca|\bNr|\bggf|\bevtl|\bsog|\bp\. ?ej|\be\. ?g|\bi\. ?e|\betc)$/;   // einzelne Buchstaben (D., x.) beenden in Mathe oft einen Satz → keine Abkürzung
  function saetze(t){
    var out = [], d = 0, last = 0;
    for(var i = 0; i < t.length; i++){
      var c = t.charAt(i);
      if(c === "(" || c === "[" || c === "{") d++; else if((c === ")" || c === "]" || c === "}") && d) d--;
      else if(!d && (c === ";" || c === "；") && /\s/.test(t.charAt(i + 1) || " ") && i > 8){ out.push(t.slice(last, i).trim()); last = i + 1; }
      else if(!d && (c === "." || c === "!" || c === "?" || c === "。" || c === "！" || c === "？")){
        var n = t.charAt(i + 1), n2 = t.charAt(i + 2);
        var cjk = c === "。" || c === "！" || c === "？";
        if(cjk || (n === " " && /[A-ZÄÖÜÁÉÍÓÚÑ¿¡„"«А-ЯЁ\u0600-\u06FF]/.test(n2) && !(c === "." && (ABK.test(t.slice(Math.max(0, i - 6), i)) || /\d$/.test(t.slice(0, i)))))){
          out.push(t.slice(last, i + 1).trim()); last = i + 1;
        }
      }
    }
    out.push(t.slice(last).trim()); return out.filter(Boolean);
  }
  function satzHtml(x){
    var m = x.match(/^([^:：=→()\d]{2,40}?)\s*([:：])\s+([\s\S]+)$/), lab = "", r = x;
    if(m){ lab = '<b class="mzLab">' + esc(m[1] + m[2]) + "</b> "; r = m[3]; }
    // „Daumen = Ursache (…), Zeigefinger = Feld (…), Mittelfinger = Kraft (…)“ → je eine Unterzeile
    var mm = !lab && r.match(/^([^=]{3,120}?):\s+([^,=()]{1,24}\s=\s[\s\S]+)$/);
    if(mm && mm[2].split(/,\s+(?=[^,=()]{1,24}\s=\s)/).length >= 2){ lab = esc(mm[1] + ":") + " "; r = mm[2]; }
    var Z = r.replace(/[.。]$/, "").split(/,\s+(?=[^,=()]{1,24}\s=\s)/);
    if(Z.length >= 2 && Z.every(function(z){ return / = /.test(z); }) && r.indexOf("→") < 0)
      return lab + '<ul class="mzU">' + Z.map(function(z){ var q = z.indexOf(" = "); return '<li><b class="mzLab">' + esc(z.slice(0, q)) + "</b> = " + esc(z.slice(q + 3)) + "</li>"; }).join("") + "</ul>";
    var k = r.indexOf(" → ");
    if(k > 0 && r.indexOf("→", k + 3) < 0 && r.indexOf("(") < 0) r = esc(r.slice(0, k)) + ' <span class="mzPf">→</span> <span class="mzErg">' + esc(r.slice(k + 3)) + "</span>";
    else r = esc(r);
    return lab + r;
  }
  function kasten(e){
    if(e.children.length || e.dataset.mz === e.textContent || e.closest("[data-nomz], svg, button, label, select")) return;
    var t = e.textContent, S = saetze(t.replace(/\s+/g, " ").trim());
    e.dataset.mz = t;
    if(S.length < 2) return;
    var titel = "";
    var m = S[0].match(/^(Merke|Tipp|Hinweis|Note|Remember|Tip|Recuerda|Nota|Consejo|À retenir|Astuce|Запомни|Совет|تذكر|نصيحة|記憶|ポイント|覚えよう|Lembre|Dica|Ricorda|Suggerimento|记住|提示)\s*[:：]\s*([\s\S]*)$/i);
    if(m){ titel = '<p class="mzT">' + esc(m[1]) + "</p>"; S[0] = m[2]; }
    e.innerHTML = titel + '<ul class="mzL">' + S.filter(Boolean).map(function(x){ return "<li>" + satzHtml(x) + "</li>"; }).join("") + "</ul>";
    e.dataset.mz = e.textContent;
  }
  var css2 = document.createElement("style");
  css2.textContent = ".mzT{margin:0 0 4px;font-weight:800}.mzL{margin:0;padding:0;list-style:none;display:grid;gap:6px}.mzL>li{position:relative;padding-inline-start:16px;line-height:1.5}" +
    ".mzL>li::before{content:\"\";position:absolute;inset-inline-start:3px;top:.62em;width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.55}" +
    ".mzGl{margin:2px 0 0;margin-inline-start:1.2em;gap:2px}.mzGl>li::before{display:none}.mzGl>li{padding-inline-start:0}.mzLab{font-weight:800}.mzSym{font-family:'Times New Roman',Cambria,serif;font-style:italic;font-weight:800}.mzPf{color:#c2410c;font-weight:800}.mzErg{color:#0e6a33;font-weight:700}" +
    ".night .mzPf,body.night .mzPf,html.night .mzPf{color:#fdba74}.night .mzErg,body.night .mzErg,html.night .mzErg{color:#86efac}";
  (document.head || document.documentElement).appendChild(css2);
  // „Zeichen: s = Weg, v = Geschwindigkeit …“ bzw. „… · …“ in einer Zeile → ein Zeichen pro Zeile
  var ZT = /^\s*(Zeichen|Bezeichnungen|Symbole|Symbols|Signs|Notation|Signos|Símbolos|Notación|符号|Signes|Notations|Обозначения|Символы|الرموز|記号|Sinais|Símbolos|Simboli|Segni)\s*[:：]\s*/i;
  function legende(e){
    if(e.children.length || e.dataset.mz === e.textContent || e.closest("[data-nomz], svg, button, label, select, .ms-zeichen")) return;
    var t = e.textContent, m = t.match(ZT); e.dataset.mz = t; if(!m) return;
    var rest = t.slice(m[0].length), L = rest.split(/\s+·\s+|,\s+(?=[^\s,()]{1,8}(?:,\s?[^\s,()]{1,8})*\s=\s)/).map(function(x){ return x.trim(); }).filter(Boolean);
    if(L.length < 2) return;
    e.innerHTML = '<p class="mzT">' + esc(m[1] + ":") + '</p><ul class="mzL">' + L.map(function(x){ var k = x.indexOf(" = "); return "<li>" + (k > 0 && k < 14 ? '<b class="mzSym" dir="ltr">' + esc(x.slice(0, k)) + "</b> = " + esc(x.slice(k + 3)) : esc(x)) + "</li>"; }).join("") + "</ul>";
    e.dataset.mz = e.textContent; e.setAttribute("data-nofz", "");
  }
  // „Umrechnen: 1 m/s = 3,6 km/h · 1 km = 1000 m · 1 h = 60 min“ – mehrere Gleichungen, mit „ · “ aneinandergereiht → je eine Zeile
  function gleichungsListe(e){
    if(e.children.length || e.dataset.mz === e.textContent || e.closest("[data-nomz], svg, button, label, select, ol.weg, .rechnung, .loesung")) return;
    var t = e.textContent; e.dataset.mz = t;
    var m = t.match(/^([^=·:]{2,40}):\s+([\s\S]+)$/); if(!m) return;
    var L = m[2].split(/\s+·\s+/).map(function(x){ return x.trim(); });
    if(L.length < 2 || !L.every(function(x){ return / = /.test(x) && !/[.!?]\s/.test(x); })) return;
    e.innerHTML = '<span class="fzT">' + esc(m[1] + ":") + '</span><ul class="mzL mzGl" dir="ltr">' + L.map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    e.dataset.mz = e.textContent; e.setAttribute("data-nofz", "");
  }
  var geplant = false;
  function lauf(){ geplant = false; try { document.querySelectorAll("p, div, small, dd, li").forEach(function(e){ if(e.children.length) return; var t = e.textContent || ""; if(ZT.test(t)) legende(e); else if(t.indexOf(" · ") > 0 && t.indexOf(" = ") > 0) gleichungsListe(e); }); document.querySelectorAll(MZ).forEach(kasten); document.querySelectorAll(ZIEL).forEach(element); } catch(x){} }
  function planen(){ if(!geplant){ geplant = true; (window.requestAnimationFrame || setTimeout)(lauf); } }
  function start(){ new MutationObserver(planen).observe(document.body, { childList: true, subtree: true, characterData: true }); planen(); }
  if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_FZ = { html: html, lauf: lauf };
})();
