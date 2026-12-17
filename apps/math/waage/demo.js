// ============================================================
// waage/demo.js – 17.12.2026 (Wunsch Markus): „▶ Beispiel ansehen“ – die Waage rechnet ein Beispiel Schritt für Schritt vor.
// Eine Gleichung (index.html): 2x + 3 = x + 5 → −x → dreimal −1 → x = 2.
// Zwei Gleichungen (system.html): x + y = 5, x − y = 1 → I + II → ÷2 → x einsetzen → −1, −1, −1 → ·(−1) → y = 2.
// Drei Gleichungen (system.html): x + y + z = 6, y + z = 5, z = 3 → z in II einsetzen → y = 2 → z und y in I einsetzen → x = 1.
// Jeder Schritt: Erklärung oben im Bild, der passende Knopf leuchtet kurz auf und wird dann „gedrückt“ (echter Klick – Zwischenschritte,
// Rückgängig usw. funktionieren danach wie immer). „Stopp“ beendet die Vorführung, danach kann man selbst weiterrechnen.
// ============================================================
(function(){
  "use strict";
  var TX = {
    de: { b1: "▶ Beispiel ansehen", b2: "▶ Beispiel: 2 Gleichungen", b3: "▶ Beispiel: 3 Gleichungen", stopp: "■ Stopp", fertig: "Fertig! Jetzt bist du dran – rechne eine eigene Aufgabe.", fehlt: "Das Beispiel konnte nicht weiterlaufen.",
      e0: "Die Waage ist im Gleichgewicht: 2x + 3 = x + 5.", e1: "Ziel: x allein auf einer Seite. Zuerst nehmen wir auf beiden Seiten ein x weg.", e2: "Jetzt auf beiden Seiten 1 wegnehmen …", e3: "… noch einmal …", e4: "… und ein drittes Mal.", e5: "Fertig: x = 2. Mit „Probe“ kannst du nachrechnen: 2 · 2 + 3 = 7 und 2 + 5 = 7.",
      s0: "Zwei Waagen: I: x + y = 5 und II: x − y = 1.", s1: "Additionsverfahren: Wir legen Waage II auf Waage I (I + II). +y und −y heben sich auf.", s2: "In I steht 2x = 6. Beide Seiten halbieren (÷ 2).", s3: "x = 3. Jetzt setzen wir x = 3 in II ein.", s4: "In II: 3 − y = 1. Auf beiden Seiten 1 wegnehmen – dreimal.", s5: "−y = −2. Mit ·(−1) wird daraus y = 2.", s6: "Fertig: x = 3 und y = 2.",
      d0: "Drei Waagen: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "z = 3 ist schon bekannt. Wir setzen z in II ein.", d2: "II: y + 3 = 5. Auf beiden Seiten 1 wegnehmen – dreimal.", d3: "y = 2. Jetzt z = 3 in I einsetzen …", d4: "… und y = 2 in I einsetzen.", d5: "I: x + 5 = 6. Fünfmal 1 wegnehmen.", d6: "Fertig: x = 1, y = 2, z = 3." },
    en: { b1: "▶ Watch an example", b2: "▶ Example: 2 equations", b3: "▶ Example: 3 equations", stopp: "■ Stop", fertig: "Done! Now it's your turn – solve your own equation.", fehlt: "The example could not continue.",
      e0: "The balance is level: 2x + 3 = x + 5.", e1: "Goal: x alone on one side. First take one x away from both sides.", e2: "Now take 1 away from both sides …", e3: "… once more …", e4: "… and a third time.", e5: "Done: x = 2. Use “Check” to verify: 2 · 2 + 3 = 7 and 2 + 5 = 7.",
      s0: "Two balances: I: x + y = 5 and II: x − y = 1.", s1: "Elimination: we put balance II onto balance I (I + II). +y and −y cancel out.", s2: "I now says 2x = 6. Halve both sides (÷ 2).", s3: "x = 3. Now substitute x = 3 into II.", s4: "In II: 3 − y = 1. Take 1 away from both sides – three times.", s5: "−y = −2. ·(−1) turns it into y = 2.", s6: "Done: x = 3 and y = 2.",
      d0: "Three balances: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "We already know z = 3. Substitute z into II.", d2: "II: y + 3 = 5. Take 1 away from both sides – three times.", d3: "y = 2. Now substitute z = 3 into I …", d4: "… and y = 2 into I.", d5: "I: x + 5 = 6. Take 1 away five times.", d6: "Done: x = 1, y = 2, z = 3." },
    es: { b1: "▶ Ver un ejemplo", b2: "▶ Ejemplo: 2 ecuaciones", b3: "▶ Ejemplo: 3 ecuaciones", stopp: "■ Parar", fertig: "¡Listo! Ahora te toca a ti: resuelve tu propia ecuación.", fehlt: "El ejemplo no pudo continuar.",
      e0: "La balanza está equilibrada: 2x + 3 = x + 5.", e1: "Objetivo: x sola en un lado. Primero quitamos una x de cada lado.", e2: "Ahora quitamos 1 de cada lado …", e3: "… otra vez …", e4: "… y una tercera vez.", e5: "Listo: x = 2. Con «Comprobar» lo verificas: 2 · 2 + 3 = 7 y 2 + 5 = 7.",
      s0: "Dos balanzas: I: x + y = 5 y II: x − y = 1.", s1: "Reducción: ponemos la balanza II sobre la I (I + II). +y y −y se anulan.", s2: "En I queda 2x = 6. Dividimos ambos lados entre 2.", s3: "x = 3. Ahora sustituimos x = 3 en II.", s4: "En II: 3 − y = 1. Quitamos 1 de cada lado, tres veces.", s5: "−y = −2. Con ·(−1) queda y = 2.", s6: "Listo: x = 3 e y = 2.",
      d0: "Tres balanzas: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "Ya sabemos z = 3. Lo sustituimos en II.", d2: "II: y + 3 = 5. Quitamos 1 de cada lado, tres veces.", d3: "y = 2. Ahora sustituimos z = 3 en I …", d4: "… e y = 2 en I.", d5: "I: x + 5 = 6. Quitamos 1 cinco veces.", d6: "Listo: x = 1, y = 2, z = 3." },
    zh: { b1: "▶ 看一个例子", b2: "▶ 例子：两个方程", b3: "▶ 例子：三个方程", stopp: "■ 停止", fertig: "完成！现在轮到你了——自己解一道题吧。", fehlt: "例子无法继续。",
      e0: "天平平衡：2x + 3 = x + 5。", e1: "目标：让 x 单独在一边。先在两边各拿走一个 x。", e2: "现在在两边各拿走 1……", e3: "……再拿一次……", e4: "……第三次。", e5: "完成：x = 2。用“验算”检查：2 · 2 + 3 = 7，2 + 5 = 7。",
      s0: "两个天平：I：x + y = 5，II：x − y = 1。", s1: "加减消元：把天平 II 加到天平 I 上（I + II），+y 和 −y 抵消。", s2: "I 变成 2x = 6。两边同时除以 2。", s3: "x = 3。现在把 x = 3 代入 II。", s4: "II：3 − y = 1。两边各拿走 1——三次。", s5: "−y = −2。乘以 (−1) 得 y = 2。", s6: "完成：x = 3，y = 2。",
      d0: "三个天平：I：x + y + z = 6，II：y + z = 5，III：z = 3。", d1: "已知 z = 3，把 z 代入 II。", d2: "II：y + 3 = 5。两边各拿走 1——三次。", d3: "y = 2。现在把 z = 3 代入 I……", d4: "……再把 y = 2 代入 I。", d5: "I：x + 5 = 6。拿走 1 五次。", d6: "完成：x = 1，y = 2，z = 3。" },
    fr: { b1: "▶ Voir un exemple", b2: "▶ Exemple : 2 équations", b3: "▶ Exemple : 3 équations", stopp: "■ Arrêter", fertig: "Terminé ! À toi maintenant – résous ta propre équation.", fehlt: "L’exemple n’a pas pu continuer.",
      e0: "La balance est en équilibre : 2x + 3 = x + 5.", e1: "But : x seul d’un côté. D’abord, on enlève un x de chaque côté.", e2: "Maintenant on enlève 1 de chaque côté …", e3: "… encore une fois …", e4: "… et une troisième fois.", e5: "Terminé : x = 2. Avec « Vérifier » : 2 · 2 + 3 = 7 et 2 + 5 = 7.",
      s0: "Deux balances : I : x + y = 5 et II : x − y = 1.", s1: "Combinaison : on ajoute la balance II à la balance I (I + II). +y et −y s’annulent.", s2: "I devient 2x = 6. On divise les deux côtés par 2.", s3: "x = 3. On remplace x par 3 dans II.", s4: "Dans II : 3 − y = 1. On enlève 1 de chaque côté – trois fois.", s5: "−y = −2. Avec ·(−1), on obtient y = 2.", s6: "Terminé : x = 3 et y = 2.",
      d0: "Trois balances : I : x + y + z = 6, II : y + z = 5, III : z = 3.", d1: "On connaît déjà z = 3. On le remplace dans II.", d2: "II : y + 3 = 5. On enlève 1 de chaque côté – trois fois.", d3: "y = 2. On remplace z = 3 dans I …", d4: "… puis y = 2 dans I.", d5: "I : x + 5 = 6. On enlève 1 cinq fois.", d6: "Terminé : x = 1, y = 2, z = 3." },
    ru: { b1: "▶ Посмотреть пример", b2: "▶ Пример: 2 уравнения", b3: "▶ Пример: 3 уравнения", stopp: "■ Стоп", fertig: "Готово! Теперь твоя очередь – реши своё уравнение.", fehlt: "Пример не смог продолжиться.",
      e0: "Весы в равновесии: 2x + 3 = x + 5.", e1: "Цель: x один на одной стороне. Сначала убираем по одному x с обеих сторон.", e2: "Теперь убираем по 1 с обеих сторон …", e3: "… ещё раз …", e4: "… и в третий раз.", e5: "Готово: x = 2. «Проверка»: 2 · 2 + 3 = 7 и 2 + 5 = 7.",
      s0: "Двое весов: I: x + y = 5 и II: x − y = 1.", s1: "Сложение: кладём весы II на весы I (I + II). +y и −y взаимно уничтожаются.", s2: "В I: 2x = 6. Делим обе стороны на 2.", s3: "x = 3. Подставляем x = 3 во II.", s4: "Во II: 3 − y = 1. Убираем по 1 с обеих сторон – три раза.", s5: "−y = −2. Умножаем на (−1): y = 2.", s6: "Готово: x = 3 и y = 2.",
      d0: "Трое весов: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "z = 3 уже известно. Подставляем z во II.", d2: "II: y + 3 = 5. Убираем по 1 – три раза.", d3: "y = 2. Теперь подставляем z = 3 в I …", d4: "… и y = 2 в I.", d5: "I: x + 5 = 6. Убираем 1 пять раз.", d6: "Готово: x = 1, y = 2, z = 3." },
    ar: { b1: "▶ شاهد مثالًا", b2: "▶ مثال: معادلتان", b3: "▶ مثال: 3 معادلات", stopp: "■ إيقاف", fertig: "انتهى! الآن دورك – حل معادلة خاصة بك.", fehlt: "تعذّر متابعة المثال.",
      e0: "الميزان متوازن: 2x + 3 = x + 5.", e1: "الهدف: x وحدها في جهة. أولًا نزيل x واحدة من الجهتين.", e2: "الآن نزيل 1 من الجهتين …", e3: "… مرة أخرى …", e4: "… ومرة ثالثة.", e5: "انتهى: x = 2. تحقق بـ«التحقق»: 2 · 2 + 3 = 7 و 2 + 5 = 7.",
      s0: "ميزانان: I: x + y = 5 و II: x − y = 1.", s1: "طريقة الجمع: نضيف الميزان II إلى الميزان I (I + II). يلغي +y و−y بعضهما.", s2: "في I: 2x = 6. نقسم الجهتين على 2.", s3: "x = 3. الآن نعوّض x = 3 في II.", s4: "في II: 3 − y = 1. نزيل 1 من الجهتين – ثلاث مرات.", s5: "−y = −2. بالضرب في (−1) نحصل على y = 2.", s6: "انتهى: x = 3 و y = 2.",
      d0: "ثلاثة موازين: I: x + y + z = 6، II: y + z = 5، III: z = 3.", d1: "نعرف z = 3. نعوّضها في II.", d2: "II: y + 3 = 5. نزيل 1 من الجهتين – ثلاث مرات.", d3: "y = 2. الآن نعوّض z = 3 في I …", d4: "… ثم y = 2 في I.", d5: "I: x + 5 = 6. نزيل 1 خمس مرات.", d6: "انتهى: x = 1، y = 2، z = 3." },
    ja: { b1: "▶ 例を見る", b2: "▶ 例：2 つの式", b3: "▶ 例：3 つの式", stopp: "■ 止める", fertig: "完成！今度はあなたの番です。自分の式を解いてみよう。", fehlt: "例を続けられませんでした。",
      e0: "てんびんはつり合っています：2x + 3 = x + 5。", e1: "目標：x を片方だけにする。まず両側から x を 1 つ取ります。", e2: "次に両側から 1 を取ります……", e3: "……もう一度……", e4: "……3 回目。", e5: "完成：x = 2。「検算」で確かめよう：2 · 2 + 3 = 7、2 + 5 = 7。",
      s0: "てんびんが 2 つ：I：x + y = 5、II：x − y = 1。", s1: "加減法：てんびん II を I に足します（I + II）。+y と −y が消えます。", s2: "I は 2x = 6。両側を 2 でわります。", s3: "x = 3。x = 3 を II に代入します。", s4: "II：3 − y = 1。両側から 1 を 3 回取ります。", s5: "−y = −2。·(−1) で y = 2。", s6: "完成：x = 3、y = 2。",
      d0: "てんびんが 3 つ：I：x + y + z = 6、II：y + z = 5、III：z = 3。", d1: "z = 3 はもうわかっています。z を II に代入します。", d2: "II：y + 3 = 5。両側から 1 を 3 回取ります。", d3: "y = 2。次に z = 3 を I に代入……", d4: "……y = 2 も I に代入。", d5: "I：x + 5 = 6。1 を 5 回取ります。", d6: "完成：x = 1、y = 2、z = 3。" },
    pt: { b1: "▶ Ver um exemplo", b2: "▶ Exemplo: 2 equações", b3: "▶ Exemplo: 3 equações", stopp: "■ Parar", fertig: "Pronto! Agora é a sua vez – resolva uma equação sua.", fehlt: "O exemplo não pôde continuar.",
      e0: "A balança está equilibrada: 2x + 3 = x + 5.", e1: "Objetivo: x sozinho de um lado. Primeiro tiramos um x dos dois lados.", e2: "Agora tiramos 1 dos dois lados …", e3: "… mais uma vez …", e4: "… e uma terceira vez.", e5: "Pronto: x = 2. Confira com «Prova»: 2 · 2 + 3 = 7 e 2 + 5 = 7.",
      s0: "Duas balanças: I: x + y = 5 e II: x − y = 1.", s1: "Adição: colocamos a balança II sobre a I (I + II). +y e −y se anulam.", s2: "Em I fica 2x = 6. Dividimos os dois lados por 2.", s3: "x = 3. Agora substituímos x = 3 em II.", s4: "Em II: 3 − y = 1. Tiramos 1 dos dois lados – três vezes.", s5: "−y = −2. Com ·(−1) fica y = 2.", s6: "Pronto: x = 3 e y = 2.",
      d0: "Três balanças: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "Já sabemos z = 3. Substituímos z em II.", d2: "II: y + 3 = 5. Tiramos 1 dos dois lados – três vezes.", d3: "y = 2. Agora substituímos z = 3 em I …", d4: "… e y = 2 em I.", d5: "I: x + 5 = 6. Tiramos 1 cinco vezes.", d6: "Pronto: x = 1, y = 2, z = 3." },
    it: { b1: "▶ Guarda un esempio", b2: "▶ Esempio: 2 equazioni", b3: "▶ Esempio: 3 equazioni", stopp: "■ Stop", fertig: "Fatto! Ora tocca a te – risolvi un’equazione tua.", fehlt: "L’esempio non è potuto continuare.",
      e0: "La bilancia è in equilibrio: 2x + 3 = x + 5.", e1: "Obiettivo: x da sola su un lato. Prima togliamo una x da entrambi i lati.", e2: "Ora togliamo 1 da entrambi i lati …", e3: "… ancora una volta …", e4: "… e una terza volta.", e5: "Fatto: x = 2. Con «Verifica» controlli: 2 · 2 + 3 = 7 e 2 + 5 = 7.",
      s0: "Due bilance: I: x + y = 5 e II: x − y = 1.", s1: "Riduzione: mettiamo la bilancia II sulla I (I + II). +y e −y si annullano.", s2: "In I resta 2x = 6. Dividiamo entrambi i lati per 2.", s3: "x = 3. Ora sostituiamo x = 3 in II.", s4: "In II: 3 − y = 1. Togliamo 1 da entrambi i lati – tre volte.", s5: "−y = −2. Con ·(−1) diventa y = 2.", s6: "Fatto: x = 3 e y = 2.",
      d0: "Tre bilance: I: x + y + z = 6, II: y + z = 5, III: z = 3.", d1: "Sappiamo già z = 3. Lo sostituiamo in II.", d2: "II: y + 3 = 5. Togliamo 1 da entrambi i lati – tre volte.", d3: "y = 2. Ora sostituiamo z = 3 in I …", d4: "… e y = 2 in I.", d5: "I: x + 5 = 6. Togliamo 1 cinque volte.", d6: "Fatto: x = 1, y = 2, z = 3." }
  };
  function L(){ var l = "de"; try { l = window.MS_CORE ? MS_CORE.sprache(TX) : (localStorage.getItem("msMathLang") || "de"); } catch(e){} return TX[l] ? l : "de"; }
  function t(k){ var l = L(); return (TX[l] && TX[l][k]) || TX.de[k] || k; }
  var css = document.createElement("style");
  css.textContent =
    ".wd-knopf{font:700 15px system-ui,sans-serif;padding:9px 15px;border-radius:12px;border:2px solid #0d9488;background:#f0fdfa;color:#115e59;cursor:pointer}.wd-knopf:hover{background:#ccfbf1}" +
    ".wd-box{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147482950;width:min(640px,calc(100vw - 24px));background:#0f766e;color:#fff;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.3);padding:12px 14px;font:700 17px/1.45 system-ui,sans-serif;display:flex;gap:12px;align-items:center}" +
    ".wd-box p{margin:0;flex:1}.wd-box button{flex:none;font:700 14px system-ui,sans-serif;padding:7px 12px;border-radius:999px;border:2px solid #fff;background:transparent;color:#fff;cursor:pointer}" +
    ".wd-box .wd-n{flex:none;white-space:nowrap;font:800 13px system-ui,sans-serif;opacity:.85}" +
    ".wd-ziel{outline:4px solid #f59e0b!important;outline-offset:3px;animation:wdPuls .6s ease-in-out infinite alternate;position:relative;z-index:5}" +
    "@keyframes wdPuls{from{outline-color:#f59e0b}to{outline-color:#fde68a}}" +
    "body.night .wd-knopf{background:#0f2e2a;color:#99f6e4;border-color:#14b8a6}" +
    "@media (prefers-reduced-motion:reduce){.wd-ziel{animation:none}}";
  document.head.appendChild(css);
  var lauf = 0, box = null;
  function warte(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function finde(sel, ms){ return new Promise(function(res){ var t0 = Date.now(); (function such(){ var e = document.querySelector(sel); if(e && e.offsetParent !== null) return res(e); if(Date.now() - t0 > (ms || 2500)) return res(null); setTimeout(such, 120); })(); }); }
  function zeige(text, nr){
    if(!box){ box = document.createElement("div"); box.className = "wd-box"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    box.dir = L() === "ar" ? "rtl" : "ltr";
    box.innerHTML = '<span class="wd-n">' + (nr || "") + '</span><p></p><button type="button"></button>';
    box.querySelector("p").textContent = text; var b = box.querySelector("button"); b.textContent = t("stopp"); b.onclick = stopp;
  }
  function stopp(){ lauf++; document.querySelectorAll(".wd-ziel").forEach(function(e){ e.classList.remove("wd-ziel"); }); if(box){ box.remove(); box = null; } }
  // Schritt: { k: Textschlüssel, sel: Knopf zum Drücken (oder Liste), vor: Funktion vorher, warte: ms }
  async function spiele(schritte){
    stopp(); var mein = ++lauf, n = schritte.length;
    for(var i = 0; i < n; i++){
      if(mein !== lauf) return;
      var s = schritte[i]; zeige(t(s.k), (i + 1) + "/" + n);
      if(s.vor) s.vor();
      await warte(s.lesen || 2200);
      var sels = s.sel ? (Array.isArray(s.sel) ? s.sel : [s.sel]) : [];
      for(var j = 0; j < sels.length; j++){
        if(mein !== lauf) return;
        var e = await finde(sels[j]); if(!e){ zeige(t("fehlt")); return; }
        if(j === 0){ try { e.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch(x){} }
        e.classList.add("wd-ziel"); await warte(j === 0 ? 900 : 450);
        if(mein !== lauf){ e.classList.remove("wd-ziel"); return; }
        e.click(); e.classList.remove("wd-ziel"); await warte(650);
      }
    }
    if(mein === lauf){ await warte(2600); if(mein === lauf){ zeige(t("fertig")); await warte(3500); if(mein === lauf) stopp(); } }
  }
  function setze(id, v){ var e = document.getElementById(id); if(e){ e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } }
  var SYSTEM = !!document.getElementById("waagen");
  function beispiel1(){
    return [
      { k: "e0", vor: function(){ setze("leftEquationInput", "2x+3"); setze("rightEquationInput", "x+5"); if(typeof loadEquation === "function") loadEquation(); }, lesen: 2400 },
      { k: "e1", sel: ".btn-x-neg" },
      { k: "e2", sel: ".btn-num-neg", lesen: 1600 }, { k: "e3", sel: ".btn-num-neg", lesen: 900 }, { k: "e4", sel: ".btn-num-neg", lesen: 900 },
      { k: "e5", lesen: 1500 }];
  }
  var W = function(i, k){ return '.waage1[data-i="' + i + '"] [data-k="' + k + '"]'; };
  function beispiel2(){
    return [
      { k: "s0", vor: function(){ var m = document.querySelector('#modus [data-n="2"]'); if(m) m.click(); setze("ein0", "x+y=5"); setze("ein1", "x-y=1"); var l = document.getElementById("laden"); if(l) l.click(); }, lesen: 2600 },
      { k: "s1", sel: '[data-kombi="0,1,1"]' },
      { k: "s2", sel: W(0, "÷2") },
      { k: "s3", sel: '#verf2 [data-eins="0,x,1"]' },
      { k: "s4", sel: [W(1, "-1"), W(1, "-1"), W(1, "-1")] },
      { k: "s5", sel: W(1, "·-1") },
      { k: "s6", lesen: 1500 }];
  }
  function beispiel3(){
    return [
      { k: "d0", vor: function(){ var m = document.querySelector('#modus [data-n="3"]'); if(m) m.click(); setze("ein0", "x+y+z=6"); setze("ein1", "y+z=5"); setze("ein2", "z=3"); var l = document.getElementById("laden"); if(l) l.click(); }, lesen: 2800 },
      { k: "d1", sel: '#verf2 [data-eins="2,z,1"]' },
      { k: "d2", sel: [W(1, "-1"), W(1, "-1"), W(1, "-1")] },
      { k: "d3", sel: '#verf2 [data-eins="2,z,0"]' },
      { k: "d4", sel: '#verf2 [data-eins="1,y,0"]' },
      { k: "d5", sel: [W(0, "-1"), W(0, "-1"), W(0, "-1"), W(0, "-1"), W(0, "-1")] },
      { k: "d6", lesen: 1500 }];
  }
  var knoepfe = [];
  function knopf(k, f){ var b = document.createElement("button"); b.type = "button"; b.className = "wd-knopf"; b.dataset.wd = k; b.addEventListener("click", function(){ spiele(f()); }); knoepfe.push(b); return b; }
  function beschriften(){ knoepfe.forEach(function(b){ b.textContent = t(b.dataset.wd); }); }
  function einbauen(){
    if(SYSTEM){
      var m = document.getElementById("modus"); if(!m) return;
      var z = document.createElement("div"); z.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0";
      z.appendChild(knopf("b2", beispiel2)); z.appendChild(knopf("b3", beispiel3)); m.parentNode.insertBefore(z, m.nextSibling);
    } else {
      var tools = document.getElementById("wlTools");
      if(!tools){ setTimeout(einbauen, 200); return; }
      tools.insertBefore(knopf("b1", beispiel1), tools.firstChild);
    }
    beschriften();
    var A = window.MS_LANG || (window.MS_LANG = {}), alt = A.apply;
    A.apply = function(l){ var r = alt ? alt.apply(A, arguments) : undefined; beschriften(); return r; };
  }
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && box) stopp(); });
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
  window.WAAGE_DEMO = { spiele: spiele, stopp: stopp, b1: beispiel1, b2: beispiel2, b3: beispiel3 };
})();
