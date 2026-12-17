import {renderToleranceSettings} from './tolerance-settings.js';
import {renderVersionHistory} from './version-history.js';
import {targetMenu} from './targets.js';
import {renderBackup,estimateBackup} from './backup.js';
import {renderRestore} from './restore.js';
import {renderStorage,renderOptimization} from './storage.js';
import {renderImageMaintenance} from './image-maintenance.js';
import {getSetting} from './database.js';
import {formatBytes} from './image-optimization.js';
import {renderArchive} from './archive.js';

const groups={
 goals:['Nährwertziele',{profiles:'Zielprofile verwalten',profile:'Neues Zielprofil'}],
 backup:['Datensicherung',{export:'Datensicherung erstellen',restore:'Datensicherung wiederherstellen',status:'Sicherungsstatus'}],
 storage:['Speicherverwaltung',{usage:'Speicherübersicht',optimization:'Bildoptimierung'}],
 archive:['Archiv',{archivedFoods:'Archivierte Lebensmittel',archivedProfiles:'Archivierte Zielprofile'}],
 settings:['Einstellungen',{nutrition:'Ernährungs- und Trainingsziel',theme:'Erscheinungsbild',about:'App-Informationen',versions:'Versionshistorie'}]
};

function add(parent,tag,text){
 const node=document.createElement(tag);
 node.textContent=text;
 parent.append(node);
 return node;
}
export async function renderMenu(panel,db,route,nav,app){
 panel.classList.add('management');
 const {view}=route;
 const open=view=>nav.visit({page:'menu',view});
 function link(view,title){
  const button=add(panel,'button',title);
  button.className='menu-link';
  button.onclick=()=>open(view);
 }
 if(!view){
  for(const [name,[label]] of Object.entries(groups))link(name,label);
 }else if(view==='archive'||view==='archivedFoods'||view==='archivedProfiles'){
  await renderArchive(panel,db,route,nav);
 }else if(groups[view]){
  const [title,items]=groups[view];
  add(panel,'h2',title);
  for(const [key,label] of Object.entries(items))link(key,label);
 }else if(view==='profiles'||view==='profile'){
  await targetMenu(panel,db,route,nav);
 }else if(view==='export'){
  renderBackup(panel,db);
 }else if(view==='restore'){
  renderRestore(panel,db,{
   beforeRestore:()=>nav.guard(()=>{}),
   onRestoreError:()=>nav.guard(null)
  });
 }else if(view==='status'){
  add(panel,'h2','Sicherungsstatus');
  const last=await getSetting(db,'lastBackupExport');
  add(panel,'p',last?'Letzter erstellter Export am '+new Date(last).toLocaleString('de-DE'):'Noch kein Export vermerkt.');
  add(panel,'p','Die externe Ablage der ZIP-Datei bitte selbst prüfen.');
  const estimate=await estimateBackup(db);
  add(panel,'p',estimate.message+' · Geschätzter entpackter Umfang '+formatBytes(estimate.bytes)+'.');
 }else if(view==='usage'){
  await renderStorage(panel,db);
 }else if(view==='optimization'){
  renderOptimization(panel,db,nav.guard);
  renderImageMaintenance(panel,db);
 }else if(view==='nutrition'){
  await renderToleranceSettings(panel,db,nav);
 }else if(view==='theme'){
  add(panel,'h2','Erscheinungsbild');
  const toggle=add(panel,'button',app.themeLabel());
  toggle.id='appearance';
  toggle.onclick=app.toggleTheme;
 }else if(view==='versions'){
  await renderVersionHistory(panel,route,app);
 }else if(view==='about'){
  add(panel,'h2','App-Informationen');
  add(panel,'p','NutriTrack · '+app.build);
  add(panel,'p','Umgebung · '+app.environment);
 }
 nav.restore();
}
