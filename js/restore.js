import {directory,verifyZip} from './zip-guard.js';
import {isBLS,validBLS,verifyTree} from './bls.js';
import {verifyLinks} from './schutz.js';
import {checkHistory} from './product-history.js';
import {checkEstimateArchive,checkEstimatePhotos,estimateKind} from './estimated-meal-data.js';
import {isDiaryDay} from './diary-data.js';
import {detectImageMime} from './image-optimization.js';
import {checkDishes} from './dish-data.js';
import {checkKitchen,photoTypes} from './kitchen-data.js';
import {databaseVersion,writeContext} from './database.js';
import {workerRequest} from './safety-worker-client.js';
import {seal,captureBackup,buildBackupFromSnapshot,zipEngine} from './backup.js';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const idOK=v=>typeof v==='string'&&v.length>0;
const LIMIT=512*1024*1024;
// Build metadata is optional in format 1. Reject contradictions for known
// releases without inferring a database version for an unknown producer.
function validSource(m){
 if(m.sourceEnvironment==='UNKNOWN')return !Object.hasOwn(m,'sourceAddress');
 try{
  const src=NutriTrackBuild.detectEnvironment(m.sourceAddress);
  return !!src.address&&src.address===m.sourceAddress&&src.name===m.sourceEnvironment;
 }catch{return false}
}
function compatibleVersions(m,v2){
 if(v2)return object(m)&&m.format==='NutriTrackBackup'&&m.formatVersion===2&&m.databaseVersion===8&&
 ((['0.4.6-b001','0.4.6-b002'].includes(m.buildId)&&m.appVersion==='0.4.6')||
  (m.buildId==='0.4.5-T3-lokal'&&m.appVersion==='0.4.5'))&&
 typeof m.createdAt==='string'&&Number.isFinite(Date.parse(m.createdAt))&&
 validSource(m)&&object(m.digests)&&Object.keys(m.digests).length===12&&
 Array.isArray(m.excludedStores)&&m.excludedStores.length===1&&m.excludedStores[0]==='backups';
 if(!object(m)||m.format!=='NutriTrackBackup'||m.formatVersion!==1||
    ![1,2,3,4,5,6,7].includes(m.databaseVersion))return false;
 if(['0.4.6-b001','0.4.6-b002','0.4.5-T3-lokal','BLS-T1-Labor','BLS-T2-Labor'].includes(m.buildId))return false;
 const known=new Map([
  ...Array.from({length:4},(_,i)=>['0.4.4-b00'+(i+6),5]), ...Array.from({length:5},(_,i)=>['0.4.4-b00'+(i+1),4]),
  ['0.4.4-b010',5],['0.4.4-b011',6],['0.4.4-b012',7],['0.4.5-b001',7],['0.3.4.20-b001',1],['0.4.1-b005',1],
  ['0.4.2-b001',1],['0.4.2-b002',1],['0.4.2-b003',1],['0.4.2-b004',1],
  ['0.4.3-b009',4],['0.4.2-b005',2],['0.4.2-b006',2],...Array.from({length:8},(_,i)=>['0.4.3-b00'+(i+1),3])
 ]);
 return !known.has(m.buildId)||(known.get(m.buildId)===m.databaseVersion&&
  (m.appVersion===undefined||m.appVersion===m.buildId.split('-')[0]));
}
export async function inspectBackup(db,file,progress=()=>{}){
 assert(file.size>0&&file.size<=LIMIT,'ZIP leer oder größer als 512 MiB');
 const Zip=await zipEngine(),raw=new Uint8Array(await file.arrayBuffer()),list=directory(raw,LIMIT),zip=await Zip.loadAsync(raw);
 const v2=!!zip.file('nt2/manifest.json');
 assert(![...list.keys()].some(path=>v2?(path==='manifest.json'||path.startsWith('data/')):path.startsWith('nt2/')),'Gemischter Container');
 const files=Object.values(zip.files).filter(e=>!e.dir);
 await verifyZip(zip,list);
 const checked=zip;
 const read=async p=>{const e=checked.file(p);assert(e,'Datei fehlt: '+p);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await e.async('uint8array')))};
 const m=await read(v2?'nt2/manifest.json':'manifest.json'),names=Array.from(db.objectStoreNames).filter(n=>n!=='backups');
 assert(db.version===databaseVersion&&compatibleVersions(m,v2),'Unbekanntes oder inkompatibles Sicherungsformat');
 assert(object(m.counts)&&Array.isArray(m.binary)&&Object.keys(m.counts).length===names.length&&names.every(n=>Object.hasOwn(m.counts,n)),'Datenbanktabellen unvollständig');
 const data={},maps={},used=new Set(),paths=new Map();
 for(const b of m.binary){assert(object(b)&&typeof b.path==='string'&&/^images\/(products|nutrition|imports|other)\/[a-zA-Z0-9._-]+$/.test(b.path)&&!paths.has(b.path)&&names.includes(b.store)&&idOK(b.recordId)&&Array.isArray(b.field)&&Number.isSafeInteger(b.size)&&b.size>=0&&typeof b.mime==='string','Ungültiger Bildverweis');paths.set(b.path,b);}
 async function decode(v,store,id,field=[]){if(Array.isArray(v))return Promise.all(v.map((x,i)=>decode(x,store,id,[...field,i])));if(object(v)){if(Object.hasOwn(v,'$nutritrackBlob')){const p=v.$nutritrackBlob,b=paths.get(p);assert(Object.keys(v).length===1&&b&&!used.has(p)&&b.store===store&&b.recordId===id&&JSON.stringify(b.field)===JSON.stringify(field),'Bildzuordnung ungültig');const e=checked.file(p);assert(e,'Bild fehlt: '+p);const span=e._data?.compressedContent;
 if(e._data?.compression?.magic==='\0\0'&&span instanceof Uint8Array&&span.buffer===raw.buffer&&span.byteLength===b.size&&e._data.uncompressedSize===b.size&&!(file instanceof File)){
  used.add(p);return file.slice(span.byteOffset,span.byteOffset+b.size,b.mime);
 }
 const a=await e.async('uint8array');assert(a.length===b.size,'Bildgröße stimmt nicht');used.add(p);return new Blob([a],{type:b.mime});}return Object.fromEntries(await Promise.all(Object.entries(v).map(async ([k,x])=>[k,await decode(x,store,id,[...field,k])])));}return v;}
 for(const n of names){let rows;
 if(v2){
  const part=checked.file('nt2/stores/'+n+'.json');assert(part,'Tabelle fehlt');
  const bytes=await part.async('uint8array');
  assert(!(bytes[0]===239&&bytes[1]===187&&bytes[2]===191),'UTF-8 ohne BOM erforderlich');
  const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
  assert(seal(text)===m.digests[n],'Tabellenprüfsumme');
  const packet=JSON.parse(text);
  assert(object(packet)&&Object.keys(packet).length===2&&packet.store===n,'Fehlerhafter Tabellenkopf');
  rows=packet.rows;
 }else rows=await read('data/'+n+'.json');assert(Array.isArray(rows)&&rows.length===m.counts[n],'Anzahl stimmt nicht: '+n);const map=new Map();for(const row of rows){assert(object(row)&&idOK(row.id)&&!map.has(row.id),'Ungültige oder doppelte ID: '+n);map.set(row.id,await decode(row,n,row.id));}maps[n]=map;data[n]=Array.from(map.values());progress(n);}
 assert(used.size===paths.size&&files.length===1+names.length+paths.size,'Unerwartete oder ungenutzte Dateien');
 if(v2)assert(m.originalBinaryBytes===m.binary.reduce((sum,b)=>sum+b.size,0),'Binärsumme');
 await verifyTree(data,m.databaseVersion);
 const foods=maps.foods,ns=maps.nutrients,images=maps.images,codes=new Set();let maxCode=0;
 for(const f of foods.values()){assert(typeof f.name==='string'&&typeof f.code==='string'&&/^LM\d+$/.test(f.code)&&!codes.has(f.code)&&ns.get(f.nutrientId)?.foodId===f.id,'Ungültiges Lebensmittel oder Nährwertverweis');codes.add(f.code);maxCode=Math.max(maxCode,Number(f.code.slice(2)));for(const [k,t] of [['productImageId','PROD'],['nutritionImageId','NW']])if(f[k]!=null){const x=images.get(f[k]);assert(x&&x.foodId===f.id&&x.type===t,'Ungültige Bildzuordnung');}}
 for(const n of ns.values()){assert(foods.has(n.foodId)&&object(n.values)&&object(n.basis)&&['100g','100ml','portion'].includes(n.basis.type)&&Object.values(n.values).every(v=>v===null||(typeof v==='number'&&Number.isFinite(v)&&v>=0)),'Ungültige Nährwertversion');}
 checkEstimateArchive(data.diary,m.databaseVersion);
 for(const day of data.diary)if(day.entries?.some?.(entry=>entry?.snapshot?.kind===estimateKind))
  assert(isDiaryDay(day),'Ungültiger Tagebuchtag mit Mahlzeitenschätzung.');
 const retained=checkHistory(data,m.databaseVersion);
 if(v2)verifyLinks(data);
 for(const day of data.diary)if((m.databaseVersion===8&&day.kind==='diary-day-v1')||day.entries?.some?.(e=>isBLS(e?.snapshot)))assert(isDiaryDay(day),'Ungültige BLS-Buchung');
 for(const f of data.foods)if(Object.hasOwn(f,'blsOrigin'))assert(validBLS(f.blsOrigin),'Ungültiger BLS-Ursprung');
 checkKitchen(data);checkDishes(data);checkEstimatePhotos(data,m.databaseVersion);
 for(const image of images.values())if(photoTypes.includes(image.type)){
  assert(await detectImageMime(image.blob)===image.mime,'Bildformat eines Küchenfotos stimmt nicht.');
 }
 for(const x of images.values()){if(photoTypes.includes(x.type))continue;assert((foods.has(x.foodId)||retained.has(x.id))&&['PROD','NW'].includes(x.type)&&x.blob instanceof Blob&&x.blob.size>0,'Ungültiger Bilddatensatz');if(x.previousImageId!=null){const prev=images.get(x.previousImageId);assert(prev&&prev.foodId===x.foodId&&prev.type===x.type,'Ungültige Bildhistorie');}}
 assert(!maps.settings.has('density')||['compact','standard'].includes(maps.settings.get('density').value),'Unbekannte Darstellungsdichte');
 assert(maxCode===0||(Number.isSafeInteger(maps.settings.get('foodCounter')?.value)&&maps.settings.get('foodCounter').value>=maxCode),'Produktzähler ungültig');
 return {data,manifest:m};
}
function describeOrigin(manifest, filename){
 const {detectEnvironment}=NutriTrackBuild;
 const target=detectEnvironment(location.href).name;
 let source='UNKNOWN';
 if(typeof manifest.sourceAddress==='string'){
  try{
   const declared=detectEnvironment(manifest.sourceAddress);
   if(declared.address===manifest.sourceAddress&&declared.name===manifest.sourceEnvironment)source=declared.name;
  }catch{ /* Ungültige Angaben gelten als unbekannt. */ }
 }
 const named=/^NutriTrack_(PROD|TEST|DEV|UNKNOWN)_/.exec(filename)?.[1];
 const conflict=(named&&named!==source)||(manifest.sourceEnvironment&&manifest.sourceEnvironment!==source);
 const warning=conflict?'Warnung: Herkunftsangaben sind widersprüchlich. Herkunft wird als unbekannt behandelt.'
  :source==='UNKNOWN'?'Warnung: Die Herkunft dieser Sicherung ist unbekannt.'
  :source!==target?'Warnung: Die Sicherung stammt aus einer anderen Umgebung.':'';
 return 'Quelle: '+(conflict?'UNKNOWN':source)+' · Ziel: '+target+(warning?'\n'+warning:'');
}
// Format 1 decodes files as blobs. Keep local File metadata solely for
// the pre-write comparison. Bytes and MIME always come from the validated ZIP.
function retainFileMetadata(checked,source){
 if(checked instanceof Blob){
  return source instanceof File
   ?new File([checked],source.name,{type:checked.type,lastModified:source.lastModified})
   :checked;
 }
 if(checked&&typeof checked==='object'){
  for(const key of Object.keys(checked)){
   if(source&&Object.hasOwn(source,key))checked[key]=retainFileMetadata(checked[key],source[key]);
  }
 }
 return checked;
}

