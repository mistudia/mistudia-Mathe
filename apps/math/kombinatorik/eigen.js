// kombinatorik/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigene Anzahl n und Auswahl k, Art (Reihenfolge? Wiederholung?) → Anzahl der Möglichkeiten selbst berechnen → prüfen → Formel und Rechnung.
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Aus n Dingen werden k ausgewählt. Lege fest, ob die Reihenfolge zählt und ob Wiederholungen erlaubt sind (z. B. PIN: mit Reihenfolge, mit Wiederholung; Lotto: ohne Reihenfolge, ohne Wiederholung).", n: "n =", k: "k =", art: "Art:", rw: "mit Reihenfolge, mit Wiederholung", ro: "mit Reihenfolge, ohne Wiederholung", ow: "ohne Reihenfolge, mit Wiederholung", oo: "ohne Reihenfolge, ohne Wiederholung", fehl: "Bitte ganze Zahlen eingeben: n von 1 bis 60, k von 1 bis 30 (ohne Wiederholung k ≤ n).", anz: "Anzahl der Möglichkeiten:", f: "Formel:" },
    en: { hilfe: "k things are chosen from n. Decide whether order matters and whether repeats are allowed (e.g. PIN: ordered, with repeats; lottery: unordered, without repeats).", n: "n =", k: "k =", art: "Type:", rw: "ordered, with repetition", ro: "ordered, without repetition", ow: "unordered, with repetition", oo: "unordered, without repetition", fehl: "Please enter whole numbers: n from 1 to 60, k from 1 to 30 (without repetition k ≤ n).", anz: "Number of possibilities:", f: "Formula:" },
    es: { hilfe: "Se eligen k de n cosas. Decide si importa el orden y si se permiten repeticiones (p. ej. PIN: con orden y con repetición; lotería: sin orden y sin repetición).", n: "n =", k: "k =", art: "Tipo:", rw: "con orden, con repetición", ro: "con orden, sin repetición", ow: "sin orden, con repetición", oo: "sin orden, sin repetición", fehl: "Escribe números enteros: n de 1 a 60, k de 1 a 30 (sin repetición k ≤ n).", anz: "Número de posibilidades:", f: "Fórmula:" },
    zh: { hilfe: "从 n 个中选 k 个。确定是否计顺序、是否允许重复（例如密码：有顺序、可重复；彩票：无顺序、不重复）。", n: "n =", k: "k =", art: "类型：", rw: "有顺序，可重复", ro: "有顺序，不重复", ow: "无顺序，可重复", oo: "无顺序，不重复", fehl: "请输入整数：n 为 1 到 60，k 为 1 到 30（不重复时 k ≤ n）。", anz: "可能的个数：", f: "公式：" },
    fr: { hilfe: "On choisit k objets parmi n. Indique si l’ordre compte et si les répétitions sont permises (p. ex. code PIN : ordonné, avec répétition ; loto : non ordonné, sans répétition).", n: "n =", k: "k =", art: "Type :", rw: "ordonné, avec répétition", ro: "ordonné, sans répétition", ow: "non ordonné, avec répétition", oo: "non ordonné, sans répétition", fehl: "Entre des entiers : n de 1 à 60, k de 1 à 30 (sans répétition k ≤ n).", anz: "Nombre de possibilités :", f: "Formule :" },
    ru: { hilfe: "Из n предметов выбирают k. Реши, важен ли порядок и разрешены ли повторения (напр. PIN: с порядком и с повторениями; лотерея: без порядка и без повторений).", n: "n =", k: "k =", art: "Вид:", rw: "с порядком, с повторениями", ro: "с порядком, без повторений", ow: "без порядка, с повторениями", oo: "без порядка, без повторений", fehl: "Введи целые числа: n от 1 до 60, k от 1 до 30 (без повторений k ≤ n).", anz: "Число вариантов:", f: "Формула:" },
    ar: { hilfe: "يُختار k من n أشياء. حدّد هل الترتيب مهم وهل التكرار مسموح (مثل الرمز السري: بترتيب ومع تكرار؛ اليانصيب: بلا ترتيب وبلا تكرار).", n: "n =", k: "k =", art: "النوع:", rw: "بترتيب، مع تكرار", ro: "بترتيب، بلا تكرار", ow: "بلا ترتيب، مع تكرار", oo: "بلا ترتيب، بلا تكرار", fehl: "اكتب أعدادًا صحيحة: n من 1 إلى 60، و k من 1 إلى 30 (بلا تكرار k ≤ n).", anz: "عدد الإمكانات:", f: "الصيغة:" },
    ja: { hilfe: "n 個から k 個を選びます。順番を区別するか、くり返しを許すかを決めてください（例：暗証番号は順番あり・くり返しあり、宝くじは順番なし・くり返しなし）。", n: "n =", k: "k =", art: "種類：", rw: "順番あり・くり返しあり", ro: "順番あり・くり返しなし", ow: "順番なし・くり返しあり", oo: "順番なし・くり返しなし", fehl: "整数を入力してください：n は 1〜60、k は 1〜30（くり返しなしなら k ≤ n）。", anz: "場合の数：", f: "公式：" },
    pt: { hilfe: "Escolhem-se k de n coisas. Decida se a ordem conta e se repetições são permitidas (ex. PIN: com ordem, com repetição; loteria: sem ordem, sem repetição).", n: "n =", k: "k =", art: "Tipo:", rw: "com ordem, com repetição", ro: "com ordem, sem repetição", ow: "sem ordem, com repetição", oo: "sem ordem, sem repetição", fehl: "Digite números inteiros: n de 1 a 60, k de 1 a 30 (sem repetição k ≤ n).", anz: "Número de possibilidades:", f: "Fórmula:" },
    it: { hilfe: "Da n oggetti se ne scelgono k. Decidi se conta l’ordine e se sono ammesse ripetizioni (es. PIN: con ordine, con ripetizione; lotto: senza ordine, senza ripetizione).", n: "n =", k: "k =", art: "Tipo:", rw: "con ordine, con ripetizione", ro: "con ordine, senza ripetizione", ow: "senza ordine, con ripetizione", oo: "senza ordine, senza ripetizione", fehl: "Scrivi numeri interi: n da 1 a 60, k da 1 a 30 (senza ripetizione k ≤ n).", anz: "Numero di possibilità:", f: "Formula:" }
  });
  var B = MS_EIGEN.bdi;
  function bk(n, k){ var r = 1; for(var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function g(v){ return v.toLocaleString(window.MS_MATH_LANG === "en" ? "en-US" : "de-DE"); }
  MS_EIGEN.ueben({
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "n", label: "n =", ph: "10", zahl: true }, { k: "k", label: "k =", ph: "4", zahl: true },
      { k: "art", label: function(){ return t("art"); }, optionen: function(){ return ["rw", "ro", "ow", "oo"].map(function(x){ return [x, t(x)]; }); }, wert: "rw" }],
    erstelle: function(w){
      var n = Number(String(w.n).trim()), k = Number(String(w.k).trim()), a = w.art;
      if(!Number.isInteger(n) || !Number.isInteger(k) || n < 1 || n > 60 || k < 1 || k > 30 || ((a === "ro" || a === "oo") && k > n)) throw { meldung: t("fehl") };
      var r, f, rech;
      if(a === "rw"){ r = Math.pow(n, k); f = "nᵏ"; rech = n + "^" + k; }
      else if(a === "ro"){ r = 1; var fak = []; for(var i = 0; i < k; i++){ r *= n - i; fak.push(n - i); } f = "n! : (n − k)!"; rech = fak.join(" · "); }
      else if(a === "ow"){ r = bk(n + k - 1, k); f = "(n + k − 1 über k)"; rech = "(" + (n + k - 1) + " über " + k + ")"; }
      else { r = bk(n, k); f = "(n über k) = n! : (k! · (n − k)!)"; rech = "(" + n + " über " + k + ")"; }
      if(!Number.isSafeInteger(r)) throw { meldung: t("fehl") };
      return { aufgabe: B("n = " + n + ", k = " + k) + " – " + t(a), fragen: [{ art: "zahl", label: function(){ return t("anz"); }, soll: r, anzeige: g(r) }],
        weg: '<p class="z">' + t("f") + " " + B(f) + '</p><p class="z">' + B(rech + " = " + g(r)) + "</p>" };
    }
  });
})();
