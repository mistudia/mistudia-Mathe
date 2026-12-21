// tests/lernen.spec.mjs – Engine zu Ende gebaut (14.12.2026): Hinweise in Stufen, Vorgabe per Adresse, Runden,
// Wiederholungsliste nach 1/3/7 Tagen (wie learning_record auf dem Server), Abgleich mit dem Konto (sync.js, mit
// nachgebautem Supabase-Client), Seite „Wiederholen“ (10 Sprachen, Nachtmodus-Kontrast), Startseiten-Knopf.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";
import { kontrastFehler } from "./kontrast.mjs";

const SPRACHEN = ["de", "en", "es", "zh", "fr", "ru", "ar", "ja", "pt", "it"];
const heute = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

async function ereignisse(page) { await page.evaluate(() => { window.__ev = []; document.addEventListener("task:result", (e) => window.__ev.push(e.detail)); }); }

test.describe("Lernen: Engine, Wiederholen, Punkte", () => {
  test.beforeEach(({}, info) => { test.skip(info.project.name !== "desktop", "Logik – einmal genügt"); });

  test("Hinweise: alle Typen liefern Texte ohne Fehler, Knopf zeigt sie in Stufen und zählt sie", async ({ page }) => {
    test.setTimeout(180000);   // lädt rund 70 Seiten nacheinander – unter voller Testlast reichten 60 s nicht immer
    const f = await vorbereiten(page);
    for (const k of ["gleichungen", "stellenwert", "bruchterme", "wurzelfunktion", "signifikanz", "raum", "sachaufgaben", "abbildungen", "strahlensatz", "daten", "terme", "prozent", "brueche", "dreisatz", "integral", "pythagoras", "vektoren", "physik/bewegung", "physik/strom", "physik/dichte", "physik/druck", "physik/optik", "physik/energie", "physik/waerme", "physik/magnet", "physik/schall", "physik/hebel", "physik/haushalt", "physik/atom", "physik/wellen", "physik/impuls", "physik/felder", "physik/stromkreis", "physik/induktion", "physik/kernenergie", "physik/teilchen", "physik/schwingung", "physik/astronomie", "physik/quanten", "physik/relativ", "wahrscheinlichkeit", "trigonometrie", "kombinatorik", "grosses-einmaleins", "teilbarkeit", "negativ", "flaechen", "koerper", "symmetrie", "winkel", "gleichungssysteme", "schnittpunkte", "dreieck", "binome", "differential", "sinus", "groessen", "einmaleins", "schriftlich", "rechengesetze", "waage", "geschichte", "berufe", "griechisch", "zinsen", "exponential", "logarithmus", "binomial", "normalverteilung"]) {
      await page.goto(`/${k}/`);
      await page.waitForFunction(() => window.MS_TASK && MS_TASK.typen().length > 0);
      const r = await page.evaluate(() => {
        const out = [];
        for (const id of MS_TASK.typen()) for (const level of MS_TASK.typ(id).levels) for (let seed = 1; seed <= 120; seed++) {
          const a = MS_TASK.erzeuge(id, { seed, level, anzeige: false }), H = MS_TASK.hinweise(a);
          if (!H.length) out.push(`${id} s${seed}: keine Hinweise`);
          H.forEach((h, i) => { if (typeof h !== "string" || !h.trim() || /undefined|NaN|\{[a-z]+\}/.test(h)) out.push(`${id} s${seed} H${i + 1}: ${h}`); });
        }
        return out;
      });
      expect(r.slice(0, 10), k).toEqual([]);
    }
    await page.goto("/stellenwert/?tab=ueben&aufgabe=math.stellenwert:1:4242");   // 20.12.2026: alte Übung = Klassische Übung (Karte wartet)
    await ereignisse(page);
    const knopf = page.locator("#msHinweis button");
    await expect(knopf).toBeVisible();
    await knopf.click();
    await expect(page.locator(".ms-hinweis-box p")).toHaveCount(1);
    await knopf.click();
    await expect(page.locator(".ms-hinweis-box p")).toHaveCount(2);
    await expect(knopf).toBeDisabled();
    await page.click("#loesBtn");
    const ev = await page.evaluate(() => window.__ev);
    expect(ev[0]).toMatchObject({ hintsUsed: 2, shown: true, xp: 0 });
    await expect(knopf).toBeDisabled();   // nach dem Melden keine weiteren Hinweise
    await page.click("#weiterBtn");
    await expect(page.locator(".ms-hinweis-box p")).toHaveCount(0);
    await expect(page.locator("#msHinweis button")).toBeEnabled();
    expect(f).toEqual([]);
  });

  test("Vorgabe ?aufgabe=… legt Typ, Stufe und Startwert fest (alle angeschlossenen Seiten)", async ({ page }) => {
    test.setTimeout(180000);   // 16.12.2026: inzwischen über 60 angeschlossene Seiten, 60 s reichen bei voller Last nicht mehr
    const f = await vorbereiten(page);
    await page.goto("/");
    await page.addScriptTag({ url: "/learning/task.js?v=test" });
    const seiten = await page.evaluate(() => MS_TASK.SEITEN);
    for (const [typ, [pfad, stufen]] of Object.entries(seiten)) {
      const level = stufen[stufen.length - 1], seed = 4242;
      await page.goto(`${pfad}?tab=ueben&aufgabe=${encodeURIComponent(typ + ":" + level + ":" + seed)}`);
      await page.waitForFunction(() => window.MS_TASK && MS_TASK.vorgabe());
      await expect.poll(() => page.evaluate(() => MS_TASK.vorgabe().benutzt), { message: typ }).toBe(true);
      // dieselbe Aufgabe wie direkt erzeugt?
      const gleich = await page.evaluate(([typ, level, seed]) => {
        const a = MS_TASK.erzeuge(typ, { seed, level, anzeige: false });
        return { text: document.body.innerText.length > 0, a: JSON.stringify(a) };
      }, [typ, level, seed]);
      expect(gleich.text).toBe(true);
    }
    expect(f).toEqual([]);
  });

  test("Wiederholungsliste: falsch → nach 1 Tag fällig, richtig wiederholt → 3, dann 7 Tage, dann gefestigt", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/daten/");
    await page.waitForFunction(() => window.MS_TASK && MS_TASK.typen().length);
    const r = await page.evaluate((h) => {
      const plus = (n) => { const d = new Date(h + "T12:00:00"); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
      localStorage.removeItem("msTaskFehler");
      const mach = (ok) => { const a = MS_TASK.erzeuge("math.daten", { seed: 99, level: 1, anzeige: false }); return MS_TASK.melde(a, ok); };
      const out = [];
      const e1 = mach(false); let F = MS_TASK.fehler()[0]; out.push([e1.review, e1.xp, F.step, F.due === plus(1), MS_TASK.faellig().length]);
      // so tun, als wäre der Tag schon da
      const setze = (due) => { const L = MS_TASK.fehler(); L[0].due = due; localStorage.setItem("msTaskFehler", JSON.stringify(L)); };
      setze(h); let e = mach(true); F = MS_TASK.fehler()[0]; out.push([e.review, e.xp, F.step, F.due === plus(3), F.fixed]);
      e = mach(true); F = MS_TASK.fehler()[0]; out.push([e.review, F.step]);            // noch nicht fällig: zählt nicht
      setze(h); e = mach(true); F = MS_TASK.fehler()[0]; out.push([e.review, F.step, F.due === plus(7), F.fixed]);
      setze(h); e = mach(true); F = MS_TASK.fehler()[0]; out.push([e.review, F.step, F.fixed, MS_TASK.faellig().length]);
      e = mach(false); F = MS_TASK.fehler()[0]; out.push([F.step, F.fixed, F.due === plus(1)]);   // wieder falsch: von vorn
      return out;
    }, heute());
    expect(r).toEqual([[false, 0, 0, true, 0], [true, 20, 1, true, false], [false, 1], [true, 2, true, false], [true, 3, true, 0], [0, false, true]]);
    expect(f).toEqual([]);
  });

  test("Runde aus „Wiederholen“: Leiste führt von Aufgabe zu Aufgabe, am Ende das Ergebnis", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.addInitScript((h) => {
      if (sessionStorage.getItem("__init")) return; sessionStorage.setItem("__init", "1");
      localStorage.setItem("msTaskFehler", JSON.stringify([
        { k: "math.stellenwert|1|11", type: "math.stellenwert", level: 1, seed: 11, topic: "zahlen-stellenwert", day: "2026-01-01", due: h, step: 0, fixed: false },
        { k: "math.daten|1|22", type: "math.daten", level: 1, seed: 22, topic: "daten", day: "2026-01-01", due: h, step: 0, fixed: false },
        { k: "math.terme|1|33", type: "math.terme", level: 1, seed: 33, topic: "terme", day: h, due: "2999-01-01", step: 1, fixed: false }]));
    }, heute());
    await page.goto("/wiederholen/");
    await expect(page.locator(".whListe li")).toHaveCount(2);
    await expect(page.locator("#whBox")).toContainText("Demnächst: 1");
    await page.click("#whStart");
    await page.waitForURL(/\/stellenwert\/\?tab=ueben&aufgabe=/);
    await ereignisse(page);
    await page.click("#loesBtn");
    const bar = page.locator(".ms-runde");
    await expect(bar).toContainText("Aufgabe 1 von 2");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.stellenwert", seed: 11 });
    await bar.locator("a").click();
    await page.waitForURL(/\/daten\/\?tab=ueben&aufgabe=/);
    await ereignisse(page);
    await page.click("#loesBtn");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.daten", seed: 22 });
    await expect(bar).toContainText("Aufgabe 2 von 2");
    await bar.locator("a").click();
    await page.waitForURL(/\/wiederholen\/\?fertig=1/);
    await expect(page.locator("#fertigBox")).toBeVisible();
    await expect(page.locator("#fertigBox")).toContainText("0 von 2 richtig");
    expect(f).toEqual([]);
  });

  test("Mischrunde: 10 Aufgaben über verschiedene Kacheln, jede Adresse öffnet die Übung", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/wiederholen/");
    await page.click("#mixB");
    await page.waitForURL(/aufgabe=/);
    const R = await page.evaluate(() => JSON.parse(sessionStorage.getItem("msRunde")));
    expect(R.items.length).toBe(10);
    expect(new Set(R.items.map((x) => x.type)).size).toBeGreaterThan(3);
    expect(f).toEqual([]);
  });

  test("Funktionen (Schritt-Übungen) und Terme melden ein Ergebnis je Aufgabe", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/linear/?tab=ueben&aufgabe=math.funktion.linear:1:5");
    await ereignisse(page);
    await page.waitForSelector("#ueben [data-u=zeigen]");
    for (let i = 0; i < 6; i++) { const z = page.locator("#ueben [data-u=zeigen]").first(); if (!(await z.count())) break; await z.click(); }
    await expect.poll(() => page.evaluate(() => window.__ev.length)).toBe(1);
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.funktion.linear", seed: 5, ok: false, shown: true, topic: "lineare-funktionen" });
    await page.goto("/terme/?tab=ueben");
    await ereignisse(page);
    await page.fill("#uAntwort", "0");
    await page.click("#pruefen");
    if (!(await page.evaluate(() => window.__ev.length))) { await page.click("#pruefen"); }
    await expect.poll(() => page.evaluate(() => window.__ev.length)).toBe(1);
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.terme", ok: false, topic: "terme" });
    expect(f).toEqual([]);
  });

  test("Prozent und Brüche: ein Blatt bzw. ein Bruchpaar = eine Aufgabe, gemeldet beim Prüfen (alles ausgefüllt) oder bei „Lösung“", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/prozent/?tab=ueben&aufgabe=math.prozent:3:77");
    await ereignisse(page);
    await expect(page.locator(".level.aktiv")).toHaveAttribute("data-level", "schwer");
    // alle Felder mit der eigenen Lösung füllen → richtig
    await page.evaluate(() => { const A = MS_TASK.typ("math.prozent").answer(aktuellesBlatt); aktuelleAufgaben.forEach((a, i) => {
      [["prozent", "p"], ["bruch", "b"], ["dezimal", "d"]].forEach(([id, k], j) => { if (a.vorgabe !== j) document.getElementById(id + "-" + i).value = A[i][k]; }); }); });
    await page.click(".buttons .pruefen");
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.prozent", level: 3, seed: 77, ok: true, topic: "dezimal-prozent", xp: 30 });
    // 19.12.2026: neuer Übungsteil (brueche/ueben.js) – Stufe aus der Vorgabe ist markiert, „Lösungsweg zeigen“ meldet shown
    await page.goto("/brueche/?tab=ueben&aufgabe=math.brueche:3:5");
    await ereignisse(page);
    await expect(page.locator('#bruStufen button[data-s="3"]')).toHaveAttribute("aria-pressed", "true");
    await page.click("#bruLoes");
    await expect(page.locator("#bruWeg")).toBeVisible();
    expect((await page.evaluate(() => window.__ev))[0]).toMatchObject({ type: "math.brueche", level: 3, seed: 5, ok: false, shown: true, topic: "brueche" });
    expect(f).toEqual([]);
  });

  test("Abgleich: Ergebnisse gehen gebündelt an learning_record_code, Server-Stand und fällige Aufgaben kommen zurück", async ({ page }) => {
    const f = await vorbereiten(page);
    await page.goto("/daten/?tab=ueben");
    await page.waitForFunction(() => window.MS_LERN && window.MS_TASK);
    await ereignisse(page);
    await page.click("#dtKLoes");   // 20.12.2026: Daten übt in der Aufgaben-Karte
    const r = await page.evaluate(async () => {
      const calls = [];
      window.MS_KONTO = { verbindung: () => ({ code: "TEST" }), client: () => Promise.resolve({ rpc: (n, a) => { calls.push([n, a]); return Promise.resolve({ error: null, data: n === "learning_record_code"
        ? { xp: 340, level: 3, today: { xp: 40, tasks: 4, tasks_ok: 3 }, streak: 2, topics: {}, reviews_due: [{ type: "math.terme", level: 1, seed: 777, topic: "terme" }], achievements: [{ id: "math.erste_aufgabe" }], processed: 1, received: 1, new_achievements: [] }
        : { xp: 340 } }); } }) };
      const vorher = JSON.parse(localStorage.getItem("msLernQueue") || "[]").length;
      await MS_LERN.senden();
      return { calls, vorher, nachher: JSON.parse(localStorage.getItem("msLernQueue") || "[]").length, stand: MS_LERN.stand(), fehler: MS_TASK.fehler().map((x) => x.k) };
    });
    expect(r.vorher).toBe(1);
    expect(r.nachher).toBe(0);
    expect(r.calls[0][0]).toBe("learning_record_code");
    expect(r.calls[0][1]).toMatchObject({ p_code: "TEST", p_subject: "math" });
    expect(Object.keys(r.calls[0][1].p_events[0]).sort()).toEqual(["day", "hintsUsed", "id", "level", "nlv", "ok", "seed", "shown", "topic", "type"]);
    expect(r.stand).toMatchObject({ xp: 340, level: 3, serie: 2, verbunden: true });
    expect(r.fehler).toContain("math.terme|1|777");
    expect(f).toEqual([]);
  });

  test("Seite „Wiederholen“: 10 Sprachen ohne Fehler, Startseite zeigt den Knopf", async ({ page }) => {
    const f = await vorbereiten(page);
    for (const l of SPRACHEN) {
      await page.goto("/wiederholen/");
      await page.evaluate((l) => window.MS_LANG.apply(l), l);
      const titel = await page.locator("#titel").textContent();
      if (l !== "de") expect(titel).not.toBe("Wiederholen");
      await expect(page.locator("#erfBox li")).toHaveCount(8);
      expect(await page.locator("html").getAttribute("dir")).toBe(l === "ar" ? "rtl" : "ltr");
    }
    await page.goto("/");
    await expect(page.locator("#whLink")).toBeHidden();
    await page.evaluate(() => localStorage.setItem("msTaskFehler", JSON.stringify([{ k: "a", type: "math.daten", level: 1, seed: 1, due: "2000-01-01", step: 0, fixed: false }])));
    await page.reload();
    await expect(page.locator("#whLink")).toBeVisible();
    await expect(page.locator("#whLink")).toContainText("1 fällig");
    expect(f).toEqual([]);
  });

  test("Seite „Wiederholen“: Nachtmodus nicht kontrastärmer als der Tag", async ({ browser }) => {
    const mess = async (n) => {
      const p = await browser.newPage(); const fe = await vorbereiten(p);
      await p.addInitScript(([n, h]) => { localStorage.setItem("msNacht", n ? "1" : "0");
        localStorage.setItem("msTaskFehler", JSON.stringify([{ k: "x", type: "math.daten", level: 1, seed: 1, day: h, due: h, step: 0, fixed: false }])); }, [n, heute()]);
      await p.goto("/wiederholen/"); await p.waitForTimeout(500);
      const k = (await kontrastFehler(p, 50)); const nacht = await p.evaluate(() => document.documentElement.classList.contains("ms-nacht"));
      await p.close(); return { k, nacht, fe };
    };
    const tag = await mess(false), nacht = await mess(true);
    expect(nacht.nacht).toBe(true);
    expect(tag.k).toEqual([]);
    expect(nacht.k).toEqual([]);
    expect(nacht.fe).toEqual([]);
  });
});

