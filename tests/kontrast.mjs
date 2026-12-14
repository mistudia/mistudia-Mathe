// tests/kontrast.mjs – misst im Browser den Kontrast aller sichtbaren Texte (für den Nachtmodus).
// Wird in nacht.spec.mjs und von Hand (node tools/…) benutzt. Ergebnis: Liste der Texte unter der Grenze
// (4,5 : 1, große Schrift ab 24 px bzw. 18,66 px fett: 3 : 1). Hintergrund = erste deckende Hintergrundfarbe
// der Vorfahren; Texte über Bildern, Verläufen oder Zeichenflächen werden übersprungen (nicht messbar).
export async function kontrastFehler(page, max = 40) {
  return page.evaluate((max) => {
    const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
    const mix = (o, u) => ({ r: o.r * o.a + u.r * (1 - o.a), g: o.g * o.a + u.g * (1 - o.a), b: o.b * o.a + u.b * (1 - o.a), a: 1 });
    function hinter(el) {
      const schichten = [];
      for (let e = el; e; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
        if (e.tagName === "CANVAS" || e.tagName === "SVG") return null;
        const c = rgb(cs.backgroundColor);
        if (c && c.a > 0) { schichten.push(c); if (c.a >= 1) break; }
      }
      let b = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = schichten.length - 1; i >= 0; i--) b = mix(schichten[i], b);
      return b;
    }
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const gesehen = new Set();
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const el = n.parentElement;
      if (!el || gesehen.has(el) || !n.textContent.trim()) continue;
      gesehen.add(el);
      if (el.closest("svg, canvas, script, style, noscript, [aria-hidden=true]")) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || +cs.opacity < 0.2) continue;
      let sichtbar = true; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === "none" || +s.opacity === 0) { sichtbar = false; break; } }
      if (!sichtbar) continue;
      const f = rgb(cs.color), b = hinter(el);
      if (!f || !b) continue;
      const fg = f.a < 1 ? mix(f, b) : f;
      const L1 = lum(fg), L2 = lum(b), k = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const px = parseFloat(cs.fontSize), fett = +cs.fontWeight >= 700;
      const grenze = px >= 24 || (fett && px >= 18.66) ? 3 : 4.5;
      if (k < grenze) out.push({ text: n.textContent.trim().slice(0, 40), k: Math.round(k * 100) / 100, farbe: cs.color, hinten: `rgb(${Math.round(b.r)}, ${Math.round(b.g)}, ${Math.round(b.b)})`, sel: el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).join(".") : "") });
      if (out.length >= max) break;
    }
    return out;
  }, max);
}
