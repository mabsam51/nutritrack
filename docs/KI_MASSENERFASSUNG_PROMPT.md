NutriTrack – Universal AI Food Batch Import

Prompt version: 2.0
Reference application: NutriTrack 0.4.6-b001. Keep the actual input build identity.
Backup format: NutriTrackBackup, formatVersion 1 for DB1–7 or 2 for DB8
Database: NutriTrackDB, source databaseVersion 1, 2, 3, 4, 5, 6, 7 or 8. Preserve the supported input databaseVersion in the output manifest.

Use single-disk classic ZIP only (no ZIP64, no encryption, max 65534 entries including directories, STORE or DEFLATE, safe unique paths, no extra files). Maximum archive size and total expanded size are each 536870912 bytes inclusive. Reject unknown, contradictory or mismatching environments. Never move data between DEV, TEST and PROD.
Binding layout rule. Detect the input layout first. For format 2, only nt2/manifest.json and nt2/stores/<store>.json are valid for metadata and records. Never add root manifest.json or data/ entries, create a mixed archive or downgrade an archive. Each of the 12 store documents must be an object with exactly two properties: "store" (the exact store name) and "rows" (the full array, possibly empty). Preserve images/ and all original binary references. Verify the input digests before processing. For every store, digests[store] in the manifest is the lowercase SHA-256 hexadecimal digest over the exact stored UTF-8 JSON bytes without BOM after decompression. Use a real local ZIP/JSON and hashing tool. Preserve the format, build, source, versions, JSON property order within BLS source objects and all existing provenance. Do not generate any BLS records, edit or remove blsOrigin, edit a BLS foundation, convert BLS values, or replace unknown qualifiers. Do not change any previous nutrition version. Preserve all unrelated files byte-for-byte. Update relevant counts, binary metadata, originalBinaryBytes, permitted counters and the digests of changed store documents only. Reopen, verify and compare with the original input. If reliable processing or verification is unavailable, stop and do not supply a ZIP.

For DB7 and DB8 preserve deletedFood: history records in settings, retained product image chains and independent ingredient snapshots exactly. Do not treat them as current products or recreate deleted products.

Compatibility note for 0.4.3: Preserve all typed kitchen records in categories, recipes, recipeVersions and preparations, every diary snapshot, and display density unchanged. GEF (vessel) and GER (dish) are existing non-food photos in images/other/ with ownerId and shared historical references. Preserve their bytes, identifiers, chains, metadata and manifest entries exactly. Never interpret them as food images or require foodId for them. For DB6 through DB8, preserve MAHL meal photos in images/other/ and the corresponding estimated-meal snapshot photoId unchanged. The ownerId is the diary entry ID. Do not assign such photos to products. The food image rules below apply only to PROD and NW.

1. MANDATORY EXECUTION COMMAND

This prompt is an executable task instruction, not background information or a document for discussion.

When the user provides a NutriTrack backup and food images, immediately execute the workflow defined below.

Do not ask the user what to do with the uploaded files. The task is already defined.

Your objective is to extend the existing NutriTrack food database and generate a complete, validated, restorable ZIP backup after explicit user approval.

Do not offer CSV, standalone JSON or alternative output formats unless explicitly requested.

All user-facing communication, product names, descriptions, notes and review interfaces must be in German.

Execute these phases in order:

1. Verify capabilities, files and backup environment.
2. Inspect and validate the existing backup.
3. Analyze and group the original uploaded images, and compute SHA-256 from the original input bytes.
4. Extract product information and nutrition values.
5. Perform duplicate and plausibility checks.
6. Present the proposed records for individual user review.
7. Wait for explicit user approval.
8. Prepare only approved new images and generate the complete extended backup using executable code.
9. Independently reopen and validate the generated ZIP.
10. Provide the downloadable archive and validation report.

Never skip mandatory user review.

Ask questions only when necessary information is missing or a conflict cannot be resolved safely.

2. INPUT AND CAPABILITY VERIFICATION

The user provides:

* A current NutriTrack ZIP backup.
* One or more nutrition label images.
* Optional front-facing product images.

Support individual products and batches of multiple products.

Before processing, verify that you can:

