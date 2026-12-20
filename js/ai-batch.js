import {renderBackup} from './backup.js';
import {getSetting, setSetting} from './database.js';
import {renderRestore} from './restore.js';

const setting = 'aiBatchPrompt';
const promptUrl = new URL('../docs/KI_MASSENERFASSUNG_PROMPT.md', import.meta.url);

export function renderBatchImport(panel, db, back, setEditorGuard, backLabel='Zurück zur Produktliste') {
  function add(parent, tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    parent.append(node);
    return node;
  }
  function button(parent, label, action) {
    const node = add(parent, 'button', label);
    node.type = 'button';
    node.onclick = action;
    return node;
  }
  function step(label) {
    const section = add(panel, 'section');
    section.className = 'batch-step';
    add(section, 'h3', label);
    return section;
  }

  panel.replaceChildren();
  button(panel, backLabel, () => leave());
  add(panel, 'h2', 'KI-Massenerfassung');

  const backup = step('1. Produktbestand mit externer KI erweitern');
  add(backup, 'p', 'Der Export enthält auch persönliche Tagebuchdaten, Einstellungen und Fotos. Prüfe den Datenschutz des Anbieters, bevor du die vollständige ZIP weitergibst. NutriTrack sendet nichts automatisch.');
  renderBackup(backup, db, 'Daten für KI exportieren', {ai:true});

  const prompt = step('2. KI-Prompt');
  add(prompt, 'p', 'Integrierter Standardprompt: Version 1.3');
  const status = add(prompt, 'p', 'Prompt wird geladen …');
  status.setAttribute('role', 'status');
  const source = add(prompt, 'p');
  const copy = button(prompt, 'KI-Prompt kopieren', copyPrompt);
  const edit = button(prompt, 'KI-Prompt bearbeiten', () => {
    editing = true;
    details.open = true;
    draw();
    area.focus();
  });
  const reset = button(prompt, 'Standardprompt wiederherstellen', async () => {
    if (standard?.trim() && confirm('Individuelle Anpassung verwerfen und Standardprompt wiederherstellen? Eine vollständige externe Datensicherung wird empfohlen.')) {
      await persist(null);
    }
  });
  const details = add(prompt, 'details');
  add(details, 'summary', 'Vollständigen Prompt anzeigen');
  const area = add(details, 'textarea');
  area.setAttribute('aria-label', 'Universeller KI-Prompt');
  area.rows = 10;
  area.spellcheck = false;
  const save = button(details, 'Speichern', async () => {
    if (!area.value.trim()) {
      status.textContent = 'Der individuelle Prompt darf nicht leer sein.';
      area.focus();
      return;
    }
    await persist(area.value);
  });
  const cancel = button(details, 'Abbrechen', () => {
    editing = false;
    draw();
    edit.focus();
  });

  const guide = step('3. Externe KI verwenden');
  const instructions = add(guide, 'ol');
  for (const instruction of [
    'Daten für KI exportieren und die ZIP extern speichern.',
    'KI-Prompt kopieren.',
    'Eine geeignete externe KI öffnen.',
    'Prompt, Backup und Produkt- beziehungsweise Nährwertbilder übergeben.',
    'Vorgeschlagene Lebensmittel und Nährwerte prüfen.',
    'Übernahme ausdrücklich bestätigen.',
    'Erzeugtes ZIP-Backup herunterladen.',
    'KI-Ergebnis importieren und den angezeigten Inhalt prüfen.'
  ]) add(instructions, 'li', instruction);
  add(guide, 'p', 'Der frühere Arbeitsablauf wurde mit ChatGPT und Claude erprobt. Für Version 1.3 muss die externe KI Bilddateien dekodieren, SHA-256 berechnen sowie ZIP-Dateien erzeugen und prüfen können. Ohne geeignete Optimierung kann sie gültige Originale übernehmen. Produktbilder und Nährwertbilder sind unabhängig voneinander optional. Originalbilder müssen nicht umbenannt werden.');
  add(guide, 'p', 'TEST und PROD getrennt halten. Das Backup enthält den vollständigen Datenbestand. Ändere den Bestand möglichst erst nach der externen Verarbeitung. Falls sich der Bestand inzwischen geändert hat, verwende ein aktuelles Backup als neue Grundlage.');
  add(guide, 'p', 'Die Importgrenze beträgt 512 MiB für die komprimierte und für die entpackte Gesamtgröße.');

  const restore = step('4. KI-Ergebnis prüfen und übernehmen');
  add(restore, 'p', 'Der Import ersetzt alle exportierten Daten einschließlich Tagebuch, Fotos und persönlicher Prompts. Es werden keine einzelnen Produkte zusammengeführt. Bei Änderungen seit dem Export neu exportieren und verarbeiten lassen.');
  const restoreButton = button(restore, 'KI-Ergebnis importieren', () => {
    restoreButton.disabled = true;
    renderRestore(restore, db, {
      ai:true,
      beforeRestore() {
        if (!confirmExit()) return false;
        prompt.inert = true;
        setEditorGuard(()=>{});
        return true;
      },
      beforeReload: () => window.removeEventListener('beforeunload', unload),
      onRestoreError: () => { prompt.inert = false; setEditorGuard(leave); }
    });
    restore.querySelector('input[type=file]').focus();
  });

  let original, standard, custom, editing = false, saving = false;
  const active = () => custom ?? standard;
  const dirty = () => editing && area.value !== active();
  const unload = event => {
    event.preventDefault();
    event.returnValue = '';
  };
  function updateUnloadGuard() {
    window.removeEventListener('beforeunload', unload);
    if (dirty() || saving) window.addEventListener('beforeunload', unload);
  }
  area.oninput = updateUnloadGuard;

  function confirmExit() {
    return !saving && (!dirty() || confirm('Ungespeicherte Prompt-Änderungen verwerfen?'));
  }
  function leave(destination = back) {
    if (!confirmExit()) return;
    window.removeEventListener('beforeunload', unload);
    setEditorGuard(null);
    destination();
  }
  setEditorGuard(leave);

  function draw() {
    const ready = standard !== undefined;
    copy.disabled = !ready;
    edit.disabled = !ready || editing;
    reset.disabled = !ready || custom == null || editing;
    area.disabled = !ready || saving;
    area.readOnly = !editing;
    save.hidden = cancel.hidden = !editing;
    save.disabled = cancel.disabled = saving;
    area.value = active() ?? '';
    details.querySelector('.batch-copy-fallback')?.remove();
    source.textContent = ready ? (custom == null ? 'Aktiv: Standardprompt' : 'Aktiv: individuell angepasster Prompt. Der Standard in Version 1.3 enthält die Ermittlung konkreter Maßeinheiten und kann bei Bedarf wiederhergestellt werden.') : '';
    updateUnloadGuard();
  }
  async function persist(value) {
    if (saving) return;
    saving = true;
    area.disabled = save.disabled = cancel.disabled = true;
    reset.disabled = true;
    updateUnloadGuard();
    try {
      await setSetting(db, setting, value, original);
      original = value;
      custom = value;
      editing = false;
      status.textContent = value === null ? 'Standardprompt wiederhergestellt.' : 'Individueller Prompt gespeichert.';
      saving = false;
      draw();
    } catch {
      saving = false;
      area.disabled = save.disabled = cancel.disabled = false;
      reset.disabled = custom == null || editing;
      updateUnloadGuard();
      status.textContent = 'Die Prompt-Einstellung konnte nicht gespeichert werden. Bitte neu laden.';
    }
  }
  async function copyPrompt() {
    const text = active();
    try {
      await navigator.clipboard.writeText(text);
      if (panel.contains(copy)) status.textContent = 'Aktiver Prompt vollständig kopiert.';
    } catch {
      if (!panel.contains(copy)) return;
      details.open = true;
      let copyArea = area;
      if (editing) {
        copyArea = prompt.querySelector('.batch-copy-fallback') || add(details, 'textarea');
        copyArea.className = 'batch-copy-fallback';
        copyArea.setAttribute('aria-label', 'Aktiver Prompt zum manuellen Kopieren');
        copyArea.readOnly = true;
        copyArea.value = text;
      }
      copyArea.focus();
      copyArea.select();
      status.textContent = 'Automatisches Kopieren nicht verfügbar. Bitte den markierten Prompt manuell kopieren.';
    }
  }

  draw();
  Promise.all([
    fetch(promptUrl).then(response => {
      if (!response.ok) throw Error('Standardprompt nicht verfügbar');
      return response.text();
    }),
    getSetting(db, setting)
  ]).then(([text, stored]) => {
    if (!panel.contains(copy)) return;
    standard = text;
    original = stored;
    custom = typeof stored === 'string' && stored.trim() ? stored : null;
    status.textContent = '';
    draw();
  }).catch(() => {
    if (panel.contains(copy)) status.textContent = 'Der Prompt oder seine Einstellungen konnten nicht geladen werden.';
  });
}
