// vektoren/karte.js – 20.12.2026: Vektoren in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 In der Ebene (2D) · 2 Im Raum (3D) · 3 Winkel, Kreuzprodukt & Geraden
// Arten:  Verbindungsvektor · Betrag · Rechnen · Skalarprodukt · Mittelpunkt · Lage
// Die bisherige Übung (math.vektoren) bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["In der Ebene (2D)", "Im Raum (3D)", "Winkel, Kreuzprodukt & Geraden"], a: ["Verbindungsvektor", "Betrag", "Rechnen", "Skalarprodukt", "Mittelpunkt", "Lage"], klass: "Klassische Übung", ja: "Ja", nein: "Nein",
      q_ab: "Berechne den Verbindungsvektor von {p} nach {q}.", q_d: "ABCD ist ein Parallelogramm mit {a}, {b} und {c}. Berechne den Punkt D.", q_bet: "Berechne den Betrag (die Länge) des Vektors.", q_lin: "Berechne:", q_kreuz: "Berechne das Kreuzprodukt a × b.",
      q_sk: "Berechne das Skalarprodukt a · b.", q_ortho: "Stehen a und b senkrecht aufeinander?", q_win: "Berechne den Winkel zwischen a und b (in Grad).", q_mitte: "Berechne den Mittelpunkt der Strecke von {p} nach {q}.", q_schwer: "Berechne den Schwerpunkt des Dreiecks mit {a}, {b} und {c}.",
      q_par: "Sind die Vektoren a und b parallel (Vielfache voneinander)?", q_lage: "Wie liegen die Geraden g und h zueinander?",
      l_schnitt: "schneiden sich", l_par: "parallel", l_ident: "identisch", l_wind: "windschief",
      tippV: "Schreib den Vektor so: (1 | −2 | 3)", tippV2: "Schreib den Vektor so: (1 | −2)", runden: "Runde auf eine Nachkommastelle.",
      orthoJa: "a · b = 0 → a und b stehen senkrecht.", orthoNein: "a · b ≠ 0 → nicht senkrecht.", parJa: "b = {k} · a → parallel.", parNein: "Kein gemeinsamer Faktor → nicht parallel.",
      richtung: "Richtungsvektoren", vielfach: "Vielfache?", punktProbe: "Liegt der Stützpunkt von h auf g?", gleichsetzen: "Gleichsetzen", loesbar: "lösbar", nichtLoesbar: "nicht lösbar",
      h_ab: "AB = B − A (Spitze minus Fuß)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Rechne komponentenweise.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "Gibt es eine Zahl k mit b = k · a?", h_lage: "Erst prüfen: Sind die Richtungsvektoren Vielfache voneinander?" },
    en: { st: ["In the plane (2D)", "In space (3D)", "Angles, cross product & lines"], a: ["Connecting vector", "Magnitude", "Calculating", "Dot product", "Midpoint", "Position"], klass: "Classic practice", ja: "Yes", nein: "No",
      q_ab: "Find the vector from {p} to {q}.", q_d: "ABCD is a parallelogram with {a}, {b} and {c}. Find the point D.", q_bet: "Find the magnitude (length) of the vector.", q_lin: "Calculate:", q_kreuz: "Calculate the cross product a × b.",
      q_sk: "Calculate the dot product a · b.", q_ortho: "Are a and b perpendicular?", q_win: "Find the angle between a and b (in degrees).", q_mitte: "Find the midpoint of the segment from {p} to {q}.", q_schwer: "Find the centroid of the triangle with {a}, {b} and {c}.",
      q_par: "Are the vectors a and b parallel (multiples of each other)?", q_lage: "How are the lines g and h positioned relative to each other?",
      l_schnitt: "intersect", l_par: "parallel", l_ident: "identical", l_wind: "skew",
      tippV: "Write the vector like this: (1 | −2 | 3)", tippV2: "Write the vector like this: (1 | −2)", runden: "Round to one decimal place.",
      orthoJa: "a · b = 0 → a and b are perpendicular.", orthoNein: "a · b ≠ 0 → not perpendicular.", parJa: "b = {k} · a → parallel.", parNein: "No common factor → not parallel.",
      richtung: "direction vectors", vielfach: "multiples?", punktProbe: "Does the base point of h lie on g?", gleichsetzen: "Set equal", loesbar: "solvable", nichtLoesbar: "not solvable",
      h_ab: "AB = B − A (tip minus tail)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Calculate component by component.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "Is there a number k with b = k · a?", h_lage: "First check: are the direction vectors multiples of each other?" },
    es: { st: ["En el plano (2D)", "En el espacio (3D)", "Ángulos, producto vectorial y rectas"], a: ["Vector entre puntos", "Módulo", "Calcular", "Producto escalar", "Punto medio", "Posición"], klass: "Práctica clásica", ja: "Sí", nein: "No",
      q_ab: "Calcula el vector de {p} a {q}.", q_d: "ABCD es un paralelogramo con {a}, {b} y {c}. Calcula el punto D.", q_bet: "Calcula el módulo (la longitud) del vector.", q_lin: "Calcula:", q_kreuz: "Calcula el producto vectorial a × b.",
      q_sk: "Calcula el producto escalar a · b.", q_ortho: "¿Son a y b perpendiculares?", q_win: "Calcula el ángulo entre a y b (en grados).", q_mitte: "Calcula el punto medio del segmento de {p} a {q}.", q_schwer: "Calcula el baricentro del triángulo con {a}, {b} y {c}.",
      q_par: "¿Son paralelos los vectores a y b (múltiplos uno del otro)?", q_lage: "¿Qué posición relativa tienen las rectas g y h?",
      l_schnitt: "se cortan", l_par: "paralelas", l_ident: "coincidentes", l_wind: "se cruzan",
      tippV: "Escribe el vector así: (1 | −2 | 3)", tippV2: "Escribe el vector así: (1 | −2)", runden: "Redondea a una cifra decimal.",
      orthoJa: "a · b = 0 → a y b son perpendiculares.", orthoNein: "a · b ≠ 0 → no son perpendiculares.", parJa: "b = {k} · a → paralelos.", parNein: "No hay un factor común → no son paralelos.",
      richtung: "vectores directores", vielfach: "¿múltiplos?", punktProbe: "¿Está el punto de h sobre g?", gleichsetzen: "Igualar", loesbar: "tiene solución", nichtLoesbar: "no tiene solución",
      h_ab: "AB = B − A (extremo menos origen)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Calcula componente a componente.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "¿Hay un número k con b = k · a?", h_lage: "Primero: ¿son los vectores directores múltiplos uno del otro?" },
    zh: { st: ["平面（2D）", "空间（3D）", "夹角、叉积和直线"], a: ["连接向量", "模长", "运算", "数量积", "中点", "位置关系"], klass: "经典练习", ja: "是", nein: "不是",
      q_ab: "求从 {p} 到 {q} 的向量。", q_d: "ABCD 是平行四边形，已知 {a}、{b} 和 {c}。求点 D。", q_bet: "求这个向量的模（长度）。", q_lin: "计算：", q_kreuz: "求叉积 a × b。",
      q_sk: "求数量积 a · b。", q_ortho: "a 和 b 互相垂直吗？", q_win: "求 a 和 b 的夹角（度）。", q_mitte: "求从 {p} 到 {q} 的线段的中点。", q_schwer: "求以 {a}、{b}、{c} 为顶点的三角形的重心。",
      q_par: "向量 a 和 b 平行吗（互为倍数）？", q_lage: "直线 g 和 h 的位置关系是什么？",
      l_schnitt: "相交", l_par: "平行", l_ident: "重合", l_wind: "异面",
      tippV: "这样写向量：(1 | −2 | 3)", tippV2: "这样写向量：(1 | −2)", runden: "保留一位小数。",
      orthoJa: "a · b = 0 → a 和 b 垂直。", orthoNein: "a · b ≠ 0 → 不垂直。", parJa: "b = {k} · a → 平行。", parNein: "没有共同的倍数 → 不平行。",
      richtung: "方向向量", vielfach: "互为倍数？", punktProbe: "h 上的点在 g 上吗？", gleichsetzen: "联立", loesbar: "有解", nichtLoesbar: "无解",
      h_ab: "AB = B − A（终点减起点）", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "逐个分量计算。", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) ÷ (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "有没有数 k 使 b = k · a？", h_lage: "先看：方向向量互为倍数吗？" },
    fr: { st: ["Dans le plan (2D)", "Dans l’espace (3D)", "Angles, produit vectoriel et droites"], a: ["Vecteur entre deux points", "Norme", "Calculer", "Produit scalaire", "Milieu", "Position"], klass: "Exercice classique", ja: "Oui", nein: "Non",
      q_ab: "Calcule le vecteur de {p} à {q}.", q_d: "ABCD est un parallélogramme avec {a}, {b} et {c}. Calcule le point D.", q_bet: "Calcule la norme (la longueur) du vecteur.", q_lin: "Calcule :", q_kreuz: "Calcule le produit vectoriel a × b.",
      q_sk: "Calcule le produit scalaire a · b.", q_ortho: "a et b sont-ils orthogonaux ?", q_win: "Calcule l’angle entre a et b (en degrés).", q_mitte: "Calcule le milieu du segment de {p} à {q}.", q_schwer: "Calcule le centre de gravité du triangle {a}, {b}, {c}.",
      q_par: "Les vecteurs a et b sont-ils colinéaires (multiples l’un de l’autre) ?", q_lage: "Quelle est la position relative des droites g et h ?",
      l_schnitt: "sécantes", l_par: "parallèles", l_ident: "confondues", l_wind: "non coplanaires",
      tippV: "Écris le vecteur ainsi : (1 | −2 | 3)", tippV2: "Écris le vecteur ainsi : (1 | −2)", runden: "Arrondis au dixième.",
      orthoJa: "a · b = 0 → a et b sont orthogonaux.", orthoNein: "a · b ≠ 0 → pas orthogonaux.", parJa: "b = {k} · a → colinéaires.", parNein: "Pas de facteur commun → pas colinéaires.",
      richtung: "vecteurs directeurs", vielfach: "multiples ?", punktProbe: "Le point de h est-il sur g ?", gleichsetzen: "Égaler", loesbar: "a une solution", nichtLoesbar: "n’a pas de solution",
      h_ab: "AB = B − A (extrémité moins origine)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Calcule coordonnée par coordonnée.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "G = ⅓ · (A + B + C)", h_par: "Existe-t-il un nombre k avec b = k · a ?", h_lage: "D’abord : les vecteurs directeurs sont-ils multiples l’un de l’autre ?" },
    ru: { st: ["На плоскости (2D)", "В пространстве (3D)", "Углы, векторное произведение и прямые"], a: ["Вектор между точками", "Длина", "Вычисления", "Скалярное произведение", "Середина", "Взаимное положение"], klass: "Классическое упражнение", ja: "Да", nein: "Нет",
      q_ab: "Найди вектор из {p} в {q}.", q_d: "ABCD – параллелограмм, {a}, {b}, {c}. Найди точку D.", q_bet: "Найди длину вектора.", q_lin: "Вычисли:", q_kreuz: "Найди векторное произведение a × b.",
      q_sk: "Найди скалярное произведение a · b.", q_ortho: "Перпендикулярны ли a и b?", q_win: "Найди угол между a и b (в градусах).", q_mitte: "Найди середину отрезка от {p} до {q}.", q_schwer: "Найди центр тяжести треугольника {a}, {b}, {c}.",
      q_par: "Коллинеарны ли векторы a и b (кратны ли друг другу)?", q_lage: "Как расположены прямые g и h?",
      l_schnitt: "пересекаются", l_par: "параллельны", l_ident: "совпадают", l_wind: "скрещиваются",
      tippV: "Записывай вектор так: (1 | −2 | 3)", tippV2: "Записывай вектор так: (1 | −2)", runden: "Округли до десятых.",
      orthoJa: "a · b = 0 → a и b перпендикулярны.", orthoNein: "a · b ≠ 0 → не перпендикулярны.", parJa: "b = {k} · a → коллинеарны.", parNein: "Общего множителя нет → не коллинеарны.",
      richtung: "направляющие векторы", vielfach: "кратны?", punktProbe: "Лежит ли точка прямой h на g?", gleichsetzen: "Приравниваем", loesbar: "есть решение", nichtLoesbar: "нет решения",
      h_ab: "AB = B − A (конец минус начало)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Считай по координатам.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "Есть ли число k, такое что b = k · a?", h_lage: "Сначала проверь: кратны ли направляющие векторы?" },
    ar: { st: ["في المستوى (2D)", "في الفضاء (3D)", "الزوايا والجداء الاتجاهي والمستقيمات"], a: ["متجه بين نقطتين", "الطول", "الحساب", "الجداء القياسي", "المنتصف", "الوضع النسبي"], klass: "التمرين التقليدي", ja: "نعم", nein: "لا",
      q_ab: "احسب المتجه من {p} إلى {q}.", q_d: "ABCD متوازي أضلاع فيه {a} و{b} و{c}. احسب النقطة D.", q_bet: "احسب طول المتجه.", q_lin: "احسب:", q_kreuz: "احسب الجداء الاتجاهي a × b.",
      q_sk: "احسب الجداء القياسي a · b.", q_ortho: "هل a وb متعامدان؟", q_win: "احسب الزاوية بين a وb (بالدرجات).", q_mitte: "احسب منتصف القطعة من {p} إلى {q}.", q_schwer: "احسب مركز ثقل المثلث {a} و{b} و{c}.",
      q_par: "هل المتجهان a وb متوازيان (أحدهما مضاعف للآخر)؟", q_lage: "ما الوضع النسبي للمستقيمين g وh؟",
      l_schnitt: "متقاطعان", l_par: "متوازيان", l_ident: "منطبقان", l_wind: "متخالفان",
      tippV: "اكتب المتجه هكذا: (1 | −2 | 3)", tippV2: "اكتب المتجه هكذا: (1 | −2)", runden: "قرّب لمنزلة عشرية واحدة.",
      orthoJa: "a · b = 0 ← a وb متعامدان.", orthoNein: "a · b ≠ 0 ← غير متعامدين.", parJa: "b = {k} · a ← متوازيان.", parNein: "لا يوجد عامل مشترك ← غير متوازيين.",
      richtung: "متجها الاتجاه", vielfach: "مضاعفات؟", punktProbe: "هل نقطة h تقع على g؟", gleichsetzen: "المساواة", loesbar: "له حل", nichtLoesbar: "ليس له حل",
      h_ab: "AB = B − A (النهاية ناقص البداية)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "احسب مركّبة بمركّبة.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "S = ⅓ · (A + B + C)", h_par: "هل يوجد عدد k بحيث b = k · a؟", h_lage: "أولًا: هل متجها الاتجاه مضاعفان لبعضهما؟" },
    ja: { st: ["平面（2D）", "空間（3D）", "角・外積・直線"], a: ["2点を結ぶベクトル", "大きさ", "計算", "内積", "中点", "位置関係"], klass: "いつもの練習", ja: "はい", nein: "いいえ",
      q_ab: "{p} から {q} へのベクトルを求めよう。", q_d: "ABCD は平行四辺形で、{a}、{b}、{c}。点 D を求めよう。", q_bet: "ベクトルの大きさ（長さ）を求めよう。", q_lin: "計算しよう：", q_kreuz: "外積 a × b を求めよう。",
      q_sk: "内積 a · b を求めよう。", q_ortho: "a と b は垂直？", q_win: "a と b のなす角（度）を求めよう。", q_mitte: "{p} と {q} を結ぶ線分の中点を求めよう。", q_schwer: "{a}、{b}、{c} を頂点とする三角形の重心を求めよう。",
      q_par: "ベクトル a と b は平行（一方が他方の定数倍）？", q_lage: "直線 g と h の位置関係は？",
      l_schnitt: "交わる", l_par: "平行", l_ident: "一致", l_wind: "ねじれの位置",
      tippV: "ベクトルはこう書こう：(1 | −2 | 3)", tippV2: "ベクトルはこう書こう：(1 | −2)", runden: "小数第1位まで求めよう。",
      orthoJa: "a · b = 0 → a と b は垂直。", orthoNein: "a · b ≠ 0 → 垂直ではない。", parJa: "b = {k} · a → 平行。", parNein: "共通の倍数がない → 平行ではない。",
      richtung: "方向ベクトル", vielfach: "定数倍？", punktProbe: "h の点は g 上にある？", gleichsetzen: "連立", loesbar: "解がある", nichtLoesbar: "解がない",
      h_ab: "AB = B − A（終点 − 始点）", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "成分ごとに計算しよう。", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) ÷ (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "G = ⅓ · (A + B + C)", h_par: "b = k · a となる数 k はある？", h_lage: "まず方向ベクトルが定数倍かどうか調べよう。" },
    pt: { st: ["No plano (2D)", "No espaço (3D)", "Ângulos, produto vetorial e retas"], a: ["Vetor entre pontos", "Módulo", "Calcular", "Produto escalar", "Ponto médio", "Posição"], klass: "Exercício clássico", ja: "Sim", nein: "Não",
      q_ab: "Calcule o vetor de {p} até {q}.", q_d: "ABCD é um paralelogramo com {a}, {b} e {c}. Calcule o ponto D.", q_bet: "Calcule o módulo (comprimento) do vetor.", q_lin: "Calcule:", q_kreuz: "Calcule o produto vetorial a × b.",
      q_sk: "Calcule o produto escalar a · b.", q_ortho: "a e b são perpendiculares?", q_win: "Calcule o ângulo entre a e b (em graus).", q_mitte: "Calcule o ponto médio do segmento de {p} até {q}.", q_schwer: "Calcule o baricentro do triângulo {a}, {b}, {c}.",
      q_par: "Os vetores a e b são paralelos (múltiplos um do outro)?", q_lage: "Qual é a posição relativa das retas g e h?",
      l_schnitt: "concorrentes", l_par: "paralelas", l_ident: "coincidentes", l_wind: "reversas",
      tippV: "Escreva o vetor assim: (1 | −2 | 3)", tippV2: "Escreva o vetor assim: (1 | −2)", runden: "Arredonde para uma casa decimal.",
      orthoJa: "a · b = 0 → a e b são perpendiculares.", orthoNein: "a · b ≠ 0 → não são perpendiculares.", parJa: "b = {k} · a → paralelos.", parNein: "Não há fator comum → não são paralelos.",
      richtung: "vetores diretores", vielfach: "múltiplos?", punktProbe: "O ponto de h está em g?", gleichsetzen: "Igualar", loesbar: "tem solução", nichtLoesbar: "não tem solução",
      h_ab: "AB = B − A (ponta menos origem)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Calcule componente por componente.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "G = ⅓ · (A + B + C)", h_par: "Existe um número k com b = k · a?", h_lage: "Primeiro: os vetores diretores são múltiplos um do outro?" },
    it: { st: ["Nel piano (2D)", "Nello spazio (3D)", "Angoli, prodotto vettoriale e rette"], a: ["Vettore tra due punti", "Modulo", "Calcolare", "Prodotto scalare", "Punto medio", "Posizione"], klass: "Esercizio classico", ja: "Sì", nein: "No",
      q_ab: "Calcola il vettore da {p} a {q}.", q_d: "ABCD è un parallelogramma con {a}, {b} e {c}. Calcola il punto D.", q_bet: "Calcola il modulo (la lunghezza) del vettore.", q_lin: "Calcola:", q_kreuz: "Calcola il prodotto vettoriale a × b.",
      q_sk: "Calcola il prodotto scalare a · b.", q_ortho: "a e b sono perpendicolari?", q_win: "Calcola l’angolo tra a e b (in gradi).", q_mitte: "Calcola il punto medio del segmento da {p} a {q}.", q_schwer: "Calcola il baricentro del triangolo {a}, {b}, {c}.",
      q_par: "I vettori a e b sono paralleli (multipli l’uno dell’altro)?", q_lage: "Qual è la posizione reciproca delle rette g e h?",
      l_schnitt: "incidenti", l_par: "parallele", l_ident: "coincidenti", l_wind: "sghembe",
      tippV: "Scrivi il vettore così: (1 | −2 | 3)", tippV2: "Scrivi il vettore così: (1 | −2)", runden: "Arrotonda a un decimale.",
      orthoJa: "a · b = 0 → a e b sono perpendicolari.", orthoNein: "a · b ≠ 0 → non perpendicolari.", parJa: "b = {k} · a → paralleli.", parNein: "Nessun fattore comune → non paralleli.",
      richtung: "vettori direttori", vielfach: "multipli?", punktProbe: "Il punto di h sta su g?", gleichsetzen: "Uguagliare", loesbar: "ha soluzione", nichtLoesbar: "non ha soluzione",
      h_ab: "AB = B − A (punta meno coda)", h_d: "D = A + BC = A + (C − B)", h_bet: "|v| = √(v₁² + v₂² + v₃²)", h_lin: "Calcola componente per componente.", h_kreuz: "a × b = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)", h_sk: "a · b = a₁b₁ + a₂b₂ (+ a₃b₃)", h_ortho: "a ⊥ b ⇔ a · b = 0", h_win: "cos α = (a · b) : (|a| · |b|)", h_mitte: "M = ½ · (P + Q)", h_schwer: "G = ⅓ · (A + B + C)", h_par: "Esiste un numero k con b = k · a?", h_lage: "Prima: i vettori direttori sono multipli l’uno dell’altro?" }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function alle(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function rv(n, a, b){ var v = []; for(var i = 0; i < n; i++) v.push(rnd(a, b)); return v; }
  function add(a, b){ return a.map(function(x, i){ return x + b[i]; }); }
  function sub(a, b){ return a.map(function(x, i){ return x - b[i]; }); }
  function mul(k, a){ return a.map(function(x){ return k * x; }); }
  function dot(a, b){ return a.reduce(function(s, x, i){ return s + x * b[i]; }, 0); }
  function len(a){ return Math.sqrt(dot(a, a)); }
  function kreuz(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function nullV(a){ return a.every(function(x){ return x === 0; }); }
  function vielfaches(a, b){ var k = null; for(var i = 0; i < a.length; i++){ if(a[i] === 0){ if(b[i] !== 0) return null; continue; } var q = b[i] / a[i]; if(k == null) k = q; else if(Math.abs(q - k) > 1e-9) return null; } return k; }
  var ARTEN = ["ab", "bet", "lin", "sk", "mitte", "lage"];
  var MINUS = "−";
  function z(x, lang){ return MS_KARTE.zahl(Math.round(x * 1e6) / 1e6, lang); }
  function vHtml(v, lang){ return '<span class="vkK">' + v.map(function(x){ return "<span>" + z(x, lang) + "</span>"; }).join("") + "</span>"; }
  function vTxt(v, lang){ return "(" + v.map(function(x){ return z(x, lang); }).join(" | ") + ")"; }
  function pTxt(n, v, lang){ return '<bdi dir="ltr">' + n + vTxt(v, lang) + "</bdi>"; }
  function gen(st, art){
    var n = st === 1 ? 2 : 3, A = { n: n };
    switch(art){
      case "ab": if(st < 3){ A.P = rv(n, -5, 6); A.Q = rv(n, -5, 6); A.lsg = sub(A.Q, A.P); } else { A.A = rv(3, -4, 5); A.B = rv(3, -4, 5); A.C = rv(3, -4, 5); A.lsg = add(A.A, sub(A.C, A.B)); A.d = true; } A.ein = "vek"; return A;
      case "bet": {
        if(st === 1){ var T = wahl([[3, 4], [6, 8], [5, 12], [8, 15], [9, 12], [1, 1]]); A.v = T.map(function(x){ return x * wahl([1, -1]); }); if(Math.random() < 0.5) A.v.reverse(); }
        else if(st === 2){ var T2 = wahl([[1, 2, 2], [2, 3, 6], [2, 6, 9], [4, 4, 7], [1, 4, 8], [2, 10, 11], [3, 4, 12], [6, 6, 7]]); A.v = T2.map(function(x){ return x * wahl([1, -1]); }).sort(function(){ return Math.random() - 0.5; }); }
        else { do { A.v = rv(3, -6, 6); } while(nullV(A.v) || Number.isInteger(len(A.v))); A.rund = true; }
        var l = len(A.v); A.wert = l; A.lsg = A.rund ? Math.round(l * 10) / 10 : Math.round(l * 1e6) / 1e6; A.ein = "zahl"; if(A.rund || !Number.isInteger(A.lsg)){ A.tol = 0.051; A.stellen = 1; A.rund = true; A.lsg = Math.round(l * 10) / 10; } return A;
      }
      case "lin": if(st < 3){ A.a = rv(n, -5, 5); A.b = rv(n, -5, 5); A.r = st === 1 ? 1 : wahl([2, 3, -2]); A.s = st === 1 ? wahl([1, -1]) : wahl([1, 2, -1, -3]); A.lsg = add(mul(A.r, A.a), mul(A.s, A.b)); }
        else { do { A.a = rv(3, -3, 4); A.b = rv(3, -3, 4); A.lsg = kreuz(A.a, A.b); } while(nullV(A.lsg)); A.kreuz = true; } A.ein = "vek"; return A;
      case "sk": {
        do { A.a = rv(n, -5, 5); } while(nullV(A.a));
        if(st === 2){ if(Math.random() < 0.5){ var x = rv(3, -3, 3), k = kreuz(A.a, x); A.b = nullV(k) ? [A.a[1], -A.a[0], 0] : k; } else A.b = rv(3, -4, 4); if(nullV(A.b)) A.b = [1, 1, 1]; A.lsg = dot(A.a, A.b) === 0 ? "0" : "1"; A.ein = "wahl"; A.ortho = true; return A; }
        do { A.b = rv(n, -5, 5); } while(nullV(A.b));
        if(st === 1){ A.lsg = dot(A.a, A.b); A.ein = "zahl"; return A; }
        var c = dot(A.a, A.b) / (len(A.a) * len(A.b)); A.wert = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; A.lsg = Math.round(A.wert * 10) / 10; A.tol = 0.15; A.stellen = 1; A.rund = true; A.win = true; A.ein = "zahl"; return A;
      }
      case "mitte": if(st < 3){ A.P = rv(n, -6, 6); A.Q = rv(n, -6, 6); A.lsg = mul(0.5, add(A.P, A.Q)); } else { do { A.A = rv(3, -6, 6); A.B = rv(3, -6, 6); A.C = rv(3, -6, 6); A.lsg = mul(1 / 3, add(add(A.A, A.B), A.C)); } while(!A.lsg.every(function(x){ return Number.isInteger(Math.round(x * 1e9) / 1e9); })); A.lsg = A.lsg.map(Math.round); A.schwer = true; } A.ein = "vek"; return A;
      default: {
        if(st < 3){ do { A.a = rv(n, -4, 4); } while(nullV(A.a)); if(Math.random() < 0.5){ A.k = wahl([2, -2, 3, -1, 0.5, -3]); A.b = mul(A.k, A.a); if(A.b.some(function(x){ return !Number.isInteger(x); })){ A.k = 2; A.b = mul(2, A.a); } } else { do { A.b = rv(n, -6, 6); } while(nullV(A.b) || vielfaches(A.a, A.b) != null); } A.lsg = vielfaches(A.a, A.b) != null ? "0" : "1"; A.par = true; A.ein = "wahl"; return A; }
        // Lage zweier Geraden g: x = p + r·u, h: x = q + s·v
        var w = wahl(["schnitt", "par", "ident", "wind"]); A.ein = "wahl"; A.lageArt = w;
        do { A.p = rv(3, -3, 3); A.u = rv(3, -2, 3); } while(nullV(A.u));
        if(w === "par" || w === "ident"){ A.v = mul(wahl([2, -1, 3]), A.u); A.q = w === "ident" ? add(A.p, mul(wahl([1, 2, -1]), A.u)) : add(A.p, [1, 0, 0]); if(w === "par" && vielfaches(A.u, sub(A.q, A.p)) != null) A.q = add(A.p, [0, 1, 0]); if(w === "par" && vielfaches(A.u, sub(A.q, A.p)) != null) A.q = add(A.p, [0, 0, 1]); }
        else if(w === "schnitt"){ do { A.v = rv(3, -2, 3); } while(nullV(A.v) || vielfaches(A.u, A.v) != null); var S = add(A.p, mul(rnd(-2, 2), A.u)); A.q = sub(S, mul(rnd(-2, 2) || 1, A.v)); A.S = S; }
        else { do { A.v = rv(3, -2, 3); A.q = rv(3, -3, 3); } while(nullV(A.v) || vielfaches(A.u, A.v) != null || Math.abs(dot(sub(A.q, A.p), kreuz(A.u, A.v))) < 1e-9); }
        A.lsg = String(["schnitt", "par", "ident", "wind"].indexOf(w)); return A;
      }
    }
  }
  // Vektor-Eingabe: (1 | −2 | 3), 1; −2; 3, 1 −2 3 oder 1,−2,3 (Komma als Trenner nur ohne Leerzeichen-Trennung)
  function liesVek(s, n){
    s = String(s).trim().replace(/[−–]/g, "-").replace(/^\(|\)$/g, "").trim(); var T;
    if(/[|;]/.test(s)) T = s.split(/[|;]/); else if(/\s/.test(s.replace(/,\s+/g, ";"))) T = s.replace(/,\s+/g, " ").split(/\s+/); else if(/,\s+/.test(s)) T = s.split(/,\s+/); else T = s.split(",");
    T = T.map(function(x){ return x.trim(); }).filter(Boolean); if(T.length !== n) return null;
    var v = T.map(function(x){ var r = /^(-?\d+)\/(\d+)$/.exec(x); return r ? +r[1] / +r[2] : MS_KARTE.lies(x); });
    return v.every(function(x){ return isFinite(x); }) ? v : null;
  }
  function pruefe(A, ans){
    var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" };
    if(A.ein === "wahl") return { ok: s === A.lsg };
    if(A.ein === "zahl"){ var x = MS_KARTE.lies(s); if(isNaN(x)) return { ok: false, ungueltig: "form" }; return { ok: Math.abs(x - A.lsg) <= (A.tol || 1e-6) + 1e-9 }; }
    var v = liesVek(s, A.lsg.length); if(!v) return { ok: false, fast: alle(A.lsg.length === 2 ? "tippV2" : "tippV") };
    return { ok: v.every(function(x, i){ return Math.abs(x - A.lsg[i]) < 1e-6; }) };
  }
  function antwort(A){ if(A.ein === "wahl") return A.lsg; if(A.ein === "zahl") return MS_KARTE.zahl(A.lsg, "de"); return "(" + A.lsg.map(function(x){ return String(Math.round(x * 1e6) / 1e6).replace(".", ","); }).join(" | ") + ")"; }
  function antwortText(A){ var lang = MS_KARTE.sprache(); if(A.ein === "zahl") return z(A.lsg, lang) + (A.win ? "°" : ""); return vTxt(A.lsg, lang); }
  function gross(h){ return '<p><span class="mk-ausdr" dir="ltr"><span class="vkZ">' + h + "</span></span></p>"; }
  function frage(A, lang){
    var e = MS_KARTE.esc, ph = function(k, v){ var s = e(tx(k, null, lang)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }, tipp = Array.isArray(A.lsg) ? '<p class="mk-tipp">' + e(tx(A.lsg.length === 2 ? "tippV2" : "tippV", null, lang)) + "</p>" : A.rund ? '<p class="mk-tipp">' + e(tx("runden", null, lang)) + "</p>" : "";
    switch(A.art){
      case "ab": return (A.d ? "<p>" + ph("q_d", { a: pTxt("A", A.A, lang), b: pTxt("B", A.B, lang), c: pTxt("C", A.C, lang) }) + "</p>" : "<p>" + ph("q_ab", { p: pTxt("P", A.P, lang), q: pTxt("Q", A.Q, lang) }) + "</p>") + tipp;
      case "bet": return "<p>" + e(tx("q_bet", null, lang)) + "</p>" + gross("v = " + vHtml(A.v, lang)) + tipp;
      case "lin": return A.kreuz ? "<p>" + e(tx("q_kreuz", null, lang)) + "</p>" + gross("a = " + vHtml(A.a, lang) + " , b = " + vHtml(A.b, lang)) + tipp
        : "<p>" + e(tx("q_lin", null, lang)) + "</p>" + gross((A.r === 1 ? "" : z(A.r, lang) + " · ") + vHtml(A.a, lang) + (A.s < 0 ? " " + MINUS + " " : " + ") + (Math.abs(A.s) === 1 ? "" : Math.abs(A.s) + " · ") + vHtml(A.b, lang)) + tipp;
      case "sk": return "<p>" + e(tx(A.ortho ? "q_ortho" : A.win ? "q_win" : "q_sk", null, lang)) + "</p>" + gross("a = " + vHtml(A.a, lang) + " , b = " + vHtml(A.b, lang)) + tipp;
      case "mitte": return (A.schwer ? "<p>" + ph("q_schwer", { a: pTxt("A", A.A, lang), b: pTxt("B", A.B, lang), c: pTxt("C", A.C, lang) }) + "</p>" : "<p>" + ph("q_mitte", { p: pTxt("P", A.P, lang), q: pTxt("Q", A.Q, lang) }) + "</p>") + tipp;
      default: return A.par ? "<p>" + e(tx("q_par", null, lang)) + "</p>" + gross("a = " + vHtml(A.a, lang) + " , b = " + vHtml(A.b, lang))
        : "<p>" + e(tx("q_lage", null, lang)) + "</p>" + gross("g: x = " + vHtml(A.p, lang) + " + r · " + vHtml(A.u, lang)) + gross("h: x = " + vHtml(A.q, lang) + " + s · " + vHtml(A.v, lang));
    }
  }
  function zeile(l, r){ return '<div class="mk-wz"><span class="mk-wl">' + MS_KARTE.esc(l) + '</span><span class="mk-wr vkZ" dir="ltr">' + r + "</span></div>"; }
  function k(x, lang){ return x < 0 ? "(" + z(x, lang) + ")" : z(x, lang); }
  function weg(A, lang){
    var t = function(x, v){ return tx(x, v, lang); }, e = MS_KARTE.esc, V = function(v){ return vHtml(v, lang); };
    switch(A.art){
      case "ab": return A.d ? zeile("D = A + (C − B)", V(A.A) + " + (" + V(A.C) + " − " + V(A.B) + ") = <b>" + V(A.lsg) + "</b>") : zeile("PQ = Q − P", V(A.Q) + " − " + V(A.P) + " = <b>" + V(A.lsg) + "</b>");
      case "bet": { var q = A.v.map(function(x){ return k(x, lang) + "²"; }).join(" + "); return zeile("|v|", "√(" + q + ") = √" + z(dot(A.v, A.v), lang) + (A.rund ? " ≈ <b>" + z(A.lsg, lang) + "</b>" : " = <b>" + z(A.lsg, lang) + "</b>")); }
      case "lin": if(A.kreuz){ var a = A.a, b = A.b; return zeile("a × b", "(" + [k(a[1], lang) + "·" + k(b[2], lang) + " − " + k(a[2], lang) + "·" + k(b[1], lang), k(a[2], lang) + "·" + k(b[0], lang) + " − " + k(a[0], lang) + "·" + k(b[2], lang), k(a[0], lang) + "·" + k(b[1], lang) + " − " + k(a[1], lang) + "·" + k(b[0], lang)].join(" | ") + ")") + zeile("", "= <b>" + V(A.lsg) + "</b>"); }
        return zeile("", V(mul(A.r, A.a)) + " + " + V(mul(A.s, A.b)) + " = <b>" + V(A.lsg) + "</b>");
      case "sk": {
        var s = A.a.map(function(x, i){ return k(x, lang) + "·" + k(A.b[i], lang); }).join(" + "), d = dot(A.a, A.b);
        if(A.ortho) return zeile("a · b", s + " = " + z(d, lang)) + zeile("", "<b>" + e(t(d === 0 ? "orthoJa" : "orthoNein")) + "</b>");
        if(!A.win) return zeile("a · b", s + " = <b>" + z(d, lang) + "</b>");
        return zeile("a · b", s + " = " + z(d, lang)) + zeile("|a|, |b|", "√" + z(dot(A.a, A.a), lang) + ", √" + z(dot(A.b, A.b), lang)) + zeile("cos α", z(d, lang) + " : (√" + z(dot(A.a, A.a), lang) + " · √" + z(dot(A.b, A.b), lang) + ") ≈ " + z(Math.round(d / (len(A.a) * len(A.b)) * 1e4) / 1e4, lang)) + zeile("α", "≈ <b>" + z(A.lsg, lang) + "°</b>");
      }
      case "mitte": return A.schwer ? zeile("S = ⅓ · (A + B + C)", "⅓ · " + V(add(add(A.A, A.B), A.C)) + " = <b>" + V(A.lsg) + "</b>") : zeile("M = ½ · (P + Q)", "½ · " + V(add(A.P, A.Q)) + " = <b>" + V(A.lsg) + "</b>");
      default: {
        if(A.par){ var kk = vielfaches(A.a, A.b); return zeile("", "<b>" + e(kk != null ? t("parJa", { k: z(kk, lang) }) : t("parNein")) + "</b>"); }
        var ku = vielfaches(A.u, A.v), o = zeile(t("richtung"), V(A.u) + ", " + V(A.v) + " → " + e(t("vielfach")) + " " + e(t(ku != null ? "ja" : "nein")));
        if(ku != null){ var auf = vielfaches(A.u, sub(A.q, A.p)) != null || nullV(sub(A.q, A.p)); o += zeile(t("punktProbe"), V(A.q) + " − " + V(A.p) + " = " + V(sub(A.q, A.p)) + " → " + e(t(auf ? "ja" : "nein"))); }
        else o += zeile(t("gleichsetzen"), V(A.p) + " + r · " + V(A.u) + " = " + V(A.q) + " + s · " + V(A.v) + " → " + e(t(A.lageArt === "schnitt" ? "loesbar" : "nichtLoesbar")) + (A.S ? " · S = " + V(A.S) : ""));
        return o + zeile("", "<b>g, h: " + e(t("l_" + A.lageArt)) + "</b>");
      }
    }
  }
  function hinweise(A, lang){
    var t = function(x){ return tx(x, null, lang); };
    switch(A.art){
      case "ab": return [t(A.d ? "h_d" : "h_ab")];
      case "bet": return [t("h_bet")];
      case "lin": return [t(A.kreuz ? "h_kreuz" : "h_lin")];
      case "sk": return [t(A.ortho ? "h_ortho" : A.win ? "h_win" : "h_sk")].concat(A.win ? [t("h_sk")] : []);
      case "mitte": return [t(A.schwer ? "h_schwer" : "h_mitte")];
      default: return [t(A.par ? "h_par" : "h_lage")];
    }
  }
  function start(){
    var host = document.getElementById("s_ueben"); if(!host || !window.MS_KARTE || document.getElementById("veK")) return;
    var st0 = document.createElement("style");
    st0.textContent = ".vkK{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:9px;padding:0 7px;margin:2px 3px;line-height:1.25}.vkZ{display:inline-flex;flex-wrap:wrap;align-items:center;gap:4px}.mk-weg .vkK{font-size:15px}";
    document.head.appendChild(st0);
    var alt = document.createElement("div"); alt.id = "veAlt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
    var K = MS_KARTE.neu({ host: host, id: "veK", typ: "math.vektoren.mix", topics: ["vektoren"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(x, i){ var o = {}; for(var l in P) o[l] = P[l].a[i]; return { k: x, n: o }; }),
      gen: function(st, art){ var A = gen(st, art); if(A.ein === "vek") A.ein = "text";
        if(A.ein === "wahl") A.wahl = A.lageArt ? ["l_schnitt", "l_par", "l_ident", "l_wind"].map(alle) : [alle("ja"), alle("nein")];
        if(A.win) A.einheit = "°"; return A; },
      pruefe: pruefe, frage: frage, weg: weg, hinweise: hinweise, antwort: antwort, antwortText: antwortText,
      extra: { n: alle("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
    alt.hidden = true;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.vektoren" && K) K.extra(true);
    window.MS_VE_KARTE = K;
  }
  if(document.getElementById("s_ueben")) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_VE_GEN = { gen: gen, pruefe: pruefe, liesVek: liesVek };
})();
