import {equal} from './snapshot-equality.js';
import {workerRequest} from './safety-worker-client.js';
import {createInternalBackup,inspectInternalBackup} from './internal-backup.js';
import {buildBackupFromSnapshot,readBackupSnapshot} from './backup.js';
import {writeContext} from './database.js';
import {inspectBackup} from './restore.js';
import {eligibleHistory,options,planReset} from './data-reset-plan.js';
import {modes,presets} from './tolerance.js';
import {matchesFoodQuery} from './foods.js';
import {formatBytes} from './image-optimization.js';

function node(parent,tag,text){
 const element=document.createElement(tag);
 if(text!=null)element.textContent=text;
 parent.append(element);
 return element;
}
function button(parent,label,click){
 const element=node(parent,'button',label);
 element.type='button';
 element.onclick=click;
 return element;
}
function input(parent,label,type){
 const wrap=node(parent,'label',label+' ');
 const element=node(wrap,'input');
 element.type=type;
 element.setAttribute('aria-label',label);
 return element;
}
function choices(parent,label,items){
 const select=node(node(parent,'label',label+' '),'select');
 select.setAttribute('aria-label',label);
 for(const [value,title] of items)node(select,'option',title).value=value;
 return select;
}
const names={
 foods:'Lebensmittel',nutrients:'Nährwertversionen',images:'Bilder',recipes:'Rezepte',
 recipeVersions:'Rezeptversionen',preparations:'Zubereitungen',mealTemplates:'Mahlzeitenvorlagen',
 diary:'Tagebuch',targets:'Ziele und Tageszielwerte',categories:'Kategorien',settings:'Einstellungen',
 importQueue:'Importwarteschlange',backups:'Interne Sicherungen'
};
export const resetViews={
 resetKitchen:'Küchendaten',resetDiary:'Tagebuch',resetFoods:'Lebensmittel',resetHistory:'Historien',
 resetProfiles:'Zielprofile',resetSettings:'Einstellungen zurücksetzen',resetFactory:'Werkseinstellungen'
};

function save({blob,name}){
 const url=URL.createObjectURL(blob),link=node(document.body,'a');
 link.href=url;
 link.download=name;
 link.click();
 link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60_000);
}

function listPicker(host,inventory,initial=[]){
 const query=input(host,'Auswahl durchsuchen','search');
 const filter=choices(host,'Produktstatus',[['all','Alle'],['active','Aktive'],['archived','Archivierte']]);
 const list=node(host,'div');
 const selected=new Set(initial);
 const update=()=>{
  list.replaceChildren();
  for(const entry of inventory()){
   if(filter.value==='active'&&entry.food.archived||filter.value==='archived'&&!entry.food.archived)continue;
   if(!matchesFoodQuery(entry.food,query.value,{includeVariant:true}))continue;
   const checkbox=input(list,entry.label,'checkbox');
   checkbox.checked=selected.has(entry.id);
   checkbox.onchange=()=>checkbox.checked?selected.add(entry.id):selected.delete(entry.id);
  }
  if(!list.childElementCount)node(list,'p','Keine passenden Datensätze.');
 };
 query.oninput=filter.onchange=update;
 return {update,reset:()=>{selected.clear();update();},ids:()=>[...selected]};
}