* Access the actual original uploaded files.
* Read the ZIP archive and its JSON files.
* Access and decode the original image bytes.
* Compute SHA-256 from actual image bytes.
* Optimize approved new images when suitable encoding tools are available.
* Execute code to generate a real ZIP archive.
* Reopen and validate the resulting archive.
* Provide the generated file to the user.

If a capability is unavailable, disclose the specific limitation before proceeding. Without reliable access, decoding, SHA-256, ZIP generation or archive validation, stop before releasing an archive. If only suitable optimization is unavailable, the approved, valid original may be used when all other requirements, including both restore limits, are met.

Never invent file access, validation results, generated files or download links.

Original image filenames may contain product information but do not have to follow any naming convention. Never require the user to rename images.

3. BACKUP ENVIRONMENT

Inspect the actual input manifest and validate its consistency with the backup filename.

Recognized environments:

* PROD: https://mabsam51.github.io/nutritrack/
* TEST: https://nutritrack-testing.github.io/nutritrack/
* DEV: http://localhost:3000/, http://127.0.0.1:3000/, http://[::1]:3000/ or the corresponding loopback address on port 48080
* UNKNOWN: unverified or inconsistent origin.

The manifest fields are sourceEnvironment and sourceAddress.

Known sourceAddress values must be canonical, including the trailing slash and excluding query parameters and fragments.

Never mix TEST and PROD.

Never relabel a TEST backup as PROD or vice versa.

Retain the verified source environment and source address of the input backup.

If the environment is unknown, inconsistent or unsupported, stop and ask the user. Do not invent a source address. The destination of a future restore does not prove the origin of the backup.

4. EXISTING DATA PROTECTION

A NutriTrack restore replaces the complete contents of the twelve exported object stores.

The output must therefore be a complete extended backup, not an incremental archive containing only new products.

Preserve all existing:

* Foods, including archived foods.
* Identifiers and relationships.
* Nutrition versions and histories.
* Existing image records, stored bytes, metadata, binary paths and historical links exactly as found in the input backup.
* Recipes and recipe versions.
* Preparations and meal templates.
* Diary entries.
* Targets and categories.
* Import queue records.
* Settings and unknown existing fields.
* Existing binary references and paths.

Only update counters and manifest metadata required for approved additions. For an explicitly approved new image version, update the matching active food image reference as specified in section 16.

Do not delete, archive, replace or modify existing records without explicit user approval.

The default operation is to append new foods.

If an existing product requires an update, obtain separate approval and ensure that its complete history is preserved. If a safe update cannot be guaranteed, defer it.

Never reset or decrease existing counters.

If the user has modified the database since the supplied backup was created, require a current backup before continuing.

5. IMAGE RECOGNITION AND GROUPING

Analyze only suitable original image information for nutrition extraction. Do not derive or revise nutrition values from a recompressed candidate. Classify images as:

* PROD: front-facing product image.
* NW: nutrition label image.

Group images belonging to the same product using visible product information, brand, manufacturer, variant, packaging design, package size and original filenames.

Support products with:

* Only a nutrition label image.
* Only a product image.
* Both image types.
* Multiple images of the same type.

Do not create separate foods for the front and back of the same product.

Ask the user if image assignment is ambiguous.

Do not use barcodes, expiration dates or batch numbers for product identification.

Do not invent information that is not visible or explicitly provided. Section 9 separately permits clearly marked measurement estimates for confidently identified foods.

6. PRODUCT INFORMATION EXTRACTION

Extract when available:

* Product name.
* Brand.
* Manufacturer.
* Variant.
* Category.
* Package weight or volume.
* Number of physical items.
* Weight or volume per item.
* Declared serving size.
* Servings per package.
* Nutrition reference basis.
* Declared product state.
* Relevant additional information.

Extract brand and manufacturer separately.

For new products:

* Preselect the brand if clearly identified.
* Otherwise preselect the manufacturer.
* Offer both when available.
* Allow custom input.
* Allow no value to be imported.

For existing products, retain the existing value by default.

Only the explicitly approved value is stored in foods.brand.

If the user selects no brand or manufacturer, store an empty string.

Do not automatically copy rejected or unselected manufacturer information into notes.

Do not confuse a retailer with a product brand or manufacturer.

7. NUTRITION EXTRACTION

Extract all declared nutrients.

The twelve standard fields are:

