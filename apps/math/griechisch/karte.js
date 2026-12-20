// griechisch/karte.js – 20.12.2026: Griechisches Alphabet in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Häufige Buchstaben · 2 Die meisten Buchstaben · 3 Alle 24 & Verwechsler
// Arten:  Name → Zeichen · Zeichen → Name · Groß → klein · Bedeutung · Stelle im Alphabet · Wort lesen
// Daten: texte.js (GR_BUCH, GR_NAME, GR_BED).
(function(){
  "use strict";
  var P = {
    de: { st: ["Häufige Buchstaben", "Die meisten Buchstaben", "Alle 24 & Verwechsler"], a: ["Name → Zeichen", "Zeichen → Name", "Groß → klein", "Bedeutung", "Stelle im Alphabet", "Wort lesen"],
      q_nz: "Welches Zeichen ist {n}?", q_zn: "Wie heißt dieser Buchstabe?", q_gk: "Welcher Kleinbuchstabe gehört zu diesem Großbuchstaben?", q_bed: "Welcher Buchstabe steht in Mathe oder Physik oft für: {b}?", q_pos: "Der wievielte Buchstabe im griechischen Alphabet ist {z} ({n})?", q_wort: "Wie liest man dieses griechische Wort in lateinischen Buchstaben?", stelle: "Stelle", h_nz: "Denk an ähnliche lateinische Buchstaben: α wie a, β wie b, δ wie d …", h_pos: "Alpha, Beta, Gamma, Delta, Epsilon, Zeta, Eta, Theta, Iota, Kappa, Lambda, My, Ny, Xi, Omikron, Pi, Rho, Sigma, Tau, Ypsilon, Phi, Chi, Psi, Omega", h_wort: "Buchstabe für Buchstabe umschreiben: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    en: { st: ["Common letters", "Most letters", "All 24 & look-alikes"], a: ["Name → symbol", "Symbol → name", "Capital → small", "Meaning", "Position in the alphabet", "Read a word"],
      q_nz: "Which symbol is {n}?", q_zn: "What is this letter called?", q_gk: "Which small letter goes with this capital letter?", q_bed: "Which letter often stands for this in maths or physics: {b}?", q_pos: "What position does {z} ({n}) have in the Greek alphabet?", q_wort: "How do you read this Greek word in Latin letters?", stelle: "position", h_nz: "Think of similar Latin letters: α like a, β like b, δ like d …", h_pos: "alpha, beta, gamma, delta, epsilon, zeta, eta, theta, iota, kappa, lambda, mu, nu, xi, omicron, pi, rho, sigma, tau, upsilon, phi, chi, psi, omega", h_wort: "Transliterate letter by letter: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    es: { st: ["Letras frecuentes", "La mayoría de las letras", "Las 24 y las que se confunden"], a: ["Nombre → signo", "Signo → nombre", "Mayúscula → minúscula", "Significado", "Posición en el alfabeto", "Leer una palabra"],
      q_nz: "¿Qué signo es {n}?", q_zn: "¿Cómo se llama esta letra?", q_gk: "¿Qué minúscula corresponde a esta mayúscula?", q_bed: "¿Qué letra suele significar esto en matemáticas o física: {b}?", q_pos: "¿Qué posición ocupa {z} ({n}) en el alfabeto griego?", q_wort: "¿Cómo se lee esta palabra griega en letras latinas?", stelle: "posición", h_nz: "Piensa en letras latinas parecidas: α como a, β como b, δ como d…", h_pos: "alfa, beta, gamma, delta, épsilon, dseta, eta, theta, iota, kappa, lambda, mi, ni, xi, ómicron, pi, rho, sigma, tau, ípsilon, fi, ji, psi, omega", h_wort: "Transcribe letra por letra: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    zh: { st: ["常用字母", "大部分字母", "全部 24 个及易混字母"], a: ["名称 → 符号", "符号 → 名称", "大写 → 小写", "含义", "字母表中的位置", "读单词"],
      q_nz: "{n} 是哪个符号？", q_zn: "这个字母叫什么？", q_gk: "这个大写字母对应哪个小写字母？", q_bed: "在数学或物理中，哪个字母常表示：{b}？", q_pos: "{z}（{n}）是希腊字母表中的第几个字母？", q_wort: "这个希腊词用拉丁字母怎么写？", stelle: "位置", h_nz: "想想相似的拉丁字母：α 像 a，β 像 b，δ 像 d……", h_pos: "Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω", h_wort: "逐个字母转写：Η = e，Ω = o，Θ = th，Χ = ch，Υ = y。" },
    fr: { st: ["Lettres courantes", "La plupart des lettres", "Les 24 et les confusions"], a: ["Nom → signe", "Signe → nom", "Majuscule → minuscule", "Signification", "Rang dans l’alphabet", "Lire un mot"],
      q_nz: "Quel signe est {n} ?", q_zn: "Comment s’appelle cette lettre ?", q_gk: "Quelle minuscule correspond à cette majuscule ?", q_bed: "Quelle lettre désigne souvent ceci en maths ou en physique : {b} ?", q_pos: "Quel est le rang de {z} ({n}) dans l’alphabet grec ?", q_wort: "Comment lit-on ce mot grec en lettres latines ?", stelle: "rang", h_nz: "Pense aux lettres latines proches : α comme a, β comme b, δ comme d…", h_pos: "alpha, bêta, gamma, delta, epsilon, zêta, êta, thêta, iota, kappa, lambda, mu, nu, xi, omicron, pi, rhô, sigma, tau, upsilon, phi, khi, psi, oméga", h_wort: "Translittère lettre par lettre : Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    ru: { st: ["Частые буквы", "Большинство букв", "Все 24 и похожие"], a: ["Название → знак", "Знак → название", "Заглавная → строчная", "Значение", "Место в алфавите", "Прочитать слово"],
      q_nz: "Какой знак — {n}?", q_zn: "Как называется эта буква?", q_gk: "Какая строчная буква соответствует этой заглавной?", q_bed: "Какая буква в математике или физике часто означает: {b}?", q_pos: "Какое место занимает {z} ({n}) в греческом алфавите?", q_wort: "Как прочитать это греческое слово латинскими буквами?", stelle: "место", h_nz: "Вспомни похожие латинские буквы: α как a, β как b, δ как d…", h_pos: "альфа, бета, гамма, дельта, эпсилон, дзета, эта, тета, йота, каппа, лямбда, мю, ню, кси, омикрон, пи, ро, сигма, тау, ипсилон, фи, хи, пси, омега", h_wort: "Переписывай по буквам: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    ar: { st: ["حروف شائعة", "معظم الحروف", "كل الحروف الـ24 والمتشابهة"], a: ["الاسم ← الرمز", "الرمز ← الاسم", "كبير ← صغير", "المعنى", "الترتيب في الأبجدية", "قراءة كلمة"],
      q_nz: "ما الرمز {n}؟", q_zn: "ما اسم هذا الحرف؟", q_gk: "أي حرف صغير يقابل هذا الحرف الكبير؟", q_bed: "أي حرف يرمز غالبًا في الرياضيات أو الفيزياء إلى: {b}؟", q_pos: "ما ترتيب {z} ({n}) في الأبجدية اليونانية؟", q_wort: "كيف تُقرأ هذه الكلمة اليونانية بالحروف اللاتينية؟", stelle: "الترتيب", h_nz: "فكّر في حروف لاتينية مشابهة: α مثل a، β مثل b، δ مثل d…", h_pos: "Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω", h_wort: "انقل حرفًا حرفًا: Η = e، Ω = o، Θ = th، Χ = ch، Υ = y." },
    ja: { st: ["よく使う文字", "ほとんどの文字", "全 24 文字とまぎらわしい文字"], a: ["名前 → 文字", "文字 → 名前", "大文字 → 小文字", "意味", "アルファベットの順番", "単語を読む"],
      q_nz: "{n} はどの文字？", q_zn: "この文字の名前は？", q_gk: "この大文字に対応する小文字は？", q_bed: "数学や物理でよく「{b}」を表す文字は？", q_pos: "{z}（{n}）はギリシャ文字の何番目？", q_wort: "このギリシャ語をラテン文字で書くと？", stelle: "順番", h_nz: "似たラテン文字を思い出そう：α は a、β は b、δ は d……", h_pos: "Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω", h_wort: "1 文字ずつ置きかえる：Η = e、Ω = o、Θ = th、Χ = ch、Υ = y。" },
    pt: { st: ["Letras frequentes", "A maioria das letras", "As 24 e as parecidas"], a: ["Nome → símbolo", "Símbolo → nome", "Maiúscula → minúscula", "Significado", "Posição no alfabeto", "Ler uma palavra"],
      q_nz: "Qual símbolo é {n}?", q_zn: "Como se chama esta letra?", q_gk: "Qual minúscula corresponde a esta maiúscula?", q_bed: "Que letra costuma representar isto em matemática ou física: {b}?", q_pos: "Qual é a posição de {z} ({n}) no alfabeto grego?", q_wort: "Como se lê esta palavra grega em letras latinas?", stelle: "posição", h_nz: "Pense em letras latinas parecidas: α como a, β como b, δ como d…", h_pos: "alfa, beta, gama, delta, épsilon, zeta, eta, teta, iota, capa, lambda, mi, ni, csi, ômicron, pi, rô, sigma, tau, ípsilon, fi, qui, psi, ômega", h_wort: "Translitere letra por letra: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." },
    it: { st: ["Lettere frequenti", "La maggior parte delle lettere", "Tutte le 24 e quelle simili"], a: ["Nome → simbolo", "Simbolo → nome", "Maiuscola → minuscola", "Significato", "Posizione nell’alfabeto", "Leggere una parola"],
      q_nz: "Quale simbolo è {n}?", q_zn: "Come si chiama questa lettera?", q_gk: "Quale minuscola corrisponde a questa maiuscola?", q_bed: "Quale lettera indica spesso in matematica o fisica: {b}?", q_pos: "Che posizione ha {z} ({n}) nell’alfabeto greco?", q_wort: "Come si legge questa parola greca in lettere latine?", stelle: "posizione", h_nz: "Pensa a lettere latine simili: α come a, β come b, δ come d…", h_pos: "alfa, beta, gamma, delta, epsilon, zeta, eta, theta, iota, kappa, lambda, mi, ni, xi, omicron, pi, rho, sigma, tau, ipsilon, fi, chi, psi, omega", h_wort: "Traslittera lettera per lettera: Η = e, Ω = o, Θ = th, Χ = ch, Υ = y." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var B = window.GR_BUCH || [], NM = window.GR_NAME || {}, BD = window.GR_BED || {};
  var SPR = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  var HAEUFIG = [0, 1, 2, 3, 4, 7, 10, 15, 17, 23], MEIST = [0, 1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 15, 16, 17, 18, 20, 21, 23];
  var VERW = { 5: [13, 4], 13: [5, 21], 12: [19, 11], 19: [12, 16], 6: [12, 11], 16: [15, 20], 20: [22, 7], 22: [20, 21], 21: [13, 22] };   // ζ↔ξ, ν↔υ, η↔ν/μ, ρ↔π, φ↔ψ/θ, χ↔ξ
  var WORT = [["ΑΛΦΑ", "alpha"], ["ΒΗΤΑ", "beta"], ["ΓΑΜΜΑ", "gamma"], ["ΔΕΛΤΑ", "delta"], ["ΘΗΤΑ", "theta"], ["ΣΙΓΜΑ", "sigma"], ["ΚΑΠΠΑ", "kappa"], ["ΛΑΜΒΔΑ", "lambda"], ["ΩΜΕΓΑ", "omega"],
    ["ΚΥΚΛΟΣ", "kyklos"], ["ΑΡΙΘΜΟΣ", "arithmos"], ["ΓΕΩΜΕΤΡΙΑ", "geometria"], ["ΜΑΘΗΜΑ", "mathema"], ["ΤΡΙΓΩΝΟ", "trigono"], ["ΦΥΣΙΚΗ", "fysike"], ["ΠΟΛΥΓΩΝΟ", "polygono"], ["ΧΑΟΣ", "chaos"], ["ΨΥΧΗ", "psyche"]];
  function pool(st){ return st === 1 ? HAEUFIG : st === 2 ? MEIST : B.map(function(b, i){ return i; }); }
  function name(i, l){ return (NM[l] || NM.de || [])[i] || ""; }
  function namenObj(i){ var o = {}; SPR.forEach(function(l){ o[l] = name(i, l); }); return o; }
  function andere(st, i, n){ var L = pool(st).filter(function(j){ return j !== i; }), V = st === 3 && VERW[i] ? VERW[i].slice() : [], R = []; V.forEach(function(j){ if(R.length < n) R.push(j); }); K.mische(L); L.forEach(function(j){ if(R.length < n && R.indexOf(j) < 0) R.push(j); }); return R; }
  function gen(st, art){
    var A = { ein: "wahl" }, P0 = pool(st), i = wahl(P0);
    if(art === "pos"){ A.ein = "zahl"; A.i = i; A.lsg = i + 1; return A; }
    if(art === "bed"){ var ks = Object.keys(BD.de || {}).filter(function(z){ var j = B.findIndex(function(b){ return b[0] === z || b[1] === z; }); return st === 3 || P0.indexOf(j) >= 0; }); var zch = wahl(ks); A.zch = zch;
      var idx = B.findIndex(function(b){ return b[0] === zch || b[1] === zch; }), gross = B[idx][0] === zch, O = [zch]; andere(st, idx, 3).forEach(function(j){ O.push(B[j][gross ? 0 : 1]); }); A.opt = K.mische(O); A.lsg = String(A.opt.indexOf(zch)); A.bedObj = {}; SPR.forEach(function(l){ A.bedObj[l] = (BD[l] || BD.de)[zch] || BD.de[zch]; }); return A; }
    if(art === "wort"){ var W = st === 1 ? WORT.slice(0, 9) : WORT, w = wahl(W), O2 = [w[1]]; K.mische(W.slice()).forEach(function(x){ if(O2.length < 4 && O2.indexOf(x[1]) < 0) O2.push(x[1]); }); A.w = w; A.opt = K.mische(O2); A.lsg = String(A.opt.indexOf(w[1])); return A; }
    var O3 = [i].concat(andere(st, i, 3)); K.mische(O3); A.i = i; A.lsg = String(O3.indexOf(i));
    if(art === "nz") A.opt = O3.map(function(j){ return B[j][1]; });
    else if(art === "gk"){ A.opt = O3.map(function(j){ return B[j][1]; }); }
    else A.wahl = O3.map(namenObj);
    return A;
  }
  function gross(s){ return '<p><span class="mk-ausdr" lang="el" style="font-size:2.2em">' + E(s) + "</span></p>"; }
  function frage(A, l){
    switch(A.art){
      case "nz": return "<p>" + E(T("q_nz", { n: name(A.i, l) }, l)) + "</p>";
      case "zn": return "<p>" + E(T("q_zn", null, l)) + "</p>" + gross(B[A.i][1]);
      case "gk": return "<p>" + E(T("q_gk", null, l)) + "</p>" + gross(B[A.i][0]);
      case "bed": return "<p>" + E(T("q_bed", { b: A.bedObj[l] || A.bedObj.de }, l)) + "</p>";
      case "pos": return "<p>" + E(T("q_pos", { z: B[A.i][1], n: name(A.i, l) }, l)) + "</p>";
      default: return "<p>" + E(T("q_wort", null, l)) + "</p>" + gross(A.w[0]);
    }
  }
  function weg(A, l){
    var Z = K.zeile;
    switch(A.art){
      case "pos": return Z(T("stelle", null, l), B.slice(0, A.i + 1).map(function(b, j){ return j === A.i ? "<b>" + b[1] + "</b>" : b[1]; }).join(" ") + " → <b>" + (A.i + 1) + "</b>");
      case "bed": { var j = B.findIndex(function(b){ return b[0] === A.zch || b[1] === A.zch; }); return Z("", "<b>" + A.zch + "</b> (" + E(name(j, l)) + ") – " + E(A.bedObj[l] || A.bedObj.de)); }
      case "wort": return Z("", A.w[0].split("").join(" ") + " → <b>" + A.w[1] + "</b>");
      default: return Z("", "<b>" + B[A.i][0] + " " + B[A.i][1] + "</b> = " + E(name(A.i, l)));
    }
  }
  function hinweise(A, l){ return [T(A.art === "pos" ? "h_pos" : A.art === "wort" ? "h_wort" : "h_nz", null, l)]; }
  K.einfach({ id: "gcK", typ: "math.griechisch.mix", alt: ["math.griechisch"], topics: [], P: P, arten: ["nz", "zn", "gk", "bed", "pos", "wort"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
