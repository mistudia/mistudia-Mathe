// ============================================================
// physik/teilchen/app.js – Kachel „Teilchenphysik“ (miStudia Physik, 15.12.2026)
// Erklärung 1: Quark-Baukasten – bis zu drei Quarks oder Antiquarks wählen; Ladung (in Dritteln gerechnet), Baryonenzahl,
//   bekanntes Teilchen (Proton, Neutron, Pion, Kaon …) und ob die Kombination frei vorkommen kann (3 Quarks, 3 Antiquarks, Quark + Antiquark).
// Erklärung 2: Standardmodell – Raster der 17 Elementarteilchen (Quarks, Leptonen, Austauschteilchen, Higgs); Klick zeigt Ladung, Masse, Generation, Wechselwirkungen.
// Erklärung 3: Prozesse – β⁻, β⁺, Paarvernichtung, Paarerzeugung, Myon- und Pionzerfall mit Erhaltung von Ladung Q, Baryonenzahl B und Leptonenzahl L.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.teilchen, Thema „teilchenphysik“:
//   Stufe 1 Ladung aus Quarks · 2 Quarkinhalt und Baryonenzahl · 3 Erhaltungssätze (fehlendes Teilchen) · 4 Ruheenergie, Paarerzeugung, Vernichtung
// Stufen 1–3 sind ganze Zahlen (auch negativ), Stufe 4 Größen mit Einheit (MeV, kg).
// ============================================================
(function(){
  "use strict";
  var PD = window.PTP, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var MEV = 1.602176634e-13, C = 299792458;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function punkt(){ return ["en", "zh", "ja"].indexOf(lang) >= 0; }
  function komma(s){ return punkt() ? String(s) : String(s).replace(".", ","); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function zahl(x, sig){
    if(x === 0) return "0"; sig = sig || 4; var a = Math.abs(x);
    if(a >= 1e5 || a < 1e-3){ var e = Math.floor(Math.log10(a)), r = +(x / Math.pow(10, e)).toPrecision(sig); if(Math.abs(r) >= 10){ r /= 10; e++; } return komma(String(r)).replace("-", "−") + " · 10" + String(e).replace(/[-\d]/g, function(d){ return HOCH[d]; }); }
    return komma(String(+x.toPrecision(sig))).replace("-", "−");
  }
  function G(si, e, sig){ var u = MS_GR.einheit(e); return zahl(si / u.f, sig) + " " + u.sym; }
  function vz(n){ return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }   // Vorzeichen für Ladungen
  function drittel(n){ if(n % 3 === 0) return vz(n / 3); return (n < 0 ? "−" : "+") + Math.abs(n) + "/3"; }

  // Quarks: Ladung in Dritteln; Großbuchstabe = Antiquark
  var QL = { u: 2, d: -1, c: 2, s: -1, t: 2, b: -1 };
  function qSym(q){ var a = q === q.toUpperCase(), k = q.toLowerCase(); return a ? k + "̄" : k; }   // Überstrich für Antiquarks
  function ladung3(qs){ return qs.reduce(function(s, q){ var a = q === q.toUpperCase(); return s + (a ? -1 : 1) * QL[q.toLowerCase()]; }, 0); }
  function baryon3(qs){ return qs.reduce(function(s, q){ return s + (q === q.toUpperCase() ? -1 : 1); }, 0); }
  function schluessel(qs){ return qs.slice().sort().join(""); }
  // bekannte Hadronen: Schlüssel (sortiert) → Symbol, Namensschlüssel
  var HAD = { "duu": ["p", "nP"], "ddu": ["n", "nN"], "uuu": ["Δ⁺⁺", "nDelta"], "ddd": ["Δ⁻", "nDelta"], "dsu": ["Λ⁰", "nLambda"], "suu": ["Σ⁺", "nSigma"], "dds": ["Σ⁻", "nSigma"], "ssu": ["Ξ⁰", "nXi"], "dss": ["Ξ⁻", "nXi"], "sss": ["Ω⁻", "nOmega"], "cdu": ["Λc⁺", "nLambda"],
    "DUU": ["p̄", "nAP"], "DDU": ["n̄", "nAN"], "Du": ["π⁺", "nPion"], "Ud": ["π⁻", "nPion"], "Uu": ["π⁰", "nPion"], "Dd": ["π⁰", "nPion"], "Su": ["K⁺", "nKaon"], "Us": ["K⁻", "nKaon"], "Sd": ["K⁰", "nKaon"], "Ds": ["K̄⁰", "nKaon"], "Ss": ["φ", "nPhi"],
    "Cc": ["J/ψ", "nJpsi"], "Bb": ["Υ", "nUps"], "Dc": ["D⁺", "nDmes"], "Uc": ["D⁰", "nDmes"] };
  function frei(qs){ var q = qs.filter(function(x){ return x === x.toLowerCase(); }).length, a = qs.length - q; return (q === 3 && a === 0) || (a === 3 && q === 0) || (q === 1 && a === 1); }

  // ---------- Aufgaben ----------
  var AUFG = ["duu", "ddu", "uuu", "ddd", "dsu", "suu", "dds", "ssu", "dss", "sss", "DUU", "DDU", "Du", "Ud", "Su", "Us", "Sd", "Ds", "Dc", "Uc"];
  // Reaktionen mit fehlendem Teilchen X: [links, rechts (mit X), X: [Q, B, L]]
  var REAK = [["n", "p + e⁻ + X", [0, 0, -1]], ["p", "n + e⁺ + X", [0, 0, 1]], ["μ⁻", "e⁻ + ν̄ₑ + X", [0, 0, 1]], ["π⁺", "μ⁺ + X", [0, 0, 1]], ["π⁻", "μ⁻ + X", [0, 0, -1]],
    ["p + p", "p + n + X", [1, 0, 0]], ["Λ⁰", "p + X", [-1, 0, 0]], ["p + p̄", "π⁺ + π⁻ + X", [0, 0, 0]], ["e⁻ + e⁺", "μ⁻ + X", [1, 0, -1]], ["Σ⁻", "n + X", [-1, 0, 0]], ["n + νₑ", "p + X", [-1, 0, 1]], ["p + e⁻", "n + X", [0, 0, 1]]];
  // Teilchen für Energie-Aufgaben: [Symbol, Masse in MeV/c², Namensschlüssel]
  var MAS = [["e⁻", 0.51100, "nE"], ["μ⁻", 105.66, "nMu"], ["p", 938.27, "nP"], ["n", 939.57, "nN"], ["τ⁻", 1776.9, "nTau"], ["π⁺", 139.57, "nPion"]];
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w, x;
    if(lv === 1){
      A.zaehl = true; A.art = "Q"; x = wahl(AUFG); w.qs = x.split(""); w.k = HAD[x][0];
      w.qs.sort(function(a, b){ return (a === a.toUpperCase()) - (b === b.toUpperCase()); });
      A.geg = [[t("quarks"), w.qs.map(qSym).join(" ")]]; A.ges = ["Q", "e"]; A.si = ladung3(w.qs) / 3;
    } else if(lv === 2){
      A.zaehl = true; x = wahl(["duu", "ddu", "uuu", "ddd", "dsu", "suu", "dds", "ssu", "dss", "sss", "Du", "Ud", "Su", "Sd", "DUU"]); w.qs = x.split(""); w.k = HAD[x][0];
      A.art = wahl(["nu", "nd", "ns", "B"]);
      if(A.art === "ns" && x.indexOf("s") < 0) A.art = "nu";
      if(/[A-Z]/.test(x)) A.art = "B";   // bei Antiquarks nur nach der Baryonenzahl fragen (sonst unklar, ob s̄ als s zählt)
      var cnt = function(q){ return w.qs.filter(function(y){ return y.toLowerCase() === q; }).length; };
      A.geg = [[t("teilchen"), w.k]];
      if(A.art === "B"){ A.ges = ["B", ""]; A.si = baryon3(w.qs) / 3; }
      else { var q = A.art.charAt(1); A.ges = ["N(" + q + ")", ""]; A.si = cnt(q); w.q = q; }
    } else if(lv === 3){
      A.zaehl = true; x = wahl(REAK); w.gl = x[0] + " → " + x[1]; A.art = wahl(["Q", "Q", "L", "B"]);
      if(A.art === "B" && x[2][1] === 0 && Math.random() < 0.6) A.art = "L";
      A.si = A.art === "Q" ? x[2][0] : A.art === "B" ? x[2][1] : x[2][2]; A.ges = [A.art + "(X)", ""]; A.geg = []; w.x = x;
    } else {
      x = wahl(MAS); w.s = x[0]; w.m = x[1]; w.k = x[2]; A.art = wahl(["ru", "pe", "pv", "mk"]);
      var mkg = w.m * MEV / (C * C);
      if(A.art === "ru"){ A.geg = [["m", mkg, "kg"]]; A.ges = ["E₀", "MeV"]; A.si = w.m * MEV; }
      else if(A.art === "pe"){ A.geg = [["m", mkg, "MeV/c²"]]; A.ges = ["E_γ", "MeV"]; A.si = 2 * w.m * MEV; }
      else if(A.art === "pv"){ A.geg = [["m", mkg, "MeV/c²"]]; A.ges = ["E_γ", "MeV"]; A.si = w.m * MEV; }
      else { A.geg = [["E₀", w.m * MEV, "MeV"]]; A.ges = ["m", "kg"]; A.si = mkg; }
    }
    if(!A.zaehl) A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    A.ctx = lv === 1 ? "Q" : lv === 2 ? (A.art === "B" ? "B" : "nq") : lv === 3 ? "x" + A.art : A.art;
    return A;
  }
  function wegZeilen(A){
    var w = A.w;
    switch(A.lv){
      case 1: return ["Q = " + t("summe"), "Q = " + w.qs.map(function(q){ return drittel((q === q.toUpperCase() ? -1 : 1) * QL[q.toLowerCase()]); }).join(" ") + " = " + vz(A.si)];
      case 2: return A.art === "B" ? ["B = (" + t("nQuarks") + " − " + t("nAnti") + ") : 3", w.k + " = " + w.qs.map(qSym).join(" ") + " → B = " + vz(A.si)] : [w.k + " = " + w.qs.map(qSym).join(" "), "N(" + w.q + ") = " + A.si];
      case 3: var x = w.x, nm = { Q: t("qErh"), B: t("bErh"), L: t("lErh") }[A.art]; return [nm, w.gl + " → X: Q = " + vz(x[2][0]) + ", B = " + vz(x[2][1]) + ", L = " + vz(x[2][2])];
      default:
        if(A.art === "ru") return ["E₀ = m · c²", "E₀ = " + G(A.geg[0][1], "kg", 4) + " · (3 · 10⁸ m/s)² = " + G(A.si, "J", 3) + " = " + G(A.si, "MeV", 4)];
        if(A.art === "pe") return ["E_γ ≥ 2 · m · c²", "E_γ = 2 · " + zahl(w.m, 5) + " MeV = " + G(A.si, "MeV", 5)];
        if(A.art === "pv") return ["E_γ = m · c²  (" + t("zweiPhot") + ")", "E_γ = " + G(A.si, "MeV", 5)];
        return ["m = E₀ : c²", "m = " + G(w.m * MEV, "J", 4) + " : (3 · 10⁸ m/s)² = " + G(A.si, "kg", 4)];
    }
  }
  function checkA(A, ans){
    if(A.zaehl){
      var s = String(ans == null ? "" : ans).trim().replace(/^\+/, "").replace(/\s*e$/i, ""); if(!s) return { ok: false, ungueltig: "leer" };
      var z = MS_GR.zahl(s, lang); if(isNaN(z)) return { ok: false, ungueltig: "zahl" };
      return { ok: Math.abs(z - A.si) < 1e-9 };
    }
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return A.zaehl ? String(A.si) : G(A.si, A.ges[1], 4); }
  function hinweise(A){ return [esc(t(A.lv === 1 ? "f1" : A.lv === 2 ? "f2" : A.lv === 3 ? "f3" : A.art === "ru" || A.art === "mk" ? "f4" : "f5")), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.teilchen", topics: ["teilchenphysik"], levels: [1, 2, 3, 4],
    generate: function(seed, level){ return MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Quark-Baukasten ----------
  var QS = ["u", "u", "d"], ANTI = false;
  function baukasten(){
    document.querySelectorAll("#qKnoepfe button").forEach(function(b){ var q = ANTI ? b.dataset.q.toUpperCase() : b.dataset.q; b.textContent = qSym(q); b.title = t("q_" + b.dataset.q) + (ANTI ? " (" + t("anti") + ")" : ""); b.disabled = QS.length >= 3; });
    $("qAnti").setAttribute("aria-pressed", String(ANTI)); $("qAnti").textContent = t("antiKnopf");
    $("qLeer").textContent = t("leeren"); $("qZurueck").textContent = t("entfernen"); $("qZurueck").disabled = !QS.length; $("qLeer").disabled = !QS.length;
    // Bild: Kreise mit Quarks
    var h = "", n = QS.length, cx = 180, cy = 110, R = n === 3 ? 48 : n === 2 ? 40 : 0, farbe = ["#dc2626", "#16a34a", "#2563eb"];
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="92" class="hadron"/>';
    QS.forEach(function(q, i){ var a = -Math.PI / 2 + 2 * Math.PI * i / Math.max(n, 1), x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), anti = q === q.toUpperCase();
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="27" fill="' + farbe[i] + '"' + (anti ? ' fill-opacity=".35" stroke="' + farbe[i] + '" stroke-width="3"' : "") + '/><text x="' + x.toFixed(1) + '" y="' + (y + 8).toFixed(1) + '" text-anchor="middle" class="qt">' + esc(qSym(q)) + "</text>"; });
    if(!n) h += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" class="kt">' + esc(t("leer0")) + "</text>";
    $("qBild").innerHTML = '<svg viewBox="0 0 360 220" class="kreis" id="svgQ" data-q="' + esc(QS.join("")) + '" role="img" aria-label="' + esc(t("q_h")) + '">' + h + "</svg>";
    var Q3 = ladung3(QS), B3 = baryon3(QS), had = HAD[schluessel(QS)], ok = frei(QS);
    $("qWerte").innerHTML = '<p><bdi dir="ltr">' + esc(t("ladung") + ": Q = " + (QS.length ? QS.map(function(q){ return drittel((q === q.toUpperCase() ? -1 : 1) * QL[q.toLowerCase()]); }).join(" ") + " = " : "") + drittel(Q3) + " e") + "</bdi></p>" +
      '<p><bdi dir="ltr">' + esc(t("baryonenzahl") + ": B = " + drittel(B3)) + "</bdi></p>" +
      '<p class="gross" id="qName"><b>' + esc(had ? had[0] + " – " + t(had[1]) : ok ? t("unbekannt_h") : "—") + "</b></p>" +
      '<p id="qFrei" class="' + (ok ? "ok" : "nein") + '">' + esc(ok ? t(QS.length === 3 ? "istBaryon" : "istMeson") : QS.length ? t("nichtFrei") : t("waehle")) + "</p>";
  }

  // ---------- Erklärung 2: Standardmodell ----------
  // [Symbol, Namensschlüssel, Ladung (Drittel), Masse MeV/c², Generation (0 = Boson), Art, Wechselwirkungen]
  var SM = [["u", "q_u", 2, 2.2, 1, "quark", "sew"], ["c", "q_c", 2, 1270, 2, "quark", "sew"], ["t", "q_t", 2, 172700, 3, "quark", "sew"], ["g", "nGluon", 0, 0, 0, "boson", "s"],
    ["d", "q_d", -1, 4.7, 1, "quark", "sew"], ["s", "q_s", -1, 93, 2, "quark", "sew"], ["b", "q_b", -1, 4180, 3, "quark", "sew"], ["γ", "nPhoton", 0, 0, 0, "boson", "e"],
    ["e⁻", "nE", -3, 0.511, 1, "lepton", "ew"], ["μ⁻", "nMu", -3, 105.66, 2, "lepton", "ew"], ["τ⁻", "nTau", -3, 1776.9, 3, "lepton", "ew"], ["Z⁰", "nZ", 0, 91188, 0, "boson", "w"],
    ["νₑ", "nNuE", 0, -1, 1, "lepton", "w"], ["ν_μ", "nNuMu", 0, -1, 2, "lepton", "w"], ["ν_τ", "nNuTau", 0, -1, 3, "lepton", "w"], ["W±", "nW", 3, 80377, 0, "boson", "w"], ["H", "nHiggs", 0, 125100, 0, "higgs", ""]];
  var SMI = 0;
  function masse(m){ if(m < 0) return t("fastNull"); if(m === 0) return "0"; return m >= 1000 ? zahl(m / 1000, 4) + " GeV/c²" : zahl(m, 4) + " MeV/c²"; }
  function standardmodell(){
    $("smGitter").innerHTML = SM.map(function(p, i){ return '<button type="button" class="sm sm-' + p[5] + '" data-i="' + i + '" aria-pressed="' + (i === SMI) + '"><b dir="ltr">' + esc(p[0]) + "</b><small>" + esc(t(p[1])) + "</small></button>"; }).join("");
    document.querySelectorAll("#smGitter button").forEach(function(b){ b.addEventListener("click", function(){ SMI = +b.dataset.i; standardmodell(); }); });
    var p = SM[SMI], ww = p[6].split("").map(function(c){ return t({ s: "wStark", e: "wEm", w: "wSchwach" }[c]); });
    if(p[6] === "sew") ww = [t("wStark"), t("wEm"), t("wSchwach")]; if(p[6] === "ew") ww = [t("wEm"), t("wSchwach")];
    $("smInfo").innerHTML = '<p class="gross"><b id="smName">' + esc(p[0] + " – " + t(p[1])) + "</b></p>" +
      "<p>" + esc(t("art") + ": " + t("a_" + p[5]) + (p[4] ? " · " + t("gen", { g: p[4] }) : "")) + "</p>" +
      '<p><bdi dir="ltr">' + esc(t("ladung") + ": " + (p[0] === "W±" ? "±1 e" : drittel(p[2]) + " e")) + "</bdi> · <bdi dir=\"ltr\">" + esc(t("masse") + ": " + masse(p[3])) + "</bdi></p>" +
      "<p>" + esc(p[5] === "boson" ? t("traegt", { w: t({ s: "wStark", e: "wEm", w: "wSchwach" }[p[6]]) }) : p[5] === "higgs" ? t("higgsT") : t("spuert") + ": " + ww.join(", ")) + "</p>";
  }

  // ---------- Erklärung 3: Prozesse ----------
  // [Schlüssel, links, rechts, Austauschteilchen, Q/B/L links, Q/B/L rechts, Quark-Ebene]
  var PROZ = [["pBm", "n", "p + e⁻ + ν̄ₑ", "W⁻", [0, 1, 0], [0, 1, 0], "d → u + W⁻ → u + e⁻ + ν̄ₑ"], ["pBp", "p", "n + e⁺ + νₑ", "W⁺", [1, 1, 0], [1, 1, 0], "u → d + W⁺ → d + e⁺ + νₑ"],
    ["pVer", "e⁻ + e⁺", "γ + γ", "e", [0, 0, 0], [0, 0, 0], ""], ["pErz", "γ", "e⁻ + e⁺", "Kern", [0, 0, 0], [0, 0, 0], ""], ["pMu", "μ⁻", "e⁻ + ν̄ₑ + ν_μ", "W⁻", [-1, 0, 1], [-1, 0, 1], ""], ["pPi", "π⁺", "μ⁺ + ν_μ", "W⁺", [1, 0, 0], [1, 0, 0], "u d̄ → W⁺"]];
  var PI = 0;
  function prozess(){
    var p = PROZ[PI], L = p[1].split(" + "), R = p[2].split(" + "), h = "", cxL = 150, cxR = 450, cy = 110;
    L.forEach(function(s, i){ var y = cy + (i - (L.length - 1) / 2) * 70; h += '<line x1="40" y1="' + y + '" x2="' + cxL + '" y2="' + cy + '" class="ln"/><text x="30" y="' + (y + 5) + '" text-anchor="end" class="kt b" dir="ltr">' + esc(s) + "</text>"; });
    R.forEach(function(s, i){ var y = cy + (i - (R.length - 1) / 2) * 62; h += '<line x1="' + cxR + '" y1="' + cy + '" x2="560" y2="' + y + '" class="ln"/><text x="570" y="' + (y + 5) + '" class="kt b" dir="ltr">' + esc(s) + "</text>"; });
    var wel = ""; for(var x = cxL; x < cxR; x += 10) wel += (x === cxL ? "M" : "L") + x + " " + (cy + (((x - cxL) / 10) % 2 ? -7 : 7));
    h += '<path d="' + wel + '" class="welle"/><circle cx="' + cxL + '" cy="' + cy + '" r="6" class="vertex"/><circle cx="' + cxR + '" cy="' + cy + '" r="6" class="vertex"/>';
    h += '<text x="300" y="' + (cy - 16) + '" text-anchor="middle" class="kt b" dir="ltr">' + esc(p[3] === "Kern" ? t("kernFeld") : p[3] === "e" ? "e" : p[3]) + "</text>";
    $("pBild").innerHTML = '<svg viewBox="0 0 640 220" class="kreis" id="svgP" data-p="' + p[0] + '" role="img" aria-label="' + esc(t("p_h")) + '">' + h + "</svg>";
    var zeile = function(n, a, b){ return "<tr><th>" + esc(n) + '</th><td dir="ltr">' + vz(a) + '</td><td dir="ltr">' + vz(b) + "</td><td>" + (a === b ? "✓" : "✗") + "</td></tr>"; };
    $("pWerte").innerHTML = '<p class="gross" dir="ltr" id="pGl">' + esc(p[1] + " → " + p[2]) + "</p>" + (p[6] ? '<p><bdi dir="ltr">' + esc(t("quarkEbene") + ": " + p[6]) + "</bdi></p>" : "") +
      '<table class="erh"><thead><tr><th></th><th>' + esc(t("vorher")) + "</th><th>" + esc(t("nachher")) + "</th><th></th></tr></thead><tbody>" +
      zeile(t("ladungQ"), p[4][0], p[5][0]) + zeile(t("baryonB"), p[4][1], p[5][1]) + zeile(t("leptonL"), p[4][2], p[5][2]) + "</tbody></table>" + '<p class="muted">' + esc(t(p[0] + "T")) + "</p>";
    document.querySelectorAll("#pWahl button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.p === PI)); b.textContent = t(PROZ[+b.dataset.p][0]); });
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false; var w = A.w;
    $("ctx").textContent = t("ctx")[A.ctx].split("{k}").join(w.k ? (A.lv === 4 ? t(w.k) + " (" + w.s + ")" : w.k) : "").split("{q}").join(w.q || "");
    $("gl").hidden = !w.gl; $("gl").textContent = w.gl || "";
    $("geg").innerHTML = A.geg.map(function(x){ return '<li><bdi dir="ltr"><i>' + esc(x[0]) + "</i> = " + esc(x[2] ? G(x[1], x[2], 4) : x[1]) + "</bdi></li>"; }).join("");
    $("ggBox").classList.toggle("ohneGeg", !A.geg.length);
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + esc(A.ges[0]) + "</i> = ?</bdi> <small>(" + esc(A.zaehl ? t(A.lv === 1 ? "inE" : "anzahl") : t("inSI", { e: MS_GR.einheit(A.ges[1]).sym })) + ")</small>";
    $("eingabe").placeholder = t(A.zaehl ? "eingabeZ" : "eingabe"); $("eingabe").setAttribute("aria-label", t(A.zaehl ? "eingabeZ" : "eingabe")); $("eingabe").inputMode = "text";
    $("eingabe").value = ""; $("eingabe").disabled = false; $("pruefBtn").disabled = false; $("loesBtn").disabled = false;
    $("meldung").textContent = ""; $("meldung").className = "meldung"; $("uLoes").innerHTML = ""; $("weiterBtn").hidden = true;
    stand();
  }
  function neueAufgabe(){
    if(TASK){ A = MS_TASK.erzeuge(TASK.id, { level: stufe }); if(A.__t.level !== stufe){ stufe = A.__t.level; stufenKnoepfe(); } }
    else A = erzeugeA(stufe);
    zeigeAufgabe();
  }
  function loesungHtml(){ return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + wegZeilen(A).map(esc).join("<br>") + "</bdi>"; }
  function ende(ok, gezeigt){
    fertig = true; anzahl++; if(ok) richtig++;
    if(A.__t) MS_TASK.melde(A, ok, { shown: !!gezeigt, tries: Math.max(versuch, 1) });
    $("eingabe").disabled = true; $("pruefBtn").disabled = true; $("loesBtn").disabled = true;
    $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; stand();
    if(ok){ try { if(window.vbJubel) vbJubel(); } catch(e){} }
  }
  function pruefe(){
    if(fertig) return;
    var Cc = checkA(A, $("eingabe").value), m = $("meldung");
    if(Cc.ungueltig){ m.className = "meldung schlecht"; m.textContent = Cc.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(A.zaehl && Cc.ungueltig === "zahl" ? "ganz" : Cc.ungueltig); return; }
    versuch++;
    if(Cc.ok){ m.className = "meldung gut"; m.textContent = t("richtig"); ende(true); return; }
    m.className = "meldung schlecht";
    if(Cc.grund === "dimension"){ m.textContent = t("dimension"); versuch--; return; }
    if(versuch < 2){ m.textContent = t("falsch"); return; }
    m.textContent = t("falsch2"); ende(false);
  }
  function stand(){ $("stand").textContent = anzahl ? t("stand", { r: richtig, n: anzahl }) : ""; }
  function stufenKnoepfe(){ document.querySelectorAll("#stufen button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.s === stufe)); b.textContent = t("s" + b.dataset.s); }); }
  function zeigeTab(k){
    document.querySelectorAll(".tabs button").forEach(function(b){ b.setAttribute("aria-selected", String(b.dataset.tab === k)); });
    $("s_erkl").hidden = k !== "erkl"; $("s_ueben").hidden = k !== "ueben";
    if(k === "ueben" && !A) neueAufgabe();
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "q_h", "q_intro", "sm_h", "sm_intro", "p_h", "p_intro", "f1", "f2", "f3", "f4", "f5", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); baukasten(); standardmodell(); prozess();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    else { $("eingabe").placeholder = t("eingabe"); }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  document.querySelectorAll("#qKnoepfe button").forEach(function(b){ b.addEventListener("click", function(){ if(QS.length < 3){ QS.push(ANTI ? b.dataset.q.toUpperCase() : b.dataset.q); baukasten(); } }); });
  $("qAnti").addEventListener("click", function(){ ANTI = !ANTI; baukasten(); });
  $("qZurueck").addEventListener("click", function(){ QS.pop(); baukasten(); });
  $("qLeer").addEventListener("click", function(){ QS = []; baukasten(); });
  document.querySelectorAll("#pWahl button").forEach(function(b){ b.addEventListener("click", function(){ PI = +b.dataset.p; prozess(); }); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.teilchen") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.teilchen") ? "ueben" : "erkl");
})();
