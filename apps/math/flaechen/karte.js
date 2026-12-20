// flaechen/karte.js – 20.12.2026: Umfang & Flächen in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Ganze Zahlen · 2 Kommazahlen & Einheiten · 3 Rückwärts & zusammengesetzt
// Arten:  Rechteck & Quadrat · Dreieck · Parallelogramm & Trapez · Kreis · Zusammengesetzt · Umfang
(function(){
  "use strict";
  var P = {
    de: { st: ["Ganze Zahlen", "Kommazahlen & Einheiten", "Rückwärts & zusammengesetzt"], a: ["Rechteck & Quadrat", "Dreieck", "Parallelogramm & Trapez", "Kreis", "Zusammengesetzt", "Umfang"],
      A: "Berechne den Flächeninhalt.", Ar: "Der Flächeninhalt ist {f}. Berechne die fehlende Größe {x}.", U: "Berechne den Umfang.",
      rechteck: "Rechteck mit a = {a} und b = {b}", quadrat: "Quadrat mit a = {a}", dreieck: "Dreieck mit Grundseite g = {g} und Höhe h = {h}", para: "Parallelogramm mit g = {g} und h = {h}", trapez: "Trapez mit a = {a}, c = {c} und h = {h}", kreis: "Kreis mit Radius r = {r}", kreisD: "Kreis mit Durchmesser d = {d}",
      L: "L-Form: ein Rechteck {a} × {b}, aus dem an einer Ecke ein Rechteck {c} × {d} herausgeschnitten ist", haus: "Hausform: ein Quadrat mit Seite {a} und darauf ein Dreieck mit Höhe {h}", ring: "Kreisring mit Außenradius {R} und Innenradius {r}",
      dreiU: "Dreieck mit den Seiten {a}, {b} und {c}", inEinheit: "Gib das Ergebnis in {e} an.", pi: "Rechne mit π ≈ 3,14 und runde auf zwei Nachkommastellen.",
      h_recht: "A = a · b, U = 2 · (a + b); Quadrat: A = a², U = 4a", h_drei: "A = g · h : 2", h_para: "Parallelogramm: A = g · h; Trapez: A = (a + c) · h : 2", h_kreis: "A = π · r², U = 2 · π · r = π · d", h_zus: "In bekannte Teilflächen zerlegen, dann addieren oder abziehen.", h_umf: "Umfang = Summe aller Seitenlängen; Einheiten vorher angleichen (1 m = 100 cm)." },
    en: { st: ["Whole numbers", "Decimals & units", "Backwards & composite"], a: ["Rectangle & square", "Triangle", "Parallelogram & trapezium", "Circle", "Composite", "Perimeter"],
      A: "Calculate the area.", Ar: "The area is {f}. Find the missing length {x}.", U: "Calculate the perimeter.",
      rechteck: "Rectangle with a = {a} and b = {b}", quadrat: "Square with a = {a}", dreieck: "Triangle with base g = {g} and height h = {h}", para: "Parallelogram with g = {g} and h = {h}", trapez: "Trapezium with a = {a}, c = {c} and h = {h}", kreis: "Circle with radius r = {r}", kreisD: "Circle with diameter d = {d}",
      L: "L-shape: a rectangle {a} × {b} with a rectangle {c} × {d} cut out of one corner", haus: "House shape: a square with side {a} with a triangle of height {h} on top", ring: "Annulus with outer radius {R} and inner radius {r}",
      dreiU: "Triangle with sides {a}, {b} and {c}", inEinheit: "Give the result in {e}.", pi: "Use π ≈ 3.14 and round to two decimal places.",
      h_recht: "A = a · b, P = 2 · (a + b); square: A = a², P = 4a", h_drei: "A = g · h : 2", h_para: "Parallelogram: A = g · h; trapezium: A = (a + c) · h : 2", h_kreis: "A = π · r², C = 2 · π · r = π · d", h_zus: "Split into known shapes, then add or subtract.", h_umf: "Perimeter = sum of all sides; convert units first (1 m = 100 cm)." },
    es: { st: ["Números enteros", "Decimales y unidades", "Al revés y compuestas"], a: ["Rectángulo y cuadrado", "Triángulo", "Paralelogramo y trapecio", "Círculo", "Figuras compuestas", "Perímetro"],
      A: "Calcula el área.", Ar: "El área es {f}. Halla la longitud que falta {x}.", U: "Calcula el perímetro.",
      rechteck: "Rectángulo con a = {a} y b = {b}", quadrat: "Cuadrado con a = {a}", dreieck: "Triángulo con base g = {g} y altura h = {h}", para: "Paralelogramo con g = {g} y h = {h}", trapez: "Trapecio con a = {a}, c = {c} y h = {h}", kreis: "Círculo de radio r = {r}", kreisD: "Círculo de diámetro d = {d}",
      L: "Forma de L: un rectángulo {a} × {b} al que se le quita en una esquina un rectángulo {c} × {d}", haus: "Forma de casa: un cuadrado de lado {a} con un triángulo de altura {h} encima", ring: "Corona circular con radio exterior {R} e interior {r}",
      dreiU: "Triángulo de lados {a}, {b} y {c}", inEinheit: "Da el resultado en {e}.", pi: "Usa π ≈ 3,14 y redondea a dos decimales.",
      h_recht: "A = a · b, P = 2 · (a + b); cuadrado: A = a², P = 4a", h_drei: "A = g · h : 2", h_para: "Paralelogramo: A = g · h; trapecio: A = (a + c) · h : 2", h_kreis: "A = π · r², L = 2 · π · r = π · d", h_zus: "Descompón en figuras conocidas y suma o resta.", h_umf: "Perímetro = suma de todos los lados; iguala antes las unidades (1 m = 100 cm)." },
    zh: { st: ["整数", "小数与单位", "反求与组合图形"], a: ["长方形与正方形", "三角形", "平行四边形与梯形", "圆", "组合图形", "周长"],
      A: "求面积。", Ar: "面积是 {f}。求所缺的长度 {x}。", U: "求周长。",
      rechteck: "长方形，a = {a}，b = {b}", quadrat: "正方形，a = {a}", dreieck: "三角形，底 g = {g}，高 h = {h}", para: "平行四边形，g = {g}，h = {h}", trapez: "梯形，a = {a}，c = {c}，h = {h}", kreis: "圆，半径 r = {r}", kreisD: "圆，直径 d = {d}",
      L: "L 形：从 {a} × {b} 的长方形一角剪去 {c} × {d} 的长方形", haus: "房子形：边长 {a} 的正方形上面加一个高 {h} 的三角形", ring: "圆环，外半径 {R}，内半径 {r}",
      dreiU: "三角形，三边为 {a}、{b} 和 {c}", inEinheit: "结果用 {e} 表示。", pi: "π 取 3.14，结果保留两位小数。",
      h_recht: "A = a · b，C = 2 · (a + b)；正方形：A = a²，C = 4a", h_drei: "A = g · h ÷ 2", h_para: "平行四边形：A = g · h；梯形：A = (a + c) · h ÷ 2", h_kreis: "A = π · r²，C = 2 · π · r = π · d", h_zus: "分成熟悉的图形，再相加或相减。", h_umf: "周长 = 所有边长之和；先统一单位（1 米 = 100 厘米）。" },
    fr: { st: ["Nombres entiers", "Décimaux et unités", "À l’envers et figures composées"], a: ["Rectangle et carré", "Triangle", "Parallélogramme et trapèze", "Disque", "Figures composées", "Périmètre"],
      A: "Calcule l’aire.", Ar: "L’aire vaut {f}. Calcule la longueur manquante {x}.", U: "Calcule le périmètre.",
      rechteck: "Rectangle avec a = {a} et b = {b}", quadrat: "Carré avec a = {a}", dreieck: "Triangle de base g = {g} et de hauteur h = {h}", para: "Parallélogramme avec g = {g} et h = {h}", trapez: "Trapèze avec a = {a}, c = {c} et h = {h}", kreis: "Disque de rayon r = {r}", kreisD: "Disque de diamètre d = {d}",
      L: "Forme en L : un rectangle {a} × {b} dont on a retiré dans un coin un rectangle {c} × {d}", haus: "Forme de maison : un carré de côté {a} surmonté d’un triangle de hauteur {h}", ring: "Couronne de rayon extérieur {R} et de rayon intérieur {r}",
      dreiU: "Triangle de côtés {a}, {b} et {c}", inEinheit: "Donne le résultat en {e}.", pi: "Utilise π ≈ 3,14 et arrondis au centième.",
      h_recht: "A = a · b, P = 2 · (a + b) ; carré : A = a², P = 4a", h_drei: "A = g · h : 2", h_para: "Parallélogramme : A = g · h ; trapèze : A = (a + c) · h : 2", h_kreis: "A = π · r², P = 2 · π · r = π · d", h_zus: "Découpe en figures connues, puis additionne ou soustrais.", h_umf: "Périmètre = somme des côtés ; convertis d’abord les unités (1 m = 100 cm)." },
    ru: { st: ["Целые числа", "Десятичные дроби и единицы", "Обратные и составные"], a: ["Прямоугольник и квадрат", "Треугольник", "Параллелограмм и трапеция", "Круг", "Составные фигуры", "Периметр"],
      A: "Найди площадь.", Ar: "Площадь равна {f}. Найди неизвестную длину {x}.", U: "Найди периметр.",
      rechteck: "Прямоугольник с a = {a} и b = {b}", quadrat: "Квадрат с a = {a}", dreieck: "Треугольник с основанием g = {g} и высотой h = {h}", para: "Параллелограмм с g = {g} и h = {h}", trapez: "Трапеция с a = {a}, c = {c} и h = {h}", kreis: "Круг радиуса r = {r}", kreisD: "Круг диаметра d = {d}",
      L: "Фигура-L: прямоугольник {a} × {b}, из угла которого вырезан прямоугольник {c} × {d}", haus: "Домик: квадрат со стороной {a}, сверху треугольник высотой {h}", ring: "Кольцо с внешним радиусом {R} и внутренним {r}",
      dreiU: "Треугольник со сторонами {a}, {b} и {c}", inEinheit: "Дай ответ в {e}.", pi: "Считай π ≈ 3,14 и округли до сотых.",
      h_recht: "S = a · b, P = 2 · (a + b); квадрат: S = a², P = 4a", h_drei: "S = g · h : 2", h_para: "Параллелограмм: S = g · h; трапеция: S = (a + c) · h : 2", h_kreis: "S = π · r², C = 2 · π · r = π · d", h_zus: "Раздели на знакомые фигуры, затем сложи или вычти.", h_umf: "Периметр = сумма всех сторон; сначала переведи единицы (1 м = 100 см)." },
    ar: { st: ["أعداد صحيحة", "أعداد عشرية ووحدات", "عكسيًا ومركّبة"], a: ["المستطيل والمربع", "المثلث", "متوازي الأضلاع وشبه المنحرف", "الدائرة", "أشكال مركّبة", "المحيط"],
      A: "احسب المساحة.", Ar: "المساحة {f}. احسب الطول الناقص {x}.", U: "احسب المحيط.",
      rechteck: "مستطيل فيه a = {a} وb = {b}", quadrat: "مربع فيه a = {a}", dreieck: "مثلث قاعدته g = {g} وارتفاعه h = {h}", para: "متوازي أضلاع فيه g = {g} وh = {h}", trapez: "شبه منحرف فيه a = {a} وc = {c} وh = {h}", kreis: "دائرة نصف قطرها r = {r}", kreisD: "دائرة قطرها d = {d}",
      L: "شكل L: مستطيل {a} × {b} قُصّ من إحدى زواياه مستطيل {c} × {d}", haus: "شكل بيت: مربع طول ضلعه {a} فوقه مثلث ارتفاعه {h}", ring: "حلقة دائرية نصف قطرها الخارجي {R} والداخلي {r}",
      dreiU: "مثلث أضلاعه {a} و{b} و{c}", inEinheit: "أعطِ النتيجة بـ {e}.", pi: "استخدم π ≈ 3.14 وقرّب لمنزلتين عشريتين.",
      h_recht: "A = a · b، المحيط = 2 · (a + b)؛ المربع: A = a²، المحيط = 4a", h_drei: "A = g · h : 2", h_para: "متوازي الأضلاع: A = g · h؛ شبه المنحرف: A = (a + c) · h : 2", h_kreis: "A = π · r²، المحيط = 2 · π · r = π · d", h_zus: "قسّم إلى أشكال معروفة ثم اجمع أو اطرح.", h_umf: "المحيط = مجموع الأضلاع؛ وحّد الوحدات أولًا (1 م = 100 سم)." },
    ja: { st: ["整数", "小数と単位", "逆算と組み合わせた図形"], a: ["長方形と正方形", "三角形", "平行四辺形と台形", "円", "組み合わせた図形", "まわりの長さ"],
      A: "面積を求めよう。", Ar: "面積は {f}。わからない長さ {x} を求めよう。", U: "まわりの長さを求めよう。",
      rechteck: "長方形 a = {a}、b = {b}", quadrat: "正方形 a = {a}", dreieck: "三角形 底辺 g = {g}、高さ h = {h}", para: "平行四辺形 g = {g}、h = {h}", trapez: "台形 a = {a}、c = {c}、h = {h}", kreis: "円 半径 r = {r}", kreisD: "円 直径 d = {d}",
      L: "L字形：{a} × {b} の長方形のかどから {c} × {d} の長方形を切り取った形", haus: "家の形：1辺 {a} の正方形の上に高さ {h} の三角形", ring: "外側の半径 {R}、内側の半径 {r} のドーナツ形",
      dreiU: "3辺が {a}、{b}、{c} の三角形", inEinheit: "答えは {e} で。", pi: "π ≈ 3.14 として、小数第2位まで求めよう。",
      h_recht: "A = a · b、まわり = 2 · (a + b)、正方形：A = a²、まわり = 4a", h_drei: "A = g · h ÷ 2", h_para: "平行四辺形：A = g · h、台形：A = (a + c) · h ÷ 2", h_kreis: "A = π · r²、円周 = 2 · π · r = π · d", h_zus: "知っている図形に分けて、たすかひく。", h_umf: "まわりの長さ = すべての辺の和。先に単位をそろえる（1 m = 100 cm）。" },
    pt: { st: ["Números inteiros", "Decimais e unidades", "Ao contrário e compostas"], a: ["Retângulo e quadrado", "Triângulo", "Paralelogramo e trapézio", "Círculo", "Figuras compostas", "Perímetro"],
      A: "Calcule a área.", Ar: "A área é {f}. Calcule o comprimento que falta {x}.", U: "Calcule o perímetro.",
      rechteck: "Retângulo com a = {a} e b = {b}", quadrat: "Quadrado com a = {a}", dreieck: "Triângulo com base g = {g} e altura h = {h}", para: "Paralelogramo com g = {g} e h = {h}", trapez: "Trapézio com a = {a}, c = {c} e h = {h}", kreis: "Círculo de raio r = {r}", kreisD: "Círculo de diâmetro d = {d}",
      L: "Forma de L: um retângulo {a} × {b} do qual foi recortado num canto um retângulo {c} × {d}", haus: "Forma de casa: um quadrado de lado {a} com um triângulo de altura {h} em cima", ring: "Coroa circular com raio externo {R} e interno {r}",
      dreiU: "Triângulo com lados {a}, {b} e {c}", inEinheit: "Dê o resultado em {e}.", pi: "Use π ≈ 3,14 e arredonde para duas casas decimais.",
      h_recht: "A = a · b, P = 2 · (a + b); quadrado: A = a², P = 4a", h_drei: "A = g · h : 2", h_para: "Paralelogramo: A = g · h; trapézio: A = (a + c) · h : 2", h_kreis: "A = π · r², C = 2 · π · r = π · d", h_zus: "Divida em figuras conhecidas e some ou subtraia.", h_umf: "Perímetro = soma de todos os lados; iguale antes as unidades (1 m = 100 cm)." },
    it: { st: ["Numeri interi", "Decimali e unità", "Al contrario e composte"], a: ["Rettangolo e quadrato", "Triangolo", "Parallelogramma e trapezio", "Cerchio", "Figure composte", "Perimetro"],
      A: "Calcola l’area.", Ar: "L’area è {f}. Calcola la lunghezza mancante {x}.", U: "Calcola il perimetro.",
      rechteck: "Rettangolo con a = {a} e b = {b}", quadrat: "Quadrato con a = {a}", dreieck: "Triangolo con base g = {g} e altezza h = {h}", para: "Parallelogramma con g = {g} e h = {h}", trapez: "Trapezio con a = {a}, c = {c} e h = {h}", kreis: "Cerchio di raggio r = {r}", kreisD: "Cerchio di diametro d = {d}",
      L: "Forma a L: un rettangolo {a} × {b} da cui in un angolo è stato tolto un rettangolo {c} × {d}", haus: "Forma di casa: un quadrato di lato {a} con sopra un triangolo alto {h}", ring: "Corona circolare con raggio esterno {R} e interno {r}",
      dreiU: "Triangolo con lati {a}, {b} e {c}", inEinheit: "Dai il risultato in {e}.", pi: "Usa π ≈ 3,14 e arrotonda a due decimali.",
      h_recht: "A = a · b, P = 2 · (a + b); quadrato: A = a², P = 4a", h_drei: "A = g · h : 2", h_para: "Parallelogramma: A = g · h; trapezio: A = (a + c) · h : 2", h_kreis: "A = π · r², C = 2 · π · r = π · d", h_zus: "Scomponi in figure note, poi somma o sottrai.", h_umf: "Perimetro = somma dei lati; prima uniforma le unità (1 m = 100 cm)." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n == null ? 4 : n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x), l); }
  function L(x, e, l){ return '<bdi dir="ltr">' + z(x, l) + " " + (e || "cm") + "</bdi>"; }
  function len(st){ return st === 2 ? rnd(15, 120) / 10 : rnd(2, 15); }
  function gen(st, art){
    var A = { ein: "zahl", e: "cm" }, a, b, h;
    switch(art){
      case "recht":
        if(st === 3){ a = rnd(3, 15); b = rnd(3, 15); A.fig = "rechteck"; A.v = { a: a, b: "?" }; A.x = "b"; A.f = a * b; A.lsg = b; A.w = "b = A : a = " + a * b + " : " + a; return A; }
        if(Math.random() < 0.3){ a = len(st); A.fig = "quadrat"; A.v = { a: a }; A.lsg = r(a * a); A.w = "A = a² = " + "{a}²"; A.q = 1; return A; }
        a = len(st); b = len(st); if(st === 2 && Math.random() < 0.5){ A.v = { a: a, b: rnd(1, 3) }; A.be = "m"; A.fig = "rechteck"; A.lsg = r(a * A.v.b * 100); A.w = "b = " + A.v.b + " m = " + A.v.b * 100 + " cm; A = a · b"; A.mix = true; return A; } A.fig = "rechteck"; A.v = { a: a, b: b }; A.lsg = r(a * b); A.w = "A = a · b"; return A;
      case "drei": a = st === 1 ? rnd(2, 12) * 2 : len(st); h = len(st); if(st === 3){ A.fig = "dreieck"; A.v = { g: a, h: "?" }; A.x = "h"; A.f = r(a * h / 2); A.lsg = h; A.w = "h = 2 · A : g"; return A; } A.fig = "dreieck"; A.v = { g: a, h: h }; A.lsg = r(a * h / 2); A.w = "A = g · h : 2"; return A;
      case "para": if(st === 1){ a = len(st); h = len(st); A.fig = "para"; A.v = { g: a, h: h }; A.lsg = a * h; A.w = "A = g · h"; return A; }
        a = len(st); var c = len(st); h = len(st); if(st === 3){ A.fig = "trapez"; A.v = { a: a, c: c, h: "?" }; A.x = "h"; A.f = r((a + c) * h / 2); A.lsg = h; A.w = "h = 2 · A : (a + c)"; return A; } A.fig = "trapez"; A.v = { a: a, c: c, h: h }; A.lsg = r((a + c) * h / 2); A.w = "A = (a + c) · h : 2"; return A;
      case "kreis": var rr = st === 2 ? rnd(15, 99) / 10 : rnd(1, 12); A.pi = true; A.tol = 0.011; A.stellen = 2;
        if(st === 1){ A.fig = "kreis"; A.v = { r: rr }; A.lsg = r(3.14 * rr * rr, 2); A.w = "A = π · r² ≈ 3,14 · " + "{r}²"; return A; }
        if(st === 2){ A.fig = "kreisD"; A.v = { d: rr * 2 }; A.typ = "U"; A.lsg = r(3.14 * rr * 2, 2); A.w = "U = π · d ≈ 3,14 · {d}"; return A; }
        A.fig = "kreis"; A.v = { r: "?" }; A.x = "r"; A.f = r(3.14 * rr * rr, 4); A.lsg = rr; A.w = "r = √(A : π)"; A.tol = 0.011; return A;
      case "zus":
        if(st === 1){ a = rnd(6, 14); b = rnd(5, 12); var c1 = rnd(2, a - 2), d1 = rnd(2, b - 2); A.fig = "L"; A.v = { a: a, b: b, c: c1, d: d1 }; A.lsg = a * b - c1 * d1; A.w = a + " · " + b + " − " + c1 + " · " + d1; return A; }
        if(st === 2){ a = rnd(4, 12); h = rnd(2, 8); A.fig = "haus"; A.v = { a: a, h: h }; A.lsg = r(a * a + a * h / 2); A.w = a + "² + " + a + " · " + h + " : 2"; return A; }
        var R = rnd(4, 10), ri = rnd(1, R - 2); A.fig = "ring"; A.v = { R: R, r: ri }; A.pi = true; A.lsg = r(3.14 * (R * R - ri * ri), 2); A.tol = 0.011; A.stellen = 2; A.w = "3,14 · (" + R + "² − " + ri + "²)"; return A;
      default:
        if(st === 1){ a = rnd(2, 15); b = rnd(2, 15); A.fig = "rechteck"; A.v = { a: a, b: b }; A.typ = "U"; A.lsg = 2 * (a + b); A.w = "U = 2 · (a + b)"; return A; }
        if(st === 2){ a = rnd(2, 9); b = rnd(20, 90); var c2 = rnd(15, 95) / 10; A.fig = "dreiU"; A.v = { a: a + " m", b: b + " cm", c: c2 + " dm" }; A.typ = "U"; A.ue = "cm"; A.lsg = r(a * 100 + b + c2 * 10); A.w = a * 100 + " + " + b + " + " + r(c2 * 10) + " (cm)"; A.ohneE = true; return A; }
        a = rnd(4, 20); var U = rnd(2, 5) * 2 * a; b = U / 2 - a; A.fig = "rechteck"; A.v = { a: a, b: "?" }; A.x = "b"; A.typ = "Ur"; A.uw = U; A.lsg = b; A.w = "b = U : 2 − a = " + U + " : 2 − " + a; return A;
    }
  }
  function frage(A, l){
    var v = {}, e = A.e; for(var k in A.v){ var x = A.v[k]; v[k] = x === "?" ? "?" : A.ohneE ? '<bdi dir="ltr">' + String(x).replace(/^([\d.]+)/, function(m){ return z(+m, l); }) + "</bdi>" : (A.mix && k === "b" ? L(x, "m", l) : L(x, e, l)); }
    var s = E(T(A.fig, null, l)); for(var y in v) s = s.split("{" + y + "}").join(v[y]);
    var q = A.typ === "U" ? T("U", null, l) : A.typ === "Ur" ? T("Ar", { f: "U = " + z(A.uw, l) + " cm", x: A.x }, l).replace(/(Flächeninhalt|area|área|面积|aire|площадь|المساحة|面積|area)/i, function(m){ return m; }) : A.x ? T("Ar", { f: z(A.f, l) + " cm²", x: A.x }, l) : T("A", null, l);
    if(A.typ === "Ur") q = "U = " + z(A.uw, l) + " cm. " + T("Ar", { f: "", x: A.x }, l).replace(/^[^.。]*[.。]\s*/, "");
    return "<p><b>" + s + "</b></p><p>" + E(q) + "</p>" + (A.ue ? '<p class="mk-tipp">' + E(T("inEinheit", { e: A.ue }, l)) + "</p>" : "") + (A.pi ? '<p class="mk-tipp">' + E(T("pi", null, l)) + "</p>" : "");
  }
  function weg(A, l){ var w = A.w; for(var k in A.v) w = w.split("{" + k + "}").join(z(A.v[k], l)); w = w.replace(/3,14/g, z(3.14, l)); var ein = A.typ === "U" || A.typ === "Ur" || A.x ? " cm" : " cm²"; return K.zeile("", w + " " + (A.pi && !A.x ? "≈" : "=") + " <b>" + z(A.lsg, l) + ein + "</b>"); }
  function hinweise(A, l){ return [T({ recht: "h_recht", drei: "h_drei", para: "h_para", kreis: "h_kreis", zus: "h_zus", umf: "h_umf" }[A.art], null, l)]; }
  K.einfach({ id: "flK", typ: "math.flaechen.mix", alt: ["math.flaechen"], topics: ["flaechen"], P: P, arten: ["recht", "drei", "para", "kreis", "zus", "umf"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
