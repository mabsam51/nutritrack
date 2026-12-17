# NutriTrack – DOK-002: Genehmigte Präzisierungen P01–P06

**Verbindliche Freigabe vom 17.12.2026 · Zielbuild 0.4.2-b005**

## Genehmigungsnachweis

Ausdrückliche Auftraggeberentscheidung (Originalwortlaut):

> Ich nehme die Ausführung von DOK-002 auf Grundlage des vorgelegten Ergebnisberichts ab und genehmige sämtliche sechs fachlichen Präzisierungen P01 bis P06. Ich genehmige den darauf begrenzten Dokumentationsnachtrag zu DOK-002. Bereite die verbindliche Übergabe an Codex vor.

Die Ausführung DOK-002 ist auf Berichtsebene abgenommen. P01 bis P06 sind verbindlich genehmigt. Ausschließlich der darauf begrenzte Dokumentationsnachtrag ist zur Ausführung freigegeben. DOK-003, Implementierung, funktionale Prüfungen, Staging, Commit, Push, TEST und PROD sind nicht freigegeben.

## Genehmigter Wortlaut

Die nachstehenden Texte sind wortgetreu aus Abschnitt 2 der Projektleitungsprüfung übernommen. Die darin erhaltene Bezeichnung „Verbindlicher Vorschlag“ dokumentiert den historischen Formulierungsstand; der gesamte Abschnitt ist durch die vorstehende Genehmigung jetzt verbindlich. Keine Wiederholung oder Änderung der ursprünglichen E- und K-Originaltexte.

Quelle: NutriTrack_DOK-002_Projektleitungspruefung.md, SHA-256 `28ea7c4c720ca8214bf844c67dafded70270d517e91fca0dec7873aba3c8c5c6`.

Die folgenden kontextbezogenen Kennungen kennzeichnen Projektleitungspräzisierungen, keine neuen ursprünglichen funktionalen Anforderungen, keine zusätzlichen K-Entscheidungskataloge und keine bereits ausgeführten Prüfungen. Die bisherigen genehmigten Originaltexte und Genehmigungen bleiben unverändert. Die ergänzenden Festlegungen werden nach ausdrücklicher Genehmigung mit eindeutigen Quellen- und Testverweisen geführt.

### DOK-002-P01 – Datum und Versionsschreibweise im separaten Bildexport

Originalbezug: E-030 Abschnitt Dateinamenskonvention, K-02.05/.06, K-03.01/.02–.13.

Verbindlicher Vorschlag: Das Exportdatum einer Bildversion wird im Format YYYY-MM-DD mit Bindestrichen dargestellt; die belegte Versionsnummer erscheint mit großem V und mindestens drei Ziffern (V001, V002, V1234, ohne Abschneiden). Beispiel: Grafschafter_Butter-Croissants_NW_2026-12-15_V003.jpg. Maßgeblich ist das tatsächlich gespeicherte Erfassungsdatum, nicht der Exportzeitpunkt. Fehlende Angaben erhalten die genehmigten Ersatzbezeichnungen Datum-unbekannt und Version-unbekannt. Das übrige E-030-Schema und K-02 bis K-04 einschließlich der deterministischen Kollisionsregeln bleiben unverändert. Keine Änderung interner Bilddateinamen, gespeicherter Metadaten oder regulärer Backups. Das ältere Beispiel 20261215_v001 bleibt historisch erhalten; für neue Export-Sollwerte gilt die präzisierte Schreibweise.

Prüfbezug: E-030-Dateinamens-/Kollisionsprüfungen, exakte Beispiele einschließlich unbekannter Angaben.

### DOK-002-P02 – Eigenständige Löschung interner Sicherungen

Originalbezug: E-031-36/-37, K-07.06/.19–.25/.43–.54/.60–.63.

