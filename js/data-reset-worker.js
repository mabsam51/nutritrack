import {checkEstimatePhotos} from './estimated-meal-data.js';
import {assertDeletionDependencies,planReset} from './data-reset-plan.js';
import {generationKey,guardedWrite,isGenerationRecord,newGeneration,openDatabase,stores} from './database.js';
import {draftKind,checkDraftMeal,dayId} from './meal-reference.js';
import {equal} from './snapshot-equality.js';

function indexed(rows){
 if(!Array.isArray(rows)||rows.some(row=>typeof row?.id!=='string'))throw Error('Unbekannte Datensatzkennungen. Vorgang gesperrt.');
 const map=new Map(rows.map(row=>[row.id,row]));
 if(map.size!==rows.length)throw Error('Doppelte Datensatzkennungen.');
 return map;
}

function historicalBackupSettings(rows){
 return rows.filter(row=>{
  if(row.id!=='lastBackupExport'||Object.keys(row).length!==2||typeof row.value!=='string')return true;
  const time=new Date(row.value);
  return !Number.isFinite(time.getTime())||time.toISOString()!==row.value;
 });
}

function check(left,right,reader,name){
 const expected=indexed(right);
 if(left.length!==expected.size||left.some(row=>!expected.has(row.id)||!equal(row,expected.get(row.id),reader)))
  throw Error('Inhaltsabweichung in '+name+'. Bitte Daten und Sicherung erneut prüfen.');
}

function verifyTransaction(tx,expected,reader,names,done,fail,live){
 let left=names.length;
 for(const name of names){
  const wanted=indexed(expected[name]);
  if(live)live[name]=[];
  const result=tx.objectStore(name).openCursor();
  result.onsuccess=()=>{
   try{
    const cursor=result.result;
    if(cursor){
     if(name!=='settings'||!isGenerationRecord(cursor.value)){
      if(!wanted.has(cursor.primaryKey)||!equal(cursor.value,wanted.get(cursor.primaryKey),reader))
       throw Error('Inhaltsabweichung in '+name+'.');
      wanted.delete(cursor.primaryKey);
      if(live)live[name].push(cursor.value);
     }
     cursor.continue();
    }else{
     if(wanted.size)throw Error('Inhaltsabweichung in '+name+'.');
     if(--left===0)done();
    }
   }catch(error){fail(error);}
  };
 }
}

function apply(db,generation,before,after,reset,reader){
 return new Promise((resolve,reject)=>{
  guardedWrite(db,stores,tx=>{
   let reason;
   const fail=error=>{reason=error;tx.abort();};
   tx.onabort=()=>reject(reason||tx.error||Error('Der Vorgang wurde zurückgerollt.'));
   tx.oncomplete=resolve;
   const generationRow=reset?newGeneration():null;
   const names=reset?stores:stores.filter(name=>name!=='backups');
   // Determine dependency relevance from the actual removals, not the caller's claimed operation.
   const removesDomainRows=!reset&&['foods','nutrients','images','diary','targets','categories','recipes','recipeVersions','preparations'].some(name=>{
    const remaining=indexed(after[name]);
    return before[name].some(row=>!remaining.has(row.id));
   });
   const live=removesDomainRows?{}:null;
   verifyTransaction(tx,before,reader,names,()=>{
    if(live){
     assertDeletionDependencies(live);assertDeletionDependencies(after);
     const kept=indexed(after.foods);
     const ids=live.foods.filter(f=>!kept.has(f.id)).map(f=>f.id);
     if(ids.length){
      // Reconstruct from the exact baseline just compared under this lock.
      const expected=planReset(before,{area:'foods',ids,all:ids.length===live.foods.length}).after;
      for(const name of names)check(expected[name],after[name],reader,name);
     }
    }
    for(const name of names){
     const store=tx.objectStore(name);
     if(reset){
      store.clear();
      for(const row of after[name])store.add(row);
      if(name==='settings')store.add(generationRow);
      continue;
     }
     const old=indexed(before[name]),next=indexed(after[name]);
     for(const id of old.keys())if(!next.has(id))store.delete(id);
     for(const [id,row] of next)if(!old.has(id)||!equal(row,old.get(id),reader))store.put(row);
    }
    const checkGeneration=tx.objectStore('settings').get(generationKey);
    checkGeneration.onsuccess=()=>{
     if(checkGeneration.result?.value!==(generationRow?.value??generation.generation))
      fail(Error('Datenbankgeneration konnte nicht bestätigt werden.'));
    };
    verifyTransaction(tx,after,reader,names,()=>{},fail);
   },fail,live);
  },reject,generation);
 });
}

