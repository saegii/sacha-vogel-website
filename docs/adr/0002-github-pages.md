# 2. Veröffentlichen mit GitHub Pages

Datum: 2026-12-11

## Kontext

Die Website ist statisch und liegt auf GitHub. Sie soll ohne eigenen Server online sein.

## Entscheid

Die CI veröffentlicht den Ordner `site/` mit GitHub Pages, aber nur bei einem Push auf `main` und nur, wenn die Tests grün sind.

## Folgen

- Kein Hoster und keine Kosten dazu.
- Was auf `main` landet, ist nach wenigen Minuten online.
- Pages muss einmal in den Repo-Einstellungen eingeschaltet werden (Quelle: GitHub Actions).
