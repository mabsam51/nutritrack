NutriTrack 0.4.4 – Verbindlicher Gesamtentwicklungsauftrag einschließlich TEST-Veröffentlichung

1. Genehmigung des Auftraggebers

Ich genehmige die vollständige Fachkonzeption und Umsetzung von NutriTrack 0.4.4 einschließlich der Arbeitspakete AP-06 bis AP-09 gemäß diesem Gesamtauftrag.

Ich genehmige die Git-Integration auf develop/0.4.4 sowie nach erfolgreichen technischen Prüfungen, bestätigter externer Projektsicherung und aktueller externer TEST-Datensicherung die einmalige TEST-Veröffentlichung des vollständigen Release-Kandidaten.

Alle Arbeitspakete sind in einem zusammenhängenden Codex-Auftrag umzusetzen.

Keine einzelnen Freigaberunden für Zwischenbuilds. Erforderliche Sicherungsbestätigungen werden innerhalb desselben Auftrags abgewickelt.

PROD bleibt auf 0.4.3-b012 unverändert.

2. Verbindliche Projektregeln

* PS-01 bis PS-15 vollständig berücksichtigen.
* MK-01 bis MK-15 vollständig berücksichtigen.
* Vorhandene AGENTS.md und verbindliche Projektdokumentation beachten.
* Sämtliche bisherigen Genehmigungen und Fachkonzeptionen erhalten.
* Die erfolgreiche praktische Abnahme von 0.4.3-b012 durch den Auftraggeber verbindlich nachtragen.
* Das genehmigte risikoorientierte Entwicklungs- und Freigabeverfahren berücksichtigen.
* Keine unnötigen Wiederholungsprüfungen.
* Keine zusätzlichen, nicht genehmigten Funktionen oder Umstrukturierungen.
* Keine Veränderungen persönlicher Anwenderdaten.
* Keine PROD-Veröffentlichung im Rahmen dieses Auftrags.

3. Technischer Ausgangsstand

* DEV: NutriTrack 0.4.3-b012
* PROD: NutriTrack 0.4.3-b012
* TEST: NutriTrack 0.4.3-b010
* Datenbankversion: IndexedDB 4
* Object Stores: 13
* Exportierte Object Stores: 12
* Backupformat: 1
* Größenlimits: jeweils 512 MiB

Letzte bekannte Git-Referenzen:

* develop/0.4.3: 59136e8944f417a6d89ea8e62b866aceba9fa87b
* prod-pages: dfd6f044784057fc8362065cb8a6305448344573
* TEST: f2a469302a54562545bf12f4fc437a6e7e8abf4b

Vor Beginn den tatsächlichen Ausgangsstand verifizieren.

4. Internal development sequence

Implement the following four builds as internal development and verification checkpoints:

* 0.4.4-b001: AP-06 and AP-07
* 0.4.4-b002: AP-08
* 0.4.4-b003: AP-09
* 0.4.4-b004: Integrated release candidate and targeted technical acceptance

Do not publish individual intermediate builds. Preserve independently recoverable checkpoints in accordance with the project rules. Publish only the final successfully verified release candidate to TEST.

5. AP-06 – Direct product creation from all food selection workflows

Implement or complete the ability to create a new product directly from:

* Individual food selection in the nutrition diary.
* Ingredient selection for new dishes.
* Ingredient selection for existing dishes.
* Ingredient selection for new recipes.
* Ingredient selection for existing recipes.

Requirements:

1. Provide a clearly visible “+ Neues Produkt erfassen” action, including when a search returns no results.
2. Reuse the existing complete product editor.
3. Preserve existing manual and AI-assisted nutrient entry.
4. Preserve product and nutrition images, thumbnails and image previews.
5. Preserve all supported nutritional bases and individual measurement units.
6. Retain all previously entered information in the originating form.
7. Protect open drafts and unsaved changes.
8. Return automatically to the exact originating workflow after successful product creation.
9. Automatically select the newly created product.
10. Allow immediate quantity and unit entry.
11. Do not automatically create a consumption booking.
12. Do not duplicate product records, recipes or diary bookings.
13. Do not reuse the previous ingredient’s search term or quantity.
14. Preserve already entered ingredients, quantities, vessel selection, total weight, portions, personal consumption and images.
15. Support cancellation without loss of originating data.
16. Preserve an explicitly saved new product independently of later cancellation of the originating workflow.
17. Maintain revision checks, transactional protection, archive rules and dependency protection.
18. Ensure full offline availability of local functions.

Inspect existing AP03-08 implementation and reuse working components instead of introducing redundant functionality.

6. AP-07 – Distinct backup and AI bulk intake workflows

