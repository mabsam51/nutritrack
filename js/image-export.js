import {historyOwners} from './product-history.js';
import {estimateKind,mealPhotoType} from './estimated-meal-data.js';
import {foodPropertyFilters,matchesFoodQuery} from './foods.js';
import {zipEngine} from './backup.js';
import {detectImageMime,formatBytes} from './image-optimization.js';

const formats = {
 'image/jpeg':'jpg', 'image/png':'png', 'image/webp':'webp', 'image/gif':'gif',
 'image/bmp':'bmp', 'image/tiff':'tif', 'image/vnd.microsoft.icon':'ico',
 'image/avif':'avif', 'image/heic':'heic', 'image/heif':'heif', 'image/svg+xml':'svg'
};
const typeNames={GEF:'Kuechengefaesse',GER:'Gerichte',MAHL:'Mahlzeiten',PROD:'Produktbilder',NW:'Naehrwertbilder',UNBEKANNT:'Unbekannter_Bildtyp'};
const references={PROD:'productImageId',NW:'nutritionImageId'};

function readImages(db) {
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['foods','images','settings','categories','recipes','preparations','diary'],'readonly');
  const settings=tx.objectStore('settings').getAll();
  const foods=tx.objectStore('foods').getAll();
  const images=tx.objectStore('images').getAll();
  const extra=['categories','recipes','preparations','diary'].map(n=>tx.objectStore(n).getAll());
  tx.oncomplete=()=>resolve({settings:settings.result,foods:foods.result,images:images.result,owners:extra.flatMap(q=>q.result).flatMap(r=>
   r.kind==='diary-day-v1'?r.entries.map(e=>e.snapshot?.kind===estimateKind?{...e.snapshot,entryId:e.id}:e.snapshot):[r])});
  tx.onabort=()=>reject(tx.error||Error('Bildbestand konnte nicht gelesen werden.'));
 });
}

export function selectImages(snapshot,scope) {
 const images=new Map(snapshot.images.map(image=>[image.id,image]));
 const foods=new Map([...historyOwners(snapshot.settings??[]),...snapshot.foods].map(food=>[food.id,food]));
 const owners=new Map();
 const rows=[];
 const included=food=> (!food?.archived||scope.archived) && (!scope.ids||scope.ids.includes(food?.id));
 for(const food of snapshot.foods){
  for(const [type,field] of Object.entries(references)){
   const id=food[field];
   if(!id)continue;
   if(!owners.has(id))owners.set(id,[]);
   owners.get(id).push({food,type});
   if(included(food)&&scope.types.includes(type)&&!images.has(id)){
    rows.push({image:{id,foodId:food.id},food,type,current:true,issue:'Aktive Bildreferenz ohne Bilddatensatz'});
   }
  }
 }
 for(const image of snapshot.images){
  if(['GEF','GER',mealPhotoType].includes(image.type)){
   const active=(snapshot.owners||[]).filter(r=>r?.photoId===image.id&&
    (image.type!==mealPhotoType||r.kind===estimateKind&&r.entryId===image.ownerId));
   if(image.type===mealPhotoType&&active.length!==1){
    if(!scope.ids&&scope.types.includes(image.type))rows.push({
     image,type:image.type,current:false,issue:'Mahlzeitenfoto ohne eindeutigen Tagebuchverweis'});
    continue;
   }
   const current=active.length>0;
   if(!scope.ids&&scope.types.includes(image.type)&&(current||scope.history)&&(scope.archived||!active.length||active.some(r=>!r.archived))){
    rows.push({image,type:image.type,current,food:{id:image.ownerId,name:image.ownerName,code:image.ownerId,archived:!!active[0]?.archived}});
   }
   continue;
  }
  const active=owners.get(image.id)||[];
  const food=foods.get(image.foodId)??(active.length===1?active[0].food:undefined);
  const known=Object.hasOwn(references,image.type);
  const conflict=active.length>1||active.some(owner=>
   owner.food.id!==image.foodId&&image.foodId!=null||known&&owner.type!==image.type);
  const type=conflict?'UNBEKANNT':known?image.type:active[0]?.type??'UNBEKANNT';
  const current=active.length>0;
  if(!included(food)&&!active.some(owner=>included(owner.food)))continue;
  if(!current&&!scope.history)continue;
  if(type==='UNBEKANNT'?!scope.types.length:!scope.types.includes(type))continue;
  rows.push({image,food,type,current,issue:conflict?'Widersprüchliche aktive Bildzuordnung':null});
 }
 return rows;
}

