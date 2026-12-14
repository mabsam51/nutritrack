const stores=['foods','nutrients','images','recipes','recipeVersions','preparations','mealTemplates','diary','targets','categories','settings','importQueue'];
const chunkSize=1024*1024;

function equal(left,right,reader){
 if(Object.is(left,right))return true;
 if(left instanceof Blob||right instanceof Blob){
  if(!(left instanceof Blob&&right instanceof Blob)||left.type!==right.type||left.size!==right.size)return false;
  if(left instanceof File||right instanceof File){
   if(!(left instanceof File&&right instanceof File)||left.name!==right.name||left.lastModified!==right.lastModified)return false;
  }
  for(let offset=0;offset<left.size;offset+=chunkSize){
   const a=new Uint8Array(reader.readAsArrayBuffer(left.slice(offset,offset+chunkSize)));
   const b=new Uint8Array(reader.readAsArrayBuffer(right.slice(offset,offset+chunkSize)));
   if(a.some((value,i)=>value!==b[i]))return false;
  }
  return true;
 }
 if(!left||!right||typeof left!=='object'||typeof right!=='object')return false;
 if(Object.getPrototypeOf(left)!==Object.getPrototypeOf(right))return false;
 if(Array.isArray(left)){
  return left.length===right.length&&Object.keys(left).length===Object.keys(right).length&&
   Object.keys(left).every(key=>Object.hasOwn(right,key)&&equal(left[key],right[key],reader));
 }
 if(Object.getPrototypeOf(left)!==Object.prototype)return false;
 const keys=Object.keys(left);
 return keys.length===Object.keys(right).length&&keys.every(key=>Object.hasOwn(right,key)&&equal(left[key],right[key],reader));
}

self.onmessage=({data:{baseline,replacements}})=>{
 const send=message=>self.postMessage(message);
 if(typeof FileReaderSync!=='function'){
  send({error:'Dieser Browser unterstützt den sicheren Bildvergleich nicht.'});
  return;
 }
 if(Object.keys(baseline).length!==stores.length||!stores.every(name=>Array.isArray(baseline[name]))){
  send({error:'Die Sicherung enthält nicht alle vorgesehenen Tabellen.'});
  return;
 }
 const open=indexedDB.open('NutriTrackDB',1);
 open.onupgradeneeded=()=>open.transaction.abort();
 open.onerror=()=>send({error:'Die Datenbank konnte für die sichere Übernahme nicht geöffnet werden.'});
 open.onsuccess=()=>{
  const db=open.result;
  let tx;
  try{tx=db.transaction(stores,'readwrite');}
  catch{db.close();send({error:'Die sichere Übernahme konnte nicht gestartet werden.'});return;}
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
      for(const row of replacements)images.put(row);
     }
    }catch{
     abort('Der sichere Vergleich oder die Übernahme ist fehlgeschlagen.');
    }
   };
  }
 };
};
