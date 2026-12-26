import {renderProductImport,renderProductExport} from './product-exchange.js';
import {draftKind,checkDraftMeal,dayId,emptyDay} from './meal-reference.js';
import {field,action} from './kitchen-ui.js';
import {calendarDate,localDate,getDiaryDay,readDiaryStore} from './diary-data.js';
import {previewReference,referenceCardActions} from './pdf.js';
import {helpButton,renderManual} from './manual.js';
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
// Entwürfe und zugehörige Mahlzeiten aus demselben Lesestand.
function openDrafts(db){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['preparations','diary'],'readonly');
  const request=tx.objectStore('preparations').getAll();
  const days=new Map();
  let drafts;
  request.onsuccess=()=>{
   drafts=request.result.filter(row=>row.kind===draftKind);
   for(const {date} of drafts){
    if(days.has(date))continue;
    days.set(date,tx.objectStore('diary').get(dayId(date)));
   }
  };
  tx.onabort=()=>reject(Error('Offene Entwürfe konnten nicht geladen werden.'));
  tx.oncomplete=()=>resolve({drafts,days});
 });
}

async function renderDrafts(panel,db,nav){
 const {drafts,days}=await openDrafts(db);
 add(panel,'h2','Offene Entwürfe ('+drafts.length+')');
 if(!drafts.length)add(panel,'p','Keine offenen Zubereitungen.');
 for(const d of drafts.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))){
  const card=add(panel,'article');card.className='food-card';
  add(card,'h3',d.name||'Ohne Titel');
  const day=days.get(d.date).result;
  try{checkDraftMeal(d,day);}catch(error){add(card,'p',error.message);continue;}
  const meal=(day??emptyDay(d.date)).meals.find(m=>m.id===d.mealId);
  add(card,'p',calendarDate(d.date).toLocaleDateString('de-DE')+' · '+meal.name);
  add(card,'p','Zuletzt geändert am '+new Date(d.updatedAt).toLocaleString('de-DE'));
  action(card,'Fortsetzen',()=>nav.visit({page:'today',date:d.date,mealId:d.mealId,id:d.id,
   view:'draft',collapsed:new Map(),fromDrafts:true}));
  action(card,'Entwurf verwerfen',()=>nav.visit({page:'menu',view:'resetKitchen',id:d.id,
   fromDrafts:true,draftRevision:d.revision})).className='danger-action';
 }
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
 let count='…';
 function link(entry,host=panel,withPath=false){
  const button=add(host,'button',entry.label);
  button.type='button';
  button.className='menu-link';
  if(entry.view==='drafts')add(button,'span',' ('+count+')').className='draft-count';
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
  try{
   count=(await readDiaryStore(db,'preparations')).filter(d=>d.kind===draftKind).length;
  }catch{count='nicht verfügbar';}
  const badge=results.querySelector('.draft-count');
  if(badge)badge.textContent=' ('+count+')';
 }else if(view==='drafts'){
  await renderDrafts(panel,db,nav);
 }else if(view==='productExport'){
  await renderProductExport(panel,db);
 }else if(view==='productImport'){
  renderProductImport(panel,db,nav);
 }else if(view==='aiProduct'){
  const products=(await readDiaryStore(db,'foods')).filter(f=>!f.archived);
  const choice=field(panel,'Lebensmittel','',[
   ['','Neues Produkt'],...products.map(f=>[f.id,[f.name,f.brand,f.variant,f.code].filter(Boolean).join(' · ')])
  ]);
  add(panel,'p','Im Produkteditor die KI-gestützte Nährwerterkennung nutzen. Angaben vor dem Speichern am Etikett prüfen.');
  action(panel,'Produkteditor öffnen',()=>nav.visit({page:'foods',view:'product',id:choice.value||undefined,focusAI:true}));
 }else if(view==='aiMeal'){
  const date=field(panel,'Datum',route.date||localDate(),'date');
  const list=add(panel,'div','');
  async function meals(){
   const selected=date.value;
   list.replaceChildren();
   if(!calendarDate(selected))return;
   try{
    const day=getDiaryDay(await readDiaryStore(db,'diary'),selected);
    if(date.value!==selected)return;
    const meal=field(list,'Mahlzeit',day.meals[0]?.id,day.meals.map(m=>[m.id,m.name]));
    action(list,'Mahlzeit durch KI schätzen',()=>{
     if(date.value===selected&&meal.value)nav.visit({page:'today',date:selected,view:'estimate',mealId:meal.value});
    });
   }catch{add(list,'p','Mahlzeiten konnten nicht geladen werden.');}
  }
  date.onchange=()=>{route.date=date.value;meals();};
  await meals();
 }else if(view==='referenceCard'){
  add(panel,'h2','Referenzkarte');
  previewReference(panel);
  add(panel,'p','Vorschau verkleinert oder vergrößert. Die PDF bei 100 % ohne Seitenanpassung drucken. Kontrollstrecke (100 mm) und Karte nachmessen, dann ausschneiden. Neben das Essen legen und von oben und schräg fotografieren.');
  referenceCardActions(panel);
 }else if(view==='aiHelp'){
  for(const [key,title] of [['single','Produkterfassung'],['batch','Massenerfassung und Prompt'],['estimate','Mahlzeitenschätzung'],['referenceCard','Referenzkarte']]){
   helpButton(add(panel,'h3',title),key);
  }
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
  if(view==='exchange')add(panel,'p','Produkte unabhängig weitergeben und ergänzen. Keine Synchronisierung, keine Tagebucheinträge, keine vollständige Wiederherstellung. Für deine persönliche Sicherung wähle Datensicherung.');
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
