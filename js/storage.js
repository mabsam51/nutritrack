import {historyOwners} from './product-history.js';
import {mealPhotoType} from './estimated-meal-data.js';
import {backupLimit, estimateBackup} from './backup.js';
import {getSetting,setSetting} from './database.js';
import {defaults, edges, qualities, normalizeOptimization, optimizationKey, formatBytes} from './image-optimization.js';

function append(parent,tag,text){
 const element=document.createElement(tag);
 if(text)element.textContent=text;
 parent.append(element);
 return element;
}

export function summarizeImages(foods,images,settings=[]){
 const groups=Object.fromEntries(['PROD','NW','GEF','GER',mealPhotoType,'history','anomalies'].map(key=>[key,{count:0,bytes:0}]));
 const owners=new Set([...foods,...historyOwners(settings)].map(food=>food.id));
 const references=new Map();
 const byId=new Map(images.map(image=>[image.id,image]));
 const predecessors=new Map();
 let dangling=0,brokenHistory=0;
 for(const food of foods){
  for(const [key,type] of [['productImageId','PROD'],['nutritionImageId','NW']]){
   const id=food[key];
   if(id==null)continue;
   if(!references.has(id))references.set(id,[]);
   references.get(id).push({foodId:food.id,type});
  }
 }
 for(const image of images){
  if(image.previousImageId!=null){
   const previous=byId.get(image.previousImageId);
   if(!previous||previous.foodId!==image.foodId||previous.ownerId!==image.ownerId||previous.type!==image.type)brokenHistory++;
   else predecessors.set(image.id,previous.id);
  }
  const refs=references.get(image.id);
  references.delete(image.id);
  if(['GEF','GER',mealPhotoType].includes(image.type)&&image.ownerId&&image.blob instanceof Blob&&!refs){
   const group=groups[image.type];group.count++;group.bytes+=image.blob.size;
   continue;
  }
  const knownType=image.type==='PROD'||image.type==='NW';
  const valid=knownType&&owners.has(image.foodId)&&image.blob instanceof Blob;
  const matches=refs?.some(ref=>ref.foodId===image.foodId&&ref.type===image.type);
  if(refs) dangling+=refs.filter(ref=>ref.foodId!==image.foodId||ref.type!==image.type||!valid).length;
  const group=groups[!valid?'anomalies':matches?image.type:refs?'anomalies':'history'];
  group.count++;
  group.bytes+=image.blob instanceof Blob?image.blob.size:0;
 }
 for(const refs of references.values())dangling+=refs.length;
 // Each path is settled once, including all records that lead into a cycle.
 const settled=new Set(),cyclic=new Set();
 for(const start of predecessors.keys()){
  if(settled.has(start))continue;
  const path=new Set();
  let id=start;
  while(predecessors.has(id)&&!settled.has(id)&&!path.has(id)){
   path.add(id);
   id=predecessors.get(id);
  }
  const reachesCycle=path.has(id)||cyclic.has(id);
  for(const visited of path){
   settled.add(visited);
   if(reachesCycle)cyclic.add(visited);
  }
 }
 return {groups,dangling,brokenHistory,cyclicHistory:cyclic.size,total:Object.values(groups).reduce((sum,group)=>sum+group.bytes,0)};
}

export async function renderStorage(panel,db){
 const section=append(panel,'section');
 append(section,'h2','Speicherübersicht');
 const refresh=append(section,'button','Speicheranalyse aktualisieren');
 refresh.type='button';
 const status=append(section,'p');
 status.setAttribute('role','status');
 const report=append(section,'dl');
 refresh.disabled=!db;
 refresh.onclick=async()=>{
  refresh.disabled=true;
  report.replaceChildren();
  status.textContent='Speicheranalyse wird geladen …';
  try{
   const estimate=await estimateBackup(db);
   if(!section.isConnected)return;
   const {foods,images,bytes,ratio,message}=estimate;
   const {groups,dangling,brokenHistory,cyclicHistory,total}=summarizeImages(foods,images,estimate.settings);
   const row=(label,value)=>{append(report,'dt',label);append(report,'dd',String(value));};
   row('Lebensmittel',foods.length);
   for(const [key,label] of [['PROD','Aktuelle Produktbilder'],['NW','Aktuelle Nährwertbilder'],
    ['GEF','Gefäßbilder inkl. Historie'],['GER','Gerichtsfotos inkl. Historie'],[mealPhotoType,'Mahlzeitenfotos'],['history','Historische Produkt- und Nährwertbilder'],['anomalies','Verwaiste oder widersprüchliche Bilddatensätze']]){
    const group=groups[key];
    if(key!=='anomalies'||group.count)row(label,group.count+' · '+formatBytes(group.bytes));
   }
   if(dangling)row('Fehlende oder widersprüchliche aktuelle Bildzuordnungen',dangling);
   if(brokenHistory)row('Fehlende oder widersprüchliche historische Verknüpfungen',brokenHistory);
   if(cyclicHistory)row('Bilddatensätze in oder vor einer zyklischen Historie',cyclicHistory);
   row('Gespeicherte Bilddaten',formatBytes(total));
   row('Sonstige exportierte Nutzdaten und Manifest (geschätzt)',formatBytes(bytes-total));
   row('Entpackter Backup-Umfang (geschätzt)',formatBytes(bytes));
   row('Auslastung der 512-MiB-Grenze',(ratio*100).toLocaleString('de-DE',{maximumFractionDigits:2})+' %');
   row('Rechnerische Reserve',formatBytes(Math.max(0,backupLimit-bytes)));
   status.textContent=message+'. Die tatsächliche komprimierte ZIP-Größe steht beim Export fest. Beide tatsächlichen Archivgrößen bestimmen, ob die Restore-Grenzen eingehalten werden.';
  }catch{
   if(!section.isConnected)return;
   status.textContent='Speicheranalyse konnte nicht geladen werden.';
  }finally{
   refresh.disabled=false;
  }
 };
 if(db)await refresh.onclick();
 else status.textContent='Datenbank nicht verfügbar.';
}