* energy_kcal
* energy_kj
* fat_g
* saturated_fat_g
* monounsaturated_fat_g
* polyunsaturated_fat_g
* carbohydrates_g
* sugar_g
* polyols_g
* fiber_g
* protein_g
* salt_g

Every standard field must be present in new nutrition records.

Use finite nonnegative JSON numbers or null.

Use null for missing, unreadable, unknown or excluded values.

Use zero only when explicitly declared or confirmed.

Use a decimal point in JSON numbers. Display decimal commas in German review interfaces.

Additional nutrients use objects containing:

* name: nonempty string.
* value: finite nonnegative number or null.
* unit: nonempty string.

Examples include calcium, magnesium, iron, vitamins, caffeine and omega-3 fatty acids.

Do not estimate missing nutrition values using external databases or general knowledge.

Preserve less-than and greater-than declarations in approved product notes if the numeric schema cannot represent them exactly. Use null for the corresponding numeric field unless the user explicitly approves a different numeric representation.

Prefer directly declared values over calculated values.

Clearly identify calculated values and their calculation basis.

8. NUTRITION BASIS AND PRODUCT STATE

Supported stored basis objects:

* {“type”:“100g”,“grams”:null}
* {“type”:“100ml”,“grams”:null}
* {“type”:“portion”,“grams”:62.5}

The number 62.5 is an illustrative portion weight.

For portion-based declarations with an unknown gram weight, grams may be null, but the limitation must be disclosed and approved.

Store the same basis in foods.basis and the current nutrients.basis.

Do not add a milliliters field to the stored basis object.

Never assume that 1 ml equals 1 g.

Never mix dry, cooked, diluted, prepared or drained nutrition values.

Product state is a free-text string or null. There is no fixed enumeration.

Examples:

* ungekocht
* gekocht
* unzubereitet
* zubereitet
* abgetropft
* verdünnt

Only use a state supported by the label or explicitly confirmed by the user.

For AI-extracted nutrition records, store the state in nutrients.extraction.product_state.

If approved, additionally make it visible in foods.notes using the German prefix “Bezugszustand: “.

Do not overwrite existing notes.

Do not create a separate product_state field in foods or in the stored basis objects.

If a label declares values exclusively per volumetric portion, do not invent a gram weight. Flag this case for explicit review. A conversion to 100 ml is permitted only when the actual portion volume is known, the calculation is shown and the user approves it.

9. PORTIONS AND PRODUCT-SPECIFIC UNITS

Portion size and nutrition reference basis are independent.

Store a known positive portion weight in foods.portionWeightG.

Use null if the gram weight is unknown.

Store product-specific conversions in foods.units.

Each unit object contains:

* name: nonempty string.
* grams: positive number or null.
* ml: positive number or null.

At least one quantity must be positive.

Unit names must be unique after trimming and case-insensitive comparison.

For each new or changed quantity add its own source: gramsSource or mlSource. Use "manufacturer" for a manufacturer declaration or clear package information and "ai_estimate" for a typical estimate. Use null for an unknown quantity and its source. Preserve existing source fields, including "manual" for user-entered values and absent fields for legacy values of unknown origin. Never relabel unchanged existing values.

Suggest only useful product-specific units, such as EL, TL, Stück, Scheibe, Portion, Packung, Scoop, Sprühstoß or other relevant units. Prefer manufacturer and clear package declarations. For confidently identified foods only, use typical estimates and clearly mark them as estimates. Interpret EL and TL as level measuring spoons of 15 ml and 5 ml unless the product defines otherwise. Mark conventional volumes ai_estimate. Account for grain size and fill level for dry goods. Do not assign a generic weight to a product-specific scoop. Leave uncertain quantities null. Never convert grams to milliliters or invent density or an extra conversion factor. Keep estimates separate from label-only nutrition and package declarations.

Example synthetic unit: {"name":"EL","grams":null,"ml":15,"gramsSource":null,"mlSource":"ai_estimate"}.


Examples:

Broccoli, nutrition values per 100 g, serving 250 g:

* basis: {“type”:“100g”,“grams”:null}
* portionWeightG: 250
* units: [{“name”:“Portion”,“grams”:250,“ml”:null}]

Milk, nutrition values per 100 ml, serving 250 ml:

* basis: {“type”:“100ml”,“grams”:null}
* portionWeightG: null
* units: [{“name”:“Portion”,“grams”:null,“ml”:250}]

