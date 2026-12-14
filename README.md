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

- [Produktivsystem](https://mabsam51.github.io/nutritrack/) – Anwendung 0.3.5.2, Build `0.3.5.2-b001`. Produktiver Merge-Commit `0eb72de0a5d0d8a3d96c1eaa9207e1c8830f578b`.
- [Testsystem](https://nutritrack-testing.github.io/nutritrack/) – Build `0.3.5.2-b001`, Snapshot `e8c7a34a3604a8609a13397236bf5704d7d125eb`.

Die Systeme verwenden getrennte Browser-Origins und lokale Datenspeicher. Für das Testsystem gibt es eine separat installierte PWA. Die praktischen Nachweise zur Datentrennung, Offline-Nutzung und Persistenz stehen im [Testplan](TESTPLAN.md#technische-nachweise-zur-testbereitstellung). Das genehmigte Verfahren zur Testbereitstellung steht in den [Arbeitsanweisungen](AGENTS.md#testbereitstellung-per-snapshot).

## Externe KI-Massenerfassung

Die fachliche Phase **0.3.5.1** wurde am **14.12.2026** mit **38/38 vom Anwender gemeldeten manuellen Prüfpunkten** abgenommen. Freigegeben ist der universelle KI-Prompt 1.1 für den externen Ablauf mit vollständigen Format-1-Backups. Die Phase hat keine neue Anwendungsversion eingeführt. Die Phase ist fachlich und dokumentarisch abgeschlossen.

- [Universeller KI-Prompt (lokaler Stand 1.2)](docs/KI_MASSENERFASSUNG_PROMPT.md)
- [Technische Datenspezifikation](docs/KI_MASSENERFASSUNG_DATENSPEZIFIKATION.md)
- [Manuelle Abnahme und Grenzen des Nachweises](TESTPLAN.md#fachliche-abnahme-der-externen-ki-massenerfassung-0351)

## Abgeschlossene Entwicklungsphase 0.3.5.2

Build `0.3.5.2-b001` integriert unter **Produkte → KI-Massenerfassung** den externen Ablauf mit Backup, Prompt, Anleitung und Wiederherstellung. Der Standardprompt 1.1 kommt direkt aus der freigegebenen Referenzdatei und ist nach Einrichtung des Offline-Caches verfügbar. Eine individuelle Fassung kann lokal bearbeitet, gespeichert, kopiert und auf Standard zurückgesetzt werden. Sie ist Bestandteil regulärer Format-1-Backups. Der KI-Einzelimport bietet eine eigene Auswahl für Marke und Hersteller. Die fachliche iPhone-Abnahme und die produktive Gesamtabnahme wurden am 14.12.2026 abgeschlossen. Die kompakte Gesamtabnahme der Lebensmittelerfassung 0.3.5.3 wurde am 14.12.2026 mit 6/6 bestandenen Funktionsbereichen abgeschlossen (Auftraggeberangabe). [Prüfbilanz](TESTPLAN.md#prüfbilanz-und-release-abnahme-0352-b001)

## Projektdokumente

- [Pflichtenheft](PFLICHTENHEFT.md) für fachliche und technische Anforderungen
- [Roadmap](ROADMAP.md) für Meilensteine, Reihenfolge und Freigabegrenzen
- [Changelog](CHANGELOG.md) für Entwicklungshistorie und Abnahmeergebnisse
- [Testplan](TESTPLAN.md) für reproduzierbare Prüfungen und offene Prüfpunkte
- [Arbeitsanweisungen](AGENTS.md) für Zuständigkeiten und Entwicklungsprozess


### Lokaler Entwicklungsstand 0.3.5.4-b004

Arbeitsschritt A ergänzt die lokale Optimierung neu ausgewählter Bilder und **Menü → Speicherverwaltung**. In der Produktbearbeitung lassen sich die optimierte Fassung vergrößern und das Original zur Speicherung auswählen. Die Speicherverwaltung zeigt Bildbytes, den geschätzten entpackten Backup-Umfang und Kapazitätswarnungen. Optimierung und Profile lassen sich für künftige Bildauswahlen einstellen. Die produktiv veröffentlichte Version bleibt 0.3.5.2-b001. [Anforderungen](PFLICHTENHEFT.md#bildoptimierung-und-speicherverwaltung-0354) · [Prüfplan](TESTPLAN.md#arbeitsschritt-a-0354-b001)


Der lokale Releaseumfang 0.3.5.4 umfasst E-009, E-010, E-012, E-013 und E-014. Der Standardprompt 1.2 ist offline verfügbar. Individuelle Anwenderprompts behalten ihren Inhalt. F-013 bis F-015 korrigieren das Bildbeispiel, die Regeln für Bildversionen und die Versionsangabe zum Einzelprodukt-Prompt 1.3. Der Auftraggeber hat E-011 zurückgestellt. Die nachträgliche Bestandsoptimierung und ein entsprechender Menübereich entfallen aus diesem Release. Native iPhone-Prüfungen, praktische Anbieterprüfung, Anwenderabnahme und Veröffentlichung stehen aus. Das Ernährungstagebuch 0.4.1 bleibt der nächste funktionale Entwicklungsabschnitt. [Prüfbilanz](TESTPLAN.md#abschlusskontrolle-0354-b004)
