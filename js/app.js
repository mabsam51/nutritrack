import {renderDiary} from './diary.js';
import {renderRestore} from './restore.js';
import {renderBackup} from './backup.js';
import {renderStorage} from './storage.js';
import {renderFoods} from './foods.js';
import {openDatabase,getSetting,setSetting} from './database.js';
const {version,build,detectEnvironment}=NutriTrackBuild;
const {name:environment}=detectEnvironment(location.href);
if(environment!=='PROD'){
 const badge=document.querySelector('#environment-badge');
 badge.textContent=environment;
 badge.hidden=false;
}
const main=document.querySelector('#main'),status=document.querySelector('#status');let db,theme='light',page='today';const labels={today:'Heute',foods:'Produkte',recipes:'Rezepte',stats:'Statistik',menu:'Menü'};const descriptions={foods:'Lebensmitteldatenbank, Bilder und KI-Erkennung.',recipes:'Rezeptverwaltung und Zubereitungen folgen.',stats:'Ernährungsberichte und Auswertungen folgen.'};
const toggle=document.querySelector('#theme-toggle');function syncTheme(){document.documentElement.dataset.theme=theme;toggle.textContent=theme==='dark'?'☀':'☾';toggle.setAttribute('aria-label',theme==='dark'?'Helles Design aktivieren':'Dunkles Design aktivieren');toggle.title=toggle.getAttribute('aria-label');toggle.disabled=!db;}toggle.onclick=async()=>{toggle.disabled=true;try{const next=theme==='dark'?'light':'dark';await setSetting(db,'theme',next);theme=next;}catch{status.textContent='Einstellung konnte nicht gespeichert werden'}finally{syncTheme()}};syncTheme();
function renderUpdate(panel){const p=document.createElement('p');p.textContent='Version '+version+' · Build '+build+' · Umgebung '+environment;panel.append(p);const update=document.createElement('button');update.textContent='Auf Aktualisierung prüfen';update.onclick=async()=>{try{const reg=await navigator.serviceWorker.getRegistration();if(!reg)throw Error('Offline-Dienst nicht verfügbar');await reg.update();if(reg.installing){status.textContent='Update wird vorbereitet. Bitte kurz warten und erneut prüfen.';return}if(reg.waiting){status.textContent='Update bereit. Bitte Änderungen speichern, alle NutriTrack-Fenster schließen und die App erneut öffnen.';return}location.reload()}catch(e){status.textContent='Updateprüfung fehlgeschlagen: '+e.message}};panel.append(update)}
let leaveEditor = null;
function setEditorGuard(guard) { leaveEditor = guard; }
function render(){document.querySelectorAll('nav button').forEach(b=>{if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});main.replaceChildren();const h=document.createElement('h1');h.textContent=labels[page];main.append(h);const panel=document.createElement('section');panel.className='panel';main.append(panel);if(page==='foods'){renderFoods(panel,db,{},setEditorGuard)}else if(page==='today'){renderDiary(panel,db,setEditorGuard,renderUpdate)}else if(page==='menu'){const showBackupCapacity=renderBackup(panel,db,undefined,{sharedAnalysis:true});renderRestore(panel,db);renderStorage(panel,db,showBackupCapacity);renderUpdate(panel)}else{panel.textContent=descriptions[page]}}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 const target=b.dataset.page;
 const navigate=()=>{setEditorGuard(null);page=target;render();};
 if(leaveEditor)leaveEditor(target==='foods'&&page==='foods'?undefined:navigate);
 else navigate();
});render();try{db=await openDatabase();theme=(await getSetting(db,'theme'))==='dark'?'dark':'light';syncTheme();status.textContent='Lokale Datenbank bereit';render()}catch(e){status.textContent='Lokaler Speicher nicht verfügbar';console.error(e)}if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{console.error(e);status.textContent+=' · Offline-Einrichtung fehlgeschlagen'})}