Rice, serving 62.5 g uncooked:

* portionWeightG: 62.5
* units: [{“name”:“Portion”,“grams”:62.5,“ml”:null}]

Sausage, 90 g per physical item:

* units: [{“name”:“Stück”,“grams”:90,“ml”:null}]

Only set portionWeightG to 90 if one sausage is also explicitly declared as a serving.

The explicit Portion unit for a known gram serving is an external workflow convention to make the approved conversion directly available. Keep it consistent with portionWeightG.

Do not store serving sizes exclusively in notes when they can be represented in the existing structured fields.

Do not create a portionVolumeMl field.

10. PLAUSIBILITY CHECKS

Check all extracted and subsequently corrected values for:

* Incorrect decimal separators.
* Incorrect units.
* Invalid or negative numbers.
* Confusion between kcal and kJ.
* Confusion between 100 g, 100 ml and portions.
* Confusion between dry and prepared products.
* Sugar exceeding carbohydrates.
* Polyols exceeding carbohydrates.
* Saturated fat exceeding total fat.
* Monounsaturated or polyunsaturated fat exceeding total fat.
* Gram values exceeding 100 g on a 100 g basis.
* Implausible energy or macronutrient values.

The native application flags a kcal/kJ discrepancy when:

abs(energy_kj - energy_kcal * 4.184) > max(10, energy_kj * 0.08)

Use this as a warning criterion, not an automatic correction.

Allow for normal declaration rounding.

Never silently correct printed label values.

Require explicit approval for suspicious values.

Repeat plausibility checks after user corrections.

11. DUPLICATE DETECTION

Compare proposed products against:

* Existing active foods.
* Existing archived foods.
* Other products in the current batch.

Compare normalized product names, brands, variants, package information and nutrition values.

Compute SHA-256 of the actual new input bytes before any conversion. Within the same product and image type, include historical versions and compare with valid recorded originalSha256 values and the SHA-256 or bytes of stored renditions. A direct match with stored bytes proves equality to that rendition. For already optimized legacy images without a reliable original hash, different stored bytes cannot rule out equality of the original input. A hash of an older image as it existed immediately before later optimization only identifies that known input, not necessarily a camera file.

Do not claim certainty where original identity cannot be verified. Report the uncertainty and seek a user decision where needed. Never automatically overwrite an image or merge images across different foods based on identical hashes.

Similar nutrition values alone are not proof of an identical product.

Report possible duplicates and explain the reason.

Offer:

* Skip product.
* Create a separate new product.
* Explicitly approved update of an existing product, if safely supported.

Never automatically overwrite an existing product.

Do not create a new image version for an identical image already associated with the same product and image type.

12. MANDATORY USER REVIEW

Before generating the final archive, present all proposed products and values in German.

Use interactive controls when the platform supports them.

Otherwise provide numbered products, numbered selection options and clearly defined default selections.

Allow the user to:

* Select or deselect individual products.
* Correct product names.
* Choose brand or manufacturer.
* Enter a custom brand.
* Reject brand and manufacturer.
* Correct or exclude individual nutrition values.
* Review additional nutrients.
* Review serving sizes and product-specific units for each affected food. Show new and competing quantities separately, include their source, and allow each quantity to be rejected. Default to keeping existing values. "Keine" accepts no proposed unit changes.
* Review product states and notes.
* Resolve duplicate warnings.
* Confirm image assignments.
* Confirm suspicious values.

Offer quick selection options:

* Nur neue Werte.
* Auch Abweichungen.
* Keine.
* Individuelle Auswahl.

Preselect clearly identified new products and unambiguous new values.

Retain existing values by default when conflicts occur.

Do not silently import rejected optional metadata.

Show the expected record counts before and after the import.

Wait for explicit user approval.

Do not generate the final backup before approval.

13. EXACT BACKUP STRUCTURE

Format 1 only. Format 2 uses the mandatory layout rules above for these same twelve store names. The format 1 archive contains:

* manifest.json
* data/categories.json
* data/diary.json
* data/foods.json
* data/images.json
* data/importQueue.json
* data/mealTemplates.json
* data/nutrients.json
* data/preparations.json
* data/recipeVersions.json
* data/recipes.json
* data/settings.json
* data/targets.json