function slug(value) {
 return String(value??'').trim().replace(/&/g,' und ')
  .replace(/[äöüÄÖÜßẞ]/g,c=>({ä:'ae',ö:'oe',ü:'ue',Ä:'Ae',Ö:'Oe',Ü:'Ue',ß:'ss',ẞ:'SS'})[c])
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'');
}

function datePart(value) {
 if(typeof value!=='string')return null;
 const match=/^\d{4}-\d{2}-\d{2}(?=$|T)/.exec(value);
 if(!match||!Number.isFinite(Date.parse(value)))return null;
 const date=new Date(match[0]);
 return date.toISOString().slice(0,10)===match[0]?match[0]:null;
}

function metadata({image,food,type}) {
 const name=slug(food?.name);
 const date=datePart(image.createdAt);
 const version=Number.isSafeInteger(image.version)&&image.version>0?image.version:null;
 return {name,date,version,missing:[
  !name&&'Produktname',type==='UNBEKANNT'&&'Bildtyp',!date&&'Erfassungsdatum',!version&&'Version'
 ].filter(Boolean)};
}

const sha256=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
 byte=>byte.toString(16).padStart(2,'0')).join('');

async function inspect(row,signal) {
 signal.throwIfAborted();
 const {image}=row;
 const details=metadata(row);
 const issue=row.issue;
 const blob=image.blob;
 if(!(blob instanceof Blob)||!blob.size)return {...row,details,kind:'missing',reason:issue||'Dateiinhalt fehlt oder ist leer'};
 let bytes,mime,reason;
 try{bytes=await blob.arrayBuffer();}
 catch{return {...row,details,kind:'missing',reason:'Dateiinhalt nicht lesbar'};}
 try{mime=await detectImageMime(blob);}
 catch(error){
  if(error.name!=='ImageFormatError')throw error;
  reason='Dateiformat nicht eindeutig bestimmbar';
 }
 if(mime){
  const url=URL.createObjectURL(new Blob([blob],{type:mime}));
  try{
   const preview=new Image();
   preview.src=url;
   await preview.decode();
  }catch{reason='Datei nicht dekodierbar oder Format in diesem Browser nicht prüfbar';}
  finally{URL.revokeObjectURL(url);}
 }
 signal.throwIfAborted();
 const formatMismatch=mime&&[image.mime,blob.type].some(declared=>declared&&declared.toLowerCase()!==mime);
 const kind=issue||reason?'problem':formatMismatch?'warning':'intact';
 return {...row,details,kind,mime,reason:issue||reason||(formatMismatch?'Gespeicherte Formatangabe weicht vom tatsächlichen Format ab':null),
  checksum:await sha256(bytes)};
}

export async function inspectImageSelection(rows,signal,progress=()=>{}) {
 const checked=[];
 for(const row of rows){
  checked.push(await inspect(row,signal));
  progress(checked.length,rows.length);
 }
 return checked;
}

function imagePath(row,level=0,id='') {
 const {image,food,type,current,kind,mime,details}=row;
 const folder=(kind==='problem'?'Problematische_Bilddateien/':'')+
  (current?'Aktuelle_Bilder':'Bildhistorie')+'/'+typeNames[type];
 const label=[slug(food?.brand),details.name||'Unbekanntes-Produkt',slug(food?.variant)]
  .filter(Boolean).map(part=>part.slice(0,34)).join('_');
 const code=slug(food?.code).slice(0,24);
 const suffix=[level&&code, id&&'IMG-'+id].filter(Boolean).join('_');
 const version=details.version?'V'+String(image.version).padStart(3,'0'):'Version-unbekannt';
 const name=[label,type,details.date??'Datum-unbekannt',version,suffix].filter(Boolean).join('_');
 return folder+'/'+name+'.'+(formats[mime]??'bin');
}

function colliding(rows) {
 const groups=new Map();
 for(const row of rows){
  const key=row.path.toLowerCase();
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(row);
 }
 return [...groups.values()].filter(group=>group.length>1).flat();
}

