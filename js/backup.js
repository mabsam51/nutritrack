import {verifyTree} from './bls.js';
import {sha256} from '../vendor/noble/sha2.js';
export const seal=text=>Array.from(sha256(new TextEncoder().encode(text)),n=>n.toString(16).padStart(2,'0')).join('');
import {getSetting,setSetting,isGenerationRecord,checkContext} from './database.js';
import {formatBytes} from './image-optimization.js';
let loading,busy=false;
const {version,build,detectEnvironment}=NutriTrackBuild;
const filenames=new Map();

function backupName(environment,date){
 const pad=n=>String(n).padStart(2,'0');
 const stem='NutriTrack_'+environment+'_'+date.getFullYear()+pad(date.getMonth()+1)+pad(date.getDate())+'_'+pad(date.getHours())+pad(date.getMinutes())+pad(date.getSeconds());
 const count=(filenames.get(stem)||0)+1;
 filenames.set(stem,count);
 return stem+(count>1?'_'+pad(count):'')+'.zip';
}
export function zipEngine(){return loading||(loading=new Promise((resolve,reject)=>{if(globalThis.JSZip)return resolve(globalThis.JSZip);const s=document.createElement('script');s.src=new URL('../vendor/zip/jszip.min.js',import.meta.url).href;s.onload=()=>globalThis.JSZip?resolve(globalThis.JSZip):reject(Error('ZIP-Bibliothek fehlt'));s.onerror=()=>{s.remove();reject(Error('ZIP-Bibliothek nicht verfügbar'))};document.head.append(s)}).catch(e=>{loading=null;throw e}));}
export function captureBackup(db,{includeInternal=false}={}){
 return new Promise((resolve,reject)=>{
  const names=Array.from(db.objectStoreNames).filter(n=>includeInternal||n!=='backups');
  const tx=db.transaction(names,'readonly'),data={};
  let revision,error;
  for(const name of names){
   const req=tx.objectStore(name).getAll();
   req.onsuccess=()=>{
    if(name!=='settings'){data[name]=req.result;return;}
    try{
     const local=req.result.find(isGenerationRecord);
     checkContext(db,local);
     revision=local.writeId??null;
     data.settings=req.result.filter(row=>!isGenerationRecord(row));
    }catch(cause){error=cause;tx.abort();}
   };
  }
  tx.oncomplete=()=>{try{verifyTree(data);resolve({data,revision})}catch(e){reject(e)}};
  tx.onabort=()=>reject(error||tx.error||Error('Datenbank konnte nicht gelesen werden'));
 });
}

export async function readBackupSnapshot(db,options){
 return (await captureBackup(db,options)).data;
}
const safe=s=>String(s).replace(/[^a-zA-Z0-9._-]/g,'_').replace(/^\.+/,'_')||'file';
function encodeBackup(data,databaseVersion,date,source,writeEntry){
 if(databaseVersion!==8)throw Error('Sicherungsformat 2 erfordert DB8');
 const counts={},binary=[],digests={};
 let originalBinaryBytes=0;
 function encode(value,store,record,path=[]){
  if(value instanceof Blob){
   const folder=store==='images'?(record.type==='PROD'?'products':record.type==='NW'?'nutrition':'other'):store==='importQueue'?'imports':'other';
   const name='images/'+folder+'/'+String(binary.length+1).padStart(6,'0')+'_'+safe(record.filename||record.originalName||record.id||'file');
   writeEntry(name,value);
   binary.push({path:name,store,recordId:record.id,field:path,size:value.size,mime:value.type});
   originalBinaryBytes+=value.size;
   return {$nutritrackBlob:name};
  }
  if(Array.isArray(value))return value.map((v,i)=>encode(v,store,record,[...path,i]));
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,encode(v,store,record,[...path,k])]));
  return value;
 }
 for(const [store,rows] of Object.entries(data)){
  counts[store]=rows.length;
  const text=JSON.stringify({store,rows:rows.map(row=>encode(row,store,row))});
  digests[store]=seal(text);
  writeEntry('nt2/stores/'+store+'.json',text);
 }
 writeEntry('nt2/manifest.json',JSON.stringify({format:'NutriTrackBackup',formatVersion:2,digests,appVersion:version,buildId:build,
  sourceEnvironment:source.name,...(source.address?{sourceAddress:source.address}:{}),databaseVersion,
  createdAt:date.toISOString(),counts,binary,originalBinaryBytes,excludedStores:['backups']},null,2));
 return counts;
}