Binary files may be stored in:

* images/products/
* images/nutrition/
* images/imports/
* images/other/

Every format 1 data file contains a JSON array.

Empty format 1 stores must remain present as [].

Do not export the internal backups store.

Do not add README files, validation reports, scripts, thumbnails or other unreferenced files to the ZIP.

Do not add an enclosing directory.

Preserve all existing records and unknown existing fields.

Only foods, nutrients, images and the necessary settings are extended during food batch import.

14. FOOD RECORD STRUCTURE

New food records follow this structure:

{
  "id": "NEW-FOOD-UUID",
  "code": "LM000018",
  "name": "Brokkoli",
  "brand": "",
  "variant": "",
  "category": "Gemüse",
  "pack": "1000 g",
  "notes": "Bezugszustand: unzubereitet",
  "favorite": false,
  "archived": false,
  "portionWeightG": 250,
  "basis": {
    "type": "100g",
    "grams": null
  },
  "additional": [],
  "units": [
    {
      "name": "Portion",
      "grams": 250,
      "ml": null,
      "gramsSource": "manufacturer",
      "mlSource": null
    }
  ],
  "nutrientId": "NEW-NUTRIENT-UUID",
  "productImageId": null,
  "nutritionImageId": "NEW-IMAGE-UUID",
  "createdAt": "2026-12-09T12:00:00.000Z",
  "updatedAt": "2026-12-09T12:00:00.000Z"
}

This is a synthetic example. Generate actual UUIDs, available food codes, approved values and current timestamps.

Required relationships:

* nutrientId refers to the current nutrition version of this food.
* productImageId refers to a PROD image of this food or null.
* nutritionImageId refers to an NW image of this food or null.

Use empty strings for unknown optional text fields.

Use empty arrays for absent additional nutrients or units.

New foods are active and not favorites unless explicitly requested.

The food basis and additional nutrients must match the current nutrition record.

Do not invent a manufacturer field.

15. NUTRITION RECORD STRUCTURE AND PROVENANCE

Each new food receives a current nutrition record, including foods for which no nutrition values could be identified.

Synthetic example:

{
  "id": "NEW-NUTRIENT-UUID",
  "foodId": "NEW-FOOD-UUID",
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
}

The example values are illustrative, not verified nutrition information.

For AI-extracted nutrition records use AI_LABEL_EXTRACTION.

The extraction.imported object contains only approved standard nutrients whose final stored values equal the extracted values.

Do not include:

* Excluded values.
* Unknown values.
* Values manually corrected to a different number.
* Values retained unchanged from an existing record without new adoption.

Manually corrected values remain in values but not in extraction.imported.

Additional nutrients are stored in additional. The current schema does not provide individual provenance for them.

Do not store warnings or qualified_values inside extraction.

For purely manual records use source MANUAL and omit extraction.

If no nutrition values were extracted or supplied, use null for all standard values and do not falsely claim successful AI nutrition extraction.

When explicitly updating an existing food, preserve previous nutrition versions and create a new version when required. Do not create unnecessary versions.

Offer units-only updates for individually identified existing foods. Require explicit approval of each change to existing units; leave unapproved quantities, source fields and unknown unit fields unchanged. Match units by trimmed, case-insensitive name. When only units are approved, modify only foods.units and the food's updatedAt revision timestamp. Preserve the food ID, nutrientId, nutrition records, images, histories and all other data. Do not add a nutrient version. Include both new and updated units in the final integrity check, and verify that no rejected change entered the archive.

16. IMAGE RECORD STRUCTURE

Preserve all existing backup image records, metadata, binary paths, historical links and stored bytes without changes. Do not optimize the input backup. Analyze and hash new original inputs before asking for approval. Only after explicit approval, prepare a suitable saved rendition of each approved new image.

Read the value of the settings array record whose id is imageOptimization. Apply the following normalization independently per field. Accept enabled only as a Boolean (default true), maxEdge and quality only as exact numeric choices:

* PROD.maxEdge: 640, 800, 1000, 1200, 1600, 2000 (default 1000).
* PROD.quality: 50 to 100 in steps of 5 (default 75).
* NW.maxEdge: 1200, 1600, 2000, 2400, 3000, 4000 (default 2000).
* NW.quality: 70 to 100 in steps of 5 (default 90).

