// ============================================================
// einmaleins/diplom2.js – 17.12.2026 (Wunsch Markus): Diplom im Stil des vocabBoss-Zertifikats („Verspielt“)
//  • Titel „Einmaleins-Diplom“ (Plus/Minus: „Rechen-Diplom“) statt „Zertifikat“
//  • dunkelblauer Rahmen mit hellen Ecken, weiße Karte mit Goldlinie, Rosette oben links, Logo oben rechts,
//    Trompito links, Name in blauer Schreibschrift, Fach in Gold, Kacheln, Level als Sechseck-Banner
//  • Name klarer: Feld „Dein Name fürs Diplom“ über dem Diplom (angemeldet: vorausgefüllt),
//    Drucken ohne Namen fragt erst nach dem Namen
//  • Zertifikat-ID entfernt – sie war nur eine Zufallszahl und ließ sich nirgends prüfen
// Muss NACH gross.js, zeit2.js und start.js geladen werden (umhüllt sprache/modus/zeigeDiplom).
// ============================================================
(function(){
  var TX = {
    de: { ee: "EINMALEINS-DIPLOM", re: "RECHEN-DIPLOM", bar: "✎ Dein Name fürs Diplom:", ph: "Name eintippen", leer: "Trag bitte zuerst deinen Namen ein – er steht dann auf dem Diplom.", team: "miStudia-Team" },
    en: { ee: "TIMES TABLES DIPLOMA", re: "MATH DIPLOMA", bar: "✎ Your name for the diploma:", ph: "Type your name", leer: "Please type your name first – it will appear on the diploma.", team: "miStudia team" },
    es: { ee: "DIPLOMA DE LAS TABLAS", re: "DIPLOMA DE CÁLCULO", bar: "✎ Tu nombre para el diploma:", ph: "Escribe tu nombre", leer: "Escribe primero tu nombre: aparecerá en el diploma.", team: "Equipo miStudia" },
    zh: { ee: "乘法口诀证书", re: "计算证书", bar: "✎ 证书上的名字：", ph: "输入你的名字", leer: "请先输入你的名字——它会写在证书上。", team: "miStudia 团队" },
    fr: { ee: "DIPLÔME DES TABLES", re: "DIPLÔME DE CALCUL", bar: "✎ Ton nom pour le diplôme :", ph: "Tape ton nom", leer: "Tape d’abord ton nom – il apparaîtra sur le diplôme.", team: "L’équipe miStudia" },
    ru: { ee: "ДИПЛОМ ПО ТАБЛИЦЕ УМНОЖЕНИЯ", re: "ДИПЛОМ ПО СЧЁТУ", bar: "✎ Твоё имя для диплома:", ph: "Введи имя", leer: "Сначала введи своё имя – оно будет на дипломе.", team: "Команда miStudia" },
    ar: { ee: "شهادة جدول الضرب", re: "شهادة الحساب", bar: "✎ اسمك على الشهادة:", ph: "اكتب اسمك", leer: "اكتب اسمك أولًا – سيظهر على الشهادة.", team: "فريق miStudia" },
    ja: { ee: "九九の賞状", re: "計算の賞状", bar: "✎ 賞状にのせる名前：", ph: "名前を入力", leer: "先に名前を入力してください。賞状にのります。", team: "miStudia チーム" },
    pt: { ee: "DIPLOMA DA TABUADA", re: "DIPLOMA DE CÁLCULO", bar: "✎ O teu nome para o diploma:", ph: "Escreve o teu nome", leer: "Escreve primeiro o teu nome – vai aparecer no diploma.", team: "Equipa miStudia" },
    it: { ee: "DIPLOMA DELLE TABELLINE", re: "DIPLOMA DI CALCOLO", bar: "✎ Il tuo nome per il diploma:", ph: "Scrivi il tuo nome", leer: "Scrivi prima il tuo nome: comparirà sul diploma.", team: "Il team miStudia" }
  };
  function L(){ var l = (typeof aktivSprache !== "undefined" && aktivSprache) || "de"; return TX[l] ? l : "de"; }
  function T(k){ return TX[L()][k] || TX.de[k]; }
  function $(id){ return document.getElementById(id); }
  var SYM = { mal: "1×1", geteilt: "÷", plus: "+", minus: "−", profi: "20²" };

  var css = document.createElement("style");
  css.textContent =
    "#diplomBereich{background:linear-gradient(135deg,#3555b0 0,#3555b0 9%,#13245c 9%,#13245c 91%,#3555b0 91%)!important;border:0!important;border-radius:10px!important;padding:14px!important;box-shadow:0 14px 34px rgba(0,0,0,.22)!important;overflow:visible!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "#diplomBereich::before{display:none!important}" +
    ".d2-karte{position:relative;background:#fff;border-radius:14px;padding:26px 26px 22px;overflow:hidden;color:#0f172a}" +
    ".d2-karte::before{content:'';position:absolute;inset:8px;border:2px solid #d9ac36;border-radius:10px;pointer-events:none}" +
    ".d2-karte .diplomStern{color:transparent!important;-webkit-text-stroke:1.2px #c7d3f0;opacity:.9!important}" +
    ".d2-karte .diplomMedaille{display:none!important}" +
    ".d2-ros{position:absolute;top:18px;left:26px;width:96px;height:132px;z-index:3;pointer-events:none}" +
    ".d2-ros .rb{position:absolute;top:58px;width:26px;height:72px;background:#1f3fa6;clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)}" +
    ".d2-ros .rb.l{left:18px;transform:rotate(14deg)}.d2-ros .rb.r{right:18px;transform:rotate(-14deg)}" +
    ".d2-ros .sc{position:absolute;top:0;left:3px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#e9b93c 0 58%,#b7862b 59% 62%,#e9b93c 63%);box-shadow:0 0 0 4px #b7862b,0 2px 6px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center}" +
    ".d2-ros .sc::after{content:'';position:absolute;inset:7px;border-radius:50%;border:1.5px dashed rgba(255,255,255,.75)}" +
    ".d2-ros small{font:800 8px system-ui,sans-serif;letter-spacing:1px}.d2-ros b{font:900 24px 'Playfair Display',Georgia,serif;line-height:1.05}.d2-ros i{font-style:normal;font-size:9px;letter-spacing:2px}" +
    ".d2-karte #diplomLogo{top:22px!important;right:28px!important;max-width:150px!important}" +
    ".d2-karte #elefantZertifikat{left:26px!important;top:46%!important;bottom:auto!important;width:110px!important;transform:scaleX(-1)}" +   // 19.12.2026: schaut zur Mitte
    "html[dir=rtl] .d2-karte #elefantZertifikat{transform:none}" +
    ".d2-karte #diplomLogoVB{position:absolute;top:106px;right:43px;max-width:120px;width:26%;height:auto;z-index:3}" +   // 19.12.2026: VocabBoss-Logo
    ".d2-karte .diplomSterneZeile .stern{color:#e9a92a!important}" +
    ".d2-karte #diplomTitel{font-size:clamp(24px,4vw,42px)!important;letter-spacing:1px!important;color:#0f172a!important;line-height:1.1;margin:4px 150px 8px!important}" +
    ".d2-karte #diplomText1{color:#334155!important}" +
    ".d2-karte #diplomNameInput{font-family:'Playfair Display',Georgia,serif!important;font-style:italic;font-weight:700!important;font-size:44px!important;color:#1d4ed8!important;border-bottom:2px dashed #93c5fd!important}" +
    ".d2-karte #diplomNameInput::placeholder{color:#93a8d6;font-weight:600}" +
    ".d2-karte .diplomTrenner{height:2px!important;background:linear-gradient(90deg,transparent,#d9ac36 20%,#d9ac36 80%,transparent)!important;width:60%!important}" +
    ".d2-karte #diplomText2{color:#334155!important;margin-bottom:6px!important}.d2-karte #diplomText2 .marke{color:#b7862b!important}" +
    ".d2-fach{text-align:center;font:700 clamp(22px,4vw,34px) 'Playfair Display',Georgia,serif;color:#b7862b;letter-spacing:1px;margin:0 0 14px}" +
    ".d2-karte .diplomBadge{border-radius:14px!important;min-width:104px!important;background:#fff!important}" +
    ".d2-karte .badge-lila{display:none!important}" +
    ".d2-karte .diplomLevel{background:#d9ac36!important;clip-path:polygon(7% 0,93% 0,100% 50%,93% 100%,7% 100%,0 50%);border:0!important;border-radius:0!important;padding:3px!important;display:block!important}" +
    ".d2-hex{background:#13245c;clip-path:polygon(7% 0,93% 0,100% 50%,93% 100%,7% 100%,0 50%);padding:6px 46px 7px;text-align:center;color:#fff}" +
    ".d2-hex #levelLabel{display:block;font:700 10px system-ui,sans-serif;letter-spacing:2px;color:#e2e8f0}" +
    ".d2-hex #levelWert{display:block;font:900 24px system-ui,sans-serif;letter-spacing:2px;color:#f5cf5b}" +
    ".d2-hex.silber #levelWert{color:#e5e7eb}.d2-hex.bronze #levelWert{color:#f0a55a}" +
    ".d2-altid{display:none!important}.d2-karte .diplomSiegel{display:none!important}" +
    ".d2-web{font:600 12px system-ui,sans-serif;color:#475569}" +
    ".d2-karte .diplomUnterschrift{font-family:'Playfair Display',Georgia,serif!important;font-style:italic;font-size:26px!important;color:#1e3a8a!important;border-bottom:1px solid #334155!important}" +
    ".d2-karte #diplomDatum{color:#1d4ed8!important}" +
    ".d2-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 10px;margin:0 auto 14px;padding:10px 14px;max-width:640px;background:#eef5ff;border:2px solid #1565c0;border-radius:14px;font:700 17px system-ui,sans-serif;color:#0b2a5c}" +
    ".d2-bar input{flex:1 1 220px;min-width:0;font:700 20px system-ui,sans-serif;padding:8px 12px;border:2px solid #b0b0b8;border-radius:10px;color:#1a2233;background:#fff}" +
    ".d2-bar.fehlt{border-color:#dc2626;background:#fef2f2}.d2-bar .d2-msg{flex-basis:100%;text-align:center;font-size:14px;color:#b91c1c}.d2-bar .d2-msg:empty{display:none}" +
    "body.nacht .d2-bar{background:#1c2a48;border-color:#5b9bf0;color:#e6e9f0}body.nacht .d2-bar input{background:#141821;color:#fff;border-color:#4a5262}body.nacht .d2-bar.fehlt{background:#3b1d1d}body.nacht .d2-bar .d2-msg{color:#fca5a5}" +
    "@media (max-width:640px){.d2-karte{padding:18px 12px 16px}.d2-ros{transform:scale(.62);transform-origin:top left;left:14px;top:12px}.d2-karte #diplomLogo{max-width:96px!important;right:16px!important}.d2-karte #diplomLogoVB{top:70px;right:24px;max-width:78px}" +
    ".d2-karte #diplomTitel{margin:58px 4px 6px!important}.d2-karte #elefantZertifikat{display:none!important}.d2-karte #diplomNameInput{font-size:30px!important}.d2-hex{padding:5px 28px}" +
    ".d2-karte .diplomBadges{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}.d2-karte .diplomBadge{min-width:0!important}" +
    ".d2-karte .diplomFuss{flex-direction:column;align-items:center!important;text-align:center}.d2-karte .diplomFussRechts{text-align:center!important}}" +
    "@media print{.d2-bar{display:none!important}#diplomBereich{box-shadow:none!important}}";
  document.head.appendChild(css);

  var karte = null, bar = null;
  function bauen(){
    var db = $("diplomBereich"); if(!db || karte) return;
    karte = document.createElement("div"); karte.className = "d2-karte";
    while(db.firstChild) karte.appendChild(db.firstChild);
    db.appendChild(karte);
    var ros = document.createElement("div"); ros.className = "d2-ros"; ros.setAttribute("aria-hidden", "true");
    ros.innerHTML = '<span class="rb l"></span><span class="rb r"></span><span class="sc"><small>miStudia</small><b id="d2Sym">1×1</b><i>★ ★ ★</i></span>';
    karte.insertBefore(ros, karte.firstChild);
    var fach = document.createElement("div"); fach.className = "d2-fach"; fach.id = "d2Fach";
    var t2 = $("diplomText2"); if(t2) t2.insertAdjacentElement("afterend", fach);
    var lv = document.querySelector(".diplomLevel");
    if(lv){ var lab = $("levelLabel"), wert = $("levelWert"), hex = document.createElement("div"); hex.className = "d2-hex"; hex.id = "d2Hex";
      lv.innerHTML = ""; if(lab) hex.appendChild(lab); if(wert) hex.appendChild(wert); lv.appendChild(hex); }
    var fl = document.querySelector(".diplomFussLinks");
    var altId = $("zertifikatId"); if(altId && altId.parentNode) altId.parentNode.classList.add("d2-altid");
    if(fl){ var w = document.createElement("div"); w.className = "d2-web"; w.textContent = "math.mistudia.com"; fl.insertBefore(w, fl.firstChild); }
    var fr = document.querySelector(".diplomFussRechts");
    if(fr && fr.lastElementChild && /mistudia\.de/.test(fr.lastElementChild.textContent)) fr.lastElementChild.textContent = "mistudia.com";
    // Namensfeld über dem Diplom
    bar = document.createElement("div"); bar.className = "d2-bar no-print";
    bar.innerHTML = '<label for="d2Name"></label><input id="d2Name" type="text" maxlength="40" autocomplete="name"><span class="d2-msg" role="status"></span>';
    db.parentNode.insertBefore(bar, db);
    var ni = $("diplomNameInput"), bi = $("d2Name");
    function sync(von, nach){ nach.value = von.value; if(von.value.trim()){ bar.classList.remove("fehlt"); bar.querySelector(".d2-msg").textContent = ""; } }
    bi.addEventListener("input", function(){ sync(bi, ni); });
    ni.addEventListener("input", function(){ sync(ni, bi); });
    var dr = $("drucken");
    if(dr){ var alt = dr.onclick; dr.onclick = function(e){
      if(!ni.value.trim()){ bar.classList.add("fehlt"); bar.querySelector(".d2-msg").textContent = T("leer"); try { bi.focus(); bar.scrollIntoView({ block: "center", behavior: "smooth" }); } catch(x){} return; }
      return alt ? alt.call(this, e) : window.print(); }; }
    texte2();
  }
  // angemeldet → Name aus dem Konto vorausfüllen (nur wenn noch leer)
  function kontoName(){
    var k = window.MS_KONTO; try { if(!k && window.parent !== window) k = window.parent.MS_KONTO; } catch(e){}
    if(!k) return;
    try { var v = k.verbindung && k.verbindung(); if(!(v && v.sitzung)) return; } catch(e){ return; }
    k.client().then(function(cl){ return cl.auth.getUser().then(function(r){ var u = r && r.data && r.data.user; if(!u) return null;
      return cl.from("profiles").select("username").eq("id", u.id).maybeSingle().then(function(pp){ return (pp && pp.data && pp.data.username) || null; }, function(){ return null; }); }); })
      .then(function(n){ var ni = $("diplomNameInput"), bi = $("d2Name"); if(n && ni && !ni.value.trim()){ ni.value = n; if(bi) bi.value = n; try { ni.dispatchEvent(new Event("input")); } catch(e){} } }).catch(function(){});
  }
  function texte2(){
    if(!karte) return;
    var m = (typeof aktivModus !== "undefined" && aktivModus) || "mal";
    var ti = $("diplomTitel"); if(ti) ti.textContent = (m === "plus" || m === "minus") ? T("re") : T("ee");
    var sy = $("d2Sym"); if(sy) sy.textContent = SYM[m] || "1×1";
    var f = $("d2Fach"); if(f){ var lb = { mal: "modusMalLabel", geteilt: "modusGeteiltLabel", plus: "modusPlusLabel", minus: "modusMinusLabel", profi: "modusProfiLabel" }[m], el = lb && $(lb);
      var gr = /[?&]gross=1\b/.test(location.search) && (m === "mal" || m === "geteilt" || m === "profi"), br = $("badgeReihen");
      f.textContent = (el ? el.textContent : "").toUpperCase() + (br && br.textContent ? " · " + br.textContent : "") + (gr ? " ★" : ""); }
    var u = document.querySelector(".diplomUnterschrift"); if(u) u.textContent = T("team");
    if(bar){ bar.querySelector("label").textContent = T("bar"); $("d2Name").placeholder = T("ph"); if(bar.classList.contains("fehlt")) bar.querySelector(".d2-msg").textContent = T("leer"); }
    var hx = $("d2Hex"); if(hx){ var lvl = (typeof aktuellesLevel !== "undefined" && aktuellesLevel) || "gold"; hx.className = "d2-hex " + lvl; }
  }
  var oS = sprache; sprache = function(){ var r = oS.apply(this, arguments); texte2(); return r; };
  var oM = modus; modus = function(){ var r = oM.apply(this, arguments); texte2(); return r; };
  var oD = zeigeDiplom; zeigeDiplom = function(){ var r = oD.apply(this, arguments); texte2(); kontoName(); return r; };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(bauen, 20); }); else setTimeout(bauen, 20);
})();
