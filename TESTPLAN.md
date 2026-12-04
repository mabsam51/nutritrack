# Testplan

Die fachlichen Abnahmekriterien stehen im [Pflichtenheft](PFLICHTENHEFT.md). Dieser Testplan beschreibt reproduzierbare Prüfungen. Die folgenden Prüffälle ergänzen die historischen Regressionstests. Sie wurden bei der Dokumentationskonsolidierung nicht ausgeführt.

## Vorbereitung und Protokoll

- Testdaten in einem getrennten Browserprofil anlegen. Für den ZIP-Rundlauf ein zweites Profil oder Gerät mit separatem Speicher verwenden. Vor einem Update den Ausgangsstand dokumentieren.
- Bei lokaler Ausführung die Einrichtung aus der [README](README.md) verwenden und den gewählten Port während aller Prüfungen und Aufrufe beibehalten.
- Pro Fall Datum, sichtbare App-Version, Commit oder Build-Referenz soweit belegt, Gerät, Betriebssystem, Browser, Installationsmodus, Testdaten, Ist-Ergebnis und Abweichungen erfassen.
- Status je Fall als bestanden, fehlgeschlagen, blockiert oder nicht ausgeführt angeben. Technische Testergebnisse und manuelle Nutzerabnahme nach dem [Entwicklungsprozess](AGENTS.md) dokumentieren. Tatsächliche Abnahmeergebnisse stehen im [Changelog](CHANGELOG.md).

## Historische Regressionen und Dokumentationslücken

Die historischen Ergebnisse bleiben ihren damaligen Programmständen zugeordnet. Das Changelog führt die Gesamtabnahme auf 0.3.4.11 mit 18/18 sowie die beiden Gruppen zu 0.3.4.17 mit 19/19 und 76/76, zusammen 95/95. Die OCR-Prüfungen dieser Stände sind historische Nachweise. Für 0.3.4.18 ist die erfolgreiche manuelle Nutzerabnahme vom 04.12.2026 dokumentiert. Die Commit-Zuordnung bleibt offen.

Im Repository fehlen die vollständigen historischen Einzelprotokolle mit Testschritten, Ausgangsdaten, gerätebezogenen Details und Einzelergebnissen, soweit sie über die im Changelog erfassten Gruppen und Angaben hinausgehen. Für 0.3.4.18 fehlt zudem der Nachweis, welcher Build auf dem Abnahmegerät lief. Die folgenden Fälle sind zusätzliche Prüfungen und übernehmen keine historischen Ergebnisse.

## Ergänzende Prüfungen

| ID und Gegenstand | Ausgangsdaten und Schritte | Erwartetes Ergebnis |
| --- | --- | --- |
| EP-01 – Manuelles Produkt | Produkt mit Basis 100 g, Eiweiß 20,5 und leerem Zuckerfeld anlegen. Speichern, App neu öffnen und Produkt bearbeiten. | Produkt und Basis bleiben erhalten. Eiweiß bleibt numerisch 20,5. Zucker bleibt unbekannt. |
| EP-02 – Produkt- und Nährwertbilder | Zwei unterstützte JPEGs als Produkt- und Nährwertbild speichern. Nährwertbild durch ein drittes JPEG ersetzen und speichern. Früheren Stand in der Historie öffnen, wieder zuordnen und speichern. Produkt erneut öffnen. | Die Bildtypen bleiben unabhängig. Die Historie zeigt beide Nährwertbildstände. Die gewählte Zuordnung und die Originalbilder bleiben verfügbar. |
| EP-03 – Kontrollierte KI-Übernahme | Bei einem Produkt mit 10 g Fett und leerem Zuckerfeld eine schema-konforme Antwort mit 12 g Fett und 4 g Zucker auf gleicher Basis einfügen. „Nur neue Werte“ wählen, bestätigen und speichern. Separat eine Antwort mit negativem Wert und einen Basiswechsel prüfen. | Der vorhandene Fettwert bleibt bei „Nur neue Werte“ erhalten. Zucker wird nach der bestätigten Übernahme und Speicherung ergänzt. Negativwerte werden abgelehnt. Ein Basiswechsel erfolgt erst nach Auswahl und Bestätigung. |
| EP-04 – Archivieren und Löschen | Ein Testprodukt mit Bildern und zwei Nährwertversionen archivieren, im Archiv öffnen und wiederherstellen. Löschvorschau prüfen, einmal abbrechen, danach bestätigt löschen. Ein zweites Produkt als Kontrollbestand verwenden und anschließend ein weiteres Produkt anlegen. | Archivierung und Wiederherstellung erhalten die Produktdaten. Abbruch erhält den Bestand. Die bestätigte Löschung entfernt das ausgewählte Produkt samt eigenen Daten. Das Kontrollprodukt bleibt erhalten und der gelöschte LM-Code wird im laufenden Bestand nicht erneut vergeben. |
| EP-05 – ZIP-Rundlauf | Testbestand einschließlich Bildern, Historien und Einstellungen exportieren. In einem zweiten Kontext prüfen und nach Sicherheitsbackup und Bestätigung wiederherstellen. Anschließend eine beschädigte Kopie des ZIP auswählen. | Der wiederhergestellte Bestand stimmt in den geprüften Merkmalen überein. Das beschädigte ZIP wird abgelehnt. Der vorhandene Bestand bleibt erhalten. |
| EP-06 – Offline und Update | Einen Bestandsdatensatz in einer installierten PWA anlegen. Vom dokumentierten Vorgänger-Build auf den Release-Kandidaten aktualisieren. Nach vollständiger Shell-Installation offline neu starten und das Produkt erneut öffnen. Eine manuelle Eingabe und eine vorbereitete KI-JSON-Antwort lokal prüfen. | Die erwartete App-Version wird angezeigt. Produkt und Bilder bleiben verfügbar. Manuelle Eingabe und lokale KI-JSON-Prüfung funktionieren offline. |
| EP-07 – Mobile Bedienung | EP-01 und EP-02 auf dem iPhone durchführen und Kamera, Fotomediathek sowie Dateien-App getrennt protokollieren. Auf Android und Desktop die verfügbaren Einstiegswege separat prüfen. | Die unterstützten Eingabewege, Speichervorgänge und Vorschauen funktionieren im jeweils geprüften Kontext. Einschränkungen werden mit Gerät, Browser und Dateiformat festgehalten. |
| TB-01 – Historische Tagebuchwerte | Nach Verfügbarkeit des Tagebuchs einen Eintrag mit einem Nährwert-Snapshot anlegen. Das verknüpfte Produkt ändern, archivieren und dauerhaft löschen. Die historische Auswertung nach Neustart und ZIP-Rundlauf erneut prüfen. | Tagebucheintrag, historische Nährwerte und darauf beruhende Statistik bleiben unverändert. Bis zur Tagebuchimplementierung ist der Fall blockiert. |

