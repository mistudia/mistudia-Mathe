// tests/klassen-aufgaben.spec.mjs – 19.12.2026: „Meine Aufgaben“ mit dem Klassen-Konto (/klassen-aufgaben.js).
// Das Konto (MS_KONTO) wird durch eine Attrappe ersetzt, die die Supabase-Aufrufe aufzeichnet – es geht nichts an den Server.
import { test, expect } from "@playwright/test";
import { vorbereiten } from "./helpers.mjs";

const ID = "6f1c2d3e-4a5b-4c6d-8e7f-0123456789ab";
async function konto(page, daten){
  await page.addInitScript((daten) => {
    window.__rpc = [];
    const client = { rpc: (fn, args) => { window.__rpc.push([fn, args]); const d = typeof daten[fn] === "function" ? daten[fn]() : daten[fn];
      return Promise.resolve({ data: d === undefined ? true : d, error: null }); } };
    window.MS_KONTO = { verbindung: () => ({ sitzung: true }), client: () => Promise.resolve(client), box(){}, richtig(){} };
  }, daten);
}
const feld = (page, k) => page.locator(`.ms-eig [data-ek="${k}"]`);
const knopf = (page, a) => page.locator(`.ms-eig [data-act="${a}"]`);

test("Lehrkraft gibt eine eigene Aufgabe an ihre Klasse", async ({ page }) => {
  const f = await vorbereiten(page);
  await konto(page, { get_my_classes: [{ code: "7b-Mathe", name: "Klasse 7b" }], get_my_class_math_tasks: [], add_class_math_task: ID });
  await page.goto("/bruchterme/?tab=ueben");
  const k = page.locator(".ms-eig-k").first(); await k.scrollIntoViewIfNeeded(); await k.click();
  await feld(page, "typ").selectOption("t1");
  await feld(page, "a").fill("2"); await feld(page, "b").fill("1"); await feld(page, "c").fill("3"); await feld(page, "d").fill("-2");
  await knopf(page, "ok").click();
  await expect(knopf(page, "klasse")).toBeVisible();
  await knopf(page, "klasse").click();
  await page.locator(".ms-eig [data-kl-ok]").click();
  await expect(page.locator('.ms-eig [data-m="l"]')).toContainText("Klasse 7b");
  const auf = await page.evaluate(() => window.__rpc.find((r) => r[0] === "add_class_math_task"));
  expect(auf[1].p_class).toBe("7b-Mathe");
  expect(auf[1].p_vals).toMatchObject({ typ: "t1", a: "2", b: "1", c: "3", d: "-2" });
  expect(auf[1].p_url).toMatch(/\/bruchterme\/$/);
  expect(auf[1].p_label).toContain("=");
  expect(f).toEqual([]);
});

test("Schüler sieht die Aufgabe der Klasse (Startseite und Themenseite) und meldet das Ergebnis", async ({ page, baseURL }) => {
  const f = await vorbereiten(page);
  const aufgabe = { id: ID, class_name: "Klasse 7b", subject: "math", url: baseURL + "/bruchterme/", wid: "msEig0",
    vals: { typ: "t1", a: "2", b: "1", c: "3", d: "-2" }, label: "2/(x − 1) = 3/(x + 2)", created_at: "2026-12-19T10:00:00Z", solved: null, last_ok: null, tries: 0 };
  await konto(page, { get_my_classes: [], get_my_class_math_tasks: [aufgabe] });
  await page.goto("/");
  const box = page.locator("#klaBox");
  await expect(box).toBeVisible();
  await expect(box).toContainText("Aufgaben von deiner Klasse");
  await expect(box).toContainText("von Klasse 7b");
  await box.locator("a.kla-u").first().click();
  await expect(page).toHaveURL(/kla=/);
  await expect(page.locator(".ms-eig-aufg")).toContainText("=", { timeout: 10000 });
  await expect(page.locator('.ms-eig [data-m="e"]')).toContainText("Klasse 7b");
  await page.locator('.ms-eig [data-ea="0"]').fill("7");
  await knopf(page, "pruefen").click();
  await expect(page.locator('.ms-eig [data-m="a"]')).toHaveClass(/gut/);
  const m = await page.evaluate(() => window.__rpc.find((r) => r[0] === "submit_class_math_result"));
  expect(m[1]).toEqual({ p_task: "6f1c2d3e-4a5b-4c6d-8e7f-0123456789ab", p_ok: true });
  await expect(page.locator(".ms-eig-kla")).toContainText("Aufgaben von deiner Klasse (1)");
  expect(f).toEqual([]);
});

test("ohne Konto: keine Klassen-Knöpfe, kein Kasten", async ({ page }) => {
  const f = await vorbereiten(page);
  await page.goto("/");
  await page.waitForTimeout(800);
  await expect(page.locator("#klaBox")).toBeHidden();
  await page.goto("/bruchterme/?tab=ueben");
  const k = page.locator(".ms-eig-k").first(); await k.scrollIntoViewIfNeeded(); await k.click();
  await knopf(page, "ok").click();
  await page.waitForTimeout(800);
  await expect(knopf(page, "klasse")).toHaveCount(0);
  expect(f).toEqual([]);
});
