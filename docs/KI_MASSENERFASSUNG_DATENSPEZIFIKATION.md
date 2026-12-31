# Technische Datenspezifikation zur externen KI-Massenerfassung 0.3.5.1

## Ergänzung 0.4.6-b001

Der Standardprompt 2.0 bewahrt das tatsächliche Eingabeformat und die vollständige Herkunft. Für DB8 sind die Paare 0.4.6-b001 mit 0.4.6 und 0.4.5-T3-lokal mit 0.4.5 zugelassen. Kein Umschreiben auf die aktuelle Version. [T4-Prüfstand und Regeln](BLS/T4.md).

## Verbindliche Ergänzung für den lokalen T3-Stand

[Standardprompt 2.0](KI_MASSENERFASSUNG_PROMPT.md) verwendet die [verbindliche Formatbeschreibung](BLS/T3.md). Bei abweichenden Angaben im historischen Format-1-Teil gilt dieser Nachtrag. Quelldatei vorab vollständig prüfen. DB1 bis DB7 behalten Format 1 und die Array-Dateien. DB8 behält Format 2, nt2/manifest.json und die zwölf Pakete aus store und rows. Weder Versionen noch Umgebung, Quelladresse oder Build umschreiben. Keine Vermischung von DEV, TEST und PROD. Ohne eindeutige Herkunft keine KI-Erweiterung.

Nur freigegebene persönliche Produkte und zugehörige Ergänzungen einarbeiten. Bestehende Versionen behalten, Nährwertänderungen über neue Version und korrekten Zähler führen. Alte Bildinhalte und Referenzen, alle übrigen Daten sowie blsOrigin einschließlich Reihenfolge der Quellfelder erhalten. Keine amtlichen Daten ergänzen oder raten. Betroffene Zähler, Anzahlen und Bildzuordnungen anpassen, in Format 2 SHA-256 nur betroffener Tabellen über die exakten entpackten Bytes neu bilden. Bei jedem Format erneut öffnen, Referenzen, Integrität und Umfang mit Eingabe vergleichen. Nur nach Freigabe und Sicherheitskopie einspielen. Der individuelle Prompt wird nicht automatisch ersetzt.

## Historische Format-1-Referenz

Historischer Referenzstand der ursprünglichen Quellcodeanalyse ist `mabsam51/nutritrack`, `main` auf `c0fa19da091ad90f0304e04ca8f6987be1c05a96`, Anwendung `0.3.4.20-b001`. Der geprüfte Dateibaum hat die Git-Tree-ID `832247c19f8f06d80e307644e6215a9992850bbb`. Diese Fassung übernimmt den technischen Bericht zur Quellcodeanalyse in die Projektdokumentation. Die aktuelle Arbeitsanweisung steht im [universellen KI-Prompt 1.3](KI_MASSENERFASSUNG_PROMPT.md).

## Zusammenfassung

Ein erweitertes ZIP ist ein vollständiger Ersatzbestand. Es enthält die zwölf exportierten Stores, bisherige Datensätze, Historien und Originalbilder sowie freigegebene Ergänzungen. Der Restore leert die gesicherten Stores und befüllt sie neu. Ein Archiv mit nur neuen Produkten würde den bisherigen Bestand ersetzen.

`product_state` ist Freitext oder `null`. Der native KI-Import speichert den Zustand in `nutrients.extraction.product_state` und ergänzt leere Notizen. Mengen je Portion sind von der Nährwertbasis getrennt. Das gemeinsame Zielfeld für die bestätigte Marke oder den Hersteller ist `foods.brand`.

## Datenbank und Object Stores

Die Implementierung in `js/database.js` öffnet `NutriTrackDB` mit IndexedDB-Version **3**, 13 Object Stores und dem Inline-Schlüsselpfad `id` je Store. Es gibt keine automatische Schlüsselvergabe und keine angelegten Sekundärindizes. Der Export enthält für jeden der folgenden zwölf Stores `data/<store>.json` als Array. Auch leere Stores sind mit `[]` und Zähler 0 vorhanden.

| Stores | Behandlung |
| --- | --- |
| `foods`, `nutrients`, `images`, `settings` | Aktive Datenstrukturen gemäß den folgenden Abschnitten. |
| `recipes`, `recipeVersions`, `preparations`, `mealTemplates`, `diary`, `importQueue` | Kein verbindliches fachliches Datensatzschema am Referenzstand. Nicht leere Stores wirken bereits auf den konservativen Produktlöschschutz. Vorhandene Datensätze einschließlich unbekannter Felder und Binärdaten erhalten. |
| `targets`, `categories` | Exportierte Arrays ohne aktives fachliches Datensatzschema. Das Freitextfeld `foods.category` referenziert `categories` nicht. |
| `backups` | Dreizehnter, interner Store. Aus Export, `counts` und Wiederherstellung ausgeschlossen. |