export const backupLimit = 512*1024*1024;

export function backupCapacity(bytes){
 const ratio=bytes/backupLimit;
 const message=ratio>=1?'Geschätzte Kapazitätsgrenze erreicht':ratio>=0.9?'Warnung: Backup-Grenze fast erreicht':
  ratio>=0.7?'Hinweis: Erhöhte Backup-Auslastung':'Reguläre Backup-Auslastung';
 return {ratio,message};
}

export async function estimateBackup(db){
 const data=await readBackupSnapshot(db);
 const encoder=new TextEncoder();
 let bytes=0;
 encodeBackup(data,db.version,new Date(),detectEnvironment(location.href),(_name,value)=>{
  bytes+=value instanceof Blob?value.size:encoder.encode(value).byteLength;
 });
 return {foods:data.foods,images:data.images,settings:data.settings,bytes,...backupCapacity(bytes)};
}

export async function buildBackup(db,progress=()=>{}){
 const archive=await buildBackupFromSnapshot(await readBackupSnapshot(db),db.version,progress);
 // Use the restore validator on the exact output before exposing any download.
 const {inspectBackup}=await import('./restore.js');
 try{
  await inspectBackup(db,archive.blob);
 }catch(error){
  const reason=error.message?.includes('CRC32')?'Prüfsummenfehler in der ZIP-Datei.':error.message;
  throw Error('ZIP konnte nicht für die Wiederherstellung bestätigt werden. '+(reason||'Prüfung fehlgeschlagen.'));
 }
 return archive;
}

