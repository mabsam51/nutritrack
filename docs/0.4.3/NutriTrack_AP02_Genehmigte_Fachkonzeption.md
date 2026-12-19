# NutriTrack – genehmigte Fachkonzeption AP-02: Separate Küchengefäßverwaltung
Stand: 19.12.2026
Status: Fachlich genehmigt. Eigenständiges Originalquellen-/Übergabedokument mit genehmigtem Anforderungskatalog und Originalwortlaut der Detailentscheidungen. Noch nicht in das führende Git-Repository übernommen; keine Implementierungs-, Git- oder Bereitstellungsfreigabe.

## Genehmigungswortlaut
> Ich genehmige die vollständige Fachkonzeption AP-02 einschließlich aller 28 Anforderungen und folgender Detailentscheidungen:
> K01 – Gefäßfoto: Optionales Gefäßfoto mit Thumbnail und Bildvorschau ermöglichen.
> K02 – Standardauswahl bei neuen Gerichten: Kein Gefäß vorauswählen; bewusste Auswahl erforderlich.
> K03 – Wiederverwendung gespeicherter Gerichte: Das ursprünglich hinterlegte Gefäß vorauswählen, sofern noch vorhanden; jederzeit änderbar.
> Bereite die verbindliche Dokumentation vor und fahre mit AP-03 fort.

## Kontext
Erste Ausbaustufe des Gerichte- und Rezeptmanagers, auf Basis der veröffentlichten Version 0.4.2-b006. AP-01 und UI-01 bis UI-12 sind bereits genehmigt und separat gesichert. Die genaue Zielversion und Änderung der verbindlichen Entwicklungsreihenfolge sind noch nicht genehmigt. Vorhandene historische Daten, Schutzmechanismen, Backup/Restore und PS-01 bis PS-15 bleiben verbindlich.

## Anforderungskatalog AP-02 (Originalkennungen)
| ID | Fachliche Anforderung |
|---|---|
| AP02-01 | Eigenständige Küchengefäßverwaltung bereitstellen. |
| AP02-02 | Zugang über Menü → Verwaltung → Küchengefäße. |
| AP02-03 | Beliebig viele Gefäße im Rahmen der verfügbaren Speicherkapazität anlegen können. |
| AP02-04 | Bezeichnung als Pflichtangabe erfassen. |
| AP02-05 | Leergewicht in Gramm als Pflichtangabe erfassen. |
| AP02-06 | Ausschließlich gültige, positive und endliche Leergewichte zulassen. |
| AP02-07 | Dezimalkomma und Dezimalpunkt unterstützen. |
| AP02-08 | Gefäßart optional erfassen. |
| AP02-09 | Töpfe, Pfannen, Schüsseln, Auflaufformen und sonstige geeignete Gefäße unterstützen. |
| AP02-10 | Keine gesonderte Tellerverwaltung vorsehen. |
| AP02-11 | Küchengefäße suchen und alphabetisch sortieren können. |
| AP02-12 | Favoriten kennzeichnen und bevorzugt anzeigen können. |
| AP02-13 | Optionale Notizen hinterlegen können. |
| AP02-14 | Gespeicherte Gefäße bearbeiten können. |
| AP02-15 | Gefäße unter Beachtung der bestehenden Löschschutzmechanismen löschen können. |
| AP02-16 | Gefäße über eine stabile interne Kennung identifizieren. |
| AP02-17 | Gefäße in der Zubereitung über ein Dropdown auswählen. |
| AP02-18 | Bezeichnung und Leergewicht im Dropdown anzeigen. |
| AP02-19 | Favoriten im Dropdown zuerst anzeigen. |
| AP02-20 | Direkte Nettogewichtseingabe ohne Gefäß ermöglichen. |
| AP02-21 | Bei Gefäßauswahl das Leergewicht automatisch abziehen. |
| AP02-22 | Ungültige Nettogewichte erkennen und eine Übernahme verhindern. |
| AP02-23 | Das verwendete Gefäßgewicht unabhängig von späteren Stammdatenänderungen in der Zubereitung speichern. |
| AP02-24 | Historische Zubereitungen und Tagebucheinträge bei Änderungen und Löschungen schützen. |
| AP02-25 | Küchengefäße in die zentrale Datensicherung und Wiederherstellung integrieren. |
| AP02-26 | Bestehende Navigations- und Entwurfsschutzmechanismen berücksichtigen. |
| AP02-27 | Beide Designs und Darstellungsdichten unterstützen. |
| AP02-28 | Sämtliche Funktionen offline bereitstellen. |

