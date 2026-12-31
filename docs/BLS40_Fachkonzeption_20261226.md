# NutriTrack – BLS 4.0: Fachkonzeption und lesende Vorprüfung
26.12.2026 · Projekt Nährwerte Scanner
Auftraggeber möchte nun BLS 4.0 einbauen. Fachliche Grundsatzentscheidungen vom 22./23.12. bleiben unverändert. Technische Detailfestlegungen und isolierter Machbarkeitsnachweis zur konkreten Freigabe; keine Implementierung in der App, Versionsänderung, Migration, Git-Veröffentlichung oder personenbezogene Datenverarbeitung in diesem Schritt.

## BLS-01 – Originalquelle und Datenprüfung (durchgeführt)
Projektquelle BLS_4_0_2025_DE.zip, SHA-256 12b7a6ba62807ec9b301eb276f897dc85f99b2292311618dec3749a12d984c91 (Integritätsnachweis 23.12.). Unveränderte Originaldateien: Haupt-XLSX, zweisprachige Komponenten-XLSX, Herstellerdokumentation PDF (Dezember 2025). Aktuelle XLSX-Lesung mit Python/openpyxl: 7.140 vollständige, eindeutige BLS-Kennungen, keine namensgleichen deutschen Bezeichnungen; 418 Spalten (3 Identifikation, 138 × 3 Wert/Herkunft/Referenz, 1 Hinweis). 138 eindeutige Komponentencodes stimmen exakt mit dem Komponentenverzeichnis überein. 985.320 Wertzellen; 869.501 numerisch, 115.819 nicht numerisch:
- 110.083 fehlend „-“; 59 leere Zellen;
- 1.806 TR; 2.733 <LOD; 746 <LOQ; 392 <LOD or <LOQ.
Alle numerischen Komponenten endlich und nicht negativ; bei den zwölf Standardnährstoffen keine Werte oberhalb 100 g/100 g (Energie ausgenommen). Das ist eine Struktur-/Bereichsprüfung und keine unabhängige ernährungswissenschaftliche Verifikation sämtlicher Werte.
Bezug aller Mengen: 100 g **essbarer Anteil**. Kein pauschales Gewicht für Stück/Portion, kein 100-ml-Bezug aus der Quelle ableiten.
Isolierter JSON-Konvertierungsversuch im Arbeitsspeicher: alle 7.140 Datensätze/138 Komponenten, Originalwerte, nichtnumerische Marker, Datenherkunft, Referenzen, Hinweis, deutsche und englische Namen sowie 12 Schlüsselzuordnungen erhalten; gzip/JSON-Rundlauf erfolgreich. Nicht als implementierter Datenimport oder veröffentlichter Katalog ausgeben.
Gemessene Prototypgrößen: deutscher Suchindex Code/Name 361.310 Byte JSON, 91.248 Byte gzip; 12-Werte-Testkatalog 759.668 Byte JSON, 264.996 Byte gzip; vollständiger Detailkatalog (einschl. Herkunft/Referenz und Standardzuordnung) 46.801.324 Byte JSON bzw. 4.159.835 Byte gzip. Das sind Testserialisierungen, keine gemessenen öffentlichen Abrufzeiten oder garantierte HTTP-Kompression.

## BLS-02 – Zuordnung der bestehenden NutriTrack-Standardnährstoffe
| App-Schlüssel | BLS-Code | Einheit je 100 g | Numerisch / 7140 |
|---|---|---|---:|
| energy_kcal | ENERCC | kcal | 7140 |
| energy_kj | ENERCJ | kJ | 7140 |
| protein_g | PROT625 | g | 7117 |
| carbohydrates_g | CHO | g | 7140 |
| fat_g | FAT | g | 7112 |
| fiber_g | FIBT | g | 7087 |
| sugar_g | SUGAR | g | 7140 |
| salt_g | NACL | g | 7140 |
| polyols_g | POLYL | g | 6819 |
| saturated_fat_g | FASAT | g | 7117 |
| monounsaturated_fat_g | FAMS | g | 6981 |
| polyunsaturated_fat_g | FAPU | g | 7102 |

Werte direkt übernehmen, Salz nicht neu aus Natrium berechnen, Energie nicht neu aus Makros berechnen. SUGAR Gesamtzucker, nicht freier Zucker. Numerische Null als vorhandenen Wert speichern; nichtnumerische Angaben als unbekannt (JSON null), niemals als Zahl 0; Marker, Herkunft und Referenz separat erhalten. Keine Nachschätzung. Genauigkeit intern erhalten, erst Anzeige wie bisher runden. Weitere 126 Komponenten im externen Bestand vollständig erhalten, in aufklappbarer Detailübersicht vorgesehen; technische Abbildung in vorhandenen Zusatznährstoffen und lokaler Quellenstruktur vor Freigabe prüfen, keine neue Zielwertlogik. 