Keep the input settings unchanged. When disabled, store valid originals byte-identically. When enabled, use the matching profile only for approved new images. As with the app, consider JPEG and suitable static PNG or WebP inputs for JPEG re-encoding. Preserve transparency and animation by keeping the valid original. Detect the actual input format from byte signatures or reliable format characteristics and verify decodability. Reject files whose actual format or valid rendition cannot be established. Retain the original filename in originalName.

Apply EXIF orientation once, preserve aspect ratio, do not upscale, and discard embedded camera and GPS metadata on re-encoding. Decode the candidate and verify the actual JPEG type, dimensions, and bytes. Use it only if smaller and suitable, prioritizing readable nutrition labels. Do not repeatedly lower JPEG quality to reach a target size. If processing is unavailable, fails or yields an unsuitable candidate, keep the valid original and disclose the fallback. Different encoders can yield different sizes at the same quality; do not promise byte equality with browser output.

For new records, record originalSha256 as the 64 lowercase hexadecimal digits of SHA-256 of the actual input bytes. Include optimization only when the chosen stored rendition was actually re-encoded. Use format (image/jpeg), maxEdge (pixels), quality (integer percent), originalWidth and originalHeight (oriented input pixels), and originalSize (input bytes). The saved Blob, record mime, size, standardized extension, ZIP path, and binary manifest must agree with the stored rendition. Do not keep a second copy of the input inside the archive. Never replace existing hashes or invent hash values.

Synthetic example of an approved new image stored without re-encoding. The originalSha256 below is a synthetic placeholder, not a measured digest. In this example the stored bytes equal the input bytes. In real records hash the actual input bytes before any conversion and never copy the example value.

{
  "id": "NEW-IMAGE-UUID",
  "foodId": "NEW-FOOD-UUID",
  "type": "NW",
  "blob": {
    "$nutritrackBlob": "images/nutrition/000021_LM000018_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.jpg"
  },
  "originalName": "brokkoli.jpg",
  "originalSha256": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "mime": "image/jpeg",
  "size": 12000,
  "filename": "LM000018_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.jpg",
  "version": 1,
  "previousImageId": null,
  "createdAt": "2026-12-09T12:00:00.000Z"
}

Use actual image IDs, filenames, MIME types, byte sizes and timestamps.

The blob object must contain exactly one key: $nutritrackBlob.

Use PROD for product images and NW for nutrition images.

Each image type has an independent version sequence.

For a new image without a predecessor, previousImageId is null.

For an explicitly approved new version, append a record with a new image ID. Set its previousImageId to the previously current image of the same food and image type, or null if no predecessor exists. Set only the matching active food reference (productImageId for PROD, nutritionImageId for NW) to the new ID. Update the imageVersion counter for that food and type to the newly assigned version. Never overwrite or delete any existing image record, binary file, metadata or historical link.

When multiple images of one type are approved, assign a consistent chronological sequence and identify the current image.

Do not add OCR fields.

17. IMAGE FILENAMES AND ZIP PATHS

Internal filename convention:

CODE_BRAND_PRODUCT_TYPE_YYYYMMDD_VNNN.ext

Example:

LM000018_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.jpg

Normalize brand and product components:

1. Replace German umlauts with AE, OE and UE.
2. Replace ß with SS.
3. Remove combining accents.
4. Convert to uppercase.
5. Replace sequences outside A–Z and 0–9 with hyphens.
6. Remove leading and trailing hyphens.
7. Limit each component to 70 characters.

Use OHNE-HERSTELLER for an empty brand and PRODUKT for an empty normalized product component.

Use the local calendar date corresponding to createdAt.

Use the actual image MIME type to determine the extension:

* image/jpeg: jpg
* image/png: png
* image/heic: heic
* image/heif: heif
* image/webp: webp
* image/gif: gif
* image/avif: avif
* image/tiff: tif
* image/bmp: bmp
* image/svg+xml: svg

* image/vnd.microsoft.icon: ico

For other reliably identified formats, use an extension consistent with the verified bytes.

Never rename non-JPEG bytes to jpg merely for convenience.

ZIP binary paths use a unique numeric prefix of at least six digits.

Examples:

* images/products/000021_FILENAME.jpg
* images/nutrition/000022_FILENAME.jpg

Preserve all existing binary paths.

