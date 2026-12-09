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
    var r = { x: 0, y: 0, c: 0 };
    var teile = s.replace(/-/g, "+-").split("+").filter(function(z){ return z !== ""; });
    for(var i = 0; i < teile.length; i++){
      var z = teile[i], v = "c";
      if(/[xy]$/.test(z)){ v = z.slice(-1); z = z.slice(0, -1); }
      else if(/[xy]\/\d+$/.test(z)){ var m = /^(.*)([xy])\/(\d+)$/.exec(z); v = m[2]; z = (m[1] === "" ? "1" : m[1] === "-" ? "-1" : m[1]) + "/" + m[3]; }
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
  var E = null, START = null, START_TXT = null, undo = [], hist = [], gefeiert = "";
  function kopie(e){ return e.map(function(g){ return { L: { x: g.L.x, y: g.L.y, c: g.L.c }, R: { x: g.R.x, y: g.R.y, c: g.R.c } }; }); }
  function einrasten(){ E.forEach(function(g){ ["L", "R"].forEach(function(s){ ["x", "y", "c"].forEach(function(k){ g[s][k] = rat(g[s][k]); }); }); }); }
  function seiteTxt(s){
    var teile = [];
    [["x", "x"], ["y", "y"], ["c", ""]].forEach(function(d){ var v = s[d[0]]; if(!v) return; var a = Math.abs(v), n = d[1] && a === 1 ? "" : zh(a); teile.push({ neg: v < 0, t: n + d[1] }); });
    if(!teile.length) return "0";
    return teile.map(function(p, i){ return i ? (p.neg ? " − " : " + ") + p.t : (p.neg ? "−" : "") + p.t; }).join("");
  }
  function glTxt(g){ return seiteTxt(g.L) + " = " + seiteTxt(g.R); }
  function schritt(label){ undo.push({ E: kopie(E), hist: hist.slice() }); return label; }
  function fertig(label){ einrasten(); hist.push(label + "<br>I: " + glTxt(E[0]) + "<br>II: " + glTxt(E[1])); render(); }

  function laden(a, b){
    var g = [a, b].map(function(s){ var p = String(s).split("="); if(p.length !== 2) return null; var L = parseSeite(p[0]), R = parseSeite(p[1]); return L && R ? { L: L, R: R } : null; });
    if(!g[0] || !g[1]){ alert(t("ungueltig")); return; }
    E = g; einrasten(); START = kopie(E); START_TXT = [a, b]; undo = []; gefeiert = "";
    hist = [t("start") + "<br>I: " + glTxt(E[0]) + "<br>II: " + glTxt(E[1])];
    render();
  }

  // ---------- Umformungen ----------
  function addBeide(i, k, w, label){ schritt(); E[i].L[k] += w; E[i].R[k] += w; fertig((i ? "II" : "I") + " &nbsp;| " + label); }
  function malBeide(i, f, label){ if(!f || !isFinite(f)) return; schritt(); ["L", "R"].forEach(function(s){ ["x", "y", "c"].forEach(function(k){ E[i][s][k] *= f; }); }); fertig((i ? "II" : "I") + " &nbsp;| " + label); }
  function tausch(i){ schritt(); var L = E[i].L; E[i].L = E[i].R; E[i].R = L; fertig((i ? "II" : "I") + ": ⇄"); }
  function ordnen(i){ // x und y nach links, Zahl nach rechts
    schritt(); var g = E[i];
    E[i] = { L: { x: g.L.x - g.R.x, y: g.L.y - g.R.y, c: 0 }, R: { x: 0, y: 0, c: g.R.c - g.L.c } };
    fertig((i ? "II" : "I") + ": " + t("ordnen").replace(/^\S+\s/, ""));
  }
  function befehl(i, txt){
    var s = String(txt || "").trim().replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/,/g, ".");
    if(!s) return;
    var m = /^([+\-])(.*?)([xy]?)$/.exec(s);
    var num = function(z){ if(z === "") return 1; if(z.indexOf("/") >= 0){ var q = z.split("/"); return Number(q[0]) / Number(q[1]); } return Number(z); };
    if(/^[·*×]/.test(s)){ var f = num(s.slice(1).replace(/^\((.*)\)$/, "$1")); if(isFinite(f) && f !== 0) malBeide(i, f, "· " + (f < 0 ? "(" + zt(f) + ")" : zt(f))); return; }
    if(/^[÷:\/]/.test(s)){ var d = num(s.slice(1).replace(/^\((.*)\)$/, "$1")); if(isFinite(d) && d !== 0) malBeide(i, 1 / d, ": " + (d < 0 ? "(" + zt(d) + ")" : zt(d))); return; }
    if(m){ var w = num(m[2]); if(!isFinite(w)) return; var k = m[3] || "c"; addBeide(i, k, m[1] === "-" ? -w : w, (m[1] === "-" ? "− " : "+ ") + (m[3] && w === 1 ? "" : zt(w)) + m[3]); }
  }
  function kombi(ziel, vz){ // ziel := ziel ± andere
    var a = E[ziel], b = E[1 - ziel]; schritt();
    ["L", "R"].forEach(function(s){ ["x", "y", "c"].forEach(function(k){ a[s][k] += vz * b[s][k]; }); });
    var n = ziel ? "II" : "I", o = ziel ? "I" : "II";
    fertig(n + " " + (vz > 0 ? "+" : "−") + " " + o + " → " + n);
  }
  // Ist Gleichung g nach v aufgelöst (v allein auf einer Seite, Faktor 1, auf der anderen Seite kein v)? → { aus: Seite mit Rest }
  function aufgeloest(g, v){
    var w = v === "x" ? "y" : "x";
    var allein = function(s){ return Math.abs(s[v] - 1) < 1e-12 && !s[w] && !s.c; };
    if(allein(g.L) && !g.R[v]) return g.R;
    if(allein(g.R) && !g.L[v]) return g.L;
    return null;
  }
  function einsetzen(von, v){
    var rest = aufgeloest(E[von], v); if(!rest) return;
    var w = v === "x" ? "y" : "x", ziel = E[1 - von]; schritt();
    ["L", "R"].forEach(function(s){ var f = ziel[s][v]; if(!f) return; ziel[s][v] = 0; ziel[s][w] += f * rest[w]; ziel[s].c += f * rest.c; });
    fertig(t(v === "x" ? "einsX" : "einsY", { a: von ? "II" : "I", b: von ? "I" : "II" }));
  }
  function gleichsetzen(v){
    var r1 = aufgeloest(E[0], v), r2 = aufgeloest(E[1], v); if(!r1 || !r2) return; schritt();
    E[1] = { L: { x: r1.x, y: r1.y, c: r1.c }, R: { x: r2.x, y: r2.y, c: r2.c } };
    fertig(t(v === "x" ? "gleichX" : "gleichY") + " → II");
  }
  function zurueck(){ var u = undo.pop(); if(!u) return; E = u.E; hist = u.hist; render(); }

  // ---------- Lösung ----------
  function loesung(){
    var g = START || E;
    var n = function(e){ return { a: e.L.x - e.R.x, b: e.L.y - e.R.y, c: e.R.c - e.L.c }; };
    var p = n(g[0]), q = n(g[1]), D = rat(p.a * q.b - q.a * p.b);
    if(Math.abs(D) < 1e-12) return null;
    return { x: rat((p.c * q.b - q.c * p.b) / D), y: rat((p.a * q.c - q.a * p.c) / D), p: p, q: q, D: D };
  }
  function geloest(){ // x = Zahl und y = Zahl (in beliebiger Gleichung/Reihenfolge)
    var w = {};
    E.forEach(function(g){ ["x", "y"].forEach(function(v){ var r = aufgeloest(g, v); if(r && !r.x && !r.y) w[v] = r.c; }); });
    return w;
  }

  // ---------- Zeichnen ----------
  var CV = [], HITS = [[], []], drag = null;
  function nacht(){ return document.body.classList.contains("night"); }
  function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  var FARBE = { x: ["#84cc16", "#3f6212", "#1a2e05"], y: ["#22d3ee", "#0e7490", "#083344"], c: ["#0ea5e9", "#075985", "#ffffff"] };
  var BALLON = { x: ["#7c3aed", "#4c1d95"], y: ["#155e75", "#083344"], c: ["#e11d48", "#881337"] };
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
    var leer = function(s){ return !s.x && !s.y; };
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
      ["x", "y", "c"].forEach(function(k){ var v = s[k], a = Math.abs(v), ganz = Math.floor(a + 1e-9), rest = a - ganz, neg = v < 0, nm = k === "c" ? "" : k;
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
      if(!abbr && weit){ var z = d.h.z, lab = (z.amt < 0 ? "+ " : "− ") + z.lab.replace(/^−/, ""); addBeide(i, z.k, -z.amt, lab); $("sysInfo").textContent = t("dragDone", { g: i ? "II" : "I", t: lab }); }
      else zeichne(i); };
    c.addEventListener("pointerup", function(){ ende(false); });
    c.addEventListener("pointercancel", function(){ ende(true); });
  }

  // ---------- Oberfläche ----------
  function render(){
    if(!E) return;
    ["I", "II"].forEach(function(n, i){ $("gl" + i).innerHTML = '<span class="nr">' + n + ":</span> " + glTxt(E[i]); zeichne(i); });
    // Verfahren-Knöpfe
    var v = "";
    [0, 1].forEach(function(von){ ["x", "y"].forEach(function(w){ if(aufgeloest(E[von], w) && E[1 - von].L[w] + 0 !== 0 || aufgeloest(E[von], w) && E[1 - von].R[w] !== 0) v += '<button type="button" data-eins="' + von + w + '">' + t(w === "x" ? "einsX" : "einsY", { a: von ? "II" : "I", b: von ? "I" : "II" }) + "</button>"; }); });
    ["x", "y"].forEach(function(w){ if(aufgeloest(E[0], w) && aufgeloest(E[1], w)) v += '<button type="button" data-gleich="' + w + '">' + t(w === "x" ? "gleichX" : "gleichY") + "</button>"; });
    $("verf2").innerHTML = v || '<span class="hinweis">' + t("keinVerf") + "</span>";
    $("hist").innerHTML = hist.map(function(h){ return '<div class="hStep">' + h + "</div>"; }).join("");
    $("hist").scrollTop = $("hist").scrollHeight;
    // geschafft?
    var w = geloest(), msg = $("sysOk");
    if(w.x != null && w.y != null){
      msg.innerHTML = t("geschafft", { x: zh(w.x), y: zh(w.y) }) + textAntwort(); msg.className = "an";
      var key = START_TXT ? START_TXT.join("|") : ""; if(gefeiert !== key){ gefeiert = key; if(window.vbJubel) window.vbJubel(); }
    } else if(w.x != null || w.y != null){ msg.textContent = t("tippEins", { v: w.x != null ? "x" : "y" }); msg.className = "an tipp"; }
    else { msg.className = ""; msg.textContent = ""; }
  }
  function modal(h){ $("sysModalIn").innerHTML = '<button type="button" id="sysModalX" aria-label="✕">✕</button>' + h; $("sysModal").style.display = "flex"; }
  function zeigeLoesung(){
    var L = loesung(); if(!L){ modal('<h2>' + t("loesT") + "</h2><p>" + t("keineEind") + "</p>"); return; }
    var p = L.p, q = L.q, zeile = function(l, r, o){ return "<tr><td class='l'>" + l + "</td><td>=</td><td class='r'>" + r + "</td><td class='o'>" + (o || "") + "</td></tr>"; };
    var gl = function(e){ return seiteTxt({ x: e.a, y: e.b, c: 0 }); };
    var h = "<h2>" + t("loesT") + '</h2><p class="erg">x = ' + zh(L.x) + " &nbsp; y = " + zh(L.y) + "</p><h3>" + t("wegT") + "</h3><table class='weg'>";
    var mal = function(f){ return f === 1 ? "" : "| · " + (f < 0 ? "(" + zh(f) + ")" : zh(f)); };
    h += zeile("I: " + gl(p), zh(p.c), mal(q.b)) + zeile("II: " + gl(q), zh(q.c), mal(p.b));
    var A = { a: p.a * q.b, b: p.b * q.b, c: p.c * q.b }, B = { a: q.a * p.b, b: q.b * p.b, c: q.c * p.b };
    h += zeile("I: " + gl(A), zh(A.c), "") + zeile("II: " + gl(B), zh(B.c), "I − II");
    h += zeile(seiteTxt({ x: rat(A.a - B.a), y: 0, c: 0 }), zh(rat(A.c - B.c)), "| : " + (A.a - B.a < 0 ? "(" + zh(rat(A.a - B.a)) + ")" : zh(rat(A.a - B.a)))) + zeile("x", zh(L.x), "");
    h += zeile("y", zh(L.y), "x → I") + "</table>";
    modal(h);
  }
  function zeigeProbe(){
    var L = loesung(); if(!L){ modal("<p>" + t("keineEind") + "</p>"); return; }
    var g = START || E, h = "<h2>" + t("probeT") + "</h2>";
    g.forEach(function(e, i){
      var w = function(s){ return rat(s.x * L.x + s.y * L.y + s.c); }, l = w(e.L), r = w(e.R);
      h += "<p><b>" + (i ? "II" : "I") + ":</b> " + glTxt(e) + "<br>" + t("links") + ": " + zh(l) + " · " + t("rechts") + ": " + zh(r) + " → " + (Math.abs(l - r) < 1e-9 ? "✓ " + t("stimmt") : "✗") + "</p>";
    });
    modal(h);
  }
  function zuf(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function ohne0(a, b){ var v; do { v = zuf(a, b); } while(!v); return v; }
  function term(a, b){ var s = ""; if(a) s += (a === 1 ? "" : a === -1 ? "-" : a) + "x"; if(b) s += (s && b > 0 ? "+" : "") + (b === 1 ? "" : b === -1 ? "-" : b) + "y"; return s || "0"; }
  function neueAufgabe(){
    // kleine Zahlen, damit die Waagen übersichtlich bleiben (höchstens 14 Kugeln bzw. Ballons je Seite)
    var x, y, a1, b1, a2, b2, art = zuf(0, 3), n = 0;
    do {
      x = ohne0(-4, 6); y = ohne0(-4, 6); a1 = ohne0(-3, 3); b1 = ohne0(-3, 3); a2 = ohne0(-3, 3); b2 = ohne0(-3, 3);
      if(art === 0){ b1 = 1; a2 = 1; }                // gut zum Einsetzen
      if(art === 1){ b2 = -b1; }                       // gut zum Addieren
    } while((a1 * b2 - a2 * b1 === 0 || Math.abs(a1 * x + b1 * y) > 14 || Math.abs(a2 * x + b2 * y) > 14 || Math.abs(a2 * x - y) > 14) && ++n < 500);
    var I = term(a1, b1) + "=" + (a1 * x + b1 * y), II = term(a2, b2) + "=" + (a2 * x + b2 * y);
    if(art === 2){ II = "y=" + term(a2, 0) + (a2 * x - y > 0 ? "-" : "+") + Math.abs(a2 * x - y); if(II.slice(-2) === "+0" || II.slice(-2) === "-0") II = II.slice(0, -2); }
    $("ein0").value = I.replace(/\+/g, " + ").replace(/=/, " = "); $("ein1").value = II.replace(/\+/g, " + ").replace(/=/, " = ");
    laden(I, II);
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
  var textAuf = null, taLetzte = "";
  function taT(){ return TA_T[lang] || TA_T.de; }
  function taFuell(s, p){ for(var k in p) s = s.split("{" + k + "}").join(p[k]); return s; }
  function textAufgabe(){
    var ids = Object.keys(TA_GEN).filter(function(k){ return k !== taLetzte; }), id = ids[zuf(0, ids.length - 1)], g = TA_GEN[id]();
    taLetzte = id; textAuf = { id: id, g: g };
    $("ein0").value = g.I; $("ein1").value = g.II; laden(g.I, g.II); zeigeText();
  }
  function zeigeText(){
    var box = $("sysText"); if(!box) return;
    if(!textAuf){ box.style.display = "none"; box.innerHTML = ""; return; }
    var T2 = taT(), v = T2[textAuf.id];
    box.innerHTML = '<div class="taQ">' + taFuell(v[0], textAuf.g.p) + '</div><div class="taL">' + v[1] + '</div><div class="taH">' + T2.hin + "</div>";
    box.style.display = "block";
  }
  function textAntwort(){ if(!textAuf) return ""; var T2 = taT(); return '<div class="taA">' + T2.ant + " " + taFuell(T2[textAuf.id][2], { x: textAuf.g.x, y: textAuf.g.y }) + "</div>"; }
  function texte(){
    document.title = "miStudia – " + t("titel");
    $("sysTitel").textContent = t("titel"); $("sysSub").textContent = t("sub"); $("sysIntro").textContent = t("intro");
    $("laden").textContent = t("laden"); $("sysNeu").textContent = t("neu"); $("sysTextBtn").textContent = taT().btn; zeigeText(); if(textAuf) render(); var vonG = /[?&]von=gls\b/.test(location.search); $("zurW").textContent = t(vonG ? "zurueckGls" : "zurueckW"); $("zurW").setAttribute("href", vonG ? "/gleichungssysteme/" + (window.MS_URL_LANG ? "?lang=" + window.MS_URL_LANG : "") : "/waage/");
    $("verbT").textContent = t("verbinden"); $("verf2T").textContent = t("verfahren2"); $("histT").textContent = t("hist");
    $("sysUndo").textContent = t("undo"); $("sysReset").textContent = t("reset"); $("sysLoes").textContent = t("loes"); $("sysProbe").textContent = t("probe");
    document.querySelectorAll("[data-k='ordnen']").forEach(function(b){ b.textContent = t("ordnen"); });
    document.querySelectorAll(".cmdIn").forEach(function(c){ c.placeholder = t("cmd"); });
    $("sysNacht").title = t("nacht"); $("sysNacht").setAttribute("aria-label", t("nacht"));
    document.querySelectorAll("[data-kombi]").forEach(function(b){ var d = b.dataset.kombi.split(","), z = +d[0], vz = +d[1]; b.textContent = (z ? "II" : "I") + (vz > 0 ? " + " : " − ") + (z ? "I" : "II") + " → " + (z ? "II" : "I"); });
    // 09.12.2026: auch zurück auf ltr (vorher blieb nach Arabisch → Deutsch alles rechtsbündig)
    document.querySelectorAll("#sysIntro,#sysSub,.hinweis,#sysText").forEach(function(e){ e.dir = lang === "ar" ? "rtl" : "ltr"; });
    render();
  }
  function start(){
    CV = [$("cv0"), $("cv1")]; ziehenEinbauen(0); ziehenEinbauen(1);
    document.querySelectorAll(".waage1").forEach(function(box){
      var i = +box.dataset.i;
      box.addEventListener("click", function(e){
        var b = e.target.closest("button"); if(!b) return;
        var k = b.dataset.k;
        if(k === "ordnen") ordnen(i); else if(k === "tausch") tausch(i); else if(k === "ok") { var c = box.querySelector(".cmdIn"); befehl(i, c.value); c.value = ""; }
        else if(k) befehl(i, k);
      });
      box.querySelector(".cmdIn").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); befehl(i, this.value); this.value = ""; } });
    });
    document.querySelector(".kombi").addEventListener("click", function(e){ var b = e.target.closest("[data-kombi]"); if(!b) return; var d = b.dataset.kombi.split(","); kombi(+d[0], +d[1]); });
    $("verf2").addEventListener("click", function(e){ var b = e.target.closest("button"); if(!b) return; if(b.dataset.eins) einsetzen(+b.dataset.eins[0], b.dataset.eins[1]); if(b.dataset.gleich) gleichsetzen(b.dataset.gleich); });
    $("laden").addEventListener("click", function(){ textAuf = null; zeigeText(); laden($("ein0").value, $("ein1").value); });
    $("sysTextBtn").addEventListener("click", textAufgabe);
    ["ein0", "ein1"].forEach(function(id){ $(id).addEventListener("keydown", function(e){ if(e.key === "Enter") laden($("ein0").value, $("ein1").value); }); });
    $("sysNeu").addEventListener("click", function(){ textAuf = null; zeigeText(); neueAufgabe(); });
    $("sysUndo").addEventListener("click", zurueck);
    $("sysReset").addEventListener("click", function(){ if(START_TXT) laden(START_TXT[0], START_TXT[1]); });
    $("sysLoes").addEventListener("click", zeigeLoesung);
    $("sysProbe").addEventListener("click", zeigeProbe);
    $("sysModal").addEventListener("click", function(e){ if(e.target === this || e.target.id === "sysModalX") this.style.display = "none"; });
    $("sysNacht").addEventListener("click", function(){ var an = !document.body.classList.contains("night"); document.body.classList.toggle("night", an); try { localStorage.setItem("msWaageNacht", an ? "1" : "0"); } catch(x){} render(); });
    try { if(localStorage.getItem("msWaageNacht") === "1") document.body.classList.add("night"); } catch(x){}
    var P = new URLSearchParams(location.search);
    if(P.get("I") && P.get("II")){ $("ein0").value = P.get("I"); $("ein1").value = P.get("II"); laden(P.get("I"), P.get("II")); } else neueAufgabe();
    texte();
  }
  window.MS_LANG = { apply: function(l){ if(T[l]){ lang = l; texte(); } } };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
