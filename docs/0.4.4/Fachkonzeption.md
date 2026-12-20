# NutriTrack 0.4.4 · Fachkonzeption und Nachweismatrix

Der Gesamtauftrag des Auftraggebers genehmigt AP-06 bis AP-09 als zusammenhängende Umsetzung. b001 bis b003 sind interne Sicherungspunkte. Nur b004 ist für eine einmalige TEST-Bereitstellung nach erfolgreicher technischer Prüfung, bestätigter externer Projektsicherung und aktueller externer TEST-Datensicherung vorgesehen. Git ausschließlich auf develop/0.4.4 nach Sicherungsbestätigung. Keine PROD-Freigabe.

## AP-06 · Produkt im Auswahlvorgang erfassen

- 01–05 Im Tagebuch, in neuen und vorhandenen Gerichten und Rezepten steht auch ohne Treffer „+ Neues Produkt erfassen“. Der vollständige Editor unterstützt manuelle und KI-gestützte Nährwerte, beide Bildarten mit Vorschau, alle Nährwertbasen und eigene Einheiten.
- 06–14 Ursprungsformular und Schutz bleiben aktiv. Bei Erfolg zum Aufruf zurückkehren, neues Produkt genau einmal auswählen, sofort Menge und Einheit anbieten. Keine automatische Verzehrbuchung oder Kopie, keine vorherigen Suchbegriffe und Mengen übernehmen. Zutaten, Gefäß, Gewichte, Portionen, Verzehr und Bilder erhalten.
- 15–18 Abbruch erhält das Formular. Ein bereits gespeichertes Produkt bleibt unabhängig bestehen. Revisions-, Transaktions-, Archiv- und Abhängigkeitsschutz sowie lokale Offline-Nutzung gelten weiter.

## AP-07 · Datensicherung und KI-Massenerfassung

- 01–03 Getrennte Menüziele, Dialoge und Rückmeldungen. „Datensicherung erstellen“ und „Daten wiederherstellen“ dienen dem Schutz vor Verlust. „Daten für KI exportieren“, „KI-Prompt kopieren“, „KI-Ergebnis importieren“ und „KI-Prompt bearbeiten“ dienen der Produkterweiterung. Vor Import vollständige Ersetzung einschließlich Daten außerhalb der Produktliste erläutern.
- 04–12 Gemeinsame ZIP-Technik, Format 1, persönliche Prompts, Bilder, sonstige Daten, externe Sicherheitskopie, Archiv- und Referenzprüfung, F-007, Abbruch und Rollback erhalten. Das KI-Ergebnis muss alle nicht zur Änderung freigegebenen Daten enthalten.
- 13–16 Kein weiteres Sicherungssystem oder Importformat, keine automatische Übertragung. Einfacher Vollbackup-Ablauf und gleiche Begriffe in App und Handbuch.

| Nachweis | Pfade | Ergebnis |
| --- | --- | --- |
| AP-06 | foods, diary, dish-ui, images · paths.py | b001 PASS, fünf Wege, Offline-Bild, Abbruch, Konflikt und Rollback |
| AP-07 | menu, menu-directory, ai-batch, backup, restore · zipcheck.py | b001 PASS, Sicherung und KI mit synthetischer ZIP, kein externer KI-Lauf |

## AP-08 · Statistik

- Auswahl und Inhalte. Tages-, Wochen- und Monatsbericht, initial genau der laufende lokale Monat. Über ein Datum den Zeitraum bestimmen, bei Bedarf weitere Zeiträume vormerken und in einem PDF mit getrennten Abschnitten ausgeben. ISO-Woche mit Wochenjahr. Tage immer mit Mahlzeiten, Einträgen, Mengen und Gerichten. Für längere Berichte Details wählbar. Diagramme optional, Aufnahme und Verlauf von Energie und Makronährstoffen, weitere vorhandene Nährstoffe, gespeicherte Ziele einschließlich Vergleich und Toleranz.
- Berechnung 01–06. Historische Buchungen und Tageszuordnungen verwenden. Keine Rückrechnung aus heutigen Stammdaten. Null zählt, Unbekanntes bleibt unbekannt. Mittelwert pro Nährstoff mit ausgewiesenem Nenner aus vollständig bekannten erfassten Tagen. Teilsummen separat kennzeichnen.
- Berechnung 07–15. Laufende Perioden bis heute, keine künftigen Buchungen. Gezielte Hinweise bei fehlenden Werten. Keine erfundenen Daten oder Empfehlungen. Balken mit Lücken statt Verbindung fehlender Messungen. Leere Intervalle erklären. Eine gemeinsame Lesetransaktion über Tagebuch und Ziele je Bericht, keinerlei Buchungen oder Zielzuordnungen erzeugen.
- PDF 01–12. Lokal und offline echte A4-PDFs mit Titel, Zeitraum, Einheiten, paginierten Textblöcken, ungeteilten Diagrammen, Seitenzahlen und sprechendem Dateinamen. Sichern, Teilen und Drucken über Gerätefunktionen. Keine Übertragung, automatische Ablage oder Aufnahme ins Backup. Große Ausgaben abschnittsweise erstellen und bei Übergröße sicher abbrechen. Gemeinsamer lokaler PDF-Schreiber für AP-08 und AP-09 mit PDF-Standardschriften und lokaler Zeichenersetzung durch gerenderte Zeilen außerhalb der Zeichentabelle. Keine neue Bibliothek oder Lizenz erforderlich.

