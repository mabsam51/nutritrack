import {topic,helpButton} from './manual.js';
import {renderReports} from './reports.js';
import {renderRecipes} from './recipes.js';
import {createNavigation} from './navigation.js';
import {renderMenu} from './menu.js';
import {localDate} from './diary-data.js';
import {renderDiary} from './diary.js';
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
const main=document.querySelector('#main'),status=document.querySelector('#status');let db,storedTheme,theme='light';const labels={today:'Tagebuch',foods:'Produkte',recipes:'Gerichte & Rezepte',stats:'Statistik',menu:'Menü'};
function themeLabel(){
 return theme==='dark'?'Helles Design aktivieren':'Dunkles Design aktivieren';
}
function syncTheme(){
 document.documentElement.dataset.theme=theme;
 const appearance=main.querySelector('#appearance');
 if(appearance){appearance.textContent=themeLabel();appearance.disabled=false;}
}
async function toggleTheme(event){
 event.currentTarget.disabled=true;
 try{
  const next=theme==='dark'?'light':'dark';
  await setSetting(db,'theme',next,storedTheme);
  storedTheme=next;
  theme=next;
 }catch{status.textContent='Einstellung konnte nicht gespeichert werden. Bitte neu laden.';}
 finally{syncTheme();}
}
syncTheme();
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
function render(route,controls){
 const {page}=route;
 for(const b of document.querySelectorAll('nav button')){
  if(b.dataset.page===page)b.setAttribute('aria-current','page');
  else b.removeAttribute('aria-current');
 }
 const title=document.createElement('h1'),panel=document.createElement('section');
 title.textContent=labels[page];
 panel.className='panel';
 main.replaceChildren(...(page==='today'?[panel]:[title,panel]));
 const nav=controls(panel);
 const bar=document.querySelector('.travel');
 bar.querySelector('.manual-info')?.remove();
 helpButton(bar,()=>topic(route,panel));
 if(!db){panel.textContent='Lokale Datenbank noch nicht bereit.';return;}
 if(page==='recipes')return renderRecipes(panel,db,route,nav);
 if(page==='foods')return renderFoods(panel,db,route,nav);
 if(page==='today')return renderDiary(panel,db,route,nav);
 if(page==='menu')return renderMenu(panel,db,route,nav,{build,environment,themeLabel,toggleTheme});
 if(page==='stats')return renderReports(panel,db,route);
}

const navigation=createNavigation(render,setEditorGuard,()=>leaveEditor);
for(const button of document.querySelectorAll('nav button')){
 button.onclick=()=>{
  const page=button.dataset.page;
  navigation.visit(page==='today'?{page,date:localDate()}:{page});
 };
}
navigation.visit({page:'today',date:localDate()});
try{
 if(build!=='0.4.6-b002')throw Error('Anwendungsdateien stammen aus verschiedenen Ständen. Bitte alle Fenster schließen und Aktualisierung prüfen.');
 db=await openDatabase();document.documentElement.dataset.density=(await getSetting(db,'density'))==='compact'?'compact':'standard';storedTheme=await getSetting(db,'theme');theme=storedTheme==='dark'?'dark':'light';syncTheme();status.textContent='DB bereit';navigation.refresh()}catch(e){status.textContent='Lokaler Speicher nicht verfügbar. '+e.message;console.error(e)}if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{console.error(e);status.textContent+=' · Offline-Einrichtung fehlgeschlagen'})}
