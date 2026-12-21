import {helpButton} from './manual.js';
import {writeContext} from './database.js';
import {buildBackupFromSnapshot,estimateBackup,readBackupSnapshot} from './backup.js';
import {inspectBackup} from './restore.js';
import {detectImageMime,formatBytes,imageSkipReasons,isHeifMime,normalizeOptimization,preparePicture} from './image-optimization.js';

function countSkip(counts,reason,count=1){
 counts.set(reason,(counts.get(reason)??0)+count);
}

function candidates(foods,images){
 const byId=new Map(images.map(image=>[image.id,image]));
 const groups=new Map();
 for(const image of images){
  if(!groups.has(image.foodId))groups.set(image.foodId,new Map());
  const types=groups.get(image.foodId);
  if(!types.has(image.type))types.set(image.type,[]);
  types.get(image.type).push(image);
 }
 const eligible=[],skips=new Map();
 for(const food of foods){
  for(const [type,reference] of [['PROD','productImageId'],['NW','nutritionImageId']]){
   const group=groups.get(food.id)?.get(type);
   if(!group)continue;
   const active=byId.get(food[reference]);
   const versions=new Set();
   const sound=group.every(image=>{
    if(!Number.isSafeInteger(image.version)||image.version<1||versions.has(image.version))return false;
    versions.add(image.version);
    if(image.previousImageId==null)return true;
    const previous=byId.get(image.previousImageId);
    // Strictly decreasing versions rule out cycles and chains entering them.
    return previous?.foodId===food.id&&previous.type===type&&previous.version<image.version;
   });
   if(!sound||(food[reference]!=null&&(active?.foodId!==food.id||active.type!==type))){
    countSkip(skips,'history',group.length);
    continue;
   }
   for(const image of group){
    if(image.optimization)countSkip(skips,'alreadyOptimized');
    else if(image.blob instanceof Blob&&image.blob.size>0&&typeof image.filename==='string'&&/\.[A-Za-z0-9]+$/.test(image.filename)){
     eligible.push(image);
    }else countSkip(skips,'invalid');
   }
  }
 }
 for(const image of images.filter(i=>['GEF','GER'].includes(i.type))){
  const prev=byId.get(image.previousImageId);
  if(!image.ownerId||!Number.isSafeInteger(image.version)||image.version<1||
   image.previousImageId!=null&&!(prev?.ownerId===image.ownerId&&prev.type===image.type&&prev.version<image.version)){
   countSkip(skips,'history');
  }else if(image.optimization)countSkip(skips,'alreadyOptimized');
  else if(image.blob instanceof Blob&&image.blob.size&&/\.[a-z0-9]+$/i.test(image.filename))eligible.push(image);
  else countSkip(skips,'invalid');
 }
 const unassigned=images.length-eligible.length-[...skips.values()].reduce((sum,count)=>sum+count,0);
 const owners=new Set(foods.map(f=>f.id));
 const historical=images.filter(i=>i.type==='PROD'&&!owners.has(i.foodId)).length;
 if(historical)countSkip(skips,'historical',historical);
 if(unassigned>historical)countSkip(skips,'history',unassigned-historical);
 return {eligible,skips};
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
  catch(error){
   if(isHeifMime(mime)||error.name==='EncodingError')return {skipReason:'decode'};
   throw error;
  }
  signal.throwIfAborted();
  const profile=image.type==='NW'?'NW':'PROD';
  const longest=Math.max(decoded.naturalWidth,decoded.naturalHeight);
  if(mime==='image/jpeg'&&longest<=profiles[profile].maxEdge)return {skipReason:'withinProfile'};
  const result=await preparePicture(original,decoded,profiles,profile,signal,{strict:true,hashOriginal:false});
  signal.throwIfAborted();
  if(!result.blob)return {skipReason:result.skipReason??'smaller'};
  return {replacement:{...image,blob:result.blob,mime:result.blob.type,size:result.blob.size,
   filename:image.filename.replace(/\.[A-Za-z0-9]+$/,'.jpg'),optimization:result.optimization}};
 }catch(error){
  if(error.name==='ImageFormatError')return {skipReason:'invalid'};
  throw error;
 }finally{
  decoded?.removeAttribute('src');
  if(url)URL.revokeObjectURL(url);
 }
}

