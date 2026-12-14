# packages/core – gemeinsamer Kern (Mathe, später Physik)

Veröffentlicht unter `/core/…` (tools/build.mjs kopiert diesen Ordner nach `dist/core/`, ohne diese README).
Beim lokalen Testen liefert `tests/server.mjs` den Ordner unter derselben Adresse aus.

| Datei | Inhalt |
|---|---|
| `nacht-faerben.js` | Nachtmodus für Seiten mit fest eingetragenen Farben: blasse Flächen abdunkeln, Schrift bis 4,5 : 1 aufhellen, Zeichenflächen als weißes Papier. Wird nur geladen, wenn der Nachtmodus an ist. |
| `ms-core.js` | `window.MS_CORE`: eine Regel für die Sprache (`sprache()`, `t()`, `rtl()`), sicherer Zugriff auf localStorage (`lesen`, `schreiben`, `lesenJSON`, `schreibenJSON`). Lädt auf jeder Seite vor `/sprache-url.js`. |

## Stand 14.12.2026

- Nachtmodus: `MS_CORE.nacht()`, `setzeNacht()`, `nachtKnopf()`; gespeichert in `msNacht`. Freigegeben für die Seiten in
  `NACHT_SEITEN` (45 von 47) und alle erzeugten `/klasse/`-Seiten. Jede freigegebene Seite muss `tests/nacht.spec.mjs` bestehen (nachts nicht mehr
  Kontrastfehler als am Tag, Startansicht und „Üben“). Noch nicht: einmaleins, waage (eigener Nachtmodus). Der Färber färbt neu, wenn Stylesheets nachgeladen werden, und schaltet Übergänge beim Messen kurz ab.

- Umgestellt auf `MS_CORE.sprache`: die gemeinsamen Skripte im Hauptordner von `apps/math/`
  (home-button, fortschritt, konto, seitenzoom, bereichslink, aufgaben-verlauf, griechisch-tipp, bruchfeld,
  sprache-url). Jede Stelle behält ihren alten Weg als Ersatz.
- Noch eigene Spracherkennung: rund 20 Skripte in einzelnen Themen (z. B. `winkel/app.js`, `koerper/becken.js`).
  Sie werden umgestellt, wenn das jeweilige Thema ohnehin angefasst wird.
- `msm-i18n.js` (7 Dateien) sind **keine** Kopien: Jede enthält die Zusatzsprachen ihres eigenen Themas.
  Sie bleiben, wo sie sind.
- Konto und Abgleich (`konto.js`, `fortschritt.js`) ziehen hierher um, wenn das neue Konto-Modell
  (optionale Konten, Google/Apple) gebaut wird (Phase 3). Bis dahin bleiben die Adressen gleich.
