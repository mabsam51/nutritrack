# Änderungshistorie

## 0.4.6-b002 · Veröffentlichung ausschließlich in TEST am 01.01.2027

[GitHub Pages](https://github.com/nutritrack-testing/nutritrack/actions/runs/53117827888) hat die Korrekturen F01 und F02 nach erfolgreicher technischer Nachprüfung bereitgestellt. Die praktische iPhone-Abnahme steht aus.

## 0.4.6-b002 · T4-OPT-F01

- Die Anwendung startet mit der korrekten Buildkennung. Dateien aus unterschiedlichen Ständen bleiben gesperrt.
- Beim Speichern einer neuen persönlichen BLS-Nährwertversion werden alte automatisch übernommene Zusatzwerte nicht erneut kopiert. Eigene Ergänzungen bleiben erhalten. Unverändertes Speichern erzeugt keine neue Version.
- Keine Bereinigung historischer Datensätze, keine Migration und keine Änderung am Sicherungsformat.

## 0.4.6-b002 · Korrekturen aus der TEST-Anwenderabnahme

OPT-01: Einheitlicher BLS-Platzhalter für Lebensmittel ohne eigenes Bild in Suche, persönlichen Produkten, Tagebuch und direkten Zutaten. OPT-02: Zwölf Standardnährwerte statt 138 BLS-Komponenten in der Bedienoberfläche; Original- und historische Daten bleiben vollständig prüfbar. Neue persönliche Übernahmen erzeugen keine redundanten Zusatznährstoffe. DB8, Format 2 und beide Sicherungsgrenzen bleiben unverändert.

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

BLS 4.0 für die direkte Verwendung und die freiwillige persönliche Übernahme auf develop/0.4.6 integriert. DB8, Sicherungsformat 2 mit Leser für kompatible ältere Sicherungen, Standardprompt 2.0, Offline-Quellenprüfung und Handbuch in TEST bereitgestellt. GitHub Pages bestätigte das Deployment. Die praktische Abnahme steht aus. PROD bleibt unverändert.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## 0.4.5-T3-lokal · 27.12.2026 · Unveröffentlichter Stand

BLS 4.0 mit externer Suche, lokaler Quellenprüfung und freiwilliger persönlicher Übernahme. DB8, getrenntes Sicherungsformat 2, Lesekompatibilität mit Format 1 und KI-Standardprompt 2.0. Nach Wiederaufnahme historische Referenzen, ZIP-Prüfung, Altzutaten und Handbuchausgabe abgesichert. [Änderungsumfang und Prüfnachweise](docs/BLS/Nachweise.md).

## 0.4.5-b001 · PROD am 27.12.2026 (MEZ)

[UI-045-01 bis UI-045-05](PFLICHTENHEFT.md#nt045-b001) bündeln die Speicheraktionen im Tagebuch, präzisieren das Rezeptgewicht, ergänzen eine zentrale Entwurfsliste, benennen den unteren Reiter um und vereinfachen die Ausgabe der Vollsicherung. Handbuch, Kontexthilfe und PDF verwenden dieselbe aktualisierte Quelle. [Technische Prüfung](TESTPLAN.md#nt045-b001). Nach bestätigten Sicherungen über prod-pages veröffentlicht. [Bereitstellungsprüfung](TESTPLAN.md#nt045-prod).

## 0.4.4-b012 · PROD am 21.12.2026

[Nachtrag K01 bis K06](docs/0.4.4/B012.md). Bekannte Mengen in Diagrammen und Tagesmitteln, zusätzlicher Speicherknopf, zentrale Scrollsteuerung, unabhängige Produktlöschung, gruppierte Mehrfachauswahl und gemeinsame Kategorienpflege. Die kontrollierte Migration auf DB7 schützt die neuen historischen Zuordnungen. Nach bestätigten Sicherungen direkt über prod-pages veröffentlicht. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b012-prod). TEST führt weiterhin b009.

## 0.4.4-b011 · PROD am 21.12.2026

B011-01 bis B011-09 einschließlich der kontrollierten Migration auf IndexedDB 6 nach bestätigter externer Projekt- und PROD-Datensicherung veröffentlicht. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b011-prod). TEST führt weiterhin b009.

## 0.4.4-b011 · PROD-Kandidat

Prompt, Import und Editor für KI-Mahlzeitenschätzungen überarbeitet. Optionales Mahlzeitenfoto mit Vorschau, Vollsicherung, Wiederherstellung und Bildexport. Die kontrollierte Migration auf IndexedDB 6 sperrt inkompatible Altclients.

## 0.4.4-b010 · PROD am 21.12.2026

Vor-Korrektur nach bestätigter externer Projekt- und PROD-Datensicherung über prod-pages veröffentlicht. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b010-prod). TEST führt weiterhin b009.

## 0.4.4-b010 · Vor-Schaltfläche

