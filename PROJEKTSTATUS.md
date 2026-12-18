# NutriTrack – Projektstatus

NutriTrack ist eine offline nutzbare Anwendung für Ernährungstagebuch, Lebensmittel, Nährwertziele und die Verwaltung persönlicher Daten. Die Implementierung für 0.4.2-b005 wurde freigegeben. Der lokale Entwicklungsstand enthält Menüorientierung und separaten Bildexport. E-031 ist im lokalen Prüfstand mit der genehmigten IndexedDB-Migration und transaktionalen Schutzprüfungen umgesetzt. Der technische Abnahmestand ist im Testplan ausgewiesen. Der bisherige Stand 0.4.2-b004 ist in TEST abgenommen. Für das in TEST bereitgestellte 0.4.2-b005 bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte. Die danach beauftragte HEIC/HEIF-Korrektur wurde für 0.4.2-b006 technisch geprüft. Die Produktivfreigabe für 0.4.2 steht aus.

## Repositorien und Builds

| Umgebung | Build und Referenz | Status |
| --- | --- | --- |
| DEV | `0.4.2-b006`, `develop/0.4.2`, freigegebene Dokumentationsbasis `1aa8659ca78d8f34350950d9a0e5fa2104607e68` | Abgenommene Dokumentationsgrundlage für b005. Freigegebener b005-Ausgangscommit `395514a8460ad9de5388eec882da78b9dd81bb58`. Zugelassener b006-Umfang: B01–B08, Buildkennung und Versionshistorie. [PR #13](https://github.com/mabsam51/nutritrack/pull/13) ist offen, Draft und ungemergt. |
| TEST | `0.4.2-b005`, Snapshot `d6f8131ff57220038148b4d86e046cbfe2cfcc91` | GitHub Pages erfolgreich bereitgestellt. 11/11 praktische Prüfpunkte am 18.12.2026 bestätigt. [TEST](https://nutritrack-testing.github.io/nutritrack/) |
| PROD | `0.4.1-b005`, `main` auf `d87e2f39bf84e31123aadb99826e16cec056d8fc` | Produktiv. |

Der für den vorherigen Dokumentationsabschluss bestätigte 74-Dateien-Ausgangsstand hatte den SHA-256-Gesamtfingerabdruck `bc9d51b44183ed9a6e92e26a029d8a29750fe8c97d064c437d7146d1bef4ea9f`. Die abgenommene DOK-003-Referenz und ihr Prüfergebnis stehen im externen Abschlussnachweis. [Historische Build- und Abnahmenachweise](README.md)

## Arbeitsaufträge und Freigaben

- DOK-001 und QS-001 sind abgenommen. Das bestätigte Originalquellenarchiv QS-001 Version 3 hat den SHA-256 `e2682e243da57cdbfb99fd1f3e843bbfc3c59708592597f68f9e219964f420e9`.
- DOK-002 und der berichtigte Nachtrag P01–P06 sind auf Basis der damaligen Berichte abgenommen. WH-001 rekonstruierte die Dokumentation nach Verlust des zugänglichen ursprünglichen Arbeitsbaums. Der Auftraggeber bestätigte die dauerhafte Sicherung des WH-001-Zwischenstands.
- WH-001-F ergänzte die Matrix auf Grundlage der gesicherten Originale. Die lesende, risikoorientierte Abschlussprüfung DOK-003 wurde durchgeführt. Der Auftraggeber hat WH-001 einschließlich WH-001-F sowie DOK-003 nach den genehmigten risikoorientierten Kriterien ausdrücklich abgenommen.
- Der Auftraggeber bestätigte die dauerhaft zugängliche externe Sicherung der geprüften Referenz mit 75 Dateien. Er genehmigte die Aktualisierung dieses Statusdokuments, den abschließenden Dokumentationscommit und den Push ausschließlich auf `develop/0.4.2` nach erfolgreicher Integritäts- und Datenschutzprüfung.
- Die permanenten Projektsicherungsregeln PS-01 bis PS-15 gelten weiter. Implementierung, gezielte Prüfung und Git-Sicherung von b005 auf `develop/0.4.2` sind freigegeben. Die TEST-Veröffentlichung setzt zusätzlich die Bestätigung zur externen Sicherung persönlicher TEST-Daten voraus. [Projektsicherungsregeln](AGENTS.md)

## Genehmigter b005-Umfang

E-032 → E-030 → E-031. Die genehmigten Anforderungen dieser Erweiterungen, die Entscheidungen K-01 bis K-12 und die Präzisierungen P01 bis P06 bleiben im jeweils genehmigten Umfang verbindlich. Der vollständige Werksreset ist innerhalb E-031 zuletzt umzusetzen. E-032 betrifft Menüorientierung und Navigation, E-030 den getrennten Bildexport und E-031 die abgestufte Rücksetz- und Löschverwaltung. Die eigenständige Löschung interner Sicherungen bleibt nach P02 zurückgestellt. Der Schutz des internen Stores und seine verlustfreie separate Sicherung vor einem zulässigen Werksreset bleiben verbindlich. Die acht späteren K-05-Vorhaben, das alternative Vollbackup als Rückfalloption und das abschließende Handbuch E-029 sind getrennt geführt. [Roadmap](ROADMAP.md)

## Lokaler Implementierungsstand und Sicherheitsprüfung

- E-032: Menüpfade und lokale Funktionssuche über das zentrale Menüverzeichnis. Übergeordnete Ebenen, Suchzustand, bestehende Verlaufstasten und Entwurfsschutz sind angebunden.
- E-030: Separate, lesende Bildauswahl und ZIP-Ausgabe. Dateinamen gemäß P01, Bildverzeichnis, Manifest, SHA-256, Wiederöffnen des ZIP und transparente Fehlerstatus. Prüfung erfolgt mit synthetischen Daten. Native Safari-/PWA-Grenzen, Systemteilen und große Bestände stehen aus.
- E-031: Die zentrale Rücksetz- und Löschverwaltung verwendet feste Sicherheitsstufen, Inhaltsvergleich und Ergebnisprüfung in derselben IndexedDB-Transaktion. Der Werksreset erzeugt eine neue Generation. Interne Sicherungen benötigen bei nicht leerem Store ein separates, erneut extern eingelesenes und verlustfrei validiertes Archiv. Nicht sicherbare Inhalte sperren die Ausführung. Produkt-, Archiv- und Bildhistorienlöschungen führen zur zentralen Vorschau.
- Die frühere 13-Store-Teilprobe mit b004 belegte den ungeschützten Schreibzugriff alter Instanzen. Die erneute Probe mit der M01–M12-Migration schloss die alte Verbindung und den alten Worker nach erfolgreicher Migration aus. Der zuvor geprüfte 77-Dateien-Stand ist nach Bestätigung des Auftraggebers dauerhaft gesichert. [Prüfnachweise](TESTPLAN.md#lokale-fortsetzung-mit-m01-bis-m12)

### Korrektur F01–F06 und Freigabegrenze

K11-T20 hatte im 82-Dateien-Ausgangsstand verwaiste Lebensmittel- und Nährwertreferenzen in einem unbekannten Kategoriedatensatz reproduziert. Der Auftraggeber genehmigte F01–F06. Die korrigierte Vorschau und Schreibtransaktion sperren die Löschung bei ungeklärten Abhängigkeiten. Die Chromium-Nachprüfung bestätigte die Sperre, den unveränderten Bestand, zulässige Löschungen und den Erhalt unabhängiger Tagebuchdaten. Der Build bleibt `0.4.2-b005`. [Prüfnachweise](TESTPLAN.md#gezielte-abschlussprüfung-f01-bis-f06)

Der Auftraggeber bestätigte die dauerhafte Sicherung des vorherigen 82-Dateien-Stands mit Archiv-SHA-256 `b2eb7ed94f46acc674a599064d5181d8c18a1cfffc2459164c58195926e365fd`. Vor der TEST-Veröffentlichung bestätigte der Auftraggeber die vollständige externe Sicherung der bisherigen persönlichen TEST-Daten und die dauerhafte externe Ablage des geprüften korrigierten 82-Dateien-Stands einschließlich SHA-256-Datei.

### TEST-Bereitstellung 0.4.2-b005

- Quellcommit `395514a8460ad9de5388eec882da78b9dd81bb58` und TEST-Snapshot `d6f8131ff57220038148b4d86e046cbfe2cfcc91` haben den identischen Git-Tree `517cffacdb212cf12c4cae1539bb84d65748d7a4` mit 82 Dateien. SHA-256 des bereitgestellten Arbeitsstands `9027e01d6811a9fdcbcbf89f6a912558334f7017ff43f125912a4746cdcc12bd`. Der Snapshot verwendet die neutrale Rollenidentität und hat den bisherigen TEST-Stand als einzigen Elterncommit. b004 bleibt in der TEST-Historie als Wiederherstellungsreferenz erhalten. [Voriger TEST-Snapshot](https://github.com/nutritrack-testing/nutritrack/commit/2b73dfd652c9b5c23b524b836a3ad1fbd9951c67)
- GitHub Pages meldete erfolgreichen Build und erfolgreiches Deployment für genau diesen Snapshot. Workflow `50223207348`, Deployment `8653570399`. Der direkte HTTPS-Zugriff aus der Prüfumgebung wurde beim Proxy-CONNECT mit 403 blockiert. Der Download des Pages-Artefakts wurde mit 403 abgewiesen. [Workflow und Deployment](https://github.com/nutritrack-testing/nutritrack/actions/runs/50223207348)
- Der exakte Snapshot bestand unter nachgebildeter TEST-Origin im isolierten Chromium die Prüfungen von Buildkennung, TEST-Kennzeichnung, TEST-Manifest, IndexedDB 2 mit 13 Stores, Offline-Neustart und Menüsuche. Die Prüfung belegt den lokal nachgebildeten Betrieb. Native Safari- und iPhone-PWA-Prüfungen sowie die abschließende Anwenderabnahme stehen aus. PROD-main blieb unverändert. PR #13 blieb offen, Draft und ungemergt.
- Nach diesem Bereitstellungsstand bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte für b005. Die zwei nativen Nachprüfungen der später beauftragten HEIC/HEIF-Korrektur sind separat offen.

### Gezielte HEIC/HEIF-Korrektur B01–B08

Der Auftraggeber genehmigte die Korrektur der automatischen Bildübernahme und Bestandsoptimierung. Das bisherige Programm erkannte HEIC/HEIF anhand des Dateiinhalts, sah dafür aber keine Neukodierung vor. Im gemeldeten Lauf wurden 65 gespeicherte Bilder angezeigt, eines geprüft und 64 vorab ausgeschlossen. Es gab weder Einsparung noch Fehler. Die Projektleitung verifizierte ZIP, Bild und CSV und ermittelte bei der separaten Konvertierung des betroffenen Produktbilds von 4284 × 5712 Pixeln und 2.684.432 Byte ein JPEG mit 750 × 1000 Pixeln und 97.975 Byte (96,35 % Ersparnis).

Lokal sind geeignete HEIC/HEIF-Dateien für beide Bildpfade freigegeben. Die App prüft die Binärstruktur und die Orientierung und verwendet den nativen Browserdecoder sowie die bestehende Canvas-Kodierung. Sie übernimmt nur geprüfte kleinere JPEGs und erhält bei unsicherer Konvertierung das Original. Ein nicht dekodierbares neu ausgewähltes Bild wird mit verständlichem Hinweis abgewiesen. Die vorherige Auswahl bleibt erhalten. Chromium bestätigte den Rückfall ohne HEIC-Decoder. Mit separat dekodierten Testpixeln wurden beide Profile, die Bestandsübernahme nach Sicherungsbestätigung, die Abweisung einer konkurrierenden Änderung und der Offline-Neustart geprüft. Der Auftraggeber bestätigte die dauerhafte externe Ablage des geprüften 83-Dateien-Archivs einschließlich SHA-256-Datei und genehmigte Build `0.4.2-b006`, Abschlusskontrolle, Git-Sicherung auf `develop/0.4.2` und TEST-Snapshot. Die Abschlusskontrolle bestätigte den regulären Wechsel in den neuen Cache und den Offline-Neustart mit erhaltenem synthetischem Bestand. Die native iPhone-Anwenderprüfung und PROD-Freigabe bleiben getrennt. [Anforderungen](PFLICHTENHEFT.md#gezielte-heicheif-korrektur-b01b08) · [Prüfung und native Stichprobe](TESTPLAN.md#gezielte-heicheif-prüfung-b01b08)

### Genehmigte Datenbankänderung M01–M12

> Ich bestätige die dauerhafte Ablage des geprüften 77-Dateien-Teilstands. Ich genehmige Variante B einschließlich der zwölf Detailfestlegungen M01 bis M12 zur gezielten Erhöhung der IndexedDB-Version von 1 auf 2. Die bestehenden Datenstrukturen, 13 Stores, das Backupformat 1 und sämtliche Sicherheitsanforderungen bleiben verbindlich. Ich genehmige die anschließende Fortsetzung der Implementierung von E-031 einschließlich der erforderlichen technischen Prüfungen. Bereite die direkt kopierbare Anweisung für Codex ohne zusätzliches Übergabepaket vor.

| ID | Genehmigte Festlegung |
| --- | --- |
| M01 | Physische IndexedDB-Version von 1 auf 2 anheben. |
| M02 | Datenbankname NutriTrackDB, 13 Stores und vorhandene Datenstrukturen erhalten. |
| M03 | Bestehende Daten einschließlich Bildern, Historien und internen Sicherungen verlustfrei erhalten. |
| M04 | Bei blockiertem oder nicht verifizierbarem Upgrade betroffene sicherheitskritische Vorgänge sperren. |
| M05 | Alte Anwendungsinstanzen und Worker nach erfolgreichem Upgrade technisch vom Schreiben ausschließen. |
| M06 | Zusätzlich den genehmigten transaktionsgebundenen Generationsschutz für parallele und verzögerte aktuelle Aufträge umsetzen. |
| M07 | Vollbackup-Format 1 und beide Grenzen von jeweils 512 MiB erhalten. |
| M08 | Gültige ältere Backups aus Datenbankversion 1 ohne Abschwächen der übrigen Prüfungen unterstützen. |
| M09 | Kompatibilität der KI-Massenerfassung mit dem Backupablauf erhalten. |
| M10 | Kein automatisches Downgrade auf Datenbankversion 1. |
| M11 | Datenbestand, Migration, Restore, Parallelbetrieb und Fehlerfälle praktisch prüfen. |
| M12 | E-031 abschließen und Abnahme erst nach Umsetzung und Nachweis der Schutzmechanismen empfehlen. |


## Offene Nachweise und Dokumentationslücken

Die durchgeführten und noch offenen Nachweise werden im [Testplan](TESTPLAN.md#lokale-fortsetzung-mit-m01-bis-m12) getrennt geführt. Besonders zu beachten sind die mobilen Speichergrenzen und die realen Safari-/PWA-Speicherkontexte. Die jeweils höchste zutreffende Sicherheitsstufe und die übergeordnete technische Schutzsperre gelten verbindlich. [Schutzanforderungen und Sollprüfungen](docs/0.4.2-b005/TECHNISCHE_SCHUTZANFORDERUNGEN.md)

Direkte Einzelbezüge fehlen weiterhin unter anderem bei organisatorischen Regeln und zukünftigen K-05-Funktionen. Diese haben eigene Originalfundstellen und entwickeln für b005 keine zusätzlichen Funktionsprüfungen. Drei Archivsimulationen aus K-10 bleiben geplant. Weitere nicht sicherheitskritische Lücken werden im Zuge der betroffenen Entwicklung ergänzt. Fehlende anwendbare Sicherheitsbezüge sind weiterhin ein Abnahmehindernis. [Abgleich](docs/0.4.2-b005/ABGLEICH.md) · [Matrix](docs/0.4.2-b005/ANFORDERUNGS_TESTMATRIX.md)

## Führende Quellen und Sicherung

- [Pflichtenheft](PFLICHTENHEFT.md), [Testplan](TESTPLAN.md), [Quellenregister](docs/0.4.2-b005/QUELLENREGISTER.md), [genehmigte Präzisierungen](docs/0.4.2-b005/PRAEZISIERUNGEN_DOK-002.md) und [Projektsicherungsregeln](AGENTS.md).
- Dauerhaft bestätigt ist der bereitgestellte 82-Dateien-Stand `NutriTrack_0.4.2-b005_F01-F06_Gitstand.zip` mit Archiv-SHA-256 `aaf0ba0c09a7cf39d5bdd26934d614dcfd3f52bde57db96267fd91213f1dc4b0`. Ebenfalls dauerhaft bestätigt ist der 77-Dateien-Teilstand `NutriTrack_0.4.2-b005_Gepruefter_Teilstand.zip` mit SHA-256 `112b22b4ef978e84a57924d834ec7f9438502eb0c945be4a2ca4bcdb38f5cd7d`. Frühere bestätigte dauerhafte Sicherung: `NutriTrack_DOK-003_Dokumentationsreferenz.zip`, SHA-256 `71ba64e4dcb6f404ca2cfe2d08e9184f65f4841b6d9b34b9da7cf4b3246e0303`. Die geprüfte Referenz enthält 75 Dateien. Die früheren Sicherungen `NutriTrack_WH-001_Wiederhergestellter_Arbeitsstand.zip` und `NutriTrack_WH-001-F_Fortsetzung_Arbeitsstand.zip` bleiben erhalten.

Die nächsten Prüfungen betreffen nativ Safari und die installierte iPhone-PWA in TEST. Dazu gehören Build und TEST-Kennzeichnung, Bestanderhalt beim Upgrade und Offline-Neustart sowie Dateiablage und Wiederöffnung. Anwenderabnahme und PROD-Freigabe bleiben getrennt.

## Ausdrückliche Genehmigung der ergänzenden Regeln und Kriterien

> Ich genehmige das zentrale Sachstandsdokument PROJEKTSTATUS.md und sämtliche ergänzenden dauerhaften Projektsicherungsregeln PS-09 bis PS-15. Gleichzeitig genehmige ich die vorgeschlagene pragmatische Anpassung der dokumentarischen Freigabekriterien und die gezielte, risikoorientierte DOK-003-Abschlussprüfung. Sämtliche genehmigten fachlichen und sicherheitsrelevanten Anforderungen bleiben uneingeschränkt verbindlich. Integriere diese Entscheidungen in den direkt kopierbaren nächsten Codex-Auftrag, ohne zusätzliches Übergabepaket.

Die organisatorische Ergänzung hebt die flächendeckende direkte Einzelverknüpfung als allgemeine Freigabevoraussetzung auf. Alle Originalanforderungen, Detailfestlegungen, Szenarien, Prüfgruppen und genehmigten Präzisierungen behalten ihre Gültigkeit. Anwendbare sicherheitskritische Bezüge und Nachweise bleiben verbindlich.


## Ausdrückliche Abnahme und Freigabe zur Git-Sicherung

> Ich bestätige die dauerhafte Sicherung des verifizierten DOK-003-Arbeitsstands mit 75 Dateien. Ich nehme WH-001 einschließlich WH-001-F und DOK-003 gemäß den genehmigten risikoorientierten Abnahmekriterien ab. Gleichzeitig genehmige ich den abschließenden Dokumentationscommit einschließlich Aktualisierung von PROJEKTSTATUS.md und Push ausschließlich auf develop/0.4.2 nach erfolgreicher Integritäts- und Datenschutzprüfung. Bereite die direkt kopierbare Anweisung für Codex ohne zusätzliches Übergabepaket vor.