Clearly separate data protection from AI-assisted product database expansion.

Menu: Datensicherung

Use the following German user-facing terminology:

* Datensicherung erstellen
* Daten wiederherstellen

The purpose of this area is protection against data loss and restoration of personal application data.

Menu: KI-Massenerfassung

Use the following German user-facing terminology:

* Daten für KI exportieren
* KI-Prompt kopieren
* KI-Ergebnis importieren
* KI-Prompt bearbeiten

The purpose of this area is the external AI-assisted creation and updating of product records.

Requirements:

1. Provide clearly distinguishable menu destinations and workflows.
2. Adapt all relevant dialog titles, buttons, explanations, confirmations, warnings and success messages.
3. Explain the actual data replacement behavior before an AI import.
4. Keep the existing technical backup and restore procedures.
5. Keep backup format 1.
6. Keep existing ZIP processing.
7. Preserve personal AI prompts.
8. Preserve all safety backup requirements.
9. Preserve archive and reference validation.
10. Preserve F-007 concurrent modification protection.
11. Preserve cancellation and transactional rollback behavior.
12. Preserve existing product images and all unrelated application data.
13. Do not introduce a separate backup system or new import format.
14. Do not automatically transmit personal data to external AI services.
15. Keep the ordinary full backup function simple.
16. Ensure consistent terminology in the application and user manual.

7. AP-08 – Statistics and PDF report system

Extend the existing navigation item “Statistik” with an integrated reporting system.

Report selection

Offer:

* Tagesbericht
* Wochenbericht
* Monatsbericht

The monthly report shall be selected by default, using the current local calendar month.

The current month must be selectable and printable regardless of whether it has ended.

Allow selection of historical and current days, calendar weeks and months.

Support selecting multiple desired periods and exporting them as clearly separated sections of a combined PDF.

Keep a single current month as the simple default selection.

Use German date formatting and correct ISO calendar-week and week-year semantics.

Daily report

Include:

* Date.
* Energy intake.
* Macronutrients.
* Available additional nutrients.
* Applicable historical nutritional targets.
* Target achievement and tolerances.
* Breakdown by meals.
* Individual food and dish entries.
* Recorded consumption quantities.
* Optional charts.

Weekly report

Include:

* Calendar week and date range.
* Recorded days and data coverage.
* Total nutritional intake.
* Daily averages.
* Energy and macronutrient development.
* Applicable historical target values.
* Target comparisons and tolerances.
* Charts.
* Optional detailed meal and food listings.
* Available additional nutrients.

Monthly report

Include:

* Month and year.
* Actual reporting period.
* Recorded days and data coverage.
* Total nutritional intake.
* Daily averages.
* Development of energy intake and macronutrients.
* Applicable historical target values.
* Target achievement and tolerances.
* Charts.
* Optional detailed meal and food listings.
* Available additional nutrients.

Calculation and reporting rules

1. Read historical diary data and its actual stored calculation snapshots.
2. Do not recalculate historical consumption using current product or recipe data.
3. Preserve historical target assignments and tolerances.
4. Do not interpret unrecorded days as days with zero consumption.
5. Distinguish known zero values from unknown values.
6. Calculate averages using relevant recorded days and disclose the denominator.
7. Identify ongoing reporting periods and actual data cutoff.
8. Do not treat future dates as recorded consumption.
9. Handle missing nutrient information accurately.
10. Avoid unnecessary generic incompleteness warnings.
11. Do not invent missing values, targets or recommendations.
12. Avoid misleading chart connections across missing dates.
13. Provide meaningful no-data messages for empty reporting periods.
14. Generate reports from consistent read-only data snapshots.
15. Do not create or alter diary entries or target assignments through report generation.

PDF generation

1. Generate actual valid PDF files locally.
2. Provide A4-oriented, professional and readable formatting.
3. Include appropriate titles, reporting periods, units and page numbering.
4. Ensure proper pagination of tables and charts.
5. Prevent clipped text, charts and overlapping elements.
6. Support saving, sharing and printing on the iPhone.
7. Support local offline PDF generation.
8. Do not transmit personal nutritional data to external services.
9. Use meaningful filenames identifying the reporting period.
10. Provide user-selectable report details and charts.
11. Do not automatically store generated reports inside the nutrition database or full backup.
12. Handle large reports and generation errors without modifying existing data.

Evaluate an appropriate local PDF generation solution. If a third-party library is necessary, use a small, compatible, appropriately licensed local dependency. Preserve license information and attribution. Do not introduce CDNs, tracking, remote runtime dependencies or undisclosed licensing obligations.

The PDF infrastructure should also be reusable for AP-09.

