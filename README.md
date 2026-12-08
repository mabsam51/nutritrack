# nutritrack
Local-first nutrition tracker and nutritional label scanner PWA

NutriTrack ist eine deutschsprachige, lokal arbeitende PWA zur Erfassung und Verwaltung von Lebensmitteln und Nährwerten. Produktdaten und Bilder werden im Browser in IndexedDB gespeichert. Die Produkterfassung unterstützt manuelle Eingabe und den kontrollierten Import von JSON-Antworten einer externen KI.

## Lokale Entwicklung

Die Anwendung verwendet statisches HTML, CSS und JavaScript-ES-Module. Ein Build-Schritt ist für den lokalen Start nicht erforderlich. Im Repository-Stammverzeichnis ausführen:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Danach [http://127.0.0.1:3000/](http://127.0.0.1:3000/) öffnen. Falls Port 3000 belegt ist, einen freien Entwicklungsport wählen und ihn für den Serverbefehl, alle Anwendungsaufrufe und sämtliche Prüfungen durchgängig verwenden. Ein Portwechsel wechselt den Browser-Origin und damit den zugehörigen lokalen Datenbestand. Ab 0.3.4.20 gilt DEV nur für HTTP auf Port 3000 mit `localhost`, `127.0.0.1` oder `[::1]` und dem Pfad `/` oder `/index.html`. Andere lokale Aufrufe werden als UNKNOWN angezeigt.

Für Service-Worker-Prüfungen einen sicheren Browserkontext verwenden. Der lokale Loopback-Aufruf ist für Prüfungen auf demselben Rechner vorgesehen. Backup-, Wiederherstellungs- und Löschtests mit isolierten Browserprofilen und Testdaten durchführen.

## Produktiv- und Testsystem

- [Produktivsystem](https://mabsam51.github.io/nutritrack/) – Version 0.3.4.19, veröffentlicht am 07.12.2026. Der Release ist abgeschlossen. Details stehen im [Changelog](CHANGELOG.md#produktivrelease-03419--07122026).
- [Testsystem](https://nutritrack-testing.github.io/nutritrack/)

Die Systeme verwenden getrennte Browser-Origins und lokale Datenspeicher. Für das Testsystem gibt es eine separat installierte PWA. Die praktischen Nachweise zur Datentrennung, Offline-Nutzung und Persistenz stehen im [Testplan](TESTPLAN.md#technische-nachweise-zur-testbereitstellung). Das genehmigte Verfahren zur Testbereitstellung steht in den [Arbeitsanweisungen](AGENTS.md#testbereitstellung-per-snapshot).

## Projektdokumente

- [Pflichtenheft](PFLICHTENHEFT.md) für fachliche und technische Anforderungen
- [Roadmap](ROADMAP.md) für Meilensteine, Reihenfolge und Freigabegrenzen
- [Changelog](CHANGELOG.md) für Entwicklungshistorie und Abnahmeergebnisse
- [Testplan](TESTPLAN.md) für reproduzierbare Prüfungen und offene Prüfpunkte
- [Arbeitsanweisungen](AGENTS.md) für Zuständigkeiten und Entwicklungsprozess
