# **NutriTrack – Abschluss b004 und Fachkonzeption b005**

Der Abschlussbericht von Codex entspricht dem genehmigten Auftrag. Der freigegebene Dokumentationsstand wurde ohne zusätzliche Änderungen committed und gepusht.

## **1. Abschlussprüfung 0.4.2-b004**

| Prüfgegenstand                 | Codex-Nachweis |
| ------------------------------ | -------------- |
| Genehmigter Fingerprint        | 4/4 identisch  |
| Dokumentationsdateien          | 6/6            |
| Unveränderte Bestandsdateien   | 42/42          |
| Diff-Statistik                 | +96 / −16      |
| Neue Commits                   | Genau 1        |
| Fast-Forward-Push              | Erfolgreich    |
| Öffentliche Versionshistorie   | Unverändert    |
| Buildnummer                    | Unverändert    |
| Zusätzliche Programmänderungen | Keine          |
| Offene technische Befunde      | Keine          |

Der neue verbindliche Entwicklungsstand ist der [Dokumentationscommit ef12ad58](https://github.com/mabsam51/nutritrack/commit/ef12ad58d7f9c948df290bb403ebecd84d5403a6?utm_source=chatgpt.com).

### **Unabhängige Kontrolle durch die Projektleitung**

Ich habe die Repository-Referenzen und den tatsächlichen Änderungsumfang direkt über GitHub überprüft.

| Prüfung                                          | Ergebnis  |
| ------------------------------------------------ | --------- |
| Neuer Entwicklungscommit korrekt                 | Bestanden |
| Genau ein neuer Commit                           | Bestanden |
| Ahead-/Behind-Status 1/0                         | Bestanden |
| Ausschließlich sechs genehmigte Dateien geändert | Bestanden |
| Diff-Statistik +96/−16                           | Bestanden |
| Keine hinzugefügten oder gelöschten Dateien      | Bestanden |
| PROD-main unverändert                            | Bestanden |
| TEST-main unverändert                            | Bestanden |
| PR #13 offen                                     | Bestanden |
| PR #13 Draft                                     | Bestanden |
| PR #13 ungemergt                                 | Bestanden |
| PR-Head und Basis korrekt                        | Bestanden |

**12/12 unabhängige Repository-Prüfungen bestanden.**

Die lokalen Fingerprint-Berechnungen, byteweisen Dateivergleiche und Workflow-Nachweise beruhen weiterhin auf den tatsächlichen Prüfungen von Codex.

# **0.4.2-b004**

Offiziell abgeschlossen

17.12.2026

# **100 %**

Fachkonzeption

Implementierung

Technische Abnahme

TEST-Bereitstellung

Anwenderabnahme

Dokumentarischer Abschluss

Commit und Push

Abschließende Projektleitungsprüfung

TEST

**0.4.2-b004**

PROD

**0.4.1-b005**

# **2. Fachkonzeption E-032 – Menüorientierung und Navigationskomfort**

Wir beginnen jetzt entsprechend der genehmigten Entwicklungsreihenfolge mit der ersten Erweiterung von b005.

Ich möchte die Fachkonzeption so gestalten, dass sie nicht nur unsere aktuelle Menüstruktur verbessert, sondern auch bei den späteren Erweiterungen ohne grundlegenden Umbau funktioniert.

## **2.1 Zusammenspiel der Navigationsmöglichkeiten**

Wir unterscheiden künftig vier Navigationsarten mit jeweils eigener Funktion.

| Navigation      | Aufgabe                                          |
| --------------- | ------------------------------------------------ |
| Zurückpfeil     | Zuvor besuchte Ansicht öffnen                    |
| Vorwärtspfeil   | Im Navigationsverlauf vorwärtsgehen              |
| Navigationspfad | Übergeordnete Menüebene direkt öffnen            |
| Hauptnavigation | Zwischen den fünf Hauptbereichen wechseln        |
| Menüsuche       | Eine bestimmte Funktion direkt finden und öffnen |

Die vorhandene Navigation wird dabei nicht ersetzt.

## **2.2 Navigationspfad (Breadcrumb)**

Der Navigationspfad erscheint unterhalb der vorhandenen Navigationspfeile und oberhalb des eigentlichen Seiteninhalts.

# **NutriTrack**

0.4.2-b005

TEST

MenüSpeicherverwaltung

Daten zurücksetzen

## **Daten zurücksetzen**

TagebuchLebensmittelHistorienZielprofileEinstellungen zurücksetzenWerkseinstellungen

Heute

Produkte

Rezepte

Statistik

Menü

Interaktiver Prototyp: Die Menüeinträge, Navigationspfade sowie Vor- und Zurückpfeile sind bedienbar. Es werden keine echten Daten verändert.

Folgende Verhaltensregeln gelten:

- Alle übergeordneten Ebenen sind anklickbar.
- Die aktuelle Ebene wird hervorgehoben und ist nicht anklickbar.
- Der Pfad zeigt die tatsächliche hierarchische Position, unabhängig vom bisherigen Navigationsverlauf.
- Bei langen Bezeichnungen darf der Pfad umbrechen.
- Keine horizontale Bildschirmverschiebung und keine abgeschnittenen Menübezeichnungen.
- Auf dem Hauptmenü selbst wird kein zusätzlicher Navigationspfad benötigt.
- Ein direkter Sprung über den Navigationspfad wird im normalen Navigationsverlauf berücksichtigt.
- Ungespeicherte Änderungen bleiben durch den vorhandenen Navigationsschutz geschützt.

## **2.3 Zentrale Menüsuche**

Die Suche befindet sich unmittelbar unterhalb der Überschrift des Hauptmenüs.

Sie durchsucht ausschließlich verfügbare Anwendungsfunktionen, nicht die persönlichen Daten des Anwenders.

# **Menü**

Probiere beispielsweise:

BackupLöschenFotosDark ModeMakros

**Nährwertziele**

**Datensicherung**

**Speicherverwaltung**

**Archiv**

**Einstellungen**

Interaktiver Entwurf der Menüsuche einschließlich Synonymen und direktem Funktionsaufruf.

### **Suchregeln**

| Eigenschaft           | Festlegungsvorschlag                        |
| --------------------- | ------------------------------------------- |
| Suchbeginn            | Ab dem ersten eingegebenen Zeichen          |
| Suchergebnisse        | Aktualisierung während der Eingabe          |
| Groß-/Kleinschreibung | Unabhängig                                  |
| Umlaute               | Auch alternative Schreibweise, z. B. ae     |
| Mehrere Suchbegriffe  | Unterstützt                                 |
| Synonyme              | Unterstützt                                 |
| Sortierung            | Beste Übereinstimmung zuerst                |
| Leeres Suchfeld       | Normales Hauptmenü                          |
| Keine Ergebnisse      | Verständlicher Hinweis                      |
| Zurücknavigation      | Suchbegriff und Ergebnisse bleiben erhalten |
| Internetverbindung    | Nicht erforderlich                          |
| Suchhistorie          | Keine dauerhafte Speicherung                |

Die Suche soll auf einem zentralen Funktionsverzeichnis basieren, das bei zukünftigen Erweiterungen ergänzt werden kann. Dadurch vermeiden wir, dass Menüstruktur, Suchergebnisse und Navigationspfade langfristig auseinanderlaufen.

## **2.4 Begrenzung der Menütiefe**

Die genehmigte Gestaltungsregel von möglichst maximal drei Unterebenen wird dauerhaft berücksichtigt.

Hauptmenü

**Menü**

Unterebene 1

**Speicherverwaltung**

Unterebene 2

**Daten zurücksetzen**

Unterebene 3

**Tagebuch**

Weitere Optionen werden innerhalb der dritten Unterebene dargestellt, statt eine vierte Ebene zu eröffnen.

Sicherheitsdialoge, Bestätigungsfenster und Bildvorschauen zählen nicht als zusätzliche Menüebenen.

## **2.5 Aufklappbare Detailbereiche**

Diese sollen insbesondere bei umfangreichen Einstellungen und Verwaltungsfunktionen zum Einsatz kommen.

Menü › Speicherverwaltung › Daten zurücksetzen

## **Tagebuch**

Einzelnen Tag löschen

Zeitraum löschen

Von01.12.26

Bis15.12.26

Betroffene Daten ermitteln

Gesamtes Tagebuch löschen

Beispiel für aufklappbare Detailbereiche. Die eigentlichen Löschfunktionen werden separat in E-031 spezifiziert.

Mehrere Detailbereiche dürfen gleichzeitig geöffnet sein. Das Öffnen oder Schließen eines Bereichs allein stellt keinen Navigationsvorgang dar und erzeugt keinen zusätzlichen Eintrag im Navigationsverlauf.

## **2.6 Technische und sicherheitsrelevante Festlegungen**

Die bestehende Architektur soll erhalten bleiben.

| Bereich              | Vorgabe                                  |
| -------------------- | ---------------------------------------- |
| Navigationsmodul     | Bestehende Navigation gezielt erweitern  |
| Funktionsverzeichnis | Zentral und erweiterbar                  |
| Menüsuche            | Lokal, ohne externe Dienste              |
| Navigationsschutz    | Bestehende Schutzlogik wiederverwenden   |
| IndexedDB            | Keine Schemaänderung erforderlich        |
| Backupformat         | Unverändert                              |
| Persönliche Daten    | Unverändert                              |
| Externe Bibliotheken | Keine neuen erforderlich                 |
| Service Worker       | Neue Ressourcen offline verfügbar machen |
| Darstellung          | Hell- und Dunkelmodus                    |
| Hauptnavigation      | Unverändert beibehalten                  |

Besonders wichtig: Ein Suchergebnis darf niemals direkt eine Datenlöschung, einen Werksreset, eine Wiederherstellung oder eine andere datenverändernde Aktion ausführen.

Es öffnet ausschließlich die entsprechende Funktionsseite.

## **2.7 Gezielte technische Abnahme**

Entsprechend unserer vereinbarten Prüfstrategie beschränken wir uns auf die neuen Funktionen und unmittelbar betroffenen Schnittstellen.

| Prüfgruppe | Prüfumfang                                                    |
| ---------- | ------------------------------------------------------------- |
| E032-T01   | Korrekter hierarchischer Navigationspfad                      |
| E032-T02   | Direkte Navigation über übergeordnete Ebenen                  |
| E032-T03   | Zusammenspiel mit Vor- und Zurücknavigation                   |
| E032-T04   | Menüsuche, Synonyme und Suchergebnisse                        |
| E032-T05   | Direkter Funktionsaufruf und sichere Rückkehr zur Suche       |
| E032-T06   | Navigationsschutz bei ungespeicherten Änderungen              |
| E032-T07   | Aufklappbare Bereiche und Menütiefe                           |
| E032-T08   | Smartphone-Darstellung, Hell-/Dunkelmodus und Offline-Betrieb |

Keine erneute vollständige Prüfung bereits abgenommener Anwendungsfunktionen.

## **3. Stand der Fachkonzeption b005**

## **0.4.2-b005**

Erweiterungsumfang genehmigt

Entwicklungsreihenfolge genehmigt

E-032 – Fachkonzeption

Zur fachlichen Genehmigung vorgelegt

E-030 – Fachkonzeption

E-031 – Fachkonzeption

Gemeinsame Implementierungsfreigabe

Implementierung

Technische Abnahme

TEST-Bereitstellung

## **4. Fachliche Genehmigung E-032**

Die ursprünglichen 15 Anforderungen bleiben vollständig erhalten. Ergänzend habe ich folgende Detailentscheidungen zur Genehmigung ausgearbeitet: Suchbeginn ab dem ersten Zeichen, Relevanzsortierung, Erhalt des Suchzustands bei Rückkehr, keine dauerhaft gespeicherte Suchhistorie, mehrere gleichzeitig aufklappbare Bereiche und ein zentrales Funktionsverzeichnis.

Die dargestellten Prototypen sind Bedienentwürfe und keine bereits implementierten Anwendungsfunktionen. Die konkrete technische Integration ist noch nicht anhand des Quellcodes geprüft worden. Es wurden keine Repository-Dateien verändert.

**E-032 – Menüorientierung und Navigationskomfort**

Genehmigung der vollständigen Fachkonzeption einschließlich aller dargestellten Detailfestlegungen. Noch keine Implementierungsfreigabe.Fachkonzeption E-032 genehmigenDetails besprechen

Nach der Genehmigung gehen wir unmittelbar zur separaten Bildersicherung E-030 über.