// The safety ZIP is generated from one consistent snapshot, then read back
// through the regular validator. The revision is local and never exported.
export async function createSafetyBackup(db,progress){
 const {data,revision}=await captureBackup(db);
 const archive=await buildBackupFromSnapshot(data,db.version,progress);
 const checked=await inspectBackup(db,archive.blob);
 const before=retainFileMetadata(checked.data,data);
 return {...archive,before,revision,generation:writeContext(db)};
}

export function replaceBackupData(db,data,safety,ai=false){
 if(!safety?.before||safety.generation!==writeContext(db))
  return Promise.reject(Error('Bitte zuerst die aktuellen Daten erneut sichern.'));
 const {generation,revision,before}=safety;
 return workerRequest({operation:'restore',ai,generation,revision,before,after:data});
}

export function renderRestore(panel,db,{ai=false,beforeRestore,beforeReload,onRestoreError}={}){
 const root=document.createElement('section');panel.append(root);
 const make=(parent,tag,t)=>{const e=document.createElement(tag);if(t)e.textContent=t;parent.append(e);return e};
 const title=ai?'KI-Ergebnis importieren':'Daten wiederherstellen';
 const fileLabel=ai?'KI-Ergebnis':'Datensicherung';
 const done=ai?'KI-Import abgeschlossen.':'Wiederherstellung abgeschlossen.';
 make(root,'h2',title);
 make(root,'p',ai?'Wähle die von der KI erstellte vollständige ZIP. Schließe vorher andere NutriTrack-Fenster.':'Stellt einen früheren Datenbestand wieder her. Bitte vorher andere NutriTrack-Fenster schließen.');
 const step=(title,desc)=>{const s=make(root,'section');s.style.marginTop='1rem';s.style.paddingTop='0.75rem';s.style.borderTop='1px solid currentColor';const h=make(s,'h3',title);make(s,'p',desc);return [s,h]};
 const [one,h1]=step('1. '+fileLabel+' auswählen',ai?'Wähle das geprüfte KI-Ergebnis im ZIP-Format.':'Wähle die ZIP-Datei aus, deren Daten du wiederherstellen möchtest.');
 const input=make(one,'input');input.type='file';input.accept='.zip,application/zip';input.setAttribute('aria-label',fileLabel+' auswählen');
 const summary=make(one,'pre');summary.style.whiteSpace='pre-wrap';summary.style.overflowWrap='anywhere';
 const [two,h2]=step('2. Aktuelle Daten vorsorglich sichern','Deine jetzigen Daten werden später ersetzt. Sichere sie deshalb zuerst außerhalb von NutriTrack.');
 const safety=make(two,'button','Aktuelle Daten sichern');
 const options=make(two,'div');const filename=make(options,'p');filename.style.overflowWrap='anywhere';
 make(options,'p','Speichere das Sicherheitsbackup in Dateien oder Nextcloud. Eine der beiden Möglichkeiten genügt.');
 const download=make(options,'button','Sicherheitsbackup herunterladen');
 const share=make(options,'button','In Dateien sichern / Teilen');
 const label=make(options,'label');label.style.display='flex';label.style.alignItems='flex-start';label.style.gap='0.5rem';
 const check=document.createElement('input');check.type='checkbox';check.style.width='auto';check.style.flexShrink='0';label.append(check,document.createTextNode('Ich habe das Sicherheitsbackup außerhalb von NutriTrack gespeichert und geprüft. Seitdem habe ich keine Daten verändert.'));
 const [three,h3]=step('3. '+title,'Achtung: Deine aktuellen Daten werden durch die in Schritt 1 ausgewählte ZIP-Datei ersetzt. Es findet keine Zusammenführung statt.');
 const apply=make(three,'button',ai?'KI-Ergebnis jetzt importieren':'Daten jetzt wiederherstellen');
 const status=make(root,'p');status.setAttribute('role','status');
 for(const b of [safety,download,share,apply])b.type='button';
 let candidate=null,backup=null,canShare=false,working=false;
 function draw(){check.disabled=working||!backup;input.disabled=working||!db;two.hidden=!candidate;three.hidden=!candidate||!backup||!check.checked;options.hidden=!backup;share.hidden=!canShare;summary.hidden=!candidate;safety.disabled=working||!candidate;download.disabled=share.disabled=working;apply.disabled=working||!candidate||!backup||!check.checked;h1.textContent=(candidate?'✓ ':'')+'1. '+fileLabel+' auswählen';h2.textContent=(backup&&check.checked?'✓ ':'')+'2. Aktuelle Daten vorsorglich sichern';}
 function reset(){candidate=backup=null;canShare=false;check.checked=false;summary.textContent=filename.textContent='';draw();}
 reset();status.textContent='Schritt 1: Bitte '+fileLabel+' auswählen.';
 input.onchange=async()=>{reset();const f=input.files?.[0];if(!f){status.textContent='Schritt 1: Bitte '+fileLabel+' auswählen.';return;}working=true;draw();status.textContent=fileLabel+' wird geprüft …';try{candidate=await inspectBackup(db,f,n=>status.textContent='Prüfe '+n+' …');const m=candidate.manifest;
 if(ai&&(!validSource(m)||m.sourceEnvironment==='UNKNOWN'||NutriTrackBuild.detectEnvironment(location.href).name!==m.sourceEnvironment||
  (/^NutriTrack_(PROD|TEST|DEV|UNKNOWN)_/.exec(f.name)?.[1]??m.sourceEnvironment)!==m.sourceEnvironment)){
  candidate=null;throw Error('KI-Ergebnis benötigt eine eindeutige, zur App passende Quellumgebung.');
 }
 candidate.origin=describeOrigin(m,f.name);summary.textContent='Datei: '+f.name+'\nSicherung: '+new Date(m.createdAt).toLocaleString('de-DE')+'\n'+candidate.origin+'\nApp-Version: '+m.appVersion+'\n'+Object.entries(m.counts).map(([k,v])=>({foods:'Lebensmittel',nutrients:'Nährwertversionen',images:'Bilder',settings:'Einstellungen',recipes:'Rezepte',recipeVersions:'Rezeptversionen',preparations:'Zubereitungen',mealTemplates:'Mahlzeitenvorlagen',diary:'Tagebucheinträge',targets:'Ziele',categories:'Kategorien',importQueue:'Importwarteschlange'}[k]||k)+': '+v).join('\n');status.textContent=fileLabel+' erfolgreich geprüft. Weiter mit Schritt 2: aktuelle Daten sichern.';}catch(e){status.textContent=fileLabel+' abgelehnt: '+e.message;}finally{working=false;draw();}};
 safety.onclick=async()=>{backup=null;canShare=false;check.checked=false;working=true;draw();try{backup=await createSafetyBackup(db,p=>status.textContent='Sicherheitsbackup wird erstellt: '+Math.round(p)+' %');filename.textContent=backup.name;try{canShare=Boolean(navigator.share&&navigator.canShare?.({files:[new File([backup.blob],backup.name,{type:'application/zip'})]}));}catch{canShare=false;}status.textContent='Sicherheitsbackup bereit. Bitte herunterladen oder in Dateien sichern und anschließend das Kästchen bestätigen.';}catch(e){backup=null;status.textContent='Sicherheitsbackup fehlgeschlagen: '+e.message;}finally{working=false;draw();}};
 download.onclick=()=>{if(!backup)return;const u=URL.createObjectURL(backup.blob),a=document.createElement('a');a.href=u;a.download=backup.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);status.textContent='Download angefordert. Bitte gespeicherte Datei prüfen und das Kästchen bestätigen.';};
 share.onclick=async()=>{if(!backup)return;working=true;draw();try{await navigator.share({files:[new File([backup.blob],backup.name,{type:'application/zip'})]});status.textContent='Bitte Ablage prüfen und das Kästchen bestätigen.';}catch(e){status.textContent=e.name==='AbortError'?'Teilen abgebrochen. Sicherheitsbackup bleibt bereit.':'Teilen fehlgeschlagen: '+e.message;}finally{working=false;draw();}};
 check.onchange=()=>{draw();status.textContent=check.checked?'Schritt 3: '+title+'.':'Schritt 2: Bitte externe Ablage bestätigen.';};
 apply.onclick=async()=>{
  if(working||!candidate||!backup||!check.checked)return;
  if(!confirm(title+' – ACHTUNG: Alle aktuellen Datenbanktabellen außer internen Backups werden durch die ausgewählte ZIP-Datei ersetzt.\n'+candidate.origin+'\nFortfahren?')||beforeRestore?.()===false)return;
  working=true;
  draw();
  status.textContent='Sicherungsstand wird verglichen. '+title+' …';
  try{
   await replaceBackupData(db,candidate.data,backup,ai);
  }catch(error){
   working=false;
   backup=null;
   check.checked=false;
   draw();
   status.textContent=title+' abgebrochen. '+error.message+' Bitte aktuelle Daten erneut sichern.';
   onRestoreError?.();
   return;
  }
  h3.textContent='✓ 3. '+title;
  status.textContent=done+' App wird neu geladen.';
  alert(done+' Bitte Lebensmittel und Bilder kontrollieren.');
  beforeReload?.();
  location.reload();
 };
}