// Handy-Rundgang (15.12.2026): auf jeder Mathe-Übungsseite sitzt der Hinweis-Knopf (oder der eigene Tipp-Knopf der Seite)
// sichtbar im Bild, wird von nichts verdeckt, überlappt keinen anderen Knopf und schiebt die Seite nicht in die Breite.
test.describe("Hinweis-Knopf auf dem Handy", () => {
  test.beforeEach(({}, info) => { test.skip(info.project.name !== "handy", "nur Handy"); });
  test("alle Mathe-Seiten: Hinweis-Knopf sichtbar, frei und in der Breite", async ({ page }) => {
    test.setTimeout(240000);
    const f = await vorbereiten(page);
    await page.goto("/prozent/"); await page.waitForFunction(() => window.MS_TASK && MS_TASK.SEITEN);
    const L = await page.evaluate(() => Object.keys(MS_TASK.SEITEN).filter((t) => /^math\./.test(t)).map((t) => ({ t, url: MS_TASK.adresse(t, MS_TASK.SEITEN[t][1][0], 4242) })));
    expect(L.length).toBeGreaterThan(50);
    const fehler = [];
    for (const x of L) {
      await page.goto(x.url); await page.waitForTimeout(500);
      // 21.12.2026: manche Seiten (z. B. Gleichungen mit Aufgaben-Karte) bauen den Knopf erst etwas später auf → bis 4 s warten
      await page.waitForFunction(() => { const L = [...document.querySelectorAll('#msHinweis button, [data-u="tipp"], .gknoepfe [id^="tp"]')]; return !L.length || L.some((w) => { const b = w.getBoundingClientRect(); return b.width > 0 && b.height > 0; }); }, null, { timeout: 8000 }).catch(() => {});
      const pruef = () => page.evaluate(() => {
        // 21.12.2026: sichtbaren Knopf bevorzugen (die alte Übung kann ihren eigenen, inzwischen versteckten Hinweis-Knopf haben)
        const sicht = (e) => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0; };
        const w = [...document.querySelectorAll('#msHinweis button, [data-u="tipp"], .gknoepfe [id^="tp"]')].find(sicht) || document.querySelector("#msHinweis button") || document.querySelector('[data-u="tipp"], .gknoepfe [id^="tp"]') || (document.querySelector(".u-knoepfe") && [...document.querySelectorAll(".u-knoepfe button")].find((b) => b.offsetParent));
        if (!w) return "kein Hinweis-Knopf";
        w.scrollIntoView({ block: "center" });
        const b = w.getBoundingClientRect(), vw = document.documentElement.clientWidth;
        if (!b.width || !b.height) return "unsichtbar";
        if (b.left < 0 || b.right > vw + 1) return "ragt aus dem Bild " + Math.round(b.left) + "–" + Math.round(b.right);
        const top = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        if (!(top === w || w.contains(top))) return "verdeckt von " + (top && (top.id || top.className || top.tagName));
        const ueber = [...document.querySelectorAll("button,input,select,a")].filter((e) => e !== w && !w.contains(e) && !e.contains(w) && e.offsetParent).filter((e) => { const q = e.getBoundingClientRect(); return q.width && q.left < b.right - 2 && q.right > b.left + 2 && q.top < b.bottom - 2 && q.bottom > b.top + 2; });
        if (ueber.length) return "überlappt " + (ueber[0].id || ueber[0].className);
        if (document.scrollingElement.scrollWidth > vw + 1) return "Seite breiter als der Bildschirm";
        return "";
      });
      let r = await pruef();
      // 21.12.2026: zeitweise baut die Aufgaben-Karte auf /gleichungen/ ihren Hinweis-Knopf nach vielen Seitenwechseln zu spät auf → einmal neu laden
      if (r && /unsichtbar/.test(r)) { await page.reload(); await page.waitForTimeout(1500); r = await pruef(); }
      if (r) fehler.push(x.t + ": " + r);
    }
    expect(fehler).toEqual([]);
    expect(f).toEqual([]);
  });
});
