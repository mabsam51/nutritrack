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
| 0.4.1 | Ernährungstagebuch, chronologische Anzeige, Maßeinheiten, KI-Import und Aktualisierungsanzeige | In PROD veröffentlicht und fachlich wie technisch abgeschlossen. [PROD-Nachweise und Prüfbilanz](TESTPLAN.md#releaseabschluss-041) |
| 0.4.2 | Individuelle Nährwertziele und Bedienungsoptimierungen | NZ-001 bis NZ-016 in `0.4.2-b001` umgesetzt und in TEST abgenommen (16/16). Die iPhone-Abnahme von b002 ist mit zwei akzeptierten Abweichungen abgeschlossen. b003 ist lokal umgesetzt. [Prüfbilanz b001](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b001) · [Prüfbilanz b002](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b002) · [Weitere Reihenfolge](#entwicklungsreihenfolge-042) |
| 0.4.3 | Bedienungskomfort | Folgeschritt. |
| 0.4.4 | KI-Mahlzeitenerfassung | Folgeschritt. |
| 0.4.5 | Gesamtabnahme Ernährungstagebuch | Nach den vorangehenden Schritten. |
| 0.5.x | Rezeptmanager | Nach dem Ernährungstagebuch. |
| 0.6.x | Statistik und Auswertung | Nach dem Rezeptmanager. |
| 0.7.x bis 0.9.x | Optimierung und Stabilisierung | Nach Bedarf. |
| 1.0 | Erste vollständige Anwendung | Abschließende Abnahme. |

0.3.5.3 war auf das Zusammenspiel bereits abgenommener Funktionen begrenzt.

0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7).

Extern erfasste Nährwertbilder sollen auswählbar, vergrößert darstellbar und offline verfügbar sein.

Die historische „Gesamtabnahme 0.3.5.0“ im Changelog gehört zum damaligen Programmstand 0.3.4.11. Barcode-Erfassung bleibt gemäß Pflichtenheft für v1 ausgegrenzt.


## Entwicklungsreihenfolge 0.4.2

Der Anwender hat folgende Reihenfolge genehmigt. Die [Erweiterungen und ihre Freigabegrenzen](PFLICHTENHEFT.md#geplante-erweiterungen-nach-042-b001) sind im Pflichtenheft erfasst.

1. **0.4.2-b001** – Dokumentarischer Abschluss nach erfolgreicher iPhone-Abnahme am 16.12.2026 (58/58).
2. **0.4.2-b002** – E-022 bis E-025 einschließlich beider Lebensmittellöschwege (E-025-A01) in TEST bereitgestellt. Am 16.12.2026 schloss der Anwender die iPhone-Abnahme mit 47/49 bestandenen Prüfpunkten und zwei akzeptierten Abweichungen ab. Die untere Hauptnavigation bleibt fixiert und die Bedienung über „Zurück“ und „Vor“ ist akzeptiert. F-020 bleibt unter Beobachtung. **Der Zwischenbuild 0.4.2-b002.1 entfällt auf ausdrückliche Anwenderentscheidung.**
3. **0.4.2-b003** – Nach der Freigabe der Aufträge 1.0 und 1.1 lokal umgesetzt und [gezielt geprüft](TESTPLAN.md#lokale-prüfungen-042-b003). Die Prüfung durch die Projektleitung, TEST-Freigabe, Bereitstellung und Anwenderabnahme stehen aus.
   - **E-026 einschließlich E-026-A01** trennt die zentralen Toleranzen von den absoluten Profilvorgaben. Neue Tage erhalten unabhängig vom Profil eine eigene Kopie. Werkseinstellung ist Body Recomposition. Die [Matrix Version 1](PFLICHTENHEFT.md#042-b003) gilt für Energie und die drei Hauptmakronährstoffe.
   - **E-027** entfernt ausschließlich den zusätzlichen Designschalter in der Kopfzeile. Designwahl und Speicherung unter **Menü → Einstellungen** bleiben erhalten.
4. **0.4.2** – Release abschließen und PROD-Freigabe gesondert einholen.
5. **Ab 0.4.3** – Die bisherige Roadmap mit dem Bedienungskomfort fortsetzen.

## Vorgeschlagene Optimierungen

Die folgenden Punkte sind zur späteren Entscheidung erfasst. Eine technische Umsetzung ist noch nicht freigegeben.

- **E-002-A01 bis E-002-A03:** [Akzeptierte Einschränkungen](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) bei geöffneter iPhone-Tastatur optional optimieren. Keine Zielversion festgelegt.
- Appinterner Massenimport und persistente Importwarteschlangen sind zurückgestellt. Ihre endgültige Streichung kann nach erfolgreichem Nachweis des externen Arbeitsprozesses entschieden werden.
- F-005 bis F-009 behalten den in [TESTPLAN.md](TESTPLAN.md) dokumentierten Status. F-007 und F-008 bleiben offen.
