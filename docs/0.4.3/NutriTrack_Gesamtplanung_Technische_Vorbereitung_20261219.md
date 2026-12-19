# NutriTrack – Gesamtplanung und technische Vorbereitung
Stand: 19.12.2026 | Status: Planungsvorschlag, noch nicht zur technischen Umsetzung freigegeben

## 1. Genehmigte Grundlagen (208 Anforderungen)

Die folgenden Originaldokumente bleiben unverändert maßgeblich; die Planung ersetzt sie nicht. Alle fünf sind im Library-Projektordner Nährwerte Scanner abgelegt und abrufbar. Git-Integration steht aus.

| Fachkonzeption | Anforderungen | Detailentscheidungen | Library-ID |
|---|---:|---|---|
| NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md | 30 + 12 UI | D01–D04 | libfile_6e2ed3f95b088191bb75d9a2c7c3c2d6 |
| NutriTrack_AP02_Genehmigte_Fachkonzeption.md | 28 | K01–K03 | libfile_7790995e85e081919827848fb8babbb9 |
| NutriTrack_AP03_Genehmigte_Fachkonzeption.md | 46 | Z01–Z04 | libfile_51c3156c37a08191b1b35698dbc83168 |
| NutriTrack_AP04_Genehmigte_Fachkonzeption.md | 40 | R01–R04 | libfile_f4b872b1afe08191a825c965177495da |
| NutriTrack_AP05_Genehmigte_Fachkonzeption.md | 52 | I01–I04 | libfile_64f54d07145c81919502f442758ab257 |
| Summe | 208 | 19 Detailentscheidungen | |

Library-Abruf: https://chatgpt.com/library?file_id=LIBRARY-ID&account_id=personal (LIBRARY-ID durch jeweilige Kennung ersetzen).
AP-05 SHA-256: 4ea77b8e54b6729eb4dfbbc20f1e79cd4125e133fe7f35cbbdc1aa27e2cc8749.

## 2. Ausgangsstand und offene Dokumentation

PROD 0.4.2-b006, veröffentlicht am 18.12.2026. Der Produktivbetrieb bleibt unverändert. Der aktuelle ROADMAP-Stand sieht 0.4.3 für Komfort, 0.4.4 für KI-Mahlzeitenerfassung, 0.4.5 für Tagebuchabnahme und 0.5.x für Rezeptfunktionen vor; die neue Priorisierung bedarf einer Entscheidung. Die älteren Projektquellen zum Build b005 sind nicht als aktueller technischer Ausgangsstand zu verwenden.

Vorschlag: 0.4.3 als integrierte Ausbaustufe für AP-01 bis AP-05 und UI; Zwischenbuilds ausschließlich auf DEV bzw. nach gesonderter Freigabe auf TEST. Versionsnummern und konkrete Build-Zuordnung erst auf Basis der technischen Prüfung endgültig festlegen. Nachgelagerte Roadmap-Inhalte bleiben erhalten; insbesondere KI-Rezeptfotoanalyse mit anschließender bewusster Produktzuordnung, weiterführende Rezeptfunktionen und bestehende übrige Vorhaben. Abgleich der bereits genehmigten Anforderungen mit Alt-Roadmap, keine stillen Streichungen oder Verschiebungen.

Vor Umsetzung nach gesonderter Git-Freigabe: Originaldokumente in einem geeigneten dokumentationsbezogenen Branch versionieren; Pflichtenheft, Roadmap, Projektstatus, Testplan und ggf. weitere gemäß AGENTS.md nötige Querverweise ergänzen. Unveränderte Originale beibehalten, eindeutige Anforderungs-IDs verlinken. Keine Änderungen an main, TEST oder PROD. Danach Abrufbarkeit in Git und Vollständigkeit kontrollieren. Changelog darf nur tatsächlich ausgeführte Änderungen als solche kennzeichnen.

## 3. Vorgeschlagene Umsetzungsreihenfolge (noch keine Build-Freigabe)