function selectionUI(host,before,route){
 const {view,id}=route;
 if(view==='resetKitchen'){
  if(route.fromDrafts){
   const draft=before.preparations.find(d=>d.kind==='preparation-draft-v1'&&d.id===id);
   if(!draft||draft.revision!==route.draftRevision)throw Error('Der Entwurf wurde inzwischen geändert oder entfernt. Bitte die Übersicht erneut öffnen.');
   node(host,'p','Entwurf verwerfen · '+draft.date+' · '+(draft.name||'Ohne Titel'));
   return ()=>({area:'kitchen',id});
  }
  const items=before.categories.filter(row=>['vessel','recipe-category'].includes(row.kind));
  for(const r of before.recipes)if(r.kind==='recipe-v1'&&(!r.archived||id===r.id))items.push(r);
  for(const d of before.preparations)if(d.kind==='preparation-draft-v1')items.push({...d,name:d.date+' · '+(d.name||'Ohne Titel')});
  const select=choices(host,'Eintrag',[['','Bitte wählen'],...items.map(r=>[r.id,(r.kind==='vessel'?'Gefäß':r.kind==='recipe-category'?'Kategorie':r.kind==='recipe-v1'?'Rezept':'Entwurf verwerfen')+' · '+r.name])]);
  if(id)select.value=id;
  return ()=>({area:'kitchen',id:select.value});
 }
 if(view==='resetDiary'){
  const mode=choices(host,'Umfang',[['day','Einzelner Tag'],['range','Zeitraum'],['all','Gesamtes Tagebuch']]);
  const dates=node(host,'div');
  const start=input(dates,'Von','date'),end=input(dates,'Bis','date');
  const sync=()=>{dates.hidden=mode.value==='all';end.parentElement.hidden=mode.value!=='range';};
  mode.onchange=sync;
  sync();
  return ()=>({area:'diary',all:mode.value==='all',start:start.value,end:mode.value==='range'?end.value:start.value});
 }
 if(view==='resetSettings'){
  const setting=choices(host,'Einstellung',Object.entries(options));
  const replacement=choices(host,'Standardziel bei aktiver individueller Matrix',[['','Bitte wählen'],...Object.keys(presets).map(key=>[key,modes[key]])]);
  replacement.parentElement.hidden=true;
  setting.onchange=()=>replacement.parentElement.hidden=setting.value!=='matrix';
  return ()=>({area:'settings',option:setting.value,replacement:replacement.value});
 }
 if(view==='resetFactory')return ()=>({area:'factory'});
 if(view==='resetProfiles'){
  const profiles=before.targets.filter(row=>row.kind==='nz-profile-v1');
  const picker=listPicker(host,()=>profiles.map(row=>({id:row.id,food:row,label:row.name+(row.isDefault?' · Standard':'')})),id?[id]:[]);
  picker.update();
  const all=input(host,'Alle Zielprofile auswählen','checkbox');
  const replacement=choices(host,'Neue Standardzuordnung, falls betroffen',[['','Bitte wählen'],['none','Ohne Standardprofil'],
   ...profiles.filter(row=>!row.archived&&!row.isDefault).map(row=>[row.id,row.name])]);
  return ()=>({area:'profiles',all:all.checked,ids:picker.ids(),replacement:replacement.value});
 }
 if(view==='resetFoods'){
  const selection=route.selection??before.foods.filter(f=>f.id===id);
  for(const f of selection)node(host,'p',[f.code,f.name,f.brand,f.variant,f.pack].filter(Boolean).join(' · '));
  for(const group of route.warnings??[])node(host,'strong','Achtung: Ganze Duplikatgruppe ausgewählt – '+group);
  node(host,'p','Gespeicherte Zutaten, Buchungen und benötigte Bilder bleiben erhalten.');
  return ()=>{
   if(selection.some(f=>!equal(f,before.foods.find(x=>x.id===f.id))))throw Error('Produkte inzwischen geändert. Bitte Auswahl erneut prüfen.');
   const ids=new Set(selection.map(f=>f.id));
   if(!ids.size||ids.size!==selection.length)throw Error('Keine eindeutige Produktauswahl.');
   return {area:'foods',all:ids.size===before.foods.length,ids:[...ids]};
  };
 }
 const type=choices(host,'Historie',[['PROD','Produktbilder'],['NW','Nährwertbilder'],['nutrients','Nährwertversionen']]);
 if(route.historyType)type.value=route.historyType;
 const from=input(host,'Historie ab (optional)','date'),to=input(host,'Historie bis (optional)','date');
 const foods=new Map(before.foods.map(row=>[row.id,row]));
 const eligible=()=>eligibleHistory(before,type.value).filter(row=>{
  if(!from.value&&!to.value)return true;
  const date=typeof row.createdAt==='string'?row.createdAt.slice(0,10):'';
  return date&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))&&
   new Date(date).toISOString().slice(0,10)===date&&(!from.value||date>=from.value)&&(!to.value||date<=to.value);
 });
 const picker=listPicker(host,()=>eligible().map(row=>{
  const food=foods.get(row.foodId)??{};
  return {id:row.id,food,label:[food.name??'Unbekanntes Lebensmittel',row.version?'V'+row.version:null,row.createdAt,row.id].filter(Boolean).join(' · ')};
 }),route.selectedImages);
 picker.update();
 type.onchange=from.onchange=to.onchange=picker.reset;
 const all=input(host,'Alle Versionen im gewählten Umfang auswählen','checkbox');
 return ()=>{
  if(from.value&&to.value&&from.value>to.value)throw Error('Ungültiger Zeitraum.');
  const complete=all.checked&&!from.value&&!to.value;
  return {area:'history',type:type.value,all:complete,ids:all.checked?eligible().map(row=>row.id):picker.ids()};
 };
}

