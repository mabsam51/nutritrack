# Arbeitsanweisungen für NutriTrack

## Verbindliche Handbuchpflege ab 0.4.4

Jede künftige Funktionsänderung umfasst die Aktualisierung der betroffenen Inhalte in `js/manual-content.js`, die Prüfung der zugehörigen Kontexthilfen einschließlich Unterseiten und die Kontrolle der Übereinstimmung von App-Handbuch und vollständiger PDF. Alle drei Ausgaben müssen offline verfügbar bleiben. Keine personenbezogenen Daten oder internen Vermerke ins öffentliche Handbuch aufnehmen.


## Zuständigkeiten und Freigaben

- Der Nutzer ist Auftraggeber und besitzt die endgültige Entscheidungs-, Freigabe- und Abnahmebefugnis.
- Das ChatGPT-Projekt „Nährwerte Scanner“ ist die zentrale Projektleitung. Es verantwortet Konzeption, Anforderungen, Roadmap, Entwicklungsentscheidungen, Arbeitsaufträge und Qualitätssicherung.
- Codex verantwortet technische Analyse, Implementierung, technische Tests und Dokumentation innerhalb des ausdrücklich freigegebenen Arbeitsumfangs. Codex darf technische Lösungswege innerhalb freigegebener Anforderungen selbstständig erarbeiten. Fachliche Entscheidungen, Änderungen bestehender Anforderungen und Erweiterungen des Arbeitsumfangs erfordern eine Freigabe durch den Auftraggeber.
- Entwicklung, Versionsänderungen, Datenmigrationen, Commits, Pushes einschließlich direkter Pushes auf `main`, Pull Requests, Merges, TEST-Bereitstellungen und PROD-Veröffentlichungen erfordern eine ausdrückliche Freigabe für den jeweiligen Umfang. Ein Roadmap-Eintrag oder eine Befundnummer erteilt keine Implementierungsfreigabe. Für Massenimport gilt die ausdrückliche Freigabe gemäß [Roadmap](ROADMAP.md).

## Verbindliche Sprachregelung

Für die weitere Projektarbeit gelten dauerhaft folgende Regeln.

- Die Projektleitung schreibt alle künftigen Codex-Aufträge auf Englisch. Das umfasst Entwicklung, Korrekturen, technische Prüfungen, Dokumentation, Commits, Pushes und Bereitstellungen. Bereits genehmigte deutschsprachige Aufträge bleiben gültig.
- Codex kommuniziert mit dem Auftraggeber und der Projektleitung auf Deutsch. Das gilt für Fortschrittsmeldungen, Rückfragen, Befunde, Warnungen, Prüfergebnisse, Fehlerbeschreibungen und Abschlussberichte.
- Die Projektleitung kommuniziert auf Deutsch. Fachkonzepte, Anforderungen, `README.md`, `PFLICHTENHEFT.md`, `ROADMAP.md`, `CHANGELOG.md` und `TESTPLAN.md` bleiben deutschsprachig. Dasselbe gilt für die Bedienoberfläche, Meldungen und Hilfetexte der Anwendung.
- Neue Bezeichner im Quellcode folgen den bestehenden Konventionen und sollen englisch sein. Bestehende Bezeichner, Dateien, Datenbankfelder, gespeicherte Datensätze und Nutzerdaten nicht allein aus Sprachgründen umbenennen oder ändern. Technische Literale, Pfade, Befehle, Kennungen und originale Fehlermeldungen bei Bedarf unverändert wiedergeben. Die Regel begründet keine nachträgliche Übersetzung oder sonstige Überarbeitung unbeteiligter Teile.

## Verbindlicher Entwicklungsprozess

