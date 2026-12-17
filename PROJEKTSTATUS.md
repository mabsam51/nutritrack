# NutriTrack – Projektstatus

NutriTrack ist eine offline nutzbare Anwendung für Ernährungstagebuch, Lebensmittel, Nährwertziele und die Verwaltung persönlicher Daten. Die nächste fachliche Erweiterung ist 0.4.2-b005. Der bisherige Stand 0.4.2-b004 ist umgesetzt und in TEST abgenommen. Die Produktivfreigabe für 0.4.2 steht aus.

## Repositorien und Builds

| Umgebung | Build und Referenz | Status |
| --- | --- | --- |
| DEV | `0.4.2-b004`, `develop/0.4.2`, Basiscommit `ef12ad58d7f9c948df290bb403ebecd84d5403a6` | Abgenommene Dokumentationsgrundlage für b005. Die App bleibt auf dem Build b004. [PR #13](https://github.com/mabsam51/nutritrack/pull/13) ist offen, Draft und ungemergt. |
| TEST | `0.4.2-b004`, Snapshot `2b73dfd652c9b5c23b524b836a3ad1fbd9951c67` | Bereitgestellt. E-026-A02 und E-028 vom Auftraggeber in TEST abgenommen. |
| PROD | `0.4.1-b005`, `main` auf `d87e2f39bf84e31123aadb99826e16cec056d8fc` | Produktiv. |

Der für den vorherigen Dokumentationsabschluss bestätigte 74-Dateien-Ausgangsstand hatte den SHA-256-Gesamtfingerabdruck `bc9d51b44183ed9a6e92e26a029d8a29750fe8c97d064c437d7146d1bef4ea9f`. Die abgenommene DOK-003-Referenz und ihr Prüfergebnis stehen im externen Abschlussnachweis. [Historische Build- und Abnahmenachweise](README.md)

## Arbeitsaufträge und Freigaben

- DOK-001 und QS-001 sind abgenommen. Das bestätigte Originalquellenarchiv QS-001 Version 3 hat den SHA-256 `e2682e243da57cdbfb99fd1f3e843bbfc3c59708592597f68f9e219964f420e9`.
- DOK-002 und der berichtigte Nachtrag P01–P06 sind auf Basis der damaligen Berichte abgenommen. WH-001 rekonstruierte die Dokumentation nach Verlust des zugänglichen ursprünglichen Arbeitsbaums. Der Auftraggeber bestätigte die dauerhafte Sicherung des WH-001-Zwischenstands.
- WH-001-F ergänzte die Matrix auf Grundlage der gesicherten Originale. Die lesende, risikoorientierte Abschlussprüfung DOK-003 wurde durchgeführt. Der Auftraggeber hat WH-001 einschließlich WH-001-F sowie DOK-003 nach den genehmigten risikoorientierten Kriterien ausdrücklich abgenommen.
- Der Auftraggeber bestätigte die dauerhaft zugängliche externe Sicherung der geprüften Referenz mit 75 Dateien. Er genehmigte die Aktualisierung dieses Statusdokuments, den abschließenden Dokumentationscommit und den Push ausschließlich auf `develop/0.4.2` nach erfolgreicher Integritäts- und Datenschutzprüfung.
- Die permanenten Projektsicherungsregeln PS-01 bis PS-15 gelten weiter. Implementierung, technische Funktionsprüfung, Merge und Bereitstellung für b005 erfordern weiterhin gesonderte Freigaben. [Projektsicherungsregeln](AGENTS.md)

## Genehmigter b005-Umfang

E-032 → E-030 → E-031. Die genehmigten Anforderungen dieser Erweiterungen, die Entscheidungen K-01 bis K-12 und die Präzisierungen P01 bis P06 bleiben im jeweils genehmigten Umfang verbindlich. Der vollständige Werksreset ist innerhalb E-031 zuletzt umzusetzen. E-032 betrifft Menüorientierung und Navigation, E-030 den getrennten Bildexport und E-031 die abgestufte Rücksetz- und Löschverwaltung. Die eigenständige Löschung interner Sicherungen bleibt nach P02 zurückgestellt. Der Schutz des internen Stores und seine verlustfreie separate Sicherung vor einem zulässigen Werksreset bleiben verbindlich. Die acht späteren K-05-Vorhaben, das alternative Vollbackup als Rückfalloption und das abschließende Handbuch E-029 sind getrennt geführt. [Roadmap](ROADMAP.md)

## Offene Nachweise und Dokumentationslücken

Die Sicherheitsnachweise bleiben geplant. Dazu gehören ältere und verzögert schreibende Instanzen, vollständiger atomarer Inhaltsvergleich, Verlustfreiheit interner Sicherungen, Restore-Generation, komprimierte und entpackte 512-MiB-Grenzen, unbekannte Abhängigkeiten sowie mobile Speichergrenzen und die realen Safari-/PWA-Speicherkontexte. Die jeweils höchste zutreffende Sicherheitsstufe und die übergeordnete technische Schutzsperre gelten verbindlich. [Schutzanforderungen und Sollprüfungen](docs/0.4.2-b005/TECHNISCHE_SCHUTZANFORDERUNGEN.md)

Direkte Einzelbezüge fehlen weiterhin unter anderem bei organisatorischen Regeln und zukünftigen K-05-Funktionen. Diese haben eigene Originalfundstellen und entwickeln für b005 keine zusätzlichen Funktionsprüfungen. Drei Archivsimulationen aus K-10 bleiben geplant. Weitere nicht sicherheitskritische Lücken werden im Zuge der betroffenen Entwicklung ergänzt. Fehlende anwendbare Sicherheitsbezüge sind weiterhin ein Abnahmehindernis. [Abgleich](docs/0.4.2-b005/ABGLEICH.md) · [Matrix](docs/0.4.2-b005/ANFORDERUNGS_TESTMATRIX.md)

## Führende Quellen und Sicherung

- [Pflichtenheft](PFLICHTENHEFT.md), [Testplan](TESTPLAN.md), [Quellenregister](docs/0.4.2-b005/QUELLENREGISTER.md), [genehmigte Präzisierungen](docs/0.4.2-b005/PRAEZISIERUNGEN_DOK-002.md) und [Projektsicherungsregeln](AGENTS.md).
- Letzte vom Auftraggeber bestätigte dauerhafte Sicherung: `NutriTrack_DOK-003_Dokumentationsreferenz.zip`, SHA-256 `71ba64e4dcb6f404ca2cfe2d08e9184f65f4841b6d9b34b9da7cf4b3246e0303`. Die geprüfte Referenz enthält 75 Dateien. Die früheren Sicherungen `NutriTrack_WH-001_Wiederhergestellter_Arbeitsstand.zip` und `NutriTrack_WH-001-F_Fortsetzung_Arbeitsstand.zip` bleiben erhalten.

Der nächste Schritt ist die getrennte Entscheidung des Auftraggebers über die Implementierungsfreigabe für 0.4.2-b005. Die offenen technischen Sicherheitsnachweise bleiben Bestandteil dieser künftigen Arbeiten.

## Ausdrückliche Genehmigung der ergänzenden Regeln und Kriterien

> Ich genehmige das zentrale Sachstandsdokument PROJEKTSTATUS.md und sämtliche ergänzenden dauerhaften Projektsicherungsregeln PS-09 bis PS-15. Gleichzeitig genehmige ich die vorgeschlagene pragmatische Anpassung der dokumentarischen Freigabekriterien und die gezielte, risikoorientierte DOK-003-Abschlussprüfung. Sämtliche genehmigten fachlichen und sicherheitsrelevanten Anforderungen bleiben uneingeschränkt verbindlich. Integriere diese Entscheidungen in den direkt kopierbaren nächsten Codex-Auftrag, ohne zusätzliches Übergabepaket.

Die organisatorische Ergänzung hebt die flächendeckende direkte Einzelverknüpfung als allgemeine Freigabevoraussetzung auf. Alle Originalanforderungen, Detailfestlegungen, Szenarien, Prüfgruppen und genehmigten Präzisierungen behalten ihre Gültigkeit. Anwendbare sicherheitskritische Bezüge und Nachweise bleiben verbindlich.


## Ausdrückliche Abnahme und Freigabe zur Git-Sicherung

> Ich bestätige die dauerhafte Sicherung des verifizierten DOK-003-Arbeitsstands mit 75 Dateien. Ich nehme WH-001 einschließlich WH-001-F und DOK-003 gemäß den genehmigten risikoorientierten Abnahmekriterien ab. Gleichzeitig genehmige ich den abschließenden Dokumentationscommit einschließlich Aktualisierung von PROJEKTSTATUS.md und Push ausschließlich auf develop/0.4.2 nach erfolgreicher Integritäts- und Datenschutzprüfung. Bereite die direkt kopierbare Anweisung für Codex ohne zusätzliches Übergabepaket vor.
