# Rex

Rekenen in groep 3 met een dino: niveau M3 en E3. Eine einzelne HTML-Seite als PWA, ohne Build-Schritt.

## Veröffentlichen mit GitHub Pages

1. Neues öffentliches Repository `rex` anlegen.
2. Alle Dateien aus diesem Ordner ins Hauptverzeichnis hochladen, auch den Ordner `icons`.
3. Settings > Pages > Deploy from a branch > `main` und `/ (root)` wählen, dann Save.
4. Nach ein bis zwei Minuten läuft die App unter `https://<benutzername>.github.io/rex/`.

## Installieren

- iPhone und iPad: in Safari öffnen, Teilen > Zum Home-Bildschirm.
- Android: in Chrome öffnen, Menü > App installieren.
- PC, Mac und Chromebook: in Chrome oder Edge öffnen, dann das Installieren-Symbol rechts in der Adresszeile anklicken.

Tastatur: Ziffern zum Eingeben, Enter für Klaar, Rücktaste für Wissen, H für Hulp, 1 bis 3 für die Auswahl.

## Ändern

Nach jeder Änderung an Icons oder Manifest den Wert von `CACHE` in `sw.js` ändern. Änderungen an `index.html` kommen von selbst an, sobald das Gerät online ist.
