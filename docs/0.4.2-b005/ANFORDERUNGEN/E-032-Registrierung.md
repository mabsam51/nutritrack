Damit ist die Erweiterung **E-032 – Menüorientierung und Navigationskomfort** fachlich grundsätzlich genehmigt und wird verbindlich in den Entwicklungsumfang von **0.4.2-b005** aufgenommen.

## **1. Genehmigter Funktionsumfang E-032**

| ID       | Anforderung                                                                         |
| -------- | ----------------------------------------------------------------------------------- |
| E-032-01 | Sichtbarer Navigationspfad (Breadcrumb) unterhalb der vorhandenen Navigationspfeile |
| E-032-02 | Anklickbare übergeordnete Menüebenen                                                |
| E-032-03 | Eindeutige Darstellung der aktuellen Menüposition                                   |
| E-032-04 | Möglichst maximal drei Unterebenen unterhalb des Hauptmenüs                         |
| E-032-05 | Aufklappbare Detailbereiche zur Vermeidung unnötiger Unterseiten                    |
| E-032-06 | Zentrale Funktionssuche im Hauptmenü                                                |
| E-032-07 | Berücksichtigung von Synonymen bei der Suche                                        |
| E-032-08 | Anzeige des vollständigen Menüpfades bei Suchergebnissen                            |
| E-032-09 | Direkter Aufruf gefundener Funktionen                                               |
| E-032-10 | Erhalt der bestehenden Vor- und Zurücknavigation                                    |
| E-032-11 | Erhalt der fixierten unteren Hauptnavigation                                        |
| E-032-12 | Bestehender Navigationsschutz auf sämtlichen neuen Navigationswegen                 |
| E-032-13 | Platzsparende, smartphonegerechte Darstellung                                       |
| E-032-14 | Unterstützung des Hell- und Dunkelmodus                                             |
| E-032-15 | Vollständige Offline-Verfügbarkeit                                                  |

## **2. Verbindliches Navigationskonzept**

Künftig stehen dem Anwender vier sich ergänzende Navigationsmöglichkeiten zur Verfügung.

# **NutriTrack**

0.4.2-b005

TEST

1 – Navigationsverlauf

Menü

Speicherverwaltung

Daten zurücksetzen

2 – Hierarchischer Navigationspfad

Funktion suchen …

3 – Zentrale Suche im Hauptmenü

Heute

Produkte

Rezepte

Statistik

Menü

4 – Dauerhaft erreichbare Hauptnavigation

Schematische Darstellung des genehmigten Navigationskonzepts. Die zentrale Suche erscheint im Hauptmenü.

Die vier Navigationsmöglichkeiten ersetzen sich nicht gegenseitig, sondern ergänzen sich.

Besonders wichtig ist, dass die Menüsuche niemals unmittelbar einen Lösch- oder Rücksetzvorgang auslöst. Sie führt lediglich zur entsprechenden Funktionsseite. Sämtliche Sicherheitsabfragen bleiben erhalten.

## **3. Aktualisierter Entwicklungsumfang b005**

# **NutriTrack 0.4.2-b005**

**E-030 – Separate Bildersicherung**

Bildexport, eindeutige Dateinamen und Bildhistorien.

**E-031 – Differenzierte Rücksetz- und Löschfunktionen**

Selektives Löschen, Teilrücksetzungen und vollständiger Werksreset.

**E-032 – Menüorientierung und Navigationskomfort**

Navigationspfad, Menüsuche und Begrenzung der Menütiefe.

## **4. Empfohlene Implementierungsreihenfolge**

Ich würde die Reihenfolge innerhalb von b005 folgendermaßen festlegen:

1. **E-032 – Navigation und Menüstruktur**

   Zunächst die Grundlage für eine übersichtliche Menüführung schaffen.
2. **E-030 – Bildersicherung**

   Anschließend die zusätzlichen Sicherungsmöglichkeiten bereitstellen.
3. **E-031 – Löschen und Zurücksetzen**

   Erst danach die Funktionen implementieren, die eine dauerhafte Datenlöschung ermöglichen.
4. **Gezielte technische Prüfung**

   Ausschließlich neue und geänderte Funktionen sowie unmittelbar betroffene Schnittstellen prüfen.
5. **TEST-Bereitstellung und Anwendersichtung**

Damit schaffen wir zuerst die Benutzerführung und zusätzliche Sicherungsmöglichkeiten, bevor wir Funktionen zur endgültigen Datenlöschung ergänzen.

## **5. Dauerhafte Gestaltungsgrundsätze**

Die folgenden Grundsätze sollen nicht nur für b005 gelten, sondern auch für die spätere Rezeptverwaltung, Statistik und alle weiteren Erweiterungen:

- Orientierung vor Funktionsvielfalt.
- Möglichst flache Menüstrukturen.
- Einheitliche Navigation in der gesamten Anwendung.
- Direkte Erreichbarkeit von Funktionen.
- Smartphonegerechte Nutzung der Bildschirmfläche.
- Keine Umgehung bestehender Schutzmechanismen.

Diese Grundsätze sollen dauerhaft im Pflichtenheft und in der Entwicklungsanweisung `AGENTS.md` verankert werden.

**Aktueller Beschluss:** E-032 ist grundsätzlich genehmigt und für b005 eingeplant. Die 15 Anforderungskennungen, die ergänzenden Gestaltungsgrundsätze und die Implementierungsreihenfolge habe ich aus deinem genehmigten Vorschlag abgeleitet. Die detaillierte technische Fachkonzeption steht noch aus. Es wurden noch keine Repository-Dateien verändert.

Sobald du deine Anwendersichtung von b004 abgeschlossen hast, können wir diesen Entwicklungsstand dokumentarisch abschließen und alle drei Erweiterungen von b005 gemeinsam fachlich ausarbeiten.