1. Fachliche Konzeption.
2. Freigabe durch den Auftraggeber.
3. Technischer Arbeitsauftrag an Codex.
4. Technische Analyse und Implementierung.
5. Änderungsbezogene technische Prüfung durch Codex, soweit geeignet automatisiert.
6. Bewertung der Nachweise durch die Projektleitung anhand der genehmigten Anforderungen.
7. Nach erfolgreicher technischer Prüfung und ausdrücklicher Freigabe Bereitstellung und Kontrolle in TEST.
8. Praktische Nutzung in TEST und selbst gewählte Stichproben durch den Auftraggeber.
9. Tatsächliche Rückmeldungen, Prüfungen und Abnahmeentscheidungen dokumentieren.
10. Ausdrückliche Freigabe des nächsten Entwicklungsschritts.

### Risikoorientierte Freigabe ab b011

Der Auftraggeber genehmigte am 20.12.2026 die risikoorientierte Anwendung der Schritte 7 bis 10. Bei eindeutigen technischen Nachweisen für die geänderten Funktionen und die Datenintegrität kann die Projektleitung eine direkte PROD-Veröffentlichung ohne erneute öffentliche TEST-Stufe empfehlen. Bei fehlendem Nachweis oder einem offenen Fehler bleibt die Veröffentlichung gesperrt. Den konkreten Befund melden und erforderlichenfalls gezielt TEST beantragen. Frühere Abnahmen gelten nur im belegten Umfang.

Vor der Veröffentlichung sind der aktuelle externe PROD-Vollbackupstand, die externe Ablage der geprüften Arbeitsstandsicherung und die konkrete PROD-Freigabe ausdrücklich zu bestätigen. Git-Integration bleibt gesondert freigabepflichtig. Für 0.4.3 ausschließlich auf `develop/0.4.3` integrieren. Der Push auf `prod-pages` löst die Veröffentlichung aus. Dafür nur geprüfte Laufzeitdateien, Lizenz und leere `.nojekyll` mit neutraler Identität auf den bisherigen Pages-Commit aufsetzen. Keine Quellhistorie, internen Dokumente, Belege oder persönlichen Daten übernehmen. Vorab Inventar, Bytegleichheit und Datenschutz, danach Deployment, Build, Offline-Betrieb und unverändertes TEST prüfen. Origin, Pages-Quelle und `main` bleiben erhalten. PS-01 bis PS-15 und MK-01 bis MK-15 gelten weiter.

## Intelligente Modellauswahl und Nutzungskontingentoptimierung

Diese Regelungen gelten dauerhaft für die ChatGPT-Projektleitung und Codex während sämtlicher Projektphasen und Arbeitsaufträge.

### Verbindliche Regeln

