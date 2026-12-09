// ============================================================
// waage/system.js – 🆕 09.12.2026 (Wunsch Markus): Gleichungssysteme mit zwei Waagen nebeneinander
//   Zwei Gleichungen I und II mit x und y. Jede Waage formt man einzeln um (Befehlszeile, Knöpfe, Klötze wegziehen),
//   dazu die drei Verfahren: Additionsverfahren (I + II, I − II …), Einsetzungsverfahren (x = … / y = … einsetzen),
//   Gleichsetzungsverfahren (beide nach derselben Variablen aufgelöst). Ziel: x = Zahl und y = Zahl.
//   Negative Stücke als Ballons, exakte Brüche, Schritt zurück, Lösung mit Lösungsweg, Probe, Nachtmodus, 10 Sprachen.
// ============================================================
(function(){
  "use strict";
  var T = {
    de: { titel: "Gleichungssysteme mit zwei Waagen", sub: "Zwei Gleichungen, zwei Unbekannte x und y", laden: "Übernehmen", neu: "🎲 Neue Aufgabe", zurueckW: "← Zur Mathe-Waage", zurueckGls: "← Zurück zu Gleichungssysteme",
      intro: "Forme die Gleichungen um wie auf der Waage. Du kannst zwei Gleichungen addieren oder abziehen (Additionsverfahren), eine aufgelöste Unbekannte einsetzen (Einsetzungsverfahren) oder gleichsetzen (Gleichsetzungsverfahren). Ziel: x = Zahl und y = Zahl.",
      cmd: "z. B. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Ordnen", tausch: "⇄", undo: "↩️ Schritt zurück", reset: "🔄 Von vorn", loes: "💡 Lösung", probe: "🔍 Probe", hist: "📜 Zwischenschritte",
      verbinden: "Gleichungen verbinden (Additionsverfahren):", ersetzt: "ersetzt", einsX: "x aus {a} in {b} einsetzen", einsY: "y aus {a} in {b} einsetzen", gleichX: "Gleichsetzen (x = …)", gleichY: "Gleichsetzen (y = …)",
      verfahren2: "Einsetzen / Gleichsetzen:", keinVerf: "Löse zuerst eine Gleichung nach x oder y auf (z. B. y = 2x + 1), dann erscheinen hier die Knöpfe.",
      geschafft: "Geschafft! x = {x}, y = {y}", tippEins: "{v} ist bekannt – setze {v} in die andere Gleichung ein.", keineEind: "Keine eindeutige Lösung: Die Gleichungen widersprechen sich oder sagen dasselbe.",
      ungueltig: "Bitte zwei gültige Gleichungen mit x und y eingeben, z. B. 2x + y = 7", loesT: "💡 Lösung", wegT: "Lösungsweg (Additionsverfahren)", probeT: "Probe – x und y in beide Gleichungen einsetzen",
      links: "links", rechts: "rechts", stimmt: "stimmt", dragDone: "In {g} auf beiden Seiten gerechnet: {t}", dragLos: "Loslassen: auf beiden Seiten wegnehmen", dragHint: "Weiter wegziehen …", nacht: "Nachtmodus an/aus", weitere: "(+{n} weitere)", start: "Ausgangsgleichungen" },
    en: { titel: "Systems of equations with two balances", sub: "Two equations, two unknowns x and y", laden: "Load", neu: "🎲 New task", zurueckW: "← Back to the equation balance", zurueckGls: "← Back to systems of equations",
      intro: "Transform the equations like on the balance. You can add or subtract two equations (elimination), substitute a variable you have isolated (substitution) or set two expressions equal (equating). Goal: x = number and y = number.",
      cmd: "e.g. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Tidy up", tausch: "⇄", undo: "↩️ Undo step", reset: "🔄 Start again", loes: "💡 Solution", probe: "🔍 Check", hist: "📜 Steps",
      verbinden: "Combine the equations (elimination):", ersetzt: "replaces", einsX: "substitute x from {a} into {b}", einsY: "substitute y from {a} into {b}", gleichX: "Set equal (x = …)", gleichY: "Set equal (y = …)",
      verfahren2: "Substitute / set equal:", keinVerf: "First solve one equation for x or y (e.g. y = 2x + 1), then the buttons appear here.",
      geschafft: "Solved! x = {x}, y = {y}", tippEins: "{v} is known – substitute {v} into the other equation.", keineEind: "No unique solution: the equations contradict each other or say the same.",
      ungueltig: "Please enter two valid equations with x and y, e.g. 2x + y = 7", loesT: "💡 Solution", wegT: "Steps (elimination)", probeT: "Check – put x and y into both equations",
      links: "left", rechts: "right", stimmt: "correct", dragDone: "Done on both sides of {g}: {t}", dragLos: "Let go: take it away on both sides", dragHint: "Keep dragging …", nacht: "Night mode on/off", weitere: "(+{n} more)", start: "Original equations" },
    es: { titel: "Sistemas de ecuaciones con dos balanzas", sub: "Dos ecuaciones, dos incógnitas x e y", laden: "Cargar", neu: "🎲 Nuevo ejercicio", zurueckW: "← A la balanza de ecuaciones", zurueckGls: "← Volver a sistemas de ecuaciones",
      intro: "Transforma las ecuaciones como en la balanza. Puedes sumar o restar dos ecuaciones (reducción), sustituir una incógnita despejada (sustitución) o igualar (igualación). Objetivo: x = número e y = número.",
      cmd: "p. ej. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Ordenar", tausch: "⇄", undo: "↩️ Deshacer paso", reset: "🔄 Empezar de nuevo", loes: "💡 Solución", probe: "🔍 Comprobación", hist: "📜 Pasos intermedios",
      verbinden: "Combinar las ecuaciones (reducción):", ersetzt: "sustituye a", einsX: "sustituir x de {a} en {b}", einsY: "sustituir y de {a} en {b}", gleichX: "Igualar (x = …)", gleichY: "Igualar (y = …)",
      verfahren2: "Sustituir / igualar:", keinVerf: "Primero despeja x o y en una ecuación (p. ej. y = 2x + 1); entonces aparecen aquí los botones.",
      geschafft: "¡Resuelto! x = {x}, y = {y}", tippEins: "{v} ya se conoce: sustituye {v} en la otra ecuación.", keineEind: "No hay solución única: las ecuaciones se contradicen o dicen lo mismo.",
      ungueltig: "Escribe dos ecuaciones válidas con x e y, p. ej. 2x + y = 7", loesT: "💡 Solución", wegT: "Pasos (reducción)", probeT: "Comprobación: sustituye x e y en las dos ecuaciones",
      links: "izquierda", rechts: "derecha", stimmt: "correcto", dragDone: "Hecho en ambos lados de {g}: {t}", dragLos: "Suelta: quitar en ambos lados", dragHint: "Sigue arrastrando …", nacht: "Modo noche sí/no", weitere: "(+{n} más)", start: "Ecuaciones iniciales" },
    zh: { titel: "用两架天平解方程组", sub: "两个方程，两个未知数 x 和 y", laden: "载入", neu: "🎲 新题目", zurueckW: "← 返回方程天平", zurueckGls: "← 返回方程组",
      intro: "像在天平上一样变形方程。你可以把两个方程相加或相减（加减消元法），把解出的未知数代入（代入消元法），或者让两边相等（等值法）。目标：x = 数 且 y = 数。",
      cmd: "例如 +2y, −3, ·2", ok: "OK", ordnen: "🧹 整理", tausch: "⇄", undo: "↩️ 撤销一步", reset: "🔄 重新开始", loes: "💡 答案", probe: "🔍 检验", hist: "📜 中间步骤",
      verbinden: "合并方程（加减消元）：", ersetzt: "替换", einsX: "把 {a} 中的 x 代入 {b}", einsY: "把 {a} 中的 y 代入 {b}", gleichX: "等值（x = …）", gleichY: "等值（y = …）",
      verfahren2: "代入 / 等值：", keinVerf: "先把一个方程解成 x = … 或 y = …（例如 y = 2x + 1），这里就会出现按钮。",
      geschafft: "完成！x = {x}，y = {y}", tippEins: "{v} 已知——把 {v} 代入另一个方程。", keineEind: "没有唯一解：两个方程矛盾或相同。",
      ungueltig: "请输入两个含 x 和 y 的有效方程，例如 2x + y = 7", loesT: "💡 答案", wegT: "解题步骤（加减消元）", probeT: "检验——把 x 和 y 代入两个方程",
      links: "左边", rechts: "右边", stimmt: "成立", dragDone: "在 {g} 两边同时计算：{t}", dragLos: "松开：两边同时拿走", dragHint: "继续拖动……", nacht: "夜间模式开/关", weitere: "（还有 {n} 个）", start: "原方程" },
    fr: { titel: "Systèmes d’équations avec deux balances", sub: "Deux équations, deux inconnues x et y", laden: "Charger", neu: "🎲 Nouvel exercice", zurueckW: "← Vers la balance des équations", zurueckGls: "← Retour aux systèmes d’équations",
      intro: "Transforme les équations comme sur la balance. Tu peux additionner ou soustraire deux équations (combinaison), remplacer une inconnue isolée (substitution) ou égaler (comparaison). But : x = nombre et y = nombre.",
      cmd: "p. ex. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Ranger", tausch: "⇄", undo: "↩️ Annuler", reset: "🔄 Recommencer", loes: "💡 Solution", probe: "🔍 Vérification", hist: "📜 Étapes",
      verbinden: "Combiner les équations (combinaison) :", ersetzt: "remplace", einsX: "remplacer x de {a} dans {b}", einsY: "remplacer y de {a} dans {b}", gleichX: "Égaler (x = …)", gleichY: "Égaler (y = …)",
      verfahren2: "Substituer / égaler :", keinVerf: "Isole d’abord x ou y dans une équation (p. ex. y = 2x + 1), puis les boutons apparaissent ici.",
      geschafft: "Réussi ! x = {x}, y = {y}", tippEins: "{v} est connu – remplace {v} dans l’autre équation.", keineEind: "Pas de solution unique : les équations se contredisent ou disent la même chose.",
      ungueltig: "Écris deux équations valides avec x et y, p. ex. 2x + y = 7", loesT: "💡 Solution", wegT: "Étapes (combinaison)", probeT: "Vérification – remplacer x et y dans les deux équations",
      links: "gauche", rechts: "droite", stimmt: "juste", dragDone: "Fait des deux côtés de {g} : {t}", dragLos: "Lâche : enlever des deux côtés", dragHint: "Continue à tirer …", nacht: "Mode nuit oui/non", weitere: "(+{n} autres)", start: "Équations de départ" },
    ru: { titel: "Системы уравнений на двух весах", sub: "Два уравнения, два неизвестных x и y", laden: "Загрузить", neu: "🎲 Новая задача", zurueckW: "← К весам уравнений", zurueckGls: "← Назад к системам уравнений",
      intro: "Преобразуй уравнения, как на весах. Можно складывать или вычитать уравнения (сложение), подставлять выраженную переменную (подстановка) или приравнивать (сравнение). Цель: x = число и y = число.",
      cmd: "напр. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Упорядочить", tausch: "⇄", undo: "↩️ Шаг назад", reset: "🔄 Сначала", loes: "💡 Ответ", probe: "🔍 Проверка", hist: "📜 Промежуточные шаги",
      verbinden: "Объединить уравнения (сложение):", ersetzt: "заменяет", einsX: "подставить x из {a} в {b}", einsY: "подставить y из {a} в {b}", gleichX: "Приравнять (x = …)", gleichY: "Приравнять (y = …)",
      verfahren2: "Подстановка / сравнение:", keinVerf: "Сначала вырази x или y из одного уравнения (напр. y = 2x + 1), тогда здесь появятся кнопки.",
      geschafft: "Готово! x = {x}, y = {y}", tippEins: "{v} известно – подставь {v} в другое уравнение.", keineEind: "Нет единственного решения: уравнения противоречат друг другу или совпадают.",
      ungueltig: "Введи два правильных уравнения с x и y, напр. 2x + y = 7", loesT: "💡 Ответ", wegT: "Ход решения (сложение)", probeT: "Проверка – подставь x и y в оба уравнения",
      links: "слева", rechts: "справа", stimmt: "верно", dragDone: "Сделано в обеих частях {g}: {t}", dragLos: "Отпусти: убрать с обеих сторон", dragHint: "Тяни дальше …", nacht: "Ночной режим вкл./выкл.", weitere: "(ещё {n})", start: "Исходные уравнения" },
    ar: { titel: "أنظمة المعادلات بميزانين", sub: "معادلتان ومجهولان x و y", laden: "تحميل", neu: "🎲 تمرين جديد", zurueckW: "← إلى ميزان المعادلات", zurueckGls: "← العودة إلى أنظمة المعادلات",
      intro: "حوّل المعادلات كما على الميزان. يمكنك جمع معادلتين أو طرحهما (طريقة الحذف)، أو تعويض مجهول معزول (التعويض)، أو المساواة بينهما. الهدف: x = عدد و y = عدد.",
      cmd: "مثلًا +2y، −3، ·2", ok: "OK", ordnen: "🧹 ترتيب", tausch: "⇄", undo: "↩️ تراجع خطوة", reset: "🔄 من البداية", loes: "💡 الحل", probe: "🔍 التحقق", hist: "📜 الخطوات",
      verbinden: "جمع المعادلات (الحذف):", ersetzt: "تحل محل", einsX: "عوّض x من {a} في {b}", einsY: "عوّض y من {a} في {b}", gleichX: "المساواة (x = …)", gleichY: "المساواة (y = …)",
      verfahren2: "تعويض / مساواة:", keinVerf: "اعزل أولًا x أو y في معادلة (مثل y = 2x + 1) فتظهر الأزرار هنا.",
      geschafft: "تم! x = {x}، y = {y}", tippEins: "{v} معروف – عوّض {v} في المعادلة الأخرى.", keineEind: "لا يوجد حل وحيد: المعادلتان متناقضتان أو متطابقتان.",
      ungueltig: "اكتب معادلتين صحيحتين فيهما x و y، مثل 2x + y = 7", loesT: "💡 الحل", wegT: "خطوات الحل (الحذف)", probeT: "التحقق – عوّض x و y في المعادلتين",
      links: "يسار", rechts: "يمين", stimmt: "صحيح", dragDone: "تم على طرفي {g}: {t}", dragLos: "اترك: أزل من الطرفين", dragHint: "اسحب أكثر …", nacht: "الوضع الليلي تشغيل/إيقاف", weitere: "(+{n} أخرى)", start: "المعادلات الأصلية" },
    ja: { titel: "2 つの天びんで連立方程式", sub: "2 つの方程式、2 つの未知数 x と y", laden: "読みこむ", neu: "🎲 新しい問題", zurueckW: "← 方程式の天びんへ", zurueckGls: "← 連立方程式にもどる",
      intro: "天びんと同じように式を変形しよう。2 つの式をたしたりひいたり（加減法）、x= や y= の形にした式を代入したり（代入法）、等しいとおいたり（等置法）できます。目標：x = 数、y = 数。",
      cmd: "例 +2y, −3, ·2", ok: "OK", ordnen: "🧹 整理", tausch: "⇄", undo: "↩️ 1 つもどる", reset: "🔄 はじめから", loes: "💡 答え", probe: "🔍 たしかめ", hist: "📜 途中の式",
      verbinden: "式どうしを計算（加減法）：", ersetzt: "を置きかえる", einsX: "{a} の x を {b} に代入", einsY: "{a} の y を {b} に代入", gleichX: "等しいとおく（x = …）", gleichY: "等しいとおく（y = …）",
      verfahren2: "代入 / 等置：", keinVerf: "まず 1 つの式を x = … か y = … の形にしよう（例 y = 2x + 1）。するとここにボタンが出ます。",
      geschafft: "できた！x = {x}、y = {y}", tippEins: "{v} がわかった – {v} をもう 1 つの式に代入しよう。", keineEind: "解が 1 つに決まりません：式が矛盾しているか、同じことを表しています。",
      ungueltig: "x と y をふくむ正しい式を 2 つ入力しよう（例 2x + y = 7）", loesT: "💡 答え", wegT: "解き方（加減法）", probeT: "たしかめ – x と y を両方の式に代入",
      links: "左辺", rechts: "右辺", stimmt: "成り立つ", dragDone: "{g} の両辺で計算：{t}", dragLos: "はなす：両辺から取りのぞく", dragHint: "もっと引っぱって …", nacht: "夜モード オン/オフ", weitere: "（ほか {n} 個）", start: "もとの式" },
    pt: { titel: "Sistemas de equações com duas balanças", sub: "Duas equações, duas incógnitas x e y", laden: "Carregar", neu: "🎲 Novo exercício", zurueckW: "← Para a balança das equações", zurueckGls: "← Voltar aos sistemas de equações",
      intro: "Transforma as equações como na balança. Podes somar ou subtrair duas equações (adição ordenada), substituir uma incógnita isolada (substituição) ou igualar (comparação). Objetivo: x = número e y = número.",
      cmd: "p. ex. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Arrumar", tausch: "⇄", undo: "↩️ Anular passo", reset: "🔄 Recomeçar", loes: "💡 Solução", probe: "🔍 Verificação", hist: "📜 Passos intermédios",
      verbinden: "Juntar as equações (adição ordenada):", ersetzt: "substitui", einsX: "substituir x de {a} em {b}", einsY: "substituir y de {a} em {b}", gleichX: "Igualar (x = …)", gleichY: "Igualar (y = …)",
      verfahren2: "Substituir / igualar:", keinVerf: "Primeiro resolve uma equação em ordem a x ou y (p. ex. y = 2x + 1); depois os botões aparecem aqui.",
      geschafft: "Feito! x = {x}, y = {y}", tippEins: "{v} já é conhecido – substitui {v} na outra equação.", keineEind: "Não há solução única: as equações contradizem-se ou dizem o mesmo.",
      ungueltig: "Escreve duas equações válidas com x e y, p. ex. 2x + y = 7", loesT: "💡 Solução", wegT: "Resolução (adição ordenada)", probeT: "Verificação – substituir x e y nas duas equações",
      links: "esquerda", rechts: "direita", stimmt: "certo", dragDone: "Feito dos dois lados de {g}: {t}", dragLos: "Larga: tirar dos dois lados", dragHint: "Continua a arrastar …", nacht: "Modo noturno sim/não", weitere: "(+{n} mais)", start: "Equações iniciais" },
    it: { titel: "Sistemi di equazioni con due bilance", sub: "Due equazioni, due incognite x e y", laden: "Carica", neu: "🎲 Nuovo esercizio", zurueckW: "← Alla bilancia delle equazioni", zurueckGls: "← Torna ai sistemi di equazioni",
      intro: "Trasforma le equazioni come sulla bilancia. Puoi sommare o sottrarre due equazioni (riduzione), sostituire un’incognita ricavata (sostituzione) o uguagliare (confronto). Obiettivo: x = numero e y = numero.",
      cmd: "es. +2y, −3, ·2", ok: "OK", ordnen: "🧹 Riordina", tausch: "⇄", undo: "↩️ Annulla passo", reset: "🔄 Ricomincia", loes: "💡 Soluzione", probe: "🔍 Verifica", hist: "📜 Passaggi",
      verbinden: "Combina le equazioni (riduzione):", ersetzt: "sostituisce", einsX: "sostituire x da {a} in {b}", einsY: "sostituire y da {a} in {b}", gleichX: "Uguagliare (x = …)", gleichY: "Uguagliare (y = …)",
      verfahren2: "Sostituire / uguagliare:", keinVerf: "Prima ricava x o y da un’equazione (es. y = 2x + 1); poi qui compaiono i pulsanti.",
      geschafft: "Fatto! x = {x}, y = {y}", tippEins: "{v} è noto – sostituisci {v} nell’altra equazione.", keineEind: "Nessuna soluzione unica: le equazioni si contraddicono o dicono la stessa cosa.",
      ungueltig: "Scrivi due equazioni valide con x e y, es. 2x + y = 7", loesT: "💡 Soluzione", wegT: "Passaggi (riduzione)", probeT: "Verifica – sostituisci x e y in entrambe le equazioni",
      links: "sinistra", rechts: "destra", stimmt: "giusto", dragDone: "Fatto su entrambi i lati di {g}: {t}", dragLos: "Lascia: togli da entrambi i lati", dragHint: "Continua a trascinare …", nacht: "Modalità notte sì/no", weitere: "(+{n} altri)", start: "Equazioni iniziali" }
  };
  var lang = "de"; try { lang = localStorage.getItem("msMathLang") || "de"; } catch(e){} if(!T[lang]) lang = "de";
  function t(k, v){ var s = (T[lang] && T[lang][k]) || T.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function $(id){ return document.getElementById(id); }

  // ---------- exakte Brüche ----------
  function ratParts(v){
    if(!isFinite(v)) return null; if(Number.isInteger(v)) return { n: v, d: 1 };
    var sg = v < 0 ? -1 : 1, a = Math.abs(v), h0 = 0, h1 = 1, k0 = 1, k1 = 0, x = a;
    for(var i = 0; i < 40; i++){ var q = Math.floor(x), h2 = q * h1 + h0, k2 = q * k1 + k0; if(k2 > 100000) break; h0 = h1; h1 = h2; k0 = k1; k1 = k2; if(Math.abs(a - h1 / k1) <= 1e-12 * Math.max(1, a)) return { n: sg * h1, d: k1 }; var r = x - q; if(r < 1e-15) break; x = 1 / r; }
    return null;
  }
  function rat(v){ var p = ratParts(v); return p ? p.n / p.d : v; }
  function zt(v){ var p = ratParts(v); var s = p ? (p.d === 1 ? String(Math.abs(p.n)) : Math.abs(p.n) + "/" + p.d) : String(Math.abs(Math.round(v * 100) / 100)); return (v < 0 ? "−" : "") + s; }
  function zh(v){ var p = ratParts(v); if(!p || p.d === 1) return zt(v); return (v < 0 ? "−" : "") + '<span class="frac"><span class="num">' + Math.abs(p.n) + '</span><span class="den">' + p.d + "</span></span>"; }

  // ---------- Parser: a·x + b·y + c ----------
  function parseSeite(str){
    var s = String(str || "").replace(/\s+/g, "").replace(/[−–—]/g, "-").replace(/[·×⋅∙*]/g, "").replace(/[:÷]/g, "/").replace(/,/g, ".");
    if(!s) return null;
    var r = { x: 0, y: 0, z: 0, c: 0 };
    var teile = s.replace(/-/g, "+-").split("+").filter(function(z){ return z !== ""; });
    for(var i = 0; i < teile.length; i++){
      var z = teile[i], v = "c";
      if(/[xyz]$/.test(z)){ v = z.slice(-1); z = z.slice(0, -1); }
      else if(/[xyz]\/\d+$/.test(z)){ var m = /^(.*)([xyz])\/(\d+)$/.exec(z); v = m[2]; z = (m[1] === "" ? "1" : m[1] === "-" ? "-1" : m[1]) + "/" + m[3]; }
      if(z === "" || z === "-") z += "1";
      var k;
      if(z.indexOf("/") >= 0){ var q = z.split("/"); if(q.length !== 2 || !q[1]) return null; k = Number(q[0]) / Number(q[1]); }
      else k = Number(z);
      if(!isFinite(k)) return null;
      r[v] += k;
    }
    return r;
  }

  // ---------- Zustand ----------
  // 09.12.2026 (Wunsch Markus): 2 oder 3 Gleichungen (x, y bzw. x, y, z) – N Waagen; bei 3 untereinander
  var N = 2, NR = ["I", "II", "III"], VARS = ["x", "y"], K = ["x", "y", "z", "c"];
  var E = null, START = null, START_TXT = null, undo = [], hist = [], gefeiert = "";
  function kopS(s){ return { x: s.x || 0, y: s.y || 0, z: s.z || 0, c: s.c || 0 }; }
  function kopie(e){ return e.map(function(g){ return { L: kopS(g.L), R: kopS(g.R) }; }); }
  function einrasten(){ E.forEach(function(g){ ["L", "R"].forEach(function(s){ K.forEach(function(k){ g[s][k] = rat(g[s][k] || 0); }); }); }); }
  function seiteTxt(s){
    var teile = [];
    [["x", "x"], ["y", "y"], ["z", "z"], ["c", ""]].forEach(function(d){ var v = s[d[0]]; if(!v) return; var a = Math.abs(v), n = d[1] && a === 1 ? "" : zh(a); teile.push({ neg: v < 0, t: n + d[1] }); });
    if(!teile.length) return "0";
    return teile.map(function(p, i){ return i ? (p.neg ? " − " : " + ") + p.t : (p.neg ? "−" : "") + p.t; }).join("");
  }
  function glTxt(g){ return seiteTxt(g.L) + " = " + seiteTxt(g.R); }
  function alleTxt(){ return E.map(function(g, i){ return NR[i] + ": " + glTxt(g); }).join("<br>"); }
  function schritt(label){ undo.push({ E: kopie(E), hist: hist.slice() }); return label; }
  function fertig(label){ einrasten(); hist.push(label + "<br>" + alleTxt()); render(); }
  function tk(k3){ return t(N === 3 && T.de[k3 + "3"] ? k3 + "3" : k3); }
  function parseGl(s){ var p = String(s || "").split("="); if(p.length !== 2) return null; var L = parseSeite(p[0]), R = parseSeite(p[1]); return L && R ? { L: L, R: R } : null; }
  function laden(arr){
    var g = arr.map(parseGl);
    if(g.some(function(x){ return !x; })){ alert(t(arr.length === 3 ? "ungueltig3" : "ungueltig")); return false; }
    if(g.length !== N) setzeN(g.length);
    E = g; einrasten(); START = kopie(E); START_TXT = arr.slice(); undo = []; gefeiert = "";
    hist = [t("start") + "<br>" + alleTxt()];
    render(); return true;
  }
  function eingaben(){ var a = []; for(var i = 0; i < N; i++) a.push($("ein" + i).value); return a; }

  // ---------- Umformungen ----------
  function addBeide(i, k, w, label){ schritt(); E[i].L[k] += w; E[i].R[k] += w; fertig(NR[i] + " &nbsp;| " + label); }
  function malBeide(i, f, label){ if(!f || !isFinite(f)) return; schritt(); ["L", "R"].forEach(function(s){ K.forEach(function(k){ E[i][s][k] *= f; }); }); fertig(NR[i] + " &nbsp;| " + label); }
  function tausch(i){ schritt(); var L = E[i].L; E[i].L = E[i].R; E[i].R = L; fertig(NR[i] + ": ⇄"); }
  function ordnen(i){ // Unbekannte nach links, Zahl nach rechts
    schritt(); var g = E[i];
    E[i] = { L: { x: g.L.x - g.R.x, y: g.L.y - g.R.y, z: g.L.z - g.R.z, c: 0 }, R: { x: 0, y: 0, z: 0, c: g.R.c - g.L.c } };
    fertig(NR[i] + ": " + t("ordnen").replace(/^\S+\s/, ""));
  }
  function befehl(i, txt){
    var s = String(txt || "").trim().replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/,/g, ".");
    if(!s) return;
    var m = /^([+\-])(.*?)([xyz]?)$/.exec(s);
    var num = function(z){ if(z === "") return 1; if(z.indexOf("/") >= 0){ var q = z.split("/"); return Number(q[0]) / Number(q[1]); } return Number(z); };
    if(/^[·*×]/.test(s)){ var f = num(s.slice(1).replace(/^\((.*)\)$/, "$1")); if(isFinite(f) && f !== 0) malBeide(i, f, "· " + (f < 0 ? "(" + zt(f) + ")" : zt(f))); return; }
    if(/^[÷:\/]/.test(s)){ var d = num(s.slice(1).replace(/^\((.*)\)$/, "$1")); if(isFinite(d) && d !== 0) malBeide(i, 1 / d, ": " + (d < 0 ? "(" + zt(d) + ")" : zt(d))); return; }
    if(m){ if(m[3] === "z" && N < 3) return; var w = num(m[2]); if(!isFinite(w)) return; var k = m[3] || "c"; addBeide(i, k, m[1] === "-" ? -w : w, (m[1] === "-" ? "− " : "+ ") + (m[3] && w === 1 ? "" : zt(w)) + m[3]); }
  }
  function kombi(ziel, quelle, vz){ // ziel := ziel ± quelle
    var a = E[ziel], b = E[quelle]; schritt();
    ["L", "R"].forEach(function(s){ K.forEach(function(k){ a[s][k] += vz * b[s][k]; }); });
    fertig(NR[ziel] + " " + (vz > 0 ? "+" : "−") + " " + NR[quelle] + " → " + NR[ziel]);
  }
  // Ist Gleichung g nach v aufgelöst (v allein auf einer Seite, Faktor 1, auf der anderen Seite kein v)? → Seite mit dem Rest
  function aufgeloest(g, v){
    var allein = function(s){ return Math.abs(s[v] - 1) < 1e-12 && K.every(function(k){ return k === v || !s[k]; }); };
    if(allein(g.L) && !g.R[v]) return g.R;
    if(allein(g.R) && !g.L[v]) return g.L;
    return null;
  }
  function einsetzen(von, v, ziel){
    var rest = aufgeloest(E[von], v); if(!rest) return;
    var Z = E[ziel]; schritt();
    ["L", "R"].forEach(function(s){ var f = Z[s][v]; if(!f) return; Z[s][v] = 0; K.forEach(function(k){ if(k !== v) Z[s][k] += f * rest[k]; }); });
    fertig(t("eins" + v.toUpperCase(), { a: NR[von], b: NR[ziel] }));
  }
  function gleichsetzen(v, a, b){
    var r1 = aufgeloest(E[a], v), r2 = aufgeloest(E[b], v); if(!r1 || !r2) return; schritt();
    E[b] = { L: kopS(r1), R: kopS(r2) };
    fertig(t("gleich" + v.toUpperCase()) + " " + NR[a] + " = " + NR[b] + " → " + NR[b]);
  }
  function zurueck(){ var u = undo.pop(); if(!u) return; E = u.E; hist = u.hist; render(); }

  // ---------- Lösung ----------
  function zeileV(e){ return { a: VARS.map(function(v){ return e.L[v] - e.R[v]; }), c: e.R.c - e.L.c }; }
  function loesung(){
    var g = START || E, M = g.map(zeileV), n = N;
    var A = M.map(function(r){ return r.a.concat([r.c]); });
    for(var c = 0; c < n; c++){
      var p = -1; for(var r = c; r < n; r++) if(Math.abs(A[r][c]) > 1e-12){ p = r; break; }
      if(p < 0) return null; var tmp = A[c]; A[c] = A[p]; A[p] = tmp;
      for(var r2 = 0; r2 < n; r2++){ if(r2 === c) continue; var f = A[r2][c] / A[c][c]; for(var k = c; k <= n; k++) A[r2][k] -= f * A[c][k]; }
    }
    var w = {}; VARS.forEach(function(v, i){ w[v] = rat(A[i][n] / A[i][i]); });
    if(n === 2){ var P = M[0], Q = M[1]; w.p = { a: P.a[0], b: P.a[1], c: P.c }; w.q = { a: Q.a[0], b: Q.a[1], c: Q.c }; }
    return w;
  }
  function geloest(){ // jede Unbekannte = Zahl (in beliebiger Gleichung)
    var w = {};
    E.forEach(function(g){ VARS.forEach(function(v){ var r = aufgeloest(g, v); if(r && K.every(function(k){ return k === "c" || !r[k]; })) w[v] = r.c; }); });
    return w;
  }

  // ---------- Zeichnen ----------
  var CV = [], HITS = [[], []], drag = null;
  function nacht(){ return document.body.classList.contains("night"); }
  function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  var FARBE = { x: ["#84cc16", "#3f6212", "#1a2e05"], y: ["#22d3ee", "#0e7490", "#083344"], z: ["#fb923c", "#9a3412", "#431407"], c: ["#0ea5e9", "#075985", "#ffffff"] };
  var BALLON = { x: ["#7c3aed", "#4c1d95"], y: ["#155e75", "#083344"], z: ["#9a3412", "#431407"], c: ["#e11d48", "#881337"] };
  function stueck(ctx, it, x, y, s){
    if(it.neg){
      var w = s * 0.5, h = s * 0.62, f = BALLON[it.k];
      ctx.beginPath(); ctx.moveTo(x, y + h); ctx.bezierCurveTo(x - 5, y + h + 15, x + 5, y + h + 30, x, 238); ctx.lineWidth = 1.4; ctx.strokeStyle = nacht() ? "#cbd5e1" : "#64748b"; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2); ctx.fillStyle = f[0]; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = f[1]; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x - w * 0.35, y - h * 0.4, w * 0.16, h * 0.2, -0.5, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fill();
      ctx.fillStyle = "#fff";
    } else if(it.k === "c"){
      ctx.beginPath(); ctx.arc(x, y, s * 0.46, 0, Math.PI * 2); ctx.fillStyle = FARBE.c[0]; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = FARBE.c[1]; ctx.stroke(); ctx.fillStyle = FARBE.c[2];
    } else {
      rr(ctx, x - s / 2, y - s / 2, s, s, s * 0.22); ctx.fillStyle = FARBE[it.k][0]; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = FARBE[it.k][1]; ctx.stroke(); ctx.fillStyle = FARBE[it.k][2];
    }
    ctx.font = "bold " + Math.max(11, Math.round(s * (it.lab.length > 3 ? 0.3 : 0.42))) + "px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(it.lab, x, y + 1);
  }
  function zeichne(i){
    var c = CV[i]; if(!c) return; var ctx = c.getContext("2d"), g = E[i];
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); HITS[i] = [];
    var leer = function(s){ return !s.x && !s.y && !s.z; };
    var ang = 0;
    if(leer(g.L) && leer(g.R)){ if(g.L.c > g.R.c + 1e-12) ang = -0.12; else if(g.R.c > g.L.c + 1e-12) ang = 0.12; }
    // Ständer
    ctx.fillStyle = "#cbd5e1"; rr(ctx, 290, 300, 20, 80, 8); ctx.fill();
    ctx.beginPath(); ctx.ellipse(300, 384, 70, 11, 0, 0, Math.PI * 2); ctx.fillStyle = "#94a3b8"; ctx.fill();
    ctx.save(); ctx.translate(300, 290); ctx.rotate(ang); ctx.translate(-300, -290);
    ctx.fillStyle = "#94a3b8"; rr(ctx, 70, 284, 460, 12, 6); ctx.fill();
    [150, 450].forEach(function(px){
      ctx.beginPath(); ctx.moveTo(px, 245); ctx.lineTo(px, 284); ctx.lineWidth = 4; ctx.strokeStyle = "#90caf9"; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(px, 245, 120, 44, 0, 0, Math.PI); ctx.fillStyle = "#dbeafe"; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = "#90caf9"; ctx.stroke();
    });
    ctx.beginPath(); ctx.arc(300, 290, 24, 0, Math.PI * 2); ctx.fillStyle = "#e2e8f0"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#64748b"; ctx.stroke();
    [["L", 150], ["R", 450]].forEach(function(sd){
      var s = g[sd[0]], it = [];
      ["x", "y", "z", "c"].forEach(function(k){ var v = s[k] || 0, a = Math.abs(v), ganz = Math.floor(a + 1e-9), rest = a - ganz, neg = v < 0, nm = k === "c" ? "" : k;
        for(var j = 0; j < ganz; j++) it.push({ k: k, neg: neg, amt: neg ? -1 : 1, lab: (neg ? "−" : "") + (k === "c" ? "1" : nm) });
        if(rest > 0.001) it.push({ k: k, neg: neg, amt: neg ? -rest : rest, lab: (neg ? "−" : "") + zt(rest) + nm }); });
      var mehr = 0; if(it.length > 60){ mehr = it.length - 60; it = it.slice(0, 60); }
      var pos = it.filter(function(z){ return !z.neg; }), ng = it.filter(function(z){ return z.neg; });
      var lay = function(list, baseY, h){ if(!list.length) return null; var cols = Math.max(1, Math.min(list.length, Math.round(Math.sqrt(list.length * 220 / h)))), rows = Math.ceil(list.length / cols), sx = Math.min(56, 220 / cols), sy = Math.min(58, h / rows), size = Math.max(14, Math.min(sx, sy) * 0.78);
        return list.map(function(z, j){ var col = j % cols, row = Math.floor(j / cols), inRow = Math.min(cols, list.length - row * cols); return { z: z, x: sd[1] - (inRow - 1) * sx / 2 + col * sx, y: baseY - row * sy, s: size }; }); };
      var lp = lay(pos, 220, ng.length ? 90 : 200) || [], ln = lay(ng, pos.length ? 112 : 190, pos.length ? 90 : 170) || [];
      ln.concat(lp).forEach(function(o){ stueck(ctx, o.z, o.x, o.y, o.s);
        var dx = o.x - 300, dy = o.y - 290, co = Math.cos(ang), si = Math.sin(ang); HITS[i].push({ z: o.z, x: 300 + dx * co - dy * si, y: 290 + dx * si + dy * co, r: o.s * 0.6 }); });
      if(mehr){ ctx.fillStyle = nacht() ? "#e2e8f0" : "#1e293b"; ctx.font = "bold 13px Arial"; ctx.textAlign = "center"; ctx.fillText(t("weitere", { n: mehr }), sd[1], 262); }
    });
    ctx.restore();
    ctx.font = "bold 26px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#0f172a"; ctx.fillText(ang < 0 ? ">" : ang > 0 ? "<" : "=", 300, 291);
    if(drag && drag.i === i){
      stueck(ctx, drag.h.z, drag.x, drag.y, 40);
      var weit = Math.hypot(drag.x - drag.h.x, drag.y - drag.h.y) > 60;
      ctx.font = "bold 15px Arial"; ctx.fillStyle = weit ? (nacht() ? "#86efac" : "#15803d") : (nacht() ? "#e2e8f0" : "#334155");
      ctx.fillText(weit ? t("dragLos") : t("dragHint"), Math.min(Math.max(drag.x, 140), 460), Math.max(18, drag.y - 40));
    }
  }
  function ziehenEinbauen(i){
    var c = CV[i]; c.style.touchAction = "none";
    var pt = function(e){ var r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; };
    var hit = function(p){ var b = null, bd = 1e9; HITS[i].forEach(function(h){ var d = Math.hypot(h.x - p.x, h.y - p.y); if(d < Math.max(h.r, 18) && d < bd){ bd = d; b = h; } }); return b; };
    c.addEventListener("pointerdown", function(e){ var p = pt(e), h = hit(p); if(!h) return; drag = { i: i, h: h, x: p.x, y: p.y }; try { c.setPointerCapture(e.pointerId); } catch(x){} e.preventDefault(); zeichne(i); });
    c.addEventListener("pointermove", function(e){ var p = pt(e); if(!drag || drag.i !== i){ c.style.cursor = hit(p) ? "grab" : ""; return; } drag.x = p.x; drag.y = p.y; zeichne(i); });
    var ende = function(abbr){ if(!drag || drag.i !== i) return; var d = drag, weit = Math.hypot(d.x - d.h.x, d.y - d.h.y) > 60; drag = null;
      if(!abbr && weit){ var z = d.h.z, lab = (z.amt < 0 ? "+ " : "− ") + z.lab.replace(/^−/, ""); addBeide(i, z.k, -z.amt, lab); $("sysInfo").textContent = t("dragDone", { g: NR[i], t: lab }); }
      else zeichne(i); };
    c.addEventListener("pointerup", function(){ ende(false); });
    c.addEventListener("pointercancel", function(){ ende(true); });
  }

  // ---------- Oberfläche ----------
  // Waagen-Blöcke je nach N bauen (bei 3 Gleichungen untereinander, mit +z/−z)
  function bauWaagen(){
    var box = $("waagen"), h = "";
    for(var i = 0; i < N; i++){
      h += '<div class="waage1" data-i="' + i + '"><div class="glz" id="gl' + i + '"></div><canvas id="cv' + i + '" width="600" height="400"></canvas>' +
        '<div class="ctl"><button class="b1p" data-k="+1">+1</button><button class="b1n" data-k="-1">−1</button><button class="bxp" data-k="+x">+x</button><button class="bxn" data-k="-x">−x</button><button class="byp" data-k="+y">+y</button><button class="byn" data-k="-y">−y</button>' +
        (N === 3 ? '<button class="bzp" data-k="+z">+z</button><button class="bzn" data-k="-z">−z</button>' : "") +
        '<button class="bmd" data-k="·2">·2</button><button class="bmd" data-k="÷2">÷2</button><button class="bmd" data-k="·-1">·(−1)</button><button class="bor" data-k="ordnen">' + t("ordnen") + '</button><button class="bts" data-k="tausch">⇄</button></div>' +
        '<div class="cmd"><input class="cmdIn" autocomplete="off" placeholder="' + t("cmd") + '"><button class="knopf" data-k="ok">OK</button></div></div>';
    }
    box.innerHTML = h; CV = []; HITS = [];
    for(var j = 0; j < N; j++){ CV.push($("cv" + j)); HITS.push([]); ziehenEinbauen(j); }
    box.querySelectorAll(".waage1").forEach(function(w){
      var i = +w.dataset.i;
      w.addEventListener("click", function(e){
        var b = e.target.closest("button"); if(!b) return;
        var k = b.dataset.k;
        if(k === "ordnen") ordnen(i); else if(k === "tausch") tausch(i); else if(k === "ok") { var c = w.querySelector(".cmdIn"); befehl(i, c.value); c.value = ""; }
        else if(k) befehl(i, k);
      });
      w.querySelector(".cmdIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); befehl(i, this.value); this.value = ""; } });
    });
    $("lab2").style.display = N === 3 ? "" : "none";
    document.querySelectorAll("#modus button").forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.n === N ? "true" : "false"); });
  }
  function setzeN(n){ N = n; VARS = n === 3 ? ["x", "y", "z"] : ["x", "y"]; document.body.classList.toggle("drei", n === 3); bauWaagen(); kopfTexte(); }
  function render(){
    if(!E) return;
    E.forEach(function(g, i){ $("gl" + i).innerHTML = '<span class="nr">' + NR[i] + ":</span> " + glTxt(g); zeichne(i); });
    // Additionsverfahren: Ziel ± Quelle → Ziel (je Ziel eine Zeile)
    var k = "";
    for(var z = 0; z < N; z++){ var row = "";
      for(var q = 0; q < N; q++){ if(q === z) continue; [1, -1].forEach(function(vz){ row += '<button type="button" data-kombi="' + z + "," + q + "," + vz + '">' + NR[z] + (vz > 0 ? " + " : " − ") + NR[q] + " → " + NR[z] + "</button>"; }); }
      k += N === 3 ? '<div class="kRow">' + row + "</div>" : row; }
    $("kombi").innerHTML = k;
    // Einsetzen / Gleichsetzen
    var v = "";
    for(var von = 0; von < N; von++) VARS.forEach(function(w){ if(!aufgeloest(E[von], w)) return;
      for(var ziel = 0; ziel < N; ziel++){ if(ziel === von) continue; if(E[ziel].L[w] || E[ziel].R[w]) v += '<button type="button" data-eins="' + von + "," + w + "," + ziel + '">' + t("eins" + w.toUpperCase(), { a: NR[von], b: NR[ziel] }) + "</button>"; } });
    VARS.forEach(function(w){ for(var a = 0; a < N; a++) for(var b = a + 1; b < N; b++) if(aufgeloest(E[a], w) && aufgeloest(E[b], w))
      v += '<button type="button" data-gleich="' + w + "," + a + "," + b + '">' + t("gleich" + w.toUpperCase()) + (N === 3 ? " " + NR[a] + ", " + NR[b] : "") + "</button>"; });
    $("verf2").innerHTML = v || '<span class="hinweis">' + tk("keinVerf") + "</span>";
    $("hist").innerHTML = hist.map(function(h){ return '<div class="hStep">' + h + "</div>"; }).join("");
    $("hist").scrollTop = $("hist").scrollHeight;
    // geschafft?
    var w = geloest(), msg = $("sysOk"), bek = VARS.filter(function(x){ return w[x] != null; });
    if(bek.length === N){
      msg.innerHTML = t(N === 3 ? "geschafft3" : "geschafft", { x: zh(w.x), y: zh(w.y), z: N === 3 ? zh(w.z) : "" }) + textAntwort(); msg.className = "an";
      var key = START_TXT ? START_TXT.join("|") : ""; if(gefeiert !== key){ gefeiert = key; if(window.vbJubel) window.vbJubel(); }
    } else if(bek.length){ msg.textContent = t(N === 3 ? "tippEins3" : "tippEins", { v: bek.join(", ") }); msg.className = "an tipp"; }
    else { msg.className = ""; msg.textContent = ""; }
  }
  function modal(h){ $("sysModalIn").innerHTML = '<button type="button" id="sysModalX" aria-label="✕">✕</button>' + h; $("sysModal").style.display = "flex"; }
  function zeile(l, r, o){ return "<tr><td class='l'>" + l + "</td><td>=</td><td class='r'>" + r + "</td><td class='o'>" + (o || "") + "</td></tr>"; }
  function zeigeLoesung(){
    var L = loesung(); if(!L){ modal('<h2>' + t("loesT") + "</h2><p>" + tk("keineEind") + "</p>"); return; }
    var erg = VARS.map(function(v){ return v + " = " + zh(L[v]); }).join(" &nbsp; ");
    var h = "<h2>" + t("loesT") + '</h2><p class="erg">' + erg + "</p><h3>" + tk("wegT") + "</h3><table class='weg'>";
    if(N === 2){
      var p = L.p, q = L.q;
      var gl = function(e){ return seiteTxt({ x: e.a, y: e.b, z: 0, c: 0 }); };
      var mal = function(f){ return f === 1 ? "" : "| · " + (f < 0 ? "(" + zh(f) + ")" : zh(f)); };
      h += zeile("I: " + gl(p), zh(p.c), mal(q.b)) + zeile("II: " + gl(q), zh(q.c), mal(p.b));
      var A = { a: p.a * q.b, b: p.b * q.b, c: p.c * q.b }, B = { a: q.a * p.b, b: q.b * p.b, c: q.c * p.b };
      h += zeile("I: " + gl(A), zh(A.c), "") + zeile("II: " + gl(B), zh(B.c), "I − II");
      h += zeile(seiteTxt({ x: rat(A.a - B.a), y: 0, z: 0, c: 0 }), zh(rat(A.c - B.c)), "| : " + (A.a - B.a < 0 ? "(" + zh(rat(A.a - B.a)) + ")" : zh(rat(A.a - B.a)))) + zeile("x", zh(L.x), "");
      h += zeile("y", zh(L.y), "x → I") + "</table>";
    } else {
      // Additionsverfahren (Gauß): x aus II und III entfernen, dann y aus III, dann rückwärts einsetzen – ganze Zahlen bleiben ganz
      var R = (START || E).map(zeileV), nm = NR.slice(), gt = function(r){ return seiteTxt({ x: r.a[0], y: r.a[1], z: r.a[2], c: 0 }); };
      var ggt = function(a, b){ a = Math.abs(a); b = Math.abs(b); while(b > 1e-9){ var t2 = a % b; a = b; b = t2; } return a; };
      var kurz = function(r){ if(![r.c].concat(r.a).every(function(v){ return Math.abs(v - Math.round(v)) < 1e-9; })) return r; var g = [r.c].concat(r.a).reduce(function(s, v){ return v ? ggt(s, v) : s; }, 0); if(g > 1){ r.a = r.a.map(function(v){ return v / g; }); r.c /= g; } return r; };
      R.forEach(function(r, i){ h += zeile(nm[i] + ": " + gt(r), zh(r.c), ""); });
      for(var c = 0; c < 2; c++){
        var p0 = -1; for(var r0 = c; r0 < 3; r0++) if(Math.abs(R[r0].a[c]) > 1e-12){ p0 = r0; break; }
        if(p0 < 0) break;
        if(p0 !== c){ var tr = R[c]; R[c] = R[p0]; R[p0] = tr; var tn = nm[c]; nm[c] = nm[p0]; nm[p0] = tn; h += zeile(nm[c] + " ⇄ " + nm[p0], "", ""); }
        for(var j = c + 1; j < 3; j++){
          var aj = R[j].a[c], ai = R[c].a[c]; if(Math.abs(aj) < 1e-12) continue;
          var op = (ai === 1 ? "" : (ai < 0 ? "(" + zh(ai) + ")" : zh(ai)) + "·") + nm[j] + " − " + (aj === 1 ? "" : (aj < 0 ? "(" + zh(aj) + ")" : zh(aj)) + "·") + nm[c];
          R[j] = kurz({ a: R[j].a.map(function(v, k){ return rat(ai * v - aj * R[c].a[k]); }), c: rat(ai * R[j].c - aj * R[c].c) });
          h += zeile(nm[j] + ": " + gt(R[j]), zh(R[j].c), op);
        }
      }
      h += zeile("z", zh(L.z), "") + zeile("y", zh(L.y), "z → " + nm[1]) + zeile("x", zh(L.x), "y, z → " + nm[0]) + "</table>";
    }
    modal(h);
  }
  function zeigeProbe(){
    var L = loesung(); if(!L){ modal("<p>" + tk("keineEind") + "</p>"); return; }
    var g = START || E, h = "<h2>" + tk("probeT") + "</h2>";
    g.forEach(function(e, i){
      var w = function(s){ return rat(s.x * L.x + s.y * L.y + (N === 3 ? s.z * L.z : 0) + s.c); }, l = w(e.L), r = w(e.R);
      h += "<p><b>" + NR[i] + ":</b> " + glTxt(e) + "<br>" + t("links") + ": " + zh(l) + " · " + t("rechts") + ": " + zh(r) + " → " + (Math.abs(l - r) < 1e-9 ? "✓ " + t("stimmt") : "✗") + "</p>";
    });
    modal(h);
  }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function ohne0(a, b){ var v; do { v = zuf(a, b); } while(!v); return v; }
  function term(a, b, c){ var s = ""; [[a, "x"], [b, "y"], [c || 0, "z"]].forEach(function(p){ var v = p[0]; if(!v) return; s += (s && v > 0 ? "+" : "") + (v === 1 ? "" : v === -1 ? "-" : v) + p[1]; }); return s || "0"; }
  function schoen(s){ return s.replace(/\+/g, " + ").replace(/(\w)-/g, "$1 − ").replace(/=/, " = ").replace(/^-/, "−").replace(/= -/, "= −"); }
  function neueAufgabe(){
    if(N === 3) return neueAufgabe3();
    // kleine Zahlen, damit die Waagen übersichtlich bleiben (höchstens 14 Kugeln bzw. Ballons je Seite)
    var x, y, a1, b1, a2, b2, art = zuf(0, 3), n = 0;
    do {
      x = ohne0(-4, 6); y = ohne0(-4, 6); a1 = ohne0(-3, 3); b1 = ohne0(-3, 3); a2 = ohne0(-3, 3); b2 = ohne0(-3, 3);
      if(art === 0){ b1 = 1; a2 = 1; }                // gut zum Einsetzen
      if(art === 1){ b2 = -b1; }                       // gut zum Addieren
    } while((a1 * b2 - a2 * b1 === 0 || Math.abs(a1 * x + b1 * y) > 14 || Math.abs(a2 * x + b2 * y) > 14 || Math.abs(a2 * x - y) > 14) && ++n < 500);
    var I = term(a1, b1) + "=" + (a1 * x + b1 * y), II = term(a2, b2) + "=" + (a2 * x + b2 * y);
    if(art === 2){ II = "y=" + term(a2, 0) + (a2 * x - y > 0 ? "-" : "+") + Math.abs(a2 * x - y); if(II.slice(-2) === "+0" || II.slice(-2) === "-0") II = II.slice(0, -2); }
    $("ein0").value = schoen(I); $("ein1").value = schoen(II);
    laden([I, II]);
  }
  // 09.12.2026: drei Gleichungen mit kleinen ganzen Lösungen, je Zeile höchstens 12 Kugeln/Ballons rechts
  function neueAufgabe3(){
    var W, A, n = 0, det = function(M){ return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); };
    do {
      W = [ohne0(-3, 4), ohne0(-3, 4), ohne0(-3, 4)];
      A = [0, 1, 2].map(function(){ return [0, 1, 2].map(function(){ return Math.random() < 0.2 ? 0 : zuf(-2, 2); }); });
    } while((det(A) === 0 || A.some(function(r){ return r.filter(function(v){ return v; }).length < 2 || Math.abs(r[0] * W[0] + r[1] * W[1] + r[2] * W[2]) > 12; })) && ++n < 2000);
    var G = A.map(function(r){ return term(r[0], r[1], r[2]) + "=" + (r[0] * W[0] + r[1] * W[1] + r[2] * W[2]); });
    G.forEach(function(g, i){ $("ein" + i).value = schoen(g); });
    laden(G);
  }

  // ---------- 🆕 09.12.2026 (Wunsch Markus): Textaufgaben („Zwei Hefte und ein Stift kosten …“) ----------
  // Jede Vorlage erzeugt kleine ganze Zahlen (höchstens 18 Kugeln je Seite) und die passenden zwei Gleichungen.
  var TA_GEN = {
    hefte: function(){ var a, e, x, y; do { a = zuf(2, 3); e = zuf(2, 3); x = zuf(1, 4); y = zuf(1, 4); } while(a * x + y > 16 || x + e * y > 16 || x === y);
      return { p: { a: a, e: e, c: a * x + y, f: x + e * y }, x: x, y: y, I: a + "x + y = " + (a * x + y), II: "x + " + e + "y = " + (x + e * y) }; },
    zahlen: function(){ var x, y; do { x = zuf(3, 9); y = zuf(1, x - 1); } while(x + y > 16);
      return { p: { s: x + y, d: x - y }, x: x, y: y, I: "x + y = " + (x + y), II: "x − y = " + (x - y) }; },
    alter: function(){ var y, d; do { y = zuf(2, 7); d = zuf(2, 4); } while(2 * y + d > 16);
      return { p: { s: 2 * y + d, d: d }, x: y + d, y: y, I: "x + y = " + (2 * y + d), II: "x = y + " + d }; },
    tiere: function(){ var x, y; do { x = zuf(2, 5); y = zuf(2, 3); } while(2 * x + 4 * y > 18);
      return { p: { k: x + y, b: 2 * x + 4 * y }, x: x, y: y, I: "x + y = " + (x + y), II: "2x + 4y = " + (2 * x + 4 * y) }; },
    kino: function(){ var x, y; do { y = zuf(2, 5); x = zuf(y + 1, 7); } while(2 * x + y > 16);
      return { p: { d: x - y, c: 2 * x + y }, x: x, y: y, I: "2x + y = " + (2 * x + y), II: "x = y + " + (x - y) }; }
  };
  var TA_T = {
    de: { hefte: ["{a} Hefte und ein Stift kosten zusammen {c} €. Ein Heft und {e} Stifte kosten zusammen {f} €. Wie viel kostet ein Heft, wie viel ein Stift?", "x = Preis eines Heftes in €, y = Preis eines Stifts in €", "Ein Heft kostet {x} €, ein Stift kostet {y} €."],
      zahlen: ["Die Summe zweier Zahlen ist {s}, ihre Differenz ist {d}. Wie heißen die beiden Zahlen?", "x = größere Zahl, y = kleinere Zahl", "Die Zahlen heißen {x} und {y}."],
      alter: ["Mia ist {d} Jahre älter als ihr Bruder Ben. Zusammen sind sie {s} Jahre alt. Wie alt ist jedes der beiden Kinder?", "x = Alter von Mia, y = Alter von Ben", "Mia ist {x} Jahre alt, Ben ist {y} Jahre alt."],
      tiere: ["Auf einem Bauernhof leben Hühner und Kaninchen, zusammen {k} Tiere mit {b} Beinen. Wie viele Hühner und wie viele Kaninchen sind es?", "x = Anzahl der Hühner (2 Beine), y = Anzahl der Kaninchen (4 Beine)", "Es sind {x} Hühner und {y} Kaninchen."],
      kino: ["Eine Kinokarte für Erwachsene kostet {d} € mehr als eine für Kinder. Zwei Erwachsene und ein Kind zahlen zusammen {c} €. Was kostet jede Karte?", "x = Preis für Erwachsene in €, y = Preis für Kinder in €", "Erwachsene zahlen {x} €, Kinder {y} €."],
      btn: "✎ Textaufgabe", hin: "Die passenden Gleichungen stehen schon auf den Waagen – löse sie!", ant: "Antwort:" },
    en: { hefte: ["{a} notebooks and one pen cost €{c} together. One notebook and {e} pens cost €{f} together. How much does a notebook cost, and how much a pen?", "x = price of a notebook in €, y = price of a pen in €", "A notebook costs €{x}, a pen costs €{y}."],
      zahlen: ["The sum of two numbers is {s} and their difference is {d}. What are the two numbers?", "x = larger number, y = smaller number", "The numbers are {x} and {y}."],
      alter: ["Mia is {d} years older than her brother Ben. Together they are {s} years old. How old is each of them?", "x = Mia’s age, y = Ben’s age", "Mia is {x} years old, Ben is {y} years old."],
      tiere: ["A farm has chickens and rabbits: {k} animals with {b} legs altogether. How many chickens and how many rabbits are there?", "x = number of chickens (2 legs), y = number of rabbits (4 legs)", "There are {x} chickens and {y} rabbits."],
      kino: ["A cinema ticket for adults costs €{d} more than one for children. Two adults and one child pay €{c} together. How much is each ticket?", "x = adult price in €, y = child price in €", "Adults pay €{x}, children pay €{y}."],
      btn: "✎ Word problem", hin: "The matching equations are already on the balances – solve them!", ant: "Answer:" },
    es: { hefte: ["{a} cuadernos y un bolígrafo cuestan {c} € en total. Un cuaderno y {e} bolígrafos cuestan {f} € en total. ¿Cuánto cuesta un cuaderno y cuánto un bolígrafo?", "x = precio de un cuaderno en €, y = precio de un bolígrafo en €", "Un cuaderno cuesta {x} € y un bolígrafo, {y} €."],
      zahlen: ["La suma de dos números es {s} y su diferencia es {d}. ¿Cuáles son los dos números?", "x = número mayor, y = número menor", "Los números son {x} y {y}."],
      alter: ["Mia tiene {d} años más que su hermano Ben. Juntos tienen {s} años. ¿Cuántos años tiene cada uno?", "x = edad de Mia, y = edad de Ben", "Mia tiene {x} años y Ben, {y} años."],
      tiere: ["En una granja hay gallinas y conejos: {k} animales con {b} patas en total. ¿Cuántas gallinas y cuántos conejos hay?", "x = número de gallinas (2 patas), y = número de conejos (4 patas)", "Hay {x} gallinas y {y} conejos."],
      kino: ["Una entrada de cine para adultos cuesta {d} € más que una para niños. Dos adultos y un niño pagan {c} € en total. ¿Cuánto cuesta cada entrada?", "x = precio para adultos en €, y = precio para niños en €", "Los adultos pagan {x} € y los niños, {y} €."],
      btn: "✎ Problema de texto", hin: "Las ecuaciones ya están en las balanzas: ¡resuélvelas!", ant: "Respuesta:" },
    zh: { hefte: ["{a} 本练习本和 1 支笔一共 {c} 欧元。1 本练习本和 {e} 支笔一共 {f} 欧元。一本练习本和一支笔各多少钱？", "x = 一本练习本的价格（欧元），y = 一支笔的价格（欧元）", "一本练习本 {x} 欧元，一支笔 {y} 欧元。"],
      zahlen: ["两个数的和是 {s}，差是 {d}。这两个数是多少？", "x = 较大的数，y = 较小的数", "这两个数是 {x} 和 {y}。"],
      alter: ["米娅比她的弟弟本大 {d} 岁。两人的年龄加起来是 {s} 岁。他们各几岁？", "x = 米娅的年龄，y = 本的年龄", "米娅 {x} 岁，本 {y} 岁。"],
      tiere: ["农场里有鸡和兔子，一共 {k} 只动物、{b} 条腿。鸡和兔子各有多少只？", "x = 鸡的只数（2 条腿），y = 兔子的只数（4 条腿）", "有 {x} 只鸡和 {y} 只兔子。"],
      kino: ["一张成人电影票比儿童票贵 {d} 欧元。两个大人和一个孩子一共付 {c} 欧元。每种票各多少钱？", "x = 成人票价（欧元），y = 儿童票价（欧元）", "成人票 {x} 欧元，儿童票 {y} 欧元。"],
      btn: "✎ 应用题", hin: "对应的方程已经放在天平上了——来解吧！", ant: "答：" },
    fr: { hefte: ["{a} cahiers et un stylo coûtent {c} € en tout. Un cahier et {e} stylos coûtent {f} € en tout. Combien coûte un cahier, et combien un stylo ?", "x = prix d’un cahier en €, y = prix d’un stylo en €", "Un cahier coûte {x} €, un stylo coûte {y} €."],
      zahlen: ["La somme de deux nombres est {s} et leur différence est {d}. Quels sont ces deux nombres ?", "x = le plus grand nombre, y = le plus petit nombre", "Les nombres sont {x} et {y}."],
      alter: ["Mia a {d} ans de plus que son frère Ben. Ensemble, ils ont {s} ans. Quel âge a chacun ?", "x = âge de Mia, y = âge de Ben", "Mia a {x} ans, Ben a {y} ans."],
      tiere: ["Dans une ferme, il y a des poules et des lapins : {k} animaux et {b} pattes en tout. Combien y a-t-il de poules et de lapins ?", "x = nombre de poules (2 pattes), y = nombre de lapins (4 pattes)", "Il y a {x} poules et {y} lapins."],
      kino: ["Une place de cinéma pour adulte coûte {d} € de plus qu’une place pour enfant. Deux adultes et un enfant paient {c} € en tout. Combien coûte chaque place ?", "x = prix adulte en €, y = prix enfant en €", "Les adultes paient {x} €, les enfants {y} €."],
      btn: "✎ Problème", hin: "Les équations correspondantes sont déjà sur les balances : résous-les !", ant: "Réponse :" },
    ru: { hefte: ["{a} тетради и одна ручка вместе стоят {c} евро. Одна тетрадь и {e} ручки вместе стоят {f} евро. Сколько стоит тетрадь и сколько стоит ручка?", "x = цена тетради в евро, y = цена ручки в евро", "Тетрадь стоит {x} евро, ручка — {y} евро."],
      zahlen: ["Сумма двух чисел равна {s}, а их разность равна {d}. Что это за числа?", "x = большее число, y = меньшее число", "Это числа {x} и {y}."],
      alter: ["Мия старше своего брата Бена на {d} года. Вместе им {s} лет. Сколько лет каждому?", "x = возраст Мии, y = возраст Бена", "Возраст Мии — {x}, возраст Бена — {y}."],
      tiere: ["На ферме живут куры и кролики: всего {k} животных и {b} ног. Сколько кур и сколько кроликов?", "x = число кур (2 ноги), y = число кроликов (4 ноги)", "Кур: {x}, кроликов: {y}."],
      kino: ["Билет в кино для взрослого стоит на {d} евро дороже, чем для ребёнка. Двое взрослых и один ребёнок платят вместе {c} евро. Сколько стоит каждый билет?", "x = цена взрослого билета в евро, y = цена детского билета в евро", "Взрослый билет стоит {x} евро, детский — {y} евро."],
      btn: "✎ Текстовая задача", hin: "Подходящие уравнения уже на весах — реши их!", ant: "Ответ:" },
    ar: { hefte: ["ثمن {a} من الدفاتر وقلم واحد معًا {c} يورو، وثمن دفتر واحد و{e} من الأقلام معًا {f} يورو. كم ثمن الدفتر وكم ثمن القلم؟", "x = ثمن الدفتر باليورو، y = ثمن القلم باليورو", "ثمن الدفتر {x} يورو، وثمن القلم {y} يورو."],
      zahlen: ["مجموع عددين {s} والفرق بينهما {d}. ما هذان العددان؟", "x = العدد الأكبر، y = العدد الأصغر", "العددان هما {x} و{y}."],
      alter: ["عمر ميا يزيد على عمر أخيها بن بمقدار {d}، ومجموع عمريهما {s} (بالسنوات). كم عمر كل منهما؟", "x = عمر ميا، y = عمر بن", "عمر ميا: {x}، وعمر بن: {y}."],
      tiere: ["في مزرعة دجاج وأرانب، عدد الرؤوس {k} وعدد الأرجل {b}. كم دجاجة وكم أرنبًا؟", "x = عدد الدجاج (رجلان)، y = عدد الأرانب (4 أرجل)", "عدد الدجاج {x}، وعدد الأرانب {y}."],
      kino: ["تذكرة السينما للكبار أغلى من تذكرة الأطفال بمقدار {d} يورو. يدفع بالغان وطفل واحد معًا {c} يورو. كم ثمن كل تذكرة؟", "x = ثمن تذكرة الكبار باليورو، y = ثمن تذكرة الأطفال باليورو", "تذكرة الكبار {x} يورو، وتذكرة الأطفال {y} يورو."],
      btn: "✎ مسألة كلامية", hin: "المعادلتان موجودتان بالفعل على الميزانين – حلّهما!", ant: "الجواب:" },
    ja: { hefte: ["ノート {a} 冊とペン 1 本で合わせて {c} ユーロです。ノート 1 冊とペン {e} 本で合わせて {f} ユーロです。ノート 1 冊とペン 1 本はそれぞれいくらですか。", "x = ノート 1 冊の値段（ユーロ）、y = ペン 1 本の値段（ユーロ）", "ノートは {x} ユーロ、ペンは {y} ユーロです。"],
      zahlen: ["2 つの数の和は {s}、差は {d} です。2 つの数を求めましょう。", "x = 大きいほうの数、y = 小さいほうの数", "2 つの数は {x} と {y} です。"],
      alter: ["ミアは弟のベンより {d} 歳年上です。2 人の年齢の和は {s} 歳です。それぞれ何歳ですか。", "x = ミアの年齢、y = ベンの年齢", "ミアは {x} 歳、ベンは {y} 歳です。"],
      tiere: ["農場にニワトリとウサギがいます。頭の数は合わせて {k}、足の数は合わせて {b} 本です。ニワトリとウサギはそれぞれ何羽・何匹ですか。", "x = ニワトリの数（足 2 本）、y = ウサギの数（足 4 本）", "ニワトリは {x} 羽、ウサギは {y} 匹です。"],
      kino: ["映画のチケットは、大人のほうが子どもより {d} ユーロ高いです。大人 2 人と子ども 1 人で合わせて {c} ユーロです。それぞれのチケットはいくらですか。", "x = 大人のチケット代（ユーロ）、y = 子どものチケット代（ユーロ）", "大人は {x} ユーロ、子どもは {y} ユーロです。"],
      btn: "✎ 文章題", hin: "式はもう天びんにのっています。解いてみよう！", ant: "答え：" },
    pt: { hefte: ["{a} cadernos e uma caneta custam {c} € no total. Um caderno e {e} canetas custam {f} € no total. Quanto custa um caderno e quanto custa uma caneta?", "x = preço de um caderno em €, y = preço de uma caneta em €", "Um caderno custa {x} € e uma caneta custa {y} €."],
      zahlen: ["A soma de dois números é {s} e a sua diferença é {d}. Quais são os dois números?", "x = número maior, y = número menor", "Os números são {x} e {y}."],
      alter: ["A Mia é {d} anos mais velha do que o irmão, o Ben. Juntos têm {s} anos. Que idade tem cada um?", "x = idade da Mia, y = idade do Ben", "A Mia tem {x} anos e o Ben tem {y} anos."],
      tiere: ["Numa quinta há galinhas e coelhos: {k} animais com {b} patas no total. Quantas galinhas e quantos coelhos há?", "x = número de galinhas (2 patas), y = número de coelhos (4 patas)", "Há {x} galinhas e {y} coelhos."],
      kino: ["Um bilhete de cinema para adultos custa mais {d} € do que um para crianças. Dois adultos e uma criança pagam {c} € no total. Quanto custa cada bilhete?", "x = preço para adultos em €, y = preço para crianças em €", "Os adultos pagam {x} € e as crianças {y} €."],
      btn: "✎ Problema", hin: "As equações já estão nas balanças – resolve-as!", ant: "Resposta:" },
    it: { hefte: ["{a} quaderni e una penna costano in tutto {c} €. Un quaderno e {e} penne costano in tutto {f} €. Quanto costa un quaderno e quanto una penna?", "x = prezzo di un quaderno in €, y = prezzo di una penna in €", "Un quaderno costa {x} €, una penna costa {y} €."],
      zahlen: ["La somma di due numeri è {s} e la loro differenza è {d}. Quali sono i due numeri?", "x = numero maggiore, y = numero minore", "I numeri sono {x} e {y}."],
      alter: ["Mia ha {d} anni più di suo fratello Ben. Insieme hanno {s} anni. Quanti anni ha ciascuno?", "x = età di Mia, y = età di Ben", "Mia ha {x} anni, Ben ha {y} anni."],
      tiere: ["In una fattoria ci sono galline e conigli: in tutto {k} animali e {b} zampe. Quante galline e quanti conigli ci sono?", "x = numero di galline (2 zampe), y = numero di conigli (4 zampe)", "Ci sono {x} galline e {y} conigli."],
      kino: ["Un biglietto del cinema per adulti costa {d} € più di uno per bambini. Due adulti e un bambino pagano in tutto {c} €. Quanto costa ogni biglietto?", "x = prezzo per adulti in €, y = prezzo per bambini in €", "Gli adulti pagano {x} €, i bambini {y} €."],
      btn: "✎ Problema", hin: "Le equazioni sono già sulle bilance: risolvile!", ant: "Risposta:" }
  };
  // 09.12.2026: Texte für 3 Gleichungen (x, y, z) und Umschalter
  var T3 = {
    de: { titel3: "Gleichungssysteme mit drei Waagen", sub3: "Drei Gleichungen, drei Unbekannte x, y und z", intro3: "Forme die drei Gleichungen um wie auf der Waage. Mit dem Additionsverfahren entfernst du zuerst x aus zwei Gleichungen, dann y aus einer – oder du setzt ein. Ziel: x = Zahl, y = Zahl und z = Zahl.",
      geschafft3: "Geschafft! x = {x}, y = {y}, z = {z}", tippEins3: "Bekannt: {v} – setze das in die anderen Gleichungen ein.", ungueltig3: "Bitte drei gültige Gleichungen mit x, y und z eingeben, z. B. x + y + z = 6", probeT3: "Probe – x, y und z in alle drei Gleichungen einsetzen",
      wegT3: "Lösungsweg (Additionsverfahren)", keinVerf3: "Löse zuerst eine Gleichung nach x, y oder z auf (z. B. z = 2x + 1), dann erscheinen hier die Knöpfe.", keineEind3: "Keine eindeutige Lösung: Die Gleichungen widersprechen sich oder eine sagt dasselbe wie die anderen.",
      einsZ: "z aus {a} in {b} einsetzen", gleichZ: "Gleichsetzen (z = …)", modus2: "2 Gleichungen", modus3: "3 Gleichungen" },
    en: { titel3: "Systems of equations with three balances", sub3: "Three equations, three unknowns x, y and z", intro3: "Transform the three equations like on the balance. With elimination you first remove x from two equations, then y from one – or you substitute. Goal: x = number, y = number and z = number.",
      geschafft3: "Solved! x = {x}, y = {y}, z = {z}", tippEins3: "Known: {v} – substitute it into the other equations.", ungueltig3: "Please enter three valid equations with x, y and z, e.g. x + y + z = 6", probeT3: "Check – put x, y and z into all three equations",
      wegT3: "Steps (elimination)", keinVerf3: "First solve one equation for x, y or z (e.g. z = 2x + 1), then the buttons appear here.", keineEind3: "No unique solution: the equations contradict each other or one says the same as the others.",
      einsZ: "substitute z from {a} into {b}", gleichZ: "Set equal (z = …)", modus2: "2 equations", modus3: "3 equations" },
    es: { titel3: "Sistemas de ecuaciones con tres balanzas", sub3: "Tres ecuaciones, tres incógnitas x, y y z", intro3: "Transforma las tres ecuaciones como en la balanza. Con la reducción quitas primero x de dos ecuaciones y luego y de una, o sustituyes. Objetivo: x = número, y = número y z = número.",
      geschafft3: "¡Resuelto! x = {x}, y = {y}, z = {z}", tippEins3: "Ya se conoce: {v} – sustitúyelo en las otras ecuaciones.", ungueltig3: "Escribe tres ecuaciones válidas con x, y y z, p. ej. x + y + z = 6", probeT3: "Comprobación: sustituye x, y y z en las tres ecuaciones",
      wegT3: "Pasos (reducción)", keinVerf3: "Primero despeja x, y o z en una ecuación (p. ej. z = 2x + 1); entonces aparecen aquí los botones.", keineEind3: "No hay solución única: las ecuaciones se contradicen o una dice lo mismo que las otras.",
      einsZ: "sustituir z de {a} en {b}", gleichZ: "Igualar (z = …)", modus2: "2 ecuaciones", modus3: "3 ecuaciones" },
    zh: { titel3: "用三架天平解方程组", sub3: "三个方程，三个未知数 x、y 和 z", intro3: "像在天平上一样变形这三个方程。用加减消元法先从两个方程中消去 x，再从一个方程中消去 y——或者用代入法。目标：x = 数，y = 数，z = 数。",
      geschafft3: "完成！x = {x}，y = {y}，z = {z}", tippEins3: "已知：{v}——把它代入其他方程。", ungueltig3: "请输入三个含 x、y、z 的有效方程，例如 x + y + z = 6", probeT3: "检验——把 x、y、z 代入三个方程",
      wegT3: "解题步骤（加减消元）", keinVerf3: "先把一个方程解成 x = …、y = … 或 z = …（例如 z = 2x + 1），这里就会出现按钮。", keineEind3: "没有唯一解：方程互相矛盾，或者其中一个与其他方程表达的是同一件事。",
      einsZ: "把 {a} 中的 z 代入 {b}", gleichZ: "等值（z = …）", modus2: "2 个方程", modus3: "3 个方程" },
    fr: { titel3: "Systèmes d’équations avec trois balances", sub3: "Trois équations, trois inconnues x, y et z", intro3: "Transforme les trois équations comme sur la balance. Par combinaison, tu élimines d’abord x de deux équations, puis y d’une équation – ou tu substitues. But : x = nombre, y = nombre et z = nombre.",
      geschafft3: "Réussi ! x = {x}, y = {y}, z = {z}", tippEins3: "Connu : {v} – remplace-le dans les autres équations.", ungueltig3: "Écris trois équations valides avec x, y et z, p. ex. x + y + z = 6", probeT3: "Vérification – remplacer x, y et z dans les trois équations",
      wegT3: "Étapes (combinaison)", keinVerf3: "Isole d’abord x, y ou z dans une équation (p. ex. z = 2x + 1), puis les boutons apparaissent ici.", keineEind3: "Pas de solution unique : les équations se contredisent ou l’une dit la même chose que les autres.",
      einsZ: "remplacer z de {a} dans {b}", gleichZ: "Égaler (z = …)", modus2: "2 équations", modus3: "3 équations" },
    ru: { titel3: "Системы уравнений на трёх весах", sub3: "Три уравнения, три неизвестных x, y и z", intro3: "Преобразуй три уравнения, как на весах. Способом сложения сначала убери x из двух уравнений, потом y из одного – или используй подстановку. Цель: x = число, y = число и z = число.",
      geschafft3: "Готово! x = {x}, y = {y}, z = {z}", tippEins3: "Известно: {v} – подставь это в другие уравнения.", ungueltig3: "Введи три правильных уравнения с x, y и z, напр. x + y + z = 6", probeT3: "Проверка – подставь x, y и z во все три уравнения",
      wegT3: "Ход решения (сложение)", keinVerf3: "Сначала вырази x, y или z из одного уравнения (напр. z = 2x + 1), тогда здесь появятся кнопки.", keineEind3: "Нет единственного решения: уравнения противоречат друг другу или одно повторяет другие.",
      einsZ: "подставить z из {a} в {b}", gleichZ: "Приравнять (z = …)", modus2: "2 уравнения", modus3: "3 уравнения" },
    ar: { titel3: "أنظمة المعادلات بثلاثة موازين", sub3: "ثلاث معادلات وثلاثة مجاهيل x و y و z", intro3: "حوّل المعادلات الثلاث كما على الميزان. بطريقة الحذف تزيل أولًا x من معادلتين ثم y من معادلة واحدة – أو تعوّض. الهدف: x = عدد و y = عدد و z = عدد.",
      geschafft3: "تم! x = {x}، y = {y}، z = {z}", tippEins3: "معروف: {v} – عوّضه في المعادلات الأخرى.", ungueltig3: "اكتب ثلاث معادلات صحيحة فيها x و y و z، مثل x + y + z = 6", probeT3: "التحقق – عوّض x و y و z في المعادلات الثلاث",
      wegT3: "خطوات الحل (الحذف)", keinVerf3: "اعزل أولًا x أو y أو z في معادلة (مثل z = 2x + 1) فتظهر الأزرار هنا.", keineEind3: "لا يوجد حل وحيد: المعادلات متناقضة أو إحداها تقول ما تقوله الأخريات.",
      einsZ: "عوّض z من {a} في {b}", gleichZ: "المساواة (z = …)", modus2: "معادلتان", modus3: "3 معادلات" },
    ja: { titel3: "3 つの天びんで連立方程式", sub3: "3 つの方程式、3 つの未知数 x・y・z", intro3: "天びんと同じように 3 つの式を変形しよう。加減法で、まず 2 つの式から x を消し、次に 1 つの式から y を消す――または代入しよう。目標：x = 数、y = 数、z = 数。",
      geschafft3: "できた！x = {x}、y = {y}、z = {z}", tippEins3: "わかった：{v} – ほかの式に代入しよう。", ungueltig3: "x・y・z をふくむ正しい式を 3 つ入力しよう（例 x + y + z = 6）", probeT3: "たしかめ – x・y・z を 3 つの式すべてに代入",
      wegT3: "解き方（加減法）", keinVerf3: "まず 1 つの式を x = …、y = …、z = … の形にしよう（例 z = 2x + 1）。するとここにボタンが出ます。", keineEind3: "解が 1 つに決まりません：式が矛盾しているか、ある式がほかと同じことを表しています。",
      einsZ: "{a} の z を {b} に代入", gleichZ: "等しいとおく（z = …）", modus2: "式 2 つ", modus3: "式 3 つ" },
    pt: { titel3: "Sistemas de equações com três balanças", sub3: "Três equações, três incógnitas x, y e z", intro3: "Transforma as três equações como na balança. Com a adição ordenada tiras primeiro x de duas equações e depois y de uma – ou substituis. Objetivo: x = número, y = número e z = número.",
      geschafft3: "Feito! x = {x}, y = {y}, z = {z}", tippEins3: "Já conhecido: {v} – substitui nas outras equações.", ungueltig3: "Escreve três equações válidas com x, y e z, p. ex. x + y + z = 6", probeT3: "Verificação – substituir x, y e z nas três equações",
      wegT3: "Resolução (adição ordenada)", keinVerf3: "Primeiro resolve uma equação em ordem a x, y ou z (p. ex. z = 2x + 1); depois os botões aparecem aqui.", keineEind3: "Não há solução única: as equações contradizem-se ou uma diz o mesmo que as outras.",
      einsZ: "substituir z de {a} em {b}", gleichZ: "Igualar (z = …)", modus2: "2 equações", modus3: "3 equações" },
    it: { titel3: "Sistemi di equazioni con tre bilance", sub3: "Tre equazioni, tre incognite x, y e z", intro3: "Trasforma le tre equazioni come sulla bilancia. Con la riduzione togli prima x da due equazioni, poi y da una – oppure sostituisci. Obiettivo: x = numero, y = numero e z = numero.",
      geschafft3: "Fatto! x = {x}, y = {y}, z = {z}", tippEins3: "Noto: {v} – sostituiscilo nelle altre equazioni.", ungueltig3: "Scrivi tre equazioni valide con x, y e z, es. x + y + z = 6", probeT3: "Verifica – sostituisci x, y e z in tutte e tre le equazioni",
      wegT3: "Passaggi (riduzione)", keinVerf3: "Prima ricava x, y o z da un’equazione (es. z = 2x + 1); poi qui compaiono i pulsanti.", keineEind3: "Nessuna soluzione unica: le equazioni si contraddicono o una dice la stessa cosa delle altre.",
      einsZ: "sostituire z da {a} in {b}", gleichZ: "Uguagliare (z = …)", modus2: "2 equazioni", modus3: "3 equazioni" }
  };
  Object.keys(T3).forEach(function(l){ if(T[l]) for(var k in T3[l]) T[l][k] = T3[l][k]; });
  // Textaufgaben: Gleichungen selbst aufstellen
  var TA_X = {
    de: { aufst: "Stelle zuerst die zwei Gleichungen auf (mit x und y) – dann kommen sie auf die Waagen:", ph: "z. B. 2x + y = 14", pruef: "Prüfen", zeigen: "Gleichungen zeigen", leer: "Bitte zwei Gleichungen mit „=“ eingeben.", richtig: "Richtig aufgestellt!", dasselbe: "Beide Gleichungen sagen dasselbe – du brauchst zwei verschiedene Angaben aus dem Text.", beide: "Beide Gleichungen passen noch nicht zum Text. Lies die Angaben noch einmal.", eine: "Gleichung {n} passt noch nicht zum Text.", gezeigt: "So lauten die Gleichungen." },
    en: { aufst: "First set up the two equations (with x and y) – then they go onto the balances:", ph: "e.g. 2x + y = 14", pruef: "Check", zeigen: "Show equations", leer: "Please enter two equations with “=”.", richtig: "Set up correctly!", dasselbe: "Both equations say the same – you need two different facts from the text.", beide: "Neither equation fits the text yet. Read the facts again.", eine: "Equation {n} doesn’t fit the text yet.", gezeigt: "These are the equations." },
    es: { aufst: "Primero plantea las dos ecuaciones (con x e y); después van a las balanzas:", ph: "p. ej. 2x + y = 14", pruef: "Comprobar", zeigen: "Mostrar ecuaciones", leer: "Escribe dos ecuaciones con «=».", richtig: "¡Bien planteado!", dasselbe: "Las dos ecuaciones dicen lo mismo: necesitas dos datos distintos del texto.", beide: "Ninguna ecuación encaja todavía con el texto. Vuelve a leer los datos.", eine: "La ecuación {n} todavía no encaja con el texto.", gezeigt: "Estas son las ecuaciones." },
    zh: { aufst: "先列出两个方程（用 x 和 y）——然后再放到天平上：", ph: "例如 2x + y = 14", pruef: "检查", zeigen: "显示方程", leer: "请输入两个带“=”的方程。", richtig: "列得对！", dasselbe: "两个方程说的是同一件事——你需要题目中两个不同的条件。", beide: "两个方程都还不符合题意。再读一遍条件。", eine: "方程 {n} 还不符合题意。", gezeigt: "方程是这样的。" },
    fr: { aufst: "Pose d’abord les deux équations (avec x et y) – ensuite elles vont sur les balances :", ph: "p. ex. 2x + y = 14", pruef: "Vérifier", zeigen: "Montrer les équations", leer: "Écris deux équations avec « = ».", richtig: "Bien posé !", dasselbe: "Les deux équations disent la même chose – il te faut deux informations différentes du texte.", beide: "Aucune des deux équations ne correspond encore au texte. Relis les informations.", eine: "L’équation {n} ne correspond pas encore au texte.", gezeigt: "Voici les équations." },
    ru: { aufst: "Сначала составь два уравнения (с x и y) – потом они попадут на весы:", ph: "напр. 2x + y = 14", pruef: "Проверить", zeigen: "Показать уравнения", leer: "Введи два уравнения со знаком «=».", richtig: "Составлено верно!", dasselbe: "Оба уравнения говорят одно и то же – нужны два разных условия из текста.", beide: "Оба уравнения пока не подходят к тексту. Прочитай условия ещё раз.", eine: "Уравнение {n} пока не подходит к тексту.", gezeigt: "Вот уравнения." },
    ar: { aufst: "كوّن أولًا المعادلتين (بـ x و y) – ثم توضعان على الميزانين:", ph: "مثلًا 2x + y = 14", pruef: "تحقق", zeigen: "أظهر المعادلتين", leer: "اكتب معادلتين فيهما «=».", richtig: "تكوين صحيح!", dasselbe: "المعادلتان تقولان الشيء نفسه – تحتاج معلومتين مختلفتين من النص.", beide: "المعادلتان لا تناسبان النص بعد. اقرأ المعطيات مرة أخرى.", eine: "المعادلة {n} لا تناسب النص بعد.", gezeigt: "هذه هي المعادلتان." },
    ja: { aufst: "まず式を 2 つ立てよう（x と y を使う）――それから天びんにのせます：", ph: "例 2x + y = 14", pruef: "チェック", zeigen: "式を見る", leer: "「=」のある式を 2 つ入力しよう。", richtig: "正しく立てられた！", dasselbe: "2 つの式が同じことを表しています――文章の中のちがう条件を 2 つ使おう。", beide: "どちらの式もまだ文章に合っていません。条件をもう一度読もう。", eine: "式 {n} がまだ文章に合っていません。", gezeigt: "式はこうなります。" },
    pt: { aufst: "Primeiro escreve as duas equações (com x e y) – depois vão para as balanças:", ph: "p. ex. 2x + y = 14", pruef: "Verificar", zeigen: "Mostrar equações", leer: "Escreve duas equações com «=».", richtig: "Bem escritas!", dasselbe: "As duas equações dizem o mesmo – precisas de dois dados diferentes do texto.", beide: "Nenhuma das equações corresponde ainda ao texto. Lê outra vez os dados.", eine: "A equação {n} ainda não corresponde ao texto.", gezeigt: "Estas são as equações." },
    it: { aufst: "Prima imposta le due equazioni (con x e y) – poi vanno sulle bilance:", ph: "es. 2x + y = 14", pruef: "Controlla", zeigen: "Mostra le equazioni", leer: "Scrivi due equazioni con «=».", richtig: "Impostate bene!", dasselbe: "Le due equazioni dicono la stessa cosa – ti servono due dati diversi dal testo.", beide: "Nessuna delle due equazioni corrisponde ancora al testo. Rileggi i dati.", eine: "L’equazione {n} non corrisponde ancora al testo.", gezeigt: "Ecco le equazioni." }
  };
  Object.keys(TA_X).forEach(function(l){ if(TA_T[l]) for(var k in TA_X[l]) TA_T[l][k] = TA_X[l][k]; });
  // 10.12.2026 (Wunsch Markus): Textaufgaben mit drei Unbekannten (x, y, z)
  var TA_GEN3 = {
    eintritt: function(){ var x, y, z; do { x = zuf(5, 7); y = zuf(2, 4); z = zuf(3, 5); } while(2 * x + y > 18 || x + 2 * y + z > 20 || y + 2 * z > 14 || z === y);
      return { p: { a: 2 * x + y, b: x + 2 * y + z, c: y + 2 * z }, x: x, y: y, z: z, G: ["2x + y = " + (2 * x + y), "x + 2y + z = " + (x + 2 * y + z), "y + 2z = " + (y + 2 * z)] }; },
    zahlen3: function(){ var y, d; do { y = zuf(1, 4); d = zuf(1, 5); } while(4 * y + d > 20);
      return { p: { s: 4 * y + d, d: d }, x: y + d, y: y, z: 2 * y, G: ["x + y + z = " + (4 * y + d), "x = y + " + d, "z = 2y"] }; },
    alter3: function(){ var y, d, e; do { y = zuf(4, 7); d = zuf(2, 4); e = zuf(2, 3); } while(3 * y + d - e > 20);
      return { p: { s: 3 * y + d - e, d: d, e: e }, x: y + d, y: y, z: y - e, G: ["x + y + z = " + (3 * y + d - e), "x = y + " + d, "z = y − " + e] }; }
  };
  var TA_T3 = {
    de: { eintritt: ["Im Zoo kosten die Eintrittskarten für Erwachsene, Kinder und Senioren unterschiedlich viel. Zwei Erwachsene und ein Kind zahlen zusammen {a} €. Ein Erwachsener, zwei Kinder und eine Seniorin zahlen zusammen {b} €. Ein Kind und zwei Senioren zahlen zusammen {c} €. Was kostet jede Karte?", "x = Preis für Erwachsene, y = Preis für Kinder, z = Preis für Senioren (in €)", "Erwachsene zahlen {x} €, Kinder {y} € und Senioren {z} €."],
      zahlen3: ["Drei Zahlen ergeben zusammen {s}. Die erste Zahl ist um {d} größer als die zweite. Die dritte Zahl ist doppelt so groß wie die zweite. Wie heißen die drei Zahlen?", "x = erste Zahl, y = zweite Zahl, z = dritte Zahl", "Die Zahlen heißen {x}, {y} und {z}."],
      alter3: ["Anna, Ben und Carla sind zusammen {s} Jahre alt. Anna ist {d} Jahre älter als Ben. Carla ist {e} Jahre jünger als Ben. Wie alt sind die drei?", "x = Alter von Anna, y = Alter von Ben, z = Alter von Carla", "Anna ist {x}, Ben {y} und Carla {z} Jahre alt."],
      aufst3: "Stelle zuerst die drei Gleichungen auf (mit x, y und z) – dann kommen sie auf die Waagen:", leer3: "Bitte drei Gleichungen mit „=“ eingeben.", dasselbe3: "Zwei Gleichungen sagen dasselbe – du brauchst drei verschiedene Angaben aus dem Text.", mehr: "Gleichungen {n} passen noch nicht zum Text." },
    en: { eintritt: ["At the zoo, tickets for adults, children and seniors cost different amounts. Two adults and one child pay €{a} together. One adult, two children and one senior pay €{b} together. One child and two seniors pay €{c} together. How much is each ticket?", "x = adult price, y = child price, z = senior price (in €)", "Adults pay €{x}, children €{y} and seniors €{z}."],
      zahlen3: ["Three numbers add up to {s}. The first number is {d} more than the second. The third number is twice the second. What are the three numbers?", "x = first number, y = second number, z = third number", "The numbers are {x}, {y} and {z}."],
      alter3: ["Anna, Ben and Carla are {s} years old altogether. Anna is {d} years older than Ben. Carla is {e} years younger than Ben. How old are the three of them?", "x = Anna’s age, y = Ben’s age, z = Carla’s age", "Anna is {x}, Ben {y} and Carla {z} years old."],
      aufst3: "First set up the three equations (with x, y and z) – then they go onto the balances:", leer3: "Please enter three equations with “=”.", dasselbe3: "Two equations say the same – you need three different facts from the text.", mehr: "Equations {n} don’t fit the text yet." },
    es: { eintritt: ["En el zoo, las entradas de adultos, niños y jubilados cuestan distinto. Dos adultos y un niño pagan {a} € en total. Un adulto, dos niños y una jubilada pagan {b} € en total. Un niño y dos jubilados pagan {c} € en total. ¿Cuánto cuesta cada entrada?", "x = precio adulto, y = precio niño, z = precio jubilado (en €)", "Los adultos pagan {x} €, los niños {y} € y los jubilados {z} €."],
      zahlen3: ["Tres números suman {s}. El primero es {d} más que el segundo. El tercero es el doble del segundo. ¿Cuáles son los tres números?", "x = primer número, y = segundo número, z = tercer número", "Los números son {x}, {y} y {z}."],
      alter3: ["Anna, Ben y Carla tienen {s} años entre los tres. Anna tiene {d} años más que Ben. Carla tiene {e} años menos que Ben. ¿Cuántos años tiene cada uno?", "x = edad de Anna, y = edad de Ben, z = edad de Carla", "Anna tiene {x} años, Ben {y} y Carla {z}."],
      aufst3: "Primero plantea las tres ecuaciones (con x, y y z); después van a las balanzas:", leer3: "Escribe tres ecuaciones con «=».", dasselbe3: "Dos ecuaciones dicen lo mismo: necesitas tres datos distintos del texto.", mehr: "Las ecuaciones {n} todavía no encajan con el texto." },
    zh: { eintritt: ["动物园里成人票、儿童票和老人票的价格不同。两个大人和一个孩子一共付 {a} 欧元。一个大人、两个孩子和一位老人一共付 {b} 欧元。一个孩子和两位老人一共付 {c} 欧元。每种票各多少钱？", "x = 成人票价，y = 儿童票价，z = 老人票价（欧元）", "成人票 {x} 欧元，儿童票 {y} 欧元，老人票 {z} 欧元。"],
      zahlen3: ["三个数的和是 {s}。第一个数比第二个数大 {d}。第三个数是第二个数的两倍。这三个数各是多少？", "x = 第一个数，y = 第二个数，z = 第三个数", "这三个数是 {x}、{y} 和 {z}。"],
      alter3: ["安娜、本和卡拉三人的年龄加起来是 {s} 岁。安娜比本大 {d} 岁。卡拉比本小 {e} 岁。他们各几岁？", "x = 安娜的年龄，y = 本的年龄，z = 卡拉的年龄", "安娜 {x} 岁，本 {y} 岁，卡拉 {z} 岁。"],
      aufst3: "先列出三个方程（用 x、y 和 z）——然后再放到天平上：", leer3: "请输入三个带“=”的方程。", dasselbe3: "有两个方程说的是同一件事——你需要题目中三个不同的条件。", mehr: "方程 {n} 还不符合题意。" },
    fr: { eintritt: ["Au zoo, les billets adulte, enfant et senior n’ont pas le même prix. Deux adultes et un enfant paient {a} € en tout. Un adulte, deux enfants et une senior paient {b} € en tout. Un enfant et deux seniors paient {c} € en tout. Combien coûte chaque billet ?", "x = prix adulte, y = prix enfant, z = prix senior (en €)", "Les adultes paient {x} €, les enfants {y} € et les seniors {z} €."],
      zahlen3: ["Trois nombres ont pour somme {s}. Le premier dépasse le deuxième de {d}. Le troisième est le double du deuxième. Quels sont ces trois nombres ?", "x = premier nombre, y = deuxième nombre, z = troisième nombre", "Les nombres sont {x}, {y} et {z}."],
      alter3: ["Anna, Ben et Carla ont {s} ans à eux trois. Anna a {d} ans de plus que Ben. Carla a {e} ans de moins que Ben. Quel âge a chacun ?", "x = âge d’Anna, y = âge de Ben, z = âge de Carla", "Anna a {x} ans, Ben {y} ans et Carla {z} ans."],
      aufst3: "Pose d’abord les trois équations (avec x, y et z) – ensuite elles vont sur les balances :", leer3: "Écris trois équations avec « = ».", dasselbe3: "Deux équations disent la même chose – il te faut trois informations différentes du texte.", mehr: "Les équations {n} ne correspondent pas encore au texte." },
    ru: { eintritt: ["В зоопарке билеты для взрослых, детей и пенсионеров стоят по-разному. Двое взрослых и один ребёнок платят вместе {a} евро. Один взрослый, двое детей и одна пенсионерка платят вместе {b} евро. Один ребёнок и двое пенсионеров платят вместе {c} евро. Сколько стоит каждый билет?", "x = цена взрослого билета, y = цена детского билета, z = цена билета для пенсионера (в евро)", "Взрослый билет стоит {x} евро, детский — {y} евро, для пенсионера — {z} евро."],
      zahlen3: ["Сумма трёх чисел равна {s}. Первое число на {d} больше второго. Третье число в два раза больше второго. Что это за числа?", "x = первое число, y = второе число, z = третье число", "Это числа {x}, {y} и {z}."],
      alter3: ["Анне, Бену и Карле вместе {s} лет. Анна старше Бена на {d} года. Карла младше Бена на {e} года. Сколько лет каждому?", "x = возраст Анны, y = возраст Бена, z = возраст Карлы", "Возраст Анны — {x}, Бена — {y}, Карлы — {z}."],
      aufst3: "Сначала составь три уравнения (с x, y и z) – потом они попадут на весы:", leer3: "Введи три уравнения со знаком «=».", dasselbe3: "Два уравнения говорят одно и то же – нужны три разных условия из текста.", mehr: "Уравнения {n} пока не подходят к тексту." },
    ar: { eintritt: ["في حديقة الحيوان تختلف أسعار تذاكر الكبار والأطفال وكبار السن. يدفع بالغان وطفل واحد معًا {a} يورو. ويدفع بالغ واحد وطفلان ومسنّة واحدة معًا {b} يورو. ويدفع طفل واحد ومسنّان معًا {c} يورو. كم ثمن كل تذكرة؟", "x = ثمن تذكرة الكبار، y = ثمن تذكرة الأطفال، z = ثمن تذكرة كبار السن (باليورو)", "تذكرة الكبار {x} يورو، والأطفال {y} يورو، وكبار السن {z} يورو."],
      zahlen3: ["مجموع ثلاثة أعداد {s}. العدد الأول يزيد على الثاني بمقدار {d}، والعدد الثالث ضعف العدد الثاني. ما هذه الأعداد؟", "x = العدد الأول، y = العدد الثاني، z = العدد الثالث", "الأعداد هي {x} و{y} و{z}."],
      alter3: ["مجموع أعمار آنا وبن وكارلا {s} (بالسنوات). عمر آنا يزيد على عمر بن بمقدار {d}، وعمر كارلا ينقص عن عمر بن بمقدار {e}. كم عمر كل منهم؟", "x = عمر آنا، y = عمر بن، z = عمر كارلا", "عمر آنا: {x}، وعمر بن: {y}، وعمر كارلا: {z}."],
      aufst3: "كوّن أولًا المعادلات الثلاث (بـ x و y و z) – ثم توضع على الموازين:", leer3: "اكتب ثلاث معادلات فيها «=».", dasselbe3: "معادلتان تقولان الشيء نفسه – تحتاج ثلاث معلومات مختلفة من النص.", mehr: "المعادلات {n} لا تناسب النص بعد." },
    ja: { eintritt: ["動物園の入場券は、大人・子ども・シニアで値段がちがいます。大人 2 人と子ども 1 人で合わせて {a} ユーロです。大人 1 人、子ども 2 人、シニア 1 人で合わせて {b} ユーロです。子ども 1 人とシニア 2 人で合わせて {c} ユーロです。それぞれの入場券はいくらですか。", "x = 大人の料金、y = 子どもの料金、z = シニアの料金（ユーロ）", "大人は {x} ユーロ、子どもは {y} ユーロ、シニアは {z} ユーロです。"],
      zahlen3: ["3 つの数の和は {s} です。1 番目の数は 2 番目の数より {d} 大きく、3 番目の数は 2 番目の数の 2 倍です。3 つの数を求めましょう。", "x = 1 番目の数、y = 2 番目の数、z = 3 番目の数", "3 つの数は {x}、{y}、{z} です。"],
      alter3: ["アンナ・ベン・カーラの年齢の和は {s} 歳です。アンナはベンより {d} 歳年上で、カーラはベンより {e} 歳年下です。それぞれ何歳ですか。", "x = アンナの年齢、y = ベンの年齢、z = カーラの年齢", "アンナは {x} 歳、ベンは {y} 歳、カーラは {z} 歳です。"],
      aufst3: "まず式を 3 つ立てよう（x・y・z を使う）――それから天びんにのせます：", leer3: "「=」のある式を 3 つ入力しよう。", dasselbe3: "2 つの式が同じことを表しています――文章の中のちがう条件を 3 つ使おう。", mehr: "式 {n} がまだ文章に合っていません。" },
    pt: { eintritt: ["No jardim zoológico, os bilhetes de adulto, criança e sénior têm preços diferentes. Dois adultos e uma criança pagam {a} € no total. Um adulto, duas crianças e uma sénior pagam {b} € no total. Uma criança e dois seniores pagam {c} € no total. Quanto custa cada bilhete?", "x = preço de adulto, y = preço de criança, z = preço de sénior (em €)", "Os adultos pagam {x} €, as crianças {y} € e os seniores {z} €."],
      zahlen3: ["Três números somam {s}. O primeiro é {d} unidades maior do que o segundo. O terceiro é o dobro do segundo. Quais são os três números?", "x = primeiro número, y = segundo número, z = terceiro número", "Os números são {x}, {y} e {z}."],
      alter3: ["A Anna, o Ben e a Carla têm juntos {s} anos. A Anna é {d} anos mais velha do que o Ben. A Carla é {e} anos mais nova do que o Ben. Que idade tem cada um?", "x = idade da Anna, y = idade do Ben, z = idade da Carla", "A Anna tem {x} anos, o Ben {y} e a Carla {z}."],
      aufst3: "Primeiro escreve as três equações (com x, y e z) – depois vão para as balanças:", leer3: "Escreve três equações com «=».", dasselbe3: "Duas equações dizem o mesmo – precisas de três dados diferentes do texto.", mehr: "As equações {n} ainda não correspondem ao texto." },
    it: { eintritt: ["Allo zoo i biglietti per adulti, bambini e anziani hanno prezzi diversi. Due adulti e un bambino pagano in tutto {a} €. Un adulto, due bambini e un’anziana pagano in tutto {b} €. Un bambino e due anziani pagano in tutto {c} €. Quanto costa ogni biglietto?", "x = prezzo adulti, y = prezzo bambini, z = prezzo anziani (in €)", "Gli adulti pagano {x} €, i bambini {y} € e gli anziani {z} €."],
      zahlen3: ["Tre numeri hanno somma {s}. Il primo supera il secondo di {d}. Il terzo è il doppio del secondo. Quali sono i tre numeri?", "x = primo numero, y = secondo numero, z = terzo numero", "I numeri sono {x}, {y} e {z}."],
      alter3: ["Anna, Ben e Carla hanno in tutto {s} anni. Anna ha {d} anni più di Ben. Carla ha {e} anni meno di Ben. Quanti anni ha ciascuno?", "x = età di Anna, y = età di Ben, z = età di Carla", "Anna ha {x} anni, Ben {y} e Carla {z}."],
      aufst3: "Prima imposta le tre equazioni (con x, y e z) – poi vanno sulle bilance:", leer3: "Scrivi tre equazioni con «=».", dasselbe3: "Due equazioni dicono la stessa cosa – ti servono tre dati diversi dal testo.", mehr: "Le equazioni {n} non corrispondono ancora al testo." }
  };
  Object.keys(TA_T3).forEach(function(l){ if(TA_T[l]){ for(var k in TA_T3[l]) TA_T[l][k] = TA_T3[l][k]; TA_T[l].ph3 = TA_T[l].ph.replace("2x + y = 14", "x + 2y + z = 12"); } });
  var textAuf = null, taLetzte = "";
  function taT(){ return TA_T[lang] || TA_T.de; }
  function taFuell(s, p){ for(var k in p) s = s.split("{" + k + "}").join(p[k]); return s; }
  // 09.12.2026 (Wunsch Markus): erst die Gleichungen selbst aufstellen (Felder I, II [, III], Prüfen) – dann erst auf die Waagen
  function textAufgabe(){
    var GEN = N === 3 ? TA_GEN3 : TA_GEN, ids = Object.keys(GEN).filter(function(k){ return k !== taLetzte; }), id = ids[zuf(0, ids.length - 1)], g = GEN[id]();
    if(!g.G) g.G = [g.I, g.II];
    taLetzte = id;
    textAuf = { id: id, g: g, n: N, phase: "auf", vers: 0, u: g.G.map(function(){ return ""; }), ok: g.G.map(function(){ return null; }), msg: "" };
    document.body.classList.add("ta-auf"); E = null; $("sysOk").className = ""; $("sysOk").textContent = "";
    zeigeText(); var f = $("taIn0"); if(f) f.focus();
  }
  function vektor(e){ return [e.L.x - e.R.x, e.L.y - e.R.y, e.L.z - e.R.z, e.R.c - e.L.c]; }
  function proport(u, v){ // u ~ v (Vielfaches, nicht 0)?
    if(u.slice(0, 3).every(function(a){ return Math.abs(a) < 1e-12; })) return false;
    for(var i = 0; i < 4; i++) for(var j = 0; j < 4; j++) if(Math.abs(u[i] * v[j] - u[j] * v[i]) > 1e-9) return false;
    return true;
  }
  function taPruefen(){
    var T2 = taT(), A = textAuf, n = A.n; A.u = A.u.map(function(x, i){ return $("taIn" + i).value; });
    var Z = A.g.G.map(function(s){ return vektor(parseGl(s.replace(/−/g, "-"))); });
    var P = A.u.map(function(s){ var e = parseGl(s); return e ? vektor(e) : null; });
    if(P.some(function(p){ return !p; })){ A.ok = P.map(function(p){ return p ? null : false; }); A.msg = n === 3 ? T2.leer3 : T2.leer; zeigeText(); return; }
    A.ok = P.map(function(p){ return Z.some(function(z){ return proport(p, z); }); });
    var gleich = false; for(var i = 0; i < n; i++) for(var j = i + 1; j < n; j++) if(proport(P[i], P[j])) gleich = true;
    var alle = A.ok.every(Boolean);
    if(alle && !gleich){
      A.phase = "los"; A.msg = T2.richtig; document.body.classList.remove("ta-auf");
      A.u.forEach(function(v, i){ $("ein" + i).value = v; }); laden(A.u.slice()); zeigeText(); return;
    }
    A.vers++;
    var falsch = A.ok.map(function(o, i){ return o ? null : NR[i]; }).filter(Boolean);
    A.msg = alle && gleich ? (n === 3 ? T2.dasselbe3 : T2.dasselbe) : falsch.length === n && n === 2 ? T2.beide : falsch.length === 1 ? taFuell(T2.eine, { n: falsch[0] }) : taFuell(T2.mehr, { n: falsch.join(", ") });
    zeigeText();
  }
  function taZeigen(){ var A = textAuf; A.phase = "los"; A.msg = taT().gezeigt; document.body.classList.remove("ta-auf");
    A.g.G.forEach(function(v, i){ $("ein" + i).value = v; }); laden(A.g.G.slice()); zeigeText(); }
  function zeigeText(){
    var box = $("sysText"); if(!box) return;
    if(!textAuf){ box.style.display = "none"; box.innerHTML = ""; document.body.classList.remove("ta-auf"); return; }
    var T2 = taT(), v = T2[textAuf.id], A = textAuf, h = '<div class="taQ">' + taFuell(v[0], A.g.p) + '</div><div class="taL">' + v[1] + "</div>";
    if(A.phase === "auf"){
      var cls = function(i){ return A.ok[i] === true ? " gut" : A.ok[i] === false ? " schlecht" : ""; };
      h += '<div class="taH">' + (A.n === 3 ? T2.aufst3 : T2.aufst) + '</div><div class="taForm" dir="ltr">' +
        A.u.map(function(u, i){ return '<label>' + NR[i] + ' <input id="taIn' + i + '" class="taIn' + cls(i) + '" autocomplete="off" spellcheck="false" placeholder="' + (A.n === 3 ? T2.ph3 : T2.ph) + '" value="' + u.replace(/"/g, "&quot;") + '"></label>'; }).join("") +
        '<button type="button" class="knopf" id="taPruef">' + T2.pruef + "</button>" + (A.vers ? '<button type="button" class="knopf hell" id="taZeig">' + T2.zeigen + "</button>" : "") + "</div>" +
        (A.msg ? '<div class="taMsg schlecht">' + A.msg + "</div>" : "");
    } else h += '<div class="taH">' + (A.msg ? A.msg + " " : "") + T2.hin + "</div>";
    box.innerHTML = h; box.style.display = "block";
    if(A.phase === "auf"){
      $("taPruef").onclick = taPruefen; if($("taZeig")) $("taZeig").onclick = taZeigen;
      A.u.forEach(function(x, i){ var f = $("taIn" + i); f.addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); taPruefen(); } }); f.addEventListener("input", function(){ A.u[i] = this.value; }); });
    }
  }
  function textAntwort(){ if(!textAuf || textAuf.phase !== "los") return ""; var T2 = taT(); return '<div class="taA">' + T2.ant + " " + taFuell(T2[textAuf.id][2], { x: textAuf.g.x, y: textAuf.g.y, z: textAuf.g.z }) + "</div>"; }
  function kopfTexte(){
    document.title = "miStudia – " + tk("titel");
    $("sysTitel").textContent = tk("titel"); $("sysSub").textContent = tk("sub"); $("sysIntro").textContent = tk("intro");
  }
  function texte(){
    kopfTexte();
    document.querySelectorAll("#modus button").forEach(function(b){ b.textContent = t("modus" + b.dataset.n); });
    $("laden").textContent = t("laden"); $("sysNeu").textContent = t("neu"); $("sysTextBtn").textContent = taT().btn; zeigeText(); if(textAuf) render(); var vonG = /[?&]von=gls\b/.test(location.search); $("zurW").textContent = t(vonG ? "zurueckGls" : "zurueckW"); $("zurW").setAttribute("href", vonG ? "/gleichungssysteme/" + (window.MS_URL_LANG ? "?lang=" + window.MS_URL_LANG : "") : "/waage/");
    $("verbT").textContent = t("verbinden"); $("verf2T").textContent = t("verfahren2"); $("histT").textContent = t("hist");
    $("sysUndo").textContent = t("undo"); $("sysReset").textContent = t("reset"); $("sysLoes").textContent = t("loes"); $("sysProbe").textContent = t("probe");
    document.querySelectorAll("[data-k='ordnen']").forEach(function(b){ b.textContent = t("ordnen"); });
    document.querySelectorAll(".cmdIn").forEach(function(c){ c.placeholder = t("cmd"); });
    $("sysNacht").title = t("nacht"); $("sysNacht").setAttribute("aria-label", t("nacht"));
    // 09.12.2026: auch zurück auf ltr (vorher blieb nach Arabisch → Deutsch alles rechtsbündig)
    document.querySelectorAll("#sysIntro,#sysSub,.hinweis,#sysText").forEach(function(e){ e.dir = lang === "ar" ? "rtl" : "ltr"; });
    render();
  }
  function start(){
    document.addEventListener("click", function(e){
      var b = e.target.closest && e.target.closest("[data-kombi]"); if(b){ var d = b.dataset.kombi.split(","); kombi(+d[0], +d[1], +d[2]); return; }
      b = e.target.closest && e.target.closest("#verf2 button"); if(!b) return;
      if(b.dataset.eins){ var p = b.dataset.eins.split(","); einsetzen(+p[0], p[1], +p[2]); }
      if(b.dataset.gleich){ var q = b.dataset.gleich.split(","); gleichsetzen(q[0], +q[1], +q[2]); }
    });
    var neuLaden = function(){ textAuf = null; zeigeText(); laden(eingaben()); };
    $("laden").addEventListener("click", neuLaden);
    $("sysTextBtn").addEventListener("click", textAufgabe);
    ["ein0", "ein1", "ein2"].forEach(function(id){ $(id).addEventListener("keydown", function(e){ if(e.key === "Enter") neuLaden(); }); });
    $("sysNeu").addEventListener("click", function(){ textAuf = null; zeigeText(); neueAufgabe(); });
    // 09.12.2026: Umschalter 2 / 3 Gleichungen
    $("modus").addEventListener("click", function(e){ var b = e.target.closest("button"); if(!b || +b.dataset.n === N) return; textAuf = null; zeigeText(); setzeN(+b.dataset.n); neueAufgabe(); texte(); });
    $("sysUndo").addEventListener("click", zurueck);
    $("sysReset").addEventListener("click", function(){ if(START_TXT) laden(START_TXT); });
    $("sysLoes").addEventListener("click", zeigeLoesung);
    $("sysProbe").addEventListener("click", zeigeProbe);
    $("sysModal").addEventListener("click", function(e){ if(e.target === this || e.target.id === "sysModalX") this.style.display = "none"; });
    $("sysNacht").addEventListener("click", function(){ var an = !document.body.classList.contains("night"); document.body.classList.toggle("night", an); try { localStorage.setItem("msWaageNacht", an ? "1" : "0"); } catch(x){} render(); });
    try { if(localStorage.getItem("msWaageNacht") === "1") document.body.classList.add("night"); } catch(x){}
    var P = new URLSearchParams(location.search);
    if(P.get("I") && P.get("II")){
      var arr = [P.get("I"), P.get("II")].concat(P.get("III") ? [P.get("III")] : []);
      setzeN(arr.length); arr.forEach(function(v, i){ $("ein" + i).value = v; }); laden(arr);
    } else { setzeN(P.get("n") === "3" ? 3 : 2); neueAufgabe(); }
    texte();
  }
  window.MS_LANG = { apply: function(l){ if(T[l]){ lang = l; texte(); } } };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
