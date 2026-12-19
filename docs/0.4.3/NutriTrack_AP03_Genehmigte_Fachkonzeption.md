# NutriTrack – genehmigte Fachkonzeption AP-03: Gerichtszusammenstellung und persönlicher Verzehr
Stand: 19.12.2026
Status: Fachlich genehmigt. Eigenständiges Originalquellen-/Übergabedokument mit genehmigtem Anforderungskatalog und Genehmigungswortlaut. Noch nicht in das führende Git-Repository übernommen; keine Implementierungs-, Git- oder Bereitstellungsfreigabe.

## Genehmigungswortlaut
> Ich genehmige die vollständige Fachkonzeption AP-03 einschließlich aller 46 Anforderungen und der empfohlenen Detailfestlegungen Z01 bis Z04. Bereite die verbindliche Dokumentation vor und fahre mit AP-04 – Gerichte- und Rezeptmanager fort.

## Kontext
Erste Ausbaustufe des Gerichte- und Rezeptmanagers, auf Basis der veröffentlichten Version 0.4.2-b006. AP-01/UI und AP-02 bereits fachlich genehmigt und separat gesichert. Die genaue Zielversion und Änderung der verbindlichen Entwicklungsreihenfolge sind noch nicht genehmigt. Die bestehenden historischen Daten, Schutzmechanismen, Backup/Restore, PS-01 bis PS-15 und die inzwischen verbindlichen MK-01 bis MK-15 bleiben gültig.

## Anforderungskatalog AP-03 (Originalkennungen)
| ID | Fachliche Anforderung |
|---|---|
| AP03-01 | Neue Gerichte direkt aus einer Mahlzeit anlegen. |
| AP03-02 | Bestehende Gerichte über dieselbe Erfassungsmaske verwenden. |
| AP03-03 | Zubereitung dem gewählten Datum und der gewählten Mahlzeit zuordnen. |
| AP03-04 | Gerichtsbezeichnung vor der endgültigen Buchung verlangen. |
| AP03-05 | Mit der Zutatenerfassung auch ohne bereits festgelegte Gerichtsbezeichnung beginnen können. |
| AP03-06 | Zutaten aus der bestehenden Lebensmitteldatenbank auswählen. |
| AP03-07 | Produktsuche, Favoriten und zuletzt verwendete Produkte anbieten. |
| AP03-08 | Fehlende Lebensmittel direkt anlegen können, ohne den Gerichtsentwurf zu verlieren. |
| AP03-09 | Zutaten hinzufügen, bearbeiten und entfernen können. |
| AP03-10 | Mengen und produktspezifische Einheiten unterstützen. |
| AP03-11 | Ausschließlich gültige Mengenumrechnungen verwenden. |
| AP03-12 | Zutatenbilder als Thumbnails darstellen. |
| AP03-13 | Gemeinsame vergrößerte Bildvorschau verwenden. |
| AP03-14 | Gesamtnährwerte automatisch berechnen und anzeigen. |
| AP03-15 | Änderungen der Zutaten unmittelbar in der Berechnung berücksichtigen. |
| AP03-16 | Fehlende Nährwerte und unvollständige Gesamtsummen entsprechend kennzeichnen. |
| AP03-17 | Dezimalkomma und Dezimalpunkt unterstützen. |
| AP03-18 | Entwurf automatisch dauerhaft zwischenspeichern. |
| AP03-19 | Entwürfe nach Verlassen oder erneutem Öffnen der App wieder aufnehmen können. |
| AP03-20 | Entwürfe bewusst verwerfen können. |
| AP03-21 | Entwürfe nicht als Verzehr im Tagebuch verbuchen. |
| AP03-22 | Auswahl zwischen Gewichts- und Portionsberechnung ermöglichen. |
| AP03-23 | Berechnungsmethode während der Erfassung wechseln können. |
| AP03-24 | Küchengefäße entsprechend AP-02 auswählen und berücksichtigen. |
| AP03-25 | Fertiges Nettogewicht automatisch berechnen. |
| AP03-26 | Direkte Nettogewichtseingabe ohne Gefäß ermöglichen. |
| AP03-27 | Persönlich verzehrtes Nettogewicht erfassen. |
| AP03-28 | Gesamtportionszahl und persönlichen Portionsanteil erfassen. |
| AP03-29 | Teilportionen unterstützen. |
| AP03-30 | Ungültige, negative oder über der Gesamtmenge liegende Verzehrangaben verhindern. |
| AP03-31 | Persönlichen Anteil an allen verfügbaren Nährwerten berechnen. |
| AP03-32 | Persönliche Verzehrnährwerte vor der Speicherung anzeigen. |
| AP03-33 | Verzehr erst nach bewusster Speicheraktion im Ernährungstagebuch berücksichtigen. |
| AP03-34 | Gespeicherten persönlichen Verzehr jederzeit ändern können. |
| AP03-35 | Bei Änderungen den bestehenden Tagebucheintrag aktualisieren und Doppelbuchungen verhindern. |
| AP03-36 | Keine verpflichtende Kennzeichnung „Mahlzeit abgeschlossen“ verlangen. |
| AP03-37 | Optionales Gerichtsfoto einschließlich Thumbnail und Bildvorschau ermöglichen. |
| AP03-38 | Gericht per optionaler Checkbox dauerhaft im Gerichte- und Rezeptmanager speichern können. |
| AP03-39 | Persönlichen Verzehr von der wiederverwendbaren Gerichtsvorlage getrennt halten. |
| AP03-40 | Gespeicherte Rezepte mit ihren Zutaten, Mengen und geeigneten Referenzdaten vorbelegen. |
| AP03-41 | Referenz-Endgewicht bei Wiederverwendung ausdrücklich bestätigen oder korrigieren lassen. |
| AP03-42 | Gespeicherte Rezeptvorlagen nicht unbeabsichtigt durch eine neue Zubereitung verändern. |
| AP03-43 | Änderungen wahlweise nur für die Zubereitung, als Rezeptaktualisierung oder als neue Variante speichern. |
| AP03-44 | Historische Nährwerte, verwendete Gefäßgewichte und Berechnungsgrundlagen schützen. |
| AP03-45 | Bestehenden Navigationsschutz sowie beide Designs und Darstellungsdichten berücksichtigen. |
| AP03-46 | Alle Funktionen offline bereitstellen. |

