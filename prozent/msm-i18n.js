// Zusätzliche Sprachen für "Prozente & Dezimalzahlen" in der Mathe-App (zh, fr, ru, ar, ja, pt, it).
texte.zh = { titel: "miStudia - 百分数转换", anleitung: "补全另外两种表示方法。", blau: "蓝色 = 已知", beispiel: "例：0.5 = 50 % = 1/2", leicht: "简单", mittel: "中等", schwer: "困难", dezimal: "小数", prozent: "百分数", bruch: "分数", pruefen: "检查", loesung: "答案", neu: "新题目", ergebnis: "你完全答对了 {gesamt} 题中的 {richtig} 题。", loesungen: "💡 已显示答案。", copyright: "保留所有权利。" };
texte.fr = { titel: "miStudia - Pourcentages", anleitung: "Complète les deux écritures manquantes.", blau: "Bleu = donné", beispiel: "Exemple : 0,5 = 50 % = 1/2", leicht: "Facile", mittel: "Moyen", schwer: "Difficile", dezimal: "Décimal", prozent: "Pourcentage", bruch: "Fraction", pruefen: "Vérifier", loesung: "Solution", neu: "Nouveaux exercices", ergebnis: "Tu as {richtig} exercices entièrement justes sur {gesamt}.", loesungen: "💡 Les solutions sont affichées.", copyright: "Tous droits réservés." };
texte.ru = { titel: "miStudia - Проценты", anleitung: "Заполни две недостающие записи.", blau: "Синим = дано", beispiel: "Пример: 0,5 = 50 % = 1/2", leicht: "Легко", mittel: "Средне", schwer: "Сложно", dezimal: "Десятичная дробь", prozent: "Проценты", bruch: "Дробь", pruefen: "Проверить", loesung: "Решение", neu: "Новые задания", ergebnis: "Полностью верно решено {richtig} из {gesamt} заданий.", loesungen: "💡 Показаны решения.", copyright: "Все права защищены." };
texte.ar = { titel: "miStudia - النسب المئوية", anleitung: "أكمل التمثيلين الناقصين.", blau: "الأزرق = معطى", beispiel: "مثال: 0,5 = 50 % = 1/2", leicht: "سهل", mittel: "متوسط", schwer: "صعب", dezimal: "عدد عشري", prozent: "نسبة مئوية", bruch: "كسر", pruefen: "تحقق", loesung: "الحل", neu: "تمارين جديدة", ergebnis: "حللت {richtig} من {gesamt} تمارين بشكل صحيح تمامًا.", loesungen: "💡 يتم عرض الحلول.", copyright: "جميع الحقوق محفوظة." };
texte.ja = { titel: "miStudia - 百分率の変換", anleitung: "足りない2つの表し方をうめよう。", blau: "青 = 問題の数", beispiel: "例：0.5 = 50 % = 1/2", leicht: "かんたん", mittel: "ふつう", schwer: "むずかしい", dezimal: "小数", prozent: "百分率", bruch: "分数", pruefen: "答え合わせ", loesung: "答え", neu: "新しい問題", ergebnis: "{gesamt}問中 {richtig}問ぜんぶ正解だよ。", loesungen: "💡 答えを表示しています。", copyright: "All rights reserved." };
texte.pt = { titel: "miStudia - Porcentagem", anleitung: "Complete as duas representações que faltam.", blau: "Azul = dado", beispiel: "Exemplo: 0,5 = 50 % = 1/2", leicht: "Fácil", mittel: "Médio", schwer: "Difícil", dezimal: "Decimal", prozent: "Porcentagem", bruch: "Fração", pruefen: "Conferir", loesung: "Solução", neu: "Novos exercícios", ergebnis: "Você acertou completamente {richtig} de {gesamt} exercícios.", loesungen: "💡 As soluções estão sendo mostradas.", copyright: "Todos os direitos reservados." };
texte.it = {
    titel: "miStudia - Conversione di percentuali",
    anleitung: "Completa le due rappresentazioni mancanti.",
    blau: "Blu = dato",
    beispiel: "Esempio: 0,5 = 50 % = 1/2",
    leicht: "Facile",
    mittel: "Medio",
    schwer: "Difficile",
    dezimal: "Numero decimale",
    prozent: "Percentuale",
    bruch: "Frazione",
    pruefen: "Controlla",
    loesung: "Soluzione",
    neu: "Nuovi esercizi",
    ergebnis: "Hai {richtig} esercizi su {gesamt} completamente giusti.",
    loesungen: "💡 Vengono mostrate le soluzioni.",
    copyright: "Tutti i diritti riservati."
  };
window.MS_LANG = {
  hide: ".sprache-box",
  apply: function(l){ if(texte[l]) spracheWaehlen(l); }
};
