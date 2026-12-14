import {buildBackupFromSnapshot,estimateBackup,readBackupSnapshot} from './backup.js';
import {inspectBackup} from './restore.js';
import {detectImageMime,formatBytes,normalizeOptimization,preparePicture} from './image-optimization.js';

function candidates(foods,images){
 const byId=new Map(images.map(image=>[image.id,image]));
 const groups=new Map();
 for(const image of images){
  if(!groups.has(image.foodId))groups.set(image.foodId,new Map());
  const types=groups.get(image.foodId);
  if(!types.has(image.type))types.set(image.type,[]);
  types.get(image.type).push(image);
 }
 const eligible=[];
 for(const food of foods){
  for(const [type,reference] of [['PROD','productImageId'],['NW','nutritionImageId']]){
   const group=groups.get(food.id)?.get(type);
   if(!group)continue;
   const active=byId.get(food[reference]);
   if(food[reference]!=null&&(active?.foodId!==food.id||active.type!==type))continue;
   const versions=new Set();
   const sound=group.every(image=>{
    if(!Number.isSafeInteger(image.version)||image.version<1||versions.has(image.version))return false;
    versions.add(image.version);
    if(image.previousImageId==null)return true;
    const previous=byId.get(image.previousImageId);
    // Strictly decreasing versions rule out cycles and chains entering them.
    return previous?.foodId===food.id&&previous.type===type&&previous.version<image.version;
   });
   if(sound)eligible.push(...group.filter(image=>!image.optimization&&image.blob instanceof Blob&&
    image.blob.size>0&&typeof image.filename==='string'&&/\.[A-Za-z0-9]+$/.test(image.filename)));
  }
 }
 return eligible;
}

async function optimize(image,profiles,signal){
 let url,decoded;
 try{
  signal.throwIfAborted();
  const mime=await detectImageMime(image.blob);
  const original=image.blob.slice(0,image.blob.size,mime);
  url=URL.createObjectURL(original);
  decoded=new Image();
  decoded.src=url;
  try{await decoded.decode();}
  catch(error){if(error.name==='EncodingError')return;throw error;}
  signal.throwIfAborted();
  const longest=Math.max(decoded.naturalWidth,decoded.naturalHeight);
  if(mime==='image/jpeg'&&longest<=profiles[image.type].maxEdge)return;
  const result=await preparePicture(original,decoded,profiles,image.type,signal,{strict:true,hashOriginal:false});
  signal.throwIfAborted();
  if(!result.blob)return;
  return {...image,blob:result.blob,mime:result.blob.type,size:result.blob.size,
   filename:image.filename.replace(/\.[A-Za-z0-9]+$/,'.jpg'),optimization:result.optimization};
 }catch(error){
  if(error.name==='ImageFormatError')return;
  throw error;
 }finally{
  decoded?.removeAttribute('src');
  if(url)URL.revokeObjectURL(url);
 }
}

export function applyImageMaintenance(baseline,replacements){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./image-maintenance-worker.js',import.meta.url),{type:'module'});
  function fail(error){
   worker.terminate();
   reject(error);
  }
  worker.onmessage=({data})=>{
   worker.terminate();
   if(data.ok)resolve();
   else reject(Error(data.error));
  };
  worker.onerror=()=>fail(Error('Der sichere Hintergrundvergleich konnte nicht ausgeführt werden.'));
  worker.onmessageerror=()=>fail(Error('Die Sicherungsdaten konnten nicht an den sicheren Vergleich übergeben werden.'));
  try{worker.postMessage({baseline,replacements});}
  catch(error){fail(error);}
 });
}

