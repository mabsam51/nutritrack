# Abgleich und offene Punkte

Die ursprünglichen Positionen und vollständigen Quellen einschließlich unnummerierter Festlegungen werden aus QS-001 referenziert. WH-001 rekonstruiert den Dokumentationsbestand. Die historisch berichteten Zuordnungszahlen sind Vergleichswerte.

Die Strukturprüfung umfasst 101 Anforderungen, 1.158 Detailfestlegungen, 289 Zusatzszenarien und 32 technische Prüfbereiche. Die fachliche Einzelzuordnung sämtlicher Detail- und Szenariobeziehungen bleibt offen. Der derzeitige Bestand eignet sich deshalb noch nicht als freigegebene DOK-003-Referenz.

Archivierung, alternative Vollsicherung, neue interne Backupverwaltung und E-029 bleiben entsprechend ihren genehmigten Grenzen und späteren Aufträgen geführt. Die bestehenden App-Prompts bleiben unverändert. Eine spätere Anpassung der wirksamen Prompt- und Datenspezifikationsdateien erfordert einen eigenen Auftrag.

## Verbindliche Präzisierungen

Der genehmigte Wortlaut steht in [P01–P06](PRAEZISIERUNGEN_DOK-002.md) und hat für die dort geregelten Punkte Vorrang. Die Matrix übernimmt die im akzeptierten Nachtragsbericht benannten Einzelbezüge. Bei P01 ist K10-T31 Kontext für den Zählererhalt. E030-T03 prüft die tatsächliche Dateinamenskonvention.

E-031-36 und E-031-37 bleiben überliefert. Die eigenständige Löschung interner Sicherungen ist nach P02 zurückgestellt. P03 regelt die atomare Behandlung aller Stores beim Reset. P04 und P05 präzisieren die verbindlichen Sicherheitsstufen. P06 trennt die aktuell wirksame Profilreferenz, die Standardmarkierung und unabhängige historische Tageswerte.

## Nachgezogene Beziehungen in WH-001-F

Die Ergänzung dokumentiert konkrete Prüfbezüge für Bildexport, interne Sicherungen, Einstellungen und Prompts, Versionszähler, Tagebuch- und Profilvorgänge sowie Reset- und Schreibschutz. K-01 bezeichnet Dokumentationspflichten. K-05 und der künftige Archivierungsabschnitt von K-10 bleiben als spätere Aufgaben oder Abgrenzung geführt. Die Schutz- und Sperrszenarien in K-07 belegen keine Freigabe zur eigenständigen Löschung interner Sicherungen. P02 stellt diese Funktionen weiterhin zurück.

Der Einzelabgleich der übrigen Detail- und Szenariobeziehungen bleibt offen. Der Stand ist daher keine freigegebene Prüfgrundlage für DOK-003.

## Fortgesetzter Quellenabgleich

| Schnittstelle | Verbindliche Auslegung und Prüfbezug |
|---|---|
| K-02/K-03/K-04 und P01 | Fehlende Metadaten allein machen intakte Bildbytes nicht beschädigt. Ersatzbezeichnungen, tatsächliches Erfassungsdatum, Versionsschreibweise und Kollisionsregeln betreffen den separaten Export. E030-T03 prüft Pfade und Namen. K10-T31 prüft ergänzend den Zählererhalt. |
| K-04/K-06/K-07 und P02 | Bildexport ersetzt kein validiertes Vollbackup. Format 1 exportiert zwölf Stores. Bei nicht leerem internem Backup-Store ist vor Werksreset eine separate verlustfreie Sicherung erforderlich. K07-T07–T14 betreffen Zusatzsicherung, Sperren und Reset. |
| K-10 C3 und K-12 C3 | K-10 C3 beschreibt fachliche Versionszähler bei exakter Vollwiederherstellung und Zusammenführung beim Archiv-/Datenimport. K-12 C3 beschreibt den Schreibschutz über eine dauerhafte Datenbankgeneration. Eine alte Generation darf bei Restore nicht unkontrolliert reaktiviert werden. K10-T26–T30 und K12-T85–T87 prüfen unterschiedliche Aspekte dieses Übergangs. |
| K-11/K-12 und P03 | Höchste zutreffende Sicherheitsstufe und technische Schutzsperre. Werksreset erfasst 13 Stores atomar. Neue notwendige Grunddaten und Generation werden in derselben Transaktion gespeichert. K07-T12 ist in diesem Sinn auszulegen. K12-T72–T76 prüfen Rollback an unterschiedlichen Stellen. |
| K-08/K-09/K-11 und P04 | Isolierte aktive Matrixentfernung mit zwingender gültiger Standardzielwahl bleibt nach P04 Stufe 2. Vollständige fachliche Gruppe erfordert Stufe 3, alle Benutzereinstellungen Stufe 4 mit ZURÜCKSETZEN. Werksreset Stufe 5 mit WERKSRESET. Einzelne individuelle Prompt-Rücksetzung nach K-11.21 bleibt Stufe 2. |
| K-11 und P05/P06 | Bei gleichem Anfangs- und Enddatum gilt Stufe 2, soweit keine höhere Regel greift. Bei mehrtägiger Auswahl mindestens Stufe 3, bei vollständiger Bereichslöschung Stufe 4. Wirksame Profilzuordnung, Standardkennzeichnung und gespeicherter Tageswert sind getrennt zu prüfen. Ersatzwahl oder zulässige Aufhebung erfolgen ausdrücklich und atomar. |
| K-05 und Dokumentationsgrenze | Acht spätere Entwicklungen gemäß Roadmap. Skalierbares Vollbackup bleibt Rückfalloption. Technische Nachweispflichten zur lokalen Speicherkapazität, Safari/PWA, Generation und älteren oder verzögerten Schreibenden bleiben offen. |