Der Pfeil steht als eigenständiges, für assistive Technik ausgeblendetes Zeichen hinter „Vor“. Das CSS-Pseudoelement zeichnet den kompakten Rahmen. [Gezielte Prüfung](TESTPLAN.md#nt044-b010).

## 0.4.4-b009 · TEST am 21.12.2026

- Nach beiden Sicherungsbestätigungen auf develop/0.4.4 integriert und einmal [in TEST veröffentlicht](TESTPLAN.md#nt044-b009-test). Die praktische Abnahme steht aus. PROD bleibt auf 0.4.4-b006.

### Lokale Integration

- Die Offline-Ressourcen, Menüsuche und gemeinsamen Hilfetexte sind integriert. Der [technische Nachweis](TESTPLAN.md#nt044-b009) ist vom späteren TEST-Deployment und der praktischen Abnahme getrennt.

## 0.4.4-b008 · Interner Schritt

- AP-11 ergänzt den gesonderten, vorab validierten Produktdatenaustausch mit Dublettenprüfung, bestätigter Sicherheitskopie, historisch geschützter Ergänzung und transaktionalem Vergleich.

## 0.4.4-b007 · Interner Schritt

- B007-01 bis B007-08 mit kompakten Schaltflächen, neuen Skalenmarken, KI-Menü und direktem Kartenzugang.

## 0.4.4-b006 · PROD-Veröffentlichung

Die genehmigte KI-Mahlzeitenschätzung und die geschützte DB5-Migration sind über prod-pages veröffentlicht. Die praktische iPhone-Prüfung wurde auf Wunsch des Auftraggebers in PROD verlagert. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b006-prod).

## 0.4.4-b006 · TEST-Veröffentlichung

Die KI-Mahlzeitenschätzung und die geschützte DB5-Migration sind auf develop/0.4.4 integriert und in TEST veröffentlicht. Die praktische Nutzung auf dem iPhone steht aus. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b006-test).

## 0.4.4-b005 · TEST-Veröffentlichung
## 0.4.4-b006 – KI-Mahlzeitenschätzung

- B006-01 bis B006-09 und G4 lokal umgesetzt. Mehrfachbilder, unabhängige Verzehranteile, lokale Referenzkarten-PDF und kontrollierte DB5-Migration. [Gezielte Prüfungen](TESTPLAN.md#nt044-b006).


Die genehmigte PDF-Korrektur ist auf develop/0.4.4 integriert und in TEST veröffentlicht. Die praktische PDF-Prüfung auf dem iPhone steht aus. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b005-test).

## 0.4.4-b005 – Kompakte PDF-Berichte

- B005-01 bis B005-05 vereinheitlichen Vorschau und PDF. Sechs Nährwerte, kompakte Tabellen, optionale Diagramme und Lebensmittelanhänge sowie historische Zielvergleiche. Der betroffene Handbuchabschnitt beschreibt die neue Darstellung.

## 0.4.4-b004 · TEST-Veröffentlichung am 20.12.2026

Der integrierte Kandidat wurde nach bestätigten Sicherungen auf develop/0.4.4 übernommen und einmalig in TEST veröffentlicht. [Bereitstellungsprüfung](TESTPLAN.md#nt044-test) und [Referenzen](PROJEKTSTATUS.md). Die praktische Gesamtabnahme steht aus. PROD bleibt auf 0.4.3-b012.


## 0.4.4-b004 – Integrierter TEST-Kandidat

- b001 ergänzt den gemeinsamen Produkteditor in fünf Auswahlwegen und trennt Datensicherung und KI-Massenerfassung. b002 ergänzt historische Berichte samt lokalem PDF. b003 integriert das Benutzerhandbuch und Kontexthilfen. b004 führt alle vier Pakete mit [gezielten Nachweisen](TESTPLAN.md#nt044) zusammen.
- Nachtrag zu 0.4.3-b012. Nach der PROD-Veröffentlichung bestätigte der Auftraggeber die erfolgreiche praktische Abnahme. Keine zusätzlichen Einzelmessungen gemeldet.


## 0.4.3-b012 – Datum und kompakte Darstellung

- B012-01 und B012-02 lokal umgesetzt. Datum und Wochentag über drei Tagesaktionen zusammengefasst. Kompakt verwendet zentral kleinere Textgrößen und Abstände bei unveränderten Mindestgrößen der regulären Schaltflächen.
- [Gezielte Prüfung](TESTPLAN.md#b012) einschließlich b011-Update, Datenvergleich und Offline-Start. Direkte PROD-Veröffentlichung vorbereitet.

## 0.4.3-b011 – Gerichte bearbeiten und als Rezept speichern

- B011-01 bis B011-06 lokal umgesetzt und [gezielt geprüft](TESTPLAN.md#b011). Keine öffentliche Bereitstellung. Datenbankversion 4 und Sicherungsformat 1 unverändert.
- Teilsummen direkt am Nährwert. Gemeinsame Eingabe für Gerichte und Rezepte, leere Suche für neue Zutaten, bearbeitbare Buchungen mit Nachschlag und unabhängige Übernahme als Vorlage.
- b010 wurde laut Auftraggeber im technischen und praktischen Prüfumfang abgenommen. Der abgeschlossene PROD-Wechsel auf den getrennten Anwendungsbaum und die neue risikoorientierte Freigaberegel sind im [Projektstatus](PROJEKTSTATUS.md) festgehalten.

## 0.4.3-b010 – Technisch abgenommene Bildkorrektur

- Ältere Produkt-Tagebucheinträge ohne gespeichertes Bildfeld zeigen bei passender Lebensmittelzuordnung das aktuelle Produktbild als gekennzeichnete Vorschau. Aufruf der bestehenden Großansicht. Historische Bilder und ausdrücklich leere Bildzuordnungen behalten Vorrang.
- Der gemeldete Cloud-Zugriffsfehler beim iPhone-TEST b009 beruhte laut Auftraggeber auf der fehlenden Verbindung. [Nachtrag und Prüfgrenzen](PROJEKTSTATUS.md).

## 0.4.3-b009 – Technisch abgenommener Entwicklungsstand

- Der Auftraggeber bestätigte externe Sicherung, technische Abnahme im dokumentierten Umfang und G1 bis G3. [Abnahme und Git-Freigabe](PROJEKTSTATUS.md).

- PL-B007-01 im [isolierten Versuch und lokalen Build](TESTPLAN.md#g3) abgesichert. Die physische DB4 schließt ältere NutriTrack-Versionen aus. Neue Vollsicherungen tragen die tatsächliche DB4 im Format 1. Ältere DB3-Sicherungen sind nicht rückwirkend geschützt.
- Fehlende oder mehrdeutige Mahlzeitenzuordnungen führen zur Sperre mit Diagnose. Keine automatische Löschung, Neuzuordnung oder Reparatur. Die Veröffentlichung erfordert eine eigene Freigabe.

## 0.4.3-b008 – Lokaler Korrekturstand ohne Freigabe

- PL-B007-02 korrigiert. Vollständige Sicherungen werden vor Download oder Teilen geprüft. Beide 512-MiB-Grenzen, DB 3 und Format 1 bleiben unverändert.
- PL-B007-03 im DEV-Dialog für Rezepte bestätigt. PL-B007-01 reproduziert. Ein b001-Altclient kann die Zuordnung einer Mahlzeit zu einem offenen Entwurf zerstören. Technische Abnahme zurückgestellt. [Nachweise](TESTPLAN.md#abschlusspruefung-b008).

## 0.4.3-b002 bis b007 – Lokale Integration

- Der Auftraggeber bestätigte die externe Ablage der drei b001-TEST-Nachweise. Das TEST-System bleibt auf b001 (Workflow 50505688804, Deployment 8689505938). Die damalige Proxy-Sperre und die einmalige Datenschutzabweichung sind im [Projektstatus](PROJEKTSTATUS.md) dokumentiert.
- b002 ergänzt Tagebuch und Dichte, b003 Gefäße, b004 Entwürfe, b005 die atomare Buchung und b006 die Rezeptverwaltung. b007 integriert Bildverwaltung, Löschschutz und ZIP-Validierung. [Technische Ergebnisse](TESTPLAN.md#integration-043-b007). Keine neue Veröffentlichung oder Anwenderabnahme.

## 0.4.3-b001 – Lokale technische Grundlage

- Am 19.12.2026 hat der Auftraggeber b001 im nachgewiesenen technischen Umfang abgenommen und Git ausschließlich für `develop/0.4.3` freigegeben. Die Anwenderabnahme sowie TEST- und PROD-Freigaben stehen aus. [Originalwortlaut und Nachweise](PROJEKTSTATUS.md#technische-abnahme-und-git-freigabe-vom-19122026)

- Kontrollierter Wechsel auf IndexedDB 3 ohne neue Stores. Frühere Clients können die migrierte Datenbank nicht öffnen. Format 1 bleibt für kompatible Sicherungen aus Datenbank 1 bis 3 erhalten.
- F-007 im Umfang AP05-45 korrigiert. Der Wiederherstellungs-Worker vergleicht den aktuellen Bestand mit der geprüften Sicherheitskopie und prüft das Ergebnis vor dem Transaktionsabschluss.
- Schutz bei konkurrierender Bearbeitung von Produkten und Einstellungen sowie bei verzögerten Schreibvorgängen. Die KI-Massenerfassung behält die Quellversion der ZIP bei.
- Zehn gezielte [Integrationsprüfungen](TESTPLAN.md#integration-043-b001) in Chromium. Keine Veröffentlichung oder Anwenderabnahme von b001.

## Dokumentationsereignis – MK-01 bis MK-15 (19.12.2026)

- Der Auftraggeber genehmigte die dauerhafte intelligente Modellauswahl und Nutzungskontingentoptimierung für ChatGPT-Projektleitung und Codex. [Verbindliche Regeln MK-01 bis MK-15](AGENTS.md#intelligente-modellauswahl-und-nutzungskontingentoptimierung) · [Projektstatus und Genehmigungswortlaut](PROJEKTSTATUS.md#dauerhafte-modellauswahl-und-kontingentoptimierung).
- Die Dokumentationslücke zur PROD-Bereitstellung von 0.4.2-b006 wurde berichtigt: [PR #13](https://github.com/mabsam51/nutritrack/pull/13) wurde am 18.12.2026 auf `main` gemergt, Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78`, [Workflow 50267690193](https://github.com/mabsam51/nutritrack/actions/runs/50267690193) mit erfolgreichem Build und Deployment. Keine neue PROD-Geräteprüfung; frühere Abnahme- und Freigabenachweise bleiben erhalten.
- Reine Dokumentationsänderung: kein neuer Anwendungsbuild, keine Änderung an Quellcode, Datenbank, Backupformat oder App-Versionshistorie. Git-Aktionen und Veröffentlichungen sind nicht freigegeben.

## Dokumentationsereignis WH-001

Rekonstruktion der b005-Dokumentation aus den genehmigten Quellen. Die fachliche Vollprüfung der Matrix bleibt offen.


## 0.4.2-b006 – Korrektur der HEIC/HEIF-Bildoptimierung

- Nach der praktischen Prüfung von b005 genehmigte der Auftraggeber B01–B08 zur gezielten HEIC/HEIF-Korrektur. Lokal verwendet die Bildoptimierung nach Struktur- und Orientierungsprüfung den Browserdecoder und erzeugt mit dem jeweiligen vorhandenen Profil ein kleineres geprüftes JPEG. Bei unsicherer Konvertierung bleibt das Original erhalten. Der Bestandsdialog nennt die Gründe für übersprungene Bilder. Die technische Prüfung und ihre Grenzen sind separat dokumentiert. [Prüfnachweise](TESTPLAN.md#gezielte-heicheif-prüfung-b01b08)
- Am 18.12.2026 bestätigte der Auftraggeber 8/8 praktische Prüfpunkte für b006 einschließlich der gezielten nativen iPhone-Prüfungen beider Bildpfade. Nach Empfehlung der Projektleitung nahm er den Build mit allen implementierten Erweiterungen und Korrekturen vollständig ab. Die 11/11 praktischen Prüfpunkte für b005 bleiben separat ausgewiesen. Die PROD-Freigabe wurde ausdrücklich zurückgehalten. [Formale Erklärung und Nachweise](PROJEKTSTATUS.md#formale-abnahme-042-b006-am-18122026)

- Am 18.12.2026 erteilte der Auftraggeber nach Bestätigung der externen Sicherung seiner bisherigen PROD-Daten die gesonderte Produktivfreigabe. PR #13 wurde per Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78` übernommen. GitHub Pages bestätigte Deployment `8659166526` für `0.4.2-b006`. TEST blieb unverändert. Die native PROD-Prüfung steht aus. [Freigabe und Bereitstellungsnachweis](PROJEKTSTATUS.md#prod-freigabe-und-bereitstellung-042-b006-am-18122026)

## 0.4.2-b005 – Lokaler Entwicklungs- und Prüfstand

- E-032 ergänzt das Menü um einen Navigationspfad und eine lokale Funktionssuche mit Synonymen.
- E-030 ergänzt die Datensicherung um einen separaten, lesenden Bildexport mit ZIP-Prüfung, Bildverzeichnis, Manifest und SHA-256.
- Die genehmigte Migration auf IndexedDB 2 erhält bestehende Daten und sperrt alte Programmversionen. Vollbackup-Format 1 bleibt erhalten. E-031 nutzt abgestufte Vorschauen, geprüfte Sicherungen, einen transaktionalen Inhaltsvergleich und beim Werksreset eine neue Datenbankgeneration. [Lokale Nachweise](TESTPLAN.md#lokale-fortsetzung-mit-m01-bis-m12)
- F01–F06 schließen die in K11-T20 reproduzierte Lücke der Abhängigkeitsprüfung. Unbekannte möglicherweise abhängige Daten sperren die selektive Löschung. Die Schutzprüfung läuft auch vor der Änderung in derselben Schreibtransaktion. [Abschlussprüfung](TESTPLAN.md#gezielte-abschlussprüfung-f01-bis-f06)
- Für den bereitgestellten TEST-Stand bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte.

## 0.4.2-b004 – Entwicklung, TEST-Bereitstellung und Anwenderabnahme am 17.12.2026

- **E-026-A02** ergänzt die ausdrücklich bestätigte Tageswahl als Ausnahme zu E-026-10. Für das ausgewählte Datum kann auch ein früheres Ziel ersetzt werden. Die App übernimmt die dann gültige Matrix unabhängig vom absoluten Profil und aktualisiert die Tagesbilanz.
- **E-028** ergänzt die durchsuchbare, offline verfügbare Versionshistorie unter Einstellungen. Die [öffentlichen Kurztexte](#versionshistorie-der-app) werden aus diesem Dokument erzeugt. Die [Pflegeanleitung](README.md#versionshistorie-pflegen) beschreibt den Abgleich mit dem installierten Build.
- 30/30 Anforderungen erfüllt, [4/4 technische Prüfbereiche](TESTPLAN.md#lokale-prüfungen-042-b004) bestanden. Die neue Tageswahl verwendet das bestehende Sicherungsformat. Datenbank und Backupformat bleiben bei Version 1.
- [3/3 Bereitstellungsprüfbereiche bestanden](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b004). Der Auftraggeber hat E-026-A02 und E-028 nach praktischer Sichtung der öffentlichen TEST-Version abgenommen. Er meldete keine weiteren Fehler oder Änderungswünsche. Die PROD-Freigabe für 0.4.2 steht aus.

## 0.4.2-b003 – Entwicklung, TEST-Bereitstellung und Abschluss der Anwenderabnahme am 16.12.2026

- **E-026** ergänzt die zentrale Auswahl des Ernährungs- und Trainingsziels, vier feste Matrizen und 16 eigene Toleranzen. Ring und Balken zeigen Zonen und getrennte Markierungen. Die Tagesbilanz weist Toleranz und tatsächliche Zielerfüllung getrennt aus.
- **E-026-A01** legt Body Recomposition als Werkseinstellung bei fehlender Auswahl fest. Neue Tage speichern Ziel und Matrix unabhängig vom absoluten Profil. Eine ausdrückliche Deaktivierung bleibt erhalten. Bestehende b002-Tage erhalten keine rückwirkende Bewertung.
- **E-027** entfernt den Designschalter aus der Kopfzeile. Der Schalter unter Einstellungen verwendet weiterhin die gespeicherte Designwahl.
- Zwei neue Module ergänzen den Offline-Cache. Datenbank und Backupformat bleiben bei Version 1. Keine Migration. Die lokale Prüfung deckte einen auf schmalen Bildschirmen zunächst unsichtbaren Energiering auf. Mit expliziter Breite bestand er die Nachprüfung.
- [38/38 Anforderungen](PFLICHTENHEFT.md#042-b003) technisch verifiziert. [7/7 technische Prüfbereiche](TESTPLAN.md#lokale-prüfungen-042-b003) bestanden, einschließlich 192/192 Grenzvergleichen und 14/14 Fällen zu E-026-A01. Die Ergänzungsprüfung B003-T05-A01 bestätigte den Umgang mit leeren Mahlzeitenstrukturen anhand von drei vorhandenen und drei ergänzenden Nachweisen.
- [3/3 Bereitstellungsprüfbereiche und 44/44 Anwenderprüfpunkte](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b003) bestanden. Der Anwender bestätigte alle fünf Bereiche auf dem iPhone in der öffentlichen TEST-Anwendung. Keine offenen Anwenderprüfpunkte, neu gemeldeten Fehler oder blockierenden Befunde. F-019 bleibt geschlossen, F-020 unter Beobachtung. Die PROD-Freigabe für 0.4.2 steht aus.
- Der Dokumentationsabschluss hält die [Prüf- und Sprachregeln](AGENTS.md) dauerhaft fest. Die [fünf weiteren Vorhaben](PFLICHTENHEFT.md#erweiterungen-nach-der-abnahme-von-042-b003) sind als Planung erfasst und ändern die Abnahme von b003 nicht.

## 0.4.2-b002 – TEST-Bereitstellung und Anwenderabnahme am 16.12.2026

- **E-022** strukturiert die Menüseite in fünf Bereiche mit eigenständigen Unterseiten. Die fünf Hauptziele und die Bedienelemente im Kopfbereich bleiben erhalten.
- **E-023** ergänzt die feste Leiste „Zurück“ und „Vor“. Der flüchtige Verlauf stellt Ansichten mit ihren Parametern wieder her und durchläuft denselben Navigationsschutz wie die Hauptnavigation.
- **E-024** weist bei der Bildoptimierung Vorschau, Speicherung, Abbruch und Fehler getrennt aus. Die Ergebnisübersicht nennt Bildzahlen, Speicherbedarf und tatsächlich erzielte Ersparnis.
- **E-025** bündelt archivierte Lebensmittel und Zielprofile. Der erste lokale b002-Stand erlaubte das endgültige Löschen nur für einzelne archivierte Datensätze. Gespeicherte Tagebucheinträge und Tagesziele bleiben erhalten.
- **E-025-A01** stellt auf Anwenderentscheidung das direkte Löschen aktiver Lebensmittel in der Produktliste wieder her. Der Löschweg im Archiv bleibt erhalten. Beide Wege nutzen dieselbe Sicherheitsabfrage und dieselben Löschsperren. Die Regeln für Zielprofile bleiben unverändert. [Korrekturprüfung B002-T04-A01](TESTPLAN.md#b002-t04-a01--beide-lebensmittellöschwege) lokal mit 6/6 bestanden.
- Die drei neuen Module sind im Offline-Cache enthalten. Keine Datenmigration. 34/34 Anforderungen umgesetzt, [vier lokale Prüfbereiche](TESTPLAN.md#lokale-prüfungen-042-b002) und 3/3 TEST-Bereitstellungsprüfbereiche bestanden. Die PROD-Freigabe für 0.4.2 steht aus.

### Abnahme in der installierten TEST-PWA auf dem iPhone

Menüstruktur 9/9, Vor- und Zurücknavigation 13/15, Bildoptimierungsabschluss 9/9 und Archivverwaltung einschließlich E-025-A01 16/16. **47/49 Anwenderprüfpunkte bestanden.** Der Anwender akzeptierte die zwei Abweichungen bei der Navigation nachträglich. Keine blockierenden Fehler. Insgesamt wurden 62 Prüfpunkte bzw. Prüfbereiche bewertet, davon 60 bestanden und zwei akzeptiert. [Prüfbilanz und Nachweise](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b002)

- **F-019** ist durch Rücknahme der Beanstandung geschlossen. Die dauerhaft fixierte untere Hauptnavigation ist ausdrücklich gewünscht. Es gab keine technische Korrektur.
- **E-023-A01** ist akzeptiert. Seitliche Wischgesten stehen in der installierten iPhone-PWA nicht zur Verfügung. Die Bedienung über „Zurück“ und „Vor“ mit Navigationsschutz bleibt bestehen. Keine zusätzliche Gestensteuerung.
- **F-020** bleibt unter Beobachtung. Beim erneuten iPhone-Test trat das Flackern bei Texteingaben kaum noch auf. Der Prüfpunkt wurde als bestanden gemeldet. Die Ursache ist ungeklärt. Eine Untersuchung bei erneutem Auftreten setzt eine gesonderte Freigabe voraus.
- **E-025-A01** ist vollständig abgenommen. Die Sicherheitsabfragen, Abhängigkeitsprüfungen und der Schutz historischer Daten bleiben für beide Löschwege verbindlich.

Der Anwender hat den Zwischenbuild `0.4.2-b002.1` gestrichen. Beim Abschluss von b002 war E-027 für [b003](PFLICHTENHEFT.md#042-b003) genehmigt. E-026 einschließlich der farblichen Darstellung der Ziel- und Toleranzzonen befand sich noch in der Fachkonzeption. Beide Erweiterungen waren damals noch nicht umgesetzt.

## 0.4.2-b001 – TEST-Bereitstellung und Anwenderabnahme am 16.12.2026

- NZ-001 bis NZ-016 ergänzen manuelle Zielprofile, Tageszuordnung, drei Zielarten und eine grafische Tagesbilanz mit nachvollziehbarer Behandlung fehlender Angaben.
- Der erste Eintrag und die gegebenenfalls nötige Standardkopie werden atomar gespeichert. Profiländerungen lassen frühere und laufende Tagesziele unberührt.
- Die neuen Module gehören zum Offline-Cache. Datenbank und Backupformat bleiben bei Version 1. Keine Migration. [Technische Prüfungen](TESTPLAN.md#technische-prüfungen-042-b001)
- Die Veröffentlichung in TEST war erfolgreich. Codex prüfte die öffentliche TEST-Anwendung direkt mit Chromium und synthetischen Daten. Der Anwender bestätigte in der installierten TEST-PWA auf dem iPhone alle fünf Abnahmebereiche. NZ-001 bis NZ-016 sind umgesetzt und abgenommen (16/16).
- 8/8 technische Entwicklungsprüfungen, 5/5 Bereitstellungsprüfungen und 58/58 Anwenderprüfpunkte ergeben **71/71**. [Prüfbilanz und Grenzen](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b001)
- Es wurden keine neuen Programmfehler gemeldet. Die Verbesserungsvorschläge E-022 bis E-025 für b002 und E-026 für b003 sind eigenständige Erweiterungen. Die [Entwicklungsreihenfolge](ROADMAP.md#entwicklungsreihenfolge-042) ist genehmigt. Der Releaseabschluss und die gesonderte PROD-Freigabe für 0.4.2 stehen aus.

## 0.4.1-b005 – PROD-Releaseabschluss am 16.12.2026

- E-021-A01 wurde genehmigt und umgesetzt. Der Kopfbereich zeigt die laufende Prüfung, wartende Updates sowie Fehler und Offline-Zustand. Eine erfolgreiche Prüfung ohne Update bestätigt den aktuellen Stand für fünf Sekunden. Fehler und Offline-Meldungen bleiben zehn Sekunden sichtbar.
- Der Anwender bestätigte am 15. und 16.12.2026 auf dem iPhone in TEST alle 5/5 Prüfbereiche mit 49/49 abschließenden Prüfpunkten für `0.4.1-b005`. Es wurden keine neuen Fehler, Auffälligkeiten oder Abweichungen gemeldet. U-B005-01 schließt die unterbrochene U-B003-01 ab.
- Beide Standardprompts wurden mit Claude erfolgreich erprobt. S-B005-01 bis S-B005-05 bestanden. Insgesamt 35/35 technische Prüfbereiche, 25/25 Bereitstellungsprüfungen und 179 bestätigte, teilweise überlappende Anwenderprüfpunkte. [Abnahme, TEST-Nachweise und Prüfgrenzen](TESTPLAN.md#gesamtanwenderabnahme-041-b005)
- E-016, E-017, E-018, E-020, E-021 und E-021-A01 sind abgenommen. E-019 bleibt verworfen. F-017 und F-018 bleiben geschlossen. Bei F-009 lassen unabhängige Tagebuchdaten die Produktlöschung zu. Bei anderen oder unbekannten Abhängigkeiten bleibt der Löschschutz konservativ.
- Nach externer PROD-Sicherung und ausdrücklicher Freigabe wurde PR #11 gemergt. 0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7). [PROD-Nachweise und Prüfbilanz](TESTPLAN.md#releaseabschluss-041)
- Der Anwender bestätigte die einmalige externe Zusammenführung der Lebensmitteldaten. Die Wiederherstellungsfunktion blieb unverändert.
- Der Anwender hat die abschließende Fachkonzeption für 0.4.2 – Individuelle Nährwertziele genehmigt. Zum Abschluss von 0.4.1 hatte die technische Umsetzung noch nicht begonnen.

Die folgenden Einträge geben den jeweiligen historischen Prüfstand wieder.

## 0.4.1-b004 – TEST-Stand

- TEST-Bereitstellung mit 5/5 bestandenen Bereitstellungsprüfungen. Zwei Browserprüfungen liefen wegen HTTP 403 am Netzwerkproxy unter nachgebildeter TEST-Origin.

- E-021 ist auf Wunsch und mit Freigabe des Anwenders umgesetzt. Der Aktualisierungsbutton steht rechts neben der Build-ID im gemeinsamen Kopfbereich, wo auch seine Meldungen erscheinen. Der bestehende Updateablauf und der Schutz vor dem Verlust von Entwürfen bleiben erhalten.
- Anwenderabnahme und praktische externe Erprobung beider KI-Prompts stehen aus.

## 0.4.1-b003 – TEST-Stand

- TEST-Bereitstellung über GitHub Pages erfolgreich. U-B003-01 wurde nach 3/8 bestätigten Prüfpunkten unterbrochen. Die fünf übrigen Prüfpunkte wurden noch nicht geprüft.

- E-017 zeigt die zentrale Build-ID unter dem Schriftzug auf allen Hauptseiten. Aktualisierung und Statusanzeigen bleiben erhalten.
- E-018 verwendet im Produkteditor und im Tagebuch dieselbe Prüfung der Berechenbarkeit. Gültige Einheiten können auch bei fehlender Berechnungsgrundlage gespeichert werden.
- E-020 ergänzt konkrete produktspezifische Mengen und getrennte Herkunftsangaben für Gramm und Milliliter. Einzelprompt 1.4 und Massenerfassungsprompt 1.3. Einzelprodukt-JSON und ZIP-Backup bleiben in Version beziehungsweise Format 1. E-019 wurde verworfen.
- Fünf gezielte technische Prüfbereiche mit synthetischen Daten bestanden. Anwenderabnahme und Produktivfreigabe stehen aus. [Prüfergebnisse](TESTPLAN.md#technische-prüfungen-041-b003)

## 0.4.1-b002 – TEST-Stand

- Laut Auftraggeber am 15.12.2026 auf dem iPhone mit 4/4 Prüfbereichen und 32/32 Einzelprüfpunkten abgenommen. F-017 und F-018 geschlossen, E-016 abgenommen.

- F-017 verankert die Tagesansicht bei der betroffenen Mahlzeit. Auf- und Zuklappzustände bleiben beim erneuten Rendern erhalten.
- F-018 ergänzt die Einheitenauswahl um explizit hinterlegte Portionsangaben und zugehörige Einheiten. Bestehende Einträge rechnen weiterhin aus ihrer Momentaufnahme.
- E-016 sortiert befüllte Mahlzeiten mit gültiger Zeit chronologisch. Befüllte Mahlzeiten ohne gültige Zeit folgen in bisheriger Reihenfolge vor den manuell sortierbaren leeren Mahlzeiten. Innerhalb einer Mahlzeit stehen nicht zeitlich zuordenbare Einträge am Ende und zeigen „Keine gültige Uhrzeit“. Die Sortierung ändert gespeicherte Daten nicht.
- K-01 bis K-06 einschließlich der gezielten Nachprüfungen Z-01 bis Z-03 in isoliertem Chromium bestanden. Der reguläre Service-Worker-Wechsel von b001 auf b002 wurde praktisch bestätigt. Eine Produktivfreigabe wurde noch nicht erteilt. [Prüfergebnisse](TESTPLAN.md#korrekturprüfung-041-b002)

## 0.4.1-b001 – TEST-Stand

- Am 15.12.2026 meldete der Anwender für die iPhone-Prüfrunde in TEST 10/10 durchgeführte Prüfbereiche und 95/95 bestandene Einzelprüfpunkte. Offen blieben F-017 und F-018. E-016 wurde fachlich genehmigt. Eine Produktivfreigabe wurde noch nicht erteilt.

- ET-001 bis ET-008 ergänzen die Startseite um das offline nutzbare Ernährungstagebuch mit Mahlzeiten, Einträgen, unabhängigen Nährwertmomentaufnahmen und vollständiger Sicherung in Format 1.
- F-009 ist für eindeutig eigenständige Tagebuchdaten adressiert. Für unbekannte Altbestände und andere abhängige Stores gilt der bisherige Löschschutz.
- E-015 entfernt das historische Menüwerkzeug zur Erkennungsdatenbereinigung. Es gibt keine automatische Bereinigung durch Start, Update, Export oder Restore.
- IndexedDB-Version 1, Backup-Format 1 und beide Größenlimits bleiben unverändert. Die Produktivfreigabe steht aus.

## 0.3.5.5-b001 – Produktiver Releaseabschluss am 14.12.2026

- [PR #9](https://github.com/mabsam51/nutritrack/pull/9) wurde als `800cb135272d17ea68fa495b047ca7894cd3a6f5` gemergt. Der Entwicklungscommit `3c4888e99b684e944d47400ad6b028483a70b354`, der PROD-Commit und der TEST-Snapshot `dc3f853093a3dd7f41b4ba858487357a77535ad1` haben den identischen Git-Tree `127d605f802890fd25796fdc411870c1e482176a`.
- GitHub führt [PR #8](https://github.com/mabsam51/nutritrack/pull/8) als geschlossen und gemergt und weist `f3723d95ae4d7297abc093c32fb2aef605424d60` als Merge-Commit aus. Der Entwicklungsstand 0.3.5.4-b004 ist vollständig im veröffentlichten Build 0.3.5.5-b001 enthalten.
- E-009 bis E-014 sind vollständig abgenommen und produktiv verfügbar. F-010 bis F-015 sind abgeschlossen. Aus der Anwenderabnahme gingen keine neuen Fehlerbefunde hervor. E-011 schützt die Übernahme vor zwischenzeitlichen Datenänderungen. F-007 bleibt für den allgemeinen Restore offen, F-008 bleibt ebenfalls offen.
- Die fünf Prüfphasen ergaben 58/58 erfolgreiche Prüfergebnisse, einschließlich wiederholter Funktionen und teilweise simulierter Browserprüfungen. Die Anwenderabnahme E-011 auf dem iPhone und die PROD-Funktionskontrolle P-01 wurden vollständig bestanden. Die PROD-Verfügbarkeit wurde durch die Anwenderprüfung bestätigt. Ein unabhängiger PROD-Pages-Workflow-Nachweis liegt bislang nicht vor. [Prüfbilanz](TESTPLAN.md#releaseabschluss-0355-b001)
- Nächster Entwicklungsabschnitt ist 0.4.1 – Ernährungstagebuch.

## 0.3.5.5-b001 – Historischer Stand der lokalen Umsetzung von E-011

- Anwenderabnahme von 0.3.5.4-b004 am 14.12.2026 mit 15/15 bestandenen Prüfpunkten abgeschlossen (Auftraggeberangabe). Die Produktivveröffentlichung bleibt bis zum Abschluss von E-011 zurückgestellt.
- Gespeicherte Bilder können nach vollständiger, validierter und extern bestätigter Sicherung in einer Backup-Arbeitskopie optimiert werden. Die Übernahme setzt einen atomaren Vergleich aller zwölf exportierten Stores voraus.
- Das allgemeine Restore-Verfahren und beide 512-MiB-Grenzen bleiben unverändert. F-007 bleibt außerhalb des E-011-Übernahmewegs offen. F-008 bleibt offen.

## 0.3.5.4-b004 – Reduzierter lokaler Releaseumfang

- Der Auftraggeber hat E-011 am 14.12.2026 zurückgestellt. Die gesperrte Oberfläche wurde entfernt. E-009, E-010, E-012, E-013 und E-014 bleiben im Releaseumfang.
- F-013 ergänzt einen ausdrücklich synthetischen Original-Hash im Bildbeispiel. F-014 trennt unveränderte Bildhistorien von der genehmigten Aktualisierung aktiver Referenzen und Zähler. F-015 stellt Einzelprodukt-Prompt 1.3 und Massenerfassungsprompt 1.2 klar.
- Die isolierte Backup-Machbarkeitsprüfung belegt die Erstellung, Validierung und Wiederherstellung einer optimierten Archivkopie. Der Schutz des gesamten Bestands vor konkurrierenden Restore-Änderungen ist weiterhin offen. [Machbarkeitsbefunde und Abschlusskontrolle](TESTPLAN.md#abschlusskontrolle-0354-b004)
- F-007 und F-008 bleiben offen. Native iPhone-Prüfungen, tatsächliche Anbieterprüfung, Anwenderabnahme und Veröffentlichung stehen aus.

## 0.3.5.4-b003 – Lokaler Stand von Arbeitsschritt B

- Arbeitsschritt A einschließlich F-010 bis F-012 im geprüften Umfang akzeptiert. Arbeitsschritt B am 14.12.2026 genehmigt.
- Standardprompt 1.2 integriert. Neue freigegebene Bilder können nach Originalanalyse optimiert werden. Bestehende Archivbilder und individuell gespeicherte Prompts bleiben unverändert.
- E-011 bleibt bis zum durchgängigen praktischen Nachweis des atomaren Abgleichs mit einer validierten und extern bestätigten Vollsicherung gesperrt. F-007 und F-008 bleiben offen.
- Technische Gesamtabnahme, native iPhone-Prüfungen und Veröffentlichung stehen aus.

## 0.3.5.4-b002 – Lokale Korrekturen zu Arbeitsschritt A

- **F-010:** Bei Originalübernahme konnten deklarierter MIME-Typ, Dateiendung und Bildbytes voneinander abweichen. Die Auswahl erkennt das Format anhand der Bilddatei, verwendet den zugehörigen MIME-Typ und übernimmt die Originalbytes unverändert. Kann das Format nicht eindeutig bestimmt werden, wird die Auswahl abgewiesen.
- **F-011:** Die Speicheranalyse erkannte Zyklen in den Vorgängerreferenzen nicht. Sie meldet nun Bilddatensätze im Zyklus und in Ketten, die dorthin führen. Betroffene Historien müssen von einer späteren Bestandsoptimierung ausgeschlossen werden. Die Analyse ändert keine Verknüpfungen.
- **F-012:** Beim Menüaufbau wurden zwei vollständige Analysesnapshots gelesen. Speicheranzeige und Backup-Hinweis verwenden jetzt denselben Snapshot und werden gemeinsam aktualisiert. Nach Verlassen des Menüs werden verspätete Ergebnisse verworfen.

Fachliche Abnahme, native iPhone-Prüfungen, insbesondere HEIC/HEIF, und Veröffentlichung stehen aus. F-007 und F-008 bleiben offen. Arbeitsschritt B bedarf einer gesonderten Freigabe. [Korrekturprüfungen](TESTPLAN.md#korrekturprüfungen-0354-b002)

## 0.3.5.4-b001 – Arbeitsschritt A, lokaler Entwicklungsstand

- E-009, E-010, E-012 und E-014 lokal umgesetzt. Neu erfasste Bilder können vor dem Speichern optimiert werden. Vorschau, Originalwahl, Einstellungen und Kapazitätsanalyse sind verfügbar.
- Die technische Vorprüfung ergab vier bestandene und sechs mit Einschränkung bestandene Prüfpunkte. Native Geräteprüfungen stehen aus.
- IndexedDB-Version 1, Backup-Format 1 und die Restore-Grenzen bleiben erhalten. E-011 und E-013 sowie F-007 und F-008 bleiben offen.
- Fachliche Abnahme und Veröffentlichung von 0.3.5.4 stehen aus.

## 0.3.5.3 – Gesamtabnahme der Lebensmittelerfassung

Am 14.12.2026 wurden G-01 bis G-06 ohne Bemerkungen bestanden (Auftraggeberangabe). Die Gesamtabnahme führte zu keinem neuen Anwendungsbuild.

## 0.3.5.2-b001 · Release-Abschluss am 14.12.2026

E-005 bis E-008 vollständig umgesetzt und am 14.12.2026 fachlich abgenommen. **E-005** ergänzt die kontrollierte Auswahl für Marke und Hersteller im Einzelimport. **E-006** eröffnet die KI-Massenerfassung unter Produkte und erhält bei der Rückkehr den Listenzustand. **E-007** bindet den Standardprompt 1.1 offline ein und sichert individuelle Fassungen in Format-1-Backups. **E-008** führt in vier Schritten durch Backup, Prompt, externe KI und Restore.

Die Prüfbilanz beträgt **64/64** über sechs teils überlappende technische und praktische Prüfphasen. Der Anwender meldete die iPhone-Abnahme mit 15/15 und den produktiven Funktionstest mit 10/10 bestandenen Prüfpunkten. Keine bestätigten Fehler oder akzeptierten Abweichungen. [Testprotokoll](TESTPLAN.md#prüfbilanz-und-release-abnahme-0352-b001)

Vor dem Merge bestätigte der Anwender die vollständige externe Sicherung von PROD 0.3.4.20-b001, deren Ablage und Prüfung sowie die ausdrückliche Freigabe für Merge und Produktivveröffentlichung. [PR #6](https://github.com/mabsam51/nutritrack/pull/6) wurde in `0eb72de0a5d0d8a3d96c1eaa9207e1c8830f578b` gemergt. Der Git-Tree stimmt mit dem Entwicklungsstand überein. [PROD-Pages-Workflow 49274409803](https://github.com/mabsam51/nutritrack/actions/runs/49274409803) wurde erfolgreich abgeschlossen. TEST blieb unverändert. Produktive Gesamtabnahme und Release-Abschluss erfolgten am 14.12.2026.

**G-001** wurde separat bewertet: Gemini unterstützte Teile des Arbeitsablaufs, die konkrete Sitzung konnte aber kein ZIP erzeugen oder validieren. Daraus folgt keine vollständige Anbieterfreigabe. G-001 zählt nicht zur Prüfbilanz. F-007, F-008, native Android-Prüfungen und Lasttests großer Bildbestände bleiben offen oder zurückgestellt. Beide Restore-Größengrenzen von 512 MiB und die Abhängigkeit von geeigneten Datei- und Codewerkzeugen bleiben bestehen.

## Fachliche Entwicklungsphase 0.3.5.1 · Externe KI-Massenerfassung

Am 14.12.2026 fachlich abgenommen. Der universelle KI-Prompt 1.1 ist freigegeben. Der Anwender meldete insgesamt 38/38 bestandene manuelle Prüfpunkte, davon 13/13 im ChatGPT-Pilot, 16/16 im Claude-Pilot und 9/9 im Abschlusstest. Die Testphasen wiederholten teilweise Prüfinhalte. Im getesteten Umfang wurden keine Fehler oder offenen Abweichungen gemeldet. Die erfolgreiche Wiederherstellung wurde vom Anwender bestätigt. Die Abschlussdokumentation ist abgeschlossen. Diese fachliche Abnahme führte zu keinem neuen Anwendungsrelease. [Testprotokoll](TESTPLAN.md#fachliche-abnahme-der-externen-ki-massenerfassung-0351)

## 0.3.4.20 · Produktivstand

Build `0.3.4.20-b001`. Automatische Umgebungskennzeichnung, orange TEST-Kennzeichnung mit eigenen Installationssymbolen, Backup-Dateinamen und deklarative Herkunft im Format-1-Manifest sowie zentrale Versions- und Build-Angaben. Die vorhandene externe Ablagebestätigung und transaktionale Wiederherstellung bleiben bestehen. Der neue Service Worker wartet bei offenen App-Instanzen auf den regulären Wechsel. IndexedDB bleibt bei Schema 1.

Der Build `0.3.4.20-b001` ist produktiv freigegeben. Der Produktivstand ist dem Referenzcommit `c0fa19da091ad90f0304e04ca8f6987be1c05a96` zugeordnet. F-007 und F-008 bleiben bewusst zurückgestellt.


Die Einträge dokumentieren den jeweiligen historischen Stand. Frühere OCR-Entscheidungen, Funktionen und Prüfungen beziehen sich auf die damals genannten Versionen. Die aktuelle Entwicklungsreihenfolge steht in der [Roadmap](ROADMAP.md).

### 0.3.2 – Update 1
- Safari meldet veraltete App-Version trotz Neustart; private Sitzung und Mac laden neue Version.
- Service Worker lädt Shell ohne alten HTTP-Cache, aktiviert sich nach vollständigem Download und übernimmt Clients. Manuelle Updateprüfung im Menü; kein automatischer Seitenreload, IndexedDB unverändert.
- Nutzer bestätigt am 03.12.2026, dass die Aktualisierung nun funktioniert. Getrennte Prüfung Safari/Home-Bildschirm und künftiger Versionswechsel noch nicht ausdrücklich bestätigt.

## 0.3.2 – Bilderverwaltung (iPhone-Abnahme bestanden)
- Standardisierte Dateinamen, getrennte Bildversionen, Historie, Vorschau, Export, Wiederherstellung und Entfernen der Zuordnung.
- Altbilder erhalten Metadaten beim nächsten Speichern des jeweiligen Produkts; Originale bleiben unverändert. Historische Dateinamen bleiben bei Produktumbenennung bestehen.
- Export über Browser-Download; iOS-Verhalten und Offline-Funktion noch zu testen. Kein Backup oder OCR.

## 0.3.1 – Kamera und Dateiauswahl (iPhone-Abnahme bestanden)
- Zwei optionale Bildfelder mit nativer Kamera/Dateiauswahl, Vorschau und Validierung.
- Originalbilder lokal als Blob gespeichert, gemeinsam mit Lebensmittel in einer Transaktion; ersetzte Bilder bleiben erhalten.
- Bildstatus in Produktliste und vorhandene Bildfilter angebunden.
- 30 MB pro Bild als vorläufiges Limit; unterstützte Formate abhängig vom Browser. Dateinomenklatur, Bildhistorienansicht, OCR und Backup folgen. iPhone-Abnahme durch Nutzer: 14/14 bestanden, einschließlich Kamera, Fotomediathek, Dateien-App, Vorschau, Speicherung, Neustart, nachträglicher Bildzuordnung, Ersatz, Verwerfen, optionaler Bilder, Bildfilter und Offline-Bildaufnahme/-Speicherung.

## 0.2.0 – Lebensmitteldatenbank (iPhone-Abnahme bestanden)
- Manuelle Lebensmittelverwaltung, UUID und fortlaufende LM-ID, Nährwertversionen, Archivierung.
- Suche, Einzelfilter, Favoriten, Sortierung, Duplikathinweise, zusätzliche Nährstoffe und eigene Einheiten.
- Offline-App-Shell aktualisiert; bestehende IndexedDB-Struktur unverändert.
- iPhone-Praxistest durch Nutzer: 12 von 14 bestanden (Version, Anlegen, ID, Nährwerte, zusätzliche Nährstoffe, Einheiten, Bearbeiten, Suche, Favoriten, fehlende Informationen, Duplikathinweise, Archivierung/Wiederherstellung). Neustart-Persistenz und Offline-Lebensmittelverwaltung noch nicht bestätigt; kein gemeldeter Fehlschlag.
- Bilder/OCR, kombinierte Filter und Backup folgen.

## 0.1.1 – App-Symbol
- Neues vom Nutzer bestätigtes NutriTrack-Design als PNG (180, 192, 512 px).
- Apple-Touch-Icon, Manifest und Offline-Cache aktualisiert.
- Versionsanzeige angepasst; Datenbank unverändert.
- Neues App-Symbol auf dem iPhone durch Nutzer erfolgreich bestätigt.

## 0.1.0 – Grundgerüst
- Pflichtenheft 1.0 und Projektverwaltung erstellt.
- PWA-Grundgerüst, Navigation, Light-/Dark-Modus, IndexedDB und Service Worker implementiert.
- iPhone-Abnahme durch Nutzer: 6/6 bestanden (Safari, Navigation, Designwechsel, persistente Designwahl, Home-Bildschirm, Offline-Neustart).
- Android/Desktop, PDF-Pflichtenheft und weitere Fachfunktionen noch ausstehend.

### Offener Speicherbefund zu 0.2.0
- Nutzer meldet fehlende Datensätze nach Schließen sowie beim Wechsel von Safari zur Home-Bildschirm-PWA. Speichertrennung und Persistenz innerhalb desselben Kontexts getrennt prüfen. Offline-Test offen; Abnahme blockiert.

- Ergänzender Nutzertest: Datensätze bleiben nach vollständigem Neustart sowohl in Safari als auch in der installierten PWA erhalten. Getrennte Speicherbereiche sind die plausible Erklärung für den Wechselbefund; technische Ursache nicht abschließend verifiziert. Abnahmestand 13/14, Offline-Test offen.

- Abschließender Offline-Abnahmetest durch Nutzer bestanden. iPhone-Abnahme insgesamt 14/14 bestanden. Android/Desktop, kombinierte Filter, sichtbare Versionshistorie, erweiterte Kategorienverwaltung und Datensicherung bleiben offen.

- 03.12.2026: Nutzer bestätigt Abnahme 0.3.2 (Update 1), 16/16 bestanden: Versionsanzeige, Altbilder, Dateinamen, getrennte Versionierung, Ersatz, Historie, Vorschau, Wiederherstellung, nächste Versionsnummer, Originalname/Größe, Export, Entfernen und Erhalt historischer Bilder, Neustart und Offline-Betrieb. Künftige Versionswechsel, Android/Desktop und Datensicherung bleiben offen.

## 0.3.3 – OCR (Integration, Installation offen)
- OCR-Oberfläche für gespeicherte Nährwertbilder, Deutsch/Englisch/Italienisch, Bildskalierung und Graustufen, Fortschritt, editierbarer Rohtext je Bildversion.
- Lokale gepinnte OCR-Abhängigkeiten müssen über manuellen GitHub-Workflow installiert werden. Offline-Cache beim ersten Abruf; Offline-Test je Sprache offen. Keine automatische Nährwertzuordnung. Veröffentlichung und Geräteabnahme offen.

- 03.12.2026: OCR-Installationsworkflow erfolgreich (17 Sekunden laut Nutzer-Screenshot); Commit 22385de2b976d2ac8b92e22f9cbcb34d69a2673d mit 15 Bibliotheks-, Sprachmodell- und Lizenzdateien verifiziert. Pages-Veröffentlichung und OCR-Laufzeittest offen.

## 0.3.3.1 – Bildzuschnitt und Rotation (Testversion)
- Touch-/Maus-Auswahlrahmen mit Verschieben und Eckgriffen, 90°-Rotation und Feindrehung ±15°, Reset; OCR verarbeitet nur Ausschnitt, Original bleibt unverändert. Rotation setzt Ausschnitt zurück. OCR-Cache wird beim Versionswechsel übernommen. Keine perspektivische Entzerrung oder neuen Filter. Geräteabnahme offen.

## 0.3.3.2 – OCR-Bildoptimierung (Testversion)
- Nutzer bestätigt gute Touch-Bedienung des Zuschnitts; vollständige Abnahme 0.3.3.1 offen. Farb-/Grau-/Otsu-/adaptive Filter, Helligkeit, Kontrast, OCR-Vorschau, PSM 6/3/4/11, geschätzte Konfidenz, bis 2-fache Skalierung (max. 2400 px). Standard Graustufen, Kontrast +20, Textblock. Original unverändert. Laufzeit- und Offline-Test offen.

## 0.3.3.3 – Positionsbasierte OCR (Testversion)
- Wortkoordinaten aus Tesseract 5, geometrische Zeilengruppierung nach medianer Worthöhe, einstellbare Spaltengrenze (65 %), Wortbox-Diagramm, zweispaltige Rohtexttabelle und Kopieren. Originaltext und Geometrie je Bild gespeichert. Keine numerische Korrektur oder automatische Nährwertzuordnung. Kontraststandard +60 nach sieben Tests eines Fotos. Laufzeit-, Offline- und Mehrproduktprüfung offen.

## 0.3.4 – OCR-Nährwertübernahme (Testversion)
- Vorschläge aus Rohtext und geometrischen Zeilen, grundlegende DE/EN/IT-Bezeichnungen, widersprüchliche oder mehrdeutige Grammwerte ausgelassen, keine automatische Ziffernkorrektur. Übernahme per Button nur in leere Felder, Basisbestätigung, farbige Prüfhinweise und Bestätigung vor Produktspeicherung. Bestehende Werte unverändert. OCR weiterhin auf gespeichertem Bild; bei Bildwechsel zuerst speichern. Geräteabnahme offen.

### Abnahme 0.3.4 – 03.12.2026
Nutzer bestätigt 12/12 Funktionstests: Version, Produkt öffnen, Zuschnitt, OCR, Vorschläge, Übernahme in leere Felder, Basisbestätigung, Feldkontrolle, Korrektur, Ergänzung, Speicherung mit Prüfbestätigung, erneutes Öffnen und Wertekontrolle. Funktionsabnahme bestanden; keine Aussage über 100 % OCR-Genauigkeit. Separate Offline-, Mehrprodukt-, Sprach- und Überschreibschutztests bleiben offen.

## 0.3.4.3 – Direkte OCR (Testversion)
OCR auf neu ausgewähltem Nährwertbild vor Produktspeicherung; Wechsel und Verwerfen setzen OCR-Ansicht zurück, laufende OCR blockiert Bildwechsel und Speichern. Neue Bilddatei und OCR-Metadaten gemeinsam mit Produkt gespeichert. Bereits übernommene Formularwerte bleiben bei Bildwechsel erhalten und müssen geprüft werden. Geräteabnahme offen.

### Abnahme 0.3.4.3 – 03.12.2026
Alle 15 Prüfpunkte in der Checkliste markiert; Nutzer meldet grundsätzlich OK mit zwei Bedienhinweisen.

## 0.3.4.4 – Bedienkomfort und Dezimaldarstellung
- Numerische Formularwerte und OCR-Vorschläge mit deutschem Dezimalkomma; vorhandener Parser akzeptiert Komma und Punkt, speichert Zahlen unverändert numerisch. Keine Datenmigration. Rohtext bleibt unverändert.
- Versionsnummer und gemeinsamer Aktualisierungsknopf auf Heute und im Menü. Heute bleibt Startseite. Geräteabnahme offen.

### Abnahme 0.3.4.4 – 03.12.2026
7/8 Prüfpunkte bestanden: Version und Update auf Heute, Update im Menü, OCR mit Dezimalkomma, manuelle Kommaeingabe, Dezimaldarstellung nach erneutem Öffnen, Erhalt bisheriger Lebensmittel. Manuelle Punkteingabe noch offen, kein festgestellter Fehler. Nutzeranforderungen im getesteten Umfang erfüllt.

### Abschluss Abnahme 0.3.4.4
Nutzer verzichtet ausdrücklich auf den optionalen Test der manuellen Dezimalpunkteingabe, da die Smartphone-Tastatur diesen nicht anbietet. Alle sieben relevanten Prüfpunkte bestanden; Version für den vorgesehenen Einsatz abgenommen.

## 0.3.4.5 – Manuelle Datensicherung (Testversion)
Lokaler ZIP-Export mit JSZip 3.10.1, konsistentem IndexedDB-Lesesnapshot, JSON je Store außer backups, Original-Blobs mit Manifest-Zuordnung, Fortschritt, Download und optionalem nativen Teilen. Keine Verschlüsselung, kein Restore, keine automatische Sicherung. Exportzeit ist keine Bestätigung der externen Ablage. Speichergrenzen und Geräteabnahme offen. Massenimport: Modus C, gemischte Bilder, 50–200, Backup und Restore vor Echtimport.

### Abnahme 0.3.4.5 – 03.12.2026, 14:11
Nutzer bestätigt 15/15 Funktionstests einschließlich ZIP-Erstellung, externer Ablage, Entpacken, Manifest, Datenbankdateien, Produkt- und Nährwertbilder, Lesbarkeit der Originalbilder, Exportdatum, unveränderter Lebensmittel und Export im Flugmodus. Exportabnahme bestanden. Wiederherstellung und Belastungstest mit 50–200 Bildern weiterhin offen.

## 0.3.4.6 – Wiederherstellung (Testversion)
ZIP Format 1, CRC32, Größenlimit 512 MiB komprimiert und entpackt, Tabellen/IDs/Bildreferenzen/Nährwerte/Produktzähler prüfen. Vorschau ohne Schreibzugriff; Sicherheitsexport und Nutzerbestätigung vor vollständigem Ersetzen in einer IndexedDB-Transaktion (backups ausgenommen). Keine Zusammenführung. Andere Fenster schließen; externe Ablage nur durch Nutzer bestätigbar. Keine vollständige semantische Prüfung zukünftiger Tabellen, keine geräteübergreifende Sperre. Geräte- und Rollbacktests offen.

### Abnahme 0.3.4.6 – 03.12.2026
Nutzer bestätigt erfolgreiche Wiederherstellung nach Erklärung der Sicherheitssicherung und erteilt die Funktionsabnahme. Keine Einzelbestätigung aller 23 Prüfpunkte. Benutzerführung und Bezeichnungen waren zunächst unklar; Verbesserung in 0.3.4.7 vorgeschlagen. Belastungstest mit 50–200 Bildern und gezielter Transaktions-Rollbacktest weiterhin offen.

## 0.3.4.7 – Benutzerführung Wiederherstellung (Testversion)
Drei nummerierte Schritte, kontextabhängige Sichtbarkeit, verständliche Hinweise, deutsche Tabellenbezeichnungen, Sicherheitsbackup mit eigenem Dateinamen, Fortschritts- und Bestätigungstexte. ZIP-Prüfung und transaktionales Ersetzen unverändert. Format 1 unverändert. Geräteabnahme offen.

## 0.3.4.8 – Externe KI (Testversion)
Englischer Prompt 1.1, Zwischenablage mit manuellem Fallback, JSON-Eingabe und strukturelle Validierung. Format 1 akzeptiert ältere Antworten ohne product_state und unit_weight_g. Keine automatische Übernahme, keine Speicherung der Antwort, keine API. Plausibilität und kontrollierte Übernahme folgen in 0.3.4.9. Abnahme 0.3.4.7 und Gerätetests offen.

### Abnahme 0.3.4.8 – 03.12.2026
Nutzerabnahme: 16/16 Prüfpunkte bestanden. Version, Produkterfassung, Bildauswahl, OCR, KI-Bereich, Prompt-Kopie, externe KI, JSON-Rückgabe, Formatprüfung, Anzahl und Basis, Ablehnung ungültiger Texte und negativer Werte, unveränderte Bestandsdaten sowie lokale Prompt-/JSON-Funktion im Flugmodus bestätigt. Keine unabhängigen automatisierten Tests. Abnahme 0.3.4.7 weiterhin offen.

## 0.3.4.9 – Kontrollierte KI-Übernahme (Testversion)
Vorschau, Plausibilitätswarnungen, Konflikthinweise, Ergänzung leerer Felder, Zusatznährstoffe, optionale Produktdaten, Stückgewicht, Basisprüfung und Herkunft auf Nährwertversion. Volumenportionen nicht unterstützt. Keine automatische Speicherung. Geräteabnahme offen.

## 0.3.4.10 – KI-Importvorschau
Strukturierte farbige Vorschau, Konflikte vor Übernahme, Basis-Sperre, Prompt 1.2, optionale Portionsanzahl und Portionsgewicht, Maßeinheit Portion. Schema 1 bleibt rückwärtskompatibel. Nutzer bestätigte in 0.3.4.9 Gemini-Import inklusive Calcium, Zuckerwarnung und Überschreibschutz; Gesamtabnahme offen. Gerätetests für 0.3.4.10 offen.

### Abnahme 0.3.4.10 – 03.12.2026
Nutzerabnahme: 18/18 Prüfpunkte bestanden. Bestätigt wurden Prompt 1.2, Gemini, die strukturierte farbige Vorschau, Konflikt- und Plausibilitätsprüfung einschließlich Zuckerwarnung und Warnungsanzahl, Überschreibschutz, Portionsanzahl und Maßeinheit 25 g, Calcium, ältere JSON-Antworten, Speicherung und erneutes Öffnen, OCR und Offline-Import. Keine unabhängigen automatisierten Tests, einschließlich Laufzeittests. Nächster Meilenstein 0.3.5.0 ist die Gesamtabnahme der Nährwerterkennung. Dabei noch offene Einzelprüfungen früherer Versionen berücksichtigen.

## 0.3.4.11 – F-001: KI-Vorschau ohne Farben und Rahmen
Gesamtabnahme 0.3.5.0 bei 12/18 unterbrochen: Nutzer meldet fehlende Hintergründe und Rahmen trotz funktionierender Prüfungen. CSS-Spezifität korrigiert, Vorschau zusätzlich direkt formatiert, versionierte CSS-URL im Offline-Shell-Cache, Cache-Version erhöht. Keine Datenbankänderung. Genaue Ursache auf dem Gerät nicht bestätigt; Regressionstest offen.

### Abnahme 0.3.4.11 – 04.12.2026
Nutzer meldet 11/11 Regressionstests bestanden: Version, Rahmen, alle vier Farben, Konflikt- und Plausibilitätsanzeige, helles/dunkles Design, Neustart, Offline-Darstellung und Überschreibschutz. F-001 geschlossen. Gesamtabnahme 0.3.5.0: 13/18 bestanden einschließlich nachgeprüfter Konflikt- und Plausibilitätsprüfung; fünf übrige Integrationsprüfungen offen. Keine unabhängigen automatisierten Laufzeittests; ursprüngliche Ursache nicht zweifelsfrei bestätigt.

## Gesamtabnahme 0.3.5.0 – 04.12.2026

Historische Bezeichnung aus der damaligen Planung. Diese Prüfung auf Programmstand 0.3.4.11 einschließlich lokaler OCR und der aktuelle Release-Meilenstein 0.3.5.0 haben unterschiedliche Abnahmeumfänge.

Abgeschlossen auf Programmstand 0.3.4.11: 18/18 Prüfpunkte durch Nutzer bestanden. Manuelle Produkterfassung 3/3, Bildverwaltung 3/3, lokale OCR 3/3, KI-gestützte Erkennung 4/4, Datenintegrität und Betrieb 5/5. Restabnahme bestätigt unveränderte Bestandsprodukte, Neustart, Suche/Bearbeitung, Offline-Funktionalität und vollständige Datensicherung. F-001 geschlossen (11/11 Regressionstests). Keine Programmänderung oder Versionsanhebung durch diese Abnahme. Unabhängige automatisierte Laufzeittests und Massenimport-Lasttests stehen aus. Nächster Entwicklungsschritt: 0.3.5.1 Mehrfachauswahl und Dateiimport.

## 0.3.4.12 – Bedienkomfort und F-002
Globaler Designschalter ohne Neurendern der Eingabemaske, lokale bedarfsgeladene Produktvorschaubilder (72 CSS-Pixel, 144 Pixel Canvas), Portionsgewicht separat als optionales food.portionWeightG gespeichert; Nährwertbasis bleibt unverändert. Alte Portionsbasis bzw. vorhandene Portionseinheit als Anzeige-Fallback, KI ergänzt nur leeres Portionsgewicht; abweichende Portionsbasis blockiert. Keine IndexedDB-Schemaanhebung. Massenimport zurückgestellt. Geräteabnahme offen.

### Abnahme 0.3.4.12 – 04.12.2026
Nutzerabnahme 23/23 bestanden: Allgemein 1/1, globaler Designschalter 5/5, Produkt-Thumbnails 6/6, Portionsgewicht 8/8, Regression 3/3. F-002 geschlossen. Alle drei Nährwertbasen, Dezimalwerte, Änderung/Löschung, KI-Ergänzung und Schutz vorhandener Portionsgewichte bestätigt. Offline-Thumbnails, unveränderte Bestandsprodukte und vollständige Datensicherung bestätigt. Keine offenen Punkte dieses Abnahmeprotokolls. Keine unabhängigen automatisierten Laufzeit- oder Lasttests. Massenimport auf Nutzerwunsch weiterhin zurückgestellt.

## 0.3.4.13 – Bildhistorie und Erkennungsdaten
Einzel-/Sammellöschung historischer Bilder mit Bestätigung und Schutz aktueller Zuordnungen; Bildgrößen und Versionszähler. OCR-Arbeitsdaten nicht mehr persistent; alte OCR-Daten und KI-Warnungen/qualifizierte Arbeitswerte beim Produktspeichern oder zentraler Bereinigung entfernt. Herkunft und numerische Nährwerte erhalten. Geräteabnahme offen; Massenimport zurückgestellt.

### Abnahme 0.3.4.13
Nutzerabnahme 35/35 bestanden (Allgemein 2/2, Bildverwaltung 11/11, OCR 7/7, KI 5/5, Speicherbereinigung 4/4, Regression 6/6). Neue Wünsche für 0.3.4.14: Zusammenfassung übernommener Werte, farbliche Feldumrandung, einzeln auswählbare Änderungen bei Konflikten für OCR und KI. Umsetzung noch nicht begonnen. Massenimport weiterhin zurückgestellt.

## 0.3.4.14 – Kontrollierte Datenübernahme
OCR und KI: gemeinsame Auswahlmaske mit Radiobuttons über bisherigem und erkanntem Wert, Checkboxen für neue Werte, Warnbestätigung, Schnellauswahl, Zusammenfassung und farbige Feldumrandung. KI-Vorschau bleibt vorgelagert. Nährwertbasis geschützt; Arbeitsdaten temporär. Geräteabnahme offen. Massenimport zurückgestellt.

## 0.3.4.15
0.3.4.14: Abnahme unterbrochen (12/47 bestanden laut übermittelter Liste), F-003 KI-Auswahl nach OCR. Nutzerentscheidung: lokale OCR entfällt. KI-Auswahl direkt in Vorschau, sichtbare Importblockade, Zurück-Navigation mit Listenstatus und Speichern/Verwerfen/Weiter bearbeiten. OCR-Cache nicht mehr übernommen. Historische Daten bleiben erhalten. Geräteabnahme offen.

## 0.3.4.16
Produktlöschung für aktive und archivierte Produkte, Vorschau mit Anzahl der Nährwertversionen und Bilder sowie Bildbytes, explizite Bestätigung, atomare Transaktion mit erneuter Prüfung, globaler Produktzähler bleibt erhalten. Abhängige Stores vorläufig konservativ geschützt. Historische Snapshot-Anforderungen verbindlich ergänzt. Abnahme offen; 0.3.4.15 noch nicht abgenommen.

## 0.3.4.17
F-003: Nutzer bestätigt Basiskonflikt als Ursache. Abweichende Basis als Radio-Auswahl vor Nährwerten, bisherige Basis vorausgewählt, Übernahme erst nach Wahl der KI-Basis und ausdrücklicher Bestätigung. Keine Umrechnung; Basisänderung in Zusammenfassung und Feldmarkierung, Portionsbasis aktualisiert. Unbekannte Werte grau. Abnahme offen.

### Abnahme 0.3.4.17 – 04.12.2026
Nutzerabnahme 19/19 bestanden, keine offenen Testfälle dieser Version. F-003 geschlossen: Basis-Radiobuttons, Nährwertauswahl trotz Basiskonflikt, Sperre bis zur Wahl der KI-Basis, Sicherheitsbestätigung und Abbruch ohne Änderung, Basisübernahme und Markierung, Zusammenfassung, unbekannte Werte, identische Basis, Speicherung und Offline-JSON-Import bestätigt. Abnahmen 0.3.4.15 und 0.3.4.16 weiterhin separat offen. Keine Änderung am Anwendungscode.

### Gemeinsame Regression 0.3.4.17 – 04.12.2026
Nutzerabnahme 76/76 bestanden, keine Beanstandungen: OCR-Rückbau 5/5, KI-Datenübernahme 12/12, Zusammenfassung/Markierungen 12/12, Navigation 12/12, Archivierung 5/5, Produktlöschung 17/17, allgemeine Regression 13/13. Funktionale Abnahmen 0.3.4.15 und 0.3.4.16 abgeschlossen auf 0.3.4.17. Zusammen mit vorheriger Abnahme 95/95. Physische Entfernung verbliebener OCR-Ressourcen und Meilenstein 0.3.5.0 weiterhin offen. Historische Tagebuchintegrität erst nach Implementierung prüfbar. Keine Änderung am Anwendungscode.

## 0.3.4.18 – Technische OCR-Bereinigung

Stand der technischen Bereinigung vor der unten dokumentierten Nutzerabnahme.

Aus dem versionierten Dateibaum wurden 16 Dateien entfernt. Die 15 OCR-Ressourcen und der Installationsworkflow umfassten zusammen 36.141.939 Byte (36,14 MB). Die aktive Shell enthält keine OCR-Abhängigkeiten. Bestehende Produktdaten, Bilder, Historien und Herkunftskennzeichnungen bleiben erhalten, ebenso die Möglichkeit zur Bereinigung alter Arbeitsdaten. Der Versionswechsel erfolgte ohne Datenmigration. Die Git-Historie blieb unverändert. Tatsächlicher Gerätespeicher und Laufzeitabnahme waren zu diesem Zeitpunkt offen.

### Nutzerabnahme 0.3.4.18 – 04.12.2026

Der Nutzer hat Version 0.3.4.18 im manuellen Abnahmetest erfolgreich abgenommen. Die genaue Zuordnung des praktisch getesteten Builds zu einem Git-Commit ist offen. Die oben genannte offene Laufzeitabnahme beschreibt den Stand vor der Nutzerabnahme. Messwerte zum tatsächlichen Gerätespeicher und das vollständige Einzelprotokoll sind im Repository weiterhin nicht dokumentiert.

Die neuen Fälle im [Testplan](TESTPLAN.md) ergänzen die historischen Regressionstests. Dort sind auch die Lücken in den historischen Prüfnachweisen verzeichnet.

## 0.3.4.19 – Testversion

- F-004: Gemeinsamer Navigationsschutz für Hauptnavigation und Rückkehr zur Produktliste. Der bestehende Dialog schützt auch offene KI-Arbeitsdaten. Gespeichert wird über den vorhandenen validierten Produktpfad. Navigation folgt erst nach erfolgreicher Speicherung.
- E-001: Modale Vorschau aus dem Originalbild für Listenthumbnails und Bildvorschauen in der Produktbearbeitung einschließlich Historie.
- E-002: Die vorhandene Zurück-Schaltfläche bleibt beim Scrollen sichtbar und nutzt den gemeinsamen Navigationsschutz.
- Technische Prüfung mit Playwright und Chromium unter Linux in getrennten Desktop- und mobilen Browserkontexten: 58 von 59 geplanten Prüfpunkten technisch bestanden, C-07 ohne native Bildschirmtastatur blockiert. Zusätzlich bestanden der Versionswechsel von 0.3.4.18 mit erhaltenem Testbestand, anschließender Offline-Neustart, erzwungener Schreibabbruch ohne Datenänderung und ZIP-Export. IndexedDB bleibt auf Schema 1.
- Zu diesem Zeitpunkt stand die manuelle Nutzerabnahme aus und F-004 war offen. Die mobile Emulation ersetzt keine Prüfung auf iPhone oder iOS Safari.

### Lokale Korrekturprüfung zu 0.3.4.19

- P-01: Der Editor wird beim endgültigen Verlassen synchron geschlossen. Während des asynchronen Listenabrufs bleibt die Hauptnavigation verfügbar. Ein verspäteter Abruf kann eine inzwischen verlassene Ansicht nicht überschreiben.
- P-03: Laufende Bildprüfungen werden beim endgültigen Verlassen abgebrochen und ihre Ergebnisse durch die Prüfgeneration ungültig. Temporäre Bild-URLs werden freigegeben. „Weiter bearbeiten“ erhält die laufende Prüfung.
- Erneute technische Prüfung in Desktop-Chromium und mobiler Emulation: 58 von 59 regulären Prüfpunkten bestanden, 0 fehlgeschlagen, C-07 blockiert. Alle 14 Zusatzprüfpunkte und P-02 bestanden. Datenintegrität, ZIP-Export und Offline-Neustart geprüft. App-Version 0.3.4.19 und IndexedDB-Schema 1 bleiben unverändert. Zum Zeitpunkt der Korrekturprüfung stand die manuelle Nutzerabnahme aus und F-004 war offen.


### Fachliche Gesamtabnahme 0.3.4.19 – 05.12.2026

F-004 und E-001 wurden ohne Feststellungen fachlich abgenommen. E-002 wurde mit drei vom Auftraggeber ausdrücklich akzeptierten Abweichungen abgenommen. Von 59 manuellen Prüfpunkten bestanden 56 uneingeschränkt. C-07, C-08 und C-09 wurden mit Abweichungen akzeptiert. Es gab keine freigabeblockierenden Fehler. Zum Zeitpunkt der fachlichen Abnahme stand die Produktivfreigabe noch aus. Der spätere Produktivrelease ist unten dokumentiert.

Der abgenommene Buildstand und die Einzelentscheidungen sind im [Testplan](TESTPLAN.md#fachliche-gesamtabnahme-am-05122026) dokumentiert.

### Produktivrelease 0.3.4.19 – 07.12.2026

Vor der Veröffentlichung wurde eine vollständige Sicherung des Produktivbestands erstellt und extern gespeichert. Der Auftraggeber erteilte die ausdrückliche Produktivfreigabe. Die abschließende Sicherheitsprüfung bestand mit 8/8 Punkten.

[PR #2](https://github.com/mabsam51/nutritrack/pull/2) wurde kontrolliert per Merge-Commit zusammengeführt und geschlossen. Der Merge-Commit `b77fa5f6a4cd881bb4c9bd68ab75ba7eef18d040` enthält denselben Dateibaum wie der freigegebene Entwicklungscommit `f208fbbe8b3adbfd99c8a6788ed64ccdea19ef8f`. Die Programmdateien entsprechen dem fachlich abgenommenen Quellcommit `1b5e4ad042b28df34110764e3f03f9f7bb2dd580`. IndexedDB bleibt auf Schema 1.

Der [GitHub-Pages-Workflow 47645221075](https://github.com/mabsam51/nutritrack/actions/runs/47645221075) veröffentlichte den Merge-Commit erfolgreich. Die bestehende Produktiv-PWA wurde erfolgreich auf 0.3.4.19 aktualisiert. Der Auftraggeber bestätigte am 07.12.2026 die [produktive Funktionsprüfung mit 14/14 bestandenen Fällen](TESTPLAN.md#produktive-funktionsprüfung-am-07122026) ohne Feststellungen. Der Release ist abgeschlossen. Die drei bei der fachlichen Gesamtabnahme akzeptierten Abweichungen bleiben dokumentiert.

## Versionshistorie der App

Nur der markierte Abschnitt dient als Quelle für die Anzeige. Historische Funktionen beschreiben den damaligen Stand. „Entwicklung“ bezeichnet einen belegten Entwicklungsstand, „TEST“ eine Testbereitstellung und „PROD“ eine Produktivveröffentlichung. Fehlt ein verlässliches Datum für das jeweilige Ereignis, bleibt es offen. [Pflege und Prüfung](README.md#versionshistorie-pflegen)

<!-- begin app-history -->
### 0.4.6-b002 – Übersichtliche BLS-Anzeige
Entwicklung · 01.01.2027
- **Korrigiert** Lebensmittel ohne eigenes Bild erhalten ein einheitliches BLS-Platzhaltersymbol.
- **Verbessert** Die BLS-Anzeige ist auf die zwölf Standardnährwerte beschränkt; die amtliche Quelle und historische Berechnungen bleiben erhalten.

### 0.4.6-b001 – BLS-Katalog und Datensicherung
Entwicklung · 31.12.2026
- **Neu** Suche im Bundeslebensmittelschlüssel 4.0 und verwende die Lebensmittel direkt oder übernimm sie als eigene Produkte.
- **Kompatibilität** Sichere vor dem Wechsel deine Daten außerhalb der App. Neue Sicherungen verwenden Format 2. Bisherige kompatible Sicherungen bleiben lesbar.

### 0.4.5-T3-lokal – Bundeslebensmittelschlüssel 4.0
Entwicklung · 27.12.2026
- **Neu** Suche Lebensmittel im BLS und verwende sie direkt im Tagebuch, in Gerichten und Rezepten. Auf Wunsch kannst du eigene Produkte daraus anlegen.
- **Verbessert** Gespeicherte Quellen bleiben offline prüfbar. Die neue ZIP-Sicherung schützt vor einer Verwechslung mit früheren Formaten.

### 0.4.5-b001 – Tagebuch, Entwürfe und Datensicherung
PROD
- **Neu** Das Menü zeigt alle offenen Entwürfe mit ihrer Anzahl. Du kannst einen Entwurf fortsetzen oder nach Prüfung verwerfen.
- **Verbessert** Im Tagebuch stehen beide Speicheraktionen direkt unter der Notiz. Der untere Reiter heißt „Tagebuch“.
- **Verbessert** Die Rezeptmaske benennt das fertige Gewicht ohne Gefäß. Für die geprüfte Datensicherung gibt es eine gemeinsame Ausgabe zum Teilen oder Speichern.

### 0.4.4-b012 – Produkte verwalten und Berichte auswerten
PROD
- **Korrigiert** Die sechs Diagramme und Tagesmittel berücksichtigen auch bekannte Mengen bei fehlenden Einzelangaben.
- **Verbessert** Neue Ansichten starten oben. Im Tagebuch kannst du direkt bei der Notiz speichern.
- **Neu** Produkte gruppiert vergleichen, gemeinsam löschen oder einer eigenen Kategorie zuweisen.
- **Erweitert** Lebensmittel lassen sich bei gesicherter Grundlage unabhängig von gespeicherten Zutaten und Buchungen entfernen. Historische Bilder bleiben geschützt.
- **Kompatibilität** Die Datenbank wechselt auf Version 7. Ältere App-Versionen können diese Datenbank und neue Sicherungen nicht öffnen.

### 0.4.4-b011 – JSON-Übernahme und Mahlzeitenfotos
PROD
- **Verbessert** Eine einzelne JSON-Antwort kann mit oder ohne Codeblock übernommen werden. Der Editor bietet Einfügen und Leeren an.
- **Verbessert** Analysefotos werden direkt beim ausgewählten KI-Dienst angefügt.
- **Neu** Ein optionales Foto kann mit einer KI-Schätzung im Tagebuch gespeichert und in Sicherungen und Bildexporten mitgenommen werden.
- **Kompatibilität** Die Datenbank wird kontrolliert auf Version 6 aktualisiert. Sicherungsformat und Ablauf bleiben erhalten.

### 0.4.4-b010 – Lesbare Vor-Schaltfläche
PROD
- **Korrigiert** Die Vor-Schaltfläche zeigt den Pfeil mit Abstand rechts neben dem Text.

### 0.4.4-b009 – Gemeinsamer Testkandidat
Entwicklung
- **Erweitert** KI-Funktionen und Produktaustausch mit Offline-Hilfe und PDF-Handbuch integriert.

### 0.4.4-b008 – Produktdatenbank austauschen
Entwicklung
- **Erweitert** Produkte, Nährwertversionen und zugehörige Bilder gezielt als ZIP weitergeben und nach Prüfung lokal übernehmen.

### 0.4.4-b007 – Navigation und KI-Funktionen
Entwicklung
- **Erweitert** Kompakte Navigation, klarere Bilanzmarken und ein gemeinsamer Zugang zu KI-Werkzeugen und Referenzkarte.

### 0.4.4-b006 – KI-Mahlzeitenschätzung
PROD
- **Neu** Geschätzte Mahlzeiten mit persönlichem Verzehranteil im Tagebuch.
- **Kompatibilität** Geschützte lokale Migration auf Datenbankversion 5.

### 0.4.4-b005 – Kompakte PDF-Berichte
Entwicklung
- **Verbessert** Einheitliche Berichte mit sechs Nährwerten und optionalem Lebensmittelanhang.

### 0.4.4-b004 – Berichte, Handbuch und direkte Produkterfassung
Entwicklung
- **Neu** Alle Funktionen zusammen verfügbar. Die Hilfe öffnet sich über das i in der aktuellen Ansicht.

### 0.4.4-b003 – Benutzerhandbuch
Entwicklung
- **Neu** Kontexthilfe, Suche und vollständiges Handbuch als PDF sind offline verfügbar.

### 0.4.4-b002 – Statistik und Berichte
Entwicklung
- **Neu** Tage, Kalenderwochen und Monate aus dem Tagebuch auswerten und als PDF speichern.

### 0.4.4-b001 – Produkte direkt erfassen
Entwicklung
- **Neu** Bei der Auswahl ein neues Produkt anlegen. Datensicherung und KI-Massenerfassung sind im Menü getrennt.


### 0.4.3-b012 – Datum und kompakte Darstellung
Entwicklung
- **Verbessert** Das Tagebuch zeigt Wochentag und Datumsfeld gemeinsam über den drei Schaltflächen für den Tageswechsel.
- **Verbessert** Kompakt verwendet kleinere Schrift und Abstände bei weiterhin großen Bedienflächen.

### 0.4.3-b011 – Gerichte bearbeiten und als Rezept speichern
PROD · 20.12.2026
- **Erweitert** Gebuchte Gerichte lassen sich mit Zutaten, Gefäß und Verzehr korrigieren oder als unabhängige Vorlage speichern.
- **Verbessert** Gerichte und Rezepte verwenden gemeinsame Eingabefelder. Jede neue Zutat startet mit einer leeren Suche.
- **Verbessert** Die Mahlzeitenübersicht zeigt Teilsummen gezielt beim betroffenen Nährwert an.

### 0.4.3-b010 – Vorschau für ältere Tagebucheinträge
PROD · 20.12.2026
- **Korrigiert** Ältere Produkt-Tagebucheinträge ohne gespeichertes Bildfeld zeigen bei verfügbarer Zuordnung eine klar gekennzeichnete aktuelle Produktvorschau.

### 0.4.3-b009 – Schutz offener Entwürfe beim Versionswechsel
Entwicklung
- **Korrigiert** Die lokale Datenbank schließt inkompatible ältere App-Versionen nach dem Wechsel aus.
- **Verbessert** Eine fehlende Mahlzeit eines offenen Entwurfs wird vor dem Zugriff und bei der Wiederherstellung gemeldet.
- **Kompatibilität** Neue Vollsicherungen verwenden Datenbankversion 4 und weiterhin Sicherungsformat 1. Ältere kompatible Sicherungen bleiben lesbar.

### 0.4.3-b008 – Geprüfter ZIP-Export
Entwicklung
- **Korrigiert** Vor dem Herunterladen oder Teilen einer vollständigen Sicherung wird die ZIP mit der Wiederherstellungsprüfung kontrolliert.

### 0.4.3-b007 – Tagebuch, Küche und Datensicherung
Entwicklung
- **Neu** Sichere Rezepte, Entwürfe und Fotos mit der vollständigen ZIP. Bildexport und Löschschutz berücksichtigen gemeinsame Bilder.

### 0.4.3-b006 – Gerichte und Rezepte
Entwicklung
- **Neu** Verwalte Rezepte mit Fotos, Kategorien und Favoriten. Neue Nährwertversionen übernimmst du bewusst.

### 0.4.3-b005 – Gerichte buchen
Entwicklung
- **Neu** Buche deinen Anteil nach Gewicht oder Portionen, ergänze Nachschlag und verwende eine Vorlage erneut.

### 0.4.3-b004 – Zubereitungen planen
Entwicklung
- **Neu** Halte Zutaten, Mengen und Fotos in mehreren Entwürfen fest. Erst die Buchung zählt für den Tag.

### 0.4.3-b003 – Küchengefäße
Entwicklung
- **Neu** Speichere Leergewichte, Favoriten und Fotos unter Menü → Verwaltung.

### 0.4.3-b002 – Tagebuch und Darstellung
Entwicklung
- **Neu** Öffne Mahlzeiten einzeln oder gemeinsam und wechsle in den Einstellungen zur kompakten Darstellung.

### 0.4.3-b001 – Sicherer Wechsel des lokalen Datenbestands
Entwicklung
- **Verbessert** Die Datenbank schützt deine Daten vor Schreibzugriffen älterer App-Versionen.
- **Korrigiert** Die Wiederherstellung bricht ab, wenn sich dein Bestand seit der Sicherheitskopie geändert hat.
- **Kompatibilität** Vorhandene vollständige Sicherungen bleiben lesbar. Neue Sicherungen benötigen eine App mit Unterstützung für Datenbankversion 3.

### 0.4.2-b006 – Bildoptimierung für HEIC und HEIF
Entwicklung
- **Korrigiert** Die Bildauswahl und die Bestandsoptimierung können geeignete Bilder im HEIC- und HEIF-Format als kleinere JPEGs speichern, wenn der Browser die Bilder zuverlässig dekodiert.
- **Verbessert** Die Bestandsoptimierung erklärt, warum Bilder übersprungen werden. Bei unsicherer Konvertierung bleibt das Original erhalten.

### 0.4.2-b005 – Datensicherheit und Datenverwaltung
Entwicklung
- **Neu** Menüpfad und Suche nach lokalen Anwendungsfunktionen.
- **Neu** Separater, geprüfter Bildexport mit Dateiverzeichnis und Prüfsummen.
- **Neu** Abgestufte Lösch- und Rücksetzfunktionen mit Vorschau und Schutzprüfungen.
- **Kompatibilität** Datenbankversion 2 erhält bestehende Daten. Vollbackups der Formatversion 1 bleiben kompatibel.
- **Korrigiert** Die Löschprüfung sperrt Vorgänge bei ungeklärten Datenabhängigkeiten.

### 0.4.2-b004 – Ernährungsziel pro Tag und Versionshistorie
Entwicklung · 17.12.2026
- **Erweitert** In der Tagesbilanz lässt sich das Ernährungsziel nach Bestätigung für genau ein Datum ändern. Die Bewertung aktualisiert sich sofort.
- **Neu** Unter Einstellungen kannst du die Versionshistorie auch offline durchsuchen.
- **Kompatibilität** Die Tageswahl lässt dein Standardziel, das Nährwertzielprofil und andere Tage unverändert.

### 0.4.2-b003 – Toleranzen für die Tagesbilanz
TEST · 16.12.2026
- **Neu** Wähle ein Ernährungs- und Trainingsziel oder lege individuelle Toleranzen fest. Ring und Balken zeigen, wie die Aufnahme zum Ziel passt.
- **Kompatibilität** Neue Tage behalten ihre eigenen Grenzen. Bereits erfasste Tage erhalten keine nachträgliche Bewertung.
- **Entfernt** Der zusätzliche Designschalter in der Kopfzeile entfällt. Hell und Dunkel bleiben unter Einstellungen verfügbar.

### 0.4.2-b002 – Navigation und Archiv
TEST · 16.12.2026
- **Neu** Über Zurück und Vor wechselst du zwischen besuchten Ansichten. Im Archiv kannst du Lebensmittel und Zielprofile suchen und reaktivieren.
- **Verbessert** Das Menü bündelt fünf Verwaltungsbereiche. Die Bildoptimierung zeigt die tatsächlich gespeicherte Ersparnis.
- **Kompatibilität** Aktive Lebensmittel lassen sich weiterhin direkt löschen. Für archivierte gibt es den Löschweg im Archiv.

### 0.4.2-b001 – Individuelle Nährwertziele
TEST · 16.12.2026
- **Neu** Benenne Zielprofile und ordne sie einzelnen Tagen zu. Die Bilanz zeigt die Aufnahme im Vergleich zu Zielwerten, Mindest- und Höchstmengen.
- **Kompatibilität** Gesicherte Tagesziele bleiben bei späteren Profiländerungen erhalten.

### 0.4.1-b005 – Rückmeldung bei der Aktualisierung
PROD · 16.12.2026
- **Verbessert** Die Kopfzeile meldet laufende Prüfungen, verfügbare Updates und fehlende Verbindung. Ist die App aktuell, verschwindet die Bestätigung nach fünf Sekunden.

### 0.4.1-b004 – Aktualisierung in der Kopfzeile
TEST · 15.12.2026
- **Verbessert** Du kannst die App von allen Hauptseiten aus auf Aktualisierungen prüfen.

### 0.4.1-b003 – Maßeinheiten und Herkunft
TEST · 15.12.2026
- **Erweitert** Beide KI-Vorlagen erfassen produktspezifische Mengen und die Herkunft von Gewichts- und Volumenangaben getrennt.
- **Verbessert** Die Kopfzeile zeigt den Build. Produkteditor und Tagebuch weisen auf fehlende Berechnungsgrundlagen hin.

### 0.4.1-b002 – Mahlzeiten in zeitlicher Reihenfolge
TEST · 15.12.2026
- **Verbessert** Mahlzeiten mit Uhrzeit erscheinen chronologisch. Die Ansicht bleibt nach Änderungen bei der betroffenen Mahlzeit.
- **Korrigiert** Die Mengenauswahl berücksichtigt hinterlegte Portionen und zugehörige Einheiten.

### 0.4.1-b001 – Ernährungstagebuch
TEST · 15.12.2026
- **Neu** Auf Heute kannst du Mahlzeiten und Lebensmittel offline erfassen und die Nährwerte des Tages ansehen.
- **Kompatibilität** Einträge behalten ihre Nährwerte unabhängig von späteren Produktänderungen.
- **Entfernt** Das frühere Menüwerkzeug zur Bereinigung alter Erkennungsdaten entfällt.

### 0.3.5.5-b001 – Gespeicherte Bilder optimieren
PROD · 14.12.2026
- **Neu** Nach externer Sicherung kannst du vorhandene Bilder in einer Arbeitskopie optimieren.
- **Kompatibilität** Änderungen am Datenbestand während der Optimierung verhindern die Übernahme einer veralteten Kopie.

### 0.3.5.4-b004 – Bildhinweise für die Massenerfassung
TEST · 14.12.2026
- **Verbessert** Die KI-Vorlage erklärt die Übernahme von Bildern und den Erhalt der Bildhistorie genauer.
- **Entfernt** Die noch gesperrte Bedienoberfläche für die Optimierung vorhandener Bilder entfällt in diesem Stand.

### 0.3.5.4-b003 – Bilder bei der KI-Massenerfassung
Entwicklung
- **Erweitert** Die Standardvorlage 1.2 ermöglicht die Optimierung neuer Bilder nach der Analyse der Originale.
- **Kompatibilität** Bisherige Archivbilder und eigene Vorlagen bleiben unverändert.

### 0.3.5.4-b002 – Bildformat und Speicheranalyse
Entwicklung
- **Korrigiert** Die App erkennt das Originalformat an der Bilddatei und meldet fehlerhafte Verknüpfungen in der Bildhistorie.
- **Verbessert** Speicheranzeige und Sicherungshinweis verwenden denselben Datenstand.

### 0.3.5.4-b001 – Speicherbedarf und neue Bilder
Entwicklung
- **Neu** Die Speicherübersicht zeigt die Auslastung. Vor dem Speichern neuer Bilder kannst du die Optimierung prüfen oder das Original behalten.

### 0.3.5.2-b001 – Mehrere Produkte mit KI erfassen
PROD · 14.12.2026
- **Neu** Die Massenerfassung führt durch Sicherung, Vorlage, externe KI und Wiederherstellung.
- **Erweitert** Beim Einzelimport kannst du Marke und Hersteller gezielt übernehmen.
- **Kompatibilität** Eigene Vorlagen für die Massenerfassung sind in der Sicherung enthalten.

### 0.3.4.20-b001 – Getrennte App-Umgebungen
PROD · 08.12.2026
- **Neu** Das Testsystem ist an der orangefarbenen Kennzeichnung und eigenen Symbolen erkennbar. Sicherungen nennen ihre Herkunft.
- **Verbessert** Eine neue App-Version wartet auf das Schließen offener Fenster.

### 0.3.4.19 – Sicherer Wechsel aus der Produktbearbeitung
PROD · 07.12.2026
- **Verbessert** Die Navigation schützt ungespeicherte Produkt- und KI-Daten. Die Zurück-Schaltfläche bleibt beim Scrollen sichtbar.
- **Erweitert** Vorschaubilder lassen sich als großes Original öffnen.

### 0.3.4.18 – Bereinigung der Texterkennung
Entwicklung · 04.12.2026
- **Entfernt** Nicht mehr benötigte Sprachmodelle und Dateien der lokalen Texterkennung entfallen.

### 0.3.4.17 – Auswahl der Nährwertbasis
Entwicklung · 04.12.2026
- **Korrigiert** Bei abweichender Nährwertbasis kannst du vor der KI-Übernahme die Basis auswählen. Ein Wechsel erfordert eine Bestätigung.

### 0.3.4.16 – Lebensmittel endgültig löschen
Entwicklung · 04.12.2026
- **Neu** Vor dem Löschen aktiver oder archivierter Produkte zeigt eine Vorschau die betroffenen Nährwertversionen und Bilder.

### 0.3.4.15 – Vereinfachte KI-Auswahl
Entwicklung · 04.12.2026
- **Verbessert** Wähle Werte direkt in der KI-Vorschau. Beim Zurückgehen kannst du speichern, verwerfen oder weiterarbeiten.
- **Entfernt** Die lokale Texterkennung entfällt.

### 0.3.4.14 – Erkannte Werte vergleichen
Entwicklung · 04.12.2026
- **Erweitert** Die gemeinsame Auswahl zeigt bisherige und erkannte Werte nebeneinander und fasst die Übernahme zusammen.

### 0.3.4.13 – Alte Bildversionen verwalten
Entwicklung · 04.12.2026
- **Erweitert** Historische Bilder lassen sich einzeln oder gemeinsam löschen. Aktuell zugeordnete Bilder bleiben geschützt.
- **Verbessert** Bildgrößen und Versionszähler erleichtern die Auswahl.

### 0.3.4.12 – Produktvorschau und Portionsgewicht
Entwicklung · 04.12.2026
- **Neu** Die Produktliste zeigt Vorschaubilder. Das Portionsgewicht lässt sich getrennt von der Nährwertbasis speichern.
- **Korrigiert** Der Designwechsel erhält die geöffnete Eingabemaske.

### 0.3.4.11 – Lesbarkeit der KI-Vorschau
Entwicklung · 04.12.2026
- **Korrigiert** Farben und Rahmen unterscheiden die Zustände der Vorschau wieder sichtbar.

### 0.3.4.10 – Strukturierte KI-Vorschau
Entwicklung · 03.12.2026
- **Verbessert** Die farbige Vorschau macht Konflikte vor der Übernahme sichtbar.
- **Erweitert** Die Eingabe unterstützt Portionsanzahl und Portionsgewicht.

### 0.3.4.9 – KI-Daten gezielt übernehmen
Entwicklung · 03.12.2026
- **Erweitert** Prüfe erkannte Werte, Warnungen und Konflikte. Du kannst gezielt leere Felder ergänzen.

### 0.3.4.8 – Nährwerte mit externer KI erfassen
Entwicklung · 03.12.2026
- **Neu** Kopiere eine Vorlage für eine externe KI und lasse die eingefügte Antwort auf ihr Format prüfen.

### 0.3.4.7 – Geführte Wiederherstellung
Entwicklung · 03.12.2026
- **Verbessert** Drei Schritte führen durch Dateiauswahl, Sicherheitskopie und Wiederherstellung.

### 0.3.4.6 – Sicherungen wiederherstellen
Entwicklung · 03.12.2026
- **Neu** Die App prüft ZIP-Sicherungen vor der Wiederherstellung und zeigt eine Vorschau.
- **Kompatibilität** Für die ZIP-Datei und den entpackten Inhalt gelten jeweils höchstens 512 MiB.

### 0.3.4.5 – Vollständige Datensicherung
Entwicklung · 03.12.2026
- **Neu** Exportiere deine lokalen Daten einschließlich der Originalbilder als ZIP-Datei.

### 0.3.4.4 – Dezimalzahlen und Aktualisierungen
Entwicklung · 03.12.2026
- **Verbessert** Zahlen erscheinen mit Dezimalkomma. Die Aktualisierungsprüfung ist auch auf Heute verfügbar.

### 0.3.4.3 – Texterkennung vor dem Speichern
Entwicklung · 03.12.2026
- **Erweitert** Die damalige lokale Erkennung konnte neu ausgewählte Nährwertbilder vor dem Speichern auswerten.

### 0.3.4 – Nährwertvorschläge aus Bildern
Entwicklung · 03.12.2026
- **Neu** Erkannte Werte wurden zur Prüfung vorgeschlagen und konnten einzeln übernommen werden.

### 0.3.3.3 – Zeilen und Spalten erkennen
Entwicklung · 03.12.2026
- **Verbessert** Die lokale Texterkennung berücksichtigte die Position von Wörtern in der Nährwerttabelle.

### 0.3.3.2 – Bildfilter für die Texterkennung
Entwicklung · 03.12.2026
- **Erweitert** Bildfilter halfen, schwer lesbare Nährwertangaben für die Erkennung aufzubereiten.

### 0.3.3.1 – Bildausschnitt und Drehung
Entwicklung · 03.12.2026
- **Erweitert** Der zu lesende Ausschnitt ließ sich zuschneiden und drehen. Das Originalbild blieb unverändert.

### 0.3.3 – Lokale Texterkennung
Entwicklung · 03.12.2026
- **Neu** Die damalige Texterkennung für Nährwertbilder unterstützte Deutsch, Englisch und Italienisch.

### 0.3.2 (Update 1) – Aktualisierung in Safari
Entwicklung · 03.12.2026
- **Korrigiert** Die App lud beim Aktualisieren die neuen Dateien und bot eine manuelle Prüfung im Menü an.

### 0.3.2 – Bildverwaltung
Entwicklung · 03.12.2026
- **Neu** Bilder erhalten nachvollziehbare Namen und eine Versionshistorie. Du kannst sie ansehen, wiederherstellen und exportieren.

### 0.3.1 – Kamera und Dateiauswahl
Entwicklung · 03.12.2026
- **Neu** Erfasse Produkt- und Nährwertbilder mit der Kamera oder wähle vorhandene Dateien aus.

### 0.2.0 – Lebensmitteldatenbank
Entwicklung · 03.12.2026
- **Neu** Lege Lebensmittel und Nährwertversionen an, suche und filtere Produkte und markiere Favoriten.

### 0.1.1 – App-Symbol
Entwicklung · 03.12.2026
- **Verbessert** Das App-Symbol steht in mehreren Größen für den Home-Bildschirm bereit.

### 0.1.0 – Erste App-Version
Entwicklung · 03.12.2026
- **Neu** NutriTrack startet mit Navigation, lokaler Speicherung, hellem und dunklem Design sowie Offline-Nutzung.
<!-- end app-history -->
