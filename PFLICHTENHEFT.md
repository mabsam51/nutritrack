# NutriTrack – Pflichtenheft 1.0

## 0.4.6-b002 · Verbindliche Präzisierung T4-OPT-F01

F01 verlangt die Übereinstimmung der Buildkennung mit der Startprüfung. Kompatible ältere Sicherungen bleiben lesbar. F02 verlangt, bei unverändertem Speichern auch bei anderer Feldreihenfolge keine neue Version zu erzeugen. Wird für ein persönliches BLS-Produkt eine neue Version benötigt, dürfen die 126 zusätzlichen automatisch übernommenen BLS-Werte aus dem Altbestand nicht mitkopiert werden. Eigene Ergänzungen, historische Versionen, Buchungen und die gesondert prüfbare Quelle mit 138 Werten bleiben erhalten.

## 0.4.6-b002 · BLS-Anzeigepräzisierung

| Anforderung | Verbindliches Verhalten |
| --- | --- |
| OPT-01 | Bei BLS-Produkten ohne persönliches Produktbild einheitlicher, als BLS gekennzeichneter Platzhalter in Suche, Detailansicht, Produktliste, Tagebuch und Zutaten; echte Bilder haben Vorrang. |
| OPT-02 | BLS-Originalansicht, Tagebuch, Gerichte und Zielübersicht auf die zwölf NutriTrack-Standardnährwerte beschränken. Keine redundante Übernahme der übrigen 126 Komponenten in neue persönliche Nährwertversionen. Bereits gespeicherte Grundlagen und Historien unverändert erhalten; amtliche 138-Komponenten-Grundlage samt Integritätsprüfung erhalten. Individuell erfasste weitere Nährstoffe außerhalb der automatisch generierten BLS-Schlüssel bleiben möglich. |

Kein Datenbankschema- oder Backupformatwechsel. Beide Sicherungsgrenzen sowie F-007 bleiben verbindlich.

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

Die Entscheidungen T3-E01 bis T3-E12 und alle Schutzgrenzen des konsolidierten Auftrags sind verbindlich. Format 2 wird unter 0.4.6-b001 mit appVersion 0.4.6 ausgegeben. DB8, Altlesbarkeit, Herkunftsprüfung, beide Grenzen und F-007 bleiben gemäß der T3-Spezifikation erhalten. Der in TEST bereitgestellte Stand ist praktisch noch abzunehmen.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## Verbindlicher lokaler Nachtrag T3 · BLS 4.0

Es gelten [BLS-01–07](docs/BLS40_Fachkonzeption_20261226.md), [T2-E01–10 und die Schnittstellen von T3](docs/BLS/T3.md) sowie die [Abnahmekriterien](docs/BLS/Nachweise.md). Direkte Nutzung ohne Produktpflicht, getrennte persönliche Fassungen und dauerhaft prüfbare Historien gelten für Tagebuch, Zubereitung, Rezepte und Entwürfe. Originalwerte, Qualifikationen, Bilder und bekannte Nullwerte erhalten. Keine ungefragte Übernahme oder Aktualisierung.

Für diesen lokalen Kandidaten ersetzen DB8 und Schreibformat 2 die bisherigen Versionsvorgaben. Format 1 bleibt Lesepfad für kompatible DB1–7-Archive. G1 bis G4, F-007, 13 Stores, zwölf exportierte Tabellen, beide unabhängigen 512-MiB-Grenzen, UI-045-01 bis -05 und der separate Produktaustausch bleiben verbindlich. Vor einer produktiven Nutzung ist eine eigene Freigabe erforderlich.

<a id="nt045-b001"></a>
## 0.4.5-b001 · Verbindlicher Nachtrag zur Bedienung

Der Nachtrag präzisiert die Bedienung ab diesem Entwicklungsstand. Die ursprünglichen Festlegungen und ihre Nachweise bleiben historisch erhalten.

| Anforderung | Verbindliches Verhalten |
| --- | --- |
| UI-045-01 | Im Tagebuch ersetzt die neue Anordnung die bisherigen Speicherpositionen aus K02. Direkt unter der vollbreiten Notiz stehen vor der Vorschau „Speichern“ und darunter „Hinzufügen & weiteres Lebensmittel“. Beide buchen genau einmal über dieselbe Validierung und Transaktion. Die erste Aktion kehrt zum Tag zurück, die zweite öffnet die Produktauswahl am gleichen Datum zur gleichen Mahlzeit. Beim Bearbeiten aktualisiert nur „Speichern“ die vorhandene ID. |
| UI-045-02 | Das optionale Rezeptfeld heißt „Gewicht des fertigen Gerichts ohne Gefäß (g)“. Feld, Berechnung, Brutto- und Nettogewicht sowie Tara bleiben bestehen. |
| UI-045-03 | „Offene Entwürfe“ ist direkt im Menü mit aktueller Anzahl einschließlich null und über die Suche verfügbar. Alle offenen Zubereitungen erscheinen unabhängig vom Tagebuchdatum mit Gericht, Datum, Mahlzeit und letzter Änderung, neueste zuerst. Fortsetzen öffnet denselben Entwurf. Verwerfen bleibt an Umfangsprüfung, Sicherheitsstufen, Bestätigungen und Konfliktschutz gebunden. Beim Aufruf nach Speichern, Buchen oder Verwerfen werden Liste und Zähler neu gelesen. Die Tagebuchübersicht bleibt erhalten. |
| UI-045-04 | Der untere Reiter heißt „Tagebuch“. „Heute“ im Datumswechsel, Routen, Datumsauswahl und Verlauf bleiben bestehen. |
| UI-045-05 | Bei der normalen Datensicherung erscheint erst nach erfolgreicher Prüfung genau eine Ausgabe. Mit Dateifreigabe heißt sie „ZIP teilen / in Dateien sichern“, sonst „ZIP speichern“. Abbruch lässt erneutes Teilen zu. Bei einem Fehler bleibt dieselbe Datei zum bewussten Speichern bereit. Kein automatischer Download. Andere ZIP-Wege bleiben getrennt. |