export async function buildBackupFromSnapshot(data,databaseVersion,progress=()=>{}){
 const Zip=await zipEngine(),zip=new Zip(),date=new Date(),source=detectEnvironment(location.href);
 let bytes=0;const encoder=new TextEncoder();
 const counts=encodeBackup(data,databaseVersion,date,source,(name,value)=>{
  bytes+=value instanceof Blob?value.size:encoder.encode(value).byteLength;
  if(bytes>backupLimit)throw Error('Entpackte Daten größer als 512 MiB.');
  if(value instanceof Blob)zip.file(name,value,{compression:'STORE'});
  else zip.file(name,value);
 });
 if(Object.keys(zip.files).length>=65535)throw Error('Zu viele Einträge für Standard-ZIP ohne ZIP64.');
 const blob=await zip.generateAsync({type:'blob',mimeType:'application/zip',compression:'DEFLATE',
  compressionOptions:{level:3},streamFiles:true},m=>progress(m.percent));
 if(blob.size>backupLimit)throw Error('ZIP größer als 512 MiB.');
 return {blob,name:backupName(source.name,date),counts};
}
export function renderBackup(panel,db,buttonLabel='Datensicherung erstellen',{sharedAnalysis=false,ai=false}={}){
 const root=document.createElement('section');panel.append(root);
 const make=(tag,text)=>{
  const e=document.createElement(tag);e.textContent=text;root.append(e);return e;
 };
 const button=text=>{
  const e=make('button',text);e.type='button';return e;
 };
 make('h2',ai?'Vollständiger KI-Export':'Datensicherung erstellen');
 make('p','ZIP mit Datenbank, gespeicherten Bildern und Historien. Nicht verschlüsselt. Sicher außerhalb der App ablegen.');
 const last=make('p','Letzter erstellter Export: –');
 const status=make('p','');status.setAttribute('role','status');
 const progress=make('progress','');progress.max=100;progress.hidden=true;
 const start=button(buttonLabel);start.disabled=!db||busy;
 const shareLabel='ZIP teilen / in Dateien sichern';
 // Nur der KI-Export behält zwei unabhängige Ausgabeaktionen.
 const extraDownload=ai?button('ZIP herunterladen'):null;
 if(extraDownload)extraDownload.hidden=true;
 const output=button(shareLabel);output.hidden=true;
 let result,shareFile;
 const capacity=make('p','');
 capacity.hidden=true;
 const showCapacity=estimate=>{
  if(!root.isConnected)return;
  capacity.hidden=!estimate||estimate.ratio<0.7;
  capacity.textContent=capacity.hidden?'':estimate.message+' · Geschätzter entpackter Umfang: '+formatBytes(estimate.bytes)+
   '. Für die Wiederherstellung gelten 512 MiB jeweils für die tatsächliche ZIP-Größe und den entpackten Inhalt.';
 };
 if(db&&!sharedAnalysis)estimateBackup(db).then(showCapacity).catch(()=>{});
 if(db)getSetting(db,'lastBackupExport').then(v=>{if(v)last.textContent='Letzter erstellter Export: '+new Date(v).toLocaleString('de-DE')}).catch(()=>{});
 function fileForSharing({blob,name}){
  try{
   if(typeof navigator.share!=='function')return null;
   const file=new File([blob],name,{type:'application/zip'});
   return navigator.canShare?.({files:[file]})?file:null;
  }catch{return null;}
 }
 start.onclick=async()=>{
  if(busy)return;
  busy=true;start.disabled=true;output.hidden=true;
  if(extraDownload)extraDownload.hidden=true;
  result=shareFile=null;progress.hidden=false;progress.value=0;
  status.textContent=(ai?'KI-Export':'Datensicherung')+' wird erstellt und geprüft. App geöffnet lassen.';
  try{
   const original=await getSetting(db,'lastBackupExport');
   result=await buildBackup(db,p=>progress.value=p);
   status.textContent=(ai?'KI-Export bereit: ':'Datensicherung bereit: ')+result.name+' · '+formatBytes(result.blob.size)+'. Bitte außerhalb der App sichern.';
   shareFile=fileForSharing(result);
   output.textContent=shareFile?shareLabel:'ZIP speichern';
   const now=new Date().toISOString();
   try{
    await setSetting(db,'lastBackupExport',now,original);
    last.textContent='Letzter erstellter Export: '+new Date(now).toLocaleString('de-DE');
   }catch{}
   output.hidden=ai&&!shareFile;
   if(extraDownload)extraDownload.hidden=false;
  }catch(e){status.textContent=(ai?'KI-Export':'Datensicherung')+' fehlgeschlagen: '+e.message;}
  finally{busy=false;start.disabled=false;progress.hidden=true;}
 };
 function download(){
  if(!result)return;
  const url=URL.createObjectURL(result.blob),a=document.createElement('a');
  a.href=url;a.download=result.name;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  status.textContent='Download angefordert. Bitte prüfen, ob die ZIP-Datei gespeichert wurde.';
 }
 if(extraDownload)extraDownload.onclick=download;
 output.onclick=async()=>{
  if(!shareFile)return download();
  if(output.disabled)return;
  output.disabled=start.disabled=true;
  try{
   await navigator.share({files:[shareFile]});
   status.textContent='Teilen beendet. Bitte Zielordner prüfen.';
  }catch(e){
   if(e.name==='AbortError')status.textContent='Teilen abgebrochen. ZIP weiterhin bereit.';
   else if(ai)status.textContent='Teilen fehlgeschlagen: '+e.message;
   else{
    shareFile=null;
    output.textContent='ZIP speichern';
    status.textContent='Teilen fehlgeschlagen. Die ZIP ist weiterhin bereit. Zum Herunterladen „ZIP speichern“ wählen.';
   }
  }finally{output.disabled=start.disabled=false;}
 };
 return showCapacity;
}