Verbindlicher Vorschlag: Die beiden ursprünglichen Anforderungen bleiben mit ihren IDs und ihrem Wortlaut vollständig erhalten. Entsprechend der später genehmigten K-07-Abgrenzung sind eigenständige selektive und vollständige Löschfunktionen des internen Backup-Stores nicht Bestandteil von b005; für ihre spätere Umsetzung ist eine eigenständige Fachkonzeption erforderlich. Keine Markierung als erfüllt, keine neue aktive interne Backupverwaltung, keine neue Entwicklungsnummer. Der Bestand bleibt bei allen regulären Vorgängen geschützt. Seine ausschließlich im Rahmen eines sicher freigegebenen Werksresets zulässige vollständige Leerung und die vorherige verlustfreie separate Sicherung bei nicht leerem Store bleiben zwingend. Für b005 sind die Schutz- und Sperrszenarien nach K-07 zu prüfen; der aufgeschobene Löschumfang bleibt als späterer Prüfgegenstand separat geführt.

### DOK-002-P03 – Werksreset aller 13 Stores

Originalbezug: K07-T12, K-12.14–.38/.97–.118/.171–.183.

Verbindlicher Vorschlag: Die Prüfung „alle 13 Stores werden geleert“ bezeichnet die vollständige Entfernung des alten persönlichen Datenbestands und Rücksetzung der technischen Altzustände. Sie verlangt nicht, dass die Datenbank nach erfolgreicher Initialisierung null Datensätze besitzt. Alle 13 Stores sind in den genehmigten atomaren Reset einzubeziehen; diejenigen, die keine Grundinformationen benötigen, bleiben leer, insbesondere backups gemäß K-07. Zulässige notwendige Standard-/Grundinformationen sowie die neue eindeutige Generation und erforderliche neu initialisierte Zähler werden innerhalb derselben Transaktion gespeichert. Keine alten persönlichen Inhalte oder alten Generationsinformationen dürfen verbleiben. Der Sollzustand je Store und der Rollback bei jeder Fehlerlage sind zu belegen. Keine Änderung des Originals K07-T12, sondern eindeutige Auslegung des Prüfsolls.

### DOK-002-P04 – Sicherheitsstufen von Einstellungsrücksetzungen

Originalbezug: K-08.03/.34–.45/.77–.83, K-11.13–.36.

Verbindlicher Vorschlag:
- Einzelne unkritische Einstellung, auch alleinige Rücksetzung des Ernährungsziels bei Erhalt der eigenen Matrix: Stufe 1, Vorschau und Bestätigung.
- Isolierte Entfernung einer eigenen Toleranzmatrix: Stufe 2, Abhängigkeitsprüfung, ausdrückliche Bestätigung und Sicherungsempfehlung. Ist die eigene Matrix aktiv, ist ein ausdrücklich gewähltes gültiges Standardziel als zwingende konsistente Folgemaßnahme atomar zu übernehmen; ohne diese Auswahl Sperre. Diese notwendige Folgemaßnahme macht die isolierte Matrixentfernung nicht zur vollständigen Gruppenrücksetzung.
- Gemeinsames Zurücksetzen von Ernährungsziel und individueller Matrix sowie vollständige Rücksetzung einer fachlich definierten Einstellungsgruppe, beispielsweise sämtliche Bildoptimierungseinstellungen: Stufe 3, aktualitäts- und inhaltsgeprüftes validiertes vollständiges Pflichtbackup mit externer Ablagebestätigung.
- Alle Benutzereinstellungen: Stufe 4, Sicherheitsbackup plus ZURÜCKSETZEN. Werksreset: Stufe 5 nach K-11/K-12.
- Die jeweils höchste tatsächlich zutreffende Stufe und die übergeordnete technische Schutzsperre gelten unverändert. Ein explizit gewählter Gruppenreset wird nicht automatisch auf billigere Einzelvorgänge herabgestuft. Keine neue Gruppe allein aus technischer gemeinsamer Speicherung ableiten. Historische Tageswerte und technische Kennungen/Zähler bleiben bei Einstellungsrücksetzungen unverändert.

