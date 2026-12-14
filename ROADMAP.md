# Roadmap

Diese Roadmap führt die verbindliche Entwicklungsreihenfolge. Das [Pflichtenheft](PFLICHTENHEFT.md) enthält die fachlichen und technischen Anforderungen, der [Testplan](TESTPLAN.md) die Prüfabläufe und das [Changelog](CHANGELOG.md) die tatsächlich erzielten Abnahmen.

| Version | Meilenstein | Stand oder Freigabe |
| --- | --- | --- |
| 0.3.4.18 | Technische OCR-Bereinigung | Am 04.12.2026 durch den Nutzer abgenommen. Die Zuordnung des getesteten Builds zu einem Git-Commit ist offen. |
| 0.3.4.19 | Navigationsschutz und Bedienkomfort | Am 05.12.2026 fachlich abgenommen. Drei Abweichungen zu E-002 akzeptiert. Am 07.12.2026 produktiv veröffentlicht und erfolgreich abgeschlossen. |
| 0.3.4.20-b001 | Technische Grundlagen | Produktiv freigegeben. |
| 0.3.5.1 | Externe KI-Massenerfassung | Am 14.12.2026 fachlich abgenommen. Fachlich und dokumentarisch abgeschlossen. |
| 0.3.5.2 | Integration des universellen KI-Prompts 1.1 | Neuer Bereich KI-Massenerfassung unter Produkte, kopier- und editierbarer Prompt, Wiederherstellung des Standardprompts, Bedienhinweise und Zugang zu Backup und Wiederherstellung. E-005 Marke / Hersteller. Keine Datenbankschemaänderung vorgesehen. E-005 bis E-008 in lokaler Entwicklung. Technische Abschlussprüfung, Nutzerabnahme und Produktivfreigabe stehen aus. |
| 0.3.5.3 | Gesamtabnahme der Lebensmittelerfassung | Nach 0.3.5.2. |
| 0.4.x | Ernährungstagebuch und individuelle Ernährungs- und Makroziele | Vorrang vor dem Rezeptmanager. |
| 0.5.x | Rezeptmanager | Nach dem Ernährungstagebuch. |
| 0.6.x | Statistik und Auswertung | Nach dem Rezeptmanager. |
| 0.7.x bis 0.9.x | Optimierung und Stabilisierung | Nach Bedarf. |
| 1.0 | Erste vollständige Anwendung | Abschließende Abnahme. |

Extern erfasste Nährwertbilder sollen auswählbar, vergrößert darstellbar und offline verfügbar sein.

Die historische „Gesamtabnahme 0.3.5.0“ im Changelog gehört zum damaligen Programmstand 0.3.4.11. Barcode-Erfassung bleibt gemäß Pflichtenheft für v1 ausgegrenzt.


## Vorgeschlagene Optimierungen

Die folgenden Punkte sind zur späteren Entscheidung erfasst. Eine technische Umsetzung ist noch nicht freigegeben.

- **E-002-A01 bis E-002-A03:** [Akzeptierte Einschränkungen](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) bei geöffneter iPhone-Tastatur optional optimieren. Keine Zielversion festgelegt.
- Appinterner Massenimport und persistente Importwarteschlangen sind zurückgestellt. Ihre endgültige Streichung kann nach erfolgreichem Nachweis des externen Arbeitsprozesses entschieden werden.
- F-005 bis F-009 behalten den in [TESTPLAN.md](TESTPLAN.md) dokumentierten Status. F-007 und F-008 bleiben offen.