Keine neue Datenhaltung. NutriTrackDB 7, 13 Stores, zwölf exportierte Stores, Format 1 und je 512 MiB für ZIP und entpackten Inhalt bleiben bestehen. [Prüfnachweise](TESTPLAN.md#nt045-b001)

## 0.4.4-b012 · Genehmigte Änderung der Löschregel

[Der Nachtrag K01 bis K06](docs/0.4.4/B012.md) ist verbindlich. K04 ersetzt die bisherige pauschale Sperre bei Rezeptabhängigkeiten einschließlich G1-E06 ausschließlich für nachweislich eigenständige Grundlagen. Das historische Ergebnis sowie benötigte Bildketten bleiben erhalten. Unklare Zustände sperren die gesamte Löschung. Die nach erfolgreichem isoliertem Nachweis genehmigte DB7 behält alle 13 Stores und Backupformat 1 bei.

## 0.4.4-b011 · KI-Mahlzeitenschätzung

[B011-01 bis B011-09](docs/0.4.4/B011.md) sind verbindlich. Die Nährwertberechnung und das JSON-Schema bleiben erhalten. Die genehmigte physische IndexedDB-Version 6 schützt die dauerhafte Fotoablage gegen ältere DB5-Clients. Foto und Tagebuchverweis werden atomar gespeichert oder gelöscht.

<a id="nt044-b009"></a>
## 0.4.4-b007 bis b009 · Navigation, KI-Funktionen und Produktaustausch

Der [genehmigte Gesamtauftrag mit Formatbeschreibung](docs/0.4.4/B007-B009.md) ist verbindlicher Bestandteil dieses Pflichtenhefts. B007-01 bis B007-08 und AP11-01 bis AP11-12 gelten einschließlich aller Schutz- und Prüfanforderungen. Künftige KI-Funktionen sind im zentralen Menü, in der Suche und in der passenden gemeinsamen Handbuchquelle zu berücksichtigen. Keine Migration und keine Erweiterung der Vollsicherung um ein Austauschprofil.

<a id="nt044-b006"></a>
## 0.4.4-b006 · KI-Mahlzeitenschätzung und G4

| ID | Verbindliches Verhalten |
| --- | --- |
| B006-01 | Aus dem Tagebuch eine Schätzung zur gewählten Mahlzeit erfassen. Ein gemeinsamer Eintrag ohne Anlage von Produkten oder Rezepten. |
| B006-02 | Getrennte lokale Bildgruppen für Essen und Speisekarte. Kamera, Mehrfachauswahl, Optimierung, Vorschau, Entfernen und optionale Angaben. Fotos bleiben vorübergehend im Editor. Die Weitergabe erfolgt durch den Anwender. |
| B006-03 | Separat kopierbarer englischer Prompt für die Vollportion. Wiederholte Ansichten zusammenführen und enthaltene Beilagen einmal berücksichtigen. Striktes JSON 1 mit sechs Nährwerten und deutschen Namen und Hinweisen. |
| B006-04 | Typ, Schema, Kennungen, Zahlen, Nullwerte und erforderliche Felder prüfen. Vorschau, manuelle Korrektur, Hinzufügen, Entfernen und Abbruch. Buchung erst nach ausdrücklicher Übernahme. |
| B006-05 | Je Bestandteil Prozent mit Standard 100 oder Gramm bei bekanntem serviertem Gewicht. Eine gemeinsame Buchung mit aufklappbaren Bestandteilen und revisionsgeschützter Korrektur. |
| B006-06 | Kennzeichnung als KI-Schätzung im Tagebuch und optionalen PDF-Anhang. Sechs berechnete Nährwerte in der bestehenden Bilanz und den Berichten. Die gespeicherten Vollwerte, Anteile, Angaben zur Schätzsicherheit und Hinweise bilden die eigenständige Momentaufnahme. |
| B006-07 | Gemeinsames integriertes Handbuch und PDF-Handbuch mit direkter Kontexthilfe. |
| B006-08 | Optional bestätigte Referenzkarte, Lineal bzw. Maßstab oder individuell gemessener Gegenstand. Referenzdaten und Hinweise beim Kopieren ergänzen. |
| B006-09 | Offline-A4-PDF mit 85,60 × 53,98 mm Kartenmaß, logoähnlicher Vektordarstellung des NutriTrack-Symbols, Skala, Schnittmarken und 100-mm-Kontrollstrecke. |

G4 genehmigt die kontrollierte physische Version 5. NutriTrackDB, 13 Stores, Schlüsselpfade, lokale Generation, Format 1, zwölf exportierte Stores und beide 512-MiB-Grenzen werden erhalten. Der Browser schließt alte DB4-Schreibclients nach erfolgreicher Migration aus. Format-1-ZIPs melden ihre tatsächliche DB-Version. Altdaten der Versionen 1 bis 4 bleiben gemäß den bisherigen Kompatibilitätsregeln unterstützt. Schätzungen werden ausschließlich als DB5-Daten wiederhergestellt und rechnerisch geprüft. F-007, Revisionsschutz, G1 bis G3 und die unveränderten Bildreferenzen bleiben verbindlich. Der b006-Prompt verwendet gerade JSON-Anführungszeichen und ergänzt eine getrennte Sektion für Referenzdaten, Bildgruppen und Nutzereingaben. Der englische Inhalt bleibt ansonsten erhalten.

## 0.4.4-b005 · B005-01 bis B005-05

Tages-, Wochen- und Monatsberichte zeigen ausschließlich Energie (kcal), Eiweiß, Fett, Kohlenhydrate, Ballaststoffe und Salz (jeweils g). Die A4-PDF nutzt einheitliche Tabellen. Historisch hinterlegte Ziele, Toleranzen und Verläufe bleiben erhalten. Diagramme und der nach Datum und Mahlzeiten gegliederte Anhang mit Verzehrmengen und den sechs Werten sind optional. Fehlende Werte erscheinen als Gedankenstrich, bekannte Mindestwerte mit ≥. Der Statistikabschnitt des integrierten und des PDF-Handbuchs verwendet dieselbe Quelle. Berichtsauswahl, Monatsvorauswahl, fachliche Berechnung, Datenbank und Backupformat bleiben unverändert.

## 0.4.4 · Verbindliche Ergänzung

Für AP-06 bis AP-09 gelten der [genehmigte Gesamtauftrag](docs/0.4.4/Gesamtauftrag.md) mit allen Einzelanforderungen, die [Fachkonzeption und Nachweismatrix](docs/0.4.4/Fachkonzeption.md) und die Handbuchpflicht in AGENTS.md. Direkterfassung im bestehenden Editor, getrennte Sicherungs- und KI-Abläufe, Statistik mit lokaler PDF und integriertes Handbuch bilden den aktuellen Umfang. Die ursprünglichen 208 Anforderungen, 19 Detailentscheidungen und G1 bis G3 bleiben erhalten. Keine Änderung an DB 4, 13 Stores, Format 1, zwölf exportierten Stores oder den beiden 512-MiB-Grenzen.


<a id="b012"></a>
## 0.4.3-b012 · Kompakte Darstellung

- **B012-01** Das Tagebuch zeigt Wochentag und direkt änderbares Datum am Anfang der Ansicht. Darunter folgen „Vorheriger Tag“, „Heute“, „Nächster Tag“ und anschließend die Tagesbilanz. Die Schaltflächen dürfen bei Platzmangel umbrechen. Der aktuelle Tag wird weiterhin lokal ermittelt.
- **B012-02** Kompakt verwendet zentral kleinere Schrift, Innenabstände und Zeilenabstände. Die Standarddichte ist weiter verfügbar. Eingabefelder skalieren mit der Schrift und haben mindestens 16 px Schriftgröße. Die 44 px Mindesthöhe regulärer Schaltflächen, sichtbarer Fokus und die Bildvorschau bleiben erhalten.

Datenbankstruktur, Format 1 und fachliche Berechnungen bleiben unverändert.

## 0.4.3-b011 · Ergänzungen zum Tagebuch und zur Rezeptverwaltung

Genehmigt im gebündelten Auftrag vom 20.12.2026. Die 208 Anforderungen, 19 Detailentscheidungen und G1 bis G3 bleiben erhalten. Es gelten weiterhin DB4 mit 13 Stores, Format 1 mit zwölf exportierten Stores, beide Grenzen von 512 MiB und die bestehenden Schutzregeln.

| ID | Verbindliches Verhalten |
| --- | --- |
| B011-01 | Fehlende optionale Werte erzeugen keinen pauschalen Warntext. Unbekannt, echte Null und Teilsummen bleiben unterscheidbar. Aggregation und Zielauswertung bleiben erhalten. |
| B011-02 | Den gewählten Eintrag aus seiner Momentaufnahme korrigieren. Zutaten, Einheiten, Name, Gefäß, Tara, Endgewicht, Portionen und Verzehr sind bearbeitbar. Nur die betroffene Buchung wird unter gleicher ID ersetzt. Nachschlag, Abbruch und Löschen bleiben möglich. |
| B011-03 | Die optionale Checkbox ist anfangs aus. Eine nachträgliche Übernahme erzeugt auf ausdrücklichen Wunsch eine unabhängige versionierte Vorlage ohne erneute Buchung. Doppelübernahme verhindern und vorhandene Vorlagen schützen. |
| B011-04 | Gemeinsame Eingabekomponenten für Zutaten, Einheiten, Fotos, optionale Kategorie, Beschreibung und Notizen sowie Referenzgrößen. Für den Verzehr ist die gewählte Grundlage verbindlich. Reine Vorlagen erfordern weder Verzehr noch Referenzgrößen. |
| B011-05 | Eine Verwaltung „Gerichte & Rezepte“, kurze Navigation „Rezepte“. Keine zusätzliche Entitätsklasse. |
| B011-06 | Jede neue Zutat startet mit leerer Suche und Menge sowie einer passenden Produkteinheit. Eingetragene Zeilen und die Rückkehr aus der Produktanlage bleiben geschützt. |

Die Buchung enthält bereits eine eigene Zubereitung. Sie wird getrennt von Vorlagen und deren Versionen bearbeitet. Weitere Angaben stehen optional in `details` des Entwurfs oder der Momentaufnahme. Die jeweils zweite Basis ist optional. Eingetragene Werte müssen gültig sein. Die Referenz `sourceDishId` am nachträglich angelegten Rezept verhindert doppelte Übernahmen. Sie ist eine Herkunftskennung und setzt den dauerhaften Bestand des Tagebucheintrags nicht voraus. Die eigene Rezept-ID und die Versionskennungen bleiben unabhängig. Bewusst duplizierte Varianten übernehmen die Herkunftskennung nicht. Bestehende Datensätze werden beim Öffnen nicht umgeschrieben.

<a id="g3"></a>
## 0.4.3-b009 · G3 · genehmigte Festlegungen

Wortlaut aus der Vorlage vom 19.12.2026. Der [Auftraggeber](PROJEKTSTATUS.md) hat die acht Festlegungen und die bedingte lokale Umsetzung bestätigt. Sie präzisieren E01 und G2-01, -03, -04, -06, -07 und -12. Die übrigen G1/G2-Entscheidungen, 208 Anforderungen und 19 Detailentscheidungen bleiben verbindlich. Die früheren Angaben zur DB3 beziehen sich auf b001 bis b008.

| ID | Festlegung |
|---|---|
| G3-01 | Isolierten Nachweis für physische DB-Version 4 genehmigen. Nur bei vollständig erfolgreichem Nachweis und gesondert ausdrücklich erteilter (auch bedingter) Implementierungsfreigabe in lokalen Korrekturbuild b009 übernehmen. DB3 als Vorgängerzustand, nicht automatischer Rückfallweg. |
| G3-02 | NutriTrackDB, 13 Stores, Schlüsselpfade und bestehende Datensätze/Blob-Bytes unverändert; kein neuer Store/Index, keine reguläre fachliche Umwandlung. Kontrollierte v3→4-, v2→4- und v1→4-Migration und frische DB4, gültige lokale Generation erhalten bzw. nach bisheriger Regel initialisieren. Sämtliche Schutzdaten, interne Sicherungen, Historien und unbekannte Altstrukturen wie bisher schützen. |
| G3-03 | Browserseitig alle tatsächlichen inkompatiblen niedrigeren Öffnungsversionen einschließlich b001 und b007/b008 sowie Worker ausschließen. Offene Verbindungen sicher schließen, laufende Transaktionen ordnungsgemäß abschließen oder zurückrollen; Blockierungs-/Abbruchfall ohne Teilmigration, verständliche Meldung, sichere Wiederholung. |
| G3-04 | Backupformat 1, zwölf exportierte Stores, zweimal 512 MiB, bestehender einfache ZIP-Bedienablauf und b008-Exportvalidierung unverändert. Tatsächliche DB4 im Manifest neuer Sicherungen, bekannte Versionskombinationen sauber validieren. Die frühere b001-Installation muss die unmodifizierte DB4-ZIP vor Wiederherstellung abweisen. Keine falsche Kennzeichnung als DB3. |
| G3-05 | Gültige ältere Format-1-ZIPs aus DB1, 2 und 3 einschließlich neuer DB3-Strukturen b007/b008 verlustfrei prüfen und in DB4 wiederherstellen. Keine Migration der Quell-ZIP erforderlich; Restore erhält lokale Generation, interne Archive und Sperrregeln. Neue DB4-ZIPs validieren und erneut einlesen. Alte DB3-ZIPs in historischer b001-App können nicht rückwirkend sicher gesperrt werden; ausdrücklich nur kompatiblen neuen Build verwenden. |
| G3-06 | Beschädigte Mahlzeitenzuordnung vor produktiver Schreibfreigabe feststellen und betroffene Schreib-/Restore-Vorgänge sperren. Originaldaten erhalten; weder stillschweigende Neuzuordnung, Löschung, Ersatz noch automatische Erzeugung einer Mahlzeit. Betroffenen Entwurf und fehlende Referenz verständlich melden. Bei bereits defekter DB Migration konservativ abbrechen bzw. klar gesperrten Diagnosezustand nachweisen; bei fehlerhafter ZIP vor Ersetzung ablehnen. Rohdatenverlust ausschließen. Falls ein sicherer Diagnose-/Rettungsweg nicht mit vorhandenen Mechanismen möglich ist, separate fachliche Entscheidung vor jeder Reparatur oder neuen Exportfunktion. Keine persönlichen Daten in Experimenten. |
| G3-07 | G2-08 bis 12, F-007, b008-Korrekturen, historische Berechnungen, atomare Buchungen, Referenz-/Löschschutz, Offline-Update und KI-Massenerfassung erhalten. KI-Prompt und Datenspezifikation nur bzgl. tatsächlich erforderlicher Versionskompatibilität nachführen; keine Erweiterung der Funktionen und keine Wiederholung unberührter Prüfungen. |
| G3-08 | PS-01–15/MK-01–15: b008 unverändert sichern, isolierte Nachweise mit Inventar und Prüfsummen; ggf. lokalen b009 gesondert kennzeichnen, vollständig wiederherstellbar sichern. Kein Downgrade, keine automatische Löschung, keine echte TEST-/PROD-Migration, kein Git-Commit/Push oder Veröffentlichung. Weitere Freigaben bleiben gesondert. |

**Zuordnungsregel.** Ein offener Entwurf darf einem erstmals angezeigten Tag vorausgehen. Fehlt der gespeicherte Tag, sind nur dessen definierte Standardkennungen zulässig. Existiert ein Tagesdatensatz, muss er zum Datum gehören und genau eine Mahlzeit mit dieser Kennung enthalten. Keine Ergänzung aus Standardwerten und kein Schreibzugriff bei fehlender oder mehrdeutiger Zuordnung. [Zuordnung zu Nachweisen](docs/0.4.3/NACHWEISMATRIX.md).

## Integration 0.4.3-b002 bis b007

[Zuordnung aller Anforderungen und Entscheidungen](docs/0.4.3/NACHWEISMATRIX.md) · [Prüfgrenzen](TESTPLAN.md#integration-043-b007). Maßgeblich bleiben die sechs genehmigten Originale unter docs/0.4.3. Historische Vorbehalte in diesen Quellen betreffen ihren ursprünglichen Stand.

- **Tagesansicht.** Stabile Standardkennungen für Frühstück, Mittag- und Abendessen, eigene Kennungen für die drei Snacks. Bestehende Tagesobjekte werden nicht migriert. Der Öffnungszustand gehört zur Ansicht. Die Verzehrzeit bestimmt die bestehende Anzeigereihenfolge. Die Dichte ist unabhängig vom Design als Einstellung gespeichert.
- **Stammdaten.** In categories liegen vessel und recipe-category. Gefäßleergewichte sind positive Grammwerte. Das beim Kochen verwendete Leergewicht ist Teil der Zubereitung. Ein später fehlendes Gefäß wird nicht durch ein ähnlich benanntes ersetzt. Die tatsächliche Ausbeute folgt aus Brutto minus Tara, direktem Netto oder der angegebenen Portionszahl, niemals aus der Rohmasse.
- **Zustände.** preparations enthält offene preparation-draft-v1-Datensätze. Auch unvollständige Texteingaben sind zulässig. Erst die Buchung fordert Name, Verzehrzeit, gültige Zuordnungen, Mengen, Einheiten, Ertrag und zulässigen Anteil. Ein dish-v1-Snapshot im Tagebucheintrag hält die abgeschlossene Zubereitung unabhängig von der persönlichen Menge fest. Die Entwurfs-ID wird zur Eintrags-ID. Zielaufnahme, optionale Vorlagenversion, Verzehr und Entwurfsabschluss bilden eine Transaktion.
- **Versionen.** recipes enthält den aktuellen Stand, recipeVersions die unveränderlichen Rezeptgrundlagen je Version. Favoriten, Archivierung und Nutzungszeit ändern keine Zutatenbasis. Neue Produktnährwerte erfordern ausdrückliche Übernahme. Die vollständige Momentaufnahme enthält Mengenbasis, Einheiten, Nährwerte und Zusatzwerte. Verzehrkorrekturen rechnen nur mit dieser Aufnahme. Unbekannte Werte bleiben von Null verschieden. Teilwerte werden auch in Summen gekennzeichnet.
- **Schutz.** Schreiben prüft den lokalen Kontext und die maßgeblichen Revisionen. Benötigte Produkte und Nährwertversionen aktiver und archivierter Vorlagen sowie offener Entwürfe sind geschützt. Historische Kopien benötigen die damaligen Stammdaten nicht. Tatsächliche Bildverweise bleiben geschützt. Unbekannte potenzielle Abhängigkeiten sperren selektive Löschungen. Mahlzeiten- und Tageslöschungen dürfen offene Entwürfe nicht entfernen.
- **Bilder.** GEF und GER nutzen das Produktprofil. Eigentümer-ID und Bildversion unterscheiden physische Reihen. Rezeptvarianten und Buchungen teilen vorhandene Bild-IDs. Die zentrale Löschvorschau erhält referenzierte Bildketten. Einzelne Tagebuchlöschungen entfernen keine Bilddateien im Hintergrund. Bildhistorien können daher weiter Speicher belegen. Eine Löschung von Küche oder Zeitraum mit Bildentfernung sowie eine Rezeptlöschung benötigen mindestens Stufe 3. Werksreset bleibt Stufe 5.
- **Kompatibilität.** Keine neue Migration nach b001. Unveränderte DB 3 mit 13 Stores und vollständigem ZIP-Format 1 einschließlich zwölf Stores und zweimal 512 MiB. Interne Sicherungen und lokale Generation bleiben separat geschützt. Die Importprüfung validiert zusätzlich die neuen Zuordnungen, Bildformate und Verzehrberechnungen. Historische tatsächlich fehlende Bilder werden nicht erfunden.
Ursprünglicher Stand: 03.12.2026

Dieses Pflichtenheft ist die führende Quelle für fachliche und technische Anforderungen. Es beschreibt das Soll einschließlich noch nicht implementierter Anforderungen. Die [Roadmap](ROADMAP.md) führt die aktuelle Entwicklungsreihenfolge und Freigabegrenzen. Das [Changelog](CHANGELOG.md) dokumentiert Umsetzung und Abnahmen. Der [Testplan](TESTPLAN.md) beschreibt die Prüfabläufe.

## Technische Grundlage 0.4.3-b001

G2 konkretisiert G1 E01 und E04 für das Datenfundament. Frühere Versionsangaben gelten für ihre jeweiligen Stände. Das [Prüfprotokoll](TESTPLAN.md#integration-043-b001) beschreibt den isolierten Nachweis.

| Freigabe | Verbindliches Verhalten | T-B001 |
| --- | --- | --- |
| G2-01 | Physische IndexedDB-Version 3 für die Anwendung. Worker dürfen kein Upgrade anstoßen. | 01–04 |
| G2-02 | NutriTrackDB, 13 Stores, Schlüsselpfad id, keine neuen Tabellen oder Indizes. | 01–02 |
| G2-03 | Bei Erstanlage Schema und Generation anlegen. Bei v1 nur die fehlende Generation ergänzen. Bei v2 Schema und Generation in der Upgrade-Transaktion prüfen. Bei Blockierung abbrechen, andere Fenster schließen und neu laden. | 01–03 |
| G2-04 | Alte Verbindungen schließen, niedrigere Öffnungsversionen durch IndexedDB sperren. | 04 |
| G2-05 | NutriTrackBackup Format 1, zwölf exportierte Stores, je 512 MiB für Archiv und entpackte Summe. | 05–06 |
| G2-06 | Numerische Quellversionen 1, 2 und 3 bei sonst gültiger ZIP zulassen. Widersprüche bei explizit bekannten Quellbuilds ablehnen. | 04–06 |
| G2-07 | Im Manifest die tatsächliche Quelldatenbankversion führen. Bei externer Erweiterung die Quelle erhalten. | 05, 10 |
| G2-08 | AP05-45 und F-007. Vor dem Ersetzen alle zwölf Stores mit der validierten Sicherheitskopie in derselben Schreibtransaktion vergleichen. Bei Abweichung oder technischem Fehler vollständig abbrechen und neu sichern. | 06–08 |
| G2-09 | Generation, Wiederherstellungskennung, fachliche Revisionen und erforderliche Ausgangswerte transaktional prüfen. | 07–09 |
| G2-10 | Interne Sicherungen, Historien, Referenzen, unbekannte kompatible Daten und dauerhafte Zähler schützen. | 01, 06, 09 |
| G2-11 | Ein ZIP, unveränderte Bestätigungen, kompatible KI-Massenerfassung ohne Überschreiben persönlicher Prompts. | 06, 10 |
| G2-12 | Keine automatische Rückstufung oder Löschung. Bei unprüfbarem Zustand betroffene Vorgänge sperren. | 03–04, 07–09 |

**Transaktionsgrenze.** Der vorhandene lokale Generationsdatensatz bleibt außerhalb des ZIP. Sein Wert bleibt bei Migration aus v2 und Restore erhalten. Der Werksreset wechselt ihn weiterhin. Ein optionales lokales `writeId` markiert jeden geschützten Schreibvorgang, auch eine spätere Rückänderung. Ein neues `restoreId` nach erfolgreichem Restore sperrt veraltete Fenster und deren verzögerte Worker bis zum Neuladen. Beides sind technische Zusatzfelder desselben lokalen Datensatzes. Tage und Ziele behalten ihre Revisionskontrolle. Produkte und betroffene Einstellungen werden gegen ihren gelesenen Ausgangswert geprüft.

**Sicherheitskopie.** Daten und Schreibmarke werden zusammen gelesen. Die erzeugte ZIP wird erneut validiert. Der Worker vergleicht alle persönlichen Felder und die tatsächlichen Binärbytes, schreibt und kontrolliert den Zielbestand in derselben Transaktion. Auch `lastBackupExport` wird verglichen. Die Sicherheitskopie selbst aktualisiert dieses Feld nicht. Format 1 liefert Binärdaten als Blob zurück. Für den Vergleich eines lokalen File-Objekts werden nur dessen Name und Änderungszeit aus dem gleichzeitig gelesenen Bestand ergänzt. Bytes und MIME-Typ stammen aus der geprüften ZIP. Diese lokalen Attribute ändern das Sicherungsformat nicht. Ohne sicheren synchronen Binärvergleich im Worker bleibt der Restore gesperrt. Der lokale Store `backups` wird dabei weder geleert noch ersetzt.

## 1. Ziel und Umfang
Installierbare, deutschsprachige, mobile-first PWA zur persönlichen Ernährungserfassung, insbesondere auf dem iPhone, außerdem Android und Desktop. Local First, Privacy First, offene Exportformate, modulare Architektur, keine laufenden obligatorischen API-Kosten. Manuell umschaltbarer heller/dunkler Modus. Offline nach vollständigem Download der App. Keine Registrierung, kein eigener Datenbankserver.

## 2. Lebensmittel
- Eigene Datenbank; Anlegen, Bearbeiten, Archivieren/Löschen unter Erhalt historischer Referenzen.
- Unveränderliche Produkt-ID LM000001 usw., zusätzlich UUID. Name erforderlich, Hersteller, Variante, Kategorie, Packungsgröße, Notizen und Bilder optional.
- Nährwertbasis je 100 g oder 100 ml, alternativ definierte Portion mit Umrechnungsfaktor. Energie kcal/kJ, Fett, gesättigte/einfach/mehrfach ungesättigte Fettsäuren, Kohlenhydrate, Zucker, Polyole, Ballaststoffe, Eiweiß, Salz, sämtliche weiteren deklarierten Vitamine, Mineralstoffe und Nährstoffe mit Einheit. Unbekannt = null, nicht 0.
- Produktspezifische Umrechnungen für g, kg, ml, l, EL, TL, Stück, Prise, Packung, Portion, Scoop, Sprühstoß; keine pauschale Gleichsetzung von ml und g.
- Suche nach Name, Hersteller, Kategorie, ID; Favoriten, Sortierung nach Nutzung, Alphabet und Aktualität.
- Filter kombinierbar: fehlende Produkt-/Nährwertbilder, Hersteller, Kategorie, Pflichtwerte, offene Importe, mögliche Duplikate. Nicht deklarierte optionale Nährstoffe sind kein Fehler.
- Neue Nährwertversion bei Änderung der Werte; reine Bild- oder Metadatenänderung erzeugt keine Nährwertversion. Historische Tagebucheinträge unverändert.

## 3. Bilder und KI-Erkennung
Kamera, Fotomediathek und native Dateiauswahl (Nextcloud/iCloud über iOS-Dateienanbieter, sofern eingerichtet). Einzelerfassung und Mehrfachimport. Lokale Kopie, Original unverändert. Produktfoto PROD und Nährwertfoto NW unabhängig optional, nachträglich ergänzbar, ersetzbar und erneut analysierbar. Manuelle Eingabe oder externe KI mit JSON-Zwischenablage; Bild und erkannte Werte zur manuellen Kontrolle anzeigen. Keine automatische Übernahme ungeprüfter Werte.
Stapelimport: Originaldateiname als Namensvorschlag, Hersteller nur bei eindeutiger Erkennung als Vorschlag; Warteschlange dauerhaft speichern, einzeln korrigieren, bestätigen oder verwerfen; bestehendem Produkt zuordnen oder neues anlegen. Ähnliche Nährwerte nur als Duplikathinweis, keine automatische Zusammenführung. Reine Nährwerttabellen identifizieren Produkte nicht zuverlässig.
Dateinamen: PRODUKTID_HERSTELLER_PRODUKT_BILDTYP_YYYYMMDD_VNNN.jpg, z.B. LM000001_ARLA_SKYR-NATUR_NW_20261203_V001.jpg. Großbuchstaben, Umlaute transliterieren, Leerzeichen durch Bindestriche, sichere Zeichen; fehlender Hersteller OHNE-HERSTELLER. Originalname als Metadatum; Datum der Übernahme, Version pro Bildtyp. JPEG nur bei tatsächlicher JPEG-Konvertierung. Alte Bildversionen erhalten. Rezeptbilder RZ000001_VOLLKORN-PIZZA_PROD_20261203_V001.jpg, Tagebuchbilder TB000001_BURGER_MEAL_20261203_V001.jpg. Bildqualität vor Kompression schützen; HEIC-Unterstützung auf iOS testen.

## 4. Rezepte und Zubereitungen
1. Rezepte erstellen, bearbeiten, löschen/archivieren.
2. Zutaten aus Lebensmitteldatenbank.
3. Neue Lebensmittel direkt beim Rezept anlegen.
4. Produktspezifische Einheiten und Umrechnungen.
5. Automatische Nährwertberechnung.
6. Gesamtgericht, Portion, 100 g.
7. Optionales Gewicht nach Zubereitung.
8. Skalierung ohne Änderung des Originals.
9. Verschachtelte Rezepte mit Zyklusprüfung.
10. Rezeptbilder mit Nomenklatur.
11. Anleitung und Notizen.
12. Versionierung und Duplizieren.
13. Favoriten, Kategorien, Suche.
14. Tagebuchübernahme.
15. Separate Mahlzeitenvorlagen (Kombinationen wiederkehrender Lebensmittel/Rezepte).
Rezept-ID RZ, Zutaten mit Mengen und Versionsreferenzen, Portionszahl, Rohgewicht soweit bekannt, optionales Endgewicht. Je 100 g fertiges Gericht nur bei bekanntem Endgewicht; fehlende Nährwerte als unvollständig markieren. Skalierung Faktor = gewünschte / ursprüngliche Portionszahl.
Tatsächliche Zubereitung ZB: Rezeptversion, angepasste Mengen, Endgewicht optional, Nährwertsnapshot, Restmengen in Portionen/Gramm soweit umrechenbar. Verbrauch über mehrere Tage, Korrektur für andere Mitesser ohne Tagebuchbuchung. Keine allgemeine Vorratsverwaltung. Änderungen und Löschungen von Verbrauchseinträgen korrigieren Restmengen konsistent.

## 5. Ernährungstagebuch
Datum und frei definierbare Mahlzeiten mit Standard Frühstück, Mittagessen, Abendessen, Snacks. Manuell festgelegte Tagesziele für Energie und Nährstoffe, optionale Profile (z.B. Training/Ruhetag), historisch gültige Ziele. Tagesübersicht Ist/Ziel/Rest. Lebensmittel, Rezepte, Zubereitungen und Mahlzeitenvorlagen übernehmen; Mengen, Portionen oder Prozentanteile. Einträge bearbeiten/löschen, Mahlzeiten und Tage kopieren, Notizen. Jeder Eintrag enthält einen eigenständigen Snapshot mit Produktname, Hersteller, ursprünglicher Produkt-ID, verzehrter Menge, Einheit, Nährwertbasis, sämtlichen Basis- und Verzehrnährwerten einschließlich zusätzlicher Nährstoffe sowie Herkunft. Änderungen, Archivierung oder Löschung von Produkten und Rezepten dürfen historische Einträge und Statistiken nicht verändern. Historische Bilder, soweit benötigt, unabhängig speichern. Historische Berechnungen dürfen keine aktuellen Stammdaten benötigen. Nur eine bewusste direkte Tagebuchbearbeitung darf den Eintrag ändern.
Schnellerfassung unbekannter Gerichte: Name, Mahlzeit, Datum, Nährwerte der gesamten Portion, optional Gewicht und Foto, verzehrter Anteil; keine Pflicht zur Anlage in Lebensmitteldatenbank. Optional als wiederverwendbares Lebensmittel speichern (Basis klar definieren). Quellen: Herstellerangabe, Restaurantangabe, berechnet, KI-Schätzung, manuelle Schätzung. Berechnete Rezepte mit geschätzten Zutaten entsprechend kennzeichnen.

## 6. KI-Import
Keine direkte KI-API. Englische, editierbare Promptvorlagen mit Wiederherstellung des Standards; deutsche Namen und Notizen. Prompt kopieren, externes KI-System mit Foto/Text nutzen, JSON-Antwort einfügen, lokal validieren, Vorschau bearbeiten, bestätigen. Keine Ausführung importierten Codes. Drei Vorlagen: Meal Analysis, Product Analysis, Recipe Analysis. Versionierte Schemas; unbekannte Werte null; nichtnegative endliche Zahlen; Dezimalpunkt; Einheiten eindeutig. Zusätzliche Nährstoffe mit name/value/unit. Ungültige Versionen, Einheiten oder Werte verständlich melden.
Verbindlicher Mahlzeiten-Austausch v1:
```json
{"schema_version":1,"name":"","source":"AI_ESTIMATE","basis":"whole_meal","weight_g":null,"nutrients":{"energy_kcal":null,"energy_kj":null,"protein_g":null,"carbohydrates_g":null,"sugar_g":null,"fat_g":null,"saturated_fat_g":null,"monounsaturated_fat_g":null,"polyunsaturated_fat_g":null,"fiber_g":null,"polyols_g":null,"salt_g":null},"additional_nutrients":[],"notes":""}
```
Meal-Prompt: Analyze the attached meal image. Identify visible components and estimate edible portion weight and nutrients for the entire meal, including likely cooking fats, sauces and toppings. Avoid false precision; use null for unknown or unreliable values, never zero as a substitute. Return only valid JSON using the exact schema and units above. Use German for name and notes; describe assumptions and uncertainties in notes.
Ursprünglicher Spezifikationsauftrag: Produkt- und Rezeptschemas werden vor Implementierung spezifiziert: Produktbasis 100 g/100 ml/Portion, Rezept mit Zutaten, Einheiten, Mengen und Portionszahl, manuelle Zuordnung zur lokalen Datenbank. Keine automatische Produktidentifikation durch KI. KI-Schätzungen sind keine Messwerte.

Im aktuellen Produktcode existiert ein versioniertes Austauschschema. Die fachliche Festschreibung der offenen Punkte zu Herkunft und Portionsbasis steht noch aus.

## 7. Statistik und Berichte
Tages-, Wochen-, Monats-, Jahres- und frei wählbare Zeiträume. Summen, Tagesdurchschnitte, Soll-Ist-Vergleich, Diagramme, häufige Lebensmittel/Rezepte, Energieverteilung nach Mahlzeiten, zusätzliche Nährstoffe. Fehlende Tage und unbekannte Werte nicht als bestätigte Nullwerte behandeln; Bezugsgröße der Durchschnitte ausweisen. Anteil geschätzter Energie und Datenvollständigkeit darstellen. PDF lokal erstellen, Zeitraum und Inhalte auswählbar: Zusammenfassung, Ziele, Diagramme, Tagesbilanzen, Mahlzeiten/Einzelprodukte, Vitamine/Mineralstoffe, Notizen. CSV-Export. Keine Körpergewichts- oder Aktivitätsdaten in v1.

## 8. Speicherung und Backup
IndexedDB NutriTrackDB, Bilder als Blobs mit Metadaten. Keine persönlichen Daten im GitHub-Repository. Datenbankversion und Migrationen; Transaktionen für zusammenhängende Änderungen. Persistenten Speicher anfragen, Quota-Fehler behandeln.
Tägliche interne ZIP-Sicherung bei aktiver App und Änderungen; Tagessicherung bei weiteren Änderungen aktualisieren, manuelle Sicherung jederzeit. Kein garantierter iOS-Hintergrundbetrieb oder automatisches Schreiben in externe Ordner. Export per Download/Teilen/Dateien, Nutzer wählt lokalen Speicher, Nextcloud, iCloud usw. Interne Backups schützen nicht vor Verlust der App-Daten. Externen Exportstatus getrennt anzeigen.
ZIP: NutriTrack_Backup_YYYYMMDD_HHMMSS.zip; manifest.json mit Schema, Datum, App-Version und Dateiliste; data/ mit foods.json, nutrients.json, recipes.json, preparations.json, meal_templates.json, diary.json, targets.json, categories.json, settings.json sowie Bildmetadaten und offenen Importen; images/foods, images/recipes, images/diary, images/imports. Keine rekursiven Backups oder generierten PDFs. Vollständigkeit und Referenzen prüfen, beschädigte/inkompatible Archive ablehnen, vor Ersetzen Sicherheitsbackup, explizite Bestätigung und transaktionale Wiederherstellung. Vorgeschlagener Standard: sieben interne Sicherungen, konfigurierbar, keine ZIP-Verschlüsselung (Datenschutz-Hinweis). Speicherbedarf und Aufbewahrung praktisch testen.

Der aktuelle Stand bietet einen manuellen ZIP-Export. Die Anforderungen an die tägliche interne Sicherung gelten weiterhin.

## 9. Logisches Datenmodell
Alle Entitäten mit UUID, Zeitstempeln und ggf. lesbarer ID; Verknüpfungen über UUID.
- foods (LM): Stammdaten, Kategorie, Einheiten, aktive Nährwertversion, Bilder.
- nutrients (NW): Produktreferenz, Version, Basis, Werte, Einheiten, Quelle.
- images (BI): Eigentümerreferenz, Typ, Version, Dateiname, Originalname, MIME, Blob.
- recipes (RZ), recipeVersions (RV): Zutatenreferenzen, Mengen, Portionen, Gewichte, Anleitung, Notizen.
- preparations (ZB): Rezeptversion, tatsächliche Zutaten, Snapshot, Restmenge.
- mealTemplates (MV): wiederverwendbare Zusammenstellungen.
- diary (TB): Datum, Mahlzeit, Quelle, Menge, Snapshot, Bildreferenzen.
- targets (ZP): Zielprofile und Gültigkeit.
- categories (KA), settings, importQueue, backups.
Berechnung: Wert = Basiswert × Menge / Basismenge; Summen mit unbekannten Anteilen als unvollständig markieren. Rundung nur bei Anzeige. Historische Snapshots unabhängig von Stammdaten erhalten.

## 10. Architektur und Entwicklung
HTML/CSS/JavaScript ES-Module, GitHub Pages HTTPS, Manifest, Service Worker, IndexedDB, Canvas API, JSZip, jsPDF, Chart.js. Bibliotheken versioniert und lokal verfügbar machen, Lizenzen prüfen. Relative Pfade für GitHub-Pages-Unterverzeichnis. App-Updates dürfen Daten nicht löschen. Navigation: Heute, Produkte, Rezepte, Statistik, Menü. Deutsche Oberfläche/Fehler/PDF, englische Code- und Datenfeldnamen.

Historisches Meilensteinraster der ursprünglichen Planung. Die aktuelle Entwicklungsreihenfolge steht in der [Roadmap](ROADMAP.md).

Die verbindliche Entwicklungsreihenfolge steht in der [Roadmap](ROADMAP.md). Das Ernährungstagebuch mit individuellen Nährwertzielen hat Vorrang vor dem Rezeptmanager.

### Dauerhafte Navigationsgrundsätze

Orientierung hat Vorrang vor Funktionsvielfalt. Möglichst flache Menüstrukturen und eine einheitliche Navigation sollen Funktionen direkt erreichbar machen. Die Darstellung muss die Bildschirmfläche von Smartphones sinnvoll nutzen. Kein Navigationsweg darf bestehende Schutzmechanismen umgehen. Diese [Projektregeln](AGENTS.md#dauerhafte-navigationsgrundsätze) gelten auch für neue Zugänge zu bestehenden Funktionen.

## 11. Abnahmekriterien

Die Kriterien beschreiben das fachliche Soll der jeweiligen Funktionen. Welche Nachweise für eine Änderung erforderlich sind, regelt die [änderungsbezogene Prüfstrategie](TESTPLAN.md#änderungsbezogene-prüf--und-teststrategie). Der Katalog begründet keine pauschale manuelle Wiederholungsprüfung.

- Installation und Offline-Neustart auf iPhone; zusätzlich Android und Desktop testen.
- Bildimport aus Dateien/Nextcloud, Einzel- und Mehrfachauswahl; Originale unverändert; nachträgliche Bilder und Filter korrekt.
- KI-Import deutscher Nährwerttabellen, Dezimalkommas, 100-g/ml-Basis, fehlenden Werten; manuelle Korrektur möglich.
- 100 g mit 20 g Eiweiß ergeben bei 150 g exakt 30 g; unbekannte Werte bleiben unbekannt. Rezept-Skalierung, Endgewicht, verschachtelte Rezepte und Zyklusprüfung testen.
- Verbrauch einer 1100-g-Zubereitung von 350 g und 250 g ergibt 500 g Rest; Änderungen konsistent.
- Änderung, Archivierung und vollständige Löschung eines Produkts oder Rezepts lassen frühere Tagebucheinträge und Statistiken unverändert; auch nach Neustart und Backup-Rundlauf prüfen.
- KI-JSON gültig importieren, ungültige Daten ablehnen; 50 % einer 1000-kcal-Portion ergeben 500 kcal.
- PDF/CSV mit korrektem Zeitraum, Summen, Zielen, Schätzkennzeichnung und Datenlücken.
- ZIP-Rundlauf auf zweitem Gerät inklusive Bilder, Versionen, Einstellungen und offenen Importen; beschädigtes ZIP darf vorhandene Daten nicht zerstören.
- Speichergrenzen, App-Updates, große Bildbestände und iOS-Dateiauswahl praktisch prüfen.
- Keine automatische Übertragung persönlicher Daten an GitHub oder andere Dienste.

## 12. Abgrenzung und offene technische Entscheidungen
Nicht in v1: Barcode, externe Lebensmitteldatenbanken, Benutzerkonten, direkte KI-API, automatische Cloud-Synchronisation, Körpergewicht, Gewichtsverlauf, Sporttracking.

Appinterner Massenimport bleibt bis zur ausdrücklichen Freigabe durch den Auftraggeber zurückgestellt. Der fachlich freigegebene externe Ablauf ist unten dokumentiert. Die Reihenfolge steht in der [Roadmap](ROADMAP.md).

Noch zu verifizieren: konkrete Bestandsdateinamen, iOS-Dateienanbieter/HEIC, Speicherquoten, JSON-Kompatibilität. Sieben Backups, unverschlüsseltes ZIP, Bibliothekswahl und genaue interne Feldstruktur sind technische Vorschläge. Das Produkt-JSON-Schema ist implementiert. Die offenen fachlichen Festlegungen zum Produktschema gemäß Abschnitt 6 bleiben bestehen. Das Rezept-JSON-Schema ist vor der Implementierung zu spezifizieren. Erste detaillierte Testfälle stehen im [Testplan](TESTPLAN.md) und werden im Entwicklungsverlauf ergänzt. Dieses Dokument beschreibt Anforderungen, keine bereits funktionsfähige App.

### Änderung 0.3.4.15

Die früheren Anforderungen und Entscheidungen zur lokalen OCR gehören zur Entwicklungshistorie. Ihre Umsetzung und Abnahmen bleiben im [Changelog](CHANGELOG.md) dokumentiert.

Auf lokale OCR wurde wegen unzureichender Erkennungsgenauigkeit bewusst verzichtet. Die weitere Nährwerterfassung erfolgt mittels externer KI oder manueller Eingabe. Der iPhone-Textscanner wurde zunächst zurückgestellt. Die KI-Wertauswahl erfolgt direkt in der Vorschau. Die Zurück-Navigation innerhalb der Produktbearbeitung wurde ausdrücklich gewünscht und freigegeben. Bei der Rückkehr zur Produktliste bleiben Such-, Filter- und Sortierzustand erhalten. Ungespeicherte Änderungen sind zu schützen. Der Massenimport blieb zurückgestellt. Batch-OCR entfiel.

### Änderung 0.3.4.16

Für historische Tagebuchwerte gelten die eigenständigen Snapshots aus Abschnitt 5.

Dauerhaftes Löschen aktiver und archivierter Produkte mit Vorschau und Bestätigung; Stammdaten, Nährwertversionen, eigene Bilder und Bildzähler atomar löschen. Globalen Produktzähler nicht zurücksetzen. Gemeinsam genutzte Daten schützen. Aktive Rezept- und Vorlagenabhängigkeiten künftig gezielt blockieren. Bis zur Definition der abhängigen Datenmodelle konservative Sperre bei nichtleeren abhängigen Stores; später durch gezielte Referenzprüfung und Snapshot-Validierung ersetzen. Historische Tagebuchdaten niemals kaskadierend ändern oder löschen.

Technische Bereinigung 0.3.4.18: lokale OCR-Ressourcen und Installationsworkflow entfernt; historische Herkunftskennzeichnungen bleiben erhalten.

### Änderung 0.3.4.19 – Produktbearbeitung

**F-004 – Schutz ungespeicherter Eingaben.** Für alle Hauptnavigationsziele einschließlich Produkte, für künftige Ziele und für die Rückkehr zur Produktliste gilt derselbe Navigationsschutz. Der Editor vergleicht den aktuellen Formular- und Bildzustand mit dem zuletzt gespeicherten Zustand beziehungsweise dem anfänglichen Zustand eines neuen Produkts. Geschützt werden sämtliche bearbeitbaren Felder, Nährwerte, Zusatznährstoffe, Basis, Portionsgewicht, Mengeneinheiten, Bilder und Bildzuordnungen sowie übernommene KI-Werte und offene KI-Arbeitsdaten. Unveränderte, vollständig leere oder vollständig zurückgeänderte Formulare ohne offene Arbeitsdaten lösen keine Abfrage aus. Betrachten, Scrollen und Designwechsel lösen ebenfalls keine Abfrage aus.

Der vorhandene Dialog „Ungespeicherte Änderungen“ behält das ursprünglich gewählte Ziel. „Speichern“ nutzt dieselbe Validierung, Warnbestätigung und Speicherfunktion wie der Editor und navigiert erst nach erfolgreicher Speicherung. Bei Fehlern bleiben Editor, Eingaben und Bilder erhalten. Offene KI-JSON-Daten, Vorschauen oder Wertauswahlen erfordern vor dem Speichern einen bewussten Abschluss oder ein ausdrückliches Verwerfen. Der Hinweis bleibt im Editor sichtbar. „Verwerfen“ löscht nur ungespeicherte Änderungen und temporäre Arbeitsdaten und öffnet das gewählte Ziel. Gespeicherte Produkte, Bilder, Historien und Nährwertversionen bleiben erhalten. „Weiter bearbeiten“ oder Schließen des Dialogs bricht die Navigation ab und erhält Eingaben, Bilder, KI-Arbeitsdaten und soweit zuverlässig möglich die Scrollposition. Während des Speicherns ist die Navigation gesperrt. Mehrfachbetätigung darf weder mehrere Dialoge noch doppelte Produkte oder Versionen erzeugen. Die bisherige Listenrückkehr erhält Suche, Filter und Sortierung. Der Schutz funktioniert offline. Browser-Zurück, Beenden der PWA, Betriebssystemereignisse, dauerhafte Entwurfssicherung und die App-Aktualisierung liegen außerhalb dieser Änderung.

**E-001 – Vergrößerte Bildvorschau.** Vorhandene Produkt- und Nährwertbildvorschauen in Produktliste, Archiv, Editor und Bildhistorie nutzen eine gemeinsame vergrößerte Darstellung. Es werden keine zusätzlichen Thumbnail-Bereiche eingeführt. Antippen, Anklicken oder Tastaturbedienung öffnet ein abgedunkeltes Overlay mit dem gespeicherten Original oder der aktuell ausgewählten Originaldatei. Das Bild ist initial vollständig, unverzerrt und mit ursprünglichem Seitenverhältnis sichtbar. Die Darstellung passt sich Hoch- und Querformat, Bildschirmgröße und Design an und funktioniert offline. X, Klick oder Antippen außerhalb des Bilds und Escape schließen die Vorschau. Zustand und Scrollposition bleiben erhalten. Vorschauaktionen öffnen weder den Editor noch ändern sie Daten, Bildzuordnungen, Versionen oder Historien. Temporäre Bild-URLs werden freigegeben. Listen-Thumbnails bleiben effizient und Originale werden nicht für sämtliche Listeneinträge vorsorglich geladen. Eigenes Pinch-to-Zoom ist nicht Teil dieser Änderung.

**E-002 – Dauerhaft sichtbare Rückkehr zur Produktliste.** Bei neuen wie bei bestehenden Produkten bleibt die vorhandene Schaltfläche „Zurück zur Produktliste“ in allen Scrollpositionen sichtbar und erreichbar. Sie nutzt den gemeinsamen Navigationsschutz und erhält bei Listenrückkehr Suche, Filter und Sortierung sowie bei abgebrochener Navigation die Bearbeitungsposition. Die kompakte obere Bedienung berücksichtigt Hauptnavigation, Bildschirmfläche, iOS-Sicherheitsbereiche und Bildschirmtastatur. Formularfelder, Meldungen und Dialoge müssen erreichbar bleiben. Die Funktion gilt für Smartphone und Desktop, beide Designs und den Offline-Betrieb.


Die ursprünglichen E-002-Anforderungen bleiben Referenz für spätere Optimierungen. Für die fachliche Abnahme von 0.3.4.19 am 05.12.2026 akzeptierte der Auftraggeber die Abweichungen E-002-A01 bis E-002-A03. Die Befunde und die Entscheidung sind im [Testplan](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) festgehalten.

## Umgebung, Datensicherung und Build ab 0.3.4.20

Die tatsächliche Anwendungsadresse bestimmt PROD, TEST, DEV oder UNKNOWN. TEST ist auch im gescrollten Produkteditor sichtbar und besitzt einen eigenen App-Namen und ein gekennzeichnetes Symbol. PROD behält seine PWA-Identität und das bestehende Design. Bereits installierte iPhone-PWAs dürfen den bisherigen Namen oder das bisherige Symbol behalten.

Manuelle ZIP-Sicherungen verwenden `NutriTrack_<UMGEBUNG>_<JJJJMMTT>_<HHMMSS>.zip` mit lokalem Dateizeitstempel und bei erkennbaren Kollisionen einem Suffix. Zeitpunkt, Häufigkeit und externe Ablage liegen beim Anwender. Format 1 bleibt einlesbar. Die Herkunft ist eine deklarative Angabe. Der Restore warnt vor vollständiger Ersetzung und vor abweichender oder unbekannter Herkunft. Sicherheitsbackup, ausdrücklich bestätigte externe Ablage und transaktionale Ersetzung bleiben erhalten.

Version und Build werden gemeinsam angezeigt. Identische Laufzeitdateien in TEST und PROD verwenden denselben Build. Rein dokumentarische Änderungen lassen die Build-Kennung unverändert. Abweichende Programmbuilds brauchen eine von der Projektleitung freigegebene neue Kennung. Die Datenbankidentität, Schema 1 und die 13 Stores bleiben erhalten.

## Externe KI-Massenerfassung 0.3.5.1

Die Massenerfassung erfolgt in einem anbieterunabhängigen externen KI-Arbeitsablauf. Der Anwender hat die praktische Funktion mit ChatGPT und Claude bestätigt. Eine direkte KI-API-Anbindung ist für den Ablauf nicht erforderlich. Der [universelle KI-Prompt 1.1](docs/KI_MASSENERFASSUNG_PROMPT.md) und die [technische Datenspezifikation](docs/KI_MASSENERFASSUNG_DATENSPEZIFIKATION.md) sind die Referenzen.

- Grundlage ist ein aktuelles, vollständiges NutriTrack-Backup. Der bestehende Bestand wird erweitert. Lebensmittel, Bilder, Historien und Einstellungen bleiben erhalten. Mögliche Duplikate werden geprüft und vorhandene Lebensmittel werden nicht automatisch überschrieben.
- Produktbilder und Nährwertbilder sind unabhängig voneinander optional. Originalbilder werden byte-identisch übernommen. Das Umbenennen hochgeladener Bilder ist nicht erforderlich. Barcode-Erfassung gehört nicht zum Ablauf.
- Einzelne Produkte und Nährwerte sind auswählbar. Nährwerte können korrigiert oder ausgeschlossen werden. Nicht deklarierte Nährwerte werden als `null` erfasst.
- Marke und Hersteller werden getrennt erkannt. Die Marke wird bevorzugt vorausgewählt und der Hersteller als Alternative angeboten. Eigene Eingabe oder Weglassen sind möglich. Ausschließlich der bestätigte Wert wird im vorhandenen Feld `brand` gespeichert. Abgewählte Herstellerinformationen gelangen nicht automatisch in die Notizen.
- Deklarierte Portionsgrößen und produktspezifische Einheiten werden strukturiert abgelegt. Gramm und Milliliter werden nicht pauschal umgerechnet. Produktzustand und KI-Herkunft werden gemäß technischer Spezifikation gespeichert.
- Die ZIP-Erstellung setzt die ausdrückliche Freigabe des Anwenders voraus. Das Ergebnis ist ein vollständiges kompatibles ZIP nach der bestehenden Dateinamenskonvention. Es wird technisch validiert. Komprimierte und entpackte Gesamtgröße sowie verbleibende Kapazität bis zur Restore-Grenze von 512 MiB werden ausgewiesen.
- TEST und PROD bleiben getrennt. Die Wiederherstellung erfolgt über die bestehende NutriTrack-Funktion in der passenden Umgebung. Zeitpunkt und externe Ablage der Datensicherung bleiben in der Verantwortung des Anwenders.

## Integration der KI-Massenerfassung 0.3.5.2

E-005 bis E-008 sind umgesetzt, am 14.12.2026 fachlich abgenommen und mit Build `0.3.5.2-b001` produktiv veröffentlicht. Anwendung 0.3.5.2 verwendet weiterhin `NutriTrackDB`, IndexedDB-Version 1, 13 Object Stores und Backup-Format 1. Der universelle Prompt bleibt bei 1.1, der Einzelprodukt-Prompt steht auf 1.3 bei KI-JSON-Schema 1. Es gab keine Migration oder automatische Änderung bestehender Lebensmittel. Bilder, Nährwerte, Historien und Einstellungen bleiben erhalten. Die beiden freigegebenen Referenzdateien blieben bytegleich.

- **E-005 – Marke / Hersteller.** Das vorhandene Feld `foods.brand` trägt die gemeinsame Anzeige- und Eingabebezeichnung. Der Einzelimport unterscheidet Marke, tatsächlichen Hersteller und Händler. Vor der Übernahme stehen die erkannten Angaben, ein bestehender Wert, eine eigene Eingabe und „Keine Übernahme“ zur Wahl. Bei neuen Produkten wird die Marke vor dem Hersteller priorisiert. Bei bestehendem Eintrag bleibt dieser vorausgewählt. „Keine Übernahme“ und die Schnellauswahl „Keine“ lassen das Formularfeld unverändert. Die bisherige Nährwertauswahl und das KI-JSON-Schema 1 bleiben erhalten.
- **E-006 – Zugang.** Der Einstieg „KI-Massenerfassung“ ist oberhalb der Produktliste neben der Neuanlage erreichbar. Die Rückkehr erhält Suche, Filter und Sortierung.
- **E-007 – Prompt.** Der freigegebene Standardprompt 1.1 wird aus der Referenzdatei geladen und offline gecacht. Individuelle Fassungen werden im bestehenden Settings-Store gespeichert, gekennzeichnet und per Format-1-Backup gesichert. Der Editor schützt ungespeicherte Eingaben, erlaubt kein Speichern eines leeren Prompts und bestätigt das Zurücksetzen. Beim Kopieren zählt die aktive gespeicherte Fassung. Bei fehlender gültiger Einstellung gilt der Standard.
- **E-008 – Benutzerführung.** Die Funktionsseite führt über Datensicherung, Prompt, externen KI-Ablauf und Wiederherstellung. Sie verwendet die bestehenden Backup- und Restore-Funktionen und weist auf externe Ablage, TEST-/PROD-Trennung, vollständige Datenersetzung und die 512-MiB-Grenzen hin. Die Anwendung stellt keine direkte Verbindung zu KI-Anbietern her.


E-005 speichert nur den bestätigten Wert in `foods.brand`. Eine automatische Überschreibung vorhandener Angaben oder Ablage abgewählter Herstellerinformationen in Notizen findet nicht statt. E-007 speichert individuelle Fassungen unter `aiBatchPrompt` im bestehenden Settings-Store und kennzeichnet diese sichtbar. E-008 verwendet die vorhandenen Sicherheitsabfragen und startet keine automatische Wiederherstellung.

Der externe Arbeitsablauf ist anbieterunabhängig aufgebaut und setzt in der konkret genutzten Sitzung ausreichend Zugriff auf Dateien und Originalbytes, ausführbaren Code für ZIP-Erzeugung sowie die Möglichkeit zur anschließenden Archivprüfung voraus. Der vollständige Arbeitsablauf wurde praktisch mit ChatGPT und Claude bestätigt. [Zusatzprüfung Gemini](TESTPLAN.md#zusatztest-g-001--gemini)


## Bildoptimierung und Speicherverwaltung 0.3.5.4

Die Fachkonzeption E-009 bis E-014 ist genehmigt. Arbeitsschritt A umfasst E-009, E-010, E-012 und E-014. Arbeitsschritt B bedarf einer gesonderten Freigabe.

- **E-009 – Neue Bilder.** Kamera, Mediathek und Dateiimport nutzen dieselbe lokale Bildprüfung und Optimierung. Die Einzelbildgrenze bleibt 30 MiB. JPEG-Standardprofile sind 1.000 px bei 75 % für Produktbilder und 2.000 px bei 90 % für Nährwertbilder. 50–150 KB beziehungsweise 150–500 KB sind Richtwerte. Auflösung und Lesbarkeit bestimmen die Eignung. Die Optimierung erhält das Seitenverhältnis, vergrößert kleine Bilder nicht und kodiert mit korrekter Ausrichtung. Neukodierte JPEGs enthalten keine eingebetteten Kamera- oder GPS-Daten aus dem Original. Die Ausgabe wird dekodiert und nur als Kandidat angeboten, wenn sie kleiner ist. Beurteilung und Originalwahl erfolgen vor dem Speichern über die Bildvorschau.
- **E-010 – Einstellungen.** Die standardmäßig aktive Optimierung kann unter Menü → Speicherverwaltung abgeschaltet werden. Zulässige Produktkantenlängen sind 640, 800, 1.000, 1.200, 1.600 und 2.000 px, zulässige Nährwertkantenlängen 1.200, 1.600, 2.000, 2.400, 3.000 und 4.000 px. JPEG-Qualitäten werden in Schritten von fünf Prozent gewählt, bei Produktbildern von 50–100 %, bei Nährwertbildern von 70–100 %. Der Settings-Eintrag `imageOptimization` speichert `enabled` und je ein Profil `PROD` und `NW` mit `maxEdge` und `quality` in Prozent. Fehlende oder ungültige Werte fallen auf den jeweiligen Standard zurück. Änderungen wirken auf künftige Bildauswahlen.
- **E-011 – Nachträgliche Optimierung.** Im Build b003 aus Sicherheitsgründen gesperrt. Durch den Auftraggeber für 0.3.5.4-b004 zurückgestellt. Eine irreversible Optimierung aktueller oder historischer Bilder setzt später eine aktuelle, extern gespeicherte und technisch validierte, regulär wiederherstellbare Datensicherung voraus. IDs, Verknüpfungen, Zuordnungen, Versionen, Zähler und ursprüngliche Dateinamen sind dabei zu erhalten. Abbruch und Fortschritt sollen je Bild möglich sein.
- **E-012 – Speicherverwaltung.** Die schreibgeschützte, manuell aktualisierbare Analyse unterscheidet Lebensmittel, aktuelle Produkt- und Nährwertbilder, Historien sowie auffällige Datensätze und Verknüpfungen. Bildbytes werden aus den Blobs ermittelt und pro Datensatz einmal bilanziert. Sonstige Nutzdaten, Manifest, entpackter Umfang und Reserve werden anhand der Exportstruktur geschätzt. Die tatsächliche komprimierte ZIP-Größe entsteht erst beim Export.
- **E-013 – Externe Erfassung.** Prompt 1.2 analysiert neue Bilder im Original und optimiert ausschließlich freigegebene neue Bilder nach den gültigen Profilen. Bestehende Bilddatensätze, Binärdaten, Pfade und Referenzen bleiben unverändert. Individuelle Anwenderprompts bleiben erhalten.
- **E-014 – Kapazitätswarnung.** Die Schätzung des entpackten Umfangs zeigt ab 70 % (358,4 MiB) einen Hinweis, ab 90 % (460,8 MiB) eine deutliche Warnung und ab 100 % (512 MiB) die geschätzte Kapazitätsgrenze. Ab 70 % erscheint zusätzlich ein Hinweis im Backup-Bereich. Die tatsächliche komprimierte ZIP-Größe und die tatsächlich entpackte Gesamtgröße unterliegen jeweils weiterhin 512 MiB.

Die vier genehmigten Entscheidungen konkretisieren den Ablauf:

1. Ein gültiges Original darf bei ungeeigneter Optimierung oder nach Anwenderwahl übernommen werden. Eingebettete Kamerametadaten können dann erhalten bleiben.
2. Neue Bilddatensätze dürfen `originalSha256` als hexadezimale SHA-256-Prüfsumme der tatsächlichen Originalbytes und optional `optimization` enthalten. `optimization` kennzeichnet nur eine übernommene Neukodierung und enthält `format`, `maxEdge`, `quality` in Prozent, `originalWidth`, `originalHeight` in darstellungsrichtiger Orientierung sowie `originalSize` in Byte. Kann der Original-Hash nicht berechnet werden, wird das in der Vorschau angezeigt und das Feld bleibt aus. Dauerhaft wird nur die ausgewählte Fassung gespeichert.
3. Die Sicherungsvoraussetzung aus E-011 gilt vor jeder späteren irreversiblen Bestandsoptimierung.
4. Die Bestandsoptimierung und die Anpassung des externen Ablaufs bleiben von Arbeitsschritt A getrennt.

Die reguläre Bildersetzung erzeugt genau eine neue Version und erhält den bisherigen Bildbestand. IndexedDB-Version 1 und Backup-Format 1 bleiben erhalten. Backups transportieren Einstellungen, gespeicherte Bildbytes, Historien und optionale Bildmetadaten. Restore optimiert keine Bilder. F-007 und F-008 bleiben offen.


### Präzisierungen zu Arbeitsschritt A in 0.3.5.4-b002

- **F-010:** Die Bildauswahl prüft die tatsächliche Kodierung auch bei ausgeschalteter Optimierung. Bei Übernahme des Originals stimmen archivierter MIME-Typ und standardisierte Endung mit dessen Kodierung überein. Originalbytes und ursprünglicher Dateiname bleiben erhalten. Nicht eindeutig bestimmbare Formate werden mit einer Fehlermeldung abgewiesen.
- **F-011:** Die lesende Speicheranalyse meldet Zyklen einschließlich der auf sie zulaufenden Ketten. Betroffene Historien müssen später von der Bestandsoptimierung ausgeschlossen werden. Der Restore-Validator und das Backup-Format bleiben unverändert.
- **F-012:** Beim gemeinsamen Menüaufruf nutzen Speicheransicht und Backup-Hinweis dieselbe Analyse. Eine manuelle Aktualisierung liest den aktuellen Bestand erneut. Ergebnisse eines verlassenen Menüs werden verworfen.

### Gezielte HEIC/HEIF-Korrektur B01–B08

| ID | Genehmigte Anforderung |
| --- | --- |
| B01 | Geeignete HEIC/HEIF-Bilder bei Dateiauswahl und Kameraübernahme optimieren, sofern deren Inhalt vom Browser zuverlässig dekodiert werden kann. |
| B02 | Geeignete HEIC/HEIF-Bilder in die vorhandene Bestandsoptimierung aufnehmen. |
| B03 | Die bestehenden Profile getrennt anwenden. Standard für Produktbilder 1000 px/75 %, für Nährwertbilder 2000 px/90 %. Einstellbereiche bleiben unverändert. |
| B04 | Ausrichtung, Seitenverhältnis und Lesbarkeit erhalten, kleine Bilder nicht vergrößern und nur erneut dekodierbare, tatsächlich kleinere JPEGs mit den erwarteten Abmessungen übernehmen. |
| B05 | Bei nicht sicherer Umwandlung bleiben gültige Originale unverändert. Unbekannte sichtbare Inhalte, Transparenz, Sequenzen und andere nicht sicher abbildbare Strukturen dürfen nicht stillschweigend entfernt werden. Bei fehlender Dekodierbarkeit einer Neuauswahl bleibt die bisherige Auswahl erhalten. |
| B06 | Deutsche Gründe unterscheiden nicht unterstützte Umwandlung, Dekodierfehler, bereits optimierte Bilder, inkonsistente Historien und fehlende kleinere Fassungen. |
| B07 | Vollbackup und externe Bestätigung, atomarer Vergleich, Generation und Rollback sowie Referenzen, IDs, Versionen, Zähler und Original-Hashes erhalten. |
| B08 | Technisch gezielt prüfen und eine kurze native iPhone-Stichprobe für Auswahl/Kamera und Bestandsoptimierung vorbereiten. |

Die Binärerkennung ist unabhängig von Dateiendung und MIME-Metadaten. Die Korrektur verwendet lokale Browserfunktionen. IndexedDB 2 mit 13 Stores, Backupformat 1, beide 512-MiB-Grenzen, der separate Bildexport sowie Restore ohne automatische Bildoptimierung bleiben unverändert. [Prüfnachweise](TESTPLAN.md#gezielte-heicheif-prüfung-b01b08)

### Sicherheitsstand von Arbeitsschritt B

Arbeitsschritt A einschließlich F-010 bis F-012 wurde im technisch geprüften Umfang akzeptiert. Der Auftraggeber genehmigte Arbeitsschritt B am 14.12.2026. Die Bestandsoptimierung bleibt im Produkt gesperrt, bis der Abgleich mit einer vollständigen, aktuellen, technisch validierten und ausdrücklich als extern gespeichert bestätigten Sicherung durchgängig praktisch nachgewiesen ist. Beide Restore-Limits bleiben bei jeweils 512 MiB. Bei fehlgeschlagener Sicherung, fehlender Bestätigung oder Abweichung vom Sicherungsstand bleibt die Sperre wirksam.

Dekodierung und Neukodierung sollen außerhalb der Schreibtransaktion erfolgen. Im isolierten Chromium-Versuch konnte ein Dedicated Worker im IndexedDB-Request-Callback mittels `FileReaderSync` Bytes und Referenzen synchron prüfen und in derselben Transaktion ersetzen. Ein asynchroner Bytevergleich mit Übergang in einen späteren Task ließ die Transaktion vorzeitig enden. Der Worker-Versuch deckt noch keinen Vollbackup-Abgleich, die Unterscheidung eigener bereits übernommener Änderungen, Lastgrenzen oder native iPhone-Laufzeiten ab. Es gibt im Build keinen Schreibpfad oder Wiederaufnahme für die Bestandsoptimierung. Zyklusbetroffene und andere auffällige Historien müssen von einer späteren Verarbeitung ausgeschlossen werden. F-007 und F-008 bleiben offen.


### Historischer Releaseumfang 0.3.5.4-b004

Der Auftraggeber hat E-011 am 14.12.2026 aus dem Releaseumfang genommen. Die gesperrte Oberfläche entfällt. Die direkte Bestandsoptimierung wird nicht weiterverfolgt. Für einen späteren Auftrag ist B1b der bevorzugte Ansatz: ein vollständiges und validiertes Originalbackup extern sichern, eine getrennte Archivkopie optimieren, die Kopie validieren und nur mit einem atomaren Abgleich unmittelbar bei der Übernahme wiederherstellen. Der isolierte Versuch bestätigt Archivierung und Wiederherstellung. Der Abgleich über alle zwölf Export-Stores wurde experimentell erprobt, aber nicht integriert oder für größere Bestände und native Safari-/PWA-Laufzeiten geprüft. M-17 belegte das Überschreiben einer neueren Änderung durch den unveränderten Restore. Die spätere Übernahme ist gemeinsam mit F-007 zu beurteilen. F-008 bleibt offen. Der Prototyp gehört nicht zur Anwendung.

E-009, E-010, E-012, E-013 und E-014 bilden den reduzierten Releaseumfang. F-013 bis F-015 präzisieren den noch unveröffentlichten Massenerfassungsprompt 1.2 und seine Datenspezifikation. Der Einzelprodukt-Prompt bleibt 1.3. Die praktische Anbieterprüfung, native iPhone-Prüfungen und Anwenderabnahme stehen aus. Das Ernährungstagebuch 0.4.1 folgt als nächster funktionaler Entwicklungsabschnitt.


### E-011 in 0.3.5.5-b001

Die ausdrücklich gestartete Bestandsoptimierung nutzt eine separat validierte Format-1-Arbeitskopie. Die Anwendung analysiert aktuelle und historische Bilder, verlangt die bestätigte externe Ablage der vollständigen Originalsicherung und verarbeitet Kandidaten nacheinander. Bereits optimierte, nicht geeignete und von widersprüchlichen oder zyklischen Historien betroffene Bilder bleiben unverändert. Die in den Einstellungen gespeicherten Profile gelten auch bei ausgeschalteter automatischer Optimierung neuer Bilder.

Vor der Übernahme validiert die Anwendung die optimierte Archivkopie. In einer einzigen IndexedDB-Schreibtransaktion vergleicht ein Worker alle zwölf exportierten Stores mit dem konsistenten, zur Originalsicherung verwendeten Snapshot. Der Vergleich prüft Bildbytes abschnittsweise und unterscheidet gleich große Fassungen. Die Transaktion schreibt ausschließlich geänderte Bilddatensätze und rollt bei Abweichung oder Schreibfehler vollständig zurück. Bild-IDs, Historien, Zähler, aktive Referenzen und vorhandene Original-Hashes bleiben erhalten. Abbruch ist während der Arbeit an der Kopie möglich. Sobald die atomare Übernahme begonnen hat, wartet die Oberfläche auf deren Ergebnis. Das allgemeine Restore-Verfahren bleibt unverändert. F-007 und F-008 bleiben offen.


### Abgenommener Produktivstand 0.3.5.5-b001

E-009 bis E-014 sind seit dem 14.12.2026 vollständig abgenommen und produktiv verfügbar. F-010 bis F-015 sind abgeschlossen. Die Anwenderabnahme von 0.3.5.4-b004 erreichte 15/15. Die E-011-Anwenderabnahme auf dem iPhone und die PROD-Funktionskontrolle P-01 wurden vollständig bestanden. Die Anwenderabnahme ergab keine neuen Fehlerbefunde.

Der atomare Vergleich schützt die Übernahme in E-011 vor zwischenzeitlichen Datenänderungen. F-007 bleibt für den allgemeinen Restore offen. F-008 bleibt offen. Android und extreme Speicherbelastungen wurden nicht praktisch geprüft. Die Speicherersparnis von 98,60 % wurde ausschließlich an synthetischen Testbildern gemessen. Auf dem iPhone wurde die Ersparnis nicht zahlenmäßig protokolliert. [Prüfbilanz](TESTPLAN.md#releaseabschluss-0355-b001)


## Ernährungstagebuch ET-001 bis ET-008

Der bestehende IndexedDB-Store `diary` speichert pro geändertem Tag einen Datensatz `{id:"diary-day:YYYY-MM-DD", kind:"diary-day-v1", date, revision, meals, entries}`. `date` ist ein lokales Kalenderdatum. `meals` ist ein geordnetes Array aus stabiler ID und Name. Unveränderte Tage erhalten vier Standardmahlzeiten ohne Schreibzugriff. Gefüllte Mahlzeiten können erst nach einzelnem Verschieben oder Löschen ihrer Einträge entfernt werden.

Einträge enthalten ID, Mahlzeiten-ID, Uhrzeit, Menge, Einheiten-ID und -Name, Notiz, Erstellungs- und Änderungszeit, die Nährwertmomentaufnahme und die berechneten Nährwerte. Das Verzehrdatum ergibt sich aus dem Tagesdatensatz. Die Momentaufnahme enthält Herkunfts-IDs, Produktname, Marke, Variante, Basis, Portionsgewicht, produktspezifische Einheiten sowie Standard- und zusätzliche Nährwerte. Verschieben zwischen Tagen erfolgt atomar, Versionsmarken verhindern das Überschreiben parallel geänderter Tage. Korrekturen rechnen mit dem gespeicherten Stand. Gramm- und Volumeneinheiten setzen passende Basis oder nachgewiesene produktspezifische Faktoren voraus. Eine Basis je Portion erlaubt direkte Teilportionen. Rundung erfolgt nur bei der Anzeige. Zusätzliche Nährstoffe werden nach Name und Einheit getrennt summiert. Fehlende Werte bleiben unbekannt, teilweise bekannte Summen werden gekennzeichnet.

F-009 ist für Tagebuchdatensätze mit eindeutig eigenständiger Momentaufnahme umgesetzt. Sie beanspruchen keinen fortbestehenden Produktdatensatz. Unbekannte oder nicht eindeutig unabhängige Tagebuchdatensätze und Einträge in den übrigen potenziell abhängigen Stores blockieren die Produktlöschung weiterhin. IndexedDB-Schema, Format 1 und beide 512-MiB-Limits bleiben unverändert. Export und Restore behandeln den gesamten `diary`-Store einschließlich unbekannter Felder. Ein für diese Version unbekanntes Tagesformat bleibt unverändert.

### Chronologische Anzeige und Mengeneinheiten in 0.4.1-b002

E-016 zeigt zuerst befüllte Mahlzeiten nach ihrer frühesten gültigen Verzehrzeit, danach befüllte Mahlzeiten ohne gültige Zeit in gespeicherter Reihenfolge und zuletzt leere, manuell sortierbare Mahlzeiten. Innerhalb einer Mahlzeit folgen Einträge mit „Keine gültige Uhrzeit“ auf die chronologisch sortierten Einträge. Gleiche gültige Zeiten und mehrere ungültige Zeiten behalten jeweils ihre relative Reihenfolge. Die Sortierung ist reine Anzeigelogik. Der Editor verlangt bei einer ausdrücklichen Korrektur eine gültige Uhrzeit und aktualisiert nach dem Speichern die Position des Eintrags und seiner Mahlzeit. Fehlende Zeitfelder oder `null` bleiben beim Anzeigen erhalten. Der konservative Produktlöschschutz bleibt für diese Datensätze wirksam.

F-017 hält nach dem Speichern die betroffene Mahlzeit im sichtbaren Bereich, soweit Dokumenthöhe und Bildschirm es zulassen. F-018 berücksichtigt gramm- und volumenbezogene Portionsangaben aus dem Produkt beziehungsweise der Momentaufnahme. Eine ausdrücklich definierte, abweichende Portion bleibt als eigene Einheit auswählbar. Bei Portionsbasis erlaubt die ausdrücklich hinterlegte Volumenangabe einer Portion die Umrechnung von Volumeneinheiten. Freitext zur Packungsgröße dient nicht als Umrechnungsfaktor.

### E-015 – Historische Speicherbereinigung

Das manuelle Werkzeug `renderCleanup` in `js/app.js` löschte `images.ocr` sowie `nutrients.extraction.warnings` und `nutrients.extraction.qualified_values`. Der Menüabschnitt samt Text, Schaltfläche, Handler und Cursor-Schreibpfad wurde entfernt. Es gab keine ausschließlich zugehörigen CSS-Regeln oder weiteren Module. Aktuelle KI-Warnungen werden in `js/ai-label.js` und `js/foods.js` bei Vorschau und Übernahme ausgewertet. Für neu gespeicherte Herkunftsinformationen bleiben `cleanExtraction` sowie die bestehende Kompatibilitätslogik beim ausdrücklichen Produktspeichern erhalten. Backup und Restore transportieren Altbestände einschließlich historischer Felder, Speicherverwaltung und E-011 sind unabhängig vom entfernten Menüwerkzeug.

### E-017, E-018 und E-020 in 0.4.1-b003

- **E-017.** Die gemeinsame Kopfzeile zeigt die zentrale Build-ID unter dem NutriTrack-Schriftzug. Updateaktion, Datenbankstatus und Umgebungskennzeichnung bleiben erhalten.
- **E-018.** Der Produkteditor bewertet eigene Einheiten bei Änderungen mit derselben Funktion `diaryUnits`, die die Auswahl und Faktoren im Tagebuch erzeugt. Das Tagebuch nennt nicht verfügbare Einheiten aus der aktuellen beziehungsweise gespeicherten Momentaufnahme. Fehlende Berechenbarkeit blockiert das Produktspeichern nicht. E-019 wurde verworfen.
- **E-020.** Manuelle Eingabe, Einzelimport und Massenbackup verwenden `foods.units`. Die optionale Herkunft wird als `gramsSource` und `mlSource` gespeichert. Der Einzelimport 1.4 bietet Mengen getrennt zur Auswahl an. Abweichungen behalten standardmäßig den aktuellen Wert. Der Standardprompt 1.3 der Massenerfassung verlangt getrennte Freigaben für Maßeinheiten bestehender Produkte und bewahrt bei reiner Einheitenergänzung deren Nährwertversionen und Bilder. Benutzerdefinierte Massenprompts bleiben erhalten. Die Datenstruktur und Kompatibilität sind in der [Datenspezifikation](docs/KI_MASSENERFASSUNG_DATENSPEZIFIKATION.md) beschrieben.

### E-021 in 0.4.1-b004

Auf Wunsch und mit Freigabe des Anwenders steht die Aktualisierungsaktion auf allen fünf Hauptseiten im gemeinsamen, scrollenden Kopfbereich rechts neben der Build-ID. Ihre Status- und Fehlermeldungen erscheinen dort getrennt vom Datenbankstatus. Der vorhandene Service-Worker-Ablauf bleibt erhalten. Bei aktivem Navigationsschutz ist der Button deaktiviert. Wenn während einer laufenden Prüfung ein geschützter Editor geöffnet wird, unterbleibt das automatische Neuladen.

### E-021-A01 in 0.4.1-b005

Die genehmigte Ergänzung zeigt im Kopfbereich „Auf Aktualisierung wird geprüft …“ bis zum Abschluss. Nach einer erfolgreichen Prüfung ohne neues Update bleibt „Deine Version ist auf dem neuesten Stand.“ fünf Sekunden sichtbar. Bei einem wartenden Update bleibt „Eine neue Version ist verfügbar.“ mit dem bisherigen Hinweis zur Aktivierung bis zum Wechsel des Zustands sichtbar. Während der Installation bleibt der bisherige Vorbereitungshinweis erhalten. „Aktualisierung konnte nicht geprüft werden.“ und „Keine Internetverbindung.“ verschwinden nach jeweils zehn Sekunden. Neue Meldungen heben alte Ausblendetimer auf. Der Button bleibt während der Prüfung und bei aktivem Navigationsschutz deaktiviert. Der Datenbankstatus ist davon unabhängig.

### Abgenommener Funktionsumfang 0.4.1

Der Anwender bestätigte am 15. und 16.12.2026 auf dem iPhone in TEST alle 5/5 Prüfbereiche mit 49/49 abschließenden Prüfpunkten für `0.4.1-b005`. Es wurden keine neuen Fehler, Auffälligkeiten oder Abweichungen gemeldet. Zum abgenommenen Umfang gehören ET-001 bis ET-008, DI-001 bis DI-010 und E-015. E-016, E-017, E-018, E-020, E-021 und E-021-A01 sind abgenommen. E-019 bleibt verworfen. F-017 und F-018 bleiben geschlossen. Bei F-009 lassen unabhängige Tagebuchdaten die Produktlöschung zu. Bei anderen oder unbekannten Abhängigkeiten bleibt der Löschschutz konservativ.

[Abnahme, TEST-Nachweise und Prüfgrenzen](TESTPLAN.md#gesamtanwenderabnahme-041-b005)

0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7). [PROD-Nachweise und Prüfbilanz](TESTPLAN.md#releaseabschluss-041)

Der Anwender hat die abschließende Fachkonzeption für 0.4.2 – Individuelle Nährwertziele genehmigt. Zum Abschluss von 0.4.1 hatte die technische Umsetzung noch nicht begonnen. NZ-001 bis NZ-016 sind nachfolgend dokumentiert.

### Abgrenzung der Wiederherstellung

Eine vollständige Backup-Wiederherstellung ersetzt den vorhandenen Bestand. Der Anwender lehnte eine integrierte selektive Zusammenführung ab. Die einmalige Zusammenführung mit einem externen KI-Prompt blieb außerhalb der Anwendung.

## Individuelle Nährwertziele 0.4.2-b001

Alle Anforderungen NZ-001 bis NZ-016 sind in b001 umgesetzt und abgenommen (16/16). Der Anwender bestätigte am 16.12.2026 in der installierten TEST-PWA auf dem iPhone 58/58 Prüfpunkte. Die Abnahme gilt für den in TEST veröffentlichten Build. Die PROD-Freigabe für 0.4.2 steht aus. [Prüfnachweise](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b001)

### Zwölf genehmigte Entscheidungen

1. Alle Nährwertziele werden ausschließlich manuell festgelegt.
2. Es sind mehrere frei benennbare Profile ohne vorgegebene Anzahl möglich.
3. Der Anwender ordnet Profile pro Tag manuell zu und kann ein Standardprofil festlegen.
4. Neben Kalorien und Hauptmakronährstoffen sind weitere Nährstoffziele einzeln auswählbar.
5. Frühere Tagesziele bleiben bei Profiländerungen unverändert.
6. Je Nährstoff stehen Zielwert, Mindestmenge und Höchstmenge zur Wahl.
7. Kalorien und Makros sind unabhängig. Rechnerische Abweichungen lösen nur einen Hinweis aus.
8. Die dauerhafte Speicherung erfolgt beim ersten gespeicherten Eintrag mit Standardprofil oder bei ausdrücklicher Zuordnung.
9. Vergangene Tagesziele dürfen durch ausdrückliche manuelle Zuordnung geändert werden.
10. Energie und Hauptmakros bleiben sichtbar. Weitere Nährstoffe sind ausklappbar.
11. Das Tagebuch bleibt ohne Zielprofil uneingeschränkt nutzbar.
12. Auch am laufenden Tag ändern Profiländerungen kein bereits gespeichertes Tagesziel automatisch.

### Anforderungen

| ID | Genehmigter Umfang |
|---|---|
| NZ-001 | Manuelle Eingabe eines individuellen Energieziels in kcal. |
| NZ-002 | Eiweiß, Kohlenhydrate und Fett einzeln in g vorgeben. |
| NZ-003 | Weitere Standardnährstoffe und zusätzliche Nährstoffe aus der Lebensmitteldatenbank mit vorhandener Einheit auswählen. Gespeicherte Ziele bleiben unabhängig vom aktiven Produktbestand erhalten. |
| NZ-004 | Mehrere frei benennbare Profile ohne automatische Erstellung. |
| NZ-005 | Manuelle Tageszuordnung, höchstens ein aktiver Standard und Nutzung ohne Standard. |
| NZ-006 | Energiekreis und Fortschrittsbalken grafisch bei 100 % begrenzen. Tatsächliche Prozentwerte auch darüber anzeigen. Status in Textform, mobil in beiden Designs. |
| NZ-007 | Aufnahme, Ziel und verbleibende, erforderliche, verfügbare oder überschrittene Menge aus den gespeicherten Einträgen anzeigen. Nur für die Anzeige runden. |
| NZ-008 | Unabhängige historische Tageskopien mit Profilname, Referenz, Datum, Zeitpunkt und vollständigen Zielen führen. |
| NZ-009 | Profile und Tageskopien in vollständige Sicherung und Wiederherstellung einbeziehen. Alte Sicherungen bleiben kompatibel. |
| NZ-010 | Profile anlegen, bearbeiten, duplizieren und archivieren. Archivierte Profile scheiden aus Auswahl und Standard aus. |
| NZ-011 | Je Ziel wahlweise Zielwert, Mindestmenge oder Höchstmenge. Null ist ein gültiges Ziel ohne Prozentrechnung. |
| NZ-012 | Bei vier gültigen Hauptzielen vereinfachte Makroenergie in kcal nach 4 × Eiweiß + 4 × Kohlenhydrate + 9 × Fett und Differenz zum Energieziel anzeigen. Keine Bedarfsermittlung, Anpassung oder Speichersperre. |
| NZ-013 | Ohne Profil alle Tagebuchfunktionen und Tageswerte erhalten. Keine erfundenen Ziele oder Prozente. |
| NZ-014 | Bekannte Null, unbekannte Aufnahme, Teilsummen und inkompatible Einheiten unterscheiden. Keine Schätzungen. |
| NZ-015 | Bewusstes Ersetzen oder Entfernen nur für den gewählten Tag nach Bestätigung, auch rückwirkend und bei erneuter Zuordnung desselben Profils. |
| NZ-016 | Ungespeicherte Profiländerungen bei Navigation und Abbruch schützen. Aktualisierungsaktion im Editor sperren und bei Seitenwechsel den browserseitigen Verlassensschutz anfordern. |

### Speicherung und Bestandsschutz

Der vorhandene Store `targets` verwendet weiterhin `id` als Schlüssel. IndexedDB-Version 1, Backupformat 1 und die zwölf Export-Stores bleiben unverändert. `backups` ist ausgeschlossen. Die Grenzen für komprimierte und entpackte Daten betragen je 512 MiB.

- Profile haben die ID `nz-profile:<UUID>`, `kind=nz-profile-v1`, `revision`, `name`, `goals` und die optionalen Schalter `isDefault` und `archived` (fehlend bedeutet inaktiv für den jeweiligen Schalter). Ein Standardwechsel setzt den vorherigen Standard in derselben Transaktion zurück.
- Jeder Eintrag in `goals` enthält `key`, `name`, `unit`, `type` (target, min oder max) und `value`. Standards nutzen den Tagebuchschlüssel. Zusätze nutzen das JSON-Paar aus getrimmtem kleingeschriebenem Namen und getrimmter Einheit. Es erfolgt keine Umrechnung zwischen Einheiten. Ein Schlüssel kommt je Profil höchstens einmal vor.
- Ein nicht leerer Name und mindestens ein endlicher, nicht negativer Wert sind Pflicht. Komma und Punkt werden akzeptiert. Leere Felder entfallen. Ein expliziter Nullwert bleibt erhalten.
- Tageskopien haben die ID `nz-day:YYYY-MM-DD`, `kind=nz-day-v1`, `revision`, lokales `date`, ISO-Zeitpunkt `assignedAt`, `profileId`, historischen `name` und kopierte `goals`. Bei ausdrücklichem „Ohne Zielprofil“ sind Referenz und Name null und die Zielliste leer. Dieser Datensatz verhindert erneute Standardzuordnung.
- Fehlt der Datensatz, ist das Ziel offen. Das Öffnen schreibt nichts. Nur bei leerer Eintragsliste erscheint gegebenenfalls eine Standardvorschau. Beim Übergang von leer zu befüllt sichert die Tagebuchtransaktion den aktuellen Standard, sofern noch keine Zuordnung besteht. Das gilt auch beim Verschieben. Ohne Standard bleibt der Tag ohne automatische Ziele. Bestehende Einträge lösen keine rückwirkende Zuordnung aus. Das Löschen des letzten Eintrags lässt die Kopie bestehen.
- Schreibtransaktionen prüfen die betreffenden Revisionen. Die Standardübernahme läuft zusammen mit dem Eintrag in einer IndexedDB-Transaktion über `diary`, `targets` und bei Produktauswahl auch `foods` und `nutrients`. Eine manuelle Profil- oder Zieländerung schreibt nur in `targets`. Unbekannte Felder bestehender Datensätze bleiben beim Aktualisieren erhalten.

### Auswertungsregeln

Bei vollständigen Angaben zeigt der Zielwert unterhalb die Restmenge, bei Gleichheit „Ziel erreicht“ und darüber die Überschreitung. Beim Minimum zählt die noch erforderliche Menge, ab Erreichen gilt „Mindestziel erreicht“. Beim Maximum wird die verfügbare Menge angezeigt, bei Gleichheit „Grenze erreicht“ und darüber eine Warnung mit der Überschreitung.

Ohne Einträge beträgt die Aufnahme null. Fehlen alle passenden Werte, ist die Aufnahme unbekannt. Bei Teilsummen kann die tatsächliche Aufnahme höher sein. Eine bereits erreichte Mindestmenge und eine bereits überschrittene Höchstmenge sind sicher. Unterhalb oder genau an der Höchstmenge bleibt die Einhaltung ungewiss. Ein fester Zielwert gilt bei lückenhaften Angaben niemals als exakt erreicht. Überschreitungen auf Basis von Teilsummen sind Untergrenzen.

## Geplante Erweiterungen nach 0.4.2-b001

Die Verbesserungsvorschläge sind eigenständige Erweiterungen. Sie ändern weder die Abnahmekriterien noch das Ergebnis von b001.

### 0.4.2-b002

Auf die grundsätzliche Genehmigung folgte die ausdrückliche Freigabe der abschließenden Fachkonzeption und lokalen Umsetzung durch Projektleitung und Anwender. Alle 34 Anforderungen sind umgesetzt und technisch abgenommen. Nach erfolgreicher TEST-Bereitstellung schloss der Anwender am 16.12.2026 die iPhone-Abnahme ab. 47/49 Prüfpunkte bestanden. Die zwei Abweichungen akzeptierte der Anwender nachträglich. Es gibt keine blockierenden Fehler. [Prüfzuordnung](TESTPLAN.md#lokale-prüfungen-042-b002) · [Abnahme und Bilanz](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b002)

| ID | Umfang |
|---|---|
| E-022 | Die Menüseite mit Untermenüs neu strukturieren. |
| E-023 | Appweit vorwärts und zurück navigieren und dabei den Navigationsschutz beibehalten. |
| E-024 | Den Abschluss und die Ergebnisse der Bildoptimierung in einer eindeutigen Übersicht darstellen. |
| E-025 | Archivierte Datensätze zentral anzeigen und verwalten. |

#### E-022 – Menüstruktur

| ID | Verbindliche Anforderung |
|---|---|
| E022-01 | Die Menü-Hauptseite dient ausschließlich der Übersicht über fünf Verwaltungsbereiche. |
| E022-02 | Jeder Bereich öffnet eine eigene Unterseite. |
| E022-03 | Alle bisherigen Verwaltungsfunktionen bleiben erreichbar und behalten ihre fachliche Funktionsweise. |
| E022-04 | Bereiche und Unterseiten folgen einer einheitlichen Gestaltung in beiden Designs. |
| E022-05 | Die untere Hauptnavigation mit Heute, Produkte, Rezepte, Statistik und Menü bleibt dauerhaft am Bildschirmrand fixiert (F-019). |
| E022-06 | Versionsanzeige, Aktualisierungsbutton und Umgebungskennzeichnung bleiben erhalten. |

| Bereich | Untermenü |
|---|---|
| Nährwertziele | Zielprofile verwalten · Neues Zielprofil |
| Datensicherung | Datensicherung erstellen · Datensicherung wiederherstellen · Sicherungsstatus |
| Speicherverwaltung | Speicherübersicht · Bildoptimierung |
| Archiv | Archivierte Lebensmittel · Archivierte Zielprofile |
| Einstellungen | Erscheinungsbild · App-Informationen |

Der Sicherungsstatus zeigt den letzten vermerkten Export und die geschätzte Auslastung. Ob die ZIP-Datei extern gespeichert wurde, prüft der Anwender.

#### E-023 – Appweite Navigation

| ID | Verbindliche Anforderung |
|---|---|
| E023-01 | Ein interner Verlauf führt zur zuvor oder danach besuchten Ansicht. Neue Navigation nach „Zurück“ entfernt den Vorwärtszweig. Unmittelbare Wiederholungen derselben Ansicht entfallen. |
| E023-02 | „Zurück“ und „Vor“ bleiben unter dem Kopfbereich sichtbar und beim Scrollen am Bildschirm fixiert. |
| E023-03 | Richtungen ohne erreichbaren Eintrag sind deaktiviert. |
| E023-04 | Haupt- und Verlaufsnavigation schützen ungespeicherte Produktdaten, offene KI-Arbeiten, Zielprofile, Tagebucheinträge und weitere geschützte Eingaben. Abbruch erhält Ansicht, Eingaben und Verlaufsposition. Alternative Wege und Browserereignisse dürfen den Schutz nicht umgehen. |
| E023-05 | Produktliste mit Suchbegriff, Filter, Sortierung und Scrollposition wiederherstellen. Gewähltes Tagesdatum und relevante Unterseitenparameter erhalten. |
| E023-06 | Fehlt der Datensatz beim Wiederöffnen, führt die Navigation zur zugehörigen Übersicht. |
| E023-07 | Nur flüchtige Ansichtshistorie. Kein Eintrag in IndexedDB oder Local Storage. Ein vollständiger Neustart beginnt einen neuen Verlauf. |
| E023-08 | Der Inhalt bleibt scrollbar. Leiste, Hauptnavigation, Eingabefelder und Bedienflächen müssen auch in Hoch- und Querformat mit Safe Areas und Bildschirmtastatur erreichbar bleiben. |

Der Verlauf enthält Ansichtsparameter und IDs. Beim Öffnen liest die App die aktuellen Datensätze neu. Navigation macht gespeicherte Änderungen niemals rückgängig. Der Verlauf wechselt erst nach Zustimmung des jeweiligen Editors. Es gibt keine Kopplung der App-Ansichten an Browser-History-Einträge. Für das Verlassen des Dokuments wird bei geschützten Änderungen der browserseitige Schutz angefordert.

**Entscheidungen zur iPhone-Abnahme vom 16.12.2026**

- **F-019 – Durch Anwenderentscheidung geschlossen.** Der Anwender hat die Beanstandung der fixierten unteren Hauptnavigation ausdrücklich zurückgenommen. Die Fixierung gehört zum gewünschten Bedienkonzept. Es gab keine technische Fehlerbehebung.
- **E-023-A01 – Native iPhone-Navigationsgesten.** Seitliche Wischgesten zum Wechsel zwischen Ansichten stehen dem Anwender in der installierten PWA nicht zur Verfügung. Er akzeptiert die vorhandenen Schaltflächen „Zurück“ und „Vor“. Eine zusätzliche Gestensteuerung ist ausgeschlossen. Der Schutz ungespeicherter Änderungen gemäß E023-04 bleibt verpflichtend.
- **F-020 – Flackern bei Texteingaben.** Beim erneuten iPhone-Test trat das Flackern kaum noch auf. Der Anwender meldete den Prüfpunkt als bestanden. Die technische Ursache ist unbestätigt. Der Befund bleibt unter Beobachtung und blockiert die Abnahme nicht. Eine Korrektur ist nicht beauftragt. Bei erneutem Auftreten bedarf eine gezielte Untersuchung gesonderter Freigabe.

#### E-024 – Abschluss der Bildoptimierung

| ID | Verbindliche Anforderung |
|---|---|
| E024-01 | Analyse, Optimierung, Übernahme, Abschluss, Abbruch und Fehler unterscheiden. Eine eindeutige Abschlussmeldung zeigt den Speicherstatus. |
| E024-02 | Tatsächlichen Speicherbedarf der Bilddaten vor und nach dem Lauf anzeigen. |
| E024-03 | Absolute und prozentuale Ersparnis ausweisen. Bei null Ausgangsbytes entfällt die Prozentangabe. |
| E024-04 | Geprüfte, erfolgreich optimierte und unveränderte bzw. übersprungene Bilder zählen. |
| E024-05 | Anzahl und Hinweis zu aufgetretenen Fehlern anzeigen. |
| E024-06 | Ersparnis in der Vorschau nur als Möglichkeit ausweisen. Nur tatsächlich übernommene Änderungen als Erfolg zählen. |
| E024-07 | Abschlussübersicht bis zur manuellen Bestätigung sichtbar halten. Keine automatische Ausblendung, keine dauerhafte Berichtshistorie. |
| E024-08 | Keine Erfolgsmeldung bei ausstehender oder fehlgeschlagener Speicherung. |

Die Prüfung der Sicherung, die Qualitätsparameter, die Optimierung und der atomare Worker-Abgleich bleiben erhalten. Der Abschluss meldet „Bildoptimierung abgeschlossen“, „Keine Optimierung erforderlich“, „Ergebnis mit Fehlerhinweisen“ oder „Bildoptimierung abgebrochen“. Der Speicherstatus unterscheidet „Änderungen gespeichert“, „Änderungen nicht gespeichert“ und „Änderungen konnten nicht gespeichert werden“.

Erst nach erfolgreichem Transaktionsabschluss ergibt sich der Nachher-Wert aus den unter Sperre abgeglichenen Originalen und den tatsächlich übernommenen Blobs. Ohne Übernahme liest die Anzeige den Bildbestand erneut aus. Änderungen anderer Fenster zählen nicht zur Ersparnis. Fehlerhafte Bilddaten und ausgeschlossene Bilder bleiben unverändert.

#### E-025 – Archivverwaltung

| ID | Verbindliche Anforderung |
|---|---|
| E025-01 | Zentraler Archivbereich mit Wechsel zwischen den unterstützten Datensatzarten. |
| E025-02 | Archivierte Lebensmittel auflisten. |
| E025-03 | Archivierte Zielprofile auflisten. |
| E025-04 | Anzahl je Datensatzart anzeigen. |
| E025-05 | Im gewählten Archiv suchen. Leeres Archiv und ergebnislose Suche unterscheiden. |
| E025-06 | Datensatzdetails vor der Aktion einsehen. |
| E025-07 | Einzelne Datensätze mit vorhandener ID und zugehörigen Daten reaktivieren. Sie sind anschließend wieder aktiv und verschwinden aus dem Archiv. |
| E025-08 | Aktive und archivierte Lebensmittel einzeln endgültig löschen (E-025-A01). Bei Zielprofilen ist die Löschung weiterhin nur für einzelne archivierte Profile zulässig. Keine Sammellöschung. |
| E025-09 | Vor dem Löschen den Datensatz eindeutig benennen, auf die Unwiderruflichkeit hinweisen und Abbruch ermöglichen. Sperrgründe verständlich anzeigen. |
| E025-10 | Historische Ernährungstagebucheinträge und Tageszielkopien bleiben bei beiden Aktionen unverändert. |
| E025-11 | Ein reaktiviertes Zielprofil wird nicht automatisch Standard. |
| E025-12 | Erst nach erfolgreichem Datenbankabschluss Erfolg anzeigen und die Übersicht mit den Anzahlen aktualisieren. Bei Fehlern den Datensatz sichtbar lassen. |

Die gemeinsame Oberfläche verwendet je Datensatzart eigene Lese- und Aktionsfunktionen auf den vorhandenen Archivierungszuständen. Es gibt keinen zusätzlichen Archiv-Store und keine Rezeptverwaltung.

**E-025-A01 – Beide Löschwege für Lebensmittel.** Die Anwenderentscheidung hebt die im ersten lokalen b002-Stand eingeführte Archivpflicht für Lebensmittel auf. Aktive Lebensmittel lassen sich wie in b001 direkt in der Produktliste löschen. Archivierte Lebensmittel können weiterhin über die zentrale Archivverwaltung gelöscht werden. Beide Wege wurden mit U-B002-04 vollständig abgenommen. Sicherheitsabfrage, Abhängigkeitsprüfungen und Bestandsschutz bleiben verbindlich.

Beide Wege verwenden dieselbe Vorschau mit Name, LM-Code und Umfang der Löschung. Abbrechen lässt die Daten unverändert. Nach ausdrücklicher Bestätigung prüft die Schreibtransaktion den Produktstand einschließlich Archivstatus, die Abhängigkeiten und den Umfang erneut. Alle bisherigen Sperren bleiben wirksam. Die atomare Löschung umfasst nur das gewählte Lebensmittel mit seinen eigenen Nährwertversionen, Bildern einschließlich Bildhistorie und Bildzählern. Der globale Produktzähler und historische Tagebucheinträge bleiben erhalten. Erst nach erfolgreichem Transaktionsabschluss erscheinen die Erfolgsmeldung und die aktualisierte Übersicht.

Für Zielprofile prüft die Schreibtransaktion ID, Datensatzart, Archivstatus, Standardkennzeichen und Revision. Sie löscht nur das gewählte archivierte Profil oder reaktiviert es mit neuer Revision und zurückgesetztem Standardkennzeichen. Die ursprüngliche Profil-ID in einer unabhängigen Tageskopie bleibt eine historische Angabe. Weder Tageskopien noch andere Profile werden neu zugeordnet oder umgeschrieben.

### 0.4.2-b003

Der Zwischenbuild `0.4.2-b002.1` entfällt auf ausdrückliche Entscheidung des Anwenders. E-026 und E-027 sind in b002 nicht umgesetzt.

Beim Abschluss von b002 war E-027 genehmigt. Für E-026 standen damals die fachliche Ausarbeitung, die ernährungswissenschaftliche Prüfung und die Freigabe der Toleranzen, der Darstellung und der Umsetzung aus. Die Aufträge 1.0 und 1.1 vom 16.12.2026 legen die Bewertungsregeln fest und genehmigen die lokale Umsetzung. Eine medizinische Validierung lässt sich daraus nicht ableiten.

**Abgenommener Stand vom 16.12.2026.** Alle 38 Anforderungen sind umgesetzt und [technisch verifiziert](TESTPLAN.md#lokale-prüfungen-042-b003), davon 33 für E-026 und fünf für E-027. E-026-A01 präzisiert E-026-01 bis -03 und -24 bis -29 und zählt nicht zusätzlich. Die [Abnahme auf dem iPhone in der öffentlichen TEST-Anwendung](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b003) ist mit 44/44 bestandenen Prüfpunkten abgeschlossen. Die PROD-Freigabe steht aus.

#### Anforderungen und Zuordnung der lokalen Prüfungen

| ID | Verbindliches Verhalten | B003 |
|---|---|---|
| E-026-01 | Zentrale Auswahl unter Menü → Einstellungen → Ernährungs- und Trainingsziel. | T01 |
| E-026-02 | Genau ein wirksames Standardziel, explizite Wahl dauerhaft speichern. | T01 |
| E-026-03 | Prozentgrenzen und manuelle absolute Nährwertziele unabhängig verwalten. | T01 |
| E-026-04 | Vier unveränderliche Vorlagen der Matrix Version 1 verwenden. | T01, T03 |
| E-026-05 | Je vier individuelle Prozentwerte für jeden der vier Hauptwerte verwalten. | T02 |
| E-026-06 | Jede Vorlage als unabhängige Kopie in alle 16 Felder übernehmen. | T02 |
| E-026-07 | Nur vollständige, endliche und widerspruchsfreie Grenzen speichern. | T02 |
| E-026-08 | Ungespeicherte Eingaben beim Verlassen schützen, Abbruch erhält den Entwurf. | T02 |
| E-026-09 | Gültiges Ernährungsziel und Nährwertzielprofil über der Tagesübersicht anzeigen. | T01 |
| E-026-10 | Im Tagebuch nur das absolute Profil wählen lassen, das Ernährungsziel ausschließlich anzeigen. | T01 |
| E-026-11 | Farbige Toleranzzonen im Energiering darstellen. | T03 |
| E-026-12 | Eiweiß, Kohlenhydrate und Fett als horizontale Balken mit Zonen darstellen. | T03 |
| E-026-13 | Ist-Aufnahme und exaktes Soll getrennt markieren. | T03 |
| E-026-14 | Stabile Skala von 0 bis 150 %, bei Bedarf individuelle Skala erweitern. | T03 |
| E-026-15 | Außerhalb der Skala nur den Marker begrenzen. Menge, Prozentwert und Überlauf anzeigen. | T03 |
| E-026-16 | Optimalen Bereich und Bewertungsstatus in Textform ausgeben. | T03 |
| E-026-17 | Zielwert beidseitig, Mindest- und Höchstmenge jeweils einseitig bewerten. | T04 |
| E-026-18 | Tatsächliche Zielerfüllung und Toleranzstatus getrennt ausweisen. | T04 |
| E-026-19 | Relevante Unterschreitungen heute neutral mit „Tag läuft“ kennzeichnen. | T04 |
| E-026-20 | Alle anwendbaren Farbzonen auch am laufenden Tag zeigen. | T03, T04 |
| E-026-21 | Vergangenheit historisch bewerten, Zukunft ohne Abschluss und leere Tage ohne Bewertung anzeigen. | T04, T05 |
| E-026-22 | Unbekannte Werte und Teilsummen kennzeichnen. Nur sichere Aussagen treffen. | T04 |
| E-026-23 | Bei Nullzielen nur Mengen auswerten, ohne Prozentdivision und ohne Toleranzzonen. | T04 |
| E-026-24 | Altdaten ohne Ernährungsziel und ausdrücklich deaktivierte Bewertung in der bisherigen Ansicht belassen. | T04, T05 |
| E-026-25 | Ernährungsziel, aufgelöste Matrix und Version eigenständig je Datum speichern. | T05 |
| E-026-26 | Gespeicherte Zielinformationen gegen nachträgliche automatische Änderungen schützen. | T05 |
| E-026-27 | Nach bewusster Profilneuzuordnung dieselben Tagesprozente auf die neuen Mengen anwenden. | T05 |
| E-026-28 | Historische Bestandsdaten auch bei nachträglicher Bearbeitung nicht automatisch ergänzen. | T05 |
| E-026-29 | Einstellungen und Tagesinformationen sichern, alte und neue Backups wiederherstellen. | T06 |
| E-026-30 | Bilanz nach Hinzufügen, Bearbeiten und Löschen unmittelbar aktualisieren. | T03 |
| E-026-31 | Ungerundet vergleichen und den Grenzwert der günstigeren Zone zuordnen. | T03 |
| E-026-32 | Farb- und Textanzeigen in beiden Designs auf mobilen Bildschirmen lesbar halten. | T03 |
| E-026-33 | Zusätzliche Nährstoffe mit bisheriger Logik und ohne Toleranzmatrix auswerten. | T04 |
| E-027-01 | Nur den Designschalter in der Kopfzeile entfernen. | T07 |
| E-027-02 | Designwahl unter Menü → Einstellungen → Erscheinungsbild erhalten. | T07 |
| E-027-03 | Designwahl weiterhin dauerhaft unter `theme` speichern. | T07 |
| E-027-04 | Version, Aktualisierung, Status und Umgebungshinweis erhalten. | T07 |
| E-027-05 | „Zurück“, „Vor“ und fixierte untere Hauptnavigation erhalten. | T07 |

#### Toleranzmatrix Version 1

Jede Zelle nennt zuerst die optimale Abweichung und danach die äußeren Grenzen in Prozent des absoluten Zielwerts. Die Regeln gelten ausschließlich innerhalb von NutriTrack. Sie sind keine medizinischen Grenzwerte, Sicherheitsgrenzen oder persönlichen Empfehlungen.

| Ernährungsziel | Energie | Eiweiß | Kohlenhydrate | Fett |
|---|---|---|---|---|
| Körperfettabbau | −5/+3 · −10/+7 | −5/+15 · −15/+30 | −15/+15 · −25/+25 | −10/+10 · −20/+20 |
| Body Recomposition | −5/+5 · −10/+10 | −5/+15 · −15/+30 | −15/+15 · −25/+25 | −10/+10 · −20/+20 |
| Muskelaufbau | −3/+5 · −7/+10 | −5/+15 · −15/+30 | −10/+10 · −20/+20 | −10/+10 · −20/+20 |
| Gewichtserhaltung | −5/+5 · −10/+10 | −15/+15 · −25/+25 | −15/+15 · −25/+25 | −15/+15 · −25/+25 |

**Individuell** verwendet vier Abweichungsbeträge je Hauptwert in der Reihenfolge `optimalBelow`, `optimalAbove`, `outerBelow`, `outerAbove`. Komma und Punkt sind zulässig. Null ist eine gültige Eingabe. Leere, negative oder nicht endliche Eingaben sind ungültig. Eine Unterschreitung darf höchstens 100 % betragen. Je Seite gilt außen ≥ optimal. Bei Gleichheit entfällt dort Gelb. **Ohne Toleranzbewertung** deaktiviert die Zonen. Die gespeicherten individuellen Werte bleiben bei einem Moduswechsel erhalten.

**Rechnung und Darstellung.** Für Ziel Z und Betrag p ergeben sich die Grenzen aus Z × (1 − p/100) und Z × (1 + p/100). Die App vergleicht vor jeder Anzeigerundung. Dezimalkoeffizienten vermeiden Zwischenfehler etwa bei 200 × 1,15. Grün schließt die optimalen Grenzen ein. Gelb gilt außerhalb von Grün bis einschließlich der äußeren Grenzen. Rot gilt jenseits der äußeren Grenzen. Nicht darstellbare Ergebnisse liefern keine gültige Bewertung. Bei aktiven Toleranzen ersetzt die Skala von 0 bis max(150, 100 + äußere Überschreitung) Prozent je Hauptwert die grafische 100-%-Begrenzung von NZ-006. Die Aufnahme beeinflusst die Skala nicht. Ohne Toleranzen bleibt NZ-006 unverändert.

- Bei Mindestmengen zählt nur die Unterseite, bei Höchstmengen nur die Oberseite. Die tatsächliche Vorgabe bleibt exakt. Bei Body Recomposition sind 195 g Eiweiß für ein Minimum von 200 g optimal, trotzdem fehlen 5 g. Auch eine tatsächliche Überschreitung der Höchstmenge bleibt innerhalb von Grün sichtbar.
- Heute ist Grün vorläufig. Noch offene relevante Unterschreitungen bleiben neutral. Sichere Überschreitungen werden nach Zielart bewertet. Bei Teilsummen kann die Aufnahme höher sein. Eine bereits erreichte Mindestmenge oder Überschreitung bleibt erkennbar. Eine ungewisse Einhaltung, Unter- oder punktgenaue Zielerreichung wird nicht behauptet.
- Ohne absolute Zielwerte gibt es keine Toleranzbewertung. Die App berechnet keinen Bedarf und erhebt keine Körper- oder Aktivitätsdaten. Wochen- und Monatsbewertungen sowie zusätzliche nährstoffspezifische Toleranzen sind ausgeschlossen.

#### E-026-A01 und Bestandsschutz

- In `settings` liegt höchstens ein Datensatz mit `id=nutritionTolerance`. Sein `value` enthält `revision` (UUID), `mode`, `matrixVersion` und gegebenenfalls `customMatrix`. Die Modi heißen `fatLoss`, `recomposition`, `muscleGain`, `maintenance`, `custom` und `none`. Die Matrix enthält die vier Felder für jeden der Schlüssel `energy_kcal`, `protein_g`, `carbohydrates_g` und `fat_g`. Die Schreibtransaktion vergleicht die gelesene Revision mit dem aktuellen Stand.
- Nur ein fehlender Datensatz ergibt ohne Schreibvorgang die Werkseinstellung Body Recomposition. Das gilt auch beim Upgrade und nach älteren Restores. Eine ungültige Einstellung erzeugt einen Hinweis und keine Bewertung. Eine ausdrücklich deaktivierte Bewertung bleibt deaktiviert.
- In `targets` liegt die unabhängige Tageskopie unter `nz-nutrition:YYYY-MM-DD` mit `kind=nz-nutrition-v1`, lokalem `date`, `assignedAt`, `mode`, `matrixVersion` und vollständiger aufgelöster `matrix`. Bei `none` ist die Matrix leer (`null`). Bei ungültiger Ausgangseinstellung bleiben Modus, Matrix und Version als ungültig erkennbar (`null`). Die Anzeige liest ausschließlich die Tageskopie, sobald sie vorhanden ist.
- Bei neuen Tagen ab heute gilt der frühere Zeitpunkt von erstem erfolgreich gespeichertem Eintrag und ausdrücklicher Tagesprofilzuordnung einschließlich „Ohne Zielprofil“. Vorschauen schreiben nichts. Speichert man zunächst nur die leere Mahlzeitenstruktur eines neuen Tages, kennzeichnet `nz-pending-v1` unter demselben Schlüssel nur dessen Herkunft. Erst beim Auslöser wird daraus eine Zielkopie mit der dann gültigen Auswahl.
- Die bisherige absolute Kopie `nz-day:YYYY-MM-DD` bleibt unabhängig. Fehlende Zuordnung, zugewiesenes Profil und ausdrückliches „Ohne Zielprofil“ bleiben getrennt. Nur bei fehlender Zuordnung kann die automatische Standardprofilübernahme greifen. Eine Profilneuzuordnung ändert keine gespeicherte Toleranzmatrix.
- Eine Schreibtransaktion umfasst `diary`, `targets`, `settings` und bei Produktauswahl auch `foods` und `nutrients`. Scheitert die erforderliche Tageskopie, entfällt auch der Eintrag. Keine neuen Felder in Tagebuchdatensätzen. Bestehende Tage ohne Kopie, auch der laufende b002-Tag, erhalten keine rückwirkende Zuordnung. Profiländerungen, Archivierung, Eintragsänderungen, letzte Löschung, Aktualisierung und spätere Vorlagenänderungen schreiben Tageskopien nicht um.
- Die vorhandene vollständige Sicherung erfasst beide Stores. IndexedDB 1 mit 13 Stores, Backupformat 1 mit zwölf Export-Stores ohne `backups`, je 512 MiB komprimiert und entpackt. Keine Migration.

## Erweiterungen nach der Abnahme von 0.4.2-b003

Die ursprünglichen Wünsche und die Abnahme von b003 bleiben dem damaligen Stand zugeordnet. Der Auftrag 1.0 vom 17.12.2026 gab E-026-A02 und E-028 für **0.4.2-b004** frei. Alle 30 Anforderungen sind erfüllt und [technisch geprüft](TESTPLAN.md#lokale-prüfungen-042-b004). Der Auftraggeber hat beide Erweiterungen am 17.12.2026 nach [praktischer Sichtung in TEST](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b004) abgenommen.

### E-026-A02 Individuelle Tageszuordnung des Ernährungs- und Trainingsziels

Wer vor der ersten Buchung vergessen hat, das zentrale Ziel umzustellen, kann den gewählten Tag gezielt korrigieren. In b003 gilt E-026-10 mit ausschließlicher Anzeige im Tagebuch. Ab b004 erlaubt ausschließlich die bestätigte Einzelzuordnung eine Ausnahme. Das automatische Verhalten aus E-026-A01 bleibt erhalten. Das Öffnen eines Tages weist ihm kein Ziel zu.

| ID | Verbindliches Verhalten ab b004 | Prüfung |
|---|---|---|
| A02-01 | Alle sechs bestehenden Modi in der Tagesbilanz auswählen. | T01 |
| A02-02 | Vergangene, heutige, künftige, leere und bereits bebuchte Tage unterstützen. | T01 |
| A02-03 | Wiederholt zuordnen, auch denselben Modus mit den jetzt gespeicherten Grenzen. | T01 |
| A02-04 | „Für diesen Tag übernehmen“ öffnet die Bestätigung mit fest gebundenem Datum, Ziel und Folgen. Erst „Übernehmen“ speichert. | T01 |
| A02-05 | Gültige Matrix und Version eigenständig speichern. „Individuell“ kopiert die zentral gespeicherten Werte, „Ohne Toleranzbewertung“ speichert die Deaktivierung. | T01, T02 |
| A02-06 | Standardziel und individuelle Einstellungen unverändert lassen. | T01, T02 |
| A02-07 | Nur das bestätigte Datum ändern. | T01, T02 |
| A02-08 | Absolute Zielprofile und Tageskopien erhalten. Auch umgekehrt bleibt bei Profilwechsel die Ernährungskopie bestehen. | T02 |
| A02-09 | Buchungen und Mahlzeiten sowie zugehörige Lebensmittel, Nährwertversionen und Bilder bewahren. | T02 |
| A02-10 | Nach dem Speichern Ziel, Zonen, Optimalbereich und Bewertung direkt aktualisieren. Ohne absolute Vorgaben keine Toleranzbewertung. | T01 |
| A02-11 | Historische Tage auch ohne gespeichertes Ernährungsziel ausdrücklich zuordnen. Keine automatische Rückwirkung. | T01 |
| A02-12 | Die neuen Zuordnungen vollständig sichern und wiederherstellen. | T02 |
| A02-13 | Veraltete Schreibversuche ablehnen, Vormerkungen eindeutig ablösen und Teilzustände bei Fehlern ausschließen. | T02 |
| A02-14 | Abbruch und unbestätigte Auswahl verändern keine Daten. | T01 |

**Speichern und Schutz.** Die App liest die Ernährungskopie und die Einstellungsrevision zusammen mit der Tagesansicht. Die Schreibtransaktion vergleicht den aktuellen Datensatz mit dem gelesenen Stand einschließlich einer eventuellen Revision. Das erfasst auch ältere Einträge ohne Revision, Vormerkungen und bisher fehlende Einträge. Für „Individuell“ prüft sie zusätzlich die Revision der Einstellungen und die Gültigkeit der Matrix. Fehlende oder ungültige Grenzen führen zu einem Hinweis ohne Ersatzziel. Bei Konflikten muss der Tag erneut geöffnet werden.

Nur `targets` erhält unter `nz-nutrition:YYYY-MM-DD` die Tageskopie `nz-nutrition-v1` mit neuer `revision` (UUID), `assignedAt`, `date`, `mode`, `matrixVersion` und aufgelöster `matrix` (bei `none` weiterhin `null`). Die Kopie ersetzt gegebenenfalls `nz-pending-v1` am selben Schlüssel. Die App aktualisiert die Bilanz erst nach Transaktionsabschluss. Die Berechnung aus b003 und die automatische Standardprofilzuordnung bleiben erhalten. Auch das Löschen des letzten Eintrags lässt die Ernährungskopie bestehen.

### E-028 Integrierte Versions- und Änderungshistorie

Das mit b003 genehmigte Konzept ist in b004 als eigene Einstellungsseite umgesetzt. Die persönlichen Daten und die App-Historie sind getrennt. Es gibt keinen zusätzlichen Store und keine externe Abfrage.

| ID | Verbindliches Verhalten ab b004 | Prüfung |
|---|---|---|
| E-028-01 | Eigene Seite unter Menü → Einstellungen → Versionshistorie im bestehenden Ansichtsverlauf. | T04 |
| E-028-02 | Installierten Build und Umgebung aus `NutriTrackBuild` anzeigen. | T03, T04 |
| E-028-03 | Belegte Änderungen seit dem ersten dokumentierten Stand rekonstruieren. | T03 |
| E-028-04 | Versionen und Builds getrennt führen. Reine Dokumentations- und Abnahmestände erhalten keinen eigenen App-Eintrag. | T03 |
| E-028-05 | Neueste Einträge zuerst anzeigen. | T03 |
| E-028-06 | Nur passende Kategorien aus Neu, Erweitert, Verbessert, Korrigiert, Entfernt und Kompatibilität nutzen. | T03 |
| E-028-07 | Jeden Eintrag einzeln aufklappen können. Beim ersten Öffnen ist der installierte Build aufgeklappt. | T04 |
| E-028-08 | Alle sichtbaren Treffer gemeinsam öffnen oder schließen. | T04 |
| E-028-09 | Ohne Beachtung der Großschreibung nach Version, Build, Titel, Beschreibung und Kategorie suchen. Treffer aufklappen und leere Ergebnisse melden. | T04 |
| E-028-10 | Die gesamte Ansicht nach Installation und Aktualisierung offline bereitstellen. | T04 |
| E-028-11 | Kurztexte ausschließlich in `CHANGELOG.md` pflegen und die Ableitung reproduzierbar prüfen. | T03 |
| E-028-12 | App-Historie von persönlichen Sicherungen, Wiederherstellungen und einer späteren Rücksetzung trennen. | T02, T03 |
| E-028-13 | Lesbare, mobile Darstellung in beiden Designs gewährleisten. | T04 |
| E-028-14 | Nur geprüfte öffentliche Inhalte als Text anzeigen. Vertrauliche Angaben ausschließen. | T03 |
| E-028-15 | Nur belegte Angaben und Datumsarten verwenden. Lücken offenlassen. | T03 |
| E-028-16 | Künftige Funktionen ausschließen und keine lokale Entwicklung als Veröffentlichung darstellen. | T03 |

**Quelle und Kompatibilität.** Die [Pflegeanleitung](README.md#versionshistorie-pflegen) beschreibt die deterministische Ableitung aus dem markierten Abschnitt in [CHANGELOG.md](CHANGELOG.md#versionshistorie-der-app). Der Generator prüft Struktur, Reihenfolge und neuesten Build. Die App lädt die abgeleitete JSON-Datei aus dem eigenen Anwendungsbestand, prüft den ersten Eintrag gegen den installierten Build und verwendet ausschließlich Textknoten für die Inhalte. Der bestehende Service Worker speichert Modul und JSON unter der Buildkennung. Die Historie bleibt bei einem Datenaustausch erhalten.

## Weitere Planung nach 0.4.2-b004

Für **0.4.2-b005** hat der Auftraggeber den Umfang mit E-030, E-031 und E-032 genehmigt. Die Reihenfolge E-032 → E-030 → E-031 und die Detailkonzepte wurden genehmigt. Der aktuelle lokale Umsetzungs- und Prüfstand steht in [PROJEKTSTATUS.md](PROJEKTSTATUS.md). E-029 bleibt verbindlicher Lieferumfang zum Abschluss der Anwendung.

### E-029 Benutzerhandbuch als PDF

**Verbindliche Abschlussanforderung des Auftraggebers.** Sobald der vorgesehene Funktionsumfang vollständig ist, gehört ein umfassendes deutschsprachiges PDF-Handbuch zur Anwendung. Es muss in der App aufrufbar, herunterladbar, druckbar und nach dem Download offline lesbar sein.

Das Handbuch nennt seine eigene Version und die zugehörige App-Version. Ein navigierbares Inhaltsverzeichnis führt zu verständlichen Anleitungen mit geeigneten Bildschirmaufnahmen. Es behandelt Installation und Einrichtung, Lebensmittelverwaltung, KI-gestützte Nährwerterfassung, Ernährungstagebuch, Ziele, Rezepte, Statistik, Datensicherung und Wiederherstellung, Speicher- und Archivverwaltung sowie Fehlerbehebung. Bis zur Fertigstellung ergänzte Funktionen sind einzubeziehen. Bei späteren inhaltlich relevanten Änderungen ist das Handbuch zu aktualisieren.

**Vorgeschlagener Zugang.** Menü → Hilfe und Informationen → Benutzerhandbuch.

### E-030 Separate Bildersicherung mit logischen Dateinamen

**Anwenderwunsch.** Bilder sollen außerhalb von NutriTrack einzeln auffindbar und zuordenbar sein. Der gesondert gekennzeichnete Export ergänzt die vollständige Datensicherung. Für eine vollständige Wiederherstellung bleibt das reguläre Backup erforderlich.

**Anforderungen an den Export**

- Gespeicherte Bildbytes und Qualität unverändert übernehmen, Bilder nicht neu komprimieren und die Originale in IndexedDB unverändert lassen. Dateiendung und Medientyp müssen zum tatsächlichen Bildformat passen.
- Dateisystemverträgliche, eindeutige Namen bilden. Fehlende Marken, Sonderzeichen und gleichnamige Produkte berücksichtigen. Namenskollisionen und versehentliches Überschreiben verhindern.
- Jede exportierte Datei zuverlässig dem Quelldatensatz zuordnen. Ein maschinenlesbares Manifest und ein lesbares CSV-Bildverzeichnis sollen Dateinamen sowie, soweit vorhanden, Produktkennungen, Bildarten, Datums- und Versionsangaben enthalten.

**Vorschläge zur Auswahl und Ausgabe.** Unter **Menü → Datensicherung → Bilder exportieren** alle Bilder oder einzelne Bildarten auswählen. Dazu gehören Produkt- und Nährwertbilder sowie später unterstützte Rezeptbilder. Nur aktuelle oder auch historische Bildversionen berücksichtigen und archivierte Produkte ein- oder ausschließen. Vorgeschlagen ist ein ZIP-Archiv mit logisch gegliederten Ordnern und Exportnamen nach dem Muster `Marke_Produkt_Bildtyp_Datum_Version.Dateiendung`. Exportformat und Namensschema bedürfen der gesonderten fachlichen und technischen Freigabe.

### E-031 Differenzierte Rücksetz- und Löschfunktionen

**Anwenderwunsch.** Eine zentrale Verwaltung soll den Umfang einer Rücksetzung oder Löschung wählbar machen. Die Einzelaktionen und Löschsperren des abgenommenen Stands einschließlich E-025-A01 bleiben gültig. Mehrfachlöschungen sind in b003 nicht freigegeben.

| Bereich | Gewünschter Umfang |
|---|---|
| Einstellungen | Einzelne oder alle persönlichen Einstellungen zurücksetzen. Ernährungs- und Trainingsziel auf die Werkseinstellung zurücksetzen. Individuelle Toleranzen sowie einzelne oder alle KI-Prompts zurücksetzen. |
| Ernährungstagebuch | Einen Tag, einen Zeitraum einschließlich beider Grenztage oder das gesamte Tagebuch löschen. |
| Lebensmittel, Nährwertzielprofile und künftig unterstützte Rezepte | Pro Datensatzart einen einzelnen Datensatz, eine Auswahl oder alle Datensätze löschen. |
| Archiv und Sicherungen | Löschung archivierter Datensätze und interner Sicherungen verwalten. |
| Werkseinstellungen | Alle persönlichen Anwendungsdaten entfernen und die Standardwerte wiederherstellen. |

**Vorschlag für die Bedienung.** Unter **Menü → Speicherverwaltung → Daten zurücksetzen** sind fünf Stufen denkbar. Sie reichen von einzelnen Einstellungen über einzelne oder ausgewählte Datensätze, Teile eines Datenbereichs und vollständige Datenbereiche bis zur vollständigen Rücksetzung auf Werkseinstellungen.

**Verbindliche Schutzprinzipien für die Ausarbeitung**

1. Der Anwender wählt die betroffenen Daten ausdrücklich aus. Eine Vorschau nennt Datensätze, Abhängigkeiten und Folgen. Bestehende Löschsperren beachten. Keine stillen Folgelöschungen oder Eingriffe in unbeteiligte Datensätze.
2. Umfangreiche zerstörende Eingriffe setzen eine externe Sicherheitskopie voraus. Die ausdrückliche Bestätigung muss zum Umfang passen. Umfangreiche oder unumkehrbare Löschungen erfordern eine zusätzliche Bestätigung.
3. Soweit technisch möglich transaktional ausführen. Nach einem Transaktionsfehler darf kein teilweise gelöschter Bestand verbleiben. Der Abschlussbericht unterscheidet gelöschte, zurückgesetzte und geschützte Datensätze.
4. Bei selektiven Eingriffen bleiben unabhängige historische Daten erhalten. Das Löschen von Lebensmitteln ändert keine Tagebucheinträge, das Löschen von Profilen keine Tageszielkopien. Das Zurücksetzen zentraler Ziele oder Toleranzen ändert keine historischen Ernährungskopien. Zurückgesetzte KI-Prompts verändern keine bereits erfassten Nährwertdaten.
5. Beim ausdrücklichen Löschen eines ganzen Tagebuchtags werden auch seine Mahlzeitenstruktur und die ihm zugeordneten Tageszieldatensätze gelöscht.
6. Bei vollständiger Rücksetzung bleiben Anwendungsdateien, installierte Buildinformationen, Umgebungskennzeichnung, integrierte Versionshistorie und Handbuch verfügbar. Externe Sicherungen und exportierte Dateien bleiben unangetastet.

Vor der Umsetzung müssen der genaue Löschumfang, die Abhängigkeitsregeln, die Sicherungspflichten und die Bestätigungsschritte im Detail gesondert genehmigt werden.

### E-032 Menüorientierung und Navigationskomfort

**Für 0.4.2-b005 genehmigter Funktionsumfang vom 17.12.2026.** Die Detailkonzeption wurde genehmigt. Die Erweiterung ist im lokalen Teilstand implementiert. Die Freigabe zur Veröffentlichung steht aus. Es gelten die [dauerhaften Navigationsgrundsätze](#dauerhafte-navigationsgrundsätze).

| ID | Anforderung |
|---|---|
| E-032-01 | Den Navigationspfad unterhalb der vorhandenen Navigationspfeile anzeigen. |
| E-032-02 | Übergeordnete Menüebenen im Pfad anklickbar machen. |
| E-032-03 | Die aktuelle Menüposition eindeutig kennzeichnen. |
| E-032-04 | Die Menütiefe unterhalb des Hauptmenüs nach Möglichkeit auf drei Unterebenen begrenzen. |
| E-032-05 | Details aufklappbar anbieten, um unnötige Unterseiten zu vermeiden. |
| E-032-06 | Im Hauptmenü eine zentrale Suche nach Funktionen anbieten. |
| E-032-07 | Bei der Suche Synonyme berücksichtigen. |
| E-032-08 | Für jeden Suchtreffer den vollständigen Menüpfad anzeigen. |
| E-032-09 | Ein Treffer darf ausschließlich die gefundene Funktion direkt öffnen. Er darf niemals selbst eine destruktive Aktion wie Löschen oder Zurücksetzen auslösen. |
| E-032-10 | Die bestehende Vor- und Zurücknavigation erhalten. |
| E-032-11 | Die untere Hauptnavigation dauerhaft fixiert lassen. |
| E-032-12 | Den bestehenden Navigationsschutz auf allen neuen Wegen anwenden, auch beim Wechsel über Pfad oder Suchtreffer. |
| E-032-13 | Die Bedienelemente platzsparend und smartphonegerecht darstellen. |
| E-032-14 | Hell- und Dunkelmodus unterstützen. |
| E-032-15 | Alle Funktionen dieser Erweiterung vollständig offline bereitstellen. |

## Vollständige Originalkataloge für 0.4.2-b005

Die [Originalkataloge und Genehmigungen](docs/0.4.2-b005/QUELLENREGISTER.md) führen E-032, E-030 und E-031 mit K-01 bis K-12. Registrierung und Fachkonzeption von E-032 gelten in ihrem jeweiligen Quellenkontext. Die [Matrix](docs/0.4.2-b005/ANFORDERUNGS_TESTMATRIX.md) und die [technischen Schutzanforderungen](docs/0.4.2-b005/TECHNISCHE_SCHUTZANFORDERUNGEN.md) dokumentieren den Vorbereitungsstand.

Die [genehmigten Präzisierungen P01–P06](docs/0.4.2-b005/PRAEZISIERUNGEN_DOK-002.md) gelten im jeweils beschriebenen Umfang vor früheren Aussagen zum gleichen Sachverhalt.


### Genehmigte Änderung M01–M12 zur physischen Datenbankversion

Die Datenbank öffnet `NutriTrackDB` mit Version 2. Die 13 Stores und der Inline-Schlüsselpfad bleiben erhalten. Die lokale Generationskennung wird separat innerhalb von `settings` geführt und beim Vollbackup nicht als Nutzdatensatz exportiert. Bei Restore bleibt die aktuelle Generation bestehen, beim Werksreset wird sie atomar ersetzt. Alte v1-Clients können die aktualisierte Datenbank nicht öffnen. Format 1 akzeptiert weiterhin kompatible Datenbankversionen 1 und 2 als Quelle sowie je 512 MiB für die komprimierte und entpackte Gesamtgröße. Ein vollständiger Restore rekonstruiert die im Backup bekannten fachlichen Zählerstände. Für fehlende alte Zähler ermittelt NutriTrack vor abhängigen Versionsvorgängen den höchsten nachweisbar bekannten Stand. [Genehmigung und Status](PROJEKTSTATUS.md#genehmigte-datenbankänderung-m01m12)


## Genehmigte Ausbaustufe 0.4.3 (19.12.2026)

*Historischer Freigabestand vor T0. Für die spätere lokale Implementierung gilt der [Projektstatus](PROJEKTSTATUS.md).*

AP-01: 30, UI: 12, AP-02: 28, AP-03: 46, AP-04: 40, AP-05: 52 – insgesamt 208 Anforderungen und 19 Detailentscheidungen. Die unveränderten Originalquellen sind verbindlich; zeitgebundene Statusangaben darin dokumentieren den jeweiligen Genehmigungszeitpunkt. Die nachstehende Freigabe aktualisiert Zielversion und Dokumentationsstatus, nicht den Umsetzungsstatus.

- [NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP02_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP02_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP03_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP03_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP04_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP04_Genehmigte_Fachkonzeption.md)
- [NutriTrack_AP05_Genehmigte_Fachkonzeption.md](docs/0.4.3/NutriTrack_AP05_Genehmigte_Fachkonzeption.md)
- [NutriTrack_Gesamtplanung_Technische_Vorbereitung_20261219.md](docs/0.4.3/NutriTrack_Gesamtplanung_Technische_Vorbereitung_20261219.md)

> Ich genehmige NutriTrack 0.4.3 als nächste Entwicklungsstufe, die vorgeschlagene Gesamtplanung, die Integration der genehmigten Fachkonzeptionen in die verbindliche Git-Projektdokumentation auf einem separaten Branch sowie die anschließende lesende technische Machbarkeitsprüfung. Keine Programmänderungen und keine Veränderungen an PROD oder TEST.

Die Gesamtplanung ist genehmigt. Die ursprüngliche vollständige Rezeptplanung und die übrigen noch offenen Vorhaben bleiben erhalten. Die technische Analyse ist ausschließlich lesend; keine Implementierung, Versionsänderung, Migration, Testbereitstellung oder PROD-Veröffentlichung freigegeben. Jeweilige technische Architektur und erforderliche Migrationen separat bewerten und freigeben.
