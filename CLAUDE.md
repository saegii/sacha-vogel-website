# CLAUDE.md

Persönliche Website von Sacha Vogel. GitHub: `saegii/sacha-vogel-website` (Remote via SSH).

## Grundsätze

Das Wichtigste: Sacha muss alles **schnell verstehen**.

- **Reduce to the max.** Immer die einfachste Lösung, die funktioniert.
- **Lesbarer Code.** Klare Namen, kleine Dateien, keine Tricks.
- **Keine Kommentare.** Braucht Code einen Kommentar, ist er zu kompliziert → vereinfachen.
- **Nachhaltig.** Wenig Abhängigkeiten, Standards statt Frameworks.
- **Tests** für alles, was man sehen oder benutzen kann.
- **Entscheide dokumentieren** als ADR in `docs/adr/` – kurz und einfach.

## Git – wichtig

- **Nur der User committet, amendet und pusht.** Claude führt niemals `git commit`, `git commit --amend`, `git push`, Rebase, Force-Push oder Resets von Commits aus.
- Claude darf alles andere: Dateien bearbeiten, `git add`, `git status`, `git diff`, Konfiguration usw.
- Wenn etwas bereit ist: Claude schlägt die Befehle vor, der User führt sie aus.
- Commit-Nachrichten beginnen **klein** (z. B. `add readme`).
- Git-User in diesem Repo: `saegii` (lokal gesetzt, nicht global).

## Arbeitsweise

- **Kleine Schritte.** Jeden Schritt kurz erklären und auf OK warten.
- Kommunikation auf Deutsch.

## Tech-Stack

- **HTML + CSS** in `site/` – kein Framework. Etwas JavaScript in `site/js/`, eine Datei pro Thema.
- **Tests:** Playwright in `tests/`, starten mit `npm test`.
- **Pipeline:** GitHub Actions (`.github/workflows/ci.yml`) testet jeden Push und veröffentlicht `main` auf GitHub Pages.
- **Node:** Version in `.nvmrc`, lokal über nvm.