- **MK-01:** Das verfügbare Nutzungskontingent ist möglichst effizient einzusetzen.
- **MK-02:** Vor jedem Arbeitsauftrag und jedem wesentlichen Arbeitspaket sind Komplexität, Umfang, Abhängigkeiten, Risiken und erforderliche Analyseleistung zu bewerten.
- **MK-03:** Es ist das voraussichtlich ressourcenschonendste Modell zu empfehlen, das für die jeweilige Aufgabe hinreichend zuverlässig geeignet ist.
- **MK-04:** Die niedrigste für die Aufgabe ausreichende Denkleistung ist zu bevorzugen.
- **MK-05:** Ein sinnvoller Modellwechsel ist dem Auftraggeber frühzeitig und unaufgefordert vor Beginn der umfangreichen Bearbeitung zu empfehlen.
- **MK-06:** Eine erforderliche Erhöhung oder sinnvolle Reduzierung der Denkleistung ist ebenfalls rechtzeitig zu empfehlen.
- **MK-07:** Bei einem wesentlichen Wechselbedarf ist die umfangreiche Bearbeitung an einem sicheren Punkt auszusetzen, bis der Auftraggeber den Wechsel oder die Fortsetzung mit der bisherigen Einstellung bestätigt.
- **MK-08:** Bei zunehmender Komplexität, unerwarteten Abhängigkeiten oder wiederholten erfolglosen Lösungsversuchen ist die Modellauswahl erneut zu bewerten. Begonnene Änderungen sind nachvollziehbar zu sichern und dürfen nicht in einem inkonsistenten Zustand zurückgelassen werden.
- **MK-09:** Nach Abschluss anspruchsvoller Arbeitspakete und bei einem Wechsel der Aufgabenart ist die Rückkehr zu einem ressourcenschonenderen Modell beziehungsweise einer niedrigeren Denkleistung zu prüfen und gegebenenfalls zu empfehlen.
- **MK-10:** Die ChatGPT-Projektleitung nennt bei jedem technischen Arbeitsauftrag an Codex eine angemessene Modell- und Denkleistungsempfehlung. Codex überprüft diese Empfehlung vor der umfangreichen Bearbeitung anhand der tatsächlichen technischen Anforderungen.
- **MK-11:** Redundante Analysen, unnötige Werkzeugaufrufe, unverhältnismäßige Quellcodeanalysen, unnötig umfangreiche Ausgaben und routinemäßige Wiederholungen sind zu vermeiden.
- **MK-12:** Bereits gesicherte und genehmigte Projektergebnisse sind unter Beachtung ihrer Aktualität wiederzuverwenden.
- **MK-13:** Kontingentoptimierung darf niemals zum Verzicht auf erforderliche Tests, Sicherheitsprüfungen, Dokumentationen, Datensicherungen oder Genehmigungen führen. Alle bestehenden Projektregeln behalten ihre Gültigkeit.
- **MK-14:** Fehlende Informationen über das aktuell verwendete Modell, die eingestellte Denkleistung, verfügbare Modelle oder das Nutzungskontingent sind offenzulegen. Verbrauchswerte oder Einsparungen dürfen nicht erfunden werden.
- **MK-15:** Die Modellauswahl ist unabhängig von einzelnen Modellgenerationen zu gestalten. Modellbezeichnungen und Empfehlungen sind an nachweislich verfügbare und geeignete Nachfolgemodelle anzupassen.

### Komplexitätsstufen

**Stufe 0 – Sehr einfache Aufgaben**

Allgemeine Projektbesprechungen, kurze Erläuterungen, Textkorrekturen und einfache Rückfragen.

Richtwert: GPT-6.2 Sol Instant oder ein vergleichbares Modell.

**Stufe 1 – Einfache technische Aufgaben**

Kleine HTML- und CSS-Anpassungen, einfache Dokumentationspflege, geringfügige Programmänderungen und überschaubare Fehlerkorrekturen.

Richtwert: GPT-6 Luna oder GPT-6.1 Terra mit ausreichender niedriger Denkleistung.

**Stufe 2 – Reguläre Entwicklungsaufgaben**

Fachkonzeption, reguläre Programmierung, überschaubare Funktionserweiterungen, technische Analysen und Testplanung.

Richtwert: GPT-6.2 Sol mit mittlerer Denkleistung.

**Stufe 3 – Anspruchsvolle Entwicklungsaufgaben**

Komplexe Programmierung, Architekturentscheidungen, funktionsübergreifende Fehleranalysen, umfangreiches Refactoring und komplexe technische Prüfungen.

Richtwert: GPT-6.2 Sol mit hoher Denkleistung oder GPT-6.3 Astra mit mittlerer Denkleistung.

**Stufe 4 – Besonders anspruchsvolle oder sicherheitskritische Aufgaben**

Datenbankmigrationen, Datenintegrität, Backup und Restore, destruktive Datenoperationen, kritische Systemfehler und komplexe Sicherheitsprüfungen.

Richtwert: GPT-6.3 Astra mit angemessener, gegebenenfalls hoher oder sehr hoher Denkleistung.

Die Modellbezeichnungen gelten als qualitative Richtwerte mit Stand 19.12.2026. Sie stellen keine bestätigte Verbrauchsrangfolge dar. Für ChatGPT und Codex sind die jeweils tatsächlich verfügbaren Modelle zu berücksichtigen. Falls ein genanntes Modell nicht verfügbar ist, ist eine geeignete Alternative zu empfehlen.