## Genehmigte Detailentscheidungen
| ID | Genehmigte Festlegung |
|---|---|
| Z01 | Zusätzliche Schnellfunktion zur automatischen Addition des Nachschlags anbieten. |
| Z02 | Bereits jetzt mehrere offene Gerichtsentwürfe ermöglichen, auch für dieselbe Mahlzeit. |
| Z03 | Checkbox bei einem neuen Gericht standardmäßig nicht gesetzt. |
| Z04 | Bei gültigen Mengen und Produktzuordnungen das Speichern mit klar gekennzeichneten unvollständigen Nährwertsummen erlauben. |

## Genehmigter fachlicher Bedienungs- und Berechnungskontext
- Neue oder wiederverwendete Gerichte in derselben Maske erfassen. Einstieg über Pluszeichen der gewünschten Mahlzeit. Zubereitungsanleitung und dauerhafte Rezeptanlage sind keine Voraussetzungen für die Tagebuchbuchung.
- Zutaten aus der Produktdatenbank mit tatsächlich verwendeten Mengen, produktspezifischen Einheiten, Bildern, Suche/Favoriten/zuletzt verwendet. Fehlende Umrechnungsfaktoren nicht durch pauschale Gleichsetzung von g und ml ersetzen. Nährwerte ausschließlich anhand der Produktdaten berechnen; unbekannt nicht als Null interpretieren.
- Entwurf umfasst Datum/Mahlzeit, Gerichtsname (sofern bereits eingegeben), Zutaten/Mengen/Einheiten, Gefäßauswahl, Gewichts- oder Portionsangaben, optionales Gerichtsfoto, Auswahl zur dauerhaften Gerichtespeicherung. Mehrere offene Entwürfe je Mahlzeit gemäß Z02 möglich. Nach App-Verlassen wieder aufnehmen; nur ausdrücklich verwerfen. Ein Entwurf ist kein Tagebucheintrag. Erst bewusste Speicherung bucht den persönlichen Verzehr.
- Gewichtsberechnung: G netto = G brutto − G Gefäß, Anteil = G verzehrt / G netto. Direkte Nettogewichtseingabe ohne Gefäß möglich. K02/K03 AP-02 gelten: neue Gerichte keine Gefäßvorauswahl, gespeicherte Gerichte ursprünglich hinterlegtes Gefäß vorauswählen, sofern vorhanden und änderbar.
- Portionsberechnung: Anteil = selbst verzehrte Portionen / Gesamtportionen; Teilportionen unterstützt. Beide Methoden sind alternativ, Wechsel möglich. Sämtliche verfügbaren Gesamtnährwerte werden mit dem jeweiligen Anteil multipliziert. Pro 100 g fertiges Gericht nur bei gültigem Endgewicht. Gewichts-/Portionsanteil setzt ausreichend gleichmäßige Verteilung voraus. Getrennte Speisen als getrennte Gerichte erfassbar.
- Referenzbeispiel: 400 g passierte Tomaten, 400 g Pasta, 30 g Tomatenmark, 40 g Hafermilch, 10 g Parmesan = 880 g Zutaten; 2385 g brutto minus 1000 g Gefäß = 1385 g netto; 385 g Verzehr = ca. 27,80 %. Nachschlag 150 g ergibt 535 g und ca. 38,63 %. Keine erfundenen Produktnährwerte. Nachschlag über Schnellfunktion addieren oder Verzehr direkt ändern; vorhandenen Tagebucheintrag aktualisieren, keine Doppelbuchung, keine automatische Rezeptänderung.
- Bewusste Checkbox bei neuem Gericht standardmäßig aus (Z03). Vorlagen speichern die Zutaten und Referenzdaten, nicht den persönlichen Verzehr. Neues Endgewicht bestätigen oder korrigieren. Bei erneutem Kochen Standard: nur aktuelle Zubereitung speichern; optional Vorlage bewusst aktualisieren oder als neue Variante speichern. Historischer Verzehr bleibt von Änderungen unberührt.
- Unvollständige Nährwerte gemäß Z04 sichtbar kennzeichnen; gültige Mengen und Produktzuordnungen voraussetzen. Umfangreiche Restmengenverwaltung und mehrtägiger Verzehr vorerst im Way Ahead, nicht parallele Entwürfe (bereits genehmigt).
- Die visuellen Bedienungsentwürfe sind keine Datenbankverbindung und keine verbindliche Pixelvorgabe. Kompakte Gestaltung gemäß UI-01–UI-12.

