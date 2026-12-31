import {verifyTree} from './bls.js';
import {guardedWrite} from './database.js';
import {parseQuantity} from './diary-data.js';

import {mealPhotoType} from './estimated-meal-data.js';

export const vesselTypes=['','Topf','Pfanne','Schüssel','Auflaufform','Sonstiges'];
export const photoTypes=['GEF','GER',mealPhotoType];
export const alphabetical=(a,b)=>a.name.localeCompare(b.name,'de',{numeric:true});
export const favorites=(a,b)=>Number(b.favorite)-Number(a.favorite)||alphabetical(a,b);
export const byId=(rows,id)=>rows.find(row=>row.id===id);
export const positive=n=>Number.isFinite(n)&&n>0;
export const text=s=>typeof s==='string';
export const named=s=>text(s)&&!!s.trim();
export const fields=(row,allowed)=>row&&Object.getPrototypeOf(row)===Object.prototype&&Object.keys(row).every(k=>allowed.includes(k));
export const uuid=()=>crypto.randomUUID();
export function requireThat(ok,message){
 if(!ok)throw Error(message);
}
export function netWeight(raw,vessel){
 const weight=parseQuantity(raw);
 const net=weight-(vessel?vessel.tare:0);
 requireThat((!vessel||positive(vessel.tare))&&positive(net),'Das Gesamtgewicht muss größer als das Leergewicht sein.');
 return net;
}

export function validCategory(r){
 if(!named(r.id)||!named(r.name)||!named(r.revision))return false;
 if(r.kind==='recipe-category')return fields(r,['id','revision','kind','name']);
 return r.kind==='vessel'&&positive(r.tare)&&vesselTypes.includes(r.type)&&text(r.note)&&typeof r.favorite==='boolean'&&
  fields(r,['id','revision','kind','name','tare','type','favorite','note','photoId','photos'])&&validPhotos(r);
}
export function validPhotos(row){
 return Array.isArray(row.photos)&&row.photos.every(named)&&new Set(row.photos).size===row.photos.length&&
  (row.photoId===null||row.photos.includes(row.photoId));
}
export function checkKitchen(data){
 const photos=new Map(data.images.map(i=>[i.id,i]));
 const unique=new Set();
 for(const r of data.categories){
  if(!['vessel','recipe-category'].includes(r.kind))continue;
  const key=r.kind+':'+String(r.name).trim().toLocaleLowerCase('de');
  requireThat(validCategory(r)&&!unique.has(key),'Ungültiges Gefäß oder doppelte Bezeichnung in derselben Gruppe.');
  unique.add(key);
  if(r.kind==='vessel')for(const id of r.photos){
   const image=photos.get(id);
   requireThat(image?.type==='GEF'&&image.ownerId===r.id,'Gefäßbild fehlt oder ist falsch zugeordnet.');
  }
 }
 const versions=new Set();
 for(const i of data.images.filter(i=>photoTypes.includes(i.type))){
  const key=JSON.stringify([i.type,i.ownerId,i.version]);
  requireThat(named(i.ownerId)&&named(i.ownerName)&&Number.isSafeInteger(i.version)&&i.version>0&&!versions.has(key)&&
   i.blob instanceof Blob&&i.size===i.blob.size&&i.size>0&&i.mime===i.blob.type&&i.mime.startsWith('image/')&&
   i.foodId==null&&named(i.filename),'Ungültige Bilddaten der Küche.');
  versions.add(key);
  if(i.type==='GEF')requireThat(data.categories.some(c=>c.kind==='vessel'&&c.id===i.ownerId&&c.photos.includes(i.id)),
   'Gefäßfoto ohne Gefäß.');
  if(i.previousImageId!=null){
   const prev=photos.get(i.previousImageId);
   requireThat(prev?.ownerId===i.ownerId&&prev.type===i.type&&prev.version<i.version,'Ungültige Bildhistorie.');
  }
 }
}

// All reads finish inside the protected transaction. No await between
// checking the expected revision, validation and the corresponding writes.
export function kitchenWrite(db,names,apply,keys={}){
 return new Promise((resolve,reject)=>guardedWrite(db,names,tx=>{
  let pending=names.length,error,result;
  const data={};
  tx.onabort=()=>reject(error||tx.error||Error('Änderung vollständig zurückgerollt.'));
  tx.oncomplete=()=>resolve(result);
  function ready(){
   if(--pending)return;
   try{verifyTree(data);result=apply(data,tx);}
   catch(e){error=e;tx.abort();}
  }
  for(const name of names){
   const store=tx.objectStore(name);
   if(!keys[name]){
    const read=store.getAll();
    read.onsuccess=()=>{data[name]=read.result;ready();};
    continue;
   }
   const ids=new Set(keys[name].filter(Boolean));
   data[name]=[];
   if(!ids.size){ready();continue;}
   let left=ids.size;
   for(const id of ids){
    const read=store.get(id);
    read.onsuccess=()=>{
     if(read.result)data[name].push(read.result);
     if(!--left)ready();
    };
   }
  }
 },reject));
}
export function expectRevision(rows,row){
 const old=byId(rows,row.id);
 requireThat(old?!!old.revision&&old.revision===row.revision:row.revision===null,
  'Der Eintrag wurde inzwischen geändert oder gelöscht. Bitte erneut öffnen.');
 return old;
}
export function writeRow(data,tx,name,row){
 const rows=data[name],index=rows.findIndex(x=>x.id===row.id);
 const store=tx.objectStore(name);
 if(index<0){rows.push(row);store.add(row);}
 else{rows[index]=row;store.put(row);}
}
export function saveCategory(db,row,photo){
 return kitchenWrite(db,['categories','images'],(data,tx)=>{
  const old=expectRevision(data.categories,row);
  requireThat(['vessel','recipe-category'].includes(row.kind),'Unbekannte Kategorie.');
  requireThat(!old||old.kind===row.kind&&validCategory(old),'Unbekannte Kategorie.');
  const saved={...row,name:row.name.trim(),revision:uuid()};
  if(photo)writePhoto(data,tx,saved,photo);
  writeRow(data,tx,'categories',saved);
  checkKitchen(data);
  return saved;
 });
}
export function writePhoto(data,tx,row,photo){
 requireThat(!byId(data.images,photo.id)&&photo.ownerId===row.id,'Bildkonflikt. Bitte erneut auswählen.');
 writeRow(data,tx,'images',photo);
 row.photos=[...row.photos,photo.id];
 row.photoId=photo.id;
}