## Genehmigte Detailentscheidungen (Originalkennungen)
| ID | Festlegung |
|---|---|
| K01 | Optionales Gefäßfoto mit Thumbnail und Bildvorschau ermöglichen. |
| K02 | Kein Gefäß vorauswählen; bewusste Auswahl erforderlich. |
| K03 | Das ursprünglich hinterlegte Gefäß vorauswählen, sofern noch vorhanden; jederzeit änderbar. |

K01 bis K03 gelten in diesem Dokumentkontext AP-02 (keine Änderung der historischen K-01 bis K-12 anderer NutriTrack-Vorhaben). K01 ersetzt den ursprünglichen Empfehlungsvorschlag, zunächst keine Gefäßfotos vorzusehen. Detaillierte technische Bild- und Backup-Integration werden im Rahmen AP-05 konkretisiert, bestehende Bildphilosophie bleibt Referenz.

## Genehmigter Bedienungs- und Schutzkontext
- Küchengefäße unabhängig vom Gerichte-/Rezeptmanager und Ernährungstagebuch verwalten. Pflichtangaben: eindeutige Bezeichnung, Leergewicht in Gramm; optional Gefäßart, Notizen, Favorit und gemäß K01 Foto. Keine Pflichtangaben für Hersteller, Fassungsvermögen oder Material. Kompakte Gestaltung entsprechend AP-01/UI.
- Gefäßarten Topf, Pfanne, Schüssel, Auflaufform, Sonstiges; keine gesonderte Tellerverwaltung. Kombinationen (z.B. Topf mit und ohne Deckel) als getrennte Gefäße erfassbar.
- Dropdown: Name und Leergewicht, Favoriten zuerst, alphabetische Sortierung, Auswahl ohne Gefäß/Nettogewicht. Neue Gerichte keine Vorauswahl (K02); gespeicherte Gerichte ursprünglich hinterlegtes Gefäß vorauswählen, sofern vorhanden (K03). Alternative Berechnung nach Portionen bleibt verfügbar.
- Gesamtgewicht mit Gefäß minus Leergewicht = fertiges Nettogewicht. Eigener Verzehr als Nettogewicht. Positive, endliche und plausible Mengen; keine Buchung bei ungültigem Nettogewicht.
- Jede gespeicherte Zubereitung enthält eine eigenständige Kopie des verwendeten Gefäßgewichts. Nachträgliche Bearbeitung/Löschung eines Gefäßes darf historische Zubereitungen und Tagebucheinträge nicht verändern.
- Prüfbeispiel: 2385 g brutto minus 1000 g Leergewicht = 1385 g netto; 385 g Verzehr = rund 27,80 %. Nach Gefäßkorrektur auf 1020 g bleibt die alte Zubereitung unverändert, neue Zubereitung mit 2385 g brutto ergibt 1365 g netto und rund 28,21 % bei 385 g Verzehr.
- Die weitere Speicherarchitektur, Foto-Löschabhängigkeiten, vollständige und separate Bildersicherung sowie gegebenenfalls notwendige Datenbankmigration werden in AP-05 und der technischen Machbarkeitsprüfung präzisiert. Dies ist keine Freigabe zur Schemaänderung.

## Quellen- und Dokumentationsstatus
- Quelle: genehmigte Fachkonzeption AP-02 und Genehmigung in dieser Unterhaltung. 28 Anforderungen plus drei Detailentscheidungen (keine zusätzlichen Anforderungsnummern).
- Bezug: NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md (Library-ID libfile_6e2ed3f95b088191bb75d9a2c7c3c2d6), 42 weitere fachlich genehmigte Anforderungen.
- Führende Projektquellen mabsam51/nutritrack, main, am 19.12.2026 lesend geprüft: AGENTS.md (26c2e2bcec37f04a35ac686058e9264ca9de3f9f), PROJEKTSTATUS.md (de8860ec46cedaaec5ac1c7d3868bbdf6fd2dbd9), ROADMAP.md (838d1ea8e8e1d307fd3b2c96886f0da39211abd0), PFLICHTENHEFT.md (8b031952ae69c486b178301ca08b04a3a26739b5), TESTPLAN.md (e3ec340002f087d2c190bdbae52a3080c92210cc).
- PROD auf 0.4.2-b006 laut bereits verifiziertem Workflow 50267690193; der Projektstatus im Repository ist diesbezüglich noch nachzuführen. Originaldokument unverändert in Git übernehmen und im Pflichtenheft referenzieren; PROJEKTSTATUS.md aktualisieren; Roadmap nach ausdrücklicher Entscheidung nachführen. Git-Aktionen gesondert genehmigungspflichtig.
- Nächste Fachkonzeption AP-03, danach AP-04 und AP-05. Bestehende langfristige Rezeptplanung erhalten.
