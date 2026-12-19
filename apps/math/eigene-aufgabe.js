// ============================================================
// eigene-aufgabe.js – 18.12.2026 (Wunsch Markus): einheitlicher Knopf „✏️ Eigene Aufgabe“
// Eigene Aufgabe eingeben → selbst lösen → prüfen lassen (2 Versuche) → Lösungsweg.
// Einbau in einer Kachel (nach deren eigenem Skript):
//   MS_EIGEN.einbauen(ortElement, {
//     felder: [{ k, label: fn|string, ph, breit, optionen: [[wert, label], …] }],   // Eingaben für die Aufgabe
//     hilfe: fn|string,                                                           // Erklärung über den Feldern
//     erstelle: function(werte){ return { aufgabe: HTML, fragen: [{ label, art, soll, … }], weg: HTML }; }
//       // wirft { meldung: "…" } bei ungültiger Eingabe
//   });
// Antwortarten (fragen[i].art):
//   "zahl"  – Zahl, Dezimalzahl (Komma oder Punkt) oder Bruch 3/4; soll = Zahl; optional einheit (nur Anzeige)
//   "menge" – Lösungsmenge (Zahlen mit ; trennen, Reihenfolge egal); soll = [Zahlen] ([] = keine Lösung → Knopf)
//   "term"  – Polynom in x (über /funktionen/kern.js, jede gleichwertige Schreibweise zählt);
//             soll = Polynom (FK); ohneKlammer: true → Antwort darf keine Klammer enthalten (ausmultipliziert)
//   "bruch" – wie "zahl", die Eingabe muss aber ein Bruch a/b sein (außer bei ganzen Zahlen)
//   Zusätze je Frage: toleranz (Zahl, z. B. 0.005 bei „auf 2 Stellen gerundet“), pruefe(roh) → true/false/null (eigene Regel), fehler (Meldung bei null)
//   "wahl"  – Auswahlliste (optionen [[wert, text], …]), soll = Wert
//   "text"  – genaue Antwort (Groß/Klein und Leerzeichen egal); soll = Text oder [Texte]
// Sprache: window.MS_MATH_LANG; Sprachwechsel über die Kachel (MS_LANG.apply) zeichnet die Karte neu.
// ============================================================
(function(){
  "use strict";
  var TX = {
    de: { bruch: "Bitte als Bruch eingeben, z. B. 3/4.", knopf: "✏️ Eigene Aufgabe", ok: "Übernehmen", pruefen: "Prüfen", loes: "Lösung zeigen", neu: "Andere eigene Aufgabe", richtig: "Richtig!", falsch: "Leider nicht. Richtig ist: {l}", noch: "Noch nicht richtig – versuch es noch einmal.", keine: "keine Lösung", weg: "Lösungsweg:", deine: "Deine Aufgabe:", leer: "Bitte alle Felder ausfüllen.", zahl: "Bitte eine Zahl eingeben (z. B. 12, −3,5 oder 3/4).", term: "Bitte einen Term mit x eingeben, z. B. 3x^2 − 2x + 1.", klammer: "Bitte ohne Klammern schreiben (ausmultipliziert).", hinweis: "Löse die Aufgabe selbst und tippe dein Ergebnis ein." },
    en: { bruch: "Please type it as a fraction, e.g. 3/4.", knopf: "✏️ My own exercise", ok: "Use it", pruefen: "Check", loes: "Show solution", neu: "Another own exercise", richtig: "Correct!", falsch: "Not quite. The correct answer is: {l}", noch: "Not right yet – try once more.", keine: "no solution", weg: "Solution:", deine: "Your exercise:", leer: "Please fill in all fields.", zahl: "Please type a number (e.g. 12, −3.5 or 3/4).", term: "Please type a term with x, e.g. 3x^2 − 2x + 1.", klammer: "Please write it without brackets (multiplied out).", hinweis: "Solve it yourself and type your result." },
    es: { bruch: "Escríbelo como fracción, p. ej. 3/4.", knopf: "✏️ Mi propio ejercicio", ok: "Usar", pruefen: "Comprobar", loes: "Ver solución", neu: "Otro ejercicio propio", richtig: "¡Correcto!", falsch: "No del todo. Lo correcto es: {l}", noch: "Todavía no – inténtalo otra vez.", keine: "sin solución", weg: "Solución:", deine: "Tu ejercicio:", leer: "Rellena todos los campos.", zahl: "Escribe un número (p. ej. 12, −3,5 o 3/4).", term: "Escribe un término con x, p. ej. 3x^2 − 2x + 1.", klammer: "Escríbelo sin paréntesis (desarrollado).", hinweis: "Resuélvelo tú y escribe tu resultado." },
    zh: { bruch: "请写成分数，例如 3/4。", knopf: "✏️ 自己出题", ok: "使用", pruefen: "检查", loes: "显示答案", neu: "再出一道", richtig: "正确！", falsch: "不太对。正确答案是：{l}", noch: "还不对——再试一次。", keine: "无解", weg: "解题过程：", deine: "你的题目：", leer: "请填写所有栏位。", zahl: "请输入一个数（例如 12、−3.5 或 3/4）。", term: "请输入含 x 的式子，例如 3x^2 − 2x + 1。", klammer: "请不用括号写（展开后）。", hinweis: "自己解题，然后输入结果。" },
    fr: { bruch: "Tape-le sous forme de fraction, p. ex. 3/4.", knopf: "✏️ Mon propre exercice", ok: "Utiliser", pruefen: "Vérifier", loes: "Voir la solution", neu: "Un autre exercice perso", richtig: "Exact !", falsch: "Pas tout à fait. La bonne réponse : {l}", noch: "Pas encore juste – essaie encore une fois.", keine: "pas de solution", weg: "Solution :", deine: "Ton exercice :", leer: "Remplis tous les champs.", zahl: "Tape un nombre (p. ex. 12, −3,5 ou 3/4).", term: "Tape une expression en x, p. ex. 3x^2 − 2x + 1.", klammer: "Écris-la sans parenthèses (développée).", hinweis: "Résous-le toi-même et tape ton résultat." },
    ru: { bruch: "Запиши дробью, напр. 3/4.", knopf: "✏️ Своё задание", ok: "Взять", pruefen: "Проверить", loes: "Показать решение", neu: "Другое своё задание", richtig: "Верно!", falsch: "Не совсем. Правильно: {l}", noch: "Пока неверно — попробуй ещё раз.", keine: "нет решений", weg: "Решение:", deine: "Твоё задание:", leer: "Заполни все поля.", zahl: "Введи число (напр. 12, −3,5 или 3/4).", term: "Введи выражение с x, напр. 3x^2 − 2x + 1.", klammer: "Запиши без скобок (раскрыв их).", hinweis: "Реши сам и введи ответ." },
    ar: { bruch: "اكتبه ككسر، مثل 3/4.", knopf: "✏️ تمريني الخاص", ok: "استخدام", pruefen: "تحقّق", loes: "عرض الحل", neu: "تمرين خاص آخر", richtig: "صحيح!", falsch: "ليس تمامًا. الإجابة الصحيحة: {l}", noch: "ليس صحيحًا بعد – حاول مرة أخرى.", keine: "لا حل", weg: "طريقة الحل:", deine: "تمرينك:", leer: "املأ كل الحقول من فضلك.", zahl: "اكتب عددًا (مثل 12 أو −3.5 أو 3/4).", term: "اكتب حدًّا جبريًا بـ x، مثل 3x^2 − 2x + 1.", klammer: "اكتبه بلا أقواس (بعد الفك).", hinweis: "حُلّه بنفسك واكتب النتيجة." },
    ja: { bruch: "分数で入力してください。例：3/4", knopf: "✏️ 自分の問題", ok: "使う", pruefen: "答え合わせ", loes: "解答を見る", neu: "別の自分の問題", richtig: "正解！", falsch: "おしい。正しい答え：{l}", noch: "まだ違います。もう一度やってみよう。", keine: "解なし", weg: "解き方：", deine: "あなたの問題：", leer: "すべての欄に入力してください。", zahl: "数を入力してください（例：12、−3.5、3/4）。", term: "x を使った式を入力してください。例：3x^2 − 2x + 1", klammer: "かっこを使わずに（展開して）書いてください。", hinweis: "自分で解いて、答えを入力しよう。" },
    pt: { bruch: "Digite como fração, ex. 3/4.", knopf: "✏️ Meu próprio exercício", ok: "Usar", pruefen: "Verificar", loes: "Mostrar solução", neu: "Outro exercício próprio", richtig: "Correto!", falsch: "Não exatamente. O certo é: {l}", noch: "Ainda não – tente mais uma vez.", keine: "sem solução", weg: "Resolução:", deine: "Seu exercício:", leer: "Preencha todos os campos.", zahl: "Digite um número (ex. 12, −3,5 ou 3/4).", term: "Digite um termo com x, ex. 3x^2 − 2x + 1.", klammer: "Escreva sem parênteses (desenvolvido).", hinweis: "Resolva você mesmo e digite o resultado." },
    it: { bruch: "Scrivilo come frazione, es. 3/4.", knopf: "✏️ Il mio esercizio", ok: "Usa", pruefen: "Verifica", loes: "Mostra la soluzione", neu: "Un altro esercizio mio", richtig: "Giusto!", falsch: "Non proprio. La risposta giusta è: {l}", noch: "Non ancora giusto – riprova ancora una volta.", keine: "nessuna soluzione", weg: "Soluzione:", deine: "Il tuo esercizio:", leer: "Compila tutti i campi.", zahl: "Scrivi un numero (es. 12, −3,5 o 3/4).", term: "Scrivi un’espressione con x, es. 3x^2 − 2x + 1.", klammer: "Scrivila senza parentesi (svolta).", hinweis: "Risolvilo da solo e scrivi il risultato." }
  };
  // 19.12.2026: „Meine Aufgaben“ und Link teilen
  var TXM = {
    de: { merk: "☆ Merken", gemerkt: "★ Gemerkt", teilen: "🔗 Link teilen", kopiert: "Link kopiert – du kannst ihn z. B. an deine Klasse schicken.", linkL: "Link zu dieser Aufgabe:", meine: "📚 Meine Aufgaben ({n})", ueben: "Üben", weg: "Entfernen", aus: "Aufgabe aus einem Link – viel Erfolg!", rOk: "zuletzt richtig", rNein: "zuletzt falsch", rNie: "noch nicht geprüft" },
    en: { merk: "☆ Save", gemerkt: "★ Saved", teilen: "🔗 Share link", kopiert: "Link copied – you can send it to your class, for example.", linkL: "Link to this exercise:", meine: "📚 My exercises ({n})", ueben: "Practise", weg: "Remove", aus: "Exercise from a link – good luck!", rOk: "last time right", rNein: "last time wrong", rNie: "not checked yet" },
    es: { merk: "☆ Guardar", gemerkt: "★ Guardado", teilen: "🔗 Compartir enlace", kopiert: "Enlace copiado: puedes enviarlo, por ejemplo, a tu clase.", linkL: "Enlace a este ejercicio:", meine: "📚 Mis ejercicios ({n})", ueben: "Practicar", weg: "Quitar", aus: "Ejercicio de un enlace – ¡suerte!", rOk: "la última vez bien", rNein: "la última vez mal", rNie: "aún sin comprobar" },
    zh: { merk: "☆ 收藏", gemerkt: "★ 已收藏", teilen: "🔗 分享链接", kopiert: "链接已复制——例如可以发给你的班级。", linkL: "本题链接：", meine: "📚 我的题目（{n}）", ueben: "练习", weg: "删除", aus: "来自链接的题目——祝你成功！", rOk: "上次正确", rNein: "上次错误", rNie: "还没检查" },
    fr: { merk: "☆ Enregistrer", gemerkt: "★ Enregistré", teilen: "🔗 Partager le lien", kopiert: "Lien copié – tu peux l’envoyer à ta classe, par exemple.", linkL: "Lien vers cet exercice :", meine: "📚 Mes exercices ({n})", ueben: "S’entraîner", weg: "Retirer", aus: "Exercice reçu par lien – bonne chance !", rOk: "juste la dernière fois", rNein: "faux la dernière fois", rNie: "pas encore vérifié" },
    ru: { merk: "☆ Сохранить", gemerkt: "★ Сохранено", teilen: "🔗 Поделиться ссылкой", kopiert: "Ссылка скопирована – её можно отправить, например, классу.", linkL: "Ссылка на это задание:", meine: "📚 Мои задания ({n})", ueben: "Решать", weg: "Удалить", aus: "Задание по ссылке – удачи!", rOk: "в прошлый раз верно", rNein: "в прошлый раз неверно", rNie: "ещё не проверено" },
    ar: { merk: "☆ حفظ", gemerkt: "★ محفوظ", teilen: "🔗 مشاركة الرابط", kopiert: "تم نسخ الرابط – يمكنك إرساله إلى صفك مثلًا.", linkL: "رابط هذا التمرين:", meine: "📚 تماريني ({n})", ueben: "تمرّن", weg: "إزالة", aus: "تمرين من رابط – بالتوفيق!", rOk: "صحيح في المرة الأخيرة", rNein: "خطأ في المرة الأخيرة", rNie: "لم يُفحص بعد" },
    ja: { merk: "☆ 保存", gemerkt: "★ 保存済み", teilen: "🔗 リンクを共有", kopiert: "リンクをコピーしました。たとえばクラスに送れます。", linkL: "この問題へのリンク：", meine: "📚 わたしの問題（{n}）", ueben: "練習", weg: "削除", aus: "リンクからの問題です。がんばって！", rOk: "前回は正解", rNein: "前回はまちがい", rNie: "まだ確認していない" },
    pt: { merk: "☆ Salvar", gemerkt: "★ Salvo", teilen: "🔗 Compartilhar link", kopiert: "Link copiado – você pode enviá-lo à sua turma, por exemplo.", linkL: "Link para este exercício:", meine: "📚 Meus exercícios ({n})", ueben: "Praticar", weg: "Remover", aus: "Exercício de um link – boa sorte!", rOk: "da última vez certo", rNein: "da última vez errado", rNie: "ainda não verificado" },
    it: { merk: "☆ Salva", gemerkt: "★ Salvato", teilen: "🔗 Condividi link", kopiert: "Link copiato – puoi mandarlo alla tua classe, per esempio.", linkL: "Link a questo esercizio:", meine: "📚 I miei esercizi ({n})", ueben: "Esercitati", weg: "Rimuovi", aus: "Esercizio da un link – buona fortuna!", rOk: "l’ultima volta giusto", rNein: "l’ultima volta sbagliato", rNie: "non ancora verificato" }
  };
  Object.keys(TXM).forEach(function(l){ if(TX[l]) Object.keys(TXM[l]).forEach(function(k){ if(TX[l][k] == null || ["weg"].indexOf(k) < 0) TX[l]["m_" + k] = TXM[l][k]; }); });
  function sprache(){ var l = window.MS_MATH_LANG; if(!l) try { l = localStorage.getItem("msMathLang"); } catch(e){} return TX[l] ? l : "de"; }
  function t(k, v){ var s = (TX[sprache()] || TX.de)[k] || TX.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function txt(x){ return typeof x === "function" ? x() : (x == null ? "" : x); }
  function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function komma(){ return ["en", "zh", "ja", "ar"].indexOf(sprache()) < 0; }
  // Zahl zum Anzeigen: höchstens 6 Nachkommastellen, Komma je Sprache, echtes Minus
  function zahlTxt(v){ if(!isFinite(v)) return String(v); var r = Math.round(v * 1e6) / 1e6; if(Object.is(r, -0)) r = 0; var s = String(Math.abs(r)); if(komma()) s = s.replace(".", ","); return (r < 0 ? "−" : "") + s; }
  // Zahl einlesen: 12 | -3,5 | 3/4 | −1 1/2 nicht; Prozentzeichen wird entfernt (Anzeige-Einheit)
  function liesZahl(s){
    s = String(s == null ? "" : s).replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/^\+/, "").replace(/%$/, "").replace(/^[a-zA-Z₀-₉]+=/, "");
    var m = /^(-?)(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/.exec(s);
    if(m){ var q = Number(m[3].replace(",", ".")); if(!q) return NaN; return (m[1] ? -1 : 1) * Number(m[2].replace(",", ".")) / q; }
    if(!/^-?\d+(?:[.,]\d+)?$|^-?[.,]\d+$/.test(s)) return NaN;
    return Number(s.replace(",", "."));
  }
  function gleich(a, b){ return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)); }
  var FK_LADEN = null;
  function fkBereit(fn){
    if(window.FK) return fn();
    if(!FK_LADEN){ FK_LADEN = []; var s = document.createElement("script"); s.src = "/funktionen/kern.js"; s.onload = function(){ var L = FK_LADEN; FK_LADEN = null; L.forEach(function(f){ f(); }); }; document.head.appendChild(s); }
    FK_LADEN.push(fn);
  }
  function polyGleich(p, q){ var K = window.FK, d = K.padd(p, K.pneg(q)); return K.grad(d) < 0; }

  var CSS = ".ms-eig{margin:14px 0}.ms-eig-k{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 16px;border-radius:12px;border:2px solid #1a5dc8;background:#fff;color:#1a5dc8;font:700 16px inherit;font-family:inherit;cursor:pointer}"
    + ".ms-eig-k[aria-expanded=true]{background:#1a5dc8;color:#fff}"
    + ".ms-eig-box{margin-top:10px;padding:14px;border:2px solid #9db8f2;border-radius:14px;background:#f5f8ff;color:#1a2233;text-align:start}"
    + ".ms-eig-hilfe{margin:0 0 10px;color:#334155;font-size:15px}.ms-eig-f{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:8px}"
    + ".ms-eig-f label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:14px;color:#1a2233}"
    + ".ms-eig input,.ms-eig select{font:inherit;font-size:17px;padding:8px 10px;border:2px solid #b0b0b8;border-radius:10px;background:#fff;color:#1a2233;min-width:90px;max-width:100%;box-sizing:border-box}.ms-eig select{text-overflow:ellipsis}.ms-eig label{max-width:100%;min-width:0}"
    + ".ms-eig input.breit{min-width:min(320px,80vw)}.ms-eig input.gut{border-color:#15803d;background:#ecfdf3}.ms-eig input.schlecht{border-color:#b45309;background:#fff7ed}"
    + ".ms-eig-b{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.ms-eig-b button{min-height:42px;padding:8px 14px;border-radius:10px;border:2px solid #1a5dc8;background:#1a5dc8;color:#fff;font:700 15px inherit;font-family:inherit;cursor:pointer}"
    + ".ms-eig-b button.hell{background:#fff;color:#1a5dc8}.ms-eig-b button:disabled{opacity:.55;cursor:default}"
    + ".ms-eig-m{min-height:1.2em;margin:6px 0;font-weight:700}.ms-eig-m.gut{color:#15803d}.ms-eig-m.schlecht{color:#b45309}"
    + ".ms-eig-auf{margin-top:12px;padding-top:12px;border-top:1px solid #c7d2e8}.ms-eig-aufg{font-size:19px;margin:4px 0 10px}"
    + ".ms-eig-weg{margin-top:10px;padding:10px 12px;border-radius:10px;background:#fff;border:1px solid #c7d2e8;color:#1a2233;overflow-x:auto}.ms-eig-weg h4{margin:0 0 6px}"
    + ".ms-eig-weg .z{margin:3px 0}"
    + "body.night .ms-eig-k,html.ms-night .ms-eig-k{background:#13203a;color:#9cc3ff;border-color:#9cc3ff}body.night .ms-eig-k[aria-expanded=true],html.ms-night .ms-eig-k[aria-expanded=true]{background:#9cc3ff;color:#10141f}"
    + "body.night .ms-eig-box,html.ms-night .ms-eig-box{background:#16213a;border-color:#4a5c85;color:#e8eefc}body.night .ms-eig-hilfe,html.ms-night .ms-eig-hilfe{color:#c8d4ee}"
    + "body.night .ms-eig-f label,html.ms-night .ms-eig-f label{color:#e8eefc}body.night .ms-eig input,body.night .ms-eig select,html.ms-night .ms-eig input,html.ms-night .ms-eig select{background:#1e293b;color:#f1f5f9;border-color:#6b7080}"
    + "body.night .ms-eig-b button,html.ms-night .ms-eig-b button{background:#2563eb;border-color:#2563eb;color:#fff}body.night .ms-eig-b button.hell,html.ms-night .ms-eig-b button.hell{background:#16213a;color:#9cc3ff;border-color:#9cc3ff}"
    + "body.night .ms-eig-m.gut,html.ms-night .ms-eig-m.gut{color:#86efac}body.night .ms-eig-m.schlecht,html.ms-night .ms-eig-m.schlecht{color:#fdba74}"
    + ".ms-eig-teil{margin-top:4px}.ms-eig-link{width:100%;max-width:520px;box-sizing:border-box;margin-top:4px;font-size:14px}"
    + ".ms-eig-meine{margin-top:12px;padding:8px 12px;border:1.5px solid #b0b0b8;border-radius:12px;background:#fff;color:#1a2233}.ms-eig-meine summary{cursor:pointer;font-weight:700;min-height:32px;display:list-item}"
    + ".ms-eig-meine ul{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}.ms-eig-meine li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 0;border-top:1px solid #e3e7ef}"
    + ".ms-eig-mt{flex:1 1 220px;min-width:0;overflow-wrap:anywhere}.ms-eig-meine small{color:#4a5568}.ms-eig-mk{display:flex;gap:6px}.ms-eig-mk button{min-height:38px;padding:6px 12px;border-radius:10px;border:2px solid #1a5dc8;background:#fff;color:#1a5dc8;font:700 14px inherit;font-family:inherit;cursor:pointer}"
    + "body.night .ms-eig-meine,html.ms-night .ms-eig-meine{background:#0f172a;border-color:#4a5c85;color:#e8eefc}body.night .ms-eig-meine small,html.ms-night .ms-eig-meine small{color:#c8d4ee}body.night .ms-eig-meine li,html.ms-night .ms-eig-meine li{border-color:#2a3a5c}body.night .ms-eig-mk button,html.ms-night .ms-eig-mk button{background:#16213a;color:#9cc3ff;border-color:#9cc3ff}"
    + "body.night .ms-eig-weg,html.ms-night .ms-eig-weg{background:#0f172a;border-color:#4a5c85;color:#e8eefc}body.night .ms-eig-auf,html.ms-night .ms-eig-auf{border-color:#4a5c85}"
    + "body.night .ms-eig input.gut,html.ms-night .ms-eig input.gut{border-color:#86efac;background:#12301f}body.night .ms-eig input.schlecht,html.ms-night .ms-eig input.schlecht{border-color:#fdba74;background:#3a2410}";
  var alle = [];
  function einbauen(ort, cfg){
    if(!ort) return null;
    if(!document.getElementById("msEigCss")){ var st = document.createElement("style"); st.id = "msEigCss"; st.textContent = CSS; document.head.appendChild(st); }
    var nr = alle.length, id = "msEig" + nr, wrap = document.createElement("div");
    wrap.className = "ms-eig"; wrap.id = id;
    ort.appendChild(wrap);
    var Z = { cfg: cfg, wrap: wrap, offen: false, A: null, werte: {}, versuch: 0, fertig: false, meld: "", mKl: "" };
    alle.push(Z);
    zeichne(Z);
    return { oeffnen: function(){ Z.offen = true; zeichne(Z); }, Z: Z };
  }
  function zeichne(Z, ohneLesen){
    var c = Z.cfg, w = Z.wrap, id = w.id;
    // Eingaben merken, damit ein Sprachwechsel nichts löscht (nicht nach einer Auswahl-Änderung: dort sind die Werte schon neu)
    if(!ohneLesen) w.querySelectorAll("[data-ek]").forEach(function(e){ Z.werte[e.dataset.ek] = e.value; });
    var antw = {}; w.querySelectorAll("[data-ea]").forEach(function(e){ antw[e.dataset.ea] = e.value; });
    var h = '<button type="button" class="ms-eig-k" aria-expanded="' + Z.offen + '" aria-controls="' + id + 'B">' + esc(t("knopf")) + "</button>";
    h += '<div class="ms-eig-box" id="' + id + 'B"' + (Z.offen ? "" : " hidden") + ">";
    h += '<p class="ms-eig-hilfe">' + esc(txt(c.hilfe)) + "</p><div class=\"ms-eig-f\">";
    c.felder.forEach(function(f){ if(Z.werte[f.k] == null && f.wert != null) Z.werte[f.k] = f.wert; });
    c.felder.forEach(function(f){
      var v = Z.werte[f.k] != null ? Z.werte[f.k] : "";
      if(typeof f.sichtbar === "function" && !f.sichtbar(Z.werte)) return;   // Feld je nach Auswahl ausblenden
      h += "<label>" + esc(typeof f.label === "function" ? f.label(Z.werte) : f.label);
      if(f.optionen) h += '<select data-ek="' + f.k + '">' + (typeof f.optionen === "function" ? f.optionen(Z.werte) : f.optionen).map(function(o){ return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
      else h += '<input data-ek="' + f.k + '" class="' + (f.breit ? "breit" : "") + '" dir="ltr" autocomplete="off" spellcheck="false" inputmode="' + (f.zahl ? "decimal" : "text") + '" placeholder="' + esc(txt(f.ph)) + '" value="' + esc(v) + '">';
      h += "</label>";
    });
    h += '</div><div class="ms-eig-b"><button type="button" data-act="ok">' + esc(t("ok")) + '</button></div><p class="ms-eig-m" data-m="e" aria-live="polite"></p>';
    if(Z.A){
      var A = Z.A;
      h += '<div class="ms-eig-auf"><b>' + esc(t("deine")) + '</b><div class="ms-eig-aufg">' + A.aufgabe + '</div><p class="ms-eig-hilfe">' + esc(t("hinweis")) + '</p><div class="ms-eig-f">';
      A.fragen.forEach(function(f, i){
        var v = antw[i] != null ? antw[i] : "";
        if(f.art === "wahl"){ h += "<label>" + (f.label ? txt(f.label) : "") + '<select data-ea="' + i + '"' + (Z.fertig ? " disabled" : "") + '><option value="">–</option>' + txt(f.optionen).map(function(o){ return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>"; return; }
        h += "<label>" + (f.label ? txt(f.label) : "") + '<input data-ea="' + i + '" dir="ltr" autocomplete="off" spellcheck="false" class="' + (f.art === "term" || f.art === "menge" ? "breit" : "") + '" inputmode="' + (f.art === "zahl" ? "decimal" : "text") + '" value="' + esc(v) + '"' + (Z.fertig ? " disabled" : "") + "></label>"
          + (f.einheit ? "<span>" + esc(txt(f.einheit)) + "</span>" : "");
      });
      var keineMgl = A.fragen.length === 1 && A.fragen[0].art === "menge";
      h += '</div><div class="ms-eig-b"><button type="button" data-act="pruefen"' + (Z.fertig ? " disabled" : "") + ">" + esc(t("pruefen")) + "</button>"
        + (keineMgl ? '<button type="button" class="hell" data-act="keine"' + (Z.fertig ? " disabled" : "") + ">" + esc(t("keine")) + "</button>" : "")
        + '<button type="button" class="hell" data-act="loes"' + (Z.fertig ? " disabled" : "") + ">" + esc(t("loes")) + "</button></div>"
        + '<p class="ms-eig-m ' + Z.mKl + '" data-m="a" aria-live="polite">' + Z.meld + "</p>"
        + '<div class="ms-eig-b ms-eig-teil"><button type="button" class="hell" data-act="merk" aria-pressed="' + (mFinde(Z) ? "true" : "false") + '">' + esc(t(mFinde(Z) ? "m_gemerkt" : "m_merk")) + '</button><button type="button" class="hell" data-act="teilen">' + esc(t("m_teilen")) + "</button>" + (KL.lehrer.length ? '<button type="button" class="hell" data-act="klasse">' + esc(window.MS_KLA.t("geben")) + "</button>" : "") + '</div><p class="ms-eig-m" data-m="l" aria-live="polite"></p>'
        + (Z.fertig ? '<div class="ms-eig-weg"><h4>' + esc(t("weg")) + "</h4>" + A.weg + "</div>" : "") + "</div>";
    }
    h += mListeHtml(Z) + "</div>";
    w.innerHTML = h;
    mBinden(Z);
    w.querySelector(".ms-eig-k").onclick = function(){ Z.offen = !Z.offen; zeichne(Z); if(Z.offen){ var e = w.querySelector("[data-ek]"); if(e) try { e.focus(); } catch(x){} } };
    w.querySelector('[data-act="ok"]').onclick = function(){ uebernehmen(Z); };
    w.querySelectorAll("[data-ek]").forEach(function(e){ e.addEventListener("keydown", function(ev){ if(ev.key === "Enter"){ ev.preventDefault(); uebernehmen(Z); } }); });
    // Auswahl geändert → Felder und Beschriftungen neu (z. B. Figur: Kreis → nur r)
    w.querySelectorAll("select[data-ek]").forEach(function(e){ e.addEventListener("change", function(){ w.querySelectorAll("[data-ek]").forEach(function(x){ Z.werte[x.dataset.ek] = x.value; }); if(typeof Z.cfg.geaendert === "function") try { Z.cfg.geaendert(e.dataset.ek, Z.werte); } catch(x){} zeichne(Z, true); var s2 = Z.wrap.querySelector('select[data-ek="' + e.dataset.ek + '"]'); if(s2) try { s2.focus(); } catch(x){} }); });
    var b;
    if((b = w.querySelector('[data-act="pruefen"]'))) b.onclick = function(){ pruefen(Z, false); };
    if((b = w.querySelector('[data-act="keine"]'))) b.onclick = function(){ pruefen(Z, true); };
    if((b = w.querySelector('[data-act="loes"]'))) b.onclick = function(){ mErgebnis(Z, false); Z.fertig = true; Z.mKl = "schlecht"; Z.meld = esc(t("falsch", { l: soll(Z.A) })).replace(/&amp;(#?\w+;)/g, "&$1"); zeichne(Z); };
    w.querySelectorAll("[data-ea]").forEach(function(e){ e.addEventListener("keydown", function(ev){ if(ev.key === "Enter"){ ev.preventDefault(); pruefen(Z, false); } }); });
  }
  function uebernehmen(Z){
    var w = Z.wrap, werte = {}, leer = false, m = w.querySelector('[data-m="e"]');
    w.querySelectorAll("[data-ek]").forEach(function(e){ werte[e.dataset.ek] = e.value; Z.werte[e.dataset.ek] = e.value; var fd = Z.cfg.felder.filter(function(f){ return f.k === e.dataset.ek; })[0]; if(!String(e.value).trim() && !(fd && (fd.optional || (typeof fd.optional === "function" && fd.optional(Z.werte))))) leer = true; });
    if(leer){ m.className = "ms-eig-m schlecht"; m.textContent = t("leer"); return; }
    var los = function(){
      var A;
      try { A = Z.cfg.erstelle(werte); } catch(e){ m.className = "ms-eig-m schlecht"; m.textContent = (e && e.meldung) || t("zahl"); return; }
      Z.A = A; Z.versuch = 0; Z.fertig = false; Z.meld = ""; Z.mKl = "";
      zeichne(Z);
      var f = Z.wrap.querySelector("[data-ea]"); if(f) try { f.focus(); } catch(x){}
    };
    if(Z.cfg.brauchtFK) fkBereit(los); else los();
  }
  function sollTxt(f){
    if(f.anzeige) return txt(f.anzeige);
    if(f.art === "wahl"){ var o = txt(f.optionen).filter(function(x){ return String(x[0]) === String(f.soll); })[0]; return o ? o[1] : f.soll; }
    if(f.art === "zahl") return zahlTxt(f.soll) + (f.einheit ? " " + txt(f.einheit) : "");
    if(f.art === "menge") return f.soll.length ? "{ " + f.soll.map(zahlTxt).join("; ") + " }" : t("keine");
    if(f.art === "term") return window.FK ? FK.ptxt(f.soll) : "";
    return Array.isArray(f.soll) ? f.soll[0] : f.soll;
  }
  function soll(A){ return A.fragen.map(function(f){ return (f.label ? txt(f.label).replace(/<[^>]+>/g, "") + " " : "") + sollTxt(f); }).join(" · "); }
  // eine Antwort prüfen → true / false / null (ungültig, Meldung in fehl[0])
  function pruefeEine(f, roh, keine, fehl){
    if(typeof f.pruefe === "function"){ var rr = f.pruefe(roh); if(rr === null){ fehl[0] = txt(f.fehler) || t("zahl"); return null; } return !!rr; }
    if(f.art === "menge"){
      if(keine || /^\s*(∅|\{\s*\}|-|—|keine|none|ninguna|aucune|нет|لا|なし|nenhuma|nessuna|无)\s*$/i.test(String(roh)) || String(roh).trim().toLowerCase() === t("keine").toLowerCase()) return f.soll.length === 0;
      var teile = String(roh).split(/[;|]|\s+und\s+|\s{2,}/).map(function(s){ return s.trim(); }).filter(Boolean);
      if(teile.length === 1 && /,\s/.test(teile[0])) teile = teile[0].split(/,\s/);
      if(!teile.length){ fehl[0] = t("zahl"); return null; }
      var vs = teile.map(liesZahl); if(vs.some(function(v){ return !isFinite(v); })){ fehl[0] = t("zahl"); return null; }
      var gl = f.toleranz ? function(u, w){ return Math.abs(u - w) <= f.toleranz + 1e-9; } : gleich;
      return f.soll.length > 0 && vs.every(function(v){ return f.soll.some(function(s){ return gl(v, s); }); }) && f.soll.every(function(s){ return vs.some(function(v){ return gl(v, s); }); });
    }
    if(f.art === "wahl") return String(roh) === String(f.soll);
    if(f.art === "bruch"){ var vb = liesZahl(roh); if(!isFinite(vb)){ fehl[0] = t("bruch"); return null; } if(String(roh).indexOf("/") < 0 && !Number.isInteger(f.soll)){ fehl[0] = t("bruch"); return null; } return gleich(vb, f.soll); }
    if(f.art === "zahl"){ var v = liesZahl(roh); if(!isFinite(v)){ fehl[0] = t("zahl"); return null; } return f.toleranz ? Math.abs(v - f.soll) <= f.toleranz + 1e-9 : gleich(v, f.soll); }
    if(f.art === "term"){
      if(!window.FK) return null;
      var p; try { p = FK.parse(String(roh).replace(/^\s*[a-zA-Z′']*\s*\(\s*x\s*\)\s*=/, "")); } catch(e){ fehl[0] = t("term"); return null; }
      if(f.ohneKlammer && /\(/.test(roh)){ fehl[0] = t("klammer"); return null; }
      return polyGleich(p, f.soll);
    }
    var norm = function(s){ return String(s).toLowerCase().replace(/\s+/g, ""); }, L = Array.isArray(f.soll) ? f.soll : [f.soll];
    return L.some(function(s){ return norm(s) === norm(roh); });
  }
  function pruefen(Z, keine){
    if(!Z.A || Z.fertig) return;
    var w = Z.wrap, felder = w.querySelectorAll("[data-ea]"), fehl = [], ok = true, leer = false;
    Z.A.fragen.forEach(function(f, i){
      var e = felder[i], roh = e ? e.value : "";
      if(!keine && !String(roh).trim()){ leer = true; return; }
      var r = pruefeEine(f, roh, keine, fehl);
      if(r === null) ok = null; else if(!r && ok !== null) ok = false;
      if(e) e.className = (e.className.replace(/\b(gut|schlecht)\b/g, "").trim() + " " + (r === true ? "gut" : r === false ? "schlecht" : "")).trim();
    });
    var m = w.querySelector('[data-m="a"]');
    if(leer){ m.className = "ms-eig-m schlecht"; m.textContent = t("leer"); return; }
    if(ok === null){ m.className = "ms-eig-m schlecht"; m.textContent = fehl[0] || t("zahl"); return; }
    if(!ok && Z.versuch === 0){ Z.versuch = 1; m.className = "ms-eig-m schlecht"; m.textContent = t("noch"); if(window.MS_FS && MS_FS.falsch) try { MS_FS.falsch(); } catch(x){} return; }
    Z.fertig = true; Z.mKl = ok ? "gut" : "schlecht"; mErgebnis(Z, ok);
    Z.meld = ok ? esc(t("richtig")) : esc(t("falsch", { l: soll(Z.A) }));
    zeichne(Z);
  }
  // ---------- 19.12.2026: Meine Aufgaben (localStorage „msMeineAufgaben“) und Link teilen (?tab=ueben&eigen=…) ----------
  var MK = "msMeineAufgaben";
  function mLaden(){ try { var a = JSON.parse(localStorage.getItem(MK) || "[]"); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
  function mSpeichern(a){ try { localStorage.setItem(MK, JSON.stringify(a.slice(-200))); } catch(e){} }
  function mSchl(Z){ var w = {}; Z.cfg.felder.forEach(function(f){ if(Z.werte[f.k] != null && String(Z.werte[f.k]) !== "") w[f.k] = String(Z.werte[f.k]); }); return w; }
  function mGleich(a, b){ return JSON.stringify(a) === JSON.stringify(b); }
  function mHier(Z){ var p = location.pathname, id = Z.wrap.id; return mLaden().filter(function(e){ return e.p === p && e.i === id; }); }
  function mFinde(Z){ var w = mSchl(Z); return mHier(Z).filter(function(e){ return mGleich(e.w, w); })[0]; }
  function nurText(h){ var d = document.createElement("div"); d.innerHTML = String(h).replace(/<\/bdi>(\s|&nbsp;)*<bdi/g, "</bdi>, <bdi"); return (d.textContent || "").replace(/\s+/g, " ").trim().slice(0, 140); }
  function mMerken(Z){
    var a = mLaden(), w = mSchl(Z), p = location.pathname, id = Z.wrap.id, i = a.findIndex(function(e){ return e.p === p && e.i === id && mGleich(e.w, w); });
    if(i >= 0) a.splice(i, 1); else a.push({ p: p, i: id, w: w, a: nurText(Z.A.aufgabe), t: Date.now(), r: Z.fertig ? (Z.mKl === "gut" ? 1 : 0) : null });
    mSpeichern(a); zeichne(Z, true);
  }
  // ---------- 19.12.2026: Klassen-Aufgaben (/klassen-aufgaben.js): an Klasse geben (Lehrkraft), Aufgaben von der Klasse (Schüler) ----------
  var KL = { lehrer: [], meine: [] };
  function klHier(Z){ return KL.meine.filter(function(e){ var p; try { p = new URL(e.url).pathname; } catch(x){ return false; } return p === location.pathname && e.wid === Z.wrap.id; }); }
  function klStart(){
    var go = function(){ if(!window.MS_KLA) return;
      MS_KLA.lehrer().then(function(L){ KL.lehrer = L || []; if(KL.lehrer.length) alle.forEach(function(Z){ zeichne(Z); }); });
      MS_KLA.meine().then(function(L){ KL.meine = L || []; if(KL.meine.length){ alle.forEach(function(Z){ if(Z.klaId){ var e = KL.meine.filter(function(x){ return x.id === Z.klaId; })[0]; if(e){ Z.kla = e; var m = Z.wrap.querySelector('[data-m="e"]'); zeichne(Z); m = Z.wrap.querySelector('[data-m="e"]'); if(m && Z.A && !Z.fertig){ m.className = "ms-eig-m"; m.textContent = MS_KLA.t("aus", { k: e.class_name }); } return; } } zeichne(Z); }); } }); };
    if(window.MS_KLA) return go();
    var sc = document.createElement("script"); sc.src = "/klassen-aufgaben.js?v=20261219a"; sc.onload = go; document.head.appendChild(sc);
  }
  function klGeben(Z){
    var m = Z.wrap.querySelector('[data-m="l"]'); if(!m || !window.MS_KLA) return;
    m.className = "ms-eig-m"; m.innerHTML = '<span class="ms-eig-b" style="align-items:center;margin:0"><label>' + esc(MS_KLA.t("klasse")) + ' <select data-kl>' + KL.lehrer.map(function(c){ return '<option value="' + esc(c.code) + '">' + esc(c.name) + "</option>"; }).join("") + '</select></label><button type="button" data-kl-ok>' + esc(MS_KLA.t("ok")) + "</button></span>";
    m.querySelector("[data-kl-ok]").onclick = function(){
      var sel = m.querySelector("[data-kl]"), c = KL.lehrer.filter(function(x){ return x.code === sel.value; })[0];
      this.disabled = true;
      MS_KLA.geben(sel.value, { wid: Z.wrap.id, vals: mSchl(Z), label: nurText(Z.A.aufgabe) })
        .then(function(){ m.className = "ms-eig-m gut"; m.textContent = MS_KLA.t("fertig", { k: c ? c.name : sel.value }); }, function(){ m.className = "ms-eig-m schlecht"; m.textContent = MS_KLA.t("fehler"); });
    };
  }
  function klListeHtml(Z){
    var L = klHier(Z); if(!L.length || !window.MS_KLA) return "";
    return '<details class="ms-eig-meine ms-eig-kla"' + (Z.klaOffen ? " open" : "") + "><summary>" + esc(MS_KLA.t("liste", { n: L.length })) + "</summary><ul>" + L.map(function(e){
      return '<li><span class="ms-eig-mt" dir="auto">' + esc(e.label) + "<br><small>" + esc(MS_KLA.t("von", { k: e.class_name })) + "</small></span><small>" + esc(MS_KLA.status(e)) + '</small><span class="ms-eig-mk"><button type="button" class="hell" data-ku="' + esc(e.id) + '">' + esc(MS_KLA.t("ueben")) + "</button></span></li>";
    }).join("") + "</ul></details>";
  }
  function klMelde(Z, ok){
    if(!Z.kla || !window.MS_KLA || !mGleich(mSchl(Z), Z.kla.vals || {})) return;
    var e = Z.kla; e.tries = (e.tries || 0) + 1; if(ok) e.solved = true; e.last_ok = !!ok;
    MS_KLA.melde(e.id, ok);
  }
  function mErgebnis(Z, ok){ klMelde(Z, ok); var a = mLaden(), w = mSchl(Z), p = location.pathname, id = Z.wrap.id, e = a.filter(function(x){ return x.p === p && x.i === id && mGleich(x.w, w); })[0]; if(e){ e.r = ok ? 1 : 0; e.t = Date.now(); mSpeichern(a); } }
  function b64(s){ return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function unb64(s){ s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while(s.length % 4) s += "="; return decodeURIComponent(escape(atob(s))); }
  function mLink(Z){
    var u = new URL(location.href); u.hash = ""; u.search = "";
    var l = window.MS_MATH_LANG; if(l && l !== "de") u.searchParams.set("lang", l);
    u.searchParams.set("tab", "ueben"); u.searchParams.set("eigen", b64(JSON.stringify({ i: Z.wrap.id, w: mSchl(Z) })));
    return u.toString();
  }
  function mTeilen(Z){
    var link = mLink(Z), m = Z.wrap.querySelector('[data-m="l"]');
    var zeig = function(kop){ if(!m) return; m.innerHTML = (kop ? esc(t("m_kopiert")) + "<br>" : "") + esc(t("m_linkL")) + ' <input class="breit ms-eig-link" readonly dir="ltr" value="' + esc(link) + '">'; var i = m.querySelector("input"); if(i) i.onclick = function(){ i.select(); }; };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function(){ zeig(true); }, function(){ zeig(false); }); else zeig(false);
  }
  function mListeHtml(Z){
    var L = mHier(Z); if(!L.length) return klListeHtml(Z);
    return '<details class="ms-eig-meine"' + (Z.listeOffen ? " open" : "") + "><summary>" + esc(t("m_meine", { n: L.length })) + '</summary><ul>' + L.slice().reverse().map(function(e, k){
      return '<li><span class="ms-eig-mt" dir="auto">' + esc(e.a) + '</span><small>' + esc(e.r === 1 ? "✓ " + t("m_rOk") : e.r === 0 ? "✗ " + t("m_rNein") : t("m_rNie")) + '</small><span class="ms-eig-mk"><button type="button" class="hell" data-mu="' + esc(JSON.stringify(e.w)) + '">' + esc(t("m_ueben")) + '</button><button type="button" class="hell" data-mx="' + esc(JSON.stringify(e.w)) + '" aria-label="' + esc(t("m_weg")) + '">✕</button></span></li>';
    }).join("") + '</ul><div class="ms-eig-koppel"></div></details>' + klListeHtml(Z);   // 19.12.2026: Hinweis zur Kopplung (nur ohne Verbindung)
  }
  function mBinden(Z){
    var w = Z.wrap, b;
    var d = w.querySelector(".ms-eig-meine"); if(d) d.addEventListener("toggle", function(){ Z.listeOffen = d.open; });
    var kp = w.querySelector(".ms-eig-koppel"); if(kp && window.MS_KONTO && MS_KONTO.hinweis) MS_KONTO.hinweis(kp, "aufgaben");
    w.querySelectorAll("[data-mu]").forEach(function(x){ x.onclick = function(){ var ww = JSON.parse(x.dataset.mu); Z.werte = {}; Object.keys(ww).forEach(function(k){ Z.werte[k] = ww[k]; }); zeichne(Z, true); uebernehmen(Z); }; });
    w.querySelectorAll("[data-mx]").forEach(function(x){ x.onclick = function(){ var ww = JSON.parse(x.dataset.mx), p = location.pathname, id = w.id; mSpeichern(mLaden().filter(function(e){ return !(e.p === p && e.i === id && mGleich(e.w, ww)); })); zeichne(Z, true); }; });
    if((b = w.querySelector('[data-act="merk"]'))) b.onclick = function(){ mMerken(Z); };
    if((b = w.querySelector('[data-act="teilen"]'))) b.onclick = function(){ mTeilen(Z); };
    if((b = w.querySelector('[data-act="klasse"]'))) b.onclick = function(){ klGeben(Z); };
    var dk = w.querySelector(".ms-eig-kla"); if(dk) dk.addEventListener("toggle", function(){ Z.klaOffen = dk.open; });
    w.querySelectorAll("[data-ku]").forEach(function(x){ x.onclick = function(){ var e = KL.meine.filter(function(y){ return y.id === x.dataset.ku; })[0]; if(!e) return;
      Z.kla = e; Z.werte = {}; Object.keys(e.vals || {}).forEach(function(k){ Z.werte[k] = String(e.vals[k]); }); zeichne(Z, true); uebernehmen(Z);
      var m = Z.wrap.querySelector('[data-m="e"]'); if(m && Z.A){ m.className = "ms-eig-m"; m.textContent = MS_KLA.t("aus", { k: e.class_name }); } }; });
  }
  // Aufgabe aus einem Link öffnen (nach dem Aufbau aller Karten)
  function mAusLink(){
    var q; try { q = new URLSearchParams(location.search).get("eigen"); } catch(e){ return; }
    if(!q) return;
    var o; try { o = JSON.parse(unb64(q)); } catch(e){ return; }
    if(!o || typeof o.w !== "object") return;
    var Z = alle.filter(function(z){ return z.wrap.id === o.i; })[0] || (alle.length === 1 ? alle[0] : null); if(!Z) return;
    var kla = null; try { kla = new URLSearchParams(location.search).get("kla"); } catch(e){}
    if(kla && /^[0-9a-f-]{36}$/i.test(kla)){ Z.klaId = kla; Z.kla = KL.meine.filter(function(e){ return e.id === kla; })[0] || { id: kla, vals: o.w, class_name: "" }; }
    var tab = document.querySelector('[data-tab="ueben"]:not([aria-selected="true"])'); if(tab) try { tab.click(); } catch(e){}
    Z.offen = true; Z.werte = {}; Object.keys(o.w).forEach(function(k){ Z.werte[k] = String(o.w[k]); });
    zeichne(Z, true); uebernehmen(Z);
    var m = Z.wrap.querySelector('[data-m="e"]'); if(m && Z.A){ m.className = "ms-eig-m"; m.textContent = Z.kla && Z.kla.class_name && window.MS_KLA ? MS_KLA.t("aus", { k: Z.kla.class_name }) : t("m_aus"); }
    setTimeout(function(){ try { Z.wrap.scrollIntoView({ block: "start", behavior: "smooth" }); } catch(e){} }, 200);
  }
  if(document.readyState === "complete") setTimeout(mAusLink, 700); else window.addEventListener("load", function(){ setTimeout(mAusLink, 700); });
  if(document.readyState === "complete") setTimeout(klStart, 400); else window.addEventListener("load", function(){ setTimeout(klStart, 400); });

  function neuBeschriften(){ alle.forEach(function(Z){ if(Z.A && Z.cfg.erstelle && Z.werte){ try { var A = Z.cfg.erstelle(Z.werte); Z.A = A; } catch(e){} } zeichne(Z); }); }
  // Sprachwechsel der Kachel mitnehmen (MS_LANG.apply wird von der Kachel gesetzt)
  function haken(){ var L = window.MS_LANG; if(L && L.apply && !L.__eig){ var o = L.apply; L.apply = function(l){ if(TX[l]) window.MS_MATH_LANG = l; var r = o.apply(this, arguments); try { neuBeschriften(); } catch(e){} return r; }; L.__eig = true; } }
  // Kurzformen für die Kacheln: Texte je Sprache (T[lang][k], Ersatz Deutsch) und Einbau in den Reiter „Üben“
  function texte(T){ return function(k, v){ var l = window.MS_MATH_LANG, s = ((T[l] || T.de)[k] != null ? (T[l] || T.de)[k] : T.de[k]); if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }; }
  // eigene Karte am Ende des Reiters „Üben“ (#s_ueben); bei /funktionen/ueben.js (#ueben wird dort neu befüllt) direkt dahinter,
  // sichtbar genau dann, wenn #ueben sichtbar ist
  function ueben(cfg){
    var s = document.getElementById("s_ueben"), o = document.createElement("div"); o.className = "karte ms-eig-ort";
    if(s) s.appendChild(o);
    else { var u = document.getElementById("ueben"); if(!u) return null; u.parentNode.insertBefore(o, u.nextSibling);
      var sync = function(){ o.hidden = u.hidden || u.style.display === "none"; }; sync();
      if(window.MutationObserver) new MutationObserver(sync).observe(u, { attributes: true, attributeFilter: ["hidden", "style"] }); }
    haken(); return einbauen(o, cfg);
  }
  // Karte direkt hinter ein Element setzen (ältere Kacheln ohne #s_ueben); id → für die Reiter-Umschaltung der Kachel
  function nach(el, id, cfg){ if(!el) return null; var o = document.createElement("div"); o.className = "karte ms-eig-ort"; if(id) o.id = id; el.parentNode.insertBefore(o, el.nextSibling); haken(); return einbauen(o, cfg); }
  // ältere Kacheln wechseln die Sprache über eine globale Funktion (setLang, spracheWaehlen …) → Karte mitübersetzen
  function globaleSprache(name){ var alt = window[name]; if(typeof alt !== "function" || alt.__eig) return; var neu = function(l){ var r = alt.apply(this, arguments); if(TX[l]) window.MS_MATH_LANG = l; neuBeschriften(); return r; }; neu.__eig = true; window[name] = neu; }
  window.MS_EIGEN = { nach: nach, globaleSprache: globaleSprache, texte: texte, ueben: ueben, bdi: function(s){ return '<bdi dir="ltr">' + s + "</bdi>"; }, einbauen: function(ort, cfg){ haken(); return einbauen(ort, cfg); }, neuBeschriften: neuBeschriften, liesZahl: liesZahl, zahlTxt: zahlTxt, t: t, fkBereit: fkBereit };
})();