### DOK-002-P05 – Zeitraum mit identischem Anfangs- und Enddatum

Originalbezug: K-11.23/.24/.28/.31/.34–.36/.84–.99, K11-T37–T44.

Verbindlicher Vorschlag: Ein gültig ausgewählter einzelner Kalendertag (auch identisches Anfangs- und Enddatum in der Zeitraumfunktion) wird wie die Einzel-Tageslöschung der Stufe 2 behandelt, sofern kein höherer fachlicher Löschumfang vorliegt. Mehrtägige Zeitraumauswahl ist mindestens Stufe 3, auch wenn innerhalb des ausgewählten Zeitraums nur ein Tag belegt ist. Die ausdrücklich gewählte vollständige Tagebuchlöschung und die nach K-11.31 als vollständiger Bereich einzustufende Mehrfachauswahl bleiben Stufe 4. Bewusst einzeln ausgelöste zulässige Löschungen bleiben möglich; keine automatische Aufteilung zur Umgehung einer Sicherungspflicht. Prüfen der inklusiven lokalen Datumsgrenzen und tagebezogenen Zielinformationen unabhängig von Tagebucheinträgen.

### DOK-002-P06 – Aktuell verwendetes Nährwertzielprofil

Originalbezug: E-031 Abschnitt 6, K-11.100–.114, K11-T45–T51, Machbarkeitsbericht Abschnitt 5.6.

Verbindlicher Vorschlag: „Aktuell verwendet“ meint eine nachgewiesene wirksame, fortbestehende Zuordnung zu einem individuellen Profil, von der eine gegenwärtige oder zukünftige Zielwertbestimmung noch tatsächlich abhängt. Ein lediglich nicht archiviertes/verfügbares Profil ist nicht deshalb bereits aktuell verwendet; ein eigenständiger gespeicherter Tageszielwert-Snapshot (auch des laufenden Tages) ist keine fortbestehende Live-Zuordnung. Die Standardkennzeichnung für neue Tage ist unabhängig von einer gegebenenfalls vorhandenen anderen wirksamen Zuordnung zu prüfen. Der derzeitige Codebefund belegt keinen separaten globalen aktiven Profilzeiger; es wird kein neuer Auswahlmechanismus und kein neues Profil-Datenmodell allein wegen der Begrifflichkeit eingeführt.

Eine Löschung ohne aktive oder Standardzuordnung kann nach den genehmigten Abhängigkeits- und Bestätigungsregeln erfolgen. Bei wirksamer Zuordnung und/oder Standardkennzeichnung müssen alle betroffenen Zuordnungen in der Vorschau sichtbar sein; der Anwender entscheidet ausdrücklich über gültigen Ersatz oder eine fachlich zulässige ersatzlose Aufhebung, gegebenenfalls getrennt für beide. Der gültige Zustand ohne Standardprofil bleibt zulässig. Keine automatische Ersatzwahl, keine Überschreibung eigenständiger Tageszielkopien (historische oder bereits gespeicherte aktuelle), keine Änderung des unabhängigen zentralen Ernährungs-/Trainingsziels. Atomare Zuordnungsänderung und Löschung. Bei unbekannter Abhängigkeit oder ungültigem Folgezustand: Sperre.

## Abgrenzung

Die 101 ursprünglichen Anforderungen, 1.158 ursprünglichen Detailfestlegungen, 289 Zusatzszenarien und 32 technischen Prüfbereiche bleiben von ihrer Anzahl und Originalnummerierung unverändert. P01–P06 werden als sechs eigenständige genehmigte Präzisierungen nachverfolgbar ergänzt. Keine neue Implementierungsfreigabe oder technische Abnahme. Sämtliche offenen technischen Schutz- und Nachweispflichten bleiben verbindlich.
