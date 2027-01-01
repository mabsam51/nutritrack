# Roadmap

## 0.4.6-b002 · TEST-Bereitstellung am 01.01.2027

[GitHub Pages](https://github.com/nutritrack-testing/nutritrack/actions/runs/53117827888) erfolgreich. Als Nächstes praktische Prüfung der beiden Korrekturen auf dem iPhone und Fortsetzung der offenen T4-Abnahme. F-008 bleibt eigenständig. Keine Produktivfreigabe.

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

T4 technisch integriert und über GitHub Pages in TEST bereitgestellt. Als Nächstes öffentliche Auslieferung kontrollieren und die praktischen Schritte T4-07 und T4-08 mit der Projektleitung durchführen. T4-09 erst nach Bewertung der Ergebnisse und Sicherungen abschließen. F-008 sowie Speicherverwaltung und gezielte Datenbereinigung bleiben eigenständige Vorhaben. Beide Sicherungsgrenzen und die offene Entscheidung zum Löschschutz gelten weiter.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## BLS 4.0 · Lokaler Stand nach T3

[Integrationskandidat](docs/BLS/T3.md) zur Abnahme vorgelegt. Nächste Schritte erst nach gesonderter Entscheidung über Integration, dauerhafte Sicherung, Katalogbereitstellung und native Tests.

## F-008 · Eigenständiges technisches Vorhaben

Wiederherstellbarkeit großer zulässiger Sicherungen für Safari und die installierte iPhone-PWA untersuchen. Gerätespeicher und Browserquote getrennt dokumentieren. Große Blobs, Speicherbedarf von Sicherheitskopie und Worker sowie transaktionalen Binärvergleich unter realer Last prüfen. T1- und T2-Abbrüche sowie erfolgreiche persistente Proben aus T2 und T3 erhalten. Beide Grenzen und F-007 bleiben verbindlich. Vor jeder Freigabe das verbleibende Risiko benennen.

## Roadmap · Speicherverwaltung und gezielte Datenbereinigung

Eigenständiges künftiges Vorhaben, noch ohne Implementierungsfreigabe. Zweck ist eine langfristig vom Anwender steuerbare Bestandsgröße bei zwei getrennten Obergrenzen von je 536.870.912 Byte. Die Diagramme beziehen sich auf die Sicherung, nicht auf den verfügbaren Gerätespeicher. Tatsächlicher freier Gerätespeicher und Browserquote wären getrennt anzugeben, soweit messbar.

- Je Grenze einen Kreis oder Ring mit Prozentwert, belegter und verbleibender Kapazität anzeigen. Für die Übersicht bestimmt die höhere Auslastung die Warnstufe. Unter 75 % grün, ab 75 % gelb, ab 90 % rot, ab 100 % zusätzlich „Kapazitätsgrenze erreicht“. Exakt 512 MiB bleiben zulässig, sofern auch die zweite Grenze eingehalten wird und die Integritätsprüfung gelingt. Schätzungen sichtbar als solche kennzeichnen.
- Nach Produkt- und Nährwertbildern, Lebensmitteln und Nährwertversionen, Ernährungstagebuch, Gerichten und Rezepten sowie übrigen Daten aufschlüsseln. Gemeinsame Bildbytes nur einmal zählen. ZIP-Overhead und Kompression berücksichtigen. Keine Zusage, dass eine rechnerisch passende Sicherung auf jedem Gerät wiederherstellbar ist.
- Gezielte Auswahl von Tagebucheinträgen in frei bestimmbaren Zeiträumen, seit 3, 6, 12 oder 24 Monaten nicht verwendeten Lebensmitteln, archivierten Lebensmitteln, entbehrlichen historischen Produktbildern und Nährwertversionen sowie nicht mehr verwendeten Gerichten und Rezepten.
- Vorab Datensätze, Nutzung, Sperren, Abhängigkeiten und voraussichtliche Ersparnis anzeigen. Keine automatische Löschung. Bewusste Auswahl und Bestätigung, erneute Prüfung im atomaren Schreibvorgang. Historische Berechnungen, Vorschriften zur Datensicherung, Bildketten und Referenzen schützen. Interne Sicherungen ausschließlich nach gesonderten Schutzregeln behandeln.
- Bei Überschreitung kein unzulässiges Archiv erstellen oder anbieten. Betroffene Grenze verständlich benennen, gezielte Bereinigung anbieten, anschließend neu prüfen. Offene Sicherheitsentscheidung für die spätere Fachkonzeption: Ist schon keine vollständige Sicherheitskopie mehr möglich, bleiben kopiepflichtige Löschvorgänge gesperrt, bis ein separat genehmigter sicherer Weg besteht. Keine stillschweigende Ausnahme von der Sicherungspflicht.

Die spätere Konfliktlösung für eine bereits überschrittene Sicherungsgrenze bedarf eigener fachlicher Freigabe. Keine Teilsicherung oder Umgehung des Löschschutzes. In T3 wurde keine Speicherverwaltung implementiert.

## 0.4.5-b001 · In PROD veröffentlicht

Die fünf [Bedienänderungen](PFLICHTENHEFT.md#nt045-b001) für Tagebuch, Rezeptgewicht, offene Entwürfe, Navigation und Datensicherung sind umgesetzt und [gezielt geprüft](TESTPLAN.md#nt045-b001). Die Rückmeldung vom 26.12.2026 zur praktischen Prüfung gilt für b012 der Version 0.4.4. Die [direkte Veröffentlichung](TESTPLAN.md#nt045-prod) ist erfolgt. TEST bleibt auf 0.4.4-b009. Die praktische Rückmeldung zu b001 steht aus. BLS 4.0 einschließlich T0 wird separat behandelt.

## 0.4.4-b012 · In PROD veröffentlicht

K01 bis K06 einschließlich der genehmigten DB7-Migration sind lokal umgesetzt und gezielt geprüft. [Nachweismatrix](docs/0.4.4/B012.md). Nach beiden Sicherungsbestätigungen wurde b012 direkt veröffentlicht. TEST bleibt auf b009. Die praktische Gerätekontrolle steht aus.

## 0.4.4-b011

Der in PROD veröffentlichte Build enthält die JSON- und Editoränderungen sowie B011-09 mit genehmigter DB6-Sperre gegen Altclients. [Altclient-Befund und technische Entscheidung](docs/0.4.4/B011.md#altclient-befund-b011-09). PROD führt b011, TEST b009. Die native Prüfung von Migration und Mahlzeitenfoto steht aus.

Der Auftraggeber hat b009 in TEST vorbehaltlich der Korrektur der Vor-Schaltfläche abgenommen. [b010 ist gezielt geprüft und in PROD veröffentlicht](TESTPLAN.md#nt044-b010-prod). Die native iPhone-Prüfung der korrigierten Schaltfläche steht aus.

0.4.4-b007 und b008 sind interne, separat gesicherte Entwicklungsschritte. [b009](docs/0.4.4/B007-B009.md) integriert die kompakte Bedienung, KI-Funktionen und AP-11. [Lokale Prüfung](TESTPLAN.md#nt044-b009) abgeschlossen. Nach bestätigter Sicherung auf develop/0.4.4 integriert und [einmal in TEST veröffentlicht](TESTPLAN.md#nt044-b009-test). Nächster Schritt ist die praktische Abnahme des TEST-Kandidaten. PROD bleibt b006.

### Historische Meilensteine

0.4.4-b006 ergänzt die [KI-Mahlzeitenschätzung](PFLICHTENHEFT.md#nt044-b006) und G4. Der geprüfte Stand ist [in PROD veröffentlicht](TESTPLAN.md#nt044-b006-prod) und weiter in TEST verfügbar. Die praktische Prüfung erfolgt in PROD.

Für 0.4.4-b005 sind B005-01 bis B005-05 umgesetzt, [gezielt geprüft](TESTPLAN.md#nt044-b005) und [in TEST veröffentlicht](TESTPLAN.md#nt044-b005-test). Die gesonderte PROD-Freigabe steht aus.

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
| 0.4.2 | Individuelle Nährwertziele und Bedienungsoptimierungen | NZ-001 bis NZ-016 in b001 umgesetzt und abgenommen (16/16). b002 mit zwei akzeptierten Abweichungen und b003 mit 44/44 Prüfpunkten in TEST abgenommen. [b004 nach praktischer Sichtung abgenommen](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b004). Für b005 sind 11/11 praktische Prüfpunkte bestätigt. b006 wurde am 18.12.2026 nach 8/8 praktischen Prüfpunkten vollständig fachlich abgenommen. Die PROD-Freigabe wurde zunächst zurückgehalten; am 18.12.2026 anschließend produktiv veröffentlicht (siehe PROJEKTSTATUS.md). [Abnahme b006](TESTPLAN.md#praktische-prüfung-und-formale-abnahme-042-b006) [Prüfbilanz b001](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b001) · [Prüfbilanz b002](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b002) · [Prüfbilanz b003](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b003) · [Weitere Reihenfolge](#entwicklungsreihenfolge-042) |
| 0.4.3 | Bedienungskomfort, Gerichtszubereitung, Küchengefäße, Gerichte- und Rezeptmanager (erste Ausbaustufe), Datenintegration | 208 Anforderungen und Gesamtplanung am 19.12.2026 genehmigt; T0 und T1a abgenommen. G1 und G2 genehmigt. b001 technisch abgenommen und in TEST. b002–b007 lokal integriert und gezielt geprüft. b008 mit lokaler Exportkorrektur. G3 genehmigt. PL-B007-01 in b009 lokal abgesichert und gezielt geprüft. Technische Abnahme b009 im nachgewiesenen Umfang erteilt. b011 produktiv. b012 veröffentlicht und vom Auftraggeber praktisch abgenommen. [Nachtrag](TESTPLAN.md#nt044) |
| 0.4.4 | AP-06 bis AP-09 · Produkte, Sicherung und KI, Berichte, Handbuch | b001 bis b003 intern, b004 am 20.12.2026 einmalig [in TEST veröffentlicht](TESTPLAN.md#nt044-test). Praktische Gesamtabnahme und PROD gesondert. |
| Offen | KI-Mahlzeitenerfassung | Die frühere Planung für 0.4.4 ist verschoben. Keine Umsetzung im aktuellen Umfang. |
| 0.4.5 | Gesamtabnahme Ernährungstagebuch | Nach den vorangehenden Schritten. |
| 0.5.x | Weiterführende Rezeptfunktionen | Erste Ausbaustufe nach 0.4.3 vorgezogen; verbleibende Funktionen einschließlich KI-Rezeptimport, Skalierung, Verschachtelung und Mahlzeitenvorlagen bleiben vorgesehen. Konkrete Zuordnung später. |
| 0.6.x | Statistik und Auswertung | Berichte gemäß AP-08 auf 0.4.4 vorgezogen. Weitere Auswertungen bleiben späterer Planung vorbehalten. |
| 0.7.x bis 0.9.x | Optimierung und Stabilisierung | Nach Bedarf. |
| 1.0 | Erste vollständige Anwendung | Abschließende Abnahme. |

**Modulfolge 0.4.3.** T1 ist mit b001 und den gemeinsamen Schutzregeln der Folgemodule umgesetzt. T2 Tagebuch und Darstellung (b002), T3 Gefäße (b003), T4a Entwürfe (b004), T4b Buchungen (b005), T5 Rezeptverwaltung (b006) und T6 Integration (b007) liegen lokal vor. Die Bewertung zur [Nachweismatrix](docs/0.4.3/NACHWEISMATRIX.md) führte zur [gezielten Prüfung](TESTPLAN.md#abschlusspruefung-b008). Der G3-Nachweis und die bedingt genehmigte lokale Übernahme als b009 sind abgeschlossen. Externe Sicherung bestätigt. Die Git-Integration auf develop/0.4.3 ist genehmigt. Keine Freigabe zur Folgeentwicklung.

0.3.5.3 war auf das Zusammenspiel bereits abgenommener Funktionen begrenzt.

0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7).

Extern erfasste Nährwertbilder sollen auswählbar, vergrößert darstellbar und offline verfügbar sein.

Die historische „Gesamtabnahme 0.3.5.0“ im Changelog gehört zum damaligen Programmstand 0.3.4.11. Barcode-Erfassung bleibt gemäß Pflichtenheft für v1 ausgegrenzt.


## Entwicklungsreihenfolge 0.4.2

Der Anwender hat folgende Reihenfolge genehmigt. Die [Erweiterungen und ihre Freigabegrenzen](PFLICHTENHEFT.md#geplante-erweiterungen-nach-042-b001) sind im Pflichtenheft erfasst.

1. **0.4.2-b001** – Dokumentarischer Abschluss nach erfolgreicher iPhone-Abnahme am 16.12.2026 (58/58).
2. **0.4.2-b002** – E-022 bis E-025 einschließlich beider Lebensmittellöschwege (E-025-A01) in TEST bereitgestellt. Am 16.12.2026 schloss der Anwender die iPhone-Abnahme mit 47/49 bestandenen Prüfpunkten und zwei akzeptierten Abweichungen ab. Die untere Hauptnavigation bleibt fixiert und die Bedienung über „Zurück“ und „Vor“ ist akzeptiert. F-020 bleibt unter Beobachtung. **Der Zwischenbuild 0.4.2-b002.1 entfällt auf ausdrückliche Anwenderentscheidung.**
3. **0.4.2-b003** – Aufträge 1.0 und 1.1 umgesetzt und [technisch abgenommen](TESTPLAN.md#lokale-prüfungen-042-b003) (38/38 Anforderungen, 7/7 Prüfbereiche). TEST-Bereitstellung mit 3/3 Prüfbereichen und iPhone-Abnahme am 16.12.2026 mit 44/44 Prüfpunkten in fünf Bereichen abgeschlossen.
   - **E-026 einschließlich E-026-A01** trennt die zentralen Toleranzen von den absoluten Profilvorgaben. Neue Tage erhalten unabhängig vom Profil eine eigene Kopie. Werkseinstellung ist Body Recomposition. Die [Matrix Version 1](PFLICHTENHEFT.md#042-b003) gilt für Energie und die drei Hauptmakronährstoffe.
   - **E-027** entfernt ausschließlich den zusätzlichen Designschalter in der Kopfzeile. Designwahl und Speicherung unter **Menü → Einstellungen** bleiben erhalten.
4. **0.4.2-b004** – E-026-A02 und E-028 am 17.12.2026 umgesetzt, in TEST bereitgestellt und vom Auftraggeber nach praktischer Sichtung abgenommen. 30/30 Anforderungen erfüllt, [4/4 technische Prüfbereiche](TESTPLAN.md#lokale-prüfungen-042-b004) und [3/3 Bereitstellungsprüfbereiche](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b004) bestanden.
5. **0.4.2-b005** – E-030, E-031 und E-032 einschließlich der genehmigten Präzisierungen und der M01–M12-Migration wurden umgesetzt, technisch geprüft und in TEST bereitgestellt. Der Auftraggeber bestätigte 11/11 praktische Prüfpunkte.
6. **0.4.2-b006** – HEIC/HEIF-Korrektur B01–B08 technisch geprüft und in TEST bereitgestellt. Der Auftraggeber bestätigte 8/8 praktische Prüfpunkte einschließlich der gezielten nativen iPhone-Prüfungen und nahm den Build am 18.12.2026 vollständig ab. [Prüfnachweise](TESTPLAN.md#praktische-prüfung-und-formale-abnahme-042-b006)
7. **0.4.2** – Nach zunächst zurückgehaltener PROD-Freigabe am 18.12.2026 produktiv veröffentlicht, Merge-Commit 0401557d07123a81d688884b6778d1e86d58df78.
8. **Ab 0.4.3** – Die am 19.12.2026 genehmigte Gesamtplanung der AP-01 bis AP-05 und UI umsetzen, lokal bis b007 ausgeführt und um die Korrekturen b008 und b009 ergänzt. Die Freigaben zur Übernahme und Bereitstellung sind getrennt.

### Genehmigte Umsetzungsschritte für 0.4.2-b005

Die Reihenfolge dokumentiert die für b005 genehmigten und durchgeführten Schritte.

1. E-032 – Menüorientierung und Navigationskomfort.
2. E-030 – Separate Bildersicherung.
3. E-031 – Differenzierte Rücksetz- und Löschfunktionen.
4. Gezielte technische Prüfung der Änderungen und unmittelbar betroffenen Schnittstellen.
5. TEST-Bereitstellung und praktische Sichtung durch den Auftraggeber.

## Stand der Erweiterungen nach b003

Für die noch offenen Arbeiten sind keine Veröffentlichungstermine festgelegt.

| Vorhaben | Entscheidungsstand und nächster Klärungsbedarf |
|---|---|
| [E-026-A02 · Individuelle Tageszuordnung des Ernährungs- und Trainingsziels](PFLICHTENHEFT.md#e-026-a02-individuelle-tageszuordnung-des-ernährungs--und-trainingsziels) | In b004 abgenommen. Ausdrückliche Ausnahme für genau ein Datum bei unverändertem automatischem Bestandsschutz. |
| [E-028 · Integrierte Versions- und Änderungshistorie](PFLICHTENHEFT.md#e-028-integrierte-versions--und-änderungshistorie) | In b004 abgenommen. Durchsuchbare Offline-Ansicht aus dem Changelog. |
| [E-029 · Benutzerhandbuch als PDF](PFLICHTENHEFT.md#e-029-benutzerhandbuch-als-pdf) | Verbindlich für die fertige Anwendung. Das deutsche Handbuch ist bei relevanten Änderungen zu pflegen. |
| [E-030 · Separate Bildersicherung mit logischen Dateinamen](PFLICHTENHEFT.md#e-030-separate-bildersicherung-mit-logischen-dateinamen) | In b005 umgesetzt und von der vollständigen fachlichen Abnahme von b006 umfasst. Ergänzung zur vollständigen Sicherung. |
| [E-031 · Differenzierte Rücksetz- und Löschfunktionen](PFLICHTENHEFT.md#e-031-differenzierte-rücksetz--und-löschfunktionen) | In b005 einschließlich der genehmigten Schutzprüfungen umgesetzt und von der vollständigen fachlichen Abnahme von b006 umfasst. |
| [E-032 · Menüorientierung und Navigationskomfort](PFLICHTENHEFT.md#e-032-menüorientierung-und-navigationskomfort) | In b005 umgesetzt und von der vollständigen fachlichen Abnahme von b006 umfasst. Navigationspfad, flache Menüs und Funktionssuche mit bestehendem Navigationsschutz. |

## Vorgeschlagene Optimierungen

Die folgenden Punkte sind zur späteren Entscheidung erfasst. Eine technische Umsetzung ist noch nicht freigegeben.

- **E-002-A01 bis E-002-A03:** [Akzeptierte Einschränkungen](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) bei geöffneter iPhone-Tastatur optional optimieren. Keine Zielversion festgelegt.
- Appinterner Massenimport und persistente Importwarteschlangen sind zurückgestellt. Ihre endgültige Streichung kann nach erfolgreichem Nachweis des externen Arbeitsprozesses entschieden werden.
- F-005 bis F-009 behalten den in [TESTPLAN.md](TESTPLAN.md) dokumentierten Status. Für b006 bleiben F-007 und F-008 offen. F-007 ist lokal in 0.4.3-b001 für AP05-45 korrigiert.

## Genehmigte Reihenfolge für 0.4.2-b005

E-032 → E-030 → E-031. Der Werksreset steht innerhalb von E-031 zuletzt. Die Implementierung wurde freigegeben. Die Ergebnisse und offenen Nachweise für E-031 sind im [aktuellen Teststand](TESTPLAN.md#lokale-fortsetzung-mit-m01-bis-m12) festgehalten.

K-05 führt separat in dieser Reihenfolge

1. Zentrale Speicherverwaltung und Kapazitätsanalyse.
2. Vorgangsbezogene Sicherung und Wiederherstellung.
3. Erweiterte Bildhistorienbereinigung und Dublettenanalyse.
4. Nachträgliche Bildoptimierung.
5. Analyse der tatsächlichen Lebensmittelnutzung.
6. Externe Lebensmittelarchivierung.
7. Archivierung historischer Zeiträume.
8. Optionale archivübergreifende Auswertung.

Ein skalierbares alternatives Vollbackup bleibt Rückfalloption. Das abschließende PDF-Handbuch E-029 bleibt vorgesehen.

Die eigenständige Löschung interner Backups (E-031-36/-37) und eine neue Backupverwaltung sind für b005 zurückgestellt. Schutz interner Sicherungen und separate verlustfreie Sicherung vor einem zulässigen Werksreset bleiben Teil der b005-Nachweispflichten. [P02](docs/0.4.2-b005/PRAEZISIERUNGEN_DOK-002.md#dok-002-p02--eigenständige-löschung-interner-sicherungen)


## Genehmigte Ausbaustufe 0.4.3 (19.12.2026)

*Historischer Freigabestand vor T0. Für die spätere lokale Implementierung gilt der [Projektstatus](PROJEKTSTATUS.md).*

AP-01: 30, UI: 12, AP-02: 28, AP-03: 46, AP-04: 40, AP-05: 52 – insgesamt 208 Anforderungen und 19 Detailentscheidungen. Die unveränderten Originalquellen sind verbindlich; zeitgebundene Statusangaben darin dokumentieren den jeweiligen Genehmigungszeitpunkt. Die nachstehende Freigabe aktualisiert Zielversion und Dokumentationsstatus, nicht den Umsetzungsstatus.

- [NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP02_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP02_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP03_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP03_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP04_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP04_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP05_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP05_Genehmigte_Fachkonzeption.md)
- [NutriTrack_Gesamtplanung_Technische_Vorbereitung_20261219.md](docs/0.4.3/NutriTrack_Gesamtplanung_Technische_Vorbereitung_20261219.md)

> Ich genehmige NutriTrack 0.4.3 als nächste Entwicklungsstufe, die vorgeschlagene Gesamtplanung, die Integration der genehmigten Fachkonzeptionen in die verbindliche Git-Projektdokumentation auf einem separaten Branch sowie die anschließende lesende technische Machbarkeitsprüfung. Keine Programmänderungen und keine Veränderungen an PROD oder TEST.

Die Gesamtplanung ist genehmigt. Die ursprüngliche vollständige Rezeptplanung und die übrigen noch offenen Vorhaben bleiben erhalten. Die technische Analyse ist ausschließlich lesend; keine Implementierung, Versionsänderung, Migration, Testbereitstellung oder PROD-Veröffentlichung freigegeben. Jeweilige technische Architektur und erforderliche Migrationen separat bewerten und freigeben.

Reihenfolge T0 lesende Prüfung, T1 Datenfundament, T2 Tagebuch/UI, T3 Gefäße, T4 Zubereitung, T5 Manager, T6 Integration. Build-Aufteilung nach T0; keine feste Anzahl von Builds. Integrität und Sicherung ab jedem datenverändernden Build gewährleisten.

### Historischer Planungsstand nach der PROD-Bereitstellung von b006

7. **0.4.2** – Nach der fachlichen Abnahme wurde b006 am 18.12.2026 gesondert freigegeben und in PROD bereitgestellt. Ausstehend sind die native PROD-Funktionsprüfung und die Freigabe der abschließenden Release-Dokumentation.
8. **Ab 0.4.3** – Der Auftraggeber hat Variante B gewählt. Die Projektleitung legt die Spezifikation nach Abschluss des PROD-Releases separat vor.