export function renderImageMaintenance(section,db,onApplied){
 function add(parent,tag,text){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  parent.append(node);
  return node;
 }
 function button(parent,text){
  const node=add(parent,'button',text);
  node.type='button';
  return node;
 }
 const open=button(section,'Gespeicherte Bilder optimieren');
 open.disabled=!db;
 open.onclick=()=>{
  const dialog=add(section,'dialog');
  dialog.setAttribute('aria-label','Gespeicherte Bilder optimieren');
  add(dialog,'h2','Gespeicherte Bilder optimieren');
  add(dialog,'p','Die Optimierung ist verlustbehaftet. Die ursprünglichen Bildbytes bleiben in der externen Sicherung. Erst die bestätigte Übernahme ersetzt die Bildbytes in NutriTrack.');
  const info=add(dialog,'p');
  info.setAttribute('role','status');
  const progress=add(dialog,'progress');
  progress.hidden=true;
  const create=button(dialog,'Vollständige Sicherung erstellen');
  const download=button(dialog,'Sicherung herunterladen');
  const share=button(dialog,'Sicherung teilen / in Dateien sichern');
  const confirmLabel=add(dialog,'label');
  const saved=add(confirmLabel,'input');
  saved.type='checkbox';
  confirmLabel.append(' Ich habe die vollständige Sicherung außerhalb von NutriTrack gespeichert und geprüft.');
  const start=button(dialog,'Optimierung starten');
  const apply=button(dialog,'Optimierten Bestand übernehmen');
  const close=button(dialog,'Abbrechen');
  const control=new AbortController();
  const {signal}=control;
  let backup,baseline,source,replacements,summary,applying=false,busy=false,finished=false,offered=false;
  function draw(){
   create.disabled=busy||!!baseline||finished;
   download.hidden=!backup;
   download.disabled=share.disabled=busy;
   let canShare=false;
   if(backup&&navigator.share){
    try{canShare=Boolean(navigator.canShare?.({files:[new File([backup.blob],backup.name,{type:'application/zip'})]}));}
    catch{}
   }
   share.hidden=!canShare;
   confirmLabel.hidden=!backup||finished;
   saved.disabled=busy||!offered;
   start.disabled=!baseline||!saved.checked||busy||finished;
   apply.disabled=!replacements?.length||!saved.checked||busy;
   close.disabled=applying;
  }
  function dismiss(){
   if(applying)return;
   control.abort();
   backup=baseline=source=replacements=null;
   dialog.close();
   dialog.remove();
   open.focus();
  }
  close.onclick=dismiss;
  dialog.oncancel=event=>{event.preventDefault();dismiss();};
  saved.onchange=draw;

  async function run(task){
   busy=true;
   draw();
   try{await task();}
   catch(error){if(!signal.aborted)info.textContent=error.message||'Die Verarbeitung ist fehlgeschlagen.';}
   finally{busy=false;if(!signal.aborted)draw();}
  }
  function describe(data){
   const list=candidates(data.foods,data.images);
   const bytes=data.images.reduce((sum,image)=>sum+(image.blob?.size||0),0);
   return list.length+' Bilder zur Prüfung · '+(data.images.length-list.length)+' ausgeschlossen · '+formatBytes(bytes)+' Bilddaten';
  }
  create.onclick=()=>run(async()=>{
   info.textContent='Vollständige Sicherung wird erstellt und geprüft …';
   const captured=await readBackupSnapshot(db);
   signal.throwIfAborted();
   const archive=await buildBackupFromSnapshot(captured,db.version);
   signal.throwIfAborted();
   const checked=await inspectBackup(db,new File([archive.blob],archive.name));
   signal.throwIfAborted();
   if(!candidates(checked.data.foods,checked.data.images).length)throw Error('Keine geeigneten gespeicherten Bilder gefunden.');
   backup=archive;
   baseline=checked.data;
   source=captured;
   info.textContent=describe(baseline)+'. Bitte die geprüfte Sicherung extern speichern und die Ablage bestätigen.';
  });
  download.onclick=()=>{
   const url=URL.createObjectURL(backup.blob);
   const anchor=add(dialog,'a');
   anchor.href=url;
   anchor.download=backup.name;
   anchor.click();
   anchor.remove();
   offered=true;
   draw();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  share.onclick=()=>run(async()=>{
   await navigator.share({files:[new File([backup.blob],backup.name,{type:'application/zip'})]});
   offered=true;
  });
  start.onclick=()=>run(async()=>{
   if(!saved.checked)return;
   const list=candidates(baseline.foods,baseline.images);
   const settings=normalizeOptimization(baseline.settings.find(row=>row.id==='imageOptimization')?.value);
   // The enabled setting controls automatic processing of new pictures only.
   const profiles={...settings,enabled:true};
   let skipped=0,savedBytes=0;
   const output=new Map();
   progress.hidden=false;
   progress.max=list.length;
   progress.value=0;
   const profileText='Produkt: '+profiles.PROD.maxEdge+' px / '+profiles.PROD.quality+' %, Nährwerte: '+
    profiles.NW.maxEdge+' px / '+profiles.NW.quality+' %.';
   const update=()=>{info.textContent=progress.value+' / '+list.length+' geprüft · '+output.size+' optimiert · '+
    skipped+' übersprungen · '+formatBytes(savedBytes)+' eingespart. '+profileText;};
   update();
   for(const image of list){
    signal.throwIfAborted();
    const next=await optimize(image,profiles,signal);
    if(next){
     output.set(next.id,next);
     savedBytes+=image.blob.size-next.blob.size;
    }else skipped++;
    progress.value++;
    update();
    await new Promise(resolve=>setTimeout(resolve,0));
   }
   signal.throwIfAborted();
   if(output.size){
    const working={...baseline,images:baseline.images.map(image=>output.get(image.id)||image)};
    const archive=await buildBackupFromSnapshot(working,db.version);
    signal.throwIfAborted();
    const validated=await inspectBackup(db,new File([archive.blob],archive.name));
    signal.throwIfAborted();
    const originals=new Map(source.images.map(image=>[image.id,image]));
    replacements=validated.data.images.filter(image=>output.has(image.id)).map(
     ({id,blob,mime,size,filename,optimization})=>({...originals.get(id),blob,mime,size,filename,optimization})
    );
   }
   summary=info.textContent;
   info.textContent+=' '+(output.size?'Arbeitskopie geprüft. Übernahme ausdrücklich bestätigen.':'Keine kleinere geeignete Fassung gefunden.');
   finished=true;
  });
  apply.onclick=()=>{
   if(!saved.checked||!replacements?.length||!confirm('Die geprüften kleineren Bildfassungen jetzt übernehmen?'))return;
   applying=true;
   run(async()=>{
    info.textContent='Datenbestand wird atomar geprüft und übernommen …';
    try{
     await applyImageMaintenance(source,replacements);
     info.textContent='Optimierter Bestand sicher übernommen. '+summary;
     onApplied();
    }finally{
     applying=false;
     backup=baseline=source=replacements=null;
     close.textContent='Schließen';
    }
   });
  };
  draw();
  dialog.showModal();
  run(async()=>{
   info.textContent='Bildbestand wird analysiert …';
   const data=await estimateBackup(db);
   signal.throwIfAborted();
   info.textContent=describe(data)+' vor der Sicherung.';
  });
 };
}
