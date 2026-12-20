// ============================================================
// konto.js – VocabBoss-Konto in der Mathe-App (9 Sprachen)
// ------------------------------------------------------------
// Wer die Mathe-App mit dem Code aus VocabBoss koppelt (Menü „Mathe-App
// koppeln“, klappt auch für Gäste) oder sich mit dem VocabBoss-Konto
// (E-Mail + Passwort, gleiches Supabase-Projekt) anmeldet, bekommt in VocabBoss für jeden Tag, an dem
// er hier mindestens eine Aufgabe richtig löst, eine Dogdex-Karte.
// Server: vocabboss/math_dogdex.sql (math_mark_solved / math_my_days),
// abgeholt wird in VocabBoss (mathBonus.js).
//
// - Startseite: MS_KONTO.box(container, lang) zeigt Anmeldung bzw. Stand.
// - Jede Unter-App (geladen über home-button.js): erkennt richtige
//   Antworten an den Rückmeldungen (Klassen „gut“, „u-ok“, „richtig“ …,
//   nur direkt nach einer Eingabe und nicht zusammen mit „falsch“).
//   Apps ohne solche Klassen rufen window.msRichtig() selbst auf.
// - Die Supabase-Bibliothek wird nur geladen, wenn sie gebraucht wird.
// ============================================================
(function(){
  if(window.MS_KONTO) return;
  var URL_ = "https://bquxcyjcybpfwujtovng.supabase.co", KEY = "sb_publishable_OyNRNaYaf3EqrY9fHoKHrA_mmR1Lby_";
  var LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  var TOKEN = "sb-bquxcyjcybpfwujtovng-auth-token";
  var VB = "https://vocabboss.com";
  var T = {
    de: { titel: "Dogdex-Karten sammeln", info: "Melde dich mit deinem VocabBoss-Konto an: Für jeden Tag, an dem du hier mindestens eine Aufgabe richtig löst, bekommst du in VocabBoss eine Dogdex-Karte.", mail: "E-Mail", pw: "Passwort", login: "Anmelden", logout: "Abmelden", als: "Angemeldet als {m}", tage: "Mathe-Tage: {n}", offen: "{n} Karte(n) warten in VocabBoss", heute: "Heute schon verdient ✓", nochNicht: "Heute noch keine richtige Aufgabe", oeffnen: "VocabBoss öffnen", neu: "Noch kein Konto? Auf vocabboss.com registrieren", fehler: "E-Mail oder Passwort stimmt nicht.", fehlerNetz: "Keine Verbindung – bitte später nochmal.", bestaetigen: "Bitte bestätige zuerst deine E-Mail-Adresse.", toastOk: "✓ Richtig! Dafür gibt es heute eine Dogdex-Karte in VocabBoss.", toastAbholen: "Abholen", toastHinweis: "Mit deinem VocabBoss-Konto (Startseite) gäbe es dafür eine Dogdex-Karte." },
    en: { titel: "Collect Dogdex cards", info: "Log in with your VocabBoss account: for every day you solve at least one task correctly here, you get a Dogdex card in VocabBoss.", mail: "Email", pw: "Password", login: "Log in", logout: "Log out", als: "Logged in as {m}", tage: "Math days: {n}", offen: "{n} card(s) waiting in VocabBoss", heute: "Earned today ✓", nochNicht: "No correct task yet today", oeffnen: "Open VocabBoss", neu: "No account yet? Sign up on vocabboss.com", fehler: "Email or password is wrong.", fehlerNetz: "No connection – please try again later.", bestaetigen: "Please confirm your email address first.", toastOk: "✓ Correct! That earns you a Dogdex card in VocabBoss today.", toastAbholen: "Collect", toastHinweis: "With your VocabBoss account (start page) this would earn you a Dogdex card." },
    es: { titel: "Colecciona cartas Dogdex", info: "Inicia sesión con tu cuenta de VocabBoss: por cada día que resuelvas bien al menos un ejercicio aquí, recibes una carta Dogdex en VocabBoss.", mail: "Correo", pw: "Contraseña", login: "Iniciar sesión", logout: "Cerrar sesión", als: "Sesión iniciada: {m}", tage: "Días de mate: {n}", offen: "{n} carta(s) esperan en VocabBoss", heute: "Hoy ya ganada ✓", nochNicht: "Hoy aún ningún ejercicio correcto", oeffnen: "Abrir VocabBoss", neu: "¿Aún sin cuenta? Regístrate en vocabboss.com", fehler: "El correo o la contraseña no son correctos.", fehlerNetz: "Sin conexión, inténtalo más tarde.", bestaetigen: "Primero confirma tu correo electrónico.", toastOk: "✓ ¡Correcto! Hoy te llevas una carta Dogdex en VocabBoss.", toastAbholen: "Recoger", toastHinweis: "Con tu cuenta de VocabBoss (página de inicio) ganarías una carta Dogdex." },
    zh: { titel: "收集 Dogdex 卡片", info: "用你的 VocabBoss 账号登录：每天只要在这里做对至少一道题，就能在 VocabBoss 得到一张 Dogdex 卡片。", mail: "邮箱", pw: "密码", login: "登录", logout: "退出", als: "已登录：{m}", tage: "数学天数：{n}", offen: "VocabBoss 里有 {n} 张卡片等你领取", heute: "今天已获得 ✓", nochNicht: "今天还没有做对的题", oeffnen: "打开 VocabBoss", neu: "还没有账号？在 vocabboss.com 注册", fehler: "邮箱或密码不正确。", fehlerNetz: "没有网络连接——请稍后再试。", bestaetigen: "请先确认你的邮箱地址。", toastOk: "✓ 答对了！今天你在 VocabBoss 得到一张 Dogdex 卡片。", toastAbholen: "去领取", toastHinweis: "用 VocabBoss 账号登录（首页），就能因此得到一张 Dogdex 卡片。" },
    fr: { titel: "Collectionner des cartes Dogdex", info: "Connecte-toi avec ton compte VocabBoss : pour chaque jour où tu réussis au moins un exercice ici, tu reçois une carte Dogdex dans VocabBoss.", mail: "E-mail", pw: "Mot de passe", login: "Se connecter", logout: "Se déconnecter", als: "Connecté : {m}", tage: "Jours de maths : {n}", offen: "{n} carte(s) t’attendent dans VocabBoss", heute: "Gagnée aujourd’hui ✓", nochNicht: "Pas encore d’exercice réussi aujourd’hui", oeffnen: "Ouvrir VocabBoss", neu: "Pas encore de compte ? Inscris-toi sur vocabboss.com", fehler: "E-mail ou mot de passe incorrect.", fehlerNetz: "Pas de connexion – réessaie plus tard.", bestaetigen: "Confirme d’abord ton adresse e-mail.", toastOk: "✓ Juste ! Cela te rapporte une carte Dogdex dans VocabBoss aujourd’hui.", toastAbholen: "Récupérer", toastHinweis: "Avec ton compte VocabBoss (page d’accueil), cela te rapporterait une carte Dogdex." },
    ru: { titel: "Собирай карточки Dogdex", info: "Войди с аккаунтом VocabBoss: за каждый день, когда ты правильно решишь здесь хотя бы одну задачу, ты получишь карточку Dogdex в VocabBoss.", mail: "Эл. почта", pw: "Пароль", login: "Войти", logout: "Выйти", als: "Вход выполнен: {m}", tage: "Дней с математикой: {n}", offen: "В VocabBoss ждут карточки: {n}", heute: "Сегодня уже получено ✓", nochNicht: "Сегодня ещё нет правильной задачи", oeffnen: "Открыть VocabBoss", neu: "Ещё нет аккаунта? Регистрация на vocabboss.com", fehler: "Неверная почта или пароль.", fehlerNetz: "Нет соединения – попробуй позже.", bestaetigen: "Сначала подтверди адрес эл. почты.", toastOk: "✓ Правильно! За это сегодня будет карточка Dogdex в VocabBoss.", toastAbholen: "Забрать", toastHinweis: "С аккаунтом VocabBoss (главная страница) за это была бы карточка Dogdex." },
    ar: { titel: "اجمع بطاقات Dogdex", info: "سجّل الدخول بحساب VocabBoss: عن كل يوم تحل فيه هنا مسألة واحدة على الأقل بشكل صحيح تحصل على بطاقة Dogdex في VocabBoss.", mail: "البريد الإلكتروني", pw: "كلمة المرور", login: "تسجيل الدخول", logout: "تسجيل الخروج", als: "تم تسجيل الدخول: {m}", tage: "أيام الرياضيات: {n}", offen: "{n} بطاقة تنتظرك في VocabBoss", heute: "تم الكسب اليوم ✓", nochNicht: "لا توجد مسألة صحيحة اليوم بعد", oeffnen: "افتح VocabBoss", neu: "ليس لديك حساب؟ سجّل في vocabboss.com", fehler: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", fehlerNetz: "لا يوجد اتصال – حاول لاحقًا.", bestaetigen: "أكّد عنوان بريدك الإلكتروني أولًا.", toastOk: "✓ صحيح! تحصل اليوم على بطاقة Dogdex في VocabBoss.", toastAbholen: "استلام", toastHinweis: "مع حساب VocabBoss (الصفحة الرئيسية) كنت ستحصل على بطاقة Dogdex." },
    ja: { titel: "Dogdex カードを集めよう", info: "VocabBoss のアカウントでログインしよう。ここで 1 問でも正解した日ごとに、VocabBoss で Dogdex カードが 1 枚もらえます。", mail: "メール", pw: "パスワード", login: "ログイン", logout: "ログアウト", als: "ログイン中：{m}", tage: "算数の日：{n}", offen: "VocabBoss でカード {n} 枚が待っています", heute: "今日はもうゲット ✓", nochNicht: "今日はまだ正解していません", oeffnen: "VocabBoss を開く", neu: "アカウントがない？ vocabboss.com で登録", fehler: "メールまたはパスワードがちがいます。", fehlerNetz: "接続できません。あとでもう一度ためしてね。", bestaetigen: "まずメールアドレスを確認してください。", toastOk: "✓ 正解！今日は VocabBoss で Dogdex カードがもらえます。", toastAbholen: "受け取る", toastHinweis: "VocabBoss のアカウント（トップページ）でログインすると Dogdex カードがもらえます。" },
    pt: { titel: "Colecione cartas Dogdex", info: "Entre com sua conta do VocabBoss: para cada dia em que você resolver certo pelo menos uma tarefa aqui, ganha uma carta Dogdex no VocabBoss.", mail: "E-mail", pw: "Senha", login: "Entrar", logout: "Sair", als: "Conectado: {m}", tage: "Dias de matemática: {n}", offen: "{n} carta(s) esperando no VocabBoss", heute: "Ganha hoje ✓", nochNicht: "Hoje ainda nenhuma tarefa certa", oeffnen: "Abrir o VocabBoss", neu: "Ainda sem conta? Cadastre-se em vocabboss.com", fehler: "E-mail ou senha incorretos.", fehlerNetz: "Sem conexão – tente mais tarde.", bestaetigen: "Confirme primeiro seu e-mail.", toastOk: "✓ Certo! Isso vale uma carta Dogdex no VocabBoss hoje.", toastAbholen: "Pegar", toastHinweis: "Com sua conta do VocabBoss (página inicial) isso valeria uma carta Dogdex." },
    it: { titel: "Colleziona carte Dogdex", info: "Accedi con il tuo account VocabBoss: per ogni giorno in cui qui risolvi giusto almeno un esercizio ricevi una carta Dogdex in VocabBoss.", mail: "Email", pw: "Password", login: "Accedi", logout: "Esci", als: "Accesso come {m}", tage: "Giorni di matematica: {n}", offen: "{n} carta/e ti aspettano in VocabBoss", heute: "Già guadagnata oggi ✓", nochNicht: "Oggi ancora nessun esercizio giusto", oeffnen: "Apri VocabBoss", neu: "Non hai ancora un account? Registrati su vocabboss.com", fehler: "Email o password non corretta.", fehlerNetz: "Nessuna connessione – riprova più tardi.", bestaetigen: "Conferma prima il tuo indirizzo email.", toastOk: "✓ Giusto! Per questo oggi c’è una carta Dogdex in VocabBoss.", toastAbholen: "Ritira", toastHinweis: "Con il tuo account VocabBoss (pagina iniziale) avresti ricevuto una carta Dogdex." }
  };
  // Kopplungs-Code (auch für Gäste ohne E-Mail-Konto)
  var T2 = {"de": {"info": "Für jeden Tag, an dem du hier mindestens eine Aufgabe richtig löst, bekommst du in VocabBoss eine Dogdex-Karte. Den Code findest du in VocabBoss im Menü unter „Mathe-App koppeln“.", "code": "Code aus VocabBoss", "koppeln": "Koppeln", "gekoppelt": "Gekoppelt mit VocabBoss-Code {c}", "entkoppeln": "Entkoppeln", "codeFalsch": "Diesen Code gibt es nicht. Bitte prüfe ihn in VocabBoss.", "oderMail": "Oder mit E-Mail und Passwort anmelden", "toastGekoppelt": "✓ Die Mathe-App ist jetzt mit VocabBoss gekoppelt.", "toastHinweis": "Mit einem Code aus VocabBoss (Startseite) gäbe es dafür eine Dogdex-Karte."}, "en": {"info": "For every day you solve at least one task correctly here, you get a Dogdex card in VocabBoss. You find the code in VocabBoss in the menu under “Link math app”.", "code": "Code from VocabBoss", "koppeln": "Link", "gekoppelt": "Linked with VocabBoss code {c}", "entkoppeln": "Unlink", "codeFalsch": "This code does not exist. Please check it in VocabBoss.", "oderMail": "Or log in with email and password", "toastGekoppelt": "✓ The math app is now linked with VocabBoss.", "toastHinweis": "With a code from VocabBoss (start page) this would earn you a Dogdex card."}, "es": {"info": "Por cada día que resuelvas bien al menos un ejercicio aquí, recibes una carta Dogdex en VocabBoss. El código está en VocabBoss, en el menú «Vincular app de mates».", "code": "Código de VocabBoss", "koppeln": "Vincular", "gekoppelt": "Vinculada con el código de VocabBoss {c}", "entkoppeln": "Desvincular", "codeFalsch": "Ese código no existe. Compruébalo en VocabBoss.", "oderMail": "O inicia sesión con correo y contraseña", "toastGekoppelt": "✓ La app de mates ya está vinculada con VocabBoss.", "toastHinweis": "Con un código de VocabBoss (página de inicio) ganarías una carta Dogdex."}, "zh": {"info": "每天只要在这里做对至少一道题，就能在 VocabBoss 得到一张 Dogdex 卡片。代码在 VocabBoss 菜单的“关联数学应用”里。", "code": "VocabBoss 代码", "koppeln": "关联", "gekoppelt": "已关联 VocabBoss 代码 {c}", "entkoppeln": "取消关联", "codeFalsch": "没有这个代码。请在 VocabBoss 里核对。", "oderMail": "或者用邮箱和密码登录", "toastGekoppelt": "✓ 数学应用已与 VocabBoss 关联。", "toastHinweis": "输入 VocabBoss 的代码（首页），就能因此得到一张 Dogdex 卡片。"}, "fr": {"info": "Pour chaque jour où tu réussis au moins un exercice ici, tu reçois une carte Dogdex dans VocabBoss. Le code se trouve dans VocabBoss, dans le menu « Associer l’appli de maths ».", "code": "Code de VocabBoss", "koppeln": "Associer", "gekoppelt": "Associée au code VocabBoss {c}", "entkoppeln": "Dissocier", "codeFalsch": "Ce code n’existe pas. Vérifie-le dans VocabBoss.", "oderMail": "Ou connecte-toi avec e-mail et mot de passe", "toastGekoppelt": "✓ L’appli de maths est maintenant associée à VocabBoss.", "toastHinweis": "Avec un code de VocabBoss (page d’accueil), cela te rapporterait une carte Dogdex."}, "ru": {"info": "За каждый день, когда ты правильно решишь здесь хотя бы одну задачу, ты получишь карточку Dogdex в VocabBoss. Код находится в VocabBoss в меню «Связать с математикой».", "code": "Код из VocabBoss", "koppeln": "Связать", "gekoppelt": "Связано с кодом VocabBoss {c}", "entkoppeln": "Отвязать", "codeFalsch": "Такого кода нет. Проверь его в VocabBoss.", "oderMail": "Или войди с почтой и паролем", "toastGekoppelt": "✓ Приложение по математике связано с VocabBoss.", "toastHinweis": "С кодом из VocabBoss (главная страница) за это была бы карточка Dogdex."}, "ar": {"info": "عن كل يوم تحل فيه هنا مسألة واحدة على الأقل بشكل صحيح تحصل على بطاقة Dogdex في VocabBoss. تجد الرمز في VocabBoss في القائمة تحت «ربط تطبيق الرياضيات».", "code": "الرمز من VocabBoss", "koppeln": "ربط", "gekoppelt": "مرتبط برمز VocabBoss {c}", "entkoppeln": "إلغاء الربط", "codeFalsch": "هذا الرمز غير موجود. تحقق منه في VocabBoss.", "oderMail": "أو سجّل الدخول بالبريد الإلكتروني وكلمة المرور", "toastGekoppelt": "✓ تطبيق الرياضيات مرتبط الآن بـ VocabBoss.", "toastHinweis": "مع رمز من VocabBoss (الصفحة الرئيسية) كنت ستحصل على بطاقة Dogdex."}, "ja": {"info": "ここで 1 問でも正解した日ごとに、VocabBoss で Dogdex カードが 1 枚もらえます。コードは VocabBoss のメニュー「算数アプリと連携」にあります。", "code": "VocabBoss のコード", "koppeln": "連携する", "gekoppelt": "VocabBoss のコード {c} と連携中", "entkoppeln": "連携を解除", "codeFalsch": "このコードはありません。VocabBoss でたしかめてね。", "oderMail": "またはメールとパスワードでログイン", "toastGekoppelt": "✓ 算数アプリが VocabBoss と連携しました。", "toastHinweis": "VocabBoss のコード（トップページ）を入れると Dogdex カードがもらえます。"}, "pt": {"info": "Para cada dia em que você resolver certo pelo menos uma tarefa aqui, ganha uma carta Dogdex no VocabBoss. O código está no VocabBoss, no menu “Vincular app de matemática”.", "code": "Código do VocabBoss", "koppeln": "Vincular", "gekoppelt": "Vinculado ao código do VocabBoss {c}", "entkoppeln": "Desvincular", "codeFalsch": "Esse código não existe. Confira no VocabBoss.", "oderMail": "Ou entre com e-mail e senha", "toastGekoppelt": "✓ O app de matemática agora está vinculado ao VocabBoss.", "toastHinweis": "Com um código do VocabBoss (página inicial) isso valeria uma carta Dogdex."}, "it": {"info": "Per ogni giorno in cui qui risolvi giusto almeno un esercizio ricevi una carta Dogdex in VocabBoss. Il codice lo trovi in VocabBoss nel menu alla voce «Collega l’app di matematica».", "code": "Codice da VocabBoss", "koppeln": "Collega", "gekoppelt": "Collegata con il codice VocabBoss {c}", "entkoppeln": "Scollega", "codeFalsch": "Questo codice non esiste. Controllalo in VocabBoss.", "oderMail": "Oppure accedi con email e password", "toastGekoppelt": "✓ L’app di matematica ora è collegata con VocabBoss.", "toastHinweis": "Con un codice da VocabBoss (pagina iniziale) avresti ricevuto una carta Dogdex."}};
  for(var l2 in T2) for(var k2 in T2[l2]) T[l2][k2] = T2[l2][k2];
  // 10.12.2026 (Wunsch Markus): Anmelden mit Google/Apple – dasselbe Konto wie in VocabBoss (gleiches Supabase-Projekt).
  // ERST auf true setzen, wenn der Anbieter in Supabase eingerichtet ist UND https://math.mistudia.com/** in den
  // Supabase-Redirect-URLs steht (Anleitung „Login mit Google/Apple + neue Zahlungsarten“). Nicht in der Android-App (IST_APP).
  var OAUTH = { google: true, apple: false };   // 20.12.2026: Google in Supabase eingerichtet
  var T3 = {
    de: { oG: "Mit Google anmelden", oA: "Mit Apple anmelden", oOder: "oder mit deinem VocabBoss-Konto über Google/Apple:", oFehl: "Die Anmeldung hat nicht geklappt. Bitte versuch es noch einmal." },
    en: { oG: "Sign in with Google", oA: "Sign in with Apple", oOder: "or with your VocabBoss account via Google/Apple:", oFehl: "Signing in didn’t work. Please try again." },
    es: { oG: "Iniciar sesión con Google", oA: "Iniciar sesión con Apple", oOder: "o con tu cuenta de VocabBoss mediante Google/Apple:", oFehl: "No se pudo iniciar sesión. Inténtalo de nuevo." },
    zh: { oG: "使用 Google 登录", oA: "使用 Apple 登录", oOder: "或通过 Google/Apple 使用你的 VocabBoss 账号：", oFehl: "登录没有成功，请再试一次。" },
    fr: { oG: "Se connecter avec Google", oA: "Se connecter avec Apple", oOder: "ou avec ton compte VocabBoss via Google/Apple :", oFehl: "La connexion n’a pas fonctionné. Réessaie." },
    ru: { oG: "Войти через Google", oA: "Войти через Apple", oOder: "или со своим аккаунтом VocabBoss через Google/Apple:", oFehl: "Войти не получилось. Попробуй ещё раз." },
    ar: { oG: "تسجيل الدخول باستخدام Google", oA: "تسجيل الدخول باستخدام Apple", oOder: "أو بحسابك في VocabBoss عبر Google/Apple:", oFehl: "لم ينجح تسجيل الدخول. حاول مرة أخرى." },
    ja: { oG: "Google でログイン", oA: "Apple でログイン", oOder: "または Google/Apple で VocabBoss アカウントにログイン：", oFehl: "ログインできませんでした。もう一度お試しください。" },
    pt: { oG: "Entrar com Google", oA: "Entrar com Apple", oOder: "ou com a tua conta VocabBoss através do Google/Apple:", oFehl: "Não foi possível entrar. Tenta outra vez." },
    it: { oG: "Accedi con Google", oA: "Accedi con Apple", oOder: "oppure con il tuo account VocabBoss tramite Google/Apple:", oFehl: "L’accesso non è riuscito. Riprova." }
  };
  for(var l3 in T3) for(var k3 in T3[l3]) T[l3][k3] = T3[l3][k3];
  var OICON = {
    google: '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16.37 12.62c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.2.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.73c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.47-3.7zM14.09 5.87c.64-.78 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.39-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.29z"/></svg>'
  };
  function oAn(){ return ["google", "apple"].filter(function(p){ return OAUTH[p] === true; }); }
  function lang(){ if(window.MS_CORE) return MS_CORE.sprache(T); var l = window.MS_MATH_LANG || (function(){ try { return localStorage.getItem("msMathLang"); } catch(e){ return null; } })() || "de"; return T[l] ? l : "de"; }
  function tx(k, v){ var s = T[lang()][k] || T.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ls(k, v){ try { if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e){ return null; } }
  function heute(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var CODE = "msMathVbCode";
  function normCode(c){ c = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); return c.length === 8 ? c : ""; }
  function fmtCode(c){ return c.slice(0, 4) + "-" + c.slice(4); }
  function meinCode(){ return normCode(ls(CODE)); }
  function codeWeg(){ try { localStorage.removeItem(CODE); } catch(e){} ls("msMathDogTag", ""); }
  // 19.12.2026 (Wunsch Markus): Kopplung klarer machen – Knopf „Code in VocabBoss holen“ öffnet dort gleich „Mathe-App koppeln“
  // (vocabboss.com/?open=mathLinkBtn&zurueck=<diese Seite>, mathBonus.js) und führt mit dem Code hierher zurück (?vb=…).
  // Gilt auch für die Physik-App (eigene Domain, eigener Speicher – dort muss extra gekoppelt werden).
  var PHYSIK = /^physics\./.test(location.hostname) || window.MS_FACH === "physics";
  var NX = {"de": {"appM": "Mathe-App", "appP": "Physik-App", "kTitel": "🔗 Mit deinem VocabBoss-Konto koppeln", "kInfoM": "Kostenlos – auch als Gast ohne E-Mail. Gekoppelt kommst du in die Bestenlisten (z. B. beim 1×1), dein Fortschritt wird gespeichert und für jeden Tag mit einer richtigen Aufgabe gibt es in VocabBoss eine Dogdex-Karte.", "kInfoP": "Kostenlos – auch als Gast ohne E-Mail. Gekoppelt wird dein Fortschritt gespeichert und für jeden Tag mit einer richtigen Aufgabe gibt es in VocabBoss eine Dogdex-Karte.", "s1": "① Code in VocabBoss holen", "s2": "② Code hier eintragen und auf „Koppeln“ tippen:", "wo": "Der Knopf öffnet VocabBoss gleich beim Code. Ohne Knopf findest du ihn dort unter Profil → Mehr → „Mathe-App koppeln“.", "bTitel": "🏆 So kommst du in die Bestenliste", "bInfo": "In die weltweite Bestenliste kommen nur Ergebnisse aus einer {app}, die mit einem VocabBoss-Konto gekoppelt ist (kostenlos, auch als Gast ohne E-Mail). Deine beste Zeit und dein Rekord von diesem Gerät werden danach automatisch nachgetragen.", "dipNicht": "Nicht in der Bestenliste: Die {app} ist noch nicht mit VocabBoss gekoppelt.", "dipLink": "Code holen"}, "en": {"appM": "math app", "appP": "physics app", "kTitel": "🔗 Link your VocabBoss account", "kInfoM": "Free – also as a guest without email. Once linked, you get onto the leaderboards (e.g. times tables), your progress is saved and every day with a correct task earns you a Dogdex card in VocabBoss.", "kInfoP": "Free – also as a guest without email. Once linked, your progress is saved and every day with a correct task earns you a Dogdex card in VocabBoss.", "s1": "① Get the code in VocabBoss", "s2": "② Enter the code here and tap “Link”:", "wo": "The button opens VocabBoss right at the code. Otherwise you find it there under Profile → More → “Link math app”.", "bTitel": "🏆 How to get onto the leaderboard", "bInfo": "Only results from a {app} linked to a VocabBoss account appear on the global leaderboard (free, also as a guest without email). Your best time and record from this device are then added automatically.", "dipNicht": "Not on the leaderboard: the {app} is not linked with VocabBoss yet.", "dipLink": "Get code"}, "es": {"appM": "app de mates", "appP": "app de física", "kTitel": "🔗 Vincular con tu cuenta de VocabBoss", "kInfoM": "Gratis, también como invitado sin correo. Al vincularla entras en las clasificaciones (p. ej. en las tablas de multiplicar), se guarda tu progreso y por cada día con un ejercicio correcto recibes una carta Dogdex en VocabBoss.", "kInfoP": "Gratis, también como invitado sin correo. Al vincularla se guarda tu progreso y por cada día con un ejercicio correcto recibes una carta Dogdex en VocabBoss.", "s1": "① Obtener el código en VocabBoss", "s2": "② Escribe aquí el código y pulsa «Vincular»:", "wo": "El botón abre VocabBoss directamente en el código. Si no, lo encuentras allí en Perfil → Más → «Vincular app de mates».", "bTitel": "🏆 Cómo entrar en la clasificación", "bInfo": "En la clasificación mundial solo aparecen resultados de una {app} vinculada a una cuenta de VocabBoss (gratis, también como invitado sin correo). Después se añaden automáticamente tu mejor tiempo y tu récord de este dispositivo.", "dipNicht": "No está en la clasificación: la {app} todavía no está vinculada con VocabBoss.", "dipLink": "Obtener código"}, "zh": {"appM": "数学应用", "appP": "物理应用", "kTitel": "🔗 关联你的 VocabBoss 账号", "kInfoM": "免费——不用邮箱、以游客身份也可以。关联后可以进入排行榜（例如乘法表），学习进度会被保存，每天只要做对一道题，就能在 VocabBoss 得到一张 Dogdex 卡片。", "kInfoP": "免费——不用邮箱、以游客身份也可以。关联后学习进度会被保存，每天只要做对一道题，就能在 VocabBoss 得到一张 Dogdex 卡片。", "s1": "① 在 VocabBoss 获取代码", "s2": "② 在这里输入代码并点击“关联”：", "wo": "这个按钮会直接打开 VocabBoss 的代码页面。也可以在 VocabBoss 的 我的 → 更多 → “关联数学应用” 里找到。", "bTitel": "🏆 怎样进入排行榜", "bInfo": "只有与 VocabBoss 账号关联的{app}的成绩才会进入全球排行榜（免费，不用邮箱、以游客身份也可以）。关联后，这台设备上的最佳用时和纪录会自动补上。", "dipNicht": "没有进入排行榜：{app}还没有与 VocabBoss 关联。", "dipLink": "获取代码"}, "fr": {"appM": "appli de maths", "appP": "appli de physique", "kTitel": "🔗 Associer ton compte VocabBoss", "kInfoM": "Gratuit – aussi en invité sans e-mail. Une fois associée, tu entres dans les classements (p. ex. tables de multiplication), ta progression est enregistrée et chaque jour avec un exercice réussi te rapporte une carte Dogdex dans VocabBoss.", "kInfoP": "Gratuit – aussi en invité sans e-mail. Une fois associée, ta progression est enregistrée et chaque jour avec un exercice réussi te rapporte une carte Dogdex dans VocabBoss.", "s1": "① Obtenir le code dans VocabBoss", "s2": "② Saisis le code ici et touche « Associer » :", "wo": "Le bouton ouvre VocabBoss directement sur le code. Sinon, tu le trouves sous Profil → Plus → « Associer l’appli de maths ».", "bTitel": "🏆 Comment entrer dans le classement", "bInfo": "Seuls les résultats d’une {app} associée à un compte VocabBoss apparaissent dans le classement mondial (gratuit, aussi en invité sans e-mail). Ton meilleur temps et ton record sur cet appareil sont ensuite ajoutés automatiquement.", "dipNicht": "Pas dans le classement : l’{app} n’est pas encore associée à VocabBoss.", "dipLink": "Obtenir le code"}, "ru": {"appM": "приложение по математике", "appP": "приложение по физике", "kTitel": "🔗 Связать с аккаунтом VocabBoss", "kInfoM": "Бесплатно – и как гость без почты. После связывания ты попадаешь в таблицы рекордов (например, таблица умножения), прогресс сохраняется, а за каждый день с правильной задачей ты получаешь карточку Dogdex в VocabBoss.", "kInfoP": "Бесплатно – и как гость без почты. После связывания прогресс сохраняется, а за каждый день с правильной задачей ты получаешь карточку Dogdex в VocabBoss.", "s1": "① Получить код в VocabBoss", "s2": "② Введи код здесь и нажми «Связать»:", "wo": "Кнопка открывает VocabBoss сразу на коде. Иначе код находится там: Профиль → Ещё → «Связать с математикой».", "bTitel": "🏆 Как попасть в таблицу рекордов", "bInfo": "В мировую таблицу рекордов попадают только результаты, если {app} связано с аккаунтом VocabBoss (бесплатно, и как гость без почты). Потом лучшее время и рекорд с этого устройства добавятся автоматически.", "dipNicht": "Не в таблице рекордов: {app} ещё не связано с VocabBoss.", "dipLink": "Получить код"}, "ar": {"appM": "تطبيق الرياضيات", "appP": "تطبيق الفيزياء", "kTitel": "🔗 الربط بحسابك في VocabBoss", "kInfoM": "مجانًا – حتى كضيف بدون بريد إلكتروني. بعد الربط تدخل قوائم المتصدرين (مثل جدول الضرب) ويُحفظ تقدّمك، وعن كل يوم فيه مسألة صحيحة تحصل على بطاقة Dogdex في VocabBoss.", "kInfoP": "مجانًا – حتى كضيف بدون بريد إلكتروني. بعد الربط يُحفظ تقدّمك، وعن كل يوم فيه مسألة صحيحة تحصل على بطاقة Dogdex في VocabBoss.", "s1": "① احصل على الرمز في VocabBoss", "s2": "② أدخل الرمز هنا واضغط «ربط»:", "wo": "يفتح الزر VocabBoss مباشرة عند الرمز. أو تجده هناك في حسابي ← المزيد ← «ربط تطبيق الرياضيات».", "bTitel": "🏆 كيف تدخل قائمة المتصدرين", "bInfo": "لا تظهر في قائمة المتصدرين العالمية إلا نتائج {app} المرتبط بحساب VocabBoss (مجانًا، حتى كضيف بدون بريد). بعد ذلك يُضاف أفضل وقت ورقمك القياسي من هذا الجهاز تلقائيًا.", "dipNicht": "ليست في قائمة المتصدرين: {app} غير مرتبط بـ VocabBoss بعد.", "dipLink": "احصل على الرمز"}, "ja": {"appM": "算数アプリ", "appP": "物理アプリ", "kTitel": "🔗 VocabBoss アカウントと連携", "kInfoM": "無料――メールなしのゲストでも OK。連携するとランキング（九九など）に入れて、進み具合が保存され、正解した日ごとに VocabBoss で Dogdex カードがもらえます。", "kInfoP": "無料――メールなしのゲストでも OK。連携すると進み具合が保存され、正解した日ごとに VocabBoss で Dogdex カードがもらえます。", "s1": "① VocabBoss でコードをもらう", "s2": "② ここにコードを入れて「連携する」をタップ：", "wo": "ボタンを押すと VocabBoss のコードの画面がすぐ開きます。ボタンを使わないときは、プロフィール → その他 → 「算数アプリと連携」にあります。", "bTitel": "🏆 ランキングに入るには", "bInfo": "世界ランキングにのるのは、VocabBoss アカウントと連携した{app}の結果だけです（無料、メールなしのゲストでも OK）。連携すると、この端末のベストタイムと記録が自動で登録されます。", "dipNicht": "ランキングにはのりません：{app}がまだ VocabBoss と連携していません。", "dipLink": "コードをもらう"}, "pt": {"appM": "app de matemática", "appP": "app de física", "kTitel": "🔗 Vincular à sua conta VocabBoss", "kInfoM": "Grátis – também como convidado sem e-mail. Com o vínculo você entra nos rankings (por exemplo, na tabuada), seu progresso fica salvo e cada dia com uma tarefa certa vale uma carta Dogdex no VocabBoss.", "kInfoP": "Grátis – também como convidado sem e-mail. Com o vínculo seu progresso fica salvo e cada dia com uma tarefa certa vale uma carta Dogdex no VocabBoss.", "s1": "① Pegar o código no VocabBoss", "s2": "② Digite o código aqui e toque em “Vincular”:", "wo": "O botão abre o VocabBoss direto no código. Sem o botão, ele fica em Perfil → Mais → “Vincular app de matemática”.", "bTitel": "🏆 Como entrar no ranking", "bInfo": "No ranking mundial só entram resultados de um {app} vinculado a uma conta VocabBoss (grátis, também como convidado sem e-mail). Depois, seu melhor tempo e seu recorde deste aparelho são adicionados automaticamente.", "dipNicht": "Fora do ranking: o {app} ainda não está vinculado ao VocabBoss.", "dipLink": "Pegar código"}, "it": {"appM": "app di matematica", "appP": "app di fisica", "kTitel": "🔗 Collega il tuo account VocabBoss", "kInfoM": "Gratis – anche come ospite senza email. Una volta collegata entri nelle classifiche (ad es. tabelline), i tuoi progressi vengono salvati e per ogni giorno con un esercizio giusto ricevi una carta Dogdex in VocabBoss.", "kInfoP": "Gratis – anche come ospite senza email. Una volta collegata i tuoi progressi vengono salvati e per ogni giorno con un esercizio giusto ricevi una carta Dogdex in VocabBoss.", "s1": "① Prendi il codice in VocabBoss", "s2": "② Inserisci qui il codice e tocca «Collega»:", "wo": "Il pulsante apre VocabBoss direttamente sul codice. Altrimenti lo trovi lì in Profilo → Altro → «Link math app».", "bTitel": "🏆 Come entrare in classifica", "bInfo": "Nella classifica mondiale entrano solo i risultati di un’{app} collegata a un account VocabBoss (gratis, anche come ospite senza email). Poi il tuo miglior tempo e il tuo record su questo dispositivo vengono aggiunti automaticamente.", "dipNicht": "Non in classifica: l’{app} non è ancora collegata a VocabBoss.", "dipLink": "Prendi il codice"}};
  // 20.12.2026 (Hinweis Markus: Mitspieler merkte nicht, wie wenig Aufwand das ist): Bestenlisten-Hinweis kürzer und deutlicher
  (function(){ var B = {"de": {"bTitel": "🏆 Mit deinem Namen in die Bestenliste – 1 Minute, kostenlos", "bInfo": "Ohne Kopplung zählt dein Ergebnis nur auf diesem Gerät. Kein E-Mail, kein Passwort: Namen wählen, Code holen, hier eintragen – fertig. Deine Bestzeit und dein Rekord werden dann nachgetragen.", "s1": "① Namen wählen und Code in VocabBoss holen"},
    "en": {"bTitel": "🏆 Get onto the leaderboard with your name – 1 minute, free", "bInfo": "Without linking, your result only counts on this device. No email, no password: pick a name, get the code, enter it here – done. Your best time and record are then added.", "s1": "① Pick a name and get the code in VocabBoss"},
    "es": {"bTitel": "🏆 Entra en la clasificación con tu nombre – 1 minuto, gratis", "bInfo": "Sin vincular, tu resultado solo cuenta en este dispositivo. Sin correo ni contraseña: elige un nombre, obtén el código, escríbelo aquí y listo. Después se añaden tu mejor tiempo y tu récord.", "s1": "① Elige un nombre y obtén el código en VocabBoss"},
    "zh": {"bTitel": "🏆 用你的名字进入排行榜——1 分钟，免费", "bInfo": "不关联的话，成绩只在这台设备上有效。不要邮箱、不要密码：选个名字、拿到代码、在这里输入——完成。之后会自动补上你的最佳用时和纪录。", "s1": "① 在 VocabBoss 选名字并获取代码"},
    "fr": {"bTitel": "🏆 Entre dans le classement avec ton nom – 1 minute, gratuit", "bInfo": "Sans association, ton résultat ne compte que sur cet appareil. Pas d’e-mail, pas de mot de passe : choisis un nom, récupère le code, saisis-le ici – c’est tout. Ton meilleur temps et ton record sont ensuite ajoutés.", "s1": "① Choisir un nom et obtenir le code dans VocabBoss"},
    "ru": {"bTitel": "🏆 В таблицу рекордов под своим именем – 1 минута, бесплатно", "bInfo": "Без связывания результат сохраняется только на этом устройстве. Без почты и пароля: выбери имя, получи код, введи его здесь – готово. Лучшее время и рекорд добавятся автоматически.", "s1": "① Выбрать имя и получить код в VocabBoss"},
    "ar": {"bTitel": "🏆 ادخل قائمة المتصدرين باسمك – دقيقة واحدة، مجانًا", "bInfo": "بدون ربط تُحسب نتيجتك على هذا الجهاز فقط. بلا بريد ولا كلمة مرور: اختر اسمًا، خذ الرمز، أدخله هنا – انتهى. بعدها يُضاف أفضل وقت ورقمك القياسي.", "s1": "① اختر اسمًا وخذ الرمز من VocabBoss"},
    "ja": {"bTitel": "🏆 自分の名前でランキングへ――1 分、無料", "bInfo": "連携しないと結果はこの端末だけに残ります。メールもパスワードもいりません：名前を決めて、コードをもらって、ここに入れるだけ。ベストタイムと記録はあとから自動で登録されます。", "s1": "① VocabBoss で名前を決めてコードをもらう"},
    "pt": {"bTitel": "🏆 Entre no ranking com seu nome – 1 minuto, grátis", "bInfo": "Sem vincular, seu resultado só vale neste aparelho. Sem e-mail, sem senha: escolha um nome, pegue o código, digite aqui – pronto. Depois seu melhor tempo e seu recorde são adicionados.", "s1": "① Escolher um nome e pegar o código no VocabBoss"},
    "it": {"bTitel": "🏆 Entra in classifica con il tuo nome – 1 minuto, gratis", "bInfo": "Senza collegamento il tuo risultato vale solo su questo dispositivo. Niente email, niente password: scegli un nome, prendi il codice, inseriscilo qui – fatto. Poi il tuo miglior tempo e il tuo record vengono aggiunti.", "s1": "① Scegli un nome e prendi il codice in VocabBoss"}};
    for(var l in B) if(NX[l]) for(var k in B[l]) NX[l][k] = B[l][k]; })();
  (function(){ var Z = {"de": {"fTitel": "💾 Fortschritt sichern", "fInfo": "Deine Punkte und Wiederholungen liegen bisher nur auf diesem Gerät. Koppelst du die {app} mit VocabBoss (kostenlos, auch als Gast ohne E-Mail), werden sie in deinem Konto gespeichert – was du schon geschafft hast, wird nachgetragen.", "aTitel": "🏫 Aufgaben von deiner Klasse", "aInfo": "Deine gemerkten Aufgaben bleiben auf diesem Gerät. Ist die {app} mit VocabBoss gekoppelt (auch als Gast ohne E-Mail), siehst du hier auch die Aufgaben, die deine Lehrkraft deiner Klasse gibt."}, "en": {"fTitel": "💾 Save your progress", "fInfo": "Your points and reviews are only on this device so far. If you link the {app} with VocabBoss (free, also as a guest without email), they are saved in your account – what you have already done is added.", "aTitel": "🏫 Tasks from your class", "aInfo": "Your saved exercises stay on this device. If the {app} is linked with VocabBoss (also as a guest without email), you also see the tasks your teacher gives your class here."}, "es": {"fTitel": "💾 Guardar tu progreso", "fInfo": "Por ahora tus puntos y repasos solo están en este dispositivo. Si vinculas la {app} con VocabBoss (gratis, también como invitado sin correo), se guardan en tu cuenta y se añade lo que ya has hecho.", "aTitel": "🏫 Tareas de tu clase", "aInfo": "Tus ejercicios guardados se quedan en este dispositivo. Si la {app} está vinculada con VocabBoss (también como invitado sin correo), aquí ves también las tareas que tu profesor da a tu clase."}, "zh": {"fTitel": "💾 保存学习进度", "fInfo": "你的分数和复习目前只保存在这台设备上。把{app}与 VocabBoss 关联后（免费，不用邮箱、以游客身份也可以），它们会保存到你的账号里——已经完成的也会补上。", "aTitel": "🏫 班级任务", "aInfo": "你收藏的题目只保存在这台设备上。{app}与 VocabBoss 关联后（不用邮箱、以游客身份也可以），这里还会显示老师布置给你班级的任务。"}, "fr": {"fTitel": "💾 Sauvegarder ta progression", "fInfo": "Pour l’instant, tes points et tes révisions ne sont que sur cet appareil. Si tu associes l’{app} à VocabBoss (gratuit, aussi en invité sans e-mail), ils sont enregistrés dans ton compte – ce que tu as déjà fait est ajouté.", "aTitel": "🏫 Devoirs de ta classe", "aInfo": "Tes exercices enregistrés restent sur cet appareil. Si l’{app} est associée à VocabBoss (aussi en invité sans e-mail), tu vois aussi ici les devoirs que ton professeur donne à ta classe."}, "ru": {"fTitel": "💾 Сохранить прогресс", "fInfo": "Пока твои баллы и повторения есть только на этом устройстве. Если связать {app} с VocabBoss (бесплатно, и как гость без почты), они сохранятся в аккаунте – уже сделанное тоже добавится.", "aTitel": "🏫 Задания твоего класса", "aInfo": "Сохранённые задания остаются на этом устройстве. Если {app} связано с VocabBoss (и как гость без почты), здесь видны и задания, которые учитель даёт твоему классу."}, "ar": {"fTitel": "💾 احفظ تقدّمك", "fInfo": "نقاطك ومراجعاتك موجودة حتى الآن على هذا الجهاز فقط. إذا ربطت {app} بـ VocabBoss (مجانًا، حتى كضيف بدون بريد)، تُحفظ في حسابك – ويُضاف ما أنجزته من قبل.", "aTitel": "🏫 مهام صفّك", "aInfo": "تبقى مهامك المحفوظة على هذا الجهاز. إذا كان {app} مرتبطًا بـ VocabBoss (حتى كضيف بدون بريد)، ترى هنا أيضًا المهام التي يعطيها معلّمك لصفّك."}, "ja": {"fTitel": "💾 進み具合を保存", "fInfo": "ポイントと復習は今はこの端末にしかありません。{app}を VocabBoss と連携すると（無料、メールなしのゲストでも OK）、アカウントに保存され、これまでの分も登録されます。", "aTitel": "🏫 クラスの課題", "aInfo": "保存した問題はこの端末に残ります。{app}が VocabBoss と連携していれば（メールなしのゲストでも OK）、先生がクラスに出した課題もここに表示されます。"}, "pt": {"fTitel": "💾 Salvar seu progresso", "fInfo": "Por enquanto seus pontos e revisões estão só neste aparelho. Se você vincular o {app} ao VocabBoss (grátis, também como convidado sem e-mail), eles ficam salvos na sua conta – o que você já fez é adicionado.", "aTitel": "🏫 Tarefas da sua turma", "aInfo": "Seus exercícios salvos ficam neste aparelho. Se o {app} estiver vinculado ao VocabBoss (também como convidado sem e-mail), aqui você também vê as tarefas que seu professor dá à turma."}, "it": {"fTitel": "💾 Salva i tuoi progressi", "fInfo": "Per ora i tuoi punti e ripassi sono solo su questo dispositivo. Se colleghi l’{app} a VocabBoss (gratis, anche come ospite senza email), vengono salvati nel tuo account – quello che hai già fatto viene aggiunto.", "aTitel": "🏫 Compiti della tua classe", "aInfo": "I tuoi esercizi salvati restano su questo dispositivo. Se l’{app} è collegata a VocabBoss (anche come ospite senza email), qui vedi anche i compiti che l’insegnante dà alla tua classe."}}; for(var l in Z) if(NX[l]) for(var k in Z[l]) NX[l][k] = Z[l][k]; })();   // 19.12.2026: Hinweis-Arten „fortschritt“ und „aufgaben“
  function nx(k){ var o = NX[lang()] || NX.de, s = o[k] || NX.de[k]; return s.split("{app}").join(o[PHYSIK ? "appP" : "appM"]); }
  function holUrl(){ var z; try { var u = new URL(location.href); u.searchParams.delete("vb"); u.hash = ""; z = u.href; } catch(e){ z = location.origin + "/"; }
    return VB + "/?open=mathLinkBtn&ui=" + lang() + "&zurueck=" + encodeURIComponent(z); }
  function verbunden(){ return hatSitzung() || !!meinCode(); }
  function gemeldet(){ hwAlle(); try { window.dispatchEvent(new CustomEvent("ms-konto-verbunden")); } catch(e){} }
  // Code prüfen und speichern → Promise<"" | Fehlertext>
  function koppleCode(roh){
    var c = normCode(roh); if(!c) return Promise.resolve(tx("codeFalsch"));
    return client().then(function(cl){ return cl.rpc("math_code_days", { p_code: c }); })
      .then(function(r){ if(r.error) return tx("fehlerNetz"); if(!r.data) return tx("codeFalsch");
        ls(CODE, c); ls("msMathDogTag", ""); stand = r.data; if(stand.today) ls("msMathDogTag", heute()); return ""; },
        function(){ return tx("fehlerNetz"); });
  }
  // Hinweis „So kommst du in die Bestenliste“ (z. B. 1×1) – leer, sobald gekoppelt oder angemeldet
  var hwEls = [];
  function hwAlle(){ hwEls = hwEls.filter(function(e){ return e.isConnected; }); hwEls.forEach(function(e){ hinweis(e); }); }
  // art: "liste" (Bestenliste, Standard), "fortschritt" (Punkte/Wiederholungen sichern), "aufgaben" (Aufgaben der Klasse)
  function hinweis(el, art){
    if(!el) return;
    if(art) el.__art = art; art = el.__art || "liste";
    if(hwEls.indexOf(el) < 0) hwEls.push(el);
    if(verbunden()){ el.innerHTML = ""; el.hidden = true; return; }
    el.hidden = false;
    var d = el.ownerDocument;   // z. B. großes 1×1 im iframe: Stil dort auch einhängen
    if(d && d !== document && !d.getElementById("mskCss")){ var c2 = d.createElement("style"); c2.id = "mskCss"; c2.textContent = css.textContent; d.head.appendChild(c2); }
    var fehl = el.__fehl || "", wert = el.__wert || "";
    el.innerHTML = '<div class="msk-box msk-hw" role="note"><h2>' + esc(nx(art === "fortschritt" ? "fTitel" : art === "aufgaben" ? "aTitel" : "bTitel")) + "</h2><p>" + esc(nx(art === "fortschritt" ? "fInfo" : art === "aufgaben" ? "aInfo" : "bInfo")) + "</p>" + schritte(fehl, wert) + "</div>";
    bindeSchritte(el, function(f, w){ el.__fehl = f; el.__wert = w; hinweis(el); }, function(){ el.__fehl = ""; el.__wert = ""; toast(tx("toastGekoppelt")); gemeldet(); });
  }
  function schritte(fehl, wert){
    return '<div class="msk-row"><a class="msk-btn msk-hol" style="text-decoration:none" target="_blank" rel="noopener" href="' + esc(holUrl()) + '">' + esc(nx("s1")) + " ↗</a></div>" +
      '<p class="msk-s2">' + esc(nx("s2")) + '</p><form class="msk-form" data-code autocomplete="off"><input name="code" required autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="' + esc(tx("code")) + '" value="' + esc(wert) + '" style="text-transform:uppercase;letter-spacing:1px" aria-label="' + esc(tx("code")) + '">' +
      '<button class="msk-btn" type="submit">' + esc(tx("koppeln")) + "</button></form>" + (fehl ? '<p class="msk-err">' + esc(fehl) + "</p>" : "") +
      '<p class="msk-klein">' + esc(nx("wo")) + "</p>";
  }
  function bindeSchritte(root, beiFehler, beiOk){
    var fc = root.querySelector("form[data-code]"); if(!fc) return;
    fc.addEventListener("submit", function(e){
      e.preventDefault();
      var b = fc.querySelector("button"), w = fc.code.value.trim(); b.disabled = true;
      koppleCode(w).then(function(f){ b.disabled = false; if(f) beiFehler(f, w); else beiOk(); });
    });
  }
  // Android-App (Google Play, TWA): Chrome meldet beim Start den Referrer
  // „android-app://<paket>“. Wir merken uns das für die Sitzung (sessionStorage,
  // nicht localStorage – Chrome und App teilen sich den Speicher der Seite).
  // In der App gibt es nur die Kopplung per Code, keine E-Mail-Anmeldung
  // (Kinderschutz: keine E-Mail-Adressen von Kindern über die App).
  var IST_APP = (function(){
    try {
      if(/^android-app:\/\//.test(document.referrer || "")) sessionStorage.setItem("msMathApp", "1");
      return sessionStorage.getItem("msMathApp") === "1";
    } catch(e){ return /^android-app:\/\//.test(document.referrer || ""); }
  })();
  function hatSitzung(){ var v = ls(TOKEN); return !!v && v.indexOf("access_token") >= 0; }

  // ---- Supabase nur bei Bedarf laden ----
  var clientP = null;
  function client(){
    if(clientP) return clientP;
    clientP = new Promise(function(res, rej){
      function mach(){ try { res(window.supabase.createClient(URL_, KEY, { auth: { persistSession: true, storageKey: TOKEN } })); } catch(e){ rej(e); } }
      if(window.supabase && window.supabase.createClient) return mach();
      var s = document.createElement("script"); s.src = LIB; s.onload = mach; s.onerror = function(){ clientP = null; rej(new Error("lib")); };
      document.head.appendChild(s);
    });
    return clientP;
  }

  // ---- Stil ----
  var css = document.createElement("style");
  css.textContent =
    ".msk-box{max-width:560px;margin:0 auto 14px;background:#ffffff;color:#1a2233;border:2px solid #b0b0b8;border-radius:14px;padding:12px 14px;text-align:start}" +
    ".msk-box h2{margin:0 0 4px;font-size:17px;color:#1565c0}.msk-box p{margin:4px 0;font-size:14px;line-height:1.4;color:#4f5b6e}" +
    ".msk-form{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.msk-form input{flex:1 1 160px;min-width:0;font:16px system-ui,sans-serif;padding:9px 11px;border:2px solid #b0b0b8;border-radius:10px;color:#1a2233;background:#ffffff}" +
    ".msk-btn{font:700 15px system-ui,sans-serif;padding:9px 16px;border-radius:10px;border:0;background:#1565c0;color:#ffffff;cursor:pointer}.msk-btn.zwei{background:#e3eefc;color:#1565c0}" +
    ".msk-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}.msk-ok{color:#15803d!important;font-weight:700}.msk-err{color:#b91c1c!important;font-weight:700}" +
    ".msk-box a{color:#1565c0;font-weight:700}.msk-box a.msk-btn{color:#ffffff}.msk-box a.msk-btn.zwei{color:#1565c0}.msk-mail{margin-top:10px}.msk-mail summary{cursor:pointer;color:#4f5b6e;font-size:14px}" +
    ".msk-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;max-width:min(92vw,520px);display:flex;gap:10px;align-items:center;" +
    "background:#ffffff;color:#1a2233;border:3px solid #16a34a;border-radius:14px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,0,0,.25);font:600 15px/1.35 system-ui,sans-serif;animation:mskIn .25s ease-out}" +
    ".msk-toast.hinweis{border-color:#1565c0}.msk-toast a{flex:none;background:#15803d;color:#ffffff;text-decoration:none;padding:7px 12px;border-radius:10px;font-weight:800}" +
    ".msk-toast.hinweis a{background:#1565c0}.msk-toast button{flex:none;border:0;background:transparent;font-size:18px;color:#4f5b6e;cursor:pointer}" +
    ".msk-oauth{margin-top:10px}.msk-oauth p{margin:0 0 6px}.msk-oauth .msk-row{margin-top:0}" +
    ".msk-o{display:inline-flex;align-items:center;gap:8px;font:600 15px system-ui,sans-serif;padding:9px 14px;border-radius:10px;cursor:pointer}" +
    ".msk-o.google{background:#ffffff;color:#1f1f1f;border:1.5px solid #8e918f}.msk-o.apple{background:#000000;color:#ffffff;border:1.5px solid #000000}" +
    "body.night .msk-o.google{background:#131314;color:#e3e3e3}body.night .msk-o.apple{background:#ffffff;color:#000000;border-color:#ffffff}" +
    ".msk-klein{font-size:13px!important;color:#5a6476!important}.msk-s2{margin-top:10px!important;font-weight:600;color:#1a2233!important}.msk-hw{border-color:#d97706;background:#fffbeb}.msk-hw h2{color:#92400e}" +
    // Nachtmodus (Mathe: body.night / html.ms-night, 1×1-Seite: body.nacht)
    "body.night .msk-box,body.nacht .msk-box,html.ms-night .msk-box{background:#1e2433;color:#e8ecf4;border-color:#5a6478}" +
    "body.night .msk-box h2,body.nacht .msk-box h2,html.ms-night .msk-box h2{color:#8fc1ff}body.night .msk-box p,body.nacht .msk-box p,html.ms-night .msk-box p{color:#c9d1e0}" +
    "body.night .msk-box a:not(.msk-btn),body.nacht .msk-box a:not(.msk-btn),html.ms-night .msk-box a:not(.msk-btn){color:#8fc1ff}" +
    "body.night .msk-form input,body.nacht .msk-form input,html.ms-night .msk-form input{background:#141821;color:#e8ecf4;border-color:#7a8498}" +
    "body.night .msk-btn.zwei,body.nacht .msk-btn.zwei,html.ms-night .msk-btn.zwei{background:#2b3a55;color:#cfe3ff}" +
    "body.night .msk-s2,body.nacht .msk-s2,html.ms-night .msk-s2{color:#e8ecf4!important}body.night .msk-klein,body.nacht .msk-klein,html.ms-night .msk-klein{color:#aab4c6!important}" +
    "body.night .msk-hw,body.nacht .msk-hw,html.ms-night .msk-hw{background:#2b2416;border-color:#a87a20}body.night .msk-hw h2,body.nacht .msk-hw h2,html.ms-night .msk-hw h2{color:#f5c56b}" +
    "body.night .msk-err,body.nacht .msk-err,html.ms-night .msk-err{color:#ff9a9a!important}body.night .msk-ok,body.nacht .msk-ok,html.ms-night .msk-ok{color:#86efac!important}" +
    "body.night .msk-toast,body.nacht .msk-toast,html.ms-night .msk-toast{background:#1e2433;color:#e8ecf4}" +
    "@keyframes mskIn{from{opacity:0;transform:translate(-50%,12px)}}";
  document.head.appendChild(css);

  // ---- Hinweis unten ----
  function toast(text, linkText, href, art){
    var alt = document.querySelector(".msk-toast"); if(alt) alt.remove();
    var d = document.createElement("div"); d.className = "msk-toast" + (art ? " " + art : ""); d.setAttribute("role", "status");
    d.innerHTML = "<span>" + esc(text) + "</span>" + (linkText ? '<a href="' + href + '" target="_blank" rel="noopener">' + esc(linkText) + "</a>" : "") + '<button type="button" aria-label="×">×</button>';
    d.querySelector("button").onclick = function(){ d.remove(); };
    document.body.appendChild(d);
    setTimeout(function(){ if(d.parentNode) d.remove(); }, 9000);
  }

  // ---- richtige Antwort melden (einmal pro Tag) ----
  var meldeLauf = false;
  function richtig(){
    var tag = heute();
    if(ls("msMathDogTag") === tag || meldeLauf) return;
    var sitzung = hatSitzung(), code = meinCode();
    if(!sitzung && !code){
      if(ls("msMathDogHinweis") !== tag){ ls("msMathDogHinweis", tag); toast(tx("toastHinweis"), null, null, "hinweis"); }
      return;
    }
    meldeLauf = true;
    client().then(function(c){ return sitzung ? c.rpc("math_mark_solved", { p_day: tag }) : c.rpc("math_mark_solved_code", { p_code: code, p_day: tag }); })
      .then(function(r){
        meldeLauf = false;
        if(r && r.error){
          if(/bad_code/.test(r.error.message || "")) codeWeg();
          if(/not_logged_in|JWT|jwt/i.test(r.error.message || "")) ls("msMathDogTag", "");
          return;
        }
        ls("msMathDogTag", tag);
        toast(tx("toastOk"), tx("toastAbholen"), VB);
      })
      .catch(function(){ meldeLauf = false; });
  }
  window.msRichtig = function(){ richtig(); if(window.MS_FS) MS_FS.richtig(); };

  // ---- Rückmeldungen erkennen (nur kurz nach einer Eingabe) ----
  var letzteEingabe = 0;
  ["pointerdown", "keydown", "input", "change"].forEach(function(ev){ document.addEventListener(ev, function(){ letzteEingabe = Date.now(); }, true); });
  function istGut(el){
    if(!el || el.nodeType !== 1 || !el.classList) return false;
    var c = el.classList;
    if(c.contains("gut") || c.contains("u-ok") || c.contains("richtig")) return true;
    if(c.contains("ok") && (el.tagName === "INPUT" || c.contains("math-eingabe") || c.contains("probeRow"))) return true;
    return false;
  }
  function istFalsch(el){ var c = el && el.classList; return !!c && (c.contains("falsch") || c.contains("schlecht") || c.contains("bad")); }
  function pruefe(liste){
    if(Date.now() - letzteEingabe > 4000) return;
    var gut = false, falsch = false, gutEl = null, falschEl = null;
    liste.forEach(function(m){
      var els = [];
      if(m.type === "attributes") els.push(m.target);
      else m.addedNodes.forEach(function(n){ if(n.nodeType === 1){ els.push(n); n.querySelectorAll && n.querySelectorAll(".gut,.u-ok,.richtig,.ok,.falsch,.schlecht,.bad").forEach(function(x){ els.push(x); }); } });
      els.forEach(function(el){ if(istFalsch(el)){ falsch = true; falschEl = falschEl || el; } else if(istGut(el)){ gut = true; gutEl = gutEl || el; } });
    });
    if(gut && !falsch) richtig();
    // Übungs-Statistik (fortschritt.js)
    if(window.MS_FS && (gut || falsch)) MS_FS.melde(!falsch, falsch ? falschEl : gutEl);
  }
  if(location.pathname !== "/" && location.pathname !== "/index.html" && window.MutationObserver){
    var mo = new MutationObserver(pruefe);
    var start = function(){ mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] }); };
    if(document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  }

  // ---- Anmeldung / Stand auf der Startseite ----
  var boxEl = null, meldung = "", stand = null, letzteMail = "", codeMeldung = "", letzterCode = "";
  function zeichne(){
    if(!boxEl) return;
    var h = "<h2>" + esc(verbunden() ? tx("titel") : nx("kTitel")) + "</h2>";
    var code = meinCode();
    if(!hatSitzung() && code){
      h += "<p>" + esc(tx("gekoppelt", { c: fmtCode(code) })) + "</p>";
      if(stand){
        h += "<p>" + esc(tx("tage", { n: stand.total || 0 })) + " · " + (stand.today ? '<span class="msk-ok">' + esc(tx("heute")) + "</span>" : esc(tx("nochNicht"))) + "</p>";
        if(stand.open) h += '<p class="msk-ok">' + esc(tx("offen", { n: stand.open })) + "</p>";
      }
      h += '<div class="msk-row"><a class="msk-btn" style="text-decoration:none" href="' + VB + '" target="_blank" rel="noopener">' + esc(tx("oeffnen")) + '</a><button class="msk-btn zwei" type="button" data-entk>' + esc(tx("entkoppeln")) + "</button></div>";
    } else if(!hatSitzung()){
      h += "<p>" + esc(nx(PHYSIK ? "kInfoP" : "kInfoM")) + "</p>" + schritte(codeMeldung, letzterCode) +
        (IST_APP || !oAn().length ? "" : '<div class="msk-oauth"><p>' + esc(tx("oOder")) + '</p><div class="msk-row">' +
          oAn().map(function(p){ return '<button type="button" class="msk-o ' + p + '" data-oauth="' + p + '">' + OICON[p] + esc(tx(p === "google" ? "oG" : "oA")) + "</button>"; }).join("") + "</div></div>") +
        (IST_APP ? "" : '<details class="msk-mail"' + (meldung ? " open" : "") + "><summary>" + esc(tx("oderMail")) + "</summary>" +
        '<form class="msk-form" data-mail autocomplete="on"><input type="email" name="email" autocomplete="username" required placeholder="' + esc(tx("mail")) + '" value="' + esc(letzteMail) + '">' +
        '<input type="password" name="password" autocomplete="current-password" required placeholder="' + esc(tx("pw")) + '">' +
        '<button class="msk-btn" type="submit">' + esc(tx("login")) + "</button></form>" +
        (meldung ? '<p class="msk-err">' + esc(meldung) + "</p>" : "") +
        '<p><a href="' + VB + '" target="_blank" rel="noopener">' + esc(tx("neu")) + "</a></p></details>");
    } else {
      var mail = ""; try { mail = JSON.parse(ls(TOKEN)).user.email || ""; } catch(e){}
      h += "<p>" + esc(tx("als", { m: mail })) + "</p>";
      if(stand){
        h += "<p>" + esc(tx("tage", { n: stand.total || 0 })) + " · " + (stand.today ? '<span class="msk-ok">' + esc(tx("heute")) + "</span>" : esc(tx("nochNicht"))) + "</p>";
        if(stand.open) h += '<p class="msk-ok">' + esc(tx("offen", { n: stand.open })) + "</p>";
      } else h += "<p>" + esc(tx("info")) + "</p>";
      h += '<div class="msk-row"><a class="msk-btn" style="text-decoration:none" href="' + VB + '" target="_blank" rel="noopener">' + esc(tx("oeffnen")) + '</a><button class="msk-btn zwei" type="button" data-aus>' + esc(tx("logout")) + "</button></div>";
    }
    boxEl.innerHTML = h;
    bindeSchritte(boxEl, function(f, w){ codeMeldung = f; letzterCode = w; zeichne(); }, function(){ codeMeldung = ""; letzterCode = ""; zeichne(); gemeldet(); });
    boxEl.querySelectorAll("[data-oauth]").forEach(function(b){
      b.addEventListener("click", function(){
        var p = b.getAttribute("data-oauth"); if(oAn().indexOf(p) < 0 || IST_APP) return;
        b.disabled = true;
        try { sessionStorage.setItem("msOAuth", "1"); } catch(e){}
        client().then(function(c){ return c.auth.signInWithOAuth({ provider: p, options: { redirectTo: location.origin + "/" } }); })
          .then(function(r){ if(r && r.error) throw r.error; })
          .catch(function(){ b.disabled = false; try { sessionStorage.removeItem("msOAuth"); } catch(e){} meldung = tx("oFehl"); zeichne(); });
      });
    });
    var ent = boxEl.querySelector("[data-entk]");
    if(ent) ent.addEventListener("click", function(){ codeWeg(); stand = null; zeichne(); hwAlle(); });
    var f = boxEl.querySelector("form[data-mail]");
    if(f) f.addEventListener("submit", function(e){
      e.preventDefault();
      var b = f.querySelector("button"); b.disabled = true; letzteMail = f.email.value.trim();
      client().then(function(c){ return c.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }); })
        .then(function(r){
          b.disabled = false;
          if(r.error){ meldung = /confirm/i.test(r.error.message || "") ? tx("bestaetigen") : /fetch|network/i.test(r.error.message || "") ? tx("fehlerNetz") : tx("fehler"); zeichne(); return; }
          meldung = ""; ls("msMathDogTag", ""); laden();
        })
        .catch(function(){ b.disabled = false; meldung = tx("fehlerNetz"); zeichne(); });
    });
    var aus = boxEl.querySelector("[data-aus]");
    if(aus) aus.addEventListener("click", function(){
      client().then(function(c){ return c.auth.signOut(); }).catch(function(){}).then(function(){ try { localStorage.removeItem(TOKEN); } catch(e){} stand = null; ls("msMathDogTag", ""); zeichne(); });
    });
  }
  function laden(){
    zeichne();
    var code = meinCode();
    if(!hatSitzung()){
      if(!code) return;
      client().then(function(c){ return c.rpc("math_code_days", { p_code: code }); }).then(function(r){
        if(r && !r.error && r.data === null){ codeWeg(); stand = null; }
        else if(r && r.data){ stand = r.data; if(stand.today) ls("msMathDogTag", heute()); }
        zeichne();
      }).catch(function(){});
      return;
    }
    client().then(function(c){ return c.rpc("math_my_days"); }).then(function(r){
      if(r && r.data){ stand = r.data; if(stand.today) ls("msMathDogTag", heute()); }
      else if(r && r.error && /JWT|jwt|expired/i.test(r.error.message || "")){ try { localStorage.removeItem(TOKEN); } catch(e){} }
      zeichne();
    }).catch(function(){});
  }
  // Link aus VocabBoss: math.mistudia.com/?vb=CODE koppelt sofort
  (function(){
    var m = /[?&]vb=([^&#]+)/.exec(location.search), c = m && normCode(decodeURIComponent(m[1]));
    if(!m) return;
    try { var u = new URL(location.href); u.searchParams.delete("vb"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch(e){}
    if(!c || c === meinCode()) return;
    ls(CODE, c); ls("msMathDogTag", "");
    var zeig = function(){ toast(tx("toastGekoppelt")); if(boxEl){ stand = null; laden(); } gemeldet(); };
    if(document.body) setTimeout(zeig, 300); else document.addEventListener("DOMContentLoaded", function(){ setTimeout(zeig, 300); });
  })();
  // 17.12.2026 (Wunsch Markus): aus VocabBoss gleich angemeldet – #vblogin=SCHLÜSSEL (Einmal-Schlüssel, 2 Minuten gültig).
  //  Edge Function „math-login“ (VocabBoss-Repo, SQL math_login.sql) löst ihn ein und gibt einen Anmelde-Hash → auth.verifyOtp.
  (function(){
    var X = {"de": ["✓ Mit deinem VocabBoss-Konto angemeldet.", "Die automatische Anmeldung hat nicht geklappt (Link abgelaufen?). Gekoppelt ist die Mathe-App trotzdem."], "en": ["✓ Logged in with your VocabBoss account.", "Automatic login didn’t work (link expired?). The math app is still linked."], "es": ["✓ Sesión iniciada con tu cuenta de VocabBoss.", "El inicio de sesión automático no funcionó (¿enlace caducado?). La app de mates sigue vinculada."], "zh": ["✓ 已用你的 VocabBoss 账号登录。", "自动登录没有成功（链接过期了？）。数学应用仍然已关联。"], "fr": ["✓ Connecté avec ton compte VocabBoss.", "La connexion automatique n’a pas marché (lien expiré ?). L’appli de maths reste associée."], "ru": ["✓ Вход выполнен с аккаунтом VocabBoss.", "Автоматический вход не удался (ссылка устарела?). Приложение по математике всё равно связано."], "ar": ["✓ تم تسجيل الدخول بحسابك في VocabBoss.", "لم ينجح تسجيل الدخول التلقائي (انتهت صلاحية الرابط؟). تطبيق الرياضيات ما زال مرتبطًا."], "ja": ["✓ VocabBoss アカウントでログインしました。", "自動ログインできませんでした（リンクの期限切れ？）。算数アプリの連携はそのままです。"], "pt": ["✓ Entraste com a tua conta VocabBoss.", "O login automático não funcionou (link expirado?). O app de matemática continua vinculado."], "it": ["✓ Accesso effettuato con il tuo account VocabBoss.", "L’accesso automatico non è riuscito (link scaduto?). L’app di matematica resta collegata."]};
    for(var l in X){ if(T[l]){ T[l].vbAn = X[l][0]; T[l].vbAnFehl = X[l][1]; } }
    var m = /[#&]vblogin=([0-9a-f]{64})/.exec(location.hash); if(!m) return;
    var tok = m[1];
    try { history.replaceState(null, "", location.pathname + location.search + location.hash.replace(/[#&]?vblogin=[0-9a-f]{64}/, "").replace(/^#$/, "")); } catch(e){}
    fetch(URL_ + "/functions/v1/math-login", { method: "POST", headers: { "Content-Type": "application/json", apikey: KEY, Authorization: "Bearer " + KEY }, body: JSON.stringify({ token: tok }) })
      .then(function(r){ return r.json(); })
      .then(function(d){ if(!d || !d.token_hash) throw new Error(d && d.code || "fehler");
        return client().then(function(c){ return c.auth.verifyOtp({ type: "magiclink", token_hash: d.token_hash }); }); })
      .then(function(r){ if(!r || r.error || !(r.data && r.data.session)) throw (r && r.error) || new Error("keine Sitzung");
        ls("msMathDogTag", ""); toast(tx("vbAn")); if(boxEl){ stand = null; laden(); } hwAlle();
        try { window.dispatchEvent(new CustomEvent("ms-konto-login")); } catch(e){} })
      .catch(function(){ toast(tx("vbAnFehl")); });
  })();
  // Rückkehr von Google/Apple: Supabase holt die Sitzung aus der Adresse (code=… bzw. #access_token=…), dann Box neu laden
  (function(){
    var weg = false; try { weg = sessionStorage.getItem("msOAuth") === "1"; } catch(e){}
    if(!weg) return;
    var fehler = /[?&#]error(_description)?=/.test(location.href);
    try { sessionStorage.removeItem("msOAuth"); } catch(e){}
    var aufraeumen = function(){
      try { var u = new URL(location.href); ["code", "error", "error_code", "error_description"].forEach(function(k){ u.searchParams.delete(k); });
        history.replaceState(null, "", u.pathname + u.search + (/access_token|error/.test(location.hash) ? "" : location.hash)); } catch(e){}
    };
    client().then(function(c){ return c.auth.getSession(); }).then(function(r){
      aufraeumen();
      if(fehler || !(r && r.data && r.data.session)){ meldung = tx("oFehl"); if(boxEl) zeichne(); return; }
      ls("msMathDogTag", ""); if(boxEl) laden();
    }).catch(function(){ aufraeumen(); meldung = tx("oFehl"); if(boxEl) zeichne(); });
  })();
  window.MS_KONTO = {
    istApp: IST_APP,
    client: client,
    // Verbindung für den Fortschritts-Abgleich: { sitzung: true } bzw. { code } oder null
    verbindung: function(){ if(hatSitzung()) return { sitzung: true }; var c = meinCode(); return c ? { code: c } : null; },
    box: function(el){ var neu = el !== boxEl; boxEl = el; if(el && el.classList) el.classList.add("msk-box"); if(neu) laden(); else zeichne(); },   // 19.12.2026: als Kasten
    // 19.12.2026: Hinweis „So kommst du in die Bestenliste“ (leer, wenn verbunden); Ereignis „ms-konto-verbunden“ nach dem Koppeln
    hinweis: hinweis,
    verbunden: verbunden,
    holUrl: holUrl,
    nichtInListe: function(){ if(!verbunden()) toast(nx("dipNicht"), nx("dipLink"), esc(holUrl()), "hinweis"); },
    richtig: richtig
  };
})();