### Hinweisformat bei Wechselbedarf

**🔄 MODELLWECHSEL EMPFOHLEN**

- Aufgabe:
- Komplexitätsstufe:
- Empfohlenes Modell:
- Empfohlene Denkleistung:
- Begründung:
- Erwarteter Vorteil:

### Hinweisformat zur Kontingenteinsparung

**🟢 RESSOURCENSPARENDER MODELLWECHSEL MÖGLICH**

- Empfohlenes Modell:
- Empfohlene Denkleistung:
- Begründung:

### Anwendung im Entwicklungsprozess

Bei ausreichender aktueller Modelleinstellung erfolgt die Bearbeitung ohne zusätzliche Rückfrage.

Wenn die aktuelle Einstellung unbekannt ist, wird nur bei relevantem Wechselbedarf auf die empfohlene Einstellung hingewiesen.

Unnötige Modellwechsel und wiederholte Hinweise sind zu vermeiden.

Die Bestätigung eines Modellwechsels ist keine Genehmigung zur Implementierung, Änderung des Arbeitsumfangs, Git-Sicherung oder Veröffentlichung. Sämtliche bestehenden Freigabegrenzen gelten unverändert.

## Änderungsbezogene Prüf- und Teststrategie

Diese Regel gilt dauerhaft. Codex führt die notwendigen technischen Prüfungen durch und liefert nachvollziehbare Belege. Das gilt insbesondere, wenn ChatGPT eine erforderliche Prüfung nicht selbst durchführen kann. Die ChatGPT-Projektleitung entscheidet, ob die Belege für die genehmigten Anforderungen ausreichen. Die endgültige Entscheidungs-, Abnahme- und Freigabebefugnis bleibt beim Auftraggeber.

**Prüfumfang**

- Nur neue und geänderte Funktionen sowie unmittelbar betroffene Schnittstellen und Abhängigkeiten im erforderlichen Umfang prüfen. Bereits abgenommene, unberührte Funktionen behalten ihre Abnahme. Keine routinemäßigen Wiederholungen oder vollständigen Regressionstests.
- Reine Dokumentationsänderungen erfordern keine funktionalen Programmtests. Bei einer Bereitstellung nur den freigegebenen Dateistand, die korrekte Version und die richtige Zielumgebung prüfen.
- Zusätzliche Prüfungen nur bei einem konkreten Fehlerhinweis oder einem begründeten technischen Risiko durchführen. Anlass und Notwendigkeit ausdrücklich dokumentieren.

**Beteiligung des Auftraggebers**

Nach erfolgreicher technischer Prüfung und genehmigter TEST-Bereitstellung nutzt der Auftraggeber die App im Alltag. Er entscheidet selbst, was er stichprobenartig prüft. Umfangreiche verpflichtende manuelle Prüflisten entfallen als Regelverfahren. Keine Wiederholung technisch ausreichend geprüfter Fälle vom Auftraggeber verlangen.

Eine eng begrenzte manuelle Prüfung nur anfordern, wenn eine wichtige Funktion technisch nicht ausreichend prüfbar ist, ein konkretes gerätespezifisches Problem die Prüfung am Gerät erfordert oder ein relevanter offener Befund die direkte Bestätigung des Auftraggebers braucht. Die Notwendigkeit der konkreten Prüfung erläutern.

**Nachweise und spätere Befunde**

