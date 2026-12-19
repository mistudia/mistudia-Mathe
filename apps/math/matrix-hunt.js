// ============================================================
// 🆕 01.12.2026 – Matrix-Jagd (Wunsch Markus)
// Spielmodus für Matrizen (Konjugation in vocabBoss, Einmaleins in der Mathe-App):
// eine Zelle der Matrix leuchtet auf, man wählt aus 4 Vorschlägen oder tippt selbst.
// Punkte genau wie Multiple Choice in vocabBoss (gameEngine.js):
//   richtig = 1 + Zeitbonus (Rest > 7 s: 3, > 4 s: 2, > 2 s: 1) + Serie ÷ 2 (abgerundet) + ab 25er-Serie 5
//   falsch / Zeit um = 1 Herz weg, Serie 0; 3 Herzen; 8 s je Frage (Tippen 12 s + 1 s je 10 Zeichen, max. 30 s)
// Dieselbe Datei liegt in beiden Repos (vocabBoss /matrix-hunt.js, Mathe /matrix-hunt.js) – bei Änderungen beide pflegen.
//
// MatrixHunt.open(cfg) – cfg:
//   app            "konj" | "mal"         (Schlüssel für Rekord und Bestenliste)
//   ui()           Menüsprache (de en es zh fr ru ar ja pt)
//   title          Untertitel, z. B. "Konjugation"
//   variant()      { key, label }        (Bestenliste getrennt nach key; label z. B. "Spanisch · Indefinido")
//   newRound(weak) → Quelle mit next() → Matrix { name, rows[], cols[], cells[{ r, c, ask, answer, pool[], pool2[] }] } oder null
//                  (pool = Vorschläge; pool2 = nur zum Auffüllen, falls pool keine 3 verschiedenen falschen liefert)
//   check(input, answer)  → true/false (Tippen)
//   compact        true = Matrix nur als Farbfelder (Einmaleins 10×10)
//   askBig         true = Frage groß ("7 · 8 = ?")
//   onAnswer(cell, ok, matrix)  (z. B. Fehler-Matrix speichern)
//   endHtml()      zusätzlicher Block im Rundenende (Fehler-Matrix)
//   weakCount()    Zahl schwacher Felder (0 = kein Knopf)
//   onCorrect(n)   richtige Antworten melden (Spiele-Freischaltung / Tagesziel)
//   board          { scopes: ["grp","global","me"], grpLabel(), submit(o) → Promise, top(scope, o) → Promise<[{name, score, me}]>, note(el) } (optional)
//   night()        true = Nachtmodus
//   say(text, cell) richtige Lösung vorlesen (01.12.: nach jeder Antwort, abschaltbar über den Lautsprecher-Knopf);
//                  cell.sayQ = Aufgabe, die beim Erscheinen vorgelesen wird; cell.say = vorgelesene Lösung (sonst answer)
//   busy()         läuft noch eine Vorlese-Ausgabe? (02.12.: Aufgabe wartet darauf; sonst speechSynthesis.speaking)
//   cell.head      (02.12.) große Zeile über der Frage, z. B. das Verb
//   errSound()     eigener Fehlerton (sonst ein kurzer erzeugter Doppelton)
//   sync           { pull() → Promise<bundle|null>, push(bundle) → Promise } (optional, 01.12.: Rekorde, „Ich“-Verlauf
//                  und Fehler-Matrix mit dem Konto abgleichen – SQL matrix_hunt.sql: get/save_matrix_hunt_sync)
// ============================================================
(function(){
  var TX = {
    de: { frage: "Frage {a} von {b}", name: "Matrix-Jagd", go: "Los geht's", choice: "4 Vorschläge", type: "Selbst tippen", pts: "Punkte", streak: "Serie", rec: "Rekord",
      fields: "{a} von {b} Feldern", left: "noch {n} s", fast: "schnell = mehr Punkte", ok: "Prüfen", ph: "Antwort eintippen",
      wrong: "Leider falsch – richtig ist: {a}", timeUp: "Zeit um – richtig ist: {a}", gain: "+{p} · Zeit +{z} · Serie +{s}", mega: " · Mega +5",
      over: "Runde vorbei", newRec: "Neuer Rekord!", sum: "{c} richtig · längste Serie {s}", tabGrp: "Gruppe", tabGlobal: "Global", tabMe: "Ich",
      empty: "Noch keine Einträge – sei die/der Erste!", login: "Für die Bestenliste bitte anmelden.", load: "Lade …", err: "Bestenliste gerade nicht erreichbar.",
      weak: "Schwache Felder üben ({n})", again: "Nochmal", other: "Andere Auswahl", close: "Schließen",
      rules: "3 Herzen · {s} s pro Frage · schnell antworten bringt Extrapunkte, lange Serien noch mehr.", legend: "Grün = richtig · Gold = jetzt gefragt · Rot = daneben",
      hearts: "{n} von 3 Herzen", recIs: "Dein Rekord: {n}", weakTitle: "Schwache Felder", none: "Keine Felder ausgewählt." },
    en: { frage: "Question {a} of {b}", name: "Matrix Hunt", go: "Let's go", choice: "4 choices", type: "Type it", pts: "Points", streak: "Streak", rec: "Record",
      fields: "{a} of {b} cells", left: "{n} s left", fast: "faster = more points", ok: "Check", ph: "Type your answer",
      wrong: "Not quite – the answer is: {a}", timeUp: "Time’s up – the answer is: {a}", gain: "+{p} · time +{z} · streak +{s}", mega: " · mega +5",
      over: "Round over", newRec: "New record!", sum: "{c} correct · longest streak {s}", tabGrp: "Group", tabGlobal: "Global", tabMe: "Me",
      empty: "No entries yet – be the first!", login: "Please sign in for the leaderboard.", load: "Loading …", err: "Leaderboard not reachable right now.",
      weak: "Practise weak cells ({n})", again: "Play again", other: "Change selection", close: "Close",
      rules: "3 hearts · {s} s per question · fast answers earn bonus points, long streaks even more.", legend: "Green = correct · gold = asked now · red = missed",
      hearts: "{n} of 3 hearts", recIs: "Your record: {n}", weakTitle: "Weak cells", none: "Nothing selected." },
    es: { frage: "Pregunta {a} de {b}", name: "Caza de la matriz", go: "¡Vamos!", choice: "4 opciones", type: "Escribir", pts: "Puntos", streak: "Racha", rec: "Récord",
      fields: "{a} de {b} casillas", left: "quedan {n} s", fast: "más rápido = más puntos", ok: "Comprobar", ph: "Escribe la respuesta",
      wrong: "Casi – la respuesta es: {a}", timeUp: "Se acabó el tiempo – la respuesta es: {a}", gain: "+{p} · tiempo +{z} · racha +{s}", mega: " · mega +5",
      over: "Ronda terminada", newRec: "¡Nuevo récord!", sum: "{c} correctas · racha más larga {s}", tabGrp: "Grupo", tabGlobal: "Global", tabMe: "Yo",
      empty: "Todavía no hay entradas – ¡sé el primero!", login: "Inicia sesión para la clasificación.", load: "Cargando …", err: "La clasificación no está disponible ahora.",
      weak: "Practicar casillas débiles ({n})", again: "Otra vez", other: "Cambiar selección", close: "Cerrar",
      rules: "3 corazones · {s} s por pregunta · responder rápido da puntos extra, las rachas largas aún más.", legend: "Verde = correcto · dorado = pregunta actual · rojo = fallo",
      hearts: "{n} de 3 corazones", recIs: "Tu récord: {n}", weakTitle: "Casillas débiles", none: "No hay nada seleccionado." },
    zh: { frage: "第 {a} 题，共 {b} 题", name: "矩阵追击", go: "开始！", choice: "四选一", type: "自己输入", pts: "分数", streak: "连对", rec: "纪录",
      fields: "{b} 格中已完成 {a} 格", left: "还剩 {n} 秒", fast: "越快分越多", ok: "检查", ph: "输入答案",
      wrong: "不对——正确答案：{a}", timeUp: "时间到——正确答案：{a}", gain: "+{p} · 时间 +{z} · 连对 +{s}", mega: " · 超级 +5",
      over: "本轮结束", newRec: "新纪录！", sum: "答对 {c} 题 · 最长连对 {s}", tabGrp: "小组", tabGlobal: "全球", tabMe: "我",
      empty: "还没有记录——来做第一个吧！", login: "请登录后查看排行榜。", load: "加载中 …", err: "排行榜暂时无法访问。",
      weak: "练习薄弱格（{n}）", again: "再来一次", other: "更改选择", close: "关闭",
      rules: "3 颗心 · 每题 {s} 秒 · 答得快有额外分，连对越长分越多。", legend: "绿色 = 正确 · 金色 = 当前题 · 红色 = 答错",
      hearts: "{n}/3 颗心", recIs: "你的纪录：{n}", weakTitle: "薄弱格", none: "没有选择任何内容。" },
    fr: { frage: "Question {a} sur {b}", name: "Chasse à la matrice", go: "C’est parti !", choice: "4 propositions", type: "Écrire soi-même", pts: "Points", streak: "Série", rec: "Record",
      fields: "{a} cases sur {b}", left: "encore {n} s", fast: "plus vite = plus de points", ok: "Vérifier", ph: "Écris la réponse",
      wrong: "Raté – la bonne réponse : {a}", timeUp: "Temps écoulé – la bonne réponse : {a}", gain: "+{p} · temps +{z} · série +{s}", mega: " · méga +5",
      over: "Manche terminée", newRec: "Nouveau record !", sum: "{c} justes · plus longue série {s}", tabGrp: "Groupe", tabGlobal: "Mondial", tabMe: "Moi",
      empty: "Pas encore d’entrée – sois le premier !", login: "Connecte-toi pour le classement.", load: "Chargement …", err: "Classement indisponible pour le moment.",
      weak: "Revoir les cases faibles ({n})", again: "Rejouer", other: "Changer la sélection", close: "Fermer",
      rules: "3 cœurs · {s} s par question · répondre vite rapporte des points bonus, les longues séries encore plus.", legend: "Vert = juste · doré = question actuelle · rouge = raté",
      hearts: "{n} cœurs sur 3", recIs: "Ton record : {n}", weakTitle: "Cases faibles", none: "Rien n’est sélectionné." },
    ru: { frage: "Вопрос {a} из {b}", name: "Охота по матрице", go: "Поехали!", choice: "4 варианта", type: "Ввести самому", pts: "Очки", streak: "Серия", rec: "Рекорд",
      fields: "{a} из {b} клеток", left: "осталось {n} с", fast: "быстрее = больше очков", ok: "Проверить", ph: "Введи ответ",
      wrong: "Неверно – правильно: {a}", timeUp: "Время вышло – правильно: {a}", gain: "+{p} · время +{z} · серия +{s}", mega: " · мега +5",
      over: "Раунд окончен", newRec: "Новый рекорд!", sum: "Верно: {c} · самая длинная серия {s}", tabGrp: "Группа", tabGlobal: "Все", tabMe: "Я",
      empty: "Пока нет записей – будь первым!", login: "Войди, чтобы попасть в таблицу рекордов.", load: "Загрузка …", err: "Таблица рекордов сейчас недоступна.",
      weak: "Повторить слабые клетки ({n})", again: "Ещё раз", other: "Изменить выбор", close: "Закрыть",
      rules: "3 сердца · {s} с на вопрос · быстрые ответы дают бонус, длинные серии – ещё больше.", legend: "Зелёный = верно · золотой = текущий вопрос · красный = ошибка",
      hearts: "{n} из 3 сердец", recIs: "Твой рекорд: {n}", weakTitle: "Слабые клетки", none: "Ничего не выбрано." },
    ar: { frage: "السؤال {a} من {b}", name: "مطاردة المصفوفة", go: "هيا بنا!", choice: "4 خيارات", type: "اكتب بنفسك", pts: "النقاط", streak: "سلسلة", rec: "الرقم القياسي",
      fields: "{a} من {b} خانة", left: "باقٍ {n} ث", fast: "أسرع = نقاط أكثر", ok: "تحقق", ph: "اكتب الإجابة",
      wrong: "ليست صحيحة – الصحيح: {a}", timeUp: "انتهى الوقت – الصحيح: {a}", gain: "+{p} · الوقت +{z} · السلسلة +{s}", mega: " · ميغا +5",
      over: "انتهت الجولة", newRec: "رقم قياسي جديد!", sum: "{c} صحيحة · أطول سلسلة {s}", tabGrp: "المجموعة", tabGlobal: "عالمي", tabMe: "أنا",
      empty: "لا توجد نتائج بعد – كن الأول!", login: "سجّل الدخول لقائمة المتصدرين.", load: "جارٍ التحميل …", err: "قائمة المتصدرين غير متاحة الآن.",
      weak: "تدرّب على الخانات الضعيفة ({n})", again: "مرة أخرى", other: "تغيير الاختيار", close: "إغلاق",
      rules: "3 قلوب · {s} ث لكل سؤال · الإجابة السريعة تعطي نقاطًا إضافية، والسلاسل الطويلة أكثر.", legend: "أخضر = صحيح · ذهبي = السؤال الحالي · أحمر = خطأ",
      hearts: "{n} من 3 قلوب", recIs: "رقمك القياسي: {n}", weakTitle: "الخانات الضعيفة", none: "لم يتم اختيار شيء." },
    ja: { frage: "{b} 問中 {a} 問目", name: "マトリックス・ハント", go: "スタート！", choice: "4択", type: "自分で入力", pts: "ポイント", streak: "連続", rec: "記録",
      fields: "{b} マス中 {a} マス", left: "残り {n} 秒", fast: "速いほど高得点", ok: "チェック", ph: "答えを入力",
      wrong: "ざんねん – 正解：{a}", timeUp: "時間切れ – 正解：{a}", gain: "+{p} · 時間 +{z} · 連続 +{s}", mega: " · メガ +5",
      over: "ラウンド終了", newRec: "新記録！", sum: "正解 {c} · 最長連続 {s}", tabGrp: "グループ", tabGlobal: "全体", tabMe: "自分",
      empty: "まだ記録がありません – 1番乗りになろう！", login: "ランキングにはログインしてください。", load: "読み込み中 …", err: "ランキングは今使えません。",
      weak: "苦手なマスを練習（{n}）", again: "もう一度", other: "選び直す", close: "閉じる",
      rules: "ハート3つ · 1問 {s} 秒 · 速く答えるとボーナス、長い連続はさらにボーナス。", legend: "緑 = 正解 · 金 = 出題中 · 赤 = 不正解",
      hearts: "ハート {n}/3", recIs: "あなたの記録：{n}", weakTitle: "苦手なマス", none: "何も選ばれていません。" },
    pt: { frage: "Pergunta {a} de {b}", name: "Caça à matriz", go: "Vamos lá!", choice: "4 opções", type: "Escrever", pts: "Pontos", streak: "Sequência", rec: "Recorde",
      fields: "{a} de {b} casas", left: "faltam {n} s", fast: "mais rápido = mais pontos", ok: "Verificar", ph: "Escreva a resposta",
      wrong: "Quase – a resposta é: {a}", timeUp: "O tempo acabou – a resposta é: {a}", gain: "+{p} · tempo +{z} · sequência +{s}", mega: " · mega +5",
      over: "Rodada terminada", newRec: "Novo recorde!", sum: "{c} certas · maior sequência {s}", tabGrp: "Grupo", tabGlobal: "Global", tabMe: "Eu",
      empty: "Ainda não há entradas – seja o primeiro!", login: "Entre na conta para o ranking.", load: "Carregando …", err: "Ranking indisponível no momento.",
      weak: "Treinar casas fracas ({n})", again: "De novo", other: "Mudar seleção", close: "Fechar",
      rules: "3 corações · {s} s por pergunta · responder rápido dá pontos extra, sequências longas ainda mais.", legend: "Verde = certo · dourado = pergunta atual · vermelho = errado",
      hearts: "{n} de 3 corações", recIs: "Seu recorde: {n}", weakTitle: "Casas fracas", none: "Nada selecionado." },
    it: { frage: "Domanda {a} di {b}", name: "Caccia alla matrice", go: "Si parte", choice: "4 proposte", type: "Scrivi tu", pts: "Punti", streak: "Serie", rec: "Record",
      fields: "{a} campi su {b}", left: "ancora {n} s", fast: "veloce = più punti", ok: "Controlla", ph: "Scrivi la risposta",
      wrong: "Purtroppo sbagliato – giusto è: {a}", timeUp: "Tempo scaduto – giusto è: {a}", gain: "+{p} · tempo +{z} · serie +{s}", mega: " · Mega +5",
      over: "Turno finito", newRec: "Nuovo record!", sum: "{c} giuste · serie più lunga {s}", tabGrp: "Gruppo", tabGlobal: "Globale", tabMe: "Io",
      empty: "Ancora nessuna voce – sii il primo!", login: "Per la classifica accedi.", load: "Caricamento …", err: "Classifica al momento non raggiungibile.",
      weak: "Allena i campi deboli ({n})", again: "Ancora", other: "Altra scelta", close: "Chiudi",
      rules: "3 cuori · {s} s per domanda · rispondere in fretta dà punti extra, le serie lunghe ancora di più.", legend: "Verde = giusto · oro = chiesto ora · rosso = sbagliato",
      hearts: "{n} cuori su 3", recIs: "Il tuo record: {n}", weakTitle: "Campi deboli", none: "Nessun campo scelto." }
  };
  Object.assign(TX.de, {"spkOn": "Vorlesen ist an – antippen zum Ausschalten", "spkOff": "Vorlesen ist aus – antippen zum Einschalten", "best": "Bestenliste"});
  Object.assign(TX.en, {"spkOn": "Read-aloud is on – tap to turn off", "spkOff": "Read-aloud is off – tap to turn on", "best": "Leaderboard"});
  Object.assign(TX.es, {"spkOn": "Lectura en voz alta activada – toca para desactivar", "spkOff": "Lectura en voz alta desactivada – toca para activar", "best": "Clasificación"});
  Object.assign(TX.zh, {"spkOn": "朗读已开启 – 点击关闭", "spkOff": "朗读已关闭 – 点击开启", "best": "排行榜"});
  Object.assign(TX.fr, {"spkOn": "Lecture à voix haute activée – touche pour désactiver", "spkOff": "Lecture à voix haute désactivée – touche pour activer", "best": "Classement"});
  Object.assign(TX.ru, {"spkOn": "Озвучка включена – нажми, чтобы выключить", "spkOff": "Озвучка выключена – нажми, чтобы включить", "best": "Таблица рекордов"});
  Object.assign(TX.ar, {"spkOn": "القراءة بصوت عالٍ مفعّلة – اضغط للإيقاف", "spkOff": "القراءة بصوت عالٍ متوقفة – اضغط للتشغيل", "best": "قائمة المتصدرين"});
  Object.assign(TX.ja, {"spkOn": "読み上げオン – タップでオフ", "spkOff": "読み上げオフ – タップでオン", "best": "ランキング"});
  Object.assign(TX.pt, {"spkOn": "Leitura em voz alta ligada – toque para desligar", "spkOff": "Leitura em voz alta desligada – toque para ligar", "best": "Ranking"});
// 06.12.2026: Vorlesen in drei Stufen (Aus · Nur Aufgabe · Aufgabe + Lösung)
Object.assign(TX.de, {"spkL": "Vorlesen", "spkX": "Aus", "spkQ": "Nur Aufgabe", "spkB": "Aufgabe + Lösung"});
Object.assign(TX.en, {"spkL": "Read aloud", "spkX": "Off", "spkQ": "Task only", "spkB": "Task + answer"});
Object.assign(TX.es, {"spkL": "Leer en voz alta", "spkX": "No", "spkQ": "Solo la tarea", "spkB": "Tarea + solución"});
Object.assign(TX.zh, {"spkL": "朗读", "spkX": "关", "spkQ": "只读题目", "spkB": "题目 + 答案"});
Object.assign(TX.fr, {"spkL": "Lire à voix haute", "spkX": "Non", "spkQ": "Seulement la consigne", "spkB": "Consigne + solution"});
Object.assign(TX.ru, {"spkL": "Озвучка", "spkX": "Выкл.", "spkQ": "Только задание", "spkB": "Задание + ответ"});
Object.assign(TX.ar, {"spkL": "القراءة بصوت", "spkX": "إيقاف", "spkQ": "المهمة فقط", "spkB": "المهمة + الحل"});
Object.assign(TX.ja, {"spkL": "読み上げ", "spkX": "オフ", "spkQ": "問題だけ", "spkB": "問題＋答え"});
Object.assign(TX.pt, {"spkL": "Ler em voz alta", "spkX": "Não", "spkQ": "Só a tarefa", "spkB": "Tarefa + solução"});
Object.assign(TX.it, {"spkL": "Leggi ad alta voce", "spkX": "Off", "spkQ": "Solo il compito", "spkB": "Compito + soluzione"});
Object.assign(TX.it, {"spkOn": "La lettura ad alta voce è attiva – tocca per disattivarla", "spkOff": "La lettura ad alta voce è disattivata – tocca per attivarla", "best": "Classifica"});
  // 05.12.2026 (Wunsch Markus): Pause mit Punktabzug (wie Multiple Choice im Standardwortschatz: −3), doppelte Zeit mit
  // halben Punkten, Ende wenn alle Felder gefragt sind (mit Konfetti-Elefant, jubel.js)
  var TX2 = {
    de: { dbl: "Doppelte Zeit (½ Punkte)", pause: "Pause (−3 Punkte)", paused: "Pause – 3 Punkte abgezogen. Die Frage ist so lange verdeckt.", resume: "Weiter", allDone: "Alle Felder geschafft!", half: " · ½" },
    en: { dbl: "Double time (½ points)", pause: "Pause (−3 points)", paused: "Paused – 3 points deducted. The question is hidden meanwhile.", resume: "Continue", allDone: "All cells done!", half: " · ½" },
    es: { dbl: "Tiempo doble (½ puntos)", pause: "Pausa (−3 puntos)", paused: "Pausa – se restan 3 puntos. La pregunta queda oculta.", resume: "Seguir", allDone: "¡Todas las casillas hechas!", half: " · ½" },
    zh: { dbl: "双倍时间（½ 分）", pause: "暂停（−3 分）", paused: "已暂停——扣 3 分。暂停期间题目被遮住。", resume: "继续", allDone: "所有格子都完成了！", half: " · ½" },
    fr: { dbl: "Temps doublé (½ points)", pause: "Pause (−3 points)", paused: "Pause – 3 points retirés. La question est cachée pendant ce temps.", resume: "Continuer", allDone: "Toutes les cases faites !", half: " · ½" },
    ru: { dbl: "Двойное время (½ очков)", pause: "Пауза (−3 очка)", paused: "Пауза – минус 3 очка. Вопрос пока скрыт.", resume: "Дальше", allDone: "Все клетки пройдены!", half: " · ½" },
    ar: { dbl: "وقت مضاعف (½ النقاط)", pause: "إيقاف مؤقت (−3 نقاط)", paused: "إيقاف مؤقت – خُصمت 3 نقاط. السؤال مخفي خلال ذلك.", resume: "متابعة", allDone: "أنجزت كل الخانات!", half: " · ½" },
    ja: { dbl: "時間2倍（ポイント½）", pause: "一時停止（−3ポイント）", paused: "一時停止中――3ポイント減点。問題はその間かくれています。", resume: "つづける", allDone: "全部のマスをクリア！", half: " · ½" },
    pt: { dbl: "Tempo dobrado (½ pontos)", pause: "Pausa (−3 pontos)", paused: "Pausa – 3 pontos descontados. A pergunta fica escondida.", resume: "Continuar", allDone: "Todas as casas feitas!", half: " · ½" },
    it: { dbl: "Tempo doppio (½ punti)", pause: "Pausa (−3 punti)", paused: "Pausa – 3 punti in meno. La domanda resta nascosta.", resume: "Continua", allDone: "Tutte le caselle fatte!", half: " · ½" }
  };
  Object.keys(TX2).forEach(function(l){ if(TX[l]) Object.keys(TX2[l]).forEach(function(k){ TX[l][k] = TX2[l][k]; }); });
  var PAUSE_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var PLAY_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var HEART = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2.1 0 3.6 1.2 4.4 2.5C11.8 6.2 13.3 5 15.4 5 19 5 21.1 8.6 19.6 11.9 17.5 16.4 12 21 12 21z"/></svg>';
  var FLAME = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>';
  var SPK_ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var SPK_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6"/></svg>';
  var X = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var cfg = null, G = null, el = null, tick = 0;
  function L(){ var u = cfg && cfg.ui ? cfg.ui() : "de"; return TX[u] ? u : "de"; }
  function t(k, v){ var s = TX[L()][k] != null ? TX[L()][k] : TX.de[k]; if(v) Object.keys(v).forEach(function(n){ s = s.split("{" + n + "}").join(v[n]); }); return s; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function num(n){ try { return Number(n).toLocaleString(L()); } catch(e){ return String(n); } }
  function shuffle(a){ for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function now(){ return performance.now(); }
  function mode(){ try { return localStorage.getItem("mhMode:" + cfg.app) === "type" ? "type" : "choice"; } catch(e){ return "choice"; } }
  function setMode(m){ try { localStorage.setItem("mhMode:" + cfg.app, m); } catch(e){} }
  // 🆕 01.12.2026: Vorlesen der richtigen Lösung (an/aus je Spiel auf diesem Gerät) und Fehlerton
  function spkOn(){ try { return localStorage.getItem("mhSpeak:" + cfg.app) !== "0"; } catch(e){ return true; } }
  // 06.12.2026: drei Stufen – "both" (Aufgabe + Lösung, Standard), "q" (nur Aufgabe), aus = mhSpeak "0"
  function spkMode(){ if(!spkOn()) return "off"; try { return localStorage.getItem("mhSpeakMode:" + cfg.app) === "q" ? "q" : "both"; } catch(e){ return "both"; } }
  function spkBtn(){
    var m = spkMode(), o = function(v, k){ return '<option value="' + v + '"' + (m === v ? " selected" : "") + ">" + esc(t(k)) + "</option>"; };
    return '<label class="mh-x mh-spk mh-spksel' + (m === "off" ? " off" : "") + '" title="' + esc(t("spkL")) + '">' + (m === "off" ? SPK_OFF : SPK_ON) +
      '<select data-spk="1" aria-label="' + esc(t("spkL")) + '">' + o("off", "spkX") + (cfg.sayQAny === false ? "" : o("q", "spkQ")) + o("both", "spkB") + "</select></label>";
  }
  function spkSet(m){
    try { localStorage.setItem("mhSpeak:" + cfg.app, m === "off" ? "0" : "1"); if(m !== "off") localStorage.setItem("mhSpeakMode:" + cfg.app, m); } catch(e){}
    if(m === "off") try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
    var w = el && el.querySelector(".mh-spksel"); if(w) w.outerHTML = spkBtn();
  }
  function sayRight(c){
    if(spkMode() !== "both" || !cfg.say) return;
    try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
    try { cfg.say(c.say || c.answer, c); } catch(e){}
  }
  function busy(){ try { return cfg.busy ? cfg.busy() : !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)); } catch(e){ return false; } }
  function sayAsk(c){
    var t0 = now();
    (function go(){
      if(!G || !G.playing || G.cell !== c || G.lock) return;
      if(busy() && now() - t0 < 3000){ setTimeout(go, 120); return; }
      try { cfg.say(c.sayQ, c); } catch(e){}
    })();
  }
  var actx = null;
  function errSound(){
    if(cfg && cfg.errSound){ try { cfg.errSound(); return; } catch(e){} }   // z. B. Konjugation: derselbe Ton wie Multiple Choice
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === "suspended") actx.resume();
      var t0 = actx.currentTime;
      [[330, 0], [220, 0.13]].forEach(function(n){
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = "square"; o.frequency.setValueAtTime(n[0], t0 + n[1]);
        g.gain.setValueAtTime(0.0001, t0 + n[1]); g.gain.exponentialRampToValueAtTime(0.12, t0 + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(t0 + n[1]); o.stop(t0 + n[1] + 0.22);
      });
    } catch(e){}
  }
  function recKey(){ return "mhRec:" + cfg.app + ":" + cfg.variant().key + ":" + mode() + (tf() >= 2 ? ":d" : ""); }   // doppelte Zeit (eigener Schalter oder Einmaleins-Einstellung): eigener Rekord, halbe Punkte
  function rec(){ try { return parseInt(localStorage.getItem(recKey()), 10) || 0; } catch(e){ return 0; } }

  function css(){
    if(document.getElementById("mhCss")) return;
    var s = document.createElement("style"); s.id = "mhCss";
    s.textContent =
      ".mh-ov{position:fixed;inset:0;z-index:2147482000;background:rgba(11,30,63,.55);overflow-y:auto;display:flex;justify-content:center;align-items:flex-start;padding:10px;box-sizing:border-box;font-family:Inter,system-ui,sans-serif}" +
      ".mh-card{width:100%;max-width:760px;margin:auto 0;background:#F4F7FC;color:#0B1E3F;border-radius:20px;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.35)}" +
      // 🆕 02.12.2026 (Wunsch Markus): Spielfenster fast so groß wie der Bildschirm, am PC Matrix links und Frage rechts
      ".mh-card.play{max-width:1180px;min-height:calc(100vh - 20px);min-height:calc(100dvh - 20px);display:flex;flex-direction:column}.mh-card.play .mh-body{flex:1}" +
      ".mh-side{display:flex;flex-direction:column;gap:12px;min-width:0}" +
      "@media (min-width:900px){.mh-card.play .mh-body{flex-direction:row;align-items:flex-start;gap:16px;padding:16px 18px 18px}.mh-card.play .mh-body>.mh-box{flex:1.25;min-width:0}.mh-card.play .mh-side{flex:1}" +
        ".mh-card.play .mh-grid{font-size:16px;gap:6px}.mh-card.play .mh-gh{font-size:14px}.mh-card.play .mh-c{padding:10px 4px;min-height:22px}.mh-card.play .mh-grid.compact{max-width:420px;gap:4px}.mh-card.play .mh-grid.compact .mh-c{padding:0}" +
        ".mh-card.play .mh-opt{min-height:68px;font-size:22px}.mh-card.play .mh-q-t{font-size:26px}.mh-card.play .mh-q-t.big{font-size:52px}.mh-card.play .mh-mx-h b{font-size:24px}}" +
      ".mh-gwrap{overflow-x:auto;-webkit-overflow-scrolling:touch}" +
      ".mh-q-v{font-family:Fredoka,Inter,sans-serif;font-size:38px;font-weight:600;line-height:1.1;color:#1E6FE8;overflow-wrap:anywhere}.mh-ov.night .mh-q-v{color:#9CC3FF}" +
      ".mh-head{background:#0B1E3F;color:#fff;padding:12px 14px;display:flex;flex-direction:column;gap:10px}" +
      ".mh-top{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      ".mh-title{font-family:Fredoka,Inter,sans-serif;font-size:19px;font-weight:600}.mh-title span{color:#F5A623}" +
      ".mh-spksel{width:auto!important;gap:4px;padding:0 4px 0 8px!important}.mh-spksel select{border:0!important;background:transparent!important;color:#fff!important;font:600 13px Inter,system-ui,sans-serif!important;cursor:pointer;max-width:130px;outline:none;box-shadow:none!important;padding:2px 0!important;margin:0!important;height:auto!important;min-height:0!important;width:auto!important;-webkit-appearance:menulist;appearance:auto}.mh-spksel select option{color:#14213d;background:#fff}" +
      ".mh-x{width:44px;height:44px;border-radius:12px;border:2px solid #5B6F93;background:transparent;color:#fff;display:flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;box-shadow:none}" +
      ".mh-tr{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}.mh-btns{display:flex;gap:6px}.mh-spk.off{color:#9AA8C2;border-color:#3B5683}.mh-x:focus-visible{outline:3px solid #F5A623;outline-offset:2px}" +
      ".mh-hearts{display:flex;gap:3px}.mh-hearts svg{fill:#E5484D}.mh-hearts .lost svg{fill:none;stroke:#7F93B5;stroke-width:2}" +
      ".mh-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}" +
      ".mh-stat{background:#142B55;border-radius:12px;padding:6px 8px;text-align:center}.mh-stat small{display:block;font-size:11px;color:#C3D0E6;font-weight:600}" +
      ".mh-stat b{font-family:Fredoka,Inter,sans-serif;font-size:22px;font-weight:600;display:inline-flex;align-items:center;gap:4px}.mh-st-s b{color:#FFB547}.mh-st-r b{color:#3BEAD6}" +
      ".mh-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:12px}" +
      ".mh-box{background:#fff;border:1.5px solid #B0B0B8;border-radius:16px;padding:10px}" +
      ".mh-mx-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:0 2px 6px}.mh-mx-h b{font-family:Fredoka,Inter,sans-serif;font-size:18px}.mh-mx-h span{font-size:12px;color:#4A5568;font-weight:600}" +
      ".mh-grid{display:grid;gap:4px;font-size:12.5px}.mh-gh{font-weight:700;color:#4A5568;text-align:center;font-size:11.5px;overflow-wrap:anywhere}.mh-rl{font-weight:600;align-self:center;overflow-wrap:anywhere}" +
      ".mh-c{border-radius:8px;padding:6px 3px;text-align:center;background:#F0F2F6;color:#5B6478;overflow-wrap:anywhere;min-height:16px}" +
      ".mh-c.ok{background:#DDF5E5;color:#14612F;font-weight:600}.mh-c.bad{background:#FDE2E3;color:#A1262B;font-weight:600}.mh-c.mh-hot{background:#E5484D;color:#fff}.mh-ov.night .mh-c.mh-hot{background:#C4373C;color:#fff}.mh-c.cur{background:#FFF1D6;color:#8A5300;outline:2px solid #F5A623;font-weight:700}" +
      ".mh-grid.compact{gap:3px;max-width:260px;margin:0 auto}.mh-grid.compact .mh-c{padding:0;aspect-ratio:1;min-height:0;border-radius:4px;background:#E3E8F2}" +
      ".mh-grid.compact .mh-c.ok{background:#5CC985}.mh-grid.compact .mh-c.bad{background:#E5484D}.mh-grid.compact .mh-c.cur{background:#F5A623;outline:2px solid #8A5300}" +
      ".mh-q{background:#fff;border:2px solid #F5A623;border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;position:relative}" +
      ".mh-q-l{font-size:13px;color:#4A5568;font-weight:600}.mh-q-t{font-family:Fredoka,Inter,sans-serif;font-size:24px;font-weight:600;line-height:1.2;overflow-wrap:anywhere}.mh-q-t.big{font-size:40px;text-align:center}" +
      ".mh-bar{height:10px;background:#E3E8F2;border-radius:999px;overflow:hidden}.mh-bar i{display:block;height:100%;background:#17C3B2;border-radius:999px}.mh-bar i.low{background:#E5484D}" +
      ".mh-bar-t{display:flex;justify-content:space-between;font-size:12px;color:#4A5568}" +
      ".mh-gain{position:absolute;right:12px;top:-14px;background:#22A35A;color:#fff;font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px}" +
      ".mh-fb{font-weight:700;font-size:15px;color:#A1262B;background:#FDE2E3;border-radius:12px;padding:8px 10px}" +
      ".mh-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}" +
      ".mh-opt{min-height:56px;border-radius:16px;border:2px solid #1E6FE8;background:#fff;color:#0B1E3F;font-family:Fredoka,Inter,sans-serif;font-size:19px;font-weight:500;cursor:pointer;margin:0;padding:6px;box-shadow:none;width:auto;overflow-wrap:anywhere}" +
      ".mh-opt:hover{background:#EAF2FF}.mh-opt.right{background:#22A35A;border-color:#22A35A;color:#fff}.mh-opt.wrongp{background:#E5484D;border-color:#E5484D;color:#fff}" +
      ".mh-type{display:flex;gap:8px}.mh-type input{flex:1;min-width:0;min-height:52px;border-radius:14px;border:2px solid #8792A6;padding:0 12px;font-size:19px;background:#fff;color:#0B1E3F;box-sizing:border-box}" +
      ".mh-type button,.mh-btn{min-height:52px;border-radius:14px;border:2px solid #1E6FE8;background:#1E6FE8;color:#fff;font-weight:700;font-size:16px;padding:0 16px;cursor:pointer;margin:0;box-shadow:none;width:auto}" +
      ".mh-btn.sec{background:#fff;color:#1E6FE8}.mh-btn.teal{background:#17C3B2;border-color:#17C3B2;color:#062A26}.mh-btn.red{background:#E5484D;border-color:#E5484D}" +
      ".mh-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}" +
      ".mh-chip{padding:8px 14px;border-radius:999px;border:1.5px solid #8792A6;background:#fff;color:#0B1E3F;font-weight:600;font-size:14px;cursor:pointer;margin:0;box-shadow:none;width:auto;min-height:40px}.mh-chip.on{background:#1E6FE8;border-color:#1E6FE8;color:#fff}" +
      ".mh-ov .mh-note{font-size:13px;color:#4A5568;text-align:center;margin:0}" +
      ".mh-end-h{background:#0B1E3F;color:#fff;padding:16px;text-align:center;display:flex;flex-direction:column;gap:4px}" +
      ".mh-end-h small{color:#C3D0E6;font-weight:600;font-size:13px}.mh-big{font-family:Fredoka,Inter,sans-serif;font-size:44px;font-weight:600;line-height:1.05}.mh-big span{font-size:20px;color:#C3D0E6}" +
      ".mh-badges{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;font-size:13px}.mh-badges span{padding:4px 10px;border-radius:999px;background:#142B55}.mh-badges .gold{background:#F5A623;color:#3A2400;font-weight:700}" +
      ".mh-lb{display:flex;flex-direction:column;gap:6px}.mh-lb-row{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px}.mh-lb-row.me{background:#FFF1D6;outline:1.5px solid #F5A623}" +
      ".mh-lb-row .n{width:24px;font-weight:700;color:#4A5568}.mh-lb-row .nm{flex:1;font-weight:600;overflow-wrap:anywhere}.mh-lb-row .sc{font-family:Fredoka,Inter,sans-serif;font-size:17px;font-weight:600}" +
      ".mh-acts{display:flex;flex-direction:column;gap:8px}.mh-acts2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}" +
      ".mh-ov.night .mh-card{background:#0E1628;color:#EEF2FF}.mh-ov.night .mh-box,.mh-ov.night .mh-q{background:#141C2F;color:#EEF2FF;border-color:#6F7A90}.mh-ov.night .mh-q{border-color:#F5A623}" +
      ".mh-ov.night .mh-q-l,.mh-ov.night .mh-bar-t,.mh-ov.night .mh-note,.mh-ov.night p.mh-note,.mh-ov.night .mh-mx-h span,.mh-ov.night .mh-gh,.mh-ov.night .mh-lb-row .n{color:#C8D4EE}" +
      ".mh-ov.night .mh-rl{color:#EEF2FF}.mh-ov.night .mh-c{background:#1F2A3D;color:#AEB9CF}.mh-ov.night .mh-c.ok{background:#173D27;color:#A8F0C1}.mh-ov.night .mh-c.bad{background:#4A1D22;color:#FFC2C6}.mh-ov.night .mh-c.cur{background:#4A3510;color:#FFD98A}" +
      ".mh-ov.night .mh-opt,.mh-ov.night .mh-chip,.mh-ov.night .mh-type input,.mh-ov.night .mh-btn.sec{background:#141C2F;color:#EEF2FF;border-color:#9CC3FF}.mh-ov.night .mh-chip.on{background:#1E6FE8;color:#fff}" +
      ".mh-ov.night .mh-bar{background:#26344C}.mh-ov.night .mh-lb-row.me{background:#4A3510;color:#FFE9B8}.mh-ov.night .mh-fb{background:#4A1D22;color:#FFC2C6}" +
      "html.mh-open .ms-home-btn{display:none!important}" +
      "@media (min-width:421px){.mh-ov{padding-right:58px}}" +
      ".mh-pause.on{color:#F5C54A}.mh-paused{text-align:center;border-color:#F5A623}.mh-paused .mh-btn{display:inline-flex;align-items:center;gap:6px;justify-content:center}" +
      "@media (max-width:420px){.mh-ov{padding:0}.mh-card,.mh-card.play{border-radius:0;min-height:100vh;min-height:100dvh}.mh-opt{font-size:17px}.mh-grid{font-size:11.5px}.mh-q-v{font-size:32px}" +
        ".mh-gwrap .mh-grid{gap:3px;font-size:10.5px}.mh-gwrap .mh-gh{font-size:9.5px;overflow-wrap:break-word;hyphens:auto}.mh-gwrap .mh-c{padding:5px 2px;border-radius:6px}.mh-gwrap .mh-rl{font-size:11px}}" +
      "@media (prefers-reduced-motion:no-preference){.mh-gain{animation:mhPop .9s ease-out forwards}@keyframes mhPop{0%{transform:translateY(6px);opacity:0}20%{transform:none;opacity:1}80%{opacity:1}100%{opacity:0}}}";
    document.head.appendChild(s);
  }
  // auch im Fenster darüber (Konjugation läuft in vocabBoss in einem iframe – dort liegt die Zoomleiste der Hauptseite)
  function openFlag(on){
    document.documentElement.classList.toggle("mh-open", on);
    try { if(window.parent !== window && window.parent.document) window.parent.document.documentElement.classList.toggle("mh-open", on); } catch(e){}
  }
  function shell(){
    css();
    if(!el){
      el = document.createElement("div"); el.className = "mh-ov"; el.id = "mhOv";
      el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
      document.body.appendChild(el);
      openFlag(true);   // Zoomleiste/Haus-Knopf ausblenden, solange offen
      el.addEventListener("click", onClick);
      el.addEventListener("change", function(e){ if(e.target && e.target.matches && e.target.matches("select[data-spk]")){ spkSet(e.target.value); try { e.target.blur(); } catch(x){} } });
      el.addEventListener("keydown", function(e){ if(e.key === "Enter" && e.target.classList.contains("mh-in")){ e.preventDefault(); submitType(); } if(e.key === "Escape") close(); });
    }
    el.classList.toggle("night", !!(cfg.night && cfg.night()));
    el.dir = L() === "ar" ? "rtl" : "ltr";
    el.setAttribute("aria-label", t("name"));
    return el;
  }
  function hearts(){
    var h = '<div class="mh-hearts" role="img" aria-label="' + esc(t("hearts", { n: G.lives })) + '">';
    for(var i = 0; i < 3; i++) h += '<span class="' + (i < G.lives ? "" : "lost") + '">' + HEART + "</span>";
    return h + "</div>";
  }
  function head(){
    // Titel links, rechts oben: (Herzen) · Vorlesen · Schließen – Kreuz immer ganz rechts
    return '<div class="mh-head"><div class="mh-top"><div class="mh-title">' + esc(t("name")) + ' · <span>' + esc(cfg.title) + "</span></div>" +
      '<span class="mh-tr">' + (G && G.playing ? hearts() : "") + '<span class="mh-btns">' + (G && G.playing ? '<button type="button" class="mh-x mh-pause' + (G.paused ? " on" : "") + '" data-a="pause" title="' + esc(G.paused ? t("resume") : t("pause")) + '" aria-label="' + esc(G.paused ? t("resume") : t("pause")) + '" aria-pressed="' + !!G.paused + '">' + (G.paused ? PLAY_SVG : PAUSE_SVG) + "</button>" : "") + (cfg.say ? spkBtn() : "") + '<button type="button" class="mh-x" data-a="close" aria-label="' + esc(t("close")) + '">' + X + "</button></span></span></div>" +
      (G && G.playing ? '<div class="mh-stats"><div class="mh-stat"><small>' + esc(t("pts")) + '</small><b id="mhPts">' + num(G.pts) + '</b></div>' +
        '<div class="mh-stat mh-st-s"><small>' + esc(t("streak")) + "</small><b>" + FLAME + num(G.combo) + '</b></div>' +
        '<div class="mh-stat mh-st-r"><small>' + esc(t("rec")) + "</small><b>" + num(Math.max(rec(), G.pts)) + "</b></div></div>" : "") + "</div>";
  }

  // ---------- Start ----------
  function startScreen(){
    G = null; stopTick();
    var e = shell(), m = mode(), v = cfg.variant();
    e.innerHTML = '<div class="mh-card">' + head() + '<div class="mh-body">' +
      '<div class="mh-box" style="text-align:center"><div class="mh-q-l">' + esc(v.label) + "</div>" +
      '<div class="mh-q-t" style="margin:4px 0">' + esc(t("recIs", { n: num(rec()) })) + "</div>" +
      '<p class="mh-note">' + esc(t("rules", { s: (m === "type" ? 12 : 8) * tf() })) + "</p></div>" +
      '<div class="mh-chips" role="group"><button type="button" class="mh-chip' + (m === "choice" ? " on" : "") + '" data-a="mode" data-m="choice" aria-pressed="' + (m === "choice") + '">' + esc(t("choice")) + "</button>" +
      '<button type="button" class="mh-chip' + (m === "type" ? " on" : "") + '" data-a="mode" data-m="type" aria-pressed="' + (m === "type") + '">' + esc(t("type")) + "</button></div>" +
      (dblOk() ? '<div class="mh-chips" role="group"><button type="button" class="mh-chip' + (dbl() ? " on" : "") + '" data-a="dbl" aria-pressed="' + dbl() + '">⏱ ' + esc(t("dbl")) + "</button></div>" : "") +
      '<button type="button" class="mh-btn" data-a="go" style="min-height:56px;font-size:19px">' + esc(t("go")) + " ▶</button>" +
      '<p class="mh-note">' + esc(t("legend")) + "</p>" +
      // 🆕 01.12.2026: Bestenliste schon vor dem Spiel
      (cfg.board ? '<div class="mh-box" id="mhBoard"></div>' : "") + "</div></div>";
    var b = e.querySelector('[data-a="go"]'); if(b) b.focus();
    if(cfg.board) loadBoard(boardScope());
  }
  function begin(weak){
    var src = cfg.newRound(!!weak);
    // 15.12.2026: src.total = Zahl aller Felder der Runde (optional) → Anzeige „Frage x von y“
    G = { src: src, weak: !!weak, mode: mode(), dbl: tf() >= 2, paused: false, complete: false, pts: 0, combo: 0, best: 0, right: 0, lives: 3, playing: true, mx: null, order: [], pos: 0, cell: null, lock: false, sent: 0, nr: 0, total: src && src.total > 0 ? src.total : 0 };
    if(!nextMatrix()){ G = null; startScreen(); var e = el.querySelector(".mh-note"); if(e) e.textContent = t("none"); return; }
    ask();
  }
  function nextMatrix(){
    var m = G.src && G.src.next ? G.src.next() : null;
    if(!m || !m.cells || !m.cells.length) return false;
    m.cells.forEach(function(c){ c.st = ""; });
    G.mx = m; G.order = shuffle(m.cells.slice()); G.pos = 0;
    return true;
  }
  // 03.12.2026: cfg.timeFactor() (z. B. 2 = doppelte Antwortzeit, Einmaleins)
  function dblOk(){ return !cfg.timeFactor; }   // Spiele mit eigener Zeit-Einstellung (Einmaleins) zeigen den Schalter nicht
  function dbl(){ if(!dblOk()) return false; try { return localStorage.getItem("mhDbl:" + cfg.app) === "1"; } catch(e){ return false; } }
  function tf(){ var b = 1; try { var f = cfg.timeFactor ? Number(cfg.timeFactor()) : 1; b = f > 0 ? f : 1; } catch(e){} return b * (dbl() ? 2 : 1); }
  function limit(c){
    if(G.mode !== "type") return 8 * tf();
    return Math.min(30, 12 + Math.floor(String(c.answer).length / 10)) * tf();
  }
  function ask(){
    if(G.pos >= G.order.length){ if(!nextMatrix()){ G.complete = true; end(); return; } }
    var c = G.order[G.pos];
    G.cell = c; c.st = "cur"; G.lock = false; G.nr++;
    G.max = limit(c); G.t0 = now(); G.fb = "";
    var opts = [];
    if(G.mode === "choice"){
      var seen = {}; seen[String(c.answer).toLowerCase()] = 1; opts = [c.answer];
      // zuerst pool, erst wenn das nicht für 4 reicht pool2 (z. B. Konjugation: andere als die gewählten Zeitformen)
      [c.pool, c.pool2].forEach(function(pl){ shuffle((pl || []).slice()).forEach(function(p){ var k = String(p).toLowerCase(); if(opts.length < 4 && !seen[k] && p){ seen[k] = 1; opts.push(p); } }); });
      shuffle(opts);
    }
    G.opts = opts;
    render();
    startTick();
    // 🆕 01.12.2026: Aufgabe vorlesen, falls das Spiel eine Vorlese-Fassung liefert (Einmaleins: „7 mal 8“)
    // 02.12.: erst wenn die vorgelesene Lösung der letzten Frage fertig ist (höchstens 3 s warten), sonst würde sie abgeschnitten
    if(c.sayQ && spkOn() && cfg.say) sayAsk(c);
  }
  function cellHtml(c){
    var txt = c.st === "ok" || c.st === "bad" ? c.answer : (c.st === "cur" ? "?" : "");   // 05.12.: leere Felder ohne Punkt
    return '<div class="mh-c ' + c.st + '">' + (cfg.compact ? "" : esc(txt)) + "</div>";
  }
  function matrixHtml(){
    var m = G.mx, done = m.cells.filter(function(c){ return c.st === "ok" || c.st === "bad"; }).length;
    var h = '<div class="mh-box"><div class="mh-mx-h"><b>' + esc(m.name || "") + "</b><span>" + (G.total ? '<b class="mh-frage">' + esc(t("frage", { a: num(Math.min(G.nr, G.total)), b: num(G.total) })) + "</b> · " : "") + esc(t("fields", { a: done, b: m.cells.length })) + "</span></div>";
    if(cfg.compact){
      h += '<div class="mh-grid compact" style="grid-template-columns:repeat(' + m.cols.length + ',minmax(0,1fr))" role="img" aria-label="' + esc(t("legend")) + '">';
      for(var r = 0; r < m.rows.length; r++) for(var k = 0; k < m.cols.length; k++){ var c = cellAt(r, k); h += c ? cellHtml(c) : '<div class="mh-c"></div>'; }
      return h + "</div></div>";
    }
    h += '<div class="mh-gwrap"><div class="mh-grid" style="grid-template-columns:minmax(58px,auto) repeat(' + m.cols.length + ',minmax(0,1fr))"><div></div>';
    m.cols.forEach(function(cn){ h += '<div class="mh-gh">' + esc(cn) + "</div>"; });
    m.rows.forEach(function(rn, r){
      h += '<div class="mh-rl">' + esc(rn) + "</div>";
      for(var k = 0; k < m.cols.length; k++){ var c = cellAt(r, k); h += c ? cellHtml(c) : '<div class="mh-c" style="visibility:hidden"></div>'; }
    });
    return h + "</div></div></div>";
  }
  function cellAt(r, k){ var m = G.mx; if(!m._idx){ m._idx = {}; m.cells.forEach(function(c){ m._idx[c.r + "," + c.c] = c; }); } return m._idx[r + "," + k]; }
  function render(){
    var e = shell(), c = G.cell;
    if(G.paused){
      e.innerHTML = '<div class="mh-card play">' + head() + '<div class="mh-body">' + matrixHtml() + '<div class="mh-side"><div class="mh-q mh-paused"><div class="mh-q-t">' + esc(t("paused")) + '</div>' +
        '<button type="button" class="mh-btn" data-a="pause" style="margin-top:12px">' + PLAY_SVG + " " + esc(t("resume")) + "</button></div></div></div></div>";
      var rb = e.querySelector('.mh-q [data-a="pause"]'); if(rb) rb.focus();
      return;
    }
    var h = '<div class="mh-card play">' + head() + '<div class="mh-body">' + matrixHtml() + '<div class="mh-side">';
    h += '<div class="mh-q">' + (G.gain ? '<div class="mh-gain">' + esc(G.gain) + "</div>" : "") +
      (c.head ? '<div class="mh-q-v" dir="auto">' + esc(c.head) + "</div>" : "") +
      (cfg.askBig ? "" : '<div class="mh-q-l">' + esc(cfg.askLabel ? cfg.askLabel(L()) : "") + "</div>") +
      '<div class="mh-q-t' + (cfg.askBig ? " big" : "") + '" dir="auto">' + esc(c.ask) + "</div>" +
      '<div class="mh-bar" role="img" aria-label="' + esc(t("left", { n: G.max })) + '"><i id="mhBar" style="width:100%"></i></div>' +
      '<div class="mh-bar-t"><span id="mhLeft">' + esc(t("left", { n: G.max })) + "</span><span>" + esc(t("fast")) + "</span></div></div>";
    if(G.fb) h += '<div class="mh-fb" role="status">' + esc(G.fb) + "</div>";
    if(G.mode === "choice"){
      h += '<div class="mh-opts">' + G.opts.map(function(o, i){ return '<button type="button" class="mh-opt" data-a="pick" data-i="' + i + '" dir="auto">' + esc(o) + "</button>"; }).join("") + "</div>";
    } else {
      h += '<div class="mh-type"><input class="mh-in" type="text" inputmode="' + (cfg.numeric ? "numeric" : "text") + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(t("ph")) + '" placeholder="' + esc(t("ph")) + '" dir="auto"><button type="button" data-a="type">' + esc(t("ok")) + "</button></div>";
    }
    h += '<p class="mh-note">' + esc(t("legend")) + "</p></div></div></div>";
    e.innerHTML = h;
    var inp = e.querySelector(".mh-in"); if(inp) inp.focus();
    // bei vielen Zeitformen auf schmalen Bildschirmen: gefragtes Feld in den sichtbaren Bereich schieben
    var gw = e.querySelector(".mh-gwrap"), cu = gw && gw.querySelector(".mh-c.cur");
    if(gw && cu && gw.scrollWidth > gw.clientWidth + 2){ var gr = gw.getBoundingClientRect(), cr = cu.getBoundingClientRect(); gw.scrollLeft += ((cr.left + cr.width / 2) - (gr.left + gr.width / 2)) / (gw.currentCSSZoom || 1); }   /* 08.12.2026 Zoom-Korrektur */
  }
  function startTick(){
    stopTick();
    tick = setInterval(function(){
      if(!G || !G.playing || G.lock || G.paused) return;
      var left = G.max - (now() - G.t0) / 1000;
      var bar = document.getElementById("mhBar"), lt = document.getElementById("mhLeft");
      if(bar){ bar.style.width = Math.max(0, left / G.max * 100) + "%"; bar.classList.toggle("low", left < 2.5); }
      if(lt) lt.textContent = t("left", { n: Math.max(0, Math.ceil(left)) });
      if(left <= 0) answer(null, true);
    }, 100);
  }
  function stopTick(){ clearInterval(tick); tick = 0; }
  function answer(val, timeout){
    if(!G || G.lock) return;
    G.lock = true;
    var c = G.cell, ok = !timeout && (G.mode === "choice" ? String(val) === String(c.answer) : cfg.check(val, c.answer, c));
    var left = G.max - (now() - G.t0) / 1000;
    if(ok){
      var bonus = left > 7 ? 3 : left > 4 ? 2 : left > 2 ? 1 : 0;
      G.combo++; G.best = Math.max(G.best, G.combo);
      var cb = Math.floor(G.combo / 2), mega = G.combo >= 25 ? 5 : 0, p = 1 + bonus + cb + mega;
      if(G.dbl) p = Math.ceil(p / 2);   // doppelte Zeit = halbe Punkte
      G.pts += p; G.right++;
      G.gain = t("gain", { p: p, z: bonus, s: cb }) + (mega ? t("mega") : "") + (G.dbl ? t("half") : "");
      c.st = "ok"; G.fb = "";
      if(cfg.onCorrect) try { cfg.onCorrect(1); } catch(e){}
    } else {
      G.combo = 0; G.lives--; c.st = "bad"; G.gain = "";
      G.fb = t(timeout ? "timeUp" : "wrong", { a: c.answer });
    }
    if(cfg.onAnswer) try { cfg.onAnswer(c, ok, G.mx); } catch(e){}
    if(!ok) errSound();
    sayRight(c);
    G.pos++;
    // Rückmeldung zeigen: Knöpfe einfärben, kurz warten
    if(G.mode === "choice"){
      el.querySelectorAll(".mh-opt").forEach(function(b){ var o = G.opts[+b.dataset.i]; if(String(o) === String(c.answer)) b.classList.add("right"); else if(String(o) === String(val)) b.classList.add("wrongp"); b.disabled = true; });
    }
    var wait = ok ? 450 : 1700;
    if(!ok){ var gEl = el.querySelector(".mh-gain"); if(gEl) gEl.remove(); var hs = el.querySelector(".mh-hearts"); if(hs) hs.outerHTML = hearts(); var fb = document.createElement("div"); fb.className = "mh-fb"; fb.setAttribute("role", "status"); fb.textContent = G.fb; var q = el.querySelector(".mh-q"); if(q && !el.querySelector(".mh-fb")) q.insertAdjacentElement("afterend", fb); }
    setTimeout(function(){
      if(!G || !G.playing) return;
      G.fb = "";
      if(G.lives <= 0){ end(); return; }
      ask();
    }, wait);
  }
  function togglePause(){
    if(!G || !G.playing) return;
    if(!G.paused){
      if(G.lock) return;
      G.paused = true; G.pauseLeft = G.max - (now() - G.t0) / 1000;
      stopTick();
      G.pts = Math.max(0, G.pts - 3);   // wie Pause im Standardwortschatz (game.js)
      try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
      render();
    } else {
      G.paused = false;
      G.t0 = now() - (G.max - G.pauseLeft) * 1000;
      render(); startTick();
    }
  }
  function submitType(){ var i = el && el.querySelector(".mh-in"); if(i && String(i.value).trim()) answer(i.value, false); }

  // ---------- Ende ----------
  function end(){
    stopTick();
    if(!G) return;
    G.playing = false;
    var old = rec(), isRec = !G.weak && G.pts > old;
    // 02.12.2026: längste Serie über alle Runden (vocabBoss: Sammel-Elefant „Matrix-Jäger“ ab 25)
    try { if(G.best > (parseInt(localStorage.getItem("mhBestStreak"), 10) || 0)) localStorage.setItem("mhBestStreak", String(G.best)); } catch(e){}
    if(isRec) try { localStorage.setItem(recKey(), String(G.pts)); } catch(e){}
    var v = cfg.variant(), wk = cfg.weakCount ? cfg.weakCount() : 0;
    var h = '<div class="mh-card"><div class="mh-end-h"><small>' + esc(t("over") + " · " + v.label) + "</small>" +
      '<div class="mh-big">' + num(G.pts) + " <span>" + esc(t("pts")) + "</span></div>" +
      '<div class="mh-badges">' + (G.complete ? '<span class="gold">★ ' + esc(t("allDone")) + "</span>" : "") + (isRec ? '<span class="gold">' + esc(t("newRec")) + "</span>" : "") + "<span>" + esc(t("sum", { c: num(G.right), s: num(G.best) })) + "</span></div></div>" +
      '<div class="mh-body"><div class="mh-acts">' +
      (wk ? '<button type="button" class="mh-btn red" data-a="weak">' + esc(t("weak", { n: wk })) + "</button>" : "") +
      '<div class="mh-acts2"><button type="button" class="mh-btn teal" data-a="again">' + esc(t("again")) + '</button><button type="button" class="mh-btn sec" data-a="close">' + esc(t("other")) + "</button></div></div>";
    if(cfg.board && !G.weak) h += '<div class="mh-box" id="mhBoard">' + boardTabs() + '<div class="mh-lb" id="mhLb"><p class="mh-note">' + esc(t("load")) + "</p></div></div>";
    if(cfg.endHtml) try { h += cfg.endHtml(); } catch(e){}
    h += "</div></div>";
    var e = shell(); e.innerHTML = h; e.scrollTop = 0;
    if(G.complete) jubel();
    var a = e.querySelector('[data-a="again"]'); if(a) a.focus();
    // Abgleich erst nach dem Eintragen in den Verlauf (board.submit schreibt mhHist)
    setTimeout(syncPush, 1500);
    if(cfg.board && !G.weak){
      var o = { score: G.pts, correct: G.right, mode: G.mode, variant: v.key };
      var p = null;
      try { p = G.pts > 0 ? cfg.board.submit(o) : null; } catch(err){}
      Promise.resolve(p).catch(function(){}).then(function(){ loadBoard(boardScope()); });
    }
  }
  function boardScopes(){ var s = (cfg.board.scopes || ["global", "me"]).slice(); if(s.indexOf("grp") >= 0 && !(cfg.board.grpLabel && cfg.board.grpLabel())) s.splice(s.indexOf("grp"), 1); return s; }
  var curScope = null;
  function boardScope(){ var s = boardScopes(); return curScope && s.indexOf(curScope) >= 0 ? curScope : s[0]; }
  function boardMode(){ return G ? G.mode : mode(); }
  function boardTabs(){
    var cur = boardScope();
    return '<div class="mh-chips" style="justify-content:flex-start;margin-bottom:6px" role="group">' + boardScopes().map(function(s){
      var lab = s === "grp" ? (cfg.board.grpLabel() || t("tabGrp")) : s === "global" ? t("tabGlobal") : t("tabMe");
      return '<button type="button" class="mh-chip' + (s === cur ? " on" : "") + '" data-a="scope" data-s="' + s + '" aria-pressed="' + (s === cur) + '">' + esc(lab) + "</button>";
    }).join("") + '</div><p class="mh-note" style="text-align:start">' + esc(cfg.variant().label + " · " + t(boardMode() === "type" ? "type" : "choice")) + "</p>";
  }
  function loadBoard(scope){
    curScope = scope;
    var box = document.getElementById("mhBoard"); if(!box) return;
    box.innerHTML = boardTabs() + '<div class="mh-lb" id="mhLb"><p class="mh-note">' + esc(t("load")) + "</p></div>" + (cfg.board.note ? '<div class="mh-bnote" style="margin-top:10px"></div>' : "");
    var lb = document.getElementById("mhLb");
    // 19.12.2026: optionaler Hinweis unter der Liste (Mathe-App: „So kommst du in die Bestenliste“ – Kopplung mit VocabBoss)
    if(cfg.board.note) try { cfg.board.note(box.querySelector(".mh-bnote")); } catch(e){}
    Promise.resolve().then(function(){ return cfg.board.top(scope, { mode: boardMode(), variant: cfg.variant().key }); }).then(function(rows){
      if(!lb.isConnected) return;
      if(rows === "login"){ lb.innerHTML = '<p class="mh-note">' + esc(t("login")) + "</p>"; return; }
      if(!rows || !rows.length){ lb.innerHTML = '<p class="mh-note">' + esc(t("empty")) + "</p>"; return; }
      lb.innerHTML = rows.slice(0, 10).map(function(r, i){ return '<div class="mh-lb-row' + (r.me ? " me" : "") + '"><span class="n">' + (r.rank || i + 1) + '</span><span class="nm">' + esc(r.name) + '</span><span class="sc">' + num(r.score) + "</span></div>"; }).join("");
    }, function(){ if(lb.isConnected) lb.innerHTML = '<p class="mh-note">' + esc(t("err")) + "</p>"; });
  }

  function onClick(e){
    var b = e.target.closest("[data-a]"); if(!b) { if(e.target === el && !(G && G.playing)) close(); return; }
    var a = b.dataset.a;
    if(a === "close") return close();
    if(a === "mode"){ setMode(b.dataset.m); return startScreen(); }
    if(a === "spk"){
      var on = !spkOn(); try { localStorage.setItem("mhSpeak:" + cfg.app, on ? "1" : "0"); } catch(e){}
      if(!on) try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
      b.outerHTML = spkBtn(); return;
    }
    if(a === "dbl"){ try { localStorage.setItem("mhDbl:" + cfg.app, dbl() ? "0" : "1"); } catch(e){} return startScreen(); }
    if(a === "pause") return togglePause();
    if(a === "go") return begin(false);
    if(a === "again") return begin(G && G.weak);
    if(a === "weak") return begin(true);
    if(a === "pick") return answer(G.opts[+b.dataset.i], false);
    if(a === "type") return submitType();
    if(a === "scope") return loadBoard(b.dataset.s);
  }
  // Konfetti-Elefant (jubel.js; wird bei Bedarf nachgeladen)
  function jubel(){
    function go(){ try { window.vbJubel({ img: cfg.jubelImg }); } catch(e){} }
    if(window.vbJubel) return go();
    var sc = document.createElement("script"); sc.src = "/jubel.js?v=20261207a"; sc.onload = go; document.head.appendChild(sc);
  }
  function close(){
    stopTick();
    // 03.12.2026: beim Schließen auch das Vorlesen beenden (hier, in vocabBoss und im Fenster darüber)
    try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
    try { if(typeof window.vbStopSpeech === "function") window.vbStopSpeech(); } catch(e){}
    try { if(window.parent !== window && typeof window.parent.vbStopSpeech === "function") window.parent.vbStopSpeech(); } catch(e){}
    var wasPlaying = G && G.playing;
    G = null;
    if(el){ el.remove(); el = null; }
    openFlag(false);
    if(cfg && cfg.onClose) try { cfg.onClose(wasPlaying); } catch(e){}
  }
  // ---------- Abgleich mit dem Konto (01.12.2026) ----------
  // Bündel = alles, was zu einem Spiel (app) auf diesem Gerät liegt: Rekorde (mhRec:app:…), Verlauf (mhHist:app),
  // Fehler-Matrix (mhErr:app:<sprache>). Zusammenführen: Rekord = Maximum, Verlauf = Vereinigung (neueste 200),
  // Fehler-Matrix = je Feld das Maximum von falsch/richtig.
  function lsGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function lsKeys(pre){ var out = []; try { for(var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if(k && k.indexOf(pre) === 0) out.push(k); } } catch(e){} return out; }
  function bundle(app){
    var b = { v: 1, rec: {}, hist: [], err: {} };
    lsKeys("mhRec:" + app + ":").forEach(function(k){ b.rec[k.slice(("mhRec:" + app + ":").length)] = parseInt(lsGet(k), 10) || 0; });
    try { b.hist = JSON.parse(lsGet("mhHist:" + app) || "[]") || []; } catch(e){}
    lsKeys("mhErr:" + app + ":").forEach(function(k){ try { b.err[k.slice(("mhErr:" + app + ":").length)] = JSON.parse(lsGet(k) || "{}"); } catch(e){} });
    return b;
  }
  function mergeBundle(app, s){
    if(!s || typeof s !== "object") return false;
    var changed = false;
    Object.keys(s.rec || {}).forEach(function(k){
      var key = "mhRec:" + app + ":" + k, a = parseInt(lsGet(key), 10) || 0, v = parseInt(s.rec[k], 10) || 0;
      if(v > a){ lsSet(key, String(v)); changed = true; }
    });
    if(Array.isArray(s.hist) && s.hist.length){
      var mine = []; try { mine = JSON.parse(lsGet("mhHist:" + app) || "[]") || []; } catch(e){}
      var seen = {}; mine.forEach(function(x){ seen[x.d + "|" + x.v + "|" + x.m + "|" + x.s] = 1; });
      s.hist.forEach(function(x){ if(x && x.d && !seen[x.d + "|" + x.v + "|" + x.m + "|" + x.s]){ mine.push(x); changed = true; } });
      mine.sort(function(a, b){ return a.d - b.d; });
      lsSet("mhHist:" + app, JSON.stringify(mine.slice(-200)));
    }
    Object.keys(s.err || {}).forEach(function(lang){
      var key = "mhErr:" + app + ":" + lang, d = {}; try { d = JSON.parse(lsGet(key) || "{}") || {}; } catch(e){}
      var src = s.err[lang] || {};
      Object.keys(src).forEach(function(v){ Object.keys(src[v] || {}).forEach(function(t){
        var x = src[v][t], c = (d[v] = d[v] || {})[t] = d[v] && d[v][t] || { w: [0, 0, 0, 0, 0, 0], o: [0, 0, 0, 0, 0, 0] };
        for(var p = 0; p < 6; p++){
          var w = (x.w && x.w[p]) || 0, o = (x.o && x.o[p]) || 0;
          if(w > c.w[p]){ c.w[p] = w; changed = true; }
          if(o > c.o[p]){ c.o[p] = o; changed = true; }
        }
      }); });
      lsSet(key, JSON.stringify(d));
    });
    return changed;
  }
  function syncPull(){
    if(!cfg || !cfg.sync) return Promise.resolve(false);
    var app = cfg.app;
    return Promise.resolve().then(function(){ return cfg.sync.pull(); }).then(function(s){ return mergeBundle(app, s); }).catch(function(){ return false; });
  }
  function syncPush(){
    if(!cfg || !cfg.sync) return;
    var app = cfg.app;
    // erst holen und zusammenführen (anderes Gerät könnte inzwischen gespielt haben), dann speichern
    syncPull().then(function(){ return cfg.sync.push(bundle(app)); }).catch(function(){});
  }

  window.MatrixHunt = {
    open: function(c){ cfg = c; startScreen(); syncPull().then(function(ch){ if(ch && el && !G) startScreen(); }); },
    bundle: bundle, mergeBundle: mergeBundle,
    close: close,
    isOpen: function(){ return !!el; },
    t: function(k, v){ return t(k, v); },
    TX: TX
  };
})();
