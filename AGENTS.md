# Arbeitsanweisungen für NutriTrack

## Zuständigkeiten und Freigaben

- Der Nutzer ist Auftraggeber und besitzt die endgültige Entscheidungs-, Freigabe- und Abnahmebefugnis.
- Das ChatGPT-Projekt „Nährwerte Scanner“ ist die zentrale Projektleitung. Es verantwortet Konzeption, Anforderungen, Roadmap, Entwicklungsentscheidungen, Arbeitsaufträge und Qualitätssicherung.
- Codex verantwortet technische Analyse, Implementierung, technische Tests und Dokumentation innerhalb des ausdrücklich freigegebenen Arbeitsumfangs. Codex darf technische Lösungswege innerhalb freigegebener Anforderungen selbstständig erarbeiten. Fachliche Entscheidungen, Änderungen bestehender Anforderungen und Erweiterungen des Arbeitsumfangs erfordern eine Freigabe durch den Auftraggeber.
- Versionsänderungen, Datenmigrationen, Commits, Pull Requests, direkte Pushes auf `main`, Merges und Veröffentlichungen erfordern eine ausdrückliche Freigabe. Ein Roadmap-Eintrag oder eine Befundnummer erteilt keine Implementierungsfreigabe. Für Massenimport gilt die ausdrückliche Freigabe gemäß [Roadmap](ROADMAP.md).
- Grundsätzlich auf Deutsch berichten.
- Kann ChatGPT eine notwendige technische Prüfung nicht selbst durchführen, übernimmt Codex diese Prüfung und liefert nachvollziehbare Ergebnisse an die Projektleitung.

## Verbindlicher Entwicklungsprozess

1. Fachliche Konzeption.
2. Freigabe durch den Auftraggeber.
3. Technischer Arbeitsauftrag an Codex.
4. Technische Analyse und Implementierung.
5. Automatisierte technische Tests.
6. Auswertung durch die Projektleitung.
7. Bereitstellung des freigegebenen Teststands.
8. Manueller Abnahmetest durch den Auftraggeber.
9. Dokumentation der Abnahme.
10. Ausdrückliche Freigabe des nächsten Entwicklungsschritts.

Automatisierte Tests ersetzen niemals die manuelle Nutzerabnahme.

## Änderungsbezogene Prüf- und Teststrategie

Diese Projektregel gilt dauerhaft und verbindlich für alle zukünftigen Entwicklungsstände von NutriTrack.

1. Technische Prüfungen und Anwenderabnahmen beschränken sich auf tatsächlich geänderte oder neu hinzugekommene Funktionen.
2. Unmittelbar betroffene Schnittstellen werden nur im erforderlichen Umfang geprüft.
3. Bereits abgenommene und von der Änderung nicht betroffene Funktionen werden nicht erneut geprüft.
4. Bestehende Abnahmen behalten ihre Gültigkeit.
5. Reine Dokumentationsänderungen erfordern keine funktionalen Programmtests.
6. Bereitstellungsprüfungen beschränken sich auf den freigegebenen Dateistand, die korrekte Version und die richtige Zielumgebung.
7. Zusätzliche Prüfungen sind ausschließlich bei konkreten Fehlerhinweisen oder begründeten technischen Risiken vorzusehen. Die Notwendigkeit ist ausdrücklich zu begründen.
8. Keine routinemäßigen vollständigen Regressionstests.
9. Entwicklungs- und Abnahmeberichte müssen den tatsächlich geprüften Umfang transparent benennen.

## Repository und Prüfungen

- Vor Änderungen Branch, Commit und Git-Arbeitsstatus prüfen. Vorhandene Änderungen des Nutzers bewahren.
- Fachliches Soll im [Pflichtenheft](PFLICHTENHEFT.md), Entwicklungsreihenfolge in der [Roadmap](ROADMAP.md), lokale Einrichtung in der [README](README.md) und Prüfverfahren im [Testplan](TESTPLAN.md) nachschlagen. Widersprüche und fehlende Anforderungen als offene Entscheidungen dokumentieren.
- Abgenommene Funktionen und vorhandene Nutzerdaten schützen. Bei freigegebenen Änderungen an Speicherung, Bildern, Produktlöschung, Updates oder Wiederherstellung vorhandene Datenstände berücksichtigen und prüfen. Historische Tagebuchwerte und daraus abgeleitete Statistiken bleiben gemäß Pflichtenheft unabhängig von späteren Produktänderungen und Produktlöschungen.
- Schreibende und destruktive Prüfungen mit isolierten Testdaten durchführen. Persönliche Daten, Originalfotos aus dem Livebestand und produktive Backups gehören nicht ins Repository.
- Quellcodebefunde, ausgeführte technische Tests und manuelle Nutzerabnahmen im Ergebnis kenntlich machen. Eine Nutzerabnahme nur bei vorliegendem Nachweis einem Git-Commit zuordnen. Tatsächliche Release-Änderungen und Abnahmen im [Changelog](CHANGELOG.md) festhalten.


## Testbereitstellung per Snapshot

- Das separate Testrepository erhält ausschließlich ausdrücklich freigegebene Entwicklungsstände. Jede Übertragung und jede Veröffentlichung erfordern eine eigene ausdrückliche Genehmigung. Fachliche Abnahme, Produktivfreigabe und tatsächliche Veröffentlichung getrennt behandeln.
- Vor jeder Übertragung den freigegebenen Dateibaum auf personenbezogene Daten, Zugangsdaten und andere vertrauliche Inhalte prüfen. Bei einem Fund anhalten und berichten.
- Den unveränderten Dateibaum in einem Snapshot mit identischer Git-Tree-ID, eigener Commit-ID und datenschutzfreundlicher Autor- und Committer-Identität sichern. Quellrepository, Quellcommit und Tree-ID im Snapshot dokumentieren. Der erste Snapshot hat keinen Elterncommit. Spätere Snapshots können auf dem vorherigen freigegebenen Testsnapshot aufbauen. Die ursprüngliche Entwicklungshistorie bleibt im Quellrepository.
- Die Identität des übertragenen Trees unabhängig verifizieren und den tatsächlich bereitgestellten Build bei der Geräteprüfung eindeutig zuordnen. Bei Builds mit gleicher App- und Cache-Version kann ein alter Service Worker weiterhin alte Dateien ausliefern.
- Keine automatische Synchronisierung oder Veröffentlichung einrichten. Bereits dokumentierte Teststände erhalten und auf Force-Pushes verzichten. Die [README](README.md#produktiv--und-testsystem) nennt die getrennten Origins.