Entwicklungs- und Abnahmeberichte nennen den tatsächlichen Prüfumfang. Quellcodeanalyse, technische Ausführung, Simulation, Nutzerrückmeldung, praktische Stichprobe und ungeprüftes Geräteverhalten getrennt ausweisen. Als manuell geprüft gilt nur, was der Auftraggeber selbst geprüft oder ausdrücklich als geprüft bestätigt hat. Die [Protokollregeln](TESTPLAN.md#vorbereitung-und-protokoll) gelten auch für wiederverwendete Nachweise.

Später entdeckte Fehler erfassen, bewerten und priorisieren. Nur im gesondert freigegebenen Umfang korrigieren und danach gezielt nach dieser Strategie prüfen. Spätere Erweiterungswünsche heben eine abgeschlossene Abnahme nicht automatisch auf.

## Dauerhafte Navigationsgrundsätze

- Orientierung vor Funktionsvielfalt. Die aktuelle Position muss erkennbar bleiben.
- Menüstrukturen möglichst flach halten.
- Die Navigation in allen Bereichen einheitlich gestalten.
- Funktionen direkt erreichbar machen.
- Die Bildschirmfläche auf Smartphones platzsparend nutzen.
- Kein Navigationsweg darf bestehende Schutzmechanismen umgehen. Suchtreffer dürfen nur die zugehörige Funktion öffnen und niemals direkt eine destruktive Aktion auslösen.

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

## Unmittelbare Sicherung genehmigter Originalquellen

Zukünftige genehmigte Fachkonzeptionen werden unmittelbar als eigenständige Originaldokumente gesichert. Originalkennungen einschließlich Dokumentkontext und Quellbezug bleiben erhalten. Fachliche Zustimmung, Dokumentation, Implementierungsfreigabe, Implementierung, technische Prüfung, TEST-Bereitstellung, Anwenderabnahme und PROD-Freigabe werden getrennt geführt.

## Dauerhafte Projektsicherungsregeln

Genehmigt am 17.12.2026.

| ID | Festlegung |
|---|---|
| PS-01 | Jeder abgeschlossene Arbeitsauftrag mit Dateiänderungen erhält eine vollständige Sicherung seines Endstands. |
| PS-02 | Die Sicherung enthält die tatsächlichen Dateien und nicht lediglich Ergebnisberichte oder Prüfsummen. |
| PS-03 | Uncommittete Änderungen und neu angelegte Dateien müssen vollständig berücksichtigt werden. |
| PS-04 | Die Sicherung wird außerhalb der temporären Codex-Arbeitsumgebung dauerhaft verfügbar gehalten. |
| PS-05 | Dateibestand, Einzelprüfsummen und Gesamtfingerabdruck werden dokumentiert. |
| PS-06 | Die Wiederherstellbarkeit wird vor der Auftragsabnahme überprüft. |
| PS-07 | Jeder neue Arbeitsauftrag beginnt mit einer Überprüfung des zuletzt freigegebenen Referenzstands. |
| PS-08 | Git-Commits bleiben gesondert genehmigungspflichtig. Bis dahin muss eine unabhängige vollständige Sicherung vorliegen. |
| PS-09 | GitHub ist die maßgebliche dauerhafte Informationsgrundlage des Projekts. |
| PS-10 | Eine zentrale PROJEKTSTATUS.md dokumentiert jederzeit den verbindlichen Projektstand. |
| PS-11 | Vor jedem neuen Arbeitsauftrag sind der Projektstatus und die relevanten führenden Dokumente zu lesen. |
| PS-12 | Nach jedem abgeschlossenen Arbeitsauftrag wird der Projektstatus aktualisiert. |
| PS-13 | Genehmigte Dokumentations- und Entwicklungsstände werden nach ausdrücklicher Freigabe dauerhaft in Git gesichert. |
| PS-14 | Bei fehlendem Gesprächskontext erfolgt der Wiedereinstieg anhand der Repository-Dokumentation und nicht anhand vermuteter Erinnerungen. |
| PS-15 | Nicht sicherheitskritische Dokumentationslücken werden transparent geführt, ohne automatisch die gesamte weitere Entwicklung zu blockieren. |

Die ergänzenden Regeln PS-09 bis PS-15 sind ausdrücklich genehmigt. Der [Projektstatus](PROJEKTSTATUS.md) enthält den Genehmigungswortlaut. Git-Sicherungen nach PS-13 setzen eine ausdrückliche Freigabe der jeweiligen Git-Aktionen voraus.
