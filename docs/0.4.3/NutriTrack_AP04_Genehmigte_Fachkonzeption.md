# NutriTrack – genehmigte Fachkonzeption AP-04: Gerichte- und Rezeptmanager
Stand: 19.12.2026
Status: Fachlich genehmigt. Eigenständiges Originalquellen-/Übergabedokument mit genehmigtem Anforderungskatalog und Originalwortlaut der Detailentscheidungen. Noch nicht in das führende Git-Repository übernommen; keine Implementierungs-, Git- oder Bereitstellungsfreigabe.

## Genehmigungswortlaut
> Ich genehmige die vollständige Fachkonzeption AP-04 einschließlich aller 40 Anforderungen und folgender Detailentscheidungen:
> R01 – Standardreihenfolge der Gerichteliste: Favoriten zuerst, anschließend alphabetisch.
> R02 – Rezeptkategorien: Frei verwaltbare, optionale Kategorien.
> R03 – Geänderte Produktnährwerte: Hinweis auf eine neue Nährwertversion und bewusste Übernahme ermöglichen.
> R04 – Anleitungen und Notizen: Bereits in dieser Ausbaustufe als einfache optionale Textfelder anbieten.
> Bereite die verbindliche Dokumentation vor und fahre mit AP-05 – Datenintegrität und Integration fort.

## Kontext
Erste Ausbaustufe des gemeinsamen Gerichte- und Rezeptmanagers, auf Basis der veröffentlichten Version 0.4.2-b006. AP-01/UI, AP-02 und AP-03 bereits genehmigt und unabhängig vom Chat dauerhaft gesichert. Zielversion und Änderung der verbindlichen Entwicklungsreihenfolge noch nicht genehmigt. Alle bestehenden Projekt-, Daten- und Sicherheitsregeln einschließlich PS-01 bis PS-15 und MK-01 bis MK-15 bleiben gültig.

## Anforderungskatalog AP-04 (Originalkennungen)
| ID | Fachliche Anforderung |
|---|---|
| AP04-01 | Einen gemeinsamen Manager für Gerichte und Rezepte bereitstellen. |
| AP04-02 | Manager über die bestehende Hauptnavigation „Rezepte“ erreichen. |
| AP04-03 | Dauerhaft gespeicherte Gerichte in einer übersichtlichen Liste anzeigen. |
| AP04-04 | Gerichte nach Bezeichnung suchen können. |
| AP04-05 | Gerichte alphabetisch sowie nach Aktualität und letzter Verwendung sortieren können. |
| AP04-06 | Gerichte als Favoriten kennzeichnen und filtern können. |
| AP04-07 | Optionale Rezeptkategorien unterstützen. |
| AP04-08 | Rezeptkategorien unabhängig von Lebensmittelkategorien verwalten. |
| AP04-09 | Gerichte unabhängig vom Ernährungstagebuch anlegen können. |
| AP04-10 | Bei der Rezeptanlage oder -bearbeitung keine automatische Verzehrbuchung auslösen. |
| AP04-11 | Eine Bezeichnung als Pflichtangabe verlangen. |
| AP04-12 | Jedes gespeicherte Gericht über eine stabile interne Kennung identifizieren. |
| AP04-13 | Zutaten aus der Lebensmitteldatenbank auswählen und zuordnen. |
| AP04-14 | Zutatenmengen und produktspezifische Einheiten speichern und bearbeiten. |
| AP04-15 | Neue Zutaten hinzufügen und vorhandene entfernen können. |
| AP04-16 | Zutaten mit vorhandenen Produkt-Thumbnails anzeigen. |
| AP04-17 | Produktbilder über die gemeinsame Bildvorschau vergrößern. |
| AP04-18 | Optionale Gerichtsfotos aufnehmen oder aus vorhandenen Dateien übernehmen. |
| AP04-19 | Gerichtsfotos als Thumbnails darstellen und beim Antippen vergrößern. |
| AP04-20 | Bestehende Regeln zur Bildoptimierung, Dateibenennung und Bildhistorie berücksichtigen. |
| AP04-21 | Bei fehlendem Gerichtsfoto einen neutralen Platzhalter verwenden. |
| AP04-22 | Gesamtnährwerte anhand der zugeordneten Zutaten berechnen. |
| AP04-23 | Nährwerte pro 100 g bei bekanntem fertigem Referenzgewicht anzeigen. |
| AP04-24 | Nährwerte pro Portion bei bekannter Gesamtportionszahl anzeigen. |
| AP04-25 | Fehlende Nährwerte und Berechnungsgrundlagen transparent kennzeichnen. |
| AP04-26 | Ein bevorzugtes Küchengefäß optional hinterlegen können. |
| AP04-27 | Referenz-Endgewicht und Gesamtportionszahl optional hinterlegen können. |
| AP04-28 | Optionale Zubereitungsanleitungen als Text hinterlegen können. |
| AP04-29 | Optionale Notizen hinterlegen können. |
| AP04-30 | Gespeicherte Gerichte vollständig bearbeiten können. |
| AP04-31 | Gerichte als eigenständige Variante duplizieren können. |
| AP04-32 | Gerichte archivieren und wiederherstellen können. |
| AP04-33 | Gerichte unter Berücksichtigung der Lösch- und Abhängigkeitsschutzmechanismen löschen können. |
| AP04-34 | Gespeicherte Gerichte für neue Zubereitungen auswählen können. |
| AP04-35 | Bei der Wiederverwendung die genehmigten Regeln aus AP-02 und AP-03 beachten. |
| AP04-36 | Änderungen von Produktnährwerten mit bewusster Übernahme behandeln. |
| AP04-37 | Historische Zubereitungen und Tagebucheinträge vor nachträglichen Rezeptänderungen schützen. |
| AP04-38 | Die Integration in vollständige Datensicherungen und separate Bildersicherungen gewährleisten. |
| AP04-39 | Die bestehende Navigation sowie beide Designs und Darstellungsdichten unterstützen. |
| AP04-40 | Sämtliche Funktionen offline bereitstellen. |