## Offene Prüfpunkte aus der technischen Bestandsaufnahme

Alle sechs Prüfpunkte sind offen. Die Einordnung gibt den Stand der Bestandsaufnahme wieder. Für die Fehlerbehebung besteht keine Freigabe. Die bestätigten historischen Fehler F-001 bis F-003 und ihre Schließungen stehen im [Changelog](CHANGELOG.md).

| ID und Gegenstand | Einordnung | Prüfung und gegebenenfalls offene Entscheidung |
| --- | --- | --- |
| F-004 – Schutz ungespeicherter Eingaben bei Hauptnavigation | Statischer Befund | Produktname und Bild im Editor ändern, ohne zu speichern. Über die Hauptnavigation zu „Heute“ wechseln und zurückkehren. Mit „Zurück zur Produktliste“ und „Abbrechen“ vergleichen. Festhalten, welche Eingaben erhalten bleiben und wann der Schutzdialog erscheint. |
| F-005 – Herkunft nach manuellen und KI-gestützten Änderungen | Statischer Befund und offene fachliche Entscheidung | KI-Werte übernehmen und speichern. Einen Wert manuell korrigieren, andere beibehalten. In einem zweiten Durchlauf „Keine“ wählen und den Übernahmevorgang bestätigen. Herkunft, Versionsdaten und optionale Stammdaten vergleichen. Granularität der Herkunft und Umfang von „Keine“ fachlich klären. |
| F-006 – Plausibilität des endgültigen Nährwertdatensatzes | Statischer Befund und offene fachliche Entscheidung | Bei gleicher Basis 5 g Kohlenhydrate im Bestand behalten. Aus einer in sich plausiblen KI-Antwort mit 10 g Kohlenhydraten und 8 g Zucker nur den Zucker übernehmen. Vorschau, Bestätigung und gespeicherten Endstand prüfen. Regeln für Warnungen und Sperren im kombinierten Enddatensatz fachlich klären. |
| F-007 – Sicherheitsbackup bei parallelen Änderungen | Technisches Risiko | Zwei Fenster im selben Testprofil öffnen. In A das Sicherheitsbackup erstellen, in B anschließend einen Datensatz ändern und in A den Restore fortsetzen. Prüfen, ob die Änderung erkannt wird und ob sie im Sicherheitsbackup enthalten ist. Den gewünschten Schutz bei Paralleländerungen festlegen. |
| F-008 – Backup-Größenbegrenzung und Speicherbedarf | Technisches Risiko | Mit künstlichen Bildbeständen Archivgröße, entpackte Größe, Speicherbedarf sowie Export- und Restore-Ergebnis bei zunehmendem Umfang erfassen. Die aktuelle Restore-Grenze von jeweils 512 MiB für Archivgröße und entpackte Größe berücksichtigen. Gerätegrenzen und erwartetes Verhalten bei Überschreitung bleiben offen. |
| F-009 – Konservative Löschsperre | Bewusst gewählte Übergangslösung, kein bestätigter Fehler | Mit isolierten Testdaten die Löschung bei leerem und bei nichtleerem abhängigen Store vergleichen. Die konservative Sperre bei nichtleerem Store entspricht der aktuellen Vorgabe. Die gezielte Referenzprüfung wird relevant, sobald die abhängigen Datenmodelle fachlich definiert sind. |
