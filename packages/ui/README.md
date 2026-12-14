# packages/ui – gemeinsames Design (Mathe, später Physik)

Veröffentlicht unter `/ui/…` (tools/build.mjs kopiert diesen Ordner nach `dist/ui/`, ohne diese README).
Beim lokalen Testen liefert `tests/server.mjs` den Ordner unter derselben Adresse aus.

| Datei | Inhalt |
|---|---|
| `tokens.css` | Variablen `--ms-*`: Farben, Schrift, Abstände, Radien, Schatten. Werte wie VocabBoss `css/tokens.css` (`--vb-*`). |
| `kopf.css` | Kopfzeile der Themenseiten: Titel (Fredoka, Dunkelblau) und die fünf Reiter-Leisten (`.tabs`, `.modus`, `.msr-tabs`, `.ee-tabs`, `.gr-tabs`). Wird über `home-button.css` geladen. |
| `nacht.css` | Nachtmodus: dunkler Seitengrund, Reiter, Eingaben, Schalter ☾/☀ (`.ms-nacht-btn`). Aktiv nur mit `html.ms-nacht`. |
| `basis.css` | Fredoka-Schrift (lokal, keine Google-Anfrage) und Bausteine `ms-ui-heading`, `ms-ui-card`, `ms-ui-btn(--play/--primary/--secondary/--quiet)`, `ms-ui-chip`. |
| `fonts/` | Fredoka 700 (SIL Open Font License, Lizenztext liegt daneben). |

Regeln: nur Variablen und `ms-ui-`-Klassen, damit nichts Bestehendes ungewollt umgestaltet wird.
Ändert sich eine Farbe in VocabBoss, hier denselben Wert nachziehen. Bei Änderungen den `?v=`-Wert in den Seiten erhöhen.
