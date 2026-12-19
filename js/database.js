import {equal} from './snapshot-equality.js';
export const databaseName='NutriTrackDB';
export const databaseVersion=3;
export const stores=Object.freeze(['foods','nutrients','images','recipes','recipeVersions','preparations','mealTemplates','diary','targets','categories','settings','importQueue','backups']);
// This out-of-band key cannot collide with the string IDs in format 1.
export const generationKey=Object.freeze(['nutritrack','local-write-generation']);
const generations=new WeakMap();
const generationError=()=>Error('Datenbestand wurde zurückgesetzt oder konnte nicht sicher geprüft werden. App neu laden und Bearbeitung erneut beginnen.');

export function isGenerationRecord(row){
 return Array.isArray(row?.id)&&row.id.length===generationKey.length&&
  row.id.every((part,index)=>part===generationKey[index]);
}
export function newGeneration(){
 return {id:generationKey,value:crypto.randomUUID()};
}
const uuid=value=>typeof value==='string'&&
 /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
function validGeneration(row){
 return isGenerationRecord(row)&&uuid(row.value)&&
  (row.restoreId===undefined||uuid(row.restoreId))&&
  (row.writeId===undefined||uuid(row.writeId));
}
function compatibleSchema(tx){
 const db=tx.db;
 return db.objectStoreNames.length===stores.length&&stores.every(name=>{
  if(!db.objectStoreNames.contains(name))return false;
  const store=tx.objectStore(name);
  return store.keyPath==='id'&&!store.autoIncrement&&store.indexNames.length===0;
 });
}

export function openDatabase({allowUpgrade=true}={}){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(databaseName,databaseVersion);
  let interrupted=false;
  request.onblocked=()=>{
   interrupted=true;
   reject(Error('Datenbank-Update blockiert. Andere NutriTrack-Fenster schließen und diese App neu laden.'));
  };
  request.onupgradeneeded=event=>{
   const tx=request.transaction;
   if(interrupted||!allowUpgrade||![0,1,2].includes(event.oldVersion)){
    tx.abort();
    return;
   }
   if(!event.oldVersion)for(const name of stores)request.result.createObjectStore(name,{keyPath:'id'});
   if(!compatibleSchema(tx)){
    tx.abort();
    return;
   }
   if(event.oldVersion===2){
    // Validate before the version change commits. Never replace a v2 generation.
    const current=tx.objectStore('settings').get(generationKey);
    current.onsuccess=()=>{if(!validGeneration(current.result))tx.abort();};
    return;
   }
   // add(), rather than put(), protects any existing unknown record using this key.
   tx.objectStore('settings').add(newGeneration());
  };
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
   const db=request.result;
   db.onversionchange=()=>db.close();
   if(interrupted){db.close();return;}
   if(db.objectStoreNames.length!==stores.length||!stores.every(name=>db.objectStoreNames.contains(name))){
    db.close();
    reject(generationError());
    return;
   }
   const tx=db.transaction(stores,'readonly');
   const compatibleSchemaAtOpen=compatibleSchema(tx);
   const requestGeneration=tx.objectStore('settings').get(generationKey);
   tx.onabort=()=>{db.close();reject(tx.error||generationError());};
   tx.oncomplete=()=>{
    if(!compatibleSchemaAtOpen||!validGeneration(requestGeneration.result)){
     db.close();
     reject(generationError());
     return;
    }
    const row=requestGeneration.result;
    generations.set(db,Object.freeze({generation:row.value,restoreId:row.restoreId??null}));
    resolve(db);
   };
  };
 });
}

export function writeContext(db){
 const value=generations.get(db);
 if(!value)throw generationError();
 return value;
}

export function loadedGeneration(db){
 return writeContext(db).generation;
}

// Workers must carry the initiating window's context, even when opened after a restore.
export function checkContext(db,row,expected=writeContext(db)){
 const loaded=writeContext(db);
 if(!validGeneration(row)||loaded.generation!==row.value||expected?.generation!==loaded.generation||
    loaded.restoreId!==(row.restoreId??null)||expected.restoreId!==loaded.restoreId)throw generationError();
}

// The generation read and every requested mutation share the same active transaction.
export function guardedWrite(db,names,run,reject,expected){
 let tx;
 try{
  writeContext(db);
  const scope=typeof names==='string'?[names]:names;
  tx=db.transaction([...new Set([...scope,'settings'])],'readwrite');
  const request=tx.objectStore('settings').get(generationKey);
  tx.addEventListener('abort',()=>{if(!tx.onabort)reject(tx.error||generationError());});
  request.onsuccess=()=>{
   try{
    const previous=request.result;
    checkContext(db,previous,expected);
    // Also detect a change that was subsequently reverted after the safety backup.
    const next={...previous,writeId:crypto.randomUUID()};
    tx.objectStore('settings').put(next);
    run(tx,previous,next);
   }catch(error){
    reject(error);
    tx.abort();
   }
  };
 }catch(error){
  if(tx)tx.abort();
  reject(error);
 }
}

export function getSetting(db,id){
 return new Promise((resolve,reject)=>{
  const request=db.transaction('settings').objectStore('settings').get(id);
  request.onsuccess=()=>resolve(request.result?.value);
  request.onerror=()=>reject(request.error);
 });
}

export function setSetting(db,id,value,original){
 if(typeof id!=='string'||arguments.length!==4)return Promise.reject(Error('Ausgangswert der Einstellung fehlt.'));
 return new Promise((resolve,reject)=>{
  guardedWrite(db,'settings',tx=>{
   const store=tx.objectStore('settings'),read=store.get(id);
   tx.oncomplete=()=>resolve();
   read.onsuccess=()=>{
    try{
     if(!equal(read.result?.value,original))throw Error('Einstellung wurde inzwischen geändert. Bitte neu laden.');
     store.put({...read.result,id,value});
    }catch(error){tx.abort();reject(error);}
   };
  },reject);
 });
}