8. AP-09 – Integrated contextual user manual

Implement a complete German-language user manual as an integral part of NutriTrack.

Contextual help

Each navigable functional application page shall contain a small, accessible information icon “i”.

Requirements:

1. Use consistent placement and appearance.
2. Maintain accessible touch targets.
3. Open the exact relevant manual chapter or section.
4. Explain the purpose and usage of the page.
5. Explain the meaning of relevant input fields.
6. Explain optional and mandatory entries.
7. Describe applicable functions, validation and safety mechanisms.
8. Provide practical examples where useful.
9. Return to the originating page without losing form entries, draft state, selection or scroll position.
10. Make contextual help available offline.
11. Do not require an external browser or internet connection.
12. Include relevant nested functional pages and editors.
13. Ensure that no contextual help link refers to a missing chapter.

Complete user manual

Provide a separate menu item “Benutzerhandbuch”.

The complete manual shall contain:

1. Einführung und erste Schritte
2. Navigation und Darstellung
3. Lebensmittelverwaltung
4. Nährwerte und individuelle Maßeinheiten
5. Fotos und Bildverwaltung
6. Ernährungstagebuch
7. Küchengefäße
8. Gerichtszubereitung und Verzehrerfassung
9. Gerichte- und Rezeptmanager
10. Ernährungsziele und Toleranzen
11. Statistik und PDF-Berichte
12. KI-Einzel- und Massenerfassung
13. Datensicherung und Wiederherstellung
14. Archivierung und Löschfunktionen
15. Einstellungen und Aktualisierungen
16. Häufig gestellte Fragen

Include:

* Table of contents.
* Linked chapter navigation.
* Search function.
* Version identification.
* Full offline availability.
* Complete manual PDF export.
* Saving, sharing and printing on the iPhone.
* Support for standard and compact display.
* Support for light and dark application themes.

The in-app manual and PDF manual must be generated from one central content source.

Do not create two independently maintained manuals.

Document actual implemented application behavior only. Do not include unsupported or future functions as available features.

The user manual is intended for public application delivery. It must not contain personal names, credentials, internal development decisions or private test data.

Binding documentation rule for future development

Every future functional modification must include updating the corresponding user manual content and checking contextual help links and PDF consistency.

Add this requirement to the binding project documentation.

9. Targeted technical acceptance

Focus testing on the new and modified functions.

Reuse previously accepted evidence for unchanged functions. Do not repeat the entire 208-requirement test suite.

AP-06 tests

Verify:

* All food and ingredient selection paths.
* Successful new product creation.
* Product image persistence.
* Automatic return and product selection.
* Quantity entry.
* Preservation of existing ingredients and drafts.
* Cancellation.
* Navigation protection.
* Concurrent modification protection.
* Failed saves and rollback.
* Prevention of duplicate writes.
* Offline behavior.

AP-07 tests

Verify:

* Correct menu separation.
* Consistent wording.
* Existing full backup creation.
* Existing restore functionality.
* AI export and import workflow.
* Retention of personal prompts.
* Integrity validation and rejection of damaged archives.
* Cancellation and safety backup protection.
* F-007 protection where affected.

AP-08 tests

Verify:

* Default current monthly report.
* Daily, weekly and monthly reports.
* Historical and current periods.
* Multiple-period selection.
* Month and year boundaries.
* Leap-day and ISO week-year handling.
* Ongoing reporting periods.
* Unrecorded days.
* Known zero and unknown values.
* Independently verified calculations.
* Historical targets and nutrient snapshots.
* Actual readable PDF files.
* Correct charts and report contents.
* Pagination and layout.
* Offline PDF generation.
* No changes to any database store caused by generating reports.

AP-09 tests

Verify:

* Contextual information icons.
* Correct chapter mapping.
* Help availability on relevant functional pages.
* Return without losing data or navigation state.
* Complete chapter navigation and search.
* Offline help.
* Actual complete PDF export.
* Consistency between in-app and PDF content.
* Version identification.
* Absence of confidential internal content.

Integrated tests

Verify:

* Normal update from b012 to the final candidate.
* Normal TEST update from b010 to the final candidate.
* IndexedDB version 4.
* All 13 existing stores.
* Backup format 1 with 12 exported stores.
* Existing size limits.
* Full backup and restore roundtrip.
* Historical data protection.
* Required image references.
* Existing transactional safeguards.
* Navigation and draft protection.
* Existing archive and deletion protection.
* Both display densities.
* Light and dark themes.
* iPhone-sized viewports.
* Offline startup and required cache resources.

Use isolated synthetic test data only.

Do not claim native iPhone or Safari testing where only Chromium simulation was performed.

