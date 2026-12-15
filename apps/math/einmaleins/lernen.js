// ============================================================
// einmaleins/lernen.js – Aufgaben-Engine für das Einmaleins-Diplom (15.12.2026)
//  • Typ math.einmaleins, Stufe 1 mal · 2 geteilt · 3 plus · 4 minus (Thema einmaleins)
//  • Jede im Diplom-Test beantwortete Aufgabe wird gemeldet (Startwert = x · 1000 + y, also genau diese Aufgabe)
//  • Beim großen Einmaleins (eingebettet, MS_GROSS) wird nicht gemeldet – dort zählt math.grosses-einmaleins
//  • Vorgabe aus „Wiederholen“/Runde (?aufgabe=math.einmaleins:…): kleine Karte oben mit genau dieser Aufgabe
// Muss nach dem Hauptskript und start.js geladen werden (umhüllt antwortPruefen).
// ============================================================
(function(){
  if(!window.MS_TASK) return;
  var TX = {
    de: { h: "Wiederholen", pr: "Prüfen", ok: "Richtig!", no: "Leider falsch. Richtig ist {l}.", zu: "Weiter zum Einmaleins" },
    en: { h: "Review", pr: "Check", ok: "Correct!", no: "Sorry, wrong. The answer is {l}.", zu: "On to the times tables" },
    es: { h: "Repasar", pr: "Comprobar", ok: "¡Correcto!", no: "Lo siento, es incorrecto. La respuesta es {l}.", zu: "Seguir con las tablas" },
    zh: { h: "复习", pr: "检查", ok: "正确！", no: "很遗憾，答错了。正确答案是 {l}。", zu: "继续练乘法表" },
    fr: { h: "Réviser", pr: "Vérifier", ok: "Juste !", no: "Dommage, c’est faux. La bonne réponse est {l}.", zu: "Continuer avec les tables" },
    ru: { h: "Повторение", pr: "Проверить", ok: "Верно!", no: "К сожалению, неверно. Правильно: {l}.", zu: "Дальше к таблице умножения" },
    ar: { h: "مراجعة", pr: "تحقّق", ok: "صحيح!", no: "للأسف، خطأ. الجواب الصحيح {l}.", zu: "متابعة جدول الضرب" },
    ja: { h: "復習", pr: "チェック", ok: "正解！", no: "ざんねん、不正解です。答えは {l} です。", zu: "九九の練習へ" },
    pt: { h: "Revisar", pr: "Verificar", ok: "Certo!", no: "Que pena, está errado. A resposta é {l}.", zu: "Continuar com a tabuada" },
    it: { h: "Ripasso", pr: "Controlla", ok: "Giusto!", no: "Peccato, è sbagliato. La risposta è {l}.", zu: "Avanti con le tabelline" }
  };
  function L(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || window.MS_MATH_LANG || "de"; return TX[l] ? l : "de"; }
  function T(k, v){ var s = TX[L()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  var TYP = ["", "mal", "geteilt", "plus", "minus"], SYM = { mal: " × ", geteilt: " ÷ ", plus: " + ", minus: " − " };
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function gueltig(lv, x, y){
    if(lv === 1) return x >= 1 && x <= 20 && y >= 1 && y <= 20;
    if(lv === 2) return y >= 1 && y <= 20 && x >= y && x % y === 0 && x / y <= 20;
    if(lv === 3) return x >= 10 && y >= 10 && x + y <= 100;
    return x >= 11 && x <= 100 && y >= 1 && y < x;
  }
  function zufallsAufgabe(lv){
    var x, y;
    if(lv === 1){ x = zuf(2, 10); y = zuf(2, 10); }
    else if(lv === 2){ var a = zuf(2, 10), b = zuf(2, 10); x = a * b; y = b; }
    else if(lv === 3){ do { x = zuf(10, 90); y = zuf(10, Math.max(10, 100 - x)); } while(x + y > 100 || (x % 10) + (y % 10) < 10); }
    else { do { x = zuf(11, 100); y = zuf(1, x - 1); } while((x % 10) >= (y % 10)); }
    return [x, y];
  }
  function bau(lv, x, y){ var typ = TYP[lv]; return { typ: typ, x: x, y: y, ergebnis: lv === 1 ? x * y : lv === 2 ? x / y : lv === 3 ? x + y : x - y }; }
  var TASK = MS_TASK.register({ id: "math.einmaleins", topics: ["einmaleins"], levels: [1, 2, 3, 4], hinweisAnker: "#eeWdhPr",
    generate: function(seed, level){ var x = Math.floor(seed / 1000), y = seed % 1000;
      if(!gueltig(level, x, y)){ var p = MS_TASK.mitSeed(seed, function(){ return zufallsAufgabe(level); }); x = p[0]; y = p[1]; }
      return bau(level, x, y); },
    check: function(A, e){ var s = String(e == null ? "" : e).trim(); if(!/^-?\d+$/.test(s)) return { ok: false, ungueltig: "leer" }; return { ok: parseInt(s, 10) === A.ergebnis }; },
    answer: function(A){ return String(A.ergebnis); },
    hints: function(A){ return ['<bdi dir="ltr">' + (A.typ === "mal" ? A.x + " × " + A.y + " = " + A.y + " × " + A.x : A.typ === "geteilt" ? A.y + " × ? = " + A.x
      : A.typ === "plus" ? A.x + " + " + (A.y - A.y % 10) + " + " + (A.y % 10) : A.x + " − " + (A.y - A.y % 10) + " − " + (A.y % 10)) + "</bdi>"]; }
  });
  // ---------- Diplom-Test: jede beantwortete Aufgabe melden ----------
  if(typeof window.antwortPruefen === "function" && !window.MS_GROSS){
    var basis = window.antwortPruefen;
    window.antwortPruefen = function(){
      var inp = document.getElementById("aktuelleEingabe"), war = inp && inp.disabled, auf = (typeof aufgaben !== "undefined" && aufgaben) ? aufgaben[aktuellerIndex] : null;
      var r = basis.apply(this, arguments);
      try {
        if(auf && inp && !war && inp.disabled){
          var lv = TYP.indexOf(auf.typ); if(lv > 0){ var A = MS_TASK.erzeuge(TASK.id, { level: lv, seed: auf.x * 1000 + auf.y, anzeige: false }); MS_TASK.melde(A, parseInt(String(inp.value).trim(), 10) === auf.ergebnis); }
        }
      } catch(e){}
      return r;
    };
  }
  // ---------- Vorgabe: eine einzelne Aufgabe oben auf der Seite ----------
  var v = MS_TASK.vorgabe();
  if(v && v.type === TASK.id){
    var A = MS_TASK.erzeuge(TASK.id), box = document.createElement("section");
    box.id = "eeWdh"; box.setAttribute("style", "max-width:560px;margin:12px auto;padding:14px 16px;border:2px solid #f59e0b;border-radius:16px;background:#fffbeb;color:#1a2233;font:18px system-ui,sans-serif;text-align:center;position:relative;z-index:5");
    function zeichnen(){
      box.innerHTML = '<h2 style="margin:0 0 8px;color:#7c2d12;font-size:20px"></h2><p style="font-size:30px;font-weight:800;margin:6px 0" dir="ltr"></p>' +
        '<p><input id="eeWdhIn" inputmode="numeric" autocomplete="off" style="font:24px system-ui;width:6em;padding:6px 10px;border:2px solid #b0b0b8;border-radius:10px;text-align:center"> ' +
        '<button type="button" id="eeWdhPr" style="font:700 18px system-ui;padding:8px 16px;border-radius:12px;border:0;background:#1565c0;color:#fff;cursor:pointer"></button></p>' +
        '<p id="eeWdhM" style="font-weight:700;min-height:1.3em"></p><p><button type="button" id="eeWdhZu" style="font:700 16px system-ui;padding:7px 14px;border-radius:12px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;cursor:pointer"></button></p>';
      box.querySelector("h2").textContent = T("h"); box.querySelector("p").textContent = A.x + SYM[A.typ] + A.y + " = ?";
      box.querySelector("#eeWdhPr").textContent = T("pr"); box.querySelector("#eeWdhZu").textContent = T("zu");
      box.querySelector("#eeWdhPr").addEventListener("click", pruefen);
      box.querySelector("#eeWdhIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefen(); } });
      box.querySelector("#eeWdhZu").addEventListener("click", function(){ box.remove(); });
    }
    var versuch = 0;
    function pruefen(){
      var e = box.querySelector("#eeWdhIn").value, C = TASK.check(A, e), m = box.querySelector("#eeWdhM"); if(C.ungueltig || A.__t.gemeldet) return;
      versuch++;
      if(!C.ok && versuch < 2){ m.style.color = "#b91c1c"; m.textContent = typeof msNochmal === "function" ? "" : T("no", { l: "?" }); if(typeof msNochmal === "function") msNochmal(m); return; }
      MS_TASK.melde(A, C.ok, { tries: versuch });
      m.style.color = C.ok ? "#15803d" : "#b91c1c"; m.textContent = C.ok ? T("ok") : T("no", { l: A.ergebnis });
      box.querySelector("#eeWdhIn").disabled = true; box.querySelector("#eeWdhPr").disabled = true;
      if(C.ok && window.vbJubel) try { vbJubel(); } catch(x){}
    }
    zeichnen();
    var ziel = document.querySelector("main") || document.body; ziel.insertBefore(box, ziel.firstChild);
    setTimeout(function(){ var i = box.querySelector("#eeWdhIn"); if(i) i.focus(); }, 300);
  }
})();