## Quellen- und Dokumentationsstatus
- Quelle: genehmigte Fachkonzeption AP-03 und Genehmigung in dieser Unterhaltung. 46 Anforderungen, vier Detailentscheidungen (nicht zusätzlich gezählt).
- Bezug: NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md (libfile_6e2ed3f95b088191bb75d9a2c7c3c2d6), NutriTrack_AP02_Genehmigte_Fachkonzeption.md (libfile_7790995e85e081919827848fb8babbb9). Gesamt 116 fachlich genehmigte Anforderungen.
- Führende Projektquellen mabsam51/nutritrack, main, am 19.12.2026 lesend geprüft: AGENTS.md fe49c25adac1b9c0167ace08caed162578f02138, PROJEKTSTATUS.md 14ccb0038dff783781d2691d597938edff95e0b1, ROADMAP.md 838d1ea8e8e1d307fd3b2c96886f0da39211abd0, PFLICHTENHEFT.md 8b031952ae69c486b178301ca08b04a3a26739b5, TESTPLAN.md e3ec340002f087d2c190bdbae52a3080c92210cc.
- PROJEKTSTATUS.md enthält inzwischen die PROD-Veröffentlichung 0.4.2-b006 und die verbindlichen MK-Regeln; ROADMAP.md enthält noch den historischen vor der PROD-Freigabe dokumentierten Status. Nachführung der Roadmap und Versionszuordnung nach gesonderter Entscheidung. Originaldokument unverändert in Git sichern, im Pflichtenheft referenzieren und PROJEKTSTATUS.md nachführen. Git-Aktionen gesondert genehmigungspflichtig.
- Nächste Fachkonzeption AP-04, anschließend AP-05. Bestehende langfristige Rezeptplanung erhalten. Technische Speicherung, Datenbankmigration, Integrations- und Schutzprüfungen gesondert behandeln.