export function renderOptimization(section,db,guard){
 const form=append(section,'form');
 append(form,'h2','Bildoptimierung');
 append(form,'p','Die Einstellungen gelten für neu ausgewählte Bilder.');
 const general=append(form,'label');
 const enabled=append(general,'input');
 enabled.type='checkbox';
 general.append(' Neue Bilder automatisch optimieren');
 const fields={};
 const select=(parent,label,values,suffix)=>{
  const wrapper=append(parent,'label',label+' ');
  const input=append(wrapper,'select');
  for(const number of values)append(input,'option',number+suffix).value=number;
  return input;
 };
 for(const [type,label] of [['PROD','Produktbilder'],['NW','Nährwertbilder']]){
  const group=append(form,'fieldset');
  append(group,'legend',label);
  fields[type]={edge:select(group,'Maximale Kantenlänge',edges[type],' px'),
   quality:select(group,'JPEG-Qualität',qualities[type],' %')};
 }
 const save=append(form,'button','Einstellungen speichern');
 const reset=append(form,'button','Standardeinstellungen wiederherstellen');
 reset.type='button';
 const status=append(form,'p');
 status.setAttribute('role','status');
 const controls=[...form.querySelectorAll('input,select,button')];
 const lock=value=>controls.forEach(control=>control.disabled=value);
 const fill=settings=>{
  enabled.checked=settings.enabled;
  for(const type of ['PROD','NW']){
   fields[type].edge.value=settings[type].maxEdge;
   fields[type].quality.value=settings[type].quality;
  }
 };
 let dirty=false,saving=false;
 function unload(event){if(dirty||saving){event.preventDefault();event.returnValue='';}}
 function protect(){
  if(!form.isConnected)return;
  window.removeEventListener('beforeunload',unload);
  if(!dirty&&!saving){guard(null);return;}
  window.addEventListener('beforeunload',unload);
  guard(next=>{
   if(saving||!confirm('Ungespeicherte Einstellungen verwerfen?'))return;
   window.removeEventListener('beforeunload',unload);
   next();
  });
 }
 let original;
 const persist=async value=>{
  saving=true;
  protect();
  lock(true);
  try{
   await setSetting(db,optimizationKey,value,original);
   original=value;
   fill(value);
   dirty=false;
   status.textContent='Einstellungen gespeichert.';
  }catch{
   status.textContent='Einstellungen konnten nicht gespeichert werden. Bitte neu laden.';
  }finally{
   saving=false;protect();
   lock(false);
  }
 };
 form.oninput=()=>{dirty=true;protect();status.textContent='Ungespeicherte Einstellungen.';};
 form.onsubmit=event=>{
  event.preventDefault();
  const value={enabled:enabled.checked};
  for(const type of ['PROD','NW']){
   const maxEdge=Number(fields[type].edge.value),quality=Number(fields[type].quality.value);
   if(!edges[type].includes(maxEdge)||!qualities[type].includes(quality)){
    status.textContent='Ungültige Einstellungen.';
    return;
   }
   value[type]={maxEdge,quality};
  }
  persist(value);
 };
 reset.onclick=()=>persist(defaults);
 fill(defaults);
 lock(true);
 if(db)getSetting(db,optimizationKey).then(value=>{original=value;fill(normalizeOptimization(value));lock(false);}).catch(()=>{
  status.textContent='Einstellungen konnten nicht geladen werden.';
 });
}
