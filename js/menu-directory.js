const entries = [
 ['drafts','Offene Entwürfe',null,'Gerichte Zubereitungen fortsetzen verwerfen Tagebuch'],
 ['manage','Verwaltung',null,'Küche'],
 ['vessels','Küchengefäße','manage','Töpfe Pfanne Schüssel Tara Leergewicht'],
 ['resetKitchen','Küchendaten','reset','Gefäße Kategorien löschen'],
 ['goals', 'Nährwertziele', null, 'Makros Kalorien Ziele'],
 ['profiles', 'Zielprofile verwalten', 'goals', 'Ziele Profile'],
 ['profile', 'Neues Zielprofil', 'goals', 'Ziele anlegen'],
 ['ai','KI-Funktionen',null,'Künstliche Intelligenz'],
 ['aiProduct','KI-Produkterfassung','ai','Etikett Einzelimport Nährwerte'],
 ['batch','KI-Massenerfassung','ai','Produkte importieren KI-Prompt bearbeiten Einstellungen Export'],
 ['aiMeal','KI-Mahlzeitenschätzung','ai','Restaurant Tagebuch schätzen'],
 ['referenceCard','Referenzkarte','ai','PDF Maßstab drucken'],
 ['aiHelp','Hilfe zu KI-Funktionen','ai','Anleitung Datenschutz'],
 ['exchange','Datenaustausch',null,'Familie Produkte teilen ZIP'],
 ['productExport','Produktdatenbank exportieren','exchange','Weitergeben Auswahl Kategorie teilen ZIP'],
 ['productImport','Produktdatenbank importieren','exchange','Übernahme Dubletten Produkte ZIP'],
 ['backup', 'Datensicherung', null, 'Backup ZIP Sicherung'],
 ['export', 'Datensicherung erstellen', 'backup', 'Backup Vollsicherung ZIP'],
 ['restore', 'Daten wiederherstellen', 'backup', 'Restore Import Backup'],
 ['imageExport', 'Bilder exportieren', 'backup', 'Bilder Fotos Bildersicherung Bildexport Bildhistorie'],
 ['status', 'Sicherungsstatus', 'backup', 'Backup Status Kapazität'],
 ['storage', 'Speicherverwaltung', null, 'Speicher Datenplatz'],
 ['usage', 'Speicherübersicht', 'storage', 'Kapazität Speicherplatz Datenbank'],
 ['optimization', 'Bildoptimierung', 'storage', 'Fotos komprimieren Speicherplatz'],
 ['reset', 'Daten zurücksetzen', 'storage', 'Löschen Daten Werksreset'],
 ['resetDiary', 'Tagebuch', 'reset', 'Löschen Zeitraum Ernährungstagebuch'],
 ['resetFoods', 'Lebensmittel', 'reset', 'Löschen Produkte Nährwerte Verwalten Duplikate Produktkategorie'],
 ['resetHistory', 'Historien', 'reset', 'Löschen Bildhistorie Nährwerthistorie'],
 ['resetProfiles', 'Zielprofile', 'reset', 'Löschen Makros'],
 ['resetSettings', 'Einstellungen zurücksetzen', 'reset', 'Löschen Matrix Prompt'],
 ['resetFactory', 'Werkseinstellungen', 'reset', 'Werksreset Löschen zurücksetzen'],
 ['archive', 'Archiv', null, 'Archivierung reaktivieren löschen'],
 ['archivedRecipes','Archivierte Rezepte','archive','Gerichte reaktivieren'],
 ['archivedFoods', 'Archivierte Lebensmittel', 'archive', 'Produkte reaktivieren'],
 ['archivedProfiles', 'Archivierte Zielprofile', 'archive', 'Ziele reaktivieren'],
 ['settings', 'Einstellungen', null, 'Optionen'],
 ['nutrition', 'Ernährungs- und Trainingsziel', 'settings', 'Makros Kalorien Toleranzen'],
 ['theme', 'Erscheinungsbild', 'settings', 'Dark Mode Light Hell Dunkel Design'],
 ['manual','Benutzerhandbuch',null,'Hilfe Anleitung FAQ PDF'],
 ['about', 'App-Informationen', 'settings', 'Version Build Umgebung'],
 ['versions', 'Versionshistorie', 'settings', 'Änderungen Changelog Version']
];

const directory = new Map(entries.map(([view, label, parent, keywords]) =>
 [view, {view, label, parent, keywords}]
));
const root = {label:'Menü'};

export function menuChildren(parent = null) {
 return [...directory.values()].filter(entry => entry.parent === parent);
}

export function menuPath(view) {
 const entry = directory.get(view);
 return entry ? [...menuPath(entry.parent), entry] : [root];
}

function searchText(value) {
 return value.toLocaleLowerCase('de')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/\p{M}/gu, '');
}

export function searchMenu(query) {
 const terms = searchText(query).trim().split(/\s+/).filter(Boolean);
 if (!terms.length) return [];
 return [...directory.values()].map(entry => {
  const title = searchText(entry.label);
  const words = searchText(entry.keywords).split(' ');
  const path = searchText(menuPath(entry.view).map(item => item.label).join(' '));
  const scores = terms.map(term => title === term ? 10 : title.startsWith(term) ? 8 :
   title.includes(term) ? 6 : words.includes(term) ? 5 :
    words.some(word => word.startsWith(term)) ? 3 : path.includes(term) ? 1 : 0);
  return {entry, score:scores.every(Boolean) ? scores.reduce((sum, score) => sum + score, 0) : 0};
 }).filter(result => result.score)
  .sort((a, b) => b.score - a.score)
  .map(result => result.entry);
}
