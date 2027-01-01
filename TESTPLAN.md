# Testplan

## 0.4.6-b002 · Auslieferung nach T4-OPT-F01

PASS für [GitHub Pages](https://github.com/nutritrack-testing/nutritrack/actions/runs/53117827888) und die 359 bytegleichen Dateien. SHA-256 der Artefakt-ZIP `af7fe0cf12f82f074ce1d00f0b697db1b1c648ce242bb56ab36b5f5bec22055d`. PASS am entpackten Artefakt mit lokal nachgebildetem HTTPS-Ursprung in Chromium. TEST, 0.4.6-b002, DB8, aktivierter Service Worker, 77 Cache-Einträge mit Einzelprüfsummen, Katalogsuche, Platzhalter, 12 Standardwerte, persönliche Übernahme mit 138 Quellenwerten und 150 g Banane mit 118,5 kcal. Neuer Offline-Aufruf mit identischem Bestand.

BLOCKED für den direkten HTTPS-Abruf aus der Prüfumgebung. Native Prüfung NOT RUN. Auf dem iPhone in TEST den Versionswechsel, Platzhalter und eigenes Bild, unverändertes Speichern und eine gezielte persönliche Änderung mit historischem Vergleich prüfen. Flugmodus und Neustart kontrollieren. Bestehende offene b001-Prüfpunkte, F-008 und externe KI-Prüfung gesondert weiterführen.

## 0.4.6-b002 · Nachprüfung T4-OPT-F01 am 01.01.2027

Der erste Chromium-Lauf des übergebenen Kandidaten ergab FAIL für den Start und die erneute Übernahme von 126 BLS-Zusatzwerten in Version 2. Nach Korrektur wurden die folgenden Fälle in Chromium 156.0.8078.79 mit synthetischen Daten geprüft. Frühere NOT-RUN-Angaben zur Browserprüfung beziehen sich auf den vorherigen Arbeitsstand.

| Bereich | Ergebnis | Ausführung und Nachweis |
| --- | --- | --- |
| Start und Aktualisierung | PASS | Lokale HTTPS-Nachbildung des TEST-Ursprungs. Erststart, b001 auf b002, TEST-Manifest, Aktivierung, 77 Cache-Einträge ohne Vollkatalog, neuer Offline-Aufruf. Alle 13 Stores einschließlich Schema und Inhalt vor und nach Wechsel verglichen. |
| Versionsschutz | PASS | b001-Builddatei mit b002-Startmodul vor Öffnung der DB abgewiesen. |
| F02 | PASS | F503100 im b001-Editor und Tagebuch. Bei 79 auf 80 kcal je 100 g blieben Version 1 mit 126 Zusatzwerten, 138 Quellenwerte und 118,5 kcal für 150 g erhalten. Version 2 enthält keine automatischen Zusatzwerte. |
| Mischbestand | PASS | b001-Editor mit 126 automatischen und einem eigenen Zusatzwert. Unverändertes Speichern unter b002 ohne Versionierung. Bei Energieänderung blieb nur der eigene Wert in der neuen Version. Beide Vorgängerversionen unverändert. |
| Oberfläche | PASS | Tagebuch und Liste mit Platzhalter. Isolierte Browserprüfung der Module für BLS-Suche, zwölf Detailwerte, Übernahme, persönliches Bild, Kontexthilfe und vollständige Handbuch-PDF mit Versionskennung und Korrekturtext. |
| Sicherungen | PASS | Format 2 aus b001 und b002 im isolierten Browser über die echten Sicherungs- und Wiederherstellungsmodule eingelesen. Zwölf Tabellen und Bildbytes verglichen. Je eine synthetische Format-1-Datei aus DB1 bis DB7 im Prüflauf ohne Rückschreiben gelesen. |
| Grenzen | NOT RUN | Native Safari- und iPhone-Prüfung, erneute große Lastprüfung und praktische externe KI-Anbieter. F-008 bleibt offen. |

Keine erneute Vollregression. Die Integritäts- und Sicherheitsanforderungen bleiben verbindlich.

## 0.4.6-b002 · Gezielte BLS-Korrektur

Anwender-Rückmeldung zu b001: T4-07-00 4 PASS, A 5 PASS, B 7 PASS, C 5 PASS und 3 NOT RUN (Dubletten, persönliches Bild, Mengeneinheit). Zwei Beanstandungen (OPT-01/02) werden in b002 korrigiert, nicht als bereits praktisch abgenommen ausgewiesen.

Gezielte technische Ausführung unter Node.js mit den tatsächlichen Anwendungsmodulen, Original-Katalogdateien und minimalem DOM-Prüfadapter:
- PASS · BLS-Code F503100 identisch zu b001: 138 Quellwerte, 12 Standardwerte, bekannte Energie 79 kcal/100 g.
- PASS · Originaldetail und Suche erzeugen den BLS-Platzhalter; exakt zwölf Originalwert-Zeilen. Gemeinsame bildlose Miniatur erzeugt den BLS-Platzhalter.
- PASS · 150 g und 0,15 kg ergeben 118,5 kcal; historischer Zusatzwertbestand bleibt intern erhalten, Anzeigeprojektion enthält zwölf Werte; Gerichtssumme gleich.
- PASS · Tatsächlicher Format-2-ZIP-Export mit synthetischem Tagebucheintrag, inhaltlich identische Rücklesung; b001-Manifestkontrolle akzeptiert, unbekannte Buildkennung abgewiesen.
- NOT RUN · Vollständige erneute Chromium-UI-Prüfung und IndexedDB-Transaktionen (Browserprogramm fehlt in der aktuellen Ausführungsumgebung). Native Safari-/iPhone-Prüfung, F-008 und praktische Anbieterprüfung bleiben offen. Die technischen Vorbefunde aus T4 gelten im unveränderten Umfang.

## 0.4.6-b001 · TEST-Bereitstellung am 31.12.2026

PASS für den exakten Snapshot im isolierten Chromium-Test mit regulärem Wechsel von 0.4.4-b009, DB5 auf DB8, 13 Stores, 77 Cache-Einträgen, TEST-Manifest, Katalogausfall, fehlerhaften und gültigen Detaildaten, Wiederherstellung sowie Offline-Neustart. Die geprüften Laufzeitdateien stimmen mit dem Pages-Artefakt überein. DB7, Altclient-Schutz, historische ZIP-Dateien, F-007, Austausch, synthetische KI, Handbuch und Negativkontrollen gemäß T4 weiter gültig.

BLOCKED für öffentliche HTTP-Antworten, MIME und CORS aus der Prüfumgebung. Vor der praktischen Prüfung die ausgelieferte TEST-Version und den Katalog kontrollieren. Abschnitte 15 und 16 des Auftrags in isolierter Umgebung durchführen. Ergebnisse je Gerät und Anbieter getrennt festhalten. Native Wiederherstellung und F-008 bleiben offen.

[Auftrag und Entscheidungen](docs/BLS/T4-Auftrag.md) · [Prüfstatus, Katalog und Rückfallplan](docs/BLS/T4.md)

## T3 · Lokale Prüfung und native Folgetests

Die [verbindliche Matrix](docs/BLS/Nachweise.md) ordnet T3-01 bis T3-09 den Testfällen, Fehlversuchen und Nachweisen zu. PASS bezieht sich auf den dokumentierten Umfang. Tests mit separaten Browserprofilen, lokalen Servern und synthetischen persönlichen Daten ausführen. Für externe Anbieter und reale Geräte bleiben die dort benannten Prüfungen offen. T3 verändert keine zulässige Größenobergrenze und enthält keine Freigabe für einen Test mit echten Anwenderdaten.

<a id="nt045-prod"></a>
## 0.4.5-b001 · PROD-Bereitstellungsprüfung

- PASS · Die GitHub-Bäume stimmen mit den lokalen Dateien überein. 115 Entwicklungsdateien und 68 Veröffentlichungsdateien. Neutrale Veröffentlichungsidentität, nur der vorherige PROD-Commit als Elterncommit. Die bisherigen 66 Cachepfade einschließlich Startadresse und Indexdatei, Service Worker, Lizenz und leere `.nojekyll` ergeben 68 verschiedene Dateien. Der Standardprompt gehört zum Offline-Umfang. Keine internen Unterlagen, Prüfdaten, privaten Sicherungen oder neuen personenbezogenen Angaben im Veröffentlichungsbaum.
- PASS · [Workflow 52028304023](https://github.com/mabsam51/nutritrack/actions/runs/52028304023), Pages-Build 1508436815 und Deployment 8871507154 bestätigen `f4f588ee7d9167ff6718cbf6437760206f886e78`. Origin, Pages-Quelle, TEST, Quell-main und `develop/0.4.4` unverändert.
- PASS · Das über die GitHub-Verbindung abgerufene Workflow-Artefakt 17943241270 hat den bestätigten SHA-256-Wert `3c219523211626ef5339a797c2f89b38a5e14868142a8d243b07381c435fa5c1`. ZIP-Prüfung und Bytevergleich aller 68 enthaltenen Dateien gegen den PROD-Git-Baum erfolgreich.
- PASS · Isoliertes Chromium 156.0.8078.79 auf lokal nachgebildeter PROD-HTTPS-Adresse mit den exakten Veröffentlichungsdateien. Frischer Start und reguläres Update von 0.4.4-b012, Status PROD, Manifest, Tagebuch, Versionshistorie, neuer Cache, alle 66 Cache-Antworten per SHA-256 geprüft, Offline-Neustart, IndexedDB 7 und 13 Stores. Die früheren synthetischen Inhalts- und Restoreprüfungen decken den unveränderten Anwendungscode ab.
- NICHT VERIFIZIERBAR · Direkter öffentlicher HTTPS-Abruf aus der Ausführungsumgebung durch HTTP 403 beim Tunnelaufbau gesperrt. Kein unabhängig bestätigter Live-Abruf vom öffentlichen Server. Das Deployment und sein heruntergeladenes Artefakt wurden separat geprüft.
- NOT RUN · Native iPhone-/Safari-Prüfung von b001 einschließlich der Teilen-Funktion, native Wiederherstellung und F-008 unter tatsächlicher Speicherlast. Empfohlene Gerätestichprobe nach regulärem Update: Build und Offline-Start prüfen, Teilen einer neuen Sicherung abbrechen, danach dieselbe ZIP in „Dateien“ sichern und am Ziel prüfen. Keine Wiederherstellung auf dem Produktivbestand.

## 0.4.5-b001 · Abschlussprüfung vor der Veröffentlichung

PASS · Die Archivprüfsumme, alle Einzelprüfsummen, beide Inventare, 115 Projektdateien, 19 Änderungen und 31 Nachweise stimmen mit der gesicherten Arbeitskopie überein. Die Nachweise für UI-045-01 bis UI-045-05, geschütztes Verwerfen, Datensicherung, Restore, b012-Update, Bildintegrität und Offline-Neustart wurden erneut ausgewertet. Keine erneute Vollprüfung unveränderter Funktionen. Die externe Sicherung der persönlichen Daten ist eine Bestätigung des Auftraggebers.

<a id="nt045-b001"></a>
## 0.4.5-b001 · Änderungsbezogene Nachweise

Isolierte Chromium-Kontexte 156.0.8078.79 über Playwright auf lokaler DEV-Adresse, ausschließlich synthetische Daten. Mobile Ansichten mit 375 und 390 CSS-Pixeln, hell und dunkel, Standard und Kompakt. Die Skripte und Protokolle liegen im Nachweisbereich des Übergabearchivs.

| Anforderung | Erwartung und tatsächlicher Nachweis | Ergebnis |
| --- | --- | --- |
| UI-045-01 | Vollbreite Notiz, zwei Aktionen untereinander vor der Vorschau. Ungültige Menge gesperrt. Jeweils drei unmittelbar ausgelöste Klicks ergaben pro Aktion eine Buchung. Im selben Frühstück am 04.04.2026 wurden 120 g und 30 g mit 240 und 60 kcal gebucht. Frische Mengeneingabe, leere Notiz. Bearbeitung behielt IDs und Anzahl. Hilfe erhielt Eingaben. | PASS |
| UI-045-02 | Neues Feld im Rezepteditor mit exaktem Wortlaut, leer und optional. Kontexthilfe aufgerufen. Vergleich der Bindung und Berechnung mit b012, keine Änderung an Netto-, Brutto- und Taralogik. | PASS |
| UI-045-03 | Menü einschließlich null und Suche, zwei Tage, Standardmahlzeit und eigener Brunch, Sortierung nach automatischer Speicherung, bestehende Tagebuchliste und Hilfe. Fortgesetzt und einmal mit 120 kcal gebucht. Zähler von zwei auf eins, nach bewusstem Verwerfen auf null. Abbruch sowie parallele Änderungen vor und nach der Vorschau ließen den jeweiligen Vergleichsbestand unverändert. Bei einem Foto sperrte Stufe 3 die Ausführung ohne Sicherheitskopie. | PASS |
| UI-045-04 | Reiter „Tagebuch“, Datumsauswahl, Schritt vom 01.03. zum 28.02.2026 und zurück, Zurück und Vor im Verlauf sowie Sprung auf den aktuellen Tag mit „Heute“. | PASS |
| UI-045-05 | Keine Ausgabe vor erfolgreicher Validierung oder bei defektem Entwurf. Genau eine reguläre Ausgabe. Echter Browserdownload ohne Dateifreigabe. Simulierte Web-Share-API für Erfolg, Abbruch, erneutes Teilen derselben Datei, Fähigkeitsfehler und Freigabefehler. Kein selbsttätiger Download. Bewusster Ersatzdownload mit identischem Namen und Inhalt. Getrennte Ausgabe für die KI-Massenerfassung weiterhin verfügbar. | PASS |
| Sicherung und Restore | Tatsächliche ZIP, CRC, zwölf exportierte Stores, Format 1, DB7. Kontrollierte Änderung eines Testwerts und Wiederherstellung über den bestehenden Prüfer, Sicherheitskopie und Worker. Nutzdaten einschließlich Bildbytes identisch, lokaler technischer Generationssatz vom Nutzdatenvergleich ausgenommen. | PASS |
| Aktualisierung | Reguläre Updateprüfung von b012 auf derselben lokalen Origin, neuer Cache `nutritrack-shell-0.4.5-b001`, 66 von 66 Cachepfaden mit SHA-256 gegen die Quellen geprüft. Offline-Neustart. Vor und nach dem Update DB7 und Inhalt aller 13 Stores einschließlich Historien und Bildprüfsummen gleich. Mit b012 erstellte ZIP auch unter b001 validiert. | PASS |
| Hilfe und Historie | Kontextziele und Handbuch offline, PDF mit 19 Seiten aus gemeinsamer Quelle, Textvergleich einschließlich Sichtkontrolle der vier als Bild gesetzten Menüpfade. 17 Kapitel, 43 Abschnitte. Generierte Versionshistorie mit 71 Einträgen. | PASS |

**FAIL** – kein offener Funktionsfehler in diesen Prüfungen.

**NOT RUN** – native iPhone-/Safari-Bedienung einschließlich Teilen in „Dateien“, native Wiederherstellung und F-008 unter realer Speicherlast nahe 512 MiB. Frühere offene Einzelprüfungen bleiben ohne konkrete Rückmeldung offen. Die Anwenderbestätigung vom 26.12.2026 betrifft b012, nicht b001. Keine Tests an persönlichen Daten.

<a id="nt044-b012-prod"></a>
## 0.4.4-b012 · PROD-Bereitstellungsprüfung

- PASS · Gesichertes Komplettpaket und lokaler Arbeitsstand stimmen überein. Alle 115 DEV-Dateien und alle 68 PROD-Dateien anhand von Pfaden, Inhalten und Git-Objekten geprüft. Keine privaten Prüfdaten oder internen Projektunterlagen im PROD-Baum. Neutrale Identität für Autor und Committer. Kein zusätzlicher Elterncommit.
- PASS · GitHub Pages bestätigte [Lauf 50913382684](https://github.com/mabsam51/nutritrack/actions/runs/50913382684), Build 1490234052 und Deployment 8740821013 für `22582d56b8c2adab1fcb08c2b6c811cb467fdd0a`. Status erfolgreich um 22:22:27 UTC. TEST und main unverändert.
- PASS · Isoliertes Chromium 156.0.8078.79 mit dem exakten PROD-Git-Baum unter lokal nachgebildeter HTTPS-Adresse. b012, PROD-Manifest, ausgeblendetes Umgebungskennzeichen, alle 66 Cachepfade per SHA-256, Offline-Neustart und IndexedDB 7 mit 13 Stores geprüft.
- Zugriff gesperrt · Der HTTPS-Tunnel für den öffentlichen Abruf meldete HTTP 403. Zu Pages-Artefakt 17485944421 liegen die GitHub-Metadaten vor. Der Download wurde ebenfalls abgewiesen. Keine unabhängige Byteprüfung der live ausgelieferten Antwort oder des Artefakt-ZIP.
- NOT RUN · Native iPhone-Prüfung von b012, native Wiederherstellung und F-008 unter realer Speicherlast. Die früheren offenen Praxispunkte gelten weiter.

<a id="nt044-b012"></a>
## 0.4.4-b012 · Gezielte Abnahme

[Nachweismatrix mit Methoden, Ergebnissen und Prüfgrenzen](docs/0.4.4/B012.md#nachweismatrix). Der isolierte Nachweis vor Implementierung sowie die Gruppen A bis F sind im technischen Prüfumfang bestanden. Getrennt erfasst sind die b011-Negativkontrolle und der korrigierte Testvergleich zur Bildoptimierung. Die Veröffentlichung ist oben belegt. Die native Abnahme steht aus.

Praktisch nach erfolgreichem Update prüfen

1. Statistik und Monats-PDF mit lückenhaften Angaben auf Balken und Anzahl der Tage prüfen.
2. Direkt neben der Notiz speichern und unten bearbeiten. Nur eine Buchung erwarten.
3. KI-Eingabe am Seitenanfang, Rückkehr sowie Hilfe mit Bildschirmtastatur kontrollieren.
4. Nur mit dafür angelegtem Probeprodukt nach Vollsicherung ein Rezept erhalten, optional bewusst neu zuordnen und die ältere Fassung vergleichen.
5. Auswahl über Gruppen und Filter einschließlich Warnung prüfen. Bei echten Produkten vor dem Löschen abbrechen.
6. Eigenen Kategorienamen für Probeprodukte zuweisen und Zuordnung entfernen.

Frühere offene Prüfungen separat führen. Keine Wiederherstellungsprobe über dem echten PROD-Bestand.

<a id="nt044-b011-prod"></a>
## 0.4.4-b011 · PROD-Bereitstellungsprüfung

- PASS · GitHub bestätigte alle 66 Pfade, Modi und Blob-IDs des PROD-Commits `04dd40c425eb087c697c860f279da73ce2b2bf24`. Neutrale Veröffentlichungsidentität und alter PROD-Commit als einziger Elterncommit.
- PASS · GitHub Pages meldete [Lauf 50842683573](https://github.com/mabsam51/nutritrack/actions/runs/50842683573), Build 1489273492 und Deployment 8732057480 um 16:11:08 UTC als erfolgreich.
- PASS · Exakter veröffentlichter Git-Baum in isoliertem Chromium unter nachgebildeter PROD-HTTPS-Origin. Build b011, PROD-Manifest, 64 bytegenau geprüfte Cache-Ressourcen, Offline-Neustart und IndexedDB 6 mit 13 Stores.
- NOT RUN · Direkter HTTPS-Abruf aus der Prüfumgebung durch HTTP 403 gesperrt.
- NOT RUN · Native iPhone-Prüfung. Die konkreten Prüfgrenzen stehen im technischen Nachweis.

<a id="nt044-b011"></a>
## 0.4.4-b011 · Abschlussprüfung

- PASS · Synthetische Altclient-Negativkontrollen mit Original-b009 und Original-b010. Neue Fotoformen entweder beim Restore abgelehnt oder bei alter Bearbeitung mit verwaistem Bild. Der Schutz einer dauerhaft gespeicherten neuen Fotoreferenz unter DB5 ist damit für die geprüften Ansätze fehlgeschlagen.
- PASS · Synthetische Klartext- und Markdown-Antworten, escaped Strukturzeichen und Schema-Unterstriche sowie vollständig maskierter Transporttext. Unveränderte Zahlen, Nullwerte und Texte. Mehrere JSON-Objekte, Begleittext, Versionsfehler, ungültige Nährwerte und doppelte Komponenten-ID abgewiesen. Prozent und Gramm mit gemeinsamem Teilergebnis unabhängig nachgerechnet.
- PASS · Offline-Editor in beiden Farbschemata und Anzeigedichten. Einfügen mit Bestätigung bei Ersetzung, manueller Rückfall bei verweigertem Zwischenablagezugriff, Leeren ohne Änderung gespeicherter Einträge, Uhrzeit und sonstiger Eingaben. Kontext-Hilfe und erzeugtes PDF-Handbuch aus gemeinsamer Quelle.
- PASS · Regulärer Wechsel b010 → b011, 64 bytegenau geprüfte Cache-Dateien, Offline-Neustart und erhaltener Bestand bei DB5 → DB6 mit 13 Stores. Vollständiges Backup und Restore einer Schätzung ohne Foto mit zwölf exportierten Stores und Format 1.
- PASS · Erneuter Altclient-Test mit dem integrierten Stand und originalen b009/b010. Blockiertes Upgrade, atomarer Abbruch bei defekter Generation, frische DB6, gesperrte Altfenster und Worker, gesperrter DB6-ZIP-Restore auf unabhängiger DB5, Restore von DB5 und DB6 in DB6 und F-007.
- PASS · Kamera- und Mediathek-Eingabepfad in Chromium mit synthetischen Dateieingaben, Thumbnail, Großansicht, Offline-Speichern, Ersetzen und Entfernen. JSON leeren bewahrte den Fotoentwurf. Nährwerte unverändert. Format-1-Vollbackup, Wiederherstellung und separater Bildexport mit exakt verglichenen Bildbytes. Falsche Referenzen und Versionsangaben abgewiesen. Schutz bei paralleler Änderung, erzwungener Transaktionsfehler mit Rollback und atomare Eintragslöschung. Bereichslöschung berücksichtigt das zugehörige Foto.
- NOT RUN · Native Kamera, Mediathek, Zwischenablage und Upgrade auf iPhone/Safari. Neue echte Antworten externer KI-Dienste, native Wiederherstellung und Speicherlast nahe 512 MiB bleiben offen.

<a id="nt044-b010-prod"></a>
## 0.4.4-b010 · PROD-Bereitstellungsprüfung

- PASS · GitHub bestätigte alle 66 Pfade, Modi und Blob-IDs des PROD-Commits `b31f372759a88e83b3f32b7b0d09eea6a0c6c0a7`. Neutraler Autor und Committer. Alle 65 Laufzeit- und Lizenzdateien stimmen mit dem freigegebenen DEV-Kandidaten überein. Hinzu kommt die leere .nojekyll.
- PASS · GitHub Pages meldete [Lauf 50754782842](https://github.com/mabsam51/nutritrack/actions/runs/50754782842), Build 1487946966 und Deployment 8720620586 um 07:51:56 UTC als erfolgreich. Quelle ist prod-pages im Stammverzeichnis.
- PASS · Exakter veröffentlichter Git-Baum unter nachgebildeter PROD-HTTPS-Origin in isoliertem Chromium. Build b010, PROD-Manifest, 64 bytegenau geprüfte Cache-Ressourcen, Offline-Neustart, Vor-Schaltfläche und DB5 mit 13 Stores.
- NOT RUN · Direkter öffentlicher HTTPS-Abruf wegen HTTP 403 am Proxy. Native iPhone-Prüfung von b010 steht aus.

<a id="nt044-b010"></a>
## 0.4.4-b010 · Korrektur der Vor-Schaltfläche

- PASS · Chromium 156.0.8078.79, 320, 375, 390 und 430 CSS-Pixel, hell und dunkel, Standard und Kompakt. „Vor ›“ mit messbarem Abstand. Rahmen getrennt vom Pfeil, mindestens 44 CSS-Pixel Bedienhöhe und zugänglicher Name „Vor“. Tastaturfokus, Aktivierung und deaktivierte Zustände geprüft.
- PASS · Regulärer Wechsel vom exakten PROD-b006-Baum zum b010-Publikationskandidaten auf geteilter isolierter Origin. Neuer Cache, 64 bytegenau geprüfte Ressourcen und Offline-Neustart. DB5 und alle 13 Stores im Datenvergleich identisch. Backupformat 1 und Schutzmechanismen im Quellvergleich unverändert.
- PASS · Laufzeitvergleich mit dem geprüften b009. Nur HTML, CSS, Buildkennung und generierte Versionshistorie geändert. Vollständiger PROD-Baum mit 66 Dateien, einschließlich Lizenz und leerer .nojekyll.
- NOT RUN · Native iPhone-Darstellung von b010. Die technische b009-Evidenz wurde im übrigen Umfang übernommen.

<a id="nt044-b009-test"></a>
## 0.4.4-b009 · TEST-Bereitstellung am 21.12.2026

| Prüfung | Nachweis |
| --- | --- |
| Git und Datenschutz | PASS · GitHub bestätigte je 111 Pfade, Dateimodi und Blob-IDs gegen den jeweiligen lokalen Stand. 110 Dateien zwischen Integration und TEST bytegleich. Nur AP05 Zeile 4 ist in TEST anonymisiert. Alle sechs Originale im Quellbestand unverändert. Neutrale Snapshot-Identität für Autor und Committer, alleiniger Vorgänger der frühere TEST-Stand. Keine Übernahme der Quellhistorie, privaten Sicherungen, Prüfarchive oder Zugangsdaten. |
| GitHub Pages | PASS · [Lauf 50750688830](https://github.com/nutritrack-testing/nutritrack/actions/runs/50750688830), Build 1487878072 und Deployment 8720135955 für `0ee56565abc3dd7ca343042b43caed716aa644c5` erfolgreich um 07:23:49 UTC. Quelle ist main im Stammverzeichnis des TEST-Repositorys. |
| Öffentliche Adresse | NOT RUN · Der Proxy verweigerte den HTTPS-Tunnel mit HTTP 403. Keine direkte Bestätigung der ausgelieferten Bytes über Pages. Die Builddatei aus dem GitHub-Repository entsprach dem geprüften Snapshot. |
| Nachgebildete TEST-Adresse | PASS · Exakter TEST-Git-Stand unter lokaler HTTPS-Origin, frischer Chromium-Kontext 156.0.8078.79. b009, TEST-Kennung und Manifest, aktiver Service Worker, SHA-256 aller 64 Cache-Dateien, DB5 mit 13 Stores, Offline-Neustart, Datenaustausch, Karten-PDF und Handbuch geprüft. |
| Gerät | NOT RUN · Auf dem iPhone TEST-Kennung, Bedienung und Offline-Karte prüfen. Kleine Produktauswahl mit Bildern und Einheiten teilen, beim zweiten TEST-Bestand nach Sicherheitskopie ergänzen und bei Wiederholung die Dublettenerkennung prüfen. |

<a id="nt044-b009"></a>
## 0.4.4-b009 · Lokale technische Prüfung vom 21.12.2026

Isolierte Chromium-Kontexte 156.0.8078.79, ausschließlich synthetische Daten. [Soll und Austauschformat](docs/0.4.4/B007-B009.md). Die Skripte und Bestandsaufnahmen liegen nur im externen Nachweispaket. Bereits belegte, nicht betroffene G1–G4-Funktionen werden übernommen.

| Zuordnung | Ergebnis und Nachweis |
| --- | --- |
| B007-01 bis 05, 07 | PASS · visual.py. 375, 390 und 430 CSS-Pixel, hell und dunkel, Standard und Kompakt. Kopfzeile und Tageswechsel einzeilig, 44 px Bedienhöhe. 75 von 100 auf der 150-%-Skala ergeben radial 150° gegenüber 200° und horizontal 50 % gegenüber 66,67 %. Rechen- und Toleranzfunktionen unverändert. |
| B007-06, 08 | PASS · visual.py und integration.py. KI-Menü, Produkt- und Mahlzeitenauswahl, Massenprompt, Hilfe, Karte und Direkteinstiege. Offline erzeugte Karten-PDF unabhängig geprüft, 85,60 × 53,98 mm und 100 mm mit weniger als 0,01 mm Abweichung. |
| AP11-01 bis 04 | PASS · exchange.py. Getrennte Menüs und Ausgaben für alle Produkte, Kategorie und Einzelauswahl. Unabhängige ZIP-Auswertung mit CRC und SHA-256. Zwei Produkte einschließlich Archiv, drei Nährwertversionen, drei Bilddateien mit Historie. Kein Gefäßfoto, privater Prompt, Favoritenmerkmal, Originaldateiname oder fremder Store. |
| AP11-05 | PASS · Manipulationen an Pfad, Typ, Version, Referenz, ID, Wert, Fremdfeld, Größe, Bildkette, Bildinhalt, Bildtyp, fehlendem Bild und CRC abgewiesen. Austausch und Vollsicherung gegenseitig abgewiesen. Dateigrenze simuliert. |
| AP11-06 bis 08 | PASS · Leerer und befüllter Empfänger, Wiederholung, Namensgleichheit, andere Marke, ID-Kollision, abweichende Versionsfolge, zusätzliche Bilder, Entscheidung und Abbruch, Doppeltipp. Lokaler Bildzähler 88 führte zu Version 89 mit erhaltenem Vorgänger. |
| AP11-09 bis 11 | PASS · Erneuter Inhaltsvergleich unter Schreibsperre, Paralleländerung mit und ohne Revisionswechsel sowie geänderte Bildbytes gleicher Größe erkannt. Injizierte doppelte Bildkennung nach Schreibanforderungen für Produkte und Nährwerte führte zum vollständigen Rollback. Offline-Import mit unveränderten Fremddaten, Vollbackup und Wiederherstellung. |
| AP11-10 | PASS · protection.py. Rezept, Rezeptversion, offener Entwurf mit Bildreferenz und Zielprofil vor und nach Ergänzung identisch. Löschschutz aktiv. Bildpflege erkannte drei Bilder. Suche, Archivierung und Löschplanung gesondert geprüft. |
| AP11-12 und b009 | PASS · integration.py. Acht Such- und Kontextziele, gemeinsames Handbuch mit 19 PDF-Seiten und Stichproben der neuen Inhalte. b006 konnte das Format-1-Vollbackup nach b009-Import prüfen und wiederherstellen. b009 validierte die b006-Sicherung. F-007 sperrte eine konkurrierende Änderung. Offline-Schätzung mit halbem Anteil ergab 100 kcal aus 200 kcal. |
| Update | PASS · Regulärer Wechsel b006 → b009 auf derselben lokalen Origin, 64 von 64 Cache-Ressourcen bytegleich, Offline-Neustart und gleiche Daten aller 13 Stores unter DB5. |
| Vorversuch | FAIL im Testaufbau · Eine vorbereitete HTTP-Verbindung lieferte noch den alten Worker zusammen mit der neuen Builddatei. Dadurch fehlten drei Ressourcen. Protokoll im Nachweis. Nach Auswahl des Verzeichnisses je Anfrage war der Test mit einheitlichem Kandidaten erfolgreich. Keine Änderung der Aktivierungslogik. |
| Offene Prüfgrenzen | NOT RUN · Natives iPhone und Safari, tatsächliches Teilen und Drucken, physische Kontrollmessung, externe KI, native Wiederherstellung, realer Speichermangel und F-008 unter Last nahe 512 MiB. Kein Nachweis einer praktischen Abnahme oder Bereitstellung durch diese lokale Prüfung. |

<a id="nt044-b006-prod"></a>
## PROD-Bereitstellungsprüfung 0.4.4-b006

| Bereich | Ergebnis |
| --- | --- |
| G4 und B006-01 bis B006-09 | PASS im bereits belegten Umfang. Prüfpaket und Notizen zum Altclient-Nachweis, zum DB5-Rundlauf, F-007, Revisionsschutz, Rollback, Schätzung und den PDF-Maßen wurden anhand der gesicherten Dateien geprüft. |
| Direkter Wechsel b012 → b006 | PASS. Isolierter Chromium-Browser, regulärer Service-Worker-Wechsel auf derselben lokalen Origin, DB4 → DB5, alle 13 Stores im Datenvergleich identisch. 61 von 61 Cache-Ressourcen bytegleich. Die Schlusszeile des ursprünglichen Testskripts nennt irrtümlich b005. Die tatsächlich geladenen Buildkennungen im Protokoll und der Quellpfad belegen b012 und b006. |
| PROD-Umgebung | PASS unter nachgebildeter HTTPS-Origin. Build b006, richtiges PROD-Manifest, keine TEST-Kennzeichnung, DB5, Offline-Neustart, Schätzeditor, PDF und Hilfe. |
| Git und Datenschutz | PASS. Alle 63 Pfade, Modi und Blob-IDs gegen GitHub abgeglichen. Der Veröffentlichungsbaum enthält Laufzeitdateien, Bibliothekslizenz und .nojekyll. |
| GitHub Pages | PASS. [Workflow 50675256025](https://github.com/mabsam51/nutritrack/actions/runs/50675256025), Build 1486383986, Deployment 8710829728 für den PROD-Commit erfolgreich. |
| Direkter öffentlicher HTTPS-Abruf | NOT RUN. Proxy blockiert den Verbindungsaufbau mit HTTP 403. Builddatei aus dem GitHub-API-Dateibaum bytegleich. |
| Praktische Prüfungen | NOT RUN. Native iPhone-Migration, Kamera, externe KI und tatsächlich maßhaltiger Druck gemäß Freigabe im Produktivbetrieb prüfen. |

<a id="nt044-b006-test"></a>
## Bereitstellungsprüfung 0.4.4-b006

| Gegenstand | Ergebnis |
| --- | --- |
| Git und Datenschutz | PASS. Freigegebenes Paket, 107 Dateien und Prüfsummen bestätigt. Ein TEST-Snapshot mit neutraler Identität und bisheriger AP05-Anonymisierung. Die übrigen 106 Dateien stimmen mit dem freigegebenen Stand überein. |
| GitHub Pages | PASS. [Workflow 50669209622](https://github.com/nutritrack-testing/nutritrack/actions/runs/50669209622), Build 1486248690 und Deployment 8710069645 bestätigen den TEST-Commit. |
| Öffentlicher HTTPS-Abruf | NOT RUN. Der Umgebungsproxy verweigerte den Verbindungsaufbau mit HTTP 403. Die Builddatei aus der GitHub-API stimmt bytegenau mit dem TEST-Commit überein. |
| Nachgebildete TEST-Origin | PASS. Chromium 156 mit exaktem TEST-Commit. b006, TEST-Kennung, Manifest, DB5 mit 13 Stores, 61 Cache-Ressourcen mit SHA-256-Abgleich, Offline-Neustart, Schätzeditor, Referenzkarten-PDF, Statistik-PDF und Handbuch. |
| Praktische Abnahme | NOT RUN. Native iPhone-Migration, Kamera, externe KI und tatsächlich maßhaltiger Druck stehen aus. |

<a id="nt044-b006"></a>
## 0.4.4-b006 · Gezielte Prüfung

| Gegenstand | Ergebnis |
| --- | --- |
| G4 Vorversuch und Integration | PASS. DB4 auf DB5 mit 13 Stores, Datensätzen und Binärdaten. Blockade, Abbruch, Wiederholung, alte Fenster, erneutes DB4-Öffnen und originaler b005-Wiederherstellungsworker. Unabhängige DB4 lehnt echte DB5-ZIP mit Schätzung ab. |
| Erfassung | PASS. Kamera- und Dateifelder getrennt, zwei Bilder je Gruppe im Chromium-Dateitest, Vorschau und Entfernen, Prompt-Maße und Nutzerhinweise. Ein Gerichtsmodell sowie drei Bestandteile mit enthaltenem Reis, wiederholten Ansichten und geteilter Beilage. Die modellierte Antwort stammt aus dem Test. |
| JSON und Verzehr | PASS. Version, ungültiges JSON, doppelte IDs und negative Werte abgelehnt. Vorschau und Abbruch ohne Datenänderung. Unterschiedliche Prozent- und Grammanteile, 470 kcal, Null, unbekannte und teilweise bekannte Werte, Korrektur einer Buchung bei gleicher ID, doppelter Klick ohne zweite Buchung. |
| Datensicherung | PASS. Tatsächlicher DB5-ZIP-Rundlauf und gültige DB4-ZIP unter DB5. Manipulierte Berechnung abgewiesen, F-007-Sperre, veraltete Revision und Transaktionsrollback. |
| Bericht und Handbuch | PASS. Kennzeichnung im PDF-Anhang, Offline-Export, aktualisiertes Handbuch-PDF und Kontextkapitel. |
| Referenzkarte | PASS. Gemessen 85,6001 × 53,9799 mm. Kontrollstrecke 100,0002 mm und 101 gleichmäßig im Millimeterabstand angeordnete Teilstriche. |
| Offline-Wechsel | PASS. Synthetischer b005→b006-Service-Worker-Wechsel, 61 Ressourcen abgeglichen, Offline-Neustart und migrierte Nutzdaten unverändert. |
| Grenzen | NOT RUN. Externe KI-Analyse, native iPhone-Kamera und Druck bei tatsächlicher Größe, eigene Wiederholung der DB1–DB3-Historienmatrix, echter Speichergrenztest F-008. |

<a id="nt044-b005-test"></a>
## Bereitstellungsprüfung 0.4.4-b005

| Gegenstand | Ergebnis |
| --- | --- |
| Git und Datenschutz | PASS. Freigegebenes Paket, 104 Dateien und Prüfsummen bestätigt. Ein TEST-Snapshot mit neutraler Identität und bisheriger AP05-Anonymisierung. Die übrigen Dateien sind identisch zum integrierten Stand. |
| GitHub Pages | PASS. [Workflow 50640866003](https://github.com/nutritrack-testing/nutritrack/actions/runs/50640866003), Build 1485592653 und Deployment 8706458132 bestätigen den TEST-Commit. |
| Direkter öffentlicher HTTPS-Abruf | NOT RUN. Der Umgebungsproxy verweigerte die Verbindung (HTTP 403). Die Builddatei aus der GitHub-API stimmt bytegenau mit dem TEST-Commit überein. |
| Nachgebildete TEST-Origin | PASS. Chromium 156 mit exaktem TEST-Commit. b005, TEST-Kennung, Manifest, 58 Cache-Ressourcen mit SHA-256-Abgleich, Offline-Neustart, lokale PDF-Erstellung und Handbuch. |
| Praktische Abnahme | NOT RUN. Native PDF-Anzeige, Teilen und Drucken am iPhone ausstehend. |

<a id="nt044-b005"></a>
## 0.4.4-b005 · Gezielte Prüfung der PDF-Berichte

| Bereich | Ergebnis |
| --- | --- |
| B005-01 und B005-05 | PASS. Nur sechs Nährwerte in PDF-Tabellen, Diagrammen, Zielen und Anhang. Historische Aufnahme statt aktueller Produktwerte. Unabhängig erwartete Summen und Mittel bestätigt, darunter 300 und 150 kcal im Wochenfall. Fehlender Wert als Gedankenstrich, echte Null als 0 und bekannte Mindestwerte mit ≥. |
| B005-02 und B005-03 | PASS. Sechs A4-PDFs für Tag, Woche und Monat mit und ohne Optionen sowie leerer Zeitraum und Kombibericht. Diagramme separat abschaltbar. Mehrseitiger Tagesanhang mit 28 Einträgen, wiederholten Tabellenköpfen, Mahlzeit, Datum und Verzehrmengen. Alle Seiten unabhängig gelesen und gerendert. Sichtprüfung repräsentativer Seiten und Kontrolle der Textgrenzen. Historische Zielwerte und Toleranzspannen erhalten. |
| B005-04 | PASS. Geänderter Statistikabschnitt in der gemeinsamen Handbuchquelle und im vollständigen 17-seitigen PDF-Handbuch geprüft. |
| Integration | PASS. Chromium 156 mit frischer isolierter Origin, synthetischen Daten und mobiler Breite. Aktueller Monat ist Standard. Regulärer Wechsel von b004 auf b005, neuer Cache mit 58 bytegleichen Ressourcen, Neustart und Export offline. Dateninhalt aller 13 Stores unverändert. |
| Grenzen | NOT RUN. Native iPhone-PDF-Anzeige, Teilen und Drucken. Die bekannten Grenzen zur nativen Wiederherstellung und F-008 unter echter Speicherlast bleiben offen. Frühere Prüfungen zu den unveränderten Arbeitspaketen wurden nicht wiederholt. |

<a id="nt044-test"></a>
## Bereitstellungsprüfung 0.4.4-b004 · 20.12.2026

| Prüfung | Ergebnis |
| --- | --- |
| Integration | PASS. Komplettpaket und inneres Archiv samt Prüfsummen, 104 Dateien einzeln und Gesamtfingerabdruck bestätigt. GitHub meldet für beide Commits sämtliche Pfade, Modi und Blob-IDs wie lokal. |
| Datenschutz und Snapshot | PASS. Nur die genehmigte AP05-Abweichung. Vorgänger b010 als einziger Elterncommit. Neutrale Identität für Autor und Committer. |
| Pages | PASS. Build, Statusmeldung und Deployment für 4bb6fe5 erfolgreich. GitHub weist auf die Ausführung der für Node.js 20 vorgesehenen Aktion upload-artifact v4 unter Node.js 24 hin. Keine Konfigurationsänderung. |
| Öffentliche HTTPS-Prüfung | NOT RUN im Browser. Proxy verweigert bereits CONNECT mit HTTP 403 für Startseite, Build und Service Worker. Direkter Artefaktabruf ebenfalls verweigert. Builddatei über GitHub-API bytegleich. |
| Simulierte TEST-Origin | PASS. Exakter TEST-Commit lokal per HTTPS, frischer Chromium-Kontext, 390 × 750 Pixel. Build b004, TEST-Kennung, TEST-Manifest, Start, IndexedDB 4 mit 13 Stores, 58 von 58 Cache-Antworten mit SHA-256, Offline-Neustart, Monatsbericht und 16 Kapitel. Der erste Selektor erwartete den zugänglichen Namen ohne Menü-Pfeil. Nach Kontrolle des Namens mit Pfeil war der Aufruf über den sichtbaren Text erfolgreich. Keine App-Änderung. |
| Bestandsschutz | PASS. PROD-Branch, main und develop/0.4.3 unverändert. Keine persönlichen Daten verwendet. Praktische iPhone-Abnahme ausstehend. |

Auf dem iPhone die aktualisierte TEST-App und den Offline-Neustart prüfen. Ein Produkt im Gericht anlegen, Hilfe öffnen und zur Eingabe zurückkehren. Monats- und Wochenbericht kombiniert sowie vollständiges Handbuch als PDF sichern, teilen und Druckvorschau prüfen. Menüwege für Sicherung und KI unterscheiden. Keine probeweise Ersetzung persönlicher Daten.


<a id="nt044"></a>
## 0.4.4-b004 · Integrierte technische Prüfung

Nachtrag zur Vorgängerversion. Der Auftraggeber bestätigt im Gesamtauftrag die erfolgreiche praktische Abnahme der produktiven 0.4.3-b012. Die nachfolgenden automatisierten Ergebnisse betreffen ausschließlich die neue Version.

Isoliertes Chromium 156.0.8078.79 mit synthetischen Datensätzen. Die zugehörigen Skripte und Protokolle liegen im privaten Prüfpaket unter evidence/b004. Vorhandene Nachweise der unveränderten Datenbank, Löschlogik und Worker sind weiter anwendbar. Keine vollständige Wiederholung der früheren Fachtests.

| Bereich | Erwartung, Methode und Beobachtung | Status |
| --- | --- | --- |
| AP-06 | paths.py und edges.py. Bei null Treffern im Tagebuch sowie bei neuen und bestehenden Gerichten und Rezepten genau ein neues Produkt trotz Doppelklick. Menge, Auswahl, Bilder, Entwurf, Gefäß und Verzehr geprüft. Abbruch erhält Eingaben und das zuvor bewusst gespeicherte Produkt. Injizierter Fehler beim letzten Produkt-Schreibaufruf ließ alle Stores unverändert. Versionskonflikt erkannt. Synthetisches Einzel-JSON mit Wechsel auf 100 ml und bewusster Übernahme. Zwischenzeitliche Archivierung sperrt Buchung. | PASS |
| AP-07 | zipcheck.py. Zwei Menüwege, Vollsicherung, Wiederherstellung und synthetisch ergänzte KI-ZIP über die Oberfläche. Vergleich der zwölf exportierten Stores mit ZIP einschließlich Bildbytes. Interne Sicherung und eigener Prompt erhalten. Abgeschnittene ZIP abgelehnt. Sicherheitskopie, Abbruch, F-007-Konflikt, erneute Sicherung und erfolgreicher Import geprüft. | PASS |
| AP-08 | stats.py. Laufender Monat als Standard, Zukunft ausgeschlossen. Leerer Monat, 29.02.2024, 2020-W53 und 2025-W01. Zwei erfasste Tage von sieben mit 200 und 100 kcal ergeben 300 und 150 kcal im Mittel. Bekannte Null für Fett, Eiweißmittel aus einem Tag, 4,5 mg Eisen, frühere Produktangaben, Tagesziel 200 kcal mit Optimalbereich 190–210 und Toleranz 180–220. Diagramme mit Lücken und abwählbare Details. Drei Zeiträume auf sechs Seiten offline. Vergleich aller 13 Stores unverändert. | PASS |
| AP-09 | manual.py und edges.py. 50 Routenzuordnungen ohne fehlende Ziele, Dialoge und vier Editorhilfen, 16 Kapitelsprünge, Suche, Scrollposition, Auswahl und offene Formulare. Offline-Export bei aktiver Suche enthält alle 16 Kapitel. Alle Überschriften und Absätze per Textextraktion gegen die Inhaltsquelle abgeglichen. | PASS |
| PDF | layout.py. Berichts-PDF mit sechs Seiten, Handbuch mit 17 und Langprobe mit 95 Seiten unabhängig geöffnet und gerendert. A4, Seitenzahlen und Inhaltsgrenzen überprüft. Bei mehr als 500 Seiten sicherer Abbruch ohne Datenänderung. | PASS |
| Integration | integration.py. Regulärer Wechsel vom lokalen b012 und vom b010 auf lokal simulierter TEST-Origin mit je einem frischen Profil. 58 von 58 Cache-Antworten nach URL und SHA-256 abgeglichen. Offline-Neustart, Navigation, geschützter Entwurf mit Bild, Historie, Löschblockade und Datenvergleich aller 13 Stores. Je 320 und 390 Pixel, beide Dichten und Farbschemata. DB 4 und Format 1 mit zwölf Stores, Grenzwerte im unveränderten Validator gegengeprüft. | PASS |
| Grenzen | iPhone und Safari, Teilen und Drucken am Gerät, native Wiederherstellung, externer KI-Dienst sowie F-008 bei echter Speicherlast nahe 512 MiB. | NOT RUN |

Keine offene Fehlprüfung im geprüften Umfang. Die technischen Prüfungen ersetzen weder den öffentlichen Deploymentnachweis noch die praktische Abnahme.


<a id="b012"></a>
## 0.4.3-b012 · Gezielte Prüfung B012-01 und B012-02

| Bereich | Ergebnis in isoliertem Chromium 156.0.8078.79 mit synthetischen Daten |
| --- | --- |
| Datum und Verlauf | PASS. Datumsfeld, Reihenfolge Vortag/Heute/Folgetag, Monats- und Jahreswechsel, 29. Februar, schneller Wechsel, Verlauf und Scrollwiederherstellung geprüft. Lokales Datum um 00:15 in Europe/Berlin weicht erwartungsgemäß vom UTC-Tag ab. Tageswerte und Zielanzeige blieben erhalten. |
| Layout | PASS. Screenshots von b011 und b012 bei 320, 375 und 390 CSS-Pixeln, Standard/Kompakt, hell/dunkel, zusätzlich bei 320 Pixeln mit 180 Prozent Schrift. Eine Zeile für Datumsaktionen bei 375 und 390 Pixeln. Umbruch bei großer Schrift. Kein horizontaler Seitenüberlauf in den Stichproben. Mahlzeit, Produktliste und -editor, Gefäßeditor, Rezeptmanager und -editor, Gerichtseditor, Mahlzeitendialog und Großvorschau geprüft. |
| Daten und Schutz | PASS. Inhaltsvergleich aller 13 Stores vor und nach Update und Datumsauswahl. Entwurf blieb verfügbar. Navigationsschutz sperrte den Wechsel bei abgelehntem Verwerfen. Datenbankdefinition, Sicherungslogik, Datenformat und Grenzen sind bytegleich zum Ausgangsstand. |
| Aktualisierung und Offline | PASS. Regulärer Wechsel auf derselben isolierten Origin auf b012, 54 Cache-Ressourcen, Offline-Neustart und Datumswechsel. Separater lokaler Pages-Kandidat unter simulierter PROD-Origin mit b012, PROD-Kennung, Manifest und Offline-Neustart. |

Native iPhone-Prüfung einschließlich System-Datumsauswahl und Eingabezoom sowie öffentliche Bereitstellungsprüfung wurden nicht durchgeführt. Der 16-px-Mindestwert und die Skalierung wurden im Stylesheet geprüft. Die b011-Nachweise zu Wiederherstellung und F-007 werden für die unveränderten Speicherpfade weiterverwendet.

<a id="b011"></a>
## 0.4.3-b011 · Gezielte Abschlussprüfung vom 20.12.2026

Chromium 156.0.8078.79 mit Playwright, frische isolierte Profile, lokaler Server und synthetische Datensätze. Die Testgruppen teilen Abläufe. Der Auftrag verlangt keine vollständige Wiederholungsprüfung der Fachkonzeption. Die Nachweispfade beziehen sich auf das externe Komplettpaket.

| Gruppe | Erwartung, Methode und Beobachtung | Ergebnis |
| --- | --- | --- |
| 1 · Nährwerte | b010 zeigte den pauschalen Text. b011 zeigte bei teilweise bekanntem Salz zusammengeklappt 240 kcal, E 8, KH 36 und F 0. Fehlendes Eiweiß ist bei der betroffenen Summe gekennzeichnet. Unbekannte Ballaststoffe und Fett 0 blieben getrennt. | PASS |
| 2 · Zutaten | b010 behielt „Pas“ in der nächsten Suche. Per Touch im Manager und im Tagebuch mehrfach hinzugefügt. Suche und Menge leer, Einheit g statt der zuvor gewählten EL. Abbruch, Rückkehr aus der Produktanlage, Favoriten, zuletzt verwendete Produkte und vorhandene Werte geprüft. | PASS |
| 3 · Buchung | Bei b010 waren nur Verzehr, Nachschlag, Zeit und Notiz änderbar. In b011 ergaben 2.385 g brutto abzüglich 1.000 g Tara 1.385 g netto. 385 g plus 150 g ergaben 535 g unter unveränderter ID. Alte Tara und Nährwertversion trotz geänderter Stammdaten erhalten. Zutaten entfernt und ergänzt, Menge, Einheit, Name, Bild und Gewicht korrigiert. Separate Einzel-Tara 1.020 g bei 1.500 g brutto, 240 von 480 g und 1,25 von 2,5 Portionen jeweils 250 kcal. | PASS |
| 4 · Vorlagen | Checkbox bereits in b010 erfolgreich. In b011 Buchung mit Vorlage sowie nachträgliche Übernahme mit Doppelauslösung, Öffnen, unabhängige Änderung bis Version 2, Wiederverwendung, Bestätigung und Variante geprüft. Reine Vorlage ohne Referenzgrößen und Texte möglich. Fotos vergrößert. Tagesdaten bei Übernahme unverändert. | PASS |
| 5 · Transaktionen | Zweite DB-Verbindung und veraltete Buchung, Vorlage und Gefäß. Fehlende Zutat, Nährwertversion, Bild und Mahlzeit sowie ungültige Mengen gesperrt. Erzwungene Fehler nach diary.add und diary.put einschließlich vorheriger Rezept- oder Bildschreibanforderungen. Alle 13 Stores nach Abbruch identisch. Bei zwei konkurrierenden Übernahmen genau eine erfolgreich. Abbruch, Archiv, Löschschutz und Erhalt des Entwurfs nach Vorlagenkonflikt geprüft. | PASS |
| 6 · Bestand und ZIP | Wechsel b010 → b011 unter derselben Origin mit allen 13 Stores identisch. Separate b010-ZIP in b011 wiederhergestellt. b011-Vollbackup mit korrigierter Buchung und übernommener Vorlage, zwölf Stores und vier Bildern durch echten Restore und unabhängige CRC-, JSON- und Byteprüfung bestätigt. Lokale Schreibgeneration und interne Sicherung erhalten. F-007 sperrte nachträgliche Änderung bis zur neuen Sicherheitskopie. | PASS |
| 7 · Mobil und offline | 375 × 812 CSS-Pixel, Standard und Kompakt jeweils hell und dunkel ohne horizontales Überlaufen in den Stichproben. Reguläres Update, Neustart und Änderung offline. Getrennter lokaler Pages-Kandidat unter simulierter PROD-Origin mit Manifest, richtiger Kennzeichnung, DB4 und 54 von 54 Cache-Ressourcen. | PASS |

Belege in `evidence/` des Pakets. `repro.log` dokumentiert b010, `integration.log`, `conflicts.log` und `basis.log` die UI- und Transaktionsprüfungen, `vorZIP.json` und `nachZIP.json` die Inhalte einschließlich Blob-Prüfsummen. Technische Schreib- und Restore-IDs ändern sich beim erfolgreichen Restore planmäßig. `forward.log` und `older.log` trennen die Kompatibilitätsrichtungen. Der b010-Prüfer lehnte die neue b011-Test-ZIP wegen der zusätzlichen Datensatzfelder vor dem Schreiben ab. Der Betriebsweg für neue Daten erfordert b011 oder einen kompatiblen Nachfolger. Ältere Vollsicherung getrennt erhalten.

NOT RUN für b011 sind öffentliche TEST- und PROD-Prüfung, native Safari- und iPhone-Prüfung einschließlich nativer Wiederherstellung sowie F-008 unter tatsächlicher Speicherlast nahe 512 MiB. Keine persönliche Datenbank verwendet. Die bisherigen Nachweise zu G1 bis G3, Migration, Schutzmechanismen und Größenlimits gelten für unveränderte Pfade weiter.

<a id="bildvorschau-b010"></a>
## b010 · Aktuelle Produktvorschau im Tagebuch

Der Auftraggeber nahm den nachgewiesenen technischen Prüfumfang vollständig ab. Gezielte Prüfung für AP01-13, AP01-15, AP01-16 und G1-E10. Chromium 156.0.8078.79 und Playwright, isolierter Browserkontext und lokaler HTTP-Server, ausschließlich synthetische Daten.

| Prüfung | Beobachtung |
| --- | --- |
| Altbestand ohne Bildfeld | b009 zeigte den Platzhalter. b010 zeigte das gültige aktuelle Produktbild mit sichtbarer Kennzeichnung und beschrifteter Großvorschau. |
| Historischer Bezug, fehlendes historisches Bild, explizites null | Historisches Bild mit abweichenden Pixelwerten hatte Vorrang. Fehlende historische Datei und explizites null ergaben je einen Platzhalter. |
| Fehler und Gerichtsfoto | Fehlendes Produkt, fehlende Bilddatei, fehlende aktuelle Bildkennung, fremdes Eigentum, falscher Bildtyp und unlesbare Bildbytes ergaben je einen neutralen Platzhalter. Das gespeicherte Gerichtsfoto blieb sichtbar. |
| Änderung am Lebensmittel | Ein gezielt geänderter aktueller Bildbezug wurde nach erneutem Öffnen angezeigt. Die Anzeige selbst schrieb keine Daten. |
| Aktualisierung und Offline-Neustart | b009 erkannte den installierten, wartenden Worker. Nach dem Schließen aktivierte sich der neue Worker. 54 Ressourcen im einzigen App-Cache für b010. Dieselben Anzeigefälle und die Großvorschau offline bestanden. |
| Datenintegrität | Gleichheit aller 13 Stores inklusive Blob-Hashes und Tagesbilanz (1133 kcal, 220 g Kohlenhydrate, 22 g Fett) vor Wechsel, nach Anzeige und nach Offline-Neustart. |

Beim ersten Prüfansatz verhinderten der Testselektor und anschließend die lokale Bereitstellung im Testserver eine belastbare Aussage zur Aktivierung. Der endgültige Aufbau mit expliziter No-Store-Auslieferung bestätigte den Wechsel mit unverändertem Service-Worker-Code. Die reguläre Migrations- und Backupmatrix aus b009 wurde wiederverwendet. Praktische native Wiederherstellung und F-008 bleiben offen. Die Cloud-Klarstellung zu b009 steht im [Projektstatus](PROJEKTSTATUS.md).

<a id="g3"></a>
## G3 · V4-01 bis V4-08 · isolierter Nachweis und lokale Abschlussprüfung b009

**Technisch bestanden und im nachgewiesenen Umfang abgenommen.** Getrennter Versuch `0.4.3-v4-probe`, danach lokale Übernahme als `0.4.3-b009`. Die Nachweise liegen im Archiv unter `worktree/trial/` und `worktree/b009/`. Skripte und synthetische Quellen liegen eine Ebene darüber. Chromium 156.0.8078.79, Playwright, 375 × 812, frische Browserkontexte auf lokalen Loopback-Ports. Je Versuch gleiche Origin für parallele Builds oder zeitlich aufeinanderfolgende Updates. Für parallele Clients getrennte URL-Pfade ohne aktiven Service Worker, für Updates reguläre Registrierung und Aktivierung. Keine echte Benutzermigration.

| Gruppe | Prüfanspruch und Methode | Tatsächliches Ergebnis im lokalen b009 | Beleg |
| --- | --- | --- | --- |
| V4-01 | Neuinstallation und DB1/2/3 auf DB4 bringen und erneut öffnen. Schema, Datensätze, Binärinhalte und lokale Daten vergleichen. | PASS. DB1 von 21 auf 22 nur durch Erstanlage der Generation. DB2 und b001 jeweils 22 unverändert. b008 mit 27 Datensätzen, fünf Bildern, Entwurf, Rezeptversionen, unbekannten Feldern und interner Sicherung inhaltsgleich. 13 Stores mit id ohne Indizes. | migrate.log, Bestandsdateien vor/nach/erneut |
| V4-02 | Bestehende Altfenster, bereits begonnene und verzögerte Schreibvorgänge, Mahlzeitenlöschung über die alte Oberfläche, Rücksetz- und Bildworker, erneutes Öffnen. | PASS. 0.4.2-b006 sowie 0.4.3-b001/b007/b008 jeweils mit zwei Fenstern. Laufender Schreibvorgang erhalten. Altverbindung meldet InvalidStateError, erneutes Öffnen VersionError. Keine Änderung durch die späteren Versuche. | legacy.log, completed/up und saved/after-attempts |
| V4-03 | Gesperrte, unterbrochene und fehlerhafte Upgrades ohne Teiländerungen. | PASS. Verbindung offen gehalten, Worker abgebrochen, Schlüsselverletzung nach vorläufigem Schreiben ausgelöst. Reale Transaktionsabbrüche. Vor und nach den Fehlern identische DB3, erfolgreicher Neuversuch. Fehlende und fehlerhafte Generation abgewiesen. | fail.log |
| V4-04 | Zwei echte DB4-Vollsicherungen mit offenem Entwurf auf unabhängigen alten Installationen anbieten. | PASS. Mit fünf Bildern und ohne Bild je vier alte Builds, frisch und befüllt. 16 Ablehnungen durch die Originaldialoge vor Sicherheitskopie oder Ersetzung. Alle Bestände unverändert. | bis-F007.log, DB4-Bilder.zip und DB4-ohne-Bild.zip |
| V4-05 | Gültige ZIP-Dateien per Anwendung und Worker einlesen, Inhalte separat in Python vergleichen. Fehler und konkurrierende Änderung provozieren. | PASS. Sieben Wiederherstellungen aus DB1, DB2, DB3 (b001/b007/b008) und DB4 (beide Varianten). Zwölf Stores samt Binärinhalten identisch zur Quelle. Lokale Generation und interne Archive erhalten, Wiederherstellungskennung erneuert. Elf widersprüchliche Manifestvarianten abgelehnt. F-007 sperrt nach Einstellungswechsel, neue Sicherheitskopie ermöglicht Wiederherstellung. | bis-F007.log, load-*.json, archives.py |
| V4-06 | Verwaister Entwurf in DB3, DB4 und DB3-ZIP. Separate Gegenprobe am Worker. | PASS. DB3 bleibt DB3, DB4 verweigert Freigabe, ZIP und direkter Schreibversuch abgewiesen. Diagnose nennt Entwurfsname, ID, Datum und Mahlzeitenkennung. Daten unverändert. Ein Entwurf vor erstmaligem Speichern des Tages mit zulässiger Standardkennung bleibt verwendbar. | fail.log, zipfinal.log |
| V4-07 | Reguläre Updates von b001 und 0.4.2-b006, Offline-Neustart, Buchung, ZIP und Wiederherstellung. | PASS. Beide Male wartender Worker und Aktivierung, 54 Cache-Ressourcen, Bestand vor/nach Wechsel und offline gleich. Jeweils Gericht mit 56,5 kcal gebucht und offline einschließlich Sicherheitskopie wiederhergestellt. | update.log |
| V4-08 | Bestände, sechs Originaldokumente, Änderungen, Build, Matrix, Referenzen und Sicherungen prüfen. | Technische Prüfung bestanden. Arbeitsstand und Belege getrennt gesichert. Prüfsummen und Entpackvergleich stehen im externen Verifikationsprotokoll. Der Auftraggeber hat die dauerhafte externe Ablage bestätigt. | audit.log, delta.diff, refs.log und Paketprotokoll |

**Gezielte Anschlussprüfungen.** Die echte KI-Massenmaske exportierte und importierte eine DB4-ZIP nach simulierter Ergänzung einer Maßeinheit. Sicherheitskopie, persönlicher Prompt und die Nutzdaten der Eingabe-ZIP geprüft. Der technische Eintrag lastBackupExport entstand erst nach dem Export und gehört daher nicht zu dessen Inhalt. Kein externer KI-Dienst. Die Löschplanung sperrte sowohl unbekannte Abhängigkeiten als auch separat einen offenen Entwurf ohne solche Fremddaten. Eine simulierte ZIP-Größe von 512 MiB plus einem Byte verhinderte die Freigabe im regulären Export. Die übrigen Größen- und Exportnachweise PL-B007-02 und der Rezeptdialog PL-B007-03 wurden aus b008 übernommen.

**Protokollgrenzen.** Der b009-Lauf bis-F007.log endete nach den bestandenen V4-04/05, weil die defekte Test-ZIP zu diesem Zeitpunkt noch fehlte. zipfinal.log belegt die anschließende gezielte Fortsetzung mit dieser Datei. In targeted.log folgt auf den erfolgreichen KI-Test eine zu enge Erwartung des Prüfskripts. Die unbekannten Einträge in mealTemplates und importQueue sperrten die Löschung bereits vor der Entwurfsprüfung. guard.log trennt beide Fälle und weist jeweils unveränderte Bestände nach. Keine Anwendungskorrektur für diese beiden Prüfabläufe.

**Grenzen.** Das Ergebnis gilt für Nutzer der geprüften Altversionen nach erfolgreicher Migration und für unveränderte DB4-ZIPs. Keine nachträgliche Sperre alter DB3-ZIPs, keine Garantie gegen beliebigen Fremdcode oder absichtlich umetikettierte Sicherungen. Bei abgebrochener Migration bleibt der alte Bestand grundsätzlich für die alte Version erreichbar. Keine weiteren Altzugriffe zulassen. Rohdaten bewahren und die Projektleitung vor einer Rettung oder Reparatur entscheiden lassen. Native Safari-/iPhone-PWA-Wechsel, Betriebssystemabbruch und tatsächliche Speicherlast nahe 512 MiB (F-008) bleiben offen. Keine vollständige Wiederholungsprüfung, keine Veröffentlichung.

## Historische Nachweise bis b008

<a id="abschlusspruefung-b008"></a>
## Abschlussprüfung PL-B007-01 bis PL-B007-03 · 0.4.3-b008

Anlass ist die projektseitige Bewertung vom 19.12.2026. Nur diese drei Punkte. Wiederverwendet wurden die synthetische Rundlauf-ZIP und die Nachweise 7–10 zu Aktualisierung, ZIP, UNKNOWN-Sperre, Löschplanung und Rollback. Die folgende Dialogprüfung ergänzt die früher offene Bedienprüfung für den Rezeptfall. Chromium 156.0.8078.79, Playwright, frische isolierte Kontexte, lokale Loopback-Origin http://127.0.0.1:3000/, nur synthetische Daten. Belegdateien im separaten Nachweisarchiv.

### PL-B007-01 · FAIL · Abnahmeblocker

Erwartet ist der Schutz einer leeren Mahlzeit mit offenem Entwurf. Die unveränderten b001-Dateien aus TEST-Snapshot `6e85c0c0ab86e01acf3bcf2700b9b569ab58953d` wurden lokal unter /legacy/ ausgeliefert, b007 unter /. Verschiedene Pfade ermöglichen absichtlich parallele Builds mit gleicher Origin und derselben NutriTrackDB. Dies prüft die Schreibpfade bei Koexistenz. Es ist keine Aussage darüber, wie häufig ein regulärer Service-Worker-Wechsel diese Situation erzeugt.

- **legacy.py, pl01-7.log.** Bereits gespeicherter synthetischer Tag, vier leere Mahlzeiten. b007 speicherte den Entwurf zur ersten Mahlzeit ohne Änderung der Tagesrevision. Der ursprüngliche b001-Rücksetzworker sperrte einen vorher vorbereiteten Tageslöschplan wegen geänderter preparations. Auch b007 changeDiary wies das Entfernen ab. Nach beiden Sperren alle 13 Stores unverändert. Über die b001-Oberfläche mit Bestätigung sank die Mahlzeitenzahl von vier auf drei, sowohl im geöffneten als auch im neu gestarteten Altfenster. Der Entwurf blieb gespeichert. Erneutes Speichern in b007 scheiterte mit „Mahlzeit des Entwurfs fehlt.“ Keine pauschale Aussage über alle Worker.
- **transfer.py, pl01-8.log.** Nach Offline-Neustart aus nutritrack-shell-0.4.3-b008 echte Vollsicherung mit Entwurf ohne Bilder, 2.724 Byte im Versuch. Separate frische Installation mit b001-Modulen für Prüfung, Sicherheitskopie und Wiederherstellung per Worker. Sie akzeptierte Format 1 mit DB 3. Danach löschte b001 über die Oberfläche eine von sechs Mahlzeiten. b008 erkannte den verwaisten Entwurf und verweigerte die Freigabe einer neuen ZIP.
- b001 und b007 verwenden dasselbe database.js. Eine gültige Generation und restoreId belegen keine fachliche Kompatibilität. b001 prüft in changeDiary keine preparations. Höhere Tagesrevisionen schützen nicht vor erneut geöffneten Altclients. Neue Protokollregeln allein in b008 würden den unveränderten b001-Code nicht verpflichten. Keine neue DB-Version, keine Änderung der Generation und keine automatische Reparatur.

### PL-B007-02 · b007 FAIL, b008 PASS im geprüften Umfang

**export.py, pl02-7.log und pl02-8.log.** Erwartet ist die Freigabe zum Speichern nur nach erfolgreicher Wiederherstellungsprüfung. Originale b007-Rundlauf-ZIP mit Rezept, Entwurf und fünf PNG über die Restore-Module eingelesen. Im Menü die Vollsicherung erstellt. Gültige ZIP-Dateien beider Builds heruntergeladen und unabhängig in Python CRC und alle Nutzdateien außer dem jeweils neu erzeugten Manifest bytegleich zur Quelle bestätigt. Zwölf exportierte Stores, Format 1, DB 3. In b008 umfasste die Datei im Versuch 17.762 Byte.

Simuliert wurden einzeln eine gemeldete Blob-Größe von 536.870.913 Byte und eine überschrittene entpackte Größe im ZIP-Verzeichnis. Zusätzlich wurden ein ZIP-CRC manipuliert und in der synthetischen DB eine Entwurfsreferenz ungültig gemacht. b007 zeigte viermal „ZIP bereit“. Die heruntergeladene Sicherung mit falschem Mahlzeitenbezug wies der echte Restore ab. b008 blockierte alle vier Fälle ohne Download, Teilen oder geänderten Exportvermerk. Nach jedem Fehler blieben alle 13 Stores unverändert. Der Offline-Export gelang ebenfalls. Das Auslesen kostet zusätzlich Arbeitsspeicher. F-008 bleibt für reale Last und Gerätegrenzen offen. Keine vollständige Wiederherstellung jeder erzeugten Datei und kein Lasttest mit 512 MiB.

### PL-B007-03 · PASS für Rezeptlöschung

**dialog.py, pl03-8.log.** Auf DEV über Rezepte → Penne → Löschen. Erwartet wurden vollständige Vorschau und Bestätigungszwang. Sichtbar waren Stufe 3, ein Rezept und zwei Versionen. Ausführen blieb vor gültiger Sicherung und bis zur Bestätigung von Ablage und Umfang gesperrt. Drei echte Downloads im Prüflabor mit Herkunfts-, Inhalts- und CRC-Kontrolle. Eine frühere Testskriptprüfung der leeren Checkbox erfolgte irrtümlich nach deren Aktivierung und wurde vor das Setzen verlegt.

1. Abbruch nach vollständiger Bestätigung. Vorher und nachher identischer 13-Store-Bestand.
2. Nach Sicherung und Bestätigung in einem zweiten Fenster den Favoritenstatus geändert. Worker meldete „Inhaltsabweichung in recipes.“ Alle 13 Stores einschließlich dieser Änderung blieben erhalten.
3. Neu geladen, Umfang erneut geprüft, aktuelle Sicherung erzeugt, heruntergeladen und bestätigt. Nur das Rezept und zwei Versionen entfielen. Die lokale writeId wechselte. Alle übrigen Inhalte einschließlich fünf Bildern, Entwurf, Tagebuch und interner Sicherung blieben erhalten. Kein Werksreset.

Keine persönliche Datenbank, Geräteprüfung, externe KI-Ausführung, Veröffentlichung oder vollständige Regression. Die früheren Nachweise und noch offenen Geräteprüfungen bleiben gültig.

## Integration 0.4.3-b007

Prüfungen im getrennten Arbeitsbereich mit Playwright und Chromium 156.0.8078.79, frischen Profilen, zufälligen Loopback-Ports und synthetischen Daten. Die Anwendung klassifiziert diese Origins korrekt als UNKNOWN. Keine Verwendung einer persönlichen DEV-, TEST- oder PROD-Datenbank. Nummern im Nachweisarchiv entsprechen den unten genannten Abläufen. Die Meilensteine 2–6 sind unter „Lokale Prüfung“ am Ende dieses Dokuments protokolliert. Das sind gezielte Gruppen mit gemeinsamen Testabläufen, keine Einzelabnahmen aller 208 Positionen.

| Ablauf | Erwartung, Methode und Ergebnis |
| --- | --- |
| 7 · Integration | Echter b001-Service-Worker, identische lokale Origin, b007 bereitgestellt, regulär auf Aktualisierung geprüft, Meldung zum Schließen abgewartet, letztes Fenster geschlossen und neu geöffnet. Nur Cache nutritrack-shell-0.4.3-b007 aktiv. Alt-Snack und vorhandene Produkte erhalten. Ein Einzelprodukt und zwei Zubereitungen in einer Mahlzeit ergeben im synthetischen Beispiel 718,05054 kcal. Zwei Rezeptversionen, eine Vorlage und unveränderte Zielkopie mit 2.100 kcal. Vorschau, Produkterfassung aus Entwurf und Rückkehr, offline neu gestartet, Rezept und unvollständigen Entwurf geöffnet. Vollsicherung und separater Export mit fünf realen PNG-Binärdateien. CRC und Exportprüfsummen zusätzlich in Python geprüft. PASS. |
| 8 · Datenintegrität | Echte ZIP-Wiederherstellungen der b001-Prüfarchive aus DB 1, 2 und 3 sowie des gemischten b007-Bestands. Inhaltsvergleich über Worker, inklusive Binärvergleich der zwölf exportierten Stores, unveränderte lokale Generation und interne Sicherung, neuer Restore-Kontext. Schreibversuch mit altem Kontext abgewiesen. Änderung am Entwurf nach Sicherheitskopie sperrte Restore (F-007). Neun manipulierte ZIPs abgewiesen: Produkt, Nährwertinhalt, Mahlzeit, Foto-ID, Größe, Bildkette, Versionsbezug, Verzehr, Tara. PASS. |
| 8 · E-031 | Die veraltete Löschvorschau wurde nach paralleler Änderung abgewiesen. Echte Ausführung des Transaktionsworkers mit synthetischen Daten unterhalb der Bedienebene. Rezept, Gefäß und Entwurf separat gelöscht. Geteiltes Bild, Tagebuch, frühere Tara und Ziele blieben erhalten. Tagebuchbild und unbekannte Kategorie sperrten die Produktlöschung, unabhängige Momentaufnahme blieb nach zulässiger Produktlöschung verwendbar. PASS. |
| 9 · Import | Eine synthetisch ergänzte ZIP über die KI-Massenerfassungsmaske und den bestehenden Sicherheitskopie- und Bestätigungsablauf eingelesen. Ergänzte Einheit, persönlicher Prompt, Dichte, Bildverweise und offener Entwurf erhalten. Speichergruppen 1 PROD, 2 GEF, 2 GER, keine Anomalien. Archivierte Zutat erst nach Bestätigung verwendet, Variante eigenständig, archiviertes Rezept nicht verwendbar. Aktualisierung während der Bearbeitung gesperrt. Rücksetzoberfläche auf unbekannter Origin gesperrt. PASS, keine externe KI. |
| 10 · Parallelität | Reales IndexedDB. Veraltete Vorlagenaktualisierung abgewiesen, einmalige Zubereitung möglich. Konkurrierende Buchungen sowie Entwurfsänderungen jeweils genau einmal erfolgreich. Künstlicher Fehler nach Ausgabe des Entwurfs-Löschauftrags. Rücknahme aller Schreibaufträge per Vergleich aller zwölf exportierten Stores belegt. Werksreset im Plan auf Stufe 5, kein tatsächlicher Werksreset. PASS. |
| 11 · Darstellung | 320 CSS-Pixel kompakt und dunkel, 390 Standard und hell. Mahlzeiten, Plusdialog, Rezeptansicht und Editor ohne horizontales Dokument-Scrollen. Weitere Abläufe bei 375 Pixeln. PASS für Chromium. |

Anlass für gezielte Nachprüfungen waren die geänderte Referenzprüfung, gemeinsam genutzte Fotos sowie das Risiko teilweiser Schreibvorgänge. Beim ersten Bildtest sperrte ein temporärer Verarbeitungshinweis die Löschplanung pauschal. Seit b004 wird dieser Hinweis nicht als fachliches Bildfeld gespeichert. Im Prüfharness wurden Auswahl und Sichtbarkeit von Dialogen präzisiert. Der Konfliktnachweis aus Ablauf 10 wurde vor der getrennt ausgeführten Darstellungsprüfung protokolliert.

Die beiden 512-MiB-Grenzen, Migrationsabbruch und Ablehnung von DB-v2-Clients sind übernommene b001-Nachweise. Keine erneute Lastprüfung, kein erzwungener Betriebssystemabbruch. Keine Aussage zu älteren 0.4.3-Zwischenbuilds als sicheren Rückfallversionen. Die bestehenden Sicherheitsstufen bleiben bestehen. Der neue Löschweg wurde als Plan, Worker und gesperrte Oberfläche auf UNKNOWN geprüft. Der komplette interaktive Löschablauf auf einer freigegebenen Origin ist offen.

**Noch am Gerät:** Nach gesonderter TEST-Freigabe eine vorhandene Installation mit externer Sicherung aktualisieren, eine Altbuchung und ein Foto ansehen, eine Zubereitung nach App-Wechsel offline fortsetzen und die Darstellung mit Tastatur sowie die native Kamera prüfen. Eine vollständige Sicherung und Wiederherstellung nur mit entbehrlichem Testbestand durchführen. Bei blockierter Migration schließen und neu starten, niemals Bestände löschen. Keine pauschale Wiederholung früherer Abnahmen.

Die fachlichen Abnahmekriterien stehen im [Pflichtenheft](PFLICHTENHEFT.md). Dieser Testplan enthält reproduzierbare Prüffälle und die Nachweise der einzelnen Entwicklungsstände. Die bei der früheren Dokumentationskonsolidierung ergänzten Fälle wurden damals nicht ausgeführt. Historische Prüflisten gelten für den jeweiligen Stand und begründen keine Wiederholungspflicht.

## Integration 0.4.3-b001

Der Auftraggeber nahm den nachgewiesenen technischen Prüfumfang am 19.12.2026 ab. Die Projektleitung führte keine neuen funktionalen Tests aus. Native Safari- und iPhone-PWA-Prüfungen bleiben ausstehend. [Abnahme und Grenzen](PROJEKTSTATUS.md#technische-abnahme-und-git-freigabe-vom-19122026)

Die zehn Gruppen wurden am integrierten lokalen Stand mit Playwright in Chromium 156.0.8078.79 und frischen Browserkontexten auf getrennten Loopback-Ports außerhalb der bestehenden DEV-Origin ausgeführt. Die Umgebungserkennung liefert dort erwartungsgemäß UNKNOWN. Ausschließlich synthetische Daten. Der reguläre App-Wechsel nutzte dieselbe Origin für beide Builds. Die Gruppen teilen Abläufe und beinhalten gezielt ausgelöste Fehler. Sie sind keine Anwenderabnahme. Die nachfolgenden historischen Befunde gelten jeweils für den damaligen Stand.

| Gruppe | Verfahren und Soll | Beobachtung | Ergebnis |
| --- | --- | --- | --- |
| T-B001-01 | Original b006 befüllen, mit b001 auf v3 öffnen, Schema und alle Inhalte einschließlich Bilder, interner Sicherung, Historien und Zähler vergleichen. | 22 Datensätze in 13 Stores unverändert. SHA-256 der kanonischen Daten vor und nach dem Upgrade sowie nach Altzugriffen gleich, siehe unten. | PASS |
| T-B001-02 | Neue Datenbank und b004 mit v1 direkt öffnen. Nur die fehlende technische Generation darf hinzukommen. | Neuinitialisierung mit 13 Stores und einem lokalen Datensatz. Bei v1 unveränderte Nutzdaten und neue Generation. Schlüsselpfad überall id, keine Indizes oder automatischen Schlüssel. | PASS |
| T-B001-03 | Upgrade blockieren, Worker unterbrechen, Transaktion nach Löschanforderung abbrechen, ungültige Generationen prüfen und erneut öffnen. | Kein verspäteter Wechsel nach Blockierung, v2 nach Abbruch vollständig erhalten, erneuter Wechsel erfolgreich. Zwei beschädigte v2-Varianten abgewiesen. Fehler wurden injiziert, die IndexedDB-Transaktionen liefen tatsächlich. | PASS |
| T-B001-04 | Original b006 mit zwei offenen Fenstern und beiden Schreib-Workern sowie beim Neustart gegen v3 prüfen. DB-3-ZIP mit PROD- und NW-Bildern auf unabhängiger v2-Installation auswählen. | Laufende Alttransaktion vor Wechsel abgeschlossen. Spätere Schreibversuche gesperrt, beim Wiederöffnen VersionError. Frischer und befüllter Altclient lehnten das ZIP vor der Sicherheitskopie ab. | PASS |
| T-B001-05 | Gültige ZIP aus b004, b006 und b001 zulassen, falsche Versionen, Pfade, CRC, Tabellen, IDs, Referenzen, Bildgrößen und Größenüberschreitungen abweisen. | Alle drei Quellen angenommen. 15 ungültige Fälle abgelehnt, Ziel unverändert. Für beide Grenzen von 512 MiB wurden Größenangaben simuliert. | PASS |
| T-B001-06 | ZIP erzeugen, prüfen und wiederherstellen, alle zwölf exportierten Stores und Binärdaten unabhängig vergleichen. | Drei ZIP mit je vier Binärdateien und 7.833, 7.835 bzw. 7.836 Byte, erneuter v3-Rundlauf erfolgreich. Lokale Generation und interne Sicherungen erhalten. | PASS |
| T-B001-07 | F-007 mit geänderter Einstellung, Rückänderung, gleich großem geänderten Bild und direktem Schreiben ohne Revisionswechsel reproduzieren. Zwei Restores starten. | Veraltete Kopien jeweils gesperrt, alle 13 Stores nach Ablehnung unverändert. Nach neuer Sicherung genau ein paralleler Restore erfolgreich. KI-Maske verlangte neue Sicherung und Bestätigung. Simulierter Ausfall von FileReaderSync sperrte die Übernahme. | PASS |
| T-B001-08 | Veraltete Bearbeitungen, konkurrierende Einstellungen, alte Fenster und Worker nach Restore oder Reset, fehlerhafte Schreibanforderungen und Nachkontrolle prüfen. | Konflikte bei Tag, Produkt trotz gleichen Zeitstempels, Design, Bildprofil und Prompt abgefangen. ConstraintError nach Löschanforderungen und erzwungene Abweichung der Restore-Nachkontrolle hinterließen keine Teiländerungen. | PASS |
| T-B001-09 | Internes Vollarchiv, Historien, Löschabhängigkeiten, Versionszähler und Generation an den betroffenen Daten- und Worker-Schnittstellen prüfen. | Internes ZIP bytegleich und erneut lesbar. Ungeklärte Abhängigkeiten sperrten die Produktlöschung. Zulässige Löschung erhielt unabhängiges Tagebuch, Einstellungen samt Zählern und Ziele. Bild-Worker mit gültigem Kontext erfolgreich. Synthetischer Werksreset wechselte die Generation. | PASS |
| T-B001-10 | Update b006 auf b001 über den Service Worker, Offline-Neustart, Sicherung und Restore, Navigationsschutz, KI-Bearbeitung einer ZIP, Versionshistorie, Syntax und vollständiger Dateivergleich. | Wartezustand und Aktivierung mit Cache `nutritrack-shell-0.4.3-b001`, Daten erhalten, Offline-Restore erfolgreich. Ungespeicherter Prompt geschützt. Synthetisch ergänzte Einheit übernommen, persönlicher Prompt erhalten. 47 Historieneinträge, Syntax und neue Änderungen ohne Befund. Zum Quellenvergleich siehe unten. | PASS |

**Integritätsnachweis.** Die Bestandsprüfsumme aus T-B001-01 lautet `b72af6a8e165f34ac4d3f70e0cca1b46697bcc417f27e0453009e0aeb165557c`. Der externe Prüfsatz enthält 79 unabhängig nachgerechnete Bestandsaufnahmen. Für Binärfelder wurden Länge, MIME und SHA-256 der Bytes erfasst. ZIP-Prüfung mit Python einschließlich CRC und Zuordnung der Binärfelder zu den Datensätzen. Die Messwerte gelten für die synthetischen Testdateien.

**Zusatzfall zu T-B001-07.** Ein unverändert gespeichertes File konnte beim ersten Versuch den Vergleich mit dem Blob aus Format 1 fälschlich sperren. Nach Ergänzung der lokalen Vergleichsmetadaten wurde der unveränderte Fall erfolgreich wiederhergestellt. Eine nachträgliche Namensänderung blieb gesperrt. Die Vorprobe ist im separaten Nachweis als solche gekennzeichnet.

**Quellenvergleich.** Gegen die genehmigte Dokumentationsbasis gibt es keine neuen Leerzeichenfehler. Der vollständige Vergleich gegen den älteren 83-Dateien-Stand meldet vier Zeilen mit abschließenden Leerzeichen in den unverändert übernommenen Originalquellen AP05 (Zeilen 3 und 4) und Gesamtplanung (73 und 81). Die Git-Objektkennungen bestätigen den übernommenen Wortlaut. Keine automatische Bereinigung.

**Offene Prüfungen.** Safari und installierte iPhone-PWA mit blockiertem Versionswechsel, erneutem Öffnen, Offline-Verfügbarkeit, echter Dateiauswahl und externer Ablage prüfen. Native Speichergrenzen, Abbruch des gesamten Betriebssystemprozesses, große Bestände nahe 512 MiB und echte externe KI-Verarbeitung sind ungeprüft. Keine Prüfung persönlicher oder veröffentlichter Daten, keine erneute Vollabnahme der Löschoberfläche oder anderer unbeteiligter Funktionen.

## Änderungsbezogene Prüf- und Teststrategie

Für künftige Stände gilt dauerhaft der [verbindliche Entwicklungsprozess](AGENTS.md#verbindlicher-entwicklungsprozess). Der Auftraggeber behält die endgültige Entscheidung und Abnahme. Entwicklung, Commit, Push, Bereitstellung, Merge und PROD-Freigabe bedürfen weiterhin seiner ausdrücklichen Genehmigung im jeweiligen Umfang.

| Schritt | Vorgehen und Nachweis |
|---|---|
| Prüfbedarf bestimmen | Nur neue oder geänderte Funktionen und die unmittelbar betroffenen Schnittstellen und Abhängigkeiten prüfen. Unberührte Abnahmen bleiben gültig. Keine routinemäßigen Wiederholungen oder Vollregressionen. Bei reinen Dokumentationsänderungen entfallen funktionale Tests. |
| Technisch prüfen | Codex übernimmt die erforderlichen Prüfungen, insbesondere diejenigen, die ChatGPT nicht selbst durchführen kann. Die ChatGPT-Projektleitung vergleicht die Nachweise mit den genehmigten Anforderungen und entscheidet, ob sie ausreichen. |
| Zusätzliche Prüfung begründen | Nur bei konkretem Fehlerhinweis oder begründetem technischem Risiko den Umfang erweitern. Den Anlass und die Notwendigkeit der zusätzlichen Prüfung ausdrücklich protokollieren. |
| Freigegebenen Stand bereitstellen | Nach erfolgreicher technischer Prüfung und ausdrücklicher Genehmigung in TEST bereitstellen. Die Bereitstellungsprüfung beschränkt sich auf Dateistand, Version und Zielumgebung. |
| Praktisch nutzen | Der Auftraggeber nutzt TEST im Alltag und wählt Stichproben selbst. Umfangreiche manuelle Pflichtlisten entfallen als Standard. Technisch ausreichend belegte Fälle muss er nicht wiederholen. |
| Spätere Fehler behandeln | Befund erfassen, bewerten und priorisieren. Nach gesonderter Freigabe gezielt korrigieren und die betroffene Änderung nach dieser Strategie prüfen. Neue Erweiterungswünsche ändern frühere Abnahmekriterien und Ergebnisse nicht rückwirkend. |

Eine manuelle Prüfung nur für eine klar abgegrenzte Frage anfordern und die Notwendigkeit erklären. Zulässige Gründe sind eine wichtige technisch nicht ausreichend prüfbare Funktion, ein konkretes Problem, das nur am tatsächlichen Gerät überprüfbar ist, oder ein relevanter offener Befund, den der Auftraggeber selbst bestätigen muss.

## Vorbereitung und Protokoll

- Testdaten in einem getrennten Browserprofil anlegen. Für den ZIP-Rundlauf ein zweites Profil oder Gerät mit separatem Speicher verwenden. Vor einem Update den Ausgangsstand dokumentieren.
- Bei lokaler Ausführung die Einrichtung aus der [README](README.md) verwenden und den gewählten Port während aller Prüfungen und Aufrufe beibehalten.
- Für technische Prüfungen Datum, sichtbare App-Version, belegte Commit- oder Build-Referenz, Umgebung, Gerät, Betriebssystem, Browser, Installationsmodus, Testdaten, Soll, Ist und Abweichungen festhalten, soweit verfügbar. Den Status je Fall als bestanden, fehlgeschlagen, blockiert oder nicht ausgeführt angeben.
- In Entwicklungs- und Abnahmeberichten den tatsächlichen Umfang ausweisen. Quellcodeanalyse, ausgeführte technische Prüfungen, simulierte Bedingungen, Bereitstellungsnachweise, Rückmeldungen, praktische Stichproben und ungeprüftes Geräteverhalten getrennt dokumentieren. Nur vom Auftraggeber selbst ausgeführte oder ausdrücklich als geprüft bestätigte Fälle als manuell geprüft ausweisen. Eine Rückmeldung allein belegt keine vollständige Prüfung.
- Wiederverwendete Nachweise mit Herkunft nennen. Anforderungen, Teilvergleiche und bereits belegte Fälle nicht als zusätzliche neue Tests zählen. Tatsächliche Abnahmeentscheidungen im [Changelog](CHANGELOG.md) festhalten.

## Historische Regressionen und Dokumentationslücken

Die historischen Ergebnisse bleiben ihren damaligen Programmständen zugeordnet. Das Changelog führt die Gesamtabnahme auf 0.3.4.11 mit 18/18 sowie die beiden Gruppen zu 0.3.4.17 mit 19/19 und 76/76, zusammen 95/95. Die OCR-Prüfungen dieser Stände sind historische Nachweise. Für 0.3.4.18 ist die erfolgreiche manuelle Nutzerabnahme vom 04.12.2026 dokumentiert. Die Commit-Zuordnung bleibt offen.

Im Repository fehlen die vollständigen historischen Einzelprotokolle mit Testschritten, Ausgangsdaten, gerätebezogenen Details und Einzelergebnissen, soweit sie über die im Changelog erfassten Gruppen und Angaben hinausgehen. Für 0.3.4.18 fehlt zudem der Nachweis, welcher Build auf dem Abnahmegerät lief. Die folgenden Fälle sind zusätzliche Prüfungen und übernehmen keine historischen Ergebnisse.

## Ergänzende Prüfungen

| ID und Gegenstand | Ausgangsdaten und Schritte | Erwartetes Ergebnis |
| --- | --- | --- |
| EP-01 – Manuelles Produkt | Produkt mit Basis 100 g, Eiweiß 20,5 und leerem Zuckerfeld anlegen. Speichern, App neu öffnen und Produkt bearbeiten. | Produkt und Basis bleiben erhalten. Eiweiß bleibt numerisch 20,5. Zucker bleibt unbekannt. |
| EP-02 – Produkt- und Nährwertbilder | Zwei unterstützte JPEGs als Produkt- und Nährwertbild speichern. Nährwertbild durch ein drittes JPEG ersetzen und speichern. Früheren Stand in der Historie öffnen, wieder zuordnen und speichern. Produkt erneut öffnen. | Die Bildtypen bleiben unabhängig. Die Historie zeigt beide Nährwertbildstände. Die gewählte Zuordnung und die Originalbilder bleiben verfügbar. |
| EP-03 – Kontrollierte KI-Übernahme | Bei einem Produkt mit 10 g Fett und leerem Zuckerfeld eine schema-konforme Antwort mit 12 g Fett und 4 g Zucker auf gleicher Basis einfügen. „Nur neue Werte“ wählen, bestätigen und speichern. Separat eine Antwort mit negativem Wert und einen Basiswechsel prüfen. | Der vorhandene Fettwert bleibt bei „Nur neue Werte“ erhalten. Zucker wird nach der bestätigten Übernahme und Speicherung ergänzt. Negativwerte werden abgelehnt. Ein Basiswechsel erfolgt erst nach Auswahl und Bestätigung. |
| EP-04 – Archivieren und Löschen | Ein Testprodukt mit Bildern und zwei Nährwertversionen archivieren, im Archiv öffnen und wiederherstellen. Löschvorschau prüfen, einmal abbrechen, danach bestätigt löschen. Ein zweites Produkt als Kontrollbestand verwenden und anschließend ein weiteres Produkt anlegen. | Archivierung und Wiederherstellung erhalten die Produktdaten. Abbruch erhält den Bestand. Die bestätigte Löschung entfernt das ausgewählte Produkt samt eigenen Daten. Das Kontrollprodukt bleibt erhalten und der gelöschte LM-Code wird im laufenden Bestand nicht erneut vergeben. |
| EP-05 – ZIP-Rundlauf | Testbestand einschließlich Bildern, Historien und Einstellungen exportieren. In einem zweiten Kontext prüfen und nach Sicherheitsbackup und Bestätigung wiederherstellen. Anschließend eine beschädigte Kopie des ZIP auswählen. | Der wiederhergestellte Bestand stimmt in den geprüften Merkmalen überein. Das beschädigte ZIP wird abgelehnt. Der vorhandene Bestand bleibt erhalten. |
| EP-06 – Offline und Update | Einen Bestandsdatensatz in einer installierten PWA anlegen. Vom dokumentierten Vorgänger-Build auf den Release-Kandidaten aktualisieren. Nach vollständiger Shell-Installation offline neu starten und das Produkt erneut öffnen. Eine manuelle Eingabe und eine vorbereitete KI-JSON-Antwort lokal prüfen. | Die erwartete App-Version wird angezeigt. Produkt und Bilder bleiben verfügbar. Manuelle Eingabe und lokale KI-JSON-Prüfung funktionieren offline. |
| EP-07 – Mobile Bedienung | EP-01 und EP-02 auf dem iPhone durchführen und Kamera, Fotomediathek sowie Dateien-App getrennt protokollieren. Auf Android und Desktop die verfügbaren Einstiegswege separat prüfen. | Die unterstützten Eingabewege, Speichervorgänge und Vorschauen funktionieren im jeweils geprüften Kontext. Einschränkungen werden mit Gerät, Browser und Dateiformat festgehalten. |
| TB-01 – Historische Tagebuchwerte | Nach Verfügbarkeit des Tagebuchs einen Eintrag mit einem Nährwert-Snapshot anlegen. Das verknüpfte Produkt ändern, archivieren und dauerhaft löschen. Die historische Auswertung nach Neustart und ZIP-Rundlauf erneut prüfen. | Tagebucheintrag, historische Nährwerte und darauf beruhende Statistik bleiben unverändert. Bis zur Tagebuchimplementierung ist der Fall blockiert. |

## Prüfpunkte aus der technischen Bestandsaufnahme

Die Einordnung gibt den Stand der Bestandsaufnahme wieder. F-004 ist seit der manuellen Abnahme am 05.12.2026 fachlich abgenommen. F-005 bis F-009 bleiben offen und sind nicht zur Bearbeitung freigegeben. Die bestätigten historischen Fehler F-001 bis F-003 und ihre Schließungen stehen im [Changelog](CHANGELOG.md).

| ID und Gegenstand | Einordnung | Prüfung und gegebenenfalls offene Entscheidung |
| --- | --- | --- |
| F-004 – Schutz ungespeicherter Eingaben bei Hauptnavigation | Statischer Befund | Produktname und Bild im Editor ändern, ohne zu speichern. Über die Hauptnavigation zu „Heute“ wechseln und zurückkehren. Mit „Zurück zur Produktliste“ und „Abbrechen“ vergleichen. Festhalten, welche Eingaben erhalten bleiben und wann der Schutzdialog erscheint. |
| F-005 – Herkunft nach manuellen und KI-gestützten Änderungen | Statischer Befund und offene fachliche Entscheidung | KI-Werte übernehmen und speichern. Einen Wert manuell korrigieren, andere beibehalten. In einem zweiten Durchlauf „Keine“ wählen und den Übernahmevorgang bestätigen. Herkunft, Versionsdaten und optionale Stammdaten vergleichen. Granularität der Herkunft und Umfang von „Keine“ fachlich klären. |
| F-006 – Plausibilität des endgültigen Nährwertdatensatzes | Statischer Befund und offene fachliche Entscheidung | Bei gleicher Basis 5 g Kohlenhydrate im Bestand behalten. Aus einer in sich plausiblen KI-Antwort mit 10 g Kohlenhydraten und 8 g Zucker nur den Zucker übernehmen. Vorschau, Bestätigung und gespeicherten Endstand prüfen. Regeln für Warnungen und Sperren im kombinierten Enddatensatz fachlich klären. |
| F-007 – Sicherheitsbackup bei parallelen Änderungen | Technisches Risiko | Zwei Fenster im selben Testprofil öffnen. In A das Sicherheitsbackup erstellen, in B anschließend einen Datensatz ändern und in A den Restore fortsetzen. Prüfen, ob die Änderung erkannt wird und ob sie im Sicherheitsbackup enthalten ist. Den gewünschten Schutz bei Paralleländerungen festlegen. |
| F-008 – Backup-Größenbegrenzung und Speicherbedarf | Technisches Risiko | Mit künstlichen Bildbeständen Archivgröße, entpackte Größe, Speicherbedarf sowie Export- und Restore-Ergebnis bei zunehmendem Umfang erfassen. Die aktuelle Restore-Grenze von jeweils 512 MiB für Archivgröße und entpackte Größe berücksichtigen. Gerätegrenzen und erwartetes Verhalten bei Überschreitung bleiben offen. |
| F-009 – Konservative Löschsperre | Bewusst gewählte Übergangslösung, kein bestätigter Fehler | Mit isolierten Testdaten die Löschung bei leerem und bei nichtleerem abhängigen Store vergleichen. Die konservative Sperre bei nichtleerem Store entspricht der aktuellen Vorgabe. Die gezielte Referenzprüfung wird relevant, sobald die abhängigen Datenmodelle fachlich definiert sind. |

## 0.3.4.19 – Manuelle Abnahme

Die folgenden 59 Fälle halten die ursprünglichen Prüfkriterien fest. Das manuelle Abnahmeergebnis vom 05.12.2026 steht am Ende dieses Abschnitts. Die technischen Durchläufe dokumentieren den jeweiligen historischen Stand.

### Vorbereitung

In einem isolierten Browserprofil den freigegebenen Teststand öffnen. Zwei künstliche Produkte anlegen. Ein Produkt dient als unveränderter Kontrollbestand. Dem anderen Produkt ein Produktbild, ein Nährwertbild, eine frühere Bildversion, Basiswerte und ein Portionsgewicht zuordnen. Testbilder mit bekannter Originalauflösung im Hoch- und Querformat verwenden. Eine gültige Produkt-KI-Antwort gemäß dem vorhandenen Prompt mit einem neuen Wert vorbereiten. Für unabhängige Fälle den Editor frisch öffnen. Änderungen zwischen Fällen bewusst speichern oder verwerfen. Vor Offline-Fällen Service-Worker-Aktivierung und vollständige Shell-Installation abwarten. Persistenz und Historien bei Bedarf mit dem Ausgangsbestand oder einem ZIP-Export vergleichen.

### A – F-004 Navigationsschutz

| ID | Schritte und erwartetes Ergebnis |
| --- | --- |
| A-01 | Heute und Menü öffnen. Beide zeigen Version 0.3.4.19. |
| A-02 | Bestehendes Produkt ohne Eingabe öffnen und verlassen. Kein Schutzdialog. |
| A-03 | Neues Produkt ohne Eingabe öffnen und verlassen. Kein Schutzdialog. |
| A-04 | Namen ändern, exakt zurücksetzen und verlassen. Kein Schutzdialog. Auch eine Bildzuordnung wegnehmen und auf das ursprünglich zugeordnete Bild zurückstellen. |
| A-05 | Notiz ändern und Heute antippen. Der Schutzdialog erscheint. |
| A-06 | Notiz ändern und Produkte antippen. Der Schutzdialog erscheint auch im bereits aktiven Bereich. |
| A-07 | Notiz ändern und Rezepte antippen. Der Schutzdialog erscheint. |
| A-08 | Notiz ändern und Statistik antippen. Der Schutzdialog erscheint. |
| A-09 | Notiz ändern und Menü antippen. Der Schutzdialog erscheint. |
| A-10 | Mit geänderter Notiz Rezepte wählen und „Speichern“ bestätigen. Nach erfolgreicher Speicherung öffnet Rezepte. |
| A-11 | Produkt aus A-10 erneut öffnen. Die gespeicherte Notiz stimmt mit der Eingabe überein. |
| A-12 | Eine weitere Notiz eingeben, Statistik wählen und „Verwerfen“ bestätigen. Statistik öffnet. |
| A-13 | Produkt aus A-12 erneut öffnen. Die vor dem Verwerfen gespeicherte Notiz ist unverändert. |
| A-14 | Mehrere Felder bearbeiten und beim Verlassen „Weiter bearbeiten“ wählen. Alle Eingaben bleiben erhalten. Dialogschließen bzw. Escape zusätzlich prüfen. |
| A-15 | Neues Produkt ohne Namen und einmal mit ungültigem Portionsgewicht verlassen, „Speichern“ wählen. Editor und Eingaben bleiben erhalten. Einen Speicherausfall nur im isolierten technischen Test provozieren. |
| A-16 | Zwei Hauptnavigationsziele schnell nacheinander antippen und die Dialogaktion „Speichern“ doppelt betätigen. Ein Dialog, ein Speichervorgang und das zuerst gewählte Ziel. |
| A-17 | Produktbild auswählen, ohne zu speichern, und navigieren. Dialog erscheint. „Weiter bearbeiten“ erhält das Bild. |
| A-18 | A-17 mit einem Nährwertbild wiederholen. |
| A-19 | Einen KI-Wert bewusst ins Formular übernehmen, ohne das Produkt zu speichern. Navigation löst den Dialog aus. „Weiter bearbeiten“ erhält den Wert. |
| A-20 | Portionsgewicht bearbeiten und navigieren. Der Dialog erscheint und der Wert bleibt bei Abbruch erhalten. |
| A-21 | Zusatznährstoff bearbeiten und navigieren. Der Dialog erscheint und erhält die Eingaben bei Abbruch. |
| A-22 | Neues Produkt teilweise ausfüllen und navigieren. Der Dialog erscheint. |
| A-23 | Ausgangshistorie öffnen, Bildänderungen im Editor verwerfen und Historie erneut prüfen. Die gespeicherten Versionen bleiben unverändert. |
| A-24 | Zurück-Schaltfläche bei unverändertem Produkt und nach einer Bearbeitung prüfen. Die Rückkehr und der Schutzdialog funktionieren wie vorgesehen. |
| A-25 | Suchtext, Filter und Sortierung wählen, einen Treffer bearbeiten und zurückkehren. Die drei Einstellungen und die Trefferliste bleiben erhalten. |
| A-26 | Eingaben ändern, Design umschalten und erneut prüfen. Editor und Eingaben bleiben erhalten und es erscheint keine Schutzabfrage. |
| A-27 | Nach vollständiger Installation offline neu öffnen, Produkt bearbeiten und navigieren. Dialog und Rückkehr funktionieren offline. |
| A-28 | Kontrollprodukt nach den Schreib- und Verwerffällen erneut öffnen und mit dem Ausgangsstand vergleichen. Es ist unverändert. |
| A-29 | ZIP-Export aus dem Menü erstellen und herunterladen. Archiv lässt sich öffnen und enthält den Testbestand mit Originalbildern und Historien. |
| A-30 | Gültiges KI-JSON einfügen, ohne es zu prüfen oder zu übernehmen. Navigieren. Dialog und „Weiter bearbeiten“ schützen den Text. |
| A-31 | KI-Vorschau öffnen, Auswahl verändern und navigieren. Nach „Weiter bearbeiten“ bleiben Text, Vorschau und Auswahl erhalten. |
| A-32 | Mit offener KI-Vorschau navigieren und „Speichern“ wählen. Hinweis erscheint, Editor bleibt und persistierte Produktdaten bleiben unverändert. |
| A-33 | Mit offenen KI-Arbeitsdaten navigieren und „Verwerfen“ bestätigen. Beim erneuten Öffnen ist der Entwurf leer. Gespeicherte Produktdaten bleiben unverändert. |

### B – E-001 Bildvorschau

| ID | Schritte und erwartetes Ergebnis |
| --- | --- |
| B-01 | Ein Thumbnail in der Produktliste antippen, anklicken und per Tastatur aktivieren. Das Overlay öffnet. Archiv, Editor und die vorhandene Vorschauaktion der Historie zusätzlich prüfen. |
| B-02 | Ein Original mit deutlich mehr als 144 Pixeln laden. Die Vorschau zeigt die Originalauflösung als Quelle. |
| B-03 | Aktuelles Produktbild in Liste und Editor öffnen. Auch ein neu ausgewähltes, noch ungespeichertes Bild prüfen. Jeweils wird das passende Original dargestellt. |
| B-04 | Aktuelles Nährwertbild und eine noch nicht gespeicherte Nährwertdatei im Editor öffnen. Jeweils wird das passende Bild dargestellt. |
| B-05 | Ein Hochformat- und ein Querformatbild öffnen und das Fenster drehen. Das Seitenverhältnis bleibt erhalten. |
| B-06 | Beide Formate bei schmalem und breitem Viewport öffnen. Das vollständige Bild ist initial ohne Beschnitt sichtbar. |
| B-07 | Overlay über X schließen. Vorschau verschwindet, Ausgangsansicht und Scrollposition bleiben erhalten. |
| B-08 | Außerhalb des Bilds antippen oder klicken. Das Overlay schließt. |
| B-09 | Auf Desktop Escape drücken. Das Overlay schließt und die Bedienung kehrt zum Auslöser zurück. |
| B-10 | Ein Listenthumbnail öffnen und schließen. Editor und Bildzuordnung werden dadurch nicht ausgelöst. |
| B-11 | Historisches Bild öffnen und schließen. Bildhistorie, Versionen und Zuordnung mit dem Ausgangsstand vergleichen. Sie sind unverändert. |
| B-12 | Jeweils mit leerem Änderungsstand und mit geändertem Formular eine Vorschau öffnen und schließen. Keine neue Änderung entsteht und die vorhandene Eingabe bleibt erhalten. |
| B-13 | Jeweils in Hell und Dunkel ein Bild öffnen und schließen. Abdunklung und Schließen bleiben bedienbar. |
| B-14 | Nach vollständiger Installation offline öffnen. Gespeicherte Bilder lassen sich weiterhin vergrößern und schließen. |

### C – E-002 Zurück-Schaltfläche

| ID | Schritte und erwartetes Ergebnis |
| --- | --- |
| C-01 | Editor öffnen. „Zurück zur Produktliste“ ist am Anfang sichtbar. |
| C-02 | Zur Formularmitte scrollen. Die Schaltfläche bleibt sichtbar und bedienbar. |
| C-03 | Zum Formularende scrollen. Die Schaltfläche bleibt sichtbar und bedienbar. |
| C-04 | Ein ungespeichertes neues Produkt öffnen und scrollen. Es gibt eine dauerhaft sichtbare Zurück-Schaltfläche. |
| C-05 | Ein gespeichertes Produkt öffnen und scrollen. Die Schaltfläche bleibt erreichbar. |
| C-06 | Schmalen und breiten Bildschirm prüfen, Felder fokussieren und beide Dialogtypen öffnen. Felder bleiben durch Scrollen erreichbar, Dialoge liegen über der Zurück-Schaltfläche. |
| C-07 | Auf einem echten Gerät ein Eingabefeld fokussieren und die Bildschirmtastatur einblenden. Die Schaltfläche und das fokussierte Feld bleiben durch Scrollen erreichbar. |
| C-08 | Feld ändern oder offene KI-Daten einfügen, weit scrollen und Zurück wählen. Der gemeinsame Schutzdialog öffnet. |
| C-09 | In C-08 „Weiter bearbeiten“ wählen. Scrollposition und Eingaben bleiben erhalten. |
| C-10 | Suchtext, Filter und Sortierung setzen, einen Treffer bearbeiten, scrollen und Zurück wählen. Der vorherige Listenzustand wird wiederhergestellt. |
| C-11 | In Hell und Dunkel durch den Editor scrollen. Die Schaltfläche bleibt lesbar und erreichbar. |
| C-12 | Offline den Produkteditor öffnen und scrollen. Schaltfläche und Schutzdialog funktionieren. |

### Automatisierter technischer Durchlauf zur Testversion

Playwright mit Chromium 156 unter Linux, Desktop-Viewport 1120 × 840 und mobiler Viewport 390 × 700 mit Touch-Emulation. Getrennte Browserkontexte, künstliche Produkte und Bilder, lokaler HTTP-Server auf Port 3000. Die mobile Emulation stellt keinen iPhone- oder iOS-Safari-Test dar.

| Prüfpunkte | Technischer Status |
| --- | --- |
| A-01 bis A-33 | Alle bestanden. |
| B-01 bis B-14 | Alle bestanden. |
| C-01 bis C-06, C-08 bis C-12 | Alle bestanden. |
| C-07 | Blockiert. Native Bildschirmtastatur auf echtem Gerät erforderlich. |

58 von 59 Fällen ausgeführt und bestanden, 0 fehlgeschlagen, 1 blockiert, 0 weitere nicht ausgeführt. Zum Zeitpunkt dieses technischen Durchlaufs stand die manuelle Ausführung aller 59 Fälle aus.

Zusätzlich geprüft wurden die Rücknahme einer Bildzuordnung zum ursprünglichen Bild ohne Rückfrage, fokussierte Felder und modale Dialoge bei sichtbarer Editorleiste, Originalvorschau eines noch ungespeicherten Nährwertbilds, Archivvorschau bei Größenwechsel, Escape als Abbruch des Schutzdialogs und unveränderte Daten bei erzwungenem IndexedDB-Schreibabbruch. Ein isolierter Versionswechsel von 0.3.4.18 auf 0.3.4.19 erhielt Produkte, Nährwerte, Herkunft, Portionsgewicht, Originalbilder, Bildversionen und Einstellungen. Offline-Neustart, Service-Worker-Cachewechsel, ZIP-Export und die Prüfung auf unerwartete JavaScript- und Konsolenfehler waren erfolgreich.

### Korrekturprüfung P-01 und P-03 auf Basis von c1898e0

Die Ergebnisse des ursprünglichen Durchlaufs bleiben oben dokumentiert. Die folgenden Ergebnisse gehören zum korrigierten lokalen Arbeitsstand von 0.3.4.19. Verwendet wurden Playwright und Chromium 156 unter Linux, Desktop und mobile Touch-Emulation, getrennte Browserkontexte sowie künstliche Produkte und Bilder. Verzögerte Reads, verspätete Bildprüfergebnisse und der Lesefehler wurden im Test kontrolliert erzeugt.

| ID | Schritte und erwartetes Ergebnis | Desktop | Mobil emuliert |
| --- | --- | --- | --- |
| P01-01 | IndexedDB-Leseabschluss anhalten und endgültig zur Liste zurückkehren. Sofort erscheint der Ladezustand, das Formular ist aus dem DOM entfernt. | Bestanden | Bestanden |
| P01-02 | Während des angehaltenen Listenabrufs „Heute“ wählen. „Heute“ bleibt aktiv, auch nachdem der Abruf fortgesetzt wurde. | Bestanden | Bestanden |
| P01-03 | Den alten Abruf nach dem Wechsel abschließen. Die aktuelle Ansicht bleibt erhalten und der alte Editor erscheint nicht erneut. | Bestanden | Bestanden |
| P01-04 | Die alte Zurück-Schaltfläche mehrfach betätigen. Es startet nur ein Listenabruf. | Bestanden | Bestanden |
| P01-05 | Den ersten Listenabruf mit einem Lesefehler beenden. Die verständliche Fehlermeldung erscheint, der Editor bleibt geschlossen, die Hauptnavigation ist bedienbar. | Bestanden | Bestanden |
| P01-06 | Notiz ändern, zum Formularende scrollen, Zurück und dann „Weiter bearbeiten“ wählen. Notiz und Scrollposition bleiben erhalten. | Bestanden | Bestanden |
| P01-07 | Im Rückkehrdialog „Speichern“ doppelt betätigen und den Listenabruf anhalten. Die Liste öffnet genau einmal und die Notiz ist gespeichert. | Bestanden | Bestanden |
| P03-01 | Bildprüfung anhalten, über die Hauptnavigation den Schutzdialog öffnen und „Weiter bearbeiten“ wählen. Nach Freigabe erscheint das ausgewählte Bild im offenen Editor. | Bestanden | Bestanden |
| P03-02 | Bildprüfung anhalten, mit Ziel „Heute“ verwerfen und den alten Abschluss auslösen. Die Vorschau wird im verworfenen Editor nicht nachträglich aktualisiert. | Bestanden | Bestanden |
| P03-03 | Bildprüfung und Listenabruf anhalten, Zurück und „Verwerfen“ wählen. Den alten Bildabschluss auslösen. Der Ladezustand bleibt sichtbar und die verworfenen Daten erscheinen nicht erneut. | Bestanden | Bestanden |
| P03-04 | Im kombinierten Fall nach dem alten Abschluss die abgetrennte Speichern-Schaltfläche betätigen und das Produkt erneut öffnen. Das verworfene Bild fehlt, keine neue Bildversion wird gespeichert. | Bestanden | Bestanden |
| P03-05 | Vor und nach den Verwerffällen die gespeicherten Produkte, Nährwertversionen, Bildzuordnungen und Bild-Blobs vergleichen und beide Historienstände öffnen. Der Bestand bleibt unverändert. | Bestanden | Bestanden |
| P03-06 | Nach abgebrochenem Verlassen erneut eine Bilddatei auswählen und die Prüfung abschließen. Die neue Auswahl erscheint in der Vorschau. | Bestanden | Bestanden |
| P03-07 | Objekt-URLs beim Prüfen, Anzeigen und Verwerfen protokollieren. Nach normalem Abschluss sind Prüf- und Vorschau-URL freigegeben. Nach Abbruch ist die Prüf-URL bereits vor dem simulierten verspäteten Abschluss freigegeben und es entsteht keine Vorschau-URL. | Bestanden | Bestanden |

Erneuter regulärer Durchlauf in beiden Ansichten: A-01 bis A-33, B-01 bis B-14, C-01 bis C-06 und C-08 bis C-12 bestanden. Insgesamt 58 von 59 regulären Prüfpunkten bestanden, 0 fehlgeschlagen, C-07 wegen fehlender nativer iPhone-Tastatur weiterhin blockiert. Alle 14 Zusatzprüfpunkte bestanden. P-02 bestand erneut: Eine erneut geöffnete und geänderte Auswahl blieb geschützt, Speichern bei offener Auswahl war gesperrt und ausdrückliches Verwerfen der KI-Arbeitsdaten erhielt zuvor übernommene Formularwerte und deren Herkunft beim Speichern.

ZIP-Export, Offline-Neustart nach Service-Worker-Aktivierung und der isolierte Versionswechsel von 0.3.4.18 auf den korrigierten Stand bestanden. Das IndexedDB-Schema blieb auf Version 1. Produkte, Nährwerte, Herkunft, Portionsgewicht, Originalbilder, Bildversionen und Einstellungen blieben beim Versionswechsel erhalten.

Zum Zeitpunkt der technischen Korrekturprüfung standen die manuelle Nutzerabnahme und die fachliche Abnahme von F-004 aus. Für eine erneute Geräteprüfung einen frischen Test-Browserkontext oder eine separate Test-Origin nutzen, wenn am Gerät bereits ein früherer Build mit derselben App- und Cache-Version installiert war.


### Fachliche Gesamtabnahme am 05.12.2026

Abgenommen wurde der Snapshot `9bfe0185505ab93deccd856acaefbea1bb0dbcde` aus `nutritrack-testing/nutritrack` mit dem Git-Tree `aca3a9a5f6b563e9a44e9baf5837661222f7cbd5`. Der zugehörige Quellcommit ist `1b5e4ad042b28df34110764e3f03f9f7bb2dd580`.

| Gruppe | Zeitpunkt | Manuelles Ergebnis |
| --- | --- | --- |
| F-004 | 05.12.2026, 12:28 Uhr | A-01 bis A-33: 33/33 uneingeschränkt bestanden. Keine Feststellungen. Fachlich abgenommen. |
| E-001 | 05.12.2026, 18:14 Uhr | B-01 bis B-14: 14/14 uneingeschränkt bestanden. Keine Feststellungen. Fachlich abgenommen. |
| E-002 | 05.12.2026 | C-01 bis C-06 und C-10 bis C-12: 9 uneingeschränkt bestanden. C-07 bis C-09: 3 ausdrücklich akzeptierte Abweichungen. Fachlich abgenommen mit Abweichungen. |

**Gesamtergebnis:** 59 bewertet, 56 uneingeschränkt bestanden, 3 Abweichungen ausdrücklich durch den Auftraggeber akzeptiert. Keine freigabeblockierenden Fehler. Fachliche Gesamtabnahme erteilt. Die anschließende Produktivfreigabe und Veröffentlichung sind im [Changelog](CHANGELOG.md#produktivrelease-03419--07122026) dokumentiert.

| Kennung | Prüfpunkt | Akzeptierte Feststellung |
| --- | --- | --- |
| E-002-A01 | C-07 | Bei eingeblendeter nativer iPhone-Tastatur verschwindet die Zurück-Schaltfläche zeitweise beziehungsweise lässt sich beim Scrollen verschieben. Nach dem Schließen der Tastatur erscheint sie wieder. |
| E-002-A02 | C-08 | Die Zurück-Schaltfläche ist erst nach dem Schließen der Tastatur wieder erreichbar. Anschließend erscheint der Schutzdialog ordnungsgemäß. |
| E-002-A03 | C-09 | Nach dem Schließen der Tastatur und dem Navigationsablauf ist das zuvor verwendete Eingabefeld nicht mehr aktiv. Die ursprüngliche Schreibmarkenposition wird nicht wiederhergestellt. Das Feld muss erneut angewählt werden. Die Erhaltung der Scrollposition wurde hierbei nicht erneut ausdrücklich bestätigt. |

Der Auftraggeber akzeptiert diese drei Abweichungen für 0.3.4.19. Eine Nachbesserung vor der Produktivfreigabe ist dafür nicht erforderlich. Die technische Ursache ist offen. Die Beobachtungen belegen keine allgemeine iOS-Eigenschaft. Die ursprünglichen Prüfkriterien oben gelten als Referenz für eine spätere optionale Optimierung.

### Technische Nachweise zur Testbereitstellung

Die historischen automatisierten Ergebnisse bleiben maßgeblich für den damaligen Prüflauf: 58/59 regulär und 14/14 Korrekturprüfungen P-01 und P-03, zusammen 72/73. P-02 bestand separat. C-07 war in der Automatisierung blockiert. Die spätere Prüfung auf einem echten iPhone ist im manuellen Ergebnis mit akzeptierter Abweichung dokumentiert.

| Zusätzlicher Nachweis | Ergebnis |
| --- | --- |
| Snapshot-Funktionstests | 13/13 bestanden |
| Datentrennung | 6/6 bestanden |
| PWA-Installationsprüfung | 13/13 bestanden |
| Abnahmevorbereitung | 10/10 abgeschlossen |

Die getrennten lokalen Datenspeicher auf Produktiv- und Test-Origin wurden praktisch geprüft. Die separate Test-PWA wurde installiert. Offline-Nutzung und Persistenz wurden erfolgreich geprüft. Die Adressen der beiden Systeme stehen in der [README](README.md).

### Produktive Funktionsprüfung am 07.12.2026

Der Auftraggeber führte die Prüfung nach der erfolgreichen Aktualisierung der bestehenden Produktiv-PWA auf 0.3.4.19 manuell durch. Geprüfter Produktivstand war der veröffentlichte Merge-Commit `b77fa5f6a4cd881bb4c9bd68ab75ba7eef18d040`.

| ID | Prüfgegenstand | Ergebnis |
| --- | --- | --- |
| PR-01 | Versionsnummer | Bestanden |
| PR-02 | Lebensmitteldatenbank | Bestanden |
| PR-03 | Stichprobenprüfung der Nährwerte | Bestanden |
| PR-04 | Portionsgewichte | Bestanden |
| PR-05 | Produkt- und Nährwertbilder | Bestanden |
| PR-06 | Bild- und Nährwerthistorien | Bestanden |
| PR-07 | Vergrößerte Bildvorschau | Bestanden |
| PR-08 | Dauerhaft sichtbarer Zurück-Button ohne eingeblendete Tastatur | Bestanden |
| PR-09 | Schutz ungespeicherter Eingaben | Bestanden |
| PR-10 | Datenintegrität nach Verwerfen | Bestanden |
| PR-11 | Suche, Filter, Sortierung und Favoriten | Bestanden |
| PR-12 | Offline-Funktion | Bestanden |
| PR-13 | Neue vollständige Datensicherung nach Aktualisierung erstellt und extern gespeichert | Bestanden |
| PR-14 | Datentrennung zwischen Test- und Produktivsystem | Bestanden |

**Ergebnis:** 14/14 bestanden. Keine Feststellungen. Der Release ist abgeschlossen. PR-08 bezog sich auf die Bedienung ohne eingeblendete Tastatur. Die akzeptierten Abweichungen E-002-A01 bis E-002-A03 und der historische automatisierte Status von C-07 bleiben bestehen.

## Kompakter Prüfplan für 0.3.4.20

Nur isolierte Browserprofile und synthetische Lebensmittel, Bilder und ZIPs verwenden. Den alten Referenzstand für den Updatepfad auf derselben isolierten Origin starten, bevor auf den neuen Stand gewechselt wird. PRODs und TESTs Adressen in Browserautomation ausschließlich mit lokal ausgelieferten Dateien simulieren.

| ID | Prüfung |
| --- | --- |
| T01 | Startseite mit Version, Build und Umgebung |
| T02 | Kanonische PROD-Adresse |
| T03 | Kanonische TEST-Adresse |
| T04 | Loopback-DEV und UNKNOWN einschließlich falschem Host, Port oder Pfad |
| T05 | PROD-Kopfbereich, App-Name und ursprüngliches Design |
| T06 | TEST-Kennzeichnung auf allen fünf Hauptseiten |
| T07 | TEST-Kennzeichnung und Zurück-Button im gescrollten Produkteditor |
| T08 | Kennzeichnung im hellen und dunklen Design |
| T09 | Manifest, App-Namen und Symbole. Native neue iPhone-Installation separat prüfen. |
| T10 | ZIP-Namen je Umgebung, einschließlich erkennbarer Kollisionen |
| T11 | Format-1-Manifest mit deklarativer Herkunft, Zeit, Version und Build |
| T12 | Restore eines mit dem alten Programm erzeugten Format-1-ZIPs |
| T13 | ZIP-Rundlauf mit dem neuen Stand |
| T14 | Herkunftswarnungen und Zielumgebung |
| T15 | Restore abbrechen und Bestand mit dem Ausgangszustand vergleichen |
| T16 | Update von 0.3.4.19 mit vorhandenem Bestand |
| T17 | Lebensmittel anlegen, bearbeiten und wiederfinden |
| T18 | Synthetische KI-Antwort prüfen und ausgewählte Werte übernehmen |
| T19 | Bildzuordnungen, Originalvorschau und Historien |
| T20 | Navigationsschutz für ungespeicherte Eingaben |
| T21 | Update, Offline-Start und Bildzugriff |
| T22 | `NutriTrackDB`, Schema 1 und unveränderte 13 Stores |

Der frühere genehmigte 100-Punkte-Plan zur umfangreicheren Konzeption ist historisch. Weder die damaligen Laborversuche noch der kompakte Prüfplan stellen eine vollständige Abnahme dieses historischen Plans dar. F-007 und F-008 bleiben offen. Zum Zeitpunkt der hier dokumentierten technischen Prüfung standen die native iPhone-Prüfung und die manuelle Nutzerabnahme von 0.3.4.20 noch aus.

### Lokale technische Prüfung von Build b001

Die Browserprüfungen T01–T15, T17–T20 und T22 liefen mit Chromium 156 und künstlichen Daten. PROD und TEST wurden für die Adressprüfungen mit lokal abgefangenen Anfragen nachgebildet. T16 und T21 liefen zusätzlich auf einer isolierten Loopback-Origin mit einem tatsächlichen Service-Worker-Wechsel von 0.3.4.19 auf b001. Vorläufe mit sofortigem Wiederöffnen trafen noch auf den alten Stand. Der gesonderte Lauf ließ den Worker-Wechsel nach dem Schließen ablaufen und prüfte den tatsächlich angezeigten Build, den erhaltenen Bestand und den Offline-Start mit Bild.

Die Tests bestätigen die genannten Desktop-Szenarien. Safari-Installation, iPhone-Tastatur, Dateien-/Teilen-Dialog und Offline-Start auf dem nativen Gerät bleiben offen.

## Fachliche Abnahme der externen KI-Massenerfassung 0.3.5.1

Die folgenden Ergebnisse stammen aus den vom Anwender gemeldeten praktischen Abnahmetests. Codex hat diese Tests nicht ausgeführt. Technische Referenz ist NutriTrack 0.3.4.20-b001 mit IndexedDB-Version 1 und Backup-Format 1.

| Phase | Datum | Ergebnis | Bestandsnachweis |
| --- | --- | --- | --- |
| Pilot ChatGPT | 09.12.2026 | 13/13 manuelle Prüfpunkte bestanden | 7 neue Lebensmittel und 8 neue Bilder. Bestehende Daten erhalten. TEST-Endbestand 10 Lebensmittel. |
| Pilot Claude | 09.12.2026 | 16/16 manuelle Prüfpunkte bestanden | 7 weitere Lebensmittel und 7 weitere Nährwertbilder. Bestehende Daten erhalten. TEST-Endbestand 17 Lebensmittel, 19 Nährwertversionen und 20 Bilder. |
| Universeller KI-Prompt 1.1 | 14.12.2026 | 9/9 manuelle Prüfpunkte bestanden | Alle 17 bestehenden Lebensmittel unverändert. Neue Lebensmittel und Bilder erfolgreich wiederhergestellt. PROD unverändert. |

Für die beiden Piloten liegen hier bestätigte Gesamtergebnisse vor. Historische Einzelprotokolle sind nicht verfügbar.

| ID | Abschlusstest am 14.12.2026 | Ergebnis |
| --- | --- | --- |
| S-01 | Prompt startet den Arbeitsablauf ohne zusätzlichen Auftrag. | Bestanden |
| S-02 | Individuelle Produktauswahl und Markenauswahl funktionieren. | Bestanden |
| S-03 | Deklarierte Grammportion wird strukturiert gespeichert. | Bestanden |
| S-04 | Deklarierte Milliliterportion wird als Maßeinheit gespeichert. | Bestanden |
| S-05 | Produktzustand und KI-Herkunft werden korrekt gespeichert. | Bestanden |
| S-06 | Backup-Größe und verbleibende Kapazität werden ausgegeben. | Bestanden |
| S-07 | Alle 17 bestehenden Lebensmittel bleiben unverändert. | Bestanden |
| S-08 | Neue Lebensmittel und Bilder werden erfolgreich wiederhergestellt. | Bestanden |
| S-09 | PROD bleibt unverändert. | Bestanden |

**Gesamtergebnis 38/38 bestanden.** Prüfinhalte wiederholten sich teilweise zwischen den Phasen. Der Anwender meldete keine Bemerkungen, Fehler oder offenen Abweichungen im getesteten Umfang. Die fachliche Gesamtabnahme ist bestanden. Der universelle KI-Prompt 1.1 ist fachlich freigegeben.

### Grenzen des Nachweises

- Praktischer Funktionsnachweis mit ChatGPT und Claude. Andere KI-Anbieter wurden im Rahmen dieser Abnahme nicht geprüft.
- Es wurde kein eigenständiger standardisierter ZIP-Generator als separates Programm erstellt. Ein Lasttest mit sämtlichen rund 150 Nährwertbildern wurde nicht durchgeführt.
- Die ChatGPT-Projektleitung hat die zuletzt erzeugte ZIP-Datei nicht unabhängig technisch geprüft. Der Anwender bestätigte die erfolgreiche praktische Wiederherstellung.
- Die Restore-Grenze von 512 MiB gilt sowohl komprimiert als auch entpackt für das vollständige Archiv. Kleinere Importchargen umgehen die Gesamtgrenze nicht.
- F-007 und F-008 bleiben bewusst zurückgestellt. Die aufgeführten Einschränkungen blockieren den fachlichen Abschluss von 0.3.5.1 nicht.

## Technische Prüfung der Integration 0.3.5.2-b001

Die Prüfpunkte A-01 bis A-15 beziehen sich auf die lokale Entwicklung mit synthetischen Testdaten. Die technische Prüfung ersetzt keine manuelle Nutzerabnahme. Bei der Geräteprüfung auf dem iPhone sind insbesondere native Zwischenablage, manuelles Markieren, Downloads und Teilen über „Dateien“, Bildschirmtastatur, Offline-Kaltstart der installierten PWA und der tatsächliche Update-Wechsel zu prüfen.

| ID | Prüfgegenstand |
| --- | --- |
| A-01 | Konsistente Version, Build-ID und Cache |
| A-02 | Einstieg unter Produkte und Wiederherstellung von Suche, Filter und Sortierung |
| A-03 | Vollständiger Standardprompt und Gleichheit mit der Referenzdatei |
| A-04 | Kopieren des aktiven Prompts und manuelle Auswahl bei verweigerter Zwischenablage |
| A-05 | Bearbeiten, Speichern, Abbrechen, Leereingabe und Navigationsschutz |
| A-06 | Prompt-Persistenz nach Neustart, Update sowie Restore mit und ohne gespeicherte Anpassung |
| A-07 | Bestätigtes Zurücksetzen |
| A-08 | ZIP-Export aus der Funktionsseite und Validierung des Format-1-Archivs |
| A-09 | Sicherheitsbackup, Bestätigung, Abbruch und Wiederherstellung von der Funktionsseite |
| A-10 | Feldbezeichnung „Marke / Hersteller“ |
| A-11 | Auswahl und Vorauswahl bei neuen Lebensmitteln |
| A-12 | Bestehender Wert sowie „Keine Übernahme“ und Schnellauswahl „Keine“ |
| A-13 | Kompatibles KI-JSON, Warnung und selektive Nährwertübernahme |
| A-14 | Datenerhalt und unveränderte Struktur beim Wechsel von 0.3.4.20 |
| A-15 | Offline-Caching, Theme, Umgebungskennzeichnung und responsive Darstellung |

Der lokale Playwright-Lauf in Chromium 156 mit synthetischen Daten bestand alle 15 Prüfpunkte. Das Update lief von 0.3.4.20 auf b001 über Service Worker auf derselben isolierten Origin. Für die Persistenzprobe wurde vor dem Wechsel der Settings-Schlüssel mit einem synthetischen Wert belegt. Ein separat vorab erzeugtes Format-1-Archiv ohne diesen Schlüssel prüfte den Standard-Fallback. Der Lauf erzeugte ein neues ZIP per UI, öffnete es mit dem vorhandenen Restore-Validator und spielte es zurück. TEST- und PROD-Adressprüfungen verwendeten lokal ausgelieferte Dateien unter den jeweils nachgebildeten Origins. Der Offline-Neustart und die schmale 320-Pixel-Ansicht wurden in Chromium geprüft. Native Geräteprüfungen und Veröffentlichung sind offen.

## Prüfbilanz und Release-Abnahme 0.3.5.2-b001

Fachliche Gesamtabnahme, Produktivfreigabe und produktiver Release-Abschluss erfolgten am **14.12.2026**.

| Prüfphase | Ergebnis | Nachweis |
| --- | --- | --- |
| Automatisierte Chromium-Prüfung | 15/15 | Playwright in Chromium 156, synthetische Daten, darunter Update und Format-1-Rundlauf. |
| Technische Abschlussprüfung | 10/10 | Lokaler Diff, Quellcode, Referenzintegrität und Aussagekraft des vorhandenen Browserlaufs. |
| Gezielte Zusatzprüfungen | 2/2 | Vollständiger Offline-Prompt unter lokal nachgebildetem Pfad `/nutritrack/`. Entwurfserhalt bei abgelehnter Listenrückkehr, Backup-Erstellung und Öffnen des Restore-Bereichs. |
| TEST-Bereitstellungsprüfung | 12/12 | Elf Browser-Funktionsprüfungen am tatsächlichen Pages-Artefakt und eine lesende GitHub-Repository-Kontrolle. |
| Praktische iPhone-Abnahme | 15/15 | Vom Anwender gemeldete manuelle Prüfung auf dem Live-TEST-System. |
| Produktiver Funktionstest | 10/10 | Vom Anwender gemeldete manuelle Prüfung der veröffentlichten PROD-Anwendung. |
| **Gesamt** | **64/64** | Unterschiedliche Prüfverfahren mit teilweise überlappenden Prüfinhalten. |

Keine bestätigten Fehler oder akzeptierten Abweichungen innerhalb dieser sechs Phasen. Die historischen technischen IDs und die unten aufgeführten IDs der manuellen Abnahmen gehören zu verschiedenen Prüfphasen. Die manuellen Ergebnisse stammen vom Anwender.

### TEST-Bereitstellung

- Entwicklungsbranch `develop/0.3.5.2`, Entwicklungscommit `92c9a5eec251f27ea28089089433f77573fe1a8f`. TEST-Snapshot `e8c7a34a3604a8609a13397236bf5704d7d125eb`. Beide haben Git-Tree `ca76e5189e90b51223aa6d7dc378a0c4c4a4d1d3`.
- Datenschutzprüfung der 32 versionierten Dateien ohne Auffälligkeiten. Der Snapshot wurde mit der neutralen Rollenidentität NutriTrack Snapshot erstellt. Die Quellhistorie wurde nicht in das öffentliche TEST-Repository übertragen.
- [Pages-Workflow 49270511448](https://github.com/nutritrack-testing/nutritrack/actions/runs/49270511448) erfolgreich. Pages-Artefakt `16741884697`, 25 Laufzeit- und Referenzdateien bytegleich zum freigegebenen Stand.
- Direkter HTTPS-Zugriff aus der damaligen Codex-Sitzung war am Netzwerkproxy mit HTTP 403 blockiert. Die elf Funktionsprüfungen liefen deshalb mit dem tatsächlichen Pages-Artefakt unter lokal nachgebildeter TEST-Origin, einem isolierten Chromium-Profil und synthetischen Daten. Der nachfolgende praktische iPhone-Test bestätigte den Live-Betrieb.

### Praktische iPhone-Abnahme am 14.12.2026

| ID | Prüfgegenstand | Anwenderergebnis |
| --- | --- | --- |
| A-01 | Version und Umgebung | Bestanden |
| A-02 | Datenerhalt | Bestanden |
| A-03 | Zugang und Navigation | Bestanden |
| A-04 | Standardprompt | Bestanden |
| A-05 | Zwischenablage | Bestanden |
| A-06 | Individuelle Promptbearbeitung | Bestanden |
| A-07 | Navigationsschutz und Tastatur | Bestanden |
| A-08 | Standardprompt wiederherstellen | Bestanden |
| A-09 | Backup und externe Ablage | Bestanden |
| A-10 | Wiederherstellung | Bestanden |
| A-11 | Manuelle Markenerfassung | Bestanden |
| A-12 | KI-Markenauswahl | Bestanden |
| A-13 | Schutz bestehender Angaben | Bestanden |
| A-14 | Offline und Darstellung | Bestanden |
| A-15 | PROD-Kontrolle | Bestanden |

15/15 bestanden. Keine Bemerkungen. Fachliche Gesamtabnahme am 14.12.2026 erteilt.

### Produktiver Funktionstest am 14.12.2026

Der Anwender bestätigte vor dem Merge die vollständige externe Sicherung von PROD 0.3.4.20-b001, deren Ablage und Überprüfung sowie seine ausdrückliche Genehmigung für den Merge von PR #6 und die produktive Veröffentlichung. Zielcommit `0eb72de0a5d0d8a3d96c1eaa9207e1c8830f578b` hat denselben Git-Tree wie der freigegebene Entwicklungsstand. Der zugehörige [Pages-Workflow 49274409803](https://github.com/mabsam51/nutritrack/actions/runs/49274409803) wurde erfolgreich abgeschlossen. TEST blieb unverändert.

| ID | Prüfgegenstand | Anwenderergebnis |
| --- | --- | --- |
| P-01 | Version | Bestanden |
| P-02 | PROD-Umgebung | Bestanden |
| P-03 | Lebensmittelbestand | Bestanden |
| P-04 | Bilder und Historien | Bestanden |
| P-05 | KI-Massenerfassung | Bestanden |
| P-06 | Zwischenablage | Bestanden |
| P-07 | Marke / Hersteller | Bestanden |
| P-08 | Datensicherung | Bestanden |
| P-09 | Externe Ablage | Bestanden |
| P-10 | Offline-Neustart | Bestanden |

10/10 bestanden. Keine Bemerkungen. Eine erneute produktive Wiederherstellung wurde bewusst ausgelassen, da der Restore bereits in TEST erfolgreich abgenommen war. Produktive Gesamtabnahme und Release-Abschluss am 14.12.2026.

### Zusatztest G-001 – Gemini

**14.12.2026, teilweise erfolgreich und technisch eingeschränkt.** Grundlage ist der vorliegende Gemini-Bericht zur konkreten Sitzung mit dem universellen Prompt 1.1, einem Produktbild, einem Nährwertbild desselben Produkts und einem vorhandenen TEST-ZIP.

- **Laut Bericht ausgeführt:** selbstständiger Ablaufstart, Prüfung der eigenen Fähigkeiten, Zuordnung der Bilder, Unterscheidung von Marke und Hersteller, strukturierte Extraktion einschließlich zusätzlicher Nährwerte und Portionsgröße, `null` für nicht deklarierte Werte, Plausibilitätsprüfung und kontrollierte Anwenderauswahl. Gemini legte die technischen Einschränkungen offen.
- **In dieser Sitzung nicht ausführbar:** vollständiges Auslesen der ZIP-JSON-Dateien, formale Manifestprüfung, vollständige Duplikatprüfung, Prüfung der Originalbytes und SHA-256-Hashes, Konsistenzprüfung der Zähler, ZIP-Erstellungsskript sowie Erstellung und unabhängige Validierung eines neuen Backups. Eine Wiederherstellung eines Gemini-Archivs fand nicht statt.
- **Fachlicher Hinweis:** Der deklarierte Salzwert auf 100-g-Basis bleibt maßgeblich. Eine qualifizierte Angabe von weniger als 0,01 g je Portion darf ihn nicht ersetzen. Eine unabhängige Prüfung der extrahierten Werte anhand der Originalbilder durch die Projektleitung fand nicht statt.

Die Einschränkung gilt für die verwendete Sitzung. G-001 ergab keinen festgestellten NutriTrack-Programmfehler und keinen Freigabeblocker. Eine Änderung am universellen Prompt ist nicht erforderlich. Eine vollständige Anbieterfreigabe für Gemini wurde nicht erteilt. ChatGPT und Claude bleiben die praktisch erfolgreich geprüften Anbieter für den vollständigen ZIP-Arbeitsablauf. G-001 ist **nicht in 64/64 eingerechnet**.

### Verbleibende Einschränkungen für 0.3.5.2

F-007 und F-008 bleiben bewusst zurückgestellt. Native Android-Prüfungen und Lasttests mit sehr großen Bildbeständen stehen aus. Die Grenze von 512 MiB gilt sowohl für das komprimierte als auch für das entpackte Archiv. Die Verfügbarkeit geeigneter Datei- und Code-Ausführungswerkzeuge hängt vom Anbieter und der konkreten Sitzung ab. Diese Einschränkungen wurden für 0.3.5.2 nicht als Freigabeblocker bewertet.

## Arbeitsschritt A 0.3.5.4-b001

Die fachliche Gesamtabnahme 0.3.5.3 wurde am 14.12.2026 für G-01 bis G-06 ohne Bemerkungen als bestanden gemeldet. Die technische Vorprüfung 0.3.5.4 ergab vier bestandene und sechs mit Einschränkung bestandene Prüfpunkte.

Für Arbeitsschritt A wird ein isoliertes Chromium-Profil mit synthetischen Testdaten und lokalem Server eingesetzt. Die native Abnahme auf dem iPhone folgt gesondert.

| ID | Prüfkriterium |
|---|---|
| A-01 | Anzeige, Build-ID und Service-Worker-Cache stimmen überein. |
| A-02 | Neue Produktbilder nutzen das konfigurierte Produktprofil. |
| A-03 | Neue Nährwertbilder nutzen das konfigurierte Nährwertprofil. |
| A-04 | Auflösung, Seitenverhältnis und Schutz vor Vergrößerung prüfen. |
| A-05 | EXIF-Orientierung sowie Entfernung eingebetteter Kamera- und GPS-Metadaten bei Neukodierung prüfen. |
| A-06 | Gültige Originale bei ungeeigneter oder fehlgeschlagener Optimierung erhalten. |
| A-07 | Beide Fassungen vergrößern, Größen vergleichen und das Original zur Speicherung auswählen. |
| A-08 | JPEG, PNG, WebP, Transparenz und beschädigte Dateien prüfen. |
| A-09 | Individuelle Profile, Deaktivierung und Standardwerte prüfen. |
| A-10 | Einstellungen nach Neustart und Restore prüfen. |
| A-11 | SHA-256 der Originalbytes unabhängig vergleichen, auch bei gleich großen Originalen mit verschiedenen Bytes. Optimierungskennzeichnung prüfen. |
| A-12 | Dateiname, MIME-Typ, Größe und Blob abgleichen. |
| A-13 | Bilder und Historien bei Aktualisierung und Speicheranalyse bytegleich vergleichen. |
| A-14 | Historie, Zähler und aktuelle Referenzen bei regulärer Bildersetzung prüfen. |
| A-15 | Leeren Bestand, eindeutige Bildzuordnungen und auffällige Referenzen auswerten. |
| A-16 | Warnschwellen mit synthetischen Werten direkt unter und auf 70 %, 90 % und 100 % prüfen. |
| A-17 | Optimierte Bilder mit optionalen Metadaten exportieren und über den bestehenden Sicherheits- und Restore-Ablauf wiederherstellen. |
| A-18 | Backup ohne neue Bildmetadaten und ohne neue Einstellungen wiederherstellen. |
| A-19 | Offline-Neustart und vergrößerte Bildvorschau prüfen. |
| A-20 | Entwurf bei verzögerter Bildverarbeitung verwerfen und auf unbeabsichtigte Änderungen prüfen. |
| A-21 | Light-/Dark-Modus, 320-px-Ansicht und Umgebungserkennung prüfen. |
| A-22 | Lebensmittelerfassung, KI-Einzelimport und KI-Massenerfassung einschließlich Prompt 1.1 prüfen. |
| A-23 | Datenbankname, Schema-Version, Stores und Backup-Format abgleichen. |
| A-24 | Umfang prüfen. E-011, E-013, Prompt 1.1 und seine Datenspezifikation bleiben unverändert. |

Native Kamera- und Mediathek-Einstiege, echtes HEIC/HEIF, die Lesbarkeit realer Etiketten und der tatsächliche Speicherverbrauch auf dem iPhone bleiben separat zu prüfen.

**Technischer Stand.** Chromium 156.0.8078.79 bestätigte A-01 bis A-23 im ausgeführten synthetischen Umfang. A-24 wurde per Git-Diff und Quellcodeprüfung bestätigt. Die Umgebungstests für TEST und PROD nutzten lokal erfüllte Antworten mit der jeweiligen Origin. Das isolierte Update von 0.3.5.2-b001, die Speicheranalyse und die Bildersetzung erhielten die vorhandenen Bildbytes und Historien. Der vollständige Restore wurde mit einem neu exportierten Format-1-Archiv und einem Format-1-Archiv des Altstands über die vorhandenen Sicherheitsabfragen ausgeführt. Eine gezielte Wiederholung prüfte die bestätigte Übernahme eines abweichenden KI-Nährwerts sowie die Bildoptimierung nach Offline-Neustart. Die native Abnahme steht aus.

## Korrekturprüfungen 0.3.5.4-b002

Chromium 156.0.8078.79, isolierte lokale Browserprofile und synthetische Bild- und Datenbankproben. K-14 erfolgte anhand des vollständigen Git-Diffs und des gesicherten Arbeitsstands b001.

| ID | Ergebnis |
|---|---|
| K-01 | Bestanden. Fehler unter b001 reproduziert. Dieselben transparenten PNG-Bytes wurden unter b002 als PNG mit unveränderten Bytes und passendem SHA-256 abgelegt. |
| K-02 | Bestanden. JPEG ohne deklarierten MIME-Typ sowie PNG und WebP mit abweichender Deklaration korrekt erkannt. |
| K-03 | Bestanden. Originalübernahme mit aktiver und deaktivierter Optimierung, korrekte Bildmetadaten und bytegleiche Übernahme. Transparenz zusätzlich im dekodierten WebP überprüft. |
| K-04 | Bestanden. Beschädigtes JPEG und Datei ohne erkennbare Bildsignatur abgewiesen. |
| K-05 | Bestanden. Wiederholtes Umschalten, Wahl beider Fassungen und simulierter Ausfall der SHA-256-Berechnung geprüft. |
| K-06 | Bestanden. Leere und reguläre Historien unterschiedlicher Länge ohne falsche Zyklusmeldung, einschließlich einer Kette mit 25.000 Datensätzen. |
| K-07 | Bestanden. Selbstreferenz, Zweier- und Dreierzyklus sowie hineinführende Ketten erkannt. Fehlende und typfalsche Vorgänger separat ausgewiesen. |
| K-08 | Bestanden. Vorher-Nachher-Vergleich einschließlich SHA-256 der Bildbytes und historischer Verknüpfungen nach der Speicheranalyse. |
| K-09 | Bestanden. Einmalige Bilanzierung der Bildbytes bei Mehrfachverweisen und auffälligen Zuordnungen. |
| K-10 | Bestanden. Ein vollständiger lesender Snapshot beim gemeinsamen Menüaufbau gemessen. |
| K-11 | Bestanden. Expliziter erneuter Snapshot zeigte geänderten Bestand. Ein gezielt verzögertes Ergebnis wurde nach Verlassen des Menüs verworfen. |
| K-12 | Bestanden. Altes und neues Format-1-Archiv über den bestehenden Sicherheits- und Restore-Dialog wiederhergestellt. Bildbytes und zyklische Verknüpfungen blieben nach Restore identisch. Beide 512-MiB-Grenzen sind im unveränderten Validator belegt. |
| K-13 | Bestanden. Build und Cache b002 einschließlich beider neuer Module, Offline-Neustart und Speicherverwaltung geprüft. |
| K-14 | Bestanden. Ausschließlich F-010 bis F-012 und zugehörige Build-/Dokumentationsänderungen hinzugekommen. Keine Migration und keine Umsetzung von E-011 oder E-013. KI-Referenzdateien unverändert. |

P-02, P-04, P-07 und P-09 bestehen im geprüften synthetischen Desktop-Umfang. Native Kamera-/Mediathek-Einstiege, echtes HEIC/HEIF und der Speicherbedarf auf dem iPhone bleiben offen. F-007 und F-008 bleiben offen. Betroffene zyklische Historien müssen von einer späteren Bestandsoptimierung ausgeschlossen werden. Eine Anwenderabnahme oder Veröffentlichung von b002 hat nicht stattgefunden.

## Arbeitsschritt B 0.3.5.4-b003

Die Bestandsoptimierung bleibt am Sicherheitshaltepunkt gesperrt. Die folgenden Resultate trennen Produktionspfade, isolierte Machbarkeitsexperimente und Promptprüfung. Tests liefen in Chromium 156.0.8078.79 auf Loopback mit synthetischen Daten. Es gab keinen externen KI-Lauf.

| ID | Ergebnis und Methode |
|---|---|
| B-01 | Eingeschränkt. Sichtbarer Sperrhinweis in der Speicherverwaltung und bestehende lesende Analyse praktisch geprüft. Ein Bedienablauf zum Start der Bestandsoptimierung ist offen. |
| B-02 | Eingeschränkt. Browserprüfung auf bytegleiche Bilder bei Start, Navigation und Neustart. Quellcodeprüfung auf fehlenden automatischen Schreibpfad bei Einstellungen und Restore. Das isolierte Update b001 → b003 erhielt Bildbytes und individuellen Prompt. Ein erstes sofortiges Wiederöffnen während eines separaten Update-Versuchs erreichte b003 innerhalb von 30 Sekunden nicht. |
| B-03, B-04, B-05 | Gesperrt. Der E-011-Sicherungsablauf, externe Ablagebestätigung und seine Fehlerpfade sind nicht integriert. Der bestehende Format-1-Validator wurde separat ausgeführt. |
| B-06 | Gesperrt. Ein atomarer Vergleich des gesamten gesicherten Bestands mit dem aktuellen Exportbestand einschließlich eigener bereits übernommener Änderungen ist nicht nachgewiesen. |
| B-07, B-08, B-09 | Gesperrt. Keine produktive Verarbeitung vorhandener Produkt-, Nährwert- oder Historienbilder. |
| B-10, B-11 | Eingeschränkt. Bestehende lesende Zyklus- und Referenzdiagnose ist vorhanden. Eine Auswahl für irreversible Schreibvorgänge ist nicht freigeschaltet. |
| B-12, B-13, B-14 | Gesperrt für E-011. Im synthetischen Versuch mit einem neuen Bild wurden Formatkonsistenz und Hashmetadaten über Format 1 nachgewiesen. |
| B-15 | Nur Experiment. Asynchrones Blob-Lesen mit späterem Task führte zu `TransactionInactiveError`. Synchroner Bytevergleich im Dedicated Worker erlaubte in der isolierten Testdatenbank die Prüfung und Ersetzung in einer Transaktion. |
| B-16 | Nur Experiment. Gleich große byteverschiedene Blobs bei identischen üblichen Metadaten führten zum Abbruch. |
| B-17 | Nur Experiment. Gelöschter Datensatz, geänderter Vorgänger und geänderte Produktreferenz blockierten den Schreibvorgang. |
| B-18 | Nur Experiment. Expliziter Abbruch nach Einreihen des Put ließ die vorherigen Bytes und den Vorgänger unverändert. |
| B-19, B-20, B-21 | Gesperrt. Keine aktive Verarbeitung, Fortschritts- oder Abbruchsteuerung und keine Ergebnisbilanz für E-011. |
| B-22 | Gesperrt für die Bestandsoptimierung. Ein synthetisch ergänztes Archiv mit optimiertem Neubild wurde exportiert und mit dem vorhandenen Restore-Validator eingelesen. |
| B-23 | Bestanden. Altarchiv ohne neue Bildmetadaten nach bestehendem Sicherungs- und Restore-Ablauf in b003 wiederhergestellt, Bildbytes und Datensätze verglichen. |
| B-24 | Bestanden. Prompttext und Datenspezifikation geprüft. Die lokale Oberfläche und der Offline-Cache lieferten den vollständigen Referenztext 1.2. |
| B-25 | Textprüfung bestanden. Erlaubte numerische Profilwerte, Standards und feldweiser Rückfall mit dem Quellcode abgeglichen. |
| B-26 | Textprüfung und deterministischer Teilversuch bestanden. Originalhash unabhängig nachgerechnet, vom Ausgabehash unterschieden und Produkt-/Typbindung geprüft. |
| B-27 | Textprüfung und synthetischer ZIP-Versuch bestanden. Drei vorhandene Datensätze und ihre Bildbytes blieben beim Hinzufügen eines neuen Bilds gleich. |
| B-28 | Textprüfung bestanden. Rückfall auf ein gültiges Original bei fehlender Optimierung, Sperre bei fehlenden übrigen Fähigkeiten und beide Restore-Grenzen geprüft. |
| B-29 | Bestanden. Individuellen Text geladen, mit dem bestehenden Backup gesichert und wiederhergestellt. Bestätigtes Zurücksetzen stellte exakt Prompt 1.2 her. |
| B-30 | Bestanden in Chromium. Cache b003, Offline-Neustart, Standardprompt und Speicherverwaltung bei 320 px sowie Light/Dark geprüft. |
| B-31 | Eingeschränkt. Automatische Neuoptimierung und Formatkorrektur offline praktisch geprüft. Backup und Restore wurden gezielt ausgeführt. Einzelprodukt-KI, Navigationsschutz, Zyklenerkennung und gemeinsame Speicheranalyse wurden gegenüber dem akzeptierten Stand im Diff geprüft. |
| B-32 | Bestanden. Quellcode- und Git-Prüfung sowie tatsächliche Format-1-Validierung mit zwölf exportierten Stores. Datenbankdefinition mit 13 Stores und Version 1, Restore-Validator, Backup-Erzeugung und Sicherheitsabfragen unverändert. |

Der synthetische Neubildversuch reduzierte 3.882.484 Byte auf 25.498 Byte. Das ist keine Messung einer Bestandsoptimierung. Die Worker-Experimente nutzten zwei unabhängige Verbindungen zu einer kleinen synthetischen Datenbank. Sie belegen weder atomare Gleichheit mit einem validierten Vollbackup über alle exportierten Stores noch Lastgrenzen, Abbruch nach mehreren Bildoptimierungen oder Safari-Kompatibilität. Native iPhone-Prüfungen mit HEIC/HEIF, Kamera und Mediathek, realen Nährwertetiketten, Speicherbelastung und Mehrinstanzverhalten bleiben offen. F-007 und F-008 bleiben offen.

## Abschlusskontrolle 0.3.5.4-b004

Der Auftraggeber stellte E-011 am 14.12.2026 zurück. Der lokale Releaseumfang enthält E-009, E-010, E-012, E-013 und E-014. Die direkte Bestandsoptimierung wird nicht weiterverfolgt. Das Ernährungstagebuch 0.4.1 bleibt der nächste funktionale Abschnitt.

### Erhaltene Machbarkeitsbefunde zu E-011 und Abschlussprüfung E-013

- B1b bleibt der bevorzugte spätere Ansatz: Ein validiertes und extern gesichertes Originalbackup dient als Quelle für eine separat optimierte Kopie. Der isolierte synthetische Versuch erzeugte und validierte beide Archive und stellte die optimierte Kopie über die bestehende Restore-Oberfläche wieder her. Das ZIP sank von **12.721.832 auf 219.726 Byte (98,27 %)**. Die laufende Datenbank blieb während der Kopieerzeugung unverändert. Der Prototyp gehört nicht zur Anwendung.
- M-17 belegte das Überschreiben einer neueren Einstellung aus einem zweiten Fenster durch den bestehenden Restore nach Sicherungsbestätigung. M-18 bestätigte experimentell, dass ein transaktionaler Vergleich über alle zwölf Export-Stores die getesteten konkurrierenden Änderungen vor dem Ersetzen abfängt. Integration, Skalierung und native Safari-/PWA-Prüfung fehlen. Eine spätere Übernahme ist gemeinsam mit F-007 zu beurteilen. F-008 bleibt offen.
- Die E-013-Abschlussprüfung bestätigte die reguläre Bedienung, das Kopieren und die Offline-Verfügbarkeit von Prompt 1.2 sowie den synthetischen Format-1-Archivversuch. F-013 bis F-015 beheben das unvollständige Bildbeispiel, die Mehrdeutigkeit der Referenzregeln und die falsche Versionsangabe zum Einzelprodukt-Prompt. Das vorläufige Weiterlaufen des alten Builds bei einem wartenden Service Worker entsprach im Versuch dem bestehenden Lebenszyklus. Eine b003-Regression wurde nicht nachgewiesen. Eine praktische Anbieterprüfung steht aus.

### Gezielte Prüfungen für b004

Chromium 156.0.8078.79, isoliertes lokales Browserprofil, synthetische Produkt- und Nährwertbilder. Die Text- und Diff-Prüfungen wurden separat durchgeführt.

| ID | Ergebnis und Methode |
|---|---|
| R-01 | Bestanden. Speicherverwaltung im Browser geöffnet und fehlenden E-011-Bereich geprüft. Der Diff enthält ausschließlich die Entfernung des Sperrhinweises, ohne Schreibpfad. |
| R-02 | Bestanden. Zyklus samt hineinführender Bildkette angezeigt, Speicheranalyse aktualisiert und Datensätze einschließlich Bildbytes vor und nach der Analyse verglichen. Warnstufen unmittelbar unter und auf 70 %, 90 % und 100 % mit synthetischen Werten geprüft. |
| R-03 | Bestanden. Neues Bildbeispiel als JSON geparst, 64-stelligen Hexwert und eindeutige Kennzeichnung außerhalb des JSON geprüft. Die als Original gespeicherte Fassung enthält kein Optimierungsobjekt. |
| R-04 | Bestanden. Prompt und Datenspezifikation abgeglichen. In einem autorisierten synthetischen Speicherlauf wurden zwei neue Bildversionen erzeugt. Aktive Referenzen, Vorgänger und Zähler wurden in IndexedDB und stichprobenartig im validierten Format-1-Backup geprüft. Die bisherigen Bilddatensätze und ihre Bytes blieben gleich. |
| R-05 | Bestanden. Einzelprodukt-Prompt 1.3 und Massenerfassungsprompt 1.2 abgeglichen. `js/ai-label.js` ist unverändert. |
| R-06 | Bestanden. Oberfläche und Zwischenablage mit dem vollständigen Referenztext verglichen. Text nach Offline-Neustart erneut abgeglichen. |
| R-07 | Bestanden. Individuellen Text gespeichert und nach Neustart geladen. Abgelehnter Reset erhielt den Text, bestätigter Reset stellte den korrigierten Standard vollständig wieder her. |
| R-08 | Bestanden. Neues Produktbild wurde von der Anwendung optimiert. Beim Nährwertbild wurde das Original gewählt und per SHA-256 bytegleich bestätigt. |
| R-09 | Bestanden. Buildanzeige, Cache b004, gecachter Prompt und erfolgreicher Offline-Neustart geprüft. Update-Verfahren, Manifest-Identitäten und Umgebungserkennung sind unverändert. |
| R-10 | Bestanden. Vollständigen Änderungsstand einschließlich unversionierter Module gegen b003 abgeglichen. Datenbankschema, Export- und Restorefunktionen, beide 512-MiB-Grenzen und die Einzelprodukt-KI sind unverändert. |

Native iPhone-Prüfungen, reale Anbieterprüfung, Anwenderabnahme und Veröffentlichung stehen aus.

## Gezielte Prüfung von E-011

Ausgangsbasis war der am 14.12.2026 laut Auftraggeber mit 15/15 abgenommene Stand 0.3.5.4-b004. Der lokale Zielbuild 0.3.5.5-b001 wurde mit Chromium 156.0.8078.79, isoliertem Profil und synthetischen Testdaten geprüft.

| ID | Ergebnis |
|---|---|
| E11-01 | Bestanden. Analyse und Verlusthinweis sichtbar. Start blieb bis zur Erstellung und Validierung des vollständigen Backups, dessen Download und der bestätigten externen Ablage gesperrt. |
| E11-02 | Bestanden. Aktuelles Produktbild, historisches Produktbild und aktuelles Nährwertbild mit den gespeicherten Profilen optimiert. Bildbytes sanken von 12.084.691 auf 168.850 Byte. |
| E11-03 | Bestanden. Alle übrigen Stores, Bild-IDs, Versionen, Verknüpfungen, Zähler und Original-Hashes verglichen. Die externe Sicherung blieb bytegleich. |
| E11-04 | Bestanden. Während einer gezielt verzögerten Kodierung abgebrochen. Eine unvollständige Lebensmitteldatenbank mit fehlendem Nährwertverweis wurde bei der Archivvalidierung abgewiesen. In beiden Fällen blieb der jeweilige Ausgangsbestand unverändert. |
| E11-05 | Bestanden. Eine zweite unabhängige Verbindung schrieb nach Erstellung der Arbeitskopie in den Settings-Store. Die Übernahme verweigerte den Schreibvorgang. Ein separat ausgelöster Schreibfehler nach Einreihen des ersten Schreibvorgangs führte zum vollständigen Abbruch. |
| E11-06 | Bestanden. Arbeitskopie erfolgreich atomar übernommen und neuen Format-1-Export validiert. Offline-Neustart, Buildanzeige und Worker-Ressource im Cache geprüft. |

Native iPhone-Prüfungen und Lastmessungen mit großen Beständen stehen aus. F-007 bleibt für den allgemeinen Restore offen. F-008 bleibt offen.


## Releaseabschluss 0.3.5.5-b001

Veröffentlichung am 14.12.2026 auf PROD-Commit `800cb135272d17ea68fa495b047ca7894cd3a6f5` aus [PR #9](https://github.com/mabsam51/nutritrack/pull/9). Die PROD-Verfügbarkeit ist durch die Anwenderprüfung bestätigt. Ein unabhängiger PROD-Pages-Workflow-Nachweis liegt bislang nicht vor.

| Prüfphase | Ergebnis |
| --- | ---: |
| Abschlussprüfungen 0.3.5.4 | 37/37 |
| Technische Funktionsprüfung E-011 | 6/6 |
| TEST-Bereitstellungsprüfung 0.3.5.5 | 5/5 |
| Anwenderabnahme E-011 auf dem iPhone | 3/3 |
| PROD-Funktionskontrolle P-01 | 7/7 |
| Gesamt | **58/58** |

Die Summe enthält wiederholte Funktionsprüfungen und teilweise simulierte Browserprüfungen. Bei der TEST-Bereitstellung wurden S-03 und S-04 mit identischem Snapshot unter lokal nachgebildeter TEST-Origin geprüft. Der direkte HTTPS-Zugriff war aus der Prüfumgebung blockiert, das erfolgreiche TEST-Deployment ist durch [Workflow 49367325225](https://github.com/nutritrack-testing/nutritrack/actions/runs/49367325225) belegt.

Die separat ausgewiesene Anwenderabnahme von 0.3.5.4-b004 erreichte 15/15 und wird nicht zusätzlich zur Bilanz addiert. Die E-011-Anwenderabnahme und die Produktivkontrolle wurden vollständig bestanden. Aus der Anwenderabnahme gingen keine neuen Fehlerbefunde hervor. E-009 bis E-014 sind produktiv verfügbar und F-010 bis F-015 abgeschlossen.

E-011 schützt die Übernahme vor zwischenzeitlichen Datenänderungen. F-007 bleibt für den allgemeinen Restore offen. F-008 bleibt offen. Android und extreme Speicherbelastungen wurden nicht praktisch geprüft. Die Reduktion der Bildbytes um 98,60 % bezieht sich ausschließlich auf synthetische Testbilder. Eine zahlenmäßige Protokollierung der tatsächlichen Ersparnis auf dem iPhone liegt nicht vor.

## Gesamtanwenderabnahme 0.4.1-b005

0.4.1 ist technisch abgeschlossen. Der Anwender bestätigte am 15. und 16.12.2026 auf dem iPhone in TEST alle 5/5 Prüfbereiche mit 49/49 abschließenden Prüfpunkten für `0.4.1-b005`. Es wurden keine neuen Fehler, Auffälligkeiten oder Abweichungen gemeldet.

| Bereich | Inhalt | Abschluss | Bestanden |
|---|---|---|---:|
| U-B005-01 | Versionswechsel und Bestandsschutz | 15.12.2026 | 8/8 |
| U-B005-02 | Aktualisierungsfunktion und Statusmeldungen | 15.12.2026 | 9/9 |
| U-B005-03 | Maßeinheiten und Warnhinweise | 15.12.2026 | 9/9 |
| U-B005-04 | KI-Produkteinzelerfassung | 16.12.2026 | 10/10 |
| U-B005-05 | KI-Massenprodukterfassung | 16.12.2026 | 13/13 |
| **Gesamt** | **5/5 Prüfbereiche** | | **49/49** |

U-B005-01 deckte U-B003-01 vollständig ab. Die damalige Unterbrechung bei 3/8 bleibt dokumentiert. Es ist keine Abnahme mehr offen.

Mit Claude bestätigte der Anwender den Einzelprodukt-Standardprompt 1.4 und den Massenprodukt-Standardprompt 1.3 praktisch. Produktspezifische Maßeinheiten, getrennte Gewichts- und Volumenangaben, Herkunftskennzeichnung, gezielte Übernahme oder Abwahl und die Nährwertberechnung im Tagebuch funktionierten wie vorgesehen. Bei der Massenerfassung bestätigte er zudem Erstellung, Validierung und Wiederherstellung eines vollständigen erweiterten TEST-Backups sowie den Erhalt bestehender Daten.

### TEST-Bereitstellung b005

S-B005-01 bis S-B005-05 bestanden. Quellcommit `872c2c5763472e225402af0d47321f62a226913c` und TEST-Snapshot `d555ed5912e36f63c22665347bb37407aaedce54` hatten denselben Git-Tree `831cfbccd5c5732b643e07da2bd8b04da50ab3f5` mit 38 Dateien. Die Datenschutzprüfung blieb ohne Befund. PROD blieb unverändert.

- Pages-Workflow `49586056240`, Deployment-ID `8573298971`. Die bekannte Node.js-20-Warnung zu `actions/upload-artifact@v4` war nicht blockierend und bleibt unbearbeitet.
- Wegen HTTP 403 am Netzwerkproxy liefen S-B005-03 und S-B005-04 mit dem exakten Snapshot unter simulierter TEST-Origin. Die Erfolgsmeldung der Aktualisierungsprüfung verschwand nach 5.001 ms ohne Neuladen.

### Bilanz der Entwicklungsphase

| Build | Technische Prüfbereiche | TEST-Bereitstellung | Anwenderprüfpunkte |
|---|---:|---:|---:|
| b001 | 16/16 | 5/5 | 95/95 |
| b002 | 9/9 | 5/5 | 32/32 |
| b003 | 5/5 | 5/5 | 3/8 |
| b004 | 3/3 | 5/5 | Überführt |
| b005 | 2/2 | 5/5 | 49/49 |
| **Gesamt** | **35/35** | **25/25** | **179 bestätigt** |

Die Prüfungen überlappen sich teilweise. Die Zahlen geben keine Anzahl unabhängiger Funktionen an. Die bei b001 gemeldeten Fehler und Verbesserungswünsche wurden im weiteren Verlauf bearbeitet.

E-016, E-017, E-018, E-020, E-021 und E-021-A01 sind abgenommen. E-019 bleibt verworfen. F-017 und F-018 bleiben geschlossen. Bei F-009 lassen unabhängige Tagebuchdaten die Produktlöschung zu. Bei anderen oder unbekannten Abhängigkeiten bleibt der Löschschutz konservativ.

### Grenzen und Freigabe

F-005 bis F-008 bleiben zurückgestellt. Es gab keine erneute Android-Anwenderabnahme, keine Extrembelastungsprüfungen und keinen erneuten Vergleich von KI-Anbietern. Codex führte wegen der Proxy-Sperre einen Teil der Browserprüfungen unter simulierter TEST-Origin durch.

### Releaseabschluss 0.4.1

Nach Empfehlung der Projektleitung, bestätigter externer PROD-Datensicherung und ausdrücklicher Anwenderfreigabe wurde [PR #11](https://github.com/mabsam51/nutritrack/pull/11) gemergt. Der genehmigte Head `b35afefa6f1b8a749b362ea840ee3ebcbe2da510` und PROD-main `75d4112939699670420a4aed8d469b894d2b916b` sind dateigleich. TEST-main blieb auf dem oben genannten b005-Snapshot.

Die damalige Workflow-Abfrage der Projektleitung ergab keinen Eintrag. Bei der Abschlusskontrolle meldete GitHub für den Merge-Commit den [Pages-Workflow 49741079558](https://github.com/mabsam51/nutritrack/actions/runs/49741079558) als abgeschlossen und erfolgreich. Auch das GitHub-Pages-Deployment `8592395563` für die [öffentliche PROD-Anwendung](https://mabsam51.github.io/nutritrack/) hatte den Status `success`.

#### P-01 auf dem iPhone

0.4.1 ist fachlich und technisch abgeschlossen. Zum Releaseabschluss von 0.4.1 verwendeten TEST und PROD `0.4.1-b005`. Der Anwender bestätigte am 16.12.2026 auf dem iPhone die erfolgreiche PROD-Funktionskontrolle P-01 (7/7). Die praktische Prüfung bestätigte die öffentliche Bereitstellung. Der Anwender meldete keine neuen Programmfehler.

| Nr. | Bestätigtes Ergebnis | Status |
|---|---|---|
| 1 | Die Versionsanzeige lautet `0.4.1-b005`. | Bestanden |
| 2 | Die Anwendung startet fehlerfrei ohne TEST-Kennzeichnung. | Bestanden |
| 3 | Die Startseite „Heute“ enthält das Ernährungstagebuch. | Bestanden |
| 4 | Bestehende Lebensmittel und Nährwerte sind erhalten. | Bestanden |
| 5 | Bestehende Produkt- und Nährwertbilder sind vorhanden. | Bestanden |
| 6 | Lebensmittel lassen sich ins Tagebuch eintragen. Die Nährwertberechnung funktioniert. | Bestanden |
| 7 | Aktualisierungsbutton und Datenbankstatus funktionieren wie vorgesehen. | Bestanden |

#### Abschließende Prüfbilanz

| Prüfgruppe | Bestätigt |
|---|---:|
| Technische Prüfbereiche b001–b005 | 35/35 |
| TEST-Bereitstellungsprüfungen | 25/25 |
| Abschließende Anwenderabnahme b005 | 49/49 |
| PROD-Funktionskontrolle P-01 | 7/7 |
| **Gesamt** | **116/116** |

Die vier Gruppen umfassen teilweise überlappende Prüfpunkte und Prüfbereiche. Sie zählen keine unabhängigen Funktionen. Die historische Anwenderbilanz von 179 bestätigten Prüfpunkten enthält bereits die 49 aus b005. Hinzu kommen ausschließlich die sieben PROD-Prüfpunkte, insgesamt also **186 bestätigte Anwenderprüfpunkte**.

#### Einmalige externe Datenzusammenführung

Bei P-01 stellte der Anwender fest, dass eine vollständige Wiederherstellung den vorhandenen Datenbestand wie vorgesehen ersetzt. Dies ist kein Programmfehler. Der Anwender lehnte eine integrierte selektive Zusammenführung ausdrücklich ab. Für den einmaligen Vorgang erhielt er einen externen KI-Prompt.

Genehmigt war die Übernahme ausschließlich produktbezogener TEST-Daten in eine Kopie des PROD-Backups unter Erhalt der bestehenden PROD-Produkte. Dazu gehörten Nährwerte, Bilder, Historien und Maßeinheiten. Das Ernährungstagebuch sollte im Ergebnis leer bleiben. Sonstige TEST-Daten waren ausgeschlossen.

Der Anwender bestätigte die erfolgreiche Durchführung. Die Projektleitung untersuchte die ZIP-Dateien und deren Inhalte nicht unabhängig. Die Zusammenführung zählt nicht als zusätzlicher Prüfpunkt von P-01.

#### Folgephase

Der Anwender hat die abschließende Fachkonzeption für 0.4.2 – Individuelle Nährwertziele genehmigt. Zum Abschluss von 0.4.1 hatte die technische Umsetzung noch nicht begonnen.

**Historische Prüfprotokolle b001 bis b005.** Angaben zu ausstehenden Prüfungen gelten jeweils zum damaligen Prüfzeitpunkt.

## Technische Prüfungen 0.4.1-b001

Chromium 156.0.8078.79 mit isolierten Browserprofilen, synthetischen Testdaten und lokalem Server auf Port 3000. Verwandte Sicherungs- und Bestandsschutzprüfungen teilen sich Testläufe.

| ID | Ergebnis und Methode |
| --- | --- |
| T-ET-01 | Bestanden. Lokalen Starttag, Vor- und Rücknavigation, vergangenes und zukünftiges Datum und „Heute“ im Browser geprüft. |
| T-ET-02 | Bestanden. Vier Standardmahlzeiten, Anlage, Umbenennung, Reihenfolge, Trennung der Tage und die sichtbare Löschsperre bei gefüllter Mahlzeit geprüft. |
| T-ET-03 | Bestanden. Suchbegriffe für Marke und Variante, Favoriten, Ausschluss archivierter Lebensmittel und beide Speicheraktionen mit gleichem Tag und gleicher Mahlzeit geprüft. |
| T-ET-04 | Bestanden. Grammbezogene Stückeinheit, Liter bei Basis 100 ml, Teilportion ohne Grammgewicht, Dezimalkomma/-punkt und Abweisung negativer Mengen sowie unzulässiger Massen-/Volumenumrechnung geprüft. |
| T-ET-05 | Bestanden. Eintrag unter derselben ID in einen anderen Tag und eine andere Mahlzeit verschoben. Abbruch und bestätigte Löschung praktisch geprüft. |
| T-ET-06 | Bestanden. Namen, Marke, Umrechnungsfaktoren und Nährwerte der Produktquelle geändert, Produkt archiviert und über die Oberfläche gelöscht. Der Eintrag blieb vollständig und wurde nach Löschung mit der ursprünglichen Stückbasis korrekt neu berechnet. Die Sperre für unbekannte Datensätze und andere Stores wurde am Diff geprüft. |
| T-ET-07 | Bestanden. Tageswerte, Nullwert, Null mit fehlender Angabe, teilweise bekannte Summen, leere Bilanz und getrennte Zusatzeinheiten im Browser anhand der gespeicherten Werte und sichtbaren Kennzeichnung geprüft. |
| T-ET-08 | Bestanden. Format-1-Rundlauf mit Tagebuchdaten über den vorhandenen Restore-Dialog. Ein synthetisches Archiv des tatsächlichen Altbuilds 0.3.5.5-b001 ohne Tagebuchdaten wurde ebenfalls wiederhergestellt. |
| T-ET-09 | Bestanden im geprüften Umfang. Navigation mit abgelehntem und bestätigtem Verwerfen, Datenpersistenz, Offline-Neustart und Speicherung offline geprüft. |
| T-ET-10 | Bestanden im geprüften Umfang. Lebensmittel, Nährwertversionen, Bildbytes und Einstellungen mit dem synthetischen Altstand verglichen. Hauptnavigation, Buildanzeige und DEV-Kennzeichnung im Browser geprüft. |
| T-E15-01 | Bestanden. Menü ohne Speicherbereinigung und Schaltfläche geprüft. Diff-Kontrolle bestätigte die Entfernung des exklusiven Handlers und Cursor-Schreibpfads. |
| T-E15-02 | Bestanden für den Bestandsschutz. Altbuild erzeugte ein synthetisches Format-1-Archiv mit `images.ocr`, `nutrients.extraction.warnings` und `qualified_values`. Beim simulierten Versionswechsel unter derselben Origin mit deaktivierten Service Workern sowie nach Start, tatsächlichem Restore und neuem Export blieben alle geprüften historischen Felder erhalten. |
| T-E15-03 | Bestanden. Plausibilitätswarnung und KI-Hinweis in der Oberfläche, kontrollierte Übernahme und dauerhaft gespeicherte KI-Herkunft geprüft. Speicherverwaltung, Bildoptimierungseinstellungen und E-011-Einstieg waren sichtbar. |

Im separaten Versuch zum automatischen Service-Worker-Wechsel wurde weiterhin der alte Build angezeigt. Die Prüfung des Bestandserhalts beim Wechsel nutzte deshalb einen isolierten Origin mit manuell gewechselten Serverdateien und deaktiviertem Service Worker. Der Offline-Neustart von 0.4.1-b001 wurde mit aktivem Service Worker separat bestätigt. Native iPhone-, Safari- und Android-Prüfungen stehen aus.

## Korrekturprüfung 0.4.1-b002

Der Anwender meldete für b001 am 15.12.2026 auf einem iPhone in TEST 10/10 durchgeführte Prüfbereiche und 95/95 bestandene Einzelprüfpunkte. F-017 und F-018 blieben offen. Für b002 wurden folgende gezielte Prüfungen in isoliertem Chromium auf Port 3000 mit synthetischen Daten ausgeführt.

| ID | Ergebnis und Methode |
| --- | --- |
| K-01 | Bestanden. Wiederholtes Verschieben einer leeren Mahlzeit in einer langen Tagesansicht. Position der Bedienelemente oberhalb der Fußnavigation, Aufklappzustände und automatische Neusortierung nach Zeitänderung geprüft. |
| K-02 | Bestanden. Einheitenauswahl bei 100 g, 100 ml, direkter Portionsbasis und Portionsbasis mit explizitem Volumen geprüft. Portion, Stück, Packung und passende Volumeneinheiten erschienen. Nicht ableitbare Einheiten fehlten. |
| K-03 | Bestanden. Dezimalkomma, Dezimalpunkt, halbe Portion und produktspezifische Dosierung geprüft. Nach Änderung und anschließender Löschung der synthetischen Produktquelle wurde ein Eintrag mit gespeicherten Faktoren und Nährwerten neu berechnet. |
| K-04 | Bestanden nach Z-01 und Z-02. Die vorherige Einschränkung für ungültige historische Zeiten ist durch die genehmigte Dreigruppensortierung und den Format-1-Restoreversuch geschlossen. |
| K-05 | Bestanden. Mit b001 gespeicherte Tagebuchdaten auf derselben lokalen Origin in b002 geöffnet. Tagesbilanz, Datensätze, individuelle Mahlzeiten, Bild-Hashes, Lebensmittel, Nährwertversionen und Einstellungen verglichen. Backups beider Builds im bestehenden Format 1 über den Restore-Dialog wiederhergestellt. Der Serverwechsel erfolgte für diese Prüfung mit deaktiviertem Service Worker. |
| K-06 | Bestanden. In einem separaten Profil mit aktivem Service Worker b002 und zugehörigen Cache geprüft. Offline-Neustart, Hauptnavigation sowie abgelehnte und bestätigte Navigation bei einem ungespeicherten Entwurf geprüft. |

Native Geräteprüfung und Anwenderabnahme von b002 stehen aus.


### Gezielte Nachprüfung der Ergänzung E-016

Chromium 156 mit frischem, isoliertem Profil und synthetischen Testdaten auf Port 3000.

| ID | Ergebnis und Methode |
| --- | --- |
| Z-01 | Bestanden. Ein über den regulären Restore-Dialog akzeptiertes Format-1-Archiv enthielt gültige und gleiche Zeiten, einen ungültigen Zeitstring, leere Werte, einen Nullwert und ein fehlendes Zeitfeld. Reihenfolge der drei Mahlzeitengruppen, stabile Reihenfolge innerhalb der Mahlzeiten und die Kennzeichnung „Keine gültige Uhrzeit“ geprüft. Datenvergleich vor und nach Anzeige sowie nach erneutem Laden ohne Abweichung. Der Editor ließ das Zeitfeld leer und verlangte vor dem Speichern eine gültige Zeit. Die ausdrücklich gespeicherte Korrektur verschob Eintrag und Mahlzeit. Nährwertmomentaufnahme und berechnete Werte blieben gleich. |
| Z-02 | Bestanden. Chronologie bei ausschließlich gültigen Zeiten, Wechsel zwischen den drei Gruppen, manuelles Verschieben leerer Mahlzeiten, Aufklappzustand und Sichtbarkeit der betroffenen Bedienelemente geprüft. Die Tagesbilanz blieb nach der reinen Zeitkorrektur gleich. |
| Z-03 | Bestanden. Auf derselben lokalen Origin b001 mit aktivem Service Worker gestartet und synthetische Tagebucheinträge gespeichert. Die reguläre Aktualisierungsfunktion löste die Installation aus. b002 wartete, solange alte App-Seiten offen waren. Nach deren Schließen und regulärem Neustart war b002 aktiv und nur der Cache `nutritrack-shell-0.4.1-b002` vorhanden. Die gespeicherten Daten einschließlich synthetischer Lebensmittel, Tagebucheinträge und Bild-Hashes blieben erhalten. Der Offline-Neustart mit b002 war erfolgreich. |

Die native iPhone-Anwenderabnahme von b002 steht aus.

## Technische Prüfungen 0.4.1-b003

Die iPhone-Anwenderabnahme von b002 erreichte laut Auftraggeber am 15.12.2026 4/4 Prüfbereiche und 32/32 Einzelprüfpunkte. F-017, F-018 und E-016 sind abgenommen. b003 wurde in isoliertem Chromium mit synthetischen Daten geprüft.

| ID | Ergebnis und Methode |
| --- | --- |
| T-B003-01 | Bestanden. Buildanzeige im Kopf aller fünf Hauptseiten im hellen und dunklen Design bei 375 px geprüft. Keine zweite Buildnummer. DEV-Kennzeichnung und Updateaktion sichtbar. Die Updateaktion wurde in T-B003-05 ausgelöst. |
| T-B003-02 | Bestanden. Milch je 100 ml mit Gramm-EL gespeichert. Editorwarnung und Tagebuchhinweis geprüft. Nach Eintragen von 15 ml war EL verfügbar und lieferte die erwartete Nährwertmenge. Ergänzend Massenbasis und direkte Portionsbasis mit hinterlegter Volumenportion und nicht verrechenbarer Stückeinheit geprüft. |
| T-B003-03 | Bestanden. Vorbereitete JSON-Daten einschließlich altem Schema ohne `units`, doppeltem Namen, ungültiger Menge und Herkunft geprüft. Konfliktschutz, „Keine“, Abwahl, Quellkennzeichnung, unbekannte Mengen, Speicherung und manuelle Quellenkorrektur sowie Tagebuchauswahl geprüft. |
| T-B003-04 | Bestanden. Ein vorhandenes und ein neues synthetisches Produkt mit Einheiten in ein Format-1-Archiv geschrieben und über den bestehenden Dialog wiederhergestellt. Einheitenherkunft, unveränderte Nährwertversionen, IDs, Bild-Hashes, Bildhistorien und Tagebuchdaten geprüft. Ein Archiv mit Einheiten ohne Quellenangabe war weiterhin wiederherstellbar. Individueller Massenprompt blieb erhalten. Bestätigtes Zurücksetzen stellte den vollständigen Standard 1.3 her. |
| T-B003-05 | Bestanden. Regulärer Service-Worker-Wechsel b002 → b003 auf derselben lokalen Origin, einschließlich Waiting-Zustand und Neustart nach Schließen alter App-Seiten. Cache und Offline-Neustart nachgewiesen. Synthetische Lebensmittel, Bild-Hashes und Tagebuchmomentaufnahmen unverändert. JavaScript-Syntaxprüfung sowie Diff-Prüfung ohne Befund. |

Externe KI-Erfassung und native iPhone-Anwenderabnahme von b003 wurden nicht durchgeführt.

## Technische Prüfungen 0.4.1-b004

b003 wurde erfolgreich in TEST bereitgestellt. Die Anwenderabnahme U-B003-01 wurde bei 3/8 bestätigten Prüfpunkten unterbrochen. Die übrigen fünf Punkte bleiben ungeprüft. Der Anwender hat die Verlagerung der Aktualisierungsaktion als E-021 genehmigt.

| ID | Ergebnis und Methode |
| --- | --- |
| T-B004-01 | Bestanden. Isoliertes Chromium mit lokal nachgebildeter TEST-Origin. Build-ID, Button rechts daneben, TEST-Kennzeichnung und Datenbankstatus auf allen fünf Hauptseiten im hellen Design bei 320 px und im dunklen Design bei 375 px geprüft. Keine doppelten Buttons, Überlappungen oder horizontales Scrollen beobachtet. |
| T-B004-02 | Bestanden. Nach geänderter Tagebuchmenge blieb der Kopfbutton deaktiviert. Abgelehnte Navigation erhielt den Entwurf, bestätigte Navigation gab den Button wieder frei. Gegen einen ausschließlich lokalen Nachfolger zeigte der Kopfbereich bei wartendem Service Worker die Bereitschaft an. Die Meldung blieb beim Seitenwechsel sichtbar. Reguläre Aktivierung nach Schließen der App-Seite bestätigt. Die Status- und Fehlerzweige wurden am Diff geprüft. |
| T-B004-03 | Bestanden. Tatsächlicher Service-Worker-Wechsel von b003 auf b004 auf derselben lokal nachgebildeten TEST-Origin. Reguläre Aktivierung nach Schließen der alten App-Seiten, Cache b004 und Offline-Neustart nachgewiesen. Synthetische Produktdaten, Einheiten samt Herkunft, Bilddatensätze und -Hashes sowie Tagebuchdaten blieben erhalten. JavaScript-Syntaxprüfung und `git diff --check` ohne Befund. |

Die native iPhone-Anwenderabnahme und die praktische externe Erprobung beider KI-Prompts stehen aus.

## Technische Prüfungen 0.4.1-b005

b004 wurde erfolgreich in TEST bereitgestellt. S-B004-01 bis S-B004-05 bestanden. S-B004-03 und S-B004-04 liefen wegen HTTP 403 am Netzwerkproxy unter nachgebildeter TEST-Origin. Die Anwenderabnahme U-B003-01 wurde nach 3/8 bestätigten Prüfpunkten unterbrochen. Die übrigen fünf Punkte bleiben ungeprüft. Die Fortsetzung ist mit b005 geplant.

| ID | Ergebnis und Methode |
| --- | --- |
| T-B005-01 | Bestanden. Isoliertes Chromium bei 375 px im Light- und Dark-Modus. Laufende Prüfung, erfolgreiche echte Service-Worker-Prüfung ohne Update, HTTP-503-Fehler, Offline-Zustand und wartenden lokalen Test-Nachfolger geprüft. Die im Browser gemessenen Ausblendezeiten betrugen 5.000 ms für Erfolg und jeweils 10.000 ms für Fehler und Offline. Wiederholtes Antippen während einer laufenden Prüfung löste nur einen Aufruf von `registration.update()` aus. Alte Timer blendeten neue Meldungen nicht aus. Der Datenbankstatus blieb erhalten. |
| T-B005-02 | Bestanden. Regulärer Service-Worker-Wechsel b004 → b005 auf derselben lokal nachgebildeten TEST-Origin, Wartezustand und anschließende Aktivierung nach Schließen der alten App-Seiten. Cache und Offline-Neustart mit b005 bestätigt. Synthetische Lebensmittel, Bilddatensätze und -Hashes, Maßeinheiten samt Herkunft sowie Tagebuchdaten blieben erhalten. Ein geschützter Entwurf sperrte den Updatebutton und blieb nach abgelehnter Navigation erhalten. JavaScript-Syntaxprüfung und vollständige Diff-Prüfung einschließlich `git diff --check` ohne Befund. |

## Technische Prüfungen 0.4.2-b001

Lokale Entwicklung auf Basis von `d87e2f39bf84e31123aadb99826e16cec056d8fc`. Alle acht Bereiche wurden in einem isolierten Chromium 156 mit synthetischen Daten unter einer lokalen Loopback-Adresse geprüft. Browseraktionen und direkte Aufrufe der Anwendungsfunktionen sind nachfolgend unterschieden. Die lokalen Entwicklungsprüfungen fanden vor der TEST-Veröffentlichung und der Anwenderabnahme statt.

| ID | Ergebnis und Nachweis |
|---|---|
| NZ-T01 | Bestanden. Im Editor Profile angelegt, bearbeitet, dupliziert und archiviert. Standard gesetzt, aufgehoben und gewechselt. Leerer Name, fehlende Ziele, negative, ungültige und nicht endliche Eingaben abgewiesen. Null, Komma und Punkt gespeichert. |
| NZ-T02 | Bestanden. Vorschau ohne Zieldatensatz, erster Eintrag über die Oberfläche mit Standardkopie, explizite Tagesauswahl sowie „Ohne Zielprofil“ mit anschließendem Eintrag über die Tagebuchfunktion. Veraltete Ziel-, Profil- und Tagebuchrevisionen abgewiesen. Ein absichtlich nicht speicherbarer Eintrag hinterließ kein Tagesziel. |
| NZ-T03 | Bestanden. Direkte Berechnungsprüfungen für alle drei Arten unter, auf und über dem Ziel, Nullziele und fehlende Makroangabe. Im Editor 122,4 kcal aus Makros bei 100 kcal Ziel, Speichern trotz Abweichung. Anzeige 120 % bei 120 von 100 kcal. |
| NZ-T04 | Bestanden. Alter Tag ohne automatische Ziele trotz Standard. Umbenennung und Wertänderung ließen gespeicherte Kopien unverändert. Aktualisierte Fassung bewusst nur dem vergangenen Tag zugeordnet. Archivierung und Entfernen des letzten Eintrags über die Tagebuchfunktion ließen die heutige Kopie bestehen. |
| NZ-T05 | Bestanden. Zink in mg im Editor und in der Bilanz. Direkte Summen- und Statusprüfungen zu Null, fehlenden Werten, Teilangaben, getrennter Behandlung von g und mg, sicher erreichtem Minimum, überschrittenem Maximum und ungewisser Einhaltung. |
| NZ-T06 | Bestanden. Simuliertes mobiles Browserfenster mit 375 × 812 CSS-Pixeln, Hell- und Dunkeldarstellung, vier Hauptwerte, Energiekreis, drei Balken und ausgeklappte Zusatzwerte. Ersetzungsbestätigung, abgebrochene und bestätigte Navigation bei Änderungen sowie gesperrte Aktualisierungsaktion geprüft. |
| NZ-T07 | Bestanden. Lokal echte ZIPs mit der jeweiligen Backupfunktion erstellt. Im Offline-Browser nach Löschen der Zieldaten über die Restore-Oberfläche mit Sicherheitsbackup wiederhergestellt. Anschließend unter 0.4.1-b005 erstellte ZIP ohne Ziele wiederhergestellt. Nach jedem Durchlauf alle zwölf exportierten Stores einschließlich Bildbytes mit dem jeweiligen Ausgangsbestand verglichen. |
| NZ-T08 | Bestanden. Unter derselben lokalen Origin zuerst 0.4.1-b005 mit synthetischen Bestandsdaten, dann Update über die Anwendung. Auf wartenden Worker gewartet, Fenster geschlossen und neu geöffnet. Aktiver Worker, neuer Cache, Buildanzeige und weiterer Neustart mit simulierter Netztrennung bestätigt. Alle zwölf Stores einschließlich Produkt, Nährwertversionen, Produkt- und Nährwertbildern, Bildhistorie, Tagebuch und sonstigen Testdaten unverändert. Keine rückwirkenden Ziele. |

Im ersten Versuchsaufbau wurde das Fenster vor dem wartenden Worker geschlossen. Ein synthetischer Tagebucheintrag ohne Zeitstempel wurde als ungültig erkannt. Der abschließende Lauf wartete auf den Worker und verwendete bereits unter b005 validierte Einträge.

Quellcodeprüfung ergänzend zu den Läufen: unveränderte Datenbank- und Backupversion, Ausschluss von `backups`, beide 512-MiB-Grenzen, unveränderte Umgebungserkennung und Begrenzung der grafischen Füllung. Die lokalen Entwicklungsprüfungen umfassten keine Lastprüfung, keine native iPhone- oder Android-Abnahme und keinen öffentlichen Versionswechsel. Die spätere iPhone-Abnahme ist separat dokumentiert.

### Reproduzierbarer SHA-256-Fingerprint

Im Repository-Stamm mit GNU-Werkzeugen ausführen. Die Liste enthält versionierte und neue, nicht ignorierte Dateien. Die Pfade werden byteweise sortiert und mit Nullbytes getrennt verarbeitet. Der äußere Hash umfasst die nullterminierten SHA-256-Prüfsummen samt relativen Pfaden. Git-Metadaten, Zeitstempel, Berechtigungen und externe Testdateien gehen nicht ein. Der Fingerprint des veröffentlichten b001 bezieht sich auf den unten angegebenen Quellcommit und TEST-Snapshot. Die später ergänzte Dokumentation verändert den Fingerprint des lokalen Dateistands. Dessen Ergebniswert steht zur Vermeidung eines Selbstbezugs im Abschlussbericht.

```sh
git ls-files -z --cached --others --exclude-standard | LC_ALL=C sort -zu | xargs -0 sha256sum --zero | sha256sum
```

## TEST-Bereitstellung und Abnahme 0.4.2-b001

### Veröffentlichter Stand

| Referenz | Wert |
|---|---|
| Quellcommit auf `develop/0.4.2` | `1b45db87bf6f3761bef23a47c879e5ebe97987c6` |
| TEST-Snapshot | `cbc88fae546a58625a8bfb1f8115750dcd7b024b` |
| Gemeinsamer Git-Tree mit 40 Dateien | `adadb4c7e68ae113ad1bddb31d4235935dd1b0d0` |
| SHA-256-Fingerprint des veröffentlichten b001 | `394949d54f836f99b9b04b6919353ca33674376652b692c1a83b88c782e8d346` |

### TEST-Bereitstellung am 16.12.2026

| ID | Ergebnis und Nachweis |
|---|---|
| S-B001-01 | Bestanden. Dateibestand, Tree und Fingerprint waren identisch. Der neutrale Snapshot hatte nur den vorherigen TEST-Commit als Elterncommit. Die Datenschutzprüfung blieb ohne Befund. |
| S-B001-02 | Bestanden. [Pages-Lauf 49753269315](https://github.com/nutritrack-testing/nutritrack/actions/runs/49753269315) und Deployment `8593884653` für TEST waren erfolgreich. PROD blieb unverändert. |
| S-B001-03 | Bestanden. Die öffentliche [TEST-Anwendung](https://nutritrack-testing.github.io/nutritrack/) antwortete mit HTTP 200. Buildanzeige, TEST-Kennzeichnung, „Heute“, Hauptnavigation, Aktualisierungsbutton, Datenbankstatus und Menüpunkt „Nährwertziele“ waren vorhanden. |
| S-B001-04 | Bestanden. Standardprofil und Tageszuordnung gespeichert. Nach einem Eintrag zeigte die Übersicht 100 von 400 kcal (25 %) und die Hauptmakronährstoffe. Im aufgeklappten Bereich waren die Ballaststoffe sichtbar. Die Änderung des Profilnamens und des Energieziels auf 600 kcal ließ die Tageskopie unverändert. |
| S-B001-05 | Bestanden. TEST-main entsprach dem Snapshot. Draft-PR #13 war offen und nicht gemergt. Der Head entsprach dem Quellcommit, die Basis dem unveränderten PROD-main `d87e2f39bf84e31123aadb99826e16cec056d8fc` (`0.4.1-b005`). |

Codex prüfte S-B001-03 und S-B001-04 in einem isolierten Chromium 156 mit synthetischen Testdaten direkt auf der öffentlichen TEST-Origin. Nur die mobile Fenstergröße von 375 × 812 CSS-Pixeln war simuliert. Die bekannte Node.js-20-Warnung zu `actions/upload-artifact@v4` blockierte den Pages-Lauf nicht und blieb unbearbeitet.

### Anwenderabnahme am 16.12.2026

Der Anwender bestätigte die folgenden Ergebnisse auf dem iPhone in der installierten TEST-PWA. Die Projektleitung schloss damit die native iPhone-Anwenderabnahme für b001 ab.

| ID | Prüfbereich | Bestanden |
|---|---|---:|
| U-NZ-01 | Versionswechsel und Bestandsschutz | 7/7 |
| U-NZ-02 | Zielprofilverwaltung | 12/12 |
| U-NZ-03 | Tagesübersicht und Zielberechnung | 14/14 |
| U-NZ-04 | Tageszuordnung und historische Ziele | 12/12 |
| U-NZ-05 | Datensicherung und Wiederherstellung | 13/13 |
| **Gesamt** | **5/5 Prüfbereiche** | **58/58** |

### Prüfbilanz und Grenzen

Die 8/8 technischen Entwicklungsprüfungen, 5/5 TEST-Bereitstellungsprüfungen und 58/58 praktischen Anwenderprüfpunkte ergeben **71/71**. Die 16/16 umgesetzten und abgenommenen Anforderungen NZ-001 bis NZ-016 werden nicht zusätzlich gezählt.

Es wurden keine neuen Programmfehler gemeldet. Alle Abnahmekriterien für b001 sind erfüllt. Die Verbesserungsvorschläge E-022 bis E-026 werden als [eigenständige Erweiterungen](PFLICHTENHEFT.md#geplante-erweiterungen-nach-042-b001) geführt. Eine native Android-Anwenderabnahme und eine Extrembelastungsprüfung fanden nicht statt. Die PROD-Freigabe für 0.4.2 steht aus.

## Lokale Prüfungen 0.4.2-b002

Basis der lokalen Entwicklung war der reine Dokumentationscommit `157d8fde6cc64285ee9d3a9203b6bcfa164f21a2` auf `develop/0.4.2`. Die Abnahme von b001 mit 58/58 Anwenderprüfpunkten und insgesamt 71/71 bleibt gültig. Die anschließende [TEST-Bereitstellung und iPhone-Abnahme von b002](#test-bereitstellung-und-abnahme-042-b002) sind getrennt dokumentiert.

Gemäß der [änderungsbezogenen Prüfstrategie](#änderungsbezogene-prüf--und-teststrategie) wurden nur die neuen und geänderten Funktionen und die unmittelbar betroffenen Schnittstellen geprüft. Alle vier Bereiche liefen lokal in Chromium 156 unter einer Loopback-Adresse, jeweils in einem isolierten Browserkontext mit synthetischen Daten. IndexedDB, die Navigation, die Speichervorgänge und die Dialoge liefen tatsächlich im Browser. Die mobilen Fenstergrößen, die Netztrennung und ein Browser-History-Ereignis wurden simuliert.

| Prüfbereich | Anforderungen im [Pflichtenheft](PFLICHTENHEFT.md#042-b002) | Anzahl | Ergebnis |
|---|---|---:|---|
| B002-T01 – Menüstruktur | E022-01 bis E022-06 | 6 | Bestanden |
| B002-T02 – Navigation | E023-01 bis E023-08 | 8 | Lokal bestanden. Die native Darstellung war zum Zeitpunkt des lokalen Laufs noch offen. |
| B002-T03 – Bildoptimierungsabschluss | E024-01 bis E024-08 | 8 | Bestanden |
| B002-T04 – Archivverwaltung | E025-01 bis E025-12 | 12 | Bestanden |
| **Gesamt** | **34 Anforderungen zugeordnet** | **34** | **4/4 lokale Prüfbereiche** |

### B002-T01 – Menüstruktur

In beiden Designs die fünf Menüzweige und ihre elf Einträge bis zur jeweiligen Funktion geöffnet. Die Hauptnavigation behielt ihre fünf Ziele. Die Versionsanzeige lautete `0.4.2-b002`. Versions- und Updatebereich sowie die Kennzeichnung der lokalen Umgebung blieben sichtbar. Beim verwendeten dynamischen Port ist `UNKNOWN` die erwartete Kennzeichnung. Die drei neuen Module waren im Build-Cache vorhanden. Für verschobene Funktionen wurde die Erreichbarkeit geprüft, ohne die fachlichen Abnahmen zu wiederholen.

### B002-T02 – Navigation

- Bei leerem Verlauf waren beide Richtungen gesperrt. Wiederholtes Öffnen der aktuellen Startseite fügte keinen Schritt hinzu. Zurück und Vor führten über Haupt- und Unterseiten. Ein neuer Weg nach „Zurück“ entfernte den Vorwärtszweig.
- Mit 22 synthetischen Produkten blieben Suchbegriff, Favoritenfilter, Sortierung und Listenposition erhalten. Die Rückkehr stellte das Tagesdatum, die Lebensmittelsuche und den ausgeklappten Nährwertbereich wieder her. Ein gespeicherter Eintrag blieb bestehen. Ein zwischenzeitlich entfernter Produktdatensatz führte zur Liste.
- Bei der Codeprüfung fiel auf, dass der alternative Rückweg über „Produkte“ die Liste ohne Filter öffnen konnte. Nach der Angleichung an die Verlaufsnavigation wurde dieser Weg mit 16 synthetischen Produkten geprüft. Der erste Vergleich verwendete die Position vor dem automatischen Scrollen zum Bearbeitungsknopf. Beim Abgleich mit der tatsächlichen Klickposition blieb diese ebenso wie Suche, Filter und Sortierung erhalten. Abbruch der Vorwärtsnavigation erhielt Entwurf und Vorwärtsziel.
- Verbleib im Produkteditor und Verwerfen, offene KI-JSON-Eingabe, geänderter Massenprompt, Zielprofil und Tagebuchmenge geprüft. Abgebrochene Wechsel ließen die Eingaben bestehen. Ein synthetisches `popstate`-Ereignis wechselte die Ansicht nicht. Nach Offline-Neuladen war die Historie leer und die Bildoptimierung erreichbar.
- Bei 375 × 812 und 812 × 375 CSS-Pixeln blieb die Leiste beim Scrollen sichtbar. Wegen des Überlagerungsrisikos im Querformat wurde zusätzlich die Position eines fokussierten Eingabefelds zwischen Editorleiste und Hauptnavigation geprüft. Die echte iPhone-Tastatur war dabei nicht verfügbar.

### B002-T03 – Bildoptimierungsabschluss

- Mit leerem Bildbestand erschien „Keine Optimierung erforderlich“ ohne Division durch null. Auch ein bereits optimiertes Bild löste keine weitere Übernahme aus.
- Ein synthetisches PNG durchlief Sicherung, Download, Vorschau und bestätigte Speicherung. Während der Vorschau blieben die Daten unverändert. Nach dem Worker-Abschluss entsprachen die angezeigten Werte den direkt aus IndexedDB gelesenen Blob-Größen. Aus 254.203 Byte wurden 234.532 Byte. Die Ersparnis betrug 19.671 Byte bzw. 7,74 %. Ein Bild wurde geprüft und gespeichert, keines übersprungen, keine Fehler.
- Ein manueller Abbruch nach der Vorschau und ein durch eine konkurrierende Datenänderung gezielt ausgelöster echter Speicherkonflikt hinterließen jeweils null gespeicherte Optimierungen und null Byte Ersparnis. Der Konflikt wurde als Fehler ausgewiesen. Ein unlesbarer synthetischer Bilddatensatz wurde zur Abgrenzung von einem normalen Überspringen geprüft und als Fehler gezählt. Escape schloss die Ergebnisübersicht nicht. Erst die Bestätigung beendete die Anzeige.
- Keine erneute umfassende Prüfung des Algorithmus, der Bildqualität oder der Sicherungsfunktion. Der native Teilen-Dialog wurde nicht geprüft.

### B002-T04 – Archivverwaltung

Je zwei archivierte Lebensmittel und Zielprofile mit zugehörigen historischen Einträgen und Tageskopien angelegt. Anzahlen, Wechsel der Datensatzart, Suche, leere Trefferliste, Details, Reaktivierung und einzeln bestätigte Löschung einschließlich Abbruch geprüft. Eine synthetische Rezeptabhängigkeit sperrte die Produktlöschung. Wegen des Risikos einer zwischenzeitlichen Profiländerung wurde ein Löschversuch mit veralteter Revision ausgelöst und abgewiesen.

Nach erfolgreichen Aktionen aktualisierten sich die Zähler. Die reaktivierten Datensätze behielten ihre IDs und erschienen wieder in den aktiven Übersichten. Das reaktivierte Profil war kein Standardprofil. Das zuletzt leere Archiv zeigte einen entsprechenden Hinweis. Der Vorher-Nachher-Vergleich der betroffenen Tagebucheinträge und Tageszielkopien ergab keine Änderung.

### B002-T04-A01 – Beide Lebensmittellöschwege

Am 16.12.2026 wurde ausschließlich die Korrektur E-025-A01 zu E025-08 im lokalen Build `0.4.2-b002` geprüft. Der Lauf erfolgte auf Debian 13 in einem isolierten Chromium 156.0.8078.79 unter `http://127.0.0.1:3000/` mit vier synthetischen Lebensmitteln. Die Bedienung der Dialoge und die IndexedDB-Transaktionen liefen tatsächlich im Browser. Beide Vorschauen nannten Produktname, LM-Code, Nährwertversionen und Bilder und wiesen auf die Unwiderruflichkeit hin.

| Nr. | Prüfpunkt | Tatsächliches Ergebnis |
|---|---|---|
| 1 | Aktives Lebensmittel | Bestanden. LM000001 direkt in der Produktliste bestätigt und ohne vorherige Archivierung gelöscht. |
| 2 | Archiviertes Lebensmittel | Bestanden. LM000002 über das zentrale Archiv bestätigt und gelöscht. Bei beiden Löschungen entfielen nur das gewählte Produkt, seine zwei Nährwertversionen, sein aktuelles und sein historisches Bild sowie sein Bildzähler. |
| 3 | Abbruch | Bestanden. Nach „Abbrechen“ stimmten auf beiden Wegen die Inhalte aller zehn von der Löschlogik gelesenen Stores einschließlich der Bildbytes mit dem jeweiligen Ausgangsstand überein. |
| 4 | Löschsperren | Bestanden. Ein Eintrag im Rezept-Store und ein unbekanntes Tagebuchformat blockierten beide Wege jeweils einzeln. Eine erst zwischen Vorschau und Bestätigung eingetragene Rezeptabhängigkeit verhinderte ebenfalls beide Löschungen. Keine Erfolgsmeldung bei Sperre. |
| 5 | Historische Einträge | Bestanden. Der vollständige gespeicherte Tagebuchtag mit den beiden betroffenen Einträgen und ihren Nährwertmomentaufnahmen blieb nach jeder Löschung unverändert. |
| 6 | Aktualisierung | Bestanden. Produktliste und Archiv zeigten nach erfolgreichem Löschen jeweils eine Erfolgsmeldung und das verbleibende Kontrollprodukt. Beide Anzahlen sanken von zwei auf eins. |

**6/6 lokal bestanden.** Zwei Anläufe endeten vorzeitig, weil das externe Prüfskript eine Sperrmeldung zu früh auslas und anschließend den Menüeintrag „Archiv“ nicht fand. Das Skript wartet jetzt auf den Dialog und wählt „Archiv“ über den sichtbaren Text aus. Der vollständige Lauf gelang ohne weitere Programmänderung. Die bisherigen Prüfergebnisse und Abnahmen bleiben gültig. Keine erneute Prüfung anderer Funktionen und keine Geräteabnahme.

### Grenzen der lokalen Prüfungen

Der lokalen Prüfung folgte die separate iPhone-Abnahme. Für die Geräteprüfung waren die fixe Leiste, die Erreichbarkeit fokussierter Felder und die Safe Areas bei geöffneter und geschlossener Bildschirmtastatur in Hoch- und Querformat vorgesehen. Auch das tatsächliche Verhalten beim Verlassen der PWA und native Navigationsgesten ließen sich lokal nicht zuverlässig beurteilen. Die Tests im lokalen Browser belegen keine native iPhone- oder Android-Abnahme. Keine vollständige Regression, keine erneute Fachabnahme der Nährwertberechnung, Zielprofile, KI-Importe oder des Tagebuchs.

Die Quellcodekontrolle bestätigt unveränderte IndexedDB-Version 1, Backupformat 1 und beide 512-MiB-Grenzen. Die zwölf regulären Export-Stores bleiben erhalten. Die Syntaxkontrolle beschränkt sich auf geänderte und neue JavaScript-Dateien. Der Fingerprint des vollständigen lokalen Stands folgt dem [dokumentierten Verfahren](#reproduzierbarer-sha-256-fingerprint) und wird im Abschlussbericht angegeben.

## TEST-Bereitstellung und Abnahme 0.4.2-b002

### Veröffentlichter Stand vom 16.12.2026

| Referenz | Wert |
|---|---|
| Quellcommit auf `develop/0.4.2` | `a9413a4f83fc404edd55f90e422ffdf4f7b1fade` |
| TEST-Snapshot | `ee14701aedcf0e6e1a7dd6bf84a688e7b34aab30` |
| Gemeinsamer Git-Tree mit 43 Dateien | `6cd48243bda8e48db58f93c3e3479739a5d429b9` |
| SHA-256-Fingerprint des veröffentlichten b002 | `6b722a6fb58e74fad0f801bbfa181d48e3bdd9eaddbdbf8fd9856f908222ce95` |

Der Fingerprint gilt für die in TEST abgenommene Fassung. Der spätere lokale Dokumentationsabschluss erhält einen eigenen Fingerprint im Abschlussbericht.

### Bereitstellungsprüfungen

| ID | Ergebnis und Nachweis |
|---|---|
| B002-S01 | Bestanden. Vor und nach dem Entwicklungscommit sowie im TEST-Snapshot stimmten Fingerprint und Dateibestand überein. Quelle und Snapshot hatten denselben Git-Tree. Der neutrale Snapshot hatte nur den vorherigen TEST-Commit `cbc88fae546a58625a8bfb1f8115750dcd7b024b` als Elterncommit. Datenschutzprüfung ohne Befund. |
| B002-S02 | Bestanden. [Pages-Lauf 49799387760](https://github.com/nutritrack-testing/nutritrack/actions/runs/49799387760) und Deployment `8599919916` waren erfolgreich. Die öffentliche [TEST-Adresse](https://nutritrack-testing.github.io/nutritrack/) antwortete mit HTTP 200 und zeigte `0.4.2-b002`. |
| B002-S03 | Bestanden. Die Anwendung zeigte die Kennzeichnung TEST. Die Veröffentlichung erfolgte ausschließlich in TEST. PR #13 blieb offen, im Draft-Status und ungemergt. PROD-main blieb auf `d87e2f39bf84e31123aadb99826e16cec056d8fc` (`0.4.1-b005`). |

Codex rief die öffentliche TEST-Adresse direkt in einem isolierten Chromium 156 auf. Die TEST-Origin wurde nicht simuliert. Die Prüfung beschränkte sich auf Dateistand, Version und Zielumgebung. Die bekannte Node.js-20-Warnung zu `actions/upload-artifact@v4` blockierte den Pages-Lauf nicht.

### Native iPhone-Anwenderabnahme am 16.12.2026

Der Anwender schloss die Abnahme in der installierten TEST-PWA ab. Die Tabelle gibt die ursprünglichen Ergebnisse wieder. Der Anwender akzeptierte beide Abweichungen in U-B002-02 anschließend ausdrücklich.

| ID | Prüfbereich | Bestanden | Akzeptierte Abweichungen |
|---|---|---:|---:|
| U-B002-01 | Menüstruktur | 9/9 | 0 |
| U-B002-02 | Vor- und Zurücknavigation | 13/15 | 2 |
| U-B002-03 | Bildoptimierungsabschluss | 9/9 | 0 |
| U-B002-04 | Archivverwaltung einschließlich E-025-A01 | 16/16 | 0 |
| **Gesamt** | **Vier Prüfbereiche** | **47/49** | **2** |

**Akzeptierte Abweichungen in U-B002-02**

- **F-019 – Fixierte untere Hauptnavigation.** Der Anwender nahm die Beanstandung zurück. Die dauerhafte Fixierung ist ausdrücklich gewünscht. F-019 wurde durch Anwenderentscheidung ohne technische Änderung geschlossen.
- **E-023-A01 – Native iPhone-Navigationsgesten.** Seitliche Wischgesten stehen dem Anwender in der installierten PWA nicht zur Verfügung. Er akzeptiert die vorhandenen Schaltflächen „Zurück“ und „Vor“. Es wird keine zusätzliche Gestensteuerung entwickelt. Der Schutz ungespeicherter Änderungen bleibt verpflichtend.

**Weitere Ergebnisse**

- **F-020 – Flackern bei Texteingaben.** Beim erneuten iPhone-Test trat das Flackern kaum noch auf. Der Anwender meldete den Prüfpunkt als bestanden. Die technische Ursache ist unbestätigt. F-020 bleibt unter Beobachtung und ist nicht blockierend. Es ist keine Korrektur beauftragt. Bei erneutem Auftreten ist eine gezielte Untersuchung gesondert freizugeben.
- **E-025-A01 – Beide Lebensmittellöschwege.** Vollständig abgenommen. Aktive Lebensmittel können direkt und archivierte über das zentrale Archiv gelöscht werden. Sicherheitsabfragen, Abhängigkeitsprüfungen und Bestandsschutz bleiben für beide Wege verbindlich.

### Gesamtbilanz b002

| Prüfgruppe | Bestanden | Akzeptierte Abweichungen |
|---|---:|---:|
| Technische Entwicklungsprüfbereiche B002-T01 bis B002-T04 | 4/4 | 0 |
| Technische Korrekturprüfpunkte B002-T04-A01 | 6/6 | 0 |
| TEST-Bereitstellungsprüfbereiche B002-S01 bis B002-S03 | 3/3 | 0 |
| Anwenderprüfpunkte U-B002-01 bis U-B002-04 | 47/49 | 2 |
| **Gesamt** | **60/62** | **2** |

Insgesamt wurden **62 Prüfpunkte bzw. Prüfbereiche bewertet**, davon **60 bestanden** und **zwei mit akzeptierter Abweichung**. Die Umsetzung von **34/34 funktionalen Anforderungen** zählt nicht zusätzlich als Prüfung. Es gibt keine blockierenden Fehler. Die PROD-Freigabe für 0.4.2 steht aus.

## Lokale Prüfungen 0.4.2-b003

Am 16.12.2026 lokal geprüft, ausgehend von `3e482e58b0293d71a9e747e615fb1629d35c88a1` auf `develop/0.4.2`. Der Ausgangsfingerprint der 43 Dateien nach dem b002-Dokumentationsabschluss war `30fd30f47d24db877160002a926c4e43dc5280c4be62dd9a24a79b1fd9733554`. Der [veröffentlichte Stand](#test-bereitstellung-und-abnahme-042-b003) hat denselben Fingerprint wie die technisch abgenommene Implementierung.

**Umgebung.** Isolierte Browserkontexte mit synthetischen Daten, Linux x86_64, Playwright und Chromium 156.0.8078.79, lokaler HTTP-Server auf `http://127.0.0.1:3000/`, DEV im Browser mit Service Worker. Rechenprüfungen zusätzlich mit Node.js 24.22.3. Für den Versionswechsel und das ältere ZIP diente eine separate Kopie des unveränderten b002-Ausgangscommits. Die Prüfskripte und Testdaten liegen außerhalb des Projektbestands.

**Endergebnis.** 7/7 gezielte technische Prüfbereiche bestanden. Kein offener Fehler in diesen Prüfbereichen. [38/38 funktionale Anforderungen](PFLICHTENHEFT.md#042-b003) umgesetzt und technisch verifiziert. Die 192/192 bestandenen Grenzvergleiche und 14/14 bestandenen Fälle zu E-026-A01 sind Teil der technischen Prüfungen. Die Anforderungsabdeckung zählt nicht als eigene Prüfgruppe.

| Prüfung | Erwartung | Tatsächlicher Befund |
|---|---|---|
| B003-T01 | Sechs Modi, ein dauerhaftes Standardziel, reine Anzeige im Tagebuch und keine Speicherung beim Öffnen. | Bestanden. Neuanlage zeigte Body Recomposition ohne Einstellungsdatensatz. Alle sechs Modi wählbar, nach Moduswechsel identische absolute Profile. Nur das Profil war im Tagebuch auswählbar. Keine Kopie durch Vorschau. Beide neuen Module lagen im Cache und funktionierten nach Offline-Neuladung. |
| B003-T02 | Vier kopierbare Vorlagen, alle 16 Werte individuell, validiert und geschützt. | Bestanden. Alle Vorlagen feldweise verglichen. Änderungen ließen die Vorlagen intakt. Komma, Punkt, Null und gleiche Grenzen gespeichert. Elf ungültige Eingaben einschließlich leer, negativ, nicht endlich, numerischem Unterlauf, über 100 % unten und vertauschten Grenzen abgewiesen. Abgebrochene Navigation erhielt den Entwurf. Die zweite Seite konnte keine veraltete Revision speichern. |
| B003-T03 | Grenzen, Farben, Positionen, Mengen und Skalen korrekt. Sofortige Aktualisierung in beiden Designs. | Bestanden nach Korrektur der Ringbreite. 192/192 Vergleiche erfolgreich. Ring und drei Balken mit getrennten Markern. Bei 200 % blieb der Marker am Ende der 150-%-Skala, sichtbar waren 5.000 von 2.500 kcal und der Überlauf. Individuelle Skala bis 205 % blieb nach Mengenänderung stabil. Hinzufügen, Bearbeiten und Löschen aktualisierten die Anzeige ohne Änderung gespeicherter Ziele. |
| B003-T04 | Alle drei Zielarten, Tagesstatus, unvollständige Angaben, Null und Kompatibilitätsfälle korrekt trennen. | Bestanden. 195 g bei 200 g Minimum waren optimal mit 5 g Rest. 84 g bei 80 g Maximum waren optimal mit 4 g Überschreitung und Warnung. Heute blieb die relevante Unterseite neutral, die Zonen blieben sichtbar. Vergangenheit, Zukunft und leerer Tag wie vorgesehen. Bekannte Null, Teilsumme, unbekannte Aufnahme, sicher erreichtes Minimum und sichere Überschreitung unterschieden. Nullziele ohne Prozentangabe. Ballaststoffe im bisherigen Zusatzbereich ohne Matrix. |
| B003-T05 | Tageskopien unabhängig und atomar, Alttage und absolute Zuordnungszustände geschützt. | Bestanden. Zielkopien strukturell verglichen, einschließlich Name, Zielarten, Prozentsätzen und Version. Erster Eintrag, vorgezogene Zuordnung, Profilwechsel, Archivierung, letzte Löschung und Neustart verhielten sich wie unten beschrieben. Der provozierte Schreibkonflikt hinterließ keinen Teilbestand. |
| B003-T06 | Echte ZIP-Rundläufe für b002 und b003 mit vollständig erhaltenen Datensätzen. | Bestanden. Drei ZIP-Dateien mit der Anwendungsfunktion erzeugt und heruntergeladen. Manifest und Datensätze im ZIP verglichen. Jedes ZIP in einem getrennten Kontext über die Wiederherstellungsoberfläche einschließlich Sicherheitsbackup, Bestätigung und Neuladen eingespielt. Alle zwölf regulären Stores stimmten jeweils strukturell mit dem Export überein, einschließlich synthetischer Produkt-, Nährwert-, Kategorie-, Einstellungs- und Tagebuchdaten. |
| B003-T07 | Nur der zusätzliche Designschalter entfällt. Alle unmittelbar betroffenen Bedienelemente bleiben verfügbar. | Bestanden. Kein Schalter in der Kopfzeile. Hell und Dunkel unter Einstellungen gewählt und nach Neuladen erhalten. DEV und Build b003 sichtbar. Die lokale Aktualisierungsprüfung meldete den neuesten Stand. „Zurück“ und „Vor“ funktionierten, die untere Navigation blieb fixiert. |

### Grenzwerte und Darstellung

Unabhängige Sollwerte je Matrix und Hauptwert. Jedes der vier Intervallenden wurde genau sowie um 0,00000001 Mengeneinheiten darunter und darüber geprüft. Das ergibt 4 Matrizen × 4 Hauptwerte × 4 Grenzen × 3 Positionen. Exakt an der inneren Grenze galt Grün, an der äußeren Gelb. Die Referenz für Body Recomposition ergab folgende Übereinstimmung.

| Ziel | Optimal, Soll und Ist | Äußere Grenzen, Soll und Ist |
|---|---|---|
| 2.500 kcal | 2.375–2.625 | 2.250–2.750 |
| 200 g Eiweiß | 190–230 | 170–260 |
| 245 g Kohlenhydrate | 208,25–281,75 | 183,75–306,25 |
| 80 g Fett | 72–88 | 64–96 |

Im Browser wurden die Positionen der vier Zonengrenzen und der beiden Marker je Hauptwert kontrolliert. Der Energiering hatte im ersten schmalen Layout die Breite null. Nach Festlegung der Breite ergaben 320, 375, 390 und 812 CSS-Pixel keine horizontale Überbreite oder Überschneidung zwischen Ring und zugehörigem Text. Hell- und Dunkelansicht wurden per Bildschirmaufnahme kontrolliert. Ein anfänglicher Selektor für den Menübutton und ein Verweis auf einen bereits geschlossenen Prüfkontext wurden ausschließlich im externen Prüfskript korrigiert.

### Fallnachweise E-026-A01

| Nr. | Auslöser | Ergebnis |
|---|---|---|
| 1 | Leere Datenbank | Body Recomposition ausgewählt. Keine absoluten Ziele erzeugt. |
| 2 | Lokaler Service-Worker-Wechsel b002 → b003 auf derselben Origin | Nach Schließen des b002-Fensters neuer Cache und Build b003. Neuer Tag mit Body Recomposition. |
| 3 | Vorhandene b002-Tage | Alle zwölf Stores beim Wechsel unverändert. Späteres Ergänzen, Bearbeiten und Neuzuordnen erzeugte keine nachträgliche Ernährungskopie. |
| 4 | Bereits begonnener b002-Tag am Wechseltermin | Keine Ernährungskopie oder neue Bewertung, auch nach weiterem Eintrag. |
| 5 | Öffnen und Tageswechsel | Nur Vorschau, Daten strukturell unverändert. |
| 6 | Erster Eintrag ohne Profil | Eigenständige Ernährungskopie mit kompletter Matrix Version 1. Keine absolute Kopie und keine Toleranzbewertung. |
| 7 | Zentraler Wechsel und spätere individuelle Änderungen | Die zuvor gesicherten Ernährungsziele blieben strukturell gleich. |
| 8 | Spätere Profilwahl und Neuzuordnung | Die frühere Matrix lieferte 2.375–2.625 kcal bei 2.500 kcal und 1.900–2.100 kcal nach Zuordnung von 2.000 kcal. |
| 9 | Letzter Eintrag entfernt, danach Standardprofil angelegt und neu gebucht | Die vorhandene Ernährungskopie erlaubte die automatische absolute Standardzuordnung. |
| 10 | Ausdrücklich „Ohne Zielprofil“ | Die Entscheidung blieb nach Löschung und Neubuchung mit aktivem Standard erhalten. |
| 11 | Ernährungsziel „Ohne Toleranzbewertung“ | `none` blieb nach Neuladen aktiv und in der Tageskopie nach Standardwechsel erhalten. |
| 12 | Letzter Eintrag gelöscht | Gespeicherte Tagesziele blieben erhalten. |
| 13 | Mit b002 erstelltes ZIP ohne neue Einstellung | Kein nachträgliches Ziel für alte Tage, Body Recomposition nur für neue zulässige Tage. |
| 14 | Je ein b003-ZIP mit `custom` und `none` | Explizite Wahl, eigene Toleranzen und unterschiedliche historische Matrizen blieben erhalten. |

### Schutzmechanismen und Grenzen der Nachweise

- **Historie.** Profilbearbeitung, Umbenennung und Archivierung änderten weder die vorhandene absolute Kopie noch die Ernährungskopie. Nach simuliertem Datumswechsel verwendete ein vergangener Tag weiterhin seine eigene individuelle Matrix. Ernährungskopien erschienen weder als Profile noch im Profilarchiv. Die leere Mahlzeitenstruktur eines neu angelegten Tages könnte mit einem b002-Tag verwechselt werden. Deshalb wurde gezielt geprüft, dass die Vormerkung noch kein Ziel enthält und erst der erste Eintrag den dann gültigen Modus erfasst.
- **Transaktionen.** Ein im Prüfkontext absichtlich doppelter Schlüssel beim Anlegen der Ernährungskopie löste in IndexedDB einen echten `ConstraintError` aus. Kein Tagebucheintrag, kein absolutes Tagesziel und keine Ernährungskopie blieben zurück. Alle zwölf Export-Stores waren vor und nach dem Versuch strukturell gleich. Die Revisionsprüfung erfolgte mit zwei geöffneten Seiten derselben Datenbank.
- **Darstellbarkeit.** Fehlerhafte zentrale und historische Matrizen erzeugten Hinweise ohne Bewertung. Bei einer individuellen Obergrenze von 10³⁰⁰ % blieb die Skala stabil. Ein gezielt nicht darstellbares absolutes Ergebnis bei 10³⁰⁸ % erzeugte keine Bewertung. Die berechenbare Aufnahme von 180 % blieb sichtbar. Keine Anzeige von NaN oder Infinity.
- **Abgrenzung.** Echte lokale Chromium-Ausführung mit IndexedDB, Service Worker und ZIP-Dateien. Ein Teil der Daten- und Konfliktfälle rief Anwendungsfunktionen direkt auf. Mobilgrößen, Datumswechsel, Netzausfall und Fehlerauslösung waren simuliert. Die Offline-Neuladung selbst lief im Browser. Quellcode- und Manifestkontrolle bestätigen IndexedDB 1, 13 Stores, zwölf Export-Stores ohne `backups`, Backupformat 1 und beide 512-MiB-Grenzen. Kein Last- oder Grenzgrößentest.
- **Grenzen der lokalen Prüfung.** Der lokale Lauf umfasste weder eine öffentliche Bereitstellung noch eine native Geräteabnahme. Insbesondere waren Tastatur, Safe Areas und Lesbarkeit auf dem iPhone lokal nur eingeschränkt beurteilbar. Die spätere öffentliche Prüfung und die iPhone-Abnahme sind unten getrennt dokumentiert. Keine native Android-Abnahme, vollständige Regression oder Wiederholung unberührter Abnahmen.

### Ergänzende technische Abnahme B003-T05-A01

Am 16.12.2026 prüfte Codex gezielt den Lebenszyklus von `nz-pending-v1`. Anlass war die Frage, wie die App neue leere Mahlzeitenstrukturen von leeren b002-Tagen unterscheidet. **6/6 Fälle bestätigt**, davon drei durch vorhandene Ergebnisse und drei durch ergänzende Prüfungen in isolierten Chromium-Kontexten mit synthetischen Daten.

| Fall | Beleg | Ergebnis |
|---|---|---|
| A01-01 | B003-T05 wiederverwendet | Die leere Mahlzeitenstruktur erhielt nur eine Vormerkung mit ID, Datum und Datensatzart. |
| A01-02 | B003-T05 wiederverwendet | Vor dem ersten Eintrag wurde das zentrale Ziel gewechselt. Beim Speichern galt die neue Auswahl. |
| A01-03 | B003-T05 wiederverwendet | Der erste Eintrag erzeugte eine unabhängige Ernährungskopie einschließlich Matrix und Version. |
| A01-04 | Ergänzend geprüft | Erster Eintrag ohne Profil und ausdrückliche Zuordnung vor dem ersten Eintrag ersetzten die jeweilige Vormerkung unter demselben Schlüssel. Je Datum genau eine Ernährungskopie, keine verbleibende Vormerkung und nur im zweiten Fall eine absolute Tageskopie. |
| A01-05 | Ergänzend geprüft | Zwei offene Vormerkungen überstanden einen echten Format-1-ZIP-Rundlauf. Der Strukturvergleich bestätigte identische Ziele, Tagebuchdaten und Einstellung. Nach der Wiederherstellung galt bei beiden Zuordnungen die neu gewählte Gewichtserhaltung mit allen 16 Matrixwerten der Version 1. |
| A01-06 | Ergänzend geprüft | Ein leerer Tag aus einem b002-Testbackup wurde mit simuliertem Tagesdatum als laufender Tag bearbeitet. Nur Mahlzeitenname und Revision änderten sich. Der Store `targets` blieb leer. |

**Quellcodebefund.** Ohne Zuordnung bleibt die Vormerkung erhalten. Liegt der Tag inzwischen in der Vergangenheit, verhindert die Datumsprüfung eine automatische nachträgliche Zuordnung. Der Code sieht keine zeitgesteuerte Bereinigung vor. Diese Analyse und die drei wiederverwendeten Nachweise sind keine neu ausgeführten Tests.

## TEST-Bereitstellung und Abnahme 0.4.2-b003

### Veröffentlichter Stand vom 16.12.2026

| Referenz | Wert |
|---|---|
| Quellcommit auf `develop/0.4.2` | `baf6e2ed9ede7960d552ba650d0cd07cfdcfd802` |
| TEST-Snapshot | `749cf1cd80b93c274ccb8f879ece4eccc216e3b6` |
| Gemeinsamer Git-Tree mit 45 Dateien | `c359489f78188fce2ab08c13f21119864cab320c` |
| SHA-256-Fingerprint des veröffentlichten b003 | `e49871a804bb4a441da73298847e6c72f5a7b87fde5281c884af0f2820ab9144` |

Der Fingerprint gilt für die in TEST abgenommene Fassung. Der spätere Dokumentationsabschluss erhält nach dem [bisherigen Verfahren](#reproduzierbarer-sha-256-fingerprint) einen eigenen Fingerprint im Abschlussbericht.

### Bereitstellungsprüfungen

| ID | Ergebnis und Nachweis |
|---|---|
| B003-S01 | Bestanden. Dateibestand, Tree und Fingerprint von Quelle und Snapshot stimmten überein. Neutrale Identität, keine Quellhistorie und ausschließlich der bisherige TEST-Commit `ee14701aedcf0e6e1a7dd6bf84a688e7b34aab30` als Elterncommit. Datenschutzprüfung ohne Befund. |
| B003-S02 | Bestanden. GitHub Pages veröffentlichte den Snapshot erfolgreich über Workflow `441783474`, [Lauf 49870308448](https://github.com/nutritrack-testing/nutritrack/actions/runs/49870308448) und Deployment `8609182337`. In einem frischen Chromium 156.0.8078.79 erreichte Codex die [öffentliche TEST-Anwendung](https://nutritrack-testing.github.io/nutritrack/) direkt mit HTTP 200. Sichtbar waren `0.4.2-b003` und `TEST`. |
| B003-S03 | Bestanden. PR #13 zeigte auf den Quellcommit und blieb als Draft offen und ungemergt. PROD-main blieb auf `d87e2f39bf84e31123aadb99826e16cec056d8fc` mit Build `0.4.1-b005`. |

Die **3/3 Bereitstellungsprüfbereiche** umfassten keine erneuten Funktionsprüfungen. Die Warnung zu Node.js 20 bei `actions/upload-artifact@v4` blockierte den Pages-Lauf nicht.

### Anwenderabnahme am 16.12.2026

Der Auftraggeber bestätigte die folgenden Ergebnisse auf seinem iPhone in der öffentlichen TEST-Anwendung mit Build `0.4.2-b003`.

| ID | Prüfbereich | Bestanden |
|---|---|---:|
| B003-U01 | Ernährungs- und Trainingsziele | 8/8 |
| B003-U02 | Individuelle Toleranzeinstellungen | 9/9 |
| B003-U03 | Grafische Tagesbilanz und Bewertung | 12/12 |
| B003-U04 | Historischer Bestandsschutz | 8/8 |
| B003-U05 | Kopfzeile und iPhone-Darstellung | 7/7 |
| **Gesamt** | **5/5 Prüfbereiche** | **44/44** |

Die Anwenderabnahme ist erfolgreich abgeschlossen. Es gibt keine offenen Anwenderprüfpunkte, neu gemeldeten Programmfehler oder blockierenden Befunde. Die Angaben belegen die bestätigten Gruppen und Prüfzahlen. Darüber hinausgehende gerätespezifische Einzelprüfungen sind nicht ausgewiesen.

Die akzeptierten Navigationsabweichungen aus b002 bleiben gültig. F-019 bleibt durch Anwenderentscheidung geschlossen, F-020 unter Beobachtung. Die [neuen Erweiterungen](PFLICHTENHEFT.md#erweiterungen-nach-der-abnahme-von-042-b003) ändern die Bewertung von b003 nicht. Die PROD-Freigabe für 0.4.2 steht aus.

## Lokale Prüfungen 0.4.2-b004

**17.12.2026 · DEV · 4/4 Prüfbereiche bestanden.** Ausgangsstand auf `develop/0.4.2` war `c82df708fd4891bddca4f93a1cfb310f54319263` mit 45 Dateien und SHA-256 `a0306cda0dae4a382a7149930dbc76d13c941f2776acbe78f150a34c7b88a375`. Die 14 [Anforderungen an die Tageswahl](PFLICHTENHEFT.md#e-026-a02-individuelle-tageszuordnung-des-ernährungs--und-trainingsziels) und 16 [Anforderungen an die Versionshistorie](PFLICHTENHEFT.md#e-028-integrierte-versions--und-änderungshistorie) sind den folgenden Nachweisen zugeordnet. Anforderungen und Teilprüfungen werden nicht als zusätzliche Prüfbereiche gezählt.

**Umgebung.** Lokaler HTTP-Server auf `http://localhost:3000/`, Linux, Playwright 1.62.0 mit Chromium 156.0.8078.79, isolierte Browserkontexte und synthetische Daten. Für den Wechsel diente eine aus dem Ausgangscommit exportierte b003-Fassung. Node.js 24.22.3 für die Generierung und den Abgleich. Nur die beiden Erweiterungen und ihre unmittelbar betroffenen Schnittstellen wurden geprüft.

### B004-T01 – Tageszuordnung und Bedienung

**Soll.** Die bestätigte Auswahl gilt ausschließlich für das angezeigte Datum. Ohne Bestätigung bleiben alle Daten unverändert. Die bisherige Bewertung reagiert sofort auf die neue Matrix.

**Ergebnis im Browser.** Alle sechs Modi über die Tagesbilanz ausgewählt. Historischen bebuchten Tag ohne Ziel geöffnet und vor der Bestätigung unverändert vorgefunden. Leere vergangene, heutige und künftige Tage ohne Profil erhielten ausschließlich die gewählte Ernährungskopie. Ohne absolute Ziele erschienen keine erfundenen Bereiche. Der Dialog zeigte jeweils das ausgewählte Datum. Abbrechen und abgelehnter Datumswechsel ließen den Datenbestand unverändert. Beim Verwerfen der Auswahl und Wechsel auf einen anderen Tag entstand ebenfalls keine Buchung.

Die vier festen Matrizen stimmten mit den vorhandenen Vorlagen überein. Bei einem Ziel von 2.500 kcal wechselte der angezeigte Bereich von 2.375–2.625 auf 2.375–2.575 kcal. Auch die Ringzonen änderten sich. „Ohne Toleranzbewertung“ speicherte `none` mit leerer Matrix und zeigte die bisherige Zielanzeige. Erneute Zuordnung desselben Modus gelang. Eine geänderte individuelle Obergrenze von 8 % wirkte erst nach ausdrücklicher Neuzuordnung. Dann wechselte die Obergrenze auf 2.700 kcal und die Bewertung bei 2.650 kcal von „Tolerierbar“ auf „Optimal“. Fehlende und ungültige individuelle Matrizen wurden mit Hinweis ohne Speicherung abgewiesen.

### B004-T02 – Persistenz, Bestandsschutz und Sicherung

**Soll.** Genau eine unabhängige Ernährungskopie pro Datum. Fehler und konkurrierende Änderungen hinterlassen keine unzulässigen Änderungen. Sicherung und Wiederherstellung erhalten die Zuordnungen.

- **Strukturvergleich.** Vor und nach den bestätigten Zuordnungen stimmten alle zwölf exportierten Stores bis auf den jeweiligen Schlüssel `nz-nutrition:YYYY-MM-DD` überein. Zentraler Standard, eigene Toleranzen, andere Tage, Mahlzeiten, Einträge und absolute Ziele blieben erhalten. Ein erster Eintrag nach Auflösung eines `nz-pending-v1` erhielt weiterhin das Standardprofil. Profilwechsel, letzte Löschung und Neustart erhielten die Ernährungskopie. Die ausdrückliche Zuordnung „Ohne Zielprofil“ blieb wirksam. Für das Anlegen synthetischer Bestände, Profilwechsel und letzte Löschung wurden auch Anwendungsfunktionen direkt im Browser aufgerufen.
- **Konflikte.** Zwei Seiten derselben Datenbank bestätigten die Ablehnung einer veralteten Tageswahl und einer veralteten individuellen Vorlage. Da ältere Ernährungskopien keine Revision haben, wurde der Konflikt gezielt auch mit einer übernommenen b003-Kopie geprüft. Die jüngere Zuordnung blieb erhalten.
- **Abbruch.** Im Prüfkontext wurde nach erfolgreichem IndexedDB-`put` vor dem Transaktionsabschluss ein Abbruch ausgelöst. Die Datenbank rollte den Schreibvorgang tatsächlich zurück. Fehlermeldung im Dialogbereich, keine Erfolgsmeldung, alle zwölf Stores unverändert.
- **ZIP-Rundlauf.** Über die bestehende Backupfunktion erzeugte und heruntergeladene b004- und b003-Dateien geprüft und jeweils in einem getrennten Kontext über die Wiederherstellungsoberfläche mit externer Sicherheitssicherung und Neustart eingespielt. Alle zwölf Stores entsprachen dem jeweiligen Ausgangsstand. In b004 wurden auch die unabhängigen Matrizen und synthetischen Bildbytes verglichen. Die installierte Historie blieb nach beiden Wiederherstellungen die von b004.
- **Kompatibilität.** Browser und Manifest bestätigten IndexedDB 1 mit 13 Stores, Backupformat 1 und zwölf Export-Stores ohne `backups`. Die unveränderten Grenzen von je 512 MiB für ZIP und entpackte Daten wurden im Quellcode geprüft. Keine Grenzlastprüfung.

### B004-T03 – Historische Zuordnung und Versionsgenauigkeit

**Soll.** Eine reproduzierbare öffentliche Textauswahl aus dem Changelog deckt die belegten App-Stände ohne Doppelungen ab und passt zum installierten Build.

**Ergebnis.** 44 eindeutige Einträge absteigend von 0.4.2-b004 bis 0.1.0, alle sechs Kategorien. 40 frühere Kennungen wurden gegen historische Versionen von `sw.js` und `js/build.js` abgeglichen. Für 0.3.5.4-b001 bis b003 belegen Changelog und Testplan die getrennten lokalen Zwischenstände. Mangels eigenständiger Git-Nachweise fehlen dort exakte Entwicklungsdaten. Hinzu kommt der lokale b004. Der in 0.3.2 dokumentierte „Update 1“-Stand ist separat nachweisbar. Keine erfundenen Zwischenversionen, keine zusätzlichen App-Builds für die damalige Gesamtabnahme 0.3.5.0 auf 0.3.4.11, die externe Fachphase 0.3.5.1, die Abnahme 0.3.5.3 oder reine Dokumentationscommits.

Die fachliche Sichtung der Kurztexte und der automatisierte Abgleich von Versionsfolge, Kategorien und Datumsarten ergaben 31 Entwicklungsstände, acht TEST-Stände und fünf PROD-Stände. Pro Eintrag wird ein belegter Stand gezeigt. Quellen waren das technische Changelog, Pflichtenheft, Abnahmeprotokolle, Git-Historie und die zugeordneten Pages-Läufe. Der erfolgreiche PROD-Lauf 48128958556 belegt den 08.12.2026 für 0.3.4.20-b001. Das Datum von 0.3.4.19 folgt dem dokumentierten Produktivrelease. Ältere Entwicklungsdaten bezeichnen den jeweiligen Entwicklungsstand im Repository. Eine lückenlose Chronik aller jemals lokal verwendeten Fassungen ist nicht belegt.

Die [Generierung](README.md#versionshistorie-pflegen) lieferte in einer getrennten Kopie bytegleiche Daten. Wegen des Risikos einer falschen Buildzuordnung wurden dort auch eine absichtlich veraltete JSON-Datei und eine falsche neueste Buildkennung geprüft. Beide wurden abgewiesen. Sichtung und Musterprüfung ergaben keine vertraulichen Inhalte oder als umgesetzt dargestellten Zukunftsvorhaben. Die Quellcodeanalyse bestätigt reine Textausgabe, Bezug auf die zentrale Buildkennung und Trennung von den persönlichen Stores. Eine spätere Werksrücksetzung wurde ausschließlich architektonisch beurteilt. E-031 ist nicht implementiert.

### B004-T04 – Darstellung, Suche, Navigation und Offline-Aktualisierung

**Soll.** Die Historie ist über Einstellungen erreichbar, durchsuchbar und nach dem Versionswechsel vollständig offline verfügbar. Das Update verändert keine persönlichen Daten.

**Ergebnis im Browser.** Installierter Build und DEV korrekt. Beim Öffnen war nur der installierte Eintrag ausgeklappt. Einzelnes Öffnen und Schließen, Sammelaktionen für alle oder nur die sichtbaren Treffer, Nulltreffermeldung und Zurück/Vor mit Erhalt der Suche bestanden. Die gemischte Schreibweise „bIldFiLtEr“ fand einen Eintrag, „b004“ drei, die Kategorie „Kompatibilität“ neun. Der Titel und der vollständige Build waren ebenfalls auffindbar.

Hell und Dunkel wurden anhand von Bildschirmaufnahmen geprüft. In simulierten Größen von 320 × 640, 375 × 812, 390 × 844 und 812 × 375 CSS-Pixeln wurde kein relevanter horizontaler Überlauf gefunden. Der Suchhinweis war im dunklen Design in der Browser-Standardfarbe schwer lesbar. Mit der vorhandenen Textfarbe für Hinweise ergab die Nachprüfung ein Kontrastverhältnis von 6,14 zu 1 im hellen und 8,19 zu 1 im dunklen Design.

Der tatsächliche Service-Worker-Wechsel unter derselben lokalen Origin ließ das geöffnete b003-Fenster zunächst auf seinem Stand. Nach dem Schließen und erneuten Öffnen war ausschließlich der b004-Cache vorhanden. Alle acht geänderten oder neuen Ressourcen der Anwendung im Cache entsprachen den lokalen Dateien. Die zwölf exportierten Stores blieben strukturell identisch. Bei simulierter Netztrennung wurden die Anwendung tatsächlich neu geladen und die Historie mit allen 44 Einträgen geöffnet. Nach Ergänzung der belegten Veröffentlichungstage und der Kontrastkorrektur wurden der Wechsel, Cache, Offline-Anzeige und unmittelbar betroffene Angaben nachgeprüft.

**Prüfgrenzen und Korrekturen am Prüfablauf.** Im externen Prüfskript wurden die erwartete Abbruchmeldung, der Vergleich eines ZIP ohne Bilder und die Trefferzahl für „b004“ an die belegten Daten angepasst. Kein offener Fehler in den vier Bereichen. Die unveränderte Toleranzrechnung wurde nicht erneut mit 192 Grenzvergleichen geprüft. Die lokale Prüfung umfasste weder eine Vollregression noch eine native Geräteprüfung. Die öffentliche Bereitstellung und die praktische Sichtung folgten getrennt.

## TEST-Bereitstellung und Abnahme 0.4.2-b004

### Veröffentlichter Stand vom 17.12.2026

| Referenz | Wert |
|---|---|
| Quellcommit auf `develop/0.4.2` | [`6ace42e8ee0fc622840a7f57c3dcf03c684f08ef`](https://github.com/mabsam51/nutritrack/commit/6ace42e8ee0fc622840a7f57c3dcf03c684f08ef) |
| TEST-Snapshot | [`2b73dfd652c9b5c23b524b836a3ad1fbd9951c67`](https://github.com/nutritrack-testing/nutritrack/commit/2b73dfd652c9b5c23b524b836a3ad1fbd9951c67) |
| Gemeinsamer Git-Tree mit 48 Dateien | `98ee6ea7a0ece643e517e3588f57d9fc1a553348` |
| SHA-256-Fingerprint des veröffentlichten b004 | `10c61930e3e07b6c9e7364d8a8d342ac8c72512daa987357cda1a8aa291519de` |

Die Projektleitung bestätigte **30/30 erfüllte Anforderungen** und **4/4 bestandene [technische Entwicklungsprüfbereiche](#lokale-prüfungen-042-b004)**. Die unabhängigen Repository-Prüfungen ergaben **8/8 vor** und **12/12 nach der Bereitstellung**. Diese Nachweise werden getrennt von den Bereitstellungsprüfungen und der Anwendersichtung ausgewiesen.

### Bereitstellungsprüfungen für b004

| ID | Ergebnis laut Bereitstellungsbericht vom 17.12.2026 |
|---|---|
| B004-S01 | Bestanden. Quelle und TEST hatten denselben Git-Tree. Auch nach erneutem Abruf des TEST-Repositorys stimmte der Fingerprint überein. Neutrale Snapshot-Identität, ausschließlich der bisherige TEST-Commit `749cf1cd80b93c274ccb8f879ece4eccc216e3b6` als Elterncommit, keine Quellhistorie und kein Datenschutzbefund. |
| B004-S02 | Bestanden. GitHub Pages veröffentlichte den Snapshot mit Workflow `441783474`, [Lauf 49977375316](https://github.com/nutritrack-testing/nutritrack/actions/runs/49977375316) und Deployment `8622200240`. Die [öffentliche TEST-Anwendung](https://nutritrack-testing.github.io/nutritrack/) antwortete in Chromium 156.0.8078.79 mit HTTP 200 und zeigte `0.4.2-b004` und `TEST`. Die ausgelieferten Dateien `js/build.js`, `js/releases.json` und `js/version-history.js` waren byteidentisch mit dem Snapshot. |
| B004-S03 | Bestanden. PR #13 blieb als Draft offen und ungemergt. Sein Head entsprach dem Quellcommit. PROD-main blieb auf `d87e2f39bf84e31123aadb99826e16cec056d8fc` mit Build `0.4.1-b005`. PROD-Workflow, Deployment und Pages-Konfiguration blieben unverändert. |

**3/3 Bereitstellungsprüfbereiche bestanden.** Die bekannte GitHub-Actions-Warnung zu Node.js 20 bei `actions/upload-artifact@v4` blieb ohne blockierende Auswirkung. GitHub führte die Aktion unter Node.js 24 aus. Alle drei Jobs waren erfolgreich.

### Praktische Anwendersichtung und Abnahme am 17.12.2026

Der Auftraggeber sichtete die öffentliche TEST-Version `0.4.2-b004` gemäß der [änderungsbezogenen Prüfstrategie](#änderungsbezogene-prüf--und-teststrategie) und bestätigte seine Entscheidung mit folgender Rückmeldung.

> Die aktuelle Testversion hab ich gesichtet und bin damit zufrieden. Lass uns jetzt die nächsten Schritte einleiten.

Damit sind **E-026-A02 und E-028 abgenommen**. Der Auftraggeber meldete bei der Sichtung keine weiteren Fehler oder Änderungswünsche. Die Rückmeldung belegt die praktische Abnahme. Einzelne manuelle Prüffälle, ein bestimmtes Gerät oder eine vollständige manuelle Prüfliste sind daraus nicht ableitbar.

## Geplante Prüfgruppen für 0.4.2-b005

- E032-T01 – Korrekter hierarchischer Navigationspfad
- E032-T02 – Direkte Navigation über übergeordnete Ebenen
- E032-T03 – Zusammenspiel mit Vor- und Zurücknavigation
- E032-T04 – Menüsuche, Synonyme und Suchergebnisse
- E032-T05 – Direkter Funktionsaufruf und sichere Rückkehr zur Suche
- E032-T06 – Navigationsschutz bei ungespeicherten Änderungen
- E032-T07 – Aufklappbare Bereiche und Menütiefe
- E032-T08 – Smartphone-Darstellung, Hell-/Dunkelmodus und Offline-Betrieb
- E030-T01 – Menüintegration und Menüsuche
- E030-T02 – Auswahlmöglichkeiten und Filter
- E030-T03 – Dateinamen, Sonderzeichen und Namenskollisionen
- E030-T04 – ZIP-Struktur, CSV und Manifest
- E030-T05 – Bildhistorien und archivierte Lebensmittel
- E030-T06 – Byteidentität und Prüfsummen
- E030-T07 – ZIP-Erstellung und Validierung
- E030-T08 – Bestandsschutz und konsistenter Export
- E030-T09 – Fehlerbehandlung, Abbruch und Speichergrenzen
- E030-T10 – Smartphone-Darstellung, Offline-Betrieb und beide Erscheinungsbilder
- E031-T01 – Menüintegration und Auswahlfunktionen
- E031-T02 – Tagebuchlöschung und Zeitraumgrenzen
- E031-T03 – Lebensmittellöschung und Abhängigkeiten
- E031-T04 – Selektive Bild- und Nährwerthistorien
- E031-T05 – Versionsnummern und aktuelle Versionen
- E031-T06 – Zielprofile und historische Tageszuordnungen
- E031-T07 – Selektive Einstellungsrücksetzung
- E031-T08 – Verwaltung interner Sicherungen
- E031-T09 – Vollständiger Werksreset
- E031-T10 – Sicherheitsbackup und Bestätigungsmechanismen
- E031-T11 – Transaktionsfehler und Rollback
- E031-T12 – Parallele Änderungen und veraltete Vorschauen
- E031-T13 – Datenintegrität und Abschlussbericht
- E031-T14 – Smartphone-Darstellung und Offline-Betrieb

[Zusätzliche Abnahmeszenarien](docs/0.4.2-b005/ABNAHMESZENARIEN/README.md) und [offene technische Nachweise](docs/0.4.2-b005/TECHNISCHE_SCHUTZANFORDERUNGEN.md).

Für die geplanten Sollprüfungen gilt der Wortlaut von [P01–P06](docs/0.4.2-b005/PRAEZISIERUNGEN_DOK-002.md). E030-T03 prüft die Schreibweise des separaten Bildexports. K10-T31 bleibt der dazu dokumentierte Kontext zum Versionszähler.

## Lokaler Teilstand zur Implementierung von 0.4.2-b005

Ausgangsbasis war der freigegebene Dokumentationscommit `1aa8659ca78d8f34350950d9a0e5fa2104607e68`. Die Tests liefen lokal in Chromium mit Playwright, isolierten Browserkontexten und synthetischen Daten. Der lokale Teilstand verwendet weiterhin die Buildkennung `0.4.2-b004`. Die folgende Tabelle ordnet gemeinsame Testabläufe den 32 Sollgruppen zu. Mehrere Zeilen können denselben Testlauf bezeichnen.

| Prüfgruppen | Lokale Prüfevidenz und Grenze |
| --- | --- |
| E032-T01–T03 | Menüpfad vom Bildexport zur Datensicherung, direkter Klick auf die übergeordnete Ebene sowie Vor- und Rückkehr einschließlich der vorherigen Suche ausgeführt. |
| E032-T04–T06 | Getrennte Begriffe, Synonyme und Umlaut-Umschrift getestet. Suchtreffer öffneten Ansichten. Ein geänderter Zieleinstellungsentwurf blieb nach abgelehntem Verlassen über den Menüpfad und die Hauptnavigation erhalten. |
| E032-T07 | Zwei aufklappbare Einträge der Versionshistorie geprüft. Aufklappen legte keinen Verlaufsschritt an. Menütiefe im zentralen Verzeichnis geprüft. Die für E-031 entworfenen Detailbereiche stehen aus. |
| E032-T08 | 320 CSS-Pixel, Hell- und Dunkelmodus sowie Neustart mit aktivem Worker und simuliertem Netzausfall. Kein Nachweis auf nativem Safari oder installierter iOS-PWA. |
| E030-T01–T02 | Aufruf aus der Funktionssuche, vollständige Vorauswahl, Einzelproduktauswahl mit Suche und Favoritenfilter sowie Mengenübersicht geprüft. |
| E030-T03–T07 | Reales ZIP heruntergeladen und erneut gelesen. Geprüft wurden Umlaute, LM-Kollision, tatsächliches Format, großes V mit vier Ziffern, unbekanntes Datum und Version, aktuelle und historische sowie archivierte Bilder, CSV, Manifest, Fehlerprotokoll und SHA-256 aller exportierten Bilder. Die Inhalte zweier identischer Testbilder blieben separate Dateien. |
| E030-T08 | Konsistenter IndexedDB-Lesesnapshot. Ein nach der Analyse ersetztes Bild blieb unverändert in der laufenden Datenbank. Das ZIP enthielt die zuvor geprüften Bytes. Der Vollbackupstatus wurde durch den Bildexport nicht aktualisiert. |
| E030-T09 | Fehlender Inhalt, lesbare Rohdaten, fehlerhafte MIME-Angabe, ausdrückliche Bestätigung, ZIP-Abbruch und verweigerte Ausgabe bei simuliertem Integritätsfehler geprüft. Reale Speichererschöpfung und Plattformgrenzen stehen aus. |
| E030-T10 | Bildexport mit simuliertem Netzausfall, aktiver Offline-Shell und mobilem Chromium ausgeführt. Systemteilen, Dateispeicherung im nativen iOS-Kontext und große Bestände bleiben ungeprüft. |
| E031-T01–T10, T13–T14 | Neue Rücksetz- und Löschfunktionen durch K-11/K-12 blockiert. Funktionsnachweise einschließlich Auswahl, Abhängigkeiten, Versionszählern, vollständigem Sicherheitsablauf, Zusatzsicherung und Werksreset stehen aus. |
| E031-T11 | Isolierte Teilprobe mit absichtlichem Abbruch einer 13-Store-Schreibtransaktion. Der bisherige Einstellungswert blieb erhalten, die neue Markierung fehlte. Das prüft den Mechanismus von IndexedDB und keinen implementierten E-031-Pfad. |
| E031-T12 | Isolierte Teilprobe mit zwei Clients derselben Origin. Nach erfolgreicher 13-Store-Testtransaktion mit neuer Markierung akzeptierte IndexedDB den verzögerten Schreibauftrag über das unveränderte b004-Datenbankmodul. Ein anschließend geöffneter Client las den wieder eingetragenen Altwert. Altinstanzschutz nicht nachgewiesen. |

Regression an der Backup-Schnittstelle: Die vorhandene Erstellung und Validierung eines kleinen Format-1-ZIP mit synthetischen Datensätzen wurde ausgeführt. Datenbankversion 1, 13 Stores und zwölf gesicherte Stores bestätigt. Die Ablehnung eines synthetischen komprimierten Umfangs über 512 MiB und eines simulierten entpackten Umfangs über 512 MiB wurden separat geprüft. Der zweite Fall simuliert den ZIP-Parserwert ohne ein entsprechend großes ZIP. Vollständiges Restore sowie K-06-Aktualität und externe Bestätigung im E-031-Ablauf stehen aus. Die Prüfungen K-10 C3 und K-12 C3 bleiben für die jeweiligen künftigen Schreibpfade verbindlich.

Eine Generationsprüfung schützt nur Schreibwege, die sie ausführen. Die Schreibtransaktion schützt bis zu ihrem Ende. Danach kann der frühere Client unter Datenbankversion 1 weiterhin direkt schreiben. Eine Clientliste, Benachrichtigung oder freiwillige Sperre ersetzt diese Zugriffskontrolle nicht. Für die spätere Freigabe ist ein technisch erzwungener und praktisch nachgewiesener Ausschluss älterer Schreibwege erforderlich. Eine Schemaänderung wurde nicht durchgeführt. K-05 und die eigenständige Löschung interner Backups bleiben zurückgestellt.

## Lokale Fortsetzung mit M01 bis M12

Verifizierter Ausgangspunkt war der dauerhaft gesicherte 77-Dateien-Stand auf `develop/0.4.2`, HEAD `1aa8659ca78d8f34350950d9a0e5fa2104607e68`. Diese Prüfung ergänzt die historische Teilstandprüfung. Die früheren Befunde bleiben als Referenz erhalten. Die Testläufe verwendeten lokales Chromium, Playwright, unabhängige Browserseiten und ausschließlich synthetische Daten.

| Bezug | Tatsächlicher Nachweis |
| --- | --- |
| M01–M05, M10–M11 | Unveränderten b004-Code geladen. Version 1 mit Testdatensätzen in allen 13 Stores einschließlich Binärwerten befüllt. Eine zweite, bewusst offengehaltene v1-Verbindung blockierte den Upgradeversuch. Nach Schließen und Neustart wurde Version 2 erfolgreich geöffnet. Die alten Inhalte einschließlich Binärwerten blieben erhalten. Ein bereits geöffneter b004-Client konnte nicht mehr schreiben. V1-Neuöffnung sowie der unveränderte b004-Bildworker wurden abgewiesen. Neuanlage direkt auf Version 2 geprüft. Eine absichtlich belegte technische Schlüsselkennung löste einen vollständigen Upgradeabbruch aus. Version 1 sowie altes Bild und internes Archiv blieben dabei auslesbar. |
| M06, K-12 C3 | Seitensynchroner Generationsvergleich im Schreibtransaction-Scope. Zwei unabhängige Verbindungen und ein Worker mit überholter Generation wurden abgewiesen. Die Generation eines vollständigen Restore blieb lokal erhalten. Der Werksreset legte eine neue Generation an. Normaler Neuanlauf verwendete den neuen Zustand. |
| M07–M08, K-10 C3 | Echte Format-1-Archive aus dem unveränderten v1-Code und dem v2-Code technisch validiert und wiederhergestellt. Unbekannte Quellversion abgewiesen. Die komprimierte und entpackte 512-MiB-Grenze wurden mit synthetischem Größenwert bzw. simuliertem ZIP-Parserwert geprüft. Format-1-Archive enthalten zwölf Stores. Die interne Sicherung und lokale Generation bleiben ausgenommen. |
| M09 | Oberfläche der KI-Massenerfassung nach aktualisiertem Offline-Neustart geprüft. Den individuellen Prompt bytegleich erhalten. Vollbackup aus der Oberfläche erstellt und einen synthetisch erweiterten v2-ZIP-Datensatz über den eingebauten Ablauf wiederhergestellt. Keine externe KI verwendet. |
| E032-T01–T08, E030-T01–T10 | Änderungsbezogener Wiederholungslauf auf v2. Menüpfad, Verlauf, Suchzustand und Bearbeitungsschutz, Bildauswahl, ZIP, Hash, Kollision, Fehlerstatus, Abbruch, Datenbeständigkeit und Offline bei 320 CSS-Pixeln mit simuliertem Netzausfall geprüft. Systemteilen, nativer Safari und hohe Speicherlast bleiben offen. |
| E031-T01–T03, P05 | Über Produktliste und Rücksetzmenü eingestiegen. Einzelne Löschung in der geprüften Vorschau ausgeführt, Produktzähler weiter vorhanden. Ein Zeitraum mit identischem Anfang und Ende wurde als Tag behandelt, nicht ausgewählte Tagesdaten blieben erhalten. |
| E031-T04–T05, K-10 | Historische Nährwertversion gelöscht, aktiven Datensatz und höchsten bekannten Nährwertversionszähler erhalten. Ein neues Produkt speicherte Anfangsversion und Zähler 1. Bildbytes mit gleicher Länge und verändertem Inhalt lösten eine transaktionale Ablehnung aus. Eine vollständige Einzelprüfung aller historischen Bildketten und Altzählerformen steht aus. |
| E031-T06–T07, P04/P06 | Standardprofil ohne ausdrückliche Zuordnungsentscheidung gesperrt. Danach zulässig ohne Standardprofil entfernt, unabhängiger Tageszielzustand blieb erhalten. Einzelne Einstellung und vollständige Einstellungsrücksetzung geprüft, inklusive Bestätigungswort und Erhalt unbekannter Einstellungsschlüssel. Nicht jede mögliche Matrixkombination praktisch ausgeführt. |
| E031-T08–T10, P02/P03, K-06/K-07 | Werksreset mit leerem Store und mit internem Blob archiviert und in Chromium ausgeführt. Separaten Datei-Export erneut extern eingelesen und externe Ablage ausdrücklich bestätigt. File-Bytes und File-Metadaten zusätzlich isoliert rekonstruiert. Ungeeignetes strukturiertes Format führte zum gesperrten Werksreset. Alle fünf Stufen und vier verpflichtende Prüfschritte für Stufen 3–5 beachtet: vollständige Datei, Inhaltsvergleich, externe Ablage, Ausführungsbestätigung. `lastBackupExport` ist beim Vergleich mit einer Datei nur dann ausgenommen, wenn genau ein ISO-Zeitstempel unter dem bekannten technischen Schlüssel vorliegt. Die abschließende Transaktion prüft auch diesen Wert gegen ihre Vorschau. |
| E031-T11–T13, K-12 | Abbruch nach eingereihten Teilschreibvorgängen im tatsächlichen Worker, ohne Teiländerung. Zweite Verbindung änderte Daten nach der Sicherungsbestätigung und sperrte die Ausführung. Inhaltsvergleich einschließlich gleich langer, veränderter Binärdaten. Prüfung des neuen Zustands in derselben Transaktion sowie explizite Erfolgsmeldung erst nach Commit. |
| E031-T14 | Der reguläre Service-Worker-Wechsel auf derselben lokalen Origin, der Wartezustand, Schließen der alten Fenster, anschließende Migration und Offline-Neustart wurden in Chromium geprüft. Die maschinelle Prüfung belegt keine gemeinsame Datenbank von Safari und installierter iOS-PWA. |

Wiederherstellungsweg für interne Sicherungen: In einer isolierten Umgebung das externe Archiv mit `inspectInternalBackup` prüfen und in seine ursprünglichen Datensätze dekodieren. Diese Datensätze besitzen die Originalschlüssel und Datentypen. Der Worker-Vergleich wurde mit einem rekonstruierten File einschließlich Metadaten und Binärdaten ausgeführt. Kein allgemeiner Import interner Sicherungen und keine eigenständige Löschfunktion werden angeboten.

Offen bleiben insbesondere native Safari-/PWA-Speicherkontexte, Geräteverhalten bei knappem oder großem Speicher und die praktische Dateifreigabe auf iOS. Die gemeinsame Testbilanz enthält repräsentative Fälle aus den genehmigten Gruppen. Sie ist keine komplette Wiederholung sämtlicher ursprünglicher Zusatzszenarien. K-05 und die eigenständige Löschung interner Sicherungen bleiben verschoben. Die lokale Entwicklungsversion begründet keine fachliche Abnahme oder Bereitstellungsfreigabe.

## Gezielte Abschlussprüfung F01 bis F06

Geprüfter Ausgangspunkt war der bestätigte 82-Dateien-Stand zu `0.4.2-b005` auf `develop/0.4.2`. Der vor der Korrektur reproduzierte K11-T20-Fall ließ nach der Produktlöschung verwaiste Lebensmittel- und Versionsreferenzen in `categories` zurück. Die folgenden Nachprüfungen liefen in isolierten Chromium-Kontexten mit synthetischen Daten.

| Bezug | Ergebnis und Prüfmethode |
| --- | --- |
| F01, F05, K11-T20 | Der ursprüngliche Fall mit Lebensmittel- und Nährwert-ID wurde über die Produktliste erneut geprüft. Die korrigierte Oberfläche blockierte bereits die Vorschau. Der vollständig gelesene synthetische Datenbestand blieb identisch. |
| F02, F03, K11-T19–T21 | Unbekannte nicht leere Kategorien, Rezepte, Rezeptversionen, Zubereitungen, Mahlzeitenvorlagen, Importdaten und unverstandene Strukturen in Produkten, Nährwertversionen, Bildern, Tagebuch, Zielen und Einstellungen führten zur Sperre. Geprüft wurden auch unbekannte verschachtelte Zusatzdaten sowie ein erzwungener Lesefehler in der Abhängigkeitsprüfung. |
| F04 | Die Schreibtransaktion prüft den vollständigen betroffenen Bestand gegen die Vorschau und wertet die Abhängigkeiten auf den gelesenen Datensätzen erneut aus. Ein Aufruf mit bereits blockierendem Bestand blieb wirkungslos. Eine Kategorie, die eine zweite Browserseite erst nach der Planung hinzufügte, stoppte die Ausführung. Ein gezielt fehlerhafter Schreibplan löste vollständigen Rollback aus. |
| Direkt betroffene Regression | Reguläre Produktlöschung über die Produktliste und ein unabhängiger historischer Tagebucheintrag wurden praktisch geprüft. Tagebuchdaten, internes Archiv einschließlich Binärinhalt und Produktzähler blieben erhalten. Zusätzliche Planprüfungen bestätigten den Erhalt aktiver Bildversionen und höherer Versionszähler, das Lösen zulässiger historischer Verweise, Sperren bei unbekannten oder zyklischen Vorgängern sowie die Einstufungen nach P04 und P05. Die separaten Nutzerdatenarchive bleiben außerhalb der selektiven Löschung. |
| F06 und Prüflimits | Build, Offline-Ressourcen und generierte Versionshistorie geprüft. Die vorhandenen Nachweise zu M01–M12 sowie E-030 und E-032 gelten für die unveränderten Schnittstellen fort. Die Git-Synchronisierung ist freigegeben. TEST-Veröffentlichung setzt die separate Datensicherungsbestätigung für persönliche TEST-Daten voraus. Native Safari-, iPhone-PWA- und Anwenderprüfungen stehen aus. |

## Gezielte HEIC/HEIF-Prüfung B01–B08

Für den bereitgestellten Stand 0.4.2-b005 bestätigte der Auftraggeber am 18.12.2026 alle 11 praktischen Prüfpunkte. Die nachfolgenden Prüfungen betreffen die separat beauftragte Korrektur. Das gemeldete Original lag in der autorisierten Prüfumgebung nicht vor. Projektleitungsbefund zum Original: 4284 × 5712 Pixel, 2.684.432 Byte. Die separate Referenzkonvertierung mit 1000 px/75 % ergab 750 × 1000 Pixel, 97.975 Byte und 96,35 % Ersparnis. Dieser Messwert ist keine Vorgabe für den Browserencoder.

Geprüft mit isoliertem Chromium und Playwright, bei mobiler Darstellungsbreite unter lokalem DEV-Ursprung. Chromium konnte die synthetischen HEIC/HEIF-Dateien nativ nicht dekodieren. Für den positiven Pfad ersetzte der Prüfaufbau ausschließlich diesen Decodierschritt durch lokal von libheif dekodierte Pixel. Dateisignatur, HEIF-Strukturprüfung, Orientierung, Canvas, JPEG-Kodierung und -Dekodierung, Dialoge, ZIP-Verarbeitung, IndexedDB und Service Worker liefen in der Anwendung.

| Bereich | Beobachtung |
| --- | --- |
| B01–B03 | Beide Eingänge der gemeinsamen Bildauswahl geprüft. Bei den synthetischen HEIC/HEIF-Dateien mit 4284 × 5712 Pixeln und je 297.792 Byte erzeugte das Produktprofil ein JPEG mit 750 × 1000 Pixeln und 22.572 Byte, das Nährwertprofil eines mit 1500 × 2000 Pixeln und 98.660 Byte. Beide Maße und Bytezahlen wurden auch bei der Bestandsübernahme erreicht. |
| B04–B05 | JPEG-Signatur, erneute Dekodierung, Abmessungen, Seitenverhältnis und Farbfelder geprüft. Sortierte HEIF-Kacheln: 1600 × 2000 → 800 × 1000, 117.545 → 24.062 Byte. HEIF mit Rotation: 1600 × 1200 in Darstellungsrichtung → 1000 × 750, 80.673 → 23.684 Byte. Kleines HEIC blieb bei 320 × 400 Pixeln (6.903 → 4.243 Byte). OCR des synthetischen Beschriftungsbereichs erkannte die Prüfreihe in beiden Profilen, beim Produktprofil mit einzelnen Fehlern in Wiederholungszeilen. Kontrollierte Prüfvarianten mit größerer Ausgabe, ungültigem JPEG oder ausgefallenem Encoder führten zu keinem Ersatz. Transparente oder nicht unterstützte HEIF-Strukturen fielen auf das Original zurück. |
| B06 | Native Dekodierfehler, nicht unterstützte Struktur, bereits optimierter Datensatz und zyklische Historie im jeweiligen Dialog geprüft. Für größere Ausgabe wurde der Rückgabegrund „Keine kleinere geeignete Fassung gefunden“ geprüft. Ein Dekodierfehler bei einer Neuauswahl ließ die vorherige Auswahl unverändert. |
| B07 | Vorgeschaltetes validiertes Format-1-Vollbackup, Download und externe Bestätigung waren Voraussetzung. Eine zweite DB-Verbindung änderte nach der Vorschau eine Einstellung. Die atomare Übernahme scheiterte und alle Bild-Hashes blieben erhalten. Der Worker wies zudem ein veraltetes Generationstoken ab. Beim anschließenden erfolgreichen Lauf wurden aktuelles und historisches Produktbild und das Nährwertbild ersetzt. IDs, Verknüpfungen, Versionen, Zähler und Original-Hashes blieben identisch. Zyklische, bereits optimierte und ungeeignete Bilddatensätze blieben bytegleich. Separates Bild-ZIP mit Bild- und CSV-Prüfsummen nach Wiederöffnung geprüft. |
| B08 | JPEG, PNG und WebP mit nativem Chromium-Canvas geprüft. Transparente PNGs und WebPs blieben erhalten. Offline-Neustart aus dem Service-Worker-Cache einschließlich des neuen Moduls erfolgreich. Die Prüfung umfasst keine native iPhone-Kamera, keine Safari-HEIC-Dekodierung und keine iPhone-Speichergrenzen. |

**Gezielte native Nachprüfung nach freigegebener TEST-Bereitstellung**

1. In der installierten iPhone-PWA ein HEIC-Foto aufnehmen oder aus der Mediathek wählen. JPEG-Vorschau, Ausrichtung, lesbaren Text und die geringere Größe prüfen. Für ein Nährwertbild dieselbe Stichprobe mit dem Nährwertprofil durchführen. Festhalten, wenn iOS dem Dateifeld statt HEIC bereits JPEG liefert.
2. In TEST eine vollständige Sicherung extern ablegen und prüfen. Unter **Menü → Speicherverwaltung → Bildoptimierung** ein gespeichertes HEIC-Bild optimieren. Falls verfügbar, das ursprünglich gemeldete Bild in TEST verwenden. Vor und nach Übernahme Bildansicht, Größenänderung und Bildhistorie prüfen. Bleibt die Datei unverändert, den angezeigten Grund festhalten. Optional den Neustart der installierten PWA ohne Netz im selben Ablauf prüfen.

### Technische Abschlusskontrolle 0.4.2-b006

- Isoliertes Chromium unter demselben lokalen DEV-Ursprung: bereitgestelltes b005 geladen, App-Aktualisierung ausgelöst und den wartenden b006-Service-Worker beobachtet. Nach Schließen des alten Tabs startete b006. Der neue Cache enthielt das HEIF-Modul, der alte Cache war entfernt. Der Offline-Neustart behielt den synthetischen Bilddatensatz (Bytes, Version und Original-Hash) und die Testeinstellung. IndexedDB 2 und 13 Stores bestätigt.
- Wiederholte Stichprobe am b006-Stand: native Chromium-Decodergrenze für HEIC/HEIF mit verständlichem Rückfall. Separat von libheif dekodierte Testpixel lieferten für beide Profile erneut 750 × 1000 Pixel mit 22.572 Byte sowie 1500 × 2000 Pixel mit 98.660 Byte aus 297.792 Byte. Nicht sicher konvertierbare Bilder behielten ihre Originalbytes. Dieser technische Lauf umfasste keine native iPhone-Dekodierung. Die spätere Bestätigung durch den Auftraggeber ist separat ausgewiesen.
- Das Format-1-Vollbackup wurde vor dem Optimierungslauf validiert. Der Start blieb bis zur externen Sicherungsbestätigung gesperrt. Eine parallele Änderung blockierte die Übernahme ohne Bildänderung. Bei erfolgreicher Übernahme blieben Referenzen, Historien, Zähler und Original-Hashes erhalten. Das separate Bild-ZIP bestand seine Bild- und CSV-Prüfsummenprüfung.

## Praktische Prüfung und formale Abnahme 0.4.2-b006

Der Auftraggeber bestätigte am 18.12.2026 die folgenden Ergebnisse. Die ChatGPT-Projektleitung bewertete die technischen und praktischen Nachweise und empfahl die vollständige fachliche Abnahme.

| Build | Praktische Prüfung durch den Auftraggeber |
| --- | --- |
| 0.4.2-b005 | 11/11 praktische Prüfpunkte bestanden. Eigenständiges Ergebnis des vorherigen TEST-Stands. |
| 0.4.2-b006 | 8/8 praktische Prüfpunkte bestanden, einschließlich der gezielten nativen iPhone-Prüfungen für ein neu ausgewähltes oder aufgenommenes HEIC-Bild und für die Optimierung eines gespeicherten HEIC-Bilds. |

Die technische Abschlusskontrolle lief in isoliertem Chromium. Für den positiven HEIC/HEIF-Pfad wurden separat dekodierte Testpixel verwendet. Die TEST-Browserprüfung lief unter nachgebildeter TEST-Origin, nachdem der öffentliche HTTPS-Aufruf aus der Prüfumgebung durch Proxy-CONNECT 403 blockiert war. Die native iPhone-Prüfung wurde vom Auftraggeber bestätigt. Einzelmesswerte und Gerätebeobachtungen wurden dazu nicht berichtet.

Die formale Abnahme umfasst alle implementierten Erweiterungen und Korrekturen im Quellcommit `7276fdb7a11bc501ea291244b171f67d52c4583e` und dem zugehörigen TEST-Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` (Git-Tree `6cfd107afab7e174016a2e6a43a21e36f795027f`, Deployment `8656603153`). Die PROD-Freigabe wurde ausdrücklich zurückgehalten. [Originalerklärung des Auftraggebers](PROJEKTSTATUS.md#formale-abnahme-042-b006-am-18122026)


## PROD-Bereitstellung und technische Abschlussprüfung 0.4.2-b006

Die gesonderte Produktivfreigabe vom 18.12.2026 erfolgte nach der bestätigten vollständigen, geprüften und dauerhaft externen Sicherung der persönlichen PROD-Daten aus `0.4.1-b005`. Der Merge-Commit `0401557d07123a81d688884b6778d1e86d58df78` hat den freigegebenen Git-Tree `4e5eb6823fa915b5ed4f421e25243782de978351` mit 83 Dateien. Die Anwendungsdateien entsprechen dem abgenommenen b006-Stand in TEST bytegenau. [Originalfreigabe](PROJEKTSTATUS.md#prod-freigabe-und-bereitstellung-042-b006-am-18122026)

| Prüfebene | Beobachtung |
| --- | --- |
| GitHub Pages | Workflow `50267690193`, Build und Deployment `8659166526` für den exakten Merge-Commit erfolgreich. Ziel laut Deployment-Status ist https://mabsam51.github.io/nutritrack/. |
| Öffentlicher HTTPS-Aufruf | Der öffentliche HTTPS-Aufruf war aus der Prüfumgebung durch Proxy-CONNECT 403 blockiert. Der Download des Pages-Artefakts wurde mit HTTP 403 abgewiesen. Der Dateiabgleich erfolgte am exakten Merge-Tree. |
| Isoliertes Chromium mit nachgebildeter PROD-Origin | Unveränderter bisheriger PROD-Stand `d87e2f39bf84e31123aadb99826e16cec056d8fc` (0.4.1-b005) als Ausgangspunkt. Regulärer Wechsel auf den exakten Merge-Stand 0.4.2-b006 mit wartendem Service Worker, Aktivierung nach Schließen, PROD-Manifest ohne TEST-Kennzeichnung, neuer Cache mit HEIF-Modul und Offline-Neustart erfolgreich. |
| Migration und Bestand | `NutriTrackDB` physisch von IndexedDB 1 auf 2 aktualisiert. Synthetische Inhalte aller 13 Stores einschließlich Bildbytes, Historien, Zählern und internem Backup bytegenau beziehungsweise datensatzgenau abgeglichen. Der Zugriff auf Version 1 und ein Schreibversuch mit veralteter Generation wurden abgewiesen. Ein absichtlich abgebrochener Schreibvorgang hinterließ keine Teiländerungen. |
| Sicherungsformat und Limits | Echte Format-1-Archive aus beiden Datenbankversionen im b006-Validator geprüft. Die 512-MiB-Grenzen für ZIP und entpackte Daten im Quellcode unverändert. Die vorherigen Grenzfall- und Migrationsnachweise bleiben separat dokumentiert. |
| TEST | Snapshot `ccd54e645ab5ee603297d04e3ccd94be2ab9ac93` und Deployment `8656603153` unverändert. |
| Native PROD-Prüfung | Bestätigung durch den Auftraggeber steht aus. Die separaten praktischen TEST-Ergebnisse 11/11 für b005 und 8/8 für b006 bleiben gültig. |

Gezielte native PROD-Stichprobe: Bestehende installierte PROD-PWA auf `0.4.2-b006` aktualisieren und die fehlende TEST-Kennzeichnung prüfen. Danach einige bestehende Lebensmittel mit Bild und Historie, Tagebuchdaten und Ziele sowie den Eintrag einer vorhandenen internen Sicherung stichprobenartig auf Sichtbarkeit prüfen. Die PWA offline vollständig neu öffnen und Build und Datenanzeige kontrollieren. Bei einer Update- oder Datenbankmeldung Wortlaut und Zeitpunkt festhalten. Bei blockiertem Update nach dem dokumentierten Hinweis andere NutriTrack-Fenster schließen und erneut öffnen. Die gesicherte Version-1-Sicherung für den vorgesehenen Wiederherstellungsweg aufbewahren.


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

### Geplante Prüfgruppen (keine ausgeführten Tests)
- AP-01/UI: Mahlzeiten, historische Snack-Struktur, Einzelprodukt/Plus, Vorschau, Dichte, Design, Navigation, iPhone.
- AP-02: Gefäßverwaltung, Foto, Tara, fehlerhafte Eingaben, historische Leergewichte.
- AP-03: Zutaten/Einheiten, Gewicht und Portionen, Entwurf, Verzehr, Nachschlag, Rezeptanlage, Navigation/Fehlerfälle.
- AP-04: Suche, Favoriten, Kategorien, Bilder, Versionshinweise, Duplikat, Archiv/Wiederherstellung.
- AP-05: transaktionale Speicherung, Doppelbuchung, Generationen, Abhängigkeiten, Historie, unbekannt vs Null, Sicherung und Restore, Offline/Import/Datenintegrität. Exakte Zuordnung und Prüfumfang nach T0; gemäß AGENTS.md nur geänderte und unmittelbar betroffene Funktionen, keine routinemäßige Vollregression. Keine Tests durch reine Dokumentationsintegration.

## Lokale Prüfung 0.4.3-b002

Chromium 375 px mit synthetischen Daten: sechs geschlossene Mahlzeiten, Öffnen und Schließen, Produkt über Plus, gespeicherte Snack-Struktur und kompakte Darstellung im dunklen Design nach Neuladen bestätigt. Gerichtswege folgen mit den zugehörigen Modulen.

## Lokale Prüfung 0.4.3-b003

Chromium, Mobilformat: negative Tara abgewiesen, Favorit und Foto gespeichert, Vorschau und ZIP-Validierung erfolgreich. 2.385 g brutto bei 1.000 bzw. 1.020 g Tara ergeben 1.385 bzw. 1.365 g netto. Direkte 1.385 g, Konflikt bei veralteter Revision und Namensduplikat geprüft. Die Verwendung im Gericht folgt ab b004.

## Lokale Prüfung 0.4.3-b004

Chromium: zwei Entwürfe derselben Mahlzeit, Neustart, Zutaten und Foto, Teilsumme Eiweiß bei Nullwert Fett und fehlendem Salz, 385/1385, keine Buchung, ZIP mit unfertigem Gewicht, Revisions- und Löschsperren geprüft. Im Erstlauf sperrte ein temporärer Bildhinweis zu breit. Nach Begrenzung auf Bildmetadaten wurden die konkreten Produkt- und Tagesabhängigkeiten bestätigt.

## Lokale Prüfung 0.4.3-b005

Chromium: Gewichtsanteil 385/1.385, Nachschlag auf 535 g (38,63 %), Referenzbestätigung gesperrt bis bestätigt, 1,5 von 6 Portionen = 25 %, teilweise Nährwerte fortgepflanzt. Gezielter Abbruch nach Tagebuch-Schreibauftrag rollte zurück. Bei zwei konkurrierenden Buchungen genau eine erfolgreich.

## Lokale Prüfung 0.4.3-b006

Chromium: Anlage unabhängig vom Tagebuch, Kategorie, EL, Foto, Referenz, Anleitung, Variante mit geteiltem Bild, Favorit, bewusste Übernahme der neuen Nährwertversion (40 → 60 kcal je 100 g), Archiv und Reaktivierung. Löschplanung erhält das geteilte Bild. Kein Verzehr, zwei Rezepte und drei Versionen.

### Abschlusskontrolle des lokalen b007-Stands

97 Dateien einschließlich sechs bytegleicher genehmigter Quelldokumente. 41 JavaScript- und Moduldateien mit Node syntaktisch geprüft, 53 eindeutige Offline-Pfade vorhanden, 53 Einträge der Versionshistorie reproduzierbar generiert. Vollständiger Vergleich ohne Git-Index gegen den 90-Dateien-Ausgangsstand ohne neue Leerzeichenbefunde. Gegenüber der Quelle 27 geänderte und sieben neue Dateien, keine Entfernung. Kein Staging, keine Änderung der Git-Referenzen. Endfingerabdruck und Archivprüfsummen werden außerhalb des Arbeitsstands geführt.