export async function renderDataReset(panel,db,route,nav){
 const {view}=route;
 if(view==='resetFoods'&&!route.id&&!route.selection)return nav.fallback({page:'foods',list:{manage:true}});
 const backToProducts=success=>{
  const list={...route.list};
  if(success)list.selected=[];
  nav.fallback({page:'foods',list,scroll:list.scroll,message:success?'Auswahl gelöscht. Historische Daten bleiben erhalten.':''});
 };
 const generation=writeContext(db);
 const before=await readBackupSnapshot(db,{includeInternal:true});
 if(!panel.isConnected)return;
 panel.classList.add('data-reset');
 const environment=NutriTrackBuild.detectEnvironment(location.href);
 node(panel,'h2',resetViews[view]);
 node(panel,'p','Umgebung: '+environment.name+'. Änderungen werden erst nach Prüfung und ausdrücklicher Bestätigung ausgeführt.');
 const cancelList=route.list&&button(panel,'Zurück zur Produktauswahl',()=>backToProducts(false));
 const controls=node(panel,'fieldset');
 node(controls,'legend','Umfang auswählen');
 const selection=selectionUI(controls,before,route);
 const review=node(panel,'section');
 review.className='management';
 const status=node(panel,'p');
 status.setAttribute('role','status');
 const check=button(panel,'Umfang prüfen',async()=>{
  check.disabled=true;
  try{
   if(environment.name==='UNKNOWN')throw Error('Umgebung nicht eindeutig bestimmbar. Vorgang gesperrt.');
   const chosen=selection();
   let standardPrompt;
   if(chosen.area==='settings'&&['all','prompt'].includes(chosen.option)&&before.settings.some(row=>row.id==='aiBatchPrompt')){
    const response=await fetch(new URL('../docs/KI_MASSENERFASSUNG_PROMPT.md',import.meta.url));
    if(!response.ok||!(standardPrompt=await response.text()).trim())throw Error('Standardprompt konnte nicht geprüft werden.');
    if(!panel.isConnected)return;
   }
   const plan=planReset(before,chosen);
   if(chosen.area==='foods'&&plan.after.settings.some(row=>typeof row.id==='string'&&row.id.startsWith('deletedFood:')&&!before.settings.includes(row))){
    // Verify that the new evidence (including retained photos) can still
    // be backed up and restored within both limits. No ZIP is persisted.
    status.textContent='Sicherbarkeit der historischen Grundlagen wird geprüft …';
    const {backups,...data}=plan.after;
    const candidate=await buildBackupFromSnapshot(data,db.version);
    await inspectBackup(db,candidate.blob);
    if(!panel.isConnected)return;
   }
   renderReview(plan,standardPrompt);
   controls.disabled=true;
   check.disabled=true;
   status.textContent='';
  }catch(error){check.disabled=false;status.textContent=error.message;}
 });
 function renderReview(plan,standardPrompt){
  node(review,'h3','Vorschau · Sicherheitsstufe '+plan.level);
  if(plan.level===2)node(review,'p','Eine vollständige externe Datensicherung wird empfohlen.');
  if(standardPrompt){
   for(const [label,text] of [['Individueller Prompt',before.settings.find(row=>row.id==='aiBatchPrompt')?.value],['Integrierter Standardprompt',standardPrompt]]){
    const detail=node(review,'details');
    node(detail,'summary',label);
    const field=node(detail,'textarea');
    field.setAttribute('aria-label',label);
    field.readOnly=true;
    field.value=typeof text==='string'?text:'Individueller Prompt ist kein Text.';
   }
  }
  if(plan.reset)node(review,'p','Alle 13 Speicherbereiche werden in einer Transaktion zurückgesetzt. Anwendung, externe Dateien und öffentliche Versionshistorie bleiben erhalten.');
  const details=node(review,'details');
  node(details,'summary','Betroffene Datensätze');
  for(const item of plan.changes){
   node(review,'p',names[item.name]+': '+item.removed.length+' entfernt, '+item.modified.length+' geändert, '+item.created.length+' neu.');
   node(details,'p',names[item.name]+': '+[...item.removed,...item.modified,...item.created].map(row=>row.name??row.id).join(', '));
  }
  if(plan.reset)node(review,'p','Der alte technische Generationsdatensatz wird entfernt. Eine neue Generation wird angelegt.');
  else node(review,'p','Nicht aufgeführte Daten und interne Sicherungen bleiben erhalten.');
  const backupBox=node(review,'div');
  backupBox.className='management';
  let pending=false,approvedBackup=false,approvedInternal=false;
  const needsInternal=plan.reset&&before.backups.length>0;
  const external=input(backupBox,'Die geprüfte vollständige Sicherung ist extern gespeichert.','checkbox');
  external.parentElement.hidden=plan.level<3;
  external.disabled=true;
  if(plan.level>=3){
   node(backupBox,'p','Eine vollständige gültige Sicherung aus dieser Umgebung ist erforderlich. Wähle eine vorhandene Datei oder erstelle eine neue.');
   const file=input(backupBox,'Vorhandene Sicherung','file');
   file.accept='.zip,application/zip';
   const download=button(backupBox,'Geprüfte Sicherung herunterladen',()=>{});
   download.hidden=true;
   const make=button(backupBox,'Vollständige Sicherung erzeugen und prüfen',()=>authorize(true));
   file.onchange=()=>authorize(false);
   async function authorize(create){
    if(pending)return;
    const {backups,...exported}=before;
    external.checked=approvedBackup=false;
    external.disabled=true;
    pending=download.hidden=make.disabled=file.disabled=true;
    sync();
    try{
     if(environment.name==='UNKNOWN')throw Error('Umgebung nicht eindeutig bestimmbar.');
     const generated=create?await buildBackupFromSnapshot(exported,db.version):null;
     const chosen=generated?.blob??file.files?.[0];
     if(!chosen)throw Error('Bitte eine Sicherungsdatei auswählen.');
     const {data,manifest}=await inspectBackup(db,chosen);
     const declaredName=generated?.name??file.files[0].name;
     const named=/^NutriTrack_(PROD|TEST|DEV|UNKNOWN)_/.exec(declaredName)?.[1];
     if(manifest.sourceEnvironment!==environment.name||manifest.sourceAddress!==environment.address||
      named&&named!==environment.name)throw Error('Sicherung stammt nicht eindeutig aus dieser Umgebung.');
     await workerRequest({operation:'compare',before:exported,backup:data});
     if(!panel.isConnected)return;
     status.textContent='Vollständige Sicherung geprüft. Bitte externe Ablage bestätigen.';
     if(generated){
      download.hidden=false;
      download.onclick=()=>save(generated);
     }
     external.disabled=false;
     approvedBackup=true;
    }catch(error){status.textContent=error.message;}
    finally{pending=make.disabled=file.disabled=false;sync();}
   }
  }
  let internalConfirmed;
  if(needsInternal){
   node(backupBox,'p','Interne Sicherungen vorhanden. Sie benötigen ein eigenes verlustfrei geprüftes Archiv.');
   const download=button(backupBox,'Geprüfte interne Sicherung herunterladen',()=>{});
   download.hidden=true;
   const externalFile=input(backupBox,'Extern gespeichertes internes Archiv erneut öffnen','file');
   externalFile.accept='.zip,application/zip';
   externalFile.disabled=true;
   internalConfirmed=input(backupBox,'Die geprüfte interne Sicherung ist separat extern gespeichert.','checkbox');
   internalConfirmed.disabled=true;
   internalConfirmed.onchange=()=>sync();
   async function verifyInternal(file){
    const data=await inspectInternalBackup(file,environment.name);
    await workerRequest({operation:'compareInternal',before:before.backups,backup:data});
   }
   const makeInternal=button(backupBox,'Interne Sicherungen separat sichern und prüfen',async()=>{
    if(pending)return;
    pending=true;
    makeInternal.disabled=download.hidden=internalConfirmed.disabled=externalFile.disabled=true;
    internalConfirmed.checked=approvedInternal=false;
    externalFile.value='';
    sync();
    try{
     if(environment.name==='UNKNOWN')throw Error('Umgebung nicht eindeutig bestimmbar.');
     const archive=await createInternalBackup(before.backups,environment.name);
     await verifyInternal(archive.blob);
     download.onclick=()=>save(archive);
     download.hidden=externalFile.disabled=false;
     status.textContent='Interne Sicherungen verlustfrei geprüft. Bitte außerhalb der App speichern und gespeicherte Datei erneut öffnen.';
    }catch(error){status.textContent='Werksreset gesperrt: '+error.message;}
    finally{pending=makeInternal.disabled=false;sync();}
   });
   externalFile.onchange=async()=>{
    if(pending)return;
    pending=externalFile.disabled=makeInternal.disabled=internalConfirmed.disabled=true;
    internalConfirmed.checked=approvedInternal=false;
    sync();
    try{
     if(!externalFile.files[0])throw Error('Bitte die extern gespeicherte Datei auswählen.');
     await verifyInternal(externalFile.files[0]);
     approvedInternal=true;
     internalConfirmed.disabled=false;
     status.textContent='Extern gespeichertes internes Archiv erneut geprüft. Bitte separate Ablage bestätigen.';
    }catch(error){status.textContent='Werksreset gesperrt: '+error.message;}
    finally{pending=externalFile.disabled=makeInternal.disabled=false;sync();}
   };
  }
  const confirm=input(review,'Ich bestätige den angezeigten Umfang.','checkbox');
  const word=plan.word?input(review,'Zur Bestätigung '+plan.word+' eingeben','text'):null;
  const apply=button(review,'Vorgang ausführen',async()=>{
   if(apply.disabled||pending)return;
   pending=true;
   sync();
   if(cancelList)cancelList.disabled=true;
   nav.guard(()=>{});
   try{
    await workerRequest({operation:'apply',generation,before,after:plan.after,reset:plan.reset});
    if(route.fromDrafts){nav.guard(null);nav.fallback({page:'menu',view:'drafts'});return;}
    if(route.list){nav.guard(null);backToProducts(true);return;}
    const bytes=plan.changes.flatMap(item=>item.removed).reduce((sum,row)=>sum+(row.blob instanceof Blob?row.blob.size:0),0);
    review.replaceChildren();
    node(review,'p','Vorgang atomar abgeschlossen und geprüft. Entfernte unmittelbar messbare Binärdaten: '+formatBytes(bytes)+'.');
    button(review,plan.reset?'App neu starten':'Ansicht neu laden',()=>location.reload());
    status.textContent='Bitte App neu laden, um die Änderungen zu übernehmen.';
   }catch(error){
    if(cancelList)cancelList.disabled=false;
    review.replaceChildren();
    status.textContent='Vorgang gesperrt oder abgebrochen: '+error.message+' Ansicht neu laden und erneut prüfen.';
    button(review,'Ansicht neu laden',()=>location.reload());
    nav.guard(null);
   }
  });
  const abort=button(review,'Auswahl ändern / abbrechen',()=>{
   if(pending)return;
   if(route.fromDrafts)return nav.fallback({page:'menu',view:'drafts'});
   if(route.list)return backToProducts(false);
   review.replaceChildren();
   check.disabled=controls.disabled=false;
   status.textContent='';
  });
  function sync(){
   apply.disabled=pending||!confirm.checked||Boolean(word&&word.value.trim()!==plan.word)||
    (plan.level>=3&&(!approvedBackup||!external.checked))||
    (needsInternal&&(!approvedInternal||!internalConfirmed.checked));
   abort.disabled=pending;
  }
  confirm.onchange=external.onchange=sync;
  if(word)word.oninput=sync;
  sync();
 }
}
