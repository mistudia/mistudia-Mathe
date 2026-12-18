// packages/physics-core/eigen-groesse.js → /physics-core/eigen-groesse.js – 18.12.2026 (Wunsch Markus)
// Brücke zwischen „✏️ Eigene Aufgabe“ (/eigene-aufgabe.js, MS_EIGEN) und den Größen mit Einheit (/physics-core/groessen.js, MS_GR)
// für die Physik-Kacheln. Wird nach groessen.js und eigene-aufgabe.js geladen, vor den eigen.js der Kacheln.
//   MS_PH_EIGEN.feld(text, "km/h")        → Wert in SI (Zahl ohne Einheit = in der angegebenen Einheit) oder NaN
//   MS_PH_EIGEN.frage(label, si, "m/s", { stellen }) → Frage für MS_EIGEN: Antwort mit Einheit, jede passende Einheit zählt
//                                            (72 km/h = 20 m/s), Toleranz 1 %; fehlende/falsche Einheit → Hinweis statt „falsch“
//                                            o.nur = "km/h" → Antwort muss in genau dieser Einheit stehen (Umrechnen üben)
//   MS_PH_EIGEN.zeige(si, "m/s", stellen)  → „20 m/s“ (Dezimalzeichen je Sprache)
// Sprache: wie die Kachel (MS_CORE.sprache → window.MS_MATH_LANG), Sprachwechsel über MS_LANG.apply (eigene-aufgabe.js).
(function(){
  "use strict";
  if(!window.MS_EIGEN || !window.MS_GR) return;
  var TX = {
    de: { nur: "Bitte in der verlangten Einheit angeben, z. B. {b}.", ohne: "Bitte mit Einheit eingeben, z. B. {b}.", dim: "Diese Einheit passt nicht – gesucht ist eine Größe wie {b}.", unb: "Diese Einheit kenne ich nicht. Beispiel: {b}." },
    en: { nur: "Please give it in the unit asked for, e.g. {b}.", ohne: "Please include a unit, e.g. {b}.", dim: "That unit doesn’t fit – the answer is a quantity like {b}.", unb: "I don’t know that unit. Example: {b}." },
    es: { nur: "Escríbelo en la unidad pedida, p. ej. {b}.", ohne: "Escríbelo con unidad, p. ej. {b}.", dim: "Esa unidad no encaja: se busca una magnitud como {b}.", unb: "No conozco esa unidad. Ejemplo: {b}." },
    zh: { nur: "请用要求的单位，例如 {b}。", ohne: "请带上单位，例如 {b}。", dim: "这个单位不对——要求的量类似 {b}。", unb: "不认识这个单位。例如：{b}。" },
    fr: { nur: "Donne-le dans l’unité demandée, p. ex. {b}.", ohne: "Écris-le avec une unité, p. ex. {b}.", dim: "Cette unité ne convient pas – on cherche une grandeur comme {b}.", unb: "Je ne connais pas cette unité. Exemple : {b}." },
    ru: { nur: "Укажи в нужной единице, напр. {b}.", ohne: "Укажи единицу измерения, напр. {b}.", dim: "Эта единица не подходит — ищем величину вроде {b}.", unb: "Такой единицы я не знаю. Пример: {b}." },
    ar: { nur: "اكتبه بالوحدة المطلوبة، مثل {b}.", ohne: "اكتبه مع الوحدة، مثل {b}.", dim: "هذه الوحدة لا تناسب – المطلوب كمية مثل {b}.", unb: "لا أعرف هذه الوحدة. مثال: {b}." },
    ja: { nur: "指定された単位で答えてください（例：{b}）。", ohne: "単位をつけて入力してください（例：{b}）。", dim: "この単位は合いません。{b} のような量を答えます。", unb: "その単位はわかりません。例：{b}" },
    pt: { nur: "Dê na unidade pedida, ex. {b}.", ohne: "Digite com unidade, ex. {b}.", dim: "Essa unidade não serve – procura-se uma grandeza como {b}.", unb: "Não conheço essa unidade. Exemplo: {b}." },
    it: { nur: "Scrivilo nell’unità richiesta, es. {b}.", ohne: "Scrivilo con l’unità, es. {b}.", dim: "Questa unità non va bene – si cerca una grandezza come {b}.", unb: "Non conosco questa unità. Esempio: {b}." }
  };
  var LL = { de: 1, en: 1, es: 1, zh: 1, fr: 1, ru: 1, ar: 1, ja: 1, pt: 1, it: 1 };
  if(!window.MS_MATH_LANG && window.MS_CORE && MS_CORE.sprache) window.MS_MATH_LANG = MS_CORE.sprache(LL);
  function lang(){ return LL[window.MS_MATH_LANG] ? window.MS_MATH_LANG : "de"; }
  var t = MS_EIGEN.texte(TX);
  function zeige(si, e, st){ return MS_GR.zeige(si, e, { lang: lang(), stellen: st == null ? 3 : st }); }
  function feld(text, e){
    var s = String(text == null ? "" : text).trim(), r = MS_GR.lies(s, lang()), d = MS_GR.einheit(e);
    if(r.fehler === "einheit" && isFinite(r.zahl)) return r.zahl * d.f;
    if(r.fehler || !MS_GR.dimGleich(r.dim, d.dim)) return NaN;
    return r.si;
  }
  function frage(label, si, e, o){
    o = o || {}; var grund = "", d = MS_GR.einheit(e);
    return { art: "text", label: label, anzeige: function(){ return zeige(si, o.nur || e, o.stellen); },
      pruefe: function(roh){
        var r = MS_GR.vergleiche(String(roh), { si: si, dim: d.dim }, { lang: lang(), tol: o.tol == null ? 0.01 : o.tol });
        if(o.nur && r.grund !== "dimension" && !MS_GR.lies(String(roh), lang()).fehler && MS_GR.lies(String(roh), lang()).einheit !== MS_GR.einheit(o.nur).sym){ grund = "nur"; return null; }
        if(r.ok) return true;
        if(r.grund === "wert") return false;
        grund = r.grund === "dimension" ? "dim" : r.grund === "unbekannt" ? "unb" : "ohne"; return null;
      },
      fehler: function(){ return t(grund || "ohne", { b: "12 " + (o.nur ? MS_GR.einheit(o.nur).sym : d.sym) }); } };
  }
  window.MS_PH_EIGEN = { feld: feld, frage: frage, zeige: zeige, lang: lang };
})();
