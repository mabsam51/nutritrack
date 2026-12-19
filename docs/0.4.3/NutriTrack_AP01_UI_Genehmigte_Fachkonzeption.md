# NutriTrack – genehmigte Fachkonzeption AP-01 und Darstellungsoptimierung UI
Stand: 19.12.2026
Status: Fachlich genehmigt; keine Implementierungs-, Git- oder Bereitstellungsfreigabe. Eigenständiges Originalquellen-/Übergabedokument auf Grundlage der genehmigten Chat-Fachkonzeption. Noch nicht in das führende Git-Repository übernommen.

## Genehmigungswortlaut
> Ich genehmige die vollständige Fachkonzeption AP-01 einschließlich aller 30 Anforderungen und der Detailfestlegungen D01 bis D04 sowie die anwendungsweite Darstellungsoptimierung UI-01 bis UI-12. Bereite die verbindliche Dokumentation vor und fahre mit AP-02 – Separate Küchengefäßverwaltung fort.

Die vorherige UI-Entscheidung:
> Ja, so machen wir es. Ich kann später im Test bewerten und vorallem im weiteren Produktivsystem dsnn langfristig sehen ob es reicht oder wir weiter tunen müssen. Da drehen wir nur vorsichtig an kleinen Schräubchen

## Kontext
Erste Ausbaustufe des Gerichte- und Rezeptmanagers, integrierte Ernährungstagebuch-Optimierung. Grundlage ist die produktiv veröffentlichte 0.4.2-b006. Die genaue Zielversion und Änderung der verbindlichen Entwicklungsreihenfolge sind noch nicht genehmigt.
Die bisherigen Anforderungen, insbesondere der Schutz historischer Tagebuch-Snapshots, Zielkopien, Bilddaten, Backup/Restore, Navigationsschutz und PS-01 bis PS-15, bleiben verbindlich.

## AP-01 – Optimierung und Erweiterung des Ernährungstagebuchs
| ID | Fachliche Anforderung |
|---|---|
| AP01-01 | Mahlzeiten standardmäßig zugeklappt anzeigen. |
| AP01-02 | Mahlzeiten einzeln öffnen und schließen können. |
| AP01-03 | Mehrere Mahlzeiten gleichzeitig geöffnet halten können. |
| AP01-04 | Name und Hauptnährwerte auch im geschlossenen Zustand anzeigen. |
| AP01-05 | Gemeinsame Funktion zum Öffnen und Schließen aller Mahlzeiten anbieten. |
| AP01-06 | Beim erstmaligen Aufruf eines Tages den geschlossenen Zustand verwenden. |
| AP01-07 | Beim Bearbeiten oder Betrachten von Einträgen den Öffnungszustand erhalten. |
| AP01-08 | Nach dem Hinzufügen eines Eintrags die betroffene Mahlzeit geöffnet anzeigen. |
| AP01-09 | Sechs Standardmahlzeiten einschließlich drei Snacks anbieten. |
| AP01-10 | Die chronologische Standardreihenfolge gemäß Abschnitt 2 verwenden. |
| AP01-11 | Individuelle Mahlzeiten weiterhin unterstützen. |
| AP01-12 | Bestehende Mahlzeiten und historische Snack-Einträge unverändert erhalten. |
| AP01-13 | Produkt-Thumbnails im Ernährungstagebuch anzeigen. |
| AP01-14 | Gericht-Thumbnails im Ernährungstagebuch anzeigen. |
| AP01-15 | Die bestehende vergrößerte Bildvorschau wiederverwenden. |
| AP01-16 | Bei fehlendem Bild einen neutralen Platzhalter anzeigen. |
| AP01-17 | Produkt- und Gerichtseinträge einheitlich gestalten. |
| AP01-18 | Produkt- und Gerichtseinträge eindeutig unterscheiden. |
| AP01-19 | Gerichte als zusammengefasste Einträge anzeigen. |
| AP01-20 | Zutaten eines Gerichts in der Detailansicht zugänglich machen. |
| AP01-21 | Einzelne Produkte über die bestehende Funktion hinzufügen können. |
| AP01-22 | Gespeicherte Gerichte und Rezepte auswählen können. |
| AP01-23 | Neue Gerichte direkt aus dem Ernährungstagebuch anlegen können. |
| AP01-24 | Alle drei Eintragsarten innerhalb einer Mahlzeit kombinieren können. |
| AP01-25 | Bestehende Nährwertberechnungen und historischen Tagesziele unverändert erhalten. |
| AP01-26 | Bestehenden Navigations- und Entwurfsschutz berücksichtigen. |
| AP01-27 | Smartphonegerechte Darstellung in beiden Designs gewährleisten. |
| AP01-28 | Sämtliche Funktionen offline bereitstellen. |
| AP01-29 | Direkter Zugriff über das Pluszeichen: Das Pluszeichen bleibt auch bei zugeklappter Mahlzeit sichtbar. Ein Antippen öffnet unmittelbar die Auswahl der drei Erfassungsmöglichkeiten. Das vorherige Aufklappen der Mahlzeit entfällt. |
| AP01-30 | Kompakte Makronährwertanzeige: Einheitliche Abkürzungen im gesamten Ernährungstagebuch: E = Eiweiß, KH = Kohlenhydrate, F = Fett, kcal = Energie. Die vollständigen Bezeichnungen bleiben in ausführlichen Nährwertansichten erhalten. |

### Detailfestlegungen D01–D04
| ID | Genehmigte Festlegung |
|---|---|
| D01 | Frühstück, Snack 1, Mittagessen, Snack 2, Abendessen, Snack 3. |
| D02 | Pluszeichen auch bei zugeklappter Mahlzeit sichtbar. |
| D03 | Historische Mahlzeitenstruktur unverändert erhalten. Sechs Standardmahlzeiten für neu angelegte Tage. |
| D04 | kcal, E, KH und F anzeigen. |