## Genehmigte Detailentscheidungen
| ID | Genehmigte Festlegung |
|---|---|
| R01 | Favoriten zuerst, anschließend alphabetisch. |
| R02 | Frei verwaltbare, optionale Kategorien. |
| R03 | Hinweis auf eine neue Nährwertversion und bewusste Übernahme ermöglichen. |
| R04 | Bereits in dieser Ausbaustufe als einfache optionale Textfelder anbieten. |

## Genehmigter Bedienungs- und Schutzkontext
- Ein Gericht und ein Rezept sind keine unterschiedlichen Datensatzarten. Ein Gericht kann nur Zutaten und Mengen enthalten, ein ausführliches Rezept zusätzlich Anleitungen, Bilder und weitere Angaben. Gemeinsamer Zugang über vorhandene Hauptnavigation „Rezepte“; Liste, Suche, Favoriten, Sortierung, optionale Kategorien, Detailansicht mit aufklappbaren Bereichen und Rückkehr zur Liste.
- Rezept unabhängig vom Tagebuch über Pluszeichen anlegen. Pflicht: Name, Zutaten und gültige Mengen. Optional: Kategorie, Bild, bevorzugtes Küchengefäß, fertiges Referenzgewicht, Gesamtportionszahl, Anleitung, Notizen. Anlage/Bearbeitung bucht niemals Verzehr.
- Zutatenbilder aus Produktdatenbank, Thumbnail und gemeinsame Bildvorschau. Gerichtsfoto optional; bestehende Kamera-/Dateiauswahl, Optimierung, Benennung, Historie, Sicherung und Wiederherstellung. Platzhalter bei fehlendem Bild. Beispielbilder/-gerichte im gesprochenen Entwurf sind keine tatsächlichen Nutzerdaten oder verbindliche Pixelvorgaben.
- Anzeige der Gesamtnährwerte; je 100 g nur bei gültigem fertigem Referenzgewicht, je Portion nur bei gültiger Gesamtportionszahl. Wechsel der Bezugsansicht verändert kein Rezept. Fehlende Werte und Berechnungsgrundlagen kennzeichnen.
- Rezeptkategorien frei verwaltbar, unabhängig von Produktkategorien, Zuordnung optional. Favoriten zuerst, dann alphabetische Standardsortierung; weitere Sortierungen gemäß AP04-05.
- Geänderte Produktnährwerte: Historischer Verzehr unverändert, gespeicherte Vorlage behält bisherige Berechnungsgrundlage; bei erneuter Verwendung/Bearbeitung auf neue Nährwertversion hinweisen und bewusste Übernahme ermöglichen. Keine stillschweigende Neuberechnung historischer Werte oder gespeicherter Rezeptvorlagen. Konkrete Versionsreferenzen/Schutzmechanismen AP-05.
- Bearbeiten bewusst speichern, Duplizieren als eigenständige Variante, Archivieren aus regulärer Auswahl entfernen, Wiederherstellen, Löschen nach Schutzmechanismen, erneut zubereiten nach AP-02/03. Historische Tagebucheinträge nicht automatisch verändern oder löschen.
- Anleitung und Notizen jetzt als einfache optionale Textfelder. Erweiterte strukturierte Kochanleitungen später.