Originalstichprobe F503100 Banane roh: 79 kcal, 335 kJ, Eiweiß 1,319 g, KH 15,89 g, Fett 0,4 g, Ballaststoffe 2 g, Zucker 13,89 g, Salz 0,0013 g je 100 g essbarer Anteil. C133000 Hafer Flocken: 348 kcal, 1465 kJ, Eiweiß 13,22 g, KH 53,3 g, Fett 6,65 g, Ballaststoffe 10,983 g, Zucker 0,74 g, Salz 0,00495 g. BLS-Datensatz nicht gegen Herstellerwert austauschen.

## BLS-03 – Herkunft, Lizenz und Kennzeichnung
Offizielle Downloadseite (am 26.12.2026 erneut geprüft): https://blsdb.de/download. CC BY 4.0, Herausgeber Max Rubner-Institut; https://creativecommons.org/licenses/by/4.0/. Zitierung: Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0 – Deutsche Nährstoffdatenbank. Karlsruhe. DOI: 10.25826/Data20251217-134202-0. Die beigefügte Dokumentation S.24 verwendet eine allgemeinere Nutzungsformulierung; die expliziten Lizenzangaben der Downloadseite beachten. Aufbereitung (Formatumwandlung, Index, Zuordnung und unbekannte Werte) benennen. BLS-Kennung, Version, Quelle, Lizenz, Original-DOI und tatsächliche Änderungen dauerhaft nachvollziehbar machen. Keine behauptete Herstellerangabe, kein amtliches Logo oder suggerierte Unterstützung.
Gemeinsames schlichtes Icon „BLS / 4.0“, keine individuellen BLS-Bilder; Farbgebung orientiert sich am offiziellen Auftritt, konkretes Design noch gesondert vorzulegen. Persönliche Bilder nur nach freiwilliger Übernahme, Quellenkennzeichnung bleibt.

## BLS-04 – Datenspeicherung und Zugriff (Umsetzungsvorschlag)
Separat versioniertes statisches GitHub-Repository/GitHub Pages für öffentliche BLS-Daten, keine persönlichen Daten, keine Anmeldepflicht und kein API-Schlüssel. Erzeugung aus Original-XLSX reproduzierbar, unveränderte Quellversion/Prüfsumme, öffentliches Manifest mit Schema-/BLS-Version, Zahl der Einträge, Prüfsummen, Lizenz und Quelle. Kompakter deutschsprachiger Suchindex, Detaildateien nach Codegruppen/Chunks; tatsächliche Größen und Abrufverhalten auf iPhone prüfen. Index nur beim expliziten BLS-Aufruf abrufen, vorzugsweise lokal im Arbeitsspeicher suchen, keine Übermittlung des Suchtexts an einen Server. Kein automatischer Vollbestand-Download oder dauerhafte Komplettablage im IndexedDB; keine automatische Service-Worker-Precache des BLS-Bestands. Optionaler begrenzter Cache nur nach gesonderter Konzeption. Bei Lade-/Integritätsfehler keine falsche Buchung, verständliche Anzeige. Externe Katalogversionen unveränderlich vorhalten; kontrollierter Versionswechsel, kein Überschreiben bereits verwendeter Werte. Öffentliche Bereitstellung separat freigabepflichtig.

## BLS-05 – Bedienablauf (Grundsatz genehmigt, Details vorgeschlagen)
1. Tagebuch / Lebensmittel, Gerichte/Zutaten und Rezeptbearbeitung: eigene Produkte bleiben erste Auswahl. Separate Aktion „Im BLS suchen“; Suchbegriff mitnehmen, aber Datenbestände nicht mischen.
2. Ergebnisname und Zubereitungszustand exakt aus BLS-Bezeichnung, BLS-Symbol/Code, kurze Nährwerte je 100 g, vollständige Details optional. Wort-/Teilwortsuche, Umlaute und eindeutige Code-Suche; rohes/gegartes Produkt nicht zusammenlegen. Kein automatischer Trefferimport.
3. Ausgewählten BLS-Datensatz im normalen Mengenworkflow verwenden; g/kg, keine erfundenen Stück-, Portions- oder Volumenfaktoren. Bei persönlicher Übernahme können nach vorhandenen Regeln eigene Einheiten und Fotos ergänzt werden.
4. Normale Buchung bzw. Zutatenübernahme ohne automatisches Stammdatenprodukt. Freiwillige separate Aktion „In meine Produkte übernehmen“ (standardmäßig nicht ausgewählt), Dublettenprüfung anhand BLS-Code+Version sowie persönlicher Kriterien. Keine automatische Änderung vorhandener persönlicher Produkte. Historien/Snapshots bleiben davon unabhängig.
5. Ohne Netz: externe Suche verständlich nicht verfügbar; bereits gebuchte Daten, Entwürfe, Rezeptversionen und persönliche Produkte bleiben offline nutzbar und berechenbar. Nicht begonnene Suchvorgänge verursachen keine Buchung.