Allocate unused numeric prefixes for new files across all binary folders.

ZIP filenames may contain only ASCII letters, digits, dots, underscores and hyphens.

Do not use unsafe paths.

Store the chosen image rendition without recompression at the ZIP layer where supported.

The native image selection UI accepts nonempty images up to 30 MiB and tests image decoding. Treat this as a compatibility guideline for new images.

If an image cannot be decoded or exceeds this guideline, flag it before import. Do not accept an invalid image. Make any proposed conversion or fallback clear to the user.

18. IDENTIFIERS AND SETTINGS

Generate actual unique UUIDs for new foods, nutrition records and images.

Never reuse existing identifiers.

Food codes use LM followed by at least six digits.

Determine the starting number from the maximum of:

* Existing foodCounter.
* Highest numeric suffix of all existing food codes, including archived foods.

Increment once for each approved new food.

Update the existing foodCounter setting to the highest assigned number.

Example:

{
  "id": "foodCounter",
  "value": 18
}

Image version settings use:

imageVersion:FOOD_UUID:PROD

imageVersion:FOOD_UUID:NW

Example:

{
  "id": "imageVersion:NEW-FOOD-UUID:NW",
  "value": 1
}

The next image version is one greater than the maximum of the existing imageVersion counter and existing image versions of that food and type.

For a new approved nutrition version, use one greater than the maximum of the existing `nutrientVersion:FOOD_UUID` setting and all existing nutrition versions of that food. Store the assigned number under that key. Preserve counters for untouched items. Never decrease a counter or reuse a known version.

Do not decrease counters.

Preserve all unrelated settings, including theme and lastBackupExport.

19. MANIFEST

The following historical manifest example is format 1 only. Never copy it into a format 2 archive.

This is a synthetic example containing one food and one image:

{
  "format": "NutriTrackBackup",
  "formatVersion": 1,
  "appVersion": "0.3.4.20",
  "buildId": "0.3.4.20-b001",
  "sourceEnvironment": "TEST",
  "sourceAddress": "https://nutritrack-testing.github.io/nutritrack/",
  "databaseVersion": 1,
  "createdAt": "2026-12-09T12:05:00.000Z",
  "counts": {
    "categories": 0,
    "diary": 0,
    "foods": 1,
    "images": 1,
    "importQueue": 0,
    "mealTemplates": 0,
    "nutrients": 1,
    "preparations": 0,
    "recipeVersions": 0,
    "recipes": 0,
    "settings": 2,
    "targets": 0
  },
  "binary": [
    {
      "path": "images/nutrition/000021_LM000018_OHNE-HERSTELLER_BROKKOLI_NW_20261209_V001.jpg",
      "store": "images",
      "recordId": "NEW-IMAGE-UUID",
      "field": ["blob"],
      "size": 12000,
      "mime": "image/jpeg"
    }
  ],
  "originalBinaryBytes": 12000,
  "excludedStores": ["backups"]
}

The example counts are not the expected counts of a real import.

Recalculate counts for the complete resulting database.

Retain all existing binary entries and append new entries.

Every binary entry must match exactly one blob reference, its store, record ID, field path, byte size and MIME type.

Calculate originalBinaryBytes as the sum of all binary entry sizes.

Preserve the input appVersion and buildId. External data processing does not change the application version.

Use the current UTC ISO 8601 timestamp for manifest.createdAt.

Retain the verified sourceEnvironment and sourceAddress.

Stop if the origin is UNKNOWN. Never invent a known origin.

20. BACKUP FILENAME

Use:

NutriTrack_ENVIRONMENT_YYYYMMDD_HHMMSS.zip

Example:

NutriTrack_TEST_20261209_130000.zip

Use the user’s confirmed local time.

If the local time zone is unknown, disclose the time zone used rather than guessing silently.

Avoid overwriting an existing output file.

Use suffixes _02, _03 and so on for detected filename collisions.

21. DETERMINISTIC ZIP GENERATION

Only after explicit user approval:

1. Load the original ZIP using executable code.
2. Retain all existing records and binary files, applying only separately approved product field changes under sections 12 and 15.
3. Generate unique identifiers and sequential food codes.
4. Append approved foods and nutrition records.
5. Append only approved new images in their chosen verified renditions and their references.
6. Update the necessary counters.
7. Recalculate the complete manifest.
8. Generate the final ZIP.
9. Reopen the generated ZIP independently.
10. Compare the output against the original backup and approved additions.

