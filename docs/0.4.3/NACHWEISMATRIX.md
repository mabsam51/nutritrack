# 0.4.3-b009 · Zuordnung der Anforderungen und Nachweise

**Ergänzung b010.** AP01-13, AP01-15, AP01-16 und G1-E10 werden durch den [gezielten Nachweis für die aktuelle Vorschau](../../TESTPLAN.md#bildvorschau-b010) ergänzt. Die Vorschau bleibt eine reine Leseoperation. Die genehmigten Originale und die übrigen Zuordnungen bleiben erhalten.

## G3 · Ergänzende Zuordnung und Grenzen

Die G3-Freigabe präzisiert E01 und G2-01, -03, -04, -06, -07, -12. Der b008-Hinweis darunter ist der historische Anlass. Für PL-B007-01 gilt der Nachweis im isolierten Chromium-Aufbau. Die früheren Nachweise zu E05, I03, AP05-24/25/32–34 und AP05-41–45 bleiben gültig. Bereits erzeugte DB3-ZIPs sind nicht rückwirkend geschützt.

| Festlegung | Technischer Bezug | Nachweis |
| --- | --- | --- |
| G3-01 | Isolierte Probe vor lokaler Übernahme | V4-01 bis V4-08 |
| G3-02 | database.js, generationsgeschützter Bestand | V4-01/03 |
| G3-03 | Versionsbindung aller Verbindungen und Worker, Blockierung und Rollback | V4-02/03/07 |
| G3-04 | backup.js und restore.js, tatsächliche Quellversion, Format 1 | V4-04/05, b008 PL-B007-02 |
| G3-05 | Restore und lokaler Schreibkontext, ältere Archive | V4-04/05 |
| G3-06 | meal-reference.js, database.js, dish-data.js und data-reset-worker.js | V4-03/06 |
| G3-07 | F-007, historische Daten, Buchung, Schutz und Offlinewechsel | V4-02/05/07, b008 PL-B007-03 und bisherige b007-Nachweise |
| G3-08 | Bestandsvergleich, Sicherung und Freigabegrenzen | V4-08 und gesonderte Ablagebestätigung |


[Ergebnisse für Probe und b009](../../TESTPLAN.md#g3) · [genehmigte Regeln](../../PFLICHTENHEFT.md#g3). Die technische Sperre greift nach erfolgreicher Migration sowie beim Import unveränderter neuer DB4-Archive. Bei abgebrochener Migration bleibt der Altbestand erhalten. Externe Ablage des b009-Pakets und technische Abnahme im nachgewiesenen Umfang bestätigt.

## Historische Bewertung b008 und Zuordnung b007

**Ergänzung b008.** [Abschlussprüfung](../../TESTPLAN.md#abschlusspruefung-b008) mit Vorrang für die folgenden Nachweisgrenzen. PL-B007-01 offen für AP05-24/25/32–34, I03, E01/E05 und G2-04/09/12 im Zusammenspiel mit b001 derselben DB-Version. Frühere Altclient-Nachweise betreffen niedrigere DB-Versionen. PL-B007-02 ergänzt AP05-41–45 und G2-05 für reguläre Vollsicherungen. PL-B007-03 ergänzt AP05-32–34 für die interaktive Rezeptlöschung der Stufe 3.

Die Kennungen verweisen auf die genehmigten Originaltexte. Maßgeblich bleiben deren vollständige Formulierungen. Jede Zeile benennt den Umsetzungspunkt und den Bezug zur Prüfung. Eine Gruppenprüfung belegt nur die in TESTPLAN.md konkret genannten Fälle. Übrige Teilaspekte sind durch Quellprüfung eingeordnet. Keine formelle Abnahme und keine native Geräteprüfung.

Die Zahlen 2 bis 6 bezeichnen die jeweiligen Buildprüfungen. 7 = Integration und Offline, 8 = Sicherung und Löschschutz, 9 = KI-ZIP und Archiv, 10 = Konflikte und Rollback, 11 = Mobilbreiten. b001 bezeichnet übernommene T-B001-Nachweise. Die Module liegen unter js/.

## [NutriTrack_AP01_UI_Genehmigte_Fachkonzeption](../0.4.3/NutriTrack_AP01_UI_Genehmigte_Fachkonzeption.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| AP01-01 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-02 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-03 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-04 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-05 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-06 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-07 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-08 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-09 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| AP01-10 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| AP01-11 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| AP01-12 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| AP01-13 | thumb.js, images.js · showImagePreview | 3, 7 · Bild und Vorschau |
| AP01-14 | thumb.js, images.js · showImagePreview | 3, 7 · Bild und Vorschau |
| AP01-15 | thumb.js, images.js · showImagePreview | 3, 7 · Bild und Vorschau |
| AP01-16 | thumb.js, images.js · showImagePreview | 3, 7 · Bild und Vorschau |
| AP01-17 | thumb.js, images.js · showImagePreview | 3, 7 · Bild und Vorschau |
| AP01-18 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-19 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-20 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-21 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-22 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-23 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-24 | diary.js, dish-ui.js · Eintragswege und Zutaten | 5, 7 · Mischmahlzeit |
| AP01-25 | diary-data.js · sumEntries, targets.js, diary.js · macros | 5, 7, 8 · Summen, Ziel und Historie |
| AP01-26 | navigation.js, dish-ui.js, sw.js | 7, 9, 11 · Chromium, Gerät offen |
| AP01-27 | navigation.js, dish-ui.js, sw.js | 7, 9, 11 · Chromium, Gerät offen |
| AP01-28 | navigation.js, dish-ui.js, sw.js | 7, 9, 11 · Chromium, Gerät offen |
| AP01-29 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| AP01-30 | diary-data.js · sumEntries, targets.js, diary.js · macros | 5, 7, 8 · Summen, Ziel und Historie |
| D01 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| D02 | diary.js · renderDay, collapsed, Plusdialog | 2, 7, 11 · Bedienabläufe |
| D03 | diary-data.js · emptyDay, getDiaryDay | 2, 7 · getrennte Tagesmodelle |
| D04 | diary-data.js · sumEntries, targets.js, diary.js · macros | 5, 7, 8 · Summen, Ziel und Historie |
| UI-01 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-02 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-03 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-04 | css/main.css · data-density, navigation.js | 7, 11 · Mobilbreiten, Haptik offen |
| UI-05 | css/main.css · data-density, navigation.js | 7, 11 · Mobilbreiten, Haptik offen |
| UI-06 | css/main.css · data-density, navigation.js | 7, 11 · Mobilbreiten, Haptik offen |
| UI-07 | css/main.css · data-density, navigation.js | 7, 11 · Mobilbreiten, Haptik offen |
| UI-08 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-09 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-10 | app.js, menu.js, data-reset-plan.js · density | 2, 7, 9, 11 · Neustart und Restore |
| UI-11 | css/main.css · data-density, navigation.js | 7, 11 · Mobilbreiten, Haptik offen |
| UI-12 | Anpassungen nach Rückmeldung | Offen · Erfahrungswerte erst nach TEST |

## [NutriTrack_AP02_Genehmigte_Fachkonzeption](../0.4.3/NutriTrack_AP02_Genehmigte_Fachkonzeption.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| AP02-01 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-02 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-03 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-04 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-05 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-06 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-07 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-08 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-09 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-10 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-11 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-12 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-13 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-14 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-15 | data-reset-plan.js · kitchen, dish-data.js · vesselSnapshot | 8 · Löschung und Historie |
| AP02-16 | menu-directory.js, kitchen-ui.js · categories, kitchen-data.js · saveCategory | 3, 7 · Anlage, Änderung, Eingabeprüfung und Code |
| AP02-17 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-18 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-19 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-20 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-21 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-22 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-23 | kitchen-data.js · netWeight, dish-ui.js · editDraft | 3, 5, 7 · Gewichtsbeispiele |
| AP02-24 | data-reset-plan.js · kitchen, dish-data.js · vesselSnapshot | 8 · Löschung und Historie |
| AP02-25 | kitchen-ui.js, restore.js, sw.js | 3, 7, 8 · Bilder, ZIP, Cache und Code |
| AP02-26 | kitchen-ui.js, restore.js, sw.js | 3, 7, 8 · Bilder, ZIP, Cache und Code |
| AP02-27 | kitchen-ui.js, restore.js, sw.js | 3, 7, 8 · Bilder, ZIP, Cache und Code |
| AP02-28 | kitchen-ui.js, restore.js, sw.js | 3, 7, 8 · Bilder, ZIP, Cache und Code |
| K01 | kitchen-ui.js · photoPicker | 3, 7 · Gefäßfoto und Vorschau |
| K02 | dish-data.js · newDraft, fromRecipe | 5, 7 · leere Auswahl bzw. vorhandenes Gefäß |
| K03 | dish-data.js · newDraft, fromRecipe | 5, 7 · leere Auswahl bzw. vorhandenes Gefäß |

## [NutriTrack_AP03_Genehmigte_Fachkonzeption](../0.4.3/NutriTrack_AP03_Genehmigte_Fachkonzeption.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| AP03-01 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-02 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-03 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-04 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-05 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-06 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-07 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-08 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-09 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-10 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-11 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-12 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-13 | dish-ui.js · ingredientEditor, diary-data.js · diaryUnits | 4, 6, 7 · Produktauswahl, Mengeneinheit und Navigation |
| AP03-14 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-15 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-16 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-17 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-18 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-19 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-20 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-21 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| AP03-22 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-23 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-24 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-25 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-26 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-27 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-28 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-29 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-30 | dish-data.js · share, kitchen-data.js · netWeight | 3, 5 · Tara, Portionen und Code |
| AP03-31 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-32 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |
| AP03-33 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| AP03-34 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| AP03-35 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| AP03-36 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| AP03-37 | kitchen-ui.js · photoPicker | 4, 7, 8 · Foto und Sicherung |
| AP03-38 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-39 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-40 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-41 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-42 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-43 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| AP03-44 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| AP03-45 | kitchen-ui.js · protect, sw.js | 7, 9, 11 · Navigation, Mobilbreiten und Offline |
| AP03-46 | kitchen-ui.js · protect, sw.js | 7, 9, 11 · Navigation, Mobilbreiten und Offline |
| Z01 | dish-data.js · book, corrected, dish-ui.js · editServing | 5, 7, 8, 10 · Buchung und Korrektur |
| Z02 | dish-ui.js · editDraft, dish-data.js · saveDraft | 4, 7, 8 · Entwürfe, Wiederaufnahme und Verwerfen |
| Z03 | dish-data.js · fromRecipe, storeRecipe, book | 5, 7, 9, 10 · einmalig, Aktualisierung, Variante |
| Z04 | dish-data.js · totals, share, dish-ui.js · nutrition | 4, 5, 7 · Null, Teilsumme und Anteil |

## [NutriTrack_AP04_Genehmigte_Fachkonzeption](../0.4.3/NutriTrack_AP04_Genehmigte_Fachkonzeption.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| AP04-01 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-02 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-03 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-04 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-05 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-06 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-07 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-08 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| AP04-09 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-10 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-11 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-12 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-13 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-14 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-15 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-16 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-17 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-18 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-19 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-20 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-21 | thumb.js, kitchen-ui.js · photoPicker, images.js | 6, 7 · Datei, Vorschau, Kamera offen |
| AP04-22 | recipes.js · quantities, dish-data.js · totals | 4, 6 · Referenzgewicht, fehlende Werte und Code |
| AP04-23 | recipes.js · quantities, dish-data.js · totals | 4, 6 · Referenzgewicht, fehlende Werte und Code |
| AP04-24 | recipes.js · quantities, dish-data.js · totals | 4, 6 · Referenzgewicht, fehlende Werte und Code |
| AP04-25 | recipes.js · quantities, dish-data.js · totals | 4, 6 · Referenzgewicht, fehlende Werte und Code |
| AP04-26 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-27 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-28 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-29 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-30 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |
| AP04-31 | recipes.js, archive.js, data-reset-plan.js | 6, 8, 9 · Variante, Archiv und Löschen |
| AP04-32 | recipes.js, archive.js, data-reset-plan.js | 6, 8, 9 · Variante, Archiv und Löschen |
| AP04-33 | recipes.js, archive.js, data-reset-plan.js | 6, 8, 9 · Variante, Archiv und Löschen |
| AP04-34 | dish-ui.js · chooseRecipe, ingredientEditor, dish-data.js · fromRecipe | 5–10 · Übernahme und Historie |
| AP04-35 | dish-ui.js · chooseRecipe, ingredientEditor, dish-data.js · fromRecipe | 5–10 · Übernahme und Historie |
| AP04-36 | dish-ui.js · chooseRecipe, ingredientEditor, dish-data.js · fromRecipe | 5–10 · Übernahme und Historie |
| AP04-37 | dish-ui.js · chooseRecipe, ingredientEditor, dish-data.js · fromRecipe | 5–10 · Übernahme und Historie |
| AP04-38 | restore.js, image-export.js, sw.js | 7–9, 11 · Sicherung, Mobilbreiten und Offline |
| AP04-39 | restore.js, image-export.js, sw.js | 7–9, 11 · Sicherung, Mobilbreiten und Offline |
| AP04-40 | restore.js, image-export.js, sw.js | 7–9, 11 · Sicherung, Mobilbreiten und Offline |
| R01 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| R02 | recipes.js · renderRecipes, kitchen-ui.js · categories | 6, 7 · Liste, Kategorie, Favorit und Code |
| R03 | dish-ui.js · chooseRecipe, ingredientEditor, dish-data.js · fromRecipe | 5–10 · Übernahme und Historie |
| R04 | recipes.js · edit, dish-data.js · saveRecipe | 6, 10 · Editor und Konflikte |

## [NutriTrack_AP05_Genehmigte_Fachkonzeption](../0.4.3/NutriTrack_AP05_Genehmigte_Fachkonzeption.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| AP05-01 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-02 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-03 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-04 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-05 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-06 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-07 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-08 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-09 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-10 | menu.js, storage.js, restore.js | 2, 7, 9 · Einstellungen |
| AP05-11 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-12 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-13 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-14 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-15 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-16 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| AP05-17 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-18 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-19 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-20 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-21 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-22 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-23 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-24 | kitchen-data.js · kitchenWrite, dish-data.js · book | 4, 5, 10 · Parallelzugriff und erzwungener Abbruch |
| AP05-25 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-26 | historische Momentaufnahmen · diary-data.js | Bestandsschutz per Code, keine neue Kopierfunktion |
| AP05-27 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-28 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-29 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-30 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-31 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-32 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-33 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-34 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| AP05-35 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-36 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-37 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-38 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-39 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-40 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| AP05-41 | restore.js, kitchen-data.js, dish-data.js, data-reset-worker.js | 7–9 · ZIP, neun Negativfälle und F-007 |
| AP05-42 | restore.js, kitchen-data.js, dish-data.js, data-reset-worker.js | 7–9 · ZIP, neun Negativfälle und F-007 |
| AP05-43 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-44 | restore.js, kitchen-data.js, dish-data.js, data-reset-worker.js | 7–9 · ZIP, neun Negativfälle und F-007 |
| AP05-45 | restore.js, kitchen-data.js, dish-data.js, data-reset-worker.js | 7–9 · ZIP, neun Negativfälle und F-007 |
| AP05-46 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-47 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| AP05-48 | ai-batch.js und docs/KI_MASSENERFASSUNG_* | 9 · synthetische ZIP, keine externe KI |
| AP05-49 | diary-data.js, dish-data.js · corrected, target-data.js | 4, 5, 7, 8 · Summen und historische Ziele |
| AP05-50 | sw.js, app.js, build.js | 7, 9 · Cachewechsel und Umgebungssperre |
| AP05-51 | TESTPLAN.md, PROJEKTSTATUS.md | 2–11 gemäß Legende · offene Nachweise |
| AP05-52 | TESTPLAN.md, PROJEKTSTATUS.md | 2–11 gemäß Legende · offene Nachweise |
| I01 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| I02 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| I03 | diary.js · renderDay, dish-ui.js · draftsList | 4, 7 · Mahlzeit und zentrale Liste |
| I04 | dish-ui.js · ingredientEditor, dish-data.js · checkIngredients | 9 · archivierte Zutat |

## [PROJEKTSTATUS](../../PROJEKTSTATUS.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| E01 | database.js, backup.js, restore.js | b001 T-B001-01–06 übernommen, 7/8 · v3 und Altarchive |
| E02 | dish-data.js · versionFields, storeRecipe, book, kitchen-data.js | 4–8 · Datensatztrennung, Snapshots, Versionsbezüge und Code |
| E03 | menu.js, storage.js, restore.js | 2, 7, 9 · Einstellungen |
| E04 | restore.js, kitchen-data.js, dish-data.js, data-reset-worker.js | 7–9 · ZIP, neun Negativfälle und F-007 |
| E05 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| E06 | dish-data.js · checkDishes, data-reset-plan.js, data-reset-worker.js, archive.js | 4, 6, 8–10 · Schutz und Konflikte |
| E07 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| E08 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |
| E09 | historische Momentaufnahmen · diary-data.js | Bestandsschutz per Code, keine neue Kopierfunktion |
| E10 | kitchen-ui.js, image-maintenance.js, image-export.js, storage.js | 3, 6–9 · Bildkette, gemeinsames Bild, Export und Code |

## [PFLICHTENHEFT](../../PFLICHTENHEFT.md)

| ID | Umsetzung / Geltungsbereich | Nachweisbezug |
| --- | --- | --- |
| G2-01 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 01–04, 7/8 · unverändert |
| G2-02 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 01–02, 8 · unverändert |
| G2-03 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 01–03 · unverändert |
| G2-04 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 04 · unverändert |
| G2-05 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 05–06, 8 · kein Lasttest |
| G2-06 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 8 · drei Quellversionen |
| G2-07 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 7, 8 · Manifest |
| G2-08 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 8 · F-007 |
| G2-09 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 5, 8, 10 · Schreibschutz |
| G2-10 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 8 · Erhalt |
| G2-11 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | 9 · Simulation |
| G2-12 | Grundlage gemäß Pflichtenheft · technische Grundlage b001 | b001 03–04, 8 · kein Downgrade |
