// ============================================================
// einmaleins/diplom3.js – 17.12.2026 (Wunsch Markus), baut auf diplom2.js auf:
//  1. Prüfbare Diplom-Nummer + QR-Code (angemeldet): sql/math_certificates.sql, Prüfseite /verify/?id=…
//     Namensänderung auf dem Diplom wird nachgetragen (rename_math_certificate).
//  2. Diplom als Bild (PNG) oder PDF speichern – eigenes Canvas-Bild im selben Stil (A4 quer)
//  3. Angemeldet: der in vocabBoss gewählte Trompito (user_achievements → _avatar) statt des festen Elefanten
//  4. Zeile „Beste Zeit bisher …“ / „Neue Bestzeit!“ und „Platz X in der Bestenliste“
// Muss NACH diplom2.js geladen werden.
// ============================================================
(function(){
  var TX = {
    de: { nr: "Diplom-Nr.", pruef: "Prüfen", konto: "Mit einem Konto (angemeldet) bekommt dein Diplom eine Nummer, die jeder prüfen kann.", bild: "🖼 Als Bild speichern", pdf: "📄 Als PDF speichern", best: "Beste Zeit bisher: {t}", neu: "Neue Bestzeit!", platz: "Platz {n} in der Bestenliste", teilen: "Teilen" },
    en: { nr: "Diploma no.", pruef: "Verify", konto: "Logged in with an account, your diploma gets a number anyone can verify.", bild: "🖼 Save as image", pdf: "📄 Save as PDF", best: "Best time so far: {t}", neu: "New best time!", platz: "Rank {n} on the leaderboard", teilen: "Share" },
    es: { nr: "N.º de diploma", pruef: "Comprobar", konto: "Con una cuenta (sesión iniciada), tu diploma recibe un número que cualquiera puede comprobar.", bild: "🖼 Guardar como imagen", pdf: "📄 Guardar como PDF", best: "Mejor tiempo hasta ahora: {t}", neu: "¡Nuevo récord de tiempo!", platz: "Puesto {n} en la clasificación", teilen: "Compartir" },
    zh: { nr: "证书编号", pruef: "验证", konto: "登录账号后，你的证书会有一个任何人都能验证的编号。", bild: "🖼 保存为图片", pdf: "📄 保存为 PDF", best: "目前最好用时：{t}", neu: "新纪录！", platz: "排行榜第 {n} 名", teilen: "分享" },
    fr: { nr: "N° de diplôme", pruef: "Vérifier", konto: "Connecté avec un compte, ton diplôme reçoit un numéro que tout le monde peut vérifier.", bild: "🖼 Enregistrer en image", pdf: "📄 Enregistrer en PDF", best: "Meilleur temps jusqu’ici : {t}", neu: "Nouveau record de temps !", platz: "{n}e place au classement", teilen: "Partager" },
    ru: { nr: "№ диплома", pruef: "Проверить", konto: "Если войти в аккаунт, диплом получит номер, который любой может проверить.", bild: "🖼 Сохранить как картинку", pdf: "📄 Сохранить как PDF", best: "Лучшее время: {t}", neu: "Новый рекорд!", platz: "{n}-е место в таблице лидеров", teilen: "Поделиться" },
    ar: { nr: "رقم الشهادة", pruef: "تحقّق", konto: "عند تسجيل الدخول بحساب تحصل شهادتك على رقم يمكن لأي شخص التحقق منه.", bild: "🖼 حفظ كصورة", pdf: "📄 حفظ كملف PDF", best: "أفضل وقت حتى الآن: {t}", neu: "رقم قياسي جديد!", platz: "المركز {n} في قائمة المتصدرين", teilen: "مشاركة" },
    ja: { nr: "賞状番号", pruef: "確認", konto: "アカウントでログインすると、だれでも確認できる番号が賞状につきます。", bild: "🖼 画像で保存", pdf: "📄 PDF で保存", best: "これまでのベストタイム：{t}", neu: "ベストタイム更新！", platz: "ランキング {n} 位", teilen: "共有" },
    pt: { nr: "N.º do diploma", pruef: "Verificar", konto: "Com uma conta (sessão iniciada), o teu diploma recebe um número que qualquer pessoa pode verificar.", bild: "🖼 Guardar como imagem", pdf: "📄 Guardar como PDF", best: "Melhor tempo até agora: {t}", neu: "Novo recorde de tempo!", platz: "{n}.º lugar na classificação", teilen: "Partilhar" },
    it: { nr: "N. diploma", pruef: "Verifica", konto: "Con un account (accesso effettuato) il tuo diploma riceve un numero che chiunque può verificare.", bild: "🖼 Salva come immagine", pdf: "📄 Salva come PDF", best: "Miglior tempo finora: {t}", neu: "Nuovo record di tempo!", platz: "{n}° posto in classifica", teilen: "Condividi" }
  };
  function L(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || "de"; return TX[l] ? l : "de"; }
  function T(k, v){ var s = TX[L()][k] || TX.de[k]; if(v) for(var x in v) s = s.split("{" + x + "}").join(v[x]); return s; }
  function $(id){ return document.getElementById(id); }
  var GROSS = /[?&]gross=1\b/.test(location.search), APP = GROSS ? "ge" : "ee";
  var VERIFY = "https://math.mistudia.com/verify/?id=";
  function fmt(s){ s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function K(){ var k = window.MS_KONTO; try { if(!k && window.parent !== window) k = window.parent.MS_KONTO; } catch(e){} return k || null; }
  function angemeldet(){ try { var v = K() && K().verbindung(); return !!(v && v.sitzung); } catch(e){ return false; } }
  // 19.12.2026 (Wunsch Markus): Diplom-Nummer + QR auch nur gekoppelt (Code aus VocabBoss) – SQL sql/math_certificates_code.sql
  function koppelCode(){ try { var v = K() && K().verbindung(); return (v && !v.sitzung && v.code) || ""; } catch(e){ return ""; } }
  function skript(src){ return new Promise(function(res, rej){ var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function doppelt(){ try { return typeof window.MS_EE_DOPPELT === "function" && window.MS_EE_DOPPELT(); } catch(e){ return false; } }

  var css = document.createElement("style");
  css.textContent =
    ".d3-id{display:flex;align-items:center;gap:8px;text-align:start}.d3-id img{width:64px;height:64px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;padding:2px}" +
    ".d3-id b{display:block;font:700 12px system-ui,sans-serif;color:#1d4ed8}.d3-id code{display:block;font:600 12px ui-monospace,Menlo,monospace;color:#1e3a8a}.d3-id small{display:block;font:400 10.5px system-ui,sans-serif;color:#64748b}" +
    ".d3-rek{text-align:center;font:600 13px system-ui,sans-serif;color:#7c5a00;margin:-8px 0 14px}.d3-rek:empty{display:none}" +
    ".d3-tip{max-width:640px;margin:-6px auto 12px;text-align:center;font:600 14px system-ui,sans-serif;color:#475569}.d3-tip:empty{display:none}" +
    ".d3-save{display:inline-flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-inline-start:10px}" +
    ".d3-save button{min-height:44px;padding:0 16px;border-radius:12px;border:2px solid #1565c0;background:#fff;color:#1565c0;font:700 16px system-ui,sans-serif;cursor:pointer}" +
    "body.nacht .d3-tip{color:#c8d0de}body.nacht .d3-save button{background:#1e2430;color:#cfe0ff;border-color:#5b9bf0}" +
    "@media print{.d3-tip,.d3-save{display:none!important}}";
  document.head.appendChild(css);

  var st = { id: null, qr: null, best: 0, neu: false, platz: 0, tromp: null };
  var tip = null, rek = null, idBox = null;
  function bauen(){
    if(tip) return true;
    var db = $("diplomBereich"), bar = document.querySelector(".d2-bar"), lvz = document.querySelector(".diplomLevelZeile"), fl = document.querySelector(".diplomFussLinks");
    if(!db || !bar || !lvz || !fl) return false;
    tip = document.createElement("p"); tip.className = "d3-tip no-print"; bar.insertAdjacentElement("afterend", tip);
    rek = document.createElement("div"); rek.className = "d3-rek"; lvz.insertAdjacentElement("afterend", rek);
    idBox = document.createElement("div"); idBox.className = "d3-id"; idBox.hidden = true; fl.appendChild(idBox);
    var ak = document.querySelector(".diplomAktionen");
    if(ak){ var sv = document.createElement("span"); sv.className = "d3-save no-print";
      sv.innerHTML = '<button type="button" data-a="png"></button><button type="button" data-a="pdf"></button>'; ak.appendChild(sv);
      sv.querySelector('[data-a="png"]').addEventListener("click", function(){ speichern("png"); });
      sv.querySelector('[data-a="pdf"]').addEventListener("click", function(){ speichern("pdf"); }); }
    var ni = $("diplomNameInput"), bi = $("d2Name"), tmr = 0;
    var umbenennen = function(){ clearTimeout(tmr); tmr = setTimeout(function(){ if(!st.id || (!angemeldet() && !koppelCode())) return;
      var kc = angemeldet() ? "" : koppelCode();
      K().client().then(function(cl){ return kc ? cl.rpc("rename_math_certificate_code", { p_code: kc, p_id: st.id, p_name: (ni.value || "").trim() })
        : cl.rpc("rename_math_certificate", { p_id: st.id, p_name: (ni.value || "").trim() }); }).catch(function(){}); }, 1200); };
    if(ni) ni.addEventListener("input", umbenennen); if(bi) bi.addEventListener("input", umbenennen);
    texte();
    return true;
  }
  function texte(){
    if(!tip) return;
    var sv = document.querySelector(".d3-save");
    if(sv){ sv.querySelector('[data-a="png"]').textContent = T("bild"); sv.querySelector('[data-a="pdf"]').textContent = T("pdf"); }
    tip.textContent = (!st.id && !angemeldet()) ? T("konto") : "";
    var r = []; if(st.neu) r.push("★ " + T("neu")); else if(st.best) r.push(T("best", { t: fmt(st.best) }));
    if(st.platz) r.push(T("platz", { n: st.platz }));
    rek.textContent = r.join("  ·  ");
    if(st.id){ idBox.hidden = false; idBox.innerHTML = (st.qr ? '<img alt="QR" src="' + st.qr + '">' : "") + "<div><b>" + T("nr") + "</b><code>" + st.id + "</code><small>" + T("pruef") + ": math.mistudia.com/verify</small></div>";
      var w = document.querySelector(".d2-web"); if(w) w.hidden = true; }
    else { idBox.hidden = true; var w2 = document.querySelector(".d2-web"); if(w2) w2.hidden = false; }
  }

  // ---------- 1 + 4: nach dem Diplom ----------
  function bestAlt(){ try { var o = JSON.parse(localStorage.getItem("msFS") || "null"); var z = o && o.zt && o.zt[APP + "-" + aktivModus]; return z > 0 ? z : 0; } catch(e){ return 0; } }
  var vorher = 0;
  var oD = zeigeDiplom;
  zeigeDiplom = function(){
    vorher = bestAlt();
    var sek = 0; try { sek = GESAMTZEIT - timerSekunden; } catch(e){}
    var r = oD.apply(this, arguments);
    var da = $("diplomAussenBereich");
    if(!da || da.style.display !== "block" || doppelt()) return r;
    bauen();
    st.id = null; st.qr = null; st.platz = 0;
    st.neu = !vorher || sek < vorher; st.best = st.neu ? sek : vorher;
    texte();
    if(angemeldet() || koppelCode()) nachAnmeldung(sek);
    return r;
  };
  function nachAnmeldung(sek){
    var k = K(); if(!k) return;
    var ni = $("diplomNameInput");
    k.client().then(function(cl){
      var lvl = (typeof aktuellesLevel !== "undefined" && aktuellesLevel) || "bronze";
      var pts = parseInt(($("badgePunkte") || {}).textContent, 10) || 0, n = (typeof aufgaben !== "undefined" && aufgaben.length) || 45;
      var kc = angemeldet() ? "" : koppelCode(), A = { p_app: APP, p_mode: aktivModus, p_name: (ni && ni.value || "").trim(), p_secs: Math.round(sek), p_points: pts, p_level: lvl, p_tasks: n };
      if(kc) A.p_code = kc;
      cl.rpc(kc ? "issue_math_certificate_code" : "issue_math_certificate", A)
        .then(function(res){ if(res && !res.error && res.data){ st.id = String(res.data);
          var nm = ($("diplomNameInput") || {}).value || ""; if(nm.trim()) (kc ? cl.rpc("rename_math_certificate_code", { p_code: kc, p_id: st.id, p_name: nm.trim() }) : cl.rpc("rename_math_certificate", { p_id: st.id, p_name: nm.trim() })).then(function(){}, function(){});
          return qr(VERIFY + encodeURIComponent(st.id)).then(function(u){ st.qr = u; texte(); }); } })
        .catch(function(){});
      // Platz: Bestenliste kurz nach dem Eintragen (start.js schickt die Zeit selbst)
      setTimeout(function(){ (kc ? cl.rpc("get_math_diploma_top_code", { p_code: kc, p_app: APP, p_mode: aktivModus }) : cl.rpc("get_math_diploma_top", { p_app: APP, p_mode: aktivModus })).then(function(res){
        var me = (res && res.data || []).filter(function(x){ return x.is_me; })[0]; if(me){ st.platz = me.rank; texte(); } }, function(){}); }, 1800);
      if(!kc) trompito(cl);
    }).catch(function(){});
  }
  function qr(text){
    var go = function(){ try { var q = qrcode(0, "M"); q.addData(text); q.make(); return q.createDataURL(6, 2); } catch(e){ return null; } };
    if(typeof qrcode !== "undefined") return Promise.resolve(go());
    return skript("https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js").then(go, function(){ return null; });
  }

  // ---------- 3: gewählter Trompito ----------
  var IMG = { crown: "elefantmantelkrone", streak7: "elefantkrone", battle_series: "elefantmantel", shield: "elefanthutcape", clock: "elefanthut", sword_fire: "elefantcape",
    wave: "elefantwelt", dog25: "elefanthund1", dog100: "elefanthund2", dog365: "elefanthund3", scarf: "elefantschal-de", mhunter: "elefantmatrix", winter: "elefantwinter",
    wm1: "elefant-wm-gold", wm2: "elefant-wm-silber", wm3: "elefant-wm-bronze", base: "elefantnackt" };
  var AUTO = ["crown", "streak7", "battle_series", "shield", "clock", "sword_fire"];
  function trompito(cl){
    if(st.tromp){ setzeTromp(st.tromp); return; }
    cl.auth.getUser().then(function(r){ var u = r && r.data && r.data.user; if(!u) return;
      return cl.from("user_achievements").select("achievements").eq("user_id", u.id).maybeSingle().then(function(res){
        var a = res && res.data && res.data.achievements; if(!a || typeof a !== "object") return;
        var on = function(k){ var x = a[k] || a["ele_" + k]; return !!(x && x.unlocked); };
        var c = "auto"; try { c = (JSON.parse((a._avatar && a._avatar.reason) || "{}").c) || "auto"; } catch(e){}
        var key = null;
        if(c === "base") key = "base";
        else if(c !== "auto" && IMG[c] && (on(c) || /^wm[123]$|^wave$/.test(c))) key = c;
        if(!key){ for(var i = 0; i < AUTO.length; i++) if(on(AUTO[i])){ key = AUTO[i]; break; } }
        if(!key) return;
        st.tromp = "/img/trompito/" + IMG[key] + ".webp"; setzeTromp(st.tromp);
      }); }).catch(function(){});
  }
  function setzeTromp(src){ var e = $("elefantZertifikat"); if(e) e.src = src; }

  // ---------- 2: Bild / PDF ----------
  function bild(src){ return new Promise(function(r){ if(!src) return r(null); var i = new Image(); i.onload = function(){ r(i); }; i.onerror = function(){ r(null); }; i.src = src; }); }
  function txt(id){ var e = $(id); return e ? (e.value !== undefined && e.tagName === "INPUT" ? e.value : e.textContent).trim() : ""; }
  function zeichnen(){
    var W = 1123, H = 794, S = 2, cv = document.createElement("canvas"); cv.width = W * S; cv.height = H * S;
    var c = cv.getContext("2d"); c.scale(S, S);
    var SERIF = "'Playfair Display', Georgia, serif", SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", NAVY = "#12245A", CX = W / 2;
    var rr = function(x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
    var star = function(x, y, r, fill, stroke){ c.beginPath(); for(var i = 0; i < 10; i++){ var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); if(fill){ c.fillStyle = fill; c.fill(); } if(stroke){ c.strokeStyle = stroke; c.lineWidth = 1.5; c.stroke(); } };
    var fit = function(t, w, size, fam, max, min){ var s = size; c.font = w + " " + s + "px " + fam; while(c.measureText(t).width > max && s > min){ s -= 1; c.font = w + " " + s + "px " + fam; } };
    var rtl = L() === "ar";
    return Promise.all([bild("/img/mistudia-logo-learnbygame.png"), bild(($("elefantZertifikat") || {}).src), bild(st.qr), bild("/img/logo-vocabboss.png"),
      (document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load("900 40px 'Playfair Display'"), document.fonts.load("italic 700 40px 'Playfair Display'")]), new Promise(function(r){ setTimeout(r, 1500); })]) : Promise.resolve())
    ]).then(function(I){
      var logo = I[0], el = I[1], qrI = I[2], vbLogo = I[3];
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2B4C9B"; c.beginPath(); c.moveTo(0, 0); c.lineTo(300, 0); c.lineTo(0, 210); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(W, H); c.lineTo(W - 300, H); c.lineTo(W, H - 210); c.closePath(); c.fill();
      rr(18, 18, W - 36, H - 36, 18); c.fillStyle = "#fff"; c.fill();
      rr(28, 28, W - 56, H - 56, 12); c.strokeStyle = "#E0A526"; c.lineWidth = 2; c.stroke();
      [[170, 300], [980, 330], [1040, 520], [300, 690], [820, 700], [120, 560], [1000, 190], [250, 470]].forEach(function(p, i){ star(p[0], p[1], 10 + (i % 3) * 3, null, "#DCE7FB"); });
      // Rosette
      c.fillStyle = "#1E40AF";
      c.beginPath(); c.moveTo(74, 120); c.lineTo(112, 120); c.lineTo(100, 228); c.lineTo(86, 208); c.lineTo(64, 222); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(128, 120); c.lineTo(166, 120); c.lineTo(176, 222); c.lineTo(154, 208); c.lineTo(140, 228); c.closePath(); c.fill();
      var sx = 124, sy = 104, R = 58; c.beginPath(); for(var i = 0; i < 48; i++){ var a = Math.PI * 2 * i / 48 - Math.PI / 2, q = i % 2 ? R * .89 : R; c.lineTo(sx + q * Math.cos(a), sy + q * Math.sin(a)); } c.closePath(); c.fillStyle = "#B7862B"; c.fill();
      c.beginPath(); c.arc(sx, sy, R * .78, 0, Math.PI * 2); c.fillStyle = "#E9B93C"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#fff"; c.stroke();
      c.save(); c.setLineDash([2, 3]); c.globalAlpha = .8; c.lineWidth = 1; c.beginPath(); c.arc(sx, sy, R * .64, 0, Math.PI * 2); c.stroke(); c.restore();
      c.fillStyle = "#fff"; c.textAlign = "center"; c.direction = "ltr"; c.font = "800 8px " + SANS; c.fillText("miStudia", sx, sy - 16);
      fit(txt("d2Sym") || "1×1", 900, 26, SERIF, 64, 12); c.fillText(txt("d2Sym") || "1×1", sx, sy + 10); c.font = "400 9px " + SANS; c.fillText("★ ★ ★", sx, sy + 26);
      // 19.12.2026 (Wunsch Markus): VocabBoss-Logo unter dem miStudia-Logo
      var lh = 0; if(logo){ var lw = 190; lh = lw * logo.height / logo.width; c.drawImage(logo, W - 58 - lw, 46, lw, lh); }
      if(vbLogo){ var vw = 150, vh = vw * vbLogo.height / vbLogo.width; c.drawImage(vbLogo, W - 58 - 190 + (190 - vw) / 2, 46 + lh + 8, vw, vh); }
      // Kopf
      c.direction = rtl ? "rtl" : "ltr"; c.textAlign = "center";
      star(CX - 34, 84, 10, "#F5B301"); star(CX, 78, 15, "#F5B301"); star(CX + 34, 84, 10, "#F5B301");
      c.strokeStyle = "#E0A526"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(CX - 200, 82); c.lineTo(CX - 54, 82); c.moveTo(CX + 54, 82); c.lineTo(CX + 200, 82); c.stroke();
      var ti = txt("diplomTitel"); c.fillStyle = "#0F172A"; fit(ti, 900, 52, SERIF, 560, 24); c.fillText(ti, CX, 156);
      c.fillStyle = "#334155"; c.font = "400 17px " + SANS; c.fillText(txt("diplomText1"), CX, 198);
      var nm = txt("diplomNameInput") || "—"; c.fillStyle = "#1D4ED8"; fit(nm, "italic 700", 54, SERIF, 560, 24); c.fillText(nm, CX, 262);
      c.strokeStyle = "#E0A526"; c.beginPath(); c.moveTo(CX - 260, 284); c.lineTo(CX - 8, 284); c.moveTo(CX + 8, 284); c.lineTo(CX + 260, 284); c.stroke();
      c.fillStyle = "#E0A526"; c.beginPath(); c.arc(CX, 284, 4, 0, Math.PI * 2); c.fill();
      var t2 = ($("diplomText2") || {}).innerText || ""; t2 = t2.replace(/\s*\n\s*/g, " ").trim();
      c.fillStyle = "#334155"; fit(t2, 400, 16, SANS, 640, 11); c.fillText(t2, CX, 324);
      var fa = txt("d2Fach"); c.fillStyle = "#B7791F"; fit(fa, 700, 34, SERIF, 560, 18); c.fillText(fa, CX, 376);
      // Kacheln
      var tiles = [];
      document.querySelectorAll(".diplomBadge").forEach(function(b){ if(getComputedStyle(b).display === "none") return;
        tiles.push({ ic: (b.querySelector(".icon") || {}).textContent || "", w: (b.querySelector(".wert") || {}).textContent || "", l: (b.querySelector(".label") || {}).textContent || "", col: getComputedStyle(b).borderTopColor }); });
      var tW = 110, tG = 12, tTop = 410, tH = 112, all = tiles.length * tW + (tiles.length - 1) * tG, x0 = CX - all / 2;
      tiles.forEach(function(t, i){ var k = rtl ? tiles.length - 1 - i : i, x = x0 + k * (tW + tG), mx = x + tW / 2;
        rr(x, tTop, tW, tH, 12); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = t.col; c.lineWidth = 2; c.stroke();
        c.textAlign = "center"; c.direction = "ltr"; c.font = "26px " + SANS; c.fillText(t.ic, mx, tTop + 36);
        c.fillStyle = "#0F172A"; fit(t.w, 800, 22, SANS, tW - 10, 12); c.fillText(t.w, mx, tTop + 70);
        c.fillStyle = "#475569"; fit(t.l, 500, 12, SANS, tW - 10, 8); c.fillText(t.l, mx, tTop + 94); });
      // Elefant: neben den Kacheln und zur Bildmitte schauend (19.12.2026, Wunsch Markus – Figuren schauen immer zur Mitte)
      if(el){ var es = 190, eh = es * el.height / el.width, ex = rtl ? x0 + all + 24 : x0 - 24 - es, ey = tTop + tH / 2 - eh / 2 + 10;
        c.save(); if(!rtl){ c.translate(ex + es, ey); c.scale(-1, 1); c.drawImage(el, 0, 0, es, eh); } else c.drawImage(el, ex, ey, es, eh); c.restore(); }
      // Level-Band
      var by = tTop + tH + 24, bW = 330, bx = CX - bW / 2, lv = (typeof aktuellesLevel !== "undefined" && aktuellesLevel) || "gold";
      var lc = lv === "silber" ? "#D7DCE4" : lv === "bronze" ? "#D99A5B" : "#F5C542";
      c.fillStyle = NAVY; c.beginPath(); c.moveTo(bx + 24, by); c.lineTo(bx + bW - 24, by); c.lineTo(bx + bW, by + 30); c.lineTo(bx + bW - 24, by + 60); c.lineTo(bx + 24, by + 60); c.lineTo(bx, by + 30); c.closePath(); c.fill();
      c.strokeStyle = lc; c.lineWidth = 2; c.stroke();
      c.textAlign = "center"; c.direction = rtl ? "rtl" : "ltr"; c.fillStyle = "#CBD5E1"; c.font = "600 11px " + SANS; c.fillText(txt("levelLabel"), CX, by + 19);
      var lw2 = txt("levelWert").replace(/★/g, "").trim(); c.fillStyle = lc; c.font = "800 28px " + SANS; c.fillText(lw2, CX, by + 50);
      star(bx + 48, by + 38, 8, lc); star(bx + bW - 48, by + 38, 8, lc);
      var rk = rek ? rek.textContent : ""; if(rk){ c.fillStyle = "#7C5A00"; fit(rk, 600, 13, SANS, 560, 9); c.fillText(rk, CX, by + 88); }
      // Fuß: QR + Nummer links, Datum Mitte, Unterschrift rechts
      var BOT = H - 52;
      c.direction = rtl ? "rtl" : "ltr";
      if(st.id){
        var qs = 76, qx = rtl ? W - 62 - qs : 62, qy = BOT - qs + 10;
        rr(qx - 6, qy - 6, qs + 12, qs + 12, 8); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = "#CBD5E1"; c.lineWidth = 1; c.stroke();
        if(qrI) c.drawImage(qrI, qx, qy, qs, qs);
        var ix = rtl ? qx - 14 : qx + qs + 14; c.textAlign = rtl ? "right" : "left";
        c.fillStyle = "#1D4ED8"; c.font = "700 13px " + SANS; c.fillText(T("nr"), ix, BOT - 30);
        c.direction = "ltr"; c.fillStyle = "#1E3A8A"; c.font = "600 12px ui-monospace, Menlo, monospace"; c.fillText(st.id, ix, BOT - 13);
        c.direction = rtl ? "rtl" : "ltr"; c.fillStyle = "#64748B"; c.font = "400 10.5px " + SANS; c.fillText(T("pruef") + ": math.mistudia.com/verify", ix, BOT + 3);
      } else { c.textAlign = rtl ? "right" : "left"; c.fillStyle = "#475569"; c.font = "600 13px " + SANS; c.fillText("math.mistudia.com", rtl ? W - 62 : 62, BOT); }
      c.textAlign = "center"; c.fillStyle = "#334155"; c.font = "400 13px " + SANS; c.fillText(txt("ausgestelltLabel"), CX, BOT - 26);
      c.fillStyle = "#1D4ED8"; c.font = "700 16px " + SANS; c.fillText(txt("diplomDatum"), CX, BOT - 6);
      var sgx = rtl ? 200 : W - 200, sg = (document.querySelector(".diplomUnterschrift") || {}).textContent || "miStudia";
      c.direction = "ltr"; c.fillStyle = "#1E3A8A"; fit(sg, "italic 700", 28, SERIF, 240, 14); c.fillText(sg, sgx, BOT - 22);
      c.strokeStyle = "#334155"; c.lineWidth = 1; c.beginPath(); c.moveTo(sgx - 110, BOT - 12); c.lineTo(sgx + 110, BOT - 12); c.stroke();
      c.fillStyle = "#334155"; c.font = "500 12px " + SANS; c.fillText("mistudia.com", sgx, BOT + 4);
      return cv;
    });
  }
  function dateiName(ext){ var n = txt("diplomNameInput").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "diplom"; return "einmaleins-diplom-" + n + "." + ext; }
  function speichern(art){
    var bi = $("d2Name"), ni = $("diplomNameInput");
    if(ni && !ni.value.trim()){ var dr = $("drucken"); if(dr) dr.onclick(); return; }   // gleicher Hinweis wie beim Drucken
    zeichnen().then(function(cv){
      if(art === "png"){
        cv.toBlob(function(b){
          var f = null; try { f = new File([b], dateiName("png"), { type: "image/png" }); } catch(e){}
          if(f && navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)){
            navigator.share({ files: [f], title: txt("diplomTitel") }).catch(function(){}); return; }
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = dateiName("png"); document.body.appendChild(a); a.click();
          setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 2000);
        }, "image/png");
        return;
      }
      var mach = function(){ var J = window.jspdf.jsPDF, d = new J({ orientation: "landscape", unit: "mm", format: "a4" });
        d.addImage(cv.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 297, 210); d.save(dateiName("pdf")); };
      if(window.jspdf && window.jspdf.jsPDF) mach();
      else skript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js").then(mach, function(){ window.print(); });
    });
  }
  window.EE_DIPLOM_BILD = zeichnen;   // für Tests

  var oS = sprache; sprache = function(){ var r = oS.apply(this, arguments); texte(); return r; };
  function init(){ if(!bauen()) setTimeout(init, 100); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(init, 60); }); else setTimeout(init, 60);
})();
