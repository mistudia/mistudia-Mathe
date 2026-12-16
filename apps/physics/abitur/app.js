// ============================================================
// physik/abitur/app.js – Kachel „Abi-Training Physik“ (miStudia Physik, 16.12.2026, Wunsch Markus: Abituraufgaben)
// Selbst geschriebene, mehrteilige Aufgaben im Stil des bayerischen Abiturs (Ph12/Ph13) – keine Original-Prüfungsaufgaben.
// Jede Teilaufgabe hat Bewertungseinheiten (BE): richtig im 1. Versuch = volle BE, im 2. Versuch = halbe BE (abgerundet),
// Lösung gezeigt = 0 BE. Am Ende Notenpunkte nach der üblichen 15-Punkte-Tabelle. Zahlen bei jedem Aufruf neu („Neue Zahlen“).
// Aufgaben: fs Fadenstrahlrohr · ko Plattenkondensator · in Induktion (Leiterschleife) · ph Photoeffekt (Gegenfeld) ·
//           ra Radioaktivität (Iod-131) · gi optisches Gitter · seit 16.12.2026 (2): fh Franck-Hertz · hs Wasserstoffspektrum ·
//           kb Kernbindungsenergie · sk Schwingkreis · dp Doppler-Effekt. Antworten als Größe mit Einheit (/physics-core/groessen.js), Toleranz 2 %.
// ============================================================
(function(){
  "use strict";
  var PD = window.PAB, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de";
  var E0 = 1.602176634e-19, ME = 9.1093837e-31, H = 6.62607015e-34, C = 299792458, EPS = 8.8541878e-12;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function dez(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function sci(x, e){ var p = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, p); if(m >= 9.995){ m = 1; p++; }
    return dez(m.toFixed(2).replace(/\.?0+$/, "")) + " · 10" + (p < 0 ? "⁻" : "") + String(Math.abs(p)).split("").map(function(d){ return HOCH[+d]; }).join("") + (e ? " " + e : ""); }
  function G(si, e, st){ var f = MS_GR.einheit(e), x = si / f.f;
    if(Math.abs(x) >= 1e6 || (Math.abs(x) < 1e-3 && x !== 0)) return sci(x, f.sym);
    return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function rund(x, st){ var f = Math.pow(10, st); return Math.round(x * f) / f; }
  var K_E = function(){ return dez("1.602") + " · 10⁻¹⁹ C"; }, K_M = function(){ return dez("9.11") + " · 10⁻³¹ kg"; }, K_H = function(){ return dez("6.63") + " · 10⁻³⁴ J s"; }, K_C = "3 · 10⁸ m/s", K_EPS = function(){ return dez("8.85") + " · 10⁻¹² As/(Vm)"; };

  // ---------- Aufgaben: werte() erzeugt Zahlen, teile = [[Textschlüssel, BE, Einheit, Stellen, Ergebnis(w), Lösungszeilen(w)]] ----------
  var AUFG = {
    fs: { werte: function(){ var U = wahl([150, 200, 250, 300]), B = wahl([0.8, 1.0, 1.2, 1.5]) * 1e-3, v = Math.sqrt(2 * E0 * U / ME); return { U: U, B: B, v: v, r: ME * v / (E0 * B), T: 2 * Math.PI * ME / (E0 * B) }; },
      platz: function(w){ return { U: G(w.U, "V", 0), B: G(w.B, "mT", 2) }; },
      teile: [["q_fs1", 3, "km/s", 0, function(w){ return w.v; }, function(w){ return ["e · U = ½ · m · v²  →  v = √(2 · e · U : m)", "v = √(2 · " + K_E() + " · " + G(w.U, "V", 0) + " : " + K_M() + ") = " + G(w.v, "km/s", 0)]; }],
        ["q_fs2", 4, "cm", 2, function(w){ return w.r; }, function(w){ return ["F_L ⊥ v  →  F_L = F_Z:  e · v · B = m · v² : r", "r = m · v : (e · B) = " + K_M() + " · " + G(w.v, "km/s", 0) + " : (" + K_E() + " · " + G(w.B, "mT", 2) + ") = " + G(w.r, "cm", 2)]; }],
        ["q_fs3", 3, "ns", 1, function(w){ return w.T; }, function(w){ return ["T = 2π · r : v = 2π · m : (e · B)  – " + t("r_fs3"), "T = 2π · " + K_M() + " : (" + K_E() + " · " + G(w.B, "mT", 2) + ") = " + G(w.T, "ns", 1)]; }]] },
    ko: { werte: function(){ var A = wahl([100, 200, 400]) * 1e-4, d = wahl([2, 4, 5]) * 1e-3, U = wahl([100, 200, 500]), Cc = EPS * A / d; return { A: A, d: d, U: U, E: U / d, C: Cc, Q: Cc * U, W: 0.5 * Cc * U * U }; },
      platz: function(w){ return { A: G(w.A, "cm²", 0), d: G(w.d, "mm", 0), U: G(w.U, "V", 0) }; },
      teile: [["q_ko1", 2, "kV/m", 1, function(w){ return w.E; }, function(w){ return ["E = U : d", "E = " + G(w.U, "V", 0) + " : " + G(w.d, "mm", 0) + " = " + G(w.E, "kV/m", 1)]; }],
        ["q_ko2", 2, "pF", 1, function(w){ return w.C; }, function(w){ return ["C = ε₀ · A : d", "C = " + K_EPS() + " · " + G(w.A, "m²", 3) + " : " + G(w.d, "m", 3) + " = " + G(w.C, "pF", 1)]; }],
        ["q_ko3", 2, "nC", 2, function(w){ return w.Q; }, function(w){ return ["Q = C · U", "Q = " + G(w.C, "pF", 1) + " · " + G(w.U, "V", 0) + " = " + G(w.Q, "nC", 2)]; }],
        ["q_ko4", 3, "µJ", 2, function(w){ return w.W; }, function(w){ return ["W = ½ · C · U²", "W = ½ · " + G(w.C, "pF", 1) + " · (" + G(w.U, "V", 0) + ")² = " + G(w.W, "µJ", 2)]; }]] },
    in: { werte: function(){ var l = wahl([5, 8, 10]) * 0.01, R = wahl([0.5, 1, 2]), v = wahl([2, 4, 5]) * 0.01, B = wahl([0.2, 0.5, 0.8]), U = B * l * v, I = U / R; return { l: l, R: R, v: v, B: B, U: U, I: I, F: B * I * l }; },
      platz: function(w){ return { l: G(w.l, "cm", 0), R: G(w.R, "Ω", 1), v: G(w.v, "cm/s", 0), B: G(w.B, "T", 1) }; },
      teile: [["q_in1", 3, "mV", 2, function(w){ return w.U; }, function(w){ return ["U_ind = B · l · v  – " + t("r_in1"), "U_ind = " + G(w.B, "T", 1) + " · " + G(w.l, "m", 2) + " · " + G(w.v, "m/s", 2) + " = " + G(w.U, "mV", 2)]; }],
        ["q_in2", 2, "mA", 2, function(w){ return w.I; }, function(w){ return ["I = U_ind : R", "I = " + G(w.U, "mV", 2) + " : " + G(w.R, "Ω", 1) + " = " + G(w.I, "mA", 2)]; }],
        ["q_in3", 3, "mN", 3, function(w){ return w.F; }, function(w){ return ["F = B · I · l  – " + t("r_in3"), "F = " + G(w.B, "T", 1) + " · " + G(w.I, "A", 4) + " · " + G(w.l, "m", 2) + " = " + G(w.F, "mN", 3)]; }]] },
    ph: { werte: function(){ var lam = wahl([365, 405, 436]) * 1e-9, Wm = wahl([1.9, 2.1, 2.3]), Eph = H * C / lam / E0, U0 = rund(Eph - Wm, 2), W = Eph - U0; return { lam: lam, U0: U0, E: Eph * E0, W: W * E0, lg: H * C / (W * E0) }; },
      platz: function(w){ return { lam: G(w.lam, "nm", 0), U0: G(w.U0, "V", 2) }; },
      teile: [["q_ph1", 2, "eV", 2, function(w){ return w.E; }, function(w){ return ["E = h · c : λ", "E = " + K_H() + " · " + K_C + " : " + G(w.lam, "nm", 0) + " = " + sci(w.E, "J") + " = " + G(w.E, "eV", 2)]; }],
        ["q_ph2", 3, "eV", 2, function(w){ return w.W; }, function(w){ return ["h · f = W + e · U₀  →  W = E − e · U₀", "W = " + G(w.E, "eV", 2) + " − " + G(w.U0 * E0, "eV", 2) + " = " + G(w.W, "eV", 2)]; }],
        ["q_ph3", 3, "nm", 0, function(w){ return w.lg; }, function(w){ return ["h · c : λ_G = W  →  λ_G = h · c : W", "λ_G = " + K_H() + " · " + K_C + " : " + sci(w.W, "J") + " = " + G(w.lg, "nm", 0)]; }]] },
    ra: { werte: function(){ var A0 = wahl([200, 400, 800]) * 1e6, td = wahl([4, 12, 20]), p = wahl([10, 20, 25]), T = 8.0; return { A0: A0, td: td, p: p, A: A0 * Math.pow(2, -td / T), tp: T * Math.log(100 / p) / Math.LN2 * 86400, lam: Math.LN2 / (T * 86400) }; },
      platz: function(w){ return { A0: G(w.A0, "MBq", 0), t: G(w.td * 86400, "d", 0), p: String(w.p) }; },
      teile: [["q_ra1", 3, "MBq", 1, function(w){ return w.A; }, function(w){ return ["A(t) = A₀ · (½)^(t : T½)", "A = " + G(w.A0, "MBq", 0) + " · (½)^(" + w.td + " d : 8 d) = " + G(w.A, "MBq", 1)]; }],
        ["q_ra2", 3, "d", 1, function(w){ return w.tp; }, function(w){ return ["(½)^(t : T½) = " + dez(String(w.p / 100)) + "  →  t = T½ · log₂(100 : " + w.p + ")", "t = 8 d · log₂(" + dez(String(rund(100 / w.p, 2))) + ") = " + G(w.tp, "d", 1)]; }],
        ["q_ra3", 2, "1/s", 3, function(w){ return w.lam; }, function(w){ return ["λ = ln 2 : T½", "λ = " + dez("0.693") + " : (8 · 86 400 s) = " + sci(w.lam, "1/s")]; }]] },
    gi: { werte: function(){ var N = wahl([300, 500, 600]), a = wahl([1.0, 1.5, 2.0]), lt = wahl([532, 633, 650]) * 1e-9, g = 1e-3 / N, s1 = rund(a * Math.tan(Math.asin(lt / g)), 3), lam = g * Math.sin(Math.atan(s1 / a));
        return { N: N, a: a, s1: s1, g: g, lam: lam, s2: a * Math.tan(Math.asin(2 * lam / g)) }; },
      platz: function(w){ return { N: String(w.N), a: G(w.a, "m", 1), s1: G(w.s1, "cm", 1) }; },
      teile: [["q_gi1", 2, "µm", 2, function(w){ return w.g; }, function(w){ return ["g = 1 mm : N", "g = 1 mm : " + w.N + " = " + G(w.g, "µm", 2)]; }],
        ["q_gi2", 3, "nm", 0, function(w){ return w.lam; }, function(w){ return ["tan α₁ = s₁ : a;  g · sin α₁ = 1 · λ", "α₁ = arctan(" + G(w.s1, "cm", 1) + " : " + G(w.a, "m", 1) + ") = " + dez((Math.atan(w.s1 / w.a) * 180 / Math.PI).toFixed(1)) + "°;  λ = " + G(w.g, "µm", 2) + " · sin α₁ = " + G(w.lam, "nm", 0)]; }],
        ["q_gi3", 3, "cm", 1, function(w){ return w.s2; }, function(w){ return ["sin α₂ = 2 · λ : g;  s₂ = a · tan α₂  – " + t("r_gi3"), "α₂ = arcsin(2 · " + G(w.lam, "nm", 0) + " : " + G(w.g, "µm", 2) + ") = " + dez((Math.asin(2 * w.lam / w.g) * 180 / Math.PI).toFixed(1)) + "°;  s₂ = " + G(w.a, "m", 1) + " · tan α₂ = " + G(w.s2, "cm", 1)]; }]] },
    // 16.12.2026 (2): Franck-Hertz, Wasserstoffspektrum, Kernbindungsenergie, Schwingkreis, Doppler-Effekt
    fh: { werte: function(){ var dU = wahl([4.8, 4.9, 5.0]), E = dU * E0; return { dU: dU, E: E, lam: H * C / E, v: Math.sqrt(2 * E / ME) }; },
      platz: function(w){ return { dU: G(w.dU, "V", 1) }; },
      teile: [["q_fh1", 2, "eV", 1, function(w){ return w.E; }, function(w){ return ["E = e · ΔU", "E = e · " + G(w.dU, "V", 1) + " = " + G(w.E, "eV", 1) + " = " + sci(w.E, "J")]; }],
        ["q_fh2", 3, "nm", 0, function(w){ return w.lam; }, function(w){ return ["E = h · c : λ  →  λ = h · c : E", "λ = " + K_H() + " · " + K_C + " : " + sci(w.E, "J") + " = " + G(w.lam, "nm", 0)]; }],
        ["q_fh3", 3, "km/s", 0, function(w){ return w.v; }, function(w){ return ["½ · m · v² = E  →  v = √(2 · E : m)", "v = √(2 · " + sci(w.E, "J") + " : " + K_M() + ") = " + G(w.v, "km/s", 0)]; }]] },
    hs: { werte: function(){ var n = wahl([3, 4, 5]), E = 13.6 * (1 / 4 - 1 / (n * n)) * E0; return { n: n, E: E, lam: H * C / E, ion: 13.6 / (n * n) * E0 }; },
      platz: function(w){ return { n: String(w.n) }; },
      teile: [["q_hs1", 3, "eV", 2, function(w){ return w.E; }, function(w){ return ["E = Eₙ − E₂ = 13,6 eV · (1/2² − 1/" + w.n + "²)".replace("13,6", dez("13.6")), "E = " + G(w.E, "eV", 2)]; }],
        ["q_hs2", 3, "nm", 0, function(w){ return w.lam; }, function(w){ return ["λ = h · c : E", "λ = " + K_H() + " · " + K_C + " : " + sci(w.E, "J") + " = " + G(w.lam, "nm", 0)]; }],
        ["q_hs3", 2, "eV", 2, function(w){ return w.ion; }, function(w){ return ["E_ion = 0 − Eₙ = " + dez("13.6") + " eV : " + w.n + "²", "E_ion = " + G(w.ion, "eV", 2)]; }]] },
    kb: { werte: function(){ var k = wahl([["⁴He", 2, 2, 4.001506], ["¹²C", 6, 6, 11.996709], ["¹⁶O", 8, 8, 15.990526], ["⁵⁶Fe", 26, 30, 55.920673]]), U = 1.66053906660e-27, dm = k[1] * 1.007276 + k[2] * 1.008665 - k[3], EB = dm * 931.5 * 1.602176634e-13;
        return { kern: k[0], Z: k[1], N: k[2], mK: k[3] * U, dm: dm * U, dmu: dm, EB: EB, EA: EB / (k[1] + k[2]) }; },
      platz: function(w){ return { kern: w.kern, Z: String(w.Z), N: String(w.N), mK: G(w.mK, "u", 6) }; },
      teile: [["q_kb1", 3, "u", 5, function(w){ return w.dm; }, function(w){ return ["Δm = Z · m_p + N · m_n − m_K", "Δm = " + w.Z + " · " + dez("1.007276") + " u + " + w.N + " · " + dez("1.008665") + " u − " + G(w.mK, "u", 6) + " = " + G(w.dm, "u", 5)]; }],
        ["q_kb2", 2, "MeV", 1, function(w){ return w.EB; }, function(w){ return ["E_B = Δm · c²", "E_B = " + G(w.dm, "u", 5) + " · " + dez("931.5") + " MeV/u = " + G(w.EB, "MeV", 1)]; }],
        ["q_kb3", 2, "MeV", 2, function(w){ return w.EA; }, function(w){ return ["E_B : A  (A = Z + N = " + (w.Z + w.N) + ")", "E_B : A = " + G(w.EB, "MeV", 1) + " : " + (w.Z + w.N) + " = " + G(w.EA, "MeV", 2)]; }]] },
    sk: { werte: function(){ var L = wahl([10, 20, 50]) * 1e-3, Cc = wahl([1, 2, 4.7]) * 1e-6, U0 = wahl([10, 20]), T = 2 * Math.PI * Math.sqrt(L * Cc); return { L: L, C: Cc, U0: U0, T: T, f: 1 / T, I: U0 * Math.sqrt(Cc / L) }; },
      platz: function(w){ return { C: G(w.C, "µF", 1), U0: G(w.U0, "V", 0), L: G(w.L, "mH", 0) }; },
      teile: [["q_sk1", 3, "Hz", 0, function(w){ return w.f; }, function(w){ return ["f = 1 : (2π · √(L · C))  (Thomson)", "f = 1 : (2π · √(" + G(w.L, "H", 3) + " · " + sci(w.C, "F") + ")) = " + G(w.f, "Hz", 0)]; }],
        ["q_sk2", 2, "ms", 2, function(w){ return w.T; }, function(w){ return ["T = 1 : f", "T = 1 : " + G(w.f, "Hz", 0) + " = " + G(w.T, "ms", 2)]; }],
        ["q_sk3", 3, "mA", 0, function(w){ return w.I; }, function(w){ return ["½ · C · U₀² = ½ · L · I_max²  →  I_max = U₀ · √(C : L)", "I_max = " + G(w.U0, "V", 0) + " · √(" + sci(w.C, "F") + " : " + G(w.L, "H", 3) + ") = " + G(w.I, "mA", 0)]; }]] },
    dp: { werte: function(){ var f0 = wahl([600, 700, 800]), v = wahl([20, 25, 30]), f1 = f0 * 340 / (340 - v), f2 = f0 * 340 / (340 + v); return { f0: f0, v: v, f1: f1, f2: f2, df: f1 - f2 }; },
      platz: function(w){ return { v: G(w.v, "m/s", 0), f0: G(w.f0, "Hz", 0) }; },
      teile: [["q_dp1", 3, "Hz", 0, function(w){ return w.f1; }, function(w){ return ["f₁ = f₀ · c : (c − v)", "f₁ = " + G(w.f0, "Hz", 0) + " · 340 : (340 − " + w.v + ") = " + G(w.f1, "Hz", 0)]; }],
        ["q_dp2", 2, "Hz", 0, function(w){ return w.f2; }, function(w){ return ["f₂ = f₀ · c : (c + v)", "f₂ = " + G(w.f0, "Hz", 0) + " · 340 : (340 + " + w.v + ") = " + G(w.f2, "Hz", 0)]; }],
        ["q_dp3", 2, "Hz", 0, function(w){ return w.df; }, function(w){ return ["Δf = f₁ − f₂", "Δf = " + G(w.f1, "Hz", 0) + " − " + G(w.f2, "Hz", 0) + " = " + G(w.df, "Hz", 0)]; }]] }
  };
  var LISTE = ["fs", "ko", "in", "sk", "gi", "dp", "ph", "fh", "hs", "kb", "ra"];
  var akt = "fs", W = null, S = [];   // S[i] = { v: Versuche, be: erreichte BE, fertig, txt }
  try { var q0 = new URLSearchParams(location.search).get("a"); if(AUFG[q0]) akt = q0; } catch(e){}
  function npAus(p){ var T = [95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 33, 27, 20]; for(var i = 0; i < T.length; i++) if(p >= T[i]) return 15 - i; return 0; }
  function neu(){ W = AUFG[akt].werte(); S = AUFG[akt].teile.map(function(){ return { v: 0, be: 0, fertig: false, txt: "" }; }); zeichne(); }
  function stand(){
    var A = AUFG[akt], max = 0, p = 0, alle = true;
    A.teile.forEach(function(x, i){ max += x[1]; p += S[i].be; if(!S[i].fertig) alle = false; });
    $("abStand").innerHTML = esc(t("ergebnis", { p: p, m: max })) + (alle ? " · <b>" + esc(t("np", { n: npAus(100 * p / max) })) + "</b>" : "");
  }
  function zeichne(){
    var A = AUFG[akt], pl = A.platz(W), buch = "abcdefg";
    $("abWahl").innerHTML = LISTE.map(function(k){ return '<option value="' + k + '"' + (k === akt ? " selected" : "") + ">" + esc(t("t_" + k)) + "</option>"; }).join("");
    $("abKopf").textContent = t("t_" + akt);
    $("abCtx").innerHTML = '<bdi dir="auto">' + esc(t("c_" + akt, pl)) + "</bdi>";
    $("abTeile").innerHTML = A.teile.map(function(x, i){
      var s = S[i];
      return '<li class="abT" data-i="' + i + '"><p class="abQ"><b>' + buch[i] + ")</b> " + esc(t(x[0], pl)) + ' <span class="abBE">(' + x[1] + " " + esc(t("be")) + ")</span></p>" +
        '<div class="antwortzeile"><input class="abIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t("eingabe") + " (" + MS_GR.einheit(x[2]).sym + ")") + '" aria-label="' + esc(t("eingabe")) + '"' + (s.fertig ? " disabled" : "") + ' value="' + esc(s.txt) + '">' +
        '<button type="button" class="knopf abP"' + (s.fertig ? " disabled" : "") + ">" + esc(t("pruefen")) + '</button><button type="button" class="knopf hell abL"' + (s.fertig ? " disabled" : "") + ">" + esc(t("loesung")) + "</button></div>" +
        '<p class="meldung" aria-live="polite"></p><div class="abLoes"' + (s.fertig ? "" : " hidden") + ">" + loesHtml(x) + "</div></li>";
    }).join("");
    $("abTeile").querySelectorAll(".abT").forEach(function(li){
      var i = +li.dataset.i, inp = li.querySelector(".abIn");
      li.querySelector(".abP").addEventListener("click", function(){ pruefe(i, li); });
      li.querySelector(".abL").addEventListener("click", function(){ var s = S[i]; if(s.fertig) return; s.fertig = true; s.be = 0; zeige(li, i, ""); });
      inp.addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); pruefe(i, li); } });
      inp.addEventListener("input", function(){ S[i].txt = inp.value; });
    });
    stand();
  }
  function loesHtml(x){ return "<b>" + esc(t("loesungIst")) + ':</b><br><bdi dir="ltr">' + x[5](W).map(esc).join("<br>") + "</bdi>"; }
  function zeige(li, i, msg, cls){
    var m = li.querySelector(".meldung"); m.textContent = msg; m.className = "meldung" + (cls ? " " + cls : "");
    li.querySelector(".abLoes").hidden = false; li.querySelectorAll("input, button").forEach(function(b){ b.disabled = true; }); stand();
  }
  function pruefe(i, li){
    var x = AUFG[akt].teile[i], s = S[i], m = li.querySelector(".meldung"); if(s.fertig) return;
    var r = MS_GR.vergleiche(li.querySelector(".abIn").value, { si: x[4](W), dim: MS_GR.einheit(x[2]).dim.slice() }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt"){ m.className = "meldung schlecht"; m.textContent = r.grund === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies(li.querySelector(".abIn").value, lang).einheit || "") }) : t(r.grund); return; }
    if(r.grund === "dimension"){ m.className = "meldung schlecht"; m.textContent = t("dimension"); return; }
    s.v++;
    if(r.ok){ s.fertig = true; s.be = s.v === 1 ? x[1] : Math.floor(x[1] / 2); zeige(li, i, t(s.v === 1 ? "richtig" : "richtig2"), "gut"); if(s.v === 1){ try { if(window.vbJubel && S.every(function(z){ return z.fertig; })) vbJubel(); } catch(e){} } return; }
    if(s.v < 2){ m.className = "meldung schlecht"; m.textContent = t("falsch"); return; }
    s.fertig = true; s.be = 0; zeige(li, i, t("falsch2"), "schlecht");
  }
  function alles(){
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "miStudia Physik – " + t("titel");
    ["titel", "vorschau", "intro", "hinweis", "konst", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("zurueck").textContent = "‹ " + t("zurueck"); $("tWahl").textContent = t("waehle"); $("abNeu").textContent = "↻ " + t("neu");
    var vals = S.map(function(s){ return s; }); zeichne();
    S = vals; $("abTeile").querySelectorAll(".abT").forEach(function(li){ var i = +li.dataset.i, s = S[i]; if(s.fertig){ var m = li.querySelector(".meldung"); m.textContent = s.be ? t(s.v === 1 ? "richtig" : "richtig2") : (s.v >= 2 ? t("falsch2") : ""); m.className = "meldung " + (s.be ? "gut" : "schlecht"); } });
  }
  $("abWahl").addEventListener("change", function(){ akt = $("abWahl").value; neu(); });
  $("abNeu").addEventListener("click", neu);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  W = AUFG[akt].werte(); S = AUFG[akt].teile.map(function(){ return { v: 0, be: 0, fertig: false, txt: "" }; });
  alles();
})();
