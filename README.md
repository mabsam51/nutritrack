# nutritrack

## 0.4.6-b002 · TEST bereitgestellt

[TEST öffnen](https://nutritrack-testing.github.io/nutritrack/) und vor dem Prüfen TEST sowie 0.4.6-b002 kontrollieren. [Deployment](https://github.com/nutritrack-testing/nutritrack/actions/runs/53117827888) und [technische Prüfgrenzen](TESTPLAN.md).

## 0.4.6-b002 · BLS-Korrektur für TEST

[TEST öffnen](https://nutritrack-testing.github.io/nutritrack/). Vor der Prüfung die Kennzeichnungen TEST und 0.4.6-b002 kontrollieren. Für die Wiederherstellung einer b002-Sicherung die aktualisierte Version verwenden. Keine Produktivfreigabe. [Prüfumfang](TESTPLAN.md).

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

[TEST öffnen](https://nutritrack-testing.github.io/nutritrack/) · [BLS-Manifest 4.0-s1](https://nutritrack-testing.github.io/nutritrack/4.0-s1/manifest.json). Nur zur getrennten Prüfung. Vor dem ersten Start bestehende TEST-Daten extern sichern. Nach einem Wechsel auf DB8 keine ältere App auf derselben Datenbank einsetzen. Vor der Eingabe TEST, 0.4.6-b001 und die Suche nach F503100 kontrollieren. GitHub bestätigt die Bereitstellung. Die öffentliche Auslieferung muss noch aus einem zugelassenen Netz geprüft werden. Keine PROD-Freigabe.

Im Entwicklungsbranch liegt der Katalog als eigener versionierter Ordner 4.0-s1 neben der Anwendung. Die lokale Prüfung mit einem frischen Profil ist über einen statischen Server auf 127.0.0.1, Port 3000 möglich. Die nachfolgenden historischen Abschnitte beschreiben frühere Stände.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## Lokaler BLS-Integrationskandidat 0.4.5-T3-lokal

Für die lokale Prüfung im entpackten Wiederherstellungsstand `python3 lokal.py` ausführen und in einem separaten, leeren Browserprofil http://127.0.0.1:48080/ öffnen. Die Katalogressourcen liegen auf Loopback-Port 48081. Nur synthetische Daten verwenden. Das Öffnen aktualisiert die dort vorhandene Datenbank auf Version 8. Keine produktive Adresse für den Katalog eingerichtet.

Über **Im BLS suchen** lassen sich Lebensmittel direkt verwenden. Die gesonderte Übernahme in eigene Produkte ist freiwillig. Für gespeicherte Grundlagen ist anschließend kein Katalogzugriff erforderlich. Neue Sicherungen verwenden Format 2. [Spezifikation](docs/BLS/T3.md) · [Prüfstatus](docs/BLS/Nachweise.md). Die nachstehenden Veröffentlichungsangaben gelten für frühere Stände.

## 0.4.5-b001 · [In PROD veröffentlicht](https://mabsam51.github.io/nutritrack/)

- **Tagebuch** öffnet die Tagesansicht. Mit **Heute** im Datumswechsel kommst du zum aktuellen Tag. Unter der Notiz speichert **Speichern** einmal und kehrt zum Tag zurück. **Hinzufügen & weiteres Lebensmittel** speichert einmal und öffnet die Auswahl für dieselbe Mahlzeit. Beim Bearbeiten wird die Buchung aktualisiert.
- **Menü → Offene Entwürfe** zeigt die Anzahl aller offenen Zubereitungen und die zuletzt geänderte zuerst. Wähle **Fortsetzen** oder prüfe vor dem Verwerfen den Löschumfang. Bei Rezepten kannst du das Gewicht des fertigen Gerichts ohne Gefäß in Gramm angeben.
- **Menü → Datensicherung → Datensicherung erstellen** prüft die ZIP vor der Ausgabe. Nutze **ZIP teilen / in Dateien sichern** oder **ZIP speichern**. Nach Abbruch ist die Datei auf der Seite weiterhin bereit. Schlägt das Teilen fehl, starte den Download bewusst über **ZIP speichern**. Prüfe anschließend die Datei am Zielort.

[Technische Prüfung](TESTPLAN.md#nt045-b001) · [Bereitstellung](TESTPLAN.md#nt045-prod) · [Freigabestand](PROJEKTSTATUS.md)

## 0.4.4-b012 · [In PROD veröffentlicht](https://mabsam51.github.io/nutritrack/)

Produkte → Verwalten bündelt Auswahl, Kategorien und Löschvorschau. Mehrere Produkte lassen sich nach einer gemeinsamen Sicherheitskopie entfernen. Gespeicherte Rezeptgrundlagen und benötigte historische Bilder bleiben erhalten. Unklare Abhängigkeiten blockieren den Vorgang. In der Statistik zählen je Nährwert alle Tage mit mindestens einer bekannten Menge. Beim Erfassen im Tagebuch ist Speichern auch direkt bei der Notiz möglich.

Vor dem Update die Vollsicherung separat aufbewahren. Alte Fenster schließen und regulär aktualisieren. b011 kann die neue DB7 nicht öffnen. Keine Website-Daten löschen. [Nachtrag](docs/0.4.4/B012.md) · [Tatsächlicher Betriebsstand](PROJEKTSTATUS.md)

## 0.4.4-b009 · In TEST veröffentlicht

Menü → KI-Funktionen bündelt Produkterfassung, Massenerfassung einschließlich Prompt-Einstellungen, Mahlzeitenschätzung, Referenzkarte und Hilfe. Die bisherigen Direkteinstiege bleiben erhalten. Am Kopf zeigt der kreisförmige Pfeil die Aktualisierungsfunktion. Die längliche Marke steht für die Aufnahme, der Strich für das Ziel.

Menü → Datenaustausch → Produktdatenbank exportieren. Alle Produkte, Kategorien oder einzelne Lebensmittel wählen. Vor Weitergabe Fotos und Notizen kontrollieren. Die Produkt-ZIP enthält keine privaten Tagebücher und ersetzt keine Datensicherung. Beim Empfänger Produktdatenbank importieren wählen, Treffer prüfen und die vollständige persönliche Sicherheitskopie extern ablegen. Nach der Übernahme bleiben beide Bestände unabhängig. [Format und Grenzen](docs/0.4.4/B007-B009.md) · [Prüfungen](TESTPLAN.md#nt044-b009) · [Aktueller Stand](PROJEKTSTATUS.md)

### Frühere Entwicklungsstände

## 0.4.4-b004 · Früherer Kandidat für TEST

Im Tagebuch oder in der Zutatenliste „+ Neues Produkt erfassen“ wählen. Speichern kehrt zur Auswahl zurück. Den Verbrauch anschließend bewusst buchen. Menü → Datensicherung schützt den vollständigen Bestand. Menü → KI-Massenerfassung enthält den getrennten Ablauf für die externe Bearbeitung der Produktdaten. Auch der KI-Import ersetzt den vollständigen exportierten Bestand.

Statistik öffnet den laufenden Monat. Berichtsart und Datum wählen, für mehrere Abschnitte den jeweiligen Zeitraum vormerken. PDF lokal erstellen, dann sichern, öffnen oder bei Geräteunterstützung teilen. Das i öffnet Hilfe zur Ansicht. Menü → Benutzerhandbuch enthält die Suche und die komplette PDF. [Gesamtauftrag](docs/0.4.4/Gesamtauftrag.md) · [Prüfstand](TESTPLAN.md#nt044) · [Projektstatus](PROJEKTSTATUS.md)


## Lokaler Stand 0.4.3-b012

Im Tagebuch steht das Datumsfeld neben dem Wochentag. Die drei Schaltflächen darunter wechseln zum Vortag, zu heute oder zum nächsten Tag. Unter Menü → Einstellungen → Erscheinungsbild bleibt „Kompakt“ eine freiwillige Auswahl neben „Standard“. [Projektstatus](PROJEKTSTATUS.md)

## Lokaler Stand 0.4.3-b011 · Gerichte & Rezepte

Im Tagebuch bei der Mahlzeit das Plus wählen. Bei einem neuen Gericht legt das anfangs leere Kästchen „Als Rezept speichern“ auf Wunsch beim Buchen eine Vorlage an. Ein Entwurf zählt erst mit „Verzehr buchen“. Bei Rezepten das tatsächliche Gewicht prüfen. Als Standard gilt „Nur diese Zubereitung“. Zum Aktualisieren einer Vorlage die ausdrückliche Auswahl und Bestätigung verwenden.

- Über „Gericht bearbeiten“ die gebuchte Zubereitung oder den eigenen Anteil ändern. Geänderte Tara gilt nur für diese Buchung. Im Gewichtsmodus das Gewicht mit Gefäß oder direkt das Nettogewicht ohne Gefäß angeben. Bei Portionen sind Bruchteile möglich. „Nachschlag addieren“ und dann „Änderungen speichern“ zählt den Gesamtverzehr genau einmal.
- Über „Als Rezept speichern“ eine bestehende Buchung als Vorlage öffnen und „Rezept speichern“ wählen. Die Vorlage enthält das ganze Gericht ohne persönliche Verzehrangaben. Bei bereits verknüpften Vorlagen gibt es eine bewusste Variante. Weitere Varianten lassen sich im Manager duplizieren.
- Unter „Rezepte“ öffnet sich „Gerichte & Rezepte“. Kategorie, Beschreibung und Notizen sind optional. Zutaten lassen sich in der Liste bearbeiten. „Zutat hinzufügen“ beginnt eine neue Suche.
- „≥“ bezeichnet eine bekannte Teilsumme. Der Strich kennzeichnet einen unbekannten Wert. Einzelheiten stehen in der Mahlzeitenbilanz.

**Sicherung vor dem Wechsel** Alle älteren Fenster schließen, vorher eine aktuelle b010-Vollsicherung extern aufbewahren. Neue b011-Daten mit einem kompatiblen Build sichern und wiederherstellen. Der b010-Prüfer versteht die ergänzten Datensatzfelder nicht vollständig. [Freigabestand und Grenzen](PROJEKTSTATUS.md)
Local-first nutrition tracker and nutritional label scanner PWA

NutriTrack ist eine deutschsprachige, lokal arbeitende PWA zur Erfassung und Verwaltung von Lebensmitteln und Nährwerten. Produktdaten und Bilder werden im Browser in IndexedDB gespeichert. Die Produkterfassung unterstützt manuelle Eingabe und den kontrollierten Import von JSON-Antworten einer externen KI.

## Technisch abgenommene Bildkorrektur · 0.4.3-b010

Bei alten Produkt-Tagebucheinträgen ohne historisches Bildfeld kann das aktuell hinterlegte Produktbild als „Aktuelle Produktvorschau“ angezeigt werden. Die Vorschau lässt sich vergrößern. Historische Bildbezüge und bewusst ohne Bild gespeicherte Einträge behalten Vorrang. [Projektstatus](PROJEKTSTATUS.md)

## Historischer Entwicklungsstand · 0.4.3-b009

**Technisch abgenommen im nachgewiesenen Prüfumfang.** Vor einem später freigegebenen Wechsel den Bestand vollständig extern sichern. Ältere ZIP-Dateien mit Gerichten und Entwürfen nur mit einem kompatiblen neuen Build öffnen. b001 kann deren Zuordnung beschädigen. Die neue Sperre schützt bereits erzeugte DB3-ZIPs nicht rückwirkend. [Nachweise](TESTPLAN.md#g3).

Die [lokale Integration](PROJEKTSTATUS.md) umfasst Tagebuch, Küchengefäße, Zubereitungen und Rezepte. Unter Menü → Einstellungen → Erscheinungsbild ist Kompakt optional. Gefäße unter Menü → Verwaltung erfassen. Im Tagebuch führt das Plus auch bei geschlossener Mahlzeit zu Produkt, gespeicherter Vorlage oder neuem Gericht. Nach der Eingabe „Entwurf gespeichert“ abwarten. Unter „Alle offenen Entwürfe“ weiterarbeiten. Erst „Verzehr buchen“ zählt für die Tagesbilanz. Einen Nachschlag im vorhandenen Eintrag addieren und die Änderung speichern.

Die Rezeptliste erlaubt eine Anlage ohne Verzehr. Die vollständige ZIP enthält auch Gefäße, Küchenfotos, Entwürfe, archivierte Vorlagen und deren Versionen. Der Bildexport ist optional. Nach der Umstellung nur kompatible Builds verwenden. [Prüfumfang](TESTPLAN.md#integration-043-b007) und [Matrix](docs/0.4.3/NACHWEISMATRIX.md).

Beim ersten Öffnen wechselt NutriTrackDB auf Version 4. Bei einer Blockierung andere NutriTrack-Fenster schließen und die App erneut öffnen. Bei einem Hinweis auf eine fehlende Mahlzeit oder ungültige Schreibgeneration die Daten unverändert lassen und die Diagnose an die Projektleitung geben. Keine alte Version öffnen, keine App-Daten löschen. Nach erfolgreicher Umstellung können b001 bis b008 und 0.4.2-b006 weder die Datenbank öffnen noch neue DB4-Sicherungen einlesen. Es gibt keine automatische Rückstufung.

Die vollständige Datensicherung bleibt eine ZIP-Datei im Format 1. Gültige Sicherungen aus den Datenbankversionen 1, 2, 3 und 4 werden unterstützt. Bei zwischenzeitlichen Änderungen während der Wiederherstellung bitte den aktuellen Bestand erneut sichern und die externe Ablage bestätigen. Nach erfolgreicher Wiederherstellung andere offene Fenster neu laden. [Stand und Prüfgrenzen](PROJEKTSTATUS.md)

## Veröffentlichte Stände

TEST verwendet 0.4.3-b001. PROD verwendet Build `0.4.2-b006`. Am 18.12.2026 wurde [PR #13](https://github.com/mabsam51/nutritrack/pull/13) auf `main` gemergt. Der [GitHub-Pages-Workflow 50267690193](https://github.com/mabsam51/nutritrack/actions/runs/50267690193) bestätigt erfolgreichen Build und erfolgreiches Deployment des Merge-Commits `0401557d07123a81d688884b6778d1e86d58df78`. Die folgenden TEST-Abschnitte dokumentieren historische Zwischenstände; die dort genannten Freigabegrenzen gelten für den jeweiligen damaligen Stand. Eine neue praktische PROD-Geräteprüfung wurde bei der dokumentarischen Nachprüfung am 19.12.2026 nicht durchgeführt.

## In TEST abgenommen · 0.4.2-b004

Am 17.12.2026 hat der Auftraggeber die Tageszuordnung des Ernährungs- und Trainingsziels (E-026-A02) und die Versionshistorie (E-028) nach praktischer Sichtung in der [öffentlichen TEST-Anwendung](https://nutritrack-testing.github.io/nutritrack/) abgenommen. Er meldete keine weiteren Fehler oder Änderungswünsche. **PROD bleibt auf `0.4.1-b005`.**

[Technische Prüfung (4/4)](TESTPLAN.md#lokale-prüfungen-042-b004) · [Bereitstellung (3/3) und Anwenderabnahme](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b004) · [Planung für b005](ROADMAP.md#planung-für-042-b005)

- **Ernährungsziel für einen Tag ändern.** Wähle unter **Tagebuch** das Datum und öffne in der Tagesbilanz **Ernährungsziel zuordnen**. Wähle das gewünschte Ziel, tippe auf **Für diesen Tag übernehmen**, prüfe Datum und Auswahl und bestätige mit **Übernehmen**. Das funktioniert auch für frühere und künftige Tage. Standardziel, Nährwertzielprofil und Lebensmittel bleiben unverändert.
- **Eigene Grenzen übernehmen.** Bei „Individuell“ kopiert die App die unter **Menü → Einstellungen → Ernährungs- und Trainingsziel** gespeicherten Grenzen. Du kannst dieselbe Auswahl erneut bestätigen, um zwischenzeitlich geänderte Grenzen für diesen Tag zu übernehmen. „Ohne Toleranzbewertung“ schaltet die Bewertung nur für das gewählte Datum aus.
- **Versionshistorie durchsuchen.** Unter **Menü → Einstellungen → Versionshistorie** steht der installierte Build oben. Suche nach Version, Build, Titel, Kategorie oder Änderung. Die Schaltflächen zum Auf- und Zuklappen wirken auf die Treffer. Die Historie ist nach erfolgreicher Installation offline verfügbar.

## In TEST abgenommen · 0.4.2-b003

Am 16.12.2026 bestätigte der Anwender auf seinem iPhone in der öffentlichen TEST-Anwendung **44/44 Prüfpunkte in allen fünf Bereichen**. Die Abnahme ist abgeschlossen. Es gibt keine offenen Anwenderprüfpunkte, neu gemeldeten Fehler oder blockierenden Befunde. **PROD bleibt auf `0.4.1-b005`**. Die Produktivfreigabe für 0.4.2 steht aus.

- Unter **Menü → Einstellungen → Ernährungs- und Trainingsziel** gilt zunächst **Body Recomposition**. Zur Wahl stehen auch Körperfettabbau, Muskelaufbau, Gewichtserhaltung, Individuell und Ohne Toleranzbewertung. Für individuelle Grenzen lässt sich eine Vorlage übernehmen. Gespeicherte eigene Werte bleiben beim Wechsel erhalten.
- **Tagebuch → Tagesbilanz** zeigt das Ernährungsziel und das Nährwertzielprofil getrennt. Das Profil liefert die manuell festgelegten Mengen. Das Ernährungsziel liefert nur die prozentualen Toleranzen. Ohne absolute Vorgabe gibt es keine Bewertung.
- Der erste gespeicherte Eintrag oder eine ausdrückliche Profilzuordnung hält das Ernährungsziel für den neuen Tag fest. Das gilt auch ohne Profil. Ein späterer Profilwechsel ändert nur die absoluten Vorgaben. Das Öffnen eines Tages speichert nichts. Altdaten behalten ihre bisherige Auswertung.
- Im Energiering und in den drei Makrobalken markieren Punkt und Strich die Aufnahme und das genaue Ziel. Grün bedeutet optimal, Gelb tolerierbar und Rot deutliche Abweichung. Die App nennt den Status auch in Worten. Bei einer Mindestmenge von 200 g Eiweiß können 195 g im optimalen Bereich liegen und dennoch 5 g fehlen. Die Bereiche sind anwendungsspezifische Regeln und keine medizinischen Empfehlungen.
- Das Design lässt sich unter **Menü → Einstellungen → Erscheinungsbild** umschalten. Die Wahl bleibt gespeichert. Der zusätzliche Schalter in der Kopfzeile entfällt.

[38 Anforderungen und Toleranzmatrix](PFLICHTENHEFT.md#042-b003) · [Technische Prüfung (7/7)](TESTPLAN.md#lokale-prüfungen-042-b003) · [Bereitstellung (3/3) und iPhone-Abnahme](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b003)

## Vorheriger TEST-Stand 0.4.2-b002

Am 16.12.2026 schloss der Anwender die Abnahme in der installierten TEST-PWA auf dem iPhone ab. **47/49 Prüfpunkte bestanden.** Die beiden Abweichungen bei der Navigation hat der Anwender ausdrücklich akzeptiert. Es gibt keine blockierenden Fehler. PROD bleibt auf `0.4.1-b005`.

- **Menü** öffnet Nährwertziele, Datensicherung, Speicherverwaltung, Archiv oder Einstellungen jeweils auf einer eigenen Seite.
- Die untere Hauptnavigation mit **Tagebuch, Produkte, Rezepte, Statistik und Menü** bleibt beim Scrollen dauerhaft fixiert.
- **Zurück** und **Vor** wechseln zwischen besuchten Ansichten. Seitliche Wischgesten stehen dafür in der installierten iPhone-PWA nicht zur Verfügung. Ungespeicherte Änderungen bleiben geschützt. Der Verlauf endet beim vollständigen Neustart. Gespeicherte Änderungen bleiben bestehen.
- **Menü → Speicherverwaltung → Bildoptimierung → Gespeicherte Bilder optimieren** trennt die Vorschau von der tatsächlichen Übernahme. Die Abschlussübersicht bleibt bis zur Bestätigung sichtbar.
- **Menü → Archiv** zeigt archivierte Lebensmittel und Zielprofile. Nach Auswahl eines Datensatzes sind Reaktivierung oder endgültiges Löschen möglich.
- **Produkte → Löschen** entfernt ein aktives Lebensmittel ohne vorherige Archivierung (E-025-A01). Auch unter **Menü → Archiv → Archivierte Lebensmittel** prüft die App dieselben Löschsperren. Beide Wege zeigen Name und LM-Code zur Bestätigung an. Historische Tagebucheinträge bleiben erhalten.

Das bei Texteingaben gemeldete Flackern trat beim erneuten iPhone-Test kaum noch auf. Der Prüfpunkt wurde als bestanden gemeldet. Die Ursache ist ungeklärt und F-020 bleibt unter Beobachtung.

[34 Anforderungen](PFLICHTENHEFT.md#042-b002) · [Lokale Prüfungen](TESTPLAN.md#lokale-prüfungen-042-b002) · [TEST-Bereitstellung, Abnahme und Gesamtbilanz](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b002)

## Abgenommener TEST-Stand 0.4.2-b001

Am 16.12.2026 bestätigte der Anwender in der installierten TEST-PWA auf dem iPhone **58/58 Prüfpunkte**. Alle 16 Anforderungen NZ-001 bis NZ-016 an die individuellen Nährwertziele sind umgesetzt und abgenommen. [TEST-Bereitstellung und Abnahme](TESTPLAN.md#test-bereitstellung-und-abnahme-042-b001)

Unter **Menü → Nährwertziele** lassen sich Profile anlegen, bearbeiten, duplizieren, archivieren und als Standard festlegen. Unter **Tagebuch → Tagesbilanz → Profil zuordnen** gilt die Auswahl nur für das angezeigte Datum. Eine erneute Zuordnung übernimmt auf Wunsch eine geänderte Profilfassung. Ohne Zuordnung bleibt das Tagebuch nutzbar.

Eine Standardvorschau wird erst mit dem ersten Eintrag festgeschrieben. Die Anzeige unterscheidet unbekannte Werte, Teilsummen und bekannte Nullwerte. [Anforderungen und Speicherung](PFLICHTENHEFT.md#individuelle-nährwertziele-042-b001) · [Lokale Prüfungen](TESTPLAN.md#technische-prüfungen-042-b001)

Die Abnahme gilt für b001. Die [Entwicklungsreihenfolge für b002 und b003](ROADMAP.md#entwicklungsreihenfolge-042) bleibt gültig. Die PROD-Freigabe erfolgt gesondert.

## Lokale Entwicklung

Die Anwendung verwendet statisches HTML, CSS und JavaScript-ES-Module. Ein Build-Schritt ist für den lokalen Start nicht erforderlich. Im Repository-Stammverzeichnis ausführen:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Danach [http://127.0.0.1:3000/](http://127.0.0.1:3000/) öffnen. Falls Port 3000 belegt ist, einen freien Entwicklungsport wählen und ihn für den Serverbefehl, alle Anwendungsaufrufe und sämtliche Prüfungen durchgängig verwenden. Ein Portwechsel wechselt den Browser-Origin und damit den zugehörigen lokalen Datenbestand. Ab 0.3.4.20 gilt DEV nur für HTTP auf Port 3000 mit `localhost`, `127.0.0.1` oder `[::1]` und dem Pfad `/` oder `/index.html`. Andere lokale Aufrufe werden als UNKNOWN angezeigt.

Für Service-Worker-Prüfungen einen sicheren Browserkontext verwenden. Der lokale Loopback-Aufruf ist für Prüfungen auf demselben Rechner vorgesehen. Backup-, Wiederherstellungs- und Löschtests mit isolierten Browserprofilen und Testdaten durchführen.

### Prüfung und Abnahme

Codex prüft Änderungen und unmittelbar betroffene Schnittstellen. Die ChatGPT-Projektleitung bewertet die Nachweise. Nach genehmigter TEST-Bereitstellung entscheidet der Auftraggeber bei der praktischen Nutzung selbst über Stichproben. Umfangreiche manuelle Pflichtlisten entfallen. Für gezielte Rückfragen am Gerät und alle Freigaben gelten die [Projektregeln](AGENTS.md#änderungsbezogene-prüf--und-teststrategie) und der [Testplan](TESTPLAN.md#änderungsbezogene-prüf--und-teststrategie).

### Versionshistorie pflegen

Die [Versionshistorie der App](CHANGELOG.md#versionshistorie-der-app) ist die einzige redaktionelle Quelle für die Ansicht. Bei einem neuen Anwendungsbuild den neuesten Eintrag zwischen den Markierungen `begin app-history` und `end app-history` voranstellen. Für den Titel die bestehende Form `### Build – Titel` verwenden. Danach folgt der belegte Stand (Entwicklung, TEST oder PROD), gegebenenfalls mit ` · TT.MM.JJJJ`, und je Änderung eine Zeile wie `- **Neu** Kurzbeschreibung`. Nur belegte öffentliche Angaben und die sechs Kategorien des [Pflichtenhefts](PFLICHTENHEFT.md#e-028-integrierte-versions--und-änderungshistorie) verwenden. Interne Nachweise und reine Dokumentationsänderungen bleiben außerhalb des Abschnitts.

Nach Änderungen an diesem Abschnitt oder der Buildkennung mit Node.js im Projektstamm erzeugen und vor der Freigabe prüfen.

```sh
node scripts/generate-history.mjs
node scripts/generate-history.mjs --check
```

`js/releases.json` gehört zum Anwendungsstand und wird nie von Hand gepflegt. Vor einer Veröffentlichung auch die generierten Texte auf vertrauliche Angaben prüfen. Nachträgliche Abnahmen und Veröffentlichungen eines bereits freigegebenen Builds im technischen Changelog dokumentieren. Die Anzeige beim nächsten genehmigten Build aktualisieren. Der lokale Start und die installierte App benötigen kein Node.js.

## Produktiv- und Testsystem

- [Produktivsystem](https://mabsam51.github.io/nutritrack/) – Build `0.4.2-b006`, Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78`, Deployment `8659166526`. Vorheriger PROD-Stand war `0.4.1-b005` mit `d87e2f39bf84e31123aadb99826e16cec056d8fc` und Release-Merge `75d4112939699670420a4aed8d469b894d2b916b`. Die native PROD-Prüfung steht aus. [Freigabe und Nachweise](PROJEKTSTATUS.md#prod-freigabe-und-bereitstellung-042-b006-am-18122026)
- [Testsystem](https://nutritrack-testing.github.io/nutritrack/) – Build `0.4.3-b001`, Snapshot `6e85c0c0ab86e01acf3bcf2700b9b569ab58953d`. Zuvor Build `0.4.2-b006`, Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93`. Am 18.12.2026 nach 8/8 praktischen Prüfpunkten einschließlich der gezielten nativen iPhone-Prüfungen vollständig fachlich abgenommen. Die spätere PROD-Freigabe ist separat dokumentiert. [Abnahme und Prüfgrenzen](TESTPLAN.md#praktische-prüfung-und-formale-abnahme-042-b006)

Die Systeme verwenden getrennte Browser-Origins und lokale Datenspeicher. Für das Testsystem gibt es eine separat installierte PWA. Die praktischen Nachweise zur Datentrennung, Offline-Nutzung und Persistenz stehen im [Testplan](TESTPLAN.md#technische-nachweise-zur-testbereitstellung). Das genehmigte Verfahren zur Testbereitstellung steht in den [Arbeitsanweisungen](AGENTS.md#testbereitstellung-per-snapshot).

## Externe KI-Massenerfassung

Die fachliche Phase **0.3.5.1** wurde am **14.12.2026** mit **38/38 vom Anwender gemeldeten manuellen Prüfpunkten** abgenommen. Freigegeben ist der universelle KI-Prompt 1.1 für den externen Ablauf mit vollständigen Format-1-Backups. Die Phase hat keine neue Anwendungsversion eingeführt. Die Phase ist fachlich und dokumentarisch abgeschlossen.

- [Universeller KI-Prompt 1.2](docs/KI_MASSENERFASSUNG_PROMPT.md)
- [Technische Datenspezifikation](docs/KI_MASSENERFASSUNG_DATENSPEZIFIKATION.md)
- [Manuelle Abnahme und Grenzen des Nachweises](TESTPLAN.md#fachliche-abnahme-der-externen-ki-massenerfassung-0351)

## Abgeschlossene Entwicklungsphase 0.3.5.2

Build `0.3.5.2-b001` integriert unter **Produkte → KI-Massenerfassung** den externen Ablauf mit Backup, Prompt, Anleitung und Wiederherstellung. Der Standardprompt 1.1 kommt direkt aus der freigegebenen Referenzdatei und ist nach Einrichtung des Offline-Caches verfügbar. Eine individuelle Fassung kann lokal bearbeitet, gespeichert, kopiert und auf Standard zurückgesetzt werden. Sie ist Bestandteil regulärer Format-1-Backups. Der KI-Einzelimport bietet eine eigene Auswahl für Marke und Hersteller. Die fachliche iPhone-Abnahme und die produktive Gesamtabnahme wurden am 14.12.2026 abgeschlossen. Die kompakte Gesamtabnahme der Lebensmittelerfassung 0.3.5.3 wurde am 14.12.2026 mit 6/6 bestandenen Funktionsbereichen abgeschlossen (Auftraggeberangabe). [Prüfbilanz](TESTPLAN.md#prüfbilanz-und-release-abnahme-0352-b001)

## Projektdokumente

- [Pflichtenheft](PFLICHTENHEFT.md) für fachliche und technische Anforderungen
- [Roadmap](ROADMAP.md) für Meilensteine, Reihenfolge und Freigabegrenzen
- [Changelog](CHANGELOG.md) für Entwicklungshistorie und Abnahmeergebnisse
- [Testplan](TESTPLAN.md) für reproduzierbare Prüfungen und offene Prüfpunkte
- [Arbeitsanweisungen](AGENTS.md) für Zuständigkeiten und Entwicklungsprozess
- [Intelligente Modellauswahl und Nutzungskontingentoptimierung](AGENTS.md#intelligente-modellauswahl-und-nutzungskontingentoptimierung) – verbindliche Regeln MK-01 bis MK-15 für ChatGPT und Codex


## Produktiver Releaseabschluss 0.3.5.5-b001

Der frühere PROD-Merge-Commit vom 14.12.2026 war `800cb135272d17ea68fa495b047ca7894cd3a6f5`.

Die Anwenderabnahme für 0.3.5.4-b004 wurde am 14.12.2026 mit 15/15 bestandenen Prüfpunkten abgeschlossen (Auftraggeberangabe). Der Stand ist vollständig in 0.3.5.5-b001 enthalten. Die E-011-Anwenderabnahme auf dem iPhone erreichte 3/3, die PROD-Funktionskontrolle 7/7. E-009 bis E-014 sind vollständig abgenommen und produktiv verfügbar. Es folgte 0.4.1 – Ernährungstagebuch.

Im produktiven Build ist E-011 unter **Menü → Speicherverwaltung → Gespeicherte Bilder optimieren** verfügbar. Die Anwendung analysiert den Bestand, erstellt und validiert eine vollständige Sicherung und verlangt die Bestätigung der externen Ablage. Sie optimiert eine getrennte Arbeitskopie und übernimmt die kleineren Bildfassungen erst nach ausdrücklicher Bestätigung und atomarem Vergleich aller zwölf exportierten Stores. Die gespeicherten Profile gelten auch dann, wenn die automatische Optimierung neu ausgewählter Bilder ausgeschaltet ist. [Prüfbilanz](TESTPLAN.md#releaseabschluss-0355-b001)


## Releaseabschluss 0.4.1-b005

Der Anwender bestätigte am 15. und 16.12.2026 auf dem iPhone in TEST alle 5/5 Prüfbereiche mit 49/49 abschließenden Prüfpunkten für `0.4.1-b005`. Es wurden keine neuen Fehler, Auffälligkeiten oder Abweichungen gemeldet. Beide KI-Standardprompts wurden mit Claude erfolgreich erprobt. [Abnahme, TEST-Nachweise und Prüfgrenzen](TESTPLAN.md#gesamtanwenderabnahme-041-b005)

0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7). [PROD-Nachweise und Prüfbilanz](TESTPLAN.md#releaseabschluss-041)

Der Anwender hat die abschließende Fachkonzeption für 0.4.2 – Individuelle Nährwertziele genehmigt. Zum Abschluss von 0.4.1 hatte die technische Umsetzung noch nicht begonnen.

Die Startseite **Heute** enthält das Ernährungstagebuch mit lokaler Datumsauswahl und Tagesbilanz. Befüllte Mahlzeiten werden nach ihrer frühesten gültigen Verzehrzeit angezeigt. Befüllte Mahlzeiten ohne gültige Uhrzeit folgen vor den leeren Mahlzeiten. Nur leere Mahlzeiten bleiben manuell sortierbar. Einträge verwenden gespeicherte Nährwertmomentaufnahmen und lassen sich auch nach Änderung, Archivierung oder zulässiger Löschung des Produkts anhand dieser Daten bearbeiten. Die Datensicherung enthält das Tagebuch im bestehenden Format 1. Der überholte Menüpunkt zur OCR-Speicherbereinigung wurde im Rahmen von E-015 entfernt. [Technische Beschreibung](PFLICHTENHEFT.md#ernährungstagebuch-et-001-bis-et-008) · [Korrekturprüfung](TESTPLAN.md#korrekturprüfung-041-b002)

### Historische Zwischenstände vor der Gesamtanwenderabnahme

Die iPhone-Prüfrunde für b001 in TEST umfasste laut Anwender am 15.12.2026 10/10 durchgeführte Prüfbereiche und 95/95 bestandene Einzelprüfpunkte. F-017 und F-018 führten zu diesem lokalen Korrekturstand. Die Anwenderabnahme von b002 und die Produktivfreigabe stehen aus.

Die iPhone-Anwenderabnahme von b002 am 15.12.2026 bestätigte laut Auftraggeber 4/4 Prüfbereiche und 32/32 Einzelprüfpunkte. F-017 und F-018 sind geschlossen, E-016 wurde abgenommen. b003 zeigt den Build im Kopfbereich, weist auf nicht berechenbare Produkteinheiten hin und ergänzt beide KI-Prompts um konkrete Mengen mit Herkunft je Dimension. E-019 wurde verworfen. Die Anwenderabnahme und Produktivfreigabe von b003 stehen aus. [Technische Prüfungen](TESTPLAN.md#technische-prüfungen-041-b003)

0.4.1-b003 wurde erfolgreich in TEST bereitgestellt. Die Anwenderabnahme U-B003-01 wurde nach 3/8 bestätigten Prüfpunkten unterbrochen. Die fünf übrigen Prüfpunkte wurden noch nicht geprüft. Auf Wunsch des Anwenders und mit seiner Freigabe verlagert b004 den Aktualisierungsbutton und seine Statusmeldungen in den gemeinsamen Kopfbereich (E-021). Die Anwenderabnahme und die praktische externe Erprobung beider KI-Prompts stehen aus. [Technische Prüfungen](TESTPLAN.md#technische-prüfungen-041-b004)

0.4.1-b004 wurde mit 5/5 Bereitstellungsprüfungen erfolgreich in TEST bereitgestellt. Zwei Browserprüfungen liefen wegen HTTP 403 am Netzwerkproxy unter nachgebildeter TEST-Origin. Die genehmigte Ergänzung E-021-A01 zeigt in b005 das Ergebnis der Aktualisierungsprüfung im Kopfbereich. U-B005-01 deckte die unterbrochene U-B003-01 vollständig ab. [Technische Prüfungen](TESTPLAN.md#technische-prüfungen-041-b005)

## Dokumentation für 0.4.2-b005

[Quellen und Genehmigungen](docs/0.4.2-b005/QUELLENREGISTER.md) · [Anforderungs- und Testmatrix](docs/0.4.2-b005/ANFORDERUNGS_TESTMATRIX.md) · [Offene Nachweise](docs/0.4.2-b005/TECHNISCHE_SCHUTZANFORDERUNGEN.md)


### Lokaler Teilstand zur Entwicklung von 0.4.2-b005

Im lokalen Entwicklungsstand können Anwendungsfunktionen im Menü gesucht werden. Der Menüpfad zeigt die aktuelle Position. Unter **Menü → Datensicherung → Bilder exportieren** lassen sich gespeicherte Bilder als separate, validierte ZIP-Datei auswählen und ausgeben. Diese ZIP ersetzt keine vollständige Datensicherung. E-031 verwendet die genehmigte IndexedDB-Version 2 mit derselben Datenbank und 13 Stores. Bei einem blockierten Upgrade müssen die anderen App-Fenster geschlossen und die App neu geladen werden. b004 kann eine auf Version 2 aktualisierte Datenbank nicht öffnen. Datenbankversion 1 und 2 sind als Quelle für kompatible Vollbackups der Formatversion 1 zulässig. Ein automatisches Downgrade ist nicht vorgesehen. [Projektstatus](PROJEKTSTATUS.md) · [Technische Ergebnisse](TESTPLAN.md#lokaler-teilstand-zur-implementierung-von-042-b005)


Die zusätzliche Sicherung des internen Stores hat die Kennung `NutriTrackInterneSicherungen`, Version 1. Zur kontrollierten technischen Rückgewinnung liest `inspectInternalBackup` das separate ZIP, prüft Manifest und CRC und rekonstruiert Datensätze, Metadaten, Blob- und File-Inhalte. Der Gleichheitsvergleich prüft die rekonstruierten Werte einschließlich der Binärbytes gegen den Snapshot. Die Rückgewinnung ist ein technischer Weg für isolierte Datenbestände. Die App importiert dieses separate Archiv nicht als Vollbackup. Ein nicht vollständig und verlustfrei prüfbarer interner Datensatz sperrt den Werksreset.
