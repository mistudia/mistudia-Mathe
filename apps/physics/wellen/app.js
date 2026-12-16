// ============================================================
// physik/wellen/app.js – Kachel „Wellen und Licht“ (miStudia Physik, 15.12.2026, Wunsch Markus: Wellenlänge, Farben, Spektrum für die oberen Klassen)
// Erklärung 1: elektromagnetisches Spektrum – logarithmischer Regler von 1 km bis 1 pm, Bereich, Frequenz, Photonenenergie, Farbe im Sichtbaren; Beispiel-Knöpfe.
// Erklärung 2: Gitter – Wellenlänge, Linien pro mm, Schirmabstand; Maxima k = 0, ±1, ±2 auf dem Schirm (d · sin α = k · λ), wahlweise weißes Licht.
// Üben über die Aufgaben-Engine (Fach physics), Typ physics.wellen:
//   Stufe 1 Licht λ ↔ f · 2 Radio/WLAN/Mikrowelle · 3 Photonenenergie E = h · f in eV · 4 Gitter (Winkel bzw. Wellenlänge)
//   Stufe 5 (16.12.2026): Doppelspalt – Streifenabstand bzw. Wellenlänge (Δx = λ · e : d)
//   Themen: em-wellen (Stufen 1, 2, 4, 5), atome (Stufe 3, Gymnasium Ph9 Photonenmodell).
// ============================================================
(function(){
  "use strict";
  var PD = window.PW, lang = window.MS_CORE ? MS_CORE.sprache(PD) : "de", stufe = 1, A = null, versuch = 0, fertig = false, richtig = 0, anzahl = 0;
  var C = 3e8, H = 6.62607015e-34, EV = 1.602176634e-19;
  function $(id){ return document.getElementById(id); }
  function t(k, v){ var s = (PD[lang] && PD[lang][k]) || PD.de[k] || k; if(v) for(var x in v) s = String(s).split("{" + x + "}").join(v[x]); return s; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function G(si, e, st){ return MS_GR.zeige(si, e, { lang: lang, stellen: st == null ? 3 : st }); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function dez(s){ return ["en", "zh", "ja"].indexOf(lang) < 0 ? String(s).replace(".", ",") : String(s); }
  var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function sci(x, einheit){   // 3,0 · 10¹⁴ Hz
    if(!(x > 0)) return "0 " + einheit;
    var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if(m >= 9.995){ m = 1; e++; }
    var ex = String(Math.abs(e)).split("").map(function(d){ return HOCH[+d]; }).join("");
    return dez(m.toFixed(m < 10 ? 2 : 1).replace(/\.?0+$/, "")) + " · 10" + (e < 0 ? "⁻" : "") + ex + " " + einheit;
  }
  // gut lesbare Einheit je nach Größe
  function lamTxt(l){ return l >= 1000 ? G(l, "km", 2) : l >= 1 ? G(l, "m", 2) : l >= 0.01 ? G(l, "cm", 2) : l >= 1e-3 ? G(l, "mm", 2) : l >= 1e-6 ? G(l, "µm", 2) : l >= 1e-9 ? G(l, "nm", 1) : G(l, "pm", 2); }
  function fTxt(f){ return f < 1e3 ? G(f, "Hz", 1) : f < 1e6 ? G(f, "kHz", 2) : f < 1e9 ? G(f, "MHz", 2) : f < 1e12 ? G(f, "GHz", 2) : f < 1e15 ? G(f, "THz", 0) : sci(f, "Hz"); }
  function eTxt(e){ var v = e / EV; return v >= 1e6 ? G(e, "MeV", 2) : v >= 1e3 ? G(e, "keV", 2) : v >= 0.01 ? G(e, "eV", 2) : sci(v, "eV"); }

  // ---------- Farben ----------
  function rgb(nm){   // Näherung für Spektralfarben 380 … 780 nm
    var r = 0, g = 0, b = 0;
    if(nm < 440){ r = -(nm - 440) / 60; b = 1; } else if(nm < 490){ g = (nm - 440) / 50; b = 1; } else if(nm < 510){ g = 1; b = -(nm - 510) / 20; }
    else if(nm < 580){ r = (nm - 510) / 70; g = 1; } else if(nm < 645){ r = 1; g = -(nm - 645) / 65; } else { r = 1; }
    var f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
    function k(c){ return Math.round(255 * Math.pow(Math.max(0, c) * f, 0.8)); }
    return "rgb(" + k(r) + "," + k(g) + "," + k(b) + ")";
  }
  function farbName(nm){ return nm < 450 ? "c_vio" : nm < 485 ? "c_bla" : nm < 500 ? "c_cya" : nm < 565 ? "c_gru" : nm < 590 ? "c_gel" : nm < 625 ? "c_ora" : "c_rot"; }
  function bereich(l){ return l >= 1e-1 ? "b_radio" : l >= 1e-3 ? "b_mikro" : l > 780e-9 ? "b_ir" : l >= 380e-9 ? "b_sicht" : l >= 10e-9 ? "b_uv" : l >= 10e-12 ? "b_roe" : "b_gam"; }

  // ---------- Aufgaben ----------
  function erzeugeA(lv){
    var A = { lv: lv, w: {} }, w = A.w;
    if(lv === 1){
      A.art = wahl(["lf", "lf", "fl"]);
      if(A.art === "lf"){ w.l = wahl([405, 450, 500, 532, 550, 600, 633, 650, 700]) * 1e-9; w.f = C / w.l; A.geg = [["λ", w.l, "nm"], ["c", C, "m/s"]]; A.ges = ["f", "THz"]; A.si = w.f; }
      else { w.f = wahl([400, 450, 500, 600, 625, 750]) * 1e12; w.l = C / w.f; A.geg = [["f", w.f, "THz"], ["c", C, "m/s"]]; A.ges = ["λ", "nm"]; A.si = w.l; }
    } else if(lv === 2){
      A.art = wahl(["radio", "wlan", "radioF"]);
      if(A.art === "radio"){ w.f = wahl([87.5, 90, 100, 105, 107.5, 0.6, 1.5]) * 1e6; w.l = C / w.f; A.geg = [["f", w.f, w.f < 1e7 ? "kHz" : "MHz"], ["c", C, "m/s"]]; A.ges = ["λ", "m"]; A.si = w.l; }
      else if(A.art === "wlan"){ w.f = wahl([2.4, 2.45, 5, 6]) * 1e9; w.l = C / w.f; A.geg = [["f", w.f, "GHz"], ["c", C, "m/s"]]; A.ges = ["λ", "cm"]; A.si = w.l; }
      else { w.l = wahl([3, 1.5, 2, 6, 0.12, 0.3]); w.f = C / w.l; A.geg = [["λ", w.l, w.l < 1 ? "cm" : "m"], ["c", C, "m/s"]]; A.ges = ["f", w.f >= 1e9 ? "GHz" : "MHz"]; A.si = w.f; }
    } else if(lv === 3){
      A.art = wahl(["eL", "eL", "eF", "eLam"]);
      if(A.art === "eL"){ w.l = wahl([400, 450, 500, 550, 600, 650, 700, 250]) * 1e-9; w.E = H * C / w.l; A.geg = [["λ", w.l, "nm"], ["c", C, "m/s"], ["h", H, "Js"]]; A.ges = ["E", "eV"]; A.si = w.E; }
      else if(A.art === "eF"){ w.f = wahl([5e14, 6e14, 7.5e14, 1e15, 3e15]); w.E = H * w.f; A.geg = [["f", w.f, "Hz"], ["h", H, "Js"]]; A.ges = ["E", "eV"]; A.si = w.E; }
      else { w.Eev = wahl([1.8, 2, 2.5, 3, 3.1]); w.E = w.Eev * EV; w.l = H * C / w.E; A.geg = [["E", w.E, "eV"], ["c", C, "m/s"], ["h", H, "Js"]]; A.ges = ["λ", "nm"]; A.si = w.l; }
    } else if(lv === 5){
      // 16.12.2026 (Wunsch Markus): Doppelspalt – Streifenabstand Δx = λ · e : d bzw. Wellenlänge aus dem Streifenabstand
      A.art = wahl(["dsAbst", "dsAbst", "dsLam"]);
      w.d = wahl([0.1, 0.2, 0.25, 0.4, 0.5]) * 1e-3; w.e = wahl([1, 1.5, 2, 2.5, 3]);
      if(A.art === "dsAbst"){ w.l = wahl([450, 532, 600, 633, 650]) * 1e-9; w.dx = w.l * w.e / w.d; A.geg = [["λ", w.l, "nm"], ["d", w.d, "mm"], ["e", w.e, "m"]]; A.ges = ["Δx", "mm"]; A.si = w.dx; }
      else { w.dx = Math.round(wahl([450, 532, 600, 633, 650]) * 1e-9 * w.e / w.d * 1e4) / 1e4; w.l = w.dx * w.d / w.e; A.geg = [["Δx", w.dx, "mm"], ["d", w.d, "mm"], ["e", w.e, "m"]]; A.ges = ["λ", "nm"]; A.si = w.l; }
    } else {
      A.art = wahl(["gWin", "gWin", "gLam"]);
      w.n = wahl([100, 200, 300, 500, 600]); w.d = 1e-3 / w.n;
      if(A.art === "gWin"){
        w.l = wahl([450, 500, 532, 600, 633, 650]) * 1e-9; w.k = w.n <= 300 ? wahl([1, 2]) : 1; w.a = Math.asin(w.k * w.l / w.d);
        A.geg = [["λ", w.l, "nm"], ["d", w.d, "µm"], ["k", w.k, ""]]; A.ges = ["α", "°"]; A.si = w.a;
      } else {
        w.l = wahl([450, 500, 550, 600, 650, 700]) * 1e-9; w.a = Math.asin(w.l / w.d); w.aGrad = Math.round(w.a * 1800 / Math.PI) / 10; w.a = w.aGrad * Math.PI / 180; w.l = w.d * Math.sin(w.a);
        A.geg = [["d", w.d, "µm"], ["α", w.a, "°"], ["k", 1, ""]]; A.ges = ["λ", "nm"]; A.si = w.l;
      }
    }
    A.ctx = A.art; A.dim = MS_GR.einheit(A.ges[1]).dim.slice();
    return A;
  }
  function gTxt(x){   // gegebene Größe als Text
    if(x[2] === "Js") return dez("6.63") + " · 10⁻³⁴ J·s";
    if(x[0] === "c") return "3 · 10⁸ m/s";
    if(x[2] === "Hz") return sci(x[1], "Hz");
    if(x[2] === "") return String(x[1]);
    return G(x[1], x[2], x[2] === "°" ? 1 : x[2] === "µm" ? 3 : 4);
  }
  function geg(A, k){ for(var i = 0; i < A.geg.length; i++) if(A.geg[i][0] === k) return gTxt(A.geg[i]); return ""; }
  function ergebnis(A){ if(A.ges[1] === "mm") return G(A.si, "mm", 2); return A.ges[1] === "°" ? G(A.si, "°", 1) : A.ges[1] === "eV" ? G(A.si, "eV", 2) : A.ges[1] === "nm" ? G(A.si, "nm", 0) : G(A.si, A.ges[1], 3); }
  function wegZeilen(A){
    var w = A.w, e = ergebnis(A);
    switch(A.art){
      case "lf": case "radioF": return ["c = λ · f → f = c : λ", "f = " + geg(A, "c") + " : " + geg(A, "λ") + " = " + e];
      case "fl": case "radio": case "wlan": return ["c = λ · f → λ = c : f", "λ = " + geg(A, "c") + " : " + geg(A, "f") + " = " + e];
      case "eL": return ["E = h · f = h · c : λ", "E = " + geg(A, "h") + " · " + geg(A, "c") + " : " + geg(A, "λ") + " = " + sci(w.E, "J") + " = " + e, "1 eV = " + dez("1.602") + " · 10⁻¹⁹ J"];
      case "eF": return ["E = h · f", "E = " + geg(A, "h") + " · " + geg(A, "f") + " = " + sci(w.E, "J") + " = " + e, "1 eV = " + dez("1.602") + " · 10⁻¹⁹ J"];
      case "eLam": return ["E = h · c : λ → λ = h · c : E", "λ = " + geg(A, "h") + " · " + geg(A, "c") + " : " + sci(w.E, "J") + " = " + e];
      case "dsAbst": return ["Δx = λ · e : d", "Δx = " + geg(A, "λ") + " · " + geg(A, "e") + " : " + geg(A, "d") + " = " + e];
      case "dsLam": return ["Δx = λ · e : d → λ = Δx · d : e", "λ = " + geg(A, "Δx") + " · " + geg(A, "d") + " : " + geg(A, "e") + " = " + e];
      case "gWin": return ["d · sin α = k · λ → sin α = k · λ : d", "sin α = " + w.k + " · " + geg(A, "λ") + " : " + geg(A, "d") + " = " + dez((w.k * w.l / w.d).toFixed(3)) + " → α = " + e];
      default: return ["d · sin α = λ (k = 1)", "λ = " + geg(A, "d") + " · sin " + geg(A, "α") + " = " + e];
    }
  }
  function checkA(A, ans){
    var r = MS_GR.vergleiche(String(ans == null ? "" : ans), { si: A.si, dim: A.dim }, { lang: lang, tol: 0.02 });
    if(r.grund === "leer" || r.grund === "ohneEinheit" || r.grund === "zahl" || r.grund === "unbekannt") return { ok: false, ungueltig: r.grund };
    return { ok: r.ok, grund: r.grund };
  }
  function antwort(A){ return ergebnis(A); }
  function hinweise(A){ return [esc(t("f" + (A.lv === 1 || A.lv === 2 ? 1 : A.lv === 3 ? 3 : A.lv === 5 ? 6 : 5))), '<bdi dir="ltr">' + esc(wegZeilen(A)[0]) + "</bdi>"]; }
  var TASK = window.MS_TASK ? MS_TASK.register({ id: "physics.wellen", topics: ["em-wellen", "atome"], levels: [1, 2, 3, 4, 5],
    generate: function(seed, level){ var A = MS_TASK.mitSeed(seed, function(){ return erzeugeA(level); }); A.thema = level === 3 ? "atome" : "em-wellen"; return A; }, check: checkA, answer: antwort, hints: hinweise }) : null;

  // ---------- Erklärung 1: Spektrum ----------
  var LMAX = 3, LMIN = -12, SP = { x: 0, l: 532e-9 };   // l = genaue Wellenlänge (Beispiel-Knöpfe), x = Reglerstellung   // log10(λ/m) von 3 (1 km) bis −12 (1 pm)
  var PRESETS = [["p_ukw", 3], ["p_wlan", 0.125], ["p_mikro", 0.122], ["p_waerme", 9.5e-6], ["p_rot", 650e-9], ["p_gruen", 532e-9], ["p_blau", 450e-9], ["p_uv", 320e-9], ["p_roe", 0.05e-9]];
  function lamAusX(x){ return Math.pow(10, LMAX - (LMAX - LMIN) * x / 1000); }
  function xAusLam(l){ return Math.round(1000 * (LMAX - Math.log10(l)) / (LMAX - LMIN)); }
  function spektrum(){
    var l = SP.l, f = C / l, E = H * f, W = 600, Hh = 110, x0 = 20, x1 = 580, h = "";
    var X = function(lg){ return x0 + (x1 - x0) * (LMAX - lg) / (LMAX - LMIN); };
    var B = [[3, -1, "#94a3b8"], [-1, -3, "#a8a29e"], [-3, Math.log10(780e-9), "#7f1d1d"], [Math.log10(380e-9), -8, "#6d28d9"], [-8, -11, "#334155"], [-11, -12, "#0f172a"]];
    B.forEach(function(b){ h += '<rect x="' + X(b[0]).toFixed(1) + '" y="20" width="' + (X(b[1]) - X(b[0])).toFixed(1) + '" height="40" fill="' + b[2] + '" opacity=".55"/>'; });
    var a = Math.log10(780e-9), z = Math.log10(380e-9);
    h += '<defs><linearGradient id="regb" x1="0" x2="1"><stop offset="0" stop-color="' + rgb(780) + '"/><stop offset=".25" stop-color="' + rgb(650) + '"/><stop offset=".45" stop-color="' + rgb(580) + '"/><stop offset=".6" stop-color="' + rgb(530) + '"/><stop offset=".8" stop-color="' + rgb(470) + '"/><stop offset="1" stop-color="' + rgb(390) + '"/></linearGradient></defs>';
    h += '<rect x="' + X(a).toFixed(1) + '" y="14" width="' + Math.max(3, X(z) - X(a)).toFixed(1) + '" height="52" fill="url(#regb)"/>';
    [[3, "1 km"], [0, "1 m"], [-3, "1 mm"], [-6, "1 µm"], [-9, "1 nm"], [-12, "1 pm"]].forEach(function(m){ h += '<line x1="' + X(m[0]).toFixed(1) + '" y1="60" x2="' + X(m[0]).toFixed(1) + '" y2="68" stroke="currentColor"/><text x="' + X(m[0]).toFixed(1) + '" y="82" class="kt klein" text-anchor="middle">' + m[1] + "</text>"; });
    var xm = X(Math.log10(l));
    h += '<path d="M' + xm.toFixed(1) + " 8 L" + (xm - 7).toFixed(1) + " 0 L" + (xm + 7).toFixed(1) + ' 0 Z" fill="currentColor"/><line x1="' + xm.toFixed(1) + '" y1="8" x2="' + xm.toFixed(1) + '" y2="66" stroke="currentColor" stroke-width="2.5"/>';
    // kleine Welle: Wellenlänge sichtbar als Anzahl Schwingungen (rein qualitativ)
    var per = 6 + 34 * SP.x / 1000, d = "", ww = "";
    for(var i = 0; i <= 560; i += 2) d += (i ? " L" : "M") + (20 + i) + " " + (98 - 8 * Math.sin(2 * Math.PI * i / (600 / per))).toFixed(1);
    ww = '<path d="' + d + '" fill="none" stroke="' + (l >= 380e-9 && l <= 780e-9 ? rgb(l * 1e9) : "currentColor") + '" stroke-width="2" opacity=".85"/>';
    $("spBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis" id="svgSp" data-lam="' + l + '" role="img" aria-label="' + esc(t("sp_h")) + '">' + h + ww + "</svg>";
    var sicht = l >= 380e-9 && l <= 780e-9, nm = l * 1e9;
    $("vL").textContent = lamTxt(l);
    $("spWerte").innerHTML = '<p><b id="spBer">' + esc(t("bereich")) + ": " + esc(t(bereich(l))) + "</b>" + (sicht ? ' · <span class="farbe" style="background:' + rgb(nm) + '"></span> <b id="spFarbe">' + esc(t(farbName(nm))) + "</b>" : "") + "</p>" +
      '<p><bdi dir="ltr">' + esc(t("wl") + ": λ = " + lamTxt(l)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("fr") + ": f = c : λ = " + fTxt(f)) + '</bdi></p><p><bdi dir="ltr">' + esc(t("en") + ": E = h · f = " + eTxt(E)) + "</bdi></p>" +
      '<p class="muted">' + esc(t(sicht ? "nurSicht" : l < 380e-9 ? "gefahr" : "nurSicht")) + "</p>";
    document.querySelectorAll("#spPre button").forEach(function(b){ b.setAttribute("aria-pressed", String(Math.abs(Math.log10(+b.dataset.l / SP.l)) < 0.004)); });
  }

  // ---------- Erklärung 2: Gitter ----------
  var GI = { nm: 633, n: 300, e: 1, weiss: false };
  function gitter(){
    var W = 600, Hh = 230, xg = 60, xs = 540, ym = 115, d = 1e-3 / GI.n, s = "", info = [];
    var skal = 100 / GI.e;   // Schirm: ±1 m bei e = 1 m … Anzeige in Pixel: y = ym − x · 100 / … (begrenzt)
    s += '<line x1="20" y1="' + ym + '" x2="' + xg + '" y2="' + ym + '" stroke="' + (GI.weiss ? "#f8fafc" : rgb(GI.nm)) + '" stroke-width="5" class="strahl"/>';
    s += '<rect x="' + (xg - 3) + '" y="35" width="6" height="160" class="gitter"/><text x="' + xg + '" y="28" class="kt klein" text-anchor="middle">' + esc(t("gitter")) + "</text>";
    s += '<rect x="' + xs + '" y="10" width="10" height="210" class="schirm"/><text x="' + (xs + 5) + '" y="228" class="kt klein" text-anchor="middle">' + esc(t("schirm")) + "</text>";
    function strahl(nm, k, dick, op){
      var si = k * nm * 1e-9 / d; if(Math.abs(si) >= 1) return null;
      var a = Math.asin(si), x = GI.e * Math.tan(a), y = ym - x * skal * 1;
      var yy = Math.max(8, Math.min(222, y)), farbe = rgb(nm);
      s += '<line x1="' + xg + '" y1="' + ym + '" x2="' + xs + '" y2="' + y.toFixed(1) + '" stroke="' + farbe + '" stroke-width="' + dick + '" opacity="' + op + '"/>';
      if(y > 8 && y < 222) s += '<circle cx="' + (xs + 5) + '" cy="' + yy.toFixed(1) + '" r="' + (dick + 3) + '" fill="' + farbe + '" class="fleck" data-k="' + k + '"/>';
      return { a: a, x: x };
    }
    if(GI.weiss){
      for(var k = -2; k <= 2; k++){ if(!k) continue; for(var nm = 400; nm <= 700; nm += 20) strahl(nm, k, 2, 0.7); }
      s += '<line x1="' + xg + '" y1="' + ym + '" x2="' + xs + '" y2="' + ym + '" stroke="#f8fafc" stroke-width="4" class="strahl"/><circle cx="' + (xs + 5) + '" cy="' + ym + '" r="7" fill="#f8fafc" stroke="#94a3b8"/>';
      info.push(t("gAbst", { n: GI.n, d: G(d, "µm", 2) }));
    } else {
      strahl(GI.nm, 0, 3, 1);
      info.push(t("gAbst", { n: GI.n, d: G(d, "µm", 2) }));
      for(var k2 = 1; k2 <= 2; k2++){
        var r = strahl(GI.nm, k2, 3, 1); strahl(GI.nm, -k2, 3, 1);
        info.push(r ? t("max", { k: k2, a: G(r.a, "°", 1), x: G(r.x, r.x < 1 ? "cm" : "m", 1) }) : t("keinMax", { k: k2 }));
      }
    }
    $("gBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis gitterbild" id="svgG" role="img" aria-label="' + esc(t("g_h")) + '"><rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="10" class="dunkel"/>' + s + "</svg>";
    $("vGl").textContent = G(GI.nm * 1e-9, "nm", 0); $("vGn").textContent = String(GI.n); $("vGe").textContent = G(GI.e, "m", 2);
    $("gFarbe").style.background = rgb(GI.nm); $("gLamRow").classList.toggle("aus", GI.weiss);
    $("gWerte").innerHTML = info.map(function(x){ return '<p><bdi dir="ltr">' + esc(x) + "</bdi></p>"; }).join("");
  }

  // ---------- 16.12.2026: Erklärung 3: Doppelspalt (Wunsch Markus: „wir haben doch was zum Doppelspalt“) ----------
  // Zwei Spalte, Kreiswellen von beiden, Streifenmuster auf dem Schirm (Intensität cos²(π·d·sin α/λ), Einhüllende der Spaltbreite d/10),
  // Schirm zeigt ±3 cm; Streifenabstand Δx = λ · e : d.
  var DS = { nm: 633, d: 0.2, e: 2 };
  function doppelspalt(){
    var W = 600, Hh = 240, xs = 70, xsch = 500, ym = 120, YM = 0.03, lam = DS.nm * 1e-9, d = DS.d * 1e-3, b = d / 10, farbe = rgb(DS.nm), s = "";
    var I = function(y){ var a = Math.atan(y / DS.e), sa = Math.sin(a), ph = Math.PI * d * sa / lam, be = Math.PI * b * sa / lam, env = be ? Math.pow(Math.sin(be) / be, 2) : 1; return Math.pow(Math.cos(ph), 2) * env; };
    s += '<defs><clipPath id="dsClip"><rect x="' + xs + '" y="0" width="' + (xsch - xs) + '" height="' + Hh + '"/></clipPath></defs>';
    s += '<line x1="15" y1="' + ym + '" x2="' + xs + '" y2="' + ym + '" stroke="' + farbe + '" stroke-width="5"/>';
    var sp = 14;   // Spalte im Bild (nicht maßstäblich)
    [ym - sp, ym + sp].forEach(function(y0){ var g = '<g clip-path="url(#dsClip)">'; for(var r = 18; r < 460; r += 18) g += '<circle cx="' + xs + '" cy="' + y0 + '" r="' + r + '" fill="none" stroke="' + farbe + '" stroke-opacity="0.28" stroke-width="1.5"/>'; s += g + "</g>"; });
    s += '<rect x="' + (xs - 3) + '" y="15" width="6" height="' + (ym - sp - 4 - 15) + '" class="gitter"/><rect x="' + (xs - 3) + '" y="' + (ym - sp + 4) + '" width="6" height="' + (2 * sp - 8) + '" class="gitter"/><rect x="' + (xs - 3) + '" y="' + (ym + sp + 4) + '" width="6" height="' + (Hh - 15 - ym - sp - 4) + '" class="gitter"/>';
    s += '<text x="' + xs + '" y="11" class="kt klein" text-anchor="middle">' + esc(t("ds_sp")) + "</text>";
    // Schirm mit Streifen und Intensitätskurve
    var n = 220, y0s = 12, hS = Hh - 24, kurve = "";
    for(var i = 0; i < n; i++){ var yy = YM - (i + 0.5) / n * 2 * YM, v = I(yy), py = y0s + i * hS / n;
      s += '<rect x="' + xsch + '" y="' + py.toFixed(1) + '" width="14" height="' + (hS / n + 0.6).toFixed(2) + '" fill="' + farbe + '" opacity="' + v.toFixed(3) + '"/>';
      kurve += (i ? "L" : "M") + (xsch + 22 + v * 60).toFixed(1) + " " + py.toFixed(1); }
    s += '<rect x="' + xsch + '" y="' + y0s + '" width="14" height="' + hS + '" fill="none" stroke="#94a3b8"/>';
    s += '<path d="' + kurve + '" fill="none" stroke="' + farbe + '" stroke-width="1.6"/>';
    s += '<text x="' + (xsch + 7) + '" y="' + (Hh - 2) + '" class="kt klein" text-anchor="middle">' + esc(t("schirm")) + "</text>";
    var dx = lam * DS.e / d, hell = 0; for(var k = -60; k <= 60; k++) if(Math.abs(k * dx) <= YM) hell++;
    $("dBild").innerHTML = '<svg viewBox="0 0 ' + W + " " + Hh + '" class="kreis gitterbild" role="img" aria-label="' + esc(t("ds_h")) + '"><rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="10" class="dunkel"/>' + s + "</svg>";
    $("vDl").textContent = G(lam, "nm", 0); $("vDd").textContent = G(d, "mm", 2); $("vDe").textContent = G(DS.e, "m", 1); $("dFarbe").style.background = farbe;
    $("dWerte").innerHTML = [t("ds_abst", { x: G(dx, "mm", 1) }), t("ds_anz", { n: hell }), t("ds_gang")].map(function(x){ return '<p><bdi dir="ltr">' + esc(x) + "</bdi></p>"; }).join("");
  }

  // ---------- Üben ----------
  function zeigeAufgabe(){
    versuch = 0; fertig = false;
    $("ctx").textContent = t("ctx")[A.ctx];
    $("geg").innerHTML = A.geg.filter(function(x){ return x[0] !== "k" || A.art === "gWin"; }).map(function(x){ return '<li><bdi dir="ltr"><i>' + x[0] + "</i> = " + esc(gTxt(x)) + "</bdi></li>"; }).join("");
    $("ges").innerHTML = '<bdi dir="ltr"><i>' + A.ges[0] + "</i> = ?</bdi> <small>(" + esc(t("inSI", { e: A.ges[1] })) + ")</small>";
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
    if(Cc.ungueltig){ m.className = "meldung schlecht"; m.textContent = Cc.ungueltig === "unbekannt" ? t("unbekannt", { e: (MS_GR.lies($("eingabe").value, lang).einheit || "") }) : t(Cc.ungueltig); return; }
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
    ["titel", "vorschau", "sp_h", "sp_intro", "g_h", "g_intro", "ds_h", "ds_intro", "f1", "f2", "f3", "f4", "f5", "f6", "zeichen", "lehrplan"].forEach(function(k){ $(k).textContent = t(k); });
    $("merkeH").textContent = t("merke_h"); $("zurueck").textContent = "‹ " + t("zurueck");
    document.querySelector('[data-tab="erkl"]').textContent = t("t_erkl"); document.querySelector('[data-tab="ueben"]').textContent = t("t_ueben");
    $("tL").textContent = t("wl"); $("tGl").textContent = t("g_lam"); $("tGn").textContent = t("g_g"); $("tGe").textContent = t("g_e"); $("tWeiss").textContent = t("weiss");
    $("tDl").textContent = t("g_lam"); $("tDd").textContent = t("ds_d"); $("tDe").textContent = t("g_e");
    $("spPre").innerHTML = PRESETS.map(function(p){ return '<button type="button" data-l="' + p[1] + '" aria-pressed="false">' + esc(t(p[0])) + "</button>"; }).join("");
    document.querySelectorAll("#spPre button").forEach(function(b){ b.addEventListener("click", function(){ SP.l = +b.dataset.l; SP.x = xAusLam(SP.l); $("spX").value = SP.x; spektrum(); }); });
    $("tStufe").textContent = t("stufe"); $("tGeg").textContent = t("gegeben") + ":"; $("tGes").textContent = t("gesucht") + ":";
    $("eingabe").placeholder = t("eingabe"); $("eingabe").setAttribute("aria-label", t("eingabe"));
    $("pruefBtn").textContent = t("pruefen"); $("loesBtn").textContent = t("loesung"); $("weiterBtn").textContent = t("weiter") + " ›";
    stufenKnoepfe(); spektrum(); gitter(); doppelspalt();
    if(A){ var war = fertig; zeigeAufgabe(); if(war){ fertig = true; $("uLoes").innerHTML = loesungHtml(); $("weiterBtn").hidden = false; ["eingabe", "pruefBtn", "loesBtn"].forEach(function(i){ $(i).disabled = true; }); } }
    stand();
  }
  document.querySelectorAll(".tabs button").forEach(function(b){ b.addEventListener("click", function(){ zeigeTab(b.dataset.tab); }); });
  SP.x = xAusLam(SP.l); $("spX").value = SP.x;
  $("spX").addEventListener("input", function(){ SP.x = +$("spX").value; var l = lamAusX(SP.x); SP.l = l > 1e-6 || l < 1e-8 ? l : Math.round(l * 1e9) * 1e-9; spektrum(); });
  $("gL").addEventListener("input", function(){ GI.nm = +$("gL").value; gitter(); });
  $("gN").addEventListener("input", function(){ GI.n = +$("gN").value; gitter(); });
  $("gE").addEventListener("input", function(){ GI.e = +$("gE").value / 100; gitter(); });
  $("gWeiss").addEventListener("change", function(){ GI.weiss = $("gWeiss").checked; gitter(); });
  $("dL").addEventListener("input", function(){ DS.nm = +$("dL").value; doppelspalt(); });
  $("dD").addEventListener("input", function(){ DS.d = +$("dD").value; doppelspalt(); });
  $("dE").addEventListener("input", function(){ DS.e = +$("dE").value; doppelspalt(); });
  document.querySelectorAll("#stufen button").forEach(function(b){ b.addEventListener("click", function(){ stufe = +b.dataset.s; stufenKnoepfe(); neueAufgabe(); }); });
  $("pruefBtn").addEventListener("click", pruefe);
  $("eingabe").addEventListener("keydown", function(e){ if(e.key === "Enter"){ e.preventDefault(); if(fertig) neueAufgabe(); else pruefe(); } });
  $("loesBtn").addEventListener("click", function(){ if(!fertig){ $("meldung").textContent = ""; ende(false, true); } });
  $("weiterBtn").addEventListener("click", neueAufgabe);
  window.MS_LANG = { apply: function(l){ if(PD[l]){ lang = l; alles(); } } };
  alles();
  var q = new URLSearchParams(location.search), v = window.MS_TASK && MS_TASK.vorgabe();
  if(v && v.type === "physics.wellen") stufe = v.level;
  zeigeTab(q.get("tab") === "ueben" || (v && v.type === "physics.wellen") ? "ueben" : "erkl");
})();
