// packages/physics-core/eigen-groesse.js → /physics-core/eigen-groesse.js – 18.12.2026 (Wunsch Markus)
// Brücke zwischen „✏️ Eigene Aufgabe“ (/eigene-aufgabe.js, MS_EIGEN) und den Größen mit Einheit (/physics-core/groessen.js, MS_GR)
// für die Physik-Kacheln. Wird nach groessen.js und eigene-aufgabe.js geladen, vor den eigen.js der Kacheln.
//   MS_PH_EIGEN.feld(text, "km/h")        → Wert in SI (Zahl ohne Einheit = in der angegebenen Einheit) oder NaN
//   MS_PH_EIGEN.frage(label, si, "m/s", { stellen }) → Frage für MS_EIGEN: Antwort mit Einheit, jede passende Einheit zählt
//                                            (72 km/h = 20 m/s), Toleranz 1 %; fehlende/falsche Einheit → Hinweis statt „falsch“
//                                            o.nur = "km/h" → Antwort muss in genau dieser Einheit stehen (Umrechnen üben)
//   MS_PH_EIGEN.zeige(si, "m/s", stellen)  → „20 m/s“ (Dezimalzeichen je Sprache)
// Sprache: wie die Kachel (MS_CORE.sprache → window.MS_MATH_LANG), Sprachwechsel über MS_LANG.apply (eigene-aufgabe.js).
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.MS_GR) return;
  var TX = {
    de: { nur: "Bitte in der verlangten Einheit angeben, z. B. {b}.", ohne: "Bitte mit Einheit eingeben, z. B. {b}.", dim: "Diese Einheit passt nicht – gesucht ist eine Größe wie {b}.", unb: "Diese Einheit kenne ich nicht. Beispiel: {b}." },
    en: { nur: "Please give it in the unit asked for, e.g. {b}.", ohne: "Please include a unit, e.g. {b}.", dim: "That unit doesn’t fit – the answer is a quantity like {b}.", unb: "I don’t know that unit. Example: {b}." },
    es: { nur: "Escríbelo en la unidad pedida, p. ej. {b}.", ohne: "Escríbelo con unidad, p. ej. {b}.", dim: "Esa unidad no encaja: se busca una magnitud como {b}.", unb: "No conozco esa unidad. Ejemplo: {b}." },
    zh: { nur: "请用要求的单位，例如 {b}。", ohne: "请带上单位，例如 {b}。", dim: "这个单位不对——要求的量类似 {b}。", unb: "不认识这个单位。例如：{b}。" },
    fr: { nur: "Donne-le dans l’unité demandée, p. ex. {b}.", ohne: "Écris-le avec une unité, p. ex. {b}.", dim: "Cette unité ne convient pas – on cherche une grandeur comme {b}.", unb: "Je ne connais pas cette unité. Exemple : {b}." },
    ru: { nur: "Укажи в нужной единице, напр. {b}.", ohne: "Укажи единицу измерения, напр. {b}.", dim: "Эта единица не подходит — ищем величину вроде {b}.", unb: "Такой единицы я не знаю. Пример: {b}." },
    ar: { nur: "اكتبه بالوحدة المطلوبة، مثل {b}.", ohne: "اكتبه مع الوحدة، مثل {b}.", dim: "هذه الوحدة لا تناسب – المطلوب كمية مثل {b}.", unb: "لا أعرف هذه الوحدة. مثال: {b}." },
    ja: { nur: "指定された単位で答えてください（例：{b}）。", ohne: "単位をつけて入力してください（例：{b}）。", dim: "この単位は合いません。{b} のような量を答えます。", unb: "その単位はわかりません。例：{b}" },
    pt: { nur: "Dê na unidade pedida, ex. {b}.", ohne: "Digite com unidade, ex. {b}.", dim: "Essa unidade não serve – procura-se uma grandeza como {b}.", unb: "Não conheço essa unidade. Exemplo: {b}." },
    it: { nur: "Scrivilo nell’unità richiesta, es. {b}.", ohne: "Scrivilo con l’unità, es. {b}.", dim: "Questa unità non va bene – si cerca una grandezza come {b}.", unb: "Non conosco questa unità. Esempio: {b}." }
  };
  var LL = { de: 1, en: 1, es: 1, zh: 1, fr: 1, ru: 1, ar: 1, ja: 1, pt: 1, it: 1 };
  if(!window.MS_MATH_LANG && window.MS_CORE && MS_CORE.sprache) window.MS_MATH_LANG = MS_CORE.sprache(LL);
  function lang(){ return LL[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de"; }
  var t = MS_EIGEN.texte(TX);
  // Ohne feste Stellenzahl: etwa 5 gültige Ziffern (1765,8 J · 12,5 m/s · 0,000123 m), höchstens 12 Nachkommastellen
  // Sehr kleine/große Werte (unter 0,001 oder ab 10⁹ in der Zieleinheit) als Zehnerpotenz: „1,602 · 10⁻¹⁵ N“
  var HOCH = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function zeige(si, e, st){
    var d = MS_GR.einheit(e), x = d ? si / d.f : NaN;
    if(d && x !== 0 && isFinite(x) && (Math.abs(x) < 1e-3 || Math.abs(x) >= 1e9)){
      var ex = Math.floor(Math.log10(Math.abs(x))), m = Math.round(x / Math.pow(10, ex) * 1000) / 1000;
      if(Math.abs(m) >= 10){ m = Math.round(m / 10 * 1000) / 1000; ex += 1; }
      var ms = String(m); if(["en", "zh", "ja"].indexOf(lang()) < 0) ms = ms.replace(".", ",");
      return ms.replace("-", "−") + " · 10" + String(ex).split("").map(function(c){ return HOCH[c]; }).join("") + (d.sym === "°" ? "" : " ") + d.sym;
    }
    if(st == null){ var ax = d ? Math.abs(x) : 0; st = ax > 0 ? Math.max(0, Math.min(12, 4 - Math.floor(Math.log10(ax)))) : 0; }
    return MS_GR.zeige(si, e, { lang: lang(), stellen: st });
  }
  function feld(text, e){
    var s = String(text == null ? "" : text).trim(), r = MS_GR.lies(s, lang()), d = MS_GR.einheit(e);
    if(r.fehler === "einheit" && isFinite(r.zahl)) return r.zahl * d.f;
    if(r.fehler || !MS_GR.dimGleich(r.dim, d.dim)) return NaN;
    return r.si;
  }
  function frage(label, si, e, o){
    o = o || {}; var grund = "", d = MS_GR.einheit(e);
    return { art: "text", label: label, anzeige: function(){ return zeige(si, o.nur || e, o.stellen); },
      pruefe: function(roh){
        var r = MS_GR.vergleiche(String(roh), { si: si, dim: d.dim }, { lang: lang(), tol: o.tol == null ? 0.01 : o.tol });
        if(o.nur && r.grund !== "dimension" && !MS_GR.lies(String(roh), lang()).fehler && MS_GR.lies(String(roh), lang()).einheit !== MS_GR.einheit(o.nur).sym){ grund = "nur"; return null; }
        if(r.ok) return true;
        if(r.grund === "wert") return false;
        grund = r.grund === "dimension" ? "dim" : r.grund === "unbekannt" ? "unb" : "ohne"; return null;
      },
      fehler: function(){ return t(grund || "ohne", { b: "12 " + (o.nur ? MS_GR.einheit(o.nur).sym : d.sym) }); } };
  }
  // Zeile(n) für den Lösungsweg: jede Umformung in eine eigene Zeile (Wunsch Markus) – „A = B → C = D“ wird zu zwei Zeilen,
  // wenn links und rechts vom Pfeil eine Gleichung steht; sonst bleibt der Pfeil im Text („ρ ist kleiner → schwimmt“).
  // Zeilen mit Zahlen (Einsetzen mit Einheiten) bekommen data-nofz: der Formelsatz der Seite (/fliesstext-formeln.js) erkennt
  // „2000000 m/s · 0,005 T“ nicht als einen Ausdruck und würde die Zeile zerreißen; reine Formelzeilen („ΔT = Q : (c · m)“)
  // setzt er weiter mit Bruchstrich.
  // „E_kin“, „F_A“ → tiefgestellt (<sub>); in reinen Formelzeilen nur, wenn kein Bruch gesetzt werden muss
  function tief(x){ return String(x).replace(/([A-Za-zα-ωΔ])_([A-Za-z0-9]{1,4})/g, "$1<sub>$2</sub>"); }
  function z(s){
    s = tief(s);
    var nf = /[0-9]/.test(String(s).replace(/[₀-₉]/g, "")) ? ' data-nofz=""' : "";
    var teile = String(s).split(" → ");
    if(teile.length > 1 && teile.every(function(x){ return x.indexOf("=") >= 0; })) return teile.map(function(x, i){ return '<p class="z"' + (/[0-9]/.test(x.replace(/[₀-₉]/g, "")) ? ' data-nofz=""' : "") + ">" + (i ? "⇔ " : "") + x + "</p>"; }).join("");
    return '<p class="z"' + nf + ">" + s + "</p>";
  }

  // ---------- Rahmen für eine ganze Kachel (18./19.12.2026) ----------
  // MS_PH_EIGEN.kachel({ tx, bsp, hinweis, felder: { k: { e, ph, sym, ganz:[min,max], neg, opt:[[wert, textKey]…] } },
  //   arten: [{ k, braucht:[…], ziel, pruefe(g, H) → Meldung, rechne(g, H) → { fragen, weg:[Zeilen] } }] })
  // Feldarten: e = Größe mit Einheit (neg: auch 0/negativ) · ganz:[min,max] · dez:[min,max] Zahl ohne Einheit · text: freier Text · opt: Auswahl
  // Texte der Kachel (tx): a_<art> = Name der Art, f_<feld> = Feldname mit Einheit in Klammern, weitere frei.
  // Allgemeine Texte (hier, 10 Sprachen): Hilfe, Fehlermeldungen, „Gesucht“. hinweis = Schlüssel aus tx, der an die Hilfe angehängt wird.
  var STD = {
    de: { dez: "Bitte für {n} eine Zahl von {a} bis {z} eingeben.", hilfe: "Wähle, was gesucht ist, und gib die bekannten Größen ein – mit Einheit (z. B. {b}) oder ohne (dann gilt die Einheit in Klammern). Antworten bitte mit Einheit.", fehl: "Bitte für jede Größe eine passende Zahl eingeben (z. B. {b}).", art: "Gesucht", ganz: "Bitte für {n} eine ganze Zahl von {a} bis {z} eingeben." },
    en: { dez: "Please enter a number from {a} to {z} for {n}.", hilfe: "Choose what you’re looking for and type the known quantities – with a unit (e.g. {b}) or without (then the unit in brackets applies). Please answer with a unit.", fehl: "Please enter a suitable number for each quantity (e.g. {b}).", art: "Find", ganz: "Please enter a whole number from {a} to {z} for {n}." },
    es: { dez: "Para {n} escribe un número del {a} al {z}.", hilfe: "Elige qué se busca y escribe las magnitudes conocidas, con unidad (p. ej. {b}) o sin ella (vale la unidad entre paréntesis). Responde con unidad.", fehl: "Escribe un número adecuado para cada magnitud (p. ej. {b}).", art: "Se busca", ganz: "Para {n} escribe un número entero del {a} al {z}." },
    zh: { dez: "{n} 请输入 {a} 到 {z} 之间的数。", hilfe: "选择要求的量，再输入已知量——可以带单位（例如 {b}），也可以不带（则按括号里的单位）。答案请带单位。", fehl: "请为每个量输入合适的数（例如 {b}）。", art: "求", ganz: "{n} 请输入 {a} 到 {z} 的整数。" },
    fr: { dez: "Pour {n}, entre un nombre de {a} à {z}.", hilfe: "Choisis ce que tu cherches et entre les grandeurs connues – avec unité (p. ex. {b}) ou sans (l’unité entre parenthèses s’applique). Réponds avec une unité.", fehl: "Entre un nombre adapté pour chaque grandeur (p. ex. {b}).", art: "On cherche", ganz: "Pour {n}, entre un entier de {a} à {z}." },
    ru: { dez: "Для {n} введи число от {a} до {z}.", hilfe: "Выбери, что ищем, и введи известные величины — с единицей (напр. {b}) или без (тогда действует единица в скобках). Ответ — с единицей.", fehl: "Введи подходящее число для каждой величины (напр. {b}).", art: "Найти", ganz: "Для {n} введи целое число от {a} до {z}." },
    ar: { dez: "اكتب لـ {n} عددًا من {a} إلى {z}.", hilfe: "اختر المطلوب واكتب الكميات المعلومة – مع الوحدة (مثل {b}) أو بدونها (فتُعتمد الوحدة بين القوسين). أجب مع الوحدة.", fehl: "اكتب عددًا مناسبًا لكل كمية (مثل {b}).", art: "المطلوب", ganz: "اكتب لـ {n} عددًا صحيحًا من {a} إلى {z}." },
    ja: { dez: "{n} には {a}〜{z} の数を入力してください。", hilfe: "求めるものを選び、わかっている量を入力してください。単位つき（例：{b}）でも、単位なし（かっこ内の単位とみなす）でも OK。答えは単位をつけて。", fehl: "それぞれの量に合う数を入力してください（例：{b}）。", art: "求めるもの", ganz: "{n} には {a}〜{z} の整数を入力してください。" },
    pt: { dez: "Para {n} digite um número de {a} a {z}.", hilfe: "Escolha o que se procura e digite as grandezas conhecidas – com unidade (ex. {b}) ou sem (vale a unidade entre parênteses). Responda com unidade.", fehl: "Digite um número adequado para cada grandeza (ex. {b}).", art: "Procura-se", ganz: "Para {n} digite um número inteiro de {a} a {z}." },
    it: { dez: "Per {n} scrivi un numero da {a} a {z}.", hilfe: "Scegli cosa si cerca e scrivi le grandezze note – con unità (es. {b}) o senza (vale l’unità tra parentesi). Rispondi con l’unità.", fehl: "Scrivi un numero adatto per ogni grandezza (es. {b}).", art: "Si cerca", ganz: "Per {n} scrivi un numero intero da {a} a {z}." }
  };
  function kachel(cfg){
    var TXM = {}; Object.keys(STD).forEach(function(l){ TXM[l] = Object.assign({}, STD[l], (cfg.tx || {})[l] || {}); });
    // Beschriftungen sind reiner Text: „E_kin“ → „Eₖᵢₙ“, wenn es alle Zeichen tiefgestellt gibt (sonst bleibt „F_A“)
    var UT = { a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ", "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
    var tk0 = MS_EIGEN.texte(TXM), tk = function(k, v){ return String(tk0(k, v)).replace(/([A-Za-zα-ω])_([a-z0-9]{1,4})(?![A-Za-z0-9])/g, function(m, a, b){ return b.split("").every(function(c){ return UT[c]; }) ? a + b.split("").map(function(c){ return UT[c]; }).join("") : m; }); };
    var F = cfg.felder, ARTEN = {}, B = MS_EIGEN.bdi;
    cfg.arten.forEach(function(a){ ARTEN[a.k] = a; });
    var start = cfg.arten[0].k;
    function art(w){ return ARTEN[w && w.art] ? w.art : start; }
    var H = {
      t: tk, B: B, zeige: zeige, z: z, n: function(x, st){ var f = Math.pow(10, st == null ? 4 : st); return MS_EIGEN.zahlTxt(Math.round(x * f) / f); },
      Z: function(si, e, st){ return zeige(si, e, st); },
      frage: function(lab, si, e, o){ return frage(typeof lab === "function" ? lab : function(){ return tk(lab); }, si, e, o); },
      zahl: function(lab, soll, tol){ return { art: "zahl", label: function(){ return tk(lab); }, soll: soll, toleranz: tol || 0 }; },
      wahl: function(lab, soll, opt){ return { art: "wahl", label: function(){ return tk(lab); }, soll: soll, optionen: function(){ return opt.map(function(o){ return [o[0], tk(o[1])]; }); } }; }
    };
    var felder = [{ k: "art", label: function(){ return tk("art"); }, optionen: function(){ return cfg.arten.map(function(a){ return [a.k, tk("a_" + a.k)]; }); }, wert: start }];
    if(cfg.arten.length < 2) felder = [];
    Object.keys(F).forEach(function(k){
      var f = F[k], d = { k: k, label: function(){ return tk("f_" + k); }, sichtbar: function(w){ return ARTEN[art(w)].braucht.indexOf(k) >= 0; } };
      if(f.opt){ d.optionen = function(){ return f.opt.map(function(o){ return [o[0], tk(o[1])]; }); }; d.wert = f.opt[0][0]; } else d.ph = f.ph;
      felder.push(d);
    });
    MS_EIGEN.ueben({
      hilfe: function(){ return tk("hilfe", { b: cfg.bsp }) + (cfg.hinweis ? " " + tk(cfg.hinweis) : ""); },
      felder: felder,
      erstelle: function(w){
        var a = ARTEN[art(w)], g = {}, auf = [];
        a.braucht.forEach(function(k){
          var f = F[k], roh = w[k];
          if(f.opt){ g[k] = roh != null && roh !== "" ? roh : f.opt[0][0]; auf.push(tk((f.opt.filter(function(o){ return o[0] === g[k]; })[0] || f.opt[0])[1])); return; }
          if(f.ganz){ var n = Number(String(roh == null ? "" : roh).trim()); if(!Number.isInteger(n) || n < f.ganz[0] || n > f.ganz[1]) throw { meldung: tk("ganz", { n: f.sym || k, a: f.ganz[0], z: f.ganz[1] }) }; g[k] = n; auf.push(B((f.sym || k) + " = " + n)); return; }
          if(f.text){ var tx = String(roh == null ? "" : roh).trim(); if(!tx) throw { meldung: tk("fehl", { b: cfg.bsp }) }; g[k] = tx; auf.push(B((f.sym || k) + " = " + tx)); return; }
          if(f.dez){ var dz = MS_EIGEN.liesZahl(String(roh == null ? "" : roh)); if(!isFinite(dz) || dz < f.dez[0] || dz > f.dez[1]) throw { meldung: tk("dez", { n: f.sym || k, a: MS_EIGEN.zahlTxt(f.dez[0]), z: MS_EIGEN.zahlTxt(f.dez[1]) }) }; g[k] = dz; auf.push(B((f.sym || k) + " = " + MS_EIGEN.zahlTxt(dz))); return; }
          var x = feld(roh, f.e);
          if(!isFinite(x) || (!f.neg && !(x > 0))) throw { meldung: tk("fehl", { b: cfg.bsp }) };
          g[k] = x; auf.push(B((f.sym || k) + " = " + zeige(x, f.e, f.st == null ? 4 : f.st)));
        });
        if(a.pruefe){ var m = a.pruefe(g, H); if(m) throw { meldung: m }; }
        var r = a.rechne(g, H);
        var punkt = ["en", "zh", "ja"].indexOf(lang()) >= 0;   // feste Zahlen im Weg („9,81 N/kg“) mit Dezimalpunkt
        return { aufgabe: auf.join(", ") + " → " + a.ziel, fragen: r.fragen, weg: r.weg.map(function(x){ return z(punkt ? String(x).replace(/(\d),(\d)/g, "$1.$2") : x); }).join("") };
      }
    });
  }

  window.MS_PH_EIGEN = { feld: feld, frage: frage, zeige: zeige, lang: lang, z: z, kachel: kachel };
})();
