import {targetMenu} from './targets.js';
import {renderDiary} from './diary.js';
import {renderRestore} from './restore.js';
import {renderBackup} from './backup.js';
import {renderStorage} from './storage.js';
import {renderFoods} from './foods.js';
import {openDatabase,getSetting,setSetting} from './database.js';
const {build,detectEnvironment}=NutriTrackBuild;
document.querySelector('#build-id').textContent=build;
const {name:environment}=detectEnvironment(location.href);
if(environment!=='PROD'){
 const badge=document.querySelector('#environment-badge');
 badge.textContent=environment;
 badge.hidden=false;
}
const main=document.querySelector('#main'),status=document.querySelector('#status');let db,theme='light',page='today';const labels={today:'Heute',foods:'Produkte',recipes:'Rezepte',stats:'Statistik',menu:'Menü'};const descriptions={foods:'Lebensmitteldatenbank, Bilder und KI-Erkennung.',recipes:'Rezeptverwaltung und Zubereitungen folgen.',stats:'Ernährungsberichte und Auswertungen folgen.'};
const toggle=document.querySelector('#theme-toggle');function syncTheme(){document.documentElement.dataset.theme=theme;toggle.textContent=theme==='dark'?'☀':'☾';toggle.setAttribute('aria-label',theme==='dark'?'Helles Design aktivieren':'Dunkles Design aktivieren');toggle.title=toggle.getAttribute('aria-label');toggle.disabled=!db;}toggle.onclick=async()=>{toggle.disabled=true;try{const next=theme==='dark'?'light':'dark';await setSetting(db,'theme',next);theme=next;}catch{status.textContent='Einstellung konnte nicht gespeichert werden'}finally{syncTheme()}};syncTheme();
const update = document.querySelector('#check-update');
const updateStatus = document.querySelector('#update-status');
let leaveEditor = null;
let checkingUpdate = false;
let updateStatusTimer;
let stopWatchingUpdate;

function setEditorGuard(guard) {
 leaveEditor = guard;
 update.disabled = Boolean(guard) || checkingUpdate;
}

function showUpdateStatus(message, duration) {
 clearTimeout(updateStatusTimer);
 updateStatus.textContent = message;
 if (duration) {
  updateStatusTimer = setTimeout(() => { updateStatus.textContent = ''; }, duration);
 }
}

function showUpdateFailure() {
 showUpdateStatus(navigator.onLine ? 'Aktualisierung konnte nicht geprüft werden.' : 'Keine Internetverbindung.', 10000);
}

function watchUpdate(worker) {
 function showState() {
  switch (worker.state) {
   case 'installing':
    showUpdateStatus('Update wird vorbereitet. Bitte kurz warten und erneut prüfen.');
    break;
   case 'installed':
    showUpdateStatus('Eine neue Version ist verfügbar. Bitte Änderungen speichern, alle NutriTrack-Fenster schließen und die App erneut öffnen.');
    break;
   case 'redundant':
    stopWatchingUpdate();
    showUpdateFailure();
    break;
   case 'activating':
   case 'activated':
    stopWatchingUpdate();
    showUpdateStatus('');
    break;
  }
 }
 stopWatchingUpdate = () => {
  worker.removeEventListener('statechange', showState);
  stopWatchingUpdate = undefined;
 };
 worker.addEventListener('statechange', showState);
 showState();
}

update.onclick = async () => {
 if (leaveEditor || checkingUpdate) return;
 checkingUpdate = update.disabled = true;
 stopWatchingUpdate?.();
 showUpdateStatus('Auf Aktualisierung wird geprüft …');
 try {
  if (!navigator.onLine) { showUpdateFailure(); return; }
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) throw Error('Offline-Dienst nicht verfügbar');
  const pending = reg.installing || reg.waiting;
  if (pending) { watchUpdate(pending); return; }

  const active = reg.active;
  let found = false;
  let discovered;
  const capture = () => {
   found = true;
   discovered = reg.installing;
  };
  reg.addEventListener('updatefound', capture);
  try {
   await reg.update();
  } finally {
   reg.removeEventListener('updatefound', capture);
  }
  const worker = reg.installing || reg.waiting || discovered;
  if (worker) watchUpdate(worker);
  else if (!navigator.onLine || found || !active || reg.active !== active) showUpdateFailure();
  else showUpdateStatus('Deine Version ist auf dem neuesten Stand.', 5000);
 } catch {
  showUpdateFailure();
 } finally {
  checkingUpdate = false;
  update.disabled = Boolean(leaveEditor);
 }
};
function render(){document.querySelectorAll('nav button').forEach(b=>{if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});main.replaceChildren();const h=document.createElement('h1');h.textContent=labels[page];main.append(h);const panel=document.createElement('section');panel.className='panel';main.append(panel);if(page==='foods'){renderFoods(panel,db,{},setEditorGuard)}else if(page==='today'){renderDiary(panel,db,setEditorGuard)}else if(page==='menu'){if(db)targetMenu(panel,db,setEditorGuard,render);const showBackupCapacity=renderBackup(panel,db,undefined,{sharedAnalysis:true});renderRestore(panel,db);renderStorage(panel,db,showBackupCapacity)}else{panel.textContent=descriptions[page]}}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 const target=b.dataset.page;
 const navigate=()=>{setEditorGuard(null);page=target;render();};
 if(leaveEditor)leaveEditor(target==='foods'&&page==='foods'?undefined:navigate);
 else navigate();
});render();try{db=await openDatabase();theme=(await getSetting(db,'theme'))==='dark'?'dark':'light';syncTheme();status.textContent='Lokale Datenbank bereit';render()}catch(e){status.textContent='Lokaler Speicher nicht verfügbar';console.error(e)}if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{console.error(e);status.textContent+=' · Offline-Einrichtung fehlgeschlagen'})}