Dieser Abgleich dokumentiert Schnittstellen aus den Volltexten und der Konsolidierung nach K-12. Er bestätigt keine vollständige Einzelprüfung aller unnummerierten Vorgaben und löst keine Implementierungsfreigabe aus.

## Genehmigte risikoorientierte Abnahmekriterien

Der [Genehmigungsnachweis](../../PROJEKTSTATUS.md#ausdrückliche-genehmigung-der-ergänzenden-regeln-und-kriterien) lässt fehlende direkte Einzelbezüge nur dort für die weitere Planung offen, wo sie keinen Sicherheitsnachweis beeinträchtigen. Der [verbindliche Sollabgleich zu den Sicherheitsprüfungen](TECHNISCHE_SCHUTZANFORDERUNGEN.md#verbindliche-sollbezüge-für-die-sicherheitsprüfung) führt die anwendbaren Verifikationsbezüge zusätzlich zur Matrix. Historische Prüf- und Freigabeaussagen behalten ihren jeweiligen Kontext.

- K-01 behandelt Dokumentations-, Nachvollziehbarkeits- und Freigabevorgaben. Der Nachweis erfolgt durch Quellen-, Matrix- und Statusprüfung. Ein zusätzlicher Anwendungstest für diese Regeln ist nicht erforderlich.
- Die aufgeschobenen K-05-Funktionen und K-10.73–.91 erhalten erst im jeweiligen Entwicklungsauftrag vollständige Funktionsbezüge. Die drei bereits vorgesehenen Simulationen K10-T40–T42 bleiben als geplante Evidenz für Zähler- und Konfliktverhalten erhalten. Der Bestandsschutz bei vorhandenen Importen und Wiederherstellungen bleibt im Sicherheitsabgleich.
- Zusätzliche Querverweise für reine Darstellung und Komfort, etwa E-032 Menüpfade und mobile Anordnung, bleiben bis zur jeweiligen Entwicklung offen. Der Funktionsumfang und die Originalprüfgruppen E032-T01–T08 bleiben gültig. Navigationsschutz und die Sperre destruktiver Suchaktionen gehören weiterhin zum unmittelbar betroffenen Prüfumfang.
- Zurückgestellte Promptverwaltung, Gerätesynchronisation, Cloud-Datenbank und Neuentwicklung der Rezeptverwaltung begründen keinen aktuellen Funktionsprüfauftrag. Bestandsschutz und Kompatibilität der bestehenden Prozesse bleiben zu prüfen.

Die 217 Detailzeilen ohne direktes Prüfgruppenfeld sind ein Strukturwert des Fortsetzungsstands. Er belegt weder 217 Sicherheitslücken noch deren pauschale Unbedenklichkeit. Für sicherheitsrelevante Zeilen ist der anwendbare Sollbezug im Sicherheitsabgleich und im Originalkontext maßgeblich.
