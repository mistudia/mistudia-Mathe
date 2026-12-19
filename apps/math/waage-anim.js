// /waage-anim.js – 17.12.2026 (Wunsch Markus): Waage als kurze Animation zu einem Lösungsweg (für /waage/ und Bruchgleichungen).
// Jede Zeile des Lösungswegs bekommt einen Zustand { L:{a,b}, R:{a,b} } (Seite = a·x + b) oder null (Zeile ohne Waage).
// Zwischen zwei Zuständen wird die Umformung erkannt: + / − (Gewichte, Ballons, x-Kästen fallen gleichzeitig auf beide Schalen),
// · / : (Zeichen erscheint über beiden Schalen) und Seiten tauschen (⇄). Danach blendet die Waage zum neuen Stand über.
//   var id = MS_WANIM.neu(zustaende);            // Zeilen im HTML: data-wanim="<id>" data-i="<Zeilennummer>"
//   html += MS_WANIM.knopf(id);                   // Knopf „▶ Waage abspielen“ (die Waage erscheint unter dem Knopf)
(function(){
  if(window.MS_WANIM) return;
  var TX = { de: "▶ Waage abspielen", en: "▶ Play the balance", es: "▶ Reproducir la balanza", zh: "▶ 播放天平", fr: "▶ Animer la balance",
    ru: "▶ Показать весы", ar: "▶ شغّل الميزان", ja: "▶ 天びんを再生", pt: "▶ Reproduzir a balança", it: "▶ Avvia la bilancia" };
  function sprache(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || document.documentElement.lang || "de"; l = String(l).slice(0, 2); return TX[l] ? l : "de"; }
  var css = document.createElement("style");
  css.textContent = ".ms-wanim-knopf{width:auto;font:700 14px system-ui,sans-serif;padding:6px 14px;border-radius:999px;border:2px solid #0f766e;background:#f0fdfa;color:#115e59;cursor:pointer;box-shadow:none;min-height:0;margin:4px 0}" +
    ".ms-wanim-box{display:flex;flex-direction:column;align-items:center;margin:6px 0 10px}.ms-wanim-box svg{max-width:100%;height:auto}" +
    ".ms-wanim-ctl{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin-top:4px}" +
    ".ms-wanim-b,.ms-wanim-t{display:inline-flex;align-items:center;gap:5px;width:auto;min-height:34px;font:700 14px system-ui,sans-serif;padding:5px 11px;border-radius:999px;border:2px solid #0f766e;background:#ffffff;color:#115e59;cursor:pointer;box-shadow:none;margin:0}" +
    ".ms-wanim-b:disabled{opacity:.4;cursor:default}.ms-wanim-haupt{background:#0f766e;color:#ffffff}" +
    ".ms-wanim-tempo{display:inline-flex;gap:3px;margin-inline-start:6px}.ms-wanim-t{font-weight:600;font-size:13px;padding:4px 9px;min-height:30px;border-color:#94a3b8;color:#334155}.ms-wanim-t.an{background:#ccfbf1;border-color:#0f766e;color:#115e59;font-weight:800}" +
    "body.night .ms-wanim-b,body.night .ms-wanim-t,html.ms-night .ms-wanim-b,html.ms-night .ms-wanim-t{background:#0f1720;color:#5eead4;border-color:#14b8a6}" +
    "body.night .ms-wanim-haupt,html.ms-night .ms-wanim-haupt{background:#14b8a6;color:#042f2e}body.night .ms-wanim-t,html.ms-night .ms-wanim-t{color:#cbd5e1;border-color:#64748b}" +
    "body.night .ms-wanim-t.an,html.ms-night .ms-wanim-t.an{background:#134e4a;color:#ccfbf1;border-color:#14b8a6}" +
    ".ms-wanim-an,.ms-wanim-an td{background:#fef9c3 !important;transition:background .2s}" +
    "body.night .ms-wanim-knopf{background:#042f2e;color:#5eead4;border-color:#14b8a6}body.night .ms-wanim-an,body.night .ms-wanim-an td{background:#3a3412 !important;color:#fef9c3}";
  document.head.appendChild(css);

  var REG = {}, NR = 0, LAUF = 0;

  // ---------- 19.12.2026 (Rückmeldung Markus: „läuft zu schnell, keine Pause“): Abspieler mit Pause, Schritt vor/zurück und Tempo ----------
  // MS_WANIM.player({ box, n, zeige(k, U), ende() }) – box bekommt oben die Waage (U.bild) und darunter die Knöpfe.
  // zeige(k, U) zeichnet Schritt k und ruft danach U.weiter(); Zeit nur über U.warte(ms, fn) / U.tween(ms, fn(p), fertig),
  // dann gilt Pause und Tempo automatisch. Tempo wird gemerkt (localStorage „msWaageTempo“).
  var PT = {"de": {"pause": "Pause", "weiter": "Weiter", "zurueck": "Schritt zurück", "vor": "Schritt vor", "nochmal": "Nochmal", "tempo": "Tempo", "t1": "Langsam", "t2": "Normal", "t3": "Schnell"}, "en": {"pause": "Pause", "weiter": "Play", "zurueck": "Step back", "vor": "Step forward", "nochmal": "Again", "tempo": "Speed", "t1": "Slow", "t2": "Normal", "t3": "Fast"}, "es": {"pause": "Pausa", "weiter": "Seguir", "zurueck": "Paso atrás", "vor": "Paso adelante", "nochmal": "Otra vez", "tempo": "Velocidad", "t1": "Lenta", "t2": "Normal", "t3": "Rápida"}, "zh": {"pause": "暂停", "weiter": "继续", "zurueck": "上一步", "vor": "下一步", "nochmal": "再来一次", "tempo": "速度", "t1": "慢", "t2": "正常", "t3": "快"}, "fr": {"pause": "Pause", "weiter": "Reprendre", "zurueck": "Étape précédente", "vor": "Étape suivante", "nochmal": "Encore", "tempo": "Vitesse", "t1": "Lente", "t2": "Normale", "t3": "Rapide"}, "ru": {"pause": "Пауза", "weiter": "Дальше", "zurueck": "Шаг назад", "vor": "Шаг вперёд", "nochmal": "Ещё раз", "tempo": "Скорость", "t1": "Медленно", "t2": "Обычно", "t3": "Быстро"}, "ar": {"pause": "إيقاف مؤقت", "weiter": "متابعة", "zurueck": "خطوة للخلف", "vor": "خطوة للأمام", "nochmal": "مرة أخرى", "tempo": "السرعة", "t1": "بطيء", "t2": "عادي", "t3": "سريع"}, "ja": {"pause": "一時停止", "weiter": "再生", "zurueck": "1つもどる", "vor": "1つ進む", "nochmal": "もう一度", "tempo": "速さ", "t1": "ゆっくり", "t2": "ふつう", "t3": "はやい"}, "pt": {"pause": "Pausa", "weiter": "Continuar", "zurueck": "Passo anterior", "vor": "Próximo passo", "nochmal": "De novo", "tempo": "Velocidade", "t1": "Lenta", "t2": "Normal", "t3": "Rápida"}, "it": {"pause": "Pausa", "weiter": "Riprendi", "zurueck": "Passo indietro", "vor": "Passo avanti", "nochmal": "Ancora", "tempo": "Velocità", "t1": "Lenta", "t2": "Normale", "t3": "Veloce"}};
  function pt(k){ return (PT[sprache()] || PT.de)[k]; }
  var TEMPI = [0.55, 1, 1.7];
  function tempo(){ var v = 1; try { v = +localStorage.getItem("msWaageTempo"); } catch(e){} return TEMPI.indexOf(v) >= 0 ? v : 1; }
  var ICON = {
    pause: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    zur: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="5" width="3" height="14" rx="1" fill="currentColor"/><path d="M19 5v14L9 12z" fill="currentColor"/></svg>',
    vor: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="16" y="5" width="3" height="14" rx="1" fill="currentColor"/><path d="M5 5v14l10-7z" fill="currentColor"/></svg>',
    neu: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.3 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4v6h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var AKTIV = null;
  function player(o){
    if(AKTIV) AKTIV.aus = true;
    var P = { k: 0, n: o.n, pause: false, t: 0, last: null, jobs: [], gen: 0, aus: false, ende: false, laeuft: false };
    AKTIV = P;
    var box = o.box; box.innerHTML = '<div class="ms-wanim-bild"></div><div class="ms-wanim-ctl" role="group"></div>';
    var bild = box.querySelector(".ms-wanim-bild"), ctl = box.querySelector(".ms-wanim-ctl");
    function tick(ts){
      if(P.aus || !box.isConnected){ P.aus = true; P.laeuft = false; return; }
      if(P.last !== null && !P.pause) P.t += Math.min(100, ts - P.last) * tempo();
      P.last = ts;
      var j = P.jobs; P.jobs = [];
      j.forEach(function(x){
        if(x.gen !== P.gen) return;
        if(x.ms){ var p = Math.max(0, Math.min(1, (P.t - x.t0) / x.ms)); x.fn(p); if(p < 1) P.jobs.push(x); else if(x.done) x.done(); }
        else if(P.t >= x.at) x.fn(); else P.jobs.push(x);
      });
      if(P.jobs.length) requestAnimationFrame(tick); else { P.laeuft = false; P.last = null; }
    }
    function an(){ if(!P.laeuft && !P.aus){ P.laeuft = true; P.last = null; requestAnimationFrame(tick); } }
    function U(gen){
      return {
        bild: bild,
        warte: function(ms, fn){ if(gen !== P.gen) return; P.jobs.push({ gen: gen, at: P.t + ms, fn: fn }); an(); },
        tween: function(ms, fn, fertig){ if(gen !== P.gen) return; fn(0); P.jobs.push({ gen: gen, t0: P.t, ms: ms, fn: fn, done: fertig }); an(); },
        weiter: function(){ if(gen !== P.gen) return; if(P.k + 1 < P.n) geh(P.k + 1); else schluss(); }
      };
    }
    function schluss(){ P.ende = true; knoepfe(); var g = P.gen; P.jobs.push({ gen: g, at: P.t + 1500, fn: function(){ if(o.ende) o.ende(); } }); an(); }
    function geh(k){ P.gen++; P.jobs = []; P.k = Math.max(0, Math.min(P.n - 1, k)); P.ende = false; knoepfe(); o.zeige(P.k, U(P.gen)); }
    function knoepfe(){
      var t = tempo();
      ctl.innerHTML =
        '<button type="button" class="ms-wanim-b" data-w="zur" aria-label="' + pt("zurueck") + '" title="' + pt("zurueck") + '"' + (P.k <= 0 ? " disabled" : "") + ">" + ICON.zur + "</button>" +
        (P.ende ? '<button type="button" class="ms-wanim-b ms-wanim-haupt" data-w="neu">' + ICON.neu + " " + pt("nochmal") + "</button>"
          : '<button type="button" class="ms-wanim-b ms-wanim-haupt" data-w="pause" aria-pressed="' + P.pause + '">' + (P.pause ? ICON.play + " " + pt("weiter") : ICON.pause + " " + pt("pause")) + "</button>") +
        '<button type="button" class="ms-wanim-b" data-w="vor" aria-label="' + pt("vor") + '" title="' + pt("vor") + '"' + (P.k >= P.n - 1 ? " disabled" : "") + ">" + ICON.vor + "</button>" +
        '<span class="ms-wanim-tempo" role="group" aria-label="' + pt("tempo") + '">' + TEMPI.map(function(v, i){ return '<button type="button" class="ms-wanim-t' + (v === t ? " an" : "") + '" data-w="t" data-v="' + v + '" aria-pressed="' + (v === t) + '">' + pt("t" + (i + 1)) + "</button>"; }).join("") + "</span>";
    }
    ctl.addEventListener("click", function(e){
      var b = e.target.closest("[data-w]"); if(!b || b.disabled) return;
      var w = b.dataset.w;
      if(w === "pause"){ P.pause = !P.pause; knoepfe(); if(!P.pause) an(); }
      else if(w === "neu"){ P.pause = false; geh(0); }
      else if(w === "zur" || w === "vor"){ P.pause = true; geh(P.k + (w === "vor" ? 1 : -1)); }
      else if(w === "t"){ try { localStorage.setItem("msWaageTempo", b.dataset.v); } catch(x){} knoepfe(); }
    });
    geh(0);
    return P;
  }
  function nah(a, b){ return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }
  function bruch(v){ // 2,5 → „5/2“; ganze Zahlen ohne Nachkomma
    var s = v < 0 ? "−" : "", a = Math.abs(v);
    if(nah(a, Math.round(a))) return s + Math.round(a);
    for(var q = 2; q <= 24; q++) if(nah(a * q, Math.round(a * q))) return s + Math.round(a * q) + "/" + q;
    return s + String(Math.round(a * 100) / 100).replace(".", ",");
  }
  function dunkel(){ return document.body.classList.contains("night") || document.documentElement.classList.contains("night"); }
  function schale(S, cx, y, d){
    var o = "", x = cx - 40, tc = d ? "#e2e8f0" : "#1e293b";
    function gruppe(n, zeichne, w){ var k = Math.abs(n); if(nah(k, 0)) return; if(k <= 3 && nah(k, Math.round(k))){ for(var i = 0; i < Math.round(k); i++){ o += zeichne(x); x += w; } } else { o += zeichne(x); x += w; var t = "×" + bruch(k); o += '<text x="' + x + '" y="' + (y - 3) + '" font-size="11" font-weight="700" fill="' + tc + '">' + t + "</text>"; x += 6 + t.length * 6; } x += 3; }
    gruppe(S.a, function(xx){ return xKasten(xx, y - 16, S.a < 0); }, 14);
    gruppe(S.b, function(xx){ return S.b > 0 ? gewicht(xx, y - 6) : ballon(xx, y - 20); }, 12);
    return o;
  }
  function xKasten(x, y, neg){ return '<rect x="' + x + '" y="' + y + '" width="12" height="15" rx="2" fill="' + (neg ? "#fecaca" : "#86efac") + '" stroke="' + (neg ? "#dc2626" : "#15803d") + '"/><text x="' + (x + 6) + '" y="' + (y + 11) + '" font-size="10" text-anchor="middle" fill="#14532d">x</text>'; }
  function gewicht(x, cy){ return '<circle cx="' + (x + 5) + '" cy="' + cy + '" r="5" fill="#fde68a" stroke="#d97706"/>'; }
  function ballon(x, cy){ return '<circle cx="' + (x + 5) + '" cy="' + cy + '" r="5" fill="#fecaca" stroke="#dc2626"/><line x1="' + (x + 5) + '" y1="' + (cy + 5) + '" x2="' + (x + 5) + '" y2="' + (cy + 19) + '" stroke="#dc2626" stroke-width="0.9"/>'; }
  function svg(z){
    var d = dunkel(), st = d ? "#cbd5e1" : "#475569", y = 52;
    var o = '<svg viewBox="0 -16 220 88" width="330" height="132" aria-hidden="true">';
    o += '<line x1="110" y1="' + y + '" x2="110" y2="70" stroke="' + st + '" stroke-width="2"/><path d="M100 71h20" stroke="' + st + '" stroke-width="2"/>';
    o += '<line x1="8" y1="' + y + '" x2="212" y2="' + y + '" stroke="' + st + '" stroke-width="2.5" stroke-linecap="round"/><circle cx="110" cy="' + y + '" r="3" fill="' + st + '"/>';
    return o + schale(z.L, 52, y - 1, d) + schale(z.R, 168, y - 1, d) + "</svg>";
  }
  // Umformung zwischen zwei Zuständen erkennen
  function umformung(s, n){
    function gl(p, q){ return nah(p.a, q.a) && nah(p.b, q.b); }
    if(gl(n.L, s.R) && gl(n.R, s.L)) return { art: "tausch" };
    var dA = n.L.a - s.L.a, dB = n.L.b - s.L.b;
    if(nah(dA, n.R.a - s.R.a) && nah(dB, n.R.b - s.R.b) && !(nah(dA, 0) && nah(dB, 0))) return { art: "plus", a: dA, b: dB };
    function faktor(p, q){ var f = null, ok = true; [["a", "a"], ["b", "b"]].forEach(function(k){ var u = p[k[0]], v = q[k[1]]; if(nah(u, 0)){ if(!nah(v, 0)) ok = false; return; } var g = v / u; if(f === null) f = g; else if(!nah(f, g)) ok = false; }); return ok ? f : null; }
    var f1 = faktor(s.L, n.L), f2 = faktor(s.R, n.R);
    if(f1 !== null && f2 !== null && nah(f1, f2) && !nah(f1, 1)) return { art: "mal", f: f1 };
    var h1 = faktor(s.L, n.R), h2 = faktor(s.R, n.L);
    if(h1 !== null && h2 !== null && nah(h1, h2) && !nah(h1, 1)) return { art: "mal", f: h1, tausch: true };
    return null;
  }
  function malText(f){ // Faktor → „: 4“, „· 7“, „· (−1)“
    var kehr = 1 / f;
    if(nah(f, -1)) return "· (−1)";
    if(Math.abs(f) < 1 && nah(kehr, Math.round(kehr))) return ": " + (kehr < 0 ? "(" + bruch(kehr) + ")" : bruch(kehr));
    return "· " + (f < 0 ? "(" + bruch(f) + ")" : bruch(f));
  }
  function spielen(id, knopf){
    var R = REG[id]; if(!R) return;
    var box = knopf.parentNode.querySelector('.ms-wanim-box[data-wanim="' + id + '"]');
    if(!box){ box = document.createElement("div"); box.className = "ms-wanim-box"; box.dataset.wanim = id; knopf.insertAdjacentElement("afterend", box); }
    var ruhig = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var zeilen = document.querySelectorAll('[data-wanim="' + id + '"][data-i]');
    var idx = []; R.forEach(function(z, i){ if(z) idx.push(i); });
    function markiere(i){ zeilen.forEach(function(r){ r.classList.toggle("ms-wanim-an", +r.dataset.i === i); }); }
    player({ box: box, n: idx.length, ende: function(){ markiere(-1); }, zeige: function(k, U){
      var i = idx[k], z = R[i]; U.bild.innerHTML = svg(z); markiere(i);
      var nx = idx[k + 1], u = nx !== undefined && nx === i + 1 ? umformung(z, R[nx]) : null;
      if(!u || ruhig){ U.warte(ruhig ? 1800 : 2200, U.weiter); return; }
      var sv = U.bild.querySelector("svg"), NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"), h = "", farbe = dunkel() ? "#fdba74" : "#c2410c";
      [52, 168].forEach(function(cx){
        if(u.art === "plus"){
          var teile = [];
          if(!nah(u.a, 0)) teile.push({ x: true, v: u.a }); if(!nah(u.b, 0)) teile.push({ x: false, v: u.b });
          var x0 = cx - 34;
          teile.forEach(function(tl){
            var k2 = Math.abs(tl.v), anz = nah(k2, Math.round(k2)) ? Math.min(3, Math.round(k2)) : 1, neg = tl.v < 0;
            for(var q = 0; q < anz; q++){ h += tl.x ? xKasten(x0, 14, neg) : neg ? ballon(x0, 12) : gewicht(x0, 24); x0 += tl.x ? 14 : 12; }
            if(anz < k2 || !nah(k2, Math.round(k2))){ var tt = "×" + bruch(k2); h += '<text x="' + (x0 + 1) + '" y="26" font-size="11" font-weight="700" fill="' + farbe + '">' + tt + "</text>"; x0 += 6 + tt.length * 6; }
            x0 += 4;
          });
          var zeichen = teile.map(function(tl){ return (tl.v < 0 ? "− " : "+ ") + (tl.x ? (nah(Math.abs(tl.v), 1) ? "" : bruch(Math.abs(tl.v))) + "x" : bruch(Math.abs(tl.v))); }).join("  ");
          h += '<text x="' + cx + '" y="-5" font-size="12" font-weight="800" text-anchor="middle" fill="' + farbe + '">' + zeichen + "</text>";
        } else if(u.art === "mal") h += '<text x="' + cx + '" y="26" font-size="16" font-weight="800" text-anchor="middle" fill="' + farbe + '">' + malText(u.f) + "</text>";
      });
      if(u.art === "tausch" || u.tausch) h += '<text x="110" y="' + (u.art === "tausch" ? 26 : 44) + '" font-size="18" font-weight="800" text-anchor="middle" fill="' + farbe + '">⇄</text>';
      g.innerHTML = h; sv.appendChild(g);
      var fallen = u.art === "plus";
      // erst den Stand zeigen, dann fallen/einblenden, stehen lassen, ausblenden → nächster Stand
      U.warte(900, function(){
        U.tween(1000, function(p){ var e = 1 - Math.pow(1 - p, 3); g.setAttribute("transform", "translate(0 " + (fallen ? (-30 * (1 - e)).toFixed(1) : 0) + ")"); g.setAttribute("opacity", String(Math.min(1, p * 1.6))); },
          function(){ U.warte(1300, function(){ U.tween(500, function(p){ g.setAttribute("opacity", String(1 - p)); sv.querySelectorAll("rect,circle,line,text").forEach(function(e){ if(!g.contains(e)) e.setAttribute("opacity", String(1 - p * 0.6)); }); }, U.weiter); }); });
      });
      g.setAttribute("opacity", "0");
    } });
  }
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".ms-wanim-knopf"); if(b) spielen(b.dataset.wanim, b); });
  window.MS_WANIM = {
    neu: function(zustaende){ var n = (zustaende || []).filter(Boolean).length; if(n < 2) return null; var id = "w" + (++NR); REG[id] = zustaende; return id; },
    knopf: function(id){ return id ? '<button type="button" class="ms-wanim-knopf" data-wanim="' + id + '">' + TX[sprache()] + "</button>" : ""; },
    umformung: umformung, svg: svg, player: player
  };
})();