| Nachweis | Pfade | Ergebnis |
| --- | --- | --- |
| AP-08 | reports, pdf · stats.py, layout.py | b002 PASS. 3 Perioden auf 6 A4-Seiten, ISO 2020-W53, Schalttag, laufender Monat, Summen, Mittel, Ziele, unbekannte Werte und Null, Offline, 13 Stores unverändert. |

## AP-09 · Benutzerhandbuch

- Kontext 01–13. Einheitliches i mit mindestens 44 Pixeln Berührungsfläche öffnet den zugehörigen Abschnitt, einschließlich Unterseiten und Editoren. Zweck, Schritte, Felder, Pflicht und Option, Beispiele, Prüfung und Schutz erläutern. Lokal ohne externen Browser. Beim Schließen Formular, Auswahl, Entwurf und Scrollposition erhalten. Alle Ziele müssen vorhanden sein.
- Das Menü enthält das deutsche Benutzerhandbuch mit den 16 genehmigten Kapiteln in der Reihenfolge von Einführung bis häufig gestellte Fragen. Inhaltsverzeichnis mit Sprung und Rückkehr, Suche, Buildkennung, Standard und Kompakt, hell und dunkel, offline. Vollständiges PDF mit Sicherung, Teilen und Druck über die Gerätefunktionen. Eine öffentliche Quelle in js/manual-content.js für alle drei Darstellungen, ohne interne Befunde oder private Informationen. Jede künftige Funktionsänderung umfasst Handbuchpflege, Link- und PDF-Abgleich.

| Nachweis | Pfade | Ergebnis |
| --- | --- | --- |
| AP-09 | manual, manual-content, pdf · manual.py, layout.py | b003 PASS, 50 Zuordnungen ohne fehlendes Ziel, 16 Kapitel und alle Absätze in der Offline-PDF, 17 A4-Seiten, Navigation, Suche und Rückkehr. |

## Integrierter Kandidat b004

Die Abschnitte und Nummern beziehen sich auf den [Gesamtauftrag](Gesamtauftrag.md). Die Einzelbefunde und Nachweisgrenzen sind im [Testplan](../../TESTPLAN.md#nt044) dokumentiert.

| Anforderung | Integrierter Nachweis | Ergebnis |
| --- | --- | --- |
| AP-06 01–05, 08–13 | paths.py, edges.py · fünf Auswahlwege, Foto und Vorschau, synthetische KI-Antwort, manuelle Eingabe, Menge und Einheit | PASS |
| AP-06 06–07, 14–18 | paths.py, integration.py · modale Rückkehr, Verwerfen, Entwurf, Abbruch, Versionskonflikt, Offline und Schutz | PASS |
| AP-07 01–03, 16 | menu, ai-batch, backup, restore und Handbuch Kapitel 12–13 · Menü- und Textprüfung | PASS |
| AP-07 04–15 | zipcheck.py · Voll-ZIP, KI-ZIP, Bestandsvergleich, Schutz vor konkurrierenden Änderungen. Unveränderte Worker und Validierungsverfahren mit bestehenden Nachweisen | PASS |
| AP-08 Auswahl und Inhalte, Berechnung 01–15 | stats.py und edges.py · kombinierte Zeiträume, kalendarische Grenzfälle, unabhängige Vergleichswerte, rein lesender Zugriff | PASS |
| AP-08 PDF 01–12 | stats.py, layout.py und edges.py · Offline-Datei, Seitenumbruch, Zeichen, Größenfehler, Datenvergleich. Gerätefunktionen separat offen | PASS lokal |
| AP-09 Kontext 01–13 und Gesamtwerk | manual.py, edges.py, layout.py · geprüfte Ziele, Dialogrückkehr, Abgleich der zentralen Inhalte, Offline-PDF | PASS lokal |
| Integration | integration.py · Updates, DB-Inhalt, Sicherung, Archivierung, Abhängigkeiten, Navigation, Anzeige und Cache. Zusätzlich statischer Abgleich der Schutzmodule | PASS |
| Geräte- und Freigabegrenzen | Native iPhone-Bedienung, Dateifreigabe und Druck, native Wiederherstellung, F-008, externe KI und praktische Gesamtabnahme | NOT RUN |
