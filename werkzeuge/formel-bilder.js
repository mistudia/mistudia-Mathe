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
const A = "#2563eb", B = "#d97706", C = "#0d9488";
const f = (o, u) => `<span class="fr"><span>${o}</span><span>${u}</span></span>`;
const w = (x, n) => `${n ? `<sup class="wi">${n}</sup>` : ""}<span class="wz"><svg class="rs" viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0.5 12.5 L3 11 L6 19.3 L9.6 0.6" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span class="wi2">${x}</span></span>`;
const k = (t, c) => `<b style="color:${c}">${t}</b>`;
const zl = Z => `<table class="zl">${Z.map((r, i) => `<tr><td class="l">${i ? "" : r[0]}</td><td class="g">=</td><td class="r">${r[1]}</td></tr>`).join("")}</table>`;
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
.fuss{display:flex;justify-content:space-between;border-top:2px solid #e3eaf5;margin-top:18px;padding-top:10px;font-size:20px;color:#4f5b6e}.fuss b{color:#0f766e}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
.gross{font-size:30px}
`;
function seite(titel, sub, inhalt, url){
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head><body><div id="b">
  <div class="kopf"><h1>${titel}</h1><img src="${LOGO}" alt=""></div>${sub ? `<p class="sub">${sub}</p>` : ""}${inhalt}
  <div class="fuss"><span>Kostenlos üben mit Erklärungen und Aufgaben</span><b>${url}</b></div></div></body></html>`;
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

const BILDER = [["potenzgesetze-alle-regeln-uebersicht", POT], ["wurzelgesetze-regeln-beispiele-uebersicht", WUR], ["mitternachtsformel-abc-formel-beispiel", ABC], ["pq-formel-beispiel", PQ], ["zahlenmengen-n-z-q-r-uebersicht", ZM], ["binomische-formeln-beispiele", BIN], ["bruchrechnen-regeln-beispiele", BRU], ["satz-des-pythagoras-formel-beispiel", PYT], ["prozentrechnung-formeln-beispiele", PRO]].filter(b => !process.env.NUR || process.env.NUR.split(",").indexOf(b[0]) >= 0);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 1.5 });
  for(const [name, html] of BILDER){
    await pg.setContent(html); await pg.waitForTimeout(300);
    await pg.locator("#b").screenshot({ path: path.join(process.env.AUS || ZIEL, name + ".png") });
    console.log("ok", name);
  }
  await b.close();
})();
