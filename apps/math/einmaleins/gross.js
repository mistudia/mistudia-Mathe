// ============================================================
// einmaleins/gross.js – dieselbe Diplom-Ansicht für das Große Einmaleins (/einmaleins/?gross=1).
//   Malnehmen: Reihen 11–20 mal 2–10 (45 zufällige Aufgaben, 10 Minuten, 20 s je Aufgabe)
//   Geteilt:   dieselben Aufgaben rückwärts
//   Profi:     11–20 mal 11–20 (45 von 55 Aufgaben, 15 Minuten, 30 s je Aufgabe)
// Plus/Minus (seit 09.12.2026): Zahlenraum bis 1000 mit Übertrag, 45 Aufgaben, 12 Minuten, 20 s je Aufgabe. Mit &embed=1 läuft die Seite als Einbettung in
// /grosses-einmaleins/ (ohne Logo, Haus-Knopf, Zoomleiste, Napier, Bildergalerie; meldet ihre Höhe).
// ============================================================
(function(){
  if(!/[?&]gross=1\b/.test(location.search)) return;
  var EMBED = /[?&]embed=1\b/.test(location.search);
  window.MS_GROSS = true; if(EMBED) window.MS_EMBED = true;
  var GT = {
    de: { plusA: "Löse 45 schwere Plusaufgaben mit Übertrag im Zahlenraum bis 1000 fehlerfrei in 12 Minuten, um dein Diplom zu bekommen!", minusA: "Löse 45 schwere Minusaufgaben mit Übertrag im Zahlenraum bis 1000 fehlerfrei in 12 Minuten, um dein Diplom zu bekommen!", nPlus: "Plus-Diplom (bis 1000) teilgenommen hat.", nMinus: "Minus-Diplom (bis 1000) teilgenommen hat.", titel: "Großes Einmaleins – Diplom", profi: "Profi", mal: "Löse 45 Aufgaben aus den Reihen 11 bis 20 (mal 2 bis 10) fehlerfrei in 10 Minuten, um dein Diplom zu bekommen!", geteilt: "Löse 45 Geteiltaufgaben aus den Reihen 11 bis 20 fehlerfrei in 10 Minuten, um dein Diplom zu bekommen!", profiA: "Profi: Löse 45 Aufgaben von 11 · 11 bis 20 · 20 fehlerfrei in 15 Minuten, um dein Diplom zu bekommen!", nMal: "Diplom zum großen Einmaleins teilgenommen hat.", nGet: "Geteilt-Diplom zum großen Einmaleins teilgenommen hat.", nProfi: "Profi-Diplom zum großen Einmaleins teilgenommen hat." },
    en: { plusA: "Solve 45 hard addition tasks with carrying up to 1000 without mistakes in 12 minutes to earn your diploma!", minusA: "Solve 45 hard subtraction tasks with borrowing up to 1000 without mistakes in 12 minutes to earn your diploma!", nPlus: "Addition Diploma (up to 1000).", nMinus: "Subtraction Diploma (up to 1000).", titel: "Big Times Tables – Diploma", profi: "Pro", mal: "Solve 45 tasks from the tables 11 to 20 (times 2 to 10) without mistakes in 10 minutes to earn your diploma!", geteilt: "Solve 45 division tasks from the tables 11 to 20 without mistakes in 10 minutes to earn your diploma!", profiA: "Pro: solve 45 tasks from 11 · 11 to 20 · 20 without mistakes in 15 minutes to earn your diploma!", nMal: "Big Times Tables Diploma.", nGet: "Big Division Diploma.", nProfi: "Big Times Tables Pro Diploma." },
    es: { plusA: "¡Resuelve 45 sumas difíciles con llevada hasta 1000 sin errores en 12 minutos para obtener tu diploma!", minusA: "¡Resuelve 45 restas difíciles con préstamo hasta 1000 sin errores en 12 minutos para obtener tu diploma!", nPlus: "Diploma de Suma (hasta 1000).", nMinus: "Diploma de Resta (hasta 1000).", titel: "Tablas grandes – Diploma", profi: "Experto", mal: "¡Resuelve 45 tareas de las tablas del 11 al 20 (por 2 a 10) sin errores en 10 minutos para obtener tu diploma!", geteilt: "¡Resuelve 45 divisiones de las tablas del 11 al 20 sin errores en 10 minutos para obtener tu diploma!", profiA: "Experto: ¡resuelve 45 tareas de 11 · 11 a 20 · 20 sin errores en 15 minutos para obtener tu diploma!", nMal: "Diploma de las Tablas Grandes.", nGet: "Diploma de División de las Tablas Grandes.", nProfi: "Diploma Experto de las Tablas Grandes." },
    zh: { plusA: "请在12分钟内正确解答45道1000以内的进位加法难题，即可获得证书！", minusA: "请在12分钟内正确解答45道1000以内的退位减法难题，即可获得证书！", nPlus: "加法证书（1000以内）。", nMinus: "减法证书（1000以内）。", titel: "大乘法表证书", profi: "高手", mal: "请在10分钟内正确解答11到20乘法表（乘2到10）中的45道题目，即可获得证书！", geteilt: "请在10分钟内正确解答11到20的45道除法题目，即可获得证书！", profiA: "高手：请在15分钟内正确解答从11 · 11到20 · 20的45道题目，即可获得证书！", nMal: "大乘法表证书。", nGet: "大除法表证书。", nProfi: "大乘法表高手证书。" },
    fr: { plusA: "Résous sans erreur 45 additions difficiles avec retenue jusqu’à 1000 en 12 minutes pour obtenir ton diplôme !", minusA: "Résous sans erreur 45 soustractions difficiles avec retenue jusqu’à 1000 en 12 minutes pour obtenir ton diplôme !", nPlus: "diplôme d’addition (jusqu’à 1000).", nMinus: "diplôme de soustraction (jusqu’à 1000).", titel: "Grandes tables – Diplôme", profi: "Expert", mal: "Résous sans erreur 45 calculs des tables de 11 à 20 (fois 2 à 10) en 10 minutes pour obtenir ton diplôme !", geteilt: "Résous sans erreur 45 divisions des tables de 11 à 20 en 10 minutes pour obtenir ton diplôme !", profiA: "Expert : résous sans erreur 45 calculs de 11 · 11 à 20 · 20 en 15 minutes pour obtenir ton diplôme !", nMal: "diplôme des grandes tables de multiplication.", nGet: "diplôme de division des grandes tables.", nProfi: "diplôme expert des grandes tables." },
    ru: { plusA: "Реши без ошибок 45 трудных примеров на сложение с переходом в пределах 1000 за 12 минут и получи диплом!", minusA: "Реши без ошибок 45 трудных примеров на вычитание с переходом в пределах 1000 за 12 минут и получи диплом!", nPlus: "диплом по сложению (до 1000).", nMinus: "диплом по вычитанию (до 1000).", titel: "Большая таблица умножения – диплом", profi: "Профи", mal: "Реши без ошибок 45 примеров из рядов от 11 до 20 (умножить на 2–10) за 10 минут и получи диплом!", geteilt: "Реши без ошибок 45 примеров на деление из рядов от 11 до 20 за 10 минут и получи диплом!", profiA: "Профи: реши без ошибок 45 примеров от 11 · 11 до 20 · 20 за 15 минут и получи диплом!", nMal: "диплом по большой таблице умножения.", nGet: "диплом по делению (большая таблица).", nProfi: "диплом профи по большой таблице умножения." },
    ar: { plusA: "حلّ 45 مسألة جمع صعبة مع الحمل حتى 1000 دون أخطاء خلال 12 دقيقة لتحصل على شهادتك!", minusA: "حلّ 45 مسألة طرح صعبة مع الاستلاف حتى 1000 دون أخطاء خلال 12 دقيقة لتحصل على شهادتك!", nPlus: "شهادة الجمع (حتى 1000).", nMinus: "شهادة الطرح (حتى 1000).", titel: "جدول الضرب الكبير – شهادة", profi: "محترف", mal: "حلّ 45 مسألة من جداول 11 إلى 20 (في 2 إلى 10) دون أخطاء خلال 10 دقائق لتحصل على شهادتك!", geteilt: "حلّ 45 مسألة قسمة من جداول 11 إلى 20 دون أخطاء خلال 10 دقائق لتحصل على شهادتك!", profiA: "محترف: حلّ 45 مسألة من 11 · 11 إلى 20 · 20 دون أخطاء خلال 15 دقيقة لتحصل على شهادتك!", nMal: "شهادة جدول الضرب الكبير.", nGet: "شهادة القسمة لجدول الضرب الكبير.", nProfi: "شهادة المحترف لجدول الضرب الكبير." },
    ja: { plusA: "1000 までのくり上がりのあるむずかしいたし算 45 問を、12 分以内にまちがえずに解いて賞状をもらおう！", minusA: "1000 までのくり下がりのあるむずかしいひき算 45 問を、12 分以内にまちがえずに解いて賞状をもらおう！", nPlus: "たし算（1000 まで）の賞状に合格しました。", nMinus: "ひき算（1000 まで）の賞状に合格しました。", titel: "大きなかけ算の賞状", profi: "プロ", mal: "11〜20 の段（× 2〜10）から 45 問を、10 分以内にまちがえずに解いて賞状をもらおう！", geteilt: "11〜20 の段のわり算 45 問を、10 分以内にまちがえずに解いて賞状をもらおう！", profiA: "プロ：11 · 11 から 20 · 20 までの 45 問を、15 分以内にまちがえずに解いて賞状をもらおう！", nMal: "大きなかけ算の賞状に合格しました。", nGet: "大きなわり算の賞状に合格しました。", nProfi: "大きなかけ算プロの賞状に合格しました。" },
    pt: { plusA: "Resolve 45 adições difíceis com transporte até 1000 sem erros em 12 minutos para ganhares o diploma!", minusA: "Resolve 45 subtrações difíceis com empréstimo até 1000 sem erros em 12 minutos para ganhares o diploma!", nPlus: "diploma de adição (até 1000).", nMinus: "diploma de subtração (até 1000).", titel: "Tabuada grande – Diploma", profi: "Profissional", mal: "Resolve 45 contas das tabuadas de 11 a 20 (vezes 2 a 10) sem erros em 10 minutos para ganhares o diploma!", geteilt: "Resolve 45 divisões das tabuadas de 11 a 20 sem erros em 10 minutos para ganhares o diploma!", profiA: "Profissional: resolve 45 contas de 11 · 11 a 20 · 20 sem erros em 15 minutos para ganhares o diploma!", nMal: "diploma da tabuada grande.", nGet: "diploma de divisão da tabuada grande.", nProfi: "diploma profissional da tabuada grande." },
    it: { plusA: "Risolvi senza errori 45 addizioni difficili con riporto fino a 1000 in 12 minuti per ottenere il tuo diploma!", minusA: "Risolvi senza errori 45 sottrazioni difficili con prestito fino a 1000 in 12 minuti per ottenere il tuo diploma!", nPlus: "Diploma di addizione (fino a 1000).", nMinus: "Diploma di sottrazione (fino a 1000).", titel: "Tabelline grandi – Diploma", profi: "Pro", mal: "Risolvi senza errori 45 esercizi delle tabelline dall’11 al 20 (per 2 fino a 10) in 10 minuti per ottenere il tuo diploma!", geteilt: "Risolvi senza errori 45 divisioni delle tabelline dall’11 al 20 in 10 minuti per ottenere il tuo diploma!", profiA: "Esperto: risolvi senza errori 45 esercizi da 11 · 11 a 20 · 20 in 15 minuti per ottenere il tuo diploma!", nMal: "Diploma delle tabelline grandi.", nGet: "Diploma di divisione delle tabelline grandi.", nProfi: "Diploma esperto delle tabelline grandi." }
  };
  function G(){ return GT[aktivSprache] || GT.de; }
  // Aufgaben
  var bauen = false, origMische = mische, origNeu = neueAufgaben;
  function grossAufgaben(){
    var L = [];
    if(aktivModus === "profi"){ for(var a = 11; a <= 20; a++) for(var b = a; b <= 20; b++) L.push(Math.random() < 0.5 ? { typ: "mal", x: a, y: b, ergebnis: a * b } : { typ: "mal", x: b, y: a, ergebnis: a * b }); }
    else for(var r = 11; r <= 20; r++) for(var f = 2; f <= 10; f++){
      if(aktivModus === "geteilt") L.push(Math.random() < 0.5 ? { typ: "geteilt", x: r * f, y: r, ergebnis: f } : { typ: "geteilt", x: r * f, y: f, ergebnis: r });
      else L.push(Math.random() < 0.5 ? { typ: "mal", x: r, y: f, ergebnis: r * f } : { typ: "mal", x: f, y: r, ergebnis: r * f });
    }
    return origMische(L).slice(0, 45);
  }
  mische = function(arr){ if(bauen){ bauen = false; return grossAufgaben(); } return origMische(arr); };
  // 09.12.2026 (Wunsch Markus): Plus und Minus auch beim großen Einmaleins – wie beim kleinen, aber im Zahlenraum bis 1000
  //   Plus: dreistellig + zwei- oder dreistellig, Summe ≤ 1000, mit Übertrag bei den Einern oder Zehnern
  //   Minus: dreistellig − zwei- oder dreistellig, mit Übertrag (Entbündeln) bei den Einern oder Zehnern
  erzeugePlusAufgaben = function(n){
    var L = [], seen = {}, v = 0;
    while(L.length < n && v++ < 20000){
      var a = 100 + Math.floor(Math.random() * 800), b = 15 + Math.floor(Math.random() * Math.min(585, 1000 - a - 14));
      if(a + b > 1000 || ((a % 10) + (b % 10) < 10 && (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) < 10)) continue;
      var k = Math.min(a, b) + "_" + Math.max(a, b); if(seen[k]) continue; seen[k] = 1;
      L.push({ typ: "plus", x: a, y: b, ergebnis: a + b });
    }
    return L;
  };
  erzeugeMinusAufgaben = function(n){
    var L = [], seen = {}, v = 0;
    while(L.length < n && v++ < 20000){
      var m = 120 + Math.floor(Math.random() * 880), s = 15 + Math.floor(Math.random() * (m - 30));
      if(s >= m || ((m % 10) >= (s % 10) && (Math.floor(m / 10) % 10) >= (Math.floor(s / 10) % 10))) continue;
      var k = m + "_" + s; if(seen[k]) continue; seen[k] = 1;
      L.push({ typ: "minus", x: m, y: s, ergebnis: m - s });
    }
    return L;
  };
  neueAufgaben = function(){
    GESAMTZEIT_NORMAL = aktivModus === "profi" ? 15 * 60 : 10 * 60;
    FRAGENZEIT_NORMAL = aktivModus === "profi" ? 30 : 20;
    bauen = aktivModus !== "plus" && aktivModus !== "minus";
    origNeu();
    bauen = false;
    // Plus/Minus bis 1000: 12 Minuten, 20 s je Aufgabe (die Werte des kleinen Einmaleins sind feste Konstanten)
    if(aktivModus === "plus" || aktivModus === "minus"){ GESAMTZEIT = 12 * 60; FRAGENZEIT = 20; timerSekunden = GESAMTZEIT; try { aktualisiereTimerAnzeige(); } catch(e){} }
  };
  // Texte
  aktuelleAnleitung = function(){ return aktivModus === "profi" ? G().profiA : aktivModus === "geteilt" ? G().geteilt : aktivModus === "plus" ? G().plusA : aktivModus === "minus" ? G().minusA : G().mal; };
  aktuellerDiplomText2Nach = function(){ return aktivModus === "profi" ? G().nProfi : aktivModus === "geteilt" ? G().nGet : aktivModus === "plus" ? G().nPlus : aktivModus === "minus" ? G().nMinus : G().nMal; };
  var origSprache = sprache;
  sprache = function(s){ origSprache(s); document.getElementById("titel").textContent = G().titel; var pl = document.getElementById("modusProfiLabel"); if(pl) pl.textContent = G().profi; document.title = "miStudia – " + G().titel; };
  var origDiplom = zeigeDiplom;
  zeigeDiplom = function(){ origDiplom(); document.getElementById("badgeReihen").textContent = aktivModus === "plus" || aktivModus === "minus" ? "1–1000" : "11–20"; };
  // Modus-Knöpfe: Profi dazu (Plus/Minus seit 09.12.2026 wieder da, bis 1000)
  var origModus = modus;
  modus = function(m){
    if(m !== "profi") return origModus(m);
    aktivModus = "profi";
    document.querySelectorAll(".modus-btn").forEach(function(b){ b.classList.remove("active"); });
    document.getElementById("btnModusProfi").classList.add("active");
    var t = texte[aktivSprache];
    document.getElementById("anleitung").textContent = aktuelleAnleitung(t);
    document.getElementById("badgeReihenLabel").textContent = aktuellesBereichLabel(t);
    document.getElementById("diplomText2").innerHTML = t.diplomText2Vor + "<br><span class=\"marke\">" + t.diplomText2Marke + "</span> " + aktuellerDiplomText2Nach(t);
    neueAufgaben();
  };
  var css = document.createElement("style");
  css.textContent = "" + (EMBED ? "html,body{background:transparent!important}header img,#logo,.logo,#titel,footer,#napier,.msbb,.msa-knopf,.ms-home-btn,.ms-zl{display:none!important}body{padding-top:0!important;margin-top:0!important}" : "");
  document.head.appendChild(css);
  function start(){
    var mal = document.getElementById("btnModusMal");
    if(mal && !document.getElementById("btnModusProfi")){
      var b = document.createElement("button"); b.id = "btnModusProfi"; b.className = "modus-btn"; b.type = "button";
      b.innerHTML = '<span class="modus-symbol">★</span> <span id="modusProfiLabel"></span>'; b.addEventListener("click", function(){ modus("profi"); });
      var g = document.getElementById("btnModusGeteilt"); (g || mal).insertAdjacentElement("afterend", b);
    }
    sprache(aktivSprache);
    modus(aktivModus);
    if(EMBED && window.parent !== window){
      var last = 0;
      function melde(){ var h = Math.ceil(document.documentElement.scrollHeight); if(Math.abs(h - last) > 2){ last = h; try { window.parent.postMessage({ msEmbedH: h }, location.origin); } catch(x){} } }
      if(window.ResizeObserver) new ResizeObserver(melde).observe(document.body);
      setInterval(melde, 800); melde();
    }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