export function applyImageMaintenance(baseline,replacements,generation){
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
  try{worker.postMessage({baseline,replacements,generation});}
  catch(error){fail(error);}
 });
}

const bytesOf=images=>images.reduce((sum,image)=>sum+(image.blob?.size??0),0);
function resultBytes(value){
 return value==null?'Nicht ermittelbar':value<1024?value+' Byte':formatBytes(value)+' ('+value+' Byte)';
}

export function renderImageMaintenance(section,db){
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
  helpButton(dialog,'optimization');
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
  let backup,baseline,source,replacements,applying=false,busy=false,finished=false,offered=false;
  let before,total,checkedCount=0,errors=0,reported=false,skips=new Map();
  function measure(images){
   before=bytesOf(images);
   total=images.length;
  }
  async function report(state,reason){
   if(reported)return;
   reported=true;
   const stored=state==='stored',optimized=stored?replacements.length:0;
   // The worker acknowledges all replacements only after transaction.oncomplete.
   // The input snapshot and all unchanged blobs were compared under the same lock.
   let after;
   if(stored){
    const changes=new Map(replacements.map(image=>[image.id,image]));
    after=bytesOf(source.images.map(image=>changes.get(image.id)??image));
   }else{
    try{
     const images=await new Promise((resolve,reject)=>{
      const req=db.transaction('images').objectStore('images').getAll();
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error);
     });
     if(before==null)measure(images);
     after=bytesOf(images);
    }catch{errors++;}
   }
   const savedBytes=stored?before-after:0;
   const percent=before>0?(100*savedBytes/before).toLocaleString('de-DE',{maximumFractionDigits:2})+' %':'entfällt';
   const title=state==='cancel'?'Bildoptimierung abgebrochen':errors?'Ergebnis mit Fehlerhinweisen':
    stored?'Bildoptimierung abgeschlossen':'Keine Optimierung erforderlich';
   const outcome=stored?'Änderungen gespeichert.':state==='failure'?'Änderungen konnten nicht gespeichert werden.':'Änderungen nicht gespeichert.';
   dialog.replaceChildren();
   add(dialog,'h2',title);
   add(dialog,'strong',outcome).setAttribute('role','status');
   if(reason)add(dialog,'p',reason);
   if(!stored&&after!=null&&before!==after)add(dialog,'p','Der Bildbestand wurde anderweitig geändert. Dieser Lauf hat nichts eingespart.');
   const list=add(dialog,'dl');
   function metric(name,value){
    add(list,'dt',name);
    add(list,'dd',String(value));
   }
   metric('Bildspeicher vorher',resultBytes(before));
   metric('Bildspeicher nachher',resultBytes(after));
   metric('Ersparnis',resultBytes(savedBytes)+' · '+percent);
   metric('Geprüfte Bilder',checkedCount);
   metric('Optimiert und gespeichert',optimized);
   metric('Unverändert oder übersprungen',total==null?'Unbekannt':total-optimized);
   metric('Fehler',errors);
   if(skips.size){
    add(dialog,'h3','Gründe für übersprungene Bilder');
    const reasons=add(dialog,'ul');
    for(const [reason,count] of skips)add(reasons,'li',count+' × '+imageSkipReasons[reason]);
   }
   backup=baseline=source=replacements=null;
   const ok=button(dialog,'Ergebnis bestätigen');
   ok.onclick=()=>{dialog.close();dialog.remove();open.focus();};
   ok.focus({preventScroll:true});
   dialog.scrollTop=0;
  }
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
   if(applying||reported)return;
   control.abort();
   report('cancel');
  }
  close.onclick=dismiss;
  dialog.oncancel=event=>{event.preventDefault();dismiss();};
  saved.onchange=draw;

  async function run(task){
   busy=true;
   draw();
   try{await task();}
   catch(error){
    if(signal.aborted)return;
    errors++;
    await report(applying?'failure':'error',error.message||'Die Verarbeitung ist fehlgeschlagen.');
   }
   finally{busy=false;if(!signal.aborted)draw();}
  }
  function describe(data){
   const {eligible}=candidates(data.foods,data.images);
   const bytes=data.images.reduce((sum,image)=>sum+(image.blob?.size||0),0);
   return eligible.length+' Bilder zur Prüfung · '+(data.images.length-eligible.length)+' ausgeschlossen · '+formatBytes(bytes)+' Bilddaten';
  }
  create.onclick=()=>run(async()=>{
   info.textContent='Vollständige Sicherung wird erstellt und geprüft …';
   const captured=await readBackupSnapshot(db);
   signal.throwIfAborted();
   const archive=await buildBackupFromSnapshot(captured,db.version);
   signal.throwIfAborted();
   const checked=await inspectBackup(db,new File([archive.blob],archive.name));
   signal.throwIfAborted();
   measure(captured.images);
   const classified=candidates(checked.data.foods,checked.data.images);
   skips=classified.skips;
   if(!classified.eligible.length)return report('none');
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
   try{
    await navigator.share({files:[new File([backup.blob],backup.name,{type:'application/zip'})]});
    offered=true;
   }catch(error){
    info.textContent=error.name==='AbortError'?'Teilen abgebrochen. Die Sicherung ist weiterhin verfügbar.':'Teilen fehlgeschlagen. Bitte die Sicherung herunterladen.';
   }
  });
  start.onclick=()=>run(async()=>{
   if(!saved.checked)return;
   const {eligible:list,skips:excluded}=candidates(baseline.foods,baseline.images);
   skips=excluded;
   const settings=normalizeOptimization(baseline.settings.find(row=>row.id==='imageOptimization')?.value);
   // The enabled setting controls automatic processing of new pictures only.
   const profiles={...settings,enabled:true};
   let skipped=0,savedBytes=0;
   const output=new Map();
   progress.hidden=false;
   progress.max=list.length;
   progress.value=0;
   const profileText='Produkt, Gefäß und Gericht: '+profiles.PROD.maxEdge+' px / '+profiles.PROD.quality+' %, Nährwerte: '+
    profiles.NW.maxEdge+' px / '+profiles.NW.quality+' %.';
   const update=()=>{info.textContent='Optimierung · Vorschau (noch nicht gespeichert) · '+progress.value+' / '+list.length+' geprüft · '+output.size+' vorbereitet · '+
    skipped+' übersprungen · '+formatBytes(savedBytes)+' mögliche Ersparnis. '+profileText;};
   update();
   for(const image of list){
    signal.throwIfAborted();
    const {replacement:next,skipReason}=await optimize(image,profiles,signal);
    signal.throwIfAborted();
    checkedCount++;
    if(next){
     output.set(next.id,next);
     savedBytes+=image.blob.size-next.blob.size;
    }else{
     skipped++;
     countSkip(skips,skipReason);
     if(['decode','invalid','encode'].includes(skipReason))errors++;
    }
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
   if(!output.size)return report('none');
   info.textContent+=' Arbeitskopie geprüft. Übernahme ausdrücklich bestätigen.'+(errors?' Nicht verarbeitbare Bilder: '+errors+'.':'');
   finished=true;
  });
  apply.onclick=()=>{
   if(!saved.checked||!replacements?.length||!confirm('Die geprüften kleineren Bildfassungen jetzt übernehmen?'))return;
   applying=true;
   run(async()=>{
    info.textContent='Übernahme · Datenbestand wird atomar geprüft und gespeichert …';
    await applyImageMaintenance(source,replacements,writeContext(db));
    await report('stored',errors?'Nicht verarbeitbare Bilddaten blieben unverändert.':'');
   });
  };
  draw();
  dialog.showModal();
  run(async()=>{
   info.textContent='Analyse · Bildbestand wird geprüft …';
   const data=await estimateBackup(db);
   signal.throwIfAborted();
   measure(data.images);
   const classified=candidates(data.foods,data.images);
   skips=classified.skips;
   if(!classified.eligible.length)return report('none');
   info.textContent=describe(data)+' vor der Sicherung.';
  });
 };
}
