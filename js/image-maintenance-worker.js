import {guard} from './schutz.js';
import {equal} from './snapshot-equality.js';
import {guardedWrite,isGenerationRecord,openDatabase} from './database.js';
const stores=['foods','nutrients','images','recipes','recipeVersions','preparations','mealTemplates','diary','targets','categories','settings','importQueue'];
self.onmessage=async({data:{baseline,replacements,generation}})=>{
 const send=message=>self.postMessage(message);
 if(typeof FileReaderSync!=='function'){
  send({error:'Dieser Browser unterstützt den sicheren Bildvergleich nicht.'});
  return;
 }
 if(typeof generation?.generation!=='string'||Object.keys(baseline).length!==stores.length||!stores.every(name=>Array.isArray(baseline[name]))){
  send({error:'Die Sicherung enthält nicht alle vorgesehenen Tabellen.'});
  return;
 }
 try{guard(baseline);guard(replacements)}catch(e){send({error:e.message});return}
 let db;
 try{db=await openDatabase({allowUpgrade:false});}
 catch{send({error:'Die Datenbank konnte für die sichere Übernahme nicht geöffnet werden.'});return;}
 guardedWrite(db,stores,tx=>{
  let reason;
  const reader=new FileReaderSync();
  tx.oncomplete=()=>{db.close();send({ok:true});};
  tx.onabort=()=>{db.close();send({error:reason||'Die Übernahme wurde vollständig zurückgerollt.'});};
  function abort(message){
   reason=message;
   tx.abort();
  }
  // All exported stores are locked until comparison and writes complete.
  let pending=stores.length;
  for(const name of stores){
   const store=tx.objectStore(name);
   const expected=new Map(baseline[name].map(row=>[row.id,row]));
   const request=store.openCursor();
   request.onsuccess=()=>{
    try{
     const cursor=request.result;
     if(cursor){
      if(name==='settings'&&isGenerationRecord(cursor.value)){cursor.continue();return;}
      if(!expected.has(cursor.primaryKey)||!equal(cursor.value,expected.get(cursor.primaryKey),reader)){
       abort('Der Datenbestand hat sich geändert oder weicht von der Sicherung ab. Bitte neu beginnen.');
       return;
      }
      expected.delete(cursor.primaryKey);
      cursor.continue();
      return;
     }
     if(expected.size){
      abort('Der Datenbestand hat sich seit der Sicherung geändert. Bitte neu beginnen.');
      return;
     }
     if(--pending===0){
      const images=tx.objectStore('images');
      const active=new Set(baseline.foods.map(f=>f.id));
      const originals=new Map(baseline.images.map(i=>[i.id,i]));
      for(const row of replacements){
       const original=originals.get(row.id);
       if(!original||original.type!==row.type||original.foodId!==row.foodId||
          (row.type==='PROD'&&!active.has(original.foodId))){
        abort('Bildzuordnung oder geschützte Historie. Keine Änderungen übernommen.');
        return;
       }
       images.put(row);
      }
     }
    }catch{
     abort('Der sichere Vergleich oder die Übernahme ist fehlgeschlagen.');
    }
   };
  }
 },error=>{db.close();send({error:error.message});},generation);
};
