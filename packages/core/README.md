# packages/core – gemeinsamer Kern (Mathe, später Physik)

Veröffentlicht unter `/core/…` (tools/build.mjs kopiert diesen Ordner nach `dist/core/`, ohne diese README).
Beim lokalen Testen liefert `tests/server.mjs` den Ordner unter derselben Adresse aus.

| Datei | Inhalt |
|---|---|
| `ms-core.js` | `window.MS_CORE`: eine Regel für die Sprache (`sprache()`, `t()`, `rtl()`), sicherer Zugriff auf localStorage (`lesen`, `schreiben`, `lesenJSON`, `schreibenJSON`). Lädt auf jeder Seite vor `/sprache-url.js`. |

## Stand 14.12.2026

- Umgestellt auf `MS_CORE.sprache`: die gemeinsamen Skripte im Hauptordner von `apps/math/`
  (home-button, fortschritt, konto, seitenzoom, bereichslink, aufgaben-verlauf, griechisch-tipp, bruchfeld,
  sprache-url). Jede Stelle behält ihren alten Weg als Ersatz.
- Noch eigene Spracherkennung: rund 20 Skripte in einzelnen Themen (z. B. `winkel/app.js`, `koerper/becken.js`).
  Sie werden umgestellt, wenn das jeweilige Thema ohnehin angefasst wird.
- `msm-i18n.js` (7 Dateien) sind **keine** Kopien: Jede enthält die Zusatzsprachen ihres eigenen Themas.
  Sie bleiben, wo sie sind.
- Konto und Abgleich (`konto.js`, `fortschritt.js`) ziehen hierher um, wenn das neue Konto-Modell
  (optionale Konten, Google/Apple) gebaut wird (Phase 3). Bis dahin bleiben die Adressen gleich.
