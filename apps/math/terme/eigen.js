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
  // ---------- Lösungsweg Glied für Glied (18.12.2026, Wunsch Markus) ----------
  // Term → Summanden (Vorzeichen auf Ebene 0) → Faktoren (Klammern, Klammer^n als n Klammern, Zahlen/Monome davor) →
  // je Runde die ersten beiden Faktoren jedes Summanden Glied mal Glied → Ergebnisse → zum Schluss zusammenfassen.
  function summanden(s){
    var out = [], tiefe = 0, cur = "", vz = 1;
    for(var i = 0; i < s.length; i++){ var ch = s.charAt(i);
      if(ch === "(") tiefe++; else if(ch === ")") tiefe--;
      if(tiefe === 0 && (ch === "+" || ch === "-")){
        if(cur === "" || /[\^*\/]$/.test(cur)){ if(cur === ""){ if(ch === "-") vz = -vz; continue; } }
        else { out.push({ vz: vz, txt: cur }); vz = ch === "-" ? -1 : 1; cur = ""; continue; }
      }
      cur += ch; }
    if(cur) out.push({ vz: vz, txt: cur });
    return out;
  }
  function faktoren(txt){
    var f = [], i = 0, mono = "";
    while(i < txt.length){ var ch = txt.charAt(i);
      if(ch === "("){ var tf = 0, j = i; for(; j < txt.length; j++){ if(txt.charAt(j) === "(") tf++; else if(txt.charAt(j) === ")"){ tf--; if(!tf) break; } }
        var inner = txt.slice(i, j + 1), e = 1; i = j + 1; var m = /^\^(\d+)/.exec(txt.slice(i)); if(m){ e = +m[1]; i += m[0].length; }
        if(mono){ f.push(mono); mono = ""; } for(var k = 0; k < Math.min(e, 6); k++) f.push(inner); continue; }
      if(ch === "*"){ if(mono){ f.push(mono); mono = ""; } i++; continue; }
      mono += ch; i++; }
    if(mono) f.push(mono);
    return f;
  }
  function glieder(p){ var L = []; for(var e = p.length - 1; e >= 0; e--) if(p[e] && p[e].n !== 0) L.push({ c: p[e], e: e }); return L.length ? L : [{ c: FK.B(0), e: 0 }]; }
  function hoch(e){ return e === 1 ? "x" : "x" + String(e).split("").map(function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); }
  function betrag(g){ var a = FK.B(Math.abs(g.c.n), g.c.d), z = FK.btxt(a); return g.e === 0 ? z : (a.n === 1 && a.d === 1 ? "" : z) + hoch(g.e); }
  function mono(g, klammer){ var s = (g.c.n < 0 ? "−" : "") + betrag(g); return klammer && g.c.n < 0 ? "(" + s + ")" : s; }
  function summe(L){ return L.map(function(g, i){ return i === 0 ? mono(g) : (g.c.n < 0 ? " − " : " + ") + betrag(g); }).join(""); }
  function mal(g, h){ return { c: FK.Bz.mul(g.c, h.c), e: g.e + h.e }; }
  function weiter(teile){ return teile.map(function(x, i){ var s = x; return i === 0 ? s : (/^−/.test(s) ? " − " + s.slice(1) : " + " + s); }).join(""); }
  function wegGlieder(roh){
    var s = roh.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[·×]/g, "*").replace(/,/g, ".").replace(/[:÷]/g, "/").replace(/²/g, "^2").replace(/³/g, "^3");
    var S = summanden(s).map(function(x){ var F = faktoren(x.txt).map(function(f){ return glieder(FK.parse(f)); }); if(x.vz < 0) F[0] = F[0].map(function(g){ return { c: FK.Bz.neg(g.c), e: g.e }; }); return F; });
    var zeilen = [], runden = 0;
    while(S.some(function(F){ return F.length > 1; }) && runden++ < 8){
      var paare = [], erg = [];
      S.forEach(function(F){
        var rest = F.slice(2).map(function(G){ return " · (" + summe(G) + ")"; }).join("");
        if(F.length < 2){ paare.push(summe(F[0])); erg.push(summe(F[0])); return; }
        var P = [], R = [];
        F[0].forEach(function(g){ F[1].forEach(function(h){ P.push(mono(g, false) + " · " + mono(h, true)); R.push(mal(g, h)); }); });
        paare.push(rest ? "(" + weiter(P) + ")" + rest : weiter(P)); erg.push(rest ? "(" + summe(R) + ")" + rest : summe(R));
        F.splice(0, 2, R);
      });
      zeilen.push({ art: "w1", txt: weiter(paare) }, { art: "", txt: weiter(erg) });
      // vor der nächsten Runde gleichartige Glieder innerhalb eines Summanden zusammenfassen
      var geaendert = false;
      S.forEach(function(F){ if(F.length > 1){ var neu = glieder(F[0].reduce(function(p, g){ var q = p.slice(); while(q.length <= g.e) q.push(FK.B(0)); q[g.e] = FK.Bz.add(q[g.e], g.c); return q; }, [FK.B(0)])); if(neu.length !== F[0].length) geaendert = true; F[0] = neu; } });
      if(geaendert) zeilen.push({ art: "w2", txt: weiter(S.map(function(F){ return F.length > 1 ? "(" + summe(F[0]) + ")" + F.slice(1).map(function(G){ return " · (" + summe(G) + ")"; }).join("") : summe(F[0]); })) });
    }
    return zeilen;
  }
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
        weg: (function(){
          var Zl = []; try { Zl = wegGlieder(roh); } catch(e){ Zl = []; }
          var h = '<p class="z">' + B("T(x) = " + zeig) + "</p>", letzte = "";
          Zl.forEach(function(z){ if(z.art) h += '<p class="z">' + esc(t(z.art)) + "</p>"; h += '<p class="z">' + B("= " + esc(z.txt)) + "</p>"; letzte = z.txt; });
          var fertig = esc(FK.ptxt(p));
          if(letzte.replace(/\s/g, "") !== FK.ptxt(p).replace(/\s/g, "")) h += '<p class="z">' + esc(t("w2")) + "</p>";
          return h + '<p class="z"><b>' + B("T(x) = " + fertig) + "</b></p>";
        })() };
    }
  });
})();