## Way Ahead – unverändert erhalten, nicht im unmittelbaren Umsetzungspaket
- Automatische Rezeptskalierung.
- Verschachtelte Rezepte einschließlich Zyklusprüfung.
- Erweiterte Rezeptversionierung (Versionsvergleich/Wiederherstellungsoberfläche); grundlegende Versionsreferenzen und Bestandsschutz für diese Ausbaustufe weiterhin verbindlich.
- KI-Rezeptimport: Rezeptfotos mit externem KI-Prompt analysieren, Zutaten/Mengen/Einheiten und gegebenenfalls Anleitung strukturiert übernehmen, lokal validieren, Produkte bewusst zuordnen; Nährwerte aus eigener Datenbank. Detaillierter Prompt/Schema später.
- Restmengenverwaltung, mehrtägiger Verzehr und Berücksichtigung weiterer Mitesser.
- Mahlzeitenvorlagen.
- Erweiterte Kochanleitungen, strukturierte Schritte und Zubereitungszeiten.
- Spätere Ergänzbarkeit bei der technischen Konzeption berücksichtigen; keine stillschweigende Implementierung dieser Funktionen jetzt. Die vollständige ursprüngliche Rezeptkonzeption bleibt verbindliche Referenz.

## Quellen- und Dokumentationsstatus
- Quelle: genehmigte Fachkonzeption AP-04 und Genehmigung in dieser Unterhaltung. 40 Anforderungen plus 4 Detailentscheidungen (nicht zusätzlich gezählt). Gesamt bislang 156 fachlich genehmigte Anforderungen.
- Bezug: NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md (libfile_6e2ed3f95b088191bb75d9a2c7c3c2d6), NutriTrack_AP02_Genehmigte_Fachkonzeption.md (libfile_7790995e85e081919827848fb8babbb9), NutriTrack_AP03_Genehmigte_Fachkonzeption.md (libfile_51c3156c37a08191b1b35698dbc83168).
- Führende Projektquellen mabsam51/nutritrack, main, am 19.12.2026 lesend geprüft: AGENTS.md fe49c25adac1b9c0167ace08caed162578f02138, PROJEKTSTATUS.md 14ccb0038dff783781d2691d597938edff95e0b1, ROADMAP.md 838d1ea8e8e1d307fd3b2c96886f0da39211abd0, PFLICHTENHEFT.md 8b031952ae69c486b178301ca08b04a3a26739b5, TESTPLAN.md e3ec340002f087d2c190bdbae52a3080c92210cc.
- PROJEKTSTATUS.md enthält Release 0.4.2-b006 und MK-Regeln; ROADMAP.md noch vor PROD-Freigabe dokumentierten Stand. Roadmap/Zielversion gesondert entscheiden und nachführen. Originaldokument unverändert in Git sichern, im Pflichtenheft referenzieren und PROJEKTSTATUS.md ergänzen. Git-Aktionen gesondert genehmigungspflichtig.
- Nächste Fachkonzeption AP-05: Datenintegrität, Versionsreferenzen und Abhängigkeiten, Speicherung/Bilder, Migration, Backup/Restore, Integration und Schutzprüfungen. Konkrete technische Machbarkeit anschließend überprüfen; keine Freigabe zur Schema- oder Codeänderung.