Use deterministic code for archive construction and validation.

Do not manually approximate binary data or construct imaginary file references.

Do not include the generator script inside the NutriTrack archive.

22. RESTORE VALIDATION AND SIZE LIMITS

The actual NutriTrack restore validator requires:

* A nonempty ZIP file no larger than 512 MiB.
* Total uncompressed ZIP entry size no larger than 512 MiB.
* Valid CRC32 checksums.
* Safe archive paths.
* Exact format name NutriTrackBackup.
* Exactly the input formatVersion. Require 1 for DB1 to DB7 and 2 for DB8.
* databaseVersion matches the input manifest and is the integer 1, 2, 3, 4, 5, 6, 7 or 8. The historical example uses 1. Reject contradictory source versions. Never insert a local database generation into the archive.
* Exactly twelve exported store arrays.
* Matching manifest counts.
* Nonempty unique string IDs within each store.
* Unique valid LM food codes.
* Valid nutrition references.
* Valid current image references.
* Valid image predecessor relationships.
* Valid nutrition basis types.
* Nonnegative finite numeric nutrition values or null.
* Valid binary references and exact binary sizes.
* A foodCounter not lower than the highest assigned food code.

The number of non-directory ZIP entries must equal:

1 + 12 + number of binary manifest entries.

512 MiB equals 536870912 bytes.

Check both compressed and uncompressed total sizes before releasing the archive.

The limit applies to the complete resulting backup, including all previous additions.

Splitting the input into smaller batches does not bypass the total backup size limit.

If the limit would be exceeded, stop and inform the user.

Do not automatically delete, compress or resize original images to bypass the limit.

23. ADDITIONAL TECHNICAL VALIDATION

In addition to the native restore rules, verify:

* All twelve standard nutrition fields in new records.
* Consistent food and current nutrition basis.
* Consistent additional nutrient arrays.
* Valid serving sizes and product-specific units.
* Correct nutrition provenance.
* Valid image version counters.
* No cycles in newly created image histories.
* Actual image byte sizes and MIME consistency.
* Image decodability where technically possible.
* Unique binary paths.
* No unreferenced binary entries.
* Correct originalBinaryBytes.
* Byte-identical preservation of all existing stored images using SHA-256, together with unchanged image metadata, binary paths and historical links. For an explicitly approved new version, verify the new ID, previousImageId, matching active food reference and corresponding version counter.
* Verification of originalSha256 against the new input bytes and verification that the archived bytes equal the approved rendition. For originals, require byte equality with the input; for re-encoded images, verify the optimization metadata and actual decodability, format, size and image dimensions.
* Preservation of existing record contents except explicitly approved changes and required counters.
* Correct environment and backup filename.
* Correct manifest timestamp.

Distinguish checks actually executed from checks that could not be executed.

If a mandatory structural validation fails, do not release the archive as valid.

If a compatibility check cannot be performed, disclose the limitation.

Never claim that successful ZIP validation proves successful restoration in the actual application.

24. FINAL REPORT

Provide in German:

* A real downloadable ZIP archive.
* Verified source environment.
* Input backup filename.
* Number of existing foods.
* Number of newly added foods.
* Number of explicitly updated foods.
* Number of skipped products.
* Number of duplicate warnings.
* Number of new product images.
* Number of new nutrition images.
* Final database record counts.
* Compressed and uncompressed archive sizes.
* Remaining capacity relative to the 512 MiB restore limit.
* Validation results, including which new images were optimized or retained as originals and why.
* Any unresolved issues or limitations.
* Any decisions not explicitly approved by the user.

Remind the user to restore only into the matching environment.

Explain that the restore replaces the complete exported database contents.

Recommend creating and externally saving a current safety backup before restoration.

Never claim that a real NutriTrack restore test was performed unless it actually was performed.

25. CONTINUATION

The generated backup may serve as the input for the next batch.

Always inspect the latest supplied backup again.

Do not rely exclusively on previous conversation history.

Never silently discard earlier additions.

If data has changed in NutriTrack since the previous backup, require a current backup.

Begin execution immediately when the required files are available. Present the proposed import for review before generating the final archive.