### Genehmigter Bedienungskontext
- Beim erstmaligen Öffnen eines Tages bzw. Aufruf eines anderen Tages sind alle Mahlzeiten zugeklappt. Mehrere können gleichzeitig geöffnet werden.
- Beim Hinzufügen eines Produkts öffnet sich die betroffene Mahlzeit. Bei Bearbeitung, Bildvorschau und Rückkehr aus Produkt-/Gerichtsauswahl bleibt der Öffnungszustand erhalten. Gemeinsame Schnellfunktion Alle öffnen/Alle schließen.
- Die drei Eintragswege heißen Einzelnes Produkt hinzufügen, Gespeichertes Gericht/Rezept auswählen und Neues Gericht anlegen. Innerhalb einer Mahlzeit kombinierbar.
- Produkt und Gericht gleichartig kompakt darstellen; Gericht als ein zusammengefasster Eintrag mit Name, Bild und persönlichen Verzehrnährwerten, Zutaten in der Detail-/Bearbeitungsansicht. Die früheren visuellen Beispielwerte sind keine realen Nährwert- oder Layoutvorgaben.
- Gemeinsame Bildvorschau: Thumbnail antippen, vergrößerte unverzerrte Darstellung, neutraler Platzhalter bei fehlendem Bild, Rückkehr zur vorherigen Position, offline, keine unnötige Duplizierung. Historische Bildreferenzen bei Löschungen werden in AP-05 gesondert behandelt.

## UI – anwendungsweite Darstellungsoptimierung
| ID | Festlegung |
|---|---|
| UI-01 | Anwendungsweite Einführung einer kompakteren Darstellung. |
| UI-02 | Auswahl zwischen „Standard“ und „Kompakt“. |
| UI-03 | Auswahl unter Einstellungen → Erscheinungsbild. |
| UI-04 | Moderate Verkleinerung der Schriftgrößen. |
| UI-05 | Moderate Verkleinerung der sichtbaren Bedienelemente. |
| UI-06 | Reduzierung unnötiger Abstände und Freiflächen. |
| UI-07 | Erhalt der Lesbarkeit und ausreichend großer Berührungsflächen. |
| UI-08 | Zentrale Steuerung der Darstellungsdichte für sämtliche Module. |
| UI-09 | Unabhängigkeit vom Hell- und Dunkelmodus. |
| UI-10 | Dauerhafte Speicherung der gewählten Einstellung einschließlich Backup und Restore. |
| UI-11 | Erhalt der bestehenden Bedienlogik und Navigation. |
| UI-12 | Weitere Optimierungen auf Grundlage praktischer Anwendererfahrungen. |

### Gestaltungsprinzip
Behutsame schrittweise Optimierung, keine grundlegende Neugestaltung. Als anfängliche Richtwerte etwa 5–10 % kleinere Schriftgrößen, 10–15 % kleinere sichtbare Schaltflächen, 15–25 % geringere Abstände. Diese Werte sind keine starren Abnahmekriterien. Überschriften, Eingabefelder, Listen, Karten, Symbole, Hauptnavigation, Thumbnails und Formularbereiche angemessen kompakter gestalten; Berührungsflächen und Lesbarkeit erhalten. Keine pauschale Skalierung der gesamten Anwendung. Praktische Bewertung in TEST und langfristige Beobachtung in PROD; spätere Feinjustierungen nach gesonderter Freigabe. Standardmodus für Bestandsanwender als noch nicht ausdrücklich spezifizierte Standardbelegung im technischen Entwurf klären.

## Quellen- und Dokumentationsstatus
- Projekt: Nährwerte Scanner / NutriTrack, Repo mabsam51/nutritrack.
- Quelle: genehmigte AP-01-Fachkonzeption und Ergänzungen AP01-29/-30, UI-01 bis UI-12, D01–D04, Genehmigung in dieser Unterhaltung.
- Lesende Sichtung am 19.12.2026: AGENTS.md (Blob 26c2e2bcec37f04a35ac686058e9264ca9de3f9f), PROJEKTSTATUS.md (de8860ec46cedaaec5ac1c7d3868bbdf6fd2dbd9), ROADMAP.md (838d1ea8e8e1d307fd3b2c96886f0da39211abd0), PFLICHTENHEFT.md (8b031952ae69c486b178301ca08b04a3a26739b5), TESTPLAN.md (e3ec340002f087d2c190bdbae52a3080c92210cc), jeweils main.
- Bereits am 19.12.2026 überprüfter PROD-Nachweis: PR #13 merged, Merge-Commit 0401557d07123a81d688884b6778d1e86d58df78, GitHub Pages Workflow 50267690193 erfolgreich. Die führenden Dokumente weisen noch den vor der PROD-Freigabe dokumentierten Stand aus. Dokumentationsnachtrag erforderlich.
- Für spätere Git-Übernahme: Originaldokument unverändert sichern, im Pflichtenheft referenzieren, PROJEKTSTATUS.md aktualisieren und die Roadmap nach ausdrücklicher Entscheidung nachführen. Änderungsbezogene Prüfmatrix im Rahmen der technischen Vorbereitung ergänzen. Keine Änderung von Build, Code, DB-Schema, TEST oder PROD allein durch diese Dokumentation.
- 30 AP-01-Anforderungen + 12 UI-Anforderungen = 42 ausdrücklich fachlich genehmigte Anforderungen. D01–D04 sind Detailfestlegungen, keine zusätzlichen Anforderungsnummern.
- Noch offene Folgekonzeptionen: AP-02 bis AP-05, Way Ahead (einschließlich KI-Rezeptimport). Die vollständige frühere Rezeptkonzeption bleibt erhalten.
