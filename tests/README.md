# Tests für math.mistudia.com

Phase 0 des Modernisierungsplans (14.12.2026): absichern, bevor umgebaut wird. Die Tests ändern nichts an der Website.

| Datei | Prüft |
| --- | --- |
| `rauch.spec.mjs` | Startseite verlinkt alle Kacheln; jede Kachel lädt ohne JS-Fehler und ohne fehlende Dateien; der Reiter „Üben“ öffnet mit Eingaben – auf Desktop und Handy |
| `generatoren.spec.mjs` | Gleichungs-Generator `MS_GL`, Funktions-Kern `FK`, Übungen `FU` (Musterlösung wird als richtig erkannt), Term-Kern `MS_TERM` – je einige hundert Zufallsaufgaben |

## Starten

```
cd tests
npm install
npx playwright install chromium
npm test               # alles
npm run test:handy     # nur Handy-Größe
GEN_N=2000 npm test    # mehr Zufallsaufgaben je Generator
```

`server.mjs` liefert das Repo aus wie GitHub Pages (Port 8790). Externe Anfragen (Supabase, CDN, Schriften) werden in den Tests blockiert.

## Bekannte Punkte

- `/einmaleins/medaille.png` fehlt (wird per `onerror` ausgeblendet) – in `helpers.mjs` als bekannt eingetragen.
- Nullstellen-Antwort „x = 6“ (eine Lösung mit „x =“) wird in `funktionen/ueben.js` abgelehnt – Test mit `test.fail()` in `generatoren.spec.mjs`; nach der Behebung `test.fail()` entfernen.

Neue Kacheln werden automatisch mitgetestet, sobald sie im Array `APPS` der Startseite stehen.