| Etappe | Ergebnis / Prüfgrenze | Bezug |
|---|---|---|
| T0 | Lesender technischer Soll-Ist-Abgleich, Datenmodell- und Migrationsentscheidung, Schnittstellen- und Risikoplan; keine Codeänderung | alle 208, besonders AP-05 |
| T1 | Gemeinsames Datenfundament: stabile Kennungen, Snapshots, Mengen-/Einheitenrechnung, Entwurfszustände, Versions- und Transaktionskonzept; kompatible Sicherungs- und Referenzregeln | AP-05; Abhängigkeiten AP-02–04 |
| T2 | Ernährungstagebuch und vorsichtige Darstellungsoptimierung: eingeklappte Mahlzeiten, drei Snacks, Plus-Auswahl, Makrokürzel, Produkt-Thumbnails, kleine Dichteänderungen; Regression der Einzelprodukte | AP-01, UI |
| T3 | Separate Küchengefäßverwaltung einschließlich optionaler Fotos, Vorschau, Tara, bewusster Neu-Auswahl und Wiederverwendung | AP-02 |
| T4 | Neues Gericht, Zutaten/Gewicht/Portion, Entwürfe, Verzehr, Nachschlag/Korrektur; Speichern als Rezept; integrierte Transaktionen und Tagesbilanz | AP-03, AP-05 |
| T5 | Gerichte- und Rezeptmanager, Favoriten, Kategorien, Fotos, Notizen/Anleitung, Versionshinweise, Wiederverwendung und Archivierung | AP-04, AP-05 |
| T6 | Ende-zu-Ende-Integrationsprüfung: vollständige und separate Bildersicherung, Restore älterer Sicherungen, Lösch-/Archivregeln, externe Importschnittstellen, Offline- und Aktualisierungsverhalten, iPhone-Bedienung | alle AP, vor allem AP-05 |

T1–T6 sind logische Etappen, keine starre Build-Anzahl. Integrität und Backupfähigkeit sind ab dem ersten datenverändernden Build Pflicht, nicht erst T6; nutzbare Zwischenstände dürfen keine ungeschützten Datenzustände einführen. T2 kann bei nachgewiesener Unabhängigkeit vorgezogen werden. Die konkrete Aufteilung folgt der Machbarkeitsprüfung. Detaillierte Implementierungsaufträge jeweils mit Prüfkriterien und zulässigem Änderungsumfang.

## 4. Fachlicher und technischer Kern

- Rezeptvorlage: wiederverwendbare Zutaten, Nährwertgrundlage, gegebenenfalls Gefäßvorgabe, Fotos/Notizen; beim Verwenden kopieren bzw. unveränderlichen Zustand referenzieren.
- Zubereitung: tatsächlich verwendete Mengen, Gefäßleergewicht und Endgewicht bzw. bewusste Portionszahl. Stammdatenänderungen nicht rückwirkend übernehmen.
- Verzehr: persönlicher Anteil an einer Zubereitung; Nachschlag über bearbeitbaren Verzehr, keine Doppelzählung.
- Beispiel Pasta: 2.385 g brutto − 1.000 g Tara = 1.385 g netto; 385 g Verzehr entspricht 27,7978339 % (Anzeige ggf. 27,8 %); Nährwertsumme der tatsächlichen Zutaten × Anteil. Alternative: 1,5 von 6 Portionen = 25 %. Kein automatisches Gleichsetzen von Rohzutatenmasse und gekochtem Endgewicht.
- Änderungen an Rezepten, Nährwerten oder Gefäßen dürfen historische Buchungen und Zielbewertungen nicht neu berechnen. Fehlende Nährwerte bleiben unbekannt, nicht Null.
- Aktive Rezept- und Entwurfsreferenzen blockieren Produktlöschungen; Archivierung bleibt zulässig. Arbeitsvorgänge nach fehlgeschlagenem Speichern fortsetzbar. Keine stillen Löschkaskaden.
- Vollständige Sicherung und Restore mit Bildern und offenen Entwürfen; Bildhistorien und alte Backups berücksichtigen; bestehende Lösch- und Rücksetzschutzmechanismen erhalten.
- Keine Festlegung auf neue Object Stores, DB-Version oder Backupformat vor belegter Notwendigkeit und Freigabe. Bereits vorhandene recipe-/preparation-bezogene Strukturen im tatsächlichen b006-Stand prüfen, nicht aus älteren Build-Berichten übernehmen.

## 5. Freigabepunkte

G0: Zielversion, Roadmap und Git-Dokumentationsintegration genehmigen.
G1: Lesende technische Analyse am verifizierten Stand erhalten, bewerten und offene Architekturentscheidungen klären.
G2: Migrations-/Backupformatänderung (nur falls notwendig) und technische Umsetzung modular explizit freigeben.
G3: DEV-Prüfung mit Änderungsnachweis und gezieltem Regressionstest, anschließend gesonderte TEST-Freigabe; keine Produktionsdaten kopieren/mischen.
G4: iPhone-/fachliche Abnahme in TEST, Backup-/Restore-Nachweis, anschließend gesonderte PROD-Freigabe.

