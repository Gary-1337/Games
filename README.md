# Games

Browserspiele, jeweils eine einzelne HTML-Datei ohne Build-Werkzeuge (außer Claude Rallye, siehe unten, und Billard 8-Ball, das aus mehreren ES-Modulen in `src/` besteht und deshalb über einen Webserver geöffnet werden muss; Golf Adventure, Münzrausch und Microgenesis sind fertige Vite-Builds und brauchen ebenfalls einen Webserver). Zum Spielen die jeweilige `index.html` im Browser öffnen.

| Ordner | Spiel | Aktuelle Version |
| --- | --- | --- |
| `claude-rallye/` | Claude Rallye – Top-Down-Arcade-Rennspiel | 1.11.0 |
| `alpine-ski-jump-deluxe/` | Alpine Ski Jump Deluxe – Skispringen | 1.12.0 |
| `die-claudler/` | Die Claudler – Aufbau- und Wirtschaftssimulation | 2.6.0 |
| `treppen-chaos-3d/` | Treppen-Chaos 3D | 1.3.0 |
| `billard-8-ball/` | Billard 8-Ball – 3D-Pool-Billard | 1.0.2 |
| `golf-adventure/` | Golf Adventure – realistisches Golf (Längsee Golf, 18 Löcher) | 0.37.0 |
| `muenzrausch/` | Münzrausch – 3D-Münzschieber mit Upgrades und Prestige | 1.1.0 |
| `microgenesis/` | Microgenesis – Evolutionsspiel vom Bakterium bis in die 3D-Tiefsee (in Entwicklung) | 0.3.0 |

`index.html` im Hauptordner ist die Startseite mit Links zu allen Spielen.

## Aufbau je Spiel
- `index.html` – aktuelle Version
- `CHANGELOG.md` – Versionsverlauf, neueste oben
- `ARBEITSSTAND.md` – Übergabe für die nächste Arbeitssitzung (falls vorhanden)
- `versions/index-vX.Y.Z.html` – höchstens 3 ältere Stände; ältere sind über die Git-Historie abrufbar
- `tests/` – automatische Tests (Playwright)

## Claude Rallye bauen
Quellen liegen in `claude-rallye/src/`. `sh claude-rallye/build.sh` erzeugt daraus `claude-rallye/index.html`.

## Rollback
Datei aus `versions/` als `index.html` verwenden, oder einen älteren Stand mit `git checkout <commit> -- <pfad>` zurückholen.
