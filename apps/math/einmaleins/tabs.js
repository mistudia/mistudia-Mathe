// ============================================================
// einmaleins/tabs.js – 09.12.2026 (Wunsch Markus): kleines Einmaleins mit denselben Reitern wie das große
//   Diplom & Jagd (die bisherige Seite: Startseite mit Diplom, Üben mit Reihen, Matrix-Jagd + Bestenliste)
//   Tabelle (Karte aus tabelle.js) · Tricks (neu, je mit neuem Beispiel; dazu die Gitter-Multiplikation aus napier.js)
//   Üben (neu wie beim großen Einmaleins: Reihen wählen, mal/geteilt/gemischt, zwei Versuche, danach Rechenweg)
// Nichts fällt weg: alle bisherigen Teile bleiben, sie liegen nur in Reitern. Links mit #tabelle, #tricks, #ueben, #napier
// funktionieren (bereichslink.js schreibt den Reiter in die Adresse). Nur auf /einmaleins/ (nicht ?gross=1, nicht eingebettet).
// Muss NACH tabelle.js, napier.js und start.js geladen werden.
// ============================================================
(function(){
  if(/[?&]gross=1\b/.test(location.search) || window.MS_EMBED) return;
  var TX = {
    de: { t_diplom: "Diplom & Jagd", t_tabelle: "Tabelle", t_tricks: "Tricks", t_ueben: "Üben", neu: "Neues Beispiel",
      kern: "Kernaufgaben", kernT: "Mal 1, 2, 5 und 10 kann man sofort – daraus baust du alle anderen Aufgaben.",
      z5: "Zerlegen über 5", z5T: "Mal 6, 7 und 8: erst mal 5, dann den Rest dazu.",
      n9: "Mal 9", n9T: "Rechne mal 10 und nimm die Zahl einmal weg.",
      v4: "Mal 4", v4T: "Zweimal verdoppeln.",
      nach: "Nachbaraufgabe", nachT: "Von einer Aufgabe, die du schon kannst, einmal mehr oder weniger.",
      tausch: "Tauschaufgabe", tauschT: "Die Reihenfolge ist egal – nimm die leichtere Reihe.",
      umk: "Geteilt = Umkehraufgabe", umkT: "Frag dich: Welche Zahl mal … ergibt das?",
      quad: "Quadratzahlen", quadT: "Zahl mal sich selbst – die lohnt es sich auswendig zu wissen.",
      reihen: "Reihen", art: "Art", art_mal: "Malnehmen", art_durch: "Geteilt", art_mix: "Gemischt",
      pruefen: "Prüfen", weiter: "Weiter", richtig: "Richtig!", falsch: "Leider nicht – richtig ist {l}.", punkte: "{r} von {n} richtig", serie: "{s} in Folge" },
    en: { t_diplom: "Diploma & Hunt", t_tabelle: "Table", t_tricks: "Tricks", t_ueben: "Practice", neu: "New example",
      kern: "Core facts", kernT: "Times 1, 2, 5 and 10 are instant – build all the other facts from them.",
      z5: "Split over 5", z5T: "Times 6, 7 and 8: first times 5, then add the rest.",
      n9: "Times 9", n9T: "Work out times 10 and take the number away once.",
      v4: "Times 4", v4T: "Double twice.",
      nach: "Neighbour fact", nachT: "Start from a fact you already know and add or take away once.",
      tausch: "Swap the factors", tauschT: "The order doesn't matter – use the easier table.",
      umk: "Division = reverse fact", umkT: "Ask yourself: which number times … gives this?",
      quad: "Square numbers", quadT: "A number times itself – worth knowing by heart.",
      reihen: "Tables", art: "Type", art_mal: "Multiply", art_durch: "Divide", art_mix: "Mixed",
      pruefen: "Check", weiter: "Next", richtig: "Correct!", falsch: "Not quite – the answer is {l}.", punkte: "{r} of {n} correct", serie: "{s} in a row" },
    es: { t_diplom: "Diploma y caza", t_tabelle: "Tabla", t_tricks: "Trucos", t_ueben: "Practicar", neu: "Nuevo ejemplo",
      kern: "Tablas clave", kernT: "Por 1, 2, 5 y 10 se saben al momento: con ellas construyes las demás.",
      z5: "Descomponer con el 5", z5T: "Por 6, 7 y 8: primero por 5 y luego suma el resto.",
      n9: "Por 9", n9T: "Calcula por 10 y resta el número una vez.",
      v4: "Por 4", v4T: "Doblar dos veces.",
      nach: "Tabla vecina", nachT: "Parte de una que ya sabes y suma o resta una vez.",
      tausch: "Cambiar el orden", tauschT: "El orden no importa: usa la tabla más fácil.",
      umk: "Dividir = operación inversa", umkT: "Pregúntate: ¿qué número por … da esto?",
      quad: "Números cuadrados", quadT: "Un número por sí mismo: conviene saberlos de memoria.",
      reihen: "Tablas", art: "Tipo", art_mal: "Multiplicar", art_durch: "Dividir", art_mix: "Mezclado",
      pruefen: "Comprobar", weiter: "Siguiente", richtig: "¡Correcto!", falsch: "No – la respuesta es {l}.", punkte: "{r} de {n} correctas", serie: "{s} seguidas" },
    zh: { t_diplom: "证书与追击", t_tabelle: "乘法表", t_tricks: "技巧", t_ueben: "练习", neu: "换个例子",
      kern: "核心口诀", kernT: "乘 1、2、5、10 一下就会——其他的都能从它们推出来。",
      z5: "借 5 拆分", z5T: "乘 6、7、8：先乘 5，再加上剩下的。",
      n9: "乘 9", n9T: "先乘 10，再减去一次这个数。",
      v4: "乘 4", v4T: "翻倍两次。",
      nach: "相邻算式", nachT: "从会的算式出发，多加或少减一次。",
      tausch: "交换因数", tauschT: "顺序不影响结果——用简单的那一行。",
      umk: "除法 = 反过来想乘法", umkT: "问自己：几乘……等于这个数？",
      quad: "平方数", quadT: "一个数乘它自己——值得背下来。",
      reihen: "乘法表", art: "类型", art_mal: "乘法", art_durch: "除法", art_mix: "混合",
      pruefen: "检查", weiter: "下一题", richtig: "正确！", falsch: "不对——正确答案是 {l}。", punkte: "{n} 题对 {r} 题", serie: "连续 {s} 题" },
    fr: { t_diplom: "Diplôme et chasse", t_tabelle: "Table", t_tricks: "Astuces", t_ueben: "S’entraîner", neu: "Nouvel exemple",
      kern: "Tables clés", kernT: "Fois 1, 2, 5 et 10 se savent tout de suite – on en déduit toutes les autres.",
      z5: "Décomposer avec 5", z5T: "Fois 6, 7 et 8 : d’abord fois 5, puis ajoute le reste.",
      n9: "Fois 9", n9T: "Calcule fois 10 et enlève le nombre une fois.",
      v4: "Fois 4", v4T: "Doubler deux fois.",
      nach: "Calcul voisin", nachT: "Pars d’un calcul que tu connais et ajoute ou enlève une fois.",
      tausch: "Inverser les facteurs", tauschT: "L’ordre ne compte pas – prends la table la plus facile.",
      umk: "Diviser = calcul inverse", umkT: "Demande-toi : quel nombre fois … donne cela ?",
      quad: "Nombres carrés", quadT: "Un nombre fois lui-même – à connaître par cœur.",
      reihen: "Tables", art: "Type", art_mal: "Multiplier", art_durch: "Diviser", art_mix: "Mélangé",
      pruefen: "Vérifier", weiter: "Suivant", richtig: "Juste !", falsch: "Pas tout à fait – la réponse est {l}.", punkte: "{r} sur {n} justes", serie: "{s} d’affilée" },
    ru: { t_diplom: "Диплом и охота", t_tabelle: "Таблица", t_tricks: "Приёмы", t_ueben: "Тренировка", neu: "Новый пример",
      kern: "Опорные примеры", kernT: "Умножение на 1, 2, 5 и 10 знаешь сразу – из них получаются все остальные.",
      z5: "Разложить через 5", z5T: "На 6, 7 и 8: сначала на 5, потом прибавь остаток.",
      n9: "На 9", n9T: "Умножь на 10 и отними число один раз.",
      v4: "На 4", v4T: "Удвоить два раза.",
      nach: "Соседний пример", nachT: "Начни с примера, который знаешь, и прибавь или отними один раз.",
      tausch: "Переставить множители", tauschT: "Порядок не важен – бери более лёгкий ряд.",
      umk: "Деление = обратный пример", umkT: "Спроси себя: какое число, умноженное на …, даёт это?",
      quad: "Квадраты чисел", quadT: "Число, умноженное само на себя, – их стоит знать наизусть.",
      reihen: "Ряды", art: "Вид", art_mal: "Умножение", art_durch: "Деление", art_mix: "Вперемешку",
      pruefen: "Проверить", weiter: "Дальше", richtig: "Верно!", falsch: "Неверно – правильно {l}.", punkte: "{r} из {n} верно", serie: "{s} подряд" },
    ar: { t_diplom: "الشهادة والمطاردة", t_tabelle: "الجدول", t_tricks: "حيل", t_ueben: "تمرين", neu: "مثال جديد",
      kern: "الحقائق الأساسية", kernT: "الضرب في 1 و2 و5 و10 تعرفه فورًا – ومنه تبني كل الباقي.",
      z5: "التفكيك عبر 5", z5T: "في 6 و7 و8: اضرب أولًا في 5 ثم أضف الباقي.",
      n9: "في 9", n9T: "اضرب في 10 ثم اطرح العدد مرة واحدة.",
      v4: "في 4", v4T: "ضاعف مرتين.",
      nach: "المسألة المجاورة", nachT: "ابدأ بمسألة تعرفها وأضف أو اطرح مرة واحدة.",
      tausch: "تبديل العاملين", tauschT: "الترتيب لا يهم – استخدم الجدول الأسهل.",
      umk: "القسمة = المسألة العكسية", umkT: "اسأل نفسك: أي عدد في … يعطي هذا؟",
      quad: "الأعداد المربعة", quadT: "العدد في نفسه – يستحق الحفظ.",
      reihen: "الجداول", art: "النوع", art_mal: "ضرب", art_durch: "قسمة", art_mix: "مختلط",
      pruefen: "تحقق", weiter: "التالي", richtig: "صحيح!", falsch: "ليس صحيحًا – الجواب {l}.", punkte: "{r} من {n} صحيحة", serie: "{s} متتالية" },
    ja: { t_diplom: "賞状とハント", t_tabelle: "九九の表", t_tricks: "コツ", t_ueben: "練習", neu: "別の例",
      kern: "基本の段", kernT: "1・2・5・10 の段はすぐできる――ほかの段はそこから作れます。",
      z5: "5 で分ける", z5T: "6・7・8 の段：まず 5 倍、残りを足す。",
      n9: "9 の段", n9T: "10 倍して、その数を 1 回ひく。",
      v4: "4 の段", v4T: "2 倍を 2 回。",
      nach: "となりの九九", nachT: "知っている九九から 1 回分たすかひく。",
      tausch: "入れかえ", tauschT: "順番を変えても答えは同じ――やさしい段を使おう。",
      umk: "わり算 = 九九の逆", umkT: "「何 × … でこの数？」と考えよう。",
      quad: "平方数", quadT: "同じ数どうしのかけ算――覚えておくと便利。",
      reihen: "段", art: "種類", art_mal: "かけ算", art_durch: "わり算", art_mix: "まぜる",
      pruefen: "確認", weiter: "次へ", richtig: "正解！", falsch: "ざんねん――答えは {l}。", punkte: "{n} 問中 {r} 問正解", serie: "{s} 問連続" },
    pt: { t_diplom: "Diploma e caça", t_tabelle: "Tabela", t_tricks: "Truques", t_ueben: "Praticar", neu: "Novo exemplo",
      kern: "Tabuadas-chave", kernT: "Vezes 1, 2, 5 e 10 sabes logo – com elas constróis todas as outras.",
      z5: "Decompor com o 5", z5T: "Vezes 6, 7 e 8: primeiro vezes 5, depois soma o resto.",
      n9: "Vezes 9", n9T: "Calcula vezes 10 e tira o número uma vez.",
      v4: "Vezes 4", v4T: "Dobrar duas vezes.",
      nach: "Conta vizinha", nachT: "Parte de uma conta que já sabes e soma ou tira uma vez.",
      tausch: "Trocar os fatores", tauschT: "A ordem não importa – usa a tabuada mais fácil.",
      umk: "Dividir = conta inversa", umkT: "Pergunta-te: que número vezes … dá isto?",
      quad: "Números quadrados", quadT: "Um número vezes ele mesmo – vale a pena saber de cor.",
      reihen: "Tabuadas", art: "Tipo", art_mal: "Multiplicar", art_durch: "Dividir", art_mix: "Misturado",
      pruefen: "Verificar", weiter: "Seguinte", richtig: "Certo!", falsch: "Não – a resposta é {l}.", punkte: "{r} de {n} certas", serie: "{s} seguidas" },
    it: { t_diplom: "Diploma e caccia", t_tabelle: "Tabella", t_tricks: "Trucchi", t_ueben: "Esercizio", neu: "Nuovo esempio",
      kern: "Tabelline base", kernT: "Per 1, 2, 5 e 10 si sanno subito – da lì costruisci tutte le altre.",
      z5: "Scomporre con il 5", z5T: "Per 6, 7 e 8: prima per 5, poi aggiungi il resto.",
      n9: "Per 9", n9T: "Calcola per 10 e togli il numero una volta.",
      v4: "Per 4", v4T: "Raddoppiare due volte.",
      nach: "Calcolo vicino", nachT: "Parti da un calcolo che sai già e aggiungi o togli una volta.",
      tausch: "Scambiare i fattori", tauschT: "L’ordine non conta – usa la tabellina più facile.",
      umk: "Divisione = calcolo inverso", umkT: "Chiediti: quale numero per … dà questo?",
      quad: "Quadrati", quadT: "Un numero per sé stesso – conviene saperli a memoria.",
      reihen: "Tabelline", art: "Tipo", art_mal: "Moltiplicare", art_durch: "Dividere", art_mix: "Misto",
      pruefen: "Controlla", weiter: "Avanti", richtig: "Giusto!", falsch: "Non proprio – la risposta è {l}.", punkte: "{r} su {n} giuste", serie: "{s} di fila" }
  };
  // 19.12.2026: zwei Reiter „Erklärung | Üben“; im Üben Chips „Reihen üben · Diplom & Jagd“
  (function(){ var X = { de: ["Erklärung", "Reihen üben"], en: ["Explanation", "Practise tables"], es: ["Explicación", "Practicar tablas"], zh: ["讲解", "分表练习"], fr: ["Explication", "S’entraîner aux tables"],
    ru: ["Объяснение", "Тренировка по рядам"], ar: ["شرح", "تمرين الجداول"], ja: ["説明", "段ごとに練習"], pt: ["Explicação", "Praticar tabuadas"], it: ["Spiegazione", "Esercizi sulle tabelline"] };
    for(var l in X) if(TX[l]){ TX[l].t_erkl = X[l][0]; TX[l].t_reihen = X[l][1]; } })();
  var lang = "de";
  function cur(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || window.MS_MATH_LANG; try { l = localStorage.getItem("msMathLang") || l; } catch(e){} return TX[l] ? l : "de"; }
  function T(k, v){ var s = (TX[lang] || TX.de)[k] || TX.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function li(s){ return '<li><bdi dir="ltr">' + esc(s) + "</bdi></li>"; }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function $(id){ return document.getElementById(id); }

  var TABS = ["diplom", "tabelle", "tricks", "ueben"], tab = "diplom", bar, secs = {};
  var css = document.createElement("style");
  css.textContent =
    ".ee-tabs{display:flex;gap:4px;justify-content:center;margin:6px auto 14px;background:#e3eefc;border-radius:999px;padding:4px;width:fit-content;max-width:100%;flex-wrap:wrap}" +
    ".ee-tabs button{font:700 15px system-ui,sans-serif;padding:8px 18px;border-radius:999px;border:0;background:transparent;color:#1565c0;cursor:pointer}" +
    ".ee-tabs button[aria-selected=true]{background:#1565c0;color:#fff}" +
    ".ee-topchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:-4px auto 14px}.ee-topchips[hidden]{display:none}" +
    ".ee-topchips button{font:600 14px system-ui,sans-serif;color:#33415C;background:#fff;border:2px solid #B0B0B8;border-radius:999px;padding:7px 14px;cursor:pointer;min-height:40px}" +
    ".ee-topchips button[aria-pressed=true]{color:#0A6B62;background:#D5F5F1;border-color:#17C3B2;font-weight:700}" +
    ".ee-h{margin:18px auto 10px;max-width:900px;font-size:1.25em;color:#12408A;border-bottom:2px solid #C9D8F2;padding-bottom:6px}" +
    "body.nacht .ee-topchips button,body.night .ee-topchips button{color:#DCE6F5;background:#13233F;border-color:#8A97AD}body.nacht .ee-topchips button[aria-pressed=true],body.night .ee-topchips button[aria-pressed=true]{color:#CFFAF4;background:#0D4D47;border-color:#3BEAD6}" +
    "body.nacht .ee-h,body.night .ee-h{color:#BFD6FF;border-color:#2C4A7A}" +
    "body.ee-notdip main{display:none!important}body.ee-notdip header .toolbar~.toolbar{display:none!important}" +
    ".ee-sec[hidden]{display:none!important}" +
    ".ee-tricks{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;max-width:900px;margin:0 auto}" +
    ".ee-tricks .ee-tab{margin:0}.ee-tricks .ee-tab h2{font-size:19px}" +
    ".ee-knopf{font:700 16px system-ui,sans-serif;padding:10px 18px;border-radius:12px;border:0;background:#1565c0;color:#fff;cursor:pointer}" +
    ".ee-knopf.hell{background:#e3eefc;color:#1565c0}" +
    ".ee-qz{display:inline-block;font:700 16px system-ui,sans-serif;background:#fef3c7;border:2px solid #d97706;border-radius:999px;padding:4px 10px;color:#78350f;margin:3px}" +
    ".ee-u-zeile{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-bottom:8px}.ee-u-zeile b{min-width:70px}" +
    ".ee-u-chips{display:inline-flex;flex-wrap:wrap;gap:4px}" +
    ".ee-u-chip{font:700 15px system-ui,sans-serif;padding:6px 11px;min-width:40px;border-radius:999px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;cursor:pointer}" +
    ".ee-u-chip[aria-pressed=true]{background:#1565c0;border-color:#1565c0;color:#fff}" +
    ".ee-u-auf{font-size:30px;font-weight:800;margin:6px 0 10px}.ee-u-pkt{float:inline-end;font-weight:700;color:#4f5b6e}" +
    ".ee-u-ein{width:160px;font:22px system-ui,sans-serif;padding:6px 8px;border:2px solid #b0b0b8;border-radius:10px;color:#1a2233;background:#fff;text-align:center}" +
    ".ee-u-ein.richtig{border-color:#16a34a;background:#dcfce7}.ee-u-ein.falsch{border-color:#dc2626;background:#fee2e2}" +
    ".ee-u-msg{font-weight:700;font-size:17px;margin:10px 0 0;min-height:1em}.ee-u-msg.gut{color:#15803d}.ee-u-msg.schlecht{color:#b91c1c}" +
    "body.nacht .ee-tabs{background:#24324f}body.nacht .ee-tabs button{color:#cfe0ff}body.nacht .ee-tabs button[aria-selected=true]{background:#1565c0;color:#fff}" +
    "body.nacht .ee-u-chip,body.nacht .ee-u-ein{background:#1e2430;color:#fff;border-color:#4a5262}body.nacht .ee-u-chip[aria-pressed=true]{background:#1565c0;border-color:#5b9bf0}" +
    "@media print{.ee-tabs,.ee-sec{display:none!important}}";
  document.head.appendChild(css);

  // ---------- Tricks (je mit neuem Beispiel) ----------
  var B = {};
  function neu(k){
    if(k === "kern") B.kern = [zuf(3, 9), [2, 5, 10][zuf(0, 2)]];
    if(k === "z5") B.z5 = [zuf(3, 9), zuf(6, 8)];
    if(k === "n9") B.n9 = zuf(3, 9);
    if(k === "v4") B.v4 = zuf(3, 9);
    if(k === "nach") B.nach = [zuf(3, 9), zuf(6, 9)];
    if(k === "tausch") B.tausch = [zuf(7, 9), zuf(2, 3)];
    if(k === "umk") B.umk = [zuf(3, 9), zuf(3, 9)];
  }
  function tricks(){
    ["kern", "z5", "n9", "v4", "nach", "tausch", "umk"].forEach(function(k){ if(!B[k]) neu(k); });
    var o = B.kern[0], f = B.kern[1], kz = f === 2 ? o + " · 2 = " + o + " + " + o + " = " + (2 * o) : f === 5 ? o + " · 5 = " + o + " · 10 : 2 = " + (10 * o) + " : 2 = " + (5 * o) : o + " · 10 = " + (10 * o);
    var a = B.z5[0], b = B.z5[1], n = B.n9, v = B.v4, na = B.nach[0], nb = B.nach[1], ta = B.tausch[0], tb = B.tausch[1], ua = B.umk[0], ub = B.umk[1];
    var K = [
      ["kern", [kz]],
      ["z5", [a + " · " + b + " = " + a + " · 5 + " + a + " · " + (b - 5) + " = " + (5 * a) + " + " + (a * (b - 5)) + " = " + (a * b)]],
      ["n9", [n + " · 9 = " + n + " · 10 − " + n + " = " + (10 * n) + " − " + n + " = " + (9 * n)]],
      ["v4", [v + " · 4 = " + v + " · 2 · 2 = " + (2 * v) + " · 2 = " + (4 * v)]],
      ["nach", [na + " · " + nb + " = " + na + " · " + (nb - 1) + " + " + na + " = " + (na * (nb - 1)) + " + " + na + " = " + (na * nb), na + " · " + nb + " = " + na + " · " + (nb + 1) + " − " + na + " = " + (na * (nb + 1)) + " − " + na + " = " + (na * nb)]],
      ["tausch", [ta + " · " + tb + " = " + tb + " · " + ta + " = " + (ta * tb)]],
      ["umk", [(ua * ub) + " : " + ua + " = ?", ua + " · " + ub + " = " + (ua * ub), (ua * ub) + " : " + ua + " = " + ub]]
    ];
    var h = "";
    K.forEach(function(x){ h += '<section class="ee-tab"><h2>' + esc(T(x[0])) + "</h2><p>" + esc(T(x[0] + "T")) + '</p><ol class="lauf">' + x[1].map(li).join("") + '</ol><button type="button" class="ee-knopf hell" data-neu="' + x[0] + '">↻ ' + esc(T("neu")) + "</button></section>"; });
    var q = ""; for(var i = 1; i <= 10; i++) q += '<span class="ee-qz"><bdi dir="ltr">' + i + "² = " + (i * i) + "</bdi></span>";
    h += '<section class="ee-tab"><h2>' + esc(T("quad")) + "</h2><p>" + esc(T("quadT")) + "</p><div>" + q + "</div></section>";
    var box = $("eeTricksGrid"); box.innerHTML = h;
    box.querySelectorAll("[data-neu]").forEach(function(bt){ bt.addEventListener("click", function(){ neu(bt.dataset.neu); tricks(); }); });
  }

  // ---------- Üben (ohne Uhr, wie beim großen Einmaleins) ----------
  var EIN = (function(){ try { var o = JSON.parse(localStorage.getItem("msEEUeben") || "null"); if(o && o.r && o.r.length) return o; } catch(e){} return { r: [2, 3, 4, 5, 6, 7, 8, 9, 10], a: "mal" }; })();
  function speichern(){ try { localStorage.setItem("msEEUeben", JSON.stringify(EIN)); } catch(e){} }
  var auf = null, punkte = 0, anzahl = 0, serie = 0, fertig = false, zweiter = false;
  function einst(){
    var h = '<div class="ee-u-zeile"><b>' + esc(T("reihen")) + ':</b><span class="ee-u-chips">';
    for(var r = 1; r <= 10; r++) h += '<button type="button" class="ee-u-chip" data-r="' + r + '" aria-pressed="' + (EIN.r.indexOf(r) >= 0) + '">' + r + "</button>";
    h += '</span></div><div class="ee-u-zeile"><b>' + esc(T("art")) + ':</b><span class="ee-u-chips">' + ["mal", "durch", "mix"].map(function(k){ return '<button type="button" class="ee-u-chip" data-a="' + k + '" aria-pressed="' + (EIN.a === k) + '">' + esc(T("art_" + k)) + "</button>"; }).join("") + "</span></div>";
    var e = $("eeUEinst"); e.innerHTML = h;
    e.querySelectorAll("[data-r]").forEach(function(bt){ bt.addEventListener("click", function(){ var r = +bt.dataset.r, i = EIN.r.indexOf(r); if(i >= 0){ if(EIN.r.length > 1) EIN.r.splice(i, 1); } else EIN.r.push(r); EIN.r.sort(function(x, y){ return x - y; }); speichern(); einst(); }); });
    e.querySelectorAll("[data-a]").forEach(function(bt){ bt.addEventListener("click", function(){ EIN.a = bt.dataset.a; speichern(); einst(); neueAufgabe(); }); });
  }
  function neueAufgabe(){
    var a = EIN.r[zuf(0, EIN.r.length - 1)], b, n = 0;
    do { b = zuf(1, 10); n++; } while(n < 20 && auf && auf.a === a && auf.b === b);
    auf = { a: a, b: b, durch: EIN.a === "durch" || (EIN.a === "mix" && Math.random() < 0.5) };
    fertig = false; zweiter = false; aufraeumen(); zeigeAuf();
    var i = $("eeUEin"); if(i){ i.value = ""; if(tab === "ueben") try { i.focus(); } catch(e){} }
  }
  function zeigeAuf(){
    if(!auf) return;
    $("eeUAuf").innerHTML = '<bdi dir="ltr">' + esc(auf.durch ? (auf.a * auf.b) + " : " + auf.a + " = ?" : auf.a + " · " + auf.b + " = ?") + "</bdi>";
    $("eeUPkt").textContent = T("punkte", { r: punkte, n: anzahl }) + (serie > 1 ? " · " + T("serie", { s: serie }) : "");
    $("eeUPr").textContent = T("pruefen"); $("eeUWe").textContent = T("weiter");
  }
  function pruefen(){
    if(!auf || fertig) return;
    var e = $("eeUEin").value.trim(); if(!e) return;
    var soll = auf.durch ? auf.b : auf.a * auf.b, ok = Number(e.replace(/\s/g, "")) === soll, m = $("eeUMsg");
    if(!ok && !zweiter && typeof window.msTippbar === "function" && window.msTippbar(e)){ zweiter = true; if(window.msNochmal) window.msNochmal(m); return; }
    fertig = true; anzahl++;
    if(ok){ punkte++; serie++; m.className = "ee-u-msg gut"; m.textContent = T("richtig"); $("eeUEin").classList.add("richtig"); try { if(window.msRichtig) window.msRichtig(); } catch(x){} }
    else { serie = 0; m.className = "ee-u-msg schlecht"; m.textContent = T("falsch", { l: soll }); $("eeUEin").classList.add("falsch"); }
    var w = typeof window.EE_WEG === "function" ? window.EE_WEG(auf.a, auf.b) : "";
    if(auf.durch) w += '<ol class="lauf" style="list-style:none;padding-inline-start:8px"><li><bdi dir="ltr">' + (auf.a * auf.b) + " : " + auf.a + " = " + auf.b + "</bdi></li></ol>";
    $("eeUWeg").innerHTML = w;
    zeigeAuf();
  }
  function aufraeumen(){ var m = $("eeUMsg"); if(!m) return; m.className = "ee-u-msg"; m.textContent = ""; $("eeUWeg").innerHTML = ""; $("eeUEin").classList.remove("richtig", "falsch"); }

  // ---------- Reiter ----------
  // 19.12.2026: oben „Erklärung | Üben“ – Erklärung = Tabelle + Tricks untereinander, Üben = Chips „Reihen üben · Diplom & Jagd“
  var uebSub = "diplom", chips = null, H = {};
  function zeigeTab(k){
    if(TABS.indexOf(k) < 0) k = "diplom";
    if(k !== "diplom" && tab === "diplom" && !document.body.classList.contains("ee-start-on")){ var bb = $("eeBackBtn"); if(bb) bb.click(); }   // laufender Test → zurück zur Übersicht (Uhr anhalten)
    tab = k; var erkl = k === "tabelle" || k === "tricks"; if(!erkl) uebSub = k;
    bar.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-selected", (b.dataset.top === "erkl") === erkl ? "true" : "false"); });
    chips.hidden = erkl; chips.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.tab === uebSub ? "true" : "false"); });
    document.body.classList.toggle("ee-notdip", erkl || uebSub !== "diplom");
    secs.tabelle.hidden = !erkl; secs.tricks.hidden = !erkl; secs.ueben.hidden = erkl || uebSub !== "ueben";
    if(k === "ueben" && !auf) neueAufgabe();
  }
  function texte(){
    lang = cur();
    bar.querySelectorAll("button").forEach(function(b){ b.textContent = T("t_" + b.dataset.top); });
    chips.querySelectorAll("button").forEach(function(b){ b.textContent = T(b.dataset.tab === "ueben" ? "t_reihen" : "t_diplom"); });
    H.tabelle.textContent = T("t_tabelle"); H.tricks.textContent = T("t_tricks");
    tricks(); einst(); zeigeAuf();
  }
  function bauen(){
    var main = document.querySelector("main"); if(!main) return;
    lang = cur();
    bar = document.createElement("div"); bar.className = "ee-tabs"; bar.setAttribute("role", "tablist");
    bar.innerHTML = '<button type="button" role="tab" data-top="erkl" aria-selected="false"></button><button type="button" role="tab" data-top="ueben" aria-selected="true"></button>';
    main.parentNode.insertBefore(bar, main);
    chips = document.createElement("div"); chips.className = "ee-topchips"; chips.setAttribute("role", "group");
    chips.innerHTML = '<button type="button" data-tab="ueben" aria-pressed="false"></button><button type="button" data-tab="diplom" aria-pressed="true"></button>';
    main.parentNode.insertBefore(chips, main);
    var nach = main;
    ["tabelle", "tricks", "ueben"].forEach(function(k){ var s = document.createElement("div"); s.className = "ee-sec"; s.id = "eeS_" + k; s.hidden = true; nach.parentNode.insertBefore(s, nach.nextSibling); nach = s; secs[k] = s; });
    secs.diplom = null;
    ["tabelle", "tricks"].forEach(function(k){ H[k] = document.createElement("h2"); H[k].className = "ee-h"; secs[k].appendChild(H[k]); });
    var tk = $("tabelle1"); if(tk) secs.tabelle.appendChild(tk);
    secs.tricks.insertAdjacentHTML("beforeend", '<div class="ee-tricks" id="eeTricksGrid"></div>');
    var np = $("napier"); if(np) secs.tricks.appendChild(np);
    secs.ueben.innerHTML = '<section class="ee-tab"><div id="eeUEinst"></div></section><section class="ee-tab"><span class="ee-u-pkt" id="eeUPkt"></span><p class="ee-u-auf" id="eeUAuf"></p>' +
      '<div class="ee-u-zeile"><input class="ee-u-ein" id="eeUEin" inputmode="numeric" autocomplete="off" aria-label="="><button type="button" class="ee-knopf" id="eeUPr"></button></div>' +
      '<p class="ee-u-msg" id="eeUMsg"></p><div id="eeUWeg"></div><p><button type="button" class="ee-knopf hell" id="eeUWe"></button></p></section>';
    $("eeUPr").addEventListener("click", pruefen);
    $("eeUWe").addEventListener("click", neueAufgabe);
    $("eeUEin").addEventListener("keydown", function(e){ if(e.key !== "Enter") return; e.preventDefault(); if(fertig) neueAufgabe(); else pruefen(); });
    bar.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.top === "erkl" ? "tabelle" : uebSub); }); });
    chips.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
    texte();
    var h = (location.hash || "").slice(1);
    if(h === "napier") { zeigeTab("tricks"); setTimeout(function(){ if(np) np.scrollIntoView({ block: "start" }); }, 250); }
    else if(h === "tricks") { zeigeTab("tricks"); setTimeout(function(){ secs.tricks.scrollIntoView({ block: "start" }); }, 250); }
    else if(TABS.indexOf(h) >= 0) zeigeTab(h);
  }
  // Sprache: über das Startmenü (MS_LANG.apply) und die Flaggen-Knöpfe der Seite (sprache())
  var alt = window.MS_LANG && window.MS_LANG.apply;
  if(window.MS_LANG) window.MS_LANG.apply = function(l){ if(alt) alt(l); if(bar) setTimeout(texte, 0); };
  if(typeof window.sprache === "function"){ var o = window.sprache; window.sprache = function(){ var r = o.apply(this, arguments); if(bar) setTimeout(texte, 0); return r; }; }
  // nach tabelle.js/napier.js (hängen ihre Karten per setTimeout 0 bzw. DOMContentLoaded ein)
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(bauen, 20); }); else setTimeout(bauen, 20);
})();
