// ============================================================
// werkzeuge/regel-bilder.js – 🆕 03.12.2026: Übersichtsbilder für Google Bilder
//   • Potenzgesetze (alle Regeln auf einen Blick)  → img/beispiele/potenzgesetze-alle-regeln-uebersicht.webp
//   • Wurzelgesetze (Regeln mit Beispielen)         → img/beispiele/wurzelgesetze-regeln-beispiele-uebersicht.webp
// Inhalt kommt direkt aus der App (/potenzen/, Reiter „Potenzgesetze“ und „Wurzeln“), mit Titel + Absender.
// Danach: PNG → WebP (siehe bilder-export.js) und Eintrag „extra“ für potenzen in /beispiel-bilder.js.
// Aufruf (im Ordner der App, lokaler Server auf Port 8771):  node werkzeuge/regel-bilder.js
// ============================================================
const { chromium } = require("playwright");
const path = require("path");
const BASIS = "http://localhost:8771", ZIEL = path.join(__dirname, "..", "img", "beispiele");
const BILDER = [
  { tab: "ges", sel: "#gAlle", datei: "potenzgesetze-alle-regeln-uebersicht.png", titel: "Potenzgesetze – alle Regeln auf einen Blick" },
  { tab: "wur", sel: "#wGes", datei: "wurzelgesetze-regeln-beispiele-uebersicht.png", titel: "Wurzelgesetze – Regeln mit Beispielen" }
];
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1300, height: 2000 }, deviceScaleFactor: 1.5 });
  await pg.addInitScript(() => { try { localStorage.setItem("msMathLang", "de"); } catch(e){} });
  for(const B of BILDER){
    await pg.goto(BASIS + "/potenzen/?lang=de"); await pg.waitForTimeout(800);
    await pg.click('[data-tab="' + B.tab + '"]'); await pg.waitForTimeout(500);
    await pg.evaluate(([sel, titel]) => {
      const src = document.querySelector(sel);
      const d = document.createElement("div"); d.id = "regelBild";
      d.style.cssText = "position:fixed;left:0;top:0;width:1100px;box-sizing:border-box;padding:36px 44px 30px;background:#fff;z-index:2147483647;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1a2233";
      const inhalt = src.cloneNode(true); inhalt.removeAttribute("id");
      inhalt.querySelectorAll("h2").forEach(h => h.remove());
      inhalt.style.cssText = "font-size:24px;line-height:1.6";
      d.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:4px solid #1565c0;padding-bottom:14px;margin-bottom:18px"><h1 style="margin:0;font-size:40px;line-height:1.15;color:#1565c0">' + titel + '</h1><img src="/img/mistudia-logo-learnbygame.png" alt="" style="height:76px;width:auto"></div>';
      d.appendChild(inhalt);
      const f = document.createElement("div");
      f.style.cssText = "margin-top:18px;padding-top:12px;border-top:2px solid #e2e8f0;display:flex;justify-content:space-between;font-size:20px;color:#475569";
      f.innerHTML = "<span>Kostenlos üben mit Erklärungen und Aufgaben</span><b style=\"color:#0f766e\">math.mistudia.com/potenzen</b>";
      d.appendChild(f);
      document.body.appendChild(d);
      const st = document.createElement("style"); st.textContent = "body > *:not(#regelBild){visibility:hidden!important}"; document.head.appendChild(st);
    }, [B.sel, B.titel]);
    await pg.waitForTimeout(400);
    const el = await pg.$("#regelBild");
    await el.screenshot({ path: path.join(ZIEL, B.datei) });
    console.log("✓", B.datei);
  }
  await b.close();
})();
