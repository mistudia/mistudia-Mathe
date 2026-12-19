// klassen-aufgaben.js – 19.12.2026 (Wunsch Markus): „Meine Aufgaben“ mit dem Klassen-Konto (VocabBoss) verbinden.
// • Lehrkraft (mit VocabBoss-Konto angemeldet, hat Klassen): „🏫 An Klasse geben“ bei ✏️ Eigene Aufgabe (eigene-aufgabe.js).
// • Schüler (angemeldet oder per Code gekoppelt, Mitglied einer Klasse): „🏫 Aufgaben von deiner Klasse“ auf der Startseite
//   (MS_KLA.startBox) und auf der Themenseite (eigene-aufgabe.js); das Ergebnis geht an die Klasse (MS_KLA.melde).
// • Die Lehrkraft sieht den Stand in der Klassenübersicht von VocabBoss (vocabboss.com/klasse?g=…).
// Server: VocabBoss supabase/migrations/20261219150000_class_math_tasks.sql. Fehlt die Tabelle noch, bleibt alles unsichtbar.
// Braucht /konto.js (MS_KONTO.client, MS_KONTO.verbindung).
(function(){
  "use strict";
  if(window.MS_KLA) return;
  var TX = {
    de: { geben: "🏫 An Klasse geben", klasse: "Klasse:", ok: "Geben", fertig: "An „{k}“ gegeben – deine Schüler sehen die Aufgabe unter „Aufgaben von deiner Klasse“. Den Stand siehst du in der Klassenübersicht von VocabBoss.", fehler: "Das hat nicht geklappt. Bitte später noch einmal versuchen.", liste: "🏫 Aufgaben von deiner Klasse ({n})", start: "🏫 Aufgaben von deiner Klasse", von: "von {k}", geloest: "gelöst", versucht: "versucht", offen: "offen", ueben: "Üben", alle: "Alle anzeigen ({n})", physik: "Physik", aus: "Aufgabe von deiner Klasse „{k}“ – dein Ergebnis geht an die Klasse." },
    en: { geben: "🏫 Give to class", klasse: "Class:", ok: "Give", fertig: "Given to “{k}” – your students see the exercise under “Exercises from your class”. You can follow their progress in the VocabBoss class overview.", fehler: "That didn’t work. Please try again later.", liste: "🏫 Exercises from your class ({n})", start: "🏫 Exercises from your class", von: "from {k}", geloest: "solved", versucht: "tried", offen: "open", ueben: "Practise", alle: "Show all ({n})", physik: "Physics", aus: "Exercise from your class “{k}” – your result goes to the class." },
    es: { geben: "🏫 Dar a la clase", klasse: "Clase:", ok: "Dar", fertig: "Dado a «{k}»: tus alumnos ven el ejercicio en «Ejercicios de tu clase». El progreso lo ves en el resumen de la clase de VocabBoss.", fehler: "No ha funcionado. Inténtalo más tarde.", liste: "🏫 Ejercicios de tu clase ({n})", start: "🏫 Ejercicios de tu clase", von: "de {k}", geloest: "resuelto", versucht: "intentado", offen: "pendiente", ueben: "Practicar", alle: "Mostrar todos ({n})", physik: "Física", aus: "Ejercicio de tu clase «{k}»: tu resultado se envía a la clase." },
    zh: { geben: "🏫 布置给班级", klasse: "班级：", ok: "布置", fertig: "已布置给“{k}”——学生会在“班级布置的题目”里看到。完成情况可在 VocabBoss 的班级总览中查看。", fehler: "没有成功，请稍后再试。", liste: "🏫 班级布置的题目（{n}）", start: "🏫 班级布置的题目", von: "来自 {k}", geloest: "已做对", versucht: "已尝试", offen: "未做", ueben: "练习", alle: "全部显示（{n}）", physik: "物理", aus: "这是班级“{k}”布置的题目——你的结果会发送给班级。" },
    fr: { geben: "🏫 Donner à la classe", klasse: "Classe :", ok: "Donner", fertig: "Donné à « {k} » – tes élèves voient l’exercice sous « Exercices de ta classe ». Tu suis leur avancement dans l’aperçu de la classe sur VocabBoss.", fehler: "Cela n’a pas fonctionné. Réessaie plus tard.", liste: "🏫 Exercices de ta classe ({n})", start: "🏫 Exercices de ta classe", von: "de {k}", geloest: "réussi", versucht: "essayé", offen: "à faire", ueben: "S’entraîner", alle: "Tout afficher ({n})", physik: "Physique", aus: "Exercice de ta classe « {k} » – ton résultat est envoyé à la classe." },
    ru: { geben: "🏫 Дать классу", klasse: "Класс:", ok: "Дать", fertig: "Дано классу «{k}» – ученики увидят задание в разделе «Задания от твоего класса». Результаты видны в обзоре класса в VocabBoss.", fehler: "Не получилось. Попробуй позже.", liste: "🏫 Задания от твоего класса ({n})", start: "🏫 Задания от твоего класса", von: "от {k}", geloest: "решено", versucht: "были попытки", offen: "не начато", ueben: "Решать", alle: "Показать все ({n})", physik: "Физика", aus: "Задание от класса «{k}» – твой результат отправится классу." },
    ar: { geben: "🏫 إعطاء للصف", klasse: "الصف:", ok: "إعطاء", fertig: "أُعطيت لـ«{k}» – يرى طلابك المسألة تحت «مسائل من صفك». تتابع تقدّمهم في نظرة الصف العامة في VocabBoss.", fehler: "لم ينجح ذلك. حاول لاحقًا.", liste: "🏫 مسائل من صفك ({n})", start: "🏫 مسائل من صفك", von: "من {k}", geloest: "محلولة", versucht: "جُرّبت", offen: "مفتوحة", ueben: "تدرّب", alle: "عرض الكل ({n})", physik: "فيزياء", aus: "مسألة من صفك «{k}» – تُرسَل نتيجتك إلى الصف." },
    ja: { geben: "🏫 クラスに出す", klasse: "クラス：", ok: "出す", fertig: "「{k}」に出しました。生徒は「クラスからの問題」で見られます。進み具合は VocabBoss のクラスの概要で確認できます。", fehler: "うまくいきませんでした。あとでもう一度試してください。", liste: "🏫 クラスからの問題（{n}）", start: "🏫 クラスからの問題", von: "{k} から", geloest: "正解", versucht: "挑戦済み", offen: "未着手", ueben: "練習", alle: "すべて表示（{n}）", physik: "物理", aus: "クラス「{k}」からの問題です。結果はクラスに送られます。" },
    pt: { geben: "🏫 Dar à turma", klasse: "Turma:", ok: "Dar", fertig: "Dado a «{k}» – seus alunos veem o exercício em «Exercícios da sua turma». O progresso aparece na visão geral da turma no VocabBoss.", fehler: "Não deu certo. Tente mais tarde.", liste: "🏫 Exercícios da sua turma ({n})", start: "🏫 Exercícios da sua turma", von: "de {k}", geloest: "resolvido", versucht: "tentado", offen: "aberto", ueben: "Praticar", alle: "Mostrar todos ({n})", physik: "Física", aus: "Exercício da sua turma «{k}» – seu resultado vai para a turma." },
    it: { geben: "🏫 Dai alla classe", klasse: "Classe:", ok: "Dai", fertig: "Dato a «{k}» – i tuoi studenti vedono l’esercizio in «Esercizi della tua classe». L’andamento lo vedi nella panoramica della classe su VocabBoss.", fehler: "Non ha funzionato. Riprova più tardi.", liste: "🏫 Esercizi della tua classe ({n})", start: "🏫 Esercizi della tua classe", von: "da {k}", geloest: "risolto", versucht: "provato", offen: "da fare", ueben: "Esercitati", alle: "Mostra tutti ({n})", physik: "Fisica", aus: "Esercizio della tua classe «{k}» – il tuo risultato va alla classe." }
  };
  function sprache(){ var l = window.MS_MATH_LANG; if(!l) try { l = localStorage.getItem("msMathLang"); } catch(e){} return TX[l] ? l : "de"; }
  function t(k, v){ var s = TX[sprache()][k] || TX.de[k] || k; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function konto(){ return window.MS_KONTO && MS_KONTO.verbindung ? MS_KONTO.verbindung() : null; }
  function rpc(fn, args){ return MS_KONTO.client().then(function(c){ return c.rpc(fn, args); }).then(function(r){ if(r.error) throw r.error; return r.data || []; }); }
  // nach dem Laden der Seite warten, bis /konto.js da ist (wird von home-button.js nachgeladen)
  function bereit(){ return new Promise(function(ok){ var n = 0; (function w(){ if(window.MS_KONTO) return ok(true); if(++n > 40) return ok(false); setTimeout(w, 150); })(); }); }

  var meineP = null, lehrerP = null;
  // Schüler: Aufgaben aller eigenen Klassen (für 60 s zwischengespeichert)
  function meine(neu){
    if(meineP && !neu) return meineP;
    meineP = bereit().then(function(){ var v = konto(); if(!v) return [];
      return rpc("get_my_class_math_tasks", v.code ? { p_code: v.code } : {}).catch(function(){ return []; }); });
    setTimeout(function(){ meineP = null; }, 60000);
    return meineP;
  }
  // Lehrkraft: eigene Klassen (nur mit Anmeldung)
  function lehrer(){
    if(lehrerP) return lehrerP;
    lehrerP = bereit().then(function(){ var v = konto(); if(!v || !v.sitzung) return [];
      return rpc("get_my_classes", {}).then(function(L){ return (L || []).map(function(c){ return { code: c.code, name: c.name || c.code }; }); }).catch(function(){ return []; }); });
    return lehrerP;
  }
  function geben(klasse, a){
    var u = new URL(location.href); u.search = ""; u.hash = "";
    return rpc("add_class_math_task", { p_class: klasse, p_subject: /physics\.|\/physik\//.test(u.href) ? "physics" : "math", p_url: u.href, p_wid: a.wid, p_vals: a.vals, p_label: String(a.label || "").slice(0, 300) })
      .then(function(id){ meineP = null; return id; });
  }
  function melde(id, ok){
    var v = konto(); if(!v || !id) return Promise.resolve(false);
    meineP = null;
    return rpc("submit_class_math_result", v.code ? { p_task: id, p_ok: !!ok, p_code: v.code } : { p_task: id, p_ok: !!ok }).catch(function(){ return false; });
  }
  function b64(s){ return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  // Link zur Aufgabe (öffnet ✏️ Eigene Aufgabe mit den Werten; kla = Aufgabe der Klasse → Ergebnis wird gemeldet)
  function link(e){
    var u; try { u = new URL(e.url); } catch(x){ return "#"; }
    var l = window.MS_MATH_LANG; if(l && l !== "de") u.searchParams.set("lang", l);
    u.searchParams.set("tab", "ueben"); u.searchParams.set("eigen", b64(JSON.stringify({ i: e.wid, w: e.vals || {} }))); u.searchParams.set("kla", e.id);
    return u.toString();
  }
  function status(e){ return e.solved ? "✓ " + t("geloest") : e.tries ? "✗ " + t("versucht") : "○ " + t("offen"); }
  // Thema aus der Adresse: Kachelname auf der Startseite, sonst Ordnername
  function thema(url){
    var p; try { p = new URL(url).pathname; } catch(e){ return ""; }
    var a = document.querySelector('a.tile[href="' + p + '"], a[href="' + p + '"]');
    var n = a ? (a.querySelector(".name, h3, b, strong") || a).textContent.trim().split("\n")[0] : p.replace(/^\/|\/$/g, "").split("/").pop();
    return (/physics\.|\/physik\//.test(url) ? t("physik") + " · " : "") + n;
  }
  var CSS = ".ms-kla{max-width:560px;margin:0 auto 14px;background:#ffffff;color:#1a2233;border:2px solid #b0b0b8;border-radius:14px;padding:12px 14px;text-align:start}" +
    ".ms-kla h3{margin:0 0 8px;font-size:17px}.ms-kla ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}" +
    ".ms-kla li{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;border-top:1px solid #d6dbe6;padding-top:8px}.ms-kla li:first-child{border-top:0;padding-top:0}" +
    ".ms-kla .kla-t{flex:1 1 220px;min-width:0;overflow-wrap:anywhere}.ms-kla small{color:#4a5568}.ms-kla a.kla-u{font-weight:700;color:#1d4ed8;text-decoration:none;border:2px solid #1d4ed8;border-radius:10px;padding:5px 12px}" +
    ".ms-kla .kla-s{font-weight:700;white-space:nowrap}.ms-kla .kla-s.ok{color:#15803d}.ms-kla button.kla-alle{margin-top:8px;font:700 14px system-ui,sans-serif;background:none;border:0;color:#1d4ed8;cursor:pointer;padding:4px 0}" +
    "body.night .ms-kla,html.ms-night .ms-kla{background:#0f172a;color:#e8eefc;border-color:#4a5c85}body.night .ms-kla small,html.ms-night .ms-kla small{color:#c8d4ee}" +
    "body.night .ms-kla li,html.ms-night .ms-kla li{border-color:#334155}body.night .ms-kla a.kla-u,html.ms-night .ms-kla a.kla-u,body.night .ms-kla button.kla-alle,html.ms-night .ms-kla button.kla-alle{color:#93c5fd;border-color:#93c5fd}" +
    "body.night .ms-kla .kla-s.ok,html.ms-night .ms-kla .kla-s.ok{color:#86efac}";
  function css(){ if(document.getElementById("msKlaCss")) return; var s = document.createElement("style"); s.id = "msKlaCss"; s.textContent = CSS; document.head.appendChild(s); }
  // Startseite: Kasten mit allen Aufgaben der eigenen Klassen (erscheint nur, wenn es welche gibt)
  function startBox(el){
    if(!el) return; css();
    var alle = false;
    function zeichne(L){
      if(!L.length){ el.innerHTML = ""; el.hidden = true; return; }
      el.hidden = false; el.className = "ms-kla";
      var S = alle ? L : L.slice(0, 5);
      el.innerHTML = "<h3>" + esc(t("start")) + "</h3><ul>" + S.map(function(e){
        return '<li><span class="kla-t"><b>' + esc(thema(e.url)) + "</b><br><span dir=\"auto\">" + esc(e.label) + "</span><br><small>" + esc(t("von", { k: e.class_name })) + '</small></span><span class="kla-s' + (e.solved ? " ok" : "") + '">' + esc(status(e)) + '</span><a class="kla-u" href="' + esc(link(e)) + '">' + esc(t("ueben")) + "</a></li>";
      }).join("") + "</ul>" + (!alle && L.length > 5 ? '<button type="button" class="kla-alle">' + esc(t("alle", { n: L.length })) + "</button>" : "");
      var b = el.querySelector(".kla-alle"); if(b) b.onclick = function(){ alle = true; zeichne(L); };
    }
    el.hidden = true;
    meine().then(function(L){ el.__kla = L; zeichne(L); });
    el.__neu = function(){ if(el.__kla) zeichne(el.__kla); };
  }
  window.MS_KLA = { t: t, esc: esc, meine: meine, lehrer: lehrer, geben: geben, melde: melde, link: link, status: status, startBox: startBox };
})();