Retain the documented native restore and F-008 memory-load limitations unless genuinely tested.

10. Development restrictions

* No unapproved database migration.
* No backup format change.
* No unnecessary new object stores.
* No changes to historical data without explicit application purpose.
* No weakening of safety mechanisms.
* No unrelated architectural restructuring.
* No destructive operations on real user data.
* No additional feature development beyond AP-06 through AP-09.

If an actual safety-critical issue requires a new architecture, database migration or backup format change, stop and request a specific decision.

Otherwise, continue the combined task without further intermediate approvals.

11. Git integration, documentation and secure storage

Nach erfolgreichem Abschluss aller vier internen Entwicklungsstände:

1. Vollständigen Release-Kandidaten 0.4.4-b004 erstellen.
2. Technische Nachweismatrix aktualisieren.
3. Sämtliche neuen Anforderungen verbindlich dokumentieren.
4. Die bisherige praktische Abnahme von b012 nachtragen.
5. Projektstatus, Pflichtenheft, Roadmap, README, Changelog und Testplan aktualisieren.
6. Neue Regel zur verbindlichen Handbuchpflege dokumentieren.
7. Frühere Originaldokumente unverändert erhalten.
8. Vollständige Implementierungs- und Nachweisarchive erstellen.
9. Zwischenstände gemäß den bestehenden Projektregeln sichern.
10. SHA-256-Prüfsummen und Dateiinventare erstellen.
11. Archivwiederherstellbarkeit unabhängig überprüfen.
12. Nach erforderlichen externen Sicherungsbestätigungen den genehmigten Stand auf develop/0.4.4 integrieren und pushen.

Die Sicherungsbestätigungen erfolgen innerhalb dieses laufenden Codex-Auftrags.

Keine zusätzlichen ChatGPT-Projektleitungsfreigaben für einzelne Zwischenbuilds.

12. Einmalige TEST-Veröffentlichung

Nach erfolgreichen technischen Prüfungen, bestätigter externer Projektsicherung und bestätigter aktueller TEST-Datensicherung ist die einmalige Veröffentlichung des vollständigen Release-Kandidaten in TEST genehmigt.

Dabei:

* Bestehendes TEST-Snapshot-Verfahren verwenden.
* Neutrale Veröffentlichungsidentität erhalten.
* Datenschutzprüfung vollständig durchführen.
* Bisherige AP05-Anonymisierung im TEST-Snapshot erforderlichenfalls beibehalten.
* Genehmigte Originaldokumente im Quellrepository unverändert erhalten.
* Keine persönlichen Backups oder vertraulichen Prüfnachweise veröffentlichen.
* Benutzerhandbuch als reguläre Anwendungsressource aufnehmen.
* TEST-Adresse beibehalten.
* GitHub-Pages-Deployment verifizieren.
* Buildkennung und TEST-Umgebung prüfen.
* Offline-Ressourcen kontrollieren.
* Abschlussarchiv und SHA-256-Datei bereitstellen.
* Kurze praktische iPhone-Abnahmeliste erstellen.

PROD, prod-pages, die bisherige PROD-Adresse und der produktive Datenbestand bleiben unverändert.

13. Abschluss und Übergabe

Erstelle einen kompakten deutschsprachigen technischen Abschlussbericht mit:

* Gesamtstatus.
* Erfüllung von AP-06 bis AP-09.
* Tatsächlich durchgeführten Prüfungen.
* PASS-, FAIL- und NOT-RUN-Ergebnissen.
* Verbleibenden Einschränkungen.
* Git-Referenzen.
* TEST-Veröffentlichungsnachweis.
* Sicherungsdateien und Prüfsummen.
* Praktischer iPhone-Abnahmeliste.

Erst nach meiner erfolgreichen praktischen Gesamtabnahme in TEST erfolgt der zweite und abschließende Codex-Auftrag zur PROD-Veröffentlichung.

Keine PROD-Veröffentlichung innerhalb dieses ersten Auftrags.

14. Ressourcenoptimierung

GPT-6.3 Astra mit hoher Denkleistung, sofern verfügbar.

Komplexitätsstufe 4.

Bestehende Komponenten und bereits akzeptierte Nachweise konsequent wiederverwenden. Keine unnötigen Wiederholungsprüfungen und keine überflüssigen Berichte.

Alle vier Arbeitspakete in einem zusammenhängenden Entwicklungsauftrag fertigstellen.

Ziel: NutriTrack 0.4.4-b004 als vollständig geprüfter und erfolgreich bereitgestellter TEST-Release-Kandidat.

Beginne jetzt mit der Umsetzung.
