// /groessen/aufbau.js – 10.12.2026 (Wunsch Markus): „Größen umwandeln“ an die neueren Kacheln angleichen
//  1) Reiter „Erklärung“ und „Üben“ (Erklärung: Vorsilben, So funktioniert das Umrechnen, Selbst umrechnen;
//     Üben: Größenart, Stufe, sieben Aufgaben, Aus dem Alltag)
//  2) Stufen Leicht / Mittel / Schwer (Mittel = bisherige Aufgaben)
//  3) Vorsilben erklärt: kilo = griechisch „tausend“, milli = lateinisch „tausend“ (→ Tausendstel) usw.
// Nur Umsortieren und Ergänzen – die Logik der Seite (neueAufgaben, pruefen, loesungen) bleibt.
(function(){
  "use strict";
  function $(id){ return document.getElementById(id); }
  var TX = {
    de: { erkl: "Erklärung", ueben: "Üben", stufe: "Stufe:", s1: "Leicht", s2: "Mittel", s3: "Schwer",
      vsH: "Was bedeuten kilo, zenti und milli?", vsT: "Die Vorsilben vor den Einheiten kommen aus dem Griechischen und Lateinischen. Sie sagen, mit welcher Zahl man die Grundeinheit (Meter, Gramm, Liter …) malnimmt oder durch welche man teilt.",
      kVs: "Vorsilbe", kZ: "Zeichen", kBed: "bedeutet", kHer: "kommt von", kBsp: "Beispiele", gr: "griechisch", la: "lateinisch",
      w: { kilo: "tausend", hekto: "hundert", deka: "zehn", dezi: "der Zehnte", zenti: "hundert", milli: "tausend", mikro: "klein", mega: "groß", giga: "Riese" },
      merk: "Eselsbrücke: Die griechischen Vorsilben (kilo, hekto, deka) machen die Einheit größer – die lateinischen (dezi, zenti, milli) machen sie kleiner.",
      extra: "Übrigens: „Ar“ kommt vom lateinischen „area“ (Fläche), „Hektar“ = hekto + Ar = 100 a. „Liter“ kommt vom griechischen „litra“ (ein Gewicht)." },
    en: { erkl: "Explanation", ueben: "Practice", stufe: "Level:", s1: "Easy", s2: "Medium", s3: "Hard",
      vsH: "What do kilo, centi and milli mean?", vsT: "The prefixes in front of units come from Greek and Latin. They tell you which number the base unit (metre, gram, litre …) is multiplied or divided by.",
      kVs: "Prefix", kZ: "Symbol", kBed: "means", kHer: "comes from", kBsp: "Examples", gr: "Greek", la: "Latin",
      w: { kilo: "thousand", hekto: "hundred", deka: "ten", dezi: "the tenth", zenti: "hundred", milli: "thousand", mikro: "small", mega: "large", giga: "giant" },
      merk: "Memory aid: the Greek prefixes (kilo, hecto, deca) make the unit bigger – the Latin ones (deci, centi, milli) make it smaller.",
      extra: "By the way: “are” comes from the Latin “area”, “hectare” = hecto + are = 100 a. “Litre” comes from the Greek “litra” (a weight)." },
    es: { erkl: "Explicación", ueben: "Practicar", stufe: "Nivel:", s1: "Fácil", s2: "Medio", s3: "Difícil",
      vsH: "¿Qué significan kilo, centi y mili?", vsT: "Los prefijos delante de las unidades vienen del griego y del latín. Indican por qué número se multiplica o divide la unidad básica (metro, gramo, litro…).",
      kVs: "Prefijo", kZ: "Símbolo", kBed: "significa", kHer: "viene de", kBsp: "Ejemplos", gr: "griego", la: "latín",
      w: { kilo: "mil", hekto: "cien", deka: "diez", dezi: "el décimo", zenti: "cien", milli: "mil", mikro: "pequeño", mega: "grande", giga: "gigante" },
      merk: "Truco: los prefijos griegos (kilo, hecto, deca) hacen la unidad más grande; los latinos (deci, centi, mili), más pequeña.",
      extra: "Por cierto: «área» viene del latín «area» (superficie); «hectárea» = hecto + área = 100 a. «Litro» viene del griego «litra» (un peso)." },
    zh: { erkl: "讲解", ueben: "练习", stufe: "难度：", s1: "简单", s2: "中等", s3: "难",
      vsH: "kilo、centi 和 milli 是什么意思？", vsT: "单位前面的词头来自希腊语和拉丁语。它们说明基本单位（米、克、升……）要乘以或除以哪个数。",
      kVs: "词头", kZ: "符号", kBed: "意思", kHer: "来自", kBsp: "例子", gr: "希腊语", la: "拉丁语",
      w: { kilo: "一千", hekto: "一百", deka: "十", dezi: "第十", zenti: "一百", milli: "一千", mikro: "小", mega: "大", giga: "巨人" },
      merk: "记忆小窍门：希腊语词头（kilo、hekto、deka）让单位变大，拉丁语词头（dezi、zenti、milli）让单位变小。",
      extra: "另外：“公亩（Ar）”来自拉丁语 area（面积），“公顷（Hektar）”= hekto + Ar = 100 公亩。“升（Liter）”来自希腊语 litra（一种重量单位）。" },
    fr: { erkl: "Explication", ueben: "S’entraîner", stufe: "Niveau :", s1: "Facile", s2: "Moyen", s3: "Difficile",
      vsH: "Que veulent dire kilo, centi et milli ?", vsT: "Les préfixes devant les unités viennent du grec et du latin. Ils indiquent par quel nombre on multiplie ou divise l’unité de base (mètre, gramme, litre…).",
      kVs: "Préfixe", kZ: "Symbole", kBed: "signifie", kHer: "vient de", kBsp: "Exemples", gr: "grec", la: "latin",
      w: { kilo: "mille", hekto: "cent", deka: "dix", dezi: "le dixième", zenti: "cent", milli: "mille", mikro: "petit", mega: "grand", giga: "géant" },
      merk: "Astuce : les préfixes grecs (kilo, hecto, déca) rendent l’unité plus grande – les latins (déci, centi, milli) la rendent plus petite.",
      extra: "D’ailleurs : « are » vient du latin « area » (surface), « hectare » = hecto + are = 100 a. « Litre » vient du grec « litra » (un poids)." },
    ru: { erkl: "Объяснение", ueben: "Тренировка", stufe: "Уровень:", s1: "Лёгкий", s2: "Средний", s3: "Трудный",
      vsH: "Что значат кило, санти и милли?", vsT: "Приставки перед единицами пришли из греческого и латыни. Они показывают, на какое число умножают или делят основную единицу (метр, грамм, литр …).",
      kVs: "Приставка", kZ: "Знак", kBed: "значит", kHer: "происходит от", kBsp: "Примеры", gr: "греческое", la: "латинское",
      w: { kilo: "тысяча", hekto: "сто", deka: "десять", dezi: "десятый", zenti: "сто", milli: "тысяча", mikro: "малый", mega: "большой", giga: "великан" },
      merk: "Подсказка: греческие приставки (кило, гекто, дека) делают единицу больше, латинские (деци, санти, милли) – меньше.",
      extra: "Кстати: «ар» – от латинского «area» (площадь), «гектар» = гекто + ар = 100 а. «Литр» – от греческого «litra» (мера веса)." },
    ar: { erkl: "شرح", ueben: "تمرين", stufe: "المستوى:", s1: "سهل", s2: "متوسط", s3: "صعب",
      vsH: "ماذا تعني كيلو وسنتي وملّي؟", vsT: "البادئات أمام الوحدات تأتي من اليونانية واللاتينية. وهي تبيّن العدد الذي نضرب فيه الوحدة الأساسية (متر، غرام، لتر …) أو نقسم عليه.",
      kVs: "البادئة", kZ: "الرمز", kBed: "معناها", kHer: "أصلها", kBsp: "أمثلة", gr: "يوناني", la: "لاتيني",
      w: { kilo: "ألف", hekto: "مئة", deka: "عشرة", dezi: "العاشر", zenti: "مئة", milli: "ألف", mikro: "صغير", mega: "كبير", giga: "عملاق" },
      merk: "للتذكّر: البادئات اليونانية (كيلو، هكتو، ديكا) تكبّر الوحدة – واللاتينية (ديسي، سنتي، ملّي) تصغّرها.",
      extra: "بالمناسبة: «آر» من اللاتينية «area» (مساحة)، و«هكتار» = هكتو + آر = 100 آر. و«لتر» من اليونانية «litra» (وحدة وزن)." },
    ja: { erkl: "説明", ueben: "練習", stufe: "レベル：", s1: "やさしい", s2: "ふつう", s3: "むずかしい",
      vsH: "キロ・センチ・ミリってどういう意味？", vsT: "単位の前につく接頭語は、ギリシャ語とラテン語から来ています。もとの単位（メートル・グラム・リットル …）に何をかけるか、何でわるかを表します。",
      kVs: "接頭語", kZ: "記号", kBed: "意味", kHer: "由来", kBsp: "例", gr: "ギリシャ語", la: "ラテン語",
      w: { kilo: "千", hekto: "百", deka: "十", dezi: "十番目", zenti: "百", milli: "千", mikro: "小さい", mega: "大きい", giga: "巨人" },
      merk: "覚え方：ギリシャ語の接頭語（キロ・ヘクト・デカ）は単位を大きく、ラテン語の接頭語（デシ・センチ・ミリ）は小さくします。",
      extra: "ちなみに：「アール」はラテン語の area（面積）から、「ヘクタール」= ヘクト + アール = 100 a。「リットル」はギリシャ語の litra（重さの単位）から来ています。" },
    pt: { erkl: "Explicação", ueben: "Praticar", stufe: "Nível:", s1: "Fácil", s2: "Médio", s3: "Difícil",
      vsH: "O que significam quilo, centi e mili?", vsT: "Os prefixos antes das unidades vêm do grego e do latim. Dizem por que número se multiplica ou divide a unidade base (metro, grama, litro …).",
      kVs: "Prefixo", kZ: "Símbolo", kBed: "significa", kHer: "vem de", kBsp: "Exemplos", gr: "grego", la: "latim",
      w: { kilo: "mil", hekto: "cem", deka: "dez", dezi: "o décimo", zenti: "cem", milli: "mil", mikro: "pequeno", mega: "grande", giga: "gigante" },
      merk: "Truque: os prefixos gregos (quilo, hecto, deca) tornam a unidade maior – os latinos (deci, centi, mili) tornam-na menor.",
      extra: "Já agora: «are» vem do latim «area» (superfície), «hectare» = hecto + are = 100 a. «Litro» vem do grego «litra» (um peso)." },
    it: { erkl: "Spiegazione", ueben: "Esercizi", stufe: "Livello:", s1: "Facile", s2: "Medio", s3: "Difficile",
      vsH: "Che cosa vogliono dire chilo, centi e milli?", vsT: "I prefissi davanti alle unità vengono dal greco e dal latino. Dicono per quale numero si moltiplica o si divide l’unità base (metro, grammo, litro …).",
      kVs: "Prefisso", kZ: "Simbolo", kBed: "significa", kHer: "viene da", kBsp: "Esempi", gr: "greco", la: "latino",
      w: { kilo: "mille", hekto: "cento", deka: "dieci", dezi: "il decimo", zenti: "cento", milli: "mille", mikro: "piccolo", mega: "grande", giga: "gigante" },
      merk: "Trucco: i prefissi greci (chilo, etto, deca) rendono l’unità più grande – quelli latini (deci, centi, milli) la rendono più piccola.",
      extra: "A proposito: «ara» viene dal latino «area» (superficie), «ettaro» = etto + ara = 100 a. «Litro» viene dal greco «litra» (un peso)." }
  };
  // Vorsilbe, Zeichen, Faktor, Sprache, Ursprungswort, Beispiele
  var VS = [
    ["giga", "G", "· 1 000 000 000", "gr", "gígas", "GB"], ["mega", "M", "· 1 000 000", "gr", "mégas", "MB, MW"],
    ["kilo", "k", "· 1000", "gr", "chílioi", "km, kg"], ["hekto", "h", "· 100", "gr", "hekatón", "ha, hl"], ["deka", "da", "· 10", "gr", "déka", "dag"],
    ["dezi", "d", ": 10", "la", "decimus", "dm, dl"], ["zenti", "c", ": 100", "la", "centum", "cm, cl"], ["milli", "m", ": 1000", "la", "mille", "mm, ml, mg"],
    ["mikro", "µ", ": 1 000 000", "gr", "mikrós", "µm, µg"]
  ];

  var VS_N = {"de": ["giga", "mega", "kilo", "hekto", "deka", "dezi", "zenti", "milli", "mikro"], "en": ["giga", "mega", "kilo", "hecto", "deca", "deci", "centi", "milli", "micro"], "es": ["giga", "mega", "kilo", "hecto", "deca", "deci", "centi", "mili", "micro"], "fr": ["giga", "méga", "kilo", "hecto", "déca", "déci", "centi", "milli", "micro"], "it": ["giga", "mega", "chilo", "etto", "deca", "deci", "centi", "milli", "micro"], "pt": ["giga", "mega", "quilo", "hecto", "deca", "deci", "centi", "mili", "micro"], "ru": ["гига", "мега", "кило", "гекто", "дека", "деци", "санти", "милли", "микро"], "zh": ["giga", "mega", "kilo", "hecto", "deca", "deci", "centi", "milli", "micro"], "ja": ["ギガ", "メガ", "キロ", "ヘクト", "デカ", "デシ", "センチ", "ミリ", "マイクロ"], "ar": ["giga", "mega", "kilo", "hecto", "deca", "deci", "centi", "milli", "micro"]}, VS_AUS = {"de": "Ausnahme: mikro ist griechisch und macht trotzdem kleiner – es heißt ja „klein“.", "en": "Exception: micro is Greek but still makes it smaller – it means “small”.", "es": "Excepción: micro es griego y aun así hace más pequeño: significa «pequeño».", "zh": "例外：micro 来自希腊语，却让单位变小——它的意思就是“小”。", "fr": "Exception : micro est grec mais rend quand même plus petit – il signifie « petit ».", "ru": "Исключение: микро – греческая приставка, но делает меньше: она и значит «малый».", "ar": "استثناء: مايكرو يونانية لكنها تصغّر – فمعناها «صغير».", "ja": "例外：マイクロはギリシャ語ですが小さくします――意味が「小さい」だからです。", "pt": "Exceção: micro é grego, mas torna mais pequeno – significa «pequeno».", "it": "Eccezione: micro è greco ma rende più piccolo – significa «piccolo»."};
  function sprache(){ return (typeof lang !== "undefined" && TX[lang]) ? lang : "de"; }
  function tx(){ return TX[sprache()]; }

  // ---------- Stufen ----------
  var stufe = 2; try { stufe = +localStorage.getItem("msGroessenStufe") || 2; } catch(e){}
  function r(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function w(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
  // Leicht: nur benachbarte Einheiten, ganze Zahlen. Schwer: zwei und mehr Stufen, Kommazahlen.
  var LEICHT = {
    laenge: [["m", "dm", function(){ return r(2, 9); }], ["dm", "cm", function(){ return r(2, 9); }], ["cm", "mm", function(){ return r(2, 9); }], ["km", "m", function(){ return r(2, 9); }], ["cm", "dm", function(){ return r(2, 9) * 10; }], ["m", "km", function(){ return r(2, 9) * 1000; }]],
    flaeche: [["m²", "dm²", function(){ return r(2, 9); }], ["dm²", "cm²", function(){ return r(2, 9); }], ["cm²", "dm²", function(){ return r(2, 9) * 100; }], ["km²", "ha", function(){ return r(2, 9); }]],
    volumen: [["l", "ml", function(){ return r(2, 9); }], ["ml", "l", function(){ return r(2, 9) * 1000; }]],
    masse: [["kg", "g", function(){ return r(2, 9); }], ["t", "kg", function(){ return r(2, 9); }], ["g", "kg", function(){ return r(2, 9) * 1000; }], ["g", "mg", function(){ return r(2, 9); }]],
    zeit: [["h", "min", function(){ return r(2, 9); }], ["min", "s", function(){ return r(2, 9); }], ["min", "h", function(){ return r(2, 6) * 60; }], ["s", "min", function(){ return r(2, 9) * 60; }]]
  };
  var SCHWER = {
    laenge: [["km", "cm", function(){ return w([0.25, 0.04, 1.5, 0.007, 2.35]); }], ["mm", "m", function(){ return w([45, 1250, 7, 380]); }], ["cm", "km", function(){ return w([50000, 125000, 2500]); }], ["dm", "km", function(){ return w([350, 12, 4800]); }], ["m", "mm", function(){ return w([0.05, 1.234, 0.009]); }]],
    flaeche: [["ha", "m²", function(){ return w([0.5, 2.75, 0.04]); }], ["cm²", "m²", function(){ return w([250, 4500, 75]); }], ["mm²", "dm²", function(){ return w([500, 12000, 35]); }], ["km²", "m²", function(){ return w([0.3, 1.25, 0.005]); }], ["m²", "ha", function(){ return w([500, 12500, 75]); }]],
    volumen: [["ml", "l", function(){ return w([7, 35, 1250, 5]); }], ["l", "ml", function(){ return w([0.035, 1.25, 0.005, 2.4]); }]],
    masse: [["mg", "kg", function(){ return w([500, 2500, 75000]); }], ["t", "g", function(){ return w([0.005, 0.25, 1.2]); }], ["g", "t", function(){ return w([7500, 250000, 50]); }], ["kg", "mg", function(){ return w([0.003, 0.25]); }]],
    zeit: [["h", "s", function(){ return w([1.5, 0.25, 2, 0.1]); }], ["s", "h", function(){ return w([5400, 900, 10800, 1800]); }], ["min", "h", function(){ return w([45, 90, 150, 15]); }], ["h", "min", function(){ return w([0.75, 2.5, 1.2, 0.1]); }]]
  };
  function aufgabeAus(paare, kat){
    var p = w(paare), wert = p[2](), F = FACTORS[kat];
    return { given: formatZahl(wert) + " " + p[0], teile: [{ ziel: p[1], loesung: rund(wert * F[p[0]] / F[p[1]], 8) }] };
  }
  function gen(TAB){
    var kats = aktuell === "gemischt" ? Object.keys(TAB) : [aktuell];
    return Array.from({ length: 7 }, function(){ var k = w(kats); return aufgabeAus(TAB[k], k); });
  }
  // ---------- Aufgaben-Engine (15.12.2026): ein Blatt mit 7 Aufgaben = eine Aufgabe; Stufe = leicht/normal/schwer, die Kategorie steckt im Startwert ----------
  var KATS = ["laenge", "flaeche", "volumen", "masse", "zeit", "gemischt", "mehrfach"];
  function basisBlatt(kat){
    switch(kat){
      case "laenge": return genEinfach(LAENGE_PAARE, FACTORS.laenge); case "flaeche": return genEinfach(FLAECHE_PAARE, FACTORS.flaeche);
      case "volumen": return genEinfach(VOLUMEN_PAARE, FACTORS.volumen); case "masse": return genEinfach(GEWICHT_PAARE, FACTORS.masse);
      case "zeit": return genZeit(); case "gemischt": return genGemischt(); default: return genMehrfach();
    }
  }
  function erzeugeBlatt(kat, st){
    if(st === 2 || kat === "mehrfach") return { kat: kat, aufgaben: basisBlatt(kat) };
    var alt = aktuell; aktuell = kat; try { return { kat: kat, aufgaben: gen(st === 1 ? LEICHT : SCHWER) }; } finally { aktuell = alt; }
  }
  function zahlLesen(s){ s = String(s == null ? "" : s).trim(); return s === "" ? NaN : Number(s.replace(",", ".")); }
  var HINW = { laenge: "1 km = 1000 m · 1 m = 10 dm = 100 cm = 1000 mm", flaeche: "1 km² = 100 ha · 1 ha = 10 000 m² · 1 m² = 100 dm² = 10 000 cm²", volumen: "1 l = 1000 ml",
    masse: "1 t = 1000 kg · 1 kg = 1000 g · 1 g = 1000 mg", zeit: "1 h = 60 min · 1 min = 60 s" };
  var G_TASK = window.MS_TASK ? MS_TASK.register({ id: "math.groessen", topics: ["groessen"], levels: [1, 2, 3], hinweisAnker: "#neu",
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeBlatt(KATS[seed % KATS.length], level); }); },
    check: function(A, e){ var w = Array.isArray(e) ? e : String(e == null ? "" : e).split(";"); if(w.length !== A.aufgaben.length) return { ok: false, ungueltig: "leer" };
      return { ok: A.aufgaben.every(function(a, i){ var tl = String(w[i]).split("&"); return tl.length === a.teile.length && a.teile.every(function(teil, j){ return Math.abs(zahlLesen(tl[j]) - teil.loesung) < 1e-8; }); }) }; },
    answer: function(A){ return A.aufgaben.map(function(a){ return a.teile.map(function(teil){ return teil.loesung; }).join("&"); }).join(";"); },
    hints: function(A){ return ['<bdi dir="ltr">' + (HINW[A.kat] || [HINW.laenge, HINW.masse, HINW.zeit].join(" · ")) + "</bdi>"]; }
  }) : null;
  var blatt = null, nurSprache = false, neuGewollt = false;
  // Neue Blätter nur auf Wunsch (Kategorie, Stufe, „Neue Aufgaben“); ein Sprachwechsel beschriftet dasselbe Blatt neu
  $("kategorieBox").addEventListener("click", function(){ neuGewollt = true; }, true);
  $("neu").addEventListener("click", function(){ neuGewollt = true; window.neueAufgaben(); });   // der Knopf ruft sonst nur die Grundfassung (ohne Stufe)
  function zeigeBlatt(){
    var t = T();
    $("aufgaben").innerHTML = aufgaben.map(function(a, i){
      return '<div class="aufgabe"><div class="nummer">' + (i + 1) + '.</div><div class="vorgegeben">' + a.given + '</div><div class="gleich">=</div><div class="eingabe-gruppe">' + a.teile.map(function(teil){
        return '<input class="antwort" type="text" inputmode="decimal" aria-label="' + (a.teile.length > 1 ? t.antwortAriaLabelTeil(i + 1, teil.ziel) : t.antwortAriaLabel(i + 1)) + '" placeholder="? ' + teil.ziel + '">'; }).join("") + "</div></div>";
    }).join("");
    $("ergebnis").textContent = "";
    document.querySelectorAll(".kategorie").forEach(function(b){ b.classList.toggle("aktiv", b.dataset.kategorie === aktuell); });
  }
  window.neueAufgaben = function(){
    if(!G_TASK) return;
    var gleichesBlatt = blatt && blatt.__t && (nurSprache || !neuGewollt); neuGewollt = false;
    if(gleichesBlatt){   // Sprachwechsel: dasselbe Blatt neu beschriften (Zahlenformat)
      var tt = blatt.__t; blatt = MS_TASK.mitSeed(tt.seed, function(){ return erzeugeBlatt(KATS[tt.seed % KATS.length], tt.level); }); Object.defineProperty(blatt, "__t", { value: tt, enumerable: false, writable: true });
    } else {
      var kat = KATS.indexOf(aktuell), sd = Math.floor(Math.random() * 1e8) * KATS.length + kat;
      blatt = MS_TASK.erzeuge(G_TASK.id, { level: stufe, seed: (MS_TASK.vorgabe() && !MS_TASK.vorgabe().benutzt && MS_TASK.vorgabe().type === G_TASK.id) ? null : sd });
      if(blatt.__t.level !== stufe){ stufe = blatt.__t.level; texte(); }
    }
    aktuell = blatt.kat; aufgaben = blatt.aufgaben; zeigeBlatt();
  };
  // Melden: „Prüfen“ zählt, wenn alles ausgefüllt ist; „Lösungen“ zählt als gezeigt
  $("pruefen").addEventListener("click", function(){
    if(!blatt || !blatt.__t) return; var inp = [].slice.call(document.querySelectorAll("#aufgaben .antwort"));
    if(inp.some(function(i){ return !i.value.trim(); })) return;
    MS_TASK.melde(blatt, document.querySelectorAll("#aufgaben .antwort.falsch").length === 0);
  });
  $("loesung").addEventListener("click", function(){ if(blatt && blatt.__t) MS_TASK.melde(blatt, false, { shown: true }); });

  // ---------- Aufbau: Reiter + Stufenwahl + Vorsilben ----------
  var css = document.createElement("style");
  css.textContent = ".gr-tabs{display:flex;gap:4px;justify-content:center;margin:0 auto 14px;background:#e3eefc;border-radius:999px;padding:4px;width:fit-content;max-width:100%;flex-wrap:wrap}" +
    ".gr-tabs button{font:700 16px system-ui,sans-serif;padding:8px 20px;border-radius:999px;border:0;background:transparent;color:#1565c0;cursor:pointer}.gr-tabs button[aria-selected=\"true\"]{background:#1565c0;color:#fff}" +
    ".gr-stufe{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:4px 0 12px;font:700 15px system-ui,sans-serif;color:#1a2233}" +
    ".gr-stufe button{font:700 15px system-ui,sans-serif;padding:7px 14px;border-radius:999px;border:2px solid #b0b0b8;background:#fff;color:#1a2233;cursor:pointer}.gr-stufe button[aria-pressed=\"true\"]{border-color:#f59e0b;background:#fef3c7;color:#7c2d12}" +
    ".vs-karte{background:#fff;border:2px solid #b0b0b8;border-radius:16px;padding:14px 16px;margin:0 0 18px}.vs-karte h2{margin:0 0 6px;color:#1565c0;font-size:21px}.vs-karte p{margin:6px 0;line-height:1.5}" +
    ".vs-tab{width:100%;border-collapse:collapse;margin:8px 0;font-size:15.5px}.vs-tab th,.vs-tab td{border-bottom:1.5px solid #d6dbe4;padding:6px 8px;text-align:start}.vs-tab th{background:#f1f5fb;color:#1a2233}" +
    ".vs-tab td b{color:#7c2d12;font-size:17px}.vs-tab .gr td:nth-child(4){color:#b45309}.vs-tab .la td:nth-child(4){color:#0f766e}.vs-tab td i{font-style:italic;font-weight:700}" +
    ".vs-merk{background:#fffbeb;border-inline-start:4px solid #f59e0b;padding:8px 12px;border-radius:8px;font-weight:600}" +
    "@media (max-width:620px){.vs-tab{font-size:13.5px}.vs-tab th:nth-child(2),.vs-tab td:nth-child(2){display:none}}";
  document.head.appendChild(css);
  var info = $("infoText"), main = info.parentNode;
  var tabs = document.createElement("div"); tabs.className = "gr-tabs"; tabs.setAttribute("role", "tablist");
  tabs.innerHTML = '<button type="button" role="tab" data-t="erkl"></button><button type="button" role="tab" data-t="ueben"></button>';
  main.insertBefore(tabs, info);
  var vs = document.createElement("section"); vs.className = "vs-karte"; vs.id = "vsKarte";
  var st = document.createElement("div"); st.className = "gr-stufe"; st.innerHTML = '<span></span><button type="button" data-s="1"></button><button type="button" data-s="2"></button><button type="button" data-s="3"></button>';
  var kb = $("kategorieBox"); kb.parentNode.insertBefore(st, kb.nextSibling);
  st.addEventListener("click", function(e){ var b = e.target.closest("button"); if(!b) return; stufe = +b.dataset.s; try { localStorage.setItem("msGroessenStufe", String(stufe)); } catch(x){} texte(); neuGewollt = true; neueAufgaben(); });
  // Teile den Reitern zuordnen (später eingefügte Teile wie der Alltag-Knopf landen bei ihren Nachbarn)
  var UEBEN = ["infoText", "kategorieBox", "rechnerBox", "grEigen"], tab = "ueben";
  try { tab = localStorage.getItem("msGroessenTab") || (location.hash === "#erkl" ? "erkl" : "ueben"); } catch(e){}
  function zeigeTab(k){
    tab = k; try { localStorage.setItem("msGroessenTab", k); } catch(e){}
    tabs.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.t === k ? "true" : "false"); });
    var erkl = [vs, $("erkKarte"), $("eigenKarte")], ueb = UEBEN.map($).concat([st, document.querySelector(".merkhilfe"), document.querySelector(".msa-knopf")]);
    erkl.forEach(function(e){ if(e) e.style.display = k === "erkl" ? "" : "none"; });
    ueb.forEach(function(e){ if(e) e.style.display = k === "ueben" ? "" : "none"; });
  }
  tabs.addEventListener("click", function(e){ var b = e.target.closest("button"); if(b) zeigeTab(b.dataset.t); });
  function texte(){
    var T2 = tx();
    tabs.querySelector('[data-t="erkl"]').textContent = T2.erkl; tabs.querySelector('[data-t="ueben"]').textContent = T2.ueben;
    st.querySelector("span").textContent = T2.stufe;
    st.querySelectorAll("button").forEach(function(b){ b.textContent = T2["s" + b.dataset.s]; b.setAttribute("aria-pressed", +b.dataset.s === stufe ? "true" : "false"); });
    vs.dir = sprache() === "ar" ? "rtl" : "ltr";
    vs.innerHTML = "<h2>" + T2.vsH + "</h2><p>" + T2.vsT + '</p><table class="vs-tab"><thead><tr><th>' + T2.kVs + "</th><th>" + T2.kZ + "</th><th>" + T2.kBed + "</th><th>" + T2.kHer + "</th><th>" + T2.kBsp + "</th></tr></thead><tbody>" +
      VS.map(function(v, i){ return '<tr class="' + v[3] + '"><td><b>' + ((VS_N[sprache()] || VS_N.de)[i]) + "</b></td><td>" + v[1] + '</td><td dir="ltr">' + v[2] + "</td><td>" + T2[v[3]] + " <i>" + v[4] + "</i> = " + T2.w[v[0]] + '</td><td dir="ltr">' + v[5] + "</td></tr>"; }).join("") +
      '</tbody></table><p class="vs-merk">' + T2.merk + " " + (VS_AUS[sprache()] || VS_AUS.de) + "</p><p>" + T2.extra + "</p>";
  }
  // Sprachwechsel der Seite mitnehmen
  var altSet = window.setLang; window.setLang = function(l){ nurSprache = true; try { altSet(l); } finally { nurSprache = false; } texte(); zeigeTab(tab); };
  function start(){
    // Reihenfolge in „Erklärung“: Vorsilben → So funktioniert das Umrechnen → Selbst umrechnen
    var eig = $("eigenKarte"), erk = $("erkKarte"), anker = eig || erk || $("rechnerBox").nextSibling;
    if(anker && anker.parentNode){ anker.parentNode.insertBefore(vs, anker); if(erk && eig) eig.parentNode.insertBefore(erk, eig); }
    var v = window.MS_TASK && MS_TASK.vorgabe(); if((v && v.type === "math.groessen") || /[?&]tab=ueben/.test(location.search)) tab = "ueben";   // Runde/Wiederholen
    texte(); zeigeTab(tab); neueAufgaben();
    // „Ausprobieren“ in den Alltagsbeispielen lädt „Selbst umrechnen“ → dafür zur Erklärung wechseln
    var g = window.MS_GROESSE; if(g && g.laden && !g.laden.__tab){ var alt = g.laden; g.laden = function(x){ zeigeTab("erkl"); return alt.apply(this, arguments); }; g.laden.__tab = true; }
    setTimeout(function(){ zeigeTab(tab); }, 600);   // Alltag-Knopf kommt später dazu
  }
  if(document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
