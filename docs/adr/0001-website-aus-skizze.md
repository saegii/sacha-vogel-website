# 1. Website aus der Skizze

Datum: 2026-12-11

## Kontext

Die erste Version der Website entstand als Skizze in einer einzigen HTML-Datei, mit eingebettetem Portrait und umschaltbaren Farben.

## Entscheid

- Die Seite bleibt statisch: HTML, CSS und etwas JavaScript ohne Framework und ohne Build.
- Farben fest: Türkis als Grund, Pink als Akzent. Der Farbumschalter der Skizze fällt weg.
- Portrait als eigene Datei `site/img/portrait.jpg` (800 px breit, schwarzweiss, ohne Metadaten).
- Schrift Geist liegt selbst in `site/fonts/` (OFL-Lizenz), statt von Google Fonts geladen.
- JavaScript in kleinen Dateien pro Thema in `site/js/`, als normale Skripte, damit die Seite auch direkt aus dem Ordner läuft.

## Folgen

- Keine externen Abhängigkeiten beim Laden der Seite.
- Neue Farben oder Bereiche heissen: HTML und CSS direkt anpassen.
