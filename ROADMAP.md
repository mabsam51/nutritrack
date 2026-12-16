# Roadmap

Diese Roadmap führt die verbindliche Entwicklungsreihenfolge. Das [Pflichtenheft](PFLICHTENHEFT.md) enthält die fachlichen und technischen Anforderungen, der [Testplan](TESTPLAN.md) die Prüfabläufe und das [Changelog](CHANGELOG.md) die tatsächlich erzielten Abnahmen.

| Version | Meilenstein | Stand oder Freigabe |
| --- | --- | --- |
| 0.3.4.18 | Technische OCR-Bereinigung | Am 04.12.2026 durch den Nutzer abgenommen. Die Zuordnung des getesteten Builds zu einem Git-Commit ist offen. |
| 0.3.4.19 | Navigationsschutz und Bedienkomfort | Am 05.12.2026 fachlich abgenommen. Drei Abweichungen zu E-002 akzeptiert. Am 07.12.2026 produktiv veröffentlicht und erfolgreich abgeschlossen. |
| 0.3.4.20-b001 | Technische Grundlagen | Produktiv freigegeben. |
| 0.3.5.1 | Externe KI-Massenerfassung | Fachlich und dokumentarisch abgeschlossen. |
| 0.3.5.2 | Integration des universellen KI-Prompts 1.1 und Marke / Hersteller | E-005 bis E-008 am 14.12.2026 fachlich abgenommen und als 0.3.5.2-b001 produktiv abgeschlossen. |
| 0.3.5.3 | Kompakte Gesamtabnahme der Lebensmittelerfassung | Am 14.12.2026 mit 6/6 Funktionsbereichen ohne Bemerkungen fachlich abgenommen (Auftraggeberangabe). |
| 0.3.5.4 | Bildoptimierung und Speicherverwaltung | Build b004 am 14.12.2026 mit 15/15 abgenommen und vollständig in 0.3.5.5-b001 enthalten. |
| 0.3.5.5 | Bestandsoptimierung E-011 | Build b001 am 14.12.2026 produktiv veröffentlicht. E-009 bis E-014 abgenommen, F-010 bis F-015 abgeschlossen. F-007 für den allgemeinen Restore und F-008 bleiben offen. |
| 0.4.1 | Ernährungstagebuch, chronologische Anzeige, Maßeinheiten, KI-Import und Aktualisierungsanzeige | Technisch abgeschlossen. 0.4.1-b005 in TEST auf dem iPhone abgenommen (49/49). [Abnahme, TEST-Nachweise und Prüfgrenzen](TESTPLAN.md#gesamtanwenderabnahme-041-b005) |
| 0.4.2 | Individuelle Nährwertziele | Nach der PROD-Funktionskontrolle geplant, noch nicht begonnen. |
| 0.4.3 | Bedienungskomfort | Folgeschritt. |
| 0.4.4 | KI-Mahlzeitenerfassung | Folgeschritt. |
| 0.4.5 | Gesamtabnahme Ernährungstagebuch | Nach den vorangehenden Schritten. |
| 0.5.x | Rezeptmanager | Nach dem Ernährungstagebuch. |
| 0.6.x | Statistik und Auswertung | Nach dem Rezeptmanager. |
| 0.7.x bis 0.9.x | Optimierung und Stabilisierung | Nach Bedarf. |
| 1.0 | Erste vollständige Anwendung | Abschließende Abnahme. |

0.3.5.3 war auf das Zusammenspiel bereits abgenommener Funktionen begrenzt.

Die Projektleitung empfiehlt die Produktivfreigabe. 0.4.1 ist noch nicht in PROD. Die Projektleitung prüft zunächst den Dokumentationsstand. Nach externer PROD-Datensicherung muss der Anwender Merge und PROD-Veröffentlichung ausdrücklich genehmigen. Nach der Veröffentlichung steht eine kurze PROD-Funktionskontrolle an. Erst danach ist 0.4.2 – Individuelle Nährwertziele geplant.

Extern erfasste Nährwertbilder sollen auswählbar, vergrößert darstellbar und offline verfügbar sein.

Die historische „Gesamtabnahme 0.3.5.0“ im Changelog gehört zum damaligen Programmstand 0.3.4.11. Barcode-Erfassung bleibt gemäß Pflichtenheft für v1 ausgegrenzt.


## Vorgeschlagene Optimierungen

Die folgenden Punkte sind zur späteren Entscheidung erfasst. Eine technische Umsetzung ist noch nicht freigegeben.

- **E-002-A01 bis E-002-A03:** [Akzeptierte Einschränkungen](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) bei geöffneter iPhone-Tastatur optional optimieren. Keine Zielversion festgelegt.
- Appinterner Massenimport und persistente Importwarteschlangen sind zurückgestellt. Ihre endgültige Streichung kann nach erfolgreichem Nachweis des externen Arbeitsprozesses entschieden werden.
- F-005 bis F-009 behalten den in [TESTPLAN.md](TESTPLAN.md) dokumentierten Status. F-007 und F-008 bleiben offen.
