export const databaseName='NutriTrackDB';
export const databaseVersion=2;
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
function validGeneration(row){
 return isGenerationRecord(row)&&typeof row.value==='string'&&
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(row.value);
}
function compatibleSchema(tx){
 const db=tx.db;
 return db.objectStoreNames.length===stores.length&&stores.every(name=>{
  if(!db.objectStoreNames.contains(name))return false;
  const store=tx.objectStore(name);
  return store.keyPath==='id'&&!store.autoIncrement;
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
   if(interrupted||!allowUpgrade||![0,1].includes(event.oldVersion)){
    tx.abort();
    return;
   }
   if(!event.oldVersion)for(const name of stores)request.result.createObjectStore(name,{keyPath:'id'});
   if(!compatibleSchema(tx)){
    tx.abort();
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
    generations.set(db,requestGeneration.result.value);
    resolve(db);
   };
  };
 });
}

export function loadedGeneration(db){
 const value=generations.get(db);
 if(!value)throw generationError();
 return value;
}

// The generation read and every requested mutation share the same active transaction.
export function guardedWrite(db,names,run,reject,expected){
 let tx;
 try{
  const loaded=loadedGeneration(db);
  if(expected!==undefined&&expected!==loaded)throw generationError();
  const scope=typeof names==='string'?[names]:names;
  tx=db.transaction([...new Set([...scope,'settings'])],'readwrite');
  const request=tx.objectStore('settings').get(generationKey);
  tx.addEventListener('abort',()=>{if(!tx.onabort)reject(tx.error||generationError());});
  request.onsuccess=()=>{
   try{
    if(!validGeneration(request.result)||request.result.value!==loaded)throw generationError();
    run(tx);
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

export function setSetting(db,id,value){
 return new Promise((resolve,reject)=>{
  if(typeof id!=='string')return reject(Error('Ungültige Einstellungskennung.'));
  guardedWrite(db,'settings',tx=>{
   tx.oncomplete=()=>resolve();
   tx.objectStore('settings').put({id,value});
  },reject);
 });
}