async function resolvePaths(rows) {
 for(const row of rows)row.path=imagePath(row);
 for(const row of colliding(rows)) {
  if(slug(row.food?.code)){
   row.path=imagePath(row,1);
   row.collision='Lebensmittelkennung';
  }else{
   row.path=imagePath(row,2,await pathId(row));
   row.collision='Bild-ID';
  }
 }
 for(const row of colliding(rows)){
  row.path=imagePath(row,2,await pathId(row));
  row.collision=slug(row.food?.code)?'Lebensmittelkennung und Bild-ID':'Bild-ID';
 }
 if(colliding(rows).length)throw Error('ZIP-Dateipfade konnten nicht eindeutig aufgelöst werden.');
}

async function pathId(row) {
 return sha256(new TextEncoder().encode(JSON.stringify(row.image.id)));
}

function record(row){
 const {food,image,type,current,details,mime,kind,reason,path,checksum,collision}=row;
 return {
  product:food?.name??null,brand:food?.brand??null,variant:food?.variant??null,
  foodId:image.ownerId?null:image.foodId??food?.id??null,foodCode:image.ownerId?null:food?.code??null,imageId:image.id,
  ...(image.ownerId?{ownerId:image.ownerId}:{}),
  type:image.type??null,exportType:type,current,archived:food?Boolean(food.archived):null,
  createdAt:image.createdAt??null,version:image.version??null,filename:image.filename??null,
  storedMime:image.mime??image.blob?.type??null,mime:mime??null,storedSize:image.size??null,
  size:image.blob?.size??null,metadataMissing:details.missing,kind,reason:reason??null,
  path:path??null,sha256:path?checksum:null,collision:collision??null
 };
}

