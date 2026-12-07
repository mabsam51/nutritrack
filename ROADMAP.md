# Roadmap

Diese Roadmap führt die verbindliche Entwicklungsreihenfolge. Das [Pflichtenheft](PFLICHTENHEFT.md) enthält die fachlichen und technischen Anforderungen, der [Testplan](TESTPLAN.md) die Prüfabläufe und das [Changelog](CHANGELOG.md) die tatsächlich erzielten Abnahmen.

| Version | Meilenstein | Stand oder Freigabe |
| --- | --- | --- |
| 0.3.4.18 | Technische OCR-Bereinigung | Am 04.12.2026 durch den Nutzer abgenommen. Die Zuordnung des getesteten Builds zu einem Git-Commit ist offen. |
| 0.3.4.19 | Navigationsschutz und Bedienkomfort | Am 05.12.2026 fachlich abgenommen. Drei Abweichungen zu E-002 akzeptiert. Am 07.12.2026 produktiv veröffentlicht und erfolgreich abgeschlossen. |
| 0.3.5.0 | Stabile Einzelprodukterfassung | Nächster Meilenstein mit eigener Abnahme des vorgesehenen Release-Kandidaten. |
| 0.3.5.1 | Massenimport | Bis zur ausdrücklichen Freigabe durch den Auftraggeber gesperrt. |
| 0.3.6.x | Massenverarbeitung, persistente Importwarteschlange, Duplikaterkennung und KI-Stapelübernahme | Nach 0.3.5.1 vorgesehen. Die Freigabegrenze für Massenimport gilt auch hier. |
| 0.4.x | Rezeptverwaltung | Nach der Entwicklungsreihe 0.3.6.x vorgesehen. |

Die historische „Gesamtabnahme 0.3.5.0“ im Changelog gehört zum damaligen Programmstand 0.3.4.11. Barcode-Erfassung bleibt gemäß Pflichtenheft für v1 ausgegrenzt.


## Vorgeschlagene Optimierungen

Die folgenden Punkte sind zur späteren Entscheidung erfasst. Eine technische Umsetzung ist noch nicht freigegeben.

- **E-002-A01 bis E-002-A03:** [Akzeptierte Einschränkungen](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) bei geöffneter iPhone-Tastatur optional optimieren. Keine Zielversion festgelegt.
- **E-003:** Datensicherungen eindeutig nach Umgebung kennzeichnen. Vorgeschlagen sind eine Herkunftskennzeichnung im Backup-Manifest und eine Warnung vor umgebungsübergreifender Wiederherstellung. 0.3.4.20 bleibt bis zur ausdrücklichen Genehmigung der Fachkonzeption eine vorgeschlagene Zielversion.
- Eine sichtbare TEST-Kennzeichnung und ein optisch unterscheidbares App-Symbol für den Teststand prüfen.
- Eindeutige Build- und Cache-Kennungen für zukünftige Entwicklungsstände prüfen.
