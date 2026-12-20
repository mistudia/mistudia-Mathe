// signifikanz/karte.js – 20.12.2026: Signifikanztest in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Rechtsseitig, kleine n · 2 Links- und rechtsseitig · 3 Zweiseitig & Fehler 2. Art
// Arten:  Testart · Ablehnungsbereich · Entscheidung · Fehler 1. Art · Fehler 2. Art · Fehler benennen
(function(){
  "use strict";
  var P = {
    de: { st: ["Rechtsseitig, kleine n", "Links- und rechtsseitig", "Zweiseitig & Fehler 2. Art"], a: ["Testart", "Ablehnungsbereich", "Entscheidung", "Fehler 1. Art", "Fehler 2. Art", "Fehler benennen"], runden3: "Runde auf drei Nachkommastellen.",
      t_rechts: "Ein Hersteller sagt: Höchstens {p} % der Teile sind defekt. Ein Kunde vermutet, dass es mehr sind.", t_links: "Ein Anbieter sagt: Mindestens {p} % der Kunden sind zufrieden. Eine Zeitschrift vermutet, dass es weniger sind.", t_zwei: "Eine Münze soll fair sein (p = 0,5). Jemand vermutet, dass sie es nicht ist.",
      q_art: "Welcher Test passt?", rechts: "rechtsseitig", links: "linksseitig", zwei: "zweiseitig",
      vor: "H₀: p {r} {p0}, n = {n}, Signifikanzniveau α = {a}.", q_ab_r: "Ab welchem k wird H₀ abgelehnt? (Ablehnungsbereich {k; …; n})", q_ab_l: "Bis zu welchem k wird H₀ abgelehnt? (Ablehnungsbereich {0; …; k})", q_ab_z: "Bis zu welchem k reicht der linke Ablehnungsbereich? (α/2 je Seite)",
      q_ent: "Der Ablehnungsbereich ist {b}. Beobachtet wurden {x} Treffer. Wird H₀ abgelehnt?", ja: "Ja, H₀ ablehnen", nein: "Nein, H₀ beibehalten",
      q_f1: "Der Ablehnungsbereich ist {b}. Wie groß ist die Wahrscheinlichkeit für einen Fehler 1. Art?", q_f2: "Der Ablehnungsbereich ist {b}. In Wahrheit ist p = {p1}. Wie groß ist die Wahrscheinlichkeit für einen Fehler 2. Art?",
      q_fn: "Welcher Fehler liegt vor?", f1: "Fehler 1. Art", f2: "Fehler 2. Art", kein: "kein Fehler",
      s1: "H₀ ist wahr, wird aber abgelehnt.", s2: "H₀ ist falsch, wird aber beibehalten.", s3: "H₀ ist falsch und wird abgelehnt.", m1: "Die Münze ist fair, aber der Test erklärt sie für unfair.", m2: "Die Münze ist unfair, aber der Test bemerkt es nicht.", m3: "Die Münze ist fair und der Test behält H₀ bei.",
      d1: "Es sind wirklich höchstens {p} % defekt, aber der Kunde reklamiert nach dem Test.", d2: "Es sind mehr als {p} % defekt, aber der Test fällt unauffällig aus.",
      liegt: "liegt im Ablehnungsbereich", liegtNicht: "liegt nicht im Ablehnungsbereich",
      h_art: "Vermutung „mehr“ → rechtsseitig, „weniger“ → linksseitig, „anders“ → zweiseitig.", h_ab: "Rechtsseitig: kleinstes k mit P(X ≥ k) ≤ α. Linksseitig: größtes k mit P(X ≤ k) ≤ α.", h_ent: "Liegt die Trefferzahl im Ablehnungsbereich, wird H₀ abgelehnt.", h_f1: "Fehler 1. Art: P(X im Ablehnungsbereich), berechnet mit p₀.", h_f2: "Fehler 2. Art: P(X nicht im Ablehnungsbereich), berechnet mit dem wahren p.", h_fn: "1. Art: H₀ wahr, aber abgelehnt. 2. Art: H₀ falsch, aber beibehalten." },
    en: { st: ["Right-tailed, small n", "Left- and right-tailed", "Two-tailed & type II error"], a: ["Type of test", "Rejection region", "Decision", "Type I error", "Type II error", "Naming the error"], runden3: "Round to three decimal places.",
      t_rechts: "A manufacturer says at most {p} % of the parts are faulty. A customer suspects there are more.", t_links: "A provider says at least {p} % of the customers are satisfied. A magazine suspects there are fewer.", t_zwei: "A coin is supposed to be fair (p = 0.5). Someone suspects it is not.",
      q_art: "Which test fits?", rechts: "right-tailed", links: "left-tailed", zwei: "two-tailed",
      vor: "H₀: p {r} {p0}, n = {n}, significance level α = {a}.", q_ab_r: "From which k is H₀ rejected? (rejection region {k; …; n})", q_ab_l: "Up to which k is H₀ rejected? (rejection region {0; …; k})", q_ab_z: "Up to which k does the left rejection region go? (α/2 on each side)",
      q_ent: "The rejection region is {b}. {x} successes were observed. Is H₀ rejected?", ja: "Yes, reject H₀", nein: "No, keep H₀",
      q_f1: "The rejection region is {b}. What is the probability of a type I error?", q_f2: "The rejection region is {b}. In reality p = {p1}. What is the probability of a type II error?",
      q_fn: "Which error is this?", f1: "type I error", f2: "type II error", kein: "no error",
      s1: "H₀ is true but is rejected.", s2: "H₀ is false but is kept.", s3: "H₀ is false and is rejected.", m1: "The coin is fair, but the test declares it unfair.", m2: "The coin is unfair, but the test does not notice.", m3: "The coin is fair and the test keeps H₀.",
      d1: "At most {p} % really are faulty, but the customer complains after the test.", d2: "More than {p} % are faulty, but the test result is unremarkable.",
      liegt: "lies in the rejection region", liegtNicht: "does not lie in the rejection region",
      h_art: "Suspicion “more” → right-tailed, “less” → left-tailed, “different” → two-tailed.", h_ab: "Right-tailed: smallest k with P(X ≥ k) ≤ α. Left-tailed: largest k with P(X ≤ k) ≤ α.", h_ent: "If the number of successes lies in the rejection region, H₀ is rejected.", h_f1: "Type I error: P(X in the rejection region), calculated with p₀.", h_f2: "Type II error: P(X not in the rejection region), calculated with the true p.", h_fn: "Type I: H₀ true but rejected. Type II: H₀ false but kept." },
    es: { st: ["Unilateral derecho, n pequeño", "Unilateral izquierdo y derecho", "Bilateral y error de tipo II"], a: ["Tipo de contraste", "Región de rechazo", "Decisión", "Error de tipo I", "Error de tipo II", "Nombrar el error"], runden3: "Redondea a tres cifras decimales.",
      t_rechts: "Un fabricante dice que como máximo el {p} % de las piezas son defectuosas. Un cliente sospecha que son más.", t_links: "Una empresa dice que al menos el {p} % de los clientes están satisfechos. Una revista sospecha que son menos.", t_zwei: "Una moneda debería ser equilibrada (p = 0,5). Alguien sospecha que no lo es.",
      q_art: "¿Qué contraste corresponde?", rechts: "unilateral derecho", links: "unilateral izquierdo", zwei: "bilateral",
      vor: "H₀: p {r} {p0}, n = {n}, nivel de significación α = {a}.", q_ab_r: "¿A partir de qué k se rechaza H₀? (región de rechazo {k; …; n})", q_ab_l: "¿Hasta qué k se rechaza H₀? (región de rechazo {0; …; k})", q_ab_z: "¿Hasta qué k llega la región de rechazo izquierda? (α/2 por lado)",
      q_ent: "La región de rechazo es {b}. Se observaron {x} éxitos. ¿Se rechaza H₀?", ja: "Sí, rechazar H₀", nein: "No, mantener H₀",
      q_f1: "La región de rechazo es {b}. ¿Cuál es la probabilidad de un error de tipo I?", q_f2: "La región de rechazo es {b}. En realidad p = {p1}. ¿Cuál es la probabilidad de un error de tipo II?",
      q_fn: "¿Qué error se comete?", f1: "error de tipo I", f2: "error de tipo II", kein: "ningún error",
      s1: "H₀ es verdadera, pero se rechaza.", s2: "H₀ es falsa, pero se mantiene.", s3: "H₀ es falsa y se rechaza.", m1: "La moneda es equilibrada, pero el contraste la declara trucada.", m2: "La moneda está trucada, pero el contraste no lo detecta.", m3: "La moneda es equilibrada y se mantiene H₀.",
      d1: "Realmente como máximo el {p} % es defectuoso, pero el cliente reclama tras el contraste.", d2: "Más del {p} % es defectuoso, pero el contraste no lo detecta.",
      liegt: "está en la región de rechazo", liegtNicht: "no está en la región de rechazo",
      h_art: "Sospecha «más» → derecho, «menos» → izquierdo, «distinto» → bilateral.", h_ab: "Derecho: menor k con P(X ≥ k) ≤ α. Izquierdo: mayor k con P(X ≤ k) ≤ α.", h_ent: "Si el número de éxitos está en la región de rechazo, se rechaza H₀.", h_f1: "Error de tipo I: P(X en la región de rechazo) calculada con p₀.", h_f2: "Error de tipo II: P(X fuera de la región de rechazo) calculada con el p real.", h_fn: "Tipo I: H₀ verdadera pero rechazada. Tipo II: H₀ falsa pero mantenida." },
    zh: { st: ["右侧检验，n 较小", "左侧与右侧检验", "双侧检验与第二类错误"], a: ["检验类型", "拒绝域", "做出判断", "第一类错误", "第二类错误", "判断错误类型"], runden3: "保留三位小数。",
      t_rechts: "厂家说：至多 {p}% 的零件有缺陷。一位顾客怀疑更多。", t_links: "某公司说：至少 {p}% 的顾客满意。一家杂志怀疑更少。", t_zwei: "一枚硬币应当是均匀的（p = 0.5）。有人怀疑它不均匀。",
      q_art: "应该用哪种检验？", rechts: "右侧检验", links: "左侧检验", zwei: "双侧检验",
      vor: "H₀：p {r} {p0}，n = {n}，显著性水平 α = {a}。", q_ab_r: "k 从多少开始拒绝 H₀？（拒绝域 {k; …; n}）", q_ab_l: "k 到多少为止拒绝 H₀？（拒绝域 {0; …; k}）", q_ab_z: "左侧拒绝域到 k 为多少为止？（每侧 α/2）",
      q_ent: "拒绝域为 {b}。观察到 {x} 次成功。拒绝 H₀ 吗？", ja: "是，拒绝 H₀", nein: "否，保留 H₀",
      q_f1: "拒绝域为 {b}。犯第一类错误的概率是多少？", q_f2: "拒绝域为 {b}。实际上 p = {p1}。犯第二类错误的概率是多少？",
      q_fn: "这是哪种错误？", f1: "第一类错误", f2: "第二类错误", kein: "没有错误",
      s1: "H₀ 为真，却被拒绝。", s2: "H₀ 为假，却被保留。", s3: "H₀ 为假，并被拒绝。", m1: "硬币是均匀的，但检验认为它不均匀。", m2: "硬币不均匀，但检验没有发现。", m3: "硬币是均匀的，检验保留了 H₀。",
      d1: "实际上至多 {p}% 有缺陷，但顾客在检验后投诉了。", d2: "有缺陷的超过 {p}%，但检验结果没有异常。",
      liegt: "在拒绝域内", liegtNicht: "不在拒绝域内",
      h_art: "怀疑“更多”→ 右侧，“更少”→ 左侧，“不同”→ 双侧。", h_ab: "右侧：使 P(X ≥ k) ≤ α 的最小 k。左侧：使 P(X ≤ k) ≤ α 的最大 k。", h_ent: "成功次数落在拒绝域内就拒绝 H₀。", h_f1: "第一类错误：用 p₀ 计算 P(X 在拒绝域内)。", h_f2: "第二类错误：用真实的 p 计算 P(X 不在拒绝域内)。", h_fn: "第一类：H₀ 真却被拒绝。第二类：H₀ 假却被保留。" },
    fr: { st: ["Unilatéral à droite, petit n", "Unilatéral à gauche et à droite", "Bilatéral et erreur de 2ᵉ espèce"], a: ["Type de test", "Zone de rejet", "Décision", "Erreur de 1ʳᵉ espèce", "Erreur de 2ᵉ espèce", "Nommer l’erreur"], runden3: "Arrondis au millième.",
      t_rechts: "Un fabricant affirme qu’au plus {p} % des pièces sont défectueuses. Un client pense qu’il y en a plus.", t_links: "Une entreprise affirme qu’au moins {p} % des clients sont satisfaits. Un magazine pense qu’il y en a moins.", t_zwei: "Une pièce est censée être équilibrée (p = 0,5). Quelqu’un pense qu’elle ne l’est pas.",
      q_art: "Quel test convient ?", rechts: "unilatéral à droite", links: "unilatéral à gauche", zwei: "bilatéral",
      vor: "H₀ : p {r} {p0}, n = {n}, seuil α = {a}.", q_ab_r: "À partir de quel k rejette-t-on H₀ ? (zone de rejet {k ; … ; n})", q_ab_l: "Jusqu’à quel k rejette-t-on H₀ ? (zone de rejet {0 ; … ; k})", q_ab_z: "Jusqu’à quel k va la zone de rejet de gauche ? (α/2 de chaque côté)",
      q_ent: "La zone de rejet est {b}. On a observé {x} succès. Rejette-t-on H₀ ?", ja: "Oui, rejeter H₀", nein: "Non, garder H₀",
      q_f1: "La zone de rejet est {b}. Quelle est la probabilité d’une erreur de 1ʳᵉ espèce ?", q_f2: "La zone de rejet est {b}. En réalité p = {p1}. Quelle est la probabilité d’une erreur de 2ᵉ espèce ?",
      q_fn: "De quelle erreur s’agit-il ?", f1: "erreur de 1ʳᵉ espèce", f2: "erreur de 2ᵉ espèce", kein: "aucune erreur",
      s1: "H₀ est vraie mais elle est rejetée.", s2: "H₀ est fausse mais elle est conservée.", s3: "H₀ est fausse et elle est rejetée.", m1: "La pièce est équilibrée, mais le test la déclare truquée.", m2: "La pièce est truquée, mais le test ne le remarque pas.", m3: "La pièce est équilibrée et le test garde H₀.",
      d1: "Au plus {p} % sont vraiment défectueuses, mais le client réclame après le test.", d2: "Plus de {p} % sont défectueuses, mais le test ne le montre pas.",
      liegt: "est dans la zone de rejet", liegtNicht: "n’est pas dans la zone de rejet",
      h_art: "Soupçon « plus » → à droite, « moins » → à gauche, « différent » → bilatéral.", h_ab: "À droite : plus petit k avec P(X ≥ k) ≤ α. À gauche : plus grand k avec P(X ≤ k) ≤ α.", h_ent: "Si le nombre de succès est dans la zone de rejet, on rejette H₀.", h_f1: "Erreur de 1ʳᵉ espèce : P(X dans la zone de rejet) calculée avec p₀.", h_f2: "Erreur de 2ᵉ espèce : P(X hors de la zone de rejet) calculée avec le vrai p.", h_fn: "1ʳᵉ espèce : H₀ vraie mais rejetée. 2ᵉ espèce : H₀ fausse mais conservée." },
    ru: { st: ["Правосторонний, малые n", "Лево- и правосторонний", "Двусторонний и ошибка II рода"], a: ["Вид критерия", "Критическая область", "Решение", "Ошибка I рода", "Ошибка II рода", "Назови ошибку"], runden3: "Округли до тысячных.",
      t_rechts: "Производитель утверждает: бракованных деталей не более {p} %. Покупатель подозревает, что больше.", t_links: "Фирма утверждает: довольны не менее {p} % клиентов. Журнал подозревает, что меньше.", t_zwei: "Монета должна быть честной (p = 0,5). Кто-то подозревает, что нет.",
      q_art: "Какой критерий подходит?", rechts: "правосторонний", links: "левосторонний", zwei: "двусторонний",
      vor: "H₀: p {r} {p0}, n = {n}, уровень значимости α = {a}.", q_ab_r: "Начиная с какого k отвергают H₀? (критическая область {k; …; n})", q_ab_l: "До какого k отвергают H₀? (критическая область {0; …; k})", q_ab_z: "До какого k идёт левая критическая область? (α/2 с каждой стороны)",
      q_ent: "Критическая область {b}. Наблюдалось {x} успехов. Отвергается ли H₀?", ja: "Да, отвергнуть H₀", nein: "Нет, сохранить H₀",
      q_f1: "Критическая область {b}. Какова вероятность ошибки I рода?", q_f2: "Критическая область {b}. На самом деле p = {p1}. Какова вероятность ошибки II рода?",
      q_fn: "Какая это ошибка?", f1: "ошибка I рода", f2: "ошибка II рода", kein: "ошибки нет",
      s1: "H₀ верна, но её отвергают.", s2: "H₀ неверна, но её сохраняют.", s3: "H₀ неверна и её отвергают.", m1: "Монета честная, но тест признаёт её нечестной.", m2: "Монета нечестная, но тест этого не замечает.", m3: "Монета честная, и тест сохраняет H₀.",
      d1: "Брака на самом деле не более {p} %, но покупатель после теста жалуется.", d2: "Брака больше {p} %, но тест этого не показывает.",
      liegt: "лежит в критической области", liegtNicht: "не лежит в критической области",
      h_art: "Подозрение «больше» → правосторонний, «меньше» → левосторонний, «иначе» → двусторонний.", h_ab: "Правосторонний: наименьшее k с P(X ≥ k) ≤ α. Левосторонний: наибольшее k с P(X ≤ k) ≤ α.", h_ent: "Если число успехов в критической области, H₀ отвергают.", h_f1: "Ошибка I рода: P(X в критической области) при p₀.", h_f2: "Ошибка II рода: P(X вне критической области) при истинном p.", h_fn: "I рода: H₀ верна, но отвергнута. II рода: H₀ неверна, но сохранена." },
    ar: { st: ["أحادي يمين، n صغيرة", "أحادي يسار ويمين", "ثنائي الطرف والخطأ من النوع الثاني"], a: ["نوع الاختبار", "منطقة الرفض", "القرار", "خطأ من النوع الأول", "خطأ من النوع الثاني", "تسمية الخطأ"], runden3: "قرّب لثلاث منازل عشرية.",
      t_rechts: "يقول مصنع: على الأكثر {p} % من القطع معيبة. يشك زبون أن النسبة أكبر.", t_links: "تقول شركة: على الأقل {p} % من الزبائن راضون. تشك مجلة أن النسبة أقل.", t_zwei: "يُفترض أن تكون قطعة نقدية عادلة (p = 0.5). يشك شخص في ذلك.",
      q_art: "أي اختبار مناسب؟", rechts: "أحادي الطرف يمينًا", links: "أحادي الطرف يسارًا", zwei: "ثنائي الطرف",
      vor: "H₀: p {r} {p0}، n = {n}، مستوى الدلالة α = {a}.", q_ab_r: "ابتداءً من أي k تُرفض H₀؟ (منطقة الرفض {k; …; n})", q_ab_l: "حتى أي k تُرفض H₀؟ (منطقة الرفض {0; …; k})", q_ab_z: "إلى أي k تمتد منطقة الرفض اليسرى؟ (α/2 لكل جهة)",
      q_ent: "منطقة الرفض {b}. لوحظ {x} نجاحًا. هل تُرفض H₀؟", ja: "نعم، ارفض H₀", nein: "لا، احتفظ بـ H₀",
      q_f1: "منطقة الرفض {b}. ما احتمال الخطأ من النوع الأول؟", q_f2: "منطقة الرفض {b}. في الحقيقة p = {p1}. ما احتمال الخطأ من النوع الثاني؟",
      q_fn: "أي خطأ هذا؟", f1: "خطأ من النوع الأول", f2: "خطأ من النوع الثاني", kein: "لا خطأ",
      s1: "H₀ صحيحة لكنها تُرفض.", s2: "H₀ خاطئة لكن يُحتفظ بها.", s3: "H₀ خاطئة وتُرفض.", m1: "القطعة عادلة لكن الاختبار يعلنها غير عادلة.", m2: "القطعة غير عادلة لكن الاختبار لا يلاحظ ذلك.", m3: "القطعة عادلة والاختبار يحتفظ بـ H₀.",
      d1: "المعيب فعلًا على الأكثر {p} % لكن الزبون يشتكي بعد الاختبار.", d2: "المعيب أكثر من {p} % لكن نتيجة الاختبار عادية.",
      liegt: "يقع في منطقة الرفض", liegtNicht: "لا يقع في منطقة الرفض",
      h_art: "شك «أكثر» → يمين، «أقل» → يسار، «مختلف» → ثنائي.", h_ab: "يمين: أصغر k بحيث P(X ≥ k) ≤ α. يسار: أكبر k بحيث P(X ≤ k) ≤ α.", h_ent: "إذا وقع عدد النجاحات في منطقة الرفض تُرفض H₀.", h_f1: "النوع الأول: P(X في منطقة الرفض) محسوبًا بـ p₀.", h_f2: "النوع الثاني: P(X خارج منطقة الرفض) محسوبًا بـ p الحقيقي.", h_fn: "الأول: H₀ صحيحة لكنها رُفضت. الثاني: H₀ خاطئة لكنها أُبقيت." },
    ja: { st: ["右側検定、小さい n", "左側・右側検定", "両側検定と第2種の誤り"], a: ["検定の種類", "棄却域", "判定", "第1種の誤り", "第2種の誤り", "誤りの種類"], runden3: "小数第3位まで求めよう。",
      t_rechts: "メーカーは「不良品は多くても {p} %」と言う。客はもっと多いと疑っている。", t_links: "会社は「満足している客は少なくとも {p} %」と言う。雑誌はもっと少ないと疑っている。", t_zwei: "コインは公平（p = 0.5）なはず。だれかが公平でないと疑っている。",
      q_art: "どの検定が合う？", rechts: "右側検定", links: "左側検定", zwei: "両側検定",
      vor: "H₀：p {r} {p0}、n = {n}、有意水準 α = {a}。", q_ab_r: "k がいくつ以上で H₀ を棄却する？（棄却域 {k; …; n}）", q_ab_l: "k がいくつ以下で H₀ を棄却する？（棄却域 {0; …; k}）", q_ab_z: "左側の棄却域は k がいくつまで？（片側 α/2）",
      q_ent: "棄却域は {b}。成功は {x} 回だった。H₀ を棄却する？", ja: "はい、H₀ を棄却", nein: "いいえ、H₀ を棄却しない",
      q_f1: "棄却域は {b}。第1種の誤りの確率は？", q_f2: "棄却域は {b}。本当は p = {p1}。第2種の誤りの確率は？",
      q_fn: "どの誤り？", f1: "第1種の誤り", f2: "第2種の誤り", kein: "誤りなし",
      s1: "H₀ は正しいのに棄却される。", s2: "H₀ はまちがっているのに棄却されない。", s3: "H₀ はまちがっていて棄却される。", m1: "コインは公平なのに、検定は不公平と判断する。", m2: "コインは不公平なのに、検定は気づかない。", m3: "コインは公平で、検定は H₀ を棄却しない。",
      d1: "不良品は本当に多くても {p} % なのに、客は検定のあと苦情を言う。", d2: "不良品は {p} % より多いのに、検定では目立たない。",
      liegt: "棄却域に入る", liegtNicht: "棄却域に入らない",
      h_art: "「多い」と疑う→右側、「少ない」→左側、「ちがう」→両側。", h_ab: "右側：P(X ≥ k) ≤ α となる最小の k。左側：P(X ≤ k) ≤ α となる最大の k。", h_ent: "成功の回数が棄却域に入れば H₀ を棄却。", h_f1: "第1種の誤り：p₀ で計算した P(X が棄却域に入る)。", h_f2: "第2種の誤り：本当の p で計算した P(X が棄却域に入らない)。", h_fn: "第1種：H₀ が正しいのに棄却。第2種：H₀ がまちがっているのに棄却しない。" },
    pt: { st: ["Unilateral à direita, n pequeno", "Unilateral à esquerda e à direita", "Bilateral e erro tipo II"], a: ["Tipo de teste", "Região de rejeição", "Decisão", "Erro tipo I", "Erro tipo II", "Nomear o erro"], runden3: "Arredonde para três casas decimais.",
      t_rechts: "Um fabricante diz que no máximo {p} % das peças são defeituosas. Um cliente suspeita que são mais.", t_links: "Uma empresa diz que pelo menos {p} % dos clientes estão satisfeitos. Uma revista suspeita que são menos.", t_zwei: "Uma moeda deveria ser honesta (p = 0,5). Alguém suspeita que não é.",
      q_art: "Qual teste é adequado?", rechts: "unilateral à direita", links: "unilateral à esquerda", zwei: "bilateral",
      vor: "H₀: p {r} {p0}, n = {n}, nível de significância α = {a}.", q_ab_r: "A partir de qual k H₀ é rejeitada? (região de rejeição {k; …; n})", q_ab_l: "Até qual k H₀ é rejeitada? (região de rejeição {0; …; k})", q_ab_z: "Até qual k vai a região de rejeição esquerda? (α/2 de cada lado)",
      q_ent: "A região de rejeição é {b}. Foram observados {x} sucessos. H₀ é rejeitada?", ja: "Sim, rejeitar H₀", nein: "Não, manter H₀",
      q_f1: "A região de rejeição é {b}. Qual é a probabilidade de um erro tipo I?", q_f2: "A região de rejeição é {b}. Na verdade p = {p1}. Qual é a probabilidade de um erro tipo II?",
      q_fn: "Que erro é esse?", f1: "erro tipo I", f2: "erro tipo II", kein: "nenhum erro",
      s1: "H₀ é verdadeira, mas é rejeitada.", s2: "H₀ é falsa, mas é mantida.", s3: "H₀ é falsa e é rejeitada.", m1: "A moeda é honesta, mas o teste a declara viciada.", m2: "A moeda é viciada, mas o teste não percebe.", m3: "A moeda é honesta e o teste mantém H₀.",
      d1: "Realmente no máximo {p} % são defeituosas, mas o cliente reclama após o teste.", d2: "Mais de {p} % são defeituosas, mas o teste não mostra nada.",
      liegt: "está na região de rejeição", liegtNicht: "não está na região de rejeição",
      h_art: "Suspeita «mais» → direita, «menos» → esquerda, «diferente» → bilateral.", h_ab: "Direita: menor k com P(X ≥ k) ≤ α. Esquerda: maior k com P(X ≤ k) ≤ α.", h_ent: "Se o número de sucessos está na região de rejeição, H₀ é rejeitada.", h_f1: "Erro tipo I: P(X na região de rejeição) calculada com p₀.", h_f2: "Erro tipo II: P(X fora da região de rejeição) calculada com o p real.", h_fn: "Tipo I: H₀ verdadeira, mas rejeitada. Tipo II: H₀ falsa, mas mantida." },
    it: { st: ["Unilaterale destro, n piccolo", "Unilaterale sinistro e destro", "Bilaterale ed errore di II tipo"], a: ["Tipo di test", "Regione di rifiuto", "Decisione", "Errore di I tipo", "Errore di II tipo", "Riconoscere l’errore"], runden3: "Arrotonda a tre decimali.",
      t_rechts: "Un produttore afferma che al massimo il {p} % dei pezzi è difettoso. Un cliente sospetta che siano di più.", t_links: "Un’azienda afferma che almeno il {p} % dei clienti è soddisfatto. Una rivista sospetta che siano di meno.", t_zwei: "Una moneta dovrebbe essere equa (p = 0,5). Qualcuno sospetta che non lo sia.",
      q_art: "Quale test è adatto?", rechts: "unilaterale destro", links: "unilaterale sinistro", zwei: "bilaterale",
      vor: "H₀: p {r} {p0}, n = {n}, livello di significatività α = {a}.", q_ab_r: "Da quale k si rifiuta H₀? (regione di rifiuto {k; …; n})", q_ab_l: "Fino a quale k si rifiuta H₀? (regione di rifiuto {0; …; k})", q_ab_z: "Fino a quale k arriva la regione di rifiuto sinistra? (α/2 per lato)",
      q_ent: "La regione di rifiuto è {b}. Si sono osservati {x} successi. Si rifiuta H₀?", ja: "Sì, rifiutare H₀", nein: "No, mantenere H₀",
      q_f1: "La regione di rifiuto è {b}. Qual è la probabilità di un errore di I tipo?", q_f2: "La regione di rifiuto è {b}. In realtà p = {p1}. Qual è la probabilità di un errore di II tipo?",
      q_fn: "Di quale errore si tratta?", f1: "errore di I tipo", f2: "errore di II tipo", kein: "nessun errore",
      s1: "H₀ è vera ma viene rifiutata.", s2: "H₀ è falsa ma viene mantenuta.", s3: "H₀ è falsa e viene rifiutata.", m1: "La moneta è equa, ma il test la dichiara truccata.", m2: "La moneta è truccata, ma il test non se ne accorge.", m3: "La moneta è equa e il test mantiene H₀.",
      d1: "I difettosi sono davvero al massimo il {p} %, ma il cliente reclama dopo il test.", d2: "I difettosi sono più del {p} %, ma il test non lo rileva.",
      liegt: "è nella regione di rifiuto", liegtNicht: "non è nella regione di rifiuto",
      h_art: "Sospetto «di più» → destro, «di meno» → sinistro, «diverso» → bilaterale.", h_ab: "Destro: il più piccolo k con P(X ≥ k) ≤ α. Sinistro: il più grande k con P(X ≤ k) ≤ α.", h_ent: "Se il numero di successi è nella regione di rifiuto, si rifiuta H₀.", h_f1: "Errore di I tipo: P(X nella regione di rifiuto) calcolata con p₀.", h_f2: "Errore di II tipo: P(X fuori dalla regione di rifiuto) calcolata con il p vero.", h_fn: "I tipo: H₀ vera ma rifiutata. II tipo: H₀ falsa ma mantenuta." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function r(x, n){ var f = Math.pow(10, n); return Math.round(x * f) / f; }
  function z(x, l){ return K.zahl(r(x, 6), l); }
  function C(n, k){ var c = 1; for(var i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; }
  function B(n, p, k){ return C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); }
  function F(n, p, k){ var s = 0; for(var i = 0; i <= k; i++) s += B(n, p, i); return Math.min(1, s); }   // P(X ≤ k)
  function rechtsK(n, p, a){ for(var k = 0; k <= n + 1; k++) if(1 - F(n, p, k - 1) <= a + 1e-12) return k; return n + 1; }
  function linksK(n, p, a){ for(var k = n; k >= -1; k--) if(F(n, p, k) <= a + 1e-12) return k; return -1; }
  // ein Test mit sinnvollem Ablehnungsbereich
  function test(st, seite){
    for(var t = 0; t < 50; t++){
      var n = st === 1 ? rnd(10, 20) : rnd(20, 60), p0 = wahl(st === 1 ? [0.1, 0.2, 0.3, 0.5] : [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), a = wahl([0.05, 0.1, 0.01]); if(st === 1) a = wahl([0.05, 0.1]);
      var T0 = { n: n, p0: p0, a: a, seite: seite };
      if(seite === "rechts"){ T0.k = rechtsK(n, p0, a); if(T0.k > n || T0.k <= n * p0) continue; T0.f1 = 1 - F(n, p0, T0.k - 1); }
      else if(seite === "links"){ T0.k = linksK(n, p0, a); if(T0.k < 1 || T0.k >= n * p0) continue; T0.f1 = F(n, p0, T0.k); }
      else { T0.p0 = 0.5; T0.kl = linksK(n, 0.5, a / 2); T0.kr = rechtsK(n, 0.5, a / 2); if(T0.kl < 0 || T0.kr > n) continue; T0.k = T0.kl; T0.f1 = F(n, 0.5, T0.kl) + 1 - F(n, 0.5, T0.kr - 1); }
      return T0;
    }
    return { n: 20, p0: 0.5, a: 0.05, seite: "rechts", k: 15, f1: 1 - F(20, 0.5, 14) };
  }
  function seiteVon(st){ return st === 1 ? "rechts" : st === 2 ? wahl(["rechts", "links"]) : wahl(["zwei", "rechts", "links"]); }
  function bereich(T0){ return T0.seite === "rechts" ? "{" + T0.k + "; …; " + T0.n + "}" : T0.seite === "links" ? "{0; …; " + T0.k + "}" : "{0; …; " + T0.kl + "} ∪ {" + T0.kr + "; …; " + T0.n + "}"; }
  function gen(st, art){
    var A = { ein: "zahl" }, s = seiteVon(st);
    switch(art){
      case "art": { var arten = st === 1 ? ["rechts", "links"] : ["rechts", "links", "zwei"]; A.typ = wahl(arten); A.p = wahl([5, 10, 20, 80, 90]); A.ein = "wahl"; A.optT = ["rechts", "links", "zwei"]; A.lsg = String(A.optT.indexOf(A.typ)); return A; }
      case "ab": A.T = test(st, s); A.lsg = A.T.k; return A;
      case "ent": A.T = test(st, s); var x; var inB = Math.random() < 0.5; if(A.T.seite === "rechts") x = inB ? rnd(A.T.k, Math.min(A.T.n, A.T.k + 3)) : rnd(Math.max(0, A.T.k - 4), A.T.k - 1); else if(A.T.seite === "links") x = inB ? rnd(Math.max(0, A.T.k - 3), A.T.k) : rnd(A.T.k + 1, A.T.k + 4); else x = inB ? (Math.random() < 0.5 ? rnd(Math.max(0, A.T.kl - 2), A.T.kl) : rnd(A.T.kr, Math.min(A.T.n, A.T.kr + 2))) : rnd(A.T.kl + 1, A.T.kr - 1);
        A.x = x; var drin = A.T.seite === "rechts" ? x >= A.T.k : A.T.seite === "links" ? x <= A.T.k : (x <= A.T.kl || x >= A.T.kr); A.drin = drin; A.ein = "wahl"; A.optT = ["ja", "nein"]; A.lsg = drin ? "0" : "1"; return A;
      case "f1": A.T = test(st, s); A.wert = A.T.f1; A.lsg = r(A.wert, 3); A.tol = 0.0006; A.stellen = 3; A.rund = 3; return A;
      case "f2": { var T0 = test(st, s === "zwei" ? "rechts" : s); A.T = T0; var p1 = T0.seite === "rechts" ? r(T0.p0 + wahl([0.1, 0.15, 0.2]), 2) : r(Math.max(0.05, T0.p0 - wahl([0.1, 0.15, 0.2])), 2); A.p1 = p1;
        A.wert = T0.seite === "rechts" ? F(T0.n, p1, T0.k - 1) : 1 - F(T0.n, p1, T0.k); A.lsg = r(A.wert, 3); A.tol = 0.0006; A.stellen = 3; A.rund = 3; return A; }
      default: { var fall = rnd(1, st === 1 ? 2 : 3), kontext = st === 1 ? "s" : st === 2 ? "m" : "d"; if(kontext === "d" && fall === 3) fall = rnd(1, 2); A.typ = kontext + fall; A.p = wahl([5, 10]); A.ein = "wahl"; A.optT = ["f1", "f2", "kein"]; A.lsg = String(fall === 1 ? 0 : fall === 2 ? 1 : 2); return A; }
    }
  }
  function vor(T0, l){ return "<p>" + E(T("vor", { r: T0.seite === "rechts" ? "≤" : T0.seite === "links" ? "≥" : "=", p0: z(T0.p0, l), n: T0.n, a: z(T0.a, l) }, l)) + "</p>"; }
  function frage(A, l){
    var rd = A.rund ? '<p class="mk-tipp">' + E(T("runden3", null, l)) + "</p>" : "", b = function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }, q = function(k, v){ var s = E(T(k, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return "<p>" + s + "</p>"; };
    switch(A.art){
      case "art": return "<p>" + E(T("t_" + A.typ, { p: A.typ === "links" ? 100 - A.p : A.p }, l)) + "</p><p>" + E(T("q_art", null, l)) + "</p>";
      case "ab": return vor(A.T, l) + q(A.T.seite === "rechts" ? "q_ab_r" : A.T.seite === "links" ? "q_ab_l" : "q_ab_z", {});
      case "ent": return vor(A.T, l) + q("q_ent", { b: b(bereich(A.T)), x: A.x });
      case "f1": return vor(A.T, l) + q("q_f1", { b: b(bereich(A.T)) }) + rd;
      case "f2": return vor(A.T, l) + q("q_f2", { b: b(bereich(A.T)), p1: z(A.p1, l) }) + rd;
      default: return "<p>" + E(T(A.typ, { p: A.p }, l)) + "</p><p>" + E(T("q_fn", null, l)) + "</p>";
    }
  }
  function weg(A, l){
    var Z = K.zeile, T0 = A.T, p4 = function(x){ return z(r(x, 4), l); };
    switch(A.art){
      case "art": return Z("", "<b>" + E(T(A.typ, null, l)) + "</b>");
      case "ab": if(T0.seite === "rechts") return Z("P(X ≥ " + (T0.k - 1) + ")", "≈ " + p4(1 - F(T0.n, T0.p0, T0.k - 2)) + " > " + z(T0.a, l)) + Z("P(X ≥ " + T0.k + ")", "≈ " + p4(1 - F(T0.n, T0.p0, T0.k - 1)) + " ≤ " + z(T0.a, l) + " ⇒ <b>k = " + T0.k + "</b>");
        if(T0.seite === "links") return Z("P(X ≤ " + (T0.k + 1) + ")", "≈ " + p4(F(T0.n, T0.p0, T0.k + 1)) + " > " + z(T0.a, l)) + Z("P(X ≤ " + T0.k + ")", "≈ " + p4(F(T0.n, T0.p0, T0.k)) + " ≤ " + z(T0.a, l) + " ⇒ <b>k = " + T0.k + "</b>");
        return Z("P(X ≤ " + (T0.kl + 1) + ")", "≈ " + p4(F(T0.n, 0.5, T0.kl + 1)) + " > " + z(T0.a / 2, l)) + Z("P(X ≤ " + T0.kl + ")", "≈ " + p4(F(T0.n, 0.5, T0.kl)) + " ≤ " + z(T0.a / 2, l) + " ⇒ <b>k = " + T0.kl + "</b>");
      case "ent": return Z(String(A.x), E(T(A.drin ? "liegt" : "liegtNicht", null, l)) + " ⇒ <b>" + E(T(A.drin ? "ja" : "nein", null, l)) + "</b>");
      case "f1": return Z("p₀ = " + z(T0.p0, l), (T0.seite === "rechts" ? "P(X ≥ " + T0.k + ")" : T0.seite === "links" ? "P(X ≤ " + T0.k + ")" : "P(X ≤ " + T0.kl + ") + P(X ≥ " + T0.kr + ")") + " ≈ <b>" + z(A.lsg, l) + "</b>");
      case "f2": return Z("p = " + z(A.p1, l), (T0.seite === "rechts" ? "P(X ≤ " + (T0.k - 1) + ")" : "P(X ≥ " + (T0.k + 1) + ")") + " ≈ <b>" + z(A.lsg, l) + "</b>");
      default: return Z("", "<b>" + E(T(["f1", "f2", "kein"][+A.lsg], null, l)) + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ art: "h_art", ab: "h_ab", ent: "h_ent", f1: "h_f1", f2: "h_f2", fn: "h_fn" }[A.art], null, l)]; }
  K.einfach({ id: "sgK", typ: "math.signifikanztest.mix", alt: ["math.signifikanztest"], topics: ["signifikanztest"], P: P, arten: ["art", "ab", "ent", "f1", "f2", "fn"], gen: gen, frage: frage, weg: weg, hinweise: hinweise });
})();
