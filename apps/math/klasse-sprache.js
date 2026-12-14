// ============================================================
// /klasse-sprache.js – Klassenseiten /klasse/… in 10 Sprachen (14.12.2026)
// Die Seiten werden beim Build deutsch erzeugt (tools/klassenseiten.mjs, gut für Suchmaschinen).
// Ist eine andere Sprache gewählt (localStorage „msMathLang“, ?lang=xx), baut dieses Skript alle
// Texte aus den data-Attributen neu: Titel, Brotkrumen, Stufen, Lernbereiche (Übersetzungen aus
// /klasse/i18n.js = curriculum/lb-i18n.json + Kachelnamen aus APPS), Kacheln, Quellenhinweis.
// Dazu: Sprachauswahl oben rechts, Knopf „Als meine Klasse merken“ (localStorage „msMeineKlasse“,
// die Startseite zeigt dann „Meine Klasse“). window.MS_KL.t(k, v) liefert die Texte auch für
// /klasse-fortschritt.js. Muss VOR /home-button.js geladen werden (MS_LANG).
// ============================================================
(function(){
  "use strict";
  var LANGS = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
  var NAMEN = { de: "Deutsch", en: "English", es: "Español", zh: "中文", fr: "Français", ru: "Русский", ar: "العربية", ja: "日本語", pt: "Português", it: "Italiano" };
  var T = {
    de: { mathe: "Mathe", lp: "Lehrplan Bayern", klasse: "Klasse {n}", h1: "Mathe Klasse {n}", sub: "{sa} · Bayern · LehrplanPLUS{h} · {n} Übungen",
      titel: "Mathe {sa} {k} Bayern – üben mit miStudia", andere: "Dieselbe Klasse an anderen Schularten:", quelle: "Lernbereiche aus dem LehrplanPLUS Bayern ({link}). Die Zuordnung der Übungen ist von miStudia.",
      fach: "Fachlehrplan {name}", bald: "Dazu gibt es noch keine Übung – kommt bald.", ueb_h1: "Mathe nach Lehrplan Bayern", ueb_sub: "Schulart und Klasse wählen", ueb_titel: "Mathe nach Lehrplan Bayern – Klasse und Schulart wählen | miStudia",
      datenschutz: "Datenschutz", sprache: "Sprache", krumen: "Brotkrumen", stufen: "Jahrgangsstufe",
      sa: { gs: "Grundschule", ms_r: "Mittelschule", ms_m: "Mittelschule, Mittlere-Reife-Klasse", rs1: "Realschule (Wahlpflichtfächergruppe I)", rs23: "Realschule (Wahlpflichtfächergruppe II/III)", gym: "Gymnasium" },
      hw: { gs12: "Lernbereiche 2–4 hier zusammengefasst", r9: "Lernbereiche wie im ISB-Dokument „Schwerpunktsetzungen R9“", erh: "erhöhtes Anforderungsniveau" },
      kf_h: "Dein Fortschritt in dieser Klasse", kf_text: "{b} von {n} Übungen begonnen · {r} richtige Antworten", kf_leer: "Noch nichts geübt – such dir unten eine Übung aus und leg los!",
      kf_klein: "Ziel je Übung: {z} richtige Antworten. Gezählt wird auf diesem Gerät (mit VocabBoss-Konto auf allen Geräten).", kf_link: "Mein Fortschritt", kf_richtig: "{r} richtig", kf_nicht: "noch nicht geübt",
      kf_lb: "Fortschritt in diesem Lernbereich", kf_sterne: "{n} von 3 Sternen", kf_balken: "Jahrgangsfortschritt", mk_merken: "☆ Als meine Klasse merken", mk_ist: "★ Meine Klasse" },
    en: { mathe: "Maths", lp: "Bavarian curriculum", klasse: "Grade {n}", h1: "Maths – Grade {n}", sub: "{sa} · Bavaria, Germany · LehrplanPLUS{h} · {n} exercises",
      titel: "Maths {sa} {k} (Bavaria) – practise with miStudia", andere: "The same grade at other school types:", quelle: "Learning areas from the Bavarian LehrplanPLUS ({link}). The choice of exercises is by miStudia.",
      fach: "subject curriculum {name}", bald: "No exercise for this yet – coming soon.", ueb_h1: "Maths by the Bavarian curriculum", ueb_sub: "Choose school type and grade", ueb_titel: "Maths by the Bavarian curriculum – choose your grade | miStudia",
      datenschutz: "Privacy", sprache: "Language", krumen: "Breadcrumbs", stufen: "Grade",
      sa: { gs: "Primary school (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, intermediate-certificate class", rs1: "Realschule (course I, maths focus)", rs23: "Realschule (course II/III)", gym: "Gymnasium (grammar school)" },
      hw: { gs12: "learning areas 2–4 combined here", r9: "learning areas as in the ISB document “Schwerpunktsetzungen R9”", erh: "advanced level" },
      kf_h: "Your progress in this grade", kf_text: "{b} of {n} exercises started · {r} correct answers", kf_leer: "Nothing practised yet – pick an exercise below and get started!",
      kf_klein: "Goal per exercise: {z} correct answers. Counted on this device (on all devices with a VocabBoss account).", kf_link: "My progress", kf_richtig: "{r} correct", kf_nicht: "not practised yet",
      kf_lb: "Progress in this learning area", kf_sterne: "{n} of 3 stars", kf_balken: "Grade progress", mk_merken: "☆ Save as my grade", mk_ist: "★ My grade" },
    es: { mathe: "Matemáticas", lp: "Currículo de Baviera", klasse: "Curso {n}", h1: "Matemáticas – curso {n}", sub: "{sa} · Baviera (Alemania) · LehrplanPLUS{h} · {n} ejercicios",
      titel: "Matemáticas {sa} {k} (Baviera) – practica con miStudia", andere: "El mismo curso en otros tipos de escuela:", quelle: "Bloques del LehrplanPLUS de Baviera ({link}). La asignación de ejercicios es de miStudia.",
      fach: "currículo de {name}", bald: "Todavía no hay ejercicio – muy pronto.", ueb_h1: "Matemáticas según el currículo de Baviera", ueb_sub: "Elige tipo de escuela y curso", ueb_titel: "Matemáticas según el currículo de Baviera – elige tu curso | miStudia",
      datenschutz: "Privacidad", sprache: "Idioma", krumen: "Ruta", stufen: "Curso",
      sa: { gs: "Primaria (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, clase de Mittlere Reife", rs1: "Realschule (rama I)", rs23: "Realschule (ramas II/III)", gym: "Gymnasium (bachillerato)" },
      hw: { gs12: "bloques 2–4 agrupados aquí", r9: "bloques según el documento del ISB «Schwerpunktsetzungen R9»", erh: "nivel avanzado" },
      kf_h: "Tu progreso en este curso", kf_text: "{b} de {n} ejercicios empezados · {r} respuestas correctas", kf_leer: "Aún no has practicado: elige un ejercicio abajo y empieza.",
      kf_klein: "Objetivo por ejercicio: {z} respuestas correctas. Se cuenta en este dispositivo (en todos con cuenta de VocabBoss).", kf_link: "Mi progreso", kf_richtig: "{r} correctas", kf_nicht: "sin practicar",
      kf_lb: "Progreso en este bloque", kf_sterne: "{n} de 3 estrellas", kf_balken: "Progreso del curso", mk_merken: "☆ Guardar como mi curso", mk_ist: "★ Mi curso" },
    zh: { mathe: "数学", lp: "巴伐利亚课程标准", klasse: "{n} 年级", h1: "数学 {n} 年级", sub: "{sa} · 德国巴伐利亚 · LehrplanPLUS{h} · {n} 个练习",
      titel: "数学 {sa} {k}（巴伐利亚）– miStudia 练习", andere: "其他学校类型的同一年级：", quelle: "学习领域来自巴伐利亚 LehrplanPLUS（{link}）。练习的对应由 miStudia 安排。",
      fach: "{name}课程标准", bald: "暂时还没有练习，敬请期待。", ueb_h1: "按巴伐利亚课程标准学数学", ueb_sub: "选择学校类型和年级", ueb_titel: "按巴伐利亚课程标准学数学 – 选择年级 | miStudia",
      datenschutz: "隐私", sprache: "语言", krumen: "导航路径", stufen: "年级",
      sa: { gs: "小学 (Grundschule)", ms_r: "普通中学 (Mittelschule)", ms_m: "普通中学·中等毕业班", rs1: "实科中学（I 组）", rs23: "实科中学（II/III 组）", gym: "文理中学 (Gymnasium)" },
      hw: { gs12: "此处合并学习领域 2–4", r9: "学习领域依据 ISB 文件“Schwerpunktsetzungen R9”", erh: "提高要求" },
      kf_h: "你在本年级的进度", kf_text: "已开始 {b}/{n} 个练习 · 答对 {r} 次", kf_leer: "还没有练习——在下面选一个练习开始吧！",
      kf_klein: "每个练习的目标：答对 {z} 次。只统计本设备（有 VocabBoss 账号时统计所有设备）。", kf_link: "我的进度", kf_richtig: "答对 {r}", kf_nicht: "尚未练习",
      kf_lb: "本学习领域的进度", kf_sterne: "3 颗星中的 {n} 颗", kf_balken: "年级进度", mk_merken: "☆ 设为我的年级", mk_ist: "★ 我的年级" },
    fr: { mathe: "Maths", lp: "Programme bavarois", klasse: "Classe {n}", h1: "Maths – classe {n}", sub: "{sa} · Bavière (Allemagne) · LehrplanPLUS{h} · {n} exercices",
      titel: "Maths {sa} {k} (Bavière) – s’entraîner avec miStudia", andere: "La même classe dans d’autres types d’école :", quelle: "Domaines du LehrplanPLUS bavarois ({link}). Le choix des exercices est de miStudia.",
      fach: "programme {name}", bald: "Pas encore d’exercice – bientôt.", ueb_h1: "Maths selon le programme bavarois", ueb_sub: "Choisis le type d’école et la classe", ueb_titel: "Maths selon le programme bavarois – choisis ta classe | miStudia",
      datenschutz: "Confidentialité", sprache: "Langue", krumen: "Fil d’Ariane", stufen: "Classe",
      sa: { gs: "École primaire (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, classe Mittlere Reife", rs1: "Realschule (filière I)", rs23: "Realschule (filières II/III)", gym: "Gymnasium (lycée)" },
      hw: { gs12: "domaines 2 à 4 regroupés ici", r9: "domaines selon le document de l’ISB « Schwerpunktsetzungen R9 »", erh: "niveau approfondi" },
      kf_h: "Tes progrès dans cette classe", kf_text: "{b} exercices commencés sur {n} · {r} réponses justes", kf_leer: "Rien encore – choisis un exercice ci-dessous et lance-toi !",
      kf_klein: "Objectif par exercice : {z} réponses justes. Compté sur cet appareil (sur tous avec un compte VocabBoss).", kf_link: "Mes progrès", kf_richtig: "{r} justes", kf_nicht: "pas encore fait",
      kf_lb: "Progrès dans ce domaine", kf_sterne: "{n} étoiles sur 3", kf_balken: "Progrès de la classe", mk_merken: "☆ Enregistrer comme ma classe", mk_ist: "★ Ma classe" },
    ru: { mathe: "Математика", lp: "Программа Баварии", klasse: "{n} класс", h1: "Математика, {n} класс", sub: "{sa} · Бавария (Германия) · LehrplanPLUS{h} · упражнений: {n}",
      titel: "Математика {sa} {k} (Бавария) – занятия с miStudia", andere: "Тот же класс в других типах школ:", quelle: "Разделы из баварской программы LehrplanPLUS ({link}). Подбор упражнений – miStudia.",
      fach: "программа: {name}", bald: "Упражнения пока нет – скоро будет.", ueb_h1: "Математика по программе Баварии", ueb_sub: "Выбери тип школы и класс", ueb_titel: "Математика по программе Баварии – выбери класс | miStudia",
      datenschutz: "Конфиденциальность", sprache: "Язык", krumen: "Навигация", stufen: "Класс",
      sa: { gs: "Начальная школа (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, класс Mittlere Reife", rs1: "Realschule (направление I)", rs23: "Realschule (направления II/III)", gym: "Гимназия" },
      hw: { gs12: "разделы 2–4 объединены", r9: "разделы по документу ISB «Schwerpunktsetzungen R9»", erh: "повышенный уровень" },
      kf_h: "Твой прогресс в этом классе", kf_text: "начато {b} из {n} упражнений · верных ответов: {r}", kf_leer: "Пока ничего – выбери упражнение ниже и начинай!",
      kf_klein: "Цель для упражнения: {z} верных ответов. Считается на этом устройстве (со счётом VocabBoss – на всех).", kf_link: "Мой прогресс", kf_richtig: "верно: {r}", kf_nicht: "ещё не начато",
      kf_lb: "Прогресс в разделе", kf_sterne: "{n} из 3 звёзд", kf_balken: "Прогресс класса", mk_merken: "☆ Запомнить как мой класс", mk_ist: "★ Мой класс" },
    ar: { mathe: "الرياضيات", lp: "منهج بافاريا", klasse: "الصف {n}", h1: "الرياضيات – الصف {n}", sub: "{sa} · بافاريا (ألمانيا) · LehrplanPLUS{h} · {n} تمارين",
      titel: "الرياضيات {sa} {k} (بافاريا) – تدرّب مع miStudia", andere: "الصف نفسه في أنواع مدارس أخرى:", quelle: "مجالات التعلّم من منهج LehrplanPLUS في بافاريا ({link}). اختيار التمارين من miStudia.",
      fach: "منهج {name}", bald: "لا يوجد تمرين لهذا بعد – قريبًا.", ueb_h1: "الرياضيات حسب منهج بافاريا", ueb_sub: "اختر نوع المدرسة والصف", ueb_titel: "الرياضيات حسب منهج بافاريا – اختر صفك | miStudia",
      datenschutz: "الخصوصية", sprache: "اللغة", krumen: "مسار التنقل", stufen: "الصف",
      sa: { gs: "المدرسة الابتدائية (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule، صف الشهادة المتوسطة", rs1: "Realschule (المسار I)", rs23: "Realschule (المساران II/III)", gym: "Gymnasium (الثانوية الأكاديمية)" },
      hw: { gs12: "المجالات 2–4 مجمّعة هنا", r9: "المجالات حسب وثيقة ISB „Schwerpunktsetzungen R9“", erh: "مستوى متقدّم" },
      kf_h: "تقدّمك في هذا الصف", kf_text: "بدأت {b} من {n} تمارين · {r} إجابات صحيحة", kf_leer: "لم تتدرّب بعد – اختر تمرينًا من الأسفل وابدأ!",
      kf_klein: "الهدف لكل تمرين: {z} إجابة صحيحة. يُحسب على هذا الجهاز (وعلى كل الأجهزة مع حساب VocabBoss).", kf_link: "تقدّمي", kf_richtig: "{r} صحيحة", kf_nicht: "لم يُتمرَّن بعد",
      kf_lb: "التقدّم في هذا المجال", kf_sterne: "{n} من 3 نجوم", kf_balken: "تقدّم الصف", mk_merken: "☆ احفظه كصفّي", mk_ist: "★ صفّي" },
    ja: { mathe: "算数・数学", lp: "バイエルン州の学習指導要領", klasse: "{n} 年", h1: "算数・数学 {n} 年", sub: "{sa} · ドイツ・バイエルン州 · LehrplanPLUS{h} · 練習 {n} こ",
      titel: "算数・数学 {sa} {k}（バイエルン）– miStudia で練習", andere: "ほかの学校の同じ学年：", quelle: "学習領域はバイエルン州 LehrplanPLUS より（{link}）。練習の割り当ては miStudia によるものです。",
      fach: "{name}の指導要領", bald: "まだ練習はありません。もうすぐできます。", ueb_h1: "バイエルン州の指導要領で学ぶ算数・数学", ueb_sub: "学校の種類と学年をえらぼう", ueb_titel: "バイエルン州の指導要領で学ぶ算数・数学 – 学年をえらぶ | miStudia",
      datenschutz: "プライバシー", sprache: "言語", krumen: "パンくずリスト", stufen: "学年",
      sa: { gs: "基礎学校 (Grundschule)", ms_r: "ミッテルシューレ", ms_m: "ミッテルシューレ（中級修了クラス）", rs1: "実科学校（I 群）", rs23: "実科学校（II・III 群）", gym: "ギムナジウム" },
      hw: { gs12: "ここでは領域 2〜4 をまとめています", r9: "領域は ISB 資料「Schwerpunktsetzungen R9」による", erh: "発展レベル" },
      kf_h: "この学年でのきみの記録", kf_text: "{n} この練習のうち {b} こに取り組んだ · 正解 {r} 回", kf_leer: "まだ練習していません。下から練習をえらんで始めよう！",
      kf_klein: "1 つの練習の目標：正解 {z} 回。この端末で数えます（VocabBoss アカウントがあれば全端末）。", kf_link: "わたしの記録", kf_richtig: "正解 {r}", kf_nicht: "まだやっていない",
      kf_lb: "この領域の進み具合", kf_sterne: "星 3 つ中 {n} つ", kf_balken: "学年の進み具合", mk_merken: "☆ わたしの学年にする", mk_ist: "★ わたしの学年" },
    pt: { mathe: "Matemática", lp: "Currículo da Baviera", klasse: "{n}º ano", h1: "Matemática – {n}º ano", sub: "{sa} · Baviera (Alemanha) · LehrplanPLUS{h} · {n} exercícios",
      titel: "Matemática {sa} {k} (Baviera) – pratique com a miStudia", andere: "O mesmo ano em outros tipos de escola:", quelle: "Áreas do LehrplanPLUS da Baviera ({link}). A escolha dos exercícios é da miStudia.",
      fach: "currículo de {name}", bald: "Ainda não há exercício – em breve.", ueb_h1: "Matemática pelo currículo da Baviera", ueb_sub: "Escolha o tipo de escola e o ano", ueb_titel: "Matemática pelo currículo da Baviera – escolha seu ano | miStudia",
      datenschutz: "Privacidade", sprache: "Idioma", krumen: "Navegação", stufen: "Ano",
      sa: { gs: "Ensino fundamental I (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, turma Mittlere Reife", rs1: "Realschule (grupo I)", rs23: "Realschule (grupos II/III)", gym: "Gymnasium" },
      hw: { gs12: "áreas 2–4 agrupadas aqui", r9: "áreas conforme o documento do ISB “Schwerpunktsetzungen R9”", erh: "nível avançado" },
      kf_h: "Seu progresso neste ano", kf_text: "{b} de {n} exercícios iniciados · {r} respostas certas", kf_leer: "Nada praticado ainda – escolha um exercício abaixo e comece!",
      kf_klein: "Meta por exercício: {z} respostas certas. Contado neste aparelho (em todos com conta VocabBoss).", kf_link: "Meu progresso", kf_richtig: "{r} certas", kf_nicht: "ainda não praticado",
      kf_lb: "Progresso nesta área", kf_sterne: "{n} de 3 estrelas", kf_balken: "Progresso do ano", mk_merken: "☆ Salvar como meu ano", mk_ist: "★ Meu ano" },
    it: { mathe: "Matematica", lp: "Programma bavarese", klasse: "Classe {n}", h1: "Matematica – classe {n}", sub: "{sa} · Baviera (Germania) · LehrplanPLUS{h} · {n} esercizi",
      titel: "Matematica {sa} {k} (Baviera) – esercitati con miStudia", andere: "La stessa classe in altri tipi di scuola:", quelle: "Aree del LehrplanPLUS bavarese ({link}). L’abbinamento degli esercizi è di miStudia.",
      fach: "programma {name}", bald: "Non c’è ancora un esercizio – in arrivo.", ueb_h1: "Matematica secondo il programma bavarese", ueb_sub: "Scegli tipo di scuola e classe", ueb_titel: "Matematica secondo il programma bavarese – scegli la classe | miStudia",
      datenschutz: "Privacy", sprache: "Lingua", krumen: "Percorso", stufen: "Classe",
      sa: { gs: "Scuola primaria (Grundschule)", ms_r: "Mittelschule", ms_m: "Mittelschule, classe Mittlere Reife", rs1: "Realschule (indirizzo I)", rs23: "Realschule (indirizzi II/III)", gym: "Gymnasium (liceo)" },
      hw: { gs12: "aree 2–4 raggruppate qui", r9: "aree secondo il documento ISB «Schwerpunktsetzungen R9»", erh: "livello avanzato" },
      kf_h: "I tuoi progressi in questa classe", kf_text: "{b} esercizi iniziati su {n} · {r} risposte giuste", kf_leer: "Ancora niente – scegli un esercizio qui sotto e inizia!",
      kf_klein: "Obiettivo per esercizio: {z} risposte giuste. Conteggio su questo dispositivo (su tutti con un account VocabBoss).", kf_link: "I miei progressi", kf_richtig: "{r} giuste", kf_nicht: "non ancora fatto",
      kf_lb: "Progressi in quest’area", kf_sterne: "{n} stelle su 3", kf_balken: "Progressi della classe", mk_merken: "☆ Salva come la mia classe", mk_ist: "★ La mia classe" }
  };
  var HW = { "Lernbereiche 2–4 hier zusammengefasst": "gs12", "Lernbereiche wie im ISB-Dokument „Schwerpunktsetzungen R9“": "r9", "erhöhtes Anforderungsniveau": "erh" };
  // ?lang=xx in der Adresse merken (eigene Variante von /sprache-url.js – ohne zweite canonical-Angabe)
  try { var pl = new URLSearchParams(location.search).get("lang"); if(LANGS.indexOf(pl) >= 0) localStorage.setItem("msMathLang", pl); } catch(e){}
  var lang = window.MS_CORE ? MS_CORE.sprache(T) : "de";
  function t(k, v, l){ var s = (T[l || lang] || T.de)[k]; if(s == null) s = T.de[k]; if(v && typeof s === "string") for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function stufe(st){ return String(st).replace("-", "/"); }
  function saName(sa){ return t("sa")[sa] || T.de.sa[sa] || sa; }
  function lb(titel){ if(lang === "de") return titel; var L = (window.MS_KL_LB || {})[titel], i = LANGS.indexOf(lang) - 1; return L && L[i] ? L[i] : titel; }
  function app(slug, feld){ var a = (window.MS_KL_APPS || {})[slug]; return a && a[feld] ? (a[feld][lang] || a[feld].de) : null; }
  window.MS_KL = { t: function(k, v){ return t(k, v); }, lang: function(){ return lang; } };

  // ---------- Seite übersetzen ----------
  function uebersetzen(){
    var B = document.body, sa = B.getAttribute("data-sa"), st = B.getAttribute("data-st");
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if(lang === "de") return;
    var kr = document.querySelector("nav.krumen"); if(kr) kr.setAttribute("aria-label", t("krumen"));
    var w = document.querySelector("nav.wechsel[data-stufen]"); if(w) w.setAttribute("aria-label", t("stufen"));
    document.querySelectorAll("a[data-st]").forEach(function(a){ a.textContent = t("klasse", { n: stufe(a.getAttribute("data-st")) }); });
    document.querySelectorAll("[data-sa-name]").forEach(function(e){ e.textContent = saName(e.getAttribute("data-sa-name")); });
    var fl = document.querySelector('.footer a[href="/privacy.html"]'); if(fl) fl.textContent = t("datenschutz");
    var h1 = document.getElementById("titel"), sub = document.querySelector(".sub");
    if(!sa){   // Übersicht /klasse/
      document.title = t("ueb_titel"); h1.textContent = t("ueb_h1"); sub.textContent = t("ueb_sub");
      if(kr) kr.innerHTML = '<a href="/">' + esc(t("mathe")) + "</a> › " + esc(t("lp"));
      return;
    }
    var k = t("klasse", { n: stufe(st) }), h = B.getAttribute("data-hinweis"), hk = h && HW[h];
    document.title = t("titel", { sa: saName(sa), k: k });
    h1.textContent = t("h1", { n: stufe(st) });
    sub.textContent = t("sub", { sa: saName(sa), h: hk ? " (" + t("hw")[hk] + ")" : "", n: B.getAttribute("data-n") });
    if(kr) kr.innerHTML = '<a href="/">' + esc(t("mathe")) + '</a> › <a href="/klasse/">' + esc(t("lp")) + "</a> › " + esc(saName(sa) + ", " + k);
    document.querySelectorAll("section.lb .lbT").forEach(function(e){ e.textContent = lb(e.getAttribute("data-de") || e.textContent); });
    document.querySelectorAll("a.tile[data-slug]").forEach(function(a){
      var s = a.getAttribute("data-slug"), n = app(s, "name"), d = app(s, "desc"), b = a.querySelector("b"), sp = a.querySelector("span.desc");
      if(n && b) b.textContent = n; if(d && sp) sp.textContent = d;
    });
    document.querySelectorAll(".bald").forEach(function(e){ e.textContent = t("bald"); });
    var an = document.getElementById("qAndere"); if(an) an.firstChild.textContent = t("andere") + " ";
    var q = document.getElementById("qQuelle"), u = B.getAttribute("data-url");
    if(q && u) q.innerHTML = esc(t("quelle")).replace("{link}", '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t("fach", { name: saName(sa) + ", " + k })) + "</a>");
  }

  // ---------- Sprachauswahl und „Meine Klasse“ ----------
  function kopfleiste(){
    var bar = document.createElement("div"); bar.className = "klLeiste";
    var sel = document.createElement("select"); sel.id = "klSprache"; sel.setAttribute("aria-label", t("sprache"));
    LANGS.forEach(function(l){ var o = document.createElement("option"); o.value = l; o.textContent = NAMEN[l]; if(l === lang) o.selected = true; sel.appendChild(o); });
    sel.addEventListener("change", function(){ wechsle(sel.value); });
    bar.appendChild(sel);
    var sa = document.body.getAttribute("data-sa");
    if(sa){
      var mk = document.createElement("button"); mk.type = "button"; mk.id = "klMeine"; mk.className = "klMeine";
      var pfad = location.pathname;
      function lies(){ try { return JSON.parse(localStorage.getItem("msMeineKlasse") || "null"); } catch(e){ return null; } }
      function zeig(){ var m = lies(), ist = !!(m && m.p === pfad); mk.textContent = t(ist ? "mk_ist" : "mk_merken"); mk.setAttribute("aria-pressed", ist ? "true" : "false"); }
      mk.addEventListener("click", function(){
        var m = lies();
        try { if(m && m.p === pfad) localStorage.removeItem("msMeineKlasse");
          else localStorage.setItem("msMeineKlasse", JSON.stringify({ p: pfad, sa: sa, st: document.body.getAttribute("data-st"), pz: window.MS_KL_PZ != null ? window.MS_KL_PZ : null })); } catch(e){}
        zeig();
      });
      zeig(); bar.appendChild(mk);
    }
    var h1 = document.getElementById("titel"); h1.parentNode.insertBefore(bar, h1);
  }
  function wechsle(l){
    if(LANGS.indexOf(l) < 0 || l === lang) return;
    try { localStorage.setItem("msMathLang", l); } catch(e){}
    var u = new URL(location.href); if(u.searchParams.has("lang")) u.searchParams.set("lang", l); location.href = u.toString();
  }
  window.MS_LANG = { apply: function(l){ if(l !== lang) wechsle(l); } };
  function start(){ uebersetzen(); kopfleiste(); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
