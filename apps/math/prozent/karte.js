// prozent/karte.js – 20.12.2026: Prozent-Übungen in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Einfache Prozentsätze · 2 Beliebige Prozentsätze · 3 Kommazahlen & Rückwärts
// Arten:  Prozentwert · Grundwert · Prozentsatz · Rabatt · Preiserhöhung · Prozentuale Veränderung
// Die bisherige Tabelle (7 Zeilen, Engine-Typ math.prozent) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Einfache Prozentsätze", "Beliebige Prozentsätze", "Kommazahlen & Rückwärts"], a: ["Prozentwert", "Grundwert", "Prozentsatz", "Rabatt", "Preiserhöhung", "Veränderung in %"], klass: "Klassische Übung (Tabelle)",
      pw: "Wie viel sind {p} von {g}?", gw: "{p} sind {w}. Wie groß ist der Grundwert (100 %)?", ps: "Wie viel Prozent sind {w} von {g}?",
      rab: "Ein Artikel kostet {g}. Es gibt {p} Rabatt. Wie viel kostet er jetzt?", rabR: "Nach {p} Rabatt kostet ein Artikel noch {w}. Wie viel hat er vorher gekostet?",
      auf: "Ein Preis von {g} steigt um {p}. Wie hoch ist der neue Preis?", aufR: "Nach einer Erhöhung um {p} kostet etwas {w}. Wie viel hat es vorher gekostet?",
      verU: "Ein Preis steigt von {g} auf {w}. Um wie viel Prozent ist er gestiegen?", verD: "Ein Preis sinkt von {g} auf {w}. Um wie viel Prozent ist er gesunken?",
      G: "Grundwert G", W: "Prozentwert W", p: "Prozentsatz p", neu: "neuer Preis", alt: "alter Preis", ein1: "1 % von {g} ist {e}.", runde: "Runde auf eine Nachkommastelle.",
      h_pw: "Prozentwert = Grundwert · Prozentsatz : 100", h_gw: "Grundwert = Prozentwert · 100 : Prozentsatz", h_ps: "Prozentsatz = Prozentwert : Grundwert · 100", h_rab: "Rabatt abziehen: der neue Preis ist (100 − p) % vom alten.", h_rabR: "Der neue Preis ist (100 − p) % – teile durch diesen Anteil.", h_auf: "Erhöhung: der neue Preis ist (100 + p) % vom alten.", h_aufR: "Der neue Preis ist (100 + p) % – teile durch diesen Anteil.", h_ver: "Veränderung durch alten Wert teilen, dann · 100.", h_dreisatz: "Dreisatz: erst 1 %, dann den gesuchten Anteil." },
    en: { st: ["Simple percentages", "Any percentage", "Decimals & working backwards"], a: ["Percentage amount", "Base value", "Percentage rate", "Discount", "Price rise", "Change in %"], klass: "Classic practice (table)",
      pw: "What is {p} of {g}?", gw: "{p} is {w}. What is the base value (100 %)?", ps: "What percentage of {g} is {w}?",
      rab: "An item costs {g}. There is a {p} discount. What does it cost now?", rabR: "After a {p} discount an item costs {w}. What did it cost before?",
      auf: "A price of {g} rises by {p}. What is the new price?", aufR: "After a rise of {p} something costs {w}. What did it cost before?",
      verU: "A price rises from {g} to {w}. By what percentage did it rise?", verD: "A price falls from {g} to {w}. By what percentage did it fall?",
      G: "base value G", W: "percentage amount W", p: "rate p", neu: "new price", alt: "old price", ein1: "1 % of {g} is {e}.", runde: "Round to one decimal place.",
      h_pw: "Amount = base · rate : 100", h_gw: "Base = amount · 100 : rate", h_ps: "Rate = amount : base · 100", h_rab: "Discount: the new price is (100 − p) % of the old one.", h_rabR: "The new price is (100 − p) % – divide by that share.", h_auf: "Rise: the new price is (100 + p) % of the old one.", h_aufR: "The new price is (100 + p) % – divide by that share.", h_ver: "Divide the change by the old value, then · 100.", h_dreisatz: "Rule of three: first 1 %, then the share you need." },
    es: { st: ["Porcentajes sencillos", "Cualquier porcentaje", "Decimales y hacia atrás"], a: ["Porcentaje de una cantidad", "Valor base", "Tanto por ciento", "Descuento", "Subida de precio", "Variación en %"], klass: "Práctica clásica (tabla)",
      pw: "¿Cuánto es el {p} de {g}?", gw: "El {p} son {w}. ¿Cuál es el valor base (100 %)?", ps: "¿Qué porcentaje de {g} son {w}?",
      rab: "Un artículo cuesta {g}. Hay un {p} de descuento. ¿Cuánto cuesta ahora?", rabR: "Con un {p} de descuento un artículo cuesta {w}. ¿Cuánto costaba antes?",
      auf: "Un precio de {g} sube un {p}. ¿Cuál es el nuevo precio?", aufR: "Tras una subida del {p} algo cuesta {w}. ¿Cuánto costaba antes?",
      verU: "Un precio sube de {g} a {w}. ¿En qué porcentaje ha subido?", verD: "Un precio baja de {g} a {w}. ¿En qué porcentaje ha bajado?",
      G: "valor base G", W: "cantidad W", p: "tanto por ciento p", neu: "precio nuevo", alt: "precio anterior", ein1: "El 1 % de {g} es {e}.", runde: "Redondea a una cifra decimal.",
      h_pw: "Cantidad = base · porcentaje : 100", h_gw: "Base = cantidad · 100 : porcentaje", h_ps: "Porcentaje = cantidad : base · 100", h_rab: "Descuento: el precio nuevo es el (100 − p) % del anterior.", h_rabR: "El precio nuevo es el (100 − p) %: divide entre esa parte.", h_auf: "Subida: el precio nuevo es el (100 + p) % del anterior.", h_aufR: "El precio nuevo es el (100 + p) %: divide entre esa parte.", h_ver: "Divide la diferencia entre el valor anterior y multiplica por 100.", h_dreisatz: "Regla de tres: primero el 1 %, luego la parte que buscas." },
    zh: { st: ["简单百分数", "任意百分数", "小数与逆推"], a: ["求百分比值", "求基数", "求百分率", "折扣", "涨价", "变化百分比"], klass: "经典练习（表格）",
      pw: "{g}的{p}是多少？", gw: "{p}是{w}。基数（100 %）是多少？", ps: "{w}是{g}的百分之几？",
      rab: "一件商品{g}。打折{p}。现在多少钱？", rabR: "降价{p}后一件商品{w}。原来多少钱？",
      auf: "价格{g}上涨{p}。新价格是多少？", aufR: "上涨{p}后某物{w}。原来多少钱？",
      verU: "价格从{g}涨到{w}。上涨了百分之几？", verD: "价格从{g}降到{w}。下降了百分之几？",
      G: "基数 G", W: "百分比值 W", p: "百分率 p", neu: "新价格", alt: "原价格", ein1: "{g}的 1 % 是 {e}。", runde: "保留一位小数。",
      h_pw: "百分比值 = 基数 · 百分率 ÷ 100", h_gw: "基数 = 百分比值 · 100 ÷ 百分率", h_ps: "百分率 = 百分比值 ÷ 基数 · 100", h_rab: "打折：新价格是原价的 (100 − p) %。", h_rabR: "新价格是 (100 − p) %——除以这个比例。", h_auf: "涨价：新价格是原价的 (100 + p) %。", h_aufR: "新价格是 (100 + p) %——除以这个比例。", h_ver: "变化量除以原值，再乘 100。", h_dreisatz: "先求 1 %，再求需要的部分。" },
    fr: { st: ["Pourcentages simples", "Pourcentages quelconques", "Décimaux et calcul inverse"], a: ["Valeur du pourcentage", "Valeur de base", "Taux", "Remise", "Hausse de prix", "Variation en %"], klass: "Exercice classique (tableau)",
      pw: "Combien font {p} de {g} ?", gw: "{p} correspondent à {w}. Quelle est la valeur de base (100 %) ?", ps: "Quel pourcentage de {g} représentent {w} ?",
      rab: "Un article coûte {g}. Il y a une remise de {p}. Combien coûte-t-il maintenant ?", rabR: "Après une remise de {p}, un article coûte {w}. Combien coûtait-il avant ?",
      auf: "Un prix de {g} augmente de {p}. Quel est le nouveau prix ?", aufR: "Après une hausse de {p}, quelque chose coûte {w}. Combien coûtait-il avant ?",
      verU: "Un prix passe de {g} à {w}. De combien de pour cent a-t-il augmenté ?", verD: "Un prix passe de {g} à {w}. De combien de pour cent a-t-il baissé ?",
      G: "valeur de base G", W: "valeur W", p: "taux p", neu: "nouveau prix", alt: "ancien prix", ein1: "1 % de {g} vaut {e}.", runde: "Arrondis au dixième.",
      h_pw: "Valeur = base · taux : 100", h_gw: "Base = valeur · 100 : taux", h_ps: "Taux = valeur : base · 100", h_rab: "Remise : le nouveau prix vaut (100 − p) % de l’ancien.", h_rabR: "Le nouveau prix vaut (100 − p) % – divise par cette part.", h_auf: "Hausse : le nouveau prix vaut (100 + p) % de l’ancien.", h_aufR: "Le nouveau prix vaut (100 + p) % – divise par cette part.", h_ver: "Divise la variation par l’ancienne valeur, puis · 100.", h_dreisatz: "Règle de trois : d’abord 1 %, puis la part cherchée." },
    ru: { st: ["Простые проценты", "Любые проценты", "Десятичные и обратная задача"], a: ["Процент от числа", "Число по проценту", "Процентное отношение", "Скидка", "Повышение цены", "Изменение в %"], klass: "Классическое упражнение (таблица)",
      pw: "Сколько составляет {p} от {g}?", gw: "{p} – это {w}. Чему равно всё число (100 %)?", ps: "Сколько процентов составляет {w} от {g}?",
      rab: "Товар стоит {g}. Скидка {p}. Сколько он стоит теперь?", rabR: "После скидки {p} товар стоит {w}. Сколько он стоил раньше?",
      auf: "Цена {g} выросла на {p}. Какова новая цена?", aufR: "После повышения на {p} вещь стоит {w}. Сколько она стоила раньше?",
      verU: "Цена выросла с {g} до {w}. На сколько процентов она выросла?", verD: "Цена снизилась с {g} до {w}. На сколько процентов она снизилась?",
      G: "целое G", W: "часть W", p: "процент p", neu: "новая цена", alt: "старая цена", ein1: "1 % от {g} – это {e}.", runde: "Округли до десятых.",
      h_pw: "Часть = целое · процент : 100", h_gw: "Целое = часть · 100 : процент", h_ps: "Процент = часть : целое · 100", h_rab: "Скидка: новая цена – это (100 − p) % от старой.", h_rabR: "Новая цена – это (100 − p) %: раздели на эту долю.", h_auf: "Повышение: новая цена – это (100 + p) % от старой.", h_aufR: "Новая цена – это (100 + p) %: раздели на эту долю.", h_ver: "Раздели изменение на старое значение и умножь на 100.", h_dreisatz: "Сначала найди 1 %, потом нужную часть." },
    ar: { st: ["نسب مئوية بسيطة", "أي نسبة مئوية", "أعداد عشرية وحساب عكسي"], a: ["قيمة النسبة", "القيمة الأساسية", "النسبة المئوية", "خصم", "زيادة السعر", "التغير بالنسبة المئوية"], klass: "التمرين التقليدي (جدول)",
      pw: "كم يساوي {p} من {g}؟", gw: "{p} تساوي {w}. ما القيمة الأساسية (100 %)؟", ps: "كم في المئة تمثل {w} من {g}؟",
      rab: "سعر سلعة {g}. يوجد خصم {p}. كم سعرها الآن؟", rabR: "بعد خصم {p} أصبح سعر سلعة {w}. كم كان سعرها قبل؟",
      auf: "ارتفع سعر {g} بنسبة {p}. ما السعر الجديد؟", aufR: "بعد زيادة {p} أصبح السعر {w}. كم كان قبل؟",
      verU: "ارتفع سعر من {g} إلى {w}. بكم في المئة ارتفع؟", verD: "انخفض سعر من {g} إلى {w}. بكم في المئة انخفض؟",
      G: "القيمة الأساسية G", W: "قيمة النسبة W", p: "النسبة p", neu: "السعر الجديد", alt: "السعر القديم", ein1: "1 % من {g} يساوي {e}.", runde: "قرّب إلى منزلة عشرية واحدة.",
      h_pw: "قيمة النسبة = الأساس · النسبة : 100", h_gw: "الأساس = قيمة النسبة · 100 : النسبة", h_ps: "النسبة = قيمة النسبة : الأساس · 100", h_rab: "الخصم: السعر الجديد هو (100 − p) % من القديم.", h_rabR: "السعر الجديد هو (100 − p) % – اقسم على هذه الحصة.", h_auf: "الزيادة: السعر الجديد هو (100 + p) % من القديم.", h_aufR: "السعر الجديد هو (100 + p) % – اقسم على هذه الحصة.", h_ver: "اقسم التغير على القيمة القديمة ثم اضرب في 100.", h_dreisatz: "أولًا 1 %، ثم الجزء المطلوب." },
    ja: { st: ["かんたんな百分率", "いろいろな百分率", "小数と逆算"], a: ["百分率の量", "もとにする量", "百分率", "値引き", "値上げ", "変化の割合"], klass: "いつもの練習（表）",
      pw: "{g}の{p}はいくつ？", gw: "{p}が{w}です。もとにする量（100 %）はいくつ？", ps: "{w}は{g}の何％？",
      rab: "{g}の品物が{p}引きです。いくらになりますか？", rabR: "{p}引きで{w}になりました。もとはいくらでしたか？",
      auf: "{g}の値段が{p}上がりました。新しい値段はいくら？", aufR: "{p}値上がりして{w}になりました。もとはいくらでしたか？",
      verU: "値段が{g}から{w}に上がりました。何％上がりましたか？", verD: "値段が{g}から{w}に下がりました。何％下がりましたか？",
      G: "もとにする量 G", W: "くらべる量 W", p: "百分率 p", neu: "新しい値段", alt: "もとの値段", ein1: "{g}の1 %は{e}。", runde: "小数第一位まで答えよう。",
      h_pw: "くらべる量 ＝ もとにする量 × 百分率 ÷ 100", h_gw: "もとにする量 ＝ くらべる量 × 100 ÷ 百分率", h_ps: "百分率 ＝ くらべる量 ÷ もとにする量 × 100", h_rab: "値引き：新しい値段はもとの (100 − p) %。", h_rabR: "新しい値段は (100 − p) % ― その割合でわろう。", h_auf: "値上げ：新しい値段はもとの (100 + p) %。", h_aufR: "新しい値段は (100 + p) % ― その割合でわろう。", h_ver: "変化した量をもとの量でわって 100 をかけよう。", h_dreisatz: "まず 1 %、それから求める割合。" },
    pt: { st: ["Porcentagens simples", "Qualquer porcentagem", "Decimais e cálculo inverso"], a: ["Valor da porcentagem", "Valor base", "Taxa percentual", "Desconto", "Aumento de preço", "Variação em %"], klass: "Exercício clássico (tabela)",
      pw: "Quanto é {p} de {g}?", gw: "{p} são {w}. Qual é o valor base (100 %)?", ps: "Que porcentagem de {g} são {w}?",
      rab: "Um produto custa {g}. Há {p} de desconto. Quanto ele custa agora?", rabR: "Com {p} de desconto, um produto custa {w}. Quanto custava antes?",
      auf: "Um preço de {g} aumenta {p}. Qual é o novo preço?", aufR: "Depois de um aumento de {p}, algo custa {w}. Quanto custava antes?",
      verU: "Um preço sobe de {g} para {w}. Quantos por cento ele subiu?", verD: "Um preço cai de {g} para {w}. Quantos por cento ele caiu?",
      G: "valor base G", W: "valor W", p: "taxa p", neu: "preço novo", alt: "preço antigo", ein1: "1 % de {g} é {e}.", runde: "Arredonde para uma casa decimal.",
      h_pw: "Valor = base · taxa : 100", h_gw: "Base = valor · 100 : taxa", h_ps: "Taxa = valor : base · 100", h_rab: "Desconto: o preço novo é (100 − p) % do antigo.", h_rabR: "O preço novo é (100 − p) % – divida por essa parte.", h_auf: "Aumento: o preço novo é (100 + p) % do antigo.", h_aufR: "O preço novo é (100 + p) % – divida por essa parte.", h_ver: "Divida a variação pelo valor antigo e multiplique por 100.", h_dreisatz: "Regra de três: primeiro 1 %, depois a parte que você procura." },
    it: { st: ["Percentuali semplici", "Percentuali qualsiasi", "Decimali e calcolo inverso"], a: ["Valore percentuale", "Valore di base", "Percentuale", "Sconto", "Aumento di prezzo", "Variazione in %"], klass: "Esercizio classico (tabella)",
      pw: "Quanto è il {p} di {g}?", gw: "Il {p} vale {w}. Qual è il valore di base (100 %)?", ps: "Che percentuale di {g} è {w}?",
      rab: "Un articolo costa {g}. C’è uno sconto del {p}. Quanto costa adesso?", rabR: "Dopo uno sconto del {p} un articolo costa {w}. Quanto costava prima?",
      auf: "Un prezzo di {g} aumenta del {p}. Qual è il nuovo prezzo?", aufR: "Dopo un aumento del {p} qualcosa costa {w}. Quanto costava prima?",
      verU: "Un prezzo sale da {g} a {w}. Di quanti punti percentuali è salito?", verD: "Un prezzo scende da {g} a {w}. Di quanti punti percentuali è sceso?",
      G: "valore di base G", W: "valore percentuale W", p: "percentuale p", neu: "nuovo prezzo", alt: "vecchio prezzo", ein1: "L’1 % di {g} è {e}.", runde: "Arrotonda a una cifra decimale.",
      h_pw: "Valore = base · percentuale : 100", h_gw: "Base = valore · 100 : percentuale", h_ps: "Percentuale = valore : base · 100", h_rab: "Sconto: il nuovo prezzo è il (100 − p) % del vecchio.", h_rabR: "Il nuovo prezzo è il (100 − p) %: dividi per questa parte.", h_auf: "Aumento: il nuovo prezzo è il (100 + p) % del vecchio.", h_aufR: "Il nuovo prezzo è il (100 + p) %: dividi per questa parte.", h_ver: "Dividi la variazione per il valore vecchio, poi · 100.", h_dreisatz: "Proporzione: prima l’1 %, poi la parte che cerchi." }
  };
  // „Um wie viel Prozent“ heißt im Italienischen „di quanto per cento“ – Wortlaut oben bewusst einfach gehalten.
  P.it.verU = "Un prezzo sale da {g} a {w}. Di quanto per cento è salito?"; P.it.verD = "Un prezzo scende da {g} a {w}. Di quanto per cento è sceso?";
  function X(lang){ return P[lang] || P.de; }
  function tx(k, v, lang){ var s = X(lang)[k] != null ? X(lang)[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r2(x){ return Math.round(x * 100) / 100; }
  var Z = function(x, lang){ return window.MS_KARTE.zahl(x, lang, 2); };
  function eur(x, lang){ var s = Z(x, lang); return lang === "en" || lang === "zh" || lang === "ja" ? "€" + s : s + " €"; }
  function pz(x, lang){ return Z(x, lang) + " %"; }
  var ARTEN = ["pw", "gw", "ps", "rab", "auf", "ver"];

  function gen(st, art){
    var p, g, w;
    function nett(){   // p und g so, dass w „schön“ wird
      if(st === 1){ p = wahl([10, 20, 25, 50, 75, 5, 1]); g = wahl([20, 40, 60, 80, 100, 120, 200, 240, 400, 500, 800]); if(p === 75 || p === 25) g = 4 * rnd(5, 60); }
      else if(st === 2){ p = rnd(2, 95); g = 50 * rnd(1, 20); }
      else { p = wahl([2.5, 7.5, 12.5, 15, 17.5, 33, 45, 62.5, 3, 8]); g = 20 * rnd(2, 40); }
      w = r2(g * p / 100);
    }
    nett();
    switch(art){
      case "pw": return { ein: "zahl", lsg: w, g: g, p: p, tol: 0.005 };
      case "gw": return { ein: "zahl", lsg: g, g: g, p: p, w: w, tol: 0.005 };
      case "ps": return { ein: "zahl", lsg: p, g: g, w: w, einheit: "%", tol: 0.005 };
      case "rab": {
        var neu = r2(g * (100 - p) / 100);
        if(st === 3) return { ein: "zahl", rueck: true, lsg: g, p: p, w: neu, einheit: "€", tol: 0.01 };
        return { ein: "zahl", lsg: neu, g: g, p: p, einheit: "€", tol: 0.01 };
      }
      case "auf": {
        var neu2 = r2(g * (100 + p) / 100);
        if(st === 3) return { ein: "zahl", rueck: true, lsg: g, p: p, w: neu2, einheit: "€", tol: 0.01 };
        return { ein: "zahl", lsg: neu2, g: g, p: p, einheit: "€", tol: 0.01 };
      }
      default: {
        var runter = Math.random() < 0.5, q = st === 1 ? wahl([10, 20, 25, 50]) : st === 2 ? rnd(2, 60) : Math.round((rnd(15, 600) / 10) * 10) / 10;
        if(runter && q >= 100) q = 50;
        var b = r2(g * (runter ? 100 - q : 100 + q) / 100);
        var echt = Math.abs(b - g) / g * 100;
        return { ein: "zahl", lsg: Math.round(echt * 10) / 10, g: g, w: b, runter: runter, einheit: "%", tol: st === 3 ? 0.051 : 0.005, runden: st === 3 };
      }
    }
  }
  function frage(A, lang){
    var v = { p: pz(A.p, lang), g: A.art === "pw" || A.art === "gw" || A.art === "ps" ? Z(A.g, lang) : eur(A.g, lang), w: A.art === "pw" || A.art === "gw" || A.art === "ps" ? Z(A.w, lang) : eur(A.w, lang) };
    var k = { pw: "pw", gw: "gw", ps: "ps", rab: A.rueck ? "rabR" : "rab", auf: A.rueck ? "aufR" : "auf", ver: A.runter ? "verD" : "verU" }[A.art];
    return "<p>" + MS_KARTE.esc(tx(k, v, lang)) + (A.runden ? " " + MS_KARTE.esc(tx("runde", null, lang)) : "") + "</p>";
  }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr" dir="ltr">' + r + "</span></div>"; }
  function weg(A, lang){
    var z = function(x){ return Z(x, lang); }, e = MS_KARTE.esc, out = "";
    switch(A.art){
      case "pw": out += zeile(tx("W", null, lang), "W = G · p : 100 = " + z(A.g) + " · " + z(A.p) + " : 100 = <b>" + z(A.lsg) + "</b>"); break;
      case "gw": out += zeile(tx("G", null, lang), "G = W · 100 : p = " + z(A.w) + " · 100 : " + z(A.p) + " = <b>" + z(A.lsg) + "</b>"); break;
      case "ps": out += zeile(tx("p", null, lang), "p = W : G · 100 = " + z(A.w) + " : " + z(A.g) + " · 100 = <b>" + z(A.lsg) + " %</b>"); break;
      case "rab": case "auf": {
        var q = A.art === "rab" ? 100 - A.p : 100 + A.p;
        if(A.rueck) out += zeile(tx("alt", null, lang), z(A.w) + " : " + z(q / 100) + " = <b>" + z(A.lsg) + "</b>");
        else out += zeile(tx("neu", null, lang), z(A.g) + " · " + z(q) + " : 100 = " + z(A.g) + " · " + z(q / 100) + " = <b>" + z(A.lsg) + "</b>");
        break;
      }
      default: {
        var d = Math.abs(A.w - A.g);
        out += zeile(tx("p", null, lang), "|" + z(A.w) + " − " + z(A.g) + "| = " + z(d));
        out += zeile("", z(d) + " : " + z(A.g) + " · 100 = " + z(d / A.g * 100) + (A.runden ? " ≈ <b>" + z(A.lsg) + " %</b>" : " = <b>" + z(A.lsg) + " %</b>"));
      }
    }
    if(A.art === "pw" || ((A.art === "rab" || A.art === "auf") && !A.rueck)) out += zeile("1 %", e(tx("ein1", { g: z(A.g), e: z(A.g / 100) }, lang)));
    return out;
  }
  function hinweise(A, lang){
    var t = function(k){ return tx(k, null, lang); };
    switch(A.art){
      case "pw": return [t("h_pw"), tx("ein1", { g: Z(A.g, lang), e: Z(A.g / 100, lang) }, lang)];
      case "gw": return [t("h_gw"), t("h_dreisatz")];
      case "ps": return [t("h_ps"), t("h_dreisatz")];
      case "rab": return [t(A.rueck ? "h_rabR" : "h_rab")];
      case "auf": return [t(A.rueck ? "h_aufR" : "h_auf")];
      default: return [t("h_ver")];
    }
  }
  function antwortText(A, lang){ return Z(A.lsg, lang); }
  function start(){
    if(!window.MS_KARTE) return;
    var app = document.querySelector(".app"), lb = document.querySelector(".level-box"); if(!app || !lb || document.getElementById("prK")) return;
    var st0 = document.createElement("style");   // bisherige Tabelle nur als „Klassische Übung“
    st0.textContent = "body:not(.pr-klassisch) .level-box,body:not(.pr-klassisch) .kopf,body:not(.pr-klassisch) #aufgaben,body:not(.pr-klassisch) .buttons,body:not(.pr-klassisch) #ergebnis{display:none!important}";
    document.head.appendChild(st0);
    var lang = MS_KARTE.sprache();
    var K = MS_KARTE.neu({ host: lb.parentNode, vor: lb, id: "prK", typ: "math.prozent.mix", topics: ["dezimal-prozent"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(k, i){ var o = {}; for(var l in P) o[l] = P[l].a[i]; return { k: k, n: o }; }),
      gen: gen, frage: frage, weg: weg, hinweise: hinweise, antwortText: antwortText,
      extra: { n: (function(){ var o = {}; for(var l in P) o[l] = P[l].klass; return o; })(), an: function(){ document.body.classList.add("pr-klassisch"); }, aus: function(){ document.body.classList.remove("pr-klassisch"); } } });
    window.MS_PR_KARTE = K;
    // Runde/Wiederholen der alten Tabelle (math.prozent) → klassische Übung zeigen
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.prozent" && K) K.extra(true);
  }
  // sofort (vor /reiter.js, das die Karte in den Reiter „Üben“ einordnet); sonst nach dem Laden
  if(document.querySelector(".level-box")) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_PR_GEN = { gen: gen, weg: weg, frage: frage, hinweise: hinweise };
})();
