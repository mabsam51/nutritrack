import {zipEngine,backupLimit} from './backup.js';
import {standard} from './diary-data.js';
import {knownFood,knownNutrient,knownImage} from './data-reset-plan.js';
import {detectImageMime} from './image-optimization.js';
import {equal} from './snapshot-equality.js';

import {verifyTree} from './bls.js';
const format='NutriTrackProducts';
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
const positive=v=>Number.isSafeInteger(v)&&v>0;
const measure=v=>v==null||Number.isFinite(v)&&v>0;
const date=v=>v==null||typeof v==='string'&&/^\d{4}-\d\d-\d\dT/.test(v)&&Number.isFinite(Date.parse(v));
const hash=v=>typeof v==='string'&&/^[0-9a-f]{64}$/.test(v);
const keys=(o,...names)=>o&&Object.getPrototypeOf(o)===Object.prototype&&
 Object.keys(o).length===names.length&&names.every(k=>Object.hasOwn(o,k));
const imagePath=i=>'images/'+(i+1)+'.bin';
function requireThat(ok,msg='Produktpaket unvollständig oder ungültig.'){
 if(!ok)throw Error(msg);
}
export async function digest(bytes){
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
function index(rows){
 const map=new Map();
 for(const r of rows){
  requireThat(nonempty(r?.id)&&!map.has(r.id),'Fehlende oder doppelte Kennung.');
  map.set(r.id,r);
 }
 return map;
}
const basis=b=>['100g','100ml','portion'].includes(b?.type)&&measure(b.grams);
const additional=rows=>Array.isArray(rows)&&rows.every(r=>nonempty(r.name)&&nonempty(r.unit)&&(r.value===null||r.value>=0&&Number.isFinite(r.value)));
const values=v=>v&&Object.keys(v).every(k=>Object.hasOwn(standard,k)&&(v[k]===null||Number.isFinite(v[k])&&v[k]>=0));
function validate({foods,nutrients,images}){
 const owners=index(foods),versions=index(nutrients),pictures=index(images),codes=new Set(),numbers=new Set();
 requireThat(foods.length>0,'Keine Produkte ausgewählt.');
 for(const food of foods){
  const n=versions.get(food.nutrientId);
  requireThat(knownFood(food)&&!Object.hasOwn(food,'favorite')&&nonempty(food.name)&&
   /^LM\d+$/.test(food.code)&&!codes.has(food.code)&&date(food.createdAt)&&date(food.updatedAt)&&
   n?.foodId===food.id&&measure(food.portionWeightG)&&
   (!food.basis||equal(food.basis,n.basis))&&(!food.additional||equal(food.additional,n.additional)),
   'Stammdaten oder Nährwertbezug ungültig.');
  codes.add(food.code);
  const names=new Set();
  for(const u of food.units??[]){
   const key=u.name?.trim().toLowerCase();
   requireThat(key&&!names.has(key)&&measure(u.grams)&&measure(u.ml)&&(u.grams>0||u.ml>0)&&
    [u.gramsSource,u.mlSource].every(v=>v==null||['manufacturer','ai_estimate','manual'].includes(v)),
    'Maßeinheit oder Umrechnung ungültig.');
   names.add(key);
  }
  for(const [id,type] of [[food.productImageId,'PROD'],[food.nutritionImageId,'NW']]){
   const image=pictures.get(id);
   requireThat(id==null||image?.foodId===food.id&&image.type===type,'Bild gehört nicht zum Produkt oder Bildtyp.');
  }
 }
 for(const [rows,image] of [[nutrients,false],[images,true]])for(const row of rows){
  const key=JSON.stringify([row.foodId,image?row.type:'nutrition',row.version]);
  requireThat(owners.has(row.foodId)&&positive(row.version)&&!numbers.has(key)&&date(row.createdAt),'Version oder Produktbezug ungültig.');
  numbers.add(key);
  if(!image){
   const x=row.extraction;
   requireThat(knownNutrient(row)&&basis(row.basis)&&values(row.values)&&Object.keys(row.values).length&&
    additional(row.additional??[])&&[undefined,null,'MANUAL','AI_LABEL_EXTRACTION'].includes(row.source)&&
    (!x||x.source==='AI_LABEL_EXTRACTION'&&basis(x.basis)&&values(x.imported)),'Ungültige Nährwerte oder Herkunft.');
   continue;
  }
  const prev=pictures.get(row.previousImageId),opt=row.optimization;
  requireThat(knownImage(row)&&!['ownerId','ownerName','filename','originalName'].some(k=>Object.hasOwn(row,k))&&
   ['PROD','NW'].includes(row.type)&&positive(row.size)&&row.blob instanceof Blob&&row.blob.size===row.size&&
   row.mime===row.blob.type&&(!Object.hasOwn(row,'originalSha256')||hash(row.originalSha256))&&
   (!opt||row.mime===opt.format&&opt.format==='image/jpeg'&&positive(opt.quality)&&opt.quality<=100&&
    [opt.maxEdge,opt.originalWidth,opt.originalHeight,opt.originalSize].every(positive))&&
   (row.previousImageId==null||prev?.foodId===row.foodId&&prev.type===row.type&&prev.version<row.version),
   'Bild oder Bildhistorie ungültig.');
 }
}

// ZIP profile 1 deliberately uses STORE. Check both directories before handing
// bytes to JSZip so neither path normalization nor duplicate names hide entries.
function directory(bytes){
 const d=new DataView(bytes),end=d.byteLength-22;
 const u16=i=>d.getUint16(i,true),u32=i=>d.getUint32(i,true);
 const safe=ok=>requireThat(ok,'Kein gültiges Produktpaket. Nur unveränderte Produkt-ZIPs auswählen.');
 safe(end>0&&u32(end)===0x06054b50&&!u32(end+4)&&!u16(end+20));
 const count=u16(end+10),start=u32(end+16),names=new Set();
 safe(count>=2&&count===u16(end+8)&&start+u32(end+12)===end);
 let p=start,offset=0,total=0;
 for(let i=0;i<count;i++){
  safe(p+46<=end&&u32(p)===0x02014b50&&!u16(p+8)&&!u16(p+10)&&!u16(p+30)&&!u16(p+32)&&!u16(p+34));
  const size=u32(p+24),len=u16(p+28),name=decoder.decode(new Uint8Array(bytes,p+46,len));
  safe(size>0&&size===u32(p+20)&&!names.has(name)&&/^(manifest\.json|products\.json|images\/[1-9]\d*\.bin)$/.test(name));
  names.add(name);
  total+=size;
  safe(total<=backupLimit&&u32(p+42)===offset&&u32(offset)===0x04034b50&&
   !u16(offset+6)&&!u16(offset+8)&&u32(offset+14)===u32(p+16)&&u32(offset+18)===size&&u32(offset+22)===size&&
   u16(offset+26)===len&&!u16(offset+28)&&decoder.decode(new Uint8Array(bytes,offset+30,len))===name);
  offset+=30+len+size;
  p+=46+len;
 }
 safe(offset===start&&p===end&&names.has('products.json')&&names.has('manifest.json'));
 return count;
}
export async function readPackage(file){
 requireThat(file instanceof Blob&&file.size>0&&file.size<=backupLimit,'Die ZIP ist leer oder größer als 512 MiB.');
 const bytes=await file.arrayBuffer(),count=directory(bytes);
 const Zip=await zipEngine(),zip=await Zip.loadAsync(bytes,{checkCRC32:true});
 const read=async name=>{
  const entry=zip.file(name);
  requireThat(entry&&entry.unsafeOriginalName===name,'Ungültiger ZIP-Pfad.');
  return entry.async('uint8array');
 };
 const m=JSON.parse(decoder.decode(await read('manifest.json')));
 requireThat(keys(m,'format','formatVersion','counts','sha256')&&m.format===format&&m.formatVersion===1&&
  keys(m.counts,'foods','nutrients','images'),'Unbekannter Pakettyp oder falsche Version.');
 const raw=await read('products.json');
 requireThat(await digest(raw)===m.sha256,'Produktprüfsumme stimmt nicht.');
 const rows=JSON.parse(decoder.decode(raw));
 requireThat(keys(rows,'foods','nutrients','images')&&Object.keys(rows).every(k=>Array.isArray(rows[k])&&
  rows[k].length===m.counts[k])&&count===rows.images.length+2);
 const hashes=new Map();
 for(const [i,image] of rows.images.entries()){
  const {path,sha256,...meta}=image;
  requireThat(path===imagePath(i)&&hash(sha256)&&!Object.hasOwn(meta,'blob'));
  const binary=await read(path);
  requireThat(binary.length===meta.size&&await digest(binary)===sha256,'Bildgröße oder Bildprüfsumme stimmt nicht.');
  const blob=new Blob([binary],{type:meta.mime});
  requireThat(meta.mime!=='image/svg+xml'&&meta.mime===await detectImageMime(blob),'Bildtyp nicht sicher unterstützt.');
  if(['image/jpeg','image/webp','image/png','image/gif','image/bmp'].includes(meta.mime)){
   const image=new Image(),url=URL.createObjectURL(blob);
   try{image.src=url;await image.decode();}
   catch{throw Error('Das Bild ist beschädigt oder nicht lesbar.');}
   finally{URL.revokeObjectURL(url);}
  }
  rows.images[i]={...meta,blob};
  hashes.set(meta.id,sha256);
 }
 await verifyTree(rows);
 validate(rows);
 return {rows,hashes};
}

export async function exportPackage(data,selection){
 const ids=new Set(selection),selected=r=>ids.has(r.foodId);
 const foods=data.foods.filter(f=>ids.has(f.id)).map(({favorite,...food})=>food);
 requireThat(foods.length===ids.size,'Auswahl veraltet.');
 const nutrients=data.nutrients.filter(selected).map(({extraction,...n})=>{
  if(!extraction)return n;
  const {source,basis,imported,product_state}=extraction;
  return {...n,extraction:{source,basis,imported,product_state}};
 });
 const images=data.images.filter(x=>selected(x)&&['NW','PROD'].includes(x.type)).map(({originalName,filename,ocr,...image})=>image);
 await verifyTree(foods);
 validate({foods,nutrients,images});
 const Zip=await zipEngine(),zip=new Zip();
 const meta=[];
 let total=0;
 for(const [i,{blob,...image}] of images.entries()){
  total+=blob.size;
  requireThat(total<=backupLimit,'Bilder größer als 512 MiB. Bitte Auswahl verkleinern.');
  const path=imagePath(i);
  zip.file(path,blob,{createFolders:false});
  meta.push({...image,path,sha256:await digest(await blob.arrayBuffer())});
 }
 const raw=encoder.encode(JSON.stringify({foods,nutrients,images:meta}));
 const counts={foods:foods.length,nutrients:nutrients.length,images:images.length};
 const manifest=JSON.stringify({format,formatVersion:1,counts,sha256:await digest(raw)});
 requireThat(total+raw.length+manifest.length<=backupLimit,'Paket größer als 512 MiB. Bitte Auswahl verkleinern.');
 zip.file('products.json',raw);
 zip.file('manifest.json',manifest);
 const blob=await zip.generateAsync({type:'blob',compression:'STORE',mimeType:'application/zip'});
 await readPackage(blob);
 const d=new Date(),two=n=>String(n).padStart(2,'0');
 const stamp=d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())+'_'+two(d.getHours())+two(d.getMinutes())+two(d.getSeconds());
 return {blob,name:'NutriTrack_Produktdatenbank_'+stamp+'.zip',counts};
}
