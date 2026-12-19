# NutriTrack – AP-05: Datenintegrität und Integration

**Status:** Fachkonzeption genehmigt – keine Implementierungsfreigabe  
**Genehmigung:** Mario Beermann, 19.12.2026  
**Ausgangsstand:** PROD 0.4.2-b006; AP-01 bis AP-04 einschließlich UI-01 bis UI-12 genehmigt.

## Verbindliche Anforderungen

| ID | Anforderung |
|---|---|
| AP05-01 | Bestehende Nutzerdaten vollständig und verlustfrei erhalten. |
| AP05-02 | Rezeptvorlage, tatsächliche Zubereitung und persönlichen Verzehr logisch trennen. |
| AP05-03 | Datensätze über stabile, eindeutige Kennungen referenzieren. |
| AP05-04 | Vorhandene Datenstrukturen und Object Stores nach Möglichkeit wiederverwenden. |
| AP05-05 | Küchengefäße, Rezeptkategorien und Entwürfe dauerhaft speichern. |
| AP05-06 | Erweiterbarkeit für spätere Rezeptfunktionen sicherstellen. |
| AP05-07 | Historische Tagebucheinträge unabhängig von aktuellen Stammdaten halten. |
| AP05-08 | Historische Zielwerte und Toleranzbewertungen unverändert erhalten. |
| AP05-09 | Unbeabsichtigte Änderungen bestehender Statistiken verhindern. |
| AP05-10 | Bestehende persönliche Einstellungen einschließlich der neuen Darstellungsdichte erhalten. |
| AP05-11 | Die verwendete Produktnährwertversion eindeutig nachvollziehbar halten. |
| AP05-12 | Die Berechnungsgrundlage einer gespeicherten Rezeptvorlage erhalten. |
| AP05-13 | Änderungen der Rezeptgrundlagen durch neue Versionen oder gleichwertige unveränderliche Zustände nachvollziehbar machen. |
| AP05-14 | Neue Produktnährwertversionen gemäß R03 bewusst übernehmen lassen. |
| AP05-15 | Tatsächlich verwendete Zutaten, Mengen, Einheiten und Umrechnungsgrundlagen in Zubereitungen sichern. |
| AP05-16 | Verwendetes Gefäßleergewicht und tatsächliche Gesamtmenge unabhängig von späteren Stammdatenänderungen erhalten. |
| AP05-17 | Verzehrkorrekturen anhand der ursprünglich gespeicherten Berechnungsgrundlage ausführen. |
| AP05-18 | Fehlende Nährwerte von ausdrücklich vorhandenen Nullwerten unterscheiden. |
| AP05-19 | Zusammenhängende Speichervorgänge transaktional ausführen. |
| AP05-20 | Teilweise gespeicherte Rezept-, Zubereitungs- oder Tagebuchdatensätze bei Fehlern verhindern. |
| AP05-21 | Entwürfe nach fehlgeschlagenen Speichervorgängen erhalten. |
| AP05-22 | Doppelbuchungen und doppelte Rezeptanlage bei wiederholter Betätigung einer Speicheraktion verhindern. |
| AP05-23 | Mehrere parallele Entwürfe voneinander unabhängig verwalten. |
| AP05-24 | Veraltete Schreibvorgänge und konkurrierende Datenänderungen gemäß bestehenden Sicherheitsregeln behandeln. |
| AP05-25 | Bestehende Schutzmechanismen für alte App-Instanzen und Datenbankgenerationen erhalten. |
| AP05-26 | Kopierte Tagebucheinträge als eigenständige historische Datensätze behandeln. |
| AP05-27 | Aktive Rezept- und Entwurfsabhängigkeiten vor Produktlöschungen prüfen. |
| AP05-28 | Bei gesperrten Löschungen die betroffenen Abhängigkeiten verständlich anzeigen. |
| AP05-29 | Rezeptarchivierung, Wiederherstellung und Löschung ohne unbeabsichtigte historische Änderungen ermöglichen. |
| AP05-30 | Gefäßänderungen und Gefäßlöschungen ohne rückwirkende Änderung verwendeter Leergewichte behandeln. |
| AP05-31 | Fehlende oder archivierte Stammdaten bei erneuter Verwendung transparent behandeln. |
| AP05-32 | Die neuen Datensatzarten in die bestehende zentrale Lösch- und Rücksetzverwaltung integrieren. |
| AP05-33 | Bestehende Sicherheitskopien, Bestätigungen und Sperren bei destruktiven Aktionen erhalten. |
| AP05-34 | Keine unbeabsichtigten kaskadierenden Löschungen oder stillen Datenersetzungen ausführen. |
| AP05-35 | Gerichtsfotos und Küchengefäßfotos in die bestehende Bildverwaltung integrieren. |
| AP05-36 | Bestehende Bildoptimierung, tatsächliche Dateiformate und Benennungskonventionen berücksichtigen. |
| AP05-37 | Bildhistorien und eindeutige Zuordnungen erhalten. |
| AP05-38 | Gemeinsam genutzte sowie historisch benötigte Bilddateien vor unbeabsichtigtem Löschen schützen. |
| AP05-39 | Unnötige physische Bildduplikate vermeiden. |
| AP05-40 | Separate Bildersicherung um die neuen Bildarten erweitern. |
| AP05-41 | Vollständige Sicherung sämtlicher neuer persönlicher Daten ermöglichen. |
| AP05-42 | Offene Entwürfe einschließlich zugehöriger Bilder vollständig sichern und wiederherstellen. |
| AP05-43 | Kompatible ältere Sicherungen verlustfrei einlesen können. |
| AP05-44 | Manifest, Datenstrukturen, Dateiintegrität und fachliche Referenzen vor Wiederherstellung prüfen. |
| AP05-45 | Sicherheitskopien und transaktionale Wiederherstellung entsprechend den bestehenden Regeln gewährleisten. |
| AP05-46 | Datenbank- und Backupformatänderungen nur bei nachgewiesener technischer Notwendigkeit und gesonderter Freigabe vornehmen. |
| AP05-47 | Eine erforderliche Migration kontrolliert und verlustfrei ausführen sowie bei Fehlern einen konsistenten Ausgangszustand erhalten. |
| AP05-48 | Bestehende kompatible externe KI-Importverfahren berücksichtigen und bei erforderlichen Schnittstellenänderungen die Dokumentation nachführen. |
| AP05-49 | Die neuen gerichtsbezogenen Funktionen konsistent in Ernährungstagebuch, Tagesbilanz und vorhandene Auswertungen integrieren. |
| AP05-50 | Offline-Betrieb, Aktualisierungsmechanismen und bestehende Umgebungskennzeichnungen erhalten. |
| AP05-51 | Gezielte technische Prüfungen der neuen und unmittelbar betroffenen Funktionen einschließlich Fehlerfällen durchführen. |
| AP05-52 | Technische Machbarkeit, Integritätsnachweise, offene Risiken und erforderliche Freigaben nachvollziehbar dokumentieren. |