const csvFields={
 product:'Produktname',brand:'Marke',variant:'Variante',exportType:'Bildtyp',type:'Gespeicherter Bildtyp',
 version:'Bildversion',current:'Status',archived:'Produktstatus',createdAt:'Erfassungsdatum',
 mime:'Dateiformat',storedMime:'Gespeichertes Format',size:'Dateigröße',path:'Dateipfad',
 ownerId:'Gefäß- oder Gerichts-ID',foodId:'Lebensmittel-ID',foodCode:'Lebensmittelkennung',imageId:'Bild-ID',sha256:'SHA-256',
 metadataMissing:'Fehlende Metadaten',collision:'Namenskollision',kind:'Prüfstatus',reason:'Befund'
};
function csvValue(value){
 const cell=String(value??'');
 // Prevent formula evaluation when a spreadsheet opens user-defined text.
 const safe=/^[\s\u0000-\u001f]*[=+@-]|^[\t\r\n]/.test(cell)?"'"+cell:cell;
 return '"'+safe.replace(/"/g,'""')+'"';
}

function csv(records) {
 return '\uFEFF'+[Object.values(csvFields).map(csvValue).join(';'),...records.map(item=>
  Object.keys(csvFields).map(key=>csvValue(key==='current'?(item.current?'Aktuell':'Historisch'):
   key==='archived'?(item.archived==null?'Unbekannt':item.archived?'Archiviert':'Aktiv'):item[key])).join(';')
 )].join('\r\n')+'\r\n';
}

function generate(zip,signal,progress) {
 return new Promise((resolve,reject)=>{
  const stream=zip.generateInternalStream({type:'uint8array',streamFiles:true,compression:'STORE'});
  const chunks=[];
  const cancel=()=>{
   stream.pause();
   chunks.length=0;
   reject(signal.reason);
  };
  if(signal.aborted){cancel();return;}
  signal.addEventListener('abort',cancel,{once:true});
  stream.on('data',(chunk,meta)=>{chunks.push(chunk);progress(meta.percent);});
  stream.on('error',error=>{signal.removeEventListener('abort',cancel);reject(error);});
  stream.on('end',()=>{
   signal.removeEventListener('abort',cancel);
   resolve(new Blob(chunks,{type:'application/zip'}));
  });
  stream.resume();
 });
}

export async function buildImageExport(checked,scope,includeProblem,signal,progress=()=>{}) {
 signal.throwIfAborted();
 const rows=checked.map(row=>({...row}));
 const selected=rows.filter(row=>row.kind!=='missing'&&(includeProblem||row.kind!=='problem'));
 if(!selected.length)throw Error('Keine exportierbaren Bilddateien in der Auswahl.');
 await resolvePaths(selected);
 const records=rows.map(record);
 const result=selected.length<rows.length?'UNVOLLSTAENDIG':rows.some(row=>row.kind!=='intact')?'MIT-WARNUNGEN':'VOLLSTAENDIG';
 const {build,detectEnvironment}=NutriTrackBuild;
 const environment=detectEnvironment(location.href).name;
 const date=new Date();
 const pad=part=>String(part).padStart(2,'0');
 const stamp=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(pad).join('')+'_'+
  [date.getHours(),date.getMinutes(),date.getSeconds()].map(pad).join('');
 const Zip=await zipEngine();
 const zip=new Zip();
 const index=new TextEncoder().encode(csv(records));
 const manifest={
  format:'NutriTrackBildexport',formatVersion:1,buildId:build,environment,createdAt:date.toISOString(),
  selection:{...scope,includeProblem},result,selected:rows.length,exported:selected.length,
  indexSha256:await sha256(index),images:records
 };
 const controls=new Map([['Bildverzeichnis.csv',index],['manifest.json',new TextEncoder().encode(JSON.stringify(manifest,null,2))]]);
 if(result!=='VOLLSTAENDIG'){
  const lines=records.filter(row=>row.reason).map(row=>
   [row.product??'Unbekanntes Produkt',row.foodCode??row.foodId,row.imageId,row.exportType,row.version,
    row.reason,row.path?'Gesichert: '+row.path:'Nicht gesichert'].join(' · ')
  );
  controls.set('Fehlerprotokoll.txt',new TextEncoder().encode([result,...lines,'Originaldaten unverändert.'].join('\n')));
 }
 for(const row of selected)zip.file(row.path,row.image.blob,{createFolders:false});
 for(const [path,data] of controls)zip.file(path,data,{createFolders:false});
 const blob=await generate(zip,signal,percent=>progress('ZIP erstellen',percent));
 signal.throwIfAborted();
 const reopened=await Zip.loadAsync(await blob.arrayBuffer());
 if(Object.keys(reopened.files).length!==selected.length+controls.size)throw Error('ZIP-Dateianzahl stimmt nicht.');
 for(const [path,data] of controls){
  signal.throwIfAborted();
  const file=reopened.file(path);
  if(!file||await sha256(await file.async('uint8array'))!==await sha256(data))throw Error('ZIP-Verzeichnis oder Manifest ungültig.');
 }
 let verified=0;
 for(const row of selected){
  signal.throwIfAborted();
  const file=reopened.file(row.path);
  if(!file||file.unsafeOriginalName!==row.path)throw Error('ZIP-Bildpfad stimmt nicht.');
  const bytes=await file.async('uint8array');
  if(bytes.length!==row.image.blob.size||await sha256(bytes)!==row.checksum)throw Error('ZIP-Bildinhalt stimmt nicht.');
  progress('ZIP prüfen',100*++verified/selected.length);
 }
 signal.throwIfAborted();
 const name='NutriTrack_Bilder_'+environment+'_'+stamp+(result==='VOLLSTAENDIG'?'':'_'+result)+'.zip';
 return {blob,name,result,records,verified};
}

function add(parent,tag,text){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 parent.append(node);
 return node;
}

export async function renderImageExport(panel,db,nav) {
 panel.classList.add('image-export');
 add(panel,'h2','Bilder exportieren');
 add(panel,'p','Sichert gespeicherte Bilder als separate ZIP-Datei. Für Datenrücksetzungen ist eine vollständige Datensicherung erforderlich.');
 const snapshot=await readImages(db);
 if(!panel.isConnected)return;
 const choice=add(panel,'fieldset');
 choice.className='image-export-options';
 add(choice,'legend','Exportumfang');
 function checkbox(parent,label,checked){
  const wrapper=add(parent,'label');
  const input=add(wrapper,'input');
  input.type='checkbox';
  input.checked=checked;
  wrapper.append(' '+label);
  return input;
 }
 function button(parent,label,action){
  const control=add(parent,'button',label);
  control.type='button';
  control.onclick=action;
  return control;
 }
 const product=checkbox(choice,'Produktbilder',true);
 const nutrition=checkbox(choice,'Nährwertbilder',true);
 const kitchen=checkbox(choice,'Gefäß-, Gerichts- und Mahlzeitenfotos (Gesamtauswahl)',true);
 const history=checkbox(choice,'Frühere Bildversionen einschließen',true);
 const archived=checkbox(choice,'Archivierte Lebensmittel einschließen',true);
 const individual=checkbox(choice,'Einzelne Lebensmittel auswählen',false);
 const picker=add(choice,'details');
 add(picker,'summary','Lebensmittelauswahl');
 const search=add(picker,'input');
 search.type='search';
 search.setAttribute('aria-label','Lebensmittel suchen');
 search.placeholder='Name, Marke, Kategorie, ID';
 const filter=add(picker,'select');
 filter.setAttribute('aria-label','Lebensmittel filtern');
 for(const [value,title] of [['all','Alle'],['favorite','Favoriten'],['archived','Archivierte'],['active','Aktive'],
  ['brand','Marke / Hersteller fehlt'],['category','Kategorie fehlt'],['productImage','Produktbild fehlt'],
  ['nutritionImage','Nährwertbild fehlt']]){
  add(filter,'option',title).value=value;
 }
 const list=add(picker,'div');
 const selected=new Set();
 const setup=add(panel,'p');
 setup.setAttribute('role','status');
 const analysis=add(panel,'div');
 analysis.className='management';
 const progress=add(panel,'progress');
 progress.className='image-export-progress';
 progress.max=100;
 progress.hidden=true;
 const status=add(panel,'p');
 status.setAttribute('role','status');
 const abort=button(panel,'Abbrechen',()=>active?.abort());
 abort.hidden=true;
 let active;
 const create=button(panel,'Bilddateien prüfen',()=>start('inspect'));
 function scope(){
  return {types:[product.checked&&'PROD',nutrition.checked&&'NW',...kitchen.checked&&!individual.checked?['GEF','GER',mealPhotoType]:[]].filter(Boolean),history:history.checked,
   archived:archived.checked,ids:individual.checked?[...selected].sort():null};
 }
 function showList(){
  list.replaceChildren();
  for(const food of snapshot.foods){
   if(!archived.checked&&food.archived)continue;
   if(filter.value==='archived'&&!food.archived||filter.value==='active'&&food.archived)continue;
   if(foodPropertyFilters[filter.value]&&!foodPropertyFilters[filter.value](food))continue;
   const label=[food.name,food.brand,food.variant,food.category,food.code].filter(Boolean).join(' · ');
   if(!matchesFoodQuery(food,search.value,{includeVariant:true}))continue;
   const input=checkbox(list,label,selected.has(food.id));
   input.onchange=()=>{
    if(input.checked)selected.add(food.id);
    else selected.delete(food.id);
   };
  }
 }
 function overview(keepList=false){
  picker.hidden=!individual.checked;kitchen.disabled=individual.checked;
  if(keepList!==true)showList();
  analysis.replaceChildren();
  status.textContent='';
  const rows=selectImages(snapshot,scope());
  const current=rows.filter(row=>row.current).length;
  const bytes=rows.reduce((sum,row)=>sum+(row.image.blob?.size??0),0);
  const foods=new Set(rows.map(row=>row.food?.id).filter(Boolean)).size;
  const incomplete=rows.filter(row=>metadata(row).missing.length).length;
  setup.textContent=rows.length?foods+' Bildquellen · '+current+' aktuelle · '+(rows.length-current)+
   ' historische Bilder · '+formatBytes(bytes)+' Bilddaten · '+incomplete+' mit fehlenden Metadaten.':
   'Keine Bilder in der Auswahl.';
  create.disabled=!rows.length;
 }
 search.oninput=filter.onchange=showList;
 choice.onchange=event=>{
  if(event.target===filter)return;
  overview(list.contains(event.target));
  if(individual.checked&&event.target===individual)picker.open=true;
 };
 async function start(stage,checked,selection,includeProblem){
  if(active)return;
  const controller=new AbortController();
  const signal=controller.signal;
  active=controller;
  nav.guard(proceed=>{
   if(confirm('Laufenden Bildexport abbrechen und Ansicht verlassen?')){
    controller.abort();
    proceed();
   }
  });
  choice.disabled=true;
  create.disabled=true;
  abort.hidden=false;
  analysis.replaceChildren();
  progress.hidden=false;
  progress.value=0;
  status.textContent=stage==='inspect'?'Bilddateien werden geprüft …':'Bildexport wird erstellt …';
  try{
   if(stage==='inspect'){
    const currentScope=scope();
    const inspected=await inspectImageSelection(selectImages(snapshot,currentScope),signal,(n,total)=>progress.value=100*n/total);
    if(!panel.isConnected)return;
    const problems=inspected.filter(row=>row.kind==='problem'||row.kind==='missing');
    const warnings=inspected.filter(row=>row.kind==='warning').length;
    status.textContent=inspected.length+' Bilder geprüft · '+problems.length+' problematisch oder nicht sicherbar · '+warnings+' Formatabweichungen.';
    if(problems.length){
     const details=add(analysis,'details');
     add(details,'summary','Prüfbefunde ansehen');
     for(const row of problems)add(details,'p',(row.food?.name??'Unbekanntes Produkt')+' · '+row.image.id+' · '+row.reason);
     const acknowledge=checkbox(analysis,'Ich habe die Befunde geprüft und bestätige den Export.',false);
     const save=button(analysis,'Alle verfügbaren Dateien sichern',()=>start('build',inspected,currentScope,true));
     const regular=button(analysis,'Nur regulär sicherbare Bilder exportieren',()=>start('build',inspected,currentScope,false));
     const sync=()=>{
      save.disabled=!acknowledge.checked||inspected.every(row=>row.kind==='missing');
      regular.disabled=!acknowledge.checked||inspected.every(row=>['missing','problem'].includes(row.kind));
     };
     acknowledge.onchange=sync;
     sync();
    }else button(analysis,'ZIP-Datei erstellen',()=>start('build',inspected,currentScope,true));
    button(analysis,'Auswahl bearbeiten',overview);
   }else{
    const result=await buildImageExport(checked,selection,includeProblem,signal,(label,percent)=>{
     status.textContent=label+' …';
     progress.value=percent;
    });
    if(!panel.isConnected)return;
    const exported=result.records.filter(row=>row.path);
    status.textContent=({VOLLSTAENDIG:'Vollständig und fehlerfrei',UNVOLLSTAENDIG:'Unvollständig',
     'MIT-WARNUNGEN':'Vollständig mit Warnungen'})[result.result]+' · '+result.verified+'/'+result.records.length+
     ' Bilder verifiziert · '+formatBytes(result.blob.size)+' · '+result.name;
    const current=exported.filter(row=>row.current).length;
    add(analysis,'p',new Set(exported.map(row=>row.foodId).filter(Boolean)).size+' Bildquellen · '+current+
     ' aktuelle · '+(exported.length-current)+' historische Bilder.');
    button(analysis,'ZIP-Datei speichern',()=>{
     const url=URL.createObjectURL(result.blob);
     const link=add(document.body,'a');
     link.href=url;
     link.download=result.name;
     link.click();
     link.remove();
     setTimeout(()=>URL.revokeObjectURL(url),60_000);
    });
    const file=new File([result.blob],result.name,{type:'application/zip'});
    if(navigator.share&&navigator.canShare?.({files:[file]})){
     button(analysis,'ZIP-Datei teilen',async()=>{
      try{await navigator.share({files:[file]});}
      catch(error){if(error.name!=='AbortError')add(analysis,'p','Teilen fehlgeschlagen. Die ZIP-Datei kann gespeichert werden.');}
     });
    }
    add(analysis,'p','Bitte prüfe, ob die Datei außerhalb der App gespeichert wurde.');
   }
  }catch(error){
   if(panel.isConnected)status.textContent=signal.aborted?'Bildexport abgebrochen.':'Bildexport fehlgeschlagen: '+error.message;
  }finally{
   active=null;
   nav.guard(null);
   choice.disabled=false;
   create.disabled=!selectImages(snapshot,scope()).length;
   progress.hidden=abort.hidden=true;
  }
 }
 overview();
}
