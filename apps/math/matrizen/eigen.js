// matrizen/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Zwei eigene quadratische Matrizen gleicher Größe (2×2 oder 3×3) → A + B, A · B und det(A) selbst berechnen → prüfen →
// Lösungsweg (elementweise; Zeile mal Spalte je Eintrag; det über ad − bc bzw. Sarrus).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib zwei Matrizen gleicher Größe (2×2 oder 3×3) zeilenweise ein: Zahlen mit Leerzeichen, Zeilen mit ; trennen, z. B. 1 2; 3 4. Matrix-Antworten genauso schreiben.", a: "Matrix A =", b: "Matrix B =", fehl: "Bitte zwei quadratische Matrizen gleicher Größe (2×2 oder 3×3) eingeben, z. B. 1 2; 3 4.", fm: "Bitte eine Matrix wie 1 2; 3 4 eingeben – gleich groß wie A und B.", w1: "Summe: Eintrag für Eintrag addieren:", w2: "Produkt: Eintrag cᵢⱼ = Zeile i von A mal Spalte j von B:", w3: "Determinante:", sarrus: "Regel von Sarrus" },
    en: { hilfe: "Type two matrices of the same size (2×2 or 3×3) row by row: numbers with spaces, rows separated by ;, e.g. 1 2; 3 4. Write matrix answers the same way.", a: "Matrix A =", b: "Matrix B =", fehl: "Please type two square matrices of the same size (2×2 or 3×3), e.g. 1 2; 3 4.", fm: "Please type a matrix like 1 2; 3 4 – the same size as A and B.", w1: "Sum: add entry by entry:", w2: "Product: entry cᵢⱼ = row i of A times column j of B:", w3: "Determinant:", sarrus: "rule of Sarrus" },
    es: { hilfe: "Escribe dos matrices del mismo tamaño (2×2 o 3×3) por filas: números con espacios, filas separadas por ;, p. ej. 1 2; 3 4. Las respuestas igual.", a: "Matriz A =", b: "Matriz B =", fehl: "Escribe dos matrices cuadradas del mismo tamaño (2×2 o 3×3), p. ej. 1 2; 3 4.", fm: "Escribe una matriz como 1 2; 3 4, del mismo tamaño que A y B.", w1: "Suma: elemento a elemento:", w2: "Producto: el elemento cᵢⱼ = fila i de A por columna j de B:", w3: "Determinante:", sarrus: "regla de Sarrus" },
    zh: { hilfe: "按行输入两个同样大小（2×2 或 3×3）的矩阵：数字之间用空格，行之间用 ; 隔开，例如 1 2; 3 4。矩阵答案也这样写。", a: "矩阵 A =", b: "矩阵 B =", fehl: "请输入两个同样大小的方阵（2×2 或 3×3），例如 1 2; 3 4。", fm: "请输入像 1 2; 3 4 这样的矩阵，大小与 A、B 相同。", w1: "和：对应元素相加：", w2: "积：元素 cᵢⱼ = A 的第 i 行乘 B 的第 j 列：", w3: "行列式：", sarrus: "萨吕法则" },
    fr: { hilfe: "Tape deux matrices de même taille (2×2 ou 3×3) ligne par ligne : nombres séparés par des espaces, lignes par ;, p. ex. 1 2; 3 4. Écris les réponses de la même façon.", a: "Matrice A =", b: "Matrice B =", fehl: "Tape deux matrices carrées de même taille (2×2 ou 3×3), p. ex. 1 2; 3 4.", fm: "Tape une matrice comme 1 2; 3 4 – de même taille que A et B.", w1: "Somme : coefficient par coefficient :", w2: "Produit : coefficient cᵢⱼ = ligne i de A fois colonne j de B :", w3: "Déterminant :", sarrus: "règle de Sarrus" },
    ru: { hilfe: "Введи две матрицы одного размера (2×2 или 3×3) по строкам: числа через пробел, строки через ;, напр. 1 2; 3 4. Ответы-матрицы — так же.", a: "Матрица A =", b: "Матрица B =", fehl: "Введи две квадратные матрицы одного размера (2×2 или 3×3), напр. 1 2; 3 4.", fm: "Введи матрицу вида 1 2; 3 4 — такого же размера, как A и B.", w1: "Сумма: складываем поэлементно:", w2: "Произведение: элемент cᵢⱼ = строка i из A на столбец j из B:", w3: "Определитель:", sarrus: "правило Саррюса" },
    ar: { hilfe: "اكتب مصفوفتين بالحجم نفسه (2×2 أو 3×3) صفًّا صفًّا: الأعداد بمسافات، والصفوف تفصلها ;، مثل 1 2; 3 4. واكتب إجابات المصفوفات بالطريقة نفسها.", a: "المصفوفة A =", b: "المصفوفة B =", fehl: "اكتب مصفوفتين مربعتين بالحجم نفسه (2×2 أو 3×3)، مثل 1 2; 3 4.", fm: "اكتب مصفوفة مثل 1 2; 3 4 – بحجم A و B نفسه.", w1: "المجموع: نجمع عنصرًا بعنصر:", w2: "الجداء: العنصر cᵢⱼ = الصف i من A ضرب العمود j من B:", w3: "المحدِّد:", sarrus: "قاعدة ساروس" },
    ja: { hilfe: "同じ大きさ（2×2 か 3×3）の行列を2つ、行ごとに入力してください：数は空白で、行は ; で区切る（例：1 2; 3 4）。行列の答えも同じ書き方で。", a: "行列 A =", b: "行列 B =", fehl: "同じ大きさの正方行列（2×2 か 3×3）を2つ入力してください。例：1 2; 3 4", fm: "1 2; 3 4 のように行列を入力してください（A、B と同じ大きさ）。", w1: "和：成分ごとにたす：", w2: "積：成分 cᵢⱼ = A の第 i 行 × B の第 j 列：", w3: "行列式：", sarrus: "サラスの方法" },
    pt: { hilfe: "Digite duas matrizes do mesmo tamanho (2×2 ou 3×3) por linhas: números com espaços, linhas separadas por ;, ex. 1 2; 3 4. Escreva as respostas do mesmo jeito.", a: "Matriz A =", b: "Matriz B =", fehl: "Digite duas matrizes quadradas do mesmo tamanho (2×2 ou 3×3), ex. 1 2; 3 4.", fm: "Digite uma matriz como 1 2; 3 4 – do mesmo tamanho de A e B.", w1: "Soma: elemento a elemento:", w2: "Produto: o elemento cᵢⱼ = linha i de A vezes coluna j de B:", w3: "Determinante:", sarrus: "regra de Sarrus" },
    it: { hilfe: "Scrivi due matrici della stessa dimensione (2×2 o 3×3) per righe: numeri separati da spazi, righe da ;, es. 1 2; 3 4. Scrivi allo stesso modo le risposte.", a: "Matrice A =", b: "Matrice B =", fehl: "Scrivi due matrici quadrate della stessa dimensione (2×2 o 3×3), es. 1 2; 3 4.", fm: "Scrivi una matrice come 1 2; 3 4 – della stessa dimensione di A e B.", w1: "Somma: elemento per elemento:", w2: "Prodotto: l’elemento cᵢⱼ = riga i di A per colonna j di B:", w3: "Determinante:", sarrus: "regola di Sarrus" }
  });
  var Z = MS_EIGEN.zahlTxt, B = MS_EIGEN.bdi, L = MS_EIGEN.liesZahl;
  function liesM(s){
    var zeilen = String(s).trim().replace(/^[\(\[]|[\)\]]$/g, "").split(/\s*[;\n|]\s*/).filter(Boolean);
    var M = zeilen.map(function(z){ return z.trim().split(/\s+|,\s+/).map(L); });
    var n = M.length; if(n < 2 || n > 3 || M.some(function(r){ return r.length !== n || r.some(function(v){ return !isFinite(v); }); })) return null;
    return M;
  }
  function k(v){ return v < 0 ? "(" + Z(v) + ")" : Z(v); }
  function mt(M){ return "( " + M.map(function(r){ return r.map(Z).join("  "); }).join(" ; ") + " )"; }
  function det(M){ if(M.length === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
    return M[0][0] * M[1][1] * M[2][2] + M[0][1] * M[1][2] * M[2][0] + M[0][2] * M[1][0] * M[2][1] - M[0][2] * M[1][1] * M[2][0] - M[0][0] * M[1][2] * M[2][1] - M[0][1] * M[1][0] * M[2][2]; }
  function gleichM(a, b){ return a.length === b.length && a.every(function(r, i){ return r.every(function(v, j){ return Math.abs(v - b[i][j]) < 1e-9; }); }); }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "a", label: function(){ return t("a"); }, ph: "1 2; 3 4", breit: true }, { k: "b", label: function(){ return t("b"); }, ph: "0 1; −1 2", breit: true }],
    erstelle: function(w){
      var A = liesM(w.a), Bm = liesM(w.b); if(!A || !Bm || A.length !== Bm.length) throw { meldung: t("fehl") };
      var n = A.length, S = A.map(function(r, i){ return r.map(function(v, j){ return v + Bm[i][j]; }); });
      var P = A.map(function(r, i){ return Bm[0].map(function(x, j){ return r.reduce(function(s, v, m){ return s + v * Bm[m][j]; }, 0); }); }), D = det(A);
      var w2 = []; for(var i = 0; i < n; i++) for(var j = 0; j < n; j++) w2.push("c" + "₁₂₃"[i] + "₁₂₃"[j] + " = " + A[i].map(function(v, m){ return k(v) + " · " + k(Bm[m][j]); }).join(" + ") + " = " + Z(P[i][j]));
      var wd = n === 2 ? "det A = a·d − b·c = " + k(A[0][0]) + " · " + k(A[1][1]) + " − " + k(A[0][1]) + " · " + k(A[1][0]) + " = " + Z(D) : "det A (" + t("sarrus") + ") = " + Z(D);
      var opt = function(M, fehler){ return { art: "text", anzeige: mt(M), fehler: function(){ return t("fm"); }, pruefe: function(roh){ var X = liesM(roh); if(!X || X.length !== n) return null; return gleichM(X, M); } }; };
      var f1 = opt(S); f1.label = "A + B ="; var f2 = opt(P); f2.label = "A · B =";
      return { aufgabe: B("A = " + mt(A)) + "&nbsp;&nbsp;" + B("B = " + mt(Bm)), fragen: [f1, f2, { art: "zahl", label: "det A =", soll: D }],
        weg: '<p class="z">' + t("w1") + "<br>" + B("A + B = " + mt(S)) + '</p><p class="z">' + t("w2") + "<br>" + w2.map(B).join("<br>") + "<br>" + B("A · B = " + mt(P)) + '</p><p class="z">' + t("w3") + "<br>" + B(wd) + "</p>" };
    }
  });
})();