## Genehmigte Detailentscheidungen

- **I01 – Umgang mit benötigten Lebensmitteln:** Löschung sperren, solange aktive Rezept- oder Entwurfsabhängigkeiten bestehen. Archivierung weiterhin ermöglichen.
- **I02 – Archivierte Gerichte:** Nur in der Archivverwaltung anzeigen; vor erneuter Verwendung wiederherstellen.
- **I03 – Offene Gerichtsentwürfe in der Übersicht:** In der zugehörigen Mahlzeit sichtbar kennzeichnen und zusätzlich zentral alle offenen Entwürfe anbieten.
- **I04 – Archivierte Zutaten in bestehenden Rezepten:** Bei erneuter Zubereitung deutlich kennzeichnen; bewusst weiterverwenden oder durch ein anderes Produkt ersetzen.

## Konsequenzen für die technische Vorbereitung

Rezeptvorlagen, Zubereitungen und persönliche Verzehrbuchungen sind getrennte fachliche Zustände. Historische Buchungen bleiben bei geänderten Produktnährwerten, Gefäßen, Rezepten und Zielvorgaben stabil. Verzehrkorrekturen verwenden ihre ursprünglichen Berechnungsgrundlagen. Speichern muss zusammenhängend gelingen oder vollständig fehlschlagen; Entwürfe bleiben bei Fehlern wieder aufnehmbar. Keine stillen Kaskaden, Datenersetzungen oder Neuinterpretationen historischer Daten. Die bestehende Lösch- und Rücksetzverwaltung (E-031), Bildersicherung und Restore-Sicherheit sind einzubeziehen. Rezept- und Gefäßbilder sind in die bestehenden Bildverfahren zu integrieren. Kompatible ältere Backups ohne neue Datensätze dürfen mit leeren neuen Bereichen eingelesen werden, ohne bestehende Inhalte zu verändern. Die tatsächliche Datenbankversion, vorhandene Speicherstrukturen, Backupgrenzen und Migrationsnotwendigkeit werden vor der Implementierung am freigegebenen Quellstand geprüft.

## Genehmigungsnachweis

> Ich genehmige die vollständige Fachkonzeption AP-05 einschließlich aller 52 Anforderungen und folgender Detailentscheidungen:
> I01 – Umgang mit benötigten Lebensmitteln: Löschung sperren, solange aktive Rezept- oder Entwurfsabhängigkeiten bestehen. Archivierung weiterhin ermöglichen.
> I02 – Archivierte Gerichte: Nur in der Archivverwaltung anzeigen; vor erneuter Verwendung wiederherstellen.
> I03 – Offene Gerichtsentwürfe in der Übersicht: In der zugehörigen Mahlzeit sichtbar kennzeichnen und zusätzlich zentral alle offenen Entwürfe anbieten.
> I04 – Archivierte Zutaten in bestehenden Rezepten: Bei erneuter Zubereitung deutlich kennzeichnen; bewusst weiterverwenden oder durch ein anderes Produkt ersetzen.
> Bereite die verbindliche Dokumentation vor und fahre mit der Gesamtplanung und technischen Vorbereitung fort.

## Dokumentations- und Freigabegrenze

52 Anforderungen und vier Detailentscheidungen genehmigt. Keine Freigabe zur Programmänderung, Datenmigration, Veröffentlichung oder Änderung produktiver Daten. Technische Architektur, Zielversion und Umsetzungsetappen werden nach Bestandsprüfung gesondert festgelegt. Die Archivierung in der Projekt-Library ersetzt nicht die noch vorzunehmende Integration in die verbindliche Git-Projektdokumentation.
