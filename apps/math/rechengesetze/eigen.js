// rechengesetze/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigener Rechenausdruck mit Zahlen (+ − · : ^ und Klammern) → selbst ausrechnen → prüfen → Lösungsweg Schritt für Schritt
// nach der Reihenfolge Klammer → Potenz → Punkt → Strich, Gleichrangiges von links nach rechts (je Zeile ein Rechenschritt-Rang).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib eine Rechnung mit Zahlen ein, z. B. 2 + 3 · (4 − 1)^2 oder 48 : 4 : 2 − 3. Erlaubt: + − · : ( ) und ^ für Potenzen, Kommazahlen. Rechne selbst und prüfe dein Ergebnis.", f: "Rechnung:", fehl: "Das verstehe ich nicht. Beispiel: 2 + 3 · (4 − 1)^2", null: "Durch 0 kann man nicht teilen.", ohnex: "Bitte nur Zahlen, kein x.", erg: "Ergebnis:", kl: "Klammer zuerst", po: "Potenz vor Punkt", pu: "Punkt vor Strich", st: "Strich – von links nach rechts", li: "von links nach rechts" },
    en: { hilfe: "Type a calculation with numbers, e.g. 2 + 3 · (4 − 1)^2 or 48 : 4 : 2 − 3. Allowed: + − · : ( ), ^ for powers, decimals. Work it out yourself and check your result.", f: "Calculation:", fehl: "I don’t understand that. Example: 2 + 3 · (4 − 1)^2", null: "You can’t divide by 0.", ohnex: "Numbers only, please – no x.", erg: "Result:", kl: "brackets first", po: "powers before × and ÷", pu: "× and ÷ before + and −", st: "+ and − – from left to right", li: "from left to right" },
    es: { hilfe: "Escribe una operación con números, p. ej. 2 + 3 · (4 − 1)^2 o 48 : 4 : 2 − 3. Se permite: + − · : ( ), ^ para potencias, decimales. Calcúlala tú y comprueba el resultado.", f: "Operación:", fehl: "No lo entiendo. Ejemplo: 2 + 3 · (4 − 1)^2", null: "No se puede dividir entre 0.", ohnex: "Solo números, sin x.", erg: "Resultado:", kl: "primero el paréntesis", po: "potencia antes que · y :", pu: "· y : antes que + y −", st: "+ y − de izquierda a derecha", li: "de izquierda a derecha" },
    zh: { hilfe: "输入一个只有数字的算式，例如 2 + 3 · (4 − 1)^2 或 48 : 4 : 2 − 3。可用：+ − · : ( )，^ 表示乘方，小数。自己算，再检查结果。", f: "算式：", fehl: "看不懂。例子：2 + 3 · (4 − 1)^2", null: "不能除以 0。", ohnex: "请只用数字，不要 x。", erg: "结果：", kl: "先算括号", po: "先乘方再乘除", pu: "先乘除后加减", st: "加减从左到右", li: "从左到右" },
    fr: { hilfe: "Tape un calcul avec des nombres, p. ex. 2 + 3 · (4 − 1)^2 ou 48 : 4 : 2 − 3. Autorisé : + − · : ( ), ^ pour les puissances, décimaux. Calcule toi-même et vérifie ton résultat.", f: "Calcul :", fehl: "Je ne comprends pas. Exemple : 2 + 3 · (4 − 1)^2", null: "On ne peut pas diviser par 0.", ohnex: "Seulement des nombres, pas de x.", erg: "Résultat :", kl: "parenthèses d’abord", po: "puissances avant · et :", pu: "· et : avant + et −", st: "+ et − de gauche à droite", li: "de gauche à droite" },
    ru: { hilfe: "Введи пример с числами, напр. 2 + 3 · (4 − 1)^2 или 48 : 4 : 2 − 3. Можно: + − · : ( ), ^ для степени, десятичные. Посчитай сам и проверь ответ.", f: "Пример:", fehl: "Не понимаю. Пример: 2 + 3 · (4 − 1)^2", null: "На 0 делить нельзя.", ohnex: "Только числа, без x.", erg: "Ответ:", kl: "сначала скобки", po: "степень раньше · и :", pu: "· и : раньше + и −", st: "+ и − слева направо", li: "слева направо" },
    ar: { hilfe: "اكتب عملية بالأعداد، مثل 2 + 3 · (4 − 1)^2 أو 48 : 4 : 2 − 3. المسموح: + − · : ( ) و ^ للقوى، وأعداد عشرية. احسبها بنفسك وتحقّق من النتيجة.", f: "العملية:", fehl: "لم أفهم ذلك. مثال: 2 + 3 · (4 − 1)^2", null: "لا يمكن القسمة على 0.", ohnex: "أعداد فقط من فضلك، بلا x.", erg: "النتيجة:", kl: "الأقواس أولًا", po: "القوى قبل · و :", pu: "· و : قبل + و −", st: "+ و − من اليسار إلى اليمين", li: "من اليسار إلى اليمين" },
    ja: { hilfe: "数だけの計算を入力してください（例：2 + 3 · (4 − 1)^2、48 : 4 : 2 − 3）。使えるもの：+ − · : ( )、累乗は ^、小数。自分で計算して答え合わせしよう。", f: "計算：", fehl: "読み取れません。例：2 + 3 · (4 − 1)^2", null: "0 で割ることはできません。", ohnex: "数だけにしてください（x は使えません）。", erg: "答え：", kl: "かっこが先", po: "累乗はかけ算・わり算より先", pu: "かけ算・わり算はたし算・ひき算より先", st: "たし算・ひき算は左から", li: "左から順に" },
    pt: { hilfe: "Digite uma conta com números, ex. 2 + 3 · (4 − 1)^2 ou 48 : 4 : 2 − 3. Permitido: + − · : ( ), ^ para potências, decimais. Calcule você mesmo e verifique o resultado.", f: "Conta:", fehl: "Não entendi. Exemplo: 2 + 3 · (4 − 1)^2", null: "Não se pode dividir por 0.", ohnex: "Só números, sem x.", erg: "Resultado:", kl: "parênteses primeiro", po: "potência antes de · e :", pu: "· e : antes de + e −", st: "+ e − da esquerda para a direita", li: "da esquerda para a direita" },
    it: { hilfe: "Scrivi un calcolo con numeri, es. 2 + 3 · (4 − 1)^2 o 48 : 4 : 2 − 3. Consentito: + − · : ( ), ^ per le potenze, decimali. Calcolalo da solo e verifica il risultato.", f: "Calcolo:", fehl: "Non capisco. Esempio: 2 + 3 · (4 − 1)^2", null: "Non si può dividere per 0.", ohnex: "Solo numeri, niente x.", erg: "Risultato:", kl: "prima le parentesi", po: "potenze prima di · e :", pu: "· e : prima di + e −", st: "+ e − da sinistra a destra", li: "da sinistra a destra" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi;
  // ---------- Parser → Baum { z } | { op, l, r, kl } (kl = stand in Klammern) ----------
  function parse(text){
    var s = String(text).replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[·×*∙⋅]/g, "*").replace(/[:÷/]/g, ":").replace(/,/g, ".").replace(/²/g, "^2").replace(/³/g, "^3");
    if(/[a-zA-Z]/.test(s)) throw { meldung: t("ohnex") };
    if(!s || s.length > 80 || /[^0-9.+\-*:^()]/.test(s)) throw { meldung: t("fehl") };
    var i = 0;
    function zahl(){ var m = /^\d+(\.\d+)?/.exec(s.slice(i)); if(!m) throw { meldung: t("fehl") }; i += m[0].length; return { z: Number(m[0]) }; }
    function atom(){
      if(s[i] === "("){ i++; var e = summe(); if(s[i] !== ")") throw { meldung: t("fehl") }; i++; e = kopie(e); e.kl = true; return e; }
      return zahl();
    }
    // Minus vor einer Potenz gehört nicht zur Basis: −3² = −(3²) = −9
    function potenz(){
      if(s[i] === "-"){ i++; var p = potenz(); if(p.z != null && !p.kl) return { z: -p.z }; return { op: "*", l: { z: -1 }, r: p, vz: true }; }
      var b = atom(); if(s[i] === "^"){ i++; var e = potenz(); return { op: "^", l: b, r: e }; } return b; }
    function produkt(){ var l = potenz(); while(s[i] === "*" || s[i] === ":"){ var o = s[i++]; l = { op: o, l: l, r: potenz() }; } return l; }
    function summe(){ var l = produkt(); while(s[i] === "+" || s[i] === "-"){ var o = s[i++]; l = { op: o, l: l, r: produkt() }; } return l; }
    var b = summe(); if(i !== s.length) throw { meldung: t("fehl") }; return b;
  }
  function kopie(n){ var o = {}; for(var k in n) o[k] = n[k]; return o; }
  var RANG = { "^": 3, "*": 2, ":": 2, "+": 1, "-": 1 };
  function zt(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  function text(n, oben){
    if(n.z != null){ var s0 = n.z < 0 && oben ? "(" + Z(n.z) + ")" : Z(n.z); return n.kl && n.z < 0 && !oben ? "(" + Z(n.z) + ")" : s0; }
    if(n.vz) return "−" + text(n.r, true);
    var o = { "*": " · ", ":": " : ", "+": " + ", "-": " − ", "^": "^" }[n.op];
    var l = text(n.l, n.op !== "+" && n.op !== "-" ? true : false), r = text(n.r, true);
    if(n.op === "^"){ if(n.r.z != null && Number.isInteger(n.r.z) && n.r.z >= 0 && !n.r.kl){ o = ""; r = String(n.r.z).split("").map(function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); } else { o = "^"; } }
    var h = l + o + r; return n.kl ? "(" + h + ")" : h;
  }
  // Höchster Rang reduzierbarer Knoten (beide Kinder Zahlen): Klammertiefe zuerst, dann ^, Punkt, Strich
  function sammle(n, tiefe, L){ if(n.z != null) return; var d = tiefe + (n.kl ? 1 : 0); if(n.l.z != null && n.r.z != null) L.push({ n: n, p: d * 10 + RANG[n.op] }); sammle(n.l, d, L); sammle(n.r, d, L); }
  function rechne(n){ var a = n.l.z, b = n.r.z; if(n.op === ":" && b === 0) throw { meldung: t("null") };
    return n.op === "+" ? a + b : n.op === "-" ? a - b : n.op === "*" ? a * b : n.op === ":" ? a / b : Math.pow(a, b); }
  function schritt(baum){
    var L = []; sammle(baum, 0, L); if(!L.length) return null;
    var max = Math.max.apply(null, L.map(function(x){ return x.p; })), wahl = L.filter(function(x){ return x.p === max; }), art = max >= 10 ? "kl" : max % 10 === 3 ? "po" : max % 10 === 2 ? "pu" : "st";
    function ersetze(n){ if(n.z != null) return n; for(var k = 0; k < wahl.length; k++) if(wahl[k].n === n){ var v = Math.round(rechne(n) * 1e10) / 1e10; return { z: v }; }   // Klammer fällt weg, sobald nur noch eine Zahl drinsteht
      var m = kopie(n); m.l = ersetze(n.l); m.r = ersetze(n.r); return m; }
    return { baum: ersetze(baum), art: art };
  }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "r", label: function(){ return t("f"); }, ph: "2 + 3 · (4 − 1)^2", breit: true }],
    erstelle: function(w){
      var b = parse(w.r), zeilen = [], n = 0;
      if(b.z != null) throw { meldung: t("fehl") };
      var start = text(b, false), cur = b;
      while(cur.z == null && n++ < 30){ var r = schritt(cur); if(!r) break; cur = r.baum; var tx = text(cur, false); if(tx !== (zeilen.length ? zeilen[zeilen.length - 1].txt : start)) zeilen.push({ art: r.art, txt: tx }); }
      var v = cur.z;
      var weg = '<p class="z">' + B(start) + "</p>" + zeilen.map(function(z){ return '<p class="z">' + B("= " + z.txt) + ' <span style="opacity:.8">(' + t(z.art) + ")</span></p>"; }).join("");
      return { aufgabe: B(start + " = ?"), fragen: [{ art: "zahl", label: function(){ return t("erg"); }, soll: v }], weg: weg };
    }
  });
})();
