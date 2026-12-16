// ============================================================
// packages/physics-core/groessen.js → /physics-core/groessen.js – Physikalische Größen mit Einheit (15.12.2026)
// Eine Größe = Zahlenwert × Einheit. Intern rechnet alles in SI-Basiseinheiten; die Dimension ist ein Vektor
// der Exponenten von [m, kg, s, A, K]. So lassen sich Antworten wie „60 m“, „0,06 km“ oder „6000cm“ gleich
// bewerten, und „60 s“ statt „60 m“ wird als falsche Einheit erkannt (nicht als falsche Zahl).
//
//   MS_GR.lies("12,5 km/h", lang?)          → { si: 3.4722…, dim: [1,0,-1,0,0,0], zahl: 12.5, einheit: "km/h" }
//                                      oder { fehler: "leer" | "zahl" | "einheit" | "unbekannt", einheit? }
//   MS_GR.vergleiche(antwort, soll, { tol }) → { ok, grund: "ok" | "wert" | "dimension" | "ohneEinheit" | … }
//        soll = { si, dim } oder Text wie "60 m"; tol = relative Toleranz (Standard 1 %, für Rundungen)
//   MS_GR.zeige(si, "km/h", { lang, stellen }) → "12,5 km/h" (Dezimalkomma je Sprache)
//   MS_GR.um(wert, "km/h", "m/s")    → 3.4722…   MS_GR.einheit("kWh") → { f, dim, sym }   MS_GR.dimGleich(a, b)
// Fachunabhängig – gehört zu physics.mistudia.com, nutzbar auch in Mathe (Sachaufgaben, Größen).
// ============================================================
(function(root){
  "use strict";
  // Dimension: [m, kg, s, A, K]
  // 6. Stelle = Geld (15.12.2026, Kachel Haushalt): € und ct passen so nie zu einer physikalischen Größe
  var L = [1,0,0,0,0,0], M = [0,1,0,0,0,0], T = [0,0,1,0,0,0], I = [0,0,0,1,0,0], K = [0,0,0,0,1,0], GELD = [0,0,0,0,0,1], EINS = [0,0,0,0,0,0];
  function mal(a, b){ return a.map(function(x, i){ return x + b[i]; }); }
  function hoch(a, n){ return a.map(function(x){ return x * n; }); }
  var V = mal(L, hoch(T, -1)), A_ = mal(L, hoch(T, -2)), N_ = mal(M, A_), J_ = mal(N_, L), W_ = mal(J_, hoch(T, -1)),
      VOLT = mal(W_, hoch(I, -1)), OHM = mal(VOLT, hoch(I, -1)), PA = mal(N_, hoch(L, -2)), RHO = mal(M, hoch(L, -3));
  // Einheit → Faktor zur SI-Einheit und Dimension. Schreibweisen ohne Sonderzeichen sind mit aufgeführt.
  var E = {};
  function def(namen, f, dim){ namen.split(" ").forEach(function(n){ E[n] = { f: f, dim: dim, sym: namen.split(" ")[0] }; }); }
  def("m", 1, L); def("km", 1000, L); def("dm", 0.1, L); def("cm", 0.01, L); def("mm", 0.001, L); def("µm μm um", 1e-6, L); def("nm", 1e-9, L);
  def("m² m^2 m2", 1, hoch(L, 2)); def("cm² cm^2 cm2", 1e-4, hoch(L, 2)); def("km² km^2 km2", 1e6, hoch(L, 2));
  def("m³ m^3 m3", 1, hoch(L, 3)); def("cm³ cm^3 cm3 ml mL", 1e-6, hoch(L, 3)); def("dm³ dm^3 dm3 l L", 1e-3, hoch(L, 3));
  def("s sek", 1, T); def("ms", 1e-3, T); def("µs μs us", 1e-6, T); def("ns", 1e-9, T);   /* µs, ns: 16.12.2026 (Kachel Relativität) */ def("min", 60, T); def("h std", 3600, T); def("d", 86400, T);
  // 15.12.2026 (Kachel Atome und Radioaktivität): Jahr (365,25 d), Aktivität (1 Bq = 1 Zerfall pro s), Dosis in Sievert (J/kg) und Dosisleistung
  def("a Jahr Jahre", 365.25 * 86400, T);
  def("Bq", 1, hoch(T, -1)); def("kBq", 1e3, hoch(T, -1)); def("MBq", 1e6, hoch(T, -1)); def("GBq", 1e9, hoch(T, -1));
  var SV = mal(J_, hoch(M, -1)); def("Sv", 1, SV); def("mSv", 1e-3, SV); def("µSv μSv uSv", 1e-6, SV);
  def("Sv/h", 1 / 3600, mal(SV, hoch(T, -1))); def("mSv/h", 1e-3 / 3600, mal(SV, hoch(T, -1))); def("µSv/h μSv/h uSv/h", 1e-6 / 3600, mal(SV, hoch(T, -1)));
  // 16.12.2026 (Kachel Astronomie): Astronomische Einheit (AE, engl. AU), Lichtjahr (Lj, engl. ly), Parsec
  def("AE", 1.495978707e11, L); def("AU au", 1.495978707e11, L); def("Lj LJ", 9.4607304725808e15, L); def("ly", 9.4607304725808e15, L);
  def("pc", 3.0856775814913673e16, L); def("kpc", 3.0856775814913673e19, L); def("Mpc", 3.0856775814913673e22, L);
  def("m/s ms^-1", 1, V); def("km/h kmh km/std", 1 / 3.6, V); def("cm/s", 0.01, V); def("km/s", 1000, V);
  def("m/s² m/s^2 m/s2 ms^-2", 1, A_);
  def("kgm/s Ns kgms^-1", 1, mal(M, V)); ["kgm/s", "Ns", "kgms^-1"].forEach(function(k){ E[k].sym = "kg·m/s"; }); def("rad/s", 1, hoch(T, -1)); def("U/min", 1 / 60, hoch(T, -1));   // 15.12.2026 (Kachel Impuls und Kreisbewegung): Impuls in kg·m/s = N·s, Winkelgeschwindigkeit, Drehzahl
  def("kg", 1, M); def("g", 1e-3, M); def("mg", 1e-6, M); def("t", 1000, M);
  def("N", 1, N_); def("kN", 1000, N_); def("mN", 1e-3, N_); def("µN μN uN", 1e-6, N_);
  def("eV", 1.602176634e-19, J_); def("keV", 1.602176634e-16, J_); def("MeV", 1.602176634e-13, J_); def("pm", 1e-12, L);   // 15.12.2026 (Kachel Wellen und Licht): Photonenenergie in eV, Röntgen-Wellenlängen in pm; GHz/THz/PHz stehen bei Hz
  def("J Nm", 1, J_); def("mJ", 1e-3, J_); def("µJ μJ uJ", 1e-6, J_); def("kJ", 1000, J_); def("MJ", 1e6, J_); def("Wh", 3600, J_); def("kWh", 3.6e6, J_);
  // 15.12.2026 (Kacheln Kernspaltung/Kernfusion und Teilchenphysik): atomare Masseneinheit, große Energien, Massen in MeV/c²
  def("u", 1.66053906660e-27, M); def("GeV", 1.602176634e-10, J_); def("TeV", 1.602176634e-7, J_);
  def("GJ", 1e9, J_); def("TJ", 1e12, J_); def("PJ", 1e15, J_); def("MWh", 3.6e9, J_); def("GWh", 3.6e12, J_); def("TWh", 3.6e15, J_);
  def("GW", 1e9, W_); def("TW", 1e12, W_); def("fm", 1e-15, L);
  def("1/a a^-1", 1 / (365.25 * 86400), hoch(T, -1)); def("1/d d^-1", 1 / 86400, hoch(T, -1)); def("1/h h^-1", 1 / 3600, hoch(T, -1)); def("1/min min^-1", 1 / 60, hoch(T, -1));   // Zerfallskonstante (Kachel Atome, Stufe 5)
  var C2 = 299792458 * 299792458;
  def("MeV/c² MeV/c^2 MeV/c2", 1.602176634e-13 / C2, M); def("GeV/c² GeV/c^2 GeV/c2", 1.602176634e-10 / C2, M); def("keV/c² keV/c^2 keV/c2", 1.602176634e-16 / C2, M); def("eV/c² eV/c^2 eV/c2", 1.602176634e-19 / C2, M);
  def("€ EUR Euro euro", 1, GELD); def("ct Cent cent", 0.01, GELD);
  def("€/kWh EUR/kWh Euro/kWh", 1 / 3.6e6, mal(GELD, hoch(J_, -1))); def("ct/kWh Cent/kWh", 0.01 / 3.6e6, mal(GELD, hoch(J_, -1)));
  def("W", 1, W_); def("kW", 1000, W_); def("MW", 1e6, W_); def("mW", 1e-3, W_);
  def("A", 1, I); def("mA", 1e-3, I); def("V", 1, VOLT); def("mV", 1e-3, VOLT); def("kV", 1000, VOLT);
  def("Ω Ohm ohm", 1, OHM); def("kΩ kOhm", 1000, OHM); def("MΩ MOhm", 1e6, OHM);
  def("Pa N/m² N/m2", 1, PA); def("hPa", 100, PA); def("kPa", 1000, PA); def("bar", 1e5, PA); def("mbar", 100, PA); def("N/cm² N/cm2", 1e4, PA); def("N/mm² N/mm2", 1e6, PA);
  def("kg/m³ kg/m^3 kg/m3", 1, RHO); def("g/cm³ g/cm^3 g/cm3", 1000, RHO);  def("g/ml g/mL", 1000, RHO); def("kg/l kg/L kg/dm³ kg/dm3", 1000, RHO);
  def("N/kg", 1, A_); def("N/m", 1, mal(N_, hoch(L, -1))); def("N/cm", 100, mal(N_, hoch(L, -1))); def("N/mm", 1000, mal(N_, hoch(L, -1)));
  def("Hz 1/s", 1, hoch(T, -1)); def("kHz", 1e3, hoch(T, -1)); def("MHz", 1e6, hoch(T, -1)); def("GHz", 1e9, hoch(T, -1)); def("THz", 1e12, hoch(T, -1)); def("PHz", 1e15, hoch(T, -1)); def("K", 1, K); def("C As", 1, mal(I, T));
  // 15.12.2026 (Kachel Elektrische Felder): Ladung mC/µC/nC/pC, Feldstärke N/C = V/m, Kapazität F = C/V
  var Q_ = mal(I, T), EF = mal(N_, hoch(Q_, -1)), FA = mal(Q_, hoch(VOLT, -1));
  def("mC", 1e-3, Q_); def("µC μC uC", 1e-6, Q_); def("nC", 1e-9, Q_); def("pC", 1e-12, Q_);
  def("N/C V/m", 1, EF); def("kN/C kV/m", 1e3, EF); def("MN/C MV/m", 1e6, EF); def("V/cm", 100, EF); ["N/C", "V/m", "kN/C", "kV/m", "MN/C", "MV/m"].forEach(function(k){ E[k].sym = k; });   // Anzeige in der Schreibweise, nach der gefragt wird
  var HE = mal(VOLT, mal(T, hoch(I, -1))); def("H Henry", 1, HE); def("mH", 1e-3, HE); def("µH μH uH", 1e-6, HE);   // Induktivität (Kachel Induktion)
  def("Wb", 1, mal(VOLT, T)); def("mWb", 1e-3, mal(VOLT, T));
  def("F Farad", 1, FA); def("mF", 1e-3, FA); def("µF μF uF", 1e-6, FA); def("nF", 1e-9, FA); def("pF", 1e-12, FA);
  // Magnetische Flussdichte (15.12.2026, Kachel Magnetismus): 1 T = 1 kg/(A·s²); „t“ klein bleibt die Tonne
  var TESLA = mal(M, mal(hoch(T, -2), hoch(I, -1))); def("T Tesla", 1, TESLA); def("mT", 1e-3, TESLA); def("µT μT uT", 1e-6, TESLA);
  // Winkel (ohne Dimension; eine Zahl ohne Einheit gilt trotzdem als „Einheit fehlt“) und Brechkraft
  def("° grad Grad deg", Math.PI / 180, EINS); def("rad", 1, EINS); def("dpt 1/m", 1, hoch(L, -1)); def("% Prozent", 0.01, EINS);
  // Wärme: °C nur für Temperaturen und Temperaturunterschiede in °C (Faktor 1 wie K, ohne Nullpunkt-Verschiebung), spezifische Wärmekapazität, spezifische Schmelz-/Verdampfungswärme
  def("°C grad C", 1, K); var JKG = mal(J_, hoch(M, -1)), CW = mal(JKG, hoch(K, -1));
  def("J/kg", 1, JKG); def("kJ/kg", 1000, JKG); def("MJ/kg", 1e6, JKG);
  def("J/(kg·K) J/(kgK) J/kgK J/(kg*K) J/(kg K)", 1, CW); def("kJ/(kg·K) kJ/(kgK) kJ/kgK kJ/(kg*K) kJ/(kg K)", 1000, CW);

  function einheit(s){ return E[normEinheit(s)] || null; }
  function normEinheit(s){
    return String(s || "").trim()
      .replace(/\s+/g, "")
      .replace(/·|\*|⋅/g, "")
      .replace(/⁻¹/g, "^-1").replace(/⁻²/g, "^-2")
      .replace(/²/g, "²").replace(/³/g, "³")
      .replace(/^Sek(unden?)?$/i, "s").replace(/^Std\.?$/i, "h")
      .replace(/^(km\/?Std\.?)$/i, "km/h");
  }
  // Zahl: Komma oder Punkt, Tausenderpunkte nur bei eindeutigen Gruppen, Zehnerpotenzen „1,2·10^3“, „1.2e3“, „1,2 × 10³“
  var HOCH = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
  var PUNKT = ["en", "zh", "ja"];   // Sprachen mit Dezimalpunkt: dort ist „1.250“ = 1,25 und „1,250“ = 1250
  function zahl(s, lang){
    s = String(s).trim().replace(/−/g, "-").replace(/\s+/g, "");
    var m = /^([+-]?[0-9.,]+)(?:(?:[·*×x]10\^?\(?([+-]?\d+)\)?)|(?:[·*×x]10([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))|(?:[eE]([+-]?\d+)))?$/.exec(s);
    if(!m) return NaN;
    var t = m[1], punkt = PUNKT.indexOf(lang) >= 0;
    if(punkt && /^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, "");                    // 1,250.5 (en)
    else if(punkt && /^[+-]?\d*\.\d+$/.test(t)) { /* 1.250 (en) = 1,25 */ }
    else if(/^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");          // 1.234,5
    else if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) && t.indexOf(".") >= 0) t = t.replace(/,/g, "");   // 1,234.5
    else { if((t.match(/[.,]/g) || []).length > 1) return NaN; t = t.replace(",", "."); }
    var x = parseFloat(t); if(!isFinite(x) || !/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
    var ex = m[2] != null ? +m[2] : m[4] != null ? +m[4] : null;
    if(m[3] != null){ var neg = m[3][0] === "⁻", ziff = m[3].replace("⁻", ""), e = 0; for(var i = 0; i < ziff.length; i++) e = e * 10 + HOCH[ziff[i]]; ex = neg ? -e : e; }
    return ex == null ? x : x * Math.pow(10, ex);
  }
  function lies(text, lang){
    var s = String(text == null ? "" : text).trim();
    if(!s) return { fehler: "leer" };
    // Zahl vorn, Einheit dahinter (mit oder ohne Leerzeichen)
    var m = /^([+\-−]?[0-9.,]+(?:\s*[·*×x]\s*10\s*(?:\^?\s*\(?[+\-−]?\d+\)?|[⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|[eE][+-]?\d+)?)\s*(.*)$/.exec(s);
    if(!m) return { fehler: "zahl" };
    var z = zahl(m[1], lang); if(isNaN(z)) return { fehler: "zahl" };
    var eStr = m[2].trim();
    if(!eStr) return { fehler: "einheit", zahl: z };
    var e = einheit(eStr); if(!e) return { fehler: "unbekannt", zahl: z, einheit: eStr };
    return { si: z * e.f, dim: e.dim.slice(), zahl: z, einheit: e.sym };
  }
  function dimGleich(a, b){ for(var i = 0; i < 5; i++) if(Math.abs((a[i] || 0) - (b[i] || 0)) > 1e-9) return false; return true; }
  function vergleiche(antwort, soll, o){
    o = o || {};
    var tol = o.tol == null ? 0.01 : o.tol, a = typeof antwort === "string" ? lies(antwort, o.lang) : antwort, s = typeof soll === "string" ? lies(soll) : soll;
    if(!s || s.fehler) throw new Error("MS_GR.vergleiche: Sollwert ungültig");
    if(a.fehler === "leer") return { ok: false, grund: "leer" };
    if(a.fehler === "einheit") return { ok: false, grund: "ohneEinheit" };
    if(a.fehler) return { ok: false, grund: a.fehler };
    if(!dimGleich(a.dim, s.dim)) return { ok: false, grund: "dimension" };
    var d = Math.abs(a.si - s.si), ok = s.si === 0 ? d < 1e-12 : d <= tol * Math.abs(s.si) + 1e-12;
    return { ok: ok, grund: ok ? "ok" : "wert" };
  }
  function um(wert, von, nach){ var a = einheit(von), b = einheit(nach); if(!a || !b || !dimGleich(a.dim, b.dim)) return NaN; return wert * a.f / b.f; }
  function zeige(si, nach, o){
    o = o || {};
    var e = einheit(nach); if(!e) return String(si);
    var x = si / e.f, st = o.stellen == null ? 3 : o.stellen;
    var r = Math.round(x * Math.pow(10, st)) / Math.pow(10, st);
    var s = String(r); if(/e/.test(s)) s = r.toPrecision(4);
    if(["en", "zh", "ja"].indexOf(o.lang || "de") < 0) s = s.replace(".", ",");
    return s.replace("-", "−") + (e.sym === "°" ? "" : " ") + e.sym;
  }
  var API = { lies: lies, zahl: zahl, einheit: einheit, vergleiche: vergleiche, um: um, zeige: zeige, dimGleich: dimGleich, EINHEITEN: E, version: "20261216c" };
  if(typeof module === "object" && module.exports) module.exports = API; else root.MS_GR = API;
})(typeof window !== "undefined" ? window : globalThis);
