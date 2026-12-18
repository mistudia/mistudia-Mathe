// terme/eigen.js – 18.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ im Reiter Üben (/eigene-aufgabe.js)
// Eigener Term mit Klammern → selbst ausmultiplizieren und zusammenfassen → prüfen (jede gleichwertige Schreibweise ohne Klammer zählt).
(function(){
  "use strict";
  if(!window.MS_EIGEN) return;
  var t = MS_EIGEN.texte({
    de: { hilfe: "Gib einen Term mit Klammern und der Variablen x ein, z. B. (2x + 3)(x − 4) oder 3(x − 2) − 2(x + 5). Dann multiplizierst du aus und fasst zusammen.", f: "Term:", frage: "Ausmultipliziert:", auf: "Multipliziere aus und fasse zusammen:", ohne: "Bitte einen Term mit Klammern eingeben, z. B. (2x + 3)(x − 4).", fehl: "Das verstehe ich nicht. Erlaubt: Zahlen, x, + − · ( ) und ^2.", w1: "Jedes Glied der einen Klammer mit jedem Glied der anderen malnehmen (bzw. die Zahl vor der Klammer mit jedem Glied).", w2: "Gleichartige Glieder (x², x, Zahlen) zusammenfassen:" },
    en: { hilfe: "Type a term with brackets and the variable x, e.g. (2x + 3)(x − 4) or 3(x − 2) − 2(x + 5). Then multiply out and simplify.", f: "Term:", frage: "Multiplied out:", auf: "Multiply out and simplify:", ohne: "Please type a term with brackets, e.g. (2x + 3)(x − 4).", fehl: "I don’t understand that. Allowed: numbers, x, + − · ( ) and ^2.", w1: "Multiply every term in one bracket by every term in the other (or the number in front by every term).", w2: "Collect like terms (x², x, numbers):" },
    es: { hilfe: "Escribe un término con paréntesis y la variable x, p. ej. (2x + 3)(x − 4) o 3(x − 2) − 2(x + 5). Luego desarrolla y simplifica.", f: "Término:", frage: "Desarrollado:", auf: "Desarrolla y simplifica:", ohne: "Escribe un término con paréntesis, p. ej. (2x + 3)(x − 4).", fehl: "No lo entiendo. Se permite: números, x, + − · ( ) y ^2.", w1: "Multiplica cada término de un paréntesis por cada término del otro (o el número de delante por cada término).", w2: "Agrupa los términos semejantes (x², x, números):" },
    zh: { hilfe: "输入一个含括号和变量 x 的式子，例如 (2x + 3)(x − 4) 或 3(x − 2) − 2(x + 5)。然后展开并合并。", f: "式子：", frage: "展开后：", auf: "展开并合并同类项：", ohne: "请输入含括号的式子，例如 (2x + 3)(x − 4)。", fehl: "看不懂。可用：数字、x、+ − · ( ) 和 ^2。", w1: "一个括号里的每一项乘另一个括号里的每一项（或括号前的数乘每一项）。", w2: "合并同类项（x²、x、常数）：" },
    fr: { hilfe: "Tape une expression avec parenthèses et la variable x, p. ex. (2x + 3)(x − 4) ou 3(x − 2) − 2(x + 5). Ensuite développe et réduis.", f: "Expression :", frage: "Développée :", auf: "Développe et réduis :", ohne: "Tape une expression avec parenthèses, p. ex. (2x + 3)(x − 4).", fehl: "Je ne comprends pas. Autorisé : nombres, x, + − · ( ) et ^2.", w1: "Multiplier chaque terme d’une parenthèse par chaque terme de l’autre (ou le nombre devant par chaque terme).", w2: "Regrouper les termes semblables (x², x, nombres) :" },
    ru: { hilfe: "Введи выражение со скобками и переменной x, напр. (2x + 3)(x − 4) или 3(x − 2) − 2(x + 5). Потом раскрой скобки и приведи подобные.", f: "Выражение:", frage: "После раскрытия скобок:", auf: "Раскрой скобки и приведи подобные:", ohne: "Введи выражение со скобками, напр. (2x + 3)(x − 4).", fehl: "Не понимаю. Можно: числа, x, + − · ( ) и ^2.", w1: "Каждый член одной скобки умножить на каждый член другой (или число перед скобкой на каждый член).", w2: "Привести подобные (x², x, числа):" },
    ar: { hilfe: "اكتب حدًّا فيه أقواس والمتغير x، مثل (2x + 3)(x − 4) أو 3(x − 2) − 2(x + 5). ثم فُكّ الأقواس واجمع.", f: "الحد:", frage: "بعد الفك:", auf: "فُكّ الأقواس واجمع الحدود المتشابهة:", ohne: "اكتب حدًّا فيه أقواس، مثل (2x + 3)(x − 4).", fehl: "لم أفهم ذلك. المسموح: أعداد و x و + − · ( ) و ^2.", w1: "اضرب كل حد في قوس في كل حد في القوس الآخر (أو العدد أمام القوس في كل حد).", w2: "اجمع الحدود المتشابهة (x² و x والأعداد):" },
    ja: { hilfe: "かっこと変数 x を使った式を入力してください（例：(2x + 3)(x − 4)、3(x − 2) − 2(x + 5)）。そのあと展開して整理しよう。", f: "式：", frage: "展開した式：", auf: "展開して整理しよう：", ohne: "かっこを使った式を入力してください。例：(2x + 3)(x − 4)", fehl: "読み取れません。使えるもの：数、x、+ − · ( )、^2", w1: "一方のかっこの各項に、もう一方のかっこの各項をかける（かっこの前の数は各項にかける）。", w2: "同類項（x²、x、数）をまとめる：" },
    pt: { hilfe: "Digite um termo com parênteses e a variável x, ex. (2x + 3)(x − 4) ou 3(x − 2) − 2(x + 5). Depois desenvolva e simplifique.", f: "Termo:", frage: "Desenvolvido:", auf: "Desenvolva e simplifique:", ohne: "Digite um termo com parênteses, ex. (2x + 3)(x − 4).", fehl: "Não entendi. Permitido: números, x, + − · ( ) e ^2.", w1: "Multiplique cada termo de um parêntese por cada termo do outro (ou o número da frente por cada termo).", w2: "Junte os termos semelhantes (x², x, números):" },
    it: { hilfe: "Scrivi un’espressione con parentesi e la variabile x, es. (2x + 3)(x − 4) o 3(x − 2) − 2(x + 5). Poi svolgi e somma i termini simili.", f: "Espressione:", frage: "Svolta:", auf: "Svolgi e somma i termini simili:", ohne: "Scrivi un’espressione con parentesi, es. (2x + 3)(x − 4).", fehl: "Non capisco. Consentito: numeri, x, + − · ( ) e ^2.", w1: "Moltiplica ogni termine di una parentesi per ogni termine dell’altra (o il numero davanti per ogni termine).", w2: "Somma i termini simili (x², x, numeri):" }
  });
  var esc = function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }, B = MS_EIGEN.bdi;
  MS_EIGEN.ueben({
    brauchtFK: true,
    hilfe: function(){ return t("hilfe"); },
    felder: [{ k: "term", label: function(){ return t("f"); }, ph: "(2x + 3)(x − 4)", breit: true }],
    erstelle: function(w){
      var roh = String(w.term).trim();
      if(roh.indexOf("(") < 0) throw { meldung: t("ohne") };
      var p; try { p = FK.parse(roh.replace(/,/g, ".").replace(/[:÷]/g, "/")); } catch(e){ throw { meldung: t("fehl") }; }
      var zeig = esc(roh.replace(/\*/g, "·").replace(/-/g, "−").replace(/\^2/g, "²").replace(/\^3/g, "³"));
      return { aufgabe: esc(t("auf")) + " " + B("T(x) = " + zeig),
        fragen: [{ art: "term", label: function(){ return t("frage"); }, soll: p, ohneKlammer: true }],
        weg: '<p class="z">' + B("T(x) = " + zeig) + '</p><p class="z">' + esc(t("w1")) + '</p><p class="z">' + esc(t("w2")) + '</p><p class="z"><b>' + B("T(x) = " + esc(FK.ptxt(p))) + "</b></p>" };
    }
  });
})();
