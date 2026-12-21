// ============================================================
// werkzeuge/formel-bilder.js – 🆕 09.12.2026 (Wunsch Markus): Übersichtsbilder für Google Bilder, ohne Server
//   • potenzgesetze-alle-regeln-uebersicht.webp   (8 Regeln, je mit gerechnetem Beispiel)
//   • wurzelgesetze-regeln-beispiele-uebersicht.webp (6 Regeln + „Vorsicht bei Plus“)
//   • mitternachtsformel-abc-formel-beispiel.webp  (allgemeine Gleichung, Formel, Beispiel eingesetzt)
//   • pq-formel-beispiel.webp                      (allgemeine Gleichung, Formel, Beispiel eingesetzt)
//   • zahlenmengen-n-z-q-r-uebersicht.webp         (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ mit Beispielen)
// Gleichungen: eine Gleichung pro Zeile, echter Bruchstrich, Wurzelstrich über die ganze Wurzel, Farben a/b/c wie in der App.
// Aufruf im Ordner der App:  node werkzeuge/formel-bilder.js   (danach PNG → WebP, siehe unten im Aufruf mit python3)
// ============================================================
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const ZIEL = path.join(__dirname, "..", "img", "beispiele");
const LOGO = "data:image/png;base64," + fs.readFileSync(path.join(__dirname, "..", "img", "mistudia-logo-learnbygame.png")).toString("base64");
// 17.12.2026 (Wunsch Markus): auf jedem Bild miStudia- und VocabBoss-Logo mit Link
const VB = "data:image/png;base64," + fs.readFileSync(path.join(__dirname, "..", "img", "logo-vocabboss.png")).toString("base64");
const A = "#2563eb", B = "#d97706", C = "#0d9488";
const f = (o, u) => `<span class="fr"><span>${o}</span><span>${u}</span></span>`;
const w = (x, n) => `${n ? `<sup class="wi">${n}</sup>` : ""}<span class="wz"><svg class="rs" viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0.5 12.5 L3 11 L6 19.3 L9.6 0.6" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span class="wi2">${x}</span></span>`;
const k = (t, c) => `<b style="color:${c}">${t}</b>`;
const zl = Z => `<table class="zl">${Z.map((r, i) => `<tr><td class="l">${i ? "" : r[0]}</td><td class="g">${r[2] || "="}</td><td class="r">${r[1]}</td></tr>`).join("")}</table>`;
const CSS = `
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:Inter,system-ui,sans-serif;color:#1a2233}
#b{width:1100px;padding:34px 44px 26px}
.kopf{display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:4px solid #1565c0;padding-bottom:12px;margin-bottom:18px}
.kopf h1{margin:0;font-size:38px;color:#1565c0;line-height:1.15}.kopf img{width:190px}
.sub{font-size:19px;color:#4f5b6e;margin:-6px 0 16px}
.gitter{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.karte{border:2px solid #c9dcf2;border-radius:14px;padding:12px 16px;background:#fbfdff}
.karte h3{margin:0 0 6px;font-size:19px;color:#0d4a8f}
.regel{display:inline-block;font-size:27px;font-weight:700;background:#eef5ff;border-radius:10px;padding:4px 12px;margin:2px 0 8px;font-family:"DejaVu Serif",Georgia,serif}
.f{font-size:23px;line-height:1.5}
.zl{justify-self:start;border-collapse:collapse;font-size:23px;font-variant-numeric:tabular-nums}.zl td{padding:3px 4px;white-space:nowrap;vertical-align:middle}.zl td.l{text-align:right}.zl td.g{padding:3px 8px}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .12em}.fr>span:first-child{border-bottom:2px solid currentColor;padding:0 .25em}.fr>span:last-child{padding:0 .25em}
.wz{display:inline-block;position:relative;vertical-align:middle;white-space:nowrap;padding-left:.62em;margin-left:.05em}.rs{position:absolute;left:0;top:0;width:.66em;height:100%;overflow:visible}.wi2{display:inline-block;border-top:2px solid currentColor;padding:.08em .15em 0;line-height:1.2}.wi{font-size:.55em;margin-right:-.5em;position:relative;top:-.15em}
sup{font-size:.62em}
.vor{border:2px solid #f5c542;background:#fffbea;border-radius:14px;padding:12px 16px;margin-top:14px}
.falsch{display:inline-block;background:#b91c1c;color:#fff;border-radius:999px;padding:1px 10px;font-size:16px;font-weight:700;margin-right:8px;vertical-align:middle}
.merke{border-left:5px solid #1565c0;background:#f4f8ff;border-radius:8px;padding:9px 14px;font-size:18px;margin-top:14px;line-height:1.45}
.fuss{display:flex;justify-content:space-between;align-items:center;gap:16px;border-top:2px solid #e3eaf5;margin-top:18px;padding-top:12px;font-size:17px;color:#4f5b6e;line-height:1.3}.fuss b{color:#0f766e;font-size:21px}
.fuss .fl,.fuss .fr2{display:flex;align-items:center;gap:12px}.fuss .fr2{text-align:right}.fuss img{height:52px;width:auto}.fuss b.vb,.phys .fuss b.vb{color:#1d4ed8}
.phys .kopf{border-bottom-color:#6d28d9}.phys .kopf h1{color:#6d28d9}.phys .karte{border-color:#ddd6fe;background:#fcfbff}.phys .karte h3{color:#5b21b6}.phys .regel{background:#f3efff}.phys .merke{border-left-color:#6d28d9;background:#f7f4ff}.phys .fuss b{color:#6d28d9}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
.gross{font-size:30px}
`;
function seite(titel, sub, inhalt, url){
  const phys = /^physics\./.test(url);
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head><body><div id="b"${phys ? ' class="phys"' : ""}>
  <div class="kopf"><h1>${titel}</h1><img src="${LOGO}" alt=""></div>${sub ? `<p class="sub">${sub}</p>` : ""}${inhalt}
  <div class="fuss"><span class="fl"><img src="${LOGO}" alt=""><span>Kostenlos üben mit Erklärungen und Aufgaben<br><b>${url}</b></span></span>
  <span class="fr2"><span>Vokabeln lernen mit Spielen<br><b class="vb">vocabboss.com</b></span><img src="${VB}" alt=""></span></div></div></body></html>`;
}
const karte = (h, regel, beispiel) => `<div class="karte"><h3>${h}</h3><div class="regel">${regel}</div>${beispiel}</div>`;

// ---------- Potenzgesetze ----------
const POT = seite("Potenzgesetze – alle Regeln mit Beispielen", "a, b = Basis (Grundzahl), m, n = Exponent (Hochzahl)", `<div class="gitter">
${karte("1. Gleiche Basis malnehmen: Exponenten addieren", "a<sup>m</sup> · a<sup>n</sup> = a<sup>m + n</sup>", zl([["2<sup>3</sup> · 2<sup>2</sup>", "2<sup>3 + 2</sup>"], ["", "2<sup>5</sup>"], ["", "32"]]))}
${karte("2. Gleiche Basis teilen: Exponenten subtrahieren", "a<sup>m</sup> : a<sup>n</sup> = a<sup>m − n</sup>", zl([["5<sup>6</sup> : 5<sup>4</sup>", "5<sup>6 − 4</sup>"], ["", "5<sup>2</sup>"], ["", "25"]]))}
${karte("3. Potenz potenzieren: Exponenten malnehmen", "(a<sup>m</sup>)<sup>n</sup> = a<sup>m · n</sup>", zl([["(3<sup>2</sup>)<sup>3</sup>", "3<sup>2 · 3</sup>"], ["", "3<sup>6</sup>"], ["", "729"]]))}
${karte("4. Gleiche Exponenten malnehmen: Basen malnehmen", "a<sup>n</sup> · b<sup>n</sup> = (a · b)<sup>n</sup>", zl([["2<sup>3</sup> · 5<sup>3</sup>", "(2 · 5)<sup>3</sup>"], ["", "10<sup>3</sup>"], ["", "1000"]]))}
${karte("5. Gleiche Exponenten teilen: Basen teilen", "a<sup>n</sup> : b<sup>n</sup> = (a : b)<sup>n</sup>", zl([["12<sup>2</sup> : 4<sup>2</sup>", "(12 : 4)<sup>2</sup>"], ["", "3<sup>2</sup>"], ["", "9"]]))}
${karte("6. Exponent 0", "a<sup>0</sup> = 1 &nbsp;(a ≠ 0)", zl([["7<sup>0</sup>", "1"]]) + zl([["5<sup>3</sup> : 5<sup>3</sup>", "5<sup>3 − 3</sup>"], ["", "5<sup>0</sup>"], ["", "1"]]))}
${karte("7. Negativer Exponent: Kehrwert", "a<sup>−n</sup> = " + f("1", "a<sup>n</sup>"), zl([["2<sup>−3</sup>", f("1", "2<sup>3</sup>")], ["", f("1", "8")], ["", "0,125"]]))}
${karte("8. Bruch im Exponenten: Wurzel", "a<sup>1/n</sup> = " + w("a", "n"), zl([["8<sup>1/3</sup>", w("8", "3")], ["", "2"]]))}
</div><p class="merke">Beim Teilen darf die Basis nicht 0 sein (a ≠ 0, b ≠ 0). Vorsicht: (a + b)<sup>2</sup> ist <b>nicht</b> a<sup>2</sup> + b<sup>2</sup> – bei Summen gelten diese Regeln nicht.</p>`, "math.mistudia.com/potenzen");

// ---------- Wurzelgesetze ----------
const WUR = seite("Wurzelgesetze – Regeln mit Beispielen", "a, b ≥ 0 · n = Wurzelexponent", `<div class="gitter">
${karte("1. Wurzeln malnehmen", w("a") + " · " + w("b") + " = " + w("a · b"), zl([[w("2") + " · " + w("8"), w("2 · 8")], ["", w("16")], ["", "4"]]))}
${karte("2. Wurzeln teilen", w("a") + " : " + w("b") + " = " + w("a : b"), zl([[w("50") + " : " + w("2"), w("50 : 2")], ["", w("25")], ["", "5"]]))}
${karte("3. Wurzel aus einem Quadrat", w("a<sup>2</sup>") + " = |a|", zl([[w("(−3)<sup>2</sup>"), w("9")], ["", "3"]]) + '<div class="f" style="font-size:18px">Ergebnis 3 = |−3|, nicht −3</div>')}
${karte("4. Quadrat einer Wurzel", "(" + w("a") + ")<sup>2</sup> = a", zl([["(" + w("7") + ")<sup>2</sup>", w("7") + " · " + w("7")], ["", w("49")], ["", "7"]]))}
${karte("5. Teilweise Wurzel ziehen", w("a<sup>2</sup> · b") + " = a" + w("b"), zl([[w("50"), w("25 · 2")], ["", w("25") + " · " + w("2")], ["", "5" + w("2")]]))}
${karte("6. Wurzel als Potenz", w("a", "n") + " = a<sup>1/n</sup>", zl([[w("8", "3"), "8<sup>1/3</sup>"], ["", "2"]]))}
</div>
<div class="vor"><div class="f"><span class="falsch">falsch</span>${w("a + b")} ≠ ${w("a")} + ${w("b")} &nbsp;– bei Plus gilt das nicht:</div>
<div class="zwei" style="margin-top:6px">${zl([[w("9 + 16"), w("25")], ["", "<b>5</b>"]])}${zl([[w("9") + " + " + w("16"), "3 + 4"], ["", "<b>7</b>"]])}</div></div>
<p class="merke">Aus einer negativen Zahl gibt es keine Quadratwurzel, denn jede Zahl mal sich selbst ist positiv oder 0.</p>`, "math.mistudia.com/potenzen");

// ---------- Mitternachtsformel ----------
const ABC = seite("Mitternachtsformel (abc-Formel) mit Beispiel", "Lösungsformel für quadratische Gleichungen", `<div class="zwei">
<div class="karte"><h3>Allgemeine Gleichung</h3><div class="f gross">${k("a", A)}x<sup>2</sup> + ${k("b", B)}x + ${k("c", C)} = 0 &nbsp;<span style="font-size:18px;color:#4f5b6e">(a ≠ 0)</span></div>
<h3 style="margin-top:14px">Formel</h3><div class="f gross">${zl([["x<sub>1,2</sub>", f("−" + k("b", B) + " ± " + w(k("b", B) + "<sup>2</sup> − 4" + k("a", A) + k("c", C)), "2" + k("a", A))]])}</div>
<h3 style="margin-top:14px">Diskriminante D = ${k("b", B)}<sup>2</sup> − 4${k("a", A)}${k("c", C)}</h3><div class="f" style="font-size:19px;line-height:1.6">D &gt; 0: zwei Lösungen<br>D = 0: eine Lösung<br>D &lt; 0: keine Lösung</div></div>
<div class="karte"><h3>Beispiel: 2x<sup>2</sup> − 8x + 6 = 0</h3><div class="f" style="margin-bottom:6px">${k("a = 2", A)}, &nbsp;${k("b = −8", B)}, &nbsp;${k("c = 6", C)}</div>
${zl([["x<sub>1,2</sub>", f("−(" + k("−8", B) + ") ± " + w("(" + k("−8", B) + ")<sup>2</sup> − 4 · " + k("2", A) + " · " + k("6", C)), "2 · " + k("2", A))], ["", f("8 ± " + w("64 − 48"), "4")], ["", f("8 ± " + w("16"), "4")], ["", f("8 ± 4", "4")]])}
${zl([["x<sub>1</sub>", f("8 + 4", "4")], ["", "<b>3</b>"]])}${zl([["x<sub>2</sub>", f("8 − 4", "4")], ["", "<b>1</b>"]])}</div></div>
<p class="merke">Vorgehen: Gleichung auf die Form ax<sup>2</sup> + bx + c = 0 bringen, a, b und c ablesen (mit Vorzeichen!), einsetzen, erst die Wurzel ausrechnen, dann einmal mit + und einmal mit − weiterrechnen.</p>`, "math.mistudia.com/quadratisch");

// ---------- pq-Formel ----------
const P = "#d97706", Q = "#0d9488";
const PQ = seite("p-q-Formel mit Beispiel", "Lösungsformel für quadratische Gleichungen in Normalform (vor x² steht 1)", `<div class="zwei">
<div class="karte"><h3>Allgemeine Gleichung (Normalform)</h3><div class="f gross">x<sup>2</sup> + ${k("p", P)}x + ${k("q", Q)} = 0</div>
<h3 style="margin-top:14px">Formel</h3><div class="f gross">${zl([["x<sub>1,2</sub>", "−" + f(k("p", P), "2") + " ± " + w("(" + f(k("p", P), "2") + ")<sup>2</sup> − " + k("q", Q))]])}</div>
<p class="f" style="font-size:19px;line-height:1.5;margin:12px 0 0">Steht vor x<sup>2</sup> eine andere Zahl, teilt man zuerst die ganze Gleichung durch diese Zahl.</p></div>
<div class="karte"><h3>Beispiel: x<sup>2</sup> − 4x + 3 = 0</h3><div class="f" style="margin-bottom:6px">${k("p = −4", P)}, &nbsp;${k("q = 3", Q)}</div>
${zl([["x<sub>1,2</sub>", "−" + f(k("−4", P), "2") + " ± " + w("(" + f(k("−4", P), "2") + ")<sup>2</sup> − " + k("3", Q))], ["", "2 ± " + w("(−2)<sup>2</sup> − 3")], ["", "2 ± " + w("4 − 3")], ["", "2 ± " + w("1")], ["", "2 ± 1"]])}
${zl([["x<sub>1</sub>", "2 + 1"], ["", "<b>3</b>"]])}${zl([["x<sub>2</sub>", "2 − 1"], ["", "<b>1</b>"]])}</div></div>
<p class="merke">Probe: 3<sup>2</sup> − 4 · 3 + 3 = 9 − 12 + 3 = 0 ✓ &nbsp;und&nbsp; 1<sup>2</sup> − 4 · 1 + 3 = 1 − 4 + 3 = 0 ✓</p>`, "math.mistudia.com/quadratisch");

// ---------- Zahlenmengen ----------
const ZM = seite("Zahlenmengen ℕ, ℤ, ℚ, ℝ – mit Beispielen", "Jede Zahlenmenge steckt in der nächsten: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ", `<div style="display:grid;grid-template-columns:600px 1fr;gap:18px;align-items:center">
<svg viewBox="0 0 600 430" width="600" height="430" style="font-family:Inter,sans-serif">
 <rect x="4" y="4" width="592" height="422" rx="34" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
 <rect x="34" y="62" width="532" height="352" rx="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
 <rect x="64" y="120" width="472" height="282" rx="26" fill="#ccfbf1" stroke="#0d9488" stroke-width="3"/>
 <rect x="94" y="178" width="412" height="212" rx="22" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
 <rect x="124" y="236" width="352" height="142" rx="18" fill="#ffffff" stroke="#1d4ed8" stroke-width="3"/>
 <g font-size="26" font-weight="800"><text x="24" y="44" fill="#b45309">ℝ reelle Zahlen</text><text x="54" y="102" fill="#6d28d9">ℚ rationale Zahlen</text><text x="84" y="160" fill="#0f766e">ℤ ganze Zahlen</text><text x="114" y="218" fill="#1d4ed8">ℕ₀ mit Null</text><text x="144" y="276" fill="#1e3a8a">ℕ natürliche Zahlen</text></g>
 <g font-size="25" fill="#1a2233"><g text-anchor="end"><text x="576" y="44">√2 · π · e</text><text x="546" y="102">½ · −0,75 · ⅓</text><text x="516" y="160">−1 · −2 · −3</text><text x="486" y="218">0</text></g><text x="170" y="336">1 · 2 · 3 · 4 · 5 · …</text></g>
</svg>
<div style="font-size:19px;line-height:1.55">
<p style="margin:0 0 8px"><b style="color:#1e3a8a">ℕ</b> natürliche Zahlen: 1, 2, 3, … zum Zählen</p>
<p style="margin:0 0 8px"><b style="color:#1d4ed8">ℕ₀</b> mit der Null: 0, 1, 2, 3, …</p>
<p style="margin:0 0 8px"><b style="color:#0f766e">ℤ</b> ganze Zahlen: … −2, −1, 0, 1, 2 … &nbsp;(jetzt geht 3 − 5 = −2)</p>
<p style="margin:0 0 8px"><b style="color:#6d28d9">ℚ</b> rationale Zahlen: alle Brüche wie <span style="white-space:nowrap">${f("1", "2")}, −${f("3", "4")}, 0,25</span> &nbsp;(jetzt geht 1 : 4)</p>
<p style="margin:0"><b style="color:#b45309">ℝ</b> reelle Zahlen: auch irrationale Zahlen wie ${w("2")}, π, e – unendlich viele Nachkommastellen ohne Wiederholung</p>
</div></div>
<p class="merke">Die Buchstaben: ℕ wie natürlich, ℤ wie Zahl, ℚ wie Quotient, ℝ wie reell. Jede neue Menge wurde nötig, weil man mit der alten etwas nicht rechnen konnte.</p>`, "math.mistudia.com/geschichte");


// ---------- 🆕 09.12.2026: Binomische Formeln ----------
const BA = "#d97706", BB = "#7c3aed";
const ba = t => k(t, BA), bb = t => k(t, BB);
const BIN = seite("Binomische Formeln – mit Beispielen", "Drei Formeln zum schnellen Ausmultiplizieren (und zum Kopfrechnen)", `<div class="gitter" style="grid-template-columns:1fr">
${karte("1. Binomische Formel (Plus)", "(" + ba("a") + " + " + bb("b") + ")<sup>2</sup> = " + ba("a") + "<sup>2</sup> + 2" + ba("a") + bb("b") + " + " + bb("b") + "<sup>2</sup>",
  zl([["(" + ba("x") + " + " + bb("3") + ")<sup>2</sup>", ba("x") + "<sup>2</sup> + 2 · " + ba("x") + " · " + bb("3") + " + " + bb("3") + "<sup>2</sup>"], ["", "x<sup>2</sup> + 6x + 9"]]))}
${karte("2. Binomische Formel (Minus)", "(" + ba("a") + " − " + bb("b") + ")<sup>2</sup> = " + ba("a") + "<sup>2</sup> − 2" + ba("a") + bb("b") + " + " + bb("b") + "<sup>2</sup>",
  zl([["(" + ba("2x") + " − " + bb("5") + ")<sup>2</sup>", "(" + ba("2x") + ")<sup>2</sup> − 2 · " + ba("2x") + " · " + bb("5") + " + " + bb("5") + "<sup>2</sup>"], ["", "4x<sup>2</sup> − 20x + 25"]]))}
${karte("3. Binomische Formel (Plus mal Minus)", "(" + ba("a") + " + " + bb("b") + ")(" + ba("a") + " − " + bb("b") + ") = " + ba("a") + "<sup>2</sup> − " + bb("b") + "<sup>2</sup>",
  zl([["(" + ba("x") + " + " + bb("4") + ")(" + ba("x") + " − " + bb("4") + ")", ba("x") + "<sup>2</sup> − " + bb("4") + "<sup>2</sup>"], ["", "x<sup>2</sup> − 16"]]))}
</div>
<div class="vor" style="background:#f4f8ff;border-color:#c9dcf2"><h3 style="margin:0 0 6px;font-size:19px;color:#0d4a8f">Kopfrechnen mit den binomischen Formeln</h3>
<div class="zwei">${zl([["21<sup>2</sup>", "(" + ba("20") + " + " + bb("1") + ")<sup>2</sup>"], ["", "400 + 40 + 1"], ["", "<b>441</b>"]])}${zl([["49 · 51", "(" + ba("50") + " − " + bb("1") + ")(" + ba("50") + " + " + bb("1") + ")"], ["", "2500 − 1"], ["", "<b>2499</b>"]])}</div></div>
<p class="merke">Häufiger Fehler: (a + b)<sup>2</sup> ist <b>nicht</b> a<sup>2</sup> + b<sup>2</sup> – der Mittelteil 2ab fehlt dann. Probe mit Zahlen: (2 + 3)<sup>2</sup> = 25, aber 2<sup>2</sup> + 3<sup>2</sup> = 13.</p>`, "math.mistudia.com/binome");

// ---------- Bruchrechenregeln ----------
const BRU = seite("Bruchrechnen – alle Regeln mit Beispielen", "Zähler oben, Nenner unten", `<div class="gitter">
${karte("Erweitern", f("a", "b") + " = " + f("a · k", "b · k"), zl([[f("2", "3"), f("2 · 4", "3 · 4")], ["", f("8", "12")]]))}
${karte("Kürzen", f("a · k", "b · k") + " = " + f("a", "b"), zl([[f("12", "18"), f("12 : 6", "18 : 6")], ["", f("2", "3")]]))}
${karte("Addieren und Subtrahieren: gleicher Nenner", f("a", "c") + " + " + f("b", "c") + " = " + f("a + b", "c"), zl([[f("2", "7") + " + " + f("3", "7"), f("2 + 3", "7")], ["", f("5", "7")]]))}
${karte("Verschiedene Nenner: erst gleichnamig machen", '<span style="font:700 21px Inter,sans-serif">Hauptnenner suchen, beide Brüche erweitern, dann addieren</span>', zl([[f("1", "2") + " + " + f("1", "3"), f("3", "6") + " + " + f("2", "6")], ["", f("5", "6")]]))}
${karte("Multiplizieren: Zähler mal Zähler, Nenner mal Nenner", f("a", "b") + " · " + f("c", "d") + " = " + f("a · c", "b · d"), zl([[f("2", "3") + " · " + f("3", "4"), f("2 · 3", "3 · 4")], ["", f("6", "12")], ["", f("1", "2")]]))}
${karte("Dividieren: mit dem Kehrwert malnehmen", f("a", "b") + " : " + f("c", "d") + " = " + f("a", "b") + " · " + f("d", "c"), zl([[f("3", "4") + " : " + f("1", "2"), f("3", "4") + " · " + f("2", "1")], ["", f("6", "4")], ["", f("3", "2")]]))}
</div><p class="merke">Ganze Zahl als Bruch: 3 = ${f("3", "1")}. Gemischte Zahl: 1${f("1", "2")} = ${f("3", "2")}. Vorsicht: ${f("1", "2")} + ${f("1", "3")} ist <b>nicht</b> ${f("2", "5")} – Nenner werden beim Addieren nie addiert.</p>`, "math.mistudia.com/brueche");

// ---------- Satz des Pythagoras ----------
const PA = "#d97706", PB = "#7c3aed", PC = "#0d9488";
const PYT = seite("Satz des Pythagoras – mit Beispielen", "Gilt in jedem rechtwinkligen Dreieck", `<div style="display:grid;grid-template-columns:420px 1fr;gap:24px;align-items:center">
<svg viewBox="20 -4 420 452" width="420" height="452" style="font-family:Inter,sans-serif">
 <!-- Dreieck: rechter Winkel bei C(150,280), a senkrecht (Länge 3·40=120), b waagrecht (4·40=160), c Hypotenuse -->
 <polygon points="150,160 150,280 310,280" fill="#ffffff" stroke="#1a2233" stroke-width="3"/>
 <rect x="30" y="160" width="120" height="120" fill="#fde7c4" stroke="${PA}" stroke-width="3"/>
 <rect x="150" y="280" width="160" height="160" fill="#ede9fe" stroke="${PB}" stroke-width="3"/>
 <polygon points="150,160 310,280 430,120 270,0" fill="#ccfbf1" stroke="${PC}" stroke-width="3"/>
 <polygon points="150,160 150,280 310,280" fill="#ffffff" stroke="#1a2233" stroke-width="3"/>
 <path d="M150 258 A22 22 0 0 1 172 280" fill="none" stroke="#1a2233" stroke-width="2.5"/><circle cx="158.4" cy="271.6" r="2.6" fill="#1a2233"/>
 <g font-size="30" font-weight="800"><text x="160" y="222" fill="${PA}">a</text><text x="215" y="270" fill="${PB}" text-anchor="middle">b</text><text x="240" y="208" fill="${PC}">c</text></g>
 <g font-size="34" font-weight="800"><text x="90" y="232" text-anchor="middle" fill="${PA}">a²</text><text x="230" y="370" text-anchor="middle" fill="${PB}">b²</text><text x="290" y="128" text-anchor="middle" fill="${PC}">c²</text></g>
</svg>
<div><div class="regel" style="font-size:40px">${k("a", PA)}<sup>2</sup> + ${k("b", PB)}<sup>2</sup> = ${k("c", PC)}<sup>2</sup></div>
<p class="f" style="font-size:19px;line-height:1.5;margin:6px 0 0">${k("a", PA)} und ${k("b", PB)} = Katheten (am rechten Winkel)<br>${k("c", PC)} = Hypotenuse (gegenüber vom rechten Winkel, die längste Seite)</p>
<p class="f" style="font-size:19px;line-height:1.5;margin:10px 0 0">Die beiden kleinen Quadrate zusammen sind genau so groß wie das große Quadrat.</p></div></div>
<div class="zwei" style="margin-top:12px">
<div class="karte"><h3>Hypotenuse berechnen: ${k("a = 3", PA)}, ${k("b = 4", PB)}</h3>${zl([[k("c", PC) + "<sup>2</sup>", k("3", PA) + "<sup>2</sup> + " + k("4", PB) + "<sup>2</sup>"], ["", "9 + 16"], ["", "25"]])}${zl([[k("c", PC), w("25")], ["", "<b>5</b>"]])}</div>
<div class="karte"><h3>Kathete berechnen: ${k("c = 13", PC)}, ${k("a = 5", PA)}</h3>${zl([[k("b", PB) + "<sup>2</sup>", k("13", PC) + "<sup>2</sup> − " + k("5", PA) + "<sup>2</sup>"], ["", "169 − 25"], ["", "144"]])}${zl([[k("b", PB), w("144")], ["", "<b>12</b>"]])}</div></div>
<p class="merke">Nur im rechtwinkligen Dreieck! Für eine Kathete rechnet man Minus: ${k("b", PB)}<sup>2</sup> = ${k("c", PC)}<sup>2</sup> − ${k("a", PA)}<sup>2</sup>.</p>`, "math.mistudia.com/pythagoras");

// ---------- Prozentrechnung ----------
const GW = "#d97706", PS = "#7c3aed", PW = "#0d9488";
const PRO = seite("Prozentrechnung – Formeln mit Beispielen", "Grundwert G, Prozentsatz p %, Prozentwert W", `<div class="zwei" style="grid-template-columns:1fr 1fr 1fr">
${karte("Prozentwert W gesucht", k("W", PW) + " = " + k("G", GW) + " · " + f(k("p", PS), "100"), '<div class="f" style="font-size:18px;margin-bottom:4px">20 % von 80 €</div>' + zl([[k("W", PW), k("80 €", GW) + " · " + f(k("20", PS), "100")], ["", "<b>16 €</b>"]]))}
${karte("Prozentsatz p % gesucht", k("p", PS) + " % = " + f(k("W", PW), k("G", GW)) + " · 100 %", '<div class="f" style="font-size:18px;margin-bottom:4px">12 von 48 Kindern</div>' + zl([[k("p", PS) + " %", f(k("12", PW), k("48", GW)) + " · 100 %"], ["", "0,25 · 100 %"], ["", "<b>25 %</b>"]]))}
${karte("Grundwert G gesucht", k("G", GW) + " = " + f(k("W", PW) + " · 100", k("p", PS)), '<div class="f" style="font-size:18px;margin-bottom:4px">30 % sind 9 Schüler</div>' + zl([[k("G", GW), f(k("9", PW) + " · 100", k("30", PS))], ["", f("900", "30")], ["", "<b>30</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Rabatt (Minus): 25 % auf 60 €</h3>${zl([["neuer Preis", "60 € · (100 % − 25 %)"], ["", "60 € · 0,75"], ["", "<b>45 €</b>"]])}</div>
<div class="karte"><h3>Aufschlag (Plus): 19 % MwSt. auf 50 €</h3>${zl([["Preis", "50 € · (100 % + 19 %)"], ["", "50 € · 1,19"], ["", "<b>59,50 €</b>"]])}</div></div>
<p class="merke">1 % ist ein Hundertstel: 1 % = ${f("1", "100")} = 0,01. Also 50 % = die Hälfte, 25 % = ein Viertel, 10 % = ein Zehntel.</p>`, "math.mistudia.com/prozent");


// ==================== 17.12.2026: Ableitungsregeln, Logarithmusgesetze, Vorzeichenregeln ====================
const ABL = seite("Ableitungsregeln – alle Regeln mit Beispielen", "f′(x) = Ableitung von f(x) · u, v = Funktionen von x", `<div class="gitter">
${karte("Potenzregel", "(x<sup>n</sup>)′ = n · x<sup>n − 1</sup>", zl([["(x<sup>5</sup>)′", "5 · x<sup>5 − 1</sup>"], ["", "5x<sup>4</sup>"]]))}
${karte("Konstante fällt weg", "(c)′ = 0", zl([["(7)′", "0"]]) + zl([["(x<sup>2</sup> + 7)′", "2x"]]))}
${karte("Faktorregel: Zahl davor bleibt stehen", "(c · f)′ = c · f′", zl([["(3x<sup>4</sup>)′", "3 · 4x<sup>3</sup>"], ["", "12x<sup>3</sup>"]]))}
${karte("Summenregel: jeden Summanden einzeln", "(f + g)′ = f′ + g′", zl([["(x<sup>3</sup> + 2x)′", "3x<sup>2</sup> + 2"]]))}
${karte("Produktregel", "(u · v)′ = u′ · v + u · v′", zl([["(x<sup>2</sup> · sin x)′", "2x · sin x + x<sup>2</sup> · cos x"]]))}
${karte("Quotientenregel", "(" + f("u", "v") + ")′ = " + f("u′ · v − u · v′", "v<sup>2</sup>"), zl([["(" + f("x", "x + 1") + ")′", f("1 · (x + 1) − x · 1", "(x + 1)<sup>2</sup>")], ["", f("1", "(x + 1)<sup>2</sup>")]]))}
${karte("Kettenregel: äußere mal innere Ableitung", "(f(g(x)))′ = f′(g(x)) · g′(x)", zl([["((2x + 1)<sup>3</sup>)′", "3(2x + 1)<sup>2</sup> · 2"], ["", "6(2x + 1)<sup>2</sup>"]]))}
<div class="karte"><h3>Wichtige Ableitungen</h3><div class="f" style="font-size:22px;line-height:1.75">(sin x)′ = cos x &nbsp;&nbsp; (cos x)′ = −sin x<br>(e<sup>x</sup>)′ = e<sup>x</sup> &nbsp;&nbsp; (ln x)′ = ${f("1", "x")}<br>(${w("x")})′ = ${f("1", "2" + w("x"))} &nbsp;&nbsp; (${f("1", "x")})′ = −${f("1", "x<sup>2</sup>")}</div></div>
</div><p class="merke">Die Ableitung gibt die Steigung der Tangente an. Vorsicht: (u · v)′ ist <b>nicht</b> u′ · v′ – Probe: (x · x)′ = (x<sup>2</sup>)′ = 2x, aber 1 · 1 = 1.</p>`, "math.mistudia.com/differential");

const LOG = seite("Logarithmusgesetze – Regeln mit Beispielen", "log<sub>b</sub> a = die Hochzahl, mit der man b potenzieren muss, um a zu erhalten (a, u, v > 0, b > 0, b ≠ 1)", `<div class="gitter">
${karte("Definition", "log<sub>b</sub> a = c &nbsp;⇔&nbsp; b<sup>c</sup> = a", zl([["log<sub>2</sub> 8", "3"]]) + '<div class="f" style="font-size:18px">denn 2<sup>3</sup> = 8</div>')}
${karte("Produkt: Logarithmen addieren", "log(u · v) = log u + log v", zl([["log<sub>2</sub>(4 · 8)", "log<sub>2</sub> 4 + log<sub>2</sub> 8"], ["", "2 + 3"], ["", "5"]]))}
${karte("Quotient: Logarithmen subtrahieren", "log " + f("u", "v") + " = log u − log v", zl([["log<sub>3</sub> " + f("81", "9"), "log<sub>3</sub> 81 − log<sub>3</sub> 9"], ["", "4 − 2"], ["", "2"]]))}
${karte("Potenz: Hochzahl nach vorne", "log(u<sup>r</sup>) = r · log u", zl([["lg 1000", "lg 10<sup>3</sup>"], ["", "3 · lg 10"], ["", "3"]]))}
${karte("Basiswechsel (für den Taschenrechner)", "log<sub>b</sub> a = " + f("ln a", "ln b"), zl([["log<sub>2</sub> 10", f("ln 10", "ln 2")], ["", f("2,303", "0,693"), "≈"], ["", "3,32", "≈"]]))}
${karte("Besondere Werte", "log<sub>b</sub> 1 = 0 &nbsp;&nbsp; log<sub>b</sub> b = 1", zl([["lg 1", "0"]]) + zl([["ln e", "1"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Exponentialgleichung lösen</h3>${zl([["2<sup>x</sup>", "32"]])}${zl([["x", "log<sub>2</sub> 32"], ["", "<b>5</b>"]])}</div>
<div class="vor" style="margin-top:0"><div class="f"><span class="falsch">falsch</span>log(u + v) ≠ log u + log v</div><div class="f" style="font-size:19px;margin-top:6px">Für Summen gibt es kein Logarithmusgesetz. Probe: lg(10 + 10) = lg 20 ≈ 1,3, aber lg 10 + lg 10 = 2.</div></div></div>
<p class="merke">lg = log<sub>10</sub> (Zehnerlogarithmus), ln = log<sub>e</sub> (natürlicher Logarithmus, e ≈ 2,718). Der Logarithmus ist die Umkehrung des Potenzierens.</p>`, "math.mistudia.com/logarithmus");

const PL = "#15803d", MI = "#dc2626";
const vz = (t, c) => `<b style="color:${c}">${t}</b>`;
const zstrahl = (() => { let o = '<svg viewBox="0 0 560 120" width="560" height="120" style="font-family:Inter,sans-serif;display:block;margin:4px auto 0">';
  o += '<defs><marker id="pf" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker><marker id="pr" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs>';
  o += '<line x1="20" y1="80" x2="545" y2="80" stroke="#1a2233" stroke-width="2.5"/>';
  for(let z = -8; z <= 4; z++){ const x = 40 + (z + 8) * 40; o += `<line x1="${x}" y1="73" x2="${x}" y2="87" stroke="#1a2233" stroke-width="2"/><text x="${x}" y="108" font-size="17" text-anchor="middle" fill="${z < 0 ? MI : z > 0 ? PL : "#1a2233"}" font-weight="700">${z < 0 ? "−" + (-z) : z}</text>`; }
  const X = z => 40 + (z + 8) * 40;
  o += `<path d="M${X(0)} 70 Q ${(X(0) + X(-7)) / 2} 16 ${X(-7)} 66" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#pf)"/><text x="${(X(0) + X(-7)) / 2}" y="30" font-size="17" font-weight="700" fill="#2563eb" text-anchor="middle">−7</text>`;
  o += `<path d="M${X(-7)} 70 Q ${(X(-7) + X(-4)) / 2} 44 ${X(-4) - 2} 67" fill="none" stroke="#d97706" stroke-width="3" marker-end="url(#pr)"/><text x="${(X(-7) + X(-4)) / 2}" y="52" font-size="17" font-weight="700" fill="#d97706" text-anchor="middle">+3</text>`;
  return o + `<circle cx="${X(-4)}" cy="80" r="7" fill="#d97706"/></svg>`; })();
const VZR = seite("Vorzeichenregeln – Rechnen mit negativen Zahlen", "Plus · Minus · Mal · Geteilt mit positiven und negativen Zahlen", `<div class="zwei">
<div class="karte"><h3>Mal und Geteilt: Vorzeichen bestimmen</h3>
<table class="zl" style="font-size:25px;margin:4px 0 8px">
<tr><td>${vz("+", PL)} · ${vz("+", PL)}</td><td class="g">=</td><td>${vz("+", PL)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">3 · 4 = 12</td></tr>
<tr><td>${vz("−", MI)} · ${vz("−", MI)}</td><td class="g">=</td><td>${vz("+", PL)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">(−3) · (−4) = 12</td></tr>
<tr><td>${vz("+", PL)} · ${vz("−", MI)}</td><td class="g">=</td><td>${vz("−", MI)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">3 · (−4) = −12</td></tr>
<tr><td>${vz("−", MI)} · ${vz("+", PL)}</td><td class="g">=</td><td>${vz("−", MI)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">(−3) · 4 = −12</td></tr></table>
<div class="f" style="font-size:19px;line-height:1.5">Gleiche Vorzeichen → <b style="color:${PL}">plus</b>, verschiedene → <b style="color:${MI}">minus</b>. Beim Teilen genauso: (−12) : (−3) = 4, (−12) : 3 = −4.</div></div>
<div class="karte"><h3>Zwei Zeichen hintereinander</h3>
<table class="zl" style="font-size:25px;margin:4px 0 8px">
<tr><td>+ (${vz("+", PL)})</td><td class="g">→</td><td>${vz("+", PL)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">5 + (+3) = 5 + 3 = 8</td></tr>
<tr><td>− (${vz("−", MI)})</td><td class="g">→</td><td>${vz("+", PL)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">5 − (−3) = 5 + 3 = 8</td></tr>
<tr><td>+ (${vz("−", MI)})</td><td class="g">→</td><td>${vz("−", MI)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">5 + (−3) = 5 − 3 = 2</td></tr>
<tr><td>− (${vz("+", PL)})</td><td class="g">→</td><td>${vz("−", MI)}</td><td style="padding-left:26px;color:#4f5b6e;font-size:21px">5 − (+3) = 5 − 3 = 2</td></tr></table>
<div class="f" style="font-size:19px;line-height:1.5">Minus eine negative Zahl = plus: Schulden wegnehmen macht reicher.</div></div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Plus und Minus am Zahlenstrahl: (−7) + 3 = −4</h3>${zstrahl}</div>
<div class="karte"><h3>Addieren</h3><div class="f" style="font-size:20px;line-height:1.55">Gleiche Vorzeichen: Beträge addieren, Vorzeichen bleibt<br>${zl([["(−4) + (−3)", "−7"]])}Verschiedene Vorzeichen: Beträge subtrahieren, Vorzeichen der Zahl mit dem größeren Betrag<br>${zl([["(−7) + 3", "−4"]])}</div></div></div>
<p class="merke">Viele Faktoren: gerade Anzahl Minuszeichen → Ergebnis positiv, ungerade → negativ: (−1) · (−2) · (−3) = −6. Vorsicht: (−2)<sup>2</sup> = 4, aber −2<sup>2</sup> = −4.</p>`, "math.mistudia.com/negativ");

// ==================== 17.12.2026: Physik (physics.mistudia.com) – Ohm, Bewegung, Energie, Hebel, Dichte ====================
const VI = "#6d28d9", OR = "#d97706", TE = "#0d9488", BL = "#2563eb";
const OHM = seite("Ohm’sches Gesetz – Formel, Dreieck und Beispiele", "U = Spannung in Volt (V) · R = Widerstand in Ohm (Ω) · I = Stromstärke in Ampere (A)", `<div style="display:grid;grid-template-columns:330px 1fr;gap:22px;align-items:center">
<svg viewBox="0 0 330 290" width="330" height="290" style="font-family:Inter,sans-serif">
 <polygon points="165,10 320,280 10,280" fill="#f3efff" stroke="${VI}" stroke-width="4" stroke-linejoin="round"/>
 <line x1="88" y1="145" x2="242" y2="145" stroke="${VI}" stroke-width="4"/><line x1="165" y1="145" x2="165" y2="280" stroke="${VI}" stroke-width="4"/>
 <g font-size="58" font-weight="800" text-anchor="middle"><text x="165" y="118" fill="${OR}">U</text><text x="112" y="240" fill="${TE}">R</text><text x="218" y="240" fill="${BL}">I</text></g>
</svg>
<div><div class="regel" style="font-size:42px">${k("U", OR)} = ${k("R", TE)} · ${k("I", BL)}</div>
<p class="f" style="font-size:19px;line-height:1.55;margin:8px 0 0">Dreieck: Die gesuchte Größe zuhalten – was übrig bleibt, ist die Formel.<br>Oben ${k("U", OR)} über dem Strich → durch teilen, unten ${k("R", TE)} und ${k("I", BL)} nebeneinander → malnehmen.</p></div></div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:12px">
${karte("Spannung U gesucht", k("U", OR) + " = " + k("R", TE) + " · " + k("I", BL), zl([[k("U", OR), k("6 Ω", TE) + " · " + k("2 A", BL)], ["", "<b>12 V</b>"]]))}
${karte("Widerstand R gesucht", k("R", TE) + " = " + f(k("U", OR), k("I", BL)), zl([[k("R", TE), f(k("9 V", OR), k("0,3 A", BL))], ["", "<b>30 Ω</b>"]]))}
${karte("Stromstärke I gesucht", k("I", BL) + " = " + f(k("U", OR), k("R", TE)), zl([[k("I", BL), f(k("230 V", OR), k("46 Ω", TE))], ["", "<b>5 A</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Elektrische Leistung P in Watt (W)</h3><div class="regel">P = ${k("U", OR)} · ${k("I", BL)}</div>${zl([["P", k("230 V", OR) + " · " + k("0,5 A", BL)], ["", "<b>115 W</b>"]])}</div>
<div class="karte"><h3>Schaltungen</h3><div class="f" style="font-size:20px;line-height:1.6">Reihe: R = R<sub>1</sub> + R<sub>2</sub> &nbsp;(10 Ω + 20 Ω = 30 Ω)<br>Parallel: ${f("1", "R")} = ${f("1", "R<sub>1</sub>")} + ${f("1", "R<sub>2</sub>")} &nbsp;(20 Ω ∥ 20 Ω = 10 Ω)</div></div></div>
<p class="merke">Das Ohm’sche Gesetz gilt, wenn der Widerstand gleich bleibt (z. B. bei einem Metalldraht mit gleicher Temperatur). Einheiten: 1 Ω = 1 V : 1 A, 1 W = 1 V · 1 A.</p>`, "physics.mistudia.com/strom");

const stDiag = (() => { const ax = (x0, t1, t2) => `<line x1="${x0}" y1="150" x2="${x0 + 200}" y2="150" stroke="#1a2233" stroke-width="2.5"/><line x1="${x0}" y1="150" x2="${x0}" y2="20" stroke="#1a2233" stroke-width="2.5"/><text x="${x0 + 204}" y="155" font-size="18" font-weight="700">t</text><text x="${x0 - 6}" y="16" font-size="18" font-weight="700" text-anchor="end">${t1}</text><text x="${x0 + 100}" y="180" font-size="16" text-anchor="middle" fill="#4f5b6e">${t2}</text>`;
  return `<svg viewBox="0 0 520 190" width="520" height="190" style="font-family:Inter,sans-serif;display:block">${ax(40, "s", "gleichförmig: Gerade")}<line x1="40" y1="150" x2="220" y2="40" stroke="${BL}" stroke-width="4"/>${ax(300, "s", "beschleunigt: Parabel")}<path d="M300 150 Q 420 150 495 35" fill="none" stroke="${OR}" stroke-width="4"/></svg>`; })();
const BEW = seite("Bewegung – Geschwindigkeit, Weg, Zeit und Beschleunigung", "s = Weg (m, km) · t = Zeit (s, h) · v = Geschwindigkeit (m/s, km/h) · a = Beschleunigung (m/s²)", `<div class="zwei" style="grid-template-columns:1fr 1fr 1fr">
${karte("Geschwindigkeit", "v = " + f("s", "t"), '<div class="f" style="font-size:18px;margin-bottom:4px">120 km in 2 h</div>' + zl([["v", f("120 km", "2 h")], ["", "<b>60 km/h</b>"]]))}
${karte("Weg", "s = v · t", '<div class="f" style="font-size:18px;margin-bottom:4px">mit 15 m/s, 20 s lang</div>' + zl([["s", "15 m/s · 20 s"], ["", "<b>300 m</b>"]]))}
${karte("Zeit", "t = " + f("s", "v"), '<div class="f" style="font-size:18px;margin-bottom:4px">240 km mit 80 km/h</div>' + zl([["t", f("240 km", "80 km/h")], ["", "<b>3 h</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Beschleunigung", "a = " + f("Δv", "t"), '<div class="f" style="font-size:18px;margin-bottom:4px">von 0 auf 27 m/s in 9 s</div>' + zl([["a", f("27 m/s", "9 s")], ["", "<b>3 m/s<sup>2</sup></b>"]]))}
${karte("Weg beim Anfahren (aus dem Stand)", "s = " + f("1", "2") + " · a · t<sup>2</sup>", '<div class="f" style="font-size:18px;margin-bottom:4px">a = 2 m/s², 5 s lang</div>' + zl([["s", f("1", "2") + " · 2 m/s<sup>2</sup> · (5 s)<sup>2</sup>"], ["", "<b>25 m</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px;grid-template-columns:1.25fr 1fr">
<div class="karte"><h3>Weg-Zeit-Diagramm</h3>${stDiag}</div>
<div class="karte"><h3>Umrechnen m/s ⇄ km/h</h3><div class="regel">1 m/s = 3,6 km/h</div><div class="f" style="font-size:21px;line-height:1.6">m/s → km/h: <b>· 3,6</b> &nbsp;(10 m/s = 36 km/h)<br>km/h → m/s: <b>: 3,6</b> &nbsp;(72 km/h = 20 m/s)</div></div></div>
<p class="merke">Das Dreieck hilft auch hier: s oben, v und t unten. Freier Fall: a = g ≈ 9,81 m/s<sup>2</sup>.</p>`, "physics.mistudia.com/bewegung");

const ENE = seite("Energie und Arbeit – Formeln mit Beispielen", "E = Energie, W = Arbeit (Joule J) · P = Leistung (Watt W) · g ≈ 9,81 N/kg", `<div class="gitter">
${karte("Lageenergie (Höhenenergie)", "E<sub>pot</sub> = m · g · h", zl([["E<sub>pot</sub>", "2 kg · 9,81 N/kg · 3 m"], ["", "<b>59 J</b>", "≈"]]))}
${karte("Bewegungsenergie", "E<sub>kin</sub> = " + f("1", "2") + " · m · v<sup>2</sup>", zl([["E<sub>kin</sub>", f("1", "2") + " · 60 kg · (5 m/s)<sup>2</sup>"], ["", "<b>750 J</b>"]]))}
${karte("Arbeit: Kraft mal Weg", "W = F · s", zl([["W", "50 N · 4 m"], ["", "<b>200 J</b>"]]))}
${karte("Leistung: Arbeit pro Zeit", "P = " + f("W", "t"), zl([["P", f("200 J", "4 s")], ["", "<b>50 W</b>"]]))}
${karte("Wirkungsgrad", "η = " + f("E<sub>nutz</sub>", "E<sub>zu</sub>"), zl([["η", f("30 J", "120 J")], ["", "0,25 = <b>25 %</b>"]]))}
${karte("Energieerhaltung (Halfpipe, ohne Reibung)", "m · g · h = " + f("1", "2") + " · m · v<sup>2</sup>", zl([["v", w("2 · g · h")], ["", w("2 · 9,81 · 5") + " m/s"], ["", "<b>9,9 m/s</b>", "≈"]]))}
</div><p class="merke">Energie geht nicht verloren, sie wird nur umgewandelt (Lage ⇄ Bewegung ⇄ Wärme). Einheiten: 1 J = 1 N · m = 1 W · s, 1 kWh = 3 600 000 J.</p>`, "physics.mistudia.com/energie");

const wippe = `<svg viewBox="0 0 600 210" width="600" height="210" style="font-family:Inter,sans-serif;display:block;margin:0 auto">
 <polygon points="300,150 270,200 330,200" fill="#e9d5ff" stroke="${VI}" stroke-width="3"/>
 <rect x="40" y="140" width="520" height="10" rx="4" fill="#94a3b8"/>
 <rect x="94" y="84" width="52" height="56" rx="6" fill="#fde68a" stroke="${OR}" stroke-width="3"/><text x="120" y="120" font-size="20" font-weight="800" text-anchor="middle" fill="#7c2d12">20 N</text>
 <rect x="474" y="76" width="52" height="64" rx="6" fill="#ccfbf1" stroke="${TE}" stroke-width="3"/><text x="500" y="116" font-size="20" font-weight="800" text-anchor="middle" fill="#134e4a">? N</text>
 <line x1="120" y1="172" x2="298" y2="172" stroke="${OR}" stroke-width="3"/><text x="209" y="194" font-size="20" font-weight="800" text-anchor="middle" fill="${OR}">a₁ = 3 m</text>
 <line x1="302" y1="172" x2="500" y2="172" stroke="${TE}" stroke-width="3"/><text x="430" y="194" font-size="20" font-weight="800" text-anchor="middle" fill="${TE}">a₂ = … </text>
 <text x="120" y="70" font-size="22" font-weight="800" text-anchor="middle" fill="${OR}">F₁</text><text x="500" y="62" font-size="22" font-weight="800" text-anchor="middle" fill="${TE}">F₂</text>
</svg>`;
const HEB = seite("Hebelgesetz – Formel mit Beispielen", "F = Kraft in Newton (N) · a = Hebelarm (Abstand zur Drehachse)", `<div class="karte" style="text-align:center"><div class="regel" style="font-size:40px">${k("F₁", OR)} · ${k("a₁", OR)} = ${k("F₂", TE)} · ${k("a₂", TE)}</div>${wippe}
<div class="f" style="font-size:20px">Gleichgewicht: Kraft mal Hebelarm ist auf beiden Seiten gleich groß.</div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Beispiel Wippe: F₁ = 20 N, a₁ = 3 m, a₂ = 2 m</h3>${zl([[k("F₂", TE), f(k("20 N", OR) + " · " + k("3 m", OR), k("2 m", TE))], ["", f("60 N · m", "2 m")], ["", "<b>30 N</b>"]])}</div>
<div class="karte"><h3>Einseitiger Hebel (Schubkarre, Zange)</h3><div class="f" style="font-size:20px;line-height:1.55">Last 600 N bei 0,4 m, Griff bei 1,2 m:</div>${zl([["F", f("600 N · 0,4 m", "1,2 m")], ["", "<b>200 N</b>"]])}</div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Flaschenzug</h3><div class="regel">F = ${f("F<sub>G</sub>", "n")}</div><div class="f" style="font-size:19px;line-height:1.5">n = tragende Seilstücke. 600 N mit 4 Seilstücken: F = 150 N – dafür 4-mal so viel Seil ziehen.</div></div>
<div class="karte"><h3>Goldene Regel der Mechanik</h3><div class="f" style="font-size:21px;line-height:1.55">Was man an <b>Kraft</b> spart, muss man an <b>Weg</b> zusetzen. Die Arbeit W = F · s bleibt gleich.</div></div></div>
<p class="merke">Langer Hebelarm → wenig Kraft nötig. Darum hat eine Brechstange einen langen Griff und eine Tür die Klinke weit weg vom Scharnier.</p>`, "physics.mistudia.com/hebel");

const DIC = seite("Dichte, Gewichtskraft und Federkraft – Formeln mit Beispielen", "ρ = Dichte · m = Masse · V = Volumen · g = Ortsfaktor · D = Federkonstante · s = Dehnung", `<div class="zwei" style="grid-template-columns:1fr 1fr 1fr">
${karte("Dichte", "ρ = " + f("m", "V"), '<div class="f" style="font-size:18px;margin-bottom:4px">Würfel: 540 g, 200 cm³</div>' + zl([["ρ", f("540 g", "200 cm<sup>3</sup>")], ["", "<b>2,7 g/cm<sup>3</sup></b>"]]) + '<div class="f" style="font-size:17px">→ Aluminium</div>')}
${karte("Gewichtskraft", "F<sub>G</sub> = m · g", '<div class="f" style="font-size:18px;margin-bottom:4px">50 kg auf der Erde</div>' + zl([["F<sub>G</sub>", "50 kg · 9,81 N/kg"], ["", "<b>490,5 N</b>"]]) + '<div class="f" style="font-size:17px">auf dem Mond (1,62 N/kg): 81 N</div>')}
${karte("Federkraft (Hooke)", "F = D · s", '<div class="f" style="font-size:18px;margin-bottom:4px">D = 20 N/m, 15 cm gedehnt</div>' + zl([["F", "20 N/m · 0,15 m"], ["", "<b>3 N</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Dichten (g/cm³)</h3><table class="zl" style="font-size:21px">
<tr><td class="l">Holz</td><td class="g">≈</td><td>0,5 – 0,8</td><td style="padding-left:30px" class="l">Aluminium</td><td class="g">=</td><td>2,7</td></tr>
<tr><td class="l">Eis</td><td class="g">=</td><td>0,92</td><td style="padding-left:30px" class="l">Eisen</td><td class="g">=</td><td>7,9</td></tr>
<tr><td class="l">Wasser</td><td class="g">=</td><td>1,0</td><td style="padding-left:30px" class="l">Gold</td><td class="g">=</td><td>19,3</td></tr></table></div>
<div class="karte"><h3>Schwimmen oder sinken?</h3><div class="f" style="font-size:20px;line-height:1.6">ρ<sub>Körper</sub> &lt; ρ<sub>Wasser</sub> → <b style="color:#15803d">schwimmt</b> (Holz, Eis)<br>ρ<sub>Körper</sub> &gt; ρ<sub>Wasser</sub> → <b style="color:#b91c1c">sinkt</b> (Eisen, Stein)</div></div></div>
<p class="merke">Umrechnen: 1 g/cm<sup>3</sup> = 1 kg/dm<sup>3</sup> = 1000 kg/m<sup>3</sup>. Masse (kg) ist überall gleich, die Gewichtskraft (N) hängt vom Ort ab.</p>`, "physics.mistudia.com/dichte");

// allgemeines Vorschaubild für alle übrigen Physik-Seiten
const OGP = seite("miStudia Physik – kostenlos üben", "Erklärungen zum Ausprobieren und Aufgaben mit Lösungsweg · Klasse 5 bis Abitur · in 10 Sprachen", `<div class="gitter" style="grid-template-columns:repeat(4,1fr)">
${["⚡ Strom und Ohm", "🚗 Bewegung", "🔋 Energie", "⚖️ Hebel", "🧊 Dichte", "💡 Optik", "🌊 Wellen, Schall", "🧲 Magnetismus", "🌡️ Wärme", "⚛️ Atome und Kerne", "🪐 Astronomie", "🎯 Impuls"].map(t => `<div class="karte" style="font-size:22px;font-weight:700;text-align:center;padding:18px 8px;white-space:nowrap">${t}</div>`).join("")}
</div><p class="merke">Formeln mit Beispielen, Regler zum Ausprobieren und Übungsaufgaben mit Einheiten – direkt im Browser.</p>`, "physics.mistudia.com");

// ==================== 17.12.2026 (2): Physik Optik, Wellen, Schall, Druck, Wärme, Impuls, Magnet ====================
const kl = (t, c) => `<div class="f" style="font-size:18px;margin-bottom:4px${c ? ";color:" + c : ""}">${t}</div>`;
const OPT = seite("Optik – Reflexion, Brechung und Linsengleichung", "α = Einfallswinkel · β = Brechungswinkel (zum Lot) · f = Brennweite · g = Gegenstandsweite · b = Bildweite", `<div class="zwei">
<div class="karte"><h3>Reflexionsgesetz</h3><div class="regel">α = α′</div>
<svg viewBox="0 0 300 150" width="300" height="150" style="display:block;font-family:Inter,sans-serif"><rect x="20" y="120" width="260" height="10" fill="#cbd5e1"/><line x1="150" y1="10" x2="150" y2="120" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="50" y1="30" x2="150" y2="120" stroke="${OR}" stroke-width="4"/><line x1="150" y1="120" x2="250" y2="30" stroke="${OR}" stroke-width="4"/><text x="122" y="70" font-size="20" font-weight="800" fill="${VI}">α</text><text x="160" y="70" font-size="20" font-weight="800" fill="${VI}">α′</text><text x="156" y="22" font-size="14" fill="#64748b">Lot</text></svg>
<div class="f" style="font-size:18px">Einfallswinkel = Reflexionswinkel, beide zum Lot gemessen.</div></div>
<div class="karte"><h3>Brechung (Brechungsgesetz)</h3><div class="regel">n<sub>1</sub> · sin α = n<sub>2</sub> · sin β</div>
${kl("Luft (n = 1) → Wasser (n = 1,33), α = 45°")}${zl([["sin β", f("1 · sin 45°", "1,33")], ["", "0,53", "≈"], ["β", "<b>32°</b>", "≈"]])}
<div class="f" style="font-size:18px">Ins optisch dichtere Medium: zum Lot hin gebrochen.</div></div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Totalreflexion</h3><div class="regel">sin α<sub>G&#8203;</sub> = ${f("n<sub>2</sub>", "n<sub>1</sub>")}</div>${kl("Wasser → Luft")}${zl([["sin α<sub>G&#8203;</sub>", f("1", "1,33")], ["α<sub>G&#8203;</sub>", "<b>49°</b>", "≈"]])}<div class="f" style="font-size:18px">Ist α größer als α<sub>G&#8203;</sub>, wird alles Licht reflektiert (Glasfaser).</div></div>
<div class="karte"><h3>Linsengleichung (Sammellinse)</h3><div class="regel">${f("1", "f")} = ${f("1", "g")} + ${f("1", "b")}</div>${kl("f = 10 cm, g = 30 cm")}${zl([[f("1", "b"), f("1", "10 cm") + " − " + f("1", "30 cm")], ["", f("2", "30 cm")], ["b", "<b>15 cm</b>"]])}</div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Abbildungsmaßstab</h3><div class="regel">${f("B", "G")} = ${f("b", "g")}</div>${zl([[f("B", "G"), f("15 cm", "30 cm")], ["", "0,5"]])}<div class="f" style="font-size:18px">Das Bild ist halb so groß und steht auf dem Kopf.</div></div>
<div class="karte"><h3>Brechkraft</h3><div class="regel">D = ${f("1", "f")}</div>${kl("f = 0,5 m")}${zl([["D", f("1", "0,5 m")], ["", "<b>2 dpt</b>"]])}<div class="f" style="font-size:18px">Einheit Dioptrie: 1 dpt = 1/m.</div></div></div>
<p class="merke">Lichtstrahlen laufen geradlinig. Parallele Strahlen treffen sich hinter einer Sammellinse im Brennpunkt (Abstand f).</p>`, "physics.mistudia.com/optik");

const spektrum = (() => { const T = [["Radio", "#94a3b8"], ["Mikrowellen", "#a1a1aa"], ["Infrarot", "#b91c1c"], ["sichtbar", "url(#rb)"], ["UV", "#7c3aed"], ["Röntgen", "#475569"], ["Gamma", "#1e293b"]];
  let o = '<svg viewBox="0 0 980 110" width="980" height="110" style="display:block;font-family:Inter,sans-serif"><defs><linearGradient id="rb"><stop offset="0" stop-color="#ef4444"/><stop offset=".25" stop-color="#f59e0b"/><stop offset=".45" stop-color="#eab308"/><stop offset=".6" stop-color="#22c55e"/><stop offset=".8" stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>';
  T.forEach((x, i) => { o += `<rect x="${i * 140}" y="10" width="136" height="44" rx="8" fill="${x[1]}"/><text x="${i * 140 + 68}" y="38" font-size="17" font-weight="700" text-anchor="middle" fill="#fff">${x[0]}</text>`; });
  return o + '<path d="M10 80 H960" stroke="#1a2233" stroke-width="3" marker-end="url(#sp)"/><defs><marker id="sp" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#1a2233"/></marker></defs><text x="490" y="104" font-size="17" text-anchor="middle" fill="#1a2233">Wellenlänge immer kürzer, Frequenz und Energie immer größer</text></svg>'; })();
const WEL = seite("Wellen und Licht – Wellenlänge, Frequenz, Spektrum", "λ = Wellenlänge (m) · f = Frequenz (Hz) · c = Ausbreitungsgeschwindigkeit · Licht: c = 3 · 10<sup>8</sup> m/s", `<div class="karte"><h3>Elektromagnetisches Spektrum</h3>${spektrum}</div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Wellengleichung", "c = λ · f", kl("Radio 100 MHz") + zl([["λ", f("3 · 10<sup>8</sup> m/s", "10<sup>8</sup> Hz")], ["", "<b>3 m</b>"]]))}
${karte("Frequenz aus der Wellenlänge", "f = " + f("c", "λ"), kl("grünes Licht, λ = 500 nm") + zl([["f", f("3 · 10<sup>8</sup> m/s", "5 · 10<sup>−7</sup> m")], ["", "<b>6 · 10<sup>14</sup> Hz</b>"]]))}
${karte("Periodendauer", "T = " + f("1", "f"), kl("f = 50 Hz") + zl([["T", f("1", "50 Hz")], ["", "<b>0,02 s</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Energie eines Photons", "E = h · f", kl("h = 6,63 · 10<sup>−34</sup> J · s, f = 6 · 10<sup>14</sup> Hz") + zl([["E", "6,63 · 10<sup>−34</sup> J s · 6 · 10<sup>14</sup> Hz"], ["", "<b>4,0 · 10<sup>−19</sup> J</b>", "≈"]]))}
<div class="karte"><h3>Sichtbares Licht</h3><div class="f" style="font-size:20px;line-height:1.6">rot ≈ 700 nm · grün ≈ 530 nm · violett ≈ 400 nm<br>1 nm = 10<sup>−9</sup> m. Ein Photon blauen Lichts hat mehr Energie als ein Photon roten Lichts.</div></div></div>
<p class="merke">Alle elektromagnetischen Wellen sind im Vakuum gleich schnell: c ≈ 300 000 km/s. Je kürzer die Wellenlänge, desto größer Frequenz und Energie.</p>`, "physics.mistudia.com/wellen");

const oszi = (() => { const w = (y0, A, k, farbe) => { let d = ""; for(let x = 0; x <= 400; x += 4) d += (x ? "L" : "M") + x + " " + (y0 - A * Math.sin(x / 400 * 2 * Math.PI * k)).toFixed(1); return `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="3"/>`; };
  return `<svg viewBox="0 0 860 150" width="860" height="150" style="display:block;font-family:Inter,sans-serif"><g transform="translate(10,0)">${w(60, 25, 2, BL)}<text x="200" y="140" font-size="17" text-anchor="middle" fill="#1a2233">tiefer, leiser Ton</text></g><g transform="translate(440,0)">${w(60, 50, 6, OR)}<text x="200" y="140" font-size="17" text-anchor="middle" fill="#1a2233">hoher, lauter Ton</text></g></svg>`; })();
const SCH = seite("Schall – Frequenz, Lautstärke, Schallgeschwindigkeit", "f = Frequenz in Hertz (Hz) · Lautstärke in Dezibel (dB) · v = Schallgeschwindigkeit", `<div class="karte"><h3>Am Oszilloskop: Frequenz = Tonhöhe, Amplitude = Lautstärke</h3>${oszi}</div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Echo: Weg hin und zurück", "s = " + f("v · t", "2"), kl("Echo nach 2 s, v = 343 m/s") + zl([["s", f("343 m/s · 2 s", "2")], ["", "<b>343 m</b>"]]))}
${karte("Wellenlänge", "λ = " + f("v", "f"), kl("Kammerton a: 440 Hz") + zl([["λ", f("343 m/s", "440 Hz")], ["", "<b>0,78 m</b>", "≈"]]))}
${karte("Frequenz", "f = " + f("1", "T"), kl("T = 0,002 s") + zl([["f", f("1", "0,002 s")], ["", "<b>500 Hz</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Schallgeschwindigkeit</h3><table class="zl" style="font-size:21px"><tr><td class="l">Luft (20 °C)</td><td class="g">≈</td><td>343 m/s</td></tr><tr><td class="l">Wasser</td><td class="g">≈</td><td>1 480 m/s</td></tr><tr><td class="l">Stahl</td><td class="g">≈</td><td>5 000 m/s</td></tr></table><div class="f" style="font-size:18px">Im Vakuum gibt es keinen Schall.</div></div>
<div class="karte"><h3>Lautstärke in dB</h3><table class="zl" style="font-size:20px"><tr><td class="l">Flüstern</td><td class="g">≈</td><td>30 dB</td><td style="padding-left:24px" class="l">Straße</td><td class="g">≈</td><td>80 dB</td></tr><tr><td class="l">Gespräch</td><td class="g">≈</td><td>60 dB</td><td style="padding-left:24px" class="l">Konzert</td><td class="g">≈</td><td>110 dB</td></tr></table><div class="f" style="font-size:18px">+10 dB wirkt etwa doppelt so laut. Ab 130 dB: Schmerzgrenze.</div></div></div>
<p class="merke">Menschen hören etwa 20 Hz bis 20 000 Hz. Darunter: Infraschall, darüber: Ultraschall (Fledermäuse, Ultraschallbild).</p>`, "physics.mistudia.com/schall");

const DRU = seite("Druck und Auftrieb – Formeln mit Beispielen", "p = Druck in Pascal (Pa = N/m²) · F = Kraft · A = Fläche · ρ = Dichte · g ≈ 9,81 N/kg", `<div class="gitter">
${karte("Druck", "p = " + f("F", "A"), kl("600 N auf 0,03 m²") + zl([["p", f("600 N", "0,03 m<sup>2</sup>")], ["", "<b>20 000 Pa</b>"]]))}
${karte("Schweredruck in Flüssigkeiten", "p = ρ · g · h", kl("Wasser, 10 m tief") + zl([["p", "1000 kg/m<sup>3</sup> · 9,81 N/kg · 10 m"], ["", "<b>98 100 Pa</b>"], ["", "1 bar", "≈"]]))}
${karte("Auftrieb (Archimedes)", "F<sub>A</sub> = ρ<sub>Fl</sub> · g · V", kl("2 dm³ Stein in Wasser") + zl([["F<sub>A</sub>", "1000 kg/m<sup>3</sup> · 9,81 N/kg · 0,002 m<sup>3</sup>"], ["", "<b>19,62 N</b>"]]))}
${karte("Hydraulik", f("F<sub>1</sub>", "A<sub>1</sub>") + " = " + f("F<sub>2</sub>", "A<sub>2</sub>"), kl("F₁ = 100 N, A₁ = 5 cm², A₂ = 50 cm²") + zl([["F<sub>2</sub>", "100 N · " + f("50 cm<sup>2</sup>", "5 cm<sup>2</sup>")], ["", "<b>1000 N</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Schwimmen, schweben, sinken</h3><div class="f" style="font-size:20px;line-height:1.6">F<sub>A</sub> &gt; F<sub>G</sub> → steigt auf, schwimmt<br>F<sub>A</sub> = F<sub>G</sub> → schwebt<br>F<sub>A</sub> &lt; F<sub>G</sub> → sinkt</div></div>
<div class="karte"><h3>Einheiten</h3><div class="f" style="font-size:20px;line-height:1.6">1 Pa = 1 N/m<sup>2</sup><br>1 bar = 100 000 Pa = 1000 hPa<br>Luftdruck auf Meereshöhe ≈ 1013 hPa</div></div></div>
<p class="merke">Gleiche Kraft auf kleiner Fläche ergibt großen Druck (Messer, Nadel), auf großer Fläche kleinen Druck (Schneeschuh). Der Schweredruck hängt nur von der Tiefe und der Dichte der Flüssigkeit ab, nicht von der Form des Gefäßes.</p>`, "physics.mistudia.com/druck");

const kurveW = `<svg viewBox="0 0 520 220" width="520" height="220" style="display:block;font-family:Inter,sans-serif"><line x1="50" y1="190" x2="500" y2="190" stroke="#1a2233" stroke-width="2.5"/><line x1="50" y1="190" x2="50" y2="15" stroke="#1a2233" stroke-width="2.5"/>
<text x="505" y="195" font-size="15">Q</text><text x="40" y="14" font-size="15" text-anchor="end">ϑ</text><text x="44" y="155" font-size="14" text-anchor="end">0 °C</text><text x="44" y="64" font-size="14" text-anchor="end">100 °C</text>
<line x1="50" y1="150" x2="500" y2="150" stroke="#cbd5e1" stroke-dasharray="5 5"/><line x1="50" y1="60" x2="500" y2="60" stroke="#cbd5e1" stroke-dasharray="5 5"/>
<polyline points="50,180 90,150 170,150 270,60 420,60 470,30" fill="none" stroke="${OR}" stroke-width="4" stroke-linejoin="round"/>
<g font-size="14" font-weight="700" fill="${VI}"><text x="66" y="182">Eis</text><text x="98" y="142">schmilzt</text><text x="160" y="100">Wasser</text><text x="310" y="52">siedet</text><text x="440" y="24">Dampf</text></g></svg>`;
const WAE = seite("Wärme – Wärmemenge, Schmelzen, Verdampfen", "Q = Wärmemenge (J) · c = spezifische Wärmekapazität · m = Masse · ΔT = Temperaturänderung", `<div class="zwei" style="grid-template-columns:1.1fr 1fr">
<div class="karte"><h3>Erwärmungskurve von Wasser</h3>${kurveW}<div class="f" style="font-size:17px">Beim Schmelzen und Sieden bleibt die Temperatur gleich – die Wärme lockert bzw. löst die Bindungen zwischen den Teilchen.</div></div>
${karte("Wärmemenge", "Q = c · m · ΔT", kl("2 kg Wasser von 20 °C auf 100 °C, c = 4,19 kJ/(kg · K)") + zl([["Q", "4,19 kJ/(kg K) · 2 kg · 80 K"], ["", "<b>670,4 kJ</b>"]]))}
</div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Schmelzen", "Q = q<sub>s</sub> · m", kl("1 kg Eis, q<sub>s</sub> = 334 kJ/kg") + zl([["Q", "<b>334 kJ</b>"]]))}
${karte("Verdampfen", "Q = q<sub>v</sub> · m", kl("1 kg Wasser, q<sub>v</sub> = 2257 kJ/kg") + zl([["Q", "<b>2257 kJ</b>"]]))}
${karte("Heizdauer", "t = " + f("Q", "P"), kl("670 kJ mit 2 kW") + zl([["t", f("670 kJ", "2 kW")], ["", "<b>335 s</b>"]]))}
</div>
<p class="merke">Kelvin und Celsius: T = ϑ + 273 (0 °C = 273 K). Eine Temperaturdifferenz ist in K und °C gleich groß: 80 K = 80 °C Unterschied.</p>`, "physics.mistudia.com/waerme");

const IMP = seite("Impuls und Kreisbewegung – Formeln mit Beispielen", "p = Impuls (kg · m/s) · m = Masse · v = Geschwindigkeit · r = Radius · T = Umlaufdauer", `<div class="zwei" style="grid-template-columns:0.8fr 1.3fr 1.1fr">
${karte("Impuls", "p = m · v", kl("Auto: 1000 kg, 20 m/s") + zl([["p", "1000 kg · 20 m/s"], ["", "<b>20 000 kg m/s</b>"]]))}
${karte("Unelastischer Stoß (Wagen haften)", "v′ = " + f("m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>", "m<sub>1</sub> + m<sub>2</sub>"), kl("2 kg mit 3 m/s auf 1 kg in Ruhe") + zl([["v′", f("2 kg · 3 m/s + 0", "3 kg")], ["", "<b>2 m/s</b>"]]))}
${karte("Rückstoß", "m<sub>1</sub>v<sub>1</sub> = −m<sub>2</sub>v<sub>2</sub>", kl("Boot 100 kg, Kind 50 kg springt mit 2 m/s") + zl([["v<sub>Boot</sub>", "−" + f("50 kg · 2 m/s", "100 kg")], ["", "<b>−1 m/s</b>"]]))}
</div>
<div class="karte" style="margin-top:14px"><h3>Impulserhaltung</h3><div class="regel">m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> = m<sub>1</sub>v<sub>1</sub>′ + m<sub>2</sub>v<sub>2</sub>′</div><div class="f" style="font-size:19px">Ohne äußere Kräfte ist der Gesamtimpuls vor und nach dem Stoß gleich – beim elastischen und beim unelastischen Stoß.</div></div>
<div class="zwei" style="margin-top:14px">
${karte("Bahngeschwindigkeit", "v = " + f("2π · r", "T"), kl("r = 50 m, eine Runde in 15,7 s") + zl([["v", f("2π · 50 m", "15,7 s")], ["", "<b>20 m/s</b>", "≈"]]))}
${karte("Zentripetalkraft", "F<sub>Z</sub> = " + f("m · v<sup>2</sup>", "r"), kl("1000 kg, 20 m/s, r = 50 m") + zl([["F<sub>Z</sub>", f("1000 kg · (20 m/s)<sup>2</sup>", "50 m")], ["", "<b>8000 N</b>"]]))}
</div>
<p class="merke">Der Impuls hat eine Richtung: Bewegungen nach links zählen negativ. Die Zentripetalkraft zeigt immer zum Kreismittelpunkt.</p>`, "physics.mistudia.com/impuls");

const stab = (() => { let o = '<svg viewBox="0 0 420 200" width="420" height="200" style="display:block;font-family:Inter,sans-serif">';
  [40, 70, 100].forEach((h, i) => { o += `<path d="M150 100 C 140 ${100 - h} 280 ${100 - h} 270 100" fill="none" stroke="#64748b" stroke-width="2"/><path d="M150 100 C 140 ${100 + h} 280 ${100 + h} 270 100" fill="none" stroke="#64748b" stroke-width="2"/>`; });
  o += '<line x1="80" y1="100" x2="150" y2="100" stroke="#64748b" stroke-width="2"/><line x1="270" y1="100" x2="340" y2="100" stroke="#64748b" stroke-width="2"/>';
  o += '<rect x="150" y="82" width="60" height="36" fill="#dc2626"/><rect x="210" y="82" width="60" height="36" fill="#2563eb"/><text x="180" y="107" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">N</text><text x="240" y="107" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">S</text>';
  return o + '<path d="M210 25 l-10 -6 v12 z" fill="#64748b"/><path d="M210 175 l10 -6 v12 z" fill="#64748b" transform="rotate(180 210 175)"/></svg>'; })();
const MAG = seite("Magnetismus – Pole, Feldlinien, Elektromagnet, Transformator", "N = Nordpol · S = Südpol · N<sub>1</sub>, N<sub>2</sub> = Windungszahlen · U = Spannung · I = Stromstärke", `<div class="zwei">
<div class="karte"><h3>Stabmagnet und Feldlinien</h3>${stab}<div class="f" style="font-size:18px">Feldlinien laufen außen vom Nordpol zum Südpol. Wo sie dicht liegen, ist das Feld stark.</div></div>
<div class="karte"><h3>Pole</h3><div class="f" style="font-size:22px;line-height:1.7"><b style="color:#dc2626">N</b> – <b style="color:#2563eb">S</b>: ziehen sich an<br><b style="color:#dc2626">N</b> – <b style="color:#dc2626">N</b> und <b style="color:#2563eb">S</b> – <b style="color:#2563eb">S</b>: stoßen sich ab</div><div class="f" style="font-size:18px;line-height:1.5;margin-top:6px">Die Erde ist ein Magnet: Im Norden liegt ihr magnetischer Südpol – darum zeigt die Kompassnadel (Nordpol) nach Norden.</div></div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Elektromagnet (Spule)</h3><div class="f" style="font-size:20px;line-height:1.6">Ein Strom erzeugt ein Magnetfeld. Stärker wird es mit<br>• mehr Windungen &nbsp; • mehr Strom &nbsp; • einem Eisenkern</div><div class="f" style="font-size:18px;margin-top:6px">Rechte-Hand-Regel: Finger in Stromrichtung um die Spule, der Daumen zeigt zum Nordpol.</div></div>
${karte("Transformator", f("U<sub>1</sub>", "U<sub>2</sub>") + " = " + f("N<sub>1</sub>", "N<sub>2</sub>"), kl("230 V, N₁ = 1000, N₂ = 50") + zl([["U<sub>2</sub>", "230 V · " + f("50", "1000")], ["", "<b>11,5 V</b>"]]) + kl("Für die Ströme gilt umgekehrt: I₁ : I₂ = N₂ : N₁"))}
</div>
<div class="karte" style="margin-top:14px"><h3>Welche Stoffe reagieren?</h3><div class="f" style="font-size:19px;line-height:1.6"><b>ferromagnetisch</b> – stark angezogen: Eisen, Nickel, Cobalt, die meisten Stähle<br><b>paramagnetisch</b> – extrem schwach angezogen: z. B. Aluminium<br><b>diamagnetisch</b> – extrem schwach abgestoßen: z. B. Kupfer, Wasser, Glas</div></div>
<p class="merke">Ein Magnet hat immer zwei Pole. Zerbricht man ihn, hat jedes Stück wieder einen Nord- und einen Südpol. Im Alltag merkt man nur den Ferromagnetismus.</p>`, "physics.mistudia.com/magnet");

// ==================== 17.12.2026 (2): Mathe Strahlensatz, Trigonometrie, Flächen, Körper, Pfadregeln ====================
const strahl = `<svg viewBox="0 0 460 260" width="460" height="260" style="display:block;font-family:Inter,sans-serif">
<line x1="30" y1="230" x2="440" y2="40" stroke="#1a2233" stroke-width="2.5"/><line x1="30" y1="230" x2="440" y2="230" stroke="#1a2233" stroke-width="2.5"/>
<line x1="190" y1="156" x2="190" y2="230" stroke="${A}" stroke-width="4"/><line x1="380" y1="68" x2="380" y2="230" stroke="${C}" stroke-width="4"/>
<g font-size="20" font-weight="800"><text x="14" y="248">Z</text><text x="180" y="146" fill="${A}">A</text><text x="370" y="58" fill="${C}">A′</text><text x="184" y="252" fill="${A}">B</text><text x="372" y="252" fill="${C}">B′</text></g>
<text x="285" y="200" font-size="16" text-anchor="middle" fill="#64748b">AB ∥ A′B′</text></svg>`;
const STR = seite("Strahlensätze – Formeln mit Beispiel", "Zwei Strahlen von Z werden von zwei Parallelen geschnitten", `<div style="display:grid;grid-template-columns:470px 1fr;gap:20px;align-items:center">${strahl}
<div><div class="karte"><h3>1. Strahlensatz (Abschnitte auf den Strahlen)</h3><div class="regel">${f("ZA", "ZA′")} = ${f("ZB", "ZB′")}</div></div>
<div class="karte" style="margin-top:12px"><h3>2. Strahlensatz (mit den Parallelen)</h3><div class="regel">${f("AB", "A′B′")} = ${f("ZB", "ZB′")}</div></div></div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Baumhöhe über den Schatten</h3>${kl("Ein 2 m langer Stab wirft 1,5 m Schatten, der Baum 12 m.")}${zl([[f("h", "2 m"), f("12 m", "1,5 m")]])}${zl([["h", f("2 m · 12 m", "1,5 m")], ["", "<b>16 m</b>"]])}</div>
<div class="karte"><h3>Ähnliche Figuren: Streckfaktor k</h3><div class="f" style="font-size:20px;line-height:1.65">Längen · k<br>Flächen · k<sup>2</sup><br>Volumen · k<sup>3</sup></div>${kl("k = 3: Seite 3-mal, Fläche 9-mal, Volumen 27-mal so groß")}</div></div>
<p class="merke">Beim 2. Strahlensatz müssen die Strecken von Z aus gemessen werden (ZB, ZB′), nicht das Stück BB′ dazwischen.</p>`, "math.mistudia.com/strahlensatz");

const dreieckT = `<svg viewBox="0 0 445 250" width="445" height="250" style="display:block;font-family:Inter,sans-serif">
<polygon points="40,210 400,210 400,40" fill="#f8fafc" stroke="#1a2233" stroke-width="3"/><rect x="382" y="192" width="18" height="18" fill="none" stroke="#1a2233" stroke-width="2"/>
<path d="M90 210 A50 50 0 0 0 85 190" fill="none" stroke="${B}" stroke-width="3"/><text x="98" y="200" font-size="22" font-weight="800" fill="${B}">α</text>
<line x1="40" y1="210" x2="400" y2="210" stroke="${A}" stroke-width="6"/><line x1="400" y1="210" x2="400" y2="40" stroke="${C}" stroke-width="6"/><line x1="40" y1="210" x2="400" y2="40" stroke="#7c3aed" stroke-width="6"/>
<g font-size="18" font-weight="800"><text x="220" y="238" text-anchor="middle" fill="${A}">Ankathete</text><text x="418" y="125" text-anchor="middle" fill="${C}" transform="rotate(90 418 125)">Gegenkathete</text><text x="190" y="112" text-anchor="middle" fill="#7c3aed" transform="rotate(-25 190 112)">Hypotenuse</text></g></svg>`;
const TRI = seite("Trigonometrie – sin, cos, tan (SOH‑CAH‑TOA)", "Im rechtwinkligen Dreieck, Seiten von α aus gesehen", `<div style="display:grid;grid-template-columns:450px 1fr;gap:20px;align-items:center">${dreieckT}
<div class="f" style="font-size:27px;line-height:2.1;font-family:'DejaVu Serif',Georgia,serif;font-weight:700">sin α = ${f(k("Gegenkathete", C), k("Hypotenuse", "#7c3aed"))}<br>cos α = ${f(k("Ankathete", A), k("Hypotenuse", "#7c3aed"))}<br>tan α = ${f(k("Gegenkathete", C), k("Ankathete", A))}</div></div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Seite berechnen", "a = c · sin α", kl("Leiter 5 m, Winkel 70°: Höhe?") + zl([["h", "5 m · sin 70°"], ["", "<b>4,70 m</b>", "≈"]]))}
${karte("Winkel berechnen", "α = tan<sup>−1</sup>(" + f("a", "b") + ")", kl("Gegenkathete 3, Ankathete 4") + zl([["α", "tan<sup>−1</sup>(0,75)"], ["", "<b>36,9°</b>", "≈"]]))}
<div class="karte"><h3>Wichtige Werte</h3><table class="zl" style="font-size:19px"><tr><td class="l">α</td><td>0°</td><td>30°</td><td>45°</td><td>60°</td><td>90°</td></tr><tr><td class="l">sin</td><td>0</td><td>${f("1", "2")}</td><td>${f(w("2"), "2")}</td><td>${f(w("3"), "2")}</td><td>1</td></tr><tr><td class="l">cos</td><td>1</td><td>${f(w("3"), "2")}</td><td>${f(w("2"), "2")}</td><td>${f("1", "2")}</td><td>0</td></tr></table></div>
</div>
<p class="merke">Merkhilfe SOH-CAH-TOA: Sinus = Gegen- durch Hypotenuse, Cosinus = An- durch Hypotenuse, Tangens = Gegen- durch Ankathete. Immer gilt: sin<sup>2</sup> α + cos<sup>2</sup> α = 1.</p>`, "math.mistudia.com/trigonometrie");

const fz = (svg) => `<svg viewBox="0 0 90 60" width="90" height="60" style="float:right;margin-left:8px">${svg}</svg>`;
const FS = 'fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"';
const FLA = seite("Flächen – alle Formeln mit Beispielen", "A = Flächeninhalt · u = Umfang", `<div class="gitter">
${karte("Rechteck " + fz(`<rect x="5" y="10" width="80" height="44" ${FS}/>`), "A = a · b &nbsp; u = 2a + 2b", kl("a = 8 cm, b = 5 cm") + zl([["A", "<b>40 cm<sup>2</sup></b>"]]) + zl([["u", "<b>26 cm</b>"]]))}
${karte("Quadrat " + fz(`<rect x="20" y="5" width="50" height="50" ${FS}/>`), "A = a<sup>2</sup> &nbsp; u = 4a", kl("a = 6 m") + zl([["A", "<b>36 m<sup>2</sup></b>"]]) + zl([["u", "<b>24 m</b>"]]))}
${karte("Dreieck " + fz(`<polygon points="5,55 85,55 30,5" ${FS}/><line x1="30" y1="5" x2="30" y2="55" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>`), "A = " + f("g · h", "2"), kl("g = 10 cm, h = 6 cm") + zl([["A", f("10 cm · 6 cm", "2")], ["", "<b>30 cm<sup>2</sup></b>"]]))}
${karte("Parallelogramm " + fz(`<polygon points="5,55 65,55 85,5 25,5" ${FS}/>`), "A = g · h", kl("g = 7 m, h = 4 m") + zl([["A", "<b>28 m<sup>2</sup></b>"]]))}
${karte("Trapez " + fz(`<polygon points="5,55 85,55 65,8 25,8" ${FS}/>`), "A = " + f("a + c", "2") + " · h", kl("a = 9 cm, c = 5 cm, h = 4 cm") + zl([["A", f("9 cm + 5 cm", "2") + " · 4 cm"], ["", "<b>28 cm<sup>2</sup></b>"]]))}
${karte("Kreis " + fz(`<circle cx="45" cy="30" r="26" ${FS}/><line x1="45" y1="30" x2="71" y2="30" stroke="#dc2626" stroke-width="2"/>`), "A = π · r<sup>2</sup> &nbsp; u = 2π · r", kl("r = 5 cm") + zl([["A", "<b>78,5 cm<sup>2</sup></b>", "≈"]]) + zl([["u", "<b>31,4 cm</b>", "≈"]]))}
${karte("Raute und Drachen " + fz(`<polygon points="45,3 80,30 45,57 10,30" ${FS}/>`), "A = " + f("e · f", "2"), kl("Diagonalen e = 8 cm, f = 6 cm") + zl([["A", "<b>24 cm<sup>2</sup></b>"]]))}
<div class="karte"><h3>Einheiten</h3><div class="f" style="font-size:20px;line-height:1.6">1 m<sup>2</sup> = 100 dm<sup>2</sup> = 10 000 cm<sup>2</sup><br>1 a = 100 m<sup>2</sup> &nbsp; 1 ha = 10 000 m<sup>2</sup><br>1 km<sup>2</sup> = 100 ha</div></div>
</div><p class="merke">Die Höhe h steht immer senkrecht auf der Grundseite g. π ≈ 3,14.</p>`, "math.mistudia.com/flaechen");

const KOE = seite("Körper – Volumen und Oberfläche aller Grundkörper", "V = Volumen · O = Oberfläche · G = Grundfläche · h = Höhe · r = Radius", `<div class="gitter">
${karte("Würfel", "V = a<sup>3</sup> &nbsp; O = 6a<sup>2</sup>", kl("a = 3 cm") + zl([["V", "<b>27 cm<sup>3</sup></b>"]]) + zl([["O", "<b>54 cm<sup>2</sup></b>"]]))}
${karte("Quader", "V = a · b · c<br>O = 2(ab + ac + bc)", kl("a = 5, b = 4, c = 2 (cm)") + zl([["V", "<b>40 cm<sup>3</sup></b>"]]) + zl([["O", "2(20 + 10 + 8) cm<sup>2</sup>"], ["", "<b>76 cm<sup>2</sup></b>"]]))}
${karte("Prisma", "V = G · h", kl("Dreieck als Grundfläche G = 6 cm², h = 10 cm") + zl([["V", "<b>60 cm<sup>3</sup></b>"]]))}
${karte("Zylinder", "V = π r<sup>2</sup> h<br>O = 2π r<sup>2</sup> + 2π r h", kl("r = 2 cm, h = 5 cm") + zl([["V", "π · 4 · 5 cm<sup>3</sup>"], ["", "<b>62,8 cm<sup>3</sup></b>", "≈"]]))}
${karte("Pyramide", "V = " + f("1", "3") + " · G · h", kl("quadratische Grundfläche 6 cm × 6 cm, h = 5 cm") + zl([["V", f("1", "3") + " · 36 cm<sup>2</sup> · 5 cm"], ["", "<b>60 cm<sup>3</sup></b>"]]))}
${karte("Kegel", "V = " + f("1", "3") + " π r<sup>2</sup> h", kl("r = 3 cm, h = 4 cm") + zl([["V", f("1", "3") + " · π · 9 · 4 cm<sup>3</sup>"], ["", "<b>37,7 cm<sup>3</sup></b>", "≈"]]))}
${karte("Kugel", "V = " + f("4", "3") + " π r<sup>3</sup> &nbsp; O = 4π r<sup>2</sup>", kl("r = 3 cm") + zl([["V", "<b>113,1 cm<sup>3</sup></b>", "≈"]]) + zl([["O", "<b>113,1 cm<sup>2</sup></b>", "≈"]]))}
<div class="karte"><h3>Einheiten</h3><div class="f" style="font-size:20px;line-height:1.6">1 dm<sup>3</sup> = 1 Liter = 1000 cm<sup>3</sup><br>1 cm<sup>3</sup> = 1 ml<br>1 m<sup>3</sup> = 1000 Liter</div></div>
</div><p class="merke">Spitze Körper (Pyramide, Kegel) haben ein Drittel des Volumens des passenden Prismas bzw. Zylinders.</p>`, "math.mistudia.com/koerper");

const baum = (() => { const R = "#dc2626", Bl = "#2563eb";
  const kn = (x, y, c, t) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/><text x="${x}" y="${y + 6}" font-size="15" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>`;
  const ka = (x1, y1, x2, y2, t, dy) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-width="2.5"/><text x="${(x1 + x2) / 2 - 6}" y="${(y1 + y2) / 2 + dy}" font-size="17" font-weight="700" text-anchor="end" fill="#1a2233">${t}</text>`;
  return `<svg viewBox="0 0 470 300" width="470" height="300" style="display:block;font-family:Inter,sans-serif">
${ka(30, 150, 170, 70, "3/5", -4)}${ka(30, 150, 170, 230, "2/5", 18)}${ka(170, 70, 320, 30, "2/4", -2)}${ka(170, 70, 320, 110, "2/4", 16)}${ka(170, 230, 320, 190, "3/4", -2)}${ka(170, 230, 320, 270, "1/4", 16)}
<circle cx="30" cy="150" r="7" fill="#1a2233"/>${kn(170, 70, R, "r")}${kn(170, 230, Bl, "b")}${kn(320, 30, R, "r")}${kn(320, 110, Bl, "b")}${kn(320, 190, R, "r")}${kn(320, 270, Bl, "b")}
<g font-size="16" fill="#1a2233"><text x="345" y="35">rr: 6/20</text><text x="345" y="115">rb: 6/20</text><text x="345" y="195">br: 6/20</text><text x="345" y="275">bb: 2/20</text></g></svg>`; })();
const PFA = seite("Pfadregeln im Baumdiagramm – mit Beispiel", "Urne mit 3 roten und 2 blauen Kugeln, zweimal ziehen ohne Zurücklegen", `<div style="display:grid;grid-template-columns:480px 1fr;gap:20px;align-items:center">${baum}
<div><div class="karte"><h3>1. Pfadregel (Produktregel)</h3><div class="f" style="font-size:19px;margin-bottom:4px">Entlang eines Pfades multiplizieren</div>${zl([["P(rr)", f("3", "5") + " · " + f("2", "4")], ["", f("6", "20")], ["", "<b>" + f("3", "10") + "</b>"]])}</div></div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>2. Pfadregel (Summenregel)</h3><div class="f" style="font-size:19px;margin-bottom:4px">Passende Pfade addieren – genau eine rote Kugel:</div>${zl([["P", f("6", "20") + " + " + f("6", "20")], ["", f("12", "20")], ["", "<b>" + f("3", "5") + "</b>"]])}</div>
<div class="karte"><h3>Gegenereignis</h3><div class="f" style="font-size:19px;margin-bottom:4px">mindestens eine blaue Kugel = nicht „rr“:</div>${zl([["P", "1 − " + f("3", "10")], ["", "<b>" + f("7", "10") + "</b>"]])}</div></div>
<p class="merke">Die Wahrscheinlichkeiten an den Ästen eines Knotens ergeben zusammen 1. Ohne Zurücklegen ändern sich die Wahrscheinlichkeiten beim zweiten Zug.</p>`, "math.mistudia.com/wahrscheinlichkeit");

// ==================== 17.12.2026 (3): Physik Atom, Astronomie, Stromkreis, Induktion, Felder ====================
const nk = (A, Z, X) => `<span style="display:inline-flex;flex-direction:column;font-size:.55em;line-height:1;vertical-align:middle;text-align:right;margin-right:1px"><span>${A}</span><span>${Z}</span></span>${X}`;
const atomSvg = (() => { let o = '<svg viewBox="0 0 300 240" width="300" height="240" style="display:block;font-family:Inter,sans-serif">';
  o += '<ellipse cx="150" cy="120" rx="120" ry="100" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>';
  [[140, 112, "#dc2626", "+"], [160, 112, "#64748b", ""], [140, 130, "#64748b", ""], [160, 130, "#dc2626", "+"]].forEach(p => { o += `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${p[2]}"/><text x="${p[0]}" y="${p[1] + 5}" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">${p[3]}</text>`; });
  [[30, 120], [270, 120]].forEach(p => { o += `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${BL}"/><text x="${p[0]}" y="${p[1] + 5}" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">−</text>`; });
  return o + `<g font-size="14" font-weight="700"><text x="150" y="168" text-anchor="middle" fill="#1a2233">Kern</text><text x="150" y="232" text-anchor="middle" fill="${BL}">Hülle: Elektronen</text></g></svg>`; })();
const ATO = seite("Atome und Radioaktivität – Aufbau, Zerfall, Halbwertszeit", "Z = Protonenzahl (Ordnungszahl) · N = Neutronenzahl · A = Massenzahl · T<sub>½</sub> = Halbwertszeit", `<div style="display:grid;grid-template-columns:310px 1fr;gap:16px;align-items:center">
<div class="karte">${atomSvg}<div class="f" style="font-size:17px"><b style="color:#dc2626">Protonen</b> (+) und <b style="color:#64748b">Neutronen</b> im Kern</div></div>
<div><div class="karte"><h3>Schreibweise</h3><div class="regel">${nk("A", "Z", "X")} &nbsp; A = Z + N</div>${kl("Kohlenstoff " + nk("12", "6", "C") + ": 6 Protonen, 6 Neutronen. Isotop " + nk("14", "6", "C") + ": 8 Neutronen.")}</div>
<div class="karte" style="margin-top:12px"><h3>Abschirmung</h3><div class="f" style="font-size:19px;line-height:1.6">α: ein Blatt Papier · β: wenige Millimeter Aluminium · γ: dickes Blei oder Beton</div></div></div></div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Alpha-Zerfall", "A − 4, Z − 2", kl("Der Kern gibt einen Heliumkern ab") + '<div class="f" style="font-size:22px">' + nk("238", "92", "U") + " → " + nk("234", "90", "Th") + " + " + nk("4", "2", "He") + "</div>")}
${karte("Beta-Zerfall (β⁻)", "A gleich, Z + 1", kl("Ein Neutron wird zum Proton, ein Elektron fliegt weg") + '<div class="f" style="font-size:22px">' + nk("14", "6", "C") + " → " + nk("14", "7", "N") + " + e<sup>−</sup></div>")}
${karte("Gamma-Strahlung", "A und Z gleich", kl("Der Kern gibt nur Energie ab (elektromagnetische Welle)"))}
</div>
<div class="karte" style="margin-top:14px"><h3>Halbwertszeit: nach jeder T<sub>½</sub> ist noch die Hälfte da</h3><div class="regel">N(t) = N<sub>0</sub> · (${f("1", "2")})<sup>t / T½</sup></div>${kl("800 Kerne, T<sub>½</sub> = 5 Tage, nach 15 Tagen:")}${zl([["N", "800 · (" + f("1", "2") + ")<sup>3</sup>"], ["", "<b>100</b>"]])}</div>
<p class="merke">Welcher einzelne Kern zerfällt, ist Zufall – die Halbwertszeit gilt für sehr viele Kerne. C-14 hat T<sub>½</sub> ≈ 5730 Jahre (Altersbestimmung).</p>`, "physics.mistudia.com/atom");

const kepler = `<svg viewBox="0 0 380 240" width="380" height="240" style="display:block;font-family:Inter,sans-serif">
<ellipse cx="190" cy="120" rx="170" ry="100" fill="none" stroke="#475569" stroke-width="2.5"/>
<path d="M327 120 L360 120 A170 100 0 0 0 295.7 41.7 Z" fill="#fde68a" stroke="${OR}" stroke-width="1.5"/>
<path d="M327 120 L20.0 120.0 A170 100 0 0 1 22.2 104.1 Z" fill="#fde68a" stroke="${OR}" stroke-width="1.5"/>
<circle cx="327" cy="120" r="14" fill="#f59e0b"/><circle cx="295.7" cy="41.7" r="8" fill="${BL}"/>
<g font-size="14" font-weight="700" fill="#1a2233"><text x="327" y="150" text-anchor="middle">Sonne</text><text x="215" y="14">schnell (nah)</text><text x="18" y="232">langsam (fern)</text></g></svg>`;
const AST = seite("Astronomie – Kepler, Lichtjahr, Gravitation, Hubble", "T = Umlaufzeit · a = große Halbachse · c = Lichtgeschwindigkeit · G = Gravitationskonstante", `<div style="display:grid;grid-template-columns:390px 1fr;gap:16px;align-items:center">
<div class="karte">${kepler}</div>
<div><div class="karte"><h3>1. Keplersches Gesetz</h3><div class="f" style="font-size:19px">Planeten laufen auf Ellipsen, die Sonne steht in einem Brennpunkt.</div></div>
<div class="karte" style="margin-top:10px"><h3>2. Keplersches Gesetz (Flächensatz)</h3><div class="f" style="font-size:19px">In gleichen Zeiten überstreicht der Fahrstrahl gleich große Flächen – nah an der Sonne ist der Planet schneller.</div></div></div></div>
<div class="zwei" style="margin-top:14px">
${karte("3. Keplersches Gesetz", f("T<sup>2</sup>", "a<sup>3</sup>") + " = konstant", kl("Mars: a = 1,52 AE (Erde: 1 AE, 1 Jahr)") + zl([["T", w("1,52<sup>3</sup>") + " Jahre"], ["", "<b>1,87 Jahre</b>", "≈"]]))}
${karte("Gravitationsgesetz", "F = G · " + f("m<sub>1</sub> · m<sub>2</sub>", "r<sup>2</sup>"), kl("G = 6,67 · 10<sup>−11</sup> N m²/kg². Doppelter Abstand → ein Viertel der Kraft."))}
${karte("Lichtlaufzeit", "t = " + f("s", "c"), kl("Sonne → Erde: 150 Millionen km") + zl([["t", f("1,5 · 10<sup>8</sup> km", "300 000 km/s")], ["", "<b>500 s</b>"], ["", "8,3 min", "≈"]]))}
${karte("Hubble-Gesetz", "v = H<sub>0</sub> · d", kl("H<sub>0</sub> ≈ 70 km/s pro Mpc, Galaxie in 100 Mpc") + zl([["v", "70 · 100 km/s"], ["", "<b>7000 km/s</b>"]]))}
</div>
<p class="merke">1 Lichtjahr ist eine Strecke, keine Zeit: der Weg des Lichts in einem Jahr ≈ 9,46 · 10<sup>12</sup> km. Je weiter eine Galaxie weg ist, desto schneller entfernt sie sich – das Universum dehnt sich aus (Urknall).</p>`, "physics.mistudia.com/astronomie");

const schalt = (par) => { const L = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#fef9c3" stroke="#1a2233" stroke-width="2.5"/><path d="M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x + 10} ${y - 10} L${x - 10} ${y + 10}" stroke="#1a2233" stroke-width="2"/>`;
  let o = '<svg viewBox="0 0 300 190" width="300" height="190" style="display:block;font-family:Inter,sans-serif"><g stroke="#1a2233" stroke-width="2.5" fill="none">';
  o += '<path d="M40 40 H260 V160 H160 M140 160 H40 V40"/>';
  if(par) o += '<path d="M80 40 V100 H220 V40"/>';
  o += '</g><line x1="140" y1="146" x2="140" y2="174" stroke="#1a2233" stroke-width="3"/><line x1="160" y1="152" x2="160" y2="168" stroke="#1a2233" stroke-width="6"/>';
  o += par ? L(150, 40) + L(150, 100) : L(110, 40) + L(190, 40);
  return o + '<text x="150" y="186" font-size="13" text-anchor="middle" fill="#475569">Batterie</text></svg>'; };
const STK = seite("Stromkreise – Reihen- und Parallelschaltung", "U = Spannung (V) · I = Stromstärke (A) · Ein Strom fließt nur im geschlossenen Stromkreis", `<div class="zwei">
<div class="karte"><h3>Reihenschaltung</h3>${schalt(false)}<div class="f" style="font-size:19px;line-height:1.6">Stromstärke überall gleich: I = I<sub>1</sub> = I<sub>2</sub><br>Spannung teilt sich: U = U<sub>1</sub> + U<sub>2</sub><br>Eine Lampe kaputt → alle aus</div></div>
<div class="karte"><h3>Parallelschaltung</h3>${schalt(true)}<div class="f" style="font-size:19px;line-height:1.6">Spannung überall gleich: U = U<sub>1</sub> = U<sub>2</sub><br>Strom teilt sich: I = I<sub>1</sub> + I<sub>2</sub><br>Jede Lampe brennt für sich (wie im Haus)</div></div></div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Beispiel Reihe", "U = U<sub>1</sub> + U<sub>2</sub>", kl("9 V Batterie, zwei gleiche Lampen") + zl([["U<sub>1</sub>", f("9 V", "2")], ["", "<b>4,5 V</b>"]]))}
${karte("Beispiel Parallel", "I = I<sub>1</sub> + I<sub>2</sub>", kl("Lampen mit 0,2 A und 0,3 A") + zl([["I", "0,2 A + 0,3 A"], ["", "<b>0,5 A</b>"]]))}
<div class="karte"><h3>Kurzschluss</h3><div class="f" style="font-size:19px;line-height:1.55">Strom fließt ohne Verbraucher direkt zurück → sehr große Stromstärke, Kabel werden heiß. Die Sicherung schaltet ab.</div></div>
</div>
<div class="karte" style="margin-top:14px"><h3>Vergleich mit dem Wasserkreislauf</h3><div class="f" style="font-size:20px;line-height:1.6">Batterie = Pumpe · Spannung = Druckunterschied · Stromstärke = Wasser pro Sekunde · Widerstand = enges Rohr · Schalter = Ventil</div></div>
<p class="merke">Strommesser (A) wird in Reihe geschaltet, Spannungsmesser (V) parallel zum Bauteil. Die Lampe leuchtet nur, wenn der Kreis geschlossen ist.</p>`, "physics.mistudia.com/stromkreis");

const IND = seite("Induktion und Lorentzkraft – Formeln mit Beispielen", "B = magnetische Flussdichte (T) · q = Ladung · v = Geschwindigkeit · N = Windungszahl · Φ = B · A = magnetischer Fluss", `<div class="zwei">
${karte("Lorentzkraft auf Ladungen", "F = q · v · B", kl("Elektron, v = 10<sup>6</sup> m/s, B = 0,01 T") + zl([["F", "1,6 · 10<sup>−19</sup> C · 10<sup>6</sup> m/s · 0,01 T"], ["", "<b>1,6 · 10<sup>−15</sup> N</b>"]]))}
${karte("Kraft auf einen Leiter", "F = B · I · l", kl("B = 0,5 T, I = 2 A, l = 0,1 m") + zl([["F", "0,5 T · 2 A · 0,1 m"], ["", "<b>0,1 N</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Elektron auf der Kreisbahn", "r = " + f("m · v", "q · B"), kl("v = 10<sup>7</sup> m/s, B = 1 mT") + zl([["r", f("9,11 · 10<sup>−31</sup> · 10<sup>7</sup>", "1,6 · 10<sup>−19</sup> · 10<sup>−3</sup>") + " m"], ["", "<b>5,7 cm</b>", "≈"]]))}
${karte("Schwingkreis (Thomson)", "T = 2π · " + w("L · C"), kl("L = 0,1 H, C = 10 µF") + zl([["T", "2π · " + w("0,1 H · 10<sup>−5</sup> F")], ["", "<b>6,3 ms</b>", "≈"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Induktionsspannung", "U<sub>ind</sub> = −N · " + f("ΔΦ", "Δt"), kl("N = 100, A = 0,01 m², B ändert sich in 0,5 s um 0,2 T") + zl([["U<sub>ind</sub>", "100 · " + f("0,2 T · 0,01 m<sup>2</sup>", "0,5 s")], ["", "<b>0,4 V</b>"]]) + kl("(Betrag; das Minus ist die Lenzsche Regel)"))}
<div class="karte"><h3>Drei-Finger-Regel (rechte Hand, technische Stromrichtung)</h3><div class="f" style="font-size:20px;line-height:1.6">Daumen = Ursache (Strom I) · Zeigefinger = Vermittlung (Magnetfeld B) · Mittelfinger = Wirkung (Kraft F). Für Elektronen nimmt man die linke Hand.</div></div>
</div>
<p class="merke">Lenzsche Regel: Der Induktionsstrom ist so gerichtet, dass er seiner Ursache entgegenwirkt. Induktion entsteht nur, wenn sich der magnetische Fluss ändert.</p>`, "physics.mistudia.com/induktion");

const feldSvg = (() => { let o = '<svg viewBox="0 0 560 190" width="560" height="190" style="display:block;font-family:Inter,sans-serif"><defs><marker id="fp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#475569"/></marker></defs>';
  o += '<rect x="20" y="20" width="10" height="150" fill="#dc2626"/><rect x="230" y="20" width="10" height="150" fill="#2563eb"/><text x="25" y="16" font-size="18" font-weight="800" text-anchor="middle" fill="#dc2626">+</text><text x="235" y="16" font-size="18" font-weight="800" text-anchor="middle" fill="#2563eb">−</text>';
  for(let y = 35; y <= 155; y += 30) o += `<line x1="34" y1="${y}" x2="224" y2="${y}" stroke="#475569" stroke-width="2" marker-end="url(#fp)"/>`;
  o += '<text x="130" y="186" font-size="14" text-anchor="middle" fill="#475569">homogenes Feld</text>';
  o += '<circle cx="420" cy="95" r="18" fill="#dc2626"/><text x="420" y="102" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">+</text>';
  for(let k = 0; k < 12; k++){ const a = k * Math.PI / 6, x1 = 420 + 24 * Math.cos(a), y1 = 95 + 24 * Math.sin(a), x2 = 420 + 80 * Math.cos(a), y2 = 95 + 80 * Math.sin(a); o += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#475569" stroke-width="2" marker-end="url(#fp)"/>`; }
  return o + '<text x="420" y="186" font-size="14" text-anchor="middle" fill="#475569">radiales Feld</text></svg>'; })();
const FEL = seite("Elektrische Felder – Kondensator, Feldstärke, Coulomb", "E = Feldstärke (V/m = N/C) · q, Q = Ladung (C) · U = Spannung · d = Plattenabstand · C = Kapazität (F)", `<div class="karte"><h3>Feldlinien: von + nach −</h3>${feldSvg}</div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Feldstärke", "E = " + f("F", "q"), kl("F = 0,02 N auf q = 4 µC") + zl([["E", f("0,02 N", "4 · 10<sup>−6</sup> C")], ["", "<b>5000 N/C</b>"]]))}
${karte("Plattenkondensator", "E = " + f("U", "d"), kl("U = 100 V, d = 2 cm") + zl([["E", f("100 V", "0,02 m")], ["", "<b>5000 V/m</b>"]]))}
${karte("Kapazität", "C = " + f("Q", "U") + " = ε<sub>0</sub> · " + f("A", "d"), kl("A = 0,01 m², d = 1 mm") + zl([["C", "8,85 · 10<sup>−12</sup> · " + f("0,01", "0,001") + " F"], ["", "<b>88,5 pF</b>", "≈"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Coulomb-Gesetz", "F = " + f("1", "4π ε<sub>0</sub>") + " · " + f("q<sub>1</sub> · q<sub>2</sub>", "r<sup>2</sup>"), kl("1 µC und 2 µC im Abstand 10 cm, 1/(4πε<sub>0</sub>) ≈ 8,99 · 10<sup>9</sup> N m²/C²") + zl([["F", "8,99 · 10<sup>9</sup> · " + f("2 · 10<sup>−12</sup>", "0,01") + " N"], ["", "<b>1,8 N</b>", "≈"]]))}
${karte("Energie im Kondensator", "W = " + f("1", "2") + " · C · U<sup>2</sup>", kl("C = 100 µF, U = 10 V") + zl([["W", f("1", "2") + " · 10<sup>−4</sup> F · (10 V)<sup>2</sup>"], ["", "<b>5 mJ</b>"]]))}
</div>
<p class="merke">Gleiche Ladungen stoßen sich ab, ungleiche ziehen sich an. Im Plattenkondensator ist das Feld überall gleich stark (homogen), um eine Punktladung nimmt es mit 1/r² ab.</p>`, "physics.mistudia.com/felder");

// ==================== 17.12.2026 (4): Physik Kernenergie, Schwingungen, Quanten, Relativität, Teilchen, Magnetfeld, Haushalt ====================
const KER = seite("Kernenergie – Massendefekt, Spaltung, Fusion, E = mc²", "Δm = Massendefekt · E<sub>B</sub> = Bindungsenergie · c = 3 · 10<sup>8</sup> m/s · 1 u entspricht 931,5 MeV", `<div class="zwei" style="grid-template-columns:0.75fr 1.25fr">
${karte("Masse und Energie", "E = m · c<sup>2</sup>", kl("1 g Masse vollständig umgewandelt") + zl([["E", "0,001 kg · (3 · 10<sup>8</sup> m/s)<sup>2</sup>"], ["", "<b>9 · 10<sup>13</sup> J</b>"]]))}
${karte("Massendefekt und Bindungsenergie", "Δm = Z · m<sub>p</sub> + N · m<sub>n</sub> − m<sub>Kern</sub>", kl("Helium-4: 2 Protonen, 2 Neutronen, m<sub>Kern</sub> = 4,001506 u") + zl([["Δm", "4,031882 u − 4,001506 u"], ["", "0,030376 u"]]) + zl([["E<sub>B</sub>", "0,030376 · 931,5 MeV"], ["", "<b>28,3 MeV</b>", "≈"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Kernspaltung (Kernkraftwerk)</h3><div class="f" style="font-size:22px">n + ${nk("235", "92", "U")} → ${nk("141", "56", "Ba")} + ${nk("92", "36", "Kr")} + 3 n</div>${kl("Etwa 200 MeV pro Spaltung. Summe von A und von Z bleibt gleich: 236 = 141 + 92 + 3, 92 = 56 + 36.")}</div>
<div class="karte"><h3>Kernfusion (Sonne, Fusionsreaktor)</h3><div class="f" style="font-size:22px">${nk("2", "1", "H")} + ${nk("3", "1", "H")} → ${nk("4", "2", "He")} + n</div>${kl("Deuterium + Tritium: 17,6 MeV pro Fusion. In der Sonne werden aus vier Wasserstoffkernen ein Heliumkern.")}</div></div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Kettenreaktion</h3><div class="f" style="font-size:20px;line-height:1.6">Jede Spaltung löst im Mittel k neue aus.<br>k &lt; 1: erlischt · k = 1: gleichmäßig (Reaktor) · k &gt; 1: wächst lawinenartig</div></div>
<div class="karte"><h3>Warum wird Energie frei?</h3><div class="f" style="font-size:19px;line-height:1.55">Eisen und Nickel haben die größte Bindungsenergie pro Nukleon. Spaltet man schwere Kerne oder verschmilzt man leichte, entstehen fester gebundene Kerne – die Masse wird kleiner, die Differenz wird als Energie frei.</div></div></div>
<p class="merke">Steuerstäbe schlucken Neutronen und halten k bei 1. Die Bindungsenergie wurde frei, als sich der Kern bildete – genau so viel braucht man, um ihn wieder zu zerlegen.</p>`, "physics.mistudia.com/kernenergie");

const sinusT = (() => { let d = ""; for(let x = 0; x <= 460; x += 4) d += (x ? "L" : "M") + (40 + x) + " " + (90 - 55 * Math.sin(x / 230 * 2 * Math.PI)).toFixed(1);
  return `<svg viewBox="0 0 540 190" width="540" height="190" style="display:block;font-family:Inter,sans-serif"><line x1="40" y1="90" x2="520" y2="90" stroke="#1a2233" stroke-width="2"/><line x1="40" y1="20" x2="40" y2="165" stroke="#1a2233" stroke-width="2"/>
<text x="523" y="95" font-size="15">t</text><text x="34" y="18" font-size="15" text-anchor="end">y</text><path d="${d}" fill="none" stroke="${VI}" stroke-width="3.5"/>
<line x1="98" y1="178" x2="328" y2="178" stroke="${OR}" stroke-width="2.5"/><line x1="98" y1="170" x2="98" y2="186" stroke="${OR}" stroke-width="2.5"/><line x1="328" y1="170" x2="328" y2="186" stroke="${OR}" stroke-width="2.5"/><text x="213" y="172" font-size="16" font-weight="800" text-anchor="middle" fill="${OR}">T</text>
<line x1="20" y1="35" x2="20" y2="90" stroke="${TE}" stroke-width="2.5"/><text x="14" y="68" font-size="16" font-weight="800" text-anchor="end" fill="${TE}">ŷ</text></svg>`; })();
const SWG = seite("Schwingungen – Fadenpendel, Federpendel, Resonanz", "T = Periodendauer (s) · f = Frequenz (Hz) · ŷ = Amplitude · l = Fadenlänge · D = Federkonstante", `<div class="karte"><h3>Harmonische Schwingung: Auslenkung y über der Zeit t</h3>${sinusT}${kl("Eine Periodendauer T ist eine ganze Schwingung (hin und zurück). f = 1 : T")}</div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Fadenpendel", "T = 2π · " + w(f("l", "g")), kl("l = 1 m, Erde (g = 9,81 m/s²)") + zl([["T", "2π · " + w(f("1 m", "9,81 m/s<sup>2</sup>"))], ["", "<b>2,0 s</b>", "≈"]]))}
${karte("Federpendel", "T = 2π · " + w(f("m", "D")), kl("m = 0,5 kg, D = 50 N/m") + zl([["T", "2π · " + w("0,01 s<sup>2</sup>")], ["", "<b>0,63 s</b>", "≈"]]))}
${karte("Eigenfrequenz", "f<sub>0</sub> = " + f("1", "T"), kl("Federpendel von links") + zl([["f<sub>0</sub>", f("1", "0,63 s")], ["", "<b>1,6 Hz</b>", "≈"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Was zählt – und was nicht?</h3><div class="f" style="font-size:19px;line-height:1.6">Fadenpendel: nur Länge l und Ortsfaktor g – nicht die Masse, und bei kleinen Ausschlägen nicht die Auslenkung.<br>Federpendel: Masse m und Federkonstante D.</div></div>
<div class="karte"><h3>Resonanz</h3><div class="f" style="font-size:19px;line-height:1.6">Regt man einen Schwinger im Takt seiner Eigenfrequenz an, wird der Ausschlag immer größer – nützlich (Schaukel, Instrumente) oder gefährlich (Brücken, Maschinen).</div></div></div>
<p class="merke">Auf dem Mond (g = 1,62 m/s²) schwingt dasselbe Fadenpendel langsamer: T wird etwa 2,5-mal so groß.</p>`, "physics.mistudia.com/schwingung");

const QUA = seite("Quantenphysik – Photonen, Photoeffekt, de Broglie", "h = 6,63 · 10<sup>−34</sup> J · s · f = Frequenz · λ = Wellenlänge · W = Austrittsarbeit · 1 eV = 1,602 · 10<sup>−19</sup> J", `<div class="zwei" style="grid-template-columns:1fr 1.3fr 0.9fr">
${karte("Energie eines Photons", "E = h · f = " + f("h · c", "λ"), kl("grünes Licht, λ = 500 nm; praktisch: E in eV ≈ 1240 : λ in nm") + zl([["E", f("1240", "500") + " eV"], ["", "<b>2,48 eV</b>", "≈"]]))}
${karte("Photoeffekt (Einstein)", "E<sub>kin,max</sub> = h · f − W", kl("λ = 400 nm (3,10 eV), W = 2,3 eV") + zl([["E<sub>kin</sub>", "3,10 eV − 2,3 eV"], ["", "<b>0,8 eV</b>"]]))}
${karte("Grenzwellenlänge", "λ<sub>G</sub> = " + f("h · c", "W"), kl("W = 2,3 eV") + zl([["λ<sub>G</sub>", f("1240", "2,3") + " nm"], ["", "<b>540 nm</b>", "≈"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("De-Broglie-Wellenlänge", "λ = " + f("h", "m · v"), kl("Elektron, v = 10<sup>6</sup> m/s") + zl([["λ", f("6,63 · 10<sup>−34</sup> J s", "9,11 · 10<sup>−31</sup> kg · 10<sup>6</sup> m/s")], ["", "<b>0,73 nm</b>", "≈"]]))}
<div class="karte"><h3>Helligkeit oder Farbe?</h3><div class="f" style="font-size:19px;line-height:1.6">Mehr Helligkeit = mehr Photonen = mehr Elektronen, aber nicht schnellere.<br>Kürzere Wellenlänge = mehr Energie pro Photon = schnellere Elektronen.<br>Ist h · f kleiner als W, tritt kein einziges Elektron aus – egal wie hell.</div></div></div>
<p class="merke">Welle-Teilchen-Dualismus: Licht und Elektronen zeigen je nach Versuch Wellen- (Interferenz, Beugung) oder Teilcheneigenschaften (Photoeffekt).</p>`, "physics.mistudia.com/quanten");

const REL = seite("Spezielle Relativitätstheorie – Zeitdilatation, Längenkontraktion, E = mc²", "c = 3,00 · 10<sup>8</sup> m/s · v = Geschwindigkeit · γ = Lorentz-Faktor · Δt<sub>0</sub> = Eigenzeit · L<sub>0</sub> = Ruhelänge", `<div class="zwei">
${karte("Lorentz-Faktor", "γ = " + f("1", w("1 − " + f("v<sup>2</sup>", "c<sup>2</sup>"))), kl("v = 0,8 c") + zl([["γ", f("1", w("1 − 0,64"))], ["", f("1", "0,6")], ["", "<b>1,67</b>", "≈"]]))}
${karte("Zeitdilatation", "Δt = γ · Δt<sub>0</sub>", kl("Im Raumschiff (v = 0,8 c) vergehen 3 s, auf der Erde:") + zl([["Δt", "1,67 · 3 s"], ["", "<b>5 s</b>"]]) + kl("Die bewegte Uhr geht für uns langsamer."))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Längenkontraktion", "L = " + f("L<sub>0</sub>", "γ"), kl("Raumschiff in Ruhe 100 m, v = 0,8 c") + zl([["L", f("100 m", "1,67")], ["", "<b>60 m</b>"]]))}
${karte("Ruheenergie", "E<sub>0</sub> = m · c<sup>2</sup>", kl("1 g Masse") + zl([["E<sub>0</sub>", "0,001 kg · (3 · 10<sup>8</sup> m/s)<sup>2</sup>"], ["", "<b>9 · 10<sup>13</sup> J</b>"]]))}
</div>
<div class="karte" style="margin-top:14px"><h3>Myonen erreichen den Boden</h3><div class="f" style="font-size:19px;line-height:1.6">Lebensdauer τ = 2,2 µs: ohne Relativität käme ein Myon nur etwa 660 m weit. Mit v = 0,995 c ist γ ≈ 10 – es lebt für uns 10-mal länger und schafft rund 6,6 km. Aus Sicht des Myons ist die Lufthülle 10-mal dünner.</div></div>
<p class="merke">Grundpostulate (Einstein 1905): Die Lichtgeschwindigkeit ist in jedem Bezugssystem gleich, und die Naturgesetze gelten in allen gleichförmig bewegten Systemen gleich. Bei Alltagsgeschwindigkeiten ist γ fast genau 1.</p>`, "physics.mistudia.com/relativ");

const qk = (s, q, c) => `<td style="text-align:center;padding:6px 10px;background:${c};border-radius:8px;font-weight:800;font-size:22px">${s}<div style="font-size:14px;font-weight:600">${q}</div></td>`;
const TEI = seite("Teilchenphysik – Quarks, Leptonen, Erhaltungssätze", "Q = Ladung (in e) · B = Baryonenzahl · L = Leptonenzahl · E<sub>0</sub> = m · c<sup>2</sup>", `<div class="zwei" style="grid-template-columns:1.15fr 1fr">
<div class="karte"><h3>Materieteilchen in drei Generationen</h3><table style="border-collapse:separate;border-spacing:6px;font-family:Inter,sans-serif">
<tr><td class="f" style="font-size:16px">Quarks</td>${qk("u", "+2/3", "#fde7c4")}${qk("c", "+2/3", "#fde7c4")}${qk("t", "+2/3", "#fde7c4")}</tr>
<tr><td></td>${qk("d", "−1/3", "#fde7c4")}${qk("s", "−1/3", "#fde7c4")}${qk("b", "−1/3", "#fde7c4")}</tr>
<tr><td class="f" style="font-size:16px">Leptonen</td>${qk("e", "−1", "#dbeafe")}${qk("μ", "−1", "#dbeafe")}${qk("τ", "−1", "#dbeafe")}</tr>
<tr><td></td>${qk("ν<sub>e</sub>", "0", "#dbeafe")}${qk("ν<sub>μ</sub>", "0", "#dbeafe")}${qk("ν<sub>τ</sub>", "0", "#dbeafe")}</tr></table></div>
<div class="karte"><h3>Austauschteilchen</h3><div class="f" style="font-size:19px;line-height:1.7">Photon γ – elektromagnetische Kraft<br>Gluon g – starke Kraft<br>W<sup>±</sup>, Z<sup>0</sup> – schwache Kraft<br>Higgs-Boson – gehört zum Higgs-Feld, das den Elementarteilchen Masse gibt</div></div></div>
<div class="zwei" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">
${karte("Proton", "uud", zl([["Q", "+" + f("2", "3") + " + " + f("2", "3") + " − " + f("1", "3")], ["", "<b>+1</b>"]]))}
${karte("Neutron", "udd", zl([["Q", "+" + f("2", "3") + " − " + f("1", "3") + " − " + f("1", "3")], ["", "<b>0</b>"]]))}
${karte("Paarerzeugung", "E ≥ 2 · m · c<sup>2</sup>", kl("Elektron und Positron: 2 · 0,511 MeV") + zl([["E", "<b>1,022 MeV</b>", "≥"]]))}
</div>
<div class="karte" style="margin-top:14px"><h3>Erhaltungssätze am β⁻-Zerfall: n → p + e<sup>−</sup> + ν̄<sub>e</sub></h3><div class="f" style="font-size:20px;line-height:1.6">Ladung Q: 0 = 1 − 1 + 0 &nbsp;·&nbsp; Baryonenzahl B: 1 = 1 + 0 + 0 &nbsp;·&nbsp; Leptonenzahl L: 0 = 0 + 1 − 1</div></div>
<p class="merke">Baryonen bestehen aus drei Quarks, Mesonen aus Quark und Antiquark. Freie einzelne Quarks gibt es nicht. Der größte Teil der Masse von Proton und Neutron stammt aus der Bindungsenergie der Quarks.</p>`, "physics.mistudia.com/teilchen");

const MFE = seite("Magnetfelder – Leiter, Spule, Lorentzkraft", "B = magnetische Flussdichte in Tesla (T) · μ<sub>0</sub> = 1,257 · 10<sup>−6</sup> T · m/A · I = Stromstärke · r = Abstand", `<div class="zwei" style="grid-template-columns:1fr 1fr 1fr">
${karte("Gerader Leiter", "B = " + f("μ<sub>0</sub> · I", "2π · r"), kl("I = 10 A, r = 2 cm") + zl([["B", f("1,257 · 10<sup>−6</sup> · 10", "2π · 0,02") + " T"], ["", "<b>100 µT</b>", "≈"]]))}
${karte("Lange Spule (innen)", "B = " + f("μ<sub>0</sub> · N · I", "l"), kl("N = 500, I = 2 A, l = 25 cm") + zl([["B", f("1,257 · 10<sup>−6</sup> · 500 · 2", "0,25") + " T"], ["", "<b>5,0 mT</b>", "≈"]]))}
${karte("Kraft auf einen Leiter", "F = I · l · B", kl("I = 3 A, l = 5 cm, B = 0,2 T") + zl([["F", "3 A · 0,05 m · 0,2 T"], ["", "<b>30 mN</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
<div class="karte"><h3>Handregeln</h3><div class="f" style="font-size:19px;line-height:1.6"><b>Rechte-Faust-Regel:</b> Daumen in Stromrichtung (technisch, + → −), die gekrümmten Finger zeigen die Feldlinien.<br><b>Drei-Finger-Regel (UVW):</b> Daumen = Ursache (I bzw. v), Zeigefinger = Vermittlung (B), Mittelfinger = Wirkung (F). Rechte Hand für positive Ladungen, linke für Elektronen.</div></div>
<div class="karte"><h3>Drei Felder im Vergleich</h3><div class="f" style="font-size:19px;line-height:1.6">Gravitation: wirkt auf Massen, nur Anziehung<br>Elektrisches Feld: wirkt auf jede Ladung<br>Magnetfeld: wirkt nur auf bewegte Ladungen, Ströme und Magnete<br>Doppelter Abstand: Punktmasse und Punktladung → ¼, gerader Leiter → ½</div></div></div>
<p class="merke">Ist der Strom parallel zu den Feldlinien, wirkt keine Kraft; am größten ist sie bei senkrechtem Strom. Das Erdmagnetfeld hat etwa 50 µT.</p>`, "physics.mistudia.com/magnetfeld");

const HAU = seite("Strom im Haushalt – Leistung, Energie, Kosten", "P = Leistung (W) · U = 230 V · I = Stromstärke (A) · E = Energie (kWh) · t = Zeit", `<div class="zwei" style="grid-template-columns:0.9fr 0.85fr 1.35fr">
${karte("Stromstärke eines Geräts", "I = " + f("P", "U"), kl("Wasserkocher 2000 W") + zl([["I", f("2000 W", "230 V")], ["", "<b>8,7 A</b>", "≈"]]))}
${karte("Energie", "E = P · t", kl("2 kW, 6 Minuten (0,1 h)") + zl([["E", "2 kW · 0,1 h"], ["", "<b>0,2 kWh</b>"]]))}
${karte("Kosten", "Kosten = E · Preis", kl("Beispielpreis 0,35 €/kWh") + zl([["", "0,2 kWh · 0,35 €/kWh"], ["", "<b>0,07 €</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Wann springt die Sicherung?", "P<sub>max</sub> = U · I<sub>max</sub>", kl("Sicherung 16 A") + zl([["P<sub>max</sub>", "230 V · 16 A"], ["", "<b>3680 W</b>"]]) + kl("Wasserkocher (2000 W) + Föhn (2000 W) gleichzeitig: zu viel!"))}
${karte("Standby übers Jahr", "E = P · t", kl("10 W rund um die Uhr, 365 Tage = 8760 h") + zl([["E", "0,01 kW · 8760 h"], ["", "<b>87,6 kWh</b>"]]) + kl("bei 0,35 €/kWh: etwa 31 € im Jahr"))}
</div>
<div class="karte" style="margin-top:14px"><h3>Glühlampe gegen LED</h3><div class="f" style="font-size:19px;line-height:1.6">60 W gegen 8 W, je 3 Stunden am Tag: Ersparnis 52 W · 3 h · 365 ≈ 57 kWh im Jahr – bei 0,35 €/kWh rund 20 €.</div></div>
<p class="merke">1 kWh = 1000 W · 1 h = 3,6 MJ. Der Strompreis ist hier nur ein Beispiel – auf der eigenen Rechnung steht der echte Preis. Die Steckdose (230 V) ist lebensgefährlich.</p>`, "physics.mistudia.com/haushalt");


// 17.12.2026: Fliegen – Auftrieb an Flügel und Foil (physics.mistudia.com/fliegen)
const flSvg = `<svg viewBox="0 0 420 205" width="100%" style="max-width:440px;display:block;margin:4px auto"><defs><marker id="fp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
<g fill="none" stroke="#94a3b8" stroke-width="2"><path d="M10 52 C120 40 230 38 300 70 S400 110 415 116"/><path d="M10 80 C110 64 220 62 300 92 S400 128 415 134"/><path d="M10 146 C150 146 260 146 320 154 S400 168 415 174"/><path d="M10 170 C150 170 260 170 320 176 S400 186 415 190"/></g>
<path d="M90 118 C110 92 200 84 300 116 C210 112 120 124 90 118z" fill="#334155"/>
<line x1="250" y1="102" x2="250" y2="44" stroke="#15803d" stroke-width="5" marker-end="url(#fp)"/><text x="260" y="62" font-size="18" font-weight="700" fill="#15803d">F<tspan font-size="13" dy="4">A</tspan></text>
<text x="10" y="22" font-size="15" font-weight="700" fill="#1d4ed8">− schneller, kleinerer Druck</text><text x="20" y="196" font-size="15" font-weight="700" fill="#b91c1c">+ langsamer, größerer Druck</text>
<text x="330" y="196" font-size="14" fill="#334155">↘ Abwind</text></svg>`;
const FLG = seite("Fliegen – Auftrieb an Flügel und Foil", "F<sub>A</sub> = Auftriebskraft · ρ = Dichte · v = Geschwindigkeit · A = Flügelfläche · c<sub>A</sub> = Auftriebsbeiwert · F<sub>G</sub> = m · g", `<div class="zwei">
<div class="karte"><h3>Wie entsteht Auftrieb?</h3>${flSvg}${kl("Der Flügel lenkt die Strömung nach unten ab – die Luft drückt ihn nach oben. Oben ist der Druck kleiner, unten größer.")}</div>
${karte("Auftriebskraft", "F<sub>A</sub> = ½ · ρ · v<sup>2</sup> · A · c<sub>A</sub>", kl("Segelflugzeug: ρ = 1,2 kg/m³, v = 25 m/s, A = 15 m², c<sub>A</sub> = 1,0") + zl([["F<sub>A</sub>", "½ · 1,2 kg/m³ · (25 m/s)<sup>2</sup> · 15 m² · 1,0"], ["", "<b>5625 N</b>"]]))}
</div>
<div class="zwei" style="margin-top:14px">
${karte("Abheben, wenn F<sub>A</sub> ≥ F<sub>G</sub>", "v = " + w(f("2 · m · g", "ρ · A · c<sub>A</sub>")), kl("Foilboard: m = 80 kg, A = 1200 cm² = 0,12 m², c<sub>A</sub> = 0,8, Wasser ρ = 1000 kg/m³") + zl([["v", w(f("2 · 80 kg · 9,81 m/s²", "1000 kg/m³ · 0,12 m² · 0,8"))], ["", "<b>4,0 m/s ≈ 15 km/h</b>", "≈"]]))}
<div class="karte"><h3>Anstellwinkel und Strömungsabriss</h3><div class="f" style="font-size:19px;line-height:1.6">Bis etwa 15° wächst c<sub>A</sub> mit dem Anstellwinkel α (gewölbter Flügel: grob 0,1 je Grad).<br>Darüber löst sich die Strömung oben ab: Der Auftrieb bricht ein, der Widerstand steigt.<br>Doppelte Geschwindigkeit → vierfacher Auftrieb.</div></div>
</div>
<p class="merke">Irrtum: Die Luft oben muss nicht „in gleicher Zeit“ hinten ankommen – sie ist sogar noch schneller. Wasser ist rund 830-mal dichter als Luft, darum reicht beim Foil ein kleiner Flügel.</p>`, "physics.mistudia.com/fliegen");

// ---------- 19.12.2026 (Wunsch Markus): Binomische Formeln mit Pfeilen (jeder Teil der 1. Klammer mal jeden Teil der 2.) ----------
const PF = ["#2563eb", "#d97706", "#0d9488", "#db2777"];
function pfeilSvg(a1, b1, a2, b2, op1, op2){
  // Positionen der vier Glieder; Pfeile 1+2 oben (vom 1. Glied), 3+4 unten (vom 2. Glied)
  const X = { a1: 70, b1: 170, a2: 330, b2: 430 }, Y = 92;
  const bog = (x1, x2, oben, h, c, n) => { const ym = oben ? Y - 34 - h : Y + 14 + h, y0 = oben ? Y - 32 : Y + 12;
    return `<path d="M${x1} ${y0} Q${(x1 + x2) / 2} ${ym} ${x2 - 2} ${y0}" fill="none" stroke="${c}" stroke-width="3.2" marker-end="url(#pf${n})"/>` +
      `<circle cx="${(x1 + x2) / 2}" cy="${(y0 + ym) / 2 + (oben ? -2 : 2)}" r="13" fill="${c}"/><text x="${(x1 + x2) / 2}" y="${(y0 + ym) / 2 + (oben ? -2 : 2) + 6}" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">${n}</text>`; };
  const tx = (x, t, c, gr) => `<text x="${x}" y="${Y}" font-size="${gr || 36}" font-weight="700" fill="${c || "#1a2233"}" text-anchor="middle" font-family="DejaVu Serif,Georgia,serif">${t}</text>`;
  return `<svg viewBox="0 0 500 172" width="500" height="172" style="display:block;margin:0 auto"><defs>${PF.map((c, i) => `<marker id="pf${i + 1}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join("")}</defs>` +
    bog(X.a1, X.a2, true, 16, PF[0], 1) + bog(X.a1, X.b2, true, 54, PF[1], 2) + bog(X.b1, X.a2, false, 16, PF[2], 3) + bog(X.b1, X.b2, false, 54, PF[3], 4) +
    tx(30, "(") + tx(X.a1, a1, BA) + tx(120, op1) + tx(X.b1, b1, BB) + tx(210, ")") + tx(250, "·", "#475569") + tx(290, "(") + tx(X.a2, a2, BA) + tx(380, op2) + tx(X.b2, b2, BB) + tx(470, ")") + `</svg>`;
}
const pk = (t, n) => `<b style="color:${PF[n - 1]}">${t}</b>`;
function pfKarte(h, regel, svg, prod, sum, erg){
  return `<div class="karte"><h3>${h}</h3><div class="regel">${regel}</div>${svg}<div class="f" style="font-size:25px;text-align:center;margin-top:4px">${prod}</div>` +
    `<div class="f" style="font-size:25px;text-align:center">= ${sum}</div><div class="f" style="font-size:27px;text-align:center;font-weight:700">= ${erg}</div></div>`;
}
const BINP = seite("Binomische Formeln – Ausmultiplizieren mit Pfeilen", "Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer malgenommen: 4 Pfeile = 4 Produkte", `<div class="gitter" style="grid-template-columns:1fr">
${pfKarte("1. Binomische Formel: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>", "(" + ba("x") + " + " + bb("3") + ")<sup>2</sup> = (" + ba("x") + " + " + bb("3") + ") · (" + ba("x") + " + " + bb("3") + ")",
  pfeilSvg("x", "3", "x", "3", "+", "+"), pk("x · x", 1) + " + " + pk("x · 3", 2) + " + " + pk("3 · x", 3) + " + " + pk("3 · 3", 4), "x<sup>2</sup> + 3x + 3x + 9", "x<sup>2</sup> + 6x + 9")}
${pfKarte("2. Binomische Formel: (a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>", "(" + ba("x") + " − " + bb("5") + ")<sup>2</sup> = (" + ba("x") + " − " + bb("5") + ") · (" + ba("x") + " − " + bb("5") + ")",
  pfeilSvg("x", "5", "x", "5", "−", "−"), pk("x · x", 1) + " + " + pk("x · (−5)", 2) + " + " + pk("(−5) · x", 3) + " + " + pk("(−5) · (−5)", 4), "x<sup>2</sup> − 5x − 5x + 25", "x<sup>2</sup> − 10x + 25")}
${pfKarte("3. Binomische Formel: (a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>", "(" + ba("x") + " + " + bb("4") + ") · (" + ba("x") + " − " + bb("4") + ")",
  pfeilSvg("x", "4", "x", "4", "+", "−"), pk("x · x", 1) + " + " + pk("x · (−4)", 2) + " + " + pk("4 · x", 3) + " + " + pk("4 · (−4)", 4), "x<sup>2</sup> − 4x + 4x − 16", "x<sup>2</sup> − 16")}
</div>
<p class="merke">Das Vorzeichen gehört zur Zahl dahinter: Aus „− 5“ wird beim Malnehmen (−5). Minus mal Minus ergibt Plus, darum (−5) · (−5) = +25. Bei der 3. Formel heben sich die mittleren Glieder weg.</p>`, "math.mistudia.com/binome");

// ==================== 20.12.2026 (Wunsch Markus): „Energie wandelt sich um“ für Google Bilder ====================
const ENU = (() => {
  const bz = t => { const u = 1 - t; return [u*u*u*40 + 3*u*u*t*40 + 3*u*t*t*480 + t*t*t*480, u*u*u*40 + 3*u*u*t*250 + 3*u*t*t*250 + t*t*t*40]; };
  let d = "M40 40"; for(let i = 1; i <= 40; i++){ const q = bz(i / 40); d += ` L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }
  const lage = (y) => { let best = 0, bd = 1e9; for(let i = 0; i <= 200; i++){ const q = bz(i / 400); if(Math.abs(q[1] - y) < bd){ bd = Math.abs(q[1] - y); best = i / 400; } } return bz(best); };
  const yTop = 40, yBot = bz(0.5)[1], P = [[bz(0.012), "A"], [lage((yTop + yBot) / 2), "B"], [bz(0.5), "C"]];
  const ball = P.map(([q, n]) => `<circle cx="${q[0].toFixed(1)}" cy="${(q[1] - 15).toFixed(1)}" r="14" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><text x="${(q[0] + (n === "C" ? 0 : 22)).toFixed(1)}" y="${(q[1] - (n === "C" ? 40 : 18)).toFixed(1)}" font-size="22" font-weight="800" fill="#1a2233" text-anchor="${n === "C" ? "middle" : "start"}">${n}</text>`).join("");
  const hpipe = `<svg viewBox="0 0 580 225" width="100%" height="225" style="font-family:Inter,sans-serif;display:block;margin:0 auto">
    <path d="${d} L480 225 L40 225 Z" fill="#ede9fe"/><path d="${d}" fill="none" stroke="${VI}" stroke-width="6" stroke-linecap="round"/>
    <line x1="500" y1="${yTop}" x2="500" y2="${yBot.toFixed(1)}" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><line x1="492" y1="${yTop}" x2="508" y2="${yTop}" stroke="#64748b" stroke-width="2"/><line x1="492" y1="${yBot.toFixed(1)}" x2="508" y2="${yBot.toFixed(1)}" stroke="#64748b" stroke-width="2"/><text x="512" y="${((yTop + yBot) / 2 + 6).toFixed(1)}" font-size="18" fill="#475569">h = 5 m</text>
    ${ball}</svg>`;
  const saeule = (n, ep, ek, z) => `<div class="eu-s"><div class="eu-b"><i style="height:${ep * 1.3}px;background:${VI}"></i><i style="height:${ek * 1.3}px;background:${OR}"></i></div><b>${n}</b><span>${z}</span></div>`;
  const balken = `<div class="eu-bars">${saeule("A", 100, 0, "oben<br>h = 5 m · v = 0")}${saeule("B", 50, 50, "Mitte<br>h = 2,5 m · v = 7 m/s")}${saeule("C", 0, 100, "unten<br>h = 0 · v = 9,9 m/s")}</div>
    <div class="eu-leg"><span><i style="background:${VI}"></i>Lageenergie E<sub>pot</sub></span><span><i style="background:${OR}"></i>Bewegungsenergie E<sub>kin</sub></span></div>`;
  const sankey = `<svg viewBox="0 0 480 250" width="100%" height="250" style="font-family:Inter,sans-serif;display:block;margin:0 auto">
    <path d="M10 60 L170 60 L170 160 L10 160 Z" fill="#60a5fa"/>
    <path d="M170 60 C 260 60, 280 40, 330 40 L330 46 C 280 46, 260 65, 170 65 Z" fill="#facc15"/>
    <path d="M170 65 C 260 65, 280 135, 330 135 L330 230 C 270 230, 240 160, 170 160 Z" fill="#ef4444" opacity=".85"/>
    <text x="90" y="104" font-size="26" font-weight="800" fill="#ffffff" text-anchor="middle">100 J</text><text x="90" y="134" font-size="17" fill="#ffffff" text-anchor="middle">elektrische Energie</text>
    <text x="338" y="38" font-size="22" font-weight="800" fill="#a16207">5 J</text><text x="338" y="62" font-size="18" fill="#a16207">Licht (genutzt)</text>
    <text x="338" y="180" font-size="22" font-weight="800" fill="#b91c1c">95 J</text><text x="338" y="204" font-size="18" fill="#b91c1c">Wärme</text></svg>`;
  const formen = [["Lageenergie", "Stausee, Kugel oben auf der Rampe", "#ede9fe", VI], ["Bewegungsenergie", "fahrendes Auto, Wind", "#ffedd5", OR], ["Spannenergie", "gespannter Bogen, Feder", "#dcfce7", "#15803d"], ["Wärmeenergie", "heißer Tee, Heizung", "#fee2e2", "#b91c1c"],
    ["elektrische Energie", "Steckdose, Batterie", "#dbeafe", BL], ["chemische Energie", "Nahrung, Benzin, Holz", "#fef9c3", "#a16207"], ["Strahlungsenergie (Licht)", "Sonnenlicht, Lampe", "#fef3c7", "#b45309"], ["Kernenergie", "Sonne, Kernkraftwerk", "#f1f5f9", "#334155"]]
    .map(([n, b, bg, c]) => `<div class="eu-f" style="background:${bg};border-color:${c}"><b style="color:${c}">${n}</b><span>${b}</span></div>`).join("");
  const um = [["Solarzelle", "Strahlung → elektrisch"], ["Glühlampe", "elektrisch → Licht + Wärme"], ["Elektromotor", "elektrisch → Bewegung"], ["Fahrraddynamo", "Bewegung → elektrisch"], ["Wasserkraftwerk", "Lage → Bewegung → elektrisch"],
    ["Automotor", "chemisch → Bewegung + Wärme"], ["Akku laden", "elektrisch → chemisch"], ["Bremsen", "Bewegung → Wärme"], ["Pflanze (Fotosynthese)", "Licht → chemisch"], ["Pfeil und Bogen", "Spannung → Bewegung"]]
    .map(([g, w]) => `<tr><td>${g}</td><td>${w}</td></tr>`).join("");
  const css = `<style>.eu-bars{display:flex;justify-content:space-around;gap:10px;margin-top:6px}.eu-s{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:15px;color:#475569;text-align:center;width:180px;white-space:nowrap}.eu-s b{font-size:20px;color:#1a2233}
.eu-b{display:flex;align-items:flex-end;gap:6px;height:132px;border-bottom:2px solid #94a3b8;padding:0 6px}.eu-b i{display:block;width:30px;border-radius:5px 5px 0 0}
.eu-leg{display:flex;justify-content:center;gap:22px;font-size:16px;margin-top:8px}.eu-leg i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:6px;vertical-align:-2px}
.eu-fg{display:grid;grid-template-columns:repeat(4, 1fr);gap:10px}.eu-f{border:2px solid;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:3px}.eu-f b{font-size:17px}.eu-f span{font-size:15px;color:#334155}
.eu-t{width:100%;border-collapse:collapse;font-size:17px}.eu-t td{padding:5px 8px;border-bottom:1px solid #e2e8f0}.eu-t td:first-child{font-weight:700;color:#5b21b6;width:42%}.eu-tt{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}</style>`;
  const tab = um.split("</tr>").filter(Boolean).map(x => x + "</tr>");
  return seite("Energie wandelt sich um – Energieformen und Beispiele", "Energie geht nie verloren. Sie wechselt nur von einer Form in eine andere (Energieerhaltung).", css + `
<div class="zwei" style="grid-template-columns:1.15fr 1fr">
<div class="karte"><h3>Halfpipe: Lageenergie wird zu Bewegungsenergie</h3>${hpipe}${balken}</div>
<div class="karte"><h3>Energieflussdiagramm einer Glühlampe</h3>${sankey}<div class="f" style="font-size:19px;line-height:1.5">Wirkungsgrad η = ${f("5 J", "100 J")} = <b>5 %</b><br>Der Rest wird zu Wärme, die man nicht nutzen kann.</div></div></div>
<div class="karte" style="margin-top:14px"><h3>Energieformen mit Beispielen</h3><div class="eu-fg">${formen}</div></div>
<div class="karte" style="margin-top:14px"><h3>Was wird wozu umgewandelt?</h3><div class="eu-tt"><table class="eu-t">${tab.slice(0, 5).join("")}</table><table class="eu-t">${tab.slice(5).join("")}</table></div></div>
<p class="merke">Ohne Reibung bleibt die Summe aus Lage- und Bewegungsenergie gleich. Mit Reibung wird bei jeder Umwandlung ein Teil zu Wärme, darum ist der Wirkungsgrad immer kleiner als 100 %. Einheit der Energie: Joule (J).</p>`, "physics.mistudia.com/energie");
})();

// ==================== 21.12.2026 (Wunsch Markus): Gleichungen lösen mit der Waage – für Google Bilder ====================
const GLW = (() => {
  // gleiche Zeichnung wie im Lösungsweg (gleichungen/app.js waageSvg): grünes Kästchen = x, gelbes Gewicht = +1, roter Ballon = −1, „5×“ = fünfmal
  const schale = (S, cx, y) => {
    const teile = [];
    const xBox = (neg) => (xx) => `<rect x="${xx}" y="${y - 16}" width="12" height="15" rx="2" fill="${neg ? "#fecaca" : "#86efac"}" stroke="${neg ? "#dc2626" : "#15803d"}"/><text x="${xx + 6}" y="${y - 5}" font-size="10" font-weight="700" text-anchor="middle" fill="${neg ? "#7f1d1d" : "#14532d"}">x</text>`;
    const muenze = (xx) => `<circle cx="${xx + 5}" cy="${y - 6}" r="5" fill="#fde68a" stroke="#d97706"/>`;
    const ballon = (xx) => `<circle cx="${xx + 5}" cy="${y - 20}" r="5" fill="#fecaca" stroke="#dc2626"/><line x1="${xx + 5}" y1="${y - 15}" x2="${xx + 5}" y2="${y - 1}" stroke="#dc2626" stroke-width="0.9"/>`;
    const gruppe = (n, zeichne, w) => { const k = Math.abs(n); if(!k) return;
      if(k <= 3){ for(let i = 0; i < k; i++) teile.push([w, zeichne]); return; }
      const a0 = k + "×"; teile.push([a0.length * 6.6 + 2, (xx) => `<text x="${xx}" y="${y - 4}" font-size="12" font-weight="800" fill="#1e293b">${a0}</text>`]); teile.push([w, zeichne]); };
    gruppe(S[0], xBox(S[0] < 0), 14); if(S[0] && S[1]) teile.push([6, () => ""]); gruppe(S[1], S[1] > 0 ? muenze : ballon, 12);
    let x = cx - teile.reduce((a, t) => a + t[0], 0) / 2, o = ""; teile.forEach(([w, z]) => { o += z(x); x += w; }); return o;
  };
  const waage = (A, B, op, c) => `<svg viewBox="0 0 236 66" width="330" height="92" style="display:block">
    <line x1="118" y1="48" x2="118" y2="64" stroke="#475569" stroke-width="2"/><path d="M106 65h24" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="6" y1="48" x2="230" y2="48" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/><circle cx="118" cy="48" r="3" fill="#475569"/>
    ${schale(A, 62, 47)}${schale(B, 174, 47)}${op ? `<text x="62" y="12" font-size="12.5" font-weight="800" text-anchor="middle" fill="${c}">${op}</text><text x="174" y="12" font-size="12.5" font-weight="800" text-anchor="middle" fill="${c}">${op}</text>` : ""}</svg>`;
  const ROT = "#c2410c", LILA = "#7c3aed";
  // Zeilen: [linke Seite, rechte Seite, [a, b] links, [a, b] rechts, Umformung zur nächsten Zeile, Farbe]
  const weg = (Z) => `<table class="gw">${Z.map(([l, r, A, B, op, c], i) => `<tr${i === Z.length - 1 ? ' class="end"' : ""}><td class="gl">${l}</td><td class="gg">=</td><td class="gr">${r}</td><td class="go" style="color:${c || "#334155"}">${op ? "| " + op : ""}</td><td>${waage(A, B, op, c)}</td></tr>`).join("")}</table>`;
  const css = `<style>.gw{border-collapse:collapse;margin:4px auto}.gw td{padding:2px 6px;vertical-align:middle}.gw .gl{text-align:right;font-size:24px;white-space:nowrap}.gw .gr{text-align:left;font-size:24px;white-space:nowrap}.gw .gg{font-size:24px}
.gw .go{font-size:20px;font-weight:800;white-space:nowrap;padding-right:14px}.gw tr.end td{border-top:2px solid #cbd5e1;padding-top:6px}.gw tr.end .gl,.gw tr.end .gr{font-weight:800}
.leg{display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;font-size:17px;margin:4px 0 2px}.leg span{display:inline-flex;align-items:center;gap:7px}
.rg{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;font-size:18px;line-height:1.45;margin-top:10px}.rg b{color:#5b21b6}</style>`;
  const ico = (inner, w) => `<svg viewBox="0 0 ${w} 26" width="${w}" height="26">${inner}</svg>`;
  const leg = `<div class="leg"><span>${ico('<rect x="2" y="5" width="16" height="18" rx="2" fill="#86efac" stroke="#15803d"/><text x="10" y="19" font-size="13" font-weight="700" text-anchor="middle" fill="#14532d">x</text>', 20)} Kästchen = x</span>
    <span>${ico('<circle cx="11" cy="15" r="8" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>', 22)} Gewicht = +1</span>
    <span>${ico('<circle cx="11" cy="8" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/><line x1="11" y1="15" x2="11" y2="26" stroke="#dc2626"/>', 22)} Ballon = −1 (zieht nach oben)</span>
    <span><b>5×</b> = fünfmal</span></div>`;
  return seite("Gleichungen lösen mit der Waage – Schritt für Schritt", "Was du auf einer Seite machst, machst du auch auf der anderen. Dann bleibt die Waage im Gleichgewicht (Äquivalenzumformung).", css + `
<div class="karte"><h3>Beispiel 1: x auf beiden Seiten</h3>${weg([["3x + 4", "x + 10", [3, 4], [1, 10], "− x", ROT], ["2x + 4", "10", [2, 4], [0, 10], "− 4", ROT], ["2x", "6", [2, 0], [0, 6], ": 2", LILA], ["x", "3", [1, 0], [0, 3]]])}</div>
<div class="karte" style="margin-top:14px"><h3>Beispiel 2: Minus mit Ballons</h3>${weg([["2x − 5", "7", [2, -5], [0, 7], "+ 5", ROT], ["2x", "12", [2, 0], [0, 12], ": 2", LILA], ["x", "6", [1, 0], [0, 6]]])}</div>
<div class="karte" style="margin-top:14px"><h3>Beispiel 3: negative Lösung</h3>${weg([["x + 6", "2", [1, 6], [0, 2], "− 6", ROT], ["x", "−4", [1, 0], [0, -4]]])}</div>
<div class="karte" style="margin-top:14px"><h3>So liest du die Waage</h3>${leg}
<div class="rg"><div><b>+ und −:</b> auf beiden Seiten dasselbe dazulegen oder wegnehmen. Ein Ballon hebt ein Gewicht auf (−1 + 1 = 0).</div><div><b>· und :</b> beide Seiten gleich oft nehmen oder gleich teilen (nie durch 0).</div>
<div><b>Ziel:</b> x allein auf einer Seite. Erst Zahlen weg, dann durch die Zahl vor x teilen.</div><div><b>Probe:</b> Lösung einsetzen. Beispiel 1: 3 · 3 + 4 = 13 und 3 + 10 = 13 ✓</div></div></div>
<p class="merke">Eine Gleichung ist wie eine Waage im Gleichgewicht: links und rechts ist gleich viel. Jede Umformung machst du auf beiden Seiten gleich, dann stimmt die Gleichung weiter.</p>`, "math.mistudia.com/gleichungen");
})();

// ==================== 21.12.2026 (Wunsch Markus): Dreisatz, Zinsrechnung, Dreiecksarten + Kongruenzsätze für Google Bilder ====================
const DRS = (() => {
  const css = `<style>.ds{display:grid;grid-template-columns:auto auto auto;gap:4px 18px;align-items:center;justify-content:center;font-size:24px;margin:8px 0}.ds .pf{font-size:17px;font-weight:800;text-align:center}.ds .a{color:#1d4ed8}.ds .b{color:#c2410c}
.ds .r{font-weight:800;background:#fef3c7;border-radius:8px;padding:2px 8px}.aufg{font-size:18px;color:#334155;margin:2px 0 8px}.dsh{font-size:15px;color:#64748b;text-align:center}</style>`;
  const zeile = (l, r, hl) => `<div class="${hl ? "r" : ""}" style="text-align:right">${l}</div><div>→</div><div class="${hl ? "r" : ""}">${r}</div>`;
  const pf = (l, r, cl, cr) => `<div class="pf ${cl}">${l}</div><div></div><div class="pf ${cr}">${r}</div>`;
  return seite("Dreisatz – proportional und antiproportional", "Erst auf 1 rechnen, dann auf die gesuchte Menge. Je nach Art rechnest du rechts gleich oder umgekehrt.", css + `
<div class="zwei">
<div class="karte"><h3>Proportional: je mehr, desto mehr</h3><p class="aufg">3 Brötchen kosten 1,50 €. Wie viel kosten 7 Brötchen?</p>
<div class="ds">${zeile("3 Brötchen", "1,50 €")}${pf(": 3", ": 3", "a", "a")}${zeile("1 Brötchen", "0,50 €")}${pf("· 7", "· 7", "a", "a")}${zeile("7 Brötchen", "3,50 €", true)}</div>
<p class="dsh">Links und rechts dieselbe Rechenart</p></div>
<div class="karte"><h3>Antiproportional: je mehr, desto weniger</h3><p class="aufg">4 Maler brauchen 6 Tage. Wie lange brauchen 3 Maler?</p>
<div class="ds">${zeile("4 Maler", "6 Tage")}${pf(": 4", "· 4", "a", "b")}${zeile("1 Maler", "24 Tage")}${pf("· 3", ": 3", "a", "b")}${zeile("3 Maler", "8 Tage", true)}</div>
<p class="dsh">Rechts die umgekehrte Rechenart</p></div></div>
<div class="karte" style="margin-top:14px"><h3>Woran erkenne ich die Art?</h3><table class="eu-t" style="width:100%;font-size:18px;border-collapse:collapse">
<tr><td style="padding:6px;font-weight:800;color:#1d4ed8">proportional</td><td style="padding:6px">doppelt so viel → doppelt so teuer. Der Quotient bleibt gleich: 1,50 € : 3 = 3,50 € : 7 = 0,50 €</td></tr>
<tr><td style="padding:6px;font-weight:800;color:#c2410c">antiproportional</td><td style="padding:6px">doppelt so viele Maler → halb so viele Tage. Das Produkt bleibt gleich: 4 · 6 = 3 · 8 = 24</td></tr>
<tr><td style="padding:6px;font-weight:800;color:#475569">weder noch</td><td style="padding:6px">z. B. Alter und Körpergröße: kein Dreisatz möglich</td></tr></table></div>
<p class="merke">Dreisatz in drei Schritten: 1. Satz: gegebene Werte. 2. Satz: auf 1 rechnen. 3. Satz: auf die gesuchte Menge rechnen. Bei antiproportional rechnest du rechts immer umgekehrt.</p>`, "math.mistudia.com/dreisatz");
})();
const ZIN = (() => {
  const css = `<style>.zf{font-size:24px;text-align:center;margin:6px 0 4px}.zb{font-size:19px;line-height:1.6;color:#1e293b;text-align:center}.zl{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;font-size:17px;color:#334155;margin-top:6px}</style>`;
  const k = (h, formel, bsp) => `<div class="karte"><h3>${h}</h3><div class="zf">${formel}</div><div class="zb">${bsp}</div></div>`;
  return seite("Zinsrechnung – Formeln mit Beispielen", "Beispiel überall: Kapital K = 2000 €, Zinssatz p = 3 % pro Jahr", css + `
<div class="zwei">
${k("Jahreszinsen", "Z = K · " + f("p", "100"), "Z = 2000 € · " + f("3", "100") + " = <b>60 €</b>")}
${k("Monatszinsen (m Monate)", "Z = K · " + f("p", "100") + " · " + f("m", "12"), "8 Monate: Z = 2000 € · " + f("3", "100") + " · " + f("8", "12") + " = <b>40 €</b>")}
${k("Tageszinsen (t Tage, Bankjahr 360 Tage)", "Z = K · " + f("p", "100") + " · " + f("t", "360"), "90 Tage: Z = 2000 € · " + f("3", "100") + " · " + f("90", "360") + " = <b>15 €</b>")}
${k("Zinseszins (n Jahre)", "K<sub>n</sub> = K<sub>0</sub> · (1 + " + f("p", "100") + ")<sup>n</sup>", "5 Jahre: K<sub>5</sub> = 2000 € · 1,03<sup>5</sup> ≈ <b>2318,55 €</b>")}
</div>
<div class="karte" style="margin-top:14px"><h3>Umstellen: gesucht ist K oder p</h3><div class="zwei" style="gap:10px">
<div class="zf">K = ${f("Z · 100", "p")} <span style="font-size:18px;color:#475569">z. B. ${f("60 · 100", "3")} = 2000 €</span></div>
<div class="zf">p = ${f("Z · 100", "K")} <span style="font-size:18px;color:#475569">z. B. ${f("60 · 100", "2000")} = 3 (%)</span></div></div>
<div class="zl"><span><b>K</b> = Kapital (Guthaben)</span><span><b>Z</b> = Zinsen</span><span><b>p</b> = Zinssatz in %</span><span><b>m</b> = Monate</span><span><b>t</b> = Tage</span><span><b>n</b> = Jahre</span></div></div>
<p class="merke">Zinsen sind Prozentrechnung mit Zeit: Z wie der Prozentwert, K wie der Grundwert, p wie der Prozentsatz. Beim Zinseszins werden die Zinsen jedes Jahr mitverzinst, darum wächst das Kapital immer schneller.</p>`, "math.mistudia.com/zinsen");
})();
const DRA = (() => {
  const L = (a, b, c, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c || "#1e293b"}" stroke-width="${w || 2.5}" stroke-linecap="round"/>`;
  const tick = (a, b, n, c) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; let o = "";
    for(let i = 0; i < n; i++){ const o2 = (i - (n - 1) / 2) * 5, cx = mx + ux * o2, cy = my + uy * o2; o += L([cx - uy * 7, cy + ux * 7], [cx + uy * 7, cy - ux * 7], c || "#1e293b", 2); } return o; };
  const bogen = (v, a, b, r, c, fill) => { const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]), a2 = Math.atan2(b[1] - v[1], b[0] - v[0]);
    let d = a2 - a1; while(d > Math.PI) d -= 2 * Math.PI; while(d < -Math.PI) d += 2 * Math.PI; const sw = d > 0 ? 1 : 0;
    const p1 = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)], p2 = [v[0] + r * Math.cos(a2), v[1] + r * Math.sin(a2)];
    return `<path d="M${v[0]} ${v[1]} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 0 ${sw} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z" fill="${fill || "none"}" stroke="${c}" stroke-width="2"/>`; };
  const recht = (v, a, b, r) => { const am = Math.atan2(a[1] - v[1], a[0] - v[0]), bm = Math.atan2(b[1] - v[1], b[0] - v[0]), mid = Math.atan2(Math.sin(am) + Math.sin(bm), Math.cos(am) + Math.cos(bm));
    return bogen(v, a, b, r, "#1e293b", "#e0e7ff") + `<circle cx="${(v[0] + r * 0.45 * Math.cos(mid)).toFixed(1)}" cy="${(v[1] + r * 0.45 * Math.sin(mid)).toFixed(1)}" r="2.6" fill="#1e293b"/>`; };
  const tri = (P, inner) => `<svg viewBox="0 0 200 140" width="200" height="140" style="display:block;margin:0 auto">${inner}${L(P[0], P[1])}${L(P[1], P[2])}${L(P[2], P[0])}</svg>`;
  const T = (P, e) => tri(P, e || "");
  const box = (svg, h, t) => `<div class="dk">${svg}<b>${h}</b><span>${t}</span></div>`;
  const css = `<style>.dg{display:grid;grid-template-columns:repeat(3, 1fr);gap:10px}.dk{border:1px solid #c7d2fe;border-radius:12px;padding:8px;text-align:center;background:#fbfcff;display:flex;flex-direction:column;gap:3px}.dk b{font-size:19px;color:#3730a3}.dk span{font-size:15.5px;color:#334155;line-height:1.35}
.kg{display:grid;grid-template-columns:repeat(4, 1fr);gap:10px}.kl{display:flex;justify-content:center;gap:16px;font-size:16px;color:#334155;margin-top:8px}.kl i{display:inline-block;width:18px;height:4px;vertical-align:middle;margin-right:5px;border-radius:2px}</style>`;
  const gs = [[100, 15], [25, 125], [175, 125]], gsch = [[100, 12], [45, 128], [155, 128]], allg = [[70, 18], [15, 125], [190, 110]];
  const sp = [[85, 15], [20, 125], [180, 125]], re = [[30, 20], [30, 125], [185, 125]], st = [[55, 75], [10, 125], [190, 125]];
  const B = "#2563eb", O = "#ea580c";
  const kong = (P, sides, angles) => T(P, sides.map(([i, j]) => L(P[i], P[j], B, 6)).join("") + angles.map((i) => bogen(P[i], P[(i + 1) % 3], P[(i + 2) % 3], 22, O, "#fed7aa")).join(""));
  const K = [[60, 18], [15, 125], [185, 125]];
  return seite("Dreiecksarten und Kongruenzsätze", "Dreiecke nach Seiten und nach Winkeln einteilen – und wann zwei Dreiecke deckungsgleich sind. Winkelsumme: α + β + γ = 180°", css + `
<div class="karte"><h3>Nach den Seiten</h3><div class="dg">
${box(T(gs, tick(gs[0], gs[1], 1) + tick(gs[1], gs[2], 1) + tick(gs[2], gs[0], 1) + gs.map((v, i) => bogen(v, gs[(i + 1) % 3], gs[(i + 2) % 3], 16, "#7c3aed")).join("")), "gleichseitig", "alle drei Seiten gleich lang, alle Winkel 60°")}
${box(T(gsch, tick(gsch[0], gsch[1], 2) + tick(gsch[0], gsch[2], 2) + bogen(gsch[1], gsch[2], gsch[0], 18, O, "#fed7aa") + bogen(gsch[2], gsch[0], gsch[1], 18, O, "#fed7aa")), "gleichschenklig", "zwei Schenkel gleich lang, die Basiswinkel sind gleich groß")}
${box(T(allg), "unregelmäßig", "alle Seiten verschieden lang")}
</div></div>
<div class="karte" style="margin-top:14px"><h3>Nach den Winkeln</h3><div class="dg">
${box(T(sp, sp.map((v, i) => bogen(v, sp[(i + 1) % 3], sp[(i + 2) % 3], 16, "#16a34a")).join("")), "spitzwinklig", "alle Winkel kleiner als 90°")}
${box(T(re, recht(re[1], re[0], re[2], 20)), "rechtwinklig", "ein Winkel ist 90°, gegenüber liegt die längste Seite (Hypotenuse)")}
${box(T(st, bogen(st[0], st[1], st[2], 18, "#dc2626", "#fecaca")), "stumpfwinklig", "ein Winkel ist größer als 90°")}
</div></div>
<div class="karte" style="margin-top:14px"><h3>Kongruenzsätze: Diese Angaben legen ein Dreieck eindeutig fest</h3><div class="kg">
${box(kong(K, [[0, 1], [1, 2], [2, 0]], []), "SSS", "drei Seiten")}
${box(kong(K, [[1, 0], [1, 2]], [1]), "SWS", "zwei Seiten und der Winkel dazwischen")}
${box(kong(K, [[1, 2]], [1, 2]), "WSW", "eine Seite und die beiden anliegenden Winkel")}
${box(kong(K, [[1, 2], [2, 0]], [0]), "SsW", "zwei Seiten und der Winkel gegenüber der längeren Seite")}
</div><div class="kl"><span><i style="background:${B}"></i>gegebene Seite</span><span><i style="background:${O}"></i>gegebener Winkel</span></div></div>
<p class="merke">Kongruent heißt deckungsgleich: gleiche Form und gleiche Größe. Stimmen zwei Dreiecke in den Angaben eines Kongruenzsatzes überein, sind sie kongruent. Drei gleiche Winkel reichen nicht – die Dreiecke können verschieden groß sein.</p>`, "math.mistudia.com/dreieck");
})();
// ==================== 21.12.2026 (Wunsch Markus): Kreis, Wahrscheinlichkeit, Einheiten umrechnen für Google Bilder ====================
const KRS = (() => {
  const ks = (inner) => `<svg viewBox="0 0 110 90" width="110" height="90" style="float:right;margin-left:10px">${inner}</svg>`;
  const kreis = `<circle cx="55" cy="45" r="38" ${FS}/><circle cx="55" cy="45" r="3" fill="#1e293b"/>`;
  const css = `<style>.kv{font-size:19px;color:#334155;margin:2px 0 4px}</style>`;
  return seite("Kreis – Umfang und Flächeninhalt mit Beispielen", "r = Radius · d = Durchmesser · u = Umfang · A = Flächeninhalt · π ≈ 3,14", css + `<div class="gitter">
${karte("Umfang " + ks(kreis + `<line x1="17" y1="45" x2="93" y2="45" stroke="#16a34a" stroke-width="3"/><text x="55" y="62" font-size="14" font-weight="700" text-anchor="middle" fill="#16a34a">d</text><text x="59" y="40" font-size="13" font-weight="700" fill="#1e293b">M</text>`), "u = 2 · π · r = π · d", kl("r = 5 cm, also d = 10 cm") + zl([["u", "2 · π · 5 cm"], ["", "<b>31,42 cm</b>", "≈"]]))}
${karte("Flächeninhalt " + ks(kreis + `<line x1="55" y1="45" x2="93" y2="45" stroke="#dc2626" stroke-width="3"/><text x="74" y="40" font-size="14" font-weight="700" text-anchor="middle" fill="#dc2626">r</text>`), "A = π · r<sup>2</sup>", kl("r = 5 cm") + zl([["A", "π · (5 cm)<sup>2</sup>"], ["", "<b>78,54 cm<sup>2</sup></b>", "≈"]]))}
${karte("Radius aus dem Umfang", "r = " + f("u", "2 · π"), kl("u = 50 cm") + zl([["r", f("50 cm", "2 · π")], ["", "<b>7,96 cm</b>", "≈"]]))}
${karte("Radius aus dem Flächeninhalt", "r = " + w(f("A", "π")), kl("A = 50 cm<sup>2</sup>") + zl([["r", w(f("50 cm<sup>2</sup>", "π"))], ["", "<b>3,99 cm</b>", "≈"]]))}
${karte("Kreisausschnitt und Kreisbogen " + ks(`<path d="M25 82 L25 22 A60 60 0 0 1 85 82 Z" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><path d="M25 82 L25 66 A16 16 0 0 1 41 82 Z" fill="#fb923c"/><text x="44" y="66" font-size="14" font-weight="700" fill="#92400e">α</text><text x="70" y="38" font-size="14" font-weight="700" fill="#92400e">b</text>`), "A = π · r<sup>2</sup> · " + f("α", "360°") + "<br>b = 2 · π · r · " + f("α", "360°"), kl("r = 4 cm, α = 90° (Viertelkreis)") + zl([["A", "π · 16 cm<sup>2</sup> · " + f("90°", "360°")], ["", "<b>12,57 cm<sup>2</sup></b>", "≈"]]) + zl([["b", "<b>6,28 cm</b>", "≈"]]))}
${karte("Kreisring " + ks(`<circle cx="55" cy="45" r="38" ${FS}/><circle cx="55" cy="45" r="20" fill="#fff" stroke="#1d4ed8" stroke-width="2.5"/>`), "A = π · (R<sup>2</sup> − r<sup>2</sup>)", kl("R = 5 cm, r = 3 cm") + zl([["A", "π · (25 − 9) cm<sup>2</sup>"], ["", "<b>50,27 cm<sup>2</sup></b>", "≈"]]))}
</div><p class="merke">π ist bei jedem Kreis das Verhältnis von Umfang zu Durchmesser: u : d = π ≈ 3,14159. Der Durchmesser ist doppelt so lang wie der Radius: d = 2 · r. Beim Flächeninhalt wird der Radius quadriert – doppelter Radius heißt vierfache Fläche.</p>`, "math.mistudia.com/flaechen");
})();
const WSK = (() => {
  const css = `<style>.sk{display:block;margin:6px auto 0}</style>`;
  const P = [[0, "0", "unmöglich", "Würfel zeigt 7"], [0.1667, f("1", "6"), "", "Würfel zeigt 6"], [0.5, f("1", "2"), "", "Münze zeigt Kopf"], [0.8333, f("5", "6"), "", "keine 6"], [1, "1", "sicher", "Würfel zeigt 1 bis 6"]];
  const X = v => 40 + v * 900;
  let skala = `<svg class="sk" viewBox="0 0 980 150" width="980" height="150"><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#fecaca"/><stop offset="0.5" stop-color="#fde68a"/><stop offset="1" stop-color="#bbf7d0"/></linearGradient></defs>
    <rect x="40" y="46" width="900" height="22" rx="11" fill="url(#gr)" stroke="#94a3b8"/>`;
  [[0, "0 %"], [0.25, "25 %"], [0.5, "50 %"], [0.75, "75 %"], [1, "100 %"]].forEach(([v, t]) => { skala += `<text x="${X(v)}" y="38" font-size="16" text-anchor="middle" fill="#475569">${t}</text>`; });
  P.forEach(([v, , , t], i) => { skala += `<circle cx="${X(v)}" cy="57" r="8" fill="#1e293b"/><text x="${X(v)}" y="${i % 2 ? 122 : 100}" font-size="17" font-weight="700" text-anchor="${v === 0 ? "start" : v === 1 ? "end" : "middle"}" fill="#1e293b">${t}</text>`; });
  skala += `<text x="40" y="144" font-size="16" fill="#b91c1c" font-weight="700">unmöglich</text><text x="490" y="144" font-size="16" fill="#92400e" font-weight="700" text-anchor="middle">gleich wahrscheinlich</text><text x="940" y="144" font-size="16" fill="#15803d" font-weight="700" text-anchor="end">sicher</text></svg>`;
  return seite("Wahrscheinlichkeit – Grundlagen mit Beispielen", "P = Wahrscheinlichkeit, als Bruch, Dezimalzahl oder in Prozent · Beispiel: ein Würfel mit 6 Seiten", css + `<div class="gitter">
${karte("Laplace-Wahrscheinlichkeit", '<span style="font-size:21px;white-space:nowrap">P(E) = ' + f("günstige Ergebnisse", "mögliche Ergebnisse") + "</span>", kl("Alle Ergebnisse gleich wahrscheinlich") + zl([["P(6)", f("1", "6")], ["", "<b>16,7 %</b>", "≈"]]) + zl([["P(gerade Zahl)", f("3", "6") + " = " + f("1", "2")], ["", "<b>50 %</b>"]]))}
${karte("Gegenereignis", "P(Ē) = 1 − P(E)", kl("Ē = „E tritt nicht ein“") + zl([["P(keine 6)", "1 − " + f("1", "6")], ["", "<b>" + f("5", "6") + "</b> ≈ 83,3 %"]]))}
${karte("Relative Häufigkeit", '<span style="font-size:22px;white-space:nowrap">h = ' + f("Anzahl Treffer", "Anzahl Versuche") + "</span>", kl("100-mal gewürfelt, 18-mal eine 6") + zl([["h", f("18", "100")], ["", "<b>18 %</b>"]]) + kl("Bei sehr vielen Versuchen kommt h der Wahrscheinlichkeit immer näher (Gesetz der großen Zahlen).", "#475569"))}
${karte("Zwei Stufen: Pfad- und Summenregel", '<span style="font:700 19px Inter,system-ui,sans-serif">Entlang eines Pfades malnehmen</span><br><span style="font:700 19px Inter,system-ui,sans-serif">Mehrere Pfade addieren</span>', kl("Zwei Münzen werfen") + zl([["P(2-mal Kopf)", f("1", "2") + " · " + f("1", "2")], ["", "<b>" + f("1", "4") + "</b> = 25 %"]]) + zl([["P(genau 1-mal Kopf)", f("1", "4") + " + " + f("1", "4")], ["", "<b>" + f("1", "2") + "</b> = 50 %"]]))}
</div>
<div class="karte" style="margin-top:14px"><h3>Die Wahrscheinlichkeitsskala von 0 bis 1</h3>${skala}</div>
<p class="merke">Eine Wahrscheinlichkeit liegt immer zwischen 0 (unmöglich) und 1 (sicher). Die Wahrscheinlichkeiten aller Ergebnisse ergeben zusammen 1 – darum ist P(Ē) = 1 − P(E).</p>`, "math.mistudia.com/wahrscheinlichkeit");
})();
const EIN = (() => {
  const css = `<style>.ek{display:flex;align-items:center;justify-content:center;flex-wrap:nowrap;margin:8px 0 4px}.ek .u{min-width:64px;padding:6px 12px;border-radius:12px;background:#eef5ff;border:2px solid #93c5fd;font-size:24px;font-weight:800;text-align:center;font-family:"DejaVu Serif",Georgia,serif;white-space:nowrap}
.ek .u small{display:block;font:600 14px Inter,system-ui,sans-serif;color:#475569}.ek .p{display:flex;flex-direction:column;align-items:center;min-width:72px;font-size:17px;font-weight:800;line-height:1.15}.ek .p .m{color:#1d4ed8}.ek .p .d{color:#c2410c}.ek .p i{font-style:normal;font-size:22px;color:#64748b}
.eb{font-size:19px;color:#1e293b;text-align:center;margin-top:4px}.eb b{color:#0d4a8f}.el{display:flex;justify-content:center;gap:28px;font-size:18px;margin:2px 0 12px}.el .m{color:#1d4ed8;font-weight:800}.el .d{color:#c2410c;font-weight:800}
.eg{display:grid;grid-template-columns:1fr;gap:12px}</style>`;
  const kette = (U, Z) => `<div class="ek">${U.map((u, i) => `<div class="u">${u}</div>` + (i < Z.length ? `<div class="p"><span class="m">· ${Z[i]}</span><i>⇄</i><span class="d">: ${Z[i]}</span></div>` : "")).join("")}</div>`;
  const qm = "<sup>2</sup>", kb = "<sup>3</sup>";
  const kt = (h, U, Z, b) => `<div class="karte"><h3>${h}</h3>${kette(U, Z)}<div class="eb">${b}</div></div>`;
  return seite("Einheiten umrechnen – Länge, Fläche, Volumen, Masse, Zeit", "Umrechnungszahlen auf einen Blick, mit Beispielen", css + `
<div class="el"><span><span class="m">· nach rechts</span> zur kleineren Einheit: malnehmen</span><span><span class="d">: nach links</span> zur größeren Einheit: teilen</span></div>
<div class="eg">
${kt("Länge – Umrechnungszahl 10 (km: 1000)", ["km", "m", "dm", "cm", "mm"], ["1000", "10", "10", "10"], "3,5 km = <b>3500 m</b> &nbsp;·&nbsp; 245 cm = <b>2,45 m</b> &nbsp;·&nbsp; 8 mm = <b>0,8 cm</b>")}
${kt("Fläche – Umrechnungszahl 100", ["km" + qm, "ha", "a", "m" + qm, "dm" + qm, "cm" + qm, "mm" + qm], ["100", "100", "100", "100", "100", "100"], "2,5 ha = <b>25 000 m<sup>2</sup></b> &nbsp;·&nbsp; 350 cm<sup>2</sup> = <b>3,5 dm<sup>2</sup></b>")}
${kt("Volumen – Umrechnungszahl 1000", ["m" + kb, "dm" + kb + "<small>= 1 l</small>", "cm" + kb + "<small>= 1 ml</small>", "mm" + kb], ["1000", "1000", "1000"], "1,5 l = 1,5 dm<sup>3</sup> = <b>1500 cm<sup>3</sup></b> = 1500 ml &nbsp;·&nbsp; 1 m<sup>3</sup> = <b>1000 l</b>")}
${kt("Masse – Umrechnungszahl 1000", ["t", "kg", "g", "mg"], ["1000", "1000", "1000"], "750 g = <b>0,75 kg</b> &nbsp;·&nbsp; 2,4 t = <b>2400 kg</b>")}
${kt("Zeit – Umrechnungszahlen 24 und 60", ["d", "h", "min", "s"], ["24", "60", "60"], "2,5 h = <b>150 min</b> &nbsp;·&nbsp; 90 s = <b>1,5 min</b> &nbsp;·&nbsp; 3 d = <b>72 h</b>")}
</div><p class="merke">Tipp mit dem Komma: Bei Umrechnungszahl 10 rückt das Komma um eine Stelle, bei 100 um zwei, bei 1000 um drei Stellen. Zur kleineren Einheit wird die Zahl größer, zur größeren Einheit kleiner. Bei der Zeit gilt das nicht – dort rechnest du mit 60 und 24.</p>`, "math.mistudia.com/groessen");
})();

// Gleichungskette: jede Zeile mit linker und rechter Seite (zl zeigt links nur in der ersten Zeile)
const zg = Z => `<table class="zl">${Z.map(r => `<tr><td class="l">${r[0]}</td><td class="g">${r[2] || "="}</td><td class="r">${r[1]}</td></tr>`).join("")}</table>`;
// ==================== 21.12.2026 (Wunsch Markus): Lineare Funktionen, Bruchterme für Google Bilder ====================
const LIN = (() => {
  const S = 40, X0 = 100, Y0 = 300, px = x => X0 + x * S, py = y => Y0 - y * S;
  let g = `<svg viewBox="0 0 460 400" width="460" height="400" style="display:block;margin:0 auto">`;
  for(let i = -2; i <= 8; i++) g += `<line x1="${px(i)}" y1="${py(-2)}" x2="${px(i)}" y2="${py(7)}" stroke="#e2e8f0"/>`;
  for(let j = -2; j <= 7; j++) g += `<line x1="${px(-2)}" y1="${py(j)}" x2="${px(8)}" y2="${py(j)}" stroke="#e2e8f0"/>`;
  g += `<path d="M${px(-2)} ${py(0)}H${px(8) + 6}M${px(0)} ${py(-2)}V${py(7) - 6}" stroke="#1e293b" stroke-width="2"/><path d="M${px(8) + 12} ${py(0)}l-9 -4.5v9zM${px(0)} ${py(7) - 12}l-4.5 9h9z" fill="#1e293b"/>`;
  g += `<text x="${px(8) + 4}" y="${py(0) + 22}" font-size="16" font-style="italic">x</text><text x="${px(0) - 20}" y="${py(7) - 4}" font-size="16" font-style="italic">y</text>`;
  [1, 2, 3, 4, 5, 6, 7].forEach(i => { g += `<text x="${px(i)}" y="${py(0) + 18}" font-size="12" text-anchor="middle" fill="#64748b">${i}</text>`; });
  [1, 2, 3, 4, 5, 6].forEach(j => { g += `<text x="${px(0) - 8}" y="${py(j) + 4}" font-size="12" text-anchor="end" fill="#64748b">${j}</text>`; });
  // g: y = 2x + 1, h: y = −0,5x + 5
  g += `<line x1="${px(-1.5)}" y1="${py(-2)}" x2="${px(3)}" y2="${py(7)}" stroke="#1d4ed8" stroke-width="3.5"/>`;
  g += `<line x1="${px(-2)}" y1="${py(6)}" x2="${px(8)}" y2="${py(1)}" stroke="#c2410c" stroke-width="3.5"/>`;
  g += `<path d="M${px(0)} ${py(1)}H${px(1)}V${py(3)}" fill="none" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${px(0.5)}" y="${py(1) + 18}" font-size="15" font-weight="700" text-anchor="middle" fill="#1d4ed8">1</text><text x="${px(1) + 8}" y="${py(2) + 5}" font-size="15" font-weight="700" fill="#1d4ed8">2</text>`;
  g += `<path d="M${px(4)} ${py(3)}H${px(6)}V${py(2)}" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${px(5)}" y="${py(3) - 8}" font-size="15" font-weight="700" text-anchor="middle" fill="#c2410c">2</text><text x="${px(6) + 8}" y="${py(2.5) + 5}" font-size="15" font-weight="700" fill="#c2410c">−1</text>`;
  g += `<circle cx="${px(0)}" cy="${py(1)}" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2"/><circle cx="${px(0)}" cy="${py(5)}" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2"/>`;
  g += `<text x="${px(0) - 12}" y="${py(1) - 10}" font-size="14" font-weight="700" text-anchor="end">t = 1</text><text x="${px(0) + 10}" y="${py(5) - 10}" font-size="14" font-weight="700">t = 5</text>`;
  g += `<text x="${px(3.1)}" y="${py(6.4)}" font-size="17" font-weight="800" fill="#1d4ed8">g: y = 2x + 1</text><text x="${px(2.6)}" y="${py(1.2)}" font-size="17" font-weight="800" fill="#c2410c">h: y = −0,5x + 5</text></svg>`;
  const mini = (d, c) => `<svg viewBox="0 0 70 50" width="70" height="50"><path d="M5 45H65M35 48V2" stroke="#94a3b8" stroke-width="1.5"/><path d="${d}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  const css = `<style>.lg{display:grid;grid-template-columns:480px 1fr;gap:14px;align-items:start}.lm{display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;text-align:center;font-size:17px;line-height:1.3}.lm b{display:block;font-size:19px}</style>`;
  return seite("Lineare Funktionen – Steigung m und y-Achsenabschnitt t", "y = m · x + t &nbsp;·&nbsp; m = Steigung &nbsp;·&nbsp; t = y-Achsenabschnitt (Schnittpunkt mit der y-Achse)", css + `
<div class="lg"><div class="karte">${g}</div><div style="display:flex;flex-direction:column;gap:14px">
${karte("Steigungsdreieck", "1 nach rechts, m nach oben", kl("g: 1 nach rechts, 2 nach oben → m = 2", "#1d4ed8") + kl("h: 2 nach rechts, 1 nach unten → m = " + f("−1", "2") + " = −0,5", "#c2410c"))}
<div class="karte"><h3>Was m verrät</h3><div class="lm"><div>${mini("M10 45L60 5", "#16a34a")}<b style="color:#16a34a">m &gt; 0</b>steigt</div><div>${mini("M10 5L60 45", "#dc2626")}<b style="color:#dc2626">m &lt; 0</b>fällt</div><div>${mini("M5 22H65", "#475569")}<b style="color:#475569">m = 0</b>waagrecht</div></div><div class="f" style="font-size:17px;margin-top:6px">Je größer der Betrag von m, desto steiler.</div></div>
</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Steigung aus zwei Punkten", "m = " + f("y<sub>2</sub> − y<sub>1</sub>", "x<sub>2</sub> − x<sub>1</sub>"), kl("P(1 | 3) und Q(4 | 9)") + zl([["m", f("9 − 3", "4 − 1")], ["", f("6", "3")], ["", "<b>2</b>"]]))}
${karte("t ausrechnen", "t = y − m · x", kl("m = 2 und P(1 | 3) einsetzen") + zl([["t", "3 − 2 · 1"], ["", "<b>1</b>"]]) + kl("also y = 2x + 1"))}
${karte("Nullstelle (Schnitt mit der x-Achse)", "y = 0 setzen", kl("y = 2x − 4") + zg([["0", "2x − 4"], ["2x", "4"], ["x", "<b>2</b>"]]))}
${karte("Parallel und senkrecht", "parallel: m<sub>1</sub> = m<sub>2</sub> &nbsp; senkrecht: m<sub>1</sub> · m<sub>2</sub> = −1", kl("y = 2x + 1 und y = 2x − 3 sind parallel") + kl("y = 2x + 1 und y = −0,5x + 5 sind senkrecht: 2 · (−0,5) = −1"))}
</div><p class="merke">Ablesen in zwei Schritten: Zuerst t am Schnittpunkt mit der y-Achse, dann m mit einem Steigungsdreieck. Probe mit einem Punkt: Q(4 | 9) liegt auf g, weil 2 · 4 + 1 = 9.</p>`, "math.mistudia.com/linear");
})();
const BRT = (() => {
  return seite("Bruchterme – Rechenregeln mit Beispielen", "Ein Bruchterm hat eine Variable im Nenner. Der Nenner darf nie 0 werden.", `<div class="gitter">
${karte("Definitionsmenge", "Nenner ≠ 0", kl("Beispiel: " + f("x + 1", "x − 3")) + zg([["x − 3", "0", "≠"], ["x", "3", "≠"], ["D", "<b>ℝ \\ {3}</b>"]]))}
${karte("Kürzen: erst faktorisieren", f("a · c", "b · c") + " = " + f("a", "b"), zl([[f("x<sup>2</sup> − 9", "x + 3"), f("(x + 3)(x − 3)", "x + 3")], ["", "<b>x − 3</b> &nbsp;<span style=\"font-size:17px\">(x ≠ −3)</span>"]]) + `<div class="vor" style="margin-top:8px;font-size:18px"><span class="falsch">falsch</span>${f("x + 3", "3")} = x &nbsp; Aus Summen nie kürzen!</div>`)}
${karte("Addieren: Hauptnenner", f("a", "c") + " + " + f("b", "c") + " = " + f("a + b", "c"), zl([[f("1", "x") + " + " + f("2", "x + 1"), f("x + 1", "x(x + 1)") + " + " + f("2x", "x(x + 1)")], ["", "<b>" + f("3x + 1", "x(x + 1)") + "</b>"]]))}
${karte("Multiplizieren", f("a", "b") + " · " + f("c", "d") + " = " + f("a · c", "b · d"), zl([[f("2x", "3") + " · " + f("9", "x<sup>2</sup>"), f("18x", "3x<sup>2</sup>")], ["", "<b>" + f("6", "x") + "</b>"]]))}
${karte("Dividieren: mit dem Kehrwert malnehmen", f("a", "b") + " : " + f("c", "d") + " = " + f("a", "b") + " · " + f("d", "c"), zl([[f("x", "4") + " : " + f("x<sup>2</sup>", "8"), f("x", "4") + " · " + f("8", "x<sup>2</sup>")], ["", "<b>" + f("2", "x") + "</b>"]]))}
${karte("Bruchgleichung", "mit dem Hauptnenner malnehmen", kl("D = ℝ \\ {0; −2}") + zg([[f("3", "x"), f("6", "x + 2")], ["3(x + 2)", "6x"], ["3x + 6", "6x"], ["6", "3x"], ["x", "<b>2</b>"]]) + kl("Probe: " + f("3", "2") + " = " + f("6", "4") + " ✓"))}
</div><p class="merke">Reihenfolge beim Rechnen: 1. Definitionsmenge bestimmen. 2. Zähler und Nenner faktorisieren. 3. Kürzen – nur gemeinsame Faktoren, nie einzelne Summanden. 4. Am Ende prüfen, ob die Lösung in der Definitionsmenge liegt.</p>`, "math.mistudia.com/bruchterme");
})();

// ==================== 21.12.2026 (Wunsch Markus): Quadratische Funktionen, Potenzfunktionen für Google Bilder ====================
// Kleines Koordinatensystem mit Funktionsgraphen: F = [{ f, c, w?, dash?, lbl?, lx?, ly? }], Bereich x0..x1, y0..y1, S = Pixel je Einheit
const plot = (F, o) => {
  const { x0, x1, y0, y1, S } = o, W = (x1 - x0) * S + 30, H = (y1 - y0) * S + 30, px = x => 15 + (x - x0) * S, py = y => 15 + (y1 - y) * S;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:0 auto">`;
  for(let i = Math.ceil(x0); i <= x1; i++) s += `<line x1="${px(i)}" y1="${py(y0)}" x2="${px(i)}" y2="${py(y1)}" stroke="#e2e8f0"/>`;
  for(let j = Math.ceil(y0); j <= y1; j++) s += `<line x1="${px(x0)}" y1="${py(j)}" x2="${px(x1)}" y2="${py(j)}" stroke="#e2e8f0"/>`;
  s += `<path d="M${px(x0)} ${py(0)}H${px(x1)}M${px(0)} ${py(y0)}V${py(y1)}" stroke="#1e293b" stroke-width="1.8"/><path d="M${px(x1) + 9} ${py(0)}l-8 -4v8zM${px(0)} ${py(y1) - 9}l-4 8h8z" fill="#1e293b"/>`;
  s += `<text x="${px(x1) + 2}" y="${py(0) + 17}" font-size="14" font-style="italic">x</text><text x="${px(0) + 7}" y="${py(y1) - 1}" font-size="14" font-style="italic">y</text>`;
  if(o.ticks !== false){ for(let i = Math.ceil(x0); i <= x1; i++) if(i) s += `<text x="${px(i)}" y="${py(0) + 14}" font-size="11" text-anchor="middle" fill="#64748b">${i}</text>`;
    for(let j = Math.ceil(y0); j <= y1; j++) if(j) s += `<text x="${px(0) - 5}" y="${py(j) + 4}" font-size="11" text-anchor="end" fill="#64748b">${j}</text>`; }
  F.forEach(g => {
    let d = "", pen = false;
    for(let k = 0; k <= 400; k++){ const x = x0 + (x1 - x0) * k / 400, y = g.f(x);
      if(!isFinite(y) || y < y0 - 0.5 || y > y1 + 0.5){ pen = false; continue; }
      d += (pen ? "L" : "M") + px(x).toFixed(1) + " " + py(y).toFixed(1); pen = true; }
    s += `<path d="${d}" fill="none" stroke="${g.c}" stroke-width="${g.w || 3}"${g.dash ? ' stroke-dasharray="7 5"' : ""} stroke-linecap="round"/>`;
    if(g.lbl) s += `<text x="${px(g.lx)}" y="${py(g.ly)}" font-size="15" font-weight="800" fill="${g.c}"${g.anchor ? ` text-anchor="${g.anchor}"` : ""}>${g.lbl}</text>`;
  });
  (o.pts || []).forEach(p => { s += `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="5.5" fill="${p[2] || "#fde047"}" stroke="#1e293b" stroke-width="2"/>` + (p[3] ? `<text x="${px(p[0]) + (p[4] || 9)}" y="${py(p[1]) + (p[5] || -9)}" font-size="14" font-weight="700">${p[3]}</text>` : ""); });
  return s + (o.extra ? o.extra(px, py) : "") + "</svg>";
};
const QFS = (() => {
  // Legende unter dem Graphen (statt Beschriftung im Graphen – überdeckt sonst die Kurven)
  const leg = L => `<div class="lgd">${L.map(([c, t, d]) => `<span><svg width="34" height="10"><line x1="2" y1="5" x2="32" y2="5" stroke="${c}" stroke-width="3.5"${d ? ' stroke-dasharray="6 4"' : ""}/></svg><b style="color:${c}">${t}</b></span>`).join("")}</div>`;
  const g1 = plot([{ f: x => x * x, c: "#94a3b8", dash: true }, { f: x => (x - 2) * (x - 2) - 1, c: "#1d4ed8" }],
    { x0: -3, x1: 5, y0: -2, y1: 6, S: 46, pts: [[0, 0, "#e2e8f0"], [2, -1, "#fde047", "S(2 | −1)", 10, 18]],
      extra: (px, py) => `<path d="M${px(0)} ${py(0) - 2}H${px(2) - 6}" stroke="#c2410c" stroke-width="3"/><path d="M${px(2)} ${py(0) - 2}V${py(-1) + 10}" stroke="#16a34a" stroke-width="3"/><path d="M${px(2) - 5} ${py(-1) + 10}l5 8 5 -8z" fill="#16a34a"/><path d="M${px(2) - 6} ${py(0) - 7}l8 5 -8 5z" fill="#c2410c"/>` });
  const g2 = plot([{ f: x => x * x, c: "#94a3b8", dash: true }, { f: x => 2 * x * x, c: "#16a34a" }, { f: x => 0.5 * x * x, c: "#ea580c" }, { f: x => -x * x, c: "#dc2626" }],
    { x0: -3, x1: 3, y0: -4, y1: 5, S: 40, pts: [[0, 0]] });
  const css = `<style>.qg{display:grid;grid-template-columns:1fr 1fr;gap:14px}.qg .karte h3{text-align:center}.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.lgd span{display:inline-flex;align-items:center;gap:6px}</style>`;
  return seite("Quadratische Funktionen – Scheitelpunktform, Verschieben und Strecken", "Scheitelpunktform: y = a · (x − d)² + e &nbsp;·&nbsp; Scheitelpunkt S(d | e) &nbsp;·&nbsp; a = Streckfaktor", css + `
<div class="qg"><div class="karte"><h3>Verschieben: d nach rechts, e nach oben</h3>${g1}${leg([["#94a3b8", "y = x²", 1], ["#1d4ed8", "y = (x − 2)² − 1"]])}<div class="lgd"><b style="color:#c2410c">→ 2 nach rechts</b><b style="color:#16a34a">↓ 1 nach unten</b></div></div>
<div class="karte"><h3>Strecken, Stauchen, Spiegeln mit a</h3>${g2}${leg([["#16a34a", "y = 2x² · |a| &gt; 1: schmaler"], ["#ea580c", "y = 0,5x² · |a| &lt; 1: breiter"], ["#dc2626", "y = −x² · a &lt; 0: nach unten offen"]])}</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Scheitelpunkt ablesen", "y = a · (x − d)² + e → S(d | e)", zg([["y = 3(x − 4)² + 5", "S(4 | 5)", "→"], ["y = (x + 3)² − 2", "S(−3 | −2)", "→"]]) + kl("Achtung: + 3 in der Klammer heißt d = −3", "#b91c1c"))}
${karte("Quadratische Ergänzung", "allgemeine Form → Scheitelpunktform", zg([["y", "x² − 4x + 3"], ["", "(x² − 4x + 4) − 4 + 3"], ["", "<b>(x − 2)² − 1</b>"]]) + kl("also S(2 | −1)"))}
${karte("Nullstellen aus der Scheitelpunktform", "y = 0 setzen", zg([["0", "(x − 2)² − 1"], ["(x − 2)²", "1"], ["x − 2", "1", "= ±"], ["x", "<b>1</b> oder <b>3</b>"]]))}
${karte("Was a verrät", "a &gt; 0: Tiefpunkt &nbsp; a &lt; 0: Hochpunkt", kl("y = −2(x − 1)² + 8: nach unten offen, schmaler, Hochpunkt S(1 | 8)") + kl("Wertemenge: y ≤ 8"))}
</div><p class="merke">In der Scheitelpunktform liest du alles direkt ab: d verschiebt nach rechts (Vorzeichen umdrehen!), e nach oben, a entscheidet über Öffnung und Breite. Die Parabel ist immer symmetrisch zur senkrechten Geraden x = d durch den Scheitelpunkt.</p>`, "math.mistudia.com/quadratisch");
})();
const PFN = (() => {
  // Legende unter dem Graphen (statt Beschriftung im Graphen – überdeckt sonst die Kurven)
  const leg = L => `<div class="lgd">${L.map(([c, t, d]) => `<span><svg width="34" height="10"><line x1="2" y1="5" x2="32" y2="5" stroke="${c}" stroke-width="3.5"${d ? ' stroke-dasharray="6 4"' : ""}/></svg><b style="color:${c}">${t}</b></span>`).join("")}</div>`;
  const P = (x, n) => Math.pow(x, n), O = { x0: -2.5, x1: 2.5, y0: -3, y1: 3, S: 44 };
  const ga = plot([{ f: x => x * x, c: "#1d4ed8" }, { f: x => P(x, 4), c: "#16a34a" }], { ...O, pts: [[-1, 1], [1, 1], [0, 0]] });
  const gb = plot([{ f: x => x, c: "#94a3b8", dash: true }, { f: x => P(x, 3), c: "#1d4ed8" }, { f: x => P(x, 5), c: "#16a34a" }], { ...O, pts: [[-1, -1], [1, 1], [0, 0]] });
  const gc = plot([{ f: x => 1 / x, c: "#1d4ed8" }, { f: x => 1 / (x * x), c: "#16a34a" }], { ...O, pts: [[1, 1]] });
  const gd = plot([{ f: x => x >= 0 ? Math.sqrt(x) : NaN, c: "#1d4ed8" }, { f: x => Math.cbrt(x), c: "#16a34a" }], { ...O, y0: -2, y1: 2.5, pts: [[0, 0], [1, 1]] });
  const k = (h, g, t, L) => `<div class="karte"><h3>${h}</h3>${g}${leg(L)}<div class="f" style="font-size:18px;line-height:1.45;margin-top:4px">${t}</div></div>`;
  return seite("Potenzfunktionen y = xⁿ – Graphen und Eigenschaften", "y = a · xⁿ &nbsp;·&nbsp; Der Exponent n entscheidet über die Form des Graphen", `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.lgd span{display:inline-flex;align-items:center;gap:6px}</style><div class="gitter">
${k("n gerade (2, 4, 6 …)", ga, "achsensymmetrisch zur y-Achse · gemeinsame Punkte (−1 | 1), (0 | 0), (1 | 1) · Wertemenge y ≥ 0", [["#1d4ed8", "y = x²"], ["#16a34a", "y = x⁴"]])}
${k("n ungerade (1, 3, 5 …)", gb, "punktsymmetrisch zum Ursprung · gemeinsame Punkte (−1 | −1), (0 | 0), (1 | 1) · Wertemenge ganz ℝ", [["#94a3b8", "y = x", 1], ["#1d4ed8", "y = x³"], ["#16a34a", "y = x⁵"]])}
${k("n negativ: Hyperbeln", gc, "x ≠ 0 (Definitionslücke) · Asymptoten: x-Achse und y-Achse · y = x⁻¹ = " + f("1", "x"), [["#1d4ed8", "y = x⁻¹"], ["#16a34a", "y = x⁻²"]])}
${k("n als Bruch: Wurzelfunktionen", gd, "y = x<sup>½</sup> = √x nur für x ≥ 0 · y = x<sup>⅓</sup> = ∛x · gemeinsamer Punkt (1 | 1)", [["#1d4ed8", "y = √x"], ["#16a34a", "y = ∛x"]])}
</div><p class="merke">Alle Potenzfunktionen y = xⁿ gehen durch (1 | 1). Je größer n, desto flacher verläuft der Graph zwischen −1 und 1 und desto steiler außerhalb. Der Faktor a streckt (|a| &gt; 1), staucht (|a| &lt; 1) oder spiegelt an der x-Achse (a &lt; 0).</p>`, "math.mistudia.com/polynom");
})();

// ==================== 21.12.2026 (Wunsch Markus): Exponential-/Logarithmusfunktionen, Thales und Winkel am Kreis für Google Bilder ====================
const EXL = (() => {
  const leg = L => `<div class="lgd">${L.map(([c, t, d]) => `<span><svg width="34" height="10"><line x1="2" y1="5" x2="32" y2="5" stroke="${c}" stroke-width="3.5"${d ? ' stroke-dasharray="6 4"' : ""}/></svg><b style="color:${c}">${t}</b></span>`).join("")}</div>`;
  const g = plot([{ f: x => x, c: "#94a3b8", dash: true, w: 2 }, { f: x => Math.pow(2, x), c: "#1d4ed8" }, { f: x => Math.pow(0.5, x), c: "#ea580c" }, { f: x => x > 0 ? Math.log2(x) : NaN, c: "#16a34a" }],
    { x0: -3, x1: 5, y0: -3, y1: 5, S: 46, pts: [[0, 1, "#fde047", "(0 | 1)", -64, -8], [1, 0, "#fde047", "(1 | 0)", 8, 20]] });
  const css = `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.lgd span{display:inline-flex;align-items:center;gap:6px}.eg2{display:grid;grid-template-columns:420px 1fr;gap:14px;align-items:start}</style>`;
  return seite("Exponential- und Logarithmusfunktionen – Graphen, Wachstum, Zerfall", "y = a · b<sup>x</sup> (Exponentialfunktion) &nbsp;·&nbsp; y = log<sub>b</sub> x (Logarithmusfunktion, ihre Umkehrfunktion)", css + `
<div class="eg2"><div class="karte"><h3>Graphen</h3>${g}${leg([["#1d4ed8", "y = 2<sup>x</sup>"], ["#ea580c", "y = 0,5<sup>x</sup>"], ["#16a34a", "y = log<sub>2</sub> x"], ["#94a3b8", "y = x", 1]])}</div>
<div style="display:flex;flex-direction:column;gap:14px">
${karte("Exponentialfunktion y = a · b<sup>x</sup>", "b &gt; 1: Wachstum &nbsp; 0 &lt; b &lt; 1: Abnahme", kl("geht durch (0 | a) · immer y &gt; 0 · Asymptote: x-Achse"))}
${karte("Logarithmusfunktion y = log<sub>b</sub> x", "Spiegelbild an y = x", kl("nur für x &gt; 0 · geht durch (1 | 0) · Asymptote: y-Achse"))}
${karte("Exponentialgleichung lösen", "b<sup>x</sup> = c → x = log<sub>b</sub> c", zg([["2<sup>x</sup>", "32"], ["x", "log<sub>2</sub> 32 = <b>5</b>"]]) + zg([["3<sup>x</sup>", "20"], ["x", f("ln 20", "ln 3")], ["", "<b>2,73</b>", "≈"]]))}
</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Prozentuales Wachstum", "K(t) = K<sub>0</sub> · (1 + " + f("p", "100") + ")<sup>t</sup>", kl("1000 € mit 5 % Zinsen, 10 Jahre") + zg([["K(10)", "1000 € · 1,05<sup>10</sup>"], ["", "<b>1628,89 €</b>", "≈"]]))}
${karte("Zerfall und Halbwertszeit", "N(t) = N<sub>0</sub> · (" + f("1", "2") + ")<sup>t : T</sup>", kl("80 g, Halbwertszeit T = 5 Jahre, nach 15 Jahren") + zg([["N(15)", "80 g · (" + f("1", "2") + ")<sup>3</sup>"], ["", "<b>10 g</b>"]]))}
${karte("Verdopplungszeit", "b<sup>t</sup> = 2 → t = " + f("ln 2", "ln b"), kl("Wachstum 5 % pro Jahr, also b = 1,05") + zg([["t", f("ln 2", "ln 1,05")], ["", "<b>14,2 Jahre</b>", "≈"]]))}
${karte("Logarithmus – was er bedeutet", "log<sub>b</sub> c = x &nbsp;⇔&nbsp; b<sup>x</sup> = c", kl("log<sub>10</sub> 1000 = 3, weil 10<sup>3</sup> = 1000") + kl("log<sub>2</sub> 8 = 3, weil 2<sup>3</sup> = 8") + kl("ln = Logarithmus zur Basis e ≈ 2,718"))}
</div><p class="merke">Exponentialfunktion und Logarithmusfunktion zur gleichen Basis machen sich gegenseitig rückgängig: log<sub>b</sub>(b<sup>x</sup>) = x. Darum sind ihre Graphen spiegelbildlich zur Geraden y = x. Bei Wachstum wird in gleichen Zeitabschnitten immer mit dem gleichen Faktor malgenommen.</p>`, "math.mistudia.com/exponential");
})();
const THK = (() => {
  const B = "#1e293b", Bl = "#1d4ed8", Or = "#ea580c", Gr = "#16a34a";
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  const L = (a, b, c, w) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c || B}" stroke-width="${w || 2.5}" stroke-linecap="round"/>`;
  const dot = (p, t, dx, dy) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${B}"/>` + (t ? `<text x="${(p[0] + (dx || 0)).toFixed(1)}" y="${(p[1] + (dy || 0)).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle">${t}</text>` : "");
  const bogen = (v, a, b, r, c, fill) => { const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]), a2 = Math.atan2(b[1] - v[1], b[0] - v[0]); let d = a2 - a1; while(d > Math.PI) d -= 2 * Math.PI; while(d < -Math.PI) d += 2 * Math.PI;
    const p1 = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)], p2 = [v[0] + r * Math.cos(a2), v[1] + r * Math.sin(a2)];
    return `<path d="M${v[0].toFixed(1)} ${v[1].toFixed(1)} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z" fill="${fill || "none"}" stroke="${c}" stroke-width="2"/>`; };
  const recht = (v, a, b, r) => { const am = Math.atan2(a[1] - v[1], a[0] - v[0]), bm = Math.atan2(b[1] - v[1], b[0] - v[0]), mid = Math.atan2(Math.sin(am) + Math.sin(bm), Math.cos(am) + Math.cos(bm));
    return bogen(v, a, b, r, B, "#fed7aa") + `<circle cx="${(v[0] + r * 0.45 * Math.cos(mid)).toFixed(1)}" cy="${(v[1] + r * 0.45 * Math.sin(mid)).toFixed(1)}" r="2.6" fill="${B}"/>`; };
  const svg = inner => `<svg viewBox="0 0 300 220" width="300" height="220" style="display:block;margin:0 auto">${inner}</svg>`;
  const kreis = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" stroke="${Bl}" stroke-width="2.5"/>`;
  // Thales
  const cx = 150, cy = 170, r = 120, A = [cx - r, cy], Bp = [cx + r, cy], C = P(cx, cy, r, 62);
  const thales = svg(`<path d="M${A[0]} ${cy} A${r} ${r} 0 0 1 ${Bp[0]} ${cy}" fill="#eff6ff" stroke="${Bl}" stroke-width="2.5"/>` + recht(C, A, Bp, 22) + L(A, Bp) + L(A, C) + L(C, Bp) + dot(A, "A", -4, 20) + dot(Bp, "B", 4, 20) + dot(C, "C", 6, -10) + dot([cx, cy], "M", 0, 20));
  // Mittelpunktswinkel / Umfangswinkel
  const m2 = [150, 115], R = 95, S1 = P(150, 115, R, 220), S2 = P(150, 115, R, 320), Q = P(150, 115, R, 95);
  const mw = svg(kreis(150, 115, R) + bogen(m2, S1, S2, 26, Or, "#fed7aa") + bogen(Q, S1, S2, 30, Gr, "#bbf7d0") + L(m2, S1, Or) + L(m2, S2, Or) + L(Q, S1, Gr) + L(Q, S2, Gr) + L(S1, S2, B, 2) + dot(m2, "M", 0, -10) + dot(Q, "", 0, 0) + dot(S1, "A", -10, 14) + dot(S2, "B", 10, 14) + `<text x="150" y="160" font-size="15" font-weight="800" text-anchor="middle" fill="${Or}">2α</text><text x="${Q[0].toFixed(1)}" y="${(Q[1] + 52).toFixed(1)}" font-size="15" font-weight="800" text-anchor="middle" fill="${Gr}">α</text>`);
  // Umfangswinkelsatz: zwei Punkte auf demselben Bogen
  const Q1 = P(150, 115, R, 60), Q2 = P(150, 115, R, 140);
  const uw = svg(kreis(150, 115, R) + bogen(Q1, S1, S2, 26, Gr, "#bbf7d0") + bogen(Q2, S1, S2, 26, Gr, "#bbf7d0") + L(Q1, S1, Gr) + L(Q1, S2, Gr) + L(Q2, S1, Gr) + L(Q2, S2, Gr) + L(S1, S2, B, 2) + dot(Q1) + dot(Q2) + dot(S1, "A", -10, 14) + dot(S2, "B", 10, 14) + `<text x="${(Q1[0] - 4).toFixed(1)}" y="${(Q1[1] + 40).toFixed(1)}" font-size="15" font-weight="800" fill="${Gr}">α</text><text x="${(Q2[0] + 12).toFixed(1)}" y="${(Q2[1] + 40).toFixed(1)}" font-size="15" font-weight="800" fill="${Gr}">α</text>`);
  // Sehnenviereck
  const V = [P(150, 115, R, 160), P(150, 115, R, 250), P(150, 115, R, 340), P(150, 115, R, 80)];
  const sv = svg(kreis(150, 115, R) + bogen(V[0], V[3], V[1], 24, Or, "#fed7aa") + bogen(V[2], V[1], V[3], 24, Gr, "#bbf7d0") + L(V[0], V[1]) + L(V[1], V[2]) + L(V[2], V[3]) + L(V[3], V[0]) + V.map((p, i) => dot(p, "ABCD"[i], [-14, -16, 14, 6][i], [4, 4, 6, -8][i])).join("") + `<text x="${(V[0][0] + 36).toFixed(1)}" y="${(V[0][1] + 6).toFixed(1)}" font-size="15" font-weight="800" fill="${Or}">α</text><text x="${(V[2][0] - 40).toFixed(1)}" y="${(V[2][1] - 4).toFixed(1)}" font-size="15" font-weight="800" fill="${Gr}">γ</text>`);
  // Tangente
  const T = P(150, 115, R, 50), tx = Math.cos(50 * Math.PI / 180), ty = Math.sin(50 * Math.PI / 180);
  const tg = svg(kreis(150, 115, R) + L([150, 115], T, Or) + L([T[0] - 120 * ty, T[1] - 120 * tx], [T[0] + 120 * ty, T[1] + 120 * tx], B) + recht(T, [150, 115], [T[0] + 60 * ty, T[1] + 60 * tx], 20) + dot([150, 115], "M", -4, 20) + dot(T, "P", 14, -8) + `<text x="${((150 + T[0]) / 2 - 12).toFixed(1)}" y="${((115 + T[1]) / 2 + 2).toFixed(1)}" font-size="15" font-weight="800" fill="${Or}">r</text><text x="${(T[0] + 70 * ty + 10).toFixed(1)}" y="${(T[1] + 70 * tx).toFixed(1)}" font-size="15" font-weight="800">t</text>`);
  const k = (h, g, t) => `<div class="karte"><h3>${h}</h3>${g}<div class="f" style="font-size:18px;line-height:1.45;margin-top:4px">${t}</div></div>`;
  return seite("Satz des Thales und Winkel am Kreis", "M = Mittelpunkt · r = Radius · Sehne = Strecke zwischen zwei Punkten auf dem Kreis", `<div class="gitter">
${k("Satz des Thales", thales, "Liegt C auf dem Halbkreis über AB, ist der Winkel bei C immer 90°. Umgekehrt: Jedes rechtwinklige Dreieck passt in einen Halbkreis über der Hypotenuse.")}
${k("Mittelpunktswinkel und Umfangswinkel", mw, "Der Mittelpunktswinkel ist doppelt so groß wie der Umfangswinkel über derselben Sehne: Mittelpunktswinkel = 2α. Beispiel: 2α = 100° → α = 50°.")}
${k("Umfangswinkelsatz", uw, "Alle Umfangswinkel über derselben Sehne AB (auf derselben Seite) sind gleich groß. Thales ist der Sonderfall: Sehne = Durchmesser, Mittelpunktswinkel 180° → α = 90°.")}
${k("Sehnenviereck", sv, "Alle vier Ecken liegen auf einem Kreis. Gegenüberliegende Winkel ergeben zusammen 180°: α + γ = 180°, β + δ = 180°. Beispiel: α = 110° → γ = 70°.")}
${k("Tangente und Radius", tg, "Die Tangente t berührt den Kreis in genau einem Punkt P und steht dort senkrecht auf dem Radius r.")}
<div class="karte"><h3>Thales im Einsatz</h3><div class="f" style="font-size:19px;line-height:1.5">Halbkreis mit Durchmesser AB = 10 cm, Punkt C mit AC = 6 cm.<br>Wegen Thales ist γ = 90°, also Pythagoras:</div>${zg([["BC", w("10<sup>2</sup> − 6<sup>2</sup>") + " cm"], ["", w("64") + " cm"], ["", "<b>8 cm</b>"]])}</div>
</div><p class="merke">Merke: Rechter Winkel ↔ Halbkreis (Thales). Gleiche Sehne ↔ gleiche Umfangswinkel. Mittelpunktswinkel = doppelter Umfangswinkel. Die Innenwinkel im Dreieck ergeben 180°, im Viereck 360°.</p>`, "math.mistudia.com/winkel");
})();

// ==================== 21.12.2026 (Wunsch Markus): Vektoren, Kurvendiskussion für Google Bilder ====================
const VEK = (() => {
  const v = (...x) => `<span class="vci">${x.map(z => `<span>${z}</span>`).join("")}</span>`;
  const A = n => `<span class="va">${n}</span>`;
  const S = 40, X0 = 40, Y0 = 210, px = x => X0 + x * S, py = y => Y0 - y * S;
  const pfeil = (a, b, c, t, tx, ty) => { const dx = px(b[0]) - px(a[0]), dy = py(b[1]) - py(a[1]), l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, ex = px(b[0]), ey = py(b[1]);
    return `<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${(ex - ux * 12).toFixed(1)}" y2="${(ey - uy * 12).toFixed(1)}" stroke="${c}" stroke-width="3.5"/><path d="M${ex} ${ey}L${(ex - ux * 14 - uy * 7).toFixed(1)} ${(ey - uy * 14 + ux * 7).toFixed(1)}L${(ex - ux * 14 + uy * 7).toFixed(1)} ${(ey - uy * 14 - ux * 7).toFixed(1)}Z" fill="${c}"/>` + (t ? t.split(" + ").map((n, k) => `<text x="${tx + k * 34}" y="${ty}" font-size="17" font-weight="800" fill="${c}">${n}</text><text x="${tx + k * 34 + 5}" y="${ty - 13}" font-size="12" font-weight="800" text-anchor="middle" fill="${c}">→</text>` + (k ? `<text x="${tx + k * 34 - 13}" y="${ty}" font-size="17" font-weight="800" fill="${c}">+</text>` : "")).join("") : ""); };
  let g = `<svg viewBox="0 0 300 240" width="300" height="240" style="display:block;margin:0 auto">`;
  for(let i = 0; i <= 6; i++) g += `<line x1="${px(i)}" y1="${py(0)}" x2="${px(i)}" y2="${py(5)}" stroke="#e2e8f0"/>`;
  for(let j = 0; j <= 5; j++) g += `<line x1="${px(0)}" y1="${py(j)}" x2="${px(6)}" y2="${py(j)}" stroke="#e2e8f0"/>`;
  g += `<path d="M${px(0)} ${py(0)}H${px(6) + 8}M${px(0)} ${py(0)}V${py(5) - 8}" stroke="#1e293b" stroke-width="1.8"/>`;
  g += pfeil([0, 0], [3, 1], "#1d4ed8", "a", px(1.6), py(0.3) + 20) + pfeil([3, 1], [4, 3], "#ea580c", "b", px(2.85), py(2.05)) + pfeil([0, 0], [1, 2], "#ea580c", "", 0, 0).replace('stroke-width="3.5"', 'stroke-width="2" stroke-dasharray="6 4"') + pfeil([1, 2], [4, 3], "#1d4ed8", "", 0, 0).replace('stroke-width="3.5"', 'stroke-width="2" stroke-dasharray="6 4"') + pfeil([0, 0], [4, 3], "#16a34a", "a + b", px(4.15), py(3.15));
  g += "</svg>";
  const css = `<style>.vci{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;border-left:2.5px solid currentColor;border-right:2.5px solid currentColor;border-radius:12px;padding:1px 8px;line-height:1.15;margin:0 2px}.va{position:relative;display:inline-block}.va::after{content:"→";position:absolute;left:50%;top:-0.72em;transform:translateX(-50%);font-size:0.62em;font-weight:700}.ve{display:grid;grid-template-columns:310px 1fr;gap:14px;align-items:start}</style>`;
  const a = A("a"), b = A("b"), u = A("u"), x = A("x"), p = A("p"), AB = `<span class="va">AB</span>`;
  return seite("Vektoren – Länge, Skalarprodukt, Winkel und Geraden", "Vektor = Pfeil mit Länge und Richtung · im Raum mit drei Koordinaten (x | y | z)", css + `
<div class="ve"><div class="karte"><h3>Addieren: Pfeile aneinanderhängen</h3>${g}<div class="f" style="font-size:20px;text-align:center">${v(3, 1)} + ${v(1, 2)} = ${v(4, 3)}</div></div>
<div class="gitter" style="grid-template-columns:1fr 1fr">
${karte("Vektor zwischen zwei Punkten", AB + " = B − A", kl("A(1 | 2 | 0), B(4 | 6 | 0)") + `<div class="f">${AB} = ${v(4 - 1, 6 - 2, 0)} = ${v(3, 4, 0)}</div>`)}
${karte("Länge (Betrag)", `<span style="font-size:22px">|${a}| = ${w("a₁² + a₂² + a₃²")}</span>`, `<div class="f">|${v(2, "−1", 2)}| = ${w("4 + 1 + 4")} = <b>3</b></div>`)}
${karte("Skalarprodukt", `<span style="font-size:18px">${a} · ${b} = a₁b₁ + a₂b₂ + a₃b₃</span>`, `<div class="f">${v(1, 2, 3)} · ${v(4, "−5", 2)} = 4 − 10 + 6 = <b>0</b></div>` + kl("Skalarprodukt 0 → die Vektoren stehen senkrecht", "#b91c1c"))}
${karte("Winkel zwischen Vektoren", `cos φ = ${f(`${a} · ${b}`, `|${a}| · |${b}|`)}`, `<div class="f">${a} = ${v(1, 0)}, ${b} = ${v(1, 1)}: cos φ = ${f("1", w("2"))} → φ = <b>45°</b></div>`)}
</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Geradengleichung (Parameterform)", `g: ${x} = ${p} + t · ${u}`, kl("durch A(1 | 2 | 0) und B(4 | 6 | 0): Stützvektor A, Richtungsvektor " + AB) + `<div class="f">g: ${x} = ${v(1, 2, 0)} + t · ${v(3, 4, 0)}</div>` + kl("Punktprobe P(7 | 10 | 0): t = 2 passt in allen Zeilen → P liegt auf g"))}
${karte("Kreuzprodukt (nur im Raum)", `${a} × ${b} = ${v("a₂b₃ − a₃b₂", "a₃b₁ − a₁b₃", "a₁b₂ − a₂b₁")}`, `<div class="f">${v(1, 0, 0)} × ${v(0, 1, 0)} = ${v(0, 0, 1)}</div>` + kl("Das Ergebnis steht senkrecht auf beiden Vektoren."))}
</div><p class="merke">Gleiche Länge und gleiche Richtung = gleicher Vektor, egal wo der Pfeil beginnt. Vektoren werden koordinatenweise addiert und mit einer Zahl malgenommen. Das Skalarprodukt ist eine Zahl, das Kreuzprodukt wieder ein Vektor.</p>`, "math.mistudia.com/vektoren");
})();
const KDI = (() => {
  const g = plot([{ f: x => x * x * x - 3 * x, c: "#1d4ed8", w: 3.5 }], { x0: -2.5, x1: 2.5, y0: -3, y1: 3, S: 62,
    pts: [[-1, 2, "#fde047", "H(−1 | 2)", -8, -12], [1, -2, "#fde047", "T(1 | −2)", -30, 26], [0, 0, "#86efac", "W(0 | 0)", 10, -10], [-Math.sqrt(3), 0, "#fecaca"], [Math.sqrt(3), 0, "#fecaca"]] });
  const css = `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.kd{display:grid;grid-template-columns:350px 1fr;gap:14px;align-items:start}.kt{border-collapse:collapse;font-size:18px;width:100%}.kt td{padding:5px 8px;border-bottom:1px solid #e2e8f0;vertical-align:top}.kt td:first-child{font-weight:800;color:#0d4a8f;white-space:nowrap}</style>`;
  return seite("Kurvendiskussion Schritt für Schritt – Beispiel f(x) = x³ − 3x", "f′ = 1. Ableitung (Steigung) · f″ = 2. Ableitung (Krümmung)", css + `
<div class="kd"><div class="karte"><h3>Graph</h3>${g}<div class="lgd"><b style="color:#a16207">● Hoch-/Tiefpunkt</b><b style="color:#15803d">● Wendepunkt</b><b style="color:#b91c1c">● Nullstelle</b></div></div>
<div class="karte"><h3>Ableitungen</h3><div class="f" style="font-size:22px;line-height:1.7">f(x) = x³ − 3x<br>f′(x) = 3x² − 3<br>f″(x) = 6x<br>f‴(x) = 6</div>
<table class="kt" style="margin-top:8px">
<tr><td>1. Symmetrie</td><td>nur ungerade Exponenten → punktsymmetrisch zum Ursprung</td></tr>
<tr><td>2. Nullstellen</td><td>x(x² − 3) = 0 → x = 0, x = ±${w("3")} ≈ ±1,73</td></tr>
<tr><td>3. Extrempunkte</td><td>f′(x) = 0 → x = ±1<br>f″(1) = 6 &gt; 0 → <b>Tiefpunkt T(1 | −2)</b><br>f″(−1) = −6 &lt; 0 → <b>Hochpunkt H(−1 | 2)</b></td></tr>
<tr><td>4. Wendepunkt</td><td>f″(x) = 0 → x = 0, f‴(0) ≠ 0 → <b>W(0 | 0)</b></td></tr>
</table></div></div>
<div class="gitter" style="margin-top:14px">
${karte("Monotonie (Vorzeichen von f′)", "f′ &gt; 0: steigt &nbsp; f′ &lt; 0: fällt", kl("steigt für x &lt; −1 und x &gt; 1, fällt für −1 &lt; x &lt; 1"))}
${karte("Krümmung (Vorzeichen von f″)", "f″ &gt; 0: links &nbsp; f″ &lt; 0: rechts", kl("rechtsgekrümmt für x &lt; 0, linksgekrümmt für x &gt; 0"))}
${karte("Verhalten im Unendlichen", "höchste Potenz entscheidet", kl("x → +∞: f(x) → +∞ &nbsp;·&nbsp; x → −∞: f(x) → −∞"))}
${karte("Merkregel für Extrempunkte", "f′(x) = 0 und f″(x) ≠ 0", kl("f″ &gt; 0 → Tiefpunkt (Linkskurve, wie ein lächelnder Mund)") + kl("f″ &lt; 0 → Hochpunkt (Rechtskurve)"))}
</div><p class="merke">Reihenfolge der Kurvendiskussion: Definitionsmenge → Symmetrie → Nullstellen → Ableitungen → Extrempunkte → Wendepunkte → Verhalten im Unendlichen → Graph zeichnen. Den y-Wert eines Punktes immer mit f(x) ausrechnen, nicht mit f′(x).</p>`, "math.mistudia.com/differential");
})();

// ==================== 21.12.2026 (Wunsch Markus): Gleichungssysteme, Integralrechnung für Google Bilder ====================
const GLS = (() => {
  const g = plot([{ f: x => 7 - x, c: "#1d4ed8" }, { f: x => 2 * x - 5, c: "#ea580c" }], { x0: -1, x1: 8, y0: -2, y1: 8, S: 30, pts: [[4, 3, "#fde047", "S(4 | 3)", 10, 18]] });
  const mini = (d1, d2) => `<svg viewBox="0 0 90 60" width="90" height="60" style="display:block;margin:0 auto 4px"><path d="M4 56H86M45 58V2" stroke="#94a3b8" stroke-width="1.5"/><path d="${d1}" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round"/><path d="${d2}" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"${d1 === d2 ? ' stroke-dasharray="7 6"' : ""}/></svg>`;
  const css = `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.g3{display:grid;grid-template-columns:repeat(3, 1fr);gap:12px}.g3 .zl{font-size:20px}.g3 .karte h3{font-size:18px}.gs{display:grid;grid-template-columns:330px 1fr;gap:14px;align-items:start}.an{display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;text-align:center;font-size:16px;line-height:1.3}.an b{display:block;font-size:18px}</style>`;
  const sys = `<div class="f" style="font-size:24px;line-height:1.6">I: &nbsp;x + y = 7<br>II: 2x − y = 5</div>`;
  return seite("Lineare Gleichungssysteme – drei Lösungsverfahren", "Beispiel für alle drei Verfahren: I: x + y = 7 und II: 2x − y = 5 &nbsp;·&nbsp; Lösung: x = 4, y = 3", css + `
<div class="gitter"><div class="karte"><h3>Gleichungssystem und Graph</h3>${sys}${g}<div class="lgd"><b style="color:#1d4ed8">I: y = 7 − x</b><b style="color:#ea580c">II: y = 2x − 5</b></div></div>
<div style="display:flex;flex-direction:column;gap:14px"><div class="karte"><h3>Wie viele Lösungen?</h3><div class="an"><div>${mini("M10 56L80 6", "M10 10L80 52")}<b style="color:#16a34a">genau eine</b>Geraden schneiden sich</div><div>${mini("M6 46L70 6", "M20 56L84 16")}<b style="color:#dc2626">keine</b>Geraden sind parallel</div><div>${mini("M10 52L80 8", "M10 52L80 8")}<b style="color:#7c3aed">unendlich viele</b>Geraden sind gleich</div></div></div>
<div class="karte"><h3>Welches Verfahren wann?</h3><div class="f" style="font-size:18px;line-height:1.55"><b>Einsetzen:</b> eine Gleichung ist schon nach x oder y aufgelöst.<br><b>Gleichsetzen:</b> beide Gleichungen sind nach derselben Variablen aufgelöst.<br><b>Addieren:</b> eine Variable hat entgegengesetzte Zahlen davor (+y und −y).<br><b>Probe:</b> 4 + 3 = 7 ✓ und 2 · 4 − 3 = 5 ✓</div></div></div></div>
<div class="g3" style="margin-top:14px">
<div class="karte"><h3>Einsetzungsverfahren</h3>${kl("I nach y auflösen: y = 7 − x, in II einsetzen")}${zg([["2x − (7 − x)", "5"], ["3x − 7", "5"], ["3x", "12"], ["x", "<b>4</b>"], ["y", "7 − 4 = <b>3</b>"]])}</div>
<div class="karte"><h3>Gleichsetzungsverfahren</h3>${kl("beide nach y auflösen und gleichsetzen")}${zg([["7 − x", "2x − 5"], ["12", "3x"], ["x", "<b>4</b>"], ["y", "7 − 4 = <b>3</b>"]])}</div>
<div class="karte"><h3>Additionsverfahren</h3>${kl("I + II: y fällt weg")}${zg([["(x + y) + (2x − y)", "7 + 5"], ["3x", "12"], ["x", "<b>4</b>"], ["y", "7 − 4 = <b>3</b>"]])}</div>
</div><p class="merke">Alle drei Verfahren führen zur selben Lösung: dem Schnittpunkt der beiden Geraden. Ziel ist immer, eine Variable verschwinden zu lassen, damit nur noch eine Gleichung mit einer Unbekannten übrig bleibt.</p>`, "math.mistudia.com/gleichungssysteme");
})();
const INT = (() => {
  const I = (a, b) => `<span class="ig"><span class="is">∫</span><span class="il"><span>${b}</span><span>${a}</span></span></span>`;
  const E = (t, a, b) => `[${t}]<span class="il" style="vertical-align:middle"><span>${b}</span><span>${a}</span></span>`;
  const g = plot([{ f: x => x * x, c: "#1d4ed8" }], { x0: -1, x1: 3.6, y0: -0.5, y1: 9.5, S: 34, ticks: true,
    extra: (px, py) => { let d = `M${px(0)} ${py(0)}`; for(let k = 0; k <= 60; k++){ const x = 3 * k / 60; d += `L${px(x).toFixed(1)} ${py(x * x).toFixed(1)}`; } d += `L${px(3)} ${py(0)}Z`;
      return `<path d="${d}" fill="#93c5fd" fill-opacity="0.55" stroke="none"/><text x="${px(2.25)}" y="${py(1.0)}" font-size="20" font-weight="800" fill="#1e3a8a" text-anchor="middle">A = 9</text>`; } });
  const css = `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:17px;margin-top:6px}.ig{display:inline-flex;align-items:center;vertical-align:middle}.is{font-size:1.7em;line-height:1;font-family:"DejaVu Serif",Georgia,serif}.il{display:inline-flex;flex-direction:column;justify-content:space-between;font-size:.55em;line-height:1.05;height:2.4em;margin-left:1px}.it{display:grid;grid-template-columns:420px 1fr;gap:14px;align-items:start}.st{border-collapse:collapse;font-size:20px;width:100%}.st td{padding:5px 10px;border-bottom:1px solid #e2e8f0}.st th{text-align:left;padding:4px 10px;font-size:16px;color:#475569}</style>`;
  return seite("Integralrechnung – Stammfunktionen und Flächen", "F = Stammfunktion von f, also F′ = f &nbsp;·&nbsp; das bestimmte Integral misst die Fläche zwischen Graph und x-Achse", css + `
<div class="it"><div class="karte"><h3>Fläche unter f(x) = x² von 0 bis 3</h3>${g}<div class="f" style="font-size:21px;text-align:center;margin-top:6px">${I(0, 3)} x² dx = ${E(f("x³", "3"), 0, 3)} = 9 − 0 = <b>9</b></div></div>
<div class="karte"><h3>Wichtige Stammfunktionen (+ C)</h3><table class="st"><tr><th>f(x)</th><th>F(x)</th></tr>
<tr><td>k (Zahl)</td><td>k · x</td></tr><tr><td>xⁿ (n ≠ −1)</td><td>${f("xⁿ⁺¹", "n + 1")}</td></tr><tr><td>${f("1", "x")}</td><td>ln |x|</td></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>sin x</td><td>−cos x</td></tr><tr><td>cos x</td><td>sin x</td></tr></table>
<div class="f" style="font-size:17px;margin-top:6px">Faktor- und Summenregel: Zahlen vor dem x bleiben stehen, Summen gliedweise integrieren.</div></div></div>
<div class="gitter" style="margin-top:14px">
${karte("Hauptsatz", `${I("a", "b")} f(x) dx = F(b) − F(a)`, `<div class="f">${I(1, 2)} (2x + 1) dx = ${E("x² + x", 1, 2)}</div>` + zg([["", "(4 + 2) − (1 + 1)"], ["", "<b>4</b>"]]))}
${karte("Fläche unter der x-Achse", "Integral negativ → Betrag nehmen", `<div class="f">${I(0, 2)} (x² − 4) dx = ${E(f("x³", "3") + " − 4x", 0, 2)}</div>` + zg([["", f("8", "3") + " − 8"], ["", "−" + f("16", "3")]]) + kl("Fläche A = " + f("16", "3") + " ≈ 5,33"))}
${karte("Fläche zwischen zwei Graphen", `A = ${I("a", "b")} (f(x) − g(x)) dx`, kl("f(x) = x, g(x) = x², Schnittstellen 0 und 1") + `<div class="f">A = ${I(0, 1)} (x − x²) dx = ${f("1", "2")} − ${f("1", "3")} = <b>${f("1", "6")}</b></div>`)}
${karte("Probe durch Ableiten", "F′(x) = f(x)", kl("F(x) = " + f("x³", "3") + " + 2x → F′(x) = x² + 2 ✓") + kl("Die Konstante C fällt beim Ableiten weg."))}
</div><p class="merke">Integrieren ist die Umkehrung des Ableitens. Liegt ein Teil der Fläche unter der x-Achse, zuerst die Nullstellen bestimmen und jedes Teilstück einzeln mit Betrag berechnen – sonst heben sich Flächen gegenseitig auf.</p>`, "math.mistudia.com/integral");
})();

// ==================== 21.12.2026 (Wunsch Markus): Binomialverteilung, Normalverteilung für Google Bilder ====================
const BIV = (() => {
  const C = (n, k) => { let r = 1; for(let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const P = Array.from({ length: 11 }, (_, k) => C(10, k) * Math.pow(0.3, k) * Math.pow(0.7, 10 - k));
  const W = 460, H = 260, L = 44, B = 225, sx = 36, sy = 700;
  let g = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:0 auto">`;
  [0, 0.1, 0.2, 0.3].forEach(v => { g += `<line x1="${L}" y1="${B - v * sy}" x2="${W - 10}" y2="${B - v * sy}" stroke="#e2e8f0"/><text x="${L - 6}" y="${B - v * sy + 4}" font-size="12" text-anchor="end" fill="#64748b">${Math.round(v * 100)} %</text>`; });
  P.forEach((p, k) => { const x = L + 8 + k * sx; g += `<rect x="${x}" y="${(B - p * sy).toFixed(1)}" width="${sx - 6}" height="${(p * sy).toFixed(1)}" fill="${k === 3 ? "#f59e0b" : k <= 2 ? "#93c5fd" : "#bfdbfe"}" stroke="#1d4ed8" stroke-width="1.2"/><text x="${x + (sx - 6) / 2}" y="${B + 16}" font-size="13" text-anchor="middle">${k}</text>`; });
  const ex = L + 8 + 3 * sx + (sx - 6) / 2;
  g += `<line x1="${L}" y1="${B}" x2="${W - 10}" y2="${B}" stroke="#1e293b" stroke-width="1.8"/><text x="${W - 10}" y="${B + 34}" font-size="13" text-anchor="end" font-style="italic">k (Anzahl Treffer)</text>`;
  g += `<text x="${ex}" y="${(B - P[3] * sy - 8).toFixed(1)}" font-size="13" font-weight="800" text-anchor="middle" fill="#b45309">26,7 %</text></svg>`;
  const css = `<style>.lgd{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:16px;margin-top:6px}.lgd i{display:inline-block;width:16px;height:12px;border:1.5px solid #1d4ed8;margin-right:6px;vertical-align:middle}.bv{display:grid;grid-template-columns:510px 1fr;gap:14px;align-items:start}.vci{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 2px}</style>`;
  return seite("Binomialverteilung – Formel, Histogramm, Erwartungswert", "Bernoulli-Kette: n Versuche, jeweils Treffer mit Wahrscheinlichkeit p · X = Anzahl der Treffer · Beispiel: n = 10, p = 0,3", css + `
<div class="bv"><div class="karte"><h3>Histogramm für n = 10, p = 0,3</h3>${g}<div class="lgd"><span><i style="background:#f59e0b"></i>P(X = 3)</span><span><i style="background:#93c5fd"></i>P(X ≤ 2)</span></div></div>
<div style="display:flex;flex-direction:column;gap:14px">
${karte("Bernoulli-Formel", `<span style="font-size:22px">P(X = k) = ` + `<span style="font-size:22px">(<span class="vci" style="border:0;padding:0 2px">${"<span>n</span><span>k</span>"}</span>)</span>` + " · p<sup>k</sup> · (1 − p)<sup>n − k</sup></span>", zg([["P(X = 3)", "120 · 0,3<sup>3</sup> · 0,7<sup>7</sup>"], ["", "<b>26,7 %</b>", "≈"]]))}
${karte("Erwartungswert und Streuung", "μ = n · p<br>σ = " + w("n · p · (1 − p)"), zg([["μ", "10 · 0,3 = <b>3</b>"], ["σ", w("2,1") + " ≈ <b>1,45</b>"]]))}
</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Höchstens: aufsummieren", '<span style="font-size:21px">P(X ≤ k) = P(X = 0) + … + P(X = k)</span>', zg([["P(X ≤ 2)", "2,82 % + 12,11 % + 23,35 %"], ["", "<b>38,3 %</b>", "≈"]]))}
${karte("Mindestens einmal: Gegenereignis", "P(X ≥ 1) = 1 − P(X = 0)", zg([["P(X ≥ 1)", "1 − 0,7<sup>10</sup>"], ["", "<b>97,2 %</b>", "≈"]]))}
${karte("Wann ist es binomialverteilt?", "nur zwei Ergebnisse, p bleibt gleich", kl("Treffer / kein Treffer · Versuche unabhängig voneinander · feste Anzahl n") + kl("Beispiele: Würfeln auf die 6, Ziehen mit Zurücklegen, Ja/Nein-Umfragen", "#475569"))}
${karte("Binomialkoeffizient", `<span style="font-size:22px">(<span class="vci" style="border:0;padding:0 2px"><span>n</span><span>k</span></span>)</span> = ` + f("n!", "k! · (n − k)!"), `<div class="f"><span>(<span class="vci" style="border:0;padding:0 2px"><span>10</span><span>3</span></span>)</span> = ${f("10 · 9 · 8", "3 · 2 · 1")} = <b>120</b></div>` + kl("Anzahl der Pfade mit genau k Treffern"))}
</div><p class="merke">Die Säulen sind am höchsten in der Nähe des Erwartungswerts μ = n · p. Für „höchstens“ addierst du die Säulen bis k, für „mindestens“ rechnest du meist mit dem Gegenereignis: P(X ≥ k) = 1 − P(X ≤ k − 1).</p>`, "math.mistudia.com/binomial");
})();
const NOV = (() => {
  const W = 560, H = 370, L = 20, B = 320, mu = 100, s = 15, sx = 5.2, sy = 7200, X = x => L + (x - 55) * sx, Y = y => B - y * sy;
  const phi = x => Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  const area = (a, b, c) => { let d = `M${X(a)} ${B}`; for(let x = a; x <= b + 1e-9; x += 0.5) d += `L${X(x).toFixed(1)} ${Y(phi(x)).toFixed(1)}`; return `<path d="${d}L${X(b)} ${B}Z" fill="${c}"/>`; };
  let g = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:0 auto">`;
  g += area(55, 145, "#e0f2fe") + area(70, 130, "#bae6fd") + area(85, 115, "#7dd3fc");
  let d = ""; for(let x = 55; x <= 145; x += 0.5) d += (d ? "L" : "M") + X(x).toFixed(1) + " " + Y(phi(x)).toFixed(1);
  g += `<path d="${d}" fill="none" stroke="#1d4ed8" stroke-width="3"/><line x1="${L}" y1="${B}" x2="${W - 10}" y2="${B}" stroke="#1e293b" stroke-width="1.8"/>`;
  [55, 70, 85, 100, 115, 130, 145].forEach((x, i) => { g += `<line x1="${X(x)}" y1="${B}" x2="${X(x)}" y2="${B + 5}" stroke="#1e293b"/><text x="${X(x)}" y="${B + 20}" font-size="13" text-anchor="middle">${x}</text><text x="${X(x)}" y="${B + 38}" font-size="12" text-anchor="middle" fill="#475569">${["μ − 3σ", "μ − 2σ", "μ − σ", "μ", "μ + σ", "μ + 2σ", "μ + 3σ"][i]}</text>`; });
  g += `<line x1="${X(100)}" y1="${B}" x2="${X(100)}" y2="${Y(phi(100))}" stroke="#1e293b" stroke-dasharray="5 4"/>`;
  const br = (a, b, yy, t) => `<path d="M${X(a)} ${yy}V${yy - 6}H${X(b)}V${yy}" fill="none" stroke="#0c4a6e" stroke-width="1.5"/><text x="${X((a + b) / 2)}" y="${yy - 10}" font-size="14" font-weight="800" text-anchor="middle" fill="#0c4a6e">${t}</text>`;
  g += br(85, 115, 112, "68,3 %") + br(70, 130, 80, "95,4 %") + br(55, 145, 48, "99,7 %") + "</svg>";
  const css = `<style>.nv{display:grid;grid-template-columns:600px 1fr;gap:14px;align-items:start}</style>`;
  return seite("Normalverteilung – Glockenkurve, Sigma-Regeln, Standardisieren", "μ = Erwartungswert (Mitte) · σ = Standardabweichung (Breite) · Beispiel: Intelligenzquotient mit μ = 100, σ = 15", css + `
<div class="nv"><div class="karte"><h3>Glockenkurve und Sigma-Regeln</h3>${g}</div>
<div style="display:flex;flex-direction:column;gap:14px">
${karte("Standardisieren", "z = " + f("x − μ", "σ"), kl("Wie viel Prozent haben höchstens 115?") + zg([["z", f("115 − 100", "15") + " = 1"], ["P(X ≤ 115)", "Φ(1) ≈ <b>84,1 %</b>"]]))}
${karte("Mehr als …: Gegenwahrscheinlichkeit", '<span style="font-size:23px">P(X &gt; x) = 1 − P(X ≤ x)</span>', zg([["P(X &gt; 130)", "1 − Φ(2)"], ["", "<b>2,3 %</b>", "≈"]]))}
</div></div>
<div class="gitter" style="margin-top:14px">
${karte("Dichtefunktion", "φ(x) = " + f("1", "σ · " + w("2π")) + " · e<sup>−(x − μ)² : (2σ²)</sup>", kl("Gesamtfläche unter der Kurve = 1 = 100 %") + kl("symmetrisch zu x = μ, Wendepunkte bei μ ± σ"))}
${karte("Näherung der Binomialverteilung", "μ = n · p<br>σ = " + w("n · p · (1 − p)"), kl("Faustregel: brauchbar, wenn σ &gt; 3 (Laplace-Bedingung)") + kl("n = 100, p = 0,5 → μ = 50, σ = 5"))}
</div><p class="merke">Wahrscheinlichkeiten sind Flächen unter der Glockenkurve. Etwa zwei Drittel aller Werte liegen innerhalb einer Standardabweichung um den Mittelwert, 95 % innerhalb von zwei. Für jede Normalverteilung hilft das Standardisieren mit z: Dann reicht eine einzige Tabelle Φ(z).</p>`, "math.mistudia.com/normalverteilung");
})();

// ==================== 21.12.2026 (Wunsch Markus): Kombinatorik, Sinus- und Kosinussatz für Google Bilder ====================
const KOM = (() => {
  const urne = (zur) => `<svg viewBox="0 0 70 60" width="70" height="60" style="float:right;margin-left:8px"><path d="M12 14h46l-6 40H18z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/><circle cx="26" cy="40" r="6" fill="#f87171"/><circle cx="40" cy="44" r="6" fill="#60a5fa"/><circle cx="34" cy="30" r="6" fill="#facc15"/><circle cx="46" cy="32" r="6" fill="#4ade80"/>${zur ? '<path d="M62 30 C 70 14, 60 2, 46 6" fill="none" stroke="#16a34a" stroke-width="2.5"/><path d="M46 6l8 -3 -2 8z" fill="#16a34a"/>' : '<path d="M44 8 L 62 2" stroke="#dc2626" stroke-width="2.5"/><circle cx="64" cy="4" r="4" fill="#60a5fa"/>'}</svg>`;
  const zelle = (zur, regel, bsp, rech, erg) => `<td><div class="kz">${urne(zur)}<div class="regel" style="font-size:24px">${regel}</div><div class="kb">${bsp}</div><div class="f" style="font-size:20px">${rech} = <b>${erg}</b></div></div></td>`;
  const bk = (n, k) => `<span class="bk">(<span class="vci"><span>${n}</span><span>${k}</span></span>)</span>`;
  const css = `<style>.vci{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 2px}.bk{white-space:nowrap}.kt{width:100%;border-collapse:separate;border-spacing:10px}.kt th{font-size:18px;color:#0d4a8f;text-align:center;padding:4px}.kt th.r{text-align:right;width:120px;line-height:1.3}.kt td{background:#fbfdff;border:2px solid #c9dcf2;border-radius:14px;padding:10px 14px;vertical-align:top}.kb{font-size:17px;color:#334155;margin:2px 0 4px}</style>`;
  return seite("Kombinatorik – die vier Urnenmodelle", "n = Anzahl der Möglichkeiten (Kugeln in der Urne) · k = Anzahl der Ziehungen · n! = 1 · 2 · 3 · … · n (Fakultät)", css + `
<table class="kt"><tr><th></th><th>Reihenfolge wichtig (Variation)</th><th>Reihenfolge egal (Kombination)</th></tr>
<tr><th class="r">mit Zurücklegen</th>${zelle(true, "n<sup>k</sup>", "4-stellige PIN aus den Ziffern 0–9", "10<sup>4</sup>", "10 000")}${zelle(true, bk("n + k − 1", "k"), "3 Kugeln Eis aus 5 Sorten (gleiche Sorte erlaubt)", bk("7", "3"), "35")}</tr>
<tr><th class="r">ohne Zurücklegen</th>${zelle(false, f("n!", "(n − k)!"), "Podest: Plätze 1–3 aus 8 Läufern", "8 · 7 · 6", "336")}${zelle(false, bk("n", "k") + " = " + f("n!", "k! · (n − k)!"), "Lotto: 6 aus 49", bk("49", "6"), "13 983 816")}</tr></table>
<div class="gitter" style="margin-top:6px">
${karte("Alle anordnen (Permutation)", "n!", kl("5 Bücher nebeneinander ins Regal") + zg([["5!", "5 · 4 · 3 · 2 · 1"], ["", "<b>120</b>"]]))}
${karte("Produktregel", "n<sub>1</sub> · n<sub>2</sub> · n<sub>3</sub> · …", kl("3 Hosen, 4 T-Shirts, 2 Paar Schuhe") + zg([["Outfits", "3 · 4 · 2"], ["", "<b>24</b>"]]))}
</div><p class="merke">Zwei Fragen entscheiden: 1. Darf ein Element mehrfach vorkommen (mit Zurücklegen)? 2. Kommt es auf die Reihenfolge an? Bei Lotto ist die Reihenfolge der gezogenen Zahlen egal, beim Podest nicht.</p>`, "math.mistudia.com/kombinatorik");
})();
const SKS = (() => {
  const A = [40, 190], B = [330, 190], C = [215, 40];
  const Lk = (p, q, c, w) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c || "#1e293b"}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const bogen = (v, a, b, r, c) => { const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]), a2 = Math.atan2(b[1] - v[1], b[0] - v[0]); let d = a2 - a1; while(d > Math.PI) d -= 2 * Math.PI; while(d < -Math.PI) d += 2 * Math.PI;
    return `<path d="M${v[0]} ${v[1]} L${(v[0] + r * Math.cos(a1)).toFixed(1)} ${(v[1] + r * Math.sin(a1)).toFixed(1)} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${(v[0] + r * Math.cos(a2)).toFixed(1)} ${(v[1] + r * Math.sin(a2)).toFixed(1)} Z" fill="${c}" stroke="#1e293b" stroke-width="1.5"/>`; };
  const g = `<svg viewBox="0 0 370 230" width="370" height="230" style="display:block;margin:0 auto"><path d="M${A}L${B}L${C}Z" fill="#eff6ff"/>` +
    bogen(A, B, C, 32, "#fde68a") + bogen(B, C, A, 32, "#fed7aa") + bogen(C, A, B, 30, "#e9d5ff") + Lk(A, B, "#16a34a") + Lk(B, C, "#1d4ed8") + Lk(C, A, "#c2410c") +
    `<text x="24" y="210" font-size="17" font-weight="800">A</text><text x="334" y="210" font-size="17" font-weight="800">B</text><text x="208" y="30" font-size="17" font-weight="800">C</text>` +
    `<text x="72" y="182" font-size="16">α</text><text x="290" y="182" font-size="16">β</text><text x="210" y="80" font-size="16">γ</text>` +
    `<text x="185" y="214" font-size="18" font-weight="800" font-style="italic" fill="#16a34a">c</text><text x="282" y="108" font-size="18" font-weight="800" font-style="italic" fill="#1d4ed8">a</text><text x="112" y="108" font-size="18" font-weight="800" font-style="italic" fill="#c2410c">b</text></svg>`;
  const css = `<style>.sk{display:grid;grid-template-columns:420px 1fr;gap:14px;align-items:start}.ws{border-collapse:collapse;font-size:18px;width:100%}.ws td{padding:6px 8px;border-bottom:1px solid #e2e8f0}.ws td:first-child{font-weight:800;color:#0d4a8f;white-space:nowrap}</style>`;
  return seite("Sinussatz und Kosinussatz – Berechnungen im allgemeinen Dreieck", "Seite a liegt dem Winkel α gegenüber, b gegenüber β, c gegenüber γ · gilt in jedem Dreieck, nicht nur im rechtwinkligen", css + `
<div class="sk"><div class="karte"><h3>Bezeichnungen</h3>${g}</div>
<div class="karte"><h3>Welcher Satz passt?</h3><table class="ws">
<tr><td>WSW / SWW</td><td>eine Seite und zwei Winkel gegeben → <b>Sinussatz</b></td></tr>
<tr><td>SsW</td><td>zwei Seiten und der Winkel gegenüber einer davon → <b>Sinussatz</b></td></tr>
<tr><td>SWS</td><td>zwei Seiten und der Winkel dazwischen → <b>Kosinussatz</b></td></tr>
<tr><td>SSS</td><td>drei Seiten → <b>Kosinussatz</b> (nach dem Winkel umgestellt)</td></tr>
</table><div class="f" style="font-size:17px;margin-top:8px">Den dritten Winkel immer über die Winkelsumme: α + β + γ = 180°.</div></div></div>
<div class="gitter" style="margin-top:14px">
${karte("Sinussatz", f("a", "sin α") + " = " + f("b", "sin β") + " = " + f("c", "sin γ"), kl("a = 7 cm, α = 50°, β = 60°, gesucht b") + zg([["b", f("7 cm · sin 60°", "sin 50°")], ["", "<b>7,91 cm</b>", "≈"]]))}
${karte("Kosinussatz", "c² = a² + b² − 2ab · cos γ", kl("a = 5 cm, b = 7 cm, γ = 60°, gesucht c") + zg([["c²", "25 + 49 − 70 · 0,5 = 39"], ["c", w("39") + " cm ≈ <b>6,24 cm</b>"]]))}
${karte("Winkel aus drei Seiten", "cos γ = " + f("a² + b² − c²", "2ab"), kl("a = 5 cm, b = 6 cm, c = 7 cm") + zg([["cos γ", f("25 + 36 − 49", "60") + " = 0,2"], ["γ", "<b>78,5°</b>", "≈"]]))}
${karte("Flächeninhalt mit Sinus", "A = " + f("1", "2") + " · a · b · sin γ", kl("a = 5 cm, b = 7 cm, γ = 60°") + zg([["A", f("1", "2") + " · 5 · 7 · sin 60° cm²"], ["", "<b>15,2 cm²</b>", "≈"]]))}
</div><p class="merke">Der Kosinussatz enthält den Satz des Pythagoras: Ist γ = 90°, dann ist cos γ = 0 und es bleibt c² = a² + b². Beim Sinussatz mit SsW aufpassen: Liegt der gegebene Winkel der kürzeren Seite gegenüber, kann es zwei Dreiecke geben.</p>`, "math.mistudia.com/trigonometrie");
})();

// ==================== 21.12.2026 (Wunsch Markus): Ähnlichkeit/zentrische Streckung, Schrägbild und Netz für Google Bilder ====================
const AEH = (() => {
  const Z = [28, 205], P = { A: [112, 178], B: [168, 192], C: [138, 128] }, k = 2;
  const S = (p) => [Z[0] + k * (p[0] - Z[0]), Z[1] + k * (p[1] - Z[1])];
  const Q = { A: S(P.A), B: S(P.B), C: S(P.C) };
  const pg = (o, fl, st) => `<polygon points="${o.A} ${o.B} ${o.C}" fill="${fl}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>`;
  let s = `<svg viewBox="0 0 330 225" width="330" height="225" style="display:block;margin:0 auto">`;
  for(const n of ["A", "B", "C"]) s += `<line x1="${Z[0]}" y1="${Z[1]}" x2="${Q[n][0] + (Q[n][0] - Z[0]) * 0.06}" y2="${Q[n][1] + (Q[n][1] - Z[1]) * 0.06}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += pg(Q, "#fef3c7", "#c2410c") + pg(P, "#dbeafe", "#1d4ed8") + `<circle cx="${Z[0]}" cy="${Z[1]}" r="4.5" fill="#1e293b"/><text x="${Z[0] - 4}" y="${Z[1] + 20}" font-size="17" font-weight="800">Z</text>`;
  const lab = (p, t, dx, dy, c) => `<text x="${p[0] + dx}" y="${p[1] + dy}" font-size="16" font-weight="800" fill="${c}">${t}</text>`;
  s += lab(P.A, "A", -18, 2, "#1d4ed8") + lab(P.B, "B", 2, 18, "#1d4ed8") + lab(P.C, "C", -16, -4, "#1d4ed8") + lab(Q.A, "A′", -28, 2, "#c2410c") + lab(Q.B, "B′", 4, 18, "#c2410c") + lab(Q.C, "C′", -24, 0, "#c2410c");
  s += `<text x="250" y="215" font-size="17" font-weight="800" fill="#c2410c">k = 2</text></svg>`;
  const css = `<style>.ah{display:grid;grid-template-columns:360px 1fr;gap:14px;align-items:start}.ah ul{margin:4px 0 0;padding-left:22px;font-size:18px;line-height:1.5}</style>`;
  return seite("Ähnlichkeit und zentrische Streckung – Streckfaktor, ähnliche Dreiecke, Maßstab", "Ähnliche Figuren haben die gleiche Form: gleiche Winkel, alle Längen mit demselben Faktor k vergrößert oder verkleinert", css + `
<div class="ah"><div class="karte"><h3>Zentrische Streckung</h3>${s}</div>
<div class="karte"><h3>Eigenschaften</h3><div class="regel">ZA′ = k · ZA</div><ul>
<li>Der Bildpunkt A′ liegt auf dem Strahl von Z durch A.</li>
<li>Winkel bleiben gleich, jede Bildstrecke ist parallel zur Originalstrecke.</li>
<li>k &gt; 1 vergrößert, 0 &lt; k &lt; 1 verkleinert.</li>
<li>k &lt; 0: Das Bild liegt auf der anderen Seite von Z (k = −1 ist eine Punktspiegelung).</li>
<li>Längen · k, Flächen · k², Volumen · k³</li></ul></div></div>
<div class="gitter" style="margin-top:14px">
${karte("Streckfaktor berechnen", "k = " + f("Bildstrecke", "Originalstrecke"), kl("ZA = 2 cm, ZA′ = 5 cm, AB = 3 cm") + zg([["k", f("5 cm", "2 cm") + " = 2,5"], ["A′B′", "2,5 · 3 cm = <b>7,5 cm</b>"]]))}
<div class="karte"><h3>Ähnliche Dreiecke</h3><div class="regel" style="font-size:22px">zwei gleiche Winkel genügen</div>${kl("Seiten 3 cm, 4 cm, 5 cm; das ähnliche Dreieck hat als längste Seite 7,5 cm")}${zg([["k", f("7,5 cm", "5 cm") + " = 1,5"]])}<div class="f" style="font-size:20px;margin-left:8px">3 cm · 1,5 = <b>4,5 cm</b> &nbsp;·&nbsp; 4 cm · 1,5 = <b>6 cm</b></div></div>
${karte("Maßstab", "1 : 25 000", kl("4 cm auf der Karte, wie weit in Wirklichkeit?") + zg([["4 cm · 25 000", "100 000 cm"], ["", "<b>1 km</b>"]]))}
${karte("Flächen und Volumen", "A · k² &nbsp; V · k³", kl("Pizza mit 30 cm statt 15 cm Durchmesser: k = 2") + `<div class="f" style="font-size:20px;margin:0 0 8px 8px">Fläche: 2² = 4, also <b>4-mal</b> so groß</div>` + kl("Würfel mit dreifacher Kantenlänge: k = 3") + `<div class="f" style="font-size:20px;margin-left:8px">Volumen: 3³ = 27, also <b>27-mal</b> so groß</div>`)}
</div><p class="merke">Ähnliche Dreiecke führen direkt zu den Strahlensätzen: Die Dreiecke ZAB und ZA′B′ sind ähnlich, deshalb stehen ihre Seiten im gleichen Verhältnis k. Kongruente Figuren sind der Sonderfall k = 1.</p>`, "math.mistudia.com/strahlensatz");
})();

const SNZ = (() => {
  const u = 20, sk = 0.5 * Math.SQRT1_2;
  const pr = (o, x, y, z) => [+(o[0] + u * (x + sk * z)).toFixed(1), +(o[1] - u * (y + sk * z)).toFixed(1)];
  const L = (p, q, d) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#1e293b" stroke-width="${d ? 1.8 : 2.6}"${d ? ' stroke-dasharray="5 4"' : ""} stroke-linecap="round"/>`;
  const poly = (pts, fl) => `<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="${fl || "#dbeafe"}" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round"/>`;
  const NF = "#dbeafe", NF2 = "#fde68a";
  const rect = (x, y, w, h, fl) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fl || NF);
  const svg = (inh) => `<svg viewBox="0 0 300 150" width="290" height="145" style="display:block;margin:2px auto 6px">${inh}<path d="M112 75 h20" stroke="#64748b" stroke-width="2.2"/><path d="M134 75 l-8 -5 v10z" fill="#64748b"/></svg>`;
  const quaderS = (o, a, b, c) => { const V = (x, y, z) => pr(o, x, y, z);
    const vis = [[[0,0,0],[a,0,0]],[[a,0,0],[a,c,0]],[[a,c,0],[0,c,0]],[[0,c,0],[0,0,0]],[[a,0,0],[a,0,b]],[[a,c,0],[a,c,b]],[[0,c,0],[0,c,b]],[[0,c,b],[a,c,b]],[[a,c,b],[a,0,b]]];
    const hid = [[[0,0,b],[a,0,b]],[[0,0,b],[0,c,b]],[[0,0,b],[0,0,0]]];
    return `<polygon points="${[V(0,0,0),V(a,0,0),V(a,0,b),V(a,c,b),V(0,c,b),V(0,c,0)].join(" ")}" fill="#eff6ff"/>` + hid.map(e => L(V(...e[0]), V(...e[1]), 1)).join("") + vis.map(e => L(V(...e[0]), V(...e[1]))).join(""); };
  const n = 26, wur = svg(quaderS([14, 128], 3, 3, 3) + [[0,1],[1,0],[1,1],[1,2],[1,3],[2,1]].map(([r, c]) => rect(150 + c * n, 36 + r * n, n, n, r === 1 && c === 1 ? NF2 : NF)).join(""));
  const m = 14, qa = 3 * m, qb = 2 * m, qc = 1.5 * m, qx = 148, qy = 36;
  const qua = svg(quaderS([12, 118], 3.4, 2.2, 1.8) + rect(qx + qb, qy, qa, qb) + rect(qx, qy + qb, qb, qc) + rect(qx + qb, qy + qb, qa, qc, NF2) + rect(qx + qb + qa, qy + qb, qb, qc) + rect(qx + 2 * qb + qa, qy + qb, qa, qc) + rect(qx + qb, qy + qb + qc, qa, qb));
  const pa = 4, ph = 3, pd = 3, o1 = [12, 128], V1 = (x, y, z) => pr(o1, x * 0.95, y * 0.95, z * 0.95), T = [[0, 0], [pa, 0], [pa / 2, ph]];
  let pri = `<polygon points="${[V1(0,0,0),V1(pa,0,0),V1(pa,0,pd),V1(pa/2,ph,pd),V1(pa/2,ph,0)].join(" ")}" fill="#eff6ff"/>` + L(V1(0,0,pd), V1(pa,0,pd), 1) + L(V1(0,0,pd), V1(0,0,0), 1) + L(V1(0,0,pd), V1(pa/2,ph,pd), 1);
  for(let i = 0; i < 3; i++) pri += L(V1(...T[i], 0), V1(...T[(i + 1) % 3], 0));
  pri += L(V1(pa,0,0), V1(pa,0,pd)) + L(V1(pa/2,ph,0), V1(pa/2,ph,pd)) + L(V1(pa,0,pd), V1(pa/2,ph,pd));
  const sw = 12, sA = 4 * sw, sS = Math.hypot(2, 3) * sw, sD = 3 * sw, sx = 146, sy = 40;
  pri = svg(pri + rect(sx, sy, sS, sD) + rect(sx + sS, sy, sA, sD, NF2) + rect(sx + sS + sA, sy, sS, sD) + poly([[sx + sS, sy], [sx + sS + sA, sy], [sx + sS + sA / 2, sy - 3 * sw]]) + poly([[sx + sS, sy + sD], [sx + sS + sA, sy + sD], [sx + sS + sA / 2, sy + sD + 3 * sw]]));
  const zr = 34, zry = 11, zh = 84, zx = 52, zt = 26;
  let zyl = `<path d="M${zx - zr} ${zt} V${zt + zh} A${zr} ${zry} 0 0 0 ${zx + zr} ${zt + zh} V${zt} Z" fill="#eff6ff"/><ellipse cx="${zx}" cy="${zt}" rx="${zr}" ry="${zry}" fill="#eff6ff" stroke="#1e293b" stroke-width="2.6"/>` +
    `<path d="M${zx - zr} ${zt + zh} A${zr} ${zry} 0 0 1 ${zx + zr} ${zt + zh}" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M${zx - zr} ${zt + zh} A${zr} ${zry} 0 0 0 ${zx + zr} ${zt + zh}" fill="none" stroke="#1e293b" stroke-width="2.6"/>` +
    L([zx - zr, zt], [zx - zr, zt + zh]) + L([zx + zr, zt], [zx + zr, zt + zh]) + `<line x1="${zx}" y1="${zt}" x2="${zx + zr}" y2="${zt}" stroke="#c2410c" stroke-width="2.2"/><text x="${zx + 10}" y="${zt - 3}" font-size="14" font-weight="800" fill="#c2410c">r</text><text x="${zx + zr + 5}" y="${zt + zh / 2 + 5}" font-size="14" font-weight="800">h</text>`;
  const cr = 15, cw = 2 * Math.PI * cr, cx0 = 148, cy0 = 2 * cr + 7, chh = 46;
  zyl = svg(zyl + rect(cx0, cy0, cw, chh, NF2) + `<circle cx="${cx0 + cw / 2}" cy="${cy0 - cr}" r="${cr}" fill="${NF}" stroke="#1d4ed8" stroke-width="2"/><circle cx="${cx0 + cw / 2}" cy="${cy0 + chh + cr}" r="${cr}" fill="${NF}" stroke="#1d4ed8" stroke-width="2"/><text x="${cx0 + cw / 2}" y="${cy0 + chh / 2 + 6}" font-size="14" font-weight="800" text-anchor="middle">2πr</text><text x="${cx0 + cw + 6}" y="${cy0 + chh / 2 + 6}" font-size="14" font-weight="800">h</text>`);
  const o2 = [14, 124], pa2 = 3.4, pt = pr(o2, pa2 / 2, 3.6, pa2 / 2), V2 = (x, z) => pr(o2, x, 0, z);
  let pyr = `<polygon points="${[V2(0,0),V2(pa2,0),V2(pa2,pa2),pt].join(" ")}" fill="#eff6ff"/>` + L(V2(0,pa2), V2(pa2,pa2), 1) + L(V2(0,pa2), V2(0,0), 1) + L(V2(0,pa2), pt, 1) + L(V2(0,0), V2(pa2,0)) + L(V2(pa2,0), V2(pa2,pa2)) + L(V2(0,0), pt) + L(V2(pa2,0), pt) + L(V2(pa2,pa2), pt);
  const ya = 38, yh = 32, yx = 184, yy = 56;
  pyr = svg(pyr + rect(yx, yy, ya, ya, NF2) + poly([[yx, yy], [yx + ya, yy], [yx + ya / 2, yy - yh]]) + poly([[yx, yy + ya], [yx + ya, yy + ya], [yx + ya / 2, yy + ya + yh]]) + poly([[yx, yy], [yx, yy + ya], [yx - yh, yy + ya / 2]]) + poly([[yx + ya, yy], [yx + ya, yy + ya], [yx + ya + yh, yy + ya / 2]]));
  const kx = 52, kb = 116, kr = 38, kry = 12, kt = 16;
  let keg = `<path d="M${kx - kr} ${kb} L${kx} ${kt} L${kx + kr} ${kb} A${kr} ${kry} 0 0 1 ${kx - kr} ${kb} Z" fill="#eff6ff"/><path d="M${kx - kr} ${kb} A${kr} ${kry} 0 0 1 ${kx + kr} ${kb}" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M${kx - kr} ${kb} A${kr} ${kry} 0 0 0 ${kx + kr} ${kb}" fill="none" stroke="#1e293b" stroke-width="2.6"/>` +
    L([kx - kr, kb], [kx, kt]) + L([kx + kr, kb], [kx, kt]) + `<line x1="${kx}" y1="${kb}" x2="${kx + kr}" y2="${kb}" stroke="#c2410c" stroke-width="2.2"/><text x="${kx + 12}" y="${kb - 4}" font-size="14" font-weight="800" fill="#c2410c">r</text><text x="${kx + 24}" y="${kt + 50}" font-size="14" font-weight="800">s</text>`;
  const S5 = 50, ang = 216 * Math.PI / 180, mx = 156, my = 75, a0 = -ang / 2, a1 = ang / 2, k2 = S5 * 3 / 5;
  const pS = (a) => (mx + S5 * Math.cos(a)).toFixed(1) + " " + (my + S5 * Math.sin(a)).toFixed(1);
  keg = svg(keg + `<path d="M${mx} ${my} L${pS(a0)} A${S5} ${S5} 0 1 1 ${pS(a1)} Z" fill="${NF2}" stroke="#1d4ed8" stroke-width="2"/><circle cx="${mx + S5 + k2}" cy="${my}" r="${k2}" fill="${NF}" stroke="#1d4ed8" stroke-width="2"/><text x="${mx + 14}" y="${my + 5}" font-size="13" font-weight="800">216°</text>`);
  const kk = (h, bild, regel, bsp) => `<div class="karte"><h3>${h}</h3>${bild}<div class="regel" style="font-size:21px">${regel}</div>${bsp}</div>`;
  const css = `<style>.sn{display:grid;grid-template-columns:repeat(3, 1fr);gap:12px}.sn .karte{padding:10px 10px}.sn .karte h3{text-align:center}.sn .zl{font-size:18px}</style>`;
  return seite("Körper – Schrägbild und Netz", "Schrägbild: Vorderfläche in wahrer Größe, Kanten nach hinten unter 45° und halb so lang, verdeckte Kanten gestrichelt", css + `
<div class="sn">
${kk("Würfel", wur, "O = 6 · a²", kl("a = 3 cm") + zg([["O", "6 · 9 cm² = <b>54 cm²</b>"]]))}
${kk("Quader", qua, "O = 2 · (ab + ac + bc)", kl("a = 4 cm, b = 3 cm, c = 2 cm") + zg([["O", "2 · (12 + 8 + 6) cm² = <b>52 cm²</b>"]]))}
${kk("Dreiseitiges Prisma", pri, "O = 2 · G + M", kl("Der Mantel M besteht aus Rechtecken: Umfang der Grundfläche mal Körperhöhe") + zg([["M", "u · h"]]))}
${kk("Zylinder", zyl, "O = 2πr² + 2πrh", kl("r = 3 cm, h = 5 cm") + zg([["O", "18π + 30π = 48π cm²"], ["", "<b>150,8 cm²</b>", "≈"]]))}
${kk("Quadratische Pyramide", pyr, "O = a² + 4 · " + f("1", "2") + " · a · h<sub>s</sub>", kl("a = 6 cm, h<sub>s</sub> = 5 cm") + zg([["O", "36 + 60 = <b>96 cm²</b>"]]))}
${kk("Kegel", keg, "M = π · r · s", kl("r = 3 cm, s = 5 cm, Winkel des Kreisausschnitts:") + zg([["α", "360° · " + f("r", "s") + " = 360° · " + f("3", "5") + " = <b>216°</b>"], ["O", "9π + 15π = 24π cm²"], ["", "<b>75,4 cm²</b>", "≈"]]))}
</div><p class="merke">Ein Netz ist der aufgeklappte Körper: Alle Flächen im Netz zusammen ergeben die Oberfläche O. Ein Würfel hat 11 verschiedene Netze; beim Zusammenfalten darf keine Fläche doppelt liegen.</p>`, "math.mistudia.com/koerper");
})();

const BILDER = [["potenzgesetze-alle-regeln-uebersicht", POT], ["wurzelgesetze-regeln-beispiele-uebersicht", WUR], ["mitternachtsformel-abc-formel-beispiel", ABC], ["pq-formel-beispiel", PQ], ["dreisatz-proportional-antiproportional-beispiele", DRS], ["zinsrechnung-formeln-zinseszins-beispiele", ZIN], ["dreiecksarten-kongruenzsaetze-uebersicht", DRA], ["kreis-umfang-flaecheninhalt-formeln-beispiele", KRS], ["wahrscheinlichkeit-grundlagen-laplace-gegenereignis", WSK], ["einheiten-umrechnen-laenge-flaeche-volumen-masse-zeit", EIN], ["lineare-funktionen-steigung-y-achsenabschnitt", LIN], ["bruchterme-kuerzen-addieren-bruchgleichung", BRT], ["quadratische-funktionen-scheitelpunktform-verschieben-strecken", QFS], ["potenzfunktionen-graphen-eigenschaften", PFN], ["exponentialfunktion-logarithmusfunktion-wachstum-zerfall", EXL], ["satz-des-thales-winkel-am-kreis", THK], ["vektoren-laenge-skalarprodukt-winkel-geraden", VEK], ["kurvendiskussion-schritt-fuer-schritt-beispiel", KDI], ["lineare-gleichungssysteme-einsetzungsverfahren-gleichsetzungsverfahren-additionsverfahren", GLS], ["integralrechnung-stammfunktionen-flaechen", INT], ["binomialverteilung-formel-histogramm-erwartungswert", BIV], ["normalverteilung-glockenkurve-sigma-regeln", NOV], ["kombinatorik-urnenmodelle-mit-ohne-zuruecklegen-reihenfolge", KOM], ["sinussatz-kosinussatz-allgemeines-dreieck", SKS], ["aehnlichkeit-zentrische-streckung-streckfaktor-massstab", AEH], ["koerper-schraegbild-netz-oberflaeche", SNZ], ["gleichungen-loesen-waage-schritt-fuer-schritt", GLW], ["zahlenmengen-n-z-q-r-uebersicht", ZM], ["binomische-formeln-beispiele", BIN], ["binomische-formeln-ausmultiplizieren-pfeile", BINP], ["bruchrechnen-regeln-beispiele", BRU], ["satz-des-pythagoras-formel-beispiel", PYT], ["prozentrechnung-formeln-beispiele", PRO], ["ableitungsregeln-alle-regeln-beispiele", ABL], ["logarithmusgesetze-regeln-beispiele", LOG], ["vorzeichenregeln-negative-zahlen", VZR], ["ohmsches-gesetz-formel-dreieck-beispiele", OHM, "physik"], ["bewegung-geschwindigkeit-beschleunigung-formeln", BEW, "physik"], ["energie-arbeit-leistung-formeln", ENE, "physik"], ["energieumwandlung-energieformen-beispiele", ENU, "physik"], ["hebelgesetz-formel-beispiele", HEB, "physik"], ["dichte-gewichtskraft-federkraft-formeln", DIC, "physik"], ["og-physik", OGP, "physik"], ["optik-reflexion-brechung-linsengleichung", OPT, "physik"], ["wellen-wellenlaenge-frequenz-spektrum", WEL, "physik"], ["schall-frequenz-lautstaerke-schallgeschwindigkeit", SCH, "physik"], ["druck-auftrieb-formeln-beispiele", DRU, "physik"], ["waerme-waermemenge-schmelzen-verdampfen", WAE, "physik"], ["impuls-kreisbewegung-formeln", IMP, "physik"], ["magnetismus-feldlinien-elektromagnet-transformator", MAG, "physik"], ["strahlensaetze-formeln-beispiel", STR], ["trigonometrie-sin-cos-tan-soh-cah-toa", TRI], ["flaechen-formeln-umfang-flaecheninhalt", FLA], ["koerper-volumen-oberflaeche-formeln", KOE], ["pfadregeln-baumdiagramm-beispiel", PFA], ["atome-radioaktivitaet-zerfall-halbwertszeit", ATO, "physik"], ["astronomie-kepler-lichtjahr-gravitation-hubble", AST, "physik"], ["stromkreis-reihenschaltung-parallelschaltung", STK, "physik"], ["induktion-lorentzkraft-formeln", IND, "physik"], ["elektrische-felder-kondensator-coulomb", FEL, "physik"], ["kernenergie-massendefekt-spaltung-fusion", KER, "physik"], ["schwingungen-fadenpendel-federpendel-resonanz", SWG, "physik"], ["quantenphysik-photoeffekt-de-broglie", QUA, "physik"], ["relativitaetstheorie-zeitdilatation-laengenkontraktion", REL, "physik"], ["teilchenphysik-quarks-leptonen-erhaltung", TEI, "physik"], ["magnetfelder-leiter-spule-lorentzkraft", MFE, "physik"], ["strom-im-haushalt-leistung-energie-kosten", HAU, "physik"], ["fliegen-auftrieb-fluegel-foil", FLG, "physik"]].filter(b => !process.env.NUR || process.env.NUR.split(",").indexOf(b[0]) >= 0);
// ==================== 17.12.2026 (Wunsch Markus): englische Fassungen für die englische Google-Bildersuche ====================
// Jedes Bild bekommt eine zweite Datei mit englischem Namen (EN_NAME). Übersetzt werden die Textstücke zwischen den Tags
// (werkzeuge/formel-bilder-en.json: Deutsch → Englisch); Dezimalkomma wird zum Punkt. Fehlt eine Übersetzung, meldet das Skript das Stück.
const EN_NAME = {"aehnlichkeit-zentrische-streckung-streckfaktor-massstab": "similarity-dilation-scale-factor-map-scale", "koerper-schraegbild-netz-oberflaeche": "solids-oblique-drawing-nets-surface-area", "kombinatorik-urnenmodelle-mit-ohne-zuruecklegen-reihenfolge": "combinatorics-permutations-combinations-with-without-replacement", "sinussatz-kosinussatz-allgemeines-dreieck": "law-of-sines-law-of-cosines-any-triangle", "binomialverteilung-formel-histogramm-erwartungswert": "binomial-distribution-formula-histogram-expected-value", "normalverteilung-glockenkurve-sigma-regeln": "normal-distribution-bell-curve-sigma-rules", "lineare-gleichungssysteme-einsetzungsverfahren-gleichsetzungsverfahren-additionsverfahren": "systems-of-linear-equations-substitution-equal-values-elimination", "integralrechnung-stammfunktionen-flaechen": "integration-antiderivatives-area-under-curve", "vektoren-laenge-skalarprodukt-winkel-geraden": "vectors-magnitude-dot-product-angle-lines", "kurvendiskussion-schritt-fuer-schritt-beispiel": "curve-sketching-step-by-step-example", "exponentialfunktion-logarithmusfunktion-wachstum-zerfall": "exponential-logarithmic-functions-growth-decay", "satz-des-thales-winkel-am-kreis": "thales-theorem-circle-angles", "quadratische-funktionen-scheitelpunktform-verschieben-strecken": "quadratic-functions-vertex-form-shift-stretch", "potenzfunktionen-graphen-eigenschaften": "power-functions-graphs-properties", "lineare-funktionen-steigung-y-achsenabschnitt": "linear-functions-slope-y-intercept", "bruchterme-kuerzen-addieren-bruchgleichung": "rational-expressions-simplify-add-equations", "kreis-umfang-flaecheninhalt-formeln-beispiele": "circle-circumference-area-formulas-examples", "wahrscheinlichkeit-grundlagen-laplace-gegenereignis": "probability-basics-laplace-complement-examples", "einheiten-umrechnen-laenge-flaeche-volumen-masse-zeit": "unit-conversion-length-area-volume-mass-time", "potenzgesetze-alle-regeln-uebersicht": "laws-of-exponents-all-rules-examples", "wurzelgesetze-regeln-beispiele-uebersicht": "laws-of-radicals-roots-rules-examples",
  "mitternachtsformel-abc-formel-beispiel": "quadratic-formula-abc-example", "gleichungen-loesen-waage-schritt-fuer-schritt": "solving-equations-balance-scale-step-by-step", "dreisatz-proportional-antiproportional-beispiele": "rule-of-three-direct-inverse-proportion-examples", "zinsrechnung-formeln-zinseszins-beispiele": "interest-formulas-compound-interest-examples", "dreiecksarten-kongruenzsaetze-uebersicht": "types-of-triangles-congruence-criteria-overview", "pq-formel-beispiel": "pq-formula-reduced-quadratic-example", "zahlenmengen-n-z-q-r-uebersicht": "number-sets-n-z-q-r-overview",
  "binomische-formeln-beispiele": "binomial-formulas-special-products-examples", "binomische-formeln-ausmultiplizieren-pfeile": "binomial-formulas-expanding-brackets-arrows", "bruchrechnen-regeln-beispiele": "fractions-rules-examples", "satz-des-pythagoras-formel-beispiel": "pythagorean-theorem-formula-examples",
  "prozentrechnung-formeln-beispiele": "percentages-formulas-examples", "ableitungsregeln-alle-regeln-beispiele": "derivative-rules-all-rules-examples", "logarithmusgesetze-regeln-beispiele": "laws-of-logarithms-rules-examples",
  "vorzeichenregeln-negative-zahlen": "sign-rules-negative-numbers", "ohmsches-gesetz-formel-dreieck-beispiele": "ohms-law-formula-triangle-examples", "bewegung-geschwindigkeit-beschleunigung-formeln": "motion-speed-acceleration-formulas",
  "energie-arbeit-leistung-formeln": "energy-work-power-formulas", "energieumwandlung-energieformen-beispiele": "energy-conversion-forms-of-energy-examples", "hebelgesetz-formel-beispiele": "law-of-the-lever-formula-examples", "dichte-gewichtskraft-federkraft-formeln": "density-weight-spring-force-formulas",
  "og-physik": "og-physics", "optik-reflexion-brechung-linsengleichung": "optics-reflection-refraction-lens-equation", "wellen-wellenlaenge-frequenz-spektrum": "waves-wavelength-frequency-spectrum",
  "schall-frequenz-lautstaerke-schallgeschwindigkeit": "sound-frequency-loudness-speed-of-sound", "druck-auftrieb-formeln-beispiele": "pressure-buoyancy-formulas-examples", "waerme-waermemenge-schmelzen-verdampfen": "heat-specific-heat-melting-boiling",
  "impuls-kreisbewegung-formeln": "momentum-circular-motion-formulas", "magnetismus-feldlinien-elektromagnet-transformator": "magnetism-field-lines-electromagnet-transformer", "strahlensaetze-formeln-beispiel": "intercept-theorem-formulas-example",
  "trigonometrie-sin-cos-tan-soh-cah-toa": "trigonometry-sin-cos-tan-soh-cah-toa", "flaechen-formeln-umfang-flaecheninhalt": "area-perimeter-formulas-shapes", "koerper-volumen-oberflaeche-formeln": "volume-surface-area-formulas-solids",
  "pfadregeln-baumdiagramm-beispiel": "tree-diagram-probability-rules-example",
  "atome-radioaktivitaet-zerfall-halbwertszeit": "atoms-radioactivity-decay-half-life", "astronomie-kepler-lichtjahr-gravitation-hubble": "astronomy-kepler-light-year-gravity-hubble", "stromkreis-reihenschaltung-parallelschaltung": "electric-circuits-series-parallel", "induktion-lorentzkraft-formeln": "induction-lorentz-force-formulas", "elektrische-felder-kondensator-coulomb": "electric-fields-capacitor-coulomb",
  "kernenergie-massendefekt-spaltung-fusion": "nuclear-energy-mass-defect-fission-fusion", "schwingungen-fadenpendel-federpendel-resonanz": "oscillations-pendulum-spring-resonance", "quantenphysik-photoeffekt-de-broglie": "quantum-physics-photoelectric-effect-de-broglie", "relativitaetstheorie-zeitdilatation-laengenkontraktion": "special-relativity-time-dilation-length-contraction", "teilchenphysik-quarks-leptonen-erhaltung": "particle-physics-quarks-leptons-conservation", "magnetfelder-leiter-spule-lorentzkraft": "magnetic-fields-wire-coil-lorentz-force", "strom-im-haushalt-leistung-energie-kosten": "electricity-at-home-power-energy-cost", "fliegen-auftrieb-fluegel-foil": "flight-lift-wing-foil"};
const ENP = path.join(__dirname, "formel-bilder-en.json"), EN = fs.existsSync(ENP) ? JSON.parse(fs.readFileSync(ENP, "utf8")) : {};
const fehltEN = new Set();
// 17.12.2026: in den englischen Bildern die dort üblichen Formelbuchstaben (je Bild; "genau" = nur ganze Textstücke)
const EN_BUCHST = {
  "koerper-schraegbild-netz-oberflaeche": { re: [[/\bO\b/g, "S"], [/\bG\b/g, "B"], [/\bM\b/g, "L"], [/\bu\b/g, "P"]] },
  "sinussatz-kosinussatz-allgemeines-dreieck": { genau: { SsW: "SSA", SWS: "SAS" } },
  "kurvendiskussion-schritt-fuer-schritt-beispiel": { re: [[/\bH\(/g, "Max("], [/\bT\(/g, "Min("], [/\bW\(/g, "I("]] },
  "quadratische-funktionen-scheitelpunktform-verschieben-strecken": { re: [[/\bd\b/g, "h"], [/\be\b/g, "k"], [/\bS\(/g, "V("]] },
  "lineare-funktionen-steigung-y-achsenabschnitt": { re: [[/\bt\b/g, "b"]] },
  "kreis-umfang-flaecheninhalt-formeln-beispiele": { re: [[/\bu\b/g, "C"], [/\bb\b/g, "s"]] },
  "koerper-volumen-oberflaeche-formeln": { re: [[/\bO\b/g, "S"], [/\bG\b/g, "B"]] },
  "flaechen-formeln-umfang-flaecheninhalt": { re: [[/\bu\b/g, "P"], [/\bg\b/g, "b"]] },
  "prozentrechnung-formeln-beispiele": { re: [[/\b[GW]\b/g, m => ({ G: "W", W: "P" })[m]]] },
  "ohmsches-gesetz-formel-dreieck-beispiele": { re: [[/\bU\b/g, "V"]] },
  "stromkreis-reihenschaltung-parallelschaltung": { re: [[/\bU\b/g, "V"]] },
  "elektrische-felder-kondensator-coulomb": { re: [[/\bU\b/g, "V"]] },
  "magnetismus-feldlinien-elektromagnet-transformator": { re: [[/\bU\b/g, "V"]] },
  "induktion-lorentzkraft-formeln": { re: [[/\bU\b/g, "V"]] },
  "hebelgesetz-formel-beispiele": { genau: { "Distance": "distance" }, re: [[/\ba(?=[₁₂]| = lever)/g, "d"]] },
  "dichte-gewichtskraft-federkraft-formeln": { re: [[/\bD\b/g, "k"], [/\bs\b/g, "x"]], genau: { G: "g" } },
  "druck-auftrieb-formeln-beispiele": { genau: { G: "g" } },
  "optik-reflexion-brechung-linsengleichung": { genau: { "G&#8203;": "c" }, re: [[/\bg\b/g, "u"], [/\bb\b/g, "v"], [/\b[GB]\b/g, m => ({ G: "O", B: "I" })[m]]] },
  "waerme-waermemenge-schmelzen-verdampfen": { re: [[/\bq\b/g, "L"]], genau: { s: "f" } },
  "impuls-kreisbewegung-formeln": { genau: { Z: "c" } },
  "quantenphysik-photoeffekt-de-broglie": { genau: { G: "0" } },
  "kernenergie-massendefekt-spaltung-fusion": {},
  "magnetfelder-leiter-spule-lorentzkraft": {},
  "strom-im-haushalt-leistung-energie-kosten": { re: [[/\bU\b/g, "V"]] },
  "fliegen-auftrieb-fluegel-foil": { genau: { A: "L", G: "g" } }
};
function englisch(html, name){
  const BU = EN_BUCHST[name] || {};
  const i = html.indexOf("<body>");
  const dek = x => x.replace(/&nbsp;/g, "\u00a0").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const enk = x => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const body = html.slice(i).replace(/>([^<]+)</g, (m, t0) => {
    const t = dek(t0), kern = t.trim(); if(!kern) return m;
    let neu = EN[kern] !== undefined ? EN[kern] : kern;
    if(EN[kern] === undefined && /[a-zäöüß]{3,}/i.test(kern) && /[äöüßÄÖÜ]|\b(und|mit|der|die|das|ist|nicht|von|auf|zum|bei|oder|gesucht|Beispiel|Seite|Regel|immer|wird|eine?n?|im|für)\b/.test(kern)) fehltEN.add(kern);
    if(kern !== "1,2") neu = neu.replace(/(\d),(\d)/g, "$1.$2");
    if(BU.genau && BU.genau[neu] !== undefined) neu = BU.genau[neu];
    (BU.re || []).forEach(r => { neu = neu.replace(r[0], r[1]); });
    return ">" + enk(t.replace(kern, () => neu)) + "<";
  });
  return html.slice(0, i).replace('lang="de"', 'lang="en"') + body;
}
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 1.5 });
  for(const [name, html, unter] of BILDER){
    if(process.env.NUR && process.env.NUR !== name) continue;   // 19.12.2026: nur ein Bild neu erzeugen
    await pg.setContent(html); await pg.waitForTimeout(300);
    const ziel = process.env.AUS || (unter ? path.join(ZIEL, "..", unter) : ZIEL); fs.mkdirSync(ziel, { recursive: true });
    if(process.env.NUR_EN !== "1") await pg.locator("#b").screenshot({ path: path.join(ziel, name + ".png") });
    if(process.env.DUMP){ const tx = await pg.evaluate(() => { const o = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while((n = w.nextNode())){ const t = n.nodeValue.trim(); if(t) o.push(t); } return o; }); fs.appendFileSync(process.env.DUMP, JSON.stringify([name, tx]) + "\n"); }
    if(EN_NAME[name] && process.env.EN !== "0"){ await pg.setContent(englisch(html, name)); await pg.waitForTimeout(300); await pg.locator("#b").screenshot({ path: path.join(ziel, EN_NAME[name] + ".png") }); }
    console.log("ok", name);
  }
  if(fehltEN.size) console.log("Englisch fehlt für:\n" + [...fehltEN].join("\n"));
  await b.close();
})();
