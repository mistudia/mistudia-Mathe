// rechengesetze/karte.js – 20.12.2026: Rechengesetze in der gemeinsamen Aufgaben-Karte (/aufgaben-karte.js).
// Stufen: 1 Punkt vor Strich · 2 Mit Klammern · 3 Potenzen & Variablen
// Arten:  Ausrechnen · Was zuerst? · Klammern setzen · Fehler finden · Welches Gesetz? · Geschickt rechnen
// Rechnen, Schritte und Texte kommen aus app.js (window.MS_RG, RG); die bisherige Übung bleibt als „Klassische Übung“.
(function(){
  "use strict";
  var P = {
    de: { st: ["Punkt vor Strich", "Mit Klammern", "Potenzen & Variablen"], klam: "Klammern setzen", fehl: "Fehler finden", klass: "Klassische Übung", ja: "Ja", nein: "Nein",
      q_zuerst: "Welche Rechnung kommt zuerst?", q_klam: "Wo müssen die Klammern stehen, damit {z} herauskommt?", q_fehl: "Stimmt diese Rechnung?",
      f_lr: "Fehler: Hier wurde einfach von links nach rechts gerechnet – Punkt vor Strich vergessen.", f_kl: "Fehler: Die Klammern wurden nicht beachtet.", f_po: "Fehler: Die Potenz wurde wie eine Multiplikation gerechnet ({b}² ist {b} · {b}, nicht {b} · 2).", stimmt: "Die Rechnung stimmt.",
      h_klam: "Rechne jede Möglichkeit aus – Klammern werden zuerst gerechnet.", h_fehl: "Rechne selbst nach: Klammern, Potenzen, Punkt vor Strich.", h_zuerst: "Klammern → Potenzen → Punkt (· :) → Strich (+ −). Gleichrangiges von links nach rechts." },
    en: { st: ["Multiplication before addition", "With brackets", "Powers & variables"], klam: "Place brackets", fehl: "Spot the mistake", klass: "Classic practice", ja: "Yes", nein: "No",
      q_zuerst: "Which calculation comes first?", q_klam: "Where do the brackets go so that the result is {z}?", q_fehl: "Is this calculation correct?",
      f_lr: "Mistake: this was simply worked out from left to right – multiplication/division before addition/subtraction was ignored.", f_kl: "Mistake: the brackets were ignored.", f_po: "Mistake: the power was treated like a multiplication ({b}² is {b} · {b}, not {b} · 2).", stimmt: "The calculation is correct.",
      h_klam: "Work out each option – brackets are calculated first.", h_fehl: "Check it yourself: brackets, powers, then · and : before + and −.", h_zuerst: "Brackets → powers → · and : → + and −. Equal-ranked operations from left to right." },
    es: { st: ["Multiplicar antes de sumar", "Con paréntesis", "Potencias y variables"], klam: "Poner paréntesis", fehl: "Encontrar el error", klass: "Práctica clásica", ja: "Sí", nein: "No",
      q_zuerst: "¿Qué operación va primero?", q_klam: "¿Dónde van los paréntesis para que el resultado sea {z}?", q_fehl: "¿Es correcta esta cuenta?",
      f_lr: "Error: se calculó de izquierda a derecha sin hacer antes las multiplicaciones y divisiones.", f_kl: "Error: no se respetaron los paréntesis.", f_po: "Error: la potencia se calculó como una multiplicación ({b}² es {b} · {b}, no {b} · 2).", stimmt: "La cuenta es correcta.",
      h_klam: "Calcula cada opción: los paréntesis van primero.", h_fehl: "Compruébalo tú: paréntesis, potencias, · y : antes de + y −.", h_zuerst: "Paréntesis → potencias → · y : → + y −. Las del mismo nivel, de izquierda a derecha." },
    zh: { st: ["先乘除后加减", "带括号", "乘方和字母"], klam: "添括号", fehl: "找错误", klass: "经典练习", ja: "对", nein: "不对",
      q_zuerst: "先算哪一步？", q_klam: "括号加在哪里，结果才是 {z}？", q_fehl: "这道题算对了吗？",
      f_lr: "错误：直接从左往右算了——忘了先乘除后加减。", f_kl: "错误：没有注意括号。", f_po: "错误：把乘方当成乘法了（{b}² 是 {b} · {b}，不是 {b} · 2）。", stimmt: "这道题算对了。",
      h_klam: "把每种可能都算一算——先算括号里的。", h_fehl: "自己再算一遍：括号、乘方、先乘除后加减。", h_zuerst: "括号 → 乘方 → 乘除 → 加减。同级运算从左往右。" },
    fr: { st: ["Priorité de · et :", "Avec parenthèses", "Puissances et variables"], klam: "Placer les parenthèses", fehl: "Trouver l’erreur", klass: "Exercice classique", ja: "Oui", nein: "Non",
      q_zuerst: "Quel calcul fait-on en premier ?", q_klam: "Où placer les parenthèses pour obtenir {z} ?", q_fehl: "Ce calcul est-il juste ?",
      f_lr: "Erreur : on a calculé de gauche à droite sans faire d’abord · et :.", f_kl: "Erreur : les parenthèses n’ont pas été respectées.", f_po: "Erreur : la puissance a été calculée comme une multiplication ({b}² vaut {b} · {b}, pas {b} · 2).", stimmt: "Le calcul est juste.",
      h_klam: "Calcule chaque possibilité – les parenthèses d’abord.", h_fehl: "Vérifie toi-même : parenthèses, puissances, · et : avant + et −.", h_zuerst: "Parenthèses → puissances → · et : → + et −. À égalité, de gauche à droite." },
    ru: { st: ["Сначала умножение", "Со скобками", "Степени и переменные"], klam: "Расставь скобки", fehl: "Найди ошибку", klass: "Классическое упражнение", ja: "Да", nein: "Нет",
      q_zuerst: "Какое действие выполняется первым?", q_klam: "Где поставить скобки, чтобы получилось {z}?", q_fehl: "Верно ли это вычисление?",
      f_lr: "Ошибка: считали просто слева направо – забыли, что умножение и деление выполняются раньше.", f_kl: "Ошибка: скобки не учтены.", f_po: "Ошибка: степень посчитали как умножение ({b}² – это {b} · {b}, а не {b} · 2).", stimmt: "Вычисление верное.",
      h_klam: "Посчитай каждый вариант – сначала выполняются действия в скобках.", h_fehl: "Проверь сам: скобки, степени, затем · и : раньше + и −.", h_zuerst: "Скобки → степени → · и : → + и −. Равноправные – слева направо." },
    ar: { st: ["الضرب قبل الجمع", "مع الأقواس", "القوى والمتغيرات"], klam: "ضع الأقواس", fehl: "اكتشف الخطأ", klass: "التمرين التقليدي", ja: "نعم", nein: "لا",
      q_zuerst: "أي عملية تأتي أولًا؟", q_klam: "أين توضع الأقواس ليكون الناتج {z}؟", q_fehl: "هل هذا الحساب صحيح؟",
      f_lr: "خطأ: حُسبت العمليات من اليسار إلى اليمين ونُسي أن الضرب والقسمة قبل الجمع والطرح.", f_kl: "خطأ: لم تُراعَ الأقواس.", f_po: "خطأ: حُسبت القوة كضرب ({b}² تساوي {b} · {b} وليس {b} · 2).", stimmt: "الحساب صحيح.",
      h_klam: "احسب كل احتمال – ما بين الأقواس أولًا.", h_fehl: "تحقّق بنفسك: الأقواس، القوى، ثم · و: قبل + و−.", h_zuerst: "الأقواس ← القوى ← · و: ← + و−. العمليات المتساوية من اليسار إلى اليمين." },
    ja: { st: ["かけ算・わり算が先", "かっこあり", "累乗と文字"], klam: "かっこをつける", fehl: "まちがい探し", klass: "いつもの練習", ja: "はい", nein: "いいえ",
      q_zuerst: "どの計算を最初にする？", q_klam: "答えが {z} になるのは、かっこをどこにつけたとき？", q_fehl: "この計算は正しい？",
      f_lr: "まちがい：左から順に計算してしまい、かけ算・わり算を先にするのを忘れている。", f_kl: "まちがい：かっこを無視している。", f_po: "まちがい：累乗をかけ算として計算している（{b}² は {b} · {b} で、{b} · 2 ではない）。", stimmt: "この計算は正しい。",
      h_klam: "それぞれ計算してみよう。かっこの中が先。", h_fehl: "自分で計算し直そう：かっこ → 累乗 → かけ算・わり算 → たし算・ひき算。", h_zuerst: "かっこ → 累乗 → · : → + −。同じ順位なら左から。" },
    pt: { st: ["Multiplicação antes da soma", "Com parênteses", "Potências e variáveis"], klam: "Colocar parênteses", fehl: "Achar o erro", klass: "Exercício clássico", ja: "Sim", nein: "Não",
      q_zuerst: "Qual conta vem primeiro?", q_klam: "Onde ficam os parênteses para o resultado ser {z}?", q_fehl: "Esta conta está certa?",
      f_lr: "Erro: a conta foi feita da esquerda para a direita, sem fazer antes · e :.", f_kl: "Erro: os parênteses não foram respeitados.", f_po: "Erro: a potência foi calculada como multiplicação ({b}² é {b} · {b}, não {b} · 2).", stimmt: "A conta está certa.",
      h_klam: "Calcule cada opção – os parênteses vêm primeiro.", h_fehl: "Confira você mesmo: parênteses, potências, · e : antes de + e −.", h_zuerst: "Parênteses → potências → · e : → + e −. Operações do mesmo nível, da esquerda para a direita." },
    it: { st: ["Prima · e :", "Con parentesi", "Potenze e variabili"], klam: "Metti le parentesi", fehl: "Trova l’errore", klass: "Esercizio classico", ja: "Sì", nein: "No",
      q_zuerst: "Quale calcolo si fa per primo?", q_klam: "Dove vanno le parentesi perché il risultato sia {z}?", q_fehl: "Questo calcolo è giusto?",
      f_lr: "Errore: si è calcolato da sinistra a destra senza fare prima · e :.", f_kl: "Errore: le parentesi non sono state rispettate.", f_po: "Errore: la potenza è stata calcolata come una moltiplicazione ({b}² è {b} · {b}, non {b} · 2).", stimmt: "Il calcolo è giusto.",
      h_klam: "Calcola ogni possibilità: prima le parentesi.", h_fehl: "Controlla tu: parentesi, potenze, · e : prima di + e −.", h_zuerst: "Parentesi → potenze → · e : → + e −. A parità, da sinistra a destra." }
  };
  function tx(k, v, lang){ var X = P[lang] || P.de, s = X[k] != null ? X[k] : P.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function alle(k){ var o = {}; for(var l in P) o[l] = P[l][k]; return o; }
  function rg(k){ var o = {}; for(var l in P) o[l] = (window.RG && RG[l] && RG[l][k]) || (RG.de && RG.de[k]) || k; return o; }
  function rgT(k, v, lang){ var s = (RG[lang] && RG[lang][k]) || RG.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function mischen(L){ for(var i = L.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  function zeig(term){ return String(term).replace(/\^(\d)/g, function(m, z){ return "²³"[z - 2] || "^" + z; }); }
  function wert(term){ var R = MS_RG.loese(MS_RG.parse(term)); return R.e; }
  function ganz(term, neg, max){ try { var e = wert(term); if(e.d !== 1 || Math.abs(e.n) > (max || 300)) return null; if(!neg && e.n < 0) return null; return e.n; } catch(x){ return null; } }
  var ARTEN = ["aus", "zuerst", "klam", "fehl", "gesetz", "vorteil"];

  // ---------- Klammern setzen ----------
  var OPS1 = ["+", "−", "·"], OPS2 = ["+", "−", "·", ":"];
  function klammerVarianten(z, o){
    if(z.length === 3) return [z[0] + " " + o[0] + " " + z[1] + " " + o[1] + " " + z[2], "(" + z[0] + " " + o[0] + " " + z[1] + ") " + o[1] + " " + z[2], z[0] + " " + o[0] + " (" + z[1] + " " + o[1] + " " + z[2] + ")"];
    var a = z[0], b = z[1], c = z[2], d = z[3], p = o[0], q = o[1], r = o[2];
    return [a + " " + p + " " + b + " " + q + " " + c + " " + r + " " + d, "(" + a + " " + p + " " + b + ") " + q + " " + c + " " + r + " " + d, a + " " + p + " (" + b + " " + q + " " + c + ") " + r + " " + d,
      a + " " + p + " " + b + " " + q + " (" + c + " " + r + " " + d + ")", "(" + a + " " + p + " " + b + ") " + q + " (" + c + " " + r + " " + d + ")", "(" + a + " " + p + " " + b + " " + q + " " + c + ") " + r + " " + d, a + " " + p + " (" + b + " " + q + " " + c + " " + r + " " + d + ")"];
  }
  function genKlam(st){
    for(var n = 0; n < 300; n++){
      var k = st === 1 ? 3 : 4, z = [], o = [];
      for(var i = 0; i < k; i++) z.push(rnd(2, st === 1 ? 9 : 12));
      for(i = 0; i < k - 1; i++) o.push(wahl(st === 1 ? OPS1 : OPS2));
      if(o.every(function(x){ return x === o[0]; }) || (o.indexOf("·") < 0 && o.indexOf(":") < 0)) continue;
      var V = klammerVarianten(z, o), W = [], T = [];
      V.forEach(function(v){ var w = ganz(v, st === 3, 300); if(w == null) return; if(W.indexOf(w) >= 0) return; W.push(w); T.push(v); });
      if(T.length < (st === 1 ? 2 : 3)) continue;
      // Ziel: eine Variante mit Klammern (nicht die ohne)
      var mitK = T.filter(function(v){ return /\(/.test(v); }); if(!mitK.length) continue;
      var ziel = wahl(mitK), opt = [ziel].concat(mischen(T.filter(function(v){ return v !== ziel; })).slice(0, 2));
      mischen(opt);
      return { ein: "wahl", term: ziel, z: ganz(ziel, true, 300), opt: opt, lsg: String(opt.indexOf(ziel)) };
    }
    return null;
  }
  // ---------- Was zuerst? ----------
  function tokens(term){ return zeig(term).replace(/([()[\]])/g, " $1 ").replace(/([²³])/g, " $1").trim().split(/\s+/); }
  function genZuerst(st){
    for(var n = 0; n < 200; n++){
      var term = MS_RG.erzeuge(st), b = MS_RG.parse(term), ok = MS_RG.ersteMoeglich(b);
      var kand = MS_RG.kandidaten(b), richtig = [];
      kand.forEach(function(k){ if(ok.indexOf(k.n.id) >= 0 && k.n.t === "op") richtig.push(k.n.o === "^" ? MS_RG.zahlTxt(k.n.a.v) + "²³"[k.n.b.v.n - 2] : MS_RG.zahlTxt(k.n.a.v) + " " + k.n.o + " " + MS_RG.zahlTxt(k.n.b.v)); });
      if(!richtig.length) continue;
      // benachbarte Zahl-Rechenzeichen-Zahl-Paare (ohne Klammern) als Auswahl
      var T = tokens(term).filter(function(x){ return !/^[()[\]]$/.test(x); }), paare = [];
      for(var i = 0; i < T.length; i++){
        if(/^[²³]$/.test(T[i]) && /^\d+$/.test(T[i - 1])) paare.push(T[i - 1] + T[i]);
        if(/^[+−·:]$/.test(T[i]) && /^\d+$/.test(T[i - 1]) && /^\d+$/.test(T[i + 1] || "")) paare.push(T[i - 1] + " " + T[i] + " " + T[i + 1]);
      }
      var r = richtig[0], fal = paare.filter(function(p, j){ return richtig.indexOf(p) < 0 && paare.indexOf(p) === j; });
      if(!fal.length) continue;
      var opt = mischen([r].concat(mischen(fal).slice(0, 3)));
      return { ein: "wahl", term: term, opt: opt, lsg: String(opt.indexOf(r)), mehr: richtig.length > 1 };
    }
    return null;
  }
  // ---------- Fehler finden ----------
  function linksNachRechts(term){ var T = term.split(" "); if(T.some(function(x){ return /[()[\]²³^]/.test(x); })) return null; var s = T[0]; for(var i = 1; i < T.length; i += 2) s = "(" + s + " " + T[i] + " " + T[i + 1] + ")"; return s; }
  function genFehl(st){
    for(var n = 0; n < 200; n++){
      var term = MS_RG.erzeuge(st), rich = ganz(term, true, 400); if(rich == null) continue;
      var falsch = null, art = null;
      if(st === 1){ var l = linksNachRechts(term); if(l){ falsch = ganz(l, true, 400); art = "f_lr"; } }
      else if(st === 2){ falsch = ganz(term.replace(/[()[\]]/g, "").replace(/\s+/g, " "), true, 400); art = "f_kl"; }
      else { var m = /(\d+)²/.exec(term); if(!m) continue; falsch = ganz(term.replace(/(\d+)²/, "$1 · 2"), true, 400); art = "f_po"; var basis = m[1]; }
      if(falsch == null || falsch === rich) continue;
      var stimmt = Math.random() < 0.45;
      return { ein: "wahl", term: term, zeigt: stimmt ? rich : falsch, rich: rich, fa: stimmt ? "" : art, basis: basis || "", lsg: stimmt ? "0" : "1" };
    }
    return null;
  }
  // ---------- Welches Gesetz? ----------
  var VAR = [["a + b = b + a", "komm"], ["a · b = b · a", "komm"], ["(a + b) + c = a + (b + c)", "ass"], ["(a · b) · c = a · (b · c)", "ass"], ["a · (b − c) = a · b − a · c", "dist"], ["(a + b) · c = a · c + b · c", "dist"],
    ["a · b + a · c = a · (b + c)", "dist"], ["a − b = b − a", "nein"], ["a : b = b : a", "nein"], ["(a + b) · c = a + b · c", "nein"], ["a · (b · c) = a · b · a · c", "nein"], ["(a − b) − c = a − (b − c)", "nein"]];
  function genGesetz(st){
    var G = MS_RG.GESETZ, g;
    if(st === 1) g = G[wahl([0, 1, 2, 3, 7])]();
    else if(st === 2) g = G[wahl([4, 5, 6, 8, 9, 10, 4, 5, 6])]();
    else { var v = wahl(VAR), L = wahl([["a", "b", "c"], ["x", "y", "z"]]); g = [v[0].replace(/[abc]/g, function(c){ return L["abc".indexOf(c)]; }), v[1]]; }
    return { ein: "wahl", term: g[0], g: g[1], lsg: String(["komm", "ass", "dist", "nein"].indexOf(g[1])) };
  }
  // ---------- Geschickt rechnen ----------
  var VT = { 1: [0, 1], 2: [2, 4], 3: [3, 5] };
  function genVorteil(st){ var i = wahl(VT[st]), s = Math.floor(Math.random() * 1e9), v = MS_TASK.mitSeed(s, function(){ return MS_RG.VORTEIL[i](); }); return { ein: "zahl", term: v.term, vi: i, vs: s, lsg: ganz(v.term, true, 1e6) }; }

  function gen(st, art){
    var A = null;
    if(art === "aus"){ var term = MS_RG.erzeuge(st); A = { ein: "zahl", term: term, lsg: wert(term).n }; }
    else if(art === "zuerst") A = genZuerst(st);
    else if(art === "klam") A = genKlam(st);
    else if(art === "fehl") A = genFehl(st);
    else if(art === "gesetz") A = genGesetz(st);
    else A = genVorteil(st);
    if(!A) throw new Error("rechengesetze: keine Aufgabe " + art + " " + st);
    return A;
  }
  // ---------- Anzeige ----------
  function gross(h){ return '<span class="mk-ausdr" dir="ltr"><span>' + h + "</span></span>"; }
  function frage(A, lang){
    var e = MS_KARTE.esc;
    switch(A.art){
      case "aus": return "<p>" + e(rgT("q_aus", null, lang)) + "</p><p>" + gross(e(zeig(A.term)) + " = ?") + "</p>";
      case "vorteil": return "<p>" + e(rgT("q_vorteil", null, lang)) + "</p><p>" + gross(e(zeig(A.term)) + " = ?") + "</p>";
      case "zuerst": return "<p>" + e(tx("q_zuerst", null, lang)) + "</p><p>" + gross(e(zeig(A.term))) + "</p>";
      case "klam": return "<p>" + e(tx("q_klam", { z: MS_KARTE.zahl(A.z, lang) }, lang)) + "</p>";
      case "fehl": return "<p>" + e(tx("q_fehl", null, lang)) + "</p><p>" + gross(e(zeig(A.term)) + " = " + e(MS_KARTE.zahl(A.zeigt, lang))) + "</p>";
      default: return "<p>" + e(rgT("q_gesetz", null, lang)) + "</p><p>" + gross(e(zeig(A.term))) + "</p>";
    }
  }
  function weg(A, lang){
    var e = MS_KARTE.esc;
    return MS_RG.mitSprache(lang, function(){
      switch(A.art){
        case "aus": case "zuerst": return (A.mehr ? '<p class="mk-tipp">' + e(rgT("beidesOk", null, lang)) + "</p>" : "") + MS_RG.schritteHtml(A.term).h;
        case "klam": return A.opt.map(function(v){ return '<div class="mk-wz"><span class="mk-wr" dir="ltr">' + (v === A.term ? "<b>" : "") + e(zeig(v)) + " = " + MS_KARTE.zahl(ganz(v, true, 300), lang) + (v === A.term ? " ✓</b>" : "") + "</span></div>"; }).join("") + MS_RG.schritteHtml(A.term).h;
        case "fehl": return '<p class="mk-wz"><b>' + e(A.fa ? tx(A.fa, { b: A.basis }, lang) : tx("stimmt", null, lang)) + "</b></p>" + MS_RG.schritteHtml(A.term).h;
        case "vorteil": { var v = MS_TASK.mitSeed(A.vs, function(){ return MS_RG.VORTEIL[A.vi](); }); return v.weg.map(function(s){ return '<div class="mk-wz"><span class="mk-wr" dir="ltr">' + e(s) + "</span></div>"; }).join(""); }
        default: {
          if(A.g !== "nein") return "<p><b>" + e(rgT("w_gesetz", { g: rgT("o_" + A.g, null, lang) }, lang)) + "</b></p>";
          var s = A.term.replace(/[a-z]/g, function(c){ return { a: 12, x: 12, b: 4, y: 4, c: 2, z: 2 }[c]; }), sd = s.split(" = ");
          try { return (s !== A.term ? '<p dir="ltr">' + e(s) + "</p>" : "") + "<p><b>" + e(rgT("w_nein", { x: MS_RG.zahlTxt(wert(sd[0])), y: MS_RG.zahlTxt(wert(sd[1])) }, lang)) + "</b></p>"; } catch(x){ return ""; }
        }
      }
    });
  }
  function hinweise(A, lang){
    switch(A.art){
      case "zuerst": case "aus": return [tx("h_zuerst", null, lang)];
      case "klam": return [tx("h_klam", null, lang)];
      case "fehl": return [tx("h_fehl", null, lang)];
      case "gesetz": return ['<bdi dir="ltr">a + b = b + a · (a + b) + c = a + (b + c) · a · (b + c) = a · b + a · c</bdi>'];
      default: return ['<bdi dir="ltr">25 · 4 = 100 · 8 · 125 = 1000 · 99 = 100 − 1</bdi>'];
    }
  }
  function optionen(A){
    if(A.art === "gesetz") return ["komm", "ass", "dist", "nein"].map(function(k){ return rg("o_" + k); });
    if(A.art === "fehl") return [alle("ja"), alle("nein")];
    return A.opt.map(function(v){ return '<bdi dir="ltr">' + MS_KARTE.esc(zeig(v)) + "</bdi>"; });
  }
  function start(){
    var host = document.getElementById("s_ueben"); if(!host || !window.MS_KARTE || !window.MS_RG || document.getElementById("rgK")) return;
    var alt = document.createElement("div"); alt.id = "rgAlt"; while(host.firstChild) alt.appendChild(host.firstChild); host.appendChild(alt);
    var namen = [rg("u_aus"), rg("u_zuerst"), alle("klam"), alle("fehl"), rg("u_gesetz"), rg("u_vorteil")];
    var K = MS_KARTE.neu({ host: host, id: "rgK", typ: "math.rechengesetze.mix", topics: ["rechengesetze"],
      stufen: [0, 1, 2].map(function(i){ var o = {}; for(var l in P) o[l] = P[l].st[i]; return o; }),
      arten: ARTEN.map(function(k, i){ return { k: k, n: namen[i] }; }),
      gen: function(st, art){ var A = gen(st, art); if(A.ein === "wahl"){ A.art = art; A.wahl = optionen(A); } return A; },
      frage: frage, weg: weg, hinweise: hinweise,
      antwortText: function(A){ return MS_KARTE.zahl(A.lsg, MS_KARTE.sprache()); },
      extra: { n: alle("klass"), an: function(){ alt.hidden = false; }, aus: function(){ alt.hidden = true; } } });
    alt.hidden = true;
    var v = window.MS_TASK && MS_TASK.vorgabe && MS_TASK.vorgabe();
    if(v && v.type === "math.rechengesetze" && K) K.extra(true);
    window.MS_RG_KARTE = K;
  }
  if(document.getElementById("s_ueben")) start(); else document.addEventListener("DOMContentLoaded", start);
  window.MS_RG_GEN = { gen: gen };
})();