Alle Arbeitsaufträge nach geltenden Projektregeln einschließlich MK-01–15. Für kritische Architektur-/Integritätsfragen möglichst ein starkes Reasoning-Modell (z. B. GPT-6.3 Astra mit hohem Reasoning, falls tatsächlich verfügbar, andernfalls geeignetes verfügbares Modell). Modell und Reasoning tatsächlich nachweisen bzw. Verfügbarkeit offenlegen. Keine redundanten Volltests ohne begründeten Anlass; betroffene Funktionen und Integritätsgrenzen gezielt testen. Keine Produktiv- oder Testveröffentlichung im Analyseauftrag.

## 6. Codex work order – technical feasibility assessment (read-only)

**Use only after all five approved source documents are available in the local authoritative project checkout or as explicitly supplied unmodified files.**

> **Task:** NutriTrack – read-only technical feasibility and integration assessment for AP-01 through AP-05 and UI-01 through UI-12 (208 approved requirements).
>
> **Baseline:** Identify and verify the actual released NutriTrack 0.4.2-b006 source commit/tree, current development branch, local working-tree status, app version and applicable AGENTS.md. Do not assume that the older b005 archives represent the release. Read the five approved specifications listed in this plan, project status, requirements, roadmap, test plan and MK-01–15. If any specification or baseline is unavailable, stop and report the gap; do not reconstruct it.
>
> **Constraints:** Strictly read-only. No source or documentation edits, branch creation, checkout changes, commits, pushes, migrations, data writes, dependency installation, deployments or execution of application tests. Do not access or modify real PROD/TEST user data. Existing project safeguards and release rules remain binding. Do not introduce new scope or silently resolve conflicts. Analysis results only, in German.
>
> **Assess:** 
> 1. Map every approved requirement ID and detail decision to existing implementation, feasible extension, unresolved decision or conflict; include concrete files, symbols and evidence.
> 2. Identify the actual IndexedDB version, stores, indexes, data shapes and backup format. Determine reuse options and whether any schema/format migration is technically necessary. Provide alternatives, compatibility implications for older backups, stale clients, a fail-safe migration/restore strategy and explicit approval points if necessary.
> 3. Propose the minimum consistent data model for immutable nutrient bases, recipe versions/snapshots, ingredients, vessels, preparations, parallel drafts and individual consumption records; include stable identifiers, quantities, units, rounding, unknown vs zero, tare, portion calculation, historical adjustments, idempotency, concurrent writes and existing generation guards.
> 4. Trace all save/update/delete/archive/restore paths and affected E-031 reset scopes. Define dependency checks, transaction boundaries, photo ownership and reference protection, historical independence and recovery on partial failure.
> 5. Inspect current photo handling, optimization, actual file type, naming, image history, full and separate image backups, integrity/size limits, restore and compatibility with the external AI batch-import interfaces.
> 6. Assess diary, meal IDs and three snacks, daily aggregation, copy semantics, statistics, historical targets, app-wide UI density, thumbnail previews, navigation protection, offline/service worker and environment labels. Highlight iPhone-specific manual verification.
> 7. Propose a dependency-ordered modular implementation plan with observable acceptance criteria, risk-ranked findings, affected files, narrowly scoped regression tests and checkpoints. Include end-to-end cooking example (2385 g gross, 1000 g tare, 385 g consumption; independent portion alternative) and negative tests for invalid weights, missing data, interrupted saves, repeated save, archival, and restore. Do not execute tests in this assessment.
> 
> **Deliver in German:** verified baseline; traceability table covering all 208 IDs and all 19 detail decisions; architecture alternatives and recommendation; migration/backup verdict (necessary/not necessary/undetermined with evidence); integration/security risks; decisions for the project lead; proposed build split and test scope; confirmation of read-only compliance and any access gaps. Distinguish observed facts from proposals. No implementation approval is implied.

## 7. Current document check

The five approved documents are accessible in the Library. The actual technical analysis is pending; no claim of technical feasibility, test results, migration decision, or implementation is made. Neither the Git repository nor PROD or TEST has been modified by creating this plan. This plan is a proposal, not an already approved roadmap revision.
