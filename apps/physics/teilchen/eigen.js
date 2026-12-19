// physik/teilchen/eigen.js – 19.12.2026 (Wunsch Markus): „✏️ Eigene Aufgabe“ (Rahmen MS_PH_EIGEN.kachel)
// Eigene Quark-Kombination (3 Quarks, 3 Antiquarks oder Quark + Antiquark – nur diese kommen frei vor) →
// Ladung (u, c, t: +⅔ e; d, s, b: −⅓ e; Antiquarks umgekehrt), Baryonenzahl, Art (Baryon / Antibaryon / Meson); bekannte Teilchen benannt.
// Schreibweise: Antiquark mit ~ davor (u~d = π⁺) oder mit Überstrich (ū, d̄).
(function(){
  "use strict";
  if(!window.MS_PH_EIGEN || !MS_PH_EIGEN.kachel) return;
  var QL = { u: 2, d: -1, c: 2, s: -1, t: 2, b: -1 };
  var NAME = { uud: "p", udd: "n", uuu: "Δ⁺⁺", ddd: "Δ⁻", uds: "Λ⁰ / Σ⁰", sss: "Ω⁻", uus: "Σ⁺", dds: "Σ⁻", uss: "Ξ⁰", dss: "Ξ⁻",
    "~d u": "π⁺", "~u d": "π⁻", "~s u": "K⁺", "~u s": "K⁻", "~s d": "K⁰", "~d s": "K̄⁰", "~u u": "π⁰ / η", "~d d": "π⁰ / η", "~s s": "η / φ", "~c c": "J/ψ", "~u c": "D⁰", "~d c": "D⁺",
    "~d~u~u": "p̄", "~d~d~u": "n̄" };
  var T = {
    de: { f_q: "Quarks (z. B. uud, u~d)", Q: "Ladung (in e) =", B: "Baryonenzahl =", art: "Art:", ba: "Baryon", ab: "Antibaryon", me: "Meson", fehl2: "Erlaubte Zeichen: u d s c b t, Antiquark mit ~ davor (z. B. u~d) oder ū/d̄.", frei: "Frei kommen nur drei Quarks, drei Antiquarks oder ein Quark mit einem Antiquark vor.", be: "bekannt als", lad: "Ladung: u, c, t = +⅔ · e; d, s, b = −⅓ · e; Antiquarks umgekehrt", bz: "Baryonenzahl: Quark +⅓, Antiquark −⅓", tip: "Antiquark mit ~ davor schreiben: u~d ist u mit Anti-d." },
    en: { f_q: "Quarks (e.g. uud, u~d)", Q: "Charge (in e) =", B: "Baryon number =", art: "Type:", ba: "baryon", ab: "antibaryon", me: "meson", fehl2: "Allowed letters: u d s c b t, antiquark with ~ in front (e.g. u~d) or ū/d̄.", frei: "Only three quarks, three antiquarks or one quark with one antiquark occur freely.", be: "known as", lad: "Charge: u, c, t = +⅔ · e; d, s, b = −⅓ · e; antiquarks the other way round", bz: "Baryon number: quark +⅓, antiquark −⅓", tip: "Write an antiquark with ~ in front: u~d is u with anti-d." },
    es: { f_q: "Quarks (p. ej. uud, u~d)", Q: "Carga (en e) =", B: "Número bariónico =", art: "Tipo:", ba: "barión", ab: "antibarión", me: "mesón", fehl2: "Letras permitidas: u d s c b t; antiquark con ~ delante (p. ej. u~d) o ū/d̄.", frei: "Libres solo hay tres quarks, tres antiquarks o un quark con un antiquark.", be: "conocido como", lad: "Carga: u, c, t = +⅔ · e; d, s, b = −⅓ · e; antiquarks al revés", bz: "Número bariónico: quark +⅓, antiquark −⅓", tip: "Escribe el antiquark con ~ delante: u~d es u con anti-d." },
    zh: { f_q: "夸克（例如 uud、u~d）", Q: "电荷（以 e 为单位）=", B: "重子数 =", art: "类型：", ba: "重子", ab: "反重子", me: "介子", fehl2: "可用字母：u d s c b t，反夸克前加 ~（例如 u~d）或写 ū/d̄。", frei: "自由存在的只有三个夸克、三个反夸克或一个夸克加一个反夸克。", be: "即", lad: "电荷：u、c、t = +⅔ · e；d、s、b = −⅓ · e；反夸克相反", bz: "重子数：夸克 +⅓，反夸克 −⅓", tip: "反夸克前加 ~：u~d 表示 u 和反 d。" },
    fr: { f_q: "Quarks (p. ex. uud, u~d)", Q: "Charge (en e) =", B: "Nombre baryonique =", art: "Type :", ba: "baryon", ab: "antibaryon", me: "méson", fehl2: "Lettres permises : u d s c b t ; antiquark avec ~ devant (p. ex. u~d) ou ū/d̄.", frei: "À l’état libre, seulement trois quarks, trois antiquarks ou un quark avec un antiquark.", be: "connu comme", lad: "Charge : u, c, t = +⅔ · e ; d, s, b = −⅓ · e ; antiquarks à l’inverse", bz: "Nombre baryonique : quark +⅓, antiquark −⅓", tip: "Écris un antiquark avec ~ devant : u~d est u avec anti-d." },
    ru: { f_q: "Кварки (напр. uud, u~d)", Q: "Заряд (в e) =", B: "Барионное число =", art: "Вид:", ba: "барион", ab: "антибарион", me: "мезон", fehl2: "Допустимые буквы: u d s c b t, антикварк с ~ впереди (напр. u~d) или ū/d̄.", frei: "В свободном виде бывают только три кварка, три антикварка или кварк с антикварком.", be: "известен как", lad: "Заряд: u, c, t = +⅔ · e; d, s, b = −⅓ · e; у антикварков наоборот", bz: "Барионное число: кварк +⅓, антикварк −⅓", tip: "Антикварк пиши с ~ впереди: u~d – это u и анти-d." },
    ar: { f_q: "الكواركات (مثل uud، u~d)", Q: "الشحنة (بوحدة e) =", B: "العدد الباريوني =", art: "النوع:", ba: "باريون", ab: "باريون مضاد", me: "ميزون", fehl2: "الحروف المسموحة: u d s c b t، والكوارك المضاد مع ~ قبله (مثل u~d) أو ū/d̄.", frei: "لا توجد حرة إلا ثلاثة كواركات أو ثلاثة كواركات مضادة أو كوارك مع كوارك مضاد.", be: "معروف باسم", lad: "الشحنة: u و c و t = +⅔ · e؛ d و s و b = −⅓ · e؛ والمضادة بالعكس", bz: "العدد الباريوني: الكوارك +⅓، المضاد −⅓", tip: "اكتب الكوارك المضاد مع ~ قبله: u~d هو u مع ضد d." },
    ja: { f_q: "クォーク（例：uud、u~d）", Q: "電荷（e 単位）=", B: "バリオン数 =", art: "種類：", ba: "バリオン", ab: "反バリオン", me: "中間子", fehl2: "使える文字：u d s c b t。反クォークは前に ~（例：u~d）か ū/d̄。", frei: "単独で存在するのは、クォーク3個、反クォーク3個、クォーク1個と反クォーク1個の組だけ。", be: "名前", lad: "電荷：u, c, t = +⅔ · e；d, s, b = −⅓ · e；反クォークは逆", bz: "バリオン数：クォーク +⅓、反クォーク −⅓", tip: "反クォークは前に ~：u~d は u と反 d。" },
    pt: { f_q: "Quarks (ex. uud, u~d)", Q: "Carga (em e) =", B: "Número bariônico =", art: "Tipo:", ba: "bárion", ab: "antibárion", me: "méson", fehl2: "Letras permitidas: u d s c b t; antiquark com ~ antes (ex. u~d) ou ū/d̄.", frei: "Livres só existem três quarks, três antiquarks ou um quark com um antiquark.", be: "conhecido como", lad: "Carga: u, c, t = +⅔ · e; d, s, b = −⅓ · e; antiquarks ao contrário", bz: "Número bariônico: quark +⅓, antiquark −⅓", tip: "Escreva o antiquark com ~ antes: u~d é u com anti-d." },
    it: { f_q: "Quark (es. uud, u~d)", Q: "Carica (in e) =", B: "Numero barionico =", art: "Tipo:", ba: "barione", ab: "antibarione", me: "mesone", fehl2: "Lettere ammesse: u d s c b t; antiquark con ~ davanti (es. u~d) o ū/d̄.", frei: "Liberi esistono solo tre quark, tre antiquark o un quark con un antiquark.", be: "noto come", lad: "Carica: u, c, t = +⅔ · e; d, s, b = −⅓ · e; antiquark al contrario", bz: "Numero barionico: quark +⅓, antiquark −⅓", tip: "Scrivi l’antiquark con ~ davanti: u~d è u con anti-d." }
  };
  // „u~d“, „u ~d“, „ud̄“, „ūd“ → [{q:"u",a:false},{q:"d",a:true}]; null bei unbekannten Zeichen
  function lies(s){
    s = String(s).normalize("NFD").replace(/[\s,·+]/g, ""); var r = [], anti = false;
    for(var i = 0; i < s.length; i++){
      var ch = s[i];
      if(ch === "~"){ if(anti) return null; anti = true; continue; }
      if(ch === "\u0304"){ if(!r.length || r[r.length - 1].a) return null; r[r.length - 1].a = true; continue; }
      var q = ch.toLowerCase(); if(!QL.hasOwnProperty(q)) return null;
      r.push({ q: q, a: anti }); anti = false;
    }
    return anti ? null : r;
  }
  function sym(x){ return x.a ? x.q + "\u0304" : x.q; }
  // Drittel als Text: 3 → „+1“, 6 → „+2“, −1 → „−⅓“, 2 → „+⅔“
  function drittel(n){ if(n === 0) return "0"; var v = n > 0 ? "+" : "−", m = Math.abs(n); if(m % 3 === 0) return v + (m / 3); return v + (m > 3 ? Math.floor(m / 3) + " " : "") + (m % 3 === 1 ? "⅓" : "⅔"); }
  function schluessel(r){ var q = r.filter(function(x){ return !x.a; }).map(function(x){ return x.q; }).sort(), a = r.filter(function(x){ return x.a; }).map(function(x){ return "~" + x.q; }).sort();
    return r.length === 3 ? (a.length ? a.join("") : q.join("")) : a.concat(q).join(" "); }
  // Namensliste auf dieselbe Schreibweise wie schluessel() bringen (Quarks sortiert): „uud“ → „duu“
  var NAMEN = {}; Object.keys(NAME).forEach(function(k){ var r = lies(k); if(r) NAMEN[schluessel(r)] = NAME[k]; });
  MS_PH_EIGEN.kachel({ tx: T, bsp: "uud, u~d", hinweis: "tip",
    felder: { q: { text: true, ph: "uud", sym: "q" } },
    arten: [
      { k: "qk", braucht: ["q"], ziel: "Q, B",
        pruefe: function(g, H){ var r = lies(g.q); if(!r || !r.length) return H.t("fehl2"); var n = r.filter(function(x){ return x.a; }).length;
          if(!((r.length === 3 && (n === 0 || n === 3)) || (r.length === 2 && n === 1))) return H.t("frei"); g.r = r; },
        rechne: function(g, H){ var r = g.r, n = r.filter(function(x){ return x.a; }).length;
          var q3 = r.reduce(function(s, x){ return s + (x.a ? -1 : 1) * QL[x.q]; }, 0), b3 = r.reduce(function(s, x){ return s + (x.a ? -1 : 1); }, 0);
          var art = r.length === 2 ? "me" : (n ? "ab" : "ba"), nm = NAMEN[schluessel(r)];
          return { fragen: [H.zahl("Q", q3 / 3, 0.001), H.zahl("B", b3 / 3, 0.001), H.wahl("art", art, [["ba", "ba"], ["ab", "ab"], ["me", "me"]])],
            weg: [H.t("lad"), "Q = " + r.map(function(x){ return drittel((x.a ? -1 : 1) * QL[x.q]); }).join(" ") + " = " + drittel(q3) + " e", H.t("bz"), "B = " + r.map(function(x){ return x.a ? "−⅓" : "+⅓"; }).join(" ") + " = " + drittel(b3), r.map(sym).join(" ") + ": " + H.t(art) + (nm ? " – " + H.t("be") + " " + nm : "")] }; } }
    ] });
})();