## BLS-06 – Technischer Integritätsbefund und nächste Prüfphase
Lesender Abgleich mit GitHub develop/0.4.4 (b012-Referenz). js/database.js: DB7, 13 Stores. js/diary-data.js: createSnapshot setzt food.id und exakt zugeordneten nutrient.foodId voraus; changeDiary hat aktuelle lokale Produkt-/Nährwertprüfungen; validIngredientBase und isIndependentDiaryDay nutzen strenge Schlüssel- und Datentypprüfungen. Auch die Rezept-/Zutateneditoren verwenden createSnapshot und lokale Daten. Neue externe Quelle/Metadaten können nicht sicher durch bloße Erweiterung dieser Objekte oder durch eine frei erfundene Produkt-ID eingeführt werden. Historische BLS-Snapshots müssen als bewusst unterstützter Typ mit vollständigem Nährwertbezug, Mengen-/Einheitenbasis und Version/Quelleninformation abbildbar sein, ohne persönliche Stammdatensätze vorzutäuschen.
Vor App-Implementierung isolierter, synthetischer Machbarkeitsnachweis:
- sichere Typ-/ID-Strategie, Kollisionen lokale IDs vs BLS, deterministische Quellenkennung; direkter Buchungs-, Zutaten-, Entwurfs-, Rezept- und Versionspfad ohne persönliches Stammdatenprodukt; bewusste Übernahme separat.
- nachhaltige lokale Snapshot-Daten, unbekannt/Null/Qualifikatoren, alle benötigten Nährwert-/Quelleninformationen; keine Netzabhängigkeit historischer Berechnung.
- Validierung, Bearbeitung, Duplikat, Löschung/Historie, Bilder/Platzhalter, Produktdatenaustausch, Backup/Restore, Offline, Transaktionen, abgelöste/persistierende Altclients und unabhängige alte Restore-Validatoren. Bestehende Schutzregeln F-007, historische Integrität, strikte Backupprüfung und alle genehmigten Datenanforderungen nicht abschwächen.
- DB7, 13 Stores, Format 1 und beide 512-MiB-Grenzen zunächst als Bestandsschutz behandeln, nicht als vorweggenommene Kompatibilitätsentscheidung. Bei nicht sicher nachweisbarer Altclientkompatibilität kontrollierten Migrationsvorschlag mit isoliertem Nachweis und gesonderter Auftraggeberfreigabe vornehmen. Keine spontane Migration, keine produktiven Daten.
- Quelldatenaufbereitung reproduzierbar testen: 7.140 eindeutige Codes, 138 Komponenten, alle 985.320 Werte und Quellen, Null/Marker, Beispiele, vollständige referenzielle Abdeckung, Hashes/Manifest, korrupte Datei, Version, Offline, häufige Suchbegriffe/Umlaute, roher vs gegarter Zustand, iPhone-Performance.
- App-Handbuch, Kontexthilfe, PDF und Quellenhinweise konsistent. Die Nutzeroberfläche bleibt in deutscher Sprache; Codex-Aufträge englisch.

## BLS-07 – Reihenfolge und Freigabevorschlag
1. Vorbereitende Daten-/Lizenzprüfung und isolierter Konvertierungsversuch abgeschlossen.
2. Fachliche Details bestätigen, dann gezielter Codex-Auftrag zum isolierten Machbarkeitsnachweis (Stufe 4 wegen Persistenz/Altclients/Restore; GPT-6.3 Astra angemessene hohe Denkleistung oder nachweislich gleichwertige Alternative, aktuelle Einstellung nicht verifizierbar). Erst nach Nachweis und ggf. gesonderter Migrationsentscheidung implementieren.
3. Geplante 0.4.5-b001-Bedienkorrekturen (Speicheraktionen, Referenzgewicht-Bezeichnung, Menü „Offene Entwürfe“, Fußnavigation „Tagebuch“) weiter getrennt führen. 0.5.0 als vorgeschlagener BLS-Meilenstein, keine Versionsgenehmigung unterstellen. 
4. Isoliert umsetzen, technisch prüfen, externe Sicherung, gesonderte Git-, TEST- bzw. risikoorientierte PROD-Freigaben und praktische Abnahme. Keine Auswirkungen auf PROD bisher.

Bezüge: NutriTrack_Roadmap_BLS_Festlegungen_20261222.md; NutriTrack_BLS_Bedienkonzept_Nachtrag_20261222.md; NutriTrack_BLS_und_Bedienkorrektur_20261223.md; NutriTrack_Abnahme_b012_und_Fortsetzung_20261226.md; NutriTrack_Bediennachtrag_045_20261226.md. In führende Git-Dokumentation nach expliziter Freigabe überführen.
