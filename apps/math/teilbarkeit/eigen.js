// teilbarkeit/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Zahl → Primfaktorzerlegung und Anzahl der Teiler selbst bestimmen → prüfen → Lösungsweg (fortgesetztes Teilen, Teilerliste).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib eine ganze Zahl von 2 bis 1 000 000 ein. Zerlege sie in Primfaktoren (z. B. 2 · 2 · 3 oder 2^2 · 3) und zähle ihre Teiler.", z: "Zahl:", fehl: "Bitte eine ganze Zahl von 2 bis 1 000 000 eingeben.", pf: "Primfaktorzerlegung:", an: "Anzahl der Teiler:", fz: "Bitte als Produkt von Primzahlen schreiben, z. B. 2 · 2 · 3 oder 2^2 · 3.", auf: "Zerlege {n} in Primfaktoren und zähle die Teiler.", w1: "Immer durch die kleinste Primzahl teilen, die aufgeht:", w2: "Alle Teiler:", prim: "{n} ist eine Primzahl." },
    en: { hilfe: "Type a whole number from 2 to 1,000,000. Write it as a product of primes (e.g. 2 · 2 · 3 or 2^2 · 3) and count its divisors.", z: "Number:", fehl: "Please type a whole number from 2 to 1,000,000.", pf: "Prime factorisation:", an: "Number of divisors:", fz: "Please write a product of primes, e.g. 2 · 2 · 3 or 2^2 · 3.", auf: "Write {n} as a product of primes and count its divisors.", w1: "Always divide by the smallest prime that goes in:", w2: "All divisors:", prim: "{n} is a prime number." },
    es: { hilfe: "Escribe un número entero de 2 a 1 000 000. Descomponlo en factores primos (p. ej. 2 · 2 · 3 o 2^2 · 3) y cuenta sus divisores.", z: "Número:", fehl: "Escribe un número entero de 2 a 1 000 000.", pf: "Factorización en primos:", an: "Número de divisores:", fz: "Escríbelo como producto de primos, p. ej. 2 · 2 · 3 o 2^2 · 3.", auf: "Descompón {n} en factores primos y cuenta sus divisores.", w1: "Divide siempre por el primo más pequeño que sea exacto:", w2: "Todos los divisores:", prim: "{n} es un número primo." },
    zh: { hilfe: "输入一个 2 到 1 000 000 的整数。把它分解质因数（例如 2 · 2 · 3 或 2^2 · 3），并数一数它有几个因数。", z: "数：", fehl: "请输入 2 到 1 000 000 的整数。", pf: "分解质因数：", an: "因数的个数：", fz: "请写成质数的乘积，例如 2 · 2 · 3 或 2^2 · 3。", auf: "把 {n} 分解质因数，并数出它的因数个数。", w1: "每次除以能整除的最小质数：", w2: "所有因数：", prim: "{n} 是质数。" },
    fr: { hilfe: "Tape un nombre entier de 2 à 1 000 000. Décompose-le en facteurs premiers (p. ex. 2 · 2 · 3 ou 2^2 · 3) et compte ses diviseurs.", z: "Nombre :", fehl: "Tape un nombre entier de 2 à 1 000 000.", pf: "Décomposition en facteurs premiers :", an: "Nombre de diviseurs :", fz: "Écris un produit de nombres premiers, p. ex. 2 · 2 · 3 ou 2^2 · 3.", auf: "Décompose {n} en facteurs premiers et compte ses diviseurs.", w1: "Toujours diviser par le plus petit nombre premier qui tombe juste :", w2: "Tous les diviseurs :", prim: "{n} est un nombre premier." },
    ru: { hilfe: "Введи целое число от 2 до 1 000 000. Разложи его на простые множители (напр. 2 · 2 · 3 или 2^2 · 3) и посчитай его делители.", z: "Число:", fehl: "Введи целое число от 2 до 1 000 000.", pf: "Разложение на простые множители:", an: "Количество делителей:", fz: "Запиши произведением простых чисел, напр. 2 · 2 · 3 или 2^2 · 3.", auf: "Разложи {n} на простые множители и посчитай делители.", w1: "Всегда делим на наименьшее простое число, на которое делится:", w2: "Все делители:", prim: "{n} — простое число." },
    ar: { hilfe: "اكتب عددًا صحيحًا من 2 إلى 1 000 000. حلّله إلى عوامل أولية (مثل 2 · 2 · 3 أو 2^2 · 3) وعُدّ قواسمه.", z: "العدد:", fehl: "اكتب عددًا صحيحًا من 2 إلى 1 000 000.", pf: "التحليل إلى عوامل أولية:", an: "عدد القواسم:", fz: "اكتبه كحاصل ضرب أعداد أولية، مثل 2 · 2 · 3 أو 2^2 · 3.", auf: "حلّل {n} إلى عوامل أولية وعُدّ قواسمه.", w1: "اقسم دائمًا على أصغر عدد أولي يقسمه:", w2: "كل القواسم:", prim: "{n} عدد أولي." },
    ja: { hilfe: "2〜1 000 000 の整数を入力してください。素因数分解し（例：2 · 2 · 3 または 2^2 · 3）、約数の個数を数えよう。", z: "数：", fehl: "2〜1 000 000 の整数を入力してください。", pf: "素因数分解：", an: "約数の個数：", fz: "素数のかけ算で書いてください。例：2 · 2 · 3、2^2 · 3", auf: "{n} を素因数分解し、約数の個数を数えよう。", w1: "割り切れるいちばん小さい素数で割っていく：", w2: "すべての約数：", prim: "{n} は素数です。" },
    pt: { hilfe: "Digite um número inteiro de 2 a 1 000 000. Decomponha em fatores primos (ex. 2 · 2 · 3 ou 2^2 · 3) e conte os divisores.", z: "Número:", fehl: "Digite um número inteiro de 2 a 1 000 000.", pf: "Fatoração em primos:", an: "Número de divisores:", fz: "Escreva como produto de primos, ex. 2 · 2 · 3 ou 2^2 · 3.", auf: "Decomponha {n} em fatores primos e conte os divisores.", w1: "Divida sempre pelo menor primo que dá exato:", w2: "Todos os divisores:", prim: "{n} é um número primo." },
    it: { hilfe: "Scrivi un numero intero da 2 a 1 000 000. Scomponilo in fattori primi (es. 2 · 2 · 3 o 2^2 · 3) e conta i suoi divisori.", z: "Numero:", fehl: "Scrivi un numero intero da 2 a 1 000 000.", pf: "Scomposizione in fattori primi:", an: "Numero di divisori:", fz: "Scrivi un prodotto di numeri primi, es. 2 · 2 · 3 o 2^2 · 3.", auf: "Scomponi {n} in fattori primi e conta i divisori.", w1: "Dividi sempre per il primo più piccolo che va:", w2: "Tutti i divisori:", prim: "{n} è un numero primo." }
  });
  var B = MS_EIGEN.bdi;
  function zerlege(n){ var f = [], p = 2; while(n > 1 && p * p <= n){ while(n % p === 0){ f.push(p); n /= p; } p++; } if(n > 1) f.push(n); return f; }
  function hoch(e){ return String(e).split("").map(function(c){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; }).join(""); }
  // Eingabe „2 · 2 · 3“, „2^2*3“, „2²·3“ → sortierte Liste oder null
  function liesF(roh){
    var s = String(roh).replace(/\s+/g, "").replace(/[·×x*∙⋅]/g, "*").replace(/²/g, "^2").replace(/³/g, "^3");
    if(!/^\d+(\^\d+)?(\*\d+(\^\d+)?)*$/.test(s)) return null;
    var out = []; s.split("*").forEach(function(t0){ var m = t0.split("^"), b = +m[0], e = m[1] ? +m[1] : 1; for(var i = 0; i < e && i < 40; i++) out.push(b); });
    return out.sort(function(a, b){ return a - b; });
  }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "n", label: function(){ return t("z"); }, ph: "360", zahl: true }],
    erstelle: function(w){
      var s = String(w.n).replace(/[\s.']/g, ""); if(!/^\d+$/.test(s) || +s < 2 || +s > 1e6) throw { meldung: t("fehl") };
      var n = +s, f = zerlege(n), T = []; for(var d = 1; d <= n; d++){ if(d * d > n) break; if(n % d === 0){ T.push(d); if(d * d !== n) T.push(n / d); } }
      T.sort(function(a, b){ return a - b; });
      var rest = n, weg = '<p class="z">' + t("w1") + "<br>";
      f.forEach(function(p){ weg += B(rest + " : " + p + " = " + (rest / p)) + "<br>"; rest /= p; });
      var grp = {}; f.forEach(function(p){ grp[p] = (grp[p] || 0) + 1; });
      var kurz = Object.keys(grp).map(function(p){ return p + (grp[p] > 1 ? hoch(grp[p]) : ""); }).join(" · ");
      weg += "<b>" + B(n + " = " + f.join(" · ") + (f.length > 1 && kurz !== f.join(" · ") ? " = " + kurz : "")) + "</b></p>";
      if(f.length === 1) weg += '<p class="z">' + t("prim", { n: n }) + "</p>";
      weg += '<p class="z">' + t("w2") + " " + B(T.join(", ")) + " → " + T.length + "</p>";
      return { aufgabe: t("auf", { n: B(String(n)) }), weg: weg,
        fragen: [{ label: function(){ return t("pf"); }, art: "text", soll: f.join(" · "), anzeige: f.join(" · "), fehler: function(){ return t("fz"); },
                   pruefe: function(roh){ var L = liesF(roh); if(!L) return null; return L.join(",") === f.join(","); } },
                 { label: function(){ return t("an"); }, art: "zahl", soll: T.length }] };
    }
  });
})();