Der Restore verlangt in allen exportierten Stores Objekte mit nicht leeren String-IDs, eindeutig innerhalb des jeweiligen Stores. Die App erzeugt UUIDs bei Produkten, Nährwertversionen und Bildern. Der Validator verlangt keine UUID-Form. [js/database.js, Z. 1–4](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/database.js#L1-L4) · [js/foods.js, Z. 14–29](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L14-L29) · [js/backup.js, Z. 15–20](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/backup.js#L15-L20)

## A. Lebensmittel in `foods`

| Feld | Typ und Verarbeitung |
| --- | --- |
| `id` | Restore-Pflicht. Eindeutiger nicht leerer String. |
| `code` | Restore-Pflicht. Eindeutiger String gemäß `^LM\d+$`. Die App verwendet mindestens sechs Stellen, etwa `LM000018`. |
| `name` | Restore-Pflicht. String. Der Editor verlangt nach Trimmen mindestens ein Zeichen. |
| `nutrientId` | Restore-Pflicht. Aktuelle Nährwertversion desselben Produkts. |
| `brand`, `variant`, `category`, `pack`, `notes` | Getrimmte Strings in der App, leer als `""`. `brand` ist das gemeinsame Feld für Marke oder Hersteller. `pack` enthält die Packungsgröße als Text. |
| `favorite`, `archived` | Booleans. Ein neues Produkt ist kein Favorit. Ein fehlendes oder falsches `archived` gilt als aktiv. |
| `portionWeightG` | Positive Zahl in Gramm oder `null`. Unabhängig von der Nährwertbasis. |
| `units` | Array, ohne Einheiten `[]`. Eintrag `{name, grams, ml}` mit nicht leerem Namen, positiver Menge in mindestens einer Einheit und `null` für die unbekannte Seite. Namen nach Trimmen und ohne Beachtung der Groß-/Kleinschreibung eindeutig. Kein Feld `portionVolumeMl`. Optionale Herkunft je Menge in `gramsSource` und `mlSource`: `manufacturer`, `ai_estimate`, `manual` oder bei unbekannter Herkunft fehlend beziehungsweise `null`. Kein Dichtefeld. |
| `basis`, `additional` | Die App kopiert die Basis und das Array der zusätzlichen Nährstoffe aus der aktuellen Nährwertversion. Der Editor liest diese Informationen aus `nutrients`. |
| `productImageId`, `nutritionImageId` | Optional, fehlend oder `null` ohne Zuordnung. Gesetzte Referenzen müssen beim Restore zu einem Bild desselben Produkts mit Typ `PROD` beziehungsweise `NW` führen. |
| `createdAt`, `updatedAt` | ISO-Zeitstrings. Bei Neuanlage gleich. Der Editor erhält `createdAt` und verwendet `updatedAt` beim Speichern zur Konfliktprüfung. |

Bestehende zusätzliche Eigenschaften bleiben bei regulärer App-Bearbeitung durch Kopieren des alten Produkts erhalten. Extern den gesamten bestehenden Datensatz bewahren. Es gibt kein separates Speicherfeld für `manufacturer` oder `product_state` in `foods`. [js/foods.js, Z. 5–12, 53–64 und 108–120](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L5-L120)

## B. Nährwertversionen in `nutrients`

| Feld | Typ und Verarbeitung |
| --- | --- |
| `id`, `foodId` | Restore-Pflicht. Eindeutige Versions-ID und Referenz auf ein vorhandenes Lebensmittel. |
| `version` | Positive Ganzzahl nach App-Konvention. Erste Version 1, weitere Versionen liegen oberhalb des höchsten gespeicherten oder durch den Produktzähler belegten Werts. |
| `basis` | Restore-Pflicht mit `type` gleich `100g`, `100ml` oder `portion`. Die App speichert zusätzlich `grams` als Grammgewicht einer gewogenen Portionsbasis, sonst `null`. Bei der Neuanlage ist `100g` vorausgewählt. |
| `values` | Restore-Pflicht. Objekt, dessen vorhandene Werte endliche nichtnegative Zahlen oder `null` sind. Der Restore prüft keine feste Schlüsselliste. |
| `additional` | Array von `{name, value, unit}`. Name und Einheit sind nicht leere Strings, Wert eine nichtnegative Zahl oder `null`. Ohne Zusatznährstoffe `[]`. |
| `source` | Die App erzeugt `MANUAL` oder `AI_LABEL_EXTRACTION`. Der Restore erzwingt diese Aufzählung nicht. |
| `extraction` | Optional. Bei rein manuellen Nährwertversionen weggelassen. Struktur siehe unten. |
| `createdAt` | ISO-Zeitstring der Version nach App-Konvention. |

Die zwölf Standardfelder sind `energy_kcal`, `energy_kj`, `fat_g`, `saturated_fat_g`, `monounsaturated_fat_g`, `polyunsaturated_fat_g`, `carbohydrates_g`, `sugar_g`, `polyols_g`, `fiber_g`, `protein_g`, `salt_g`. In neu erzeugten Datensätzen alle zwölf angeben. Unbekannte, abgewählte und nicht deklarierte Werte sind `null`. Nullwerte in Zahlenform entsprechen einer belegten oder bestätigten Angabe.

Bei KI-Übernahme enthält `extraction` die Felder `source: "AI_LABEL_EXTRACTION"`, `basis: {type, grams}`, `imported` und `product_state`. `imported` ist eine Zuordnung von Standardnährstoffschlüsseln zu übernommenen Zahlen, deren Endwert noch dem ausgewählten KI-Wert entspricht. Im selben Vorgang korrigierte oder abgewählte Werte und unverändert übergangene Bestandswerte stehen dort nicht. Zusatznährstoffe bleiben unter `additional`, für sie gibt es keine Einzelherkunft. Die App entfernt `warnings` und `qualified_values` aus gespeicherter `extraction`.

Eine spätere rein manuelle Änderung von Werten, Basis oder Zusatznährstoffen erzeugt eine neue Version mit `source: "MANUAL"` ohne `extraction`. Die alte KI-Version bleibt in der Historie. Änderungen der Produktmetadaten allein erzeugen keine neue Nährwertversion. [js/foods.js, Z. 9–12, 67–74 und 120](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L9-L120) · [js/restore.js, Z. 19–25](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/restore.js#L19-L25)

### Portionen, Bezugszustand und Marke

| Beispiel | Technische Ablage |
| --- | --- |
| 250 g Brokkoli, Nährwerte je 100 g | `portionWeightG: 250`, `basis: {"type":"100g","grams":null}`. Die App akzeptiert `units: []`. Der externe Prompt ergänzt als eigene Konvention die passende Einheit `{"name":"Portion","grams":250,"ml":null}`. |
| 250 ml Vollmilch, Nährwerte je 100 ml | `portionWeightG: null`, `basis: {"type":"100ml","grams":null}`, Einheit `{"name":"Portion","grams":null,"ml":250}`. |
| 62,5 g ungekochter Reis je Portion | `portionWeightG: 62.5`. Bei 100-g-Deklaration bleibt die Basis `100g` mit `grams:null`. Bei ausschließlich je dieser Portion deklarierten Werten Basis `portion` mit `grams:62.5`. |
| Eine Bratwurst wiegt 90 g | Einheit `{"name":"Stück","grams":90,"ml":null}`. `portionWeightG: 90` nur bei bestätigter Portion von einem Stück. |
| 100 g abgetropfte Bohnen je Portion | `portionWeightG: 100`. Bei Tabelle je 100 g abgetropft bleibt Basis `100g` mit `grams:null`. |
| Nährwerte ausschließlich je Portion | Basis `portion` und bekanntes Gewicht in `basis.grams` und `portionWeightG`. Bei unbekanntem Grammgewicht akzeptieren manueller Editor und Restore `grams:null`. Der native KI-Einzelimport verlangt dagegen für `portion` ein positives Grammgewicht und `basis.milliliters:null`. |

Eine Volumenportion ist als Maßeinheit abbildbar. Ohne belegte Umrechnung entsteht weder ein Grammgewicht noch eine Bezugsmenge je 100 ml. Der gespeicherte Basisdatensatz hat kein `milliliters`.

`product_state` akzeptiert beim KI-Eingabeparser beliebigen String, `null` oder ein fehlendes Feld. `ungekocht`, `gekocht`, `unzubereitet`, `zubereitet`, `abgetropft` und `verdünnt` sind Beispiele und keine Enum. Unbekannte Zustände bleiben `null`. Bei KI-Daten steht der Zustand in `nutrients.extraction.product_state`. Die App befüllt zusätzlich leere `foods.notes` mit `Bezugszustand: …`. Die externe Fassung ergänzt Notizen nur mit Zustimmung. Bei rein manuellen Datensätzen sind Notizen die Textablage. Eine spätere Änderung von Notizen synchronisiert `extraction` nicht.

Der externe Dialog trennt Marke und Hersteller, wählt bevorzugt die Marke vor und bietet Hersteller, eigene Eingabe oder Weglassen an. Nur der bestätigte Wert wird in `foods.brand` gespeichert. Abgewählte Herstellerinformationen gelangen nicht automatisch in `notes`. Der Einzelimport befüllt ein leeres Feld derzeit mit `v.manufacturer || v.brand`. Die externe Auswahlregel ist eine fachliche Vorgabe des Prompts. [js/foods.js, Z. 64, 73–74 und 120](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L64-L120)

### Abgrenzung zum nativen KI-Einzelimport

Der aktuelle Einzelprodukt-Prompt 1.4 und sein Parser verwenden ein eigenes Austauschformat. Der frühere universelle Massenerfassungsprompt hatte die Version 1.3. `parseAI` akzeptiert Text bis 250.000 Zeichen mit optionalem umschließendem Markdown-Codeblock. Das Objekt verlangt genau `schema_version:1`, `type:"food_product"`, `source:"AI_LABEL_EXTRACTION"`, die Identitätstexte `name`, `brand`, `manufacturer`, `variant` als String oder `null`, sowie `package`, `basis`, `nutrients`, `additional_nutrients`, `qualified_values`, `warnings` und optional `units`. Schema-Version 1 bleibt erhalten. Ältere JSON-Ausgaben dürfen `units` weglassen. Pro vorgeschlagener Einheit verlangt der Import `name`, `grams`, `ml`, `gramsSource`, `mlSource`. Mindestens eine Menge ist positiv und endlich. Quellen für bekannte KI-Mengen sind `manufacturer` oder `ai_estimate`. Für eine unbekannte Menge stehen Wert und Quelle auf `null`. Namen sind normalisiert eindeutig. Die KI-Übernahme schützt vorhandene Mengen pro Dimension. Manuell geänderte Mengen erhalten `manual`. Bestehende Datensätze ohne Herkunft behalten ihre bisherigen Felder. Bei einer reinen Ergänzung von Maßeinheiten im Massenbackup bleibt `nutrientId` unverändert und es entsteht keine Nährwertversion.

- `package`: `weight_g`, `volume_ml`, `quantity`, `unit_weight_g`, `servings_per_package`, `serving_weight_g` als nichtnegative endliche Zahlen oder `null`. Die letzten drei Schlüssel dürfen fehlen. `quantity` beschreibt physische Stücke.
- `basis`: `type`, `grams`, `milliliters`, `serving_description`, `product_state`. `type` darf beim Parsen auch `null` sein, bei der Übernahme nicht. Gramm und Milliliter sind nichtnegative Zahlen oder `null`. Beschreibungen sind String oder `null`, `product_state` darf fehlen.
- `nutrients`: genau die zwölf Standardfelder. `additional_nutrients`: `{name,value,unit}`. `qualified_values`: `{nutrient,declaration}` mit nicht leeren Strings. `warnings`: String-Array. Unbekannte Schlüssel werden in den geprüften Objekten abgewiesen.
- Bei Übernahme können Nutzer Werte auswählen. Warnungen betreffen unter anderem Teilwerte über dem Summenwert, Grammwerte über 100 bei Bezugsbasis `100g` und `abs(energy_kj - energy_kcal * 4.184) > max(10, energy_kj * 0.08)`. Die Übernahme bestätigt Änderungen und korrigiert Deklarationen nicht automatisch.

[js/ai-label.js, Z. 1–10 und 30](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/ai-label.js#L1-L30) · [js/foods.js, Z. 67–74 und 120](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L67-L120)

## C. Bilder in `images`

| Feld | Typ und Verarbeitung |
| --- | --- |
| `id`, `foodId`, `type` | Restore-Pflicht. Nicht leere eindeutige String-ID, vorhandenes Lebensmittel und Typ `PROD` oder `NW`. |
| `blob` | Restore-Pflicht. Im ZIP Objekt mit exakt einem Schlüssel `$nutritrackBlob` und dessen ZIP-Pfad. Dekodiert ein nicht leerer Blob. |
| `originalName`, `mime`, `size` | Originaldateiname als String (Ersatz im Auswahldialog `Bild`), MIME-String und Byteanzahl. `binary[].mime` bestimmt den Blob-MIME-Typ und `binary[].size` wird gegen die tatsächliche Dateigröße geprüft. Der Restore erzwingt keinen Abgleich mit den gleichnamigen Record-Metadaten. |
| `filename`, `createdAt`, `version` | App-Dateiname, ISO-Zeit und positive Ganzzahl je Produkt und Typ. Bestehende Namen werden erhalten. Fehlende oder ungültige Altversionen werden für die App-Ansicht normalisiert. |
| `previousImageId` | Optional oder `null`. Gesetzter Vorgänger muss beim Restore zum gleichen Produkt und Typ gehören. Bei einem neuen Bild verknüpft die App das bisher aktuelle Bild. |

`ocr` ist historisch und wird für neue Bilder nicht erzeugt. Die App-Steuerung zur Speicherbereinigung und bestimmte Speichervorgänge entfernen ältere OCR-Arbeitsdaten. Eine externe Erweiterung erhält bestehende Bilddatensätze, Metadaten, Binärpfade, historische Verknüpfungen und tatsächlich gespeicherte Bildbytes unverändert. Bei einer ausdrücklich genehmigten neuen Bildversion kommt ein Datensatz mit neuer Bild-ID hinzu. Sein `previousImageId` verweist auf das bisher aktive Bild desselben Lebensmittels und Typs oder ist ohne Vorgänger `null`. Nur die passende aktive Referenz am Lebensmittel (`productImageId` für PROD, `nutritionImageId` für NW) wird auf die neue ID gesetzt. Der zugehörige `imageVersion:<foodId>:<Typ>`-Zähler wird auf die neu vergebene Version gesetzt. Vorhandene Bilddatensätze werden weder überschrieben noch gelöscht.

Der interne Name ist `CODE_MARKE_PRODUKT_TYP_JJJJMMTT_VNNN.ext`. `ä/ö/ü` werden durch AE/OE/UE und `ß` durch SS ersetzt. Nach NFD-Normalisierung entfernt die App kombinierende Akzente, wandelt in Großbuchstaben um, ersetzt Folgen außerhalb A–Z und 0–9 durch Bindestriche, entfernt Randbindestriche und kürzt auf 70 Zeichen. Fallbacks sind `OHNE-HERSTELLER` und `PRODUKT`. Datum aus `createdAt` in Ortszeit, bei ungültigem Datum `UNDATIERT`. Die Version hat mindestens drei Stellen.

Für MIME unter `image/` gelten `jpeg → jpg`, `png → png`, `heic → heic`, `heif → heif`, `webp → webp`, `gif → gif`, `avif → avif`, `tiff → tif`, `bmp → bmp` und `svg+xml → svg`. Danach kommt eine alphanumerische Originalendung mit ein bis acht Zeichen, sonst `bin`. Die Endung garantiert keine geräteübergreifende Dekodierbarkeit.

Der Export nummeriert die Binärdateien archivweit mit mindestens sechs Stellen. Ordner sind `images/products/`, `images/nutrition/`, `images/imports/` und `images/other/`. Als Namenssuffix dient `filename`, ersatzweise `originalName`, die ID oder `file`. Das Suffix wird auf `[A-Za-z0-9._-]` bereinigt, führende Punkte werden ersetzt. Bestehende Pfade beibehalten, neue Pfade eindeutig vergeben. Der Restore verlangt keine lückenlose Nummerierung. `binary` beschreibt für ein Bild die Position `store:"images"` und `field:["blob"]`.

Seit 0.3.5.4 kann bei der Neuerfassung eine geprüfte kleinere Fassung gespeichert werden. Im Backup bleiben die tatsächlich gespeicherten Bildbytes byte-identisch. Die App verwendet für Bilddateien ZIP-`STORE` und rekonstruiert Blobs aus den Binärdaten. Die Bildauswahl prüft Dekodierbarkeit und erlaubt 1 Byte bis 30 MiB. Diese UI-Grenze ist keine Einzelbildgrenze des ZIP-Restores. [js/images.js, Z. 35–46 und 65–132](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/images.js#L35-L132) · [js/foods.js, Z. 9–11](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L9-L11) · [js/backup.js, Z. 15–21](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/backup.js#L15-L21)

### Technische Bildmetadaten ab 0.3.5.4

- `originalSha256` ist der optionale SHA-256 der tatsächlichen Eingabebytes als 64-stelliger kleingeschriebener Hexstring. Bei unveränderter Übernahme ist er zugleich der Hash der gespeicherten Fassung. Bei einer optimierten Fassung ist er im Allgemeinen verschieden vom Hash der gespeicherten Bytes. Der externe Ablauf berechnet ihn vor dem Kodieren. Er darf einen vorhandenen Hash nicht umdeuten oder durch einen Hash der Ausgabe ersetzen.
- `optimization` ist nur bei übernommener Neukodierung vorhanden. Es enthält `format: "image/jpeg"`, `maxEdge` in Pixeln, `quality` in ganzzahligen Prozent, `originalWidth` und `originalHeight` in darstellungsrichtigen Pixeln sowie `originalSize` in Byte. Der tatsächliche Ausgabe-MIME-Typ, die Dateiendung, die Blob-Größe sowie der Binärpfad und Manifest-Eintrag müssen zur gespeicherten Fassung passen.
- Bei alten Bildern ohne zuverlässigen Original-Hash kann der Digest der vorhandenen Bytes nur diese Fassung identifizieren. Sollte eine spätere genehmigte Bestandsoptimierung ihn als Herkunftswert erfassen, bezeichnet er deren unmittelbar vorher gespeicherte Eingabe. Eine Gleichheit mit der ursprünglichen Kameradatei ist ohne zusätzliche Nachweise offen. Vorhandene gültige Original-Hashes müssen erhalten bleiben.
- Im externen Ablauf Original-Hash und Digest der gespeicherten Fassung getrennt auswerten. Bildtypen und Lebensmittelzuordnungen einschließlich Historien berücksichtigen. Keine automatische produktübergreifende Zusammenführung. Vorhandene Bilddatensätze und Binärdaten bleiben unverändert.

## D. Einstellungen und Zähler

`settings` speichert `{id, value}`. `foodCounter` ist eine sichere Ganzzahl mindestens in Höhe des größten positiven numerischen LM-Suffixes. Extern beim Maximum aus bestehendem Zähler und größtem Suffix einschließlich archivierter Lebensmittel beginnen. Den Zähler einmal je genehmigter Neuanlage erhöhen und niemals absenken.

`imageVersion:<foodId>:PROD` und `imageVersion:<foodId>:NW` speichern die höchste vergebene Bildversion. Neue Version ist eins plus das Maximum aus Zähler und vorhandenen Versionen für Produkt und Typ. Nach Löschung eines Bildes kann der Zähler höher als die sichtbare Historie sein. Der Restore prüft diese Zähler nicht gesondert.

`theme` ist `light` oder `dark`, mit hellem Standard für fehlende bzw. andere Werte. `lastBackupExport` ist ein ISO-Zeitstring des letzten manuellen App-Exports, sofern vorhanden. Beide und unbekannte Einstellungen erhalten. [js/database.js, Z. 1–4](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/database.js#L1-L4) · [js/foods.js, Z. 11–35](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/foods.js#L11-L35) · [js/backup.js, Z. 22–24](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/backup.js#L22-L24) · [js/app.js, Z. 13–23](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/app.js#L13-L23)

Die Optimierungseinstellung liegt als `{id:"imageOptimization",value:{enabled,PROD:{maxEdge,quality},NW:{maxEdge,quality}}}` im Settings-Array. Felder werden unabhängig normalisiert. `enabled` akzeptiert ausschließlich Boolean und fällt auf `true` zurück. Kanten und Qualität akzeptieren nur Zahlen aus den erlaubten Profilen. Für PROD sind 640, 800, 1.000, 1.200, 1.600 und 2.000 px sowie 50–100 % in Schritten von fünf zulässig. Für NW sind 1.200, 1.600, 2.000, 2.400, 3.000 und 4.000 px sowie 70–100 % in Schritten von fünf zulässig. Standards sind 1.000 px/75 % und 2.000 px/90 %. Prompt 1.3 übernimmt gültige Einstellungen für freigegebene neue Bilder. Unterschiedliche Encoder können unterschiedliche Ausgabebytes erzeugen.

## E. Backup-Manifest und Dateiname

| Feld | Typ und Prüfung |
| --- | --- |
| `deletedFood:` | Ab DB7 Herkunftsnachweise in settings samt historischen Zutatenwerten und Bildketten unverändert lassen. Keine Produktneuanlage daraus. |
| `MAHL` | Mahlzeitenfoto ab DB6 in `images/other/`. Nur gemeinsam mit dem unverändert bewahrten `photoId` im Schätz-Snapshot gültig. `ownerId` ist die Kennung des Tagebucheintrags. Kein Produktbild. |
| `format`, `formatVersion`, `databaseVersion` | Restore-Pflicht: exakt `"NutriTrackBackup"`, Formatversion 1 und unterstützte Quell-Datenbankversion 1, 2, 3, 4, 5, 6 oder 7. Exporte ab 0.4.4-b012 verwenden 7, b011 verwendet 6, b006 bis b010 verwenden 5, aus 0.4.3-b009 verwenden 4, aus 0.4.3-b001 bis b008 die Version 3. Die lokale Generation samt technischen Revisionsmarken bleibt ausgeschlossen. Bei KI-Verarbeitung bleibt die Quell-Datenbankversion aus dem Eingabemanifest erhalten. |
| `counts` | Restore-Pflicht. Objekt mit genau den zwölf exportierten Store-Namen und den tatsächlichen Arraylängen. |
| `binary` | Restore-Pflicht. Array, bei fehlenden Binärdateien leer. Eintrag mit eindeutigem `path`, exportiertem `store`, nicht leerer `recordId`, `field` als Pfadarray aus Objektschlüsseln und ggf. Arrayindizes, `size` als nichtnegative sichere Ganzzahl und `mime` als String. |
| `appVersion`, `buildId` | App-Exportwerte am Referenzstand `0.3.4.20` und `0.3.4.20-b001`. Beide Felder bleiben optional. Bei explizit bekannten Quellbuilds werden widersprüchliche Angaben zur App- oder Datenbankversion abgelehnt. Die tatsächliche Quellversion ist unabhängig von der Zielinstallation. Externe Erweiterung erhält die Angaben des Ausgangsbackups. |
| `sourceEnvironment`, `sourceAddress` | App gibt PROD, TEST, DEV oder UNKNOWN aus. Kanonische Quelladresse nur bei belegter bekannter Herkunft, abschließender Schrägstrich, keine URL-Parameter oder Fragmente. |
| `createdAt` | ISO-Zeitstempel in UTC beim Erstellen. Für die Anzeige verwendet und keine Zulassungsbedingung. |
| `originalBinaryBytes` | Summe der Bytegrößen aller Binäreinträge. Neu berechnen. Restore prüft Einzelgrößen, nicht diese Summe. |
| `excludedStores` | App-Export `["backups"]`. Die tatsächliche Ausschlussliste bestimmt der Code. |

Kanonische Quelladressen sind `https://mabsam51.github.io/nutritrack/`, `https://nutritrack-testing.github.io/nutritrack/`, `http://localhost:3000/`, `http://127.0.0.1:3000/` und `http://[::1]:3000/`. Bei bestätigter unbekannter Herkunft `UNKNOWN` und keine Adresse. Die Zielumgebung belegt keine Herkunft. Bei unklarer oder widersprüchlicher Herkunft verlangt der externe Prompt Rückfrage.

Die App nutzt `NutriTrack_<UMGEBUNG>_<JJJJMMTT>_<HHMMSS>.zip` mit lokaler Zeit und `_02`, `_03` usw. bei in derselben App-Instanz erkannten Kollisionen. Ein abweichender Dateiname allein blockiert die Wiederherstellung nicht. [js/build.js, Z. 1–25](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/build.js#L1-L25) · [js/backup.js, Z. 7–21](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/backup.js#L7-L21) · [js/restore.js, Z. 13–43](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/restore.js#L13-L43)

## Restore-Validierungsregeln

1. Das ZIP ist nicht leer und höchstens **512 MiB** groß. Die Summe entpackter Dateigrößen ist ebenfalls höchstens **512 MiB**. Jede von JSZip gemeldete Einzelgröße ist eine nichtnegative sichere Ganzzahl. Der zweite Lesevorgang prüft CRC32. 512 MiB sind 536.870.912 Bytes.
2. ZIP-Pfade, die JSZip als unsicher normalisiert und deren Originalname abweicht, werden abgewiesen. Manifest und zwölf Store-Dateien müssen exakt am erwarteten Ort liegen. Die Anzahl der Nicht-Verzeichniseinträge ist `1 + 12 + binary.length`. Begleitdateien oder eine zusätzliche Verpackungsebene gehören nicht hinein.
3. Format, Schema, Zähler, Arraylängen und eindeutige String-IDs müssen wie beschrieben passen.
4. Jeder Binärpfad muss eindeutig sein und `^images/(products|nutrition|imports|other)/[a-zA-Z0-9._-]+$` erfüllen. Das Referenzobjekt hat exakt den Schlüssel `$nutritrackBlob`. Store, ID und Feldpfad müssen stimmen. Die Datei muss vorhanden sein und exakt die deklarierte Länge haben. Jede Binärdatei einmal referenzieren. Unbenutzte Binärverweise werden abgewiesen. MIME-Signatur und Bilddekodierung werden nicht geprüft.
5. Produkte haben eindeutige Codes und eine gültige aktuelle Nährwertversion desselben Produkts. Nährwert- und Bilddatensätze verweisen auf vorhandene Produkte. Aktuelle Bildreferenzen und Bildvorgänger gehören zum selben Produkt und passenden Typ. Der Bild-Blob ist nicht leer. Lückenlose Bildversionen und Zyklenfreiheit werden nicht eigens geprüft.
6. Basis und Werte einer Nährwertversion entsprechen den oben beschriebenen Validatorregeln. Bei positivem höchstem Codesuffix ist `foodCounter` eine sichere Ganzzahl in ausreichender Höhe.
7. Nur exakt kanonische, übereinstimmende Adresse und Umgebung ergeben eine bekannte Quelle. Widersprüche mit dem Dateinamenspräfix oder zwischen Manifestangaben führen zu einer Warnung und Einstufung als UNKNOWN. Abweichende bzw. unbekannte Herkunft und fehlende Zeit-, Build- oder App-Versionsangaben sind keine Strukturfehler. Herkunft ist deklarativ.
8. Der bestehende Wiederherstellungsdialog verlangt die Bestätigung der externen Ablage des Sicherheitsbackups und eine abschließende Bestätigung. Eine Schreibtransaktion leert und befüllt die zwölf exportierten Stores. `backups` bleibt unberührt.

[js/restore.js, Z. 1–76](https://github.com/mabsam51/nutritrack/blob/c0fa19da091ad90f0304e04ca8f6987be1c05a96/js/restore.js#L1-L76)

## Synthetische JSON-Referenzbeispiele

Die obersten Schlüssel bezeichnen separate Dateien im ZIP. Beim Packen entsteht keine zusätzliche JSON-Hülle. IDs, Nährwerte, Marke, Zeitstempel und Bytegrößen sind synthetisch. Die drei Binärdateien sind nicht eingebettet. Für ein reales Archiv müssen Pfade, MIME-Typen und Bytegrößen den tatsächlich gelieferten Originaldateien entsprechen. Beim Erweitern eines Bestands freie Codes und Binärnummern vergeben, bestehende Arrays erweitern und Manifestzahlen für den vollständigen Bestand berechnen.

```json
{
  "data/foods.json": [
    {
      "id": "food-brokkoli-demo",
      "code": "LM000001",
      "name": "Brokkoli",
      "brand": "",
      "variant": "",
      "category": "Gemüse",
      "pack": "",
      "notes": "Bezugszustand: unzubereitet",
      "favorite": false,
      "portionWeightG": 250,
      "basis": {
        "type": "100g",
        "grams": null
      },
      "additional": [],
      "units": [],
      "nutrientId": "nutrient-brokkoli-demo-v1",
      "productImageId": null,
      "nutritionImageId": "image-brokkoli-nw-demo",
      "createdAt": "2026-12-09T12:00:00.000Z",
      "updatedAt": "2026-12-09T12:00:00.000Z"
    },
    {
      "id": "food-vollmilch-demo",
      "code": "LM000002",
      "name": "Vollmilch",
      "brand": "Demo-Marke",
      "variant": "",
      "category": "Milchprodukte",
      "pack": "1 l",
      "notes": "",
      "favorite": false,
      "portionWeightG": null,
      "basis": {
        "type": "100ml",
        "grams": null
      },
      "additional": [
        {
          "name": "Calcium",
          "value": 120,
          "unit": "mg"
        }
      ],
      "units": [
        {
          "name": "Portion",
          "grams": null,
          "ml": 250
        }
      ],
      "nutrientId": "nutrient-vollmilch-demo-v1",
      "productImageId": "image-vollmilch-prod-demo",
      "nutritionImageId": "image-vollmilch-nw-demo",
      "createdAt": "2026-12-09T12:00:00.000Z",
      "updatedAt": "2026-12-09T12:00:00.000Z"
    }
  ],
  "data/nutrients.json": [
    {
      "id": "nutrient-brokkoli-demo-v1",
      "foodId": "food-brokkoli-demo",
      "version": 1,
      "basis": {
        "type": "100g",
        "grams": null
      },
      "values": {
        "energy_kcal": 34,
        "energy_kj": 142,
        "fat_g": 0.4,
        "saturated_fat_g": 0.1,
        "monounsaturated_fat_g": null,
        "polyunsaturated_fat_g": null,
        "carbohydrates_g": 3,
        "sugar_g": 1.7,
        "polyols_g": null,
        "fiber_g": null,
        "protein_g": 2.8,
        "salt_g": 0.08
      },
      "additional": [],
      "source": "AI_LABEL_EXTRACTION",
      "extraction": {
        "source": "AI_LABEL_EXTRACTION",
        "basis": {
          "type": "100g",
          "grams": null
        },
        "imported": {
          "energy_kcal": 34,
          "energy_kj": 142,
          "fat_g": 0.4,
          "saturated_fat_g": 0.1,
          "carbohydrates_g": 3,
          "sugar_g": 1.7,
          "protein_g": 2.8,
          "salt_g": 0.08
        },
        "product_state": "unzubereitet"
      },
      "createdAt": "2026-12-09T12:00:00.000Z"
    },
    {
      "id": "nutrient-vollmilch-demo-v1",
      "foodId": "food-vollmilch-demo",
      "version": 1,
      "basis": {
        "type": "100ml",
        "grams": null
      },
      "values": {
        "energy_kcal": 64,
        "energy_kj": 268,
        "fat_g": 3.6,
        "saturated_fat_g": 2.3,
        "monounsaturated_fat_g": null,
        "polyunsaturated_fat_g": null,
        "carbohydrates_g": 4.8,
        "sugar_g": 4.8,
        "polyols_g": null,
        "fiber_g": null,
        "protein_g": 3.3,
        "salt_g": 0.1
      },
      "additional": [
        {
          "name": "Calcium",
          "value": 120,
          "unit": "mg"
        }
      ],
      "source": "AI_LABEL_EXTRACTION",
      "extraction": {
        "source": "AI_LABEL_EXTRACTION",
        "basis": {
          "type": "100ml",
          "grams": null
        },
        "imported": {
          "energy_kcal": 64,
          "energy_kj": 268,
          "fat_g": 3.6,
          "saturated_fat_g": 2.3,
          "carbohydrates_g": 4.8,
          "sugar_g": 4.8,
          "protein_g": 3.3,
          "salt_g": 0.1
        },
        "product_state": null
      },
      "createdAt": "2026-12-09T12:00:00.000Z"
    }
  ],
  "data/images.json": [
    {
      "id": "image-brokkoli-nw-demo",
      "foodId": "food-brokkoli-demo",
      "type": "NW",
      "blob": {
        "$nutritrackBlob": "images/nutrition/000001_LM000001_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.png"
      },
      "originalName": "brokkoli-naehrwerte.png",
      "mime": "image/png",
      "size": 12000,
      "filename": "LM000001_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.png",
      "version": 1,
      "previousImageId": null,
      "createdAt": "2026-12-09T12:00:00.000Z"
    },
    {
      "id": "image-vollmilch-nw-demo",
      "foodId": "food-vollmilch-demo",
      "type": "NW",
      "blob": {
        "$nutritrackBlob": "images/nutrition/000002_LM000002_DEMO-MARKE_VOLLMILCH_NW_20261209_V001.png"
      },
      "originalName": "vollmilch-naehrwerte.png",
      "mime": "image/png",
      "size": 14000,
      "filename": "LM000002_DEMO-MARKE_VOLLMILCH_NW_20261209_V001.png",
      "version": 1,
      "previousImageId": null,
      "createdAt": "2026-12-09T12:00:00.000Z"
    },
    {
      "id": "image-vollmilch-prod-demo",
      "foodId": "food-vollmilch-demo",
      "type": "PROD",
      "blob": {
        "$nutritrackBlob": "images/products/000003_LM000002_DEMO-MARKE_VOLLMILCH_PROD_20261209_V001.png"
      },
      "originalName": "vollmilch-packung.png",
      "mime": "image/png",
      "size": 20000,
      "filename": "LM000002_DEMO-MARKE_VOLLMILCH_PROD_20261209_V001.png",
      "version": 1,
      "previousImageId": null,
      "createdAt": "2026-12-09T12:00:00.000Z"
    }
  ],
  "data/settings.json": [
    {
      "id": "foodCounter",
      "value": 2
    },
    {
      "id": "imageVersion:food-brokkoli-demo:NW",
      "value": 1
    },
    {
      "id": "imageVersion:food-vollmilch-demo:NW",
      "value": 1
    },
    {
      "id": "imageVersion:food-vollmilch-demo:PROD",
      "value": 1
    }
  ],
  "data/categories.json": [],
  "data/diary.json": [],
  "data/importQueue.json": [],
  "data/mealTemplates.json": [],
  "data/preparations.json": [],
  "data/recipeVersions.json": [],
  "data/recipes.json": [],
  "data/targets.json": [],
  "manifest.json": {
    "format": "NutriTrackBackup",
    "formatVersion": 1,
    "appVersion": "0.3.4.20",
    "buildId": "0.3.4.20-b001",
    "sourceEnvironment": "UNKNOWN",
    "databaseVersion": 1,
    "createdAt": "2026-12-09T12:05:00.000Z",
    "counts": {
      "categories": 0,
      "diary": 0,
      "foods": 2,
      "images": 3,
      "importQueue": 0,
      "mealTemplates": 0,
      "nutrients": 2,
      "preparations": 0,
      "recipeVersions": 0,
      "recipes": 0,
      "settings": 4,
      "targets": 0
    },
    "binary": [
      {
        "path": "images/nutrition/000001_LM000001_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.png",
        "store": "images",
        "recordId": "image-brokkoli-nw-demo",
        "field": [
          "blob"
        ],
        "size": 12000,
        "mime": "image/png"
      },
      {
        "path": "images/nutrition/000002_LM000002_DEMO-MARKE_VOLLMILCH_NW_20261209_V001.png",
        "store": "images",
        "recordId": "image-vollmilch-nw-demo",
        "field": [
          "blob"
        ],
        "size": 14000,
        "mime": "image/png"
      },
      {
        "path": "images/products/000003_LM000002_DEMO-MARKE_VOLLMILCH_PROD_20261209_V001.png",
        "store": "images",
        "recordId": "image-vollmilch-prod-demo",
        "field": [
          "blob"
        ],
        "size": 20000,
        "mime": "image/png"
      }
    ],
    "originalBinaryBytes": 46000,
    "excludedStores": [
      "backups"
    ]
  }
}
```

## Abweichungen und Grenzen der technischen Analyse

Der Ausgangsbericht verglich die Pilotbefunde und die damals vorliegenden Prompt-Angaben mit dem Code. Deklarierte Portionsgrößen wurden in einem Pilot teilweise ausschließlich als Notiz gespeichert. Dafür gibt es die strukturierten Felder `portionWeightG` und `units`. Für den Produktzustand war keine Werteliste bekannt. Der Code lässt bestätigten Freitext zu und speichert ihn bei KI-Übernahme in `extraction.product_state`. Externe Markenpriorisierung, Bestätigung und ZIP-Prüfungen sind Regeln des universellen Prompts. Speicherstruktur und Bestehensbedingungen des App-Restores sind oben separat ausgewiesen.

Der Restore-Validator garantiert keine fachliche Plausibilität der Etikettwerte, keine Bilddekodierbarkeit und keine Vollständigkeit optionaler, vom Validator nicht geprüfter Felder. Eine ausschließlich je volumetrischer Portion deklarierte Tabelle lässt sich ohne bekanntes Grammgewicht nicht über den nativen Einzelimport als `portion` übernehmen. Der manuelle Editor und der ZIP-Validator akzeptieren dagegen `grams:null`.

Die synthetischen Beispiele sind aus dem Quellcode abgeleitet und wurden nicht als Gerätetest importiert. Die Pilotarchive wurden bei der Quellcodeanalyse nicht untersucht. Die vom Anwender bestätigten Abnahmen und verbleibenden Einschränkungen stehen im [Testplan](../TESTPLAN.md#fachliche-abnahme-der-externen-ki-massenerfassung-0351).

## Ergänzung 0.4.3-b007

Neben den oben beschriebenen Lebensmittelbildern existieren Gefäßfotos (GEF) und Gerichtsfotos (GER) unter `images/other/`. Hier gilt `ownerId` für die ursprüngliche Quelle anstelle von `foodId`. Mehrere Versionen, Vorlagen und Zubereitungen können dieselben IDs verwenden. Bilddaten, Vorläufer und Verweise unverändert erhalten. Eine Küchenaufnahme ist kein KI-Produktbild. Die historischen Schemabeschreibungen für Lebensmittel gelten weiter für PROD/NW.

Unverändert durchreichen sind insbesondere die typisierten Kategorien und Gefäße, Rezepte und Rezeptversionen, offene Entwürfe auch ohne Namen oder vollständige Mengen, Tagesdaten mit historischen Zubereitungen und die Dichte in den Einstellungen. Neue Produktversionen überschreiben keine Momentaufnahmen. Weiterhin eine ZIP mit zwölf Tabellen, Format 1 und korrekter Quellversion. Keine neuen Promptfelder, keine automatische Änderung persönlicher Prompts.
