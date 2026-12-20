import {renderManual} from './manual.js';
import {renderBatchImport} from './ai-batch.js';
import {categories} from './kitchen-ui.js';
import {renderDataReset,resetViews} from './data-reset.js';
import {renderToleranceSettings} from './tolerance-settings.js';
import {renderVersionHistory} from './version-history.js';
import {targetMenu} from './targets.js';
import {renderBackup,estimateBackup} from './backup.js';
import {renderRestore} from './restore.js';
import {renderStorage,renderOptimization} from './storage.js';
import {renderImageMaintenance} from './image-maintenance.js';
import {getSetting,setSetting} from './database.js';
import {formatBytes} from './image-optimization.js';
import {renderImageExport} from './image-export.js';
import {renderArchive} from './archive.js';

import {menuChildren,menuPath,searchMenu} from './menu-directory.js';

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
 if(view){
  const breadcrumb=add(panel,'div','');
  breadcrumb.className='menu-path';
  breadcrumb.setAttribute('role','navigation');
  breadcrumb.setAttribute('aria-label','Menüpfad');
  const path=menuPath(view);
  if(route.id!=null && ['archivedFoods','archivedProfiles','archivedRecipes'].includes(view)){
   path.push({label:'Details'});
  }
  path.forEach(({view:level,label},index)=>{
   if(index){
    const separator=add(breadcrumb,'span','›');
    separator.setAttribute('aria-hidden','true');
   }
   if(index===path.length-1)add(breadcrumb,'strong',label).setAttribute('aria-current','page');
   else{
    const button=add(breadcrumb,'button',label);
    button.type='button';
    button.onclick=()=>open(level);
   }
  });
 }
 function link(entry,host=panel,withPath=false){
  const button=add(host,'button',entry.label);
  button.type='button';
  button.className='menu-link';
  button.onclick=()=>open(entry.view);
  if(withPath){
   button.classList.add('menu-search-result');
   add(button,'small',menuPath(entry.view).map(item=>item.label).join(' › '));
  }
 }
 if(!view){
  const label=add(panel,'label','Menü durchsuchen');
  const input=add(label,'input','');
  input.type='search';
  input.value=route.menuQuery??'';
  const results=add(panel,'div','');
  results.className='management';
  const draw=()=>{
   route.menuQuery=input.value;
   results.replaceChildren();
   const searching=Boolean(input.value.trim());
   const entries=searching?searchMenu(input.value):menuChildren();
   for(const entry of entries)link(entry,results,searching);
   if(!entries.length)add(results,'p','Keine passende Funktion gefunden.').setAttribute('role','status');
  };
  input.oninput=draw;
  draw();
 }else if(view==='manual'){
  renderManual(panel,route);
 }else if(view==='batch'){
  renderBatchImport(add(panel,'div',''),db,()=>open(undefined),nav.guard,'Zurück zum Menü');
 }else if(view==='vessels'){
  await categories(panel,db,nav);
 }else if(view==='archive'||view==='archivedRecipes'||view==='archivedFoods'||view==='archivedProfiles'){
  await renderArchive(panel,db,route,nav);
 }else if(menuChildren(view).length){
  add(panel,'h2',menuPath(view).at(-1).label);
  if(view==='backup')add(panel,'p','Schütze deine persönlichen Daten vor Verlust. Sichere den vollständigen Bestand extern oder stelle ihn aus einer ZIP-Datei wieder her.');
  for(const entry of menuChildren(view))link(entry);
 }else if(view==='profiles'||view==='profile'){
  await targetMenu(panel,db,route,nav);
 }else if(view==='export'){
  renderBackup(panel,db);
 }else if(view==='restore'){
  renderRestore(panel,db,{
   beforeRestore:()=>nav.guard(()=>{}),
   onRestoreError:()=>nav.guard(null)
  });
 }else if(Object.hasOwn(resetViews,view)){
  await renderDataReset(panel,db,route,nav);
 }else if(view==='imageExport'){
  await renderImageExport(panel,db,nav);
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
  let previous=await getSetting(db,'density');
  const select=add(add(panel,'label','Darstellungsdichte'),'select','');
  select.setAttribute('aria-label','Darstellungsdichte');
  for(const [id,title] of [['standard','Standard'],['compact','Kompakt']])add(select,'option',title).value=id;
  select.value=previous==='compact'?'compact':'standard';
  select.onchange=async()=>{
   select.disabled=true;
   try{
    await setSetting(db,'density',select.value,previous);
    document.documentElement.dataset.density=previous=select.value;
   }catch(error){select.value=previous??'standard';alert(error.message);}
   finally{select.disabled=false;}
  };
 }else if(view==='versions'){
  await renderVersionHistory(panel,route,app);
 }else if(view==='about'){
  add(panel,'h2','App-Informationen');
  add(panel,'p','NutriTrack · '+app.build);
  add(panel,'p','Umgebung · '+app.environment);
 }
 nav.restore();
}