// Full restore replaces only export stores. Unlike reset it must preserve the
// local generation and compare every setting, including backup bookkeeping.
function restore(db,{generation,revision,before,after},reader){
 const names=stores.filter(name=>name!=='backups');
 for(const data of [before,after]){
  if(!data||Object.keys(data).length!==names.length)throw Error('Sicherungsdaten unvollständig.');
  for(const name of names)indexed(data[name]);
  checkEstimatePhotos(data);
  const days=indexed(data.diary);
  for(const draft of data.preparations)if(draft.kind===draftKind){
   checkDraftMeal(draft,days.get(dayId(draft.date)));
  }
 }
 return new Promise((resolve,reject)=>{
  guardedWrite(db,names,(tx,previous,next)=>{
   if((previous.writeId??null)!==revision)throw Error('Seit der Sicherung wurden Daten geändert.');
   let reason;
   const fail=error=>{reason=error;tx.abort();};
   tx.onabort=()=>reject(reason||tx.error||Error('Wiederherstellung abgebrochen.'));
   tx.oncomplete=resolve;
   verifyTransaction(tx,before,reader,names,()=>{
    const local={...next,restoreId:crypto.randomUUID()};
    for(const name of names){
     const store=tx.objectStore(name);
     store.clear();
     for(const row of after[name])store.add(row);
    }
    const settings=tx.objectStore('settings');
    settings.add(local);
    const check=settings.get(generationKey);
    check.onsuccess=()=>{
     if(!equal(check.result,local,reader))fail(Error('Lokale Schreibsperre konnte nicht geprüft werden.'));
    };
    verifyTransaction(tx,after,reader,names,()=>{},fail);
   },fail);
  },reject,generation);
 });
}

// Product exchange is additive. Never clear a store or run the restore/reset path.
function exchange(db,{generation,revision,before,after},reader){
 const names=stores.filter(name=>name!=='backups');
 return new Promise((resolve,reject)=>{
  guardedWrite(db,names,(tx,previous)=>{
   if((previous.writeId??null)!==revision)throw Error('Daten seit der Produktprüfung geändert. ZIP erneut auswählen.');
   let reason;
   const fail=error=>{reason=error;tx.abort();};
   tx.onabort=()=>reject(reason||tx.error||Error('Produktimport zurückgerollt.'));
   tx.oncomplete=resolve;
   // Compare all decision inputs, including the bytes used for image matching,
   // under the lock. Any changed conflict, counter or reference invalidates review.
   verifyTransaction(tx,before,reader,names,()=>{
    for(const name of ['foods','nutrients','images','settings']){
     const old=indexed(before[name]),rows=indexed(after[name]),store=tx.objectStore(name);
     for(const id of old.keys())if(!rows.has(id))throw Error('Löschen beim Import gesperrt.');
     for(const [id,row] of rows){
      const prior=old.get(id);
      if(prior&&equal(row,prior,reader))continue;
      if(name==='settings'){
       if(!/^(foodCounter|nutrientVersion:.+|imageVersion:.+:(PROD|NW))$/.test(id)||
         !Number.isSafeInteger(row.value)||row.value<=(prior?.value??0))throw Error('Zählerkonflikt.');
      }else if(prior&&(name!=='foods'||prior.code!==row.code))throw Error('Historienkonflikt.');
      if(prior)store.put(row);
      else store.add(row);
     }
    }
    verifyTransaction(tx,after,reader,names,()=>{},fail);
   },fail);
  },reject,generation);
 });
}

self.onmessage=async({data:request})=>{
 let db;
 try{
  if(typeof FileReaderSync!=='function')throw Error('Dieser Browser unterstützt den sicheren Inhaltsvergleich nicht.');
  const reader=new FileReaderSync();
  if(request.operation==='compare'){
   for(const name of stores){
    if(name==='backups')continue;
    const project=name==='settings'?historicalBackupSettings:rows=>rows;
    check(project(request.before[name]),project(request.backup[name]),reader,name);
   }
  }else if(request.operation==='compareInternal'){
   check(request.before,request.backup,reader,'backups');
  }else if(request.operation==='exchange'||request.operation==='apply'||request.operation==='restore'){
   if(!request.generation)throw Error('Schreibkontext fehlt.');
   db=await openDatabase({allowUpgrade:false});
   if(request.operation==='restore')await restore(db,request,reader);
   else if(request.operation==='exchange')await exchange(db,request,reader);
   else await apply(db,request.generation,request.before,request.after,request.reset,reader);
  }else throw Error('Unbekannter Vorgang.');
  self.postMessage({ok:true});
 }catch(error){self.postMessage({error:error.message});}
 finally{db?.close();}
};
