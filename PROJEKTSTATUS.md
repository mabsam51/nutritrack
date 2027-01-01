# NutriTrack – Projektstatus

## 0.4.6-b002 · TEST bereitgestellt · 01.01.2027

T4-OPT-F01 technisch abgeschlossen. GitHub Pages meldet die erfolgreiche Bereitstellung am 01.01.2027 um 09:14:29 UTC. [TEST öffnen](https://nutritrack-testing.github.io/nutritrack/). Native Abnahme ausstehend.

- Entwicklung auf develop/0.4.6 mit Commit `ed43d67169a039c25a6b5e2d4511d69e00310ee8` und Tree `1fd2550ced99ba3b5363e871449748a093663234`.
- TEST auf nutritrack-testing/nutritrack main mit Commit `bd0d1abd84ca977b6e43926e835c42639fe6d7ae` und Tree `2aad54ee55e6f1d9c7ee8f23964447e84943e2a6`. Einziger Unterschied zum Integrationsstand ist die AP05-Anonymisierung. Neutrale Identitäten überprüft.
- [Workflow 53117827888](https://github.com/nutritrack-testing/nutritrack/actions/runs/53117827888), Pages-Build 1527919340 und Deployment 9002518827 erfolgreich. Alle 359 Dateien im Artefakt 18391639467 stimmen mit TEST überein. Direkter öffentlicher Abruf aus der technischen Prüfumgebung durch HTTP 403 beim Aufbau des HTTPS-Tunnels blockiert. Die Prüfung am Gerät beginnt mit der Kontrolle von TEST und 0.4.6-b002.
- Keine Änderung an prod-pages oder Quell-main. Bei Fehlern Daten erhalten, keine Rückstufung und kein Löschen. Keine PROD-Freigabe. Die externe Sicherung der neuen privaten Nachweise ist noch zu bestätigen.

## 0.4.6-b002 · T4-OPT-F01 · 01.01.2027

Der Auftraggeber hat die beiden nachgewiesenen Fehler zur Korrektur freigegeben, einschließlich neutraler Commits auf develop/0.4.6 und eines Snapshots im separaten TEST-Repository. Der fehlerhafte Übergabestand wurde nicht veröffentlicht.

F01 behoben. Die Startprüfung erwartet exakt b002. F02 behoben. Der Produkteditor behandelt frühere automatische BLS-Zusatzwerte als historische Daten. Nur die tatsächlich bearbeiteten Nährwerte und eigenen Ergänzungen gehen in eine neue Version ein. Die vollständige amtliche Herkunft bleibt erhalten.

Gezielte Chromium-Prüfung bestanden, siehe [Testplan](TESTPLAN.md). Technischer Stand vor dem TEST-Push. Native Abnahme, praktische KI-Prüfung und F-008 bleiben offen. PROD unverändert auf 0.4.5-b001.

## 0.4.6-b002 · BLS-Korrektur für TEST · 01.01.2027

Ausdrücklicher Auftrag zur Korrektur der beiden Beanstandungen aus T4-07 und Veröffentlichung auf GitHub. Ziel ausschließlich DEV und das separate TEST-Repository; PROD bleibt 0.4.5-b001.

- T4-07-00: 4 PASS; T4-07-A: 5 PASS; T4-07-B: 7 PASS; T4-07-C: 5 PASS, 3 NOT RUN (Dubletten, eigenes Bild, eigene Einheit). Die gemeldeten Beanstandungen betreffen die Darstellung. Die amtliche Banane bleibt bei 79 kcal/100 g, die historische Buchung bei 118,5 kcal.
- OPT-01: BLS-Platzhalter für direkte und persönliche BLS-Produkte ohne eigenes Bild in Suche, Detailansicht, Produktliste, Tagebuch und Zutaten. Eigene Produktbilder haben Vorrang.
- OPT-02: Anzeige und Auswertung der zwölf vorhandenen Standardnährwerte, keine zusätzlichen amtlichen BLS-Komponenten in der Bedienoberfläche. Neu übernommene persönliche Produkte erhalten keine redundanten 126 Zusatzwerte. Vollständige amtliche Grundlage (138 Komponenten) bleibt separat verifizierbar; keine rückwirkende Datenbereinigung oder Neuberechnung historischer Werte.
- Unverändert: DB8, Backupformat 2, beide 512-MiB-Grenzen, Katalog 4.0-s1, Herkunftsschutz und historische Berechnungen. Der Validator akzeptiert b001 und b002; für b002-Sicherungen den aktualisierten Stand verwenden.
- Technische Prüfung siehe TESTPLAN.md. Browserprüfung gemäß Nachtrag oben. Native Geräteprüfungen, F-008 und praktische externe KI-Prüfung bleiben offen. Keine PROD-Freigabe.

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

T3 einschließlich F01 im nachgewiesenen Umfang mit offenen Punkten abgenommen. Entscheidungen T3-E01 bis T3-E12 und T4 einschließlich T4-F01 genehmigt. Der Auftraggeber bestätigte vor der Integration die dauerhafte externe private Sicherung und erfolgreiche Prüfsummenkontrolle der T3- und T4-Ausgangsarchive, den Schutz vorhandener TEST-Daten und den Snapshot auf main ausschließlich im separaten TEST-Repository. PS-04 für die Ausgangsarchive erfüllt. Die externe Sicherung des neuen Abschlussstands steht gesondert aus.

DEV auf develop/0.4.6 integriert. GitHub meldet für [TEST](https://nutritrack-testing.github.io/nutritrack/) ein erfolgreiches Deployment von 0.4.6-b001 einschließlich BLS 4.0. Alle 359 Artefaktdateien stimmen mit dem freigegebenen TEST-Baum überein. Öffentlicher HTTPS-Abruf aus der Prüfumgebung vor TLS gesperrt. Bedingter Beginn der isolierten Abnahme nach Sichtkontrolle von TEST, Build und Katalog. Native Abnahme, praktische KI-Prüfung, F-008 und die frühere praktische Abnahme von 0.4.5-b001 sind offen. PROD bleibt auf 0.4.5-b001. Keine Produktivfreigabe.

Der am 31.12.2026 eingereichte Markdown-Auftrag hat die SHA-256-Prüfsumme `916bf5896c2c9a53026b45dfcfbe7f2e940821932b951e303d47f1d7f901d339`. Die späteren Bestätigungen sind in diesem Status und im Bereitstellungsnachweis festgehalten.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## 27.12.2026 · T3-F01 · 0.4.5-T3-lokal

Der führende lokale Stand enthält die genehmigten Arbeitspakete T3-01 bis T3-09. T2 wurde im nachgewiesenen Umfang mit offenen Befunden abgenommen. [Entscheidungen T2-E01 bis T2-E10 und technische Festlegungen](docs/BLS/T3.md). [Nachweismatrix und offene Prüfungen](docs/BLS/Nachweise.md). Fortsetzung nach HTTP 502 aus dem gesicherten Arbeitsbereich. CONDITIONAL GO zur gesonderten Bewertung. Keine Abnahme des Kandidaten, keine Freigabe für Git, TEST, PROD oder öffentliche Bereitstellung des Katalogs.

Die unveränderten Referenzen sind DEV develop/0.4.5 auf 673e3cbd4c83f64144b1e1e0de205fdea1311f44, Implementation e17b69ea68718d77bdf5d47f3b9a857469495f5b, PROD prod-pages auf f4f588ee7d9167ff6718cbf6437760206f886e78, beide b001. TEST bleibt 0.4.4-b009 auf 0ee56565abc3dd7ca343042b43caed716aa644c5. Der Projektinhaber bestätigte die externe Ablage des b001-PROD-Abschlusses. Native b001-Abnahme bleibt separat offen.

PS-04 für T3 offen. Keine autorisierte private Dauerablage nachgewiesen. Vor dem nächsten Integrationsschritt den verifizierten Wiederherstellungsstand in einer dauerhaft verfügbaren privaten Ablage sichern und bestätigen. F-008 separat weiterführen. Für die spätere Freigabe Versionszuordnung, Zugriff auf den externen Katalog, Datenschutz und reale Safari-/PWA-Prüfung klären. Der folgende Status beschreibt frühere Veröffentlichungen.

## 0.4.5-b001 · In PROD veröffentlicht

GitHub Pages hat die direkte Veröffentlichung am 27.12.2026 um 00:59:18 MEZ bestätigt (26.12.2026, 23:59:18 UTC). Keine öffentliche TEST-Zwischenstufe. [Bereitstellungsprüfung und Zugriffsgrenzen](TESTPLAN.md#nt045-prod). Die praktische Abnahme von b001 ist offen.

| Bezug | Geprüfter Stand |
| --- | --- |
| Integration auf `develop/0.4.5` | `e17b69ea68718d77bdf5d47f3b9a857469495f5b`, Tree `4ddca11303d37f24a0900558c62e9807aca223d2`, 115 Dateien |
| [PROD](https://mabsam51.github.io/nutritrack/) auf `prod-pages` | `f4f588ee7d9167ff6718cbf6437760206f886e78`, Tree `9ca5a9a54843341eb28acff701520d831bf59058`, 68 Dateien |
| Einziger PROD-Vorgänger | `22582d56b8c2adab1fcb08c2b6c811cb467fdd0a` |
| [GitHub Pages](https://github.com/mabsam51/nutritrack/actions/runs/52028304023) | Lauf 52028304023, Build 1508436815, Deployment 8871507154, Status erfolgreich |
| Unverändert | `develop/0.4.4` bei `49e039bd70f3659acb6d9630763b6e00667aab9e`, Quell-main bei `d18c23ba59e960c4d6af874d52814f29839891c5`, TEST b009 bei `0ee56565abc3dd7ca343042b43caed716aa644c5` |

Die Abschlussdokumentation folgt ausschließlich auf dem Entwicklungsbranch. Die Commit-ID dieses Nachtrags und die Inventare stehen im gesonderten PROD-Abschlussarchiv. Dessen dauerhafte externe Ablage samt SHA-256-Datei ist noch zu bestätigen. Keine Migration und keine BLS-Integration.

### Freigabe zur direkten Veröffentlichung

Der Auftraggeber hat die dauerhafte externe Ablage des Kandidaten einschließlich SHA-256-Datei bestätigt und die Git-Integration auf `develop/0.4.5` sowie die direkte PROD-Veröffentlichung über `prod-pages` ohne öffentliche TEST-Stufe genehmigt. Auf die gesonderte Frage zur Ablage der aktuellen vollständigen persönlichen PROD-Sicherung als ZIP außerhalb von NutriTrack antwortete er „Ja, gespeichert“. Die persönliche Datei wurde von Codex weder geöffnet noch geprüft.

Das Archiv `NutriTrack_0.4.5-b001_Lokaler_Kandidat.zip` mit SHA-256 `2016230e8886e244bbefd7a8efcc2b886497a3ac509a5e270b45b727cecfe8ae` enthält 115 Projektdateien und 31 Nachweisdateien. 19 Projektdateien unterscheiden sich von der Basis. Der Projektfingerabdruck vor der Freigabedokumentation lautet `1fc1e1c27484b380da842683245121c15715aa61089d1ce6c470222a0601af99`. Gegenüber dem gesicherten Stand änderten sich nur die Freigabe- und Abschlussdokumentation sowie die Statusangabe der generierten Versionshistorie von Entwicklung auf PROD.

### Prüfstand vor Freigabe und externer Sicherungsbestätigung

Am **26.12.2026** hat der Auftraggeber die erfolgreiche praktische Prüfung von **0.4.4-b012** und die Erstellung einer aktuellen Datensicherung bestätigt. Bei der Kandidatenprüfung waren die externe Ablage und eine unabhängige Validierung noch nicht belegt. Frühere Sicherungsbestätigungen bleiben ihrem jeweiligen Stand zugeordnet. Die beim damaligen Release noch offene praktische Prüfung wird durch diese Rückmeldung fortgeschrieben. Es werden keine weiteren Einzelprüfungen abgeleitet.

- DEV-Basis `develop/0.4.4` bei `49e039bd70f3659acb6d9630763b6e00667aab9e`, Tree `586fc407014e62a327bf57e25ce1bbc100806e4f`. Sauberer Arbeitsbaum mit 115 Dateien, SHA-256 `f46f48effac96295c0c06a0e073bae607528e3860f5ba3063361eadc71a4721e`.
- PROD bleibt auf 0.4.4-b012, `prod-pages` bei `22582d56b8c2adab1fcb08c2b6c811cb467fdd0a`. TEST bleibt auf 0.4.4-b009, `main` im TEST-Repository bei `0ee56565abc3dd7ca343042b43caed716aa644c5`.
- [UI-045-01 bis UI-045-05](PFLICHTENHEFT.md#nt045-b001) in einer getrennten lokalen Kopie umgesetzt und [technisch geprüft](TESTPLAN.md#nt045-b001). Kein Versionswechsel der Datenbank. Die Zuordnung des neuen Builds zu DB7 ergänzt die bestehende Plausibilitätsprüfung. Keine Änderung des Backupformats. Die genehmigte BLS-4.0-Konzeption und ihre T0-Machbarkeitsprüfung bleiben gesonderte Vorgänge.
- PS-01 bis PS-15 gelten weiter. Das Übergabearchiv enthält die vollständige Arbeitskopie mit Manifest und getrennten Prüfnachweisen. Bei der Übergabe waren externe Ablage, Git-Integration, Veröffentlichung und praktische Abnahme von b001 noch offen.
- MK-01 bis MK-15, Stufe 2. Die Eingriffe nutzen vorhandene Bedien-, Prüf- und Speicherwege. Kein Anlass zum Modellwechsel. Die genaue Modellvariante, eingestellte Denkleistung und das Restkontingent sind nicht unabhängig belegt.

### Frühere Veröffentlichung und damaliger Prüfstand

## 0.4.4-b012 · In PROD veröffentlicht am 21.12.2026

Die beiden ausstehenden Bestätigungen erfolgten vor Git-Integration und Veröffentlichung. Der Auftraggeber bestätigte die dauerhafte externe Ablage des b012-Komplettpakets einschließlich SHA-256-Datei und die vollständige aktuelle externe Sicherung seines persönlichen PROD-Datenbestands. SHA-256 des bestätigten Pakets `fa75a98f94e9472f470ea19d504a8788f2fd3c30019b2571a2a504c944269449`.

| Bezug | Verifizierter Stand |
| --- | --- |
| Implementierung auf develop/0.4.4 | `e417c7fc4e3a309e92c78e1e2686a426dae6d6c0`, Tree `70724d62052e2b7f6a00d6fffb2152e9104f7276`, 115 Dateien |
| [PROD](https://mabsam51.github.io/nutritrack/) über prod-pages | `22582d56b8c2adab1fcb08c2b6c811cb467fdd0a`, Tree `f56da72f5a7c34aab99b041540c3d4fa572d39d8`, 68 Dateien |
| Alleiniger Vorgänger der Veröffentlichung | b011, `04dd40c425eb087c697c860f279da73ce2b2bf24` |
| GitHub Pages | [Lauf 50913382684](https://github.com/mabsam51/nutritrack/actions/runs/50913382684), Build 1490234052, Deployment 8740821013 erfolgreich |
| TEST | b009, `0ee56565abc3dd7ca343042b43caed716aa644c5` |
| Quell-main | `d18c23ba59e960c4d6af874d52814f29839891c5` |

Eine direkte Veröffentlichung ohne TEST-Zwischenstand. GitHub bestätigte den geprüften Dateibaum. Der neutrale PROD-Commit enthält nur Anwendungsressourcen, Lizenz und leere .nojekyll. Adresse und Pages-Quelle blieben gleich. [Prüfung und Zugriffsgrenzen](TESTPLAN.md#nt044-b012-prod).

Beim regulären Start der aktualisierten App erfolgt der kontrollierte Wechsel auf DB7. Auf persönliche Daten wurde nicht zugegriffen. Die tatsächliche Migration auf dem Gerät und die praktische Abnahme von b012 sind offen. Die externe Sicherung aus b011 getrennt behalten. Nach der Migration kann b011 den Bestand nicht mehr öffnen. Bei Blockierung alte Fenster schließen, neu starten und bei fortbestehendem Fehler die Meldung sichern. Keine Website-Daten löschen.

### Historischer Stand vor der Veröffentlichung von b012

[K01 bis K06, technische Entscheidung und Nachweismatrix](docs/0.4.4/B012.md) · [Prüfergebnisse](TESTPLAN.md#nt044-b012)

- DEV-Ausgangsstand auf `develop/0.4.4` ist `6b13408ee3c1b01623c768d05b1e9661a45bdac3`, Tree `d13015ef15ec8ba117ee455cc54148e285fd9190`, 112 Dateien. Kein früherer integrierter b012.
- Vor der Freigabe lag PROD auf b011 über `prod-pages` bei `04dd40c425eb087c697c860f279da73ce2b2bf24`. TEST weiterhin b009 bei `0ee56565abc3dd7ca343042b43caed716aa644c5`. Quell-main unverändert bei `d18c23ba59e960c4d6af874d52814f29839891c5`.
- Externe Sicherung des K04-Nachweises bestätigt, ZIP-SHA-256 `b75a2456d6d3fc083ec1a92181060167e88ee27e85decd0d6306b8c16237c9e3`. Der genehmigte isolierte DB7-Nachweis gelang vor der Umsetzung. Der Kandidat enthält die kontrollierte Migration und alle sechs Maßnahmen. Das b011-Upgrade gelang isoliert. Persönliche Daten wurden nicht geöffnet.
- Der Auftrag erlaubt nach beiden neuen Sicherungsbestätigungen die Integration und eine direkte Veröffentlichung auf dem bestehenden PROD-Zweig. Beide Bestätigungen lagen zum Zeitpunkt der Kandidatenprüfung noch nicht vor und wurden anschließend erteilt.
- PS-01 bis PS-15 und MK-01 bis MK-15 gelten weiter. Risikostufe 4 wegen Historien, Datenbankwechsel und Transaktionen. Keine verifizierte Modellkonfiguration oder Kontingentangabe. Frühere offene Gerätepunkte bleiben erhalten.

## 0.4.4-b011 · In PROD veröffentlicht am 21.12.2026

Vor der Veröffentlichung bestätigte der Auftraggeber die dauerhafte externe Ablage des vollständigen b011-Kandidatenarchivs einschließlich SHA-256-Datei und die vollständige aktuelle externe Sicherung der persönlichen PROD-Daten aus b010. Kandidatenarchiv-SHA-256 `e8ad5ce67329e6b2fa0005dd8182a68deba63aa2ce63d65fada05d86922accff`.

| Bezug | Verifizierter Stand |
| --- | --- |
| Implementierung auf develop/0.4.4 | `084201bf5369381bbb806e8cadfebf264a07c144`, Tree `2ac28650e623ddaafabe4ecde427d2d6ada1001f`, 112 Dateien |
| Aktives PROD | `04dd40c425eb087c697c860f279da73ce2b2bf24`, Tree `eb6007b1da68487fd70e1c580610b774f1a6a502`, 66 Dateien |
| Vorheriges PROD | 0.4.4-b010, `b31f372759a88e83b3f32b7b0d09eea6a0c6c0a7`, alleiniger Elterncommit |
| GitHub Pages | Lauf 50842683573, Build 1489273492, Deployment 8732057480 erfolgreich |
| TEST | 0.4.4-b009, `0ee56565abc3dd7ca343042b43caed716aa644c5` |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5` |

PROD publiziert 65 geprüfte Laufzeit- und Lizenzdateien plus leere .nojekyll mit neutraler Identität. Quelle und Adresse blieben unverändert. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b011-prod). Native iPhone-Prüfung von DB6, Kamera und Zwischenablage steht aus. Die Prüfgrenzen zu nativer Wiederherstellung und F-008 gelten weiter.

### Historischer Stand vor Veröffentlichung

[B011-01 bis B011-09](docs/0.4.4/B011.md) sind genehmigt. Die praktische Grundfunktion der KI-Mahlzeitenschätzung, der Druck der Referenzkarte und die Datensicherung wurden als erfolgreich gemeldet. Die korrigierte Vor-Schaltfläche ist im Screenshot des Auftraggebers sichtbar. ChatGPT lieferte ungültiges JSON. Gemini und Claude funktionierten laut Rückmeldung. Die Rohantworten liegen für diese Prüfung nicht vor. Praktischer Produktexport, Import und Dublettenerkennung stehen aus.

Verifizierte Ausgangsreferenzen. DEV b010 auf `085106a2790e926a6b81d89e48460ebe3c909faa`, PROD b010 auf `b31f372759a88e83b3f32b7b0d09eea6a0c6c0a7`, TEST b009 auf `0ee56565abc3dd7ca343042b43caed716aa644c5`.

B011-01 bis B011-09 sind im lokalen Kandidaten umgesetzt. Der Auftraggeber bestätigte die externe Ablage des DB6-Nachweises einschließlich SHA-256-Datei und genehmigte die kontrollierte Migration sowie B011-09. IndexedDB 6 behält NutriTrackDB, 13 Stores, Format 1, zwölf exportierte Stores und beide 512-MiB-Grenzen bei. Die [gezielten Prüfungen](TESTPLAN.md#nt044-b011) sind dokumentiert. Die dafür erforderlichen Sicherungsbestätigungen wurden anschließend erteilt.

## 0.4.4-b010 · In PROD veröffentlicht am 21.12.2026

Der Auftraggeber bestätigte vor der Veröffentlichung die externe Sicherung der aktuellen PROD-Daten und die dauerhafte externe Ablage des b010-Kandidatenarchivs mit SHA-256-Datei. Archiv-SHA-256 `b56bbda2d5e30ccf537bf2209640a7d11e42595eecdf90139405a6c49473a8c0`. Die TEST-Abnahme von b009 galt vorbehaltlich der Korrektur der Vor-Schaltfläche. Einzelne manuelle Prüfergebnisse wurden nicht gemeldet.

| Bezug | Verifizierter Stand |
| --- | --- |
| Implementierung auf develop/0.4.4 | `b19cf90e9b509cd16d296e814bf1099846cd45f7`, Tree `df1225e8058a67ca89c758f8eed4b75dd6555118` |
| Aktives PROD | `b31f372759a88e83b3f32b7b0d09eea6a0c6c0a7`, Tree `cb000851342d80d41467246b4dfeb52064bfd6a5`, 66 Dateien |
| Vorheriges PROD | 0.4.4-b006, `8e41106d7a1454581793877b6d97fa7a36fcc835`, alleiniger Elterncommit |
| GitHub Pages | Lauf 50754782842, Build 1487946966, Deployment 8720620586 erfolgreich |
| TEST | 0.4.4-b009, `0ee56565abc3dd7ca343042b43caed716aa644c5` |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5` |

Neutrale Veröffentlichungsidentität, 65 genehmigte Laufzeit- und Lizenzdateien plus leere .nojekyll. Die PROD-Adresse und Pages-Quelle sind bestätigt. [Bereitstellungsprüfung](TESTPLAN.md#nt044-b010-prod). Die native Darstellung von b010 auf dem iPhone steht aus. Die Prüfgrenzen zu nativer Wiederherstellung und F-008 gelten weiter.

### Historischer Stand vor Veröffentlichung

Der Auftraggeber nahm b009 in TEST vorbehaltlich der visuellen Korrektur ab. Auf dem iPhone erschien „Vor“ wie „Vòr“. Einzelne praktische Prüfergebnisse wurden nicht gemeldet. Die externe Sicherung der aktuellen PROD-Daten ist bestätigt.

DEV-Kandidat b010 basiert auf `6b58ed60e30dd3c66695fcdb90257b955793cb72`. TEST bleibt b009 auf `0ee56565abc3dd7ca343042b43caed716aa644c5`. Der geprüfte PROD-Ausgangsstand ist b006 auf `8e41106d7a1454581793877b6d97fa7a36fcc835`. Quelle bleibt prod-pages im Stammverzeichnis. Die laufende Freigabe umfasst die Git-Integration auf develop/0.4.4 und die direkte Veröffentlichung nach bestätigter externer Projektsicherung.

Die [gezielte Prüfung](TESTPLAN.md#nt044-b010) ist abgeschlossen. Die Darstellung unter nativem iPhone-Safari bleibt nach der Korrektur offen. Der b009-Prüfnachweis und die Prüfgrenzen zu nativer Wiederherstellung und F-008 gelten weiter.

## 0.4.4-b009 · In TEST veröffentlicht am 21.12.2026

Der Auftraggeber bestätigte vor der Git-Integration und der einmaligen TEST-Veröffentlichung die beiden erforderlichen Sicherungen.

> Ich bestätige die dauerhafte externe Sicherung des vollständigen NutriTrack-0.4.4-b009-Komplettpakets einschließlich SHA-256-Datei sowie die vollständige aktuelle externe Sicherung meines persönlichen TEST-Datenbestands.

- Komplettpaket mit b006 bis b009 und Prüfbelegen, SHA-256 `84d490ef4a22f618fda6915eb63b487c6100580d7169808708ba683e2228fddc`.
- Integration auf `develop/0.4.4` mit `65f729583b7400202785ffe82be8d00b78c107e1`, Tree `30004c8055f14a21ae6fc51efd10649c0e4d401f`. Alle 111 Dateien entsprechen dem gesicherten Kandidaten. Der nachfolgende Abschlussvermerk ändert nur die Entwicklungsdokumentation.
- [TEST](https://nutritrack-testing.github.io/nutritrack/) auf `0ee56565abc3dd7ca343042b43caed716aa644c5`, Tree `695076d168a5da6f3e15dff66ee2ec7cb7165d61`. Einziger Vorgänger ist der unten aufgeführte b006-Snapshot. [Deployment und Prüfung](TESTPLAN.md#nt044-b009-test) abgeschlossen, öffentlicher Direktabruf aus der Prüfumgebung gesperrt.
- PROD und main bleiben auf den unten dokumentierten Referenzen. Keine Änderungen persönlicher Daten durch die Bereitstellungsprüfung.

Als Nächstes steht die praktische TEST-Abnahme aus. Vor PROD sind ein gesonderter Auftrag mit ausdrücklicher Freigabe und eine bestätigte aktuelle externe PROD-Sicherung erforderlich. Native Wiederherstellung und F-008 unter tatsächlicher Speicherlast bleiben offen.

### Stand vor der Integration am 21.12.2026

[Genehmigter Gesamtauftrag](docs/0.4.4/B007-B009.md) mit internen Ständen b007 und b008. Der integrierte Kandidat ist [technisch geprüft](TESTPLAN.md#nt044-b009). Keine fachliche Anwenderabnahme. Die vier lokalen Abschlussvermerke zu b006 aus Projektstatus, Roadmap, Changelog und Testplan sind übernommen.

| Bezug vor Integration | Verifizierter Stand |
| --- | --- |
| develop/0.4.4 | b006, `c3f6b40f1116a6e1d7cafdf26b61764944e5008e` |
| TEST | b006, `32e340694ecf2b81486279f559c042a296e3c506` |
| PROD über prod-pages | b006, `8e41106d7a1454581793877b6d97fa7a36fcc835` |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5` |

Git-Integration auf develop/0.4.4 und einmalige TEST-Veröffentlichung des b009-Kandidaten nach bestätigter externer Projektsicherung und aktueller externer TEST-Datensicherung genehmigt. Die Bestätigungen folgten nach der lokalen Prüfung und vor der Integration. Die bisherige AP05-Anonymisierung gilt ausschließlich im separaten TEST-Snapshot. PROD bleibt bei b006. Für eine spätere PROD-Veröffentlichung sind die praktische TEST-Abnahme, eine gesonderte Freigabe und eine aktuelle externe PROD-Sicherung erforderlich.

Die nachfolgenden Abschnitte dokumentieren jeweils den damaligen Stand einschließlich der zu diesem Zeitpunkt offenen Punkte.

## 0.4.4-b006 · PROD veröffentlicht

Der Auftraggeber genehmigte die Produktivveröffentlichung über prod-pages einschließlich der kontrollierten Migration auf IndexedDB 5, bestätigte aktuelle externe PROD- und TEST-Datensicherungen und verlagerte die offenen praktischen Prüfungen der KI-Mahlzeitenschätzung und der Referenzkarte in den Produktivbetrieb. Die externe Sicherung des b006-Komplettpakets war zuvor bestätigt.

| Referenz | Geprüfter Stand |
| --- | --- |
| Freigegebene Implementierung | `a2432e2e73e3461f3ff7e316f3baf6498edd5d76` |
| Aktives PROD | `8e41106d7a1454581793877b6d97fa7a36fcc835`, Tree `81ba59ee98671929b3e70c0914f968a35b92471f`, 63 Dateien |
| Vorheriges PROD | 0.4.3-b012, `dfd6f044784057fc8362065cb8a6305448344573` |
| GitHub Pages | [Workflow 50675256025](https://github.com/mabsam51/nutritrack/actions/runs/50675256025), Build 1486383986, Deployment 8710829728 erfolgreich |
| TEST | 0.4.4-b006, `32e340694ecf2b81486279f559c042a296e3c506`, Deployment 8710069645 |
| DEV | `c3f6b40f1116a6e1d7cafdf26b61764944e5008e`. PROD-Abschlussvermerk lokal gesichert. |

Die 62 Laufzeit- und Lizenzdateien stimmen bytegenau mit dem geprüften Arbeitsstand und TEST überein. Hinzu kommt die leere .nojekyll. Anwendungsressourcen und Datenschutz geprüft. Der Publikationscommit hat ausschließlich den vorigen prod-pages-Stand als Elterncommit. Die [Bereitstellungsprüfung](TESTPLAN.md#nt044-b006-prod) hält den Proxy-Fehler sowie den erfolgreichen Offline- und DB5-Nachweis unter nachgebildeter PROD-Origin fest.

Die praktische native Prüfung steht gemäß Freigabe aus. Nach erfolgreicher Migration kann b012 dieselbe Datenbank nicht öffnen. Den bisherigen externen DB4-Sicherungsstand erhalten und keine Websitedaten löschen.

## 0.4.4-b006 · TEST veröffentlicht

Der Auftraggeber bestätigte vor der Integration die externe Sicherung der b006-Dateien und die Erstellung einer aktuellen TEST-Datensicherung.

| Referenz | Geprüfter Stand |
| --- | --- |
| Freigegebenes Komplettpaket | SHA-256 `3534eb48556ee8ea2585c4cd24ff0bc08b06d31bfc4c27c0f63bf7cf077990bc` |
| Implementierung | `a2432e2e73e3461f3ff7e316f3baf6498edd5d76` auf develop/0.4.4, Tree `ddeb3c09c18328690340a75758976eabbe33773c`, 107 Dateien |
| TEST | `32e340694ecf2b81486279f559c042a296e3c506`, Tree `e777ad109150d6ce6fd8efd74be92b393dae8830`, 107 Dateien, einziger Elterncommit `bc44c6c842b5d767495e8294ff1427abc3aabc91` |
| GitHub Pages | [Workflow 50669209622](https://github.com/nutritrack-testing/nutritrack/actions/runs/50669209622), Build 1486248690, Deployment 8710069645 erfolgreich |
| PROD | 0.4.3-b012, prod-pages `dfd6f044784057fc8362065cb8a6305448344573` |

TEST enthält die bisherige AP05-Anonymisierung. Die übrigen 106 Dateien stimmen bytegenau mit dem Implementierungscommit überein. Das Original bleibt in der Quelle erhalten. Der Abschlussvermerk liegt ausschließlich im Entwicklungsbranch.

[Geprüfte Bereitstellung](TESTPLAN.md#nt044-b006-test). Die praktische iPhone-Prüfung, externe KI-Erprobung und separate PROD-Freigabe stehen aus. Nach erfolgreicher Migration auf DB5 ist b005 auf derselben Origin kein Rückfallweg.

## 0.4.4-b006 · Lokal geprüft

Der Auftraggeber bestätigte die externe Ablage der drei Nachweisdateien zum DB4-Altclientbefund und genehmigte G4-01 bis G4-08, die kontrollierte Migration auf DB5 und die Umsetzung nach bestandenem isoliertem Nachweis. Die Bedingungen für Git-Integration und aktualisierte TEST-Bereitstellung sind die bestätigte externe Projektsicherung dieses Builds sowie eine aktuelle bestätigte externe Sicherung des persönlichen TEST-Datenbestands.

[Verbindlicher Umfang](PFLICHTENHEFT.md#nt044-b006) und [technische Ergebnisse](TESTPLAN.md#nt044-b006). Letzter DEV-Ausgangspunkt war 309fdf15ff4483fa795f66dc6a4b5acffe7847d1. TEST ist 0.4.4-b005 mit bc44c6c842b5d767495e8294ff1427abc3aabc91. Für PROD gilt 0.4.3-b012 mit prod-pages dfd6f044784057fc8362065cb8a6305448344573.

## 0.4.4-b005 · TEST veröffentlicht

Der Auftraggeber bestätigte vor der Integration die dauerhafte externe Ablage des b005-Komplettpakets einschließlich SHA-256-Datei und die vollständige aktuelle externe Sicherung seines persönlichen TEST-Datenbestands.

| Referenz | Geprüfter Stand |
| --- | --- |
| Freigegebenes Komplettpaket | SHA-256 `412dff16ed502238b8af49ac2592b51f889a3043a541e670f52c934f35f77b30` |
| Implementierung | `94236953c6f64a4f66c79186b235b0edd22b71d9` auf develop/0.4.4, Tree `d51a42888cf118563762354447650f9ac67a3ebb`, 104 Dateien |
| TEST | `bc44c6c842b5d767495e8294ff1427abc3aabc91`, Tree `04c16a46659cc1c0d61cdbfb2d9641572acc1237`, 104 Dateien, einziger Elterncommit `4bb6fe569240eeb6c64ece500ef0717219f396b0` |
| GitHub Pages | [Workflow 50640866003](https://github.com/nutritrack-testing/nutritrack/actions/runs/50640866003), Build 1485592653, Deployment 8706458132 erfolgreich |
| PROD | 0.4.3-b012, prod-pages `dfd6f044784057fc8362065cb8a6305448344573` |

TEST enthält die bisherige AP05-Anonymisierung. Die übrigen 103 Dateien stimmen bytegenau mit dem Implementierungscommit überein. Das Original bleibt in der Quelle erhalten. Der Eintrag nach der Veröffentlichung ist ein eigener Dokumentationsstand auf dem Entwicklungsbranch.

[Geprüfte Bereitstellung](TESTPLAN.md#nt044-b005-test). Die praktische iPhone-Prüfung der PDF-Berichte und die separate PROD-Freigabe stehen aus.

## 0.4.4-b005 · PDF-Berichte

Der Auftraggeber meldete eine grundsätzlich erfolgreiche praktische b004-Prüfung und genehmigte B005-01 bis B005-05 für kompaktere PDF-Berichte. [Verbindlicher Umfang](PFLICHTENHEFT.md) und [gezielte Prüfung](TESTPLAN.md#nt044-b005). Git und TEST folgen nach bestätigter externer Projektsicherung und bestätigtem aktuellem externem TEST-Datenbackup. PROD bleibt auf 0.4.3-b012.

## Historischer Stand · 0.4.4-b004 · TEST veröffentlicht am 20.12.2026

Der Auftraggeber bestätigte vor der Git-Integration und TEST-Veröffentlichung die dauerhafte externe Ablage des vollständigen b004-Komplettpakets einschließlich SHA-256-Datei sowie die vollständige aktuelle externe Sicherung seiner persönlichen TEST-Daten. Die Genehmigung aus dem [Gesamtauftrag](docs/0.4.4/Gesamtauftrag.md) umfasst den integrierten Kandidaten. Keine Zwischenbuilds veröffentlicht.

| Referenz | Geprüfter Stand |
| --- | --- |
| Extern gesichertes Komplettpaket | SHA-256 `76bdf423972dba7a42e5952bb05b1ea96a7211ac95e738bf6272e79df9d59c92` |
| Implementierung auf develop/0.4.4 | `eb574dbb4b59f4e73491e1fbe7cd6e13a31ef98c`, Tree `542ca45f02943010609ed9d4815a285293f9ef66` |
| Geprüfter Entwicklungsstand vor dem Dokumentationsnachtrag | 104 Dateien, Gesamtfingerabdruck `c1cdfa13ffae5731b4960a21ba56c3d9f80a704fb0a27ac6af59853e88f16209` |
| TEST main | `4bb6fe569240eeb6c64ece500ef0717219f396b0`, Tree `27c2938299e3e766d3603edee580474e6b8a103a` |
| TEST einziger Elterncommit | `f2a469302a54562545bf12f4fc437a6e7e8abf4b` (0.4.3-b010) |
| TEST-Dateibaum | 104 Dateien, Gesamtfingerabdruck `750f4f5fc26db1ea331dec6c4e18dd5038ced4278030f87650e0adc34a20a20f` |
| [GitHub Pages](https://nutritrack-testing.github.io/nutritrack/) | [Workflow 50636980388](https://github.com/nutritrack-testing/nutritrack/actions/runs/50636980388), Build 1485497626, Deployment 8705956722 erfolgreich für genau den TEST-Commit |
| PROD unverändert | 0.4.3-b012, prod-pages `dfd6f044784057fc8362065cb8a6305448344573`. main `d18c23ba59e960c4d6af874d52814f29839891c5` |

GitHub bestätigt beide Dateibäume. Alle 103 übrigen Dateien einschließlich Handbuch sind identisch. Nur in AP05 Zeile 4 steht in TEST die bisherige anonymisierte Rollenangabe. Das genehmigte Original bleibt in der Quelle unverändert. Neutrale Snapshot-Identität, ausschließlich TEST-Abstammung, keine privaten Sicherungen oder Prüfpakete im Snapshot. Der nachträgliche Abschlussvermerk verbleibt im Entwicklungsbranch.

[Technische Nachweise](TESTPLAN.md#nt044-test) und [Fachkonzeption](docs/0.4.4/Fachkonzeption.md). Der direkte öffentliche HTTPS-Abruf war aus der Prüfumgebung gesperrt. Die praktische Gesamtabnahme in TEST steht aus. Native Wiederherstellung und F-008 unter echter Speicherlast bleiben offen. Erst nach Rückmeldung und eigenständiger PROD-Freigabe darf eine Produktivveröffentlichung erfolgen.


## Historischer Prüfstand · 0.4.4-b004 vor Git und TEST

Der [verbindliche Gesamtauftrag](docs/0.4.4/Gesamtauftrag.md) genehmigt AP-06 bis AP-09, die Git-Integration auf `develop/0.4.4` und die einmalige bedingte Veröffentlichung in TEST. Der Auftraggeber bestätigte die erfolgreiche praktische Abnahme des produktiven b012. Der folgende frühere Bericht beschreibt den Stand zum damaligen Veröffentlichungszeitpunkt.

- Basis `develop/0.4.3` auf `59136e8944f417a6d89ea8e62b866aceba9fa87b`, Tree `7c73c730120d49fa608d45c471c54b2cd7c53331`. Arbeitskopie auf neuem lokalem `develop/0.4.4`. Bisherige Freigaben, Archivstände und Originalkonzeptionen erhalten.
- [Nachweismatrix](docs/0.4.4/Fachkonzeption.md) und [Prüfbericht](TESTPLAN.md#nt044). b001, b002 und b003 intern gesichert. b004 integriert und technisch gezielt geprüft. Kein Versionswechsel der Datenbank oder der Sicherung.
- Vor Git und TEST externe Ablage des vollständigen Projektpakets und aktuelle externe TEST-Datensicherung bestätigen. Noch kein öffentlicher b004-Nachweis. Erst danach Git, einmaliger TEST-Snapshot mit bekannter AP05-Anonymisierung und Bereitstellungsprüfung.
- TEST bisher 0.4.3-b010 auf `f2a469302a54562545bf12f4fc437a6e7e8abf4b`. PROD bleibt 0.4.3-b012 auf `prod-pages` bei `dfd6f044784057fc8362065cb8a6305448344573`. Keine Änderung an main.
- Die praktische TEST-Abnahme steht aus. Native Wiederherstellung und F-008 bleiben offen. Eine PROD-Veröffentlichung braucht einen eigenen Auftrag. Für jede weitere Funktionsänderung gelten die Handbuch- und Prüfpflichten aus AGENTS.md.


## Historischer Stand · 0.4.3-b012 · in PROD veröffentlicht

> Ich bestätige die dauerhafte externe Sicherung des b012-Komplettpakets einschließlich SHA-256-Datei sowie die vollständige externe Sicherung meines aktuellen b011-PROD-Datenbestands.
>
> Ich nehme NutriTrack 0.4.3-b012 im nachgewiesenen technischen Prüfumfang ab und genehmige die Git-Integration auf develop/0.4.3 sowie die unmittelbare PROD-Veröffentlichung über prod-pages einschließlich abschließender Bereitstellungsprüfung und Dokumentation.
>
> TEST bleibt unverändert. Keine zusätzlichen Programmänderungen oder Wiederholungsprüfungen.

Die Abnahme gilt für die [gezielten Nachweise](TESTPLAN.md#b012) aus dem Entwicklungsauftrag B012-01 und B012-02. Archiv-SHA-256 des extern gesicherten b012-Komplettpakets `9e2b4373499b5a5392f4e9373072b3f8285c99fbf1d3ecb3de878b42668d685f`. Gesamtfingerabdruck der 98 abgenommenen Dateien `e5abc2d4909cb941d6f87a1f3eac51f326948abbdd5a40defa83431aafd9eefd`.

| Referenz | Ergebnis |
| --- | --- |
| Abgenommener Entwicklungsstand | `41a5fba766aedc770c603d23cf5df3153f5fa034`, Tree `7963ea0595dd078b6ae58871b4c42457235335ad` |
| Aktives PROD | `prod-pages` auf `dfd6f044784057fc8362065cb8a6305448344573`, Tree `286cb60d9cf22f759614794a30e67079b11a1ff7` |
| Vorheriger PROD-Stand und Elterncommit | `579946df1a2c83cbbbed7dd9a88f6154bc0ebd81` |
| GitHub Pages | [Workflow 50622514233](https://github.com/mabsam51/nutritrack/actions/runs/50622514233), Build 1485142807 und Deployment 8704116844 erfolgreich |
| Adresse | https://mabsam51.github.io/nutritrack/ |
| TEST | b010, `f2a469302a54562545bf12f4fc437a6e7e8abf4b`, Deployment 8699560632, unverändert |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5`, unverändert |

Alle 56 Dateien des veröffentlichten Git-Trees stimmen nach Pfad, Modus und Blob-ID mit dem geprüften Kandidaten überein. 55 Dateien sind bytegleich mit den b012-Laufzeitquellen, dazu kommt die leere `.nojekyll`. Gesamtfingerabdruck `c462dca93ea4c20663d6a3ee6b5711b422ead2df73722dd8bc58aca7e5d618cd`. Die per GitHub-API gelesene Builddatei weist b012 aus und stimmt byteweise überein. Datenschutzprüfung ohne Befund. Veröffentlichung mit neutraler Identität und der bestehenden Pages-Quelle.

GitHub bestätigt das erfolgreiche Deployment. Der öffentliche HTTPS-Abruf und der Artefakt-Download waren in Codex mit HTTP 403 gesperrt. Für Offline-Start und Cache gilt der bereits bestandene Nachweis unter simulierter PROD-Origin mit 54 von 54 Ressourcen. Native iPhone-Prüfungen bleiben offen. Die externe Ablage des ergänzenden Abschlussarchivs steht noch zur Bestätigung aus. Die bestätigte externe Sicherung des abgenommenen b012-Pakets bleibt bestehen.


## Historischer Prüfstand · 0.4.3-b012 vor PROD

Der Auftraggeber genehmigte die vollständige Umsetzung von B012-01 und B012-02 gemäß Entwicklungsauftrag und die Vorbereitung einer direkten PROD-Veröffentlichung nach erfolgreicher technischer Prüfung. Der PDF-Auftrag liegt im Prüfarchiv. [Anforderungen](PFLICHTENHEFT.md#b012) · [Prüfbilanz](TESTPLAN.md#b012).

| Umgebung | Stand |
| --- | --- |
| Lokaler Kandidat | 0.4.3-b012 in einer getrennten Arbeitskopie |
| develop/0.4.3 | `fe6f08ed264fd44c55f46f89ae592de0112e0315` |
| PROD auf prod-pages | 0.4.3-b011, `579946df1a2c83cbbbed7dd9a88f6154bc0ebd81`, Deployment 8701752392 |
| TEST | 0.4.3-b010, `f2a469302a54562545bf12f4fc437a6e7e8abf4b`, Deployment 8699560632 |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5` |

Der vorbereitete Pages-Baum umfasst dieselben 56 Pfade wie b011. 55 Dateien sind bytegleich mit den b012-Laufzeitquellen, dazu kommt die leere `.nojekyll`. Gesamtfingerabdruck `c462dca93ea4c20663d6a3ee6b5711b422ead2df73722dd8bc58aca7e5d618cd`. Die Datenschutzprüfung blieb ohne Befund. Native iPhone-Prüfung und öffentliche Bereitstellung von b012 stehen aus.

Nach der risikoorientierten Freigaberegel wird die direkte PROD-Veröffentlichung empfohlen. Vor dem Push sind die externe Ablage des b012-Archivs, eine aktuelle externe Vollsicherung der persönlichen b011-PROD-Daten und die konkrete Git- und PROD-Freigabe zu bestätigen.

## Historische PROD-Referenz · 0.4.3-b011

> Die technische Abnahme, die externe Sicherungsbestätigung sowie die Git- und PROD-Freigabe liegen vor.
>
> Integriere den abgenommenen b011-Stand auf develop/0.4.3 und veröffentliche ihn unmittelbar über prod-pages.
>
> Verifiziere das erfolgreiche Deployment, die Buildkennung, die Integrität der Anwendungsressourcen und den unveränderten TEST-Stand.
>
> Dokumentiere die Freigabe und Veröffentlichung verbindlich gemäß PS-01 bis PS-15.
>
> Keine erneute TEST-Bereitstellung, keine Wiederholung bereits bestandener Prüfungen, keine weiteren Programmänderungen oder Umstrukturierungen.

Die Freigabe bezieht sich auf den im vorherigen Bericht genannten Stand und die dort genannten externen Sicherungen. Die technische Abnahme stützt sich auf die sieben gezielten Prüfgruppen im [Testplan](TESTPLAN.md#b011). Archiv-SHA-256 des freigegebenen Komplettpakets `c8272a6950ce32f238c94e2e2af1d114071a11b0cd6cbce7d942cf3e9d3d4ad2`. Gesamtfingerabdruck der 98 abgenommenen Dateien `6cb8cc9cc37b3943a9759303e4083cbf96bb9b5529cbbba241d4df1f3317ced4`.

| Referenz | Beleg |
| --- | --- |
| Abgenommener Entwicklungsstand | `0fd987c72d96c43e0eccb3c89dd33beb2a9ca06f`, Tree `3a5a645f11f0a2e0046b4a6846262378eb4231e3` |
| Aktives PROD | `prod-pages` auf `579946df1a2c83cbbbed7dd9a88f6154bc0ebd81`, Tree `ba936f9864990695e0552ab72e19d4f1d8e05c7c`, 56 Dateien |
| Vorheriger PROD-Stand | `647bacfb5f38178b901f2ed6ddff840fbaba9be0`, einziger Elterncommit des neuen Snapshots |
| GitHub Pages | [Workflow 50603571237](https://github.com/mabsam51/nutritrack/actions/runs/50603571237) erfolgreich, Build 1484690649 und Deployment 8701752392 erfolgreich für denselben Commit |
| Adresse | https://mabsam51.github.io/nutritrack/ |
| TEST | `f2a469302a54562545bf12f4fc437a6e7e8abf4b`, Deployment 8699560632, unverändert |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5`, unverändert |

Der veröffentlichte Baum enthält 55 bytegleiche Quellen aus dem abgenommenen Stand und die leere `.nojekyll`. Alle 56 Modi und Blob-IDs stimmen mit der GitHub-Tree-API überein. Die über die API abgerufene Builddatei stimmt byteweise überein und weist `0.4.3-b011` aus. Gesamtfingerabdruck des Pages-Baums `220024cb3ede7a580d676967c1582985a1a30c5ebbbc9713751931a10e47eebf`. Die Datenschutzprüfung des öffentlichen Baums blieb ohne Befund. Veröffentlichung mit neutraler Identität und unveränderter Pages-Quelle.

GitHub bestätigt das erfolgreiche Deployment. Der direkte HTTPS-Abruf und der Artefakt-Download waren aus Codex gesperrt. Die bereits geprüfte simulierte PROD-Origin bleibt ein eigener Nachweis. Native iPhone- und Safari-Prüfungen, native Wiederherstellung und F-008 unter Speicherlast bleiben offen.

Die verbindliche Freigabe- und Bereitstellungsdokumentation wird separat auf `develop/0.4.3` geführt. Die Bestätigung der dauerhaften externen Ablage des ergänzenden Abschlussarchivs steht aus. Die bereits bestätigte Sicherung des abgenommenen Pakets bleibt erhalten.


## Historischer Prüfstand · 0.4.3-b011 vor PROD

20.12.2026 · Genehmigung des Auftraggebers zum gebündelten Entwicklungsauftrag

> Ich genehmige die vollständige Umsetzung von B011-01 bis B011-06 gemäß beigefügtem Entwicklungsauftrag sowie die Anwendung des neuen risikoorientierten Freigabeverfahrens.
>
> Bearbeite alle sechs Punkte in einem Zug. Konzentriere die technischen Prüfungen auf die tatsächlich geänderten Funktionen und die Datenintegrität.
>
> Bereite bei erfolgreichen Prüfergebnissen die direkte PROD-Veröffentlichung über prod-pages vor, ohne erneute öffentliche TEST-Bereitstellung.
>
> Keine unnötigen Wiederholungsprüfungen, keine zusätzlichen Optimierungen und keine Umstrukturierungen. Informiere mich unmittelbar bei einem tatsächlichen sicherheitskritischen Hindernis.

Alle sechs Punkte sind in der getrennten Arbeitskopie umgesetzt. Die [sieben gezielten Prüfgruppen](TESTPLAN.md#b011) bestanden in Chromium mit synthetischen Daten. Die historischen Anforderungen und Entscheidungen bleiben erhalten. Die bereits technisch geprüften Pfade für DB4, Sicherungsformat 1 und die beiden 512-MiB-Grenzen wurden nicht geändert. Neue optionale Angaben in den Datensätzen erfordern einen kompatiblen Leser. Eine b010-ZIP ließ sich in b011 wiederherstellen. Der b010-Prüfer lehnte die neue b011-Beispielsicherung ab. Rückfall durch einfaches Zurückschalten auf b010 nach neuen Schreibvorgängen vermeiden.

| Bereich | Geprüfte Referenz |
| --- | --- |
| Quelle | `develop/0.4.3` auf `2a784e49d300f9d8bdbcaf19492ec2072e14e58e`, Tree `8ed543f5fa945ad56a77f493527b979a8e2cacf7` |
| Aktuelles PROD | b010, `prod-pages` auf `647bacfb5f38178b901f2ed6ddff840fbaba9be0`, Workflow 50593105424, Deployment 8700430763 |
| TEST | b010 auf `f2a469302a54562545bf12f4fc437a6e7e8abf4b`, unverändert |
| main | `d18c23ba59e960c4d6af874d52814f29839891c5`, unverändert |
| Lokaler PROD-Kandidat | 56 Dateien einschließlich Lizenz und leerer .nojekyll, 55 Quelldateien bytegleich zur Arbeitskopie, keine internen Projektdokumente. Nur lokal unter simulierter PROD-Origin geprüft. |

**Nächste Entscheidung.** Nach der [risikoorientierten Regel](AGENTS.md#risikoorientierte-freigabe-ab-b011) wird die direkte Veröffentlichung ohne erneute öffentliche TEST-Stufe empfohlen. Zuvor sind die externe Ablage des neuen Komplettpakets samt SHA-256, eine aktuelle externe Vollsicherung der persönlichen b010-PROD-Daten sowie Abnahme, Git-Integration und direkte PROD-Freigabe zu bestätigen. Weder der b010-Sicherungsnachweis vor dessen Veröffentlichung noch frühere Freigaben decken diese Schritte ab. Keine b011-Git-Integration, Veröffentlichung oder praktische Abnahme. Native Wiederherstellung und F-008 bleiben offen.

### Rückblick auf b010 · Freigabe und Umstellung

> Ich bestätige die vollständige externe Sicherung meines aktuellen PROD-Datenbestands, nehme NutriTrack 0.4.3-b010 im nachgewiesenen technischen und praktischen Prüfumfang ab und genehmige die PROD-Veröffentlichung einschließlich Datenbankmigration und abschließender Datenschutzprüfung. Die verbleibenden Prüfeinschränkungen nehme ich zur Kenntnis. TEST bleibt unverändert.

Der Auftraggeber meldete die gezielten b010-iPhone-Prüfungen als bestanden. Für den separat genehmigten reinen Anwendungsbaum wurde die Quelle auf `prod-pages` im Stammverzeichnis umgestellt. Die frühere Pages-Bestätigung für b010 belegt erfolgreichen Build 1484437522 und das oben genannte Deployment auf https://mabsam51.github.io/nutritrack/. Die damalige Proxy-Sperre verhinderte einen direkten öffentlichen HTTPS-Test aus Codex. Die lokale Simulation ist separat ausgewiesen.

## Historischer Stand · 0.4.3-b010 · technisch abgenommen

> Ich nehme NutriTrack 0.4.3-b010 im nachgewiesenen technischen Prüfumfang vollständig ab.
>
> Ich bestätige die dauerhafte externe Sicherung des b010-Komplettpakets einschließlich der SHA-256-Prüfsummendatei sowie meines aktuellen TEST-Datenbestands.
>
> Ich genehmige die Abschlussdokumentation, Commit und Push ausschließlich auf develop/0.4.3 sowie nach erfolgreicher Integrationsprüfung die anschließende TEST-Bereitstellung mit erneuter Datenschutzprüfung und bisheriger AP05-Anonymisierung.
>
> PROD bleibt unverändert.

Der abgenommene Implementierungsstand liegt in Commit `3040b5c48c5dc461a658a9c6bfbc4d398ef352f2` mit Git-Tree `10852dfb25243b661f55a7e0d4f05e3951165380` vor. Die 98 Dateien stimmen bytegleich mit dem extern gesicherten Stand überein. Das b010-Komplettpaket hat SHA-256 `50e19f0b3b196bca16583c6924bc19c48907cf33088f6b2c69bfd290b954c921`. Dieser Dokumentationscommit enthält die Freigabe. Die tatsächliche TEST-Veröffentlichung wird separat protokolliert. Die native iPhone-Prüfung von b010, die native Wiederherstellung und F-008 bleiben offen.

## Historischer Stand · lokale Korrektur b010

Der Auftraggeber genehmigte am 20.12.2026 mit „Dann weiter…“ die lokale Korrektur und Prüfung der nachfolgenden Bildanzeige. Die Freigabe erfasst den lokalen Arbeitsstand. Git, TEST und PROD bleiben auf den unten belegten Referenzen.

**AP01-13/15/16 und G1-E10.** Fehlt im Produkt-Tagebucheintrag das Feld `productImageId`, versucht die Ansicht anhand der gespeicherten `foodId` das aktuelle Produktbild zu laden. Ein dem Lebensmittel zugehöriges und darstellbares Produktbild erscheint ausdrücklich als „Aktuelle Produktvorschau“. Vorhandene historische Bezüge und ausdrücklich gespeichertes `null` behalten ihren Vorrang. Ohne gültiges Bild bleibt der Platzhalter, für Gerichte gilt weiterhin die gespeicherte Gerichtsfotoreferenz. Der Rückgriff schreibt weder eine Referenz noch eine Bildkopie. Tagesbilanzen, Datenbankversion 4 und Backupformat 1 bleiben unverändert.

**Nachtrag zum iPhone-TEST b009.** Der Auftraggeber stellte klar:

> Es war ein Fehler meinerseits. Ich war offline und der Fehler war kein Fehler im Backup sondern wegen des fehlenden Zugangs zur Cloud. Jetzt ist der Fehler weg

Laut geprüftem Nachtrag bestanden die vorliegende b009-ZIP und die drei ergänzenden ZIPs CRC und den unveränderten b009-Validator. Die neun positiven Anwenderstichproben bleiben gültig. Die Sicherungen 23:20:25 und 23:22:54 enthalten jeweils ein Gefäß, ein Rezept, eine Rezeptversion und eine Gerichtsbuchung. Die Sicherungen 22:28:59 und 23:26:18 enthalten identische Nutzdaten ohne diese neuen Datensätze. Eine bewusst vorgenommene Wiederherstellung ist weiterhin unbestätigt. Kein Backupdefekt nachgewiesen. Die tatsächliche native Wiederherstellung und F-008 bleiben offen. Der frühere Befund bleibt als historische Quelle bestehen. Für b010 wurden ausschließlich synthetische Testdaten verwendet.

| Bereich | Referenz |
| --- | --- |
| Freigegebener Ausgangsstand | develop/0.4.3 auf 75b58c3550d48555b8f1a59a12e16ae5121149cf |
| TEST | 0.4.3-b009, 0fe21a3c3899d24d962e19caddc74c838040b96c, Deployment 8693808453 |
| PROD | 0.4.2-b006, d18c23ba59e960c4d6af874d52814f29839891c5 |

[Gezielte lokale Prüfungen](TESTPLAN.md#bildvorschau-b010). Nach externer Sicherung des b010-Endstands folgt die technische Bewertung durch die Projektleitung. Eine spätere Git-Integration und Bereitstellung erfordern eigene Genehmigungen.

## Historischer Abnahmestand · 0.4.3-b009 · technisch abgenommen

Der Auftraggeber bestätigte die dauerhafte externe Ablage des b009-Komplettpakets einschließlich Prüfnachweisen und SHA-256-Prüfsummen. Er nahm b009 im nachgewiesenen technischen Prüfumfang vollständig ab, bestätigte G1, G2 und G3 und genehmigte die Abschlussdokumentation sowie die Git-Integration ausschließlich auf `develop/0.4.3`.

> Ich bestätige die dauerhafte externe Sicherung von NutriTrack 0.4.3-b009 einschließlich sämtlicher Prüfnachweise und SHA-256-Prüfsummen.
>
> Ich nehme NutriTrack 0.4.3-b009 im nachgewiesenen technischen Prüfumfang vollständig ab und bestätige die erfolgreiche Umsetzung der Grundsatzentscheidungen G1, G2 und G3.
>
> Ich genehmige die verbindliche Abschlussdokumentation sowie die Git-Integration einschließlich Commit und Push ausschließlich auf develop/0.4.3.
>
> TEST und PROD bleiben unverändert.

Der abgenommene Implementierungsstand ist Commit `bb44a0ac7cea94cdc6ab59fdb6539a7e9bec8b66` mit Git-Tree `fbe1ef9ba016d356caaff623b37ac323a97fdbe5`. Alle 98 Dateien sind bytegleich mit dem gesicherten Stand. Gesamtfingerabdruck `36941560d272237c3223539c77b40925e61bebe3634b7fc949f5f04af76acf9f`. Das extern gesicherte Komplettpaket hat SHA-256 `42bf85e25f300663390e8c9d2f57b0231a2d7b789e82b81a2c2309ff48b3dcfd`. Die Abschlussdokumentation wird getrennt vom exakten Implementierungsstand geführt. [Prüfbilanz V4-01 bis V4-08](TESTPLAN.md#g3) · [G3-Festlegungen](PFLICHTENHEFT.md#g3)

| Umgebung | Build | Referenz |
| --- | --- | --- |
| Entwicklung | 0.4.3-b009 | `develop/0.4.3`, Implementierungscommit oben |
| TEST | 0.4.3-b001 | `6e85c0c0ab86e01acf3bcf2700b9b569ab58953d` |
| PROD | 0.4.2-b006 | `d18c23ba59e960c4d6af874d52814f29839891c5` |

Die technische Abnahme gilt für die nachgewiesenen Chromium-Prüfungen mit synthetischen Daten. Safari, installierte iPhone-PWA und F-008 unter realer Speicherlast bleiben offen. TEST-Bereitstellung und PROD-Veröffentlichung erfordern eigene Freigaben. Vor einer tatsächlichen TEST-Migration den vollständigen externen TEST-Datenstand gesondert bestätigen. DB3-Sicherungen aus neueren Fachständen ausschließlich mit einem kompatiblen neuen Build verarbeiten. Bei einer Integritätssperre Daten und Sicherungen unverändert lassen.

## Historischer Stand · G3-Nachweis und lokale Übernahme als b009

Der Auftraggeber bestätigte die externe Sicherung von b008 und genehmigte die [acht G3-Festlegungen](PFLICHTENHEFT.md#g3) der Vorlage vom 19.12.2026. Die unveränderte Vorlage und die nachfolgende Freigabe liegen im Nachweisarchiv. SHA-256 der Vorlage `5190fa76dc75e2f62a915ad5282e9deb51852150e5c944edad8b0d9b336f2e3e`. Wortlaut der Freigabe

> Ich bestätige die dauerhafte externe Sicherung von NutriTrack 0.4.3-b008 einschließlich sämtlicher Prüfnachweise und SHA-256-Prüfsummen.
>
> Ich genehmige die technische Grundsatzentscheidung G3 einschließlich aller acht Festlegungen G3-01 bis G3-08 sowie den isolierten technischen Nachweis V4-01 bis V4-08.
>
> Bei vollständig erfolgreichem Machbarkeitsnachweis genehmige ich unmittelbar die anschließende lokale Umsetzung als NutriTrack 0.4.3-b009 einschließlich der erforderlichen gezielten Abschlussprüfungen und vollständigen Sicherungsmaßnahmen.
>
> Keine Änderung des Backupformats, keine Erweiterung der Object Stores, keine automatische Datenlöschung oder Reparatur.
>
> Git, TEST und PROD bleiben unverändert.

1. Ausgangsstand b008 gesichert und verifiziert, 97 Dateien, Gesamtfingerabdruck `ae9af10901e8b0b4291bd972ed32142db5653cf2bc20cef21f3557db54deab5c`. Das bisherige Komplettpaket und die Nachweise bleiben erhalten.
2. Isolierter Versuch 0.4.3-v4-probe mit synthetischen Daten. Alle acht technischen [Nachweisgruppen](TESTPLAN.md#g3) bestanden. Versuch und Nachweise vor Übernahme getrennt archiviert und durch Entpacken geprüft.
3. Damit war die Bedingung für die lokale Übernahme erfüllt. b009 liegt separat in `/workspace/v4/b009` mit 98 Dateien vor. PL-B007-01 ist für migrierte Bestände und unveränderte neue DB4-ZIPs technisch behoben. Die Nachweise für PL-B007-02 und -03 bleiben gültig. Keine Reparatur beschädigter Bestände. Ältere DB3-ZIPs aus neueren Fachständen niemals mit b001 einspielen. Bei Diagnose Daten und Sicherungen unverändert lassen, Altclient nicht weiterverwenden und gesonderte Entscheidung einholen.
4. Git-Referenzen unverändert. develop/0.4.3 `e88bf11be8cd36449cefdf7334cbfeb60682a18d`, TEST 0.4.3-b001 `6e85c0c0ab86e01acf3bcf2700b9b569ab58953d`, PROD 0.4.2-b006 `d18c23ba59e960c4d6af874d52814f29839891c5`. Keine Git-Integration, Veröffentlichung oder Änderung an persönlichen Daten.

**Als Nächstes** das neue Komplettpaket mit SHA-256-Datei dauerhaft extern ablegen und bestätigen. Die Dateinachweise und Endfingerabdrücke stehen außerhalb des gesicherten Bestands. Danach Bewertung durch die Projektleitung. Keine Gesamtabnahme oder Folgefreigabe. Git und TEST benötigen gesonderte Genehmigungen. Vor einer tatsächlichen TEST-Migration vollständiges externes TEST-Backup bestätigen. Native Safari-/PWA-Prüfung einschließlich direktem DB2-Wechsel und F-008 bleiben offen. PROD bleibt gesperrt. Die folgenden Stände dokumentieren jeweils die damalige Entscheidungslage.

## Historischer Stand · 0.4.3-b008 lokal · Abnahme gesperrt

Der Auftraggeber bestätigte die dauerhafte externe Ablage des b007-Pakets. Die projektseitige Gesamtbewertung vom 19.12.2026 hält die technische Abnahme zurück. Das Original liegt im getrennten Nachweisarchiv zu b008 (SHA-256 `44a568439d11278911ad727367a627fe2e1bbbb25616461eda9e5f4d257c6633`). Freigabe des Auftraggebers im Wortlaut

> Ich nehme die projektseitige technische Gesamtbewertung von NutriTrack 0.4.3-b007 zur Kenntnis und genehmige die gezielte technische Abschlussprüfung der Befunde PL-B007-01 bis PL-B007-03 einschließlich gegebenenfalls unmittelbar erforderlicher, eng begrenzter Korrekturen.
>
> Bereits erfolgreich geprüfte Funktionen und Nachweise sind wiederzuverwenden. Eine vollständige Wiederholungsprüfung ist nicht erforderlich.
>
> Der bisherige b007-Stand bleibt vollständig gesichert. Ein erforderlicher Korrekturbuild ist eindeutig zu kennzeichnen und erneut vollständig zu sichern.
>
> Eine weitere Datenbankmigration, Backupformatänderung, Git-Integration, TEST-Bereitstellung oder PROD-Veröffentlichung ist hiermit nicht genehmigt.

Ausgangsbasis ist der unveränderte lokale b007-Stand mit 97 Dateien, Gesamtfingerabdruck `acaf7f4265a68b9da93d826252a7b02a2db9fa5d59d4c55ad8de574f2af2e3e3`. Korrekturkopie unter `/workspace/nt043/pl/b008`. Der [Prüfbericht](TESTPLAN.md#abschlusspruefung-b008) ergänzt die früheren Belege.

- **PL-B007-01 offen, sicherheitskritisch.** b001 kann über dieselbe DB 3 und nach Übernahme einer bildlosen neuen Sicherung die Mahlzeit eines offenen Entwurfs entfernen. Die Zuordnung fehlt danach. Abnahme und Veröffentlichung zurückhalten. Keine neue Migration oder Änderung des Schreibprotokolls durchgeführt.
- **PL-B007-02 lokal korrigiert.** Die reguläre Vollsicherung prüft das erzeugte Archiv vor der Freigabe mit dem Restore-Validator. Kein Beleg für große reale Speicherlast.
- **PL-B007-03 nachgewiesen.** Rezeptlöschung über den DEV-Dialog der Stufe 3 mit Abbruch, Konfliktsperre und Erfolg nach erneuter Sicherung.
- Unverändert gelten die unten genannten Git-, TEST- und PROD-Stände. Native Geräteprüfung und externe Bestätigung der b008-Sicherung stehen aus. Keine Abnahme, Git- oder Veröffentlichungsfreigabe. Die bisherige Datenschutz-Ausnahme gilt nur für den b001-TEST-Snapshot.

**Nächste Entscheidung der Projektleitung und des Auftraggebers.** Einen wirksamen Ausschluss von b001 auch bei erneutem Öffnen und bei unabhängigem ZIP-Import gesondert freigeben. Empfohlen wird die isolierte Prüfung von DB 4 mit wahrheitsgemäßer Quellversion und Format 1. Dabei die Verträglichkeit bestehender DB-3-Sicherungen, möglicher bereits beschädigter Referenzen und der KI-Massenverarbeitung gesondert behandeln. Ein neuer Versionswechsel schützt keine alten ZIP-Dateien rückwirkend. Bis zur Klärung b001 und neuere Fachstände nicht auf gemeinsamen Daten verwenden und keine neueren Sicherungen in b001 einspielen.

## Historischer Stand · 0.4.3-b007 lokal

Der Auftraggeber bestätigte die externe Ablage der drei b001-TEST-Nachweise und genehmigte die zusammenhängende lokale Umsetzung vom 19.12.2026. Wortlaut des Gesamtauftrags gemäß Freigabedokument:

> Alle Dateien gesichert! Jetzt trödeln wir aber nicht mehr. Jetzt wird b002 bis b007 in einem Zug fertiggestellt

Der vollständige Arbeitsauftrag vom 19.12.2026 und der frühere TEST-Nachtrag sind im getrennten Nachweisarchiv enthalten. Die Abschnitte ab „Historischer Arbeitsstand“ dokumentieren frühere Freigabestufen. T0 und T1a sind abgenommen. Die separate T0-Originalausgabe fehlt weiterhin. Keine Rekonstruktion. Die G1-Entscheidungen, G2, PS-01 bis PS-15 und MK-01 bis MK-15 gelten weiter.

| Bereich | Tatsächlicher Stand |
| --- | --- |
| Quelle | mabsam51/nutritrack, develop/0.4.3 auf `e88bf11be8cd36449cefdf7334cbfeb60682a18d`, Tree `b42a246986866f68c24db1acdc7398fc7de579d9`, 90 Dateien. Technisch abgenommener b001-Code `5afcf0fccadf0e24aa793b1fd80db62f81c9140d`. |
| TEST | b001, `6e85c0c0ab86e01acf3bcf2700b9b569ab58953d`, Tree `70c9a0a7e876c5304a7dc74640620515d31ccaf0`. Laut früherem Nachweis erfolgreicher Workflow 50505688804, Deployment 8689505938. HTTPS über Proxy 403, Browserprüfung damals unter nachgebildeter Origin. Nur AP05 Zeile 4 wurde einmalig anonymisiert. 89/90 Dateien bytegleich. Die Ausnahme gilt ausschließlich für diesen Snapshot. |
| PROD | 0.4.2-b006, main `d18c23ba59e960c4d6af874d52814f29839891c5`. |
| Entwicklung | Separate Kopie unter /workspace/nt043/work, b002–b007 umgesetzt. Die folgenden Meilensteine bezeichnen lokale Arbeitsstände. Keine Änderung der Git-Arbeitsbäume. |
| Nachweise | [Prüfprotokoll](TESTPLAN.md#integration-043-b007), [Matrix](docs/0.4.3/NACHWEISMATRIX.md). Die Nachweise betreffen synthetische Daten und Chromium. Die ursprüngliche Versionsmigration bleibt durch b001 abgedeckt. |
| Sicherung | Wiederherstellbare Meilensteine und getrennte Prüfnachweise. Die Bestätigung der dauerhaften externen Ablage des neuen Arbeitsstands und Nachweispakets steht aus. |
| Nächste Entscheidung | Technische Bewertung durch die Projektleitung, externe Sicherung bestätigen und gesondert über Git-Integration und TEST entscheiden. Originalquellen vor öffentlicher Übertragung erneut auf Datenschutz prüfen. Keine b007-Veröffentlichung, keine Anwenderabnahme von b001 oder b007. |

Die ausstehende native Prüfung umfasst Safari und installierte iPhone-PWA. Vor einem späteren Umstieg vorhandene persönliche Daten extern vollständig sichern. Eine alte App der DB-Version 2 kann die migrierte Version 3 nicht mehr öffnen. Auch b001 mit DB-Version 3 kennt die neuen Fachstrukturen nicht vollständig. Für einen Rückfall einen kompatiblen Korrekturbuild verwenden, keine automatische Rückstufung oder Löschung. Vor einer Aktualisierung andere Fenster schließen. Bei Auffälligkeiten Originalbestand sichern und nicht überschreiben.

## Lokaler Meilenstein 0.4.3-b007 · Tagebuch, Küche und Datensicherung

Sichere Rezepte, Entwürfe und Fotos mit der vollständigen ZIP. Bildexport und Löschschutz berücksichtigen gemeinsame Bilder. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Lokaler Meilenstein 0.4.3-b006 · Gerichte und Rezepte

Verwalte Rezepte mit Fotos, Kategorien und Favoriten. Neue Nährwertversionen übernimmst du bewusst. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Lokaler Meilenstein 0.4.3-b005 · Gerichte buchen

Buche deinen Anteil nach Gewicht oder Portionen, ergänze Nachschlag und verwende eine Vorlage erneut. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Lokaler Meilenstein 0.4.3-b004 · Zubereitungen planen

Halte Zutaten, Mengen und Fotos in mehreren Entwürfen fest. Erst die Buchung zählt für den Tag. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Lokaler Meilenstein 0.4.3-b003 · Küchengefäße

Speichere Leergewichte, Favoriten und Fotos unter Menü → Verwaltung. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Lokaler Meilenstein 0.4.3-b002 · Tagebuch und Darstellung

Öffne Mahlzeiten einzeln oder gemeinsam und wechsle in den Einstellungen zur kompakten Darstellung. Nur isolierte Entwicklung. Technische Nachweise im TESTPLAN, Geräteprüfung und Abnahme offen.

## Historischer Arbeitsstand 0.4.3-b001

Die technische Grundlage A–E ist in einer separaten lokalen Kopie umgesetzt und in Chromium mit synthetischen Daten geprüft. [Zehn Prüfgruppen und Grenzen](TESTPLAN.md#integration-043-b001) und [G2-01 bis G2-12](PFLICHTENHEFT.md#technische-grundlage-043-b001) dokumentieren den Umfang. Keine produktive Migration, keine Veröffentlichung und keine b001-Anwenderabnahme. F-007 ist in dieser Kopie für AP05-45 korrigiert und bleibt in b006 bestehen.

| Bezug | Maßgeblicher Stand |
| --- | --- |
| Unveränderte Entwicklungsbasis | `develop/0.4.2`, `cb7aa30ca700759fb284bce6015a36149d24e5e1`, 83 Dateien einschließlich fünf lokaler Dokumentationsänderungen, SHA-256 `5acfc4e4c96e1cbd0ccc77af2913a18f88fe33de41417d2a115e69a749eef5e4` |
| Genehmigte Fachkonzeption | `docs/0.4.3-fachkonzeption`, `6571073b027063f7034f9b9aba81a747dd4859b2`, sechs unveränderte [Originaldokumente](docs/0.4.3/). 208 Anforderungen und 19 Detailentscheidungen bleiben stufenweise verbindlich. |
| TEST | 0.4.2-b006, `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` |
| PROD | 0.4.2-b006, aktueller main `d18c23ba59e960c4d6af874d52814f29839891c5`. Der frühere Release-Merge ist unten separat belegt. |

Der Auftraggeber nahm T0 und den isolierten technischen Nachweis T1a (P01–P08) ausdrücklich ab. Er bestätigte die dauerhafte externe Ablage des T1a-Nachweisarchivs mit SHA-256 `e4927431ede00a6c6772f53786559c20198891a497863a67b071540dec8639a7` samt Prüfsummendatei. Die vollständige T0-Originalausgabe ist weiterhin nicht separat verfügbar und wurde nicht rekonstruiert. T1a belegte die Machbarkeit und reproduzierte F-007 in b006. Der Testplan weist die eigenständige Integrationsprüfung aus.

### G1 – Verbindliche Entscheidungen

| ID | Festlegung |
|---|---|
| E01 | Physische IndexedDB-Version 3 bei unveränderten Stores und Sicherungsformat 1 bevorzugen. Zuerst isolierter Nachweis. Die reale Migration erfordert gesonderte Freigabe. Version 2 kommt ausschließlich mit nachgewiesen gleichwertigem Schutz einschließlich fremder Altinstallationen infrage. |
| E02 | Küchengefäße und Rezeptkategorien als getrennt typisierte Datensätze im bestehenden Store `categories` führen. |
| E03 | Für bestehende Nutzer bleibt die Darstellungsdichte „Standard“ voreingestellt. „Kompakt“ ist ausdrücklich wählbar. |
| E04 | F-007 im für AP05-45 erforderlichen Umfang beheben. Der bestehende Bedienablauf bleibt einfach. |
| E05 | Offene zugeordnete Zubereitungsentwürfe sperren das Löschen der Mahlzeit oder des Tages bis zum bewussten Verwerfen oder einer zulässigen Neuzuordnung. |
| E06 | Benötigte Produktabhängigkeiten archivierter Rezepte bleiben geschützt. |
| E07 | Physische Bilddatensätze wiederverwenden, alle erforderlichen historischen Referenzen schützen, Benennung beibehalten und neue Kennungen sorgfältig festlegen. |
| E08 | Für Gefäß-, Rezept- und Zubereitungsfotos gilt das bestehende Produktbildprofil. |
| E09 | Historische Unabhängigkeit bei den genehmigten Kopiervorgängen erhalten. Keine weiteren Kopierfunktionen einführen. |
| E10 | Bestehenden Datensätzen keine angenommenen Bildverweise zuweisen. Tatsächliche Referenzen in neuen Daten schützen. |

### Vollsicherung

Eine vollständige ZIP-Datei in Format 1 umfasst alle persönlichen Anwendungsdaten einschließlich Bilder, Historien, Entwürfe, archivierter Daten und individueller Einstellungen. Zwölf von dreizehn Stores werden exportiert. Rekursive interne Sicherungen, temporäre Caches und die lokale Schreibgeneration bleiben außen vor. Interne Sicherungen sind auf dem Gerät separat geschützt. Beide Grenzen von je 512 MiB gelten weiterhin für ZIP und entpackte Summe. Ältere unterstützte Sicherungen, alle bestehenden Prüfungen, Sicherheitskopie und Bestätigungen bleiben erhalten. Es bleibt beim Erstellen einer einzigen ZIP und bei Auswahl, Prüfung und Wiederherstellung einer vollständigen ZIP. Keine Sicherungsprofile, Teilarchive, obligatorischen Zusatzexporte oder weiteren regulären Bedienschritte. Der separate Bildexport bleibt unabhängig.

### Gesonderte Freigabe und nächster Schritt

Nach G1 und T1a hat der Auftraggeber G2 einschließlich G2-01 bis G2-12 und anschließend die lokale Umsetzung ausdrücklich genehmigt. Damit ist die Bedingung E01 für den isolierten b001-Auftrag erfüllt.

> Ich genehmige die vollständige Ausführung des vorliegenden Implementierungsauftrags NutriTrack 0.4.3-b001 einschließlich aller genannten Arbeitspakete, Prüfungen und Sicherungsmaßnahmen unter Einhaltung sämtlicher Freigabegrenzen.

### Technische Abnahme und Git-Freigabe vom 19.12.2026

> Ich bestätige die dauerhafte externe Sicherung aller sechs Dateien, nehme b001 im nachgewiesenen technischen Prüfumfang ab, bestätige T1a und G2 einschließlich der Implementierungsfreigabe und genehmige Commit und Push ausschließlich auf develop/0.4.3. TEST und PROD bleiben unverändert.

Der Originalwortlaut stammt aus dem Freigabedokument des Auftraggebers. Die technische Abnahme gilt für die 10/10 nachgewiesenen Prüfbereiche. T1a (P01–P08), G2-01 bis G2-12 und die Implementierungsfreigabe sind erneut bestätigt. Der Auftraggeber bestätigte die dauerhafte externe Ablage beider b001-Archive sowie ihrer beiden Archivprüfsummen und beiden Dateiinventare.

Der exakt abgenommene Stand umfasst 90 Dateien. SHA-256-Gesamtfingerabdruck `be7073d60c21363c7ae009023beeed0cf62fc33c09bb9402c6787e575d85e3d0`, Git-Tree `d45455ee5085453d93e42311aecc6545e0e7c633`. Die Abnahmedokumentation wird getrennt vom exakten Stand für `develop/0.4.3` geführt. PS-01 bis PS-15 und MK-01 bis MK-15 gelten weiter.

Der T1a-Originalbericht ist im verifizierten Nachweisarchiv enthalten. SHA-256 des Berichts `223310eddf0843d5dd9e7812bd74c674174da5b41a1c9407e5c8c8dc177269a6`. Der vollständige Originalbericht zu T0 bleibt als separate Datei nicht verfügbar. Die ursprüngliche T1a-Abnahme und G2-Genehmigung liegen als Originalnachrichten des Auftraggebers vor. Separate Originaldateien dieser beiden Nachrichten wurden nicht gefunden.

Die Anwenderabnahme, native Safari- und iPhone-PWA-Prüfung, tatsächliche Speicherbelastung nahe 512 MiB, Betriebssystem-Prozessabbruch und externe KI-Ausführung stehen aus. Die TEST-Bereitstellung erfordert eine eigene Freigabe und vorherige externe TEST-Datensicherung. Ein erneutes Ausliefern von b006 auf einer bereits zu DB v3 migrierten Origin ist kein Rückfallweg. Für T2 bis T6 und PROD gelten die eigenen Freigabegrenzen.

Die b001-Abnahmedokumentation wurde in `e88bf11be8cd36449cefdf7334cbfeb60682a18d` auf `develop/0.4.3` gesichert. Der Auftraggeber bestätigte die dauerhafte Ablage aller drei Dateien des b001-Git-Integrationspakets. Archiv-SHA-256 `e7b5b481e4a6cf23dbc1c37e31d3c6442b53704ed4fc3421808db8c5b128419f`.

## Historischer Projektstand 0.4.2

NutriTrack ist eine offline nutzbare Anwendung für Ernährungstagebuch, Lebensmittel, Nährwertziele und die Verwaltung persönlicher Daten. Die Implementierung für 0.4.2-b005 wurde freigegeben. Der lokale Entwicklungsstand enthält Menüorientierung und separaten Bildexport. E-031 ist im lokalen Prüfstand mit der genehmigten IndexedDB-Migration und transaktionalen Schutzprüfungen umgesetzt. Der technische Abnahmestand ist im Testplan ausgewiesen. Der bisherige Stand 0.4.2-b004 ist in TEST abgenommen. Für das in TEST bereitgestellte 0.4.2-b005 bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte. Die danach beauftragte HEIC/HEIF-Korrektur wurde für 0.4.2-b006 technisch geprüft. Der Auftraggeber hat 0.4.2-b006 am 18.12.2026 vollständig fachlich abgenommen. Zu diesem Zeitpunkt wurde die PROD-Freigabe ausdrücklich zurückgehalten. Anschließend wurde PR #13 auf `main` gemergt und der Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78` am 18.12.2026 erfolgreich durch GitHub Pages bereitgestellt. Stand der lesenden Bestandsprüfung: 19.12.2026. Historische Nachweise und damalige Freigabegrenzen bleiben unten erhalten.

## Repositorien und Builds

| Umgebung | Build und Referenz | Status |
| --- | --- | --- |
| DEV | `0.4.2-b006`, `develop/0.4.2`, freigegebene Dokumentationsbasis `1aa8659ca78d8f34350950d9a0e5fa2104607e68` | Abgenommene Dokumentationsgrundlage für b005. Freigegebener b005-Ausgangscommit `395514a8460ad9de5388eec882da78b9dd81bb58`. Zugelassener b006-Umfang: B01–B08, Buildkennung und Versionshistorie. Aktueller Branch-HEAD `cb7aa30ca700759fb284bce6015a36149d24e5e1`; Git-Tree identisch mit PROD. [PR #13](https://github.com/mabsam51/nutritrack/pull/13) wurde am 18.12.2026 gemergt. |
| TEST | `0.4.2-b006`, Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` | GitHub Pages erfolgreich bereitgestellt. 8/8 praktische Prüfpunkte einschließlich der gezielten nativen iPhone-Prüfungen bestätigt. Am 18.12.2026 vollständig abgenommen. [TEST](https://nutritrack-testing.github.io/nutritrack/) |
| PROD | `0.4.2-b006`, `main` auf `0401557d07123a81d688884b6778d1e86d58df78` | Produktiv: erfolgreicher [Build und Deployment](https://github.com/mabsam51/nutritrack/actions/runs/50267690193) am 18.12.2026. Vorheriger Stand: `0.4.1-b005` auf `d87e2f39bf84e31123aadb99826e16cec056d8fc`. |

Der für den vorherigen Dokumentationsabschluss bestätigte 74-Dateien-Ausgangsstand hatte den SHA-256-Gesamtfingerabdruck `bc9d51b44183ed9a6e92e26a029d8a29750fe8c97d064c437d7146d1bef4ea9f`. Die abgenommene DOK-003-Referenz und ihr Prüfergebnis stehen im externen Abschlussnachweis. [Historische Build- und Abnahmenachweise](README.md)


### Historischer Stand der Bereitstellung vor dem Nachtrag

| Umgebung | Build und Referenz | Status |
| --- | --- | --- |
| PROD | `0.4.2-b006`, `main` auf `0401557d07123a81d688884b6778d1e86d58df78` | GitHub Pages erfolgreich bereitgestellt. Native PROD-Prüfung ausstehend. [PROD](https://mabsam51.github.io/nutritrack/) |

## PROD-Bereitstellung 0.4.2-b006 – dokumentarischer Nachtrag

Am 19.12.2026 wurden folgende bereits erfolgte Vorgänge lesend anhand der GitHub-Referenzen nachgeprüft:

- [PR #13](https://github.com/mabsam51/nutritrack/pull/13): geschlossen und gemergt am 18.12.2026; Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78`.
- `main` und `develop/0.4.2` (`cb7aa30ca700759fb284bce6015a36149d24e5e1`) haben den identischen Git-Tree `4e5eb6823fa915b5ed4f421e25243782de978351` mit 83 Dateien.
- `js/build.js` des Merge-Commits weist Build `0.4.2-b006` aus.
- [Workflow 50267690193](https://github.com/mabsam51/nutritrack/actions/runs/50267690193) bezieht sich auf genau diesen Merge-Commit. Die Jobs build, report-build-status und deploy sowie der Schritt Deploy to GitHub Pages wurden erfolgreich abgeschlossen.
- TEST-main bleibt auf `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93`.
- Nachweisgrenze: Die Prüfung bestätigt Git- und Deployment-Ereignisse, nicht eine neue praktische PROD-Funktionsprüfung. Ein zusätzlicher PROD-Anwenderprüfnachweis wurde nicht erhoben. Frühere Genehmigungswortlaute und historische Prüfberichte bleiben unverändert.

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
- Nach diesem Bereitstellungsstand bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte für b005. Die zwei nativen Nachprüfungen der später beauftragten HEIC/HEIF-Korrektur sind dem b006-Nachweis zugeordnet.

### Gezielte HEIC/HEIF-Korrektur B01–B08

Der Auftraggeber genehmigte die Korrektur der automatischen Bildübernahme und Bestandsoptimierung. Das bisherige Programm erkannte HEIC/HEIF anhand des Dateiinhalts, sah dafür aber keine Neukodierung vor. Im gemeldeten Lauf wurden 65 gespeicherte Bilder angezeigt, eines geprüft und 64 vorab ausgeschlossen. Es gab weder Einsparung noch Fehler. Die Projektleitung verifizierte ZIP, Bild und CSV und ermittelte bei der separaten Konvertierung des betroffenen Produktbilds von 4284 × 5712 Pixeln und 2.684.432 Byte ein JPEG mit 750 × 1000 Pixeln und 97.975 Byte (96,35 % Ersparnis).

Lokal sind geeignete HEIC/HEIF-Dateien für beide Bildpfade freigegeben. Die App prüft die Binärstruktur und die Orientierung und verwendet den nativen Browserdecoder sowie die bestehende Canvas-Kodierung. Sie übernimmt nur geprüfte kleinere JPEGs und erhält bei unsicherer Konvertierung das Original. Ein nicht dekodierbares neu ausgewähltes Bild wird mit verständlichem Hinweis abgewiesen. Die vorherige Auswahl bleibt erhalten. Chromium bestätigte den Rückfall ohne HEIC-Decoder. Mit separat dekodierten Testpixeln wurden beide Profile, die Bestandsübernahme nach Sicherungsbestätigung, die Abweisung einer konkurrierenden Änderung und der Offline-Neustart geprüft. Der Auftraggeber bestätigte die dauerhafte externe Ablage des geprüften 83-Dateien-Archivs einschließlich SHA-256-Datei und genehmigte Build `0.4.2-b006`, Abschlusskontrolle, Git-Sicherung auf `develop/0.4.2` und TEST-Snapshot. Die Abschlusskontrolle bestätigte den regulären Wechsel in den neuen Cache und den Offline-Neustart mit erhaltenem synthetischem Bestand. Die native iPhone-Anwenderprüfung und PROD-Freigabe bleiben getrennt. [Anforderungen](PFLICHTENHEFT.md#gezielte-heicheif-korrektur-b01b08) · [Prüfung und native Stichprobe](TESTPLAN.md#gezielte-heicheif-prüfung-b01b08)

### TEST-Bereitstellung 0.4.2-b006

- Der Quellcommit `7276fdb7a11bc501ea291244b171f67d52c4583e` ist auf `develop/0.4.2` bestätigt. [PR #13](https://github.com/mabsam51/nutritrack/pull/13) bleibt offen, Draft und ungemergt.
- Der TEST-Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` enthält denselben Git-Tree `6cfd107afab7e174016a2e6a43a21e36f795027f` mit 83 Dateien. Der SHA-256-Gesamtfingerabdruck des bereitgestellten Stands lautet `ed6a82b2c1c1b9478c81100a2e2962b167fc8f6af66f5aec5893ef98711054a7`. Der einzige Elterncommit ist der wiederherstellbare TEST-Stand b005 (`d6f8131ff57220038148b4d86e046cbfe2cfcc91`). Die TEST-Historie enthält nur den neutralen Snapshot als neuen Commit. Die Datenschutzprüfung des Dateibaums blieb ohne Befund.
- GitHub Pages bestätigte für diesen Snapshot den erfolgreichen Build und das erfolgreiche Deployment `8656603153`, Workflow `50247682444`. [GitHub-Pages-Nachweis](https://github.com/nutritrack-testing/nutritrack/actions/runs/50247682444)
- Der öffentliche HTTPS-Aufruf war aus der Prüfumgebung durch Proxy-CONNECT 403 blockiert. Der exakte Snapshot bestand unter nachgebildeter TEST-Origin im isolierten Chromium den Start mit Build b006, TEST-Kennung und TEST-Manifest, IndexedDB 2 mit 13 Stores und den Offline-Neustart mit HEIF-Modul.
- PROD blieb auf `d87e2f39bf84e31123aadb99826e16cec056d8fc`. Dieser nach der Bereitstellung ergänzte Status wurde zunächst lokal dokumentiert und ist in der vollständigen Abschlusssicherung enthalten. Die 11/11 praktischen Prüfpunkte des TEST-Stands b005 bleiben separat dokumentiert. Die anschließende native Prüfung und die formale Abnahme sind unten dokumentiert. Die PROD-Freigabe bleibt zurückgehalten.

### Formale Abnahme 0.4.2-b006 am 18.12.2026

Die ChatGPT-Projektleitung bewertete die vorliegenden technischen und praktischen Nachweise und empfahl die vollständige fachliche Abnahme. Der Auftraggeber erklärte am 18.12.2026:

> Ich nehme NutriTrack 0.4.2-b006 einschließlich aller implementierten Erweiterungen und Korrekturen vollständig ab. Ich genehmige die Dokumentation der Abnahme. Eine PROD-Freigabe erteile ich noch nicht.

Die Erklärung bezieht sich auf Quellcommit `7276fdb7a11bc501ea291244b171f67d52c4583e` und TEST-Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` mit identischem Git-Tree `6cfd107afab7e174016a2e6a43a21e36f795027f` (Deployment `8656603153`). Der Auftraggeber bestätigte 11/11 praktische Prüfpunkte für b005 sowie separat 8/8 für b006, einschließlich der gezielten nativen iPhone-Prüfungen zur Auswahl oder Aufnahme eines HEIC-Bilds und zur Optimierung eines gespeicherten HEIC-Bilds. [Prüfbilanz und Nachweisgrenzen](TESTPLAN.md#praktische-prüfung-und-formale-abnahme-042-b006)

Der Auftraggeber bestätigte die dauerhafte externe Ablage des bisherigen Abschlussarchivs `NutriTrack_0.4.2-b006_Abschlussstand.zip` und der zugehörigen SHA-256-Datei. Archiv-SHA-256 `301654322137f5c2f6657a5c4aad3e4339d9a90d5eaedb3151457adf5010922b`. Die nachfolgende Freigabe zur Git-Sicherung ist auf den Dokumentationsstand begrenzt.

### Externe Sicherung und Freigabe des Dokumentationscommits am 18.12.2026

Der Auftraggeber bestätigte die dauerhafte externe Ablage der vollständigen Abnahmedokumentation (`NutriTrack_0.4.2-b006_Abnahmedokumentation.zip`, 83 Dateien) und der zugehörigen SHA-256-Datei. Archiv-SHA-256 `59f091a4c25a06823968df66b756968a03b94629891b3e1feed161854b72ff8e`. Der Auftraggeber erklärte:

> Ich bestätige die dauerhafte externe Sicherung der vollständigen Abnahmedokumentation von NutriTrack 0.4.2-b006 einschließlich SHA-256-Datei. Ich genehmige den abschließenden Dokumentationscommit und Push ausschließlich auf develop/0.4.2 nach erfolgreicher Integritäts- und Datenschutzprüfung. TEST und PROD bleiben unverändert. PR #13 bleibt offen, Draft und ungemergt.

Zum Zeitpunkt der vorstehenden Genehmigung blieb die PROD-Freigabe ausdrücklich zurückgehalten. Der nachfolgende PROD-Merge ist im Abschnitt „PROD-Bereitstellung 0.4.2-b006 – dokumentarischer Nachtrag“ belegt.

### PROD-Freigabe und Bereitstellung 0.4.2-b006 am 18.12.2026

Nach der fachlichen Abnahme und auf Empfehlung der Projektleitung erteilte der Auftraggeber am 18.12.2026 die gesonderte Produktivfreigabe:

> Ich bestätige die vollständige, geprüfte und dauerhaft externe Sicherung meiner aktuellen PROD-Daten aus 0.4.1-b005. Ich erteile die ausdrückliche Produktivfreigabe für NutriTrack 0.4.2-b006 einschließlich der erforderlichen Abschlussprüfung, Freigabe und Merge von PR #13 sowie GitHub-Pages-Bereitstellung. Das TEST-System bleibt unverändert. Bereite den englischsprachigen Codex-Auftrag vor.

- PR #13 wurde aus dem Draft-Status freigegeben und am 18.12.2026 per Merge-Commit in `main` übernommen. PROD-main steht auf `0401557d07123a81d688884b6778d1e86d58df78` mit Git-Tree `4e5eb6823fa915b5ed4f421e25243782de978351` (83 Dateien). Der Tree entspricht vollständig dem freigegebenen Dokumentationscommit `cb7aa30ca700759fb284bce6015a36149d24e5e1`. Gegenüber dem abgenommenen TEST-Tree ändern sich ausschließlich fünf genehmigte Dokumentationsdateien. Der Entwicklungsbranch bleibt erhalten.
- GitHub Pages bestätigte erfolgreichen Build und Deployment `8659166526` für den Merge-Commit. Der öffentliche HTTPS-Aufruf war aus der Prüfumgebung durch Proxy-CONNECT 403 blockiert. Der Download des Pages-Artefakts wurde mit HTTP 403 abgewiesen. Der Dateiabgleich erfolgte am exakten Merge-Tree. [Workflow 50267690193](https://github.com/mabsam51/nutritrack/actions/runs/50267690193)
- Auf nachgebildeter PROD-Origin wurde der exakte Merge-Stand im isolierten Chromium erfolgreich gestartet und nach einem regulären Service-Worker-Update von `0.4.1-b005` offline neu geöffnet. PROD-Manifest und Cache für b006 waren korrekt. Die Migration von IndexedDB 1 auf 2 erhielt den synthetischen Bestand in allen 13 Stores einschließlich interner Sicherungen. Die Datenschutzprüfung blieb ohne Befund. [Prüfnachweise](TESTPLAN.md#prod-bereitstellung-und-technische-abschlussprüfung-042-b006)
- TEST blieb auf Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93`, Git-Tree `6cfd107afab7e174016a2e6a43a21e36f795027f` und Deployment `8656603153`. Die 11/11 praktischen Prüfpunkte für b005 und 8/8 für b006 bleiben separat dokumentiert.
- Die native Prüfung der Produktiv-PWA durch den Auftraggeber steht aus. Die Release-Dokumentation bleibt bis zur gesonderten Freigabe lokal. Variante B ist für den nachfolgenden Entwicklungsabschnitt gewählt. Die Projektleitung spezifiziert sie nach Releaseabschluss separat.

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

Der Auftraggeber bestätigte die gezielten nativen iPhone-Prüfungen für b006. Der Testplan führt technische Nachweisgrenzen und historische offene Prüfpunkte separat. Die nächste Freigabeentscheidung betraf zu diesem damaligen Zeitpunkt PROD. Die anschließende Veröffentlichung ist im dokumentarischen Nachtrag oben belegt.

## Ausdrückliche Genehmigung der ergänzenden Regeln und Kriterien

> Ich genehmige das zentrale Sachstandsdokument PROJEKTSTATUS.md und sämtliche ergänzenden dauerhaften Projektsicherungsregeln PS-09 bis PS-15. Gleichzeitig genehmige ich die vorgeschlagene pragmatische Anpassung der dokumentarischen Freigabekriterien und die gezielte, risikoorientierte DOK-003-Abschlussprüfung. Sämtliche genehmigten fachlichen und sicherheitsrelevanten Anforderungen bleiben uneingeschränkt verbindlich. Integriere diese Entscheidungen in den direkt kopierbaren nächsten Codex-Auftrag, ohne zusätzliches Übergabepaket.

Die organisatorische Ergänzung hebt die flächendeckende direkte Einzelverknüpfung als allgemeine Freigabevoraussetzung auf. Alle Originalanforderungen, Detailfestlegungen, Szenarien, Prüfgruppen und genehmigten Präzisierungen behalten ihre Gültigkeit. Anwendbare sicherheitskritische Bezüge und Nachweise bleiben verbindlich.


## Ausdrückliche Abnahme und Freigabe zur Git-Sicherung

> Ich bestätige die dauerhafte Sicherung des verifizierten DOK-003-Arbeitsstands mit 75 Dateien. Ich nehme WH-001 einschließlich WH-001-F und DOK-003 gemäß den genehmigten risikoorientierten Abnahmekriterien ab. Gleichzeitig genehmige ich den abschließenden Dokumentationscommit einschließlich Aktualisierung von PROJEKTSTATUS.md und Push ausschließlich auf develop/0.4.2 nach erfolgreicher Integritäts- und Datenschutzprüfung. Bereite die direkt kopierbare Anweisung für Codex ohne zusätzliches Übergabepaket vor.


## Dauerhafte Modellauswahl und Kontingentoptimierung

Die Regeln MK-01 bis MK-15 zur intelligenten Modellauswahl und Nutzungskontingentoptimierung gelten verbindlich für die ChatGPT-Projektleitung und Codex. Führende Quelle ist die [AGENTS.md](AGENTS.md#intelligente-modellauswahl-und-nutzungskontingentoptimierung). Sämtliche bisherigen Projekt- und Sicherheitsregeln bleiben unverändert gültig.

Genehmigung des Auftraggebers am 19.12.2026 (Originalwortlaut):

> Ich genehmige folgende Maßnahmen:
> - Vollständige Einführung MK-01 bis MK-15 gemäß vorgelegtem Wortlaut.
> - Ergänzung der verbindlichen Projektdokumentation.
> - Korrektur der festgestellten Dokumentationslücke zu PROD 0.4.2-b006.
> - Verbindliche Anwendung durch die ChatGPT-Projektleitung.
> Bereite die genehmigten Dokumentationsänderungen einschließlich Integritätsprüfung und dauerhafter Sicherung vor. Bestehende Vorgaben bleiben vollständig erhalten. Keine Commits, Pushes, Pull Requests, Merges oder Veröffentlichungen ohne gesonderte Freigabe.

Die Genehmigung erfasst die genannten Dokumentationsänderungen und die dauerhafte Sicherung des vorbereiteten Arbeitsstands. Die Anwendungsversion bleibt unverändert. ChatGPT-Projekteinstellungen sind nicht durch diesen Arbeitsstand technisch geändert; der genehmigte Projektanweisungsverweis ist zur Übernahme vorgesehen. Alle Git-Aktionen und Veröffentlichungen bleiben gesondert genehmigungspflichtig.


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

Referenz: main vor Dokumentationsintegration d18c23ba59e960c4d6af874d52814f29839891c5; tatsächlicher PROD-Release-Commit 0401557d07123a81d688884b6778d1e86d58df78, TEST ccd54e645ab5ee603297d04e3ccd94be2ab9ac93. Dokumentationsbranch docs/0.4.3-fachkonzeption. Die technische Machbarkeitsprüfung ist noch nicht abgeschlossen. Keine Änderungen an Hauptbranch, Anwendung, TEST oder PROD.